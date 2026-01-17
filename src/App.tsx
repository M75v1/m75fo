import { Authenticated, Unauthenticated, useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { useState, useEffect } from "react";
import HomePage from "./components/HomePage";
import ProductsPage from "./components/ProductsPage";
import OrdersPage from "./components/OrdersPage";
import AdminPage from "./components/AdminPage";
import TermsPage from "./components/TermsPage";
import ContactPage from "./components/ContactPage";
import MobileMenu from "./components/MobileMenu";
import Footer from "./components/Footer";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const loggedInUser = useQuery(api.auth.loggedInUser);
  const initProducts = useMutation(api.products.init);

  // Initialize products on app load
  useEffect(() => {
    initProducts();
  }, [initProducts]);

  const isAdmin = loggedInUser?.email === "M75@gmail.com";

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900" dir="rtl">
      <nav className="bg-black/50 backdrop-blur-sm border-b border-purple-500/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-reverse space-x-8">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                متجر انستغرام
              </h1>
              <div className="hidden md:flex space-x-reverse space-x-6">
                <button
                  onClick={() => setCurrentPage("home")}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPage === "home"
                      ? "text-purple-400 bg-purple-400/10"
                      : "text-gray-300 hover:text-purple-400"
                  }`}
                >
                  الرئيسية
                </button>
                <button
                  onClick={() => setCurrentPage("products")}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPage === "products"
                      ? "text-purple-400 bg-purple-400/10"
                      : "text-gray-300 hover:text-purple-400"
                  }`}
                >
                  المنتجات
                </button>
                <Authenticated>
                  <button
                    onClick={() => setCurrentPage("orders")}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      currentPage === "orders"
                        ? "text-purple-400 bg-purple-400/10"
                        : "text-gray-300 hover:text-purple-400"
                    }`}
                  >
                    طلباتي
                  </button>
                  {isAdmin && (
                    <button
                      onClick={() => setCurrentPage("admin")}
                      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        currentPage === "admin"
                          ? "text-purple-400 bg-purple-400/10"
                          : "text-gray-300 hover:text-purple-400"
                      }`}
                    >
                      لوحة التحكم
                    </button>
                  )}
                </Authenticated>
                <button
                  onClick={() => setCurrentPage("terms")}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPage === "terms"
                      ? "text-purple-400 bg-purple-400/10"
                      : "text-gray-300 hover:text-purple-400"
                  }`}
                >
                  الشروط
                </button>
                <button
                  onClick={() => setCurrentPage("contact")}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPage === "contact"
                      ? "text-purple-400 bg-purple-400/10"
                      : "text-gray-300 hover:text-purple-400"
                  }`}
                >
                  اتصل بنا
                </button>
              </div>
            </div>
            
            <div className="flex items-center space-x-reverse space-x-4">
              <Authenticated>
                <span className="hidden sm:block text-gray-300 text-sm">
                  مرحباً، {loggedInUser?.email}
                </span>
                <SignOutButton />
              </Authenticated>
              <Unauthenticated>
                <button
                  onClick={() => setCurrentPage("login")}
                  className="hidden sm:block bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  تسجيل الدخول
                </button>
              </Unauthenticated>
              
              <MobileMenu 
                currentPage={currentPage}
                onNavigate={setCurrentPage}
                isAdmin={isAdmin}
                userEmail={loggedInUser?.email}
              />
            </div>
          </div>
        </div>
      </nav>

      <main className="min-h-screen">
        {currentPage === "home" && <HomePage onNavigate={setCurrentPage} />}
        {currentPage === "products" && <ProductsPage />}
        {currentPage === "orders" && (
          <Authenticated>
            <OrdersPage onNavigate={setCurrentPage} />
          </Authenticated>
        )}
        {currentPage === "admin" && isAdmin && (
          <Authenticated>
            <AdminPage />
          </Authenticated>
        )}
        {currentPage === "terms" && <TermsPage />}
        {currentPage === "contact" && <ContactPage />}
        {currentPage === "login" && (
          <Unauthenticated>
            <div className="flex items-center justify-center min-h-screen">
              <div className="max-w-md w-full mx-4">
                <div className="bg-black/30 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-white mb-2">تسجيل الدخول</h2>
                    <p className="text-gray-400">ادخل إلى حسابك لإدارة طلباتك</p>
                  </div>
                  <SignInForm />
                </div>
              </div>
            </div>
          </Unauthenticated>
        )}
      </main>

      <Footer />
      <Toaster position="top-center" />
    </div>
  );
}
