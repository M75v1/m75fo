import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// Initialize products on first load
export const init = mutation({
  args: {},
  handler: async (ctx) => {
    const existing = await ctx.db.query("products").first();
    if (existing) return;
    
    await ctx.db.insert("products", {
      name: "متابعين انستغرام",
      type: "followers",
      minQuantity: 100,
      maxQuantity: 50000,
      pricePerUnit: 0.03,
      isActive: true,
    });
  },
});

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("products")
      .filter((q) => q.eq(q.field("isActive"), true))
      .collect();
  },
});

export const calculatePrice = query({
  args: { 
    productId: v.id("products"),
    quantity: v.number() 
  },
  handler: async (ctx, args) => {
    const product = await ctx.db.get(args.productId);
    if (!product) {
      throw new Error("المنتج غير موجود");
    }
    
    if (args.quantity < product.minQuantity || args.quantity > product.maxQuantity) {
      throw new Error(`الكمية يجب أن تكون بين ${product.minQuantity} و ${product.maxQuantity}`);
    }
    
    // Tiered pricing for Instagram followers
    let pricePerFollower = 0.03; // 3 dirhams per 100 followers = 0.03 per follower
    
    if (args.quantity >= 10000) {
      pricePerFollower = 0.025; // Discount for large orders
    } else if (args.quantity >= 5000) {
      pricePerFollower = 0.028;
    }
    
    const totalPrice = Math.ceil(args.quantity * pricePerFollower);
    return { totalPrice, pricePerFollower };
  },
});

export const seedProducts = mutation({
  args: {},
  handler: async (ctx) => {
    const existing = await ctx.db.query("products").first();
    if (existing) return;
    
    await ctx.db.insert("products", {
      name: "متابعين انستغرام",
      type: "followers",
      minQuantity: 100,
      maxQuantity: 50000,
      pricePerUnit: 0.03,
      isActive: true,
    });
  },
});
