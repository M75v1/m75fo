export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">شروط الاستخدام</h1>
        <p className="text-gray-400 text-lg">يرجى قراءة الشروط والأحكام بعناية</p>
      </div>

      <div className="bg-black/30 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">1. قبول الشروط</h2>
          <p className="text-gray-300 leading-relaxed">
            باستخدام موقعنا وخدماتنا، فإنك توافق على الالتزام بهذه الشروط والأحكام. 
            إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام خدماتنا.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">2. وصف الخدمة</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            نحن نقدم خدمات زيادة المتابعين على منصة انستغرام. خدماتنا تشمل:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-2 mr-4">
            <li>توفير متابعين حقيقيين ونشطين</li>
            <li>تسليم تدريجي وآمن</li>
            <li>دعم فني على مدار الساعة</li>
            <li>ضمان الجودة والأمان</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">3. سياسة الدفع</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            نقبل الدفع عبر الطرق التالية:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-2 mr-4">
            <li>PayPal للدول الأخرى: mohamedaitlhaj302@gmail.com</li>
            <li>التحويل البنكي للمغرب: Attijariwafa Bank - 5417554000635989</li>
          </ul>
          <p className="text-gray-300 leading-relaxed mt-4">
            جميع المدفوعات يجب أن تتم قبل بدء تنفيذ الطلب. لا نقبل المدفوعات المؤجلة.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">4. سياسة التسليم</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            مواعيد التسليم:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-2 mr-4">
            <li>يبدأ التسليم خلال 24-48 ساعة من تأكيد الدفع</li>
            <li>التسليم يتم بشكل تدريجي لضمان الأمان</li>
            <li>قد تستغرق الطلبات الكبيرة وقتاً أطول للتسليم الكامل</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">5. سياسة الاسترداد</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            نحن نقدم ضمان الاسترداد في الحالات التالية:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-2 mr-4">
            <li>عدم بدء التسليم خلال 72 ساعة</li>
            <li>انخفاض كبير في عدد المتابعين خلال 30 يوم</li>
            <li>مشاكل تقنية من جانبنا</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">6. المسؤوليات</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            مسؤوليات العميل:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-2 mr-4">
            <li>تقديم معلومات صحيحة ودقيقة</li>
            <li>عدم تغيير كلمة المرور أثناء التسليم</li>
            <li>التأكد من أن الحساب عام وليس خاص</li>
            <li>عدم استخدام خدمات مماثلة من مقدمين آخرين أثناء طلبنا</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">7. الخصوصية والأمان</h2>
          <p className="text-gray-300 leading-relaxed">
            نحن نلتزم بحماية خصوصيتك وأمان معلوماتك. لا نطلب كلمة المرور الخاصة بك، 
            ولا نشارك معلوماتك مع أطراف ثالثة. جميع المعاملات محمية بأحدث تقنيات الأمان.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">8. تعديل الشروط</h2>
          <p className="text-gray-300 leading-relaxed">
            نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. سيتم إشعار العملاء 
            بأي تغييرات مهمة عبر البريد الإلكتروني أو من خلال الموقع.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">9. الاتصال بنا</h2>
          <p className="text-gray-300 leading-relaxed">
            إذا كان لديك أي أسئلة حول هذه الشروط والأحكام، يرجى التواصل معنا عبر:
          </p>
          <p className="text-purple-400 mt-2">mo7am5dyt@gmail.com</p>
        </section>
      </div>
    </div>
  );
}
