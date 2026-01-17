import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import PaymentCheckout from "./PaymentCheckout";

export default function ProductsPage() {
  const products = useQuery(api.products.list);
  const createOrder = useMutation(api.orders.create);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(100);
  
  const calculatePrice = useQuery(
    api.products.calculatePrice,
    selectedProduct && quantity >= 100
      ? { productId: selectedProduct as any, quantity }
      : "skip"
  );
  const [instagramUsername, setInstagramUsername] = useState("");
  const [isOrdering, setIsOrdering] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [currentOrderId, setCurrentOrderId] = useState<string | null>(null);
  const [currentOrderPrice, setCurrentOrderPrice] = useState(0);

  const handleCreateOrder = async () => {
    if (!selectedProduct || !instagramUsername.trim()) {
      toast.error("يرجى ملء جميع الحقول المطلوبة");
      return;
    }

    if (!instagramUsername.startsWith("@")) {
      toast.error("يجب أن يبدأ اسم المستخدم بـ @");
      return;
    }

    setIsOrdering(true);
    try {
      const orderId = await createOrder({
        productId: selectedProduct as any,
        quantity,
        instagramUsername,
        paymentMethod: "paypal",
      });

      const totalPrice = Math.ceil(quantity * 0.03);
      setCurrentOrderId(orderId);
      setCurrentOrderPrice(totalPrice);
      setShowPayment(true);
      toast.success("تم إنشاء الطلب! الآن انتقل إلى الدفع");
    } catch (error) {
      toast.error("حدث خطأ أثناء إنشاء الطلب");
    } finally {
      setIsOrdering(false);
    }
  };

  if (!products) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (showPayment && currentOrderId) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <PaymentCheckout
          orderId={currentOrderId}
          totalPrice={currentOrderPrice}
          instagramUsername={instagramUsername}
          onSuccess={() => {
            toast.success("تم الدفع بنجاح!");
            setShowPayment(false);
            setInstagramUsername("");
            setQuantity(100);
          }}
          onCancel={() => {
            setShowPayment(false);
          }}
        />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">منتجاتنا</h1>
        <p className="text-gray-400 text-lg">اختر الباقة المناسبة لك وادفع بأمان</p>
      </div>

      {products.map((product) => (
        <div
          key={product._id}
          className="bg-black/30 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-6">{product.name}</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Product Configuration */}
            <div>
              <div className="mb-6">
                <label className="block text-white font-semibold mb-2">
                  عدد المتابعين ({product.minQuantity.toLocaleString("ar-MA")} - {product.maxQuantity.toLocaleString("ar-MA")})
                </label>
                <input
                  type="number"
                  min={product.minQuantity}
                  max={product.maxQuantity}
                  step="100"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  onFocus={() => setSelectedProduct(product._id)}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none"
                />
              </div>

              <div className="mb-6">
                <label className="block text-white font-semibold mb-2">
                  اسم المستخدم على Instagram
                </label>
                <input
                  type="text"
                  placeholder="@username"
                  value={instagramUsername}
                  onChange={(e) => setInstagramUsername(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none"
                />
              </div>

              <div className="bg-purple-900/30 border border-purple-500/30 rounded-lg p-4">
                <p className="text-purple-300 text-sm">
                  ✓ آمن وموثوق<br />
                  ✓ دفع فوري عبر PayPal<br />
                  ✓ ضمان رضا العملاء
                </p>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-gray-800/50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">ملخص الطلب</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-400">المنتج:</span>
                  <span className="text-white font-medium">{product.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">الكمية:</span>
                  <span className="text-white font-medium">{quantity.toLocaleString("ar-MA")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">السعر للمتابع الواحد:</span>
                  <span className="text-white font-medium">0.03 د.م</span>
                </div>
                <div className="h-px bg-gray-700 my-3"></div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300 font-semibold">المبلغ الإجمالي:</span>
                  <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                    {Math.ceil(quantity * 0.03)} د.م
                  </span>
                </div>
              </div>

              <button
                onClick={handleCreateOrder}
                disabled={isOrdering || !instagramUsername.trim() || !selectedProduct}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
              >
                {isOrdering ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    جاري المعالجة...
                  </>
                ) : (
                  <>
                    💳 اطلب الآن
                  </>
                )}
              </button>

              <p className="text-gray-400 text-xs mt-4 text-center">
                سيتم توجيهك إلى PayPal لإكمال الدفع بأمان
              </p>
            </div>
          </div>
        </div>
      ))}

      <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-6 mt-12">
        <h3 className="text-white font-semibold mb-2">ℹ️ كيفية الطلب</h3>
        <ol className="text-gray-300 text-sm space-y-1 list-decimal list-inside">
          <li>اختر عدد المتابعين المراد شراؤهم</li>
          <li>أدخل اسم حسابك على Instagram</li>
          <li>اضغط على "اطلب الآن"</li>
          <li>أكمل الدفع عبر PayPal</li>
          <li>سيتم معالجة طلبك خلال 24 ساعة</li>
        </ol>
      </div>
    </div>
  );
}
