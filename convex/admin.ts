import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getStats = query({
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

    // Get all orders
    const allOrders = await ctx.db.query("orders").collect();
    const completedOrders = allOrders.filter((o) => o.status === "completed");
    const paidOrders = allOrders.filter((o) => o.isPaid);
    
    const totalRevenue = paidOrders.reduce((sum, order) => sum + order.totalPrice, 0);
    const totalFollowers = paidOrders.reduce((sum, order) => sum + order.quantity, 0);

    // Get user count
    const allUsers = await ctx.db.query("users").collect();

    // Get today's orders
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayOrders = allOrders.filter(
      (o) => o.createdAt >= today.getTime()
    );

    // Get payments
    const allPayments = await ctx.db.query("payments").collect();
    const completedPayments = allPayments.filter((p) => p.status === "completed");

    return {
      totalOrders: allOrders.length,
      completedOrders: completedOrders.length,
      pendingOrders: allOrders.filter((o) => o.status === "pending").length,
      paidOrders: paidOrders.length,
      totalRevenue,
      totalFollowers,
      totalUsers: allUsers.length,
      todayOrders: todayOrders.length,
      completedPayments: completedPayments.length,
      averageOrderValue: allOrders.length > 0 ? totalRevenue / paidOrders.length : 0,
    };
  },
});

// Get all users for admin
export const getAllUsers = query({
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

    const users = await ctx.db.query("users").collect();
    
    return Promise.all(
      users.map(async (u) => {
        const stats = await ctx.db
          .query("userStats")
          .withIndex("by_user", (q) => q.eq("userId", u._id))
          .first();

        const userOrders = await ctx.db
          .query("orders")
          .withIndex("by_user", (q) => q.eq("userId", u._id))
          .collect();

        return {
          ...u,
          stats,
          orderCount: userOrders.length,
        };
      })
    );
  },
});

// Ban/Unban user
export const toggleUserBan = mutation({
  args: {
    userId: v.id("users"),
    isBanned: v.boolean(),
    reason: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const adminId = await getAuthUserId(ctx);
    if (!adminId) {
      throw new Error("غير مصرح");
    }

    const admin = await ctx.db.get(adminId);
    if (!admin || admin.email !== "M75@gmail.com") {
      throw new Error("غير مصرح - مشرف فقط");
    }

    // Update user stats
    const userStats = await ctx.db
      .query("userStats")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .first();

    if (userStats) {
      await ctx.db.patch(userStats._id, {
        isBanned: args.isBanned,
        bannedReason: args.reason,
        updatedAt: Date.now(),
      });
    } else {
      await ctx.db.insert("userStats", {
        userId: args.userId,
        totalSpent: 0,
        totalOrders: 0,
        completedOrders: 0,
        isActive: !args.isBanned,
        isBanned: args.isBanned,
        bannedReason: args.reason,
        updatedAt: Date.now(),
      });
    }
  },
});

// Update product pricing
export const updateProductPrice = mutation({
  args: {
    productId: v.id("products"),
    pricePerUnit: v.number(),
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

    await ctx.db.patch(args.productId, {
      pricePerUnit: args.pricePerUnit,
    });
  },
});

// Get payment history
export const getPaymentHistory = query({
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

    const payments = await ctx.db.query("payments").order("desc").collect();

    return Promise.all(
      payments.map(async (payment) => {
        const order = await ctx.db.get(payment.orderId);
        const customer = order ? await ctx.db.get(order.userId) : null;

        return {
          ...payment,
          order,
          customer,
        };
      })
    );
  },
});

// Get email logs
export const getEmailLogs = query({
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

    const logs = await ctx.db
      .query("emailLogs")
      .order("desc")
      .take(100);

    return logs;
  },
});
