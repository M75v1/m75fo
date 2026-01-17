import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

interface PaymentCheckoutProps {
  orderId: string;
  totalPrice: number;
  instagramUsername: string;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function PaymentCheckout({
  orderId,
  totalPrice,
  instagramUsername,
  onSuccess,
  onCancel,
}: PaymentCheckoutProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("paypal");
  const createPayment = useMutation(api.orders.createPayPalPayment);
  const completePayment = useMutation(api.orders.completePayment);

  const handlePayPalPayment = async () => {
    setIsLoading(true);
    try {
      const returnUrl = `${import.meta.env.VITE_APP_URL}/payment/success`;
      const cancelUrl = `${import.meta.env.VITE_APP_URL}/payment/cancel`;

      // Create PayPal order
      const paypalOrderId = await createPayment({
        orderId: orderId as any,
        amount: totalPrice,
        returnUrl,
        cancelUrl,
      });

      // Redirect to PayPal
      if (paypalOrderId) {
        window.location.href = `https://www.paypal.com/checkoutnow?token=${paypalOrderId}`;
      }
    } catch (error) {
      toast.error("حدث خطأ في إنشاء الدفعة. يرجى المحاولة مجددا");
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-black/30 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
      <h2 className="text-2xl font-bold text-white mb-6">الدفع</h2>

      <div className="space-y-4 mb-8">
        <div className="bg-gray-800/50 rounded-lg p-4">
          <p className="text-gray-400 text-sm mb-1">اسم المستخدم</p>
          <p className="text-white font-semibold">{instagramUsername}</p>
        </div>

        <div className="bg-gray-800/50 rounded-lg p-4">
          <p className="text-gray-400 text-sm mb-1">المبلغ المستحق</p>
          <p className="text-white font-bold text-2xl">
            {totalPrice.toLocaleString("ar-MA")} درهم
          </p>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-white font-semibold mb-4">طريقة الدفع</h3>
        
        <div className="space-y-3">
          <label className="flex items-center p-4 border-2 border-purple-500/30 rounded-lg cursor-pointer hover:border-purple-500/60 transition-colors bg-gray-800/30">
            <input
              type="radio"
              name="payment"
              value="paypal"
              checked={paymentMethod === "paypal"}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-4 h-4"
            />
            <div className="mr-3">
              <div className="text-white font-semibold">PayPal</div>
              <div className="text-gray-400 text-sm">آمن وسريع</div>
            </div>
          </label>

          <label className="flex items-center p-4 border-2 border-gray-700 rounded-lg cursor-pointer hover:border-gray-600 transition-colors bg-gray-800/30 opacity-50">
            <input
              type="radio"
              name="payment"
              value="card"
              disabled
              className="w-4 h-4"
            />
            <div className="mr-3">
              <div className="text-white font-semibold">بطاقة ائتمان</div>
              <div className="text-gray-400 text-sm">قريباً</div>
            </div>
          </label>

          <label className="flex items-center p-4 border-2 border-gray-700 rounded-lg cursor-pointer hover:border-gray-600 transition-colors bg-gray-800/30 opacity-50">
            <input
              type="radio"
              name="payment"
              value="bank"
              disabled
              className="w-4 h-4"
            />
            <div className="mr-3">
              <div className="text-white font-semibold">تحويل بنكي</div>
              <div className="text-gray-400 text-sm">قريباً</div>
            </div>
          </label>
        </div>
      </div>

      <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 mb-8">
        <p className="text-blue-400 text-sm">
          سيتم توجيهك إلى PayPal لإكمال الدفع بشكل آمن
        </p>
      </div>

      <div className="flex gap-4">
        <button
          onClick={handlePayPalPayment}
          disabled={isLoading}
          className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 text-white px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              جاري التحضير...
            </>
          ) : (
            <>
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-. 9-2-2zm10-2v-2H9.9c-.6 0-1-.4-1-1V9c0-.6.4-1 1-1h8.6l.8-4H6l1.9 2H4c-.6 0-1 .4-1 1v2c0 .6.4 1 1 1h1v2H4c-.6 0-1 .4-1 1v2c0 .6.4 1 1 1h1v2c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-2h1c1.1 0 2-.9 2-2v-2c0-1.1-.9-2-2-2zm-2 4H9v-2h6v2z" />
              </svg>
              ادفع الآن
            </>
          )}
        </button>
        <button
          onClick={onCancel}
          className="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition-all"
        >
          إلغاء
        </button>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-700">
        <p className="text-gray-400 text-xs text-center">
          بموافقتك على المتابعة، أنت توافق على شروط الخدمة وسياسة الخصوصية
        </p>
      </div>
    </div>
  );
}
