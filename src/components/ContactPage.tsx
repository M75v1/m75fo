export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">اتصل بنا</h1>
        <p className="text-gray-400 text-lg">نحن هنا لمساعدتك في أي وقت</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Contact Information */}
        <div className="bg-black/30 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6">معلومات التواصل</h2>
          
          <div className="space-y-6">
            <div className="flex items-start space-x-reverse space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">البريد الإلكتروني</h3>
                <p className="text-purple-400">mo7am5dyt@gmail.com</p>
                <p className="text-gray-400 text-sm">للاستفسارات والدعم الفني</p>
              </div>
            </div>

            <div className="flex items-start space-x-reverse space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">ساعات العمل</h3>
                <p className="text-gray-300">24/7 دعم فني</p>
                <p className="text-gray-400 text-sm">نرد على استفساراتكم في أسرع وقت</p>
              </div>
            </div>

            <div className="flex items-start space-x-reverse space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M4 4a2 2 0 00-2 2v1.133l8 4 8-4V6a2 2 0 00-2-2H4z" />
                  <path d="M18 8.533L10 12.5l-8-3.967V14a2 2 0 002 2h12a2 2 0 002-2V8.533z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">وقت الاستجابة</h3>
                <p className="text-gray-300">خلال 2-6 ساعات</p>
                <p className="text-gray-400 text-sm">نسعى للرد السريع على جميع الاستفسارات</p>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Information */}
        <div className="bg-black/30 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6">معلومات الدفع</h2>
          
          <div className="space-y-6">
            <div className="bg-blue-900/30 border border-blue-500/30 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-blue-300 mb-3">PayPal (للدول الأخرى)</h3>
              <p className="text-white font-mono text-lg mb-2">mohamedaitlhaj302@gmail.com</p>
              <p className="text-gray-400 text-sm">
                يرجى إرسال المبلغ المطلوب مع ذكر رقم الطلب في الملاحظات
              </p>
            </div>

            <div className="bg-green-900/30 border border-green-500/30 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-green-300 mb-3">التحويل البنكي (المغرب)</h3>
              <div className="space-y-2">
                <p className="text-white">
                  <span className="text-gray-400">البنك:</span> Attijariwafa Bank
                </p>
                <p className="text-white font-mono text-lg">
                  <span className="text-gray-400">رقم الحساب:</span> 5417554000635989
                </p>
              </div>
              <p className="text-gray-400 text-sm mt-3">
                يرجى إرسال إيصال التحويل مع تفاصيل الطلب
              </p>
            </div>
          </div>

          <div className="mt-8 p-4 bg-purple-900/30 border border-purple-500/30 rounded-xl">
            <h4 className="text-purple-300 font-semibold mb-2">ملاحظة مهمة</h4>
            <p className="text-gray-300 text-sm">
              بعد إتمام الدفع، سيتم إرسال تفاصيل الطلب تلقائياً إلى بريدنا الإلكتروني 
              وسنبدأ في معالجة طلبك خلال 24 ساعة.
            </p>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="mt-12 bg-black/30 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">الأسئلة الشائعة</h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-purple-400 mb-2">كم يستغرق تسليم الطلب؟</h3>
            <p className="text-gray-300">
              نبدأ التسليم خلال 24-48 ساعة من تأكيد الدفع، والتسليم يتم بشكل تدريجي لضمان الأمان.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-purple-400 mb-2">هل المتابعين حقيقيين؟</h3>
            <p className="text-gray-300">
              نعم، جميع المتابعين حقيقيين ونشطين. نحن لا نستخدم حسابات وهمية أو بوتات.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-purple-400 mb-2">هل تحتاجون كلمة المرور؟</h3>
            <p className="text-gray-300">
              لا، نحن لا نطلب كلمة المرور أبداً. نحتاج فقط اسم المستخدم (@username) الخاص بك.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-purple-400 mb-2">ماذا لو انخفض عدد المتابعين؟</h3>
            <p className="text-gray-300">
              نقدم ضمان لمدة 30 يوم. إذا انخفض العدد بشكل كبير، سنقوم بالتعويض مجاناً.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
