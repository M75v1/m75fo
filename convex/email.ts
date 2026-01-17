import sgMail from "@sendgrid/mail";

sgMail.setApiKey(process.env.SENDGRID_API_KEY || "");

export interface EmailParams {
  to: string;
  subject: string;
  html: string;
  type: "order_confirmation" | "payment_received" | "order_approved" | "order_rejected" | "order_completed";
}

export async function sendEmail(params: EmailParams) {
  try {
    await sgMail.send({
      to: params.to,
      from: process.env.SENDGRID_FROM_EMAIL || "noreply@store.com",
      subject: params.subject,
      html: params.html,
    });
    return { success: true };
  } catch (error) {
    console.error("SendGrid error:", error);
    return { success: false, error };
  }
}

export function getOrderConfirmationEmail(
  instagramUsername: string,
  quantity: number,
  totalPrice: number,
  orderId: string
): string {
  return `
    <div style="direction: rtl; font-family: Arial, sans-serif; max-width: 600px; margin: auto; background: #f5f5f5; padding: 20px; border-radius: 10px;">
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 10px 10px 0 0; text-align: right;">
        <h1 style="margin: 0; font-size: 28px;">تأكيد الطلب ✓</h1>
        <p style="margin: 10px 0 0 0; opacity: 0.9;">شكراً لطلبك</p>
      </div>
      
      <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px;">
        <h2 style="color: #333; margin-bottom: 20px;">تفاصيل الطلب</h2>
        
        <div style="background: #f9f9f9; padding: 15px; border-right: 4px solid #667eea; margin-bottom: 20px;">
          <p style="margin: 8px 0;"><strong>رقم الطلب:</strong> ${orderId}</p>
          <p style="margin: 8px 0;"><strong>اسم المستخدم:</strong> ${instagramUsername}</p>
          <p style="margin: 8px 0;"><strong>الكمية:</strong> ${quantity.toLocaleString("ar-MA")} متابع</p>
          <p style="margin: 8px 0; font-size: 20px;"><strong>المبلغ الكلي:</strong> ${totalPrice.toLocaleString("ar-MA")} درهم</p>
        </div>

        <div style="background: #fffbea; padding: 15px; border-right: 4px solid #f59e0b; margin-bottom: 20px; border-radius: 5px;">
          <p style="margin: 0; color: #92400e;"><strong>⏱️ الحالة الحالية:</strong> قيد المراجعة</p>
          <p style="margin: 8px 0 0 0; color: #92400e; font-size: 14px;">سيتم مراجعة طلبك وتحديثك قريباً</p>
        </div>

        <p style="color: #666; font-size: 14px; margin: 20px 0; text-align: right;">
          يمكنك تتبع حالة طلبك من خلال حسابك في المتجر.
        </p>

        <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; text-align: center; margin-top: 20px;">
          <p style="margin: 0; color: #666; font-size: 13px;">إذا كان لديك أي استفسار، تواصل معنا</p>
        </div>
      </div>
      
      <div style="text-align: center; padding: 20px; color: #999; font-size: 12px;">
        <p style="margin: 0;">© 2024 متجرنا الإلكتروني. جميع الحقوق محفوظة</p>
      </div>
    </div>
  `;
}

export function getPaymentReceivedEmail(
  instagramUsername: string,
  amount: number,
  orderId: string
): string {
  return `
    <div style="direction: rtl; font-family: Arial, sans-serif; max-width: 600px; margin: auto; background: #f5f5f5; padding: 20px; border-radius: 10px;">
      <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 30px; border-radius: 10px 10px 0 0; text-align: right;">
        <h1 style="margin: 0; font-size: 28px;">تم استلام الدفع ✓</h1>
        <p style="margin: 10px 0 0 0; opacity: 0.9;">شكراً على دفعك</p>
      </div>
      
      <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px;">
        <h2 style="color: #333; margin-bottom: 20px;">تفاصيل الدفع</h2>
        
        <div style="background: #d1fae5; padding: 15px; border-right: 4px solid #10b981; margin-bottom: 20px; border-radius: 5px;">
          <p style="margin: 0; color: #065f46; font-size: 18px;"><strong>✓ تم استلام الدفع بنجاح</strong></p>
          <p style="margin: 8px 0 0 0; color: #065f46;">المبلغ: ${amount.toLocaleString("ar-MA")} درهم</p>
        </div>

        <div style="background: #f9f9f9; padding: 15px; border-right: 4px solid #667eea; margin-bottom: 20px;">
          <p style="margin: 8px 0;"><strong>رقم الطلب:</strong> ${orderId}</p>
          <p style="margin: 8px 0;"><strong>اسم المستخدم:</strong> ${instagramUsername}</p>
        </div>

        <p style="color: #666; font-size: 14px; margin: 20px 0; text-align: right;">
          سيتم معالجة طلبك الآن وسيصل إليك التحديث قريباً.
        </p>
      </div>
    </div>
  `;
}

export function getOrderApprovedEmail(
  instagramUsername: string,
  quantity: number,
  orderId: string
): string {
  return `
    <div style="direction: rtl; font-family: Arial, sans-serif; max-width: 600px; margin: auto; background: #f5f5f5; padding: 20px; border-radius: 10px;">
      <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 30px; border-radius: 10px 10px 0 0; text-align: right;">
        <h1 style="margin: 0; font-size: 28px;">تمت الموافقة على الطلب ✓</h1>
        <p style="margin: 10px 0 0 0; opacity: 0.9;">جاري المعالجة</p>
      </div>
      
      <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px;">
        <h2 style="color: #333; margin-bottom: 20px;">تفاصيل الطلب المعتمد</h2>
        
        <div style="background: #d1fae5; padding: 15px; border-right: 4px solid #10b981; margin-bottom: 20px; border-radius: 5px;">
          <p style="margin: 0; color: #065f46;"><strong>تم الموافقة على طلبك</strong></p>
          <p style="margin: 8px 0 0 0; color: #065f46; font-size: 14px;">سيتم إرسال ${quantity.toLocaleString("ar-MA")} متابع إلى حسابك قريباً</p>
        </div>

        <div style="background: #f9f9f9; padding: 15px; border-right: 4px solid #667eea; margin-bottom: 20px;">
          <p style="margin: 8px 0;"><strong>رقم الطلب:</strong> ${orderId}</p>
          <p style="margin: 8px 0;"><strong>اسم المستخدم:</strong> ${instagramUsername}</p>
        </div>
      </div>
    </div>
  `;
}

export function getOrderRejectedEmail(
  instagramUsername: string,
  orderId: string,
  reason: string
): string {
  return `
    <div style="direction: rtl; font-family: Arial, sans-serif; max-width: 600px; margin: auto; background: #f5f5f5; padding: 20px; border-radius: 10px;">
      <div style="background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); color: white; padding: 30px; border-radius: 10px 10px 0 0; text-align: right;">
        <h1 style="margin: 0; font-size: 28px;">تم رفض الطلب</h1>
        <p style="margin: 10px 0 0 0; opacity: 0.9;">يرجى المراجعة</p>
      </div>
      
      <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px;">
        <h2 style="color: #333; margin-bottom: 20px;">تفاصيل الرفض</h2>
        
        <div style="background: #fee2e2; padding: 15px; border-right: 4px solid #ef4444; margin-bottom: 20px; border-radius: 5px;">
          <p style="margin: 0; color: #7f1d1d;"><strong>❌ تم رفض طلبك</strong></p>
          <p style="margin: 8px 0 0 0; color: #7f1d1d;"><strong>السبب:</strong> ${reason}</p>
        </div>

        <div style="background: #f9f9f9; padding: 15px; border-right: 4px solid #667eea; margin-bottom: 20px;">
          <p style="margin: 8px 0;"><strong>رقم الطلب:</strong> ${orderId}</p>
          <p style="margin: 8px 0;"><strong>اسم المستخدم:</strong> ${instagramUsername}</p>
        </div>

        <p style="color: #666; font-size: 14px; margin: 20px 0; text-align: right;">
          يمكنك التواصل معنا للاستفسار عن السبب أو محاولة طلب جديد.
        </p>
      </div>
    </div>
  `;
}
