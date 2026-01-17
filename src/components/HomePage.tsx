import { useState } from "react";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text text-transparent">
            متجر انستغرام
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
          احصل على متابعين حقيقيين لحسابك على انستغرام بأفضل الأسعار وأعلى جودة
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => onNavigate("products")}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
          >
            تسوق الآن
          </button>
          <button 
            onClick={() => onNavigate("contact")}
            className="border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all"
          >
            تعرف على المزيد
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-black/30 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 text-center hover:border-purple-500/40 transition-all">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-white mb-3">جودة عالية</h3>
          <p className="text-gray-400">متابعين حقيقيين ونشطين من جميع أنحاء العالم</p>
        </div>

        <div className="bg-black/30 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 text-center hover:border-purple-500/40 transition-all">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-white mb-3">تسليم سريع</h3>
          <p className="text-gray-400">نبدأ التسليم خلال 24 ساعة من تأكيد الطلب</p>
        </div>

        <div className="bg-black/30 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 text-center hover:border-purple-500/40 transition-all">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-white mb-3">أسعار تنافسية</h3>
          <p className="text-gray-400">أفضل الأسعار في السوق مع خصومات للكميات الكبيرة</p>
        </div>
      </div>

      {/* Pricing Preview */}
      <div className="bg-black/30 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 mb-16">
        <h2 className="text-3xl font-bold text-center text-white mb-8">أسعارنا المميزة</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-400 mb-2">100 متابع</div>
            <div className="text-3xl font-bold text-white mb-2">3 درهم</div>
            <div className="text-gray-400">للمبتدئين</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-400 mb-2">1,000 متابع</div>
            <div className="text-3xl font-bold text-white mb-2">30 درهم</div>
            <div className="text-gray-400">الأكثر شعبية</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-400 mb-2">10,000 متابع</div>
            <div className="text-3xl font-bold text-white mb-2">250 درهم</div>
            <div className="text-gray-400">للمؤثرين</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-400 mb-2">50,000 متابع</div>
            <div className="text-3xl font-bold text-white mb-2">1,250 درهم</div>
            <div className="text-gray-400">للمحترفين</div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-4">ابدأ رحلتك نحو النجاح اليوم</h2>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
          انضم إلى آلاف العملاء الراضين الذين حققوا نجاحاً باهراً على انستغرام
        </p>
        <button 
          onClick={() => onNavigate("products")}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-12 py-4 rounded-xl text-xl font-semibold transition-all transform hover:scale-105 shadow-lg"
        >
          اطلب الآن
        </button>
      </div>
    </div>
  );
}
