# 🔐 ملف البيانات الاعتمادية المطلوبة

## ℹ️ مهم جداً!
**لا تشارك هذا الملف مع أحد!**

---

## 1️⃣ PayPal Credentials

اذهب إلى: https://developer.paypal.com

```
VITE_PAYPAL_CLIENT_ID: [أضف هنا Client ID من PayPal]
PAYPAL_SECRET: [أضف هنا Secret من PayPal]
```

### خطوات الحصول عليها:
1. سجل دخول إلى https://developer.paypal.com
2. اذهب إلى **Apps & Credentials**
3. تأكد من أنك في **Sandbox** mode
4. انسخ من Application:
   - Client ID
   - Secret

---

## 2️⃣ SendGrid Credentials

اذهب إلى: https://sendgrid.com

```
SENDGRID_API_KEY: [أضف هنا API Key من SendGrid]
SENDGRID_FROM_EMAIL: [البريد الذي تريد الإرسال منه]
```

### خطوات الحصول عليها:
1. سجل دخول إلى https://sendgrid.com
2. اذهب إلى **Settings > API Keys**
3. أنشئ API Key جديد
4. انسخ API Key

---

## 3️⃣ Convex Credentials

اذهب إلى: https://www.convex.dev

```
VITE_CONVEX_URL: [سيكون موجوداً بالفعل]
```

---

## 4️⃣ تطبيق البيانات على Vercel

### بعد النشر على Vercel:
1. اذهب إلى https://vercel.com
2. اختر المشروع
3. اذهب إلى **Settings**
4. اختر **Environment Variables**
5. أضف كل متغير:

| المتغير | القيمة |
|---------|--------|
| `VITE_PAYPAL_CLIENT_ID` | [من PayPal] |
| `PAYPAL_SECRET` | [من PayPal] |
| `SENDGRID_API_KEY` | [من SendGrid] |
| `SENDGRID_FROM_EMAIL` | بريدك |
| `VITE_CONVEX_URL` | [موجود] |
| `VITE_APP_URL` | `https://your-app.vercel.app` |

---

## 🔒 الأمان

✅ **لا تشارك المفاتيح مع أحد**
✅ **لا تضع المفاتيح في الكود مباشرة**
✅ **استخدم متغيرات البيئة فقط**
✅ **احم المفاتيح في Vercel**

---

## ⚠️ تحذيرات

**لا تفعل:**
- ❌ لا تشارك `.env.local`
- ❌ لا تضع المفاتيح في GitHub
- ❌ لا تسجل فيديو وتظهر المفاتيح
- ❌ لا تترك المفاتيح في الدردشات

**افعل:**
- ✅ احم المفاتيح جيداً
- ✅ استخدم متغيرات البيئة
- ✅ غيّر المفاتيح بانتظام
- ✅ راقب الاستخدام غير الطبيعي

---

## 🆘 إذا تم تسريب المفاتيح

**عمل فوري:**
1. احذف المفتاح من حسابك
2. أنشئ مفتاح جديد
3. أضدّثه في Vercel

**للبريد:**
- اذهب إلى SendGrid
- احذف API Key الحالي
- أنشئ مفتاح جديد

**للدفع:**
- اذهب إلى PayPal
- احذف التطبيق
- أنشئ تطبيق جديد

---

## ✅ تم؟

بعد إضافة البيانات:
- [ ] اختبر الموقع
- [ ] اختبر الدفع
- [ ] اختبر البريد
- [ ] تحقق من سجلات الأخطاء

---

**تاريخ الإنشاء:** 17 يناير 2026
**الحالة:** جاهز ✅
