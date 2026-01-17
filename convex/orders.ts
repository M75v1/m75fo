import { query, mutation, action } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";
import { internal } from "./_generated/api";
import { sendEmail, getOrderConfirmationEmail, getPaymentReceivedEmail, getOrderApprovedEmail, getOrderRejectedEmail } from "./email";
import { createPayPalOrder, capturePayPalOrder } from "./paypal";

export const create = mutation({
  args: {
    productId: v.id("products"),
    quantity: v.number(),
    instagramUsername: v.string(),
    paymentMethod: v.string(),
    paymentDetails: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("يجب تسجيل الدخول أولاً");
    }

    const product = await ctx.db.get(args.productId);
    if (!product) {
      throw new Error("المنتج غير موجود");
    }

    // Calculate price
    let pricePerFollower = 0.03;
    if (args.quantity >= 10000) {
      pricePerFollower = 0.025;
    } else if (args.quantity >= 5000) {
      pricePerFollower = 0.028;
    }
    
    const totalPrice = Math.ceil(args.quantity * pricePerFollower);

    const user = await ctx.db.get(userId);
    if (!user) {
      throw new Error("المستخدم غير موجود");
    }

    const orderId = await ctx.db.insert("orders", {
      userId,
      productId: args.productId,
      quantity: args.quantity,
      totalPrice,
      instagramUsername: args.instagramUsername,
      status: "pending",
      paymentMethod: args.paymentMethod,
      paymentDetails: args.paymentDetails,
      isPaid: false,
      createdAt: Date.now(),
    });

    // Create payment record
    await ctx.db.insert("payments", {
      orderId,
      userId,
      amount: totalPrice,
      currency: "MAD",
      status: "pending",
      createdAt: Date.now(),
    });

    // Send order confirmation email
    await ctx.scheduler.runAfter(0, internal.orders.sendOrderConfirmationEmail, {
      orderId,
      email: user.email,
      instagramUsername: args.instagramUsername,
      quantity: args.quantity,
      totalPrice,
    });

    // Update user stats
    const userStats = await ctx.db
      .query("userStats")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (userStats) {
      await ctx.db.patch(userStats._id, {
        totalOrders: userStats.totalOrders + 1,
        updatedAt: Date.now(),
      });
    } else {
      await ctx.db.insert("userStats", {
        userId,
        totalSpent: 0,
        totalOrders: 1,
        completedOrders: 0,
        isActive: true,
        isBanned: false,
        updatedAt: Date.now(),
      });
    }

    return orderId;
  },
});

export const createPayPalPayment = action({
  args: {
    orderId: v.id("orders"),
    amount: v.number(),
    returnUrl: v.string(),
    cancelUrl: v.string(),
  },
  handler: async (ctx, args) => {
    try {
      const paypalOrderId = await createPayPalOrder(
        args.amount,
        args.orderId,
        args.returnUrl,
        args.cancelUrl
      );

      // Save PayPal order ID
      await ctx.runMutation(internal.orders.updatePaymentPayPalId, {
        orderId: args.orderId,
        paypalOrderId,
      });

      return paypalOrderId;
    } catch (error) {
      console.error("PayPal payment error:", error);
      throw error;
    }
  },
});

export const updatePaymentPayPalId = mutation({
  args: {
    orderId: v.id("orders"),
    paypalOrderId: v.string(),
  },
  handler: async (ctx, args) => {
    const payment = await ctx.db
      .query("payments")
      .withIndex("by_order", (q) => q.eq("orderId", args.orderId))
      .first();

    if (payment) {
      await ctx.db.patch(payment._id, {
        paypalOrderId: args.paypalOrderId,
      });
    }
  },
});

export const completePayment = action({
  args: {
    orderId: v.id("orders"),
    paypalOrderId: v.string(),
  },
  handler: async (ctx, args) => {
    try {
      // Capture payment
      const result = await capturePayPalOrder(args.paypalOrderId);

      // Update order and payment
      await ctx.runMutation(internal.orders.markOrderAsPaid, {
        orderId: args.orderId,
        paymentId: result.id,
      });

      // Get order details to send email
      const order = await ctx.db.get(args.orderId);
      if (order) {
        const user = await ctx.db.get(order.userId);
        if (user) {
          await ctx.scheduler.runAfter(0, internal.orders.sendPaymentReceivedEmail, {
            email: user.email,
            instagramUsername: order.instagramUsername,
            amount: order.totalPrice,
            orderId: args.orderId,
          });
        }
      }

      return { success: true };
    } catch (error) {
      console.error("Complete payment error:", error);
      throw error;
    }
  },
});

export const markOrderAsPaid = mutation({
  args: {
    orderId: v.id("orders"),
    paymentId: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.orderId, {
      isPaid: true,
      paymentId: args.paymentId,
      status: "in_review",
      paidAt: Date.now(),
    });

    // Update payment record
    const payment = await ctx.db
      .query("payments")
      .withIndex("by_order", (q) => q.eq("orderId", args.orderId))
      .first();

    if (payment) {
      await ctx.db.patch(payment._id, {
        status: "completed",
        paypalTransactionId: args.paymentId,
        completedAt: Date.now(),
      });
    }

    // Update user stats
    const order = await ctx.db.get(args.orderId);
    if (order) {
      const userStats = await ctx.db
        .query("userStats")
        .withIndex("by_user", (q) => q.eq("userId", order.userId))
        .first();

      if (userStats) {
        await ctx.db.patch(userStats._id, {
          totalSpent: userStats.totalSpent + order.totalPrice,
          updatedAt: Date.now(),
        });
      }
    }
  },
});

export const getUserOrders = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return [];
    }

    const orders = await ctx.db
      .query("orders")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .order("desc")
      .collect();

    return Promise.all(
      orders.map(async (order) => {
        const product = await ctx.db.get(order.productId);
        return {
          ...order,
          product,
        };
      })
    );
  },
});

export const getAllOrders = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("غير مصرح");
    }

    const user = await ctx.db.get(userId);
    if (!user || user.email !== "M75@gmail.com") {
      throw new Error("غير مصرح - مشرف فقط");
    }

    const orders = await ctx.db
      .query("orders")
      .order("desc")
      .collect();

    return Promise.all(
      orders.map(async (order) => {
        const product = await ctx.db.get(order.productId);
        const customer = await ctx.db.get(order.userId);
        return {
          ...order,
          product,
          customer,
        };
      })
    );
  },
});

export const updateOrderStatus = mutation({
  args: {
    orderId: v.id("orders"),
    status: v.union(
      v.literal("approved"),
      v.literal("rejected"),
      v.literal("completed"),
      v.literal("processing"),
      v.literal("shipped")
    ),
    rejectionReason: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("غير مصرح");
    }

    const user = await ctx.db.get(userId);
    if (!user || user.email !== "M75@gmail.com") {
      throw new Error("غير مصرح - مشرف فقط");
    }

    await ctx.db.patch(args.orderId, {
      status: args.status,
      rejectionReason: args.rejectionReason,
    });

    // Send status update email
    const order = await ctx.db.get(args.orderId);
    if (order) {
      const orderUser = await ctx.db.get(order.userId);
      if (orderUser) {
        if (args.status === "approved") {
          await ctx.scheduler.runAfter(0, internal.orders.sendOrderApprovedEmail, {
            email: orderUser.email,
            instagramUsername: order.instagramUsername,
            quantity: order.quantity,
            orderId: args.orderId,
          });
        } else if (args.status === "rejected") {
          await ctx.scheduler.runAfter(0, internal.orders.sendOrderRejectedEmail, {
            email: orderUser.email,
            instagramUsername: order.instagramUsername,
            orderId: args.orderId,
            reason: args.rejectionReason || "لم يتم تحديد السبب",
          });
        }
      }
    }
  },
});

export const sendOrderConfirmationEmail = action({
  args: {
    orderId: v.id("orders"),
    email: v.string(),
    instagramUsername: v.string(),
    quantity: v.number(),
    totalPrice: v.number(),
  },
  handler: async (ctx, args) => {
    const html = getOrderConfirmationEmail(
      args.instagramUsername,
      args.quantity,
      args.totalPrice,
      args.orderId
    );

    await sendEmail({
      to: args.email,
      subject: "تأكيد الطلب - متجرنا الإلكتروني",
      html,
      type: "order_confirmation",
    });

    // Log email
    await ctx.runMutation(internal.orders.logEmail, {
      userId: undefined,
      email: args.email,
      subject: "تأكيد الطلب",
      type: "order_confirmation",
      orderId: args.orderId,
    });
  },
});

export const sendPaymentReceivedEmail = action({
  args: {
    email: v.string(),
    instagramUsername: v.string(),
    amount: v.number(),
    orderId: v.id("orders"),
  },
  handler: async (ctx, args) => {
    const html = getPaymentReceivedEmail(args.instagramUsername, args.amount, args.orderId);

    await sendEmail({
      to: args.email,
      subject: "تم استلام الدفع - متجرنا الإلكتروني",
      html,
      type: "payment_received",
    });

    await ctx.runMutation(internal.orders.logEmail, {
      userId: undefined,
      email: args.email,
      subject: "تم استلام الدفع",
      type: "payment_received",
      orderId: args.orderId,
    });
  },
});

export const sendOrderApprovedEmail = action({
  args: {
    email: v.string(),
    instagramUsername: v.string(),
    quantity: v.number(),
    orderId: v.id("orders"),
  },
  handler: async (ctx, args) => {
    const html = getOrderApprovedEmail(args.instagramUsername, args.quantity, args.orderId);

    await sendEmail({
      to: args.email,
      subject: "تمت الموافقة على الطلب - متجرنا الإلكتروني",
      html,
      type: "order_approved",
    });

    await ctx.runMutation(internal.orders.logEmail, {
      userId: undefined,
      email: args.email,
      subject: "تمت الموافقة على الطلب",
      type: "order_approved",
      orderId: args.orderId,
    });
  },
});

export const sendOrderRejectedEmail = action({
  args: {
    email: v.string(),
    instagramUsername: v.string(),
    orderId: v.id("orders"),
    reason: v.string(),
  },
  handler: async (ctx, args) => {
    const html = getOrderRejectedEmail(args.instagramUsername, args.orderId, args.reason);

    await sendEmail({
      to: args.email,
      subject: "تم رفض الطلب - متجرنا الإلكتروني",
      html,
      type: "order_rejected",
    });

    await ctx.runMutation(internal.orders.logEmail, {
      userId: undefined,
      email: args.email,
      subject: "تم رفض الطلب",
      type: "order_rejected",
      orderId: args.orderId,
    });
  },
});

export const logEmail = mutation({
  args: {
    userId: v.optional(v.id("users")),
    email: v.string(),
    subject: v.string(),
    type: v.string(),
    orderId: v.optional(v.id("orders")),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("emailLogs", {
      userId: args.userId,
      email: args.email,
      subject: args.subject,
      type: args.type,
      status: "sent",
      orderId: args.orderId,
      createdAt: Date.now(),
    });
