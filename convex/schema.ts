import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  products: defineTable({
    name: v.string(),
    type: v.string(), // "followers"
    minQuantity: v.number(),
    maxQuantity: v.number(),
    pricePerUnit: v.number(), // price in dirhams per follower
    isActive: v.boolean(),
  }),
  
  orders: defineTable({
    userId: v.id("users"),
    productId: v.id("products"),
    quantity: v.number(),
    totalPrice: v.number(),
    instagramUsername: v.string(),
    status: v.union(
      v.literal("pending"),
      v.literal("in_review"),
      v.literal("approved"),
      v.literal("rejected"),
      v.literal("completed"),
      v.literal("paid"),
      v.literal("processing"),
      v.literal("shipped")
    ),
    paymentMethod: v.string(),
    paymentDetails: v.optional(v.string()),
    rejectionReason: v.optional(v.string()),
    paymentId: v.optional(v.string()), // PayPal transaction ID
    isPaid: v.boolean(),
    paidAt: v.optional(v.number()), // timestamp
    createdAt: v.number(),
  }).index("by_user", ["userId"])
    .index("by_status", ["status"])
    .index("by_paid", ["isPaid"]),
    
  payments: defineTable({
    orderId: v.id("orders"),
    userId: v.id("users"),
    amount: v.number(),
    currency: v.string(),
    status: v.union(
      v.literal("pending"),
      v.literal("completed"),
      v.literal("failed"),
      v.literal("cancelled")
    ),
    paypalTransactionId: v.optional(v.string()),
    paypalOrderId: v.optional(v.string()),
    createdAt: v.number(),
    completedAt: v.optional(v.number()),
  }).index("by_order", ["orderId"])
    .index("by_user", ["userId"])
    .index("by_status", ["status"]),

  emailLogs: defineTable({
    userId: v.optional(v.id("users")),
    email: v.string(),
    subject: v.string(),
    type: v.string(), // order_confirmation, payment_received, etc.
    status: v.string(), // sent, failed
    orderId: v.optional(v.id("orders")),
    createdAt: v.number(),
  }).index("by_user", ["userId"])
    .index("by_order", ["orderId"]),

  userStats: defineTable({
    userId: v.id("users"),
    totalSpent: v.number(),
    totalOrders: v.number(),
    completedOrders: v.number(),
    lastOrderDate: v.optional(v.number()),
    isActive: v.boolean(),
    isBanned: v.boolean(),
    bannedReason: v.optional(v.string()),
    updatedAt: v.number(),
  }).index("by_user", ["userId"]),
    
  settings: defineTable({
    key: v.string(),
    value: v.string(),
  }).index("by_key", ["key"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
