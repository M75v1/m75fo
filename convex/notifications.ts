import { action } from "./_generated/server";
import { v } from "convex/values";

export const sendOrderEmail = action({
  args: {
    orderId: v.id("orders"),
    customerEmail: v.string(),
    orderDetails: v.object({
      productName: v.string(),
      quantity: v.number(),
      totalPrice: v.number(),
      instagramUsername: v.string(),
      paymentMethod: v.string(),
    }),
  },
  handler: async (ctx, args) => {
    // This would integrate with an email service like Resend, SendGrid, etc.
    // For now, we'll simulate sending an email
    
    const emailContent = `
      طلب جديد - متجر انستغرام
      
      تفاصيل الطلب:
      - رقم الطلب: ${args.orderId}
      - المنتج: ${args.orderDetails.productName}
      - الكمية: ${args.orderDetails.quantity.toLocaleString()} متابع
      - السعر الإجمالي: ${args.orderDetails.totalPrice} درهم
      - اسم المستخدم: ${args.orderDetails.instagramUsername}
      - طريقة الدفع: ${args.orderDetails.paymentMethod}
      - بريد العميل: ${args.customerEmail}
      
      يرجى مراجعة الطلب في لوحة التحكم.
    `;
    
    console.log("Email would be sent to mo7am5dyt@gmail.com:");
    console.log(emailContent);
    
    return { success: true, message: "Email notification sent" };
  },
});

export const sendStatusUpdateEmail = action({
  args: {
    customerEmail: v.string(),
    orderId: v.id("orders"),
    status: v.string(),
    rejectionReason: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let emailContent = `
      تحديث حالة الطلب - متجر انستغرام
      
      رقم الطلب: ${args.orderId}
      الحالة الجديدة: ${args.status}
    `;
    
    if (args.status === "approved") {
      emailContent += `
      
      تمت الموافقة على طلبك! سنبدأ في التسليم خلال 24-48 ساعة.
      `;
    } else if (args.status === "rejected" && args.rejectionReason) {
      emailContent += `
      
      تم رفض طلبك للسبب التالي: ${args.rejectionReason}
      يمكنك التواصل معنا لمزيد من التوضيح.
      `;
    } else if (args.status === "completed") {
      emailContent += `
      
      تم تسليم طلبك بنجاح! شكراً لاختيارك متجرنا.
      `;
    }
    
    console.log(`Email would be sent to ${args.customerEmail}:`);
    console.log(emailContent);
    
    return { success: true, message: "Status update email sent" };
  },
});
