import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

interface OrdersPageProps {
  onNavigate?: (page: string) => void;
}

export default function OrdersPage({ onNavigate }: OrdersPageProps) {
  const orders = useQuery(api.orders.getUserOrders);

  if (!orders) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "text-yellow-400 bg-yellow-400/10 border-yellow-400/20";
      case "in_review":
        return "text-blue-400 bg-blue-400/10 border-blue-400/20";
      case "approved":
        return "text-green-400 bg-green-400/10 border-green-400/20";
      case "rejected":
        return "text-red-400 bg-red-400/10 border-red-400/20";
      case "completed":
        return "text-purple-400 bg-purple-400/10 border-purple-400/20";
      default:
        return "text-gray-400 bg-gray-400/10 border-gray-400/20";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending":
        return "في الانتظار";
      case "in_review":
        return "قيد المراجعة";
      case "approved":
        return "تمت الموافقة";
      case "rejected":
        return "مرفوض";
      case "completed":
        return "مكتمل";
      default:
        return status;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">طلباتي</h1>
        <p className="text-gray-400 text-lg">تتبع حالة طلباتك</p>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">لا توجد طلبات</h3>
          <p className="text-gray-400 mb-6">لم تقم بإنشاء أي طلبات بعد</p>
          <button 
            onClick={() => onNavigate?.("products")}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-lg font-semibold transition-all"
          >
            تسوق الآن
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-black/30 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6 hover:border-purple-500/40 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-1">
                    {order.product?.name}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    طلب رقم: {order._id.slice(-8)}
                  </p>
                </div>
                <div className={`px-3 py-1 rounded-full border text-sm font-medium ${getStatusColor(order.status)}`}>
                  {getStatusText(order.status)}
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-4">
                <div>
                  <p className="text-gray-400 text-sm">الكمية</p>
                  <p className="text-white font-semibold">{order.quantity.toLocaleString()} متابع</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">السعر الإجمالي</p>
                  <p className="text-white font-semibold">{order.totalPrice} درهم</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">اسم المستخدم</p>
                  <p className="text-white font-semibold">{order.instagramUsername}</p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">طريقة الدفع</p>
                  <p className="text-white">{order.paymentMethod === "paypal" ? "PayPal" : "تحويل بنكي"}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">تاريخ الطلب</p>
                  <p className="text-white">
                    {new Date(order._creationTime).toLocaleDateString("ar-SA")}
                  </p>
                </div>
              </div>

              {order.status === "rejected" && order.rejectionReason && (
                <div className="mt-4 p-4 bg-red-900/30 border border-red-500/30 rounded-lg">
                  <p className="text-red-300 text-sm">
                    <strong>سبب الرفض:</strong> {order.rejectionReason}
                  </p>
                </div>
              )}

              {order.status === "approved" && (
                <div className="mt-4 p-4 bg-green-900/30 border border-green-500/30 rounded-lg">
                  <p className="text-green-300 text-sm">
                    <strong>تمت الموافقة على طلبك!</strong> سيتم البدء في التسليم قريباً
                  </p>
                </div>
              )}

              {order.status === "completed" && (
                <div className="mt-4 p-4 bg-purple-900/30 border border-purple-500/30 rounded-lg">
                  <p className="text-purple-300 text-sm">
                    <strong>تم تسليم طلبك بنجاح!</strong> شكراً لاختيارك متجرنا
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
