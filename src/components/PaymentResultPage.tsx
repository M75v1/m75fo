import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

export default function PaymentResultPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<"processing" | "success" | "error">("processing");
  
  const orderId = searchParams.get("orderId");
  const paypalOrderId = searchParams.get("token");
  const completePayment = useMutation(api.orders.completePayment);

  useEffect(() => {
    const processPayment = async () => {
      if (!orderId || !paypalOrderId) {
        setStatus("error");
        toast.error("معلومات الدفع غير كاملة");
        return;
      }

      try {
        await completePayment({
          orderId: orderId as any,
          paypalOrderId,
        });
        setStatus("success");
        toast.success("تم الدفع بنجاح!");
        setTimeout(() => navigate("/orders"), 3000);
      } catch (error) {
        setStatus("error");
        toast.error("فشل الدفع. يرجى المحاولة مجددا");
      }
    };

    processPayment();
  }, [orderId, paypalOrderId, completePayment, navigate]);

  if (status === "processing") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-white text-lg">جاري معالجة الدفع...</p>
          <p className="text-gray-400 text-sm mt-2">يرجى عدم إغلاق هذه الصفحة</p>
        </div>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center bg-black/30 backdrop-blur-sm border border-green-500/20 rounded-2xl p-12 max-w-md">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-10 h-10 text-green-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">تم الدفع بنجاح!</h1>
          <p className="text-gray-400 mb-6">
            شكراً لك. سيتم معالجة طلبك قريباً
          </p>
          <p className="text-sm text-gray-500 mb-6">
            سيتم إعادة توجيهك إلى صفحة الطلبات في لحظات...
          </p>
          <button
            onClick={() => navigate("/orders")}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-lg font-semibold"
          >
            اذهب إلى الطلبات
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center bg-black/30 backdrop-blur-sm border border-red-500/20 rounded-2xl p-12 max-w-md">
        <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-10 h-10 text-red-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">فشل الدفع</h1>
        <p className="text-gray-400 mb-6">
          حدث خطأ أثناء معالجة الدفع
        </p>
        <div className="flex gap-4">
          <button
            onClick={() => navigate("/products")}
            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-lg font-semibold"
          >
            العودة للمنتجات
          </button>
          <button
            onClick={() => navigate("/orders")}
            className="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold"
          >
            طلباتي
          </button>
        </div>
      </div>
    </div>
  );
}
