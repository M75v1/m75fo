import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";
import { toast } from "sonner";

export default function AdminPage() {
  const orders = useQuery(api.orders.getAllOrders);
  const stats = useQuery(api.admin.getStats);
  const users = useQuery(api.admin.getAllUsers);
  const payments = useQuery(api.admin.getPaymentHistory);
  const emailLogs = useQuery(api.admin.getEmailLogs);
  
  const updateOrderStatus = useMutation(api.orders.updateOrderStatus);
  const toggleUserBan = useMutation(api.admin.toggleUserBan);
  
  const [currentTab, setCurrentTab] = useState("dashboard");
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");

  const handleStatusUpdate = async (orderId: string, status: "approved" | "rejected" | "completed" | "processing" | "shipped") => {
    try {
      await updateOrderStatus({
        orderId: orderId as any,
        status,
        rejectionReason: status === "rejected" ? rejectionReason : undefined,
      });
      toast.success("تم تحديث حالة الطلب بنجاح");
      setSelectedOrder(null);
      setRejectionReason("");
    } catch (error) {
      toast.error("حدث خطأ أثناء تحديث الطلب");
    }
  };

  const handleToggleBan = async (userId: string, isBanned: boolean) => {
    try {
      await toggleUserBan({
        userId: userId as any,
        isBanned: !isBanned,
        reason: !isBanned ? "تم تعطيل الحساب من قبل الإدارة" : undefined,
      });
      toast.success(isBanned ? "تم إلغاء التعطيل" : "تم تعطيل الحساب");
    } catch (error) {
      toast.error("حدث خطأ");
    }
  };

  if (!orders || !stats) {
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
      case "processing":
        return "جاري المعالجة";
      case "shipped":
        return "تم الإرسال";
      default:
        return status;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">🎛️ لوحة تحكم المشرف</h1>
        <p className="text-gray-400 text-lg">إدارة شاملة للمتجر</p>
      </div>

      {/* الإحصائيات الرئيسية */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-600/20 to-blue-700/20 backdrop-blur-sm border border-blue-500/30 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-400 text-sm mb-1">إجمالي الطلبات</p>
              <p className="text-white text-3xl font-bold">{stats.totalOrders}</p>
            </div>
            <div className="text-4xl opacity-20">📦</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-600/20 to-green-700/20 backdrop-blur-sm border border-green-500/30 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-400 text-sm mb-1">إجمالي الأرباح</p>
              <p className="text-white text-3xl font-bold">{stats.totalRevenue.toLocaleString("ar-MA")} د.م</p>
            </div>
            <div className="text-4xl opacity-20">💰</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-600/20 to-purple-700/20 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-400 text-sm mb-1">المستخدمين</p>
              <p className="text-white text-3xl font-bold">{stats.totalUsers}</p>
            </div>
            <div className="text-4xl opacity-20">👥</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-pink-600/20 to-pink-700/20 backdrop-blur-sm border border-pink-500/30 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-pink-400 text-sm mb-1">المتابعون</p>
              <p className="text-white text-3xl font-bold">{(stats.totalFollowers / 1000).toFixed(1)}K</p>
            </div>
            <div className="text-4xl opacity-20">⭐</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {[
          { id: "dashboard", label: "📊 لوحة التحكم" },
          { id: "orders", label: "📦 الطلبات" },
          { id: "payments", label: "💳 المدفوعات" },
          { id: "users", label: "👥 المستخدمين" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setCurrentTab(tab.id)}
            className={`px-6 py-2 rounded-lg font-semibold transition-all whitespace-nowrap ${
              currentTab === tab.id
                ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Dashboard */}
      {currentTab === "dashboard" && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-black/30 border border-yellow-500/20 rounded-lg p-4 text-center">
              <p className="text-yellow-400 font-bold text-2xl">{stats.pendingOrders}</p>
              <p className="text-gray-400 text-sm">في الانتظار</p>
            </div>
            <div className="bg-black/30 border border-blue-500/20 rounded-lg p-4 text-center">
              <p className="text-blue-400 font-bold text-2xl">{stats.paidOrders}</p>
              <p className="text-gray-400 text-sm">تم الدفع</p>
            </div>
            <div className="bg-black/30 border border-green-500/20 rounded-lg p-4 text-center">
              <p className="text-green-400 font-bold text-2xl">{stats.completedOrders}</p>
              <p className="text-gray-400 text-sm">مكتملة</p>
            </div>
            <div className="bg-black/30 border border-purple-500/20 rounded-lg p-4 text-center">
              <p className="text-purple-400 font-bold text-2xl">{stats.averageOrderValue.toFixed(0)} د.م</p>
              <p className="text-gray-400 text-sm">متوسط الطلب</p>
            </div>
          </div>
        </div>
      )}

      {/* Orders */}
      {currentTab === "orders" && (
        <div className="space-y-6">
          {orders.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400">لا توجد طلبات</p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order._id}
                className="bg-black/30 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6 hover:border-purple-500/40 transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">
                      {order.product?.name}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      #{order._id.slice(-8)} | {order.customer?.email}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-2 lg:mt-0">
                    {order.isPaid && (
                      <div className="px-2 py-1 bg-green-500/20 border border-green-500/30 rounded text-xs text-green-400 font-semibold">
                        ✓ مدفوع
                      </div>
                    )}
                    <div className={`px-3 py-1 rounded-full border text-sm font-medium ${getStatusColor(order.status)}`}>
                      {getStatusText(order.status)}
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-5 gap-4 mb-6">
                  <div>
                    <p className="text-gray-400 text-xs mb-1">الكمية</p>
                    <p className="text-white font-semibold">{order.quantity.toLocaleString("ar-MA")}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-1">السعر</p>
                    <p className="text-white font-semibold">{order.totalPrice} د.م</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-1">Instagram</p>
                    <p className="text-white font-semibold">{order.instagramUsername}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-1">الدفع</p>
                    <p className="text-white">{order.paymentMethod === "paypal" ? "PayPal" : "بنكي"}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-1">الحالة</p>
                    <p className="text-white">{getStatusText(order.status)}</p>
                  </div>
                </div>

                {order.status === "in_review" && order.isPaid && (
                  <div className="flex flex-col sm:flex-row gap-2 mb-4">
                    <button
                      onClick={() => handleStatusUpdate(order._id, "approved")}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-semibold"
                    >
                      ✓ موافقة
                    </button>
                    <button
                      onClick={() => setSelectedOrder(order._id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-semibold"
                    >
                      ✕ رفض
                    </button>
                  </div>
                )}

                {order.status === "approved" && (
                  <div className="flex gap-2 mb-4">
                    <button
                      onClick={() => handleStatusUpdate(order._id, "completed")}
                      className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-semibold"
                    >
                      ✓ مكتمل
                    </button>
                  </div>
                )}

                {selectedOrder === order._id && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mt-4">
                    <label className="block text-red-400 text-sm mb-2 font-semibold">
                      سبب الرفض
                    </label>
                    <textarea
                      value={rejectionReason}
                      onChange={(e) => setRejectionReason(e.target.value)}
                      className="w-full px-3 py-2 bg-gray-800 border border-red-500/30 rounded text-white text-sm mb-3"
                      placeholder="اكتب سبب الرفض..."
                      rows={2}
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleStatusUpdate(order._id, "rejected")}
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-semibold"
                      >
                        تأكيد الرفض
                      </button>
                      <button
                        onClick={() => {
                          setSelectedOrder(null);
                          setRejectionReason("");
                        }}
                        className="flex-1 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors text-sm"
                      >
                        إلغاء
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* Payments */}
      {currentTab === "payments" && payments && (
        <div className="space-y-4">
          {payments.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400">لا توجد مدفوعات</p>
            </div>
          ) : (
            payments.map((payment) => (
              <div
                key={payment._id}
                className="bg-black/30 backdrop-blur-sm border border-green-500/20 rounded-lg p-4"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="text-white font-semibold">{payment.customer?.email}</p>
                    <p className="text-gray-400 text-sm">Instagram: {payment.order?.instagramUsername}</p>
                  </div>
                  <div className={`px-3 py-1 rounded text-sm font-semibold ${getStatusColor(payment.status)}`}>
                    {getStatusText(payment.status)}
                  </div>
                </div>
                <div className="flex justify-between">
                  <p className="text-gray-400 text-sm">
                    {payment.amount.toLocaleString("ar-MA")} {payment.currency}
                  </p>
                  <p className="text-gray-400 text-xs">
                    {new Date(payment.createdAt).toLocaleDateString("ar-MA")}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Users */}
      {currentTab === "users" && users && (
        <div className="space-y-4">
          {users.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400">لا يوجد مستخدمين</p>
            </div>
          ) : (
            users.map((user) => (
              <div
                key={user._id}
                className="bg-black/30 backdrop-blur-sm border border-purple-500/20 rounded-lg p-4"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <p className="text-white font-semibold">{user.email}</p>
                    <p className="text-gray-400 text-sm">
                      الطلبات: {user.orderCount} | الإنفاق: {user.stats?.totalSpent?.toLocaleString("ar-MA") || 0} د.م
                    </p>
                  </div>
                  <button
                    onClick={() => handleToggleBan(user._id, user.stats?.isBanned)}
                    className={`px-3 py-1 rounded text-sm font-semibold transition-all ${
                      user.stats?.isBanned
                        ? "bg-gray-600 hover:bg-gray-700 text-white"
                        : "bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30"
                    }`}
                  >
                    {user.stats?.isBanned ? "إلغاء التعطيل" : "تعطيل"}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
