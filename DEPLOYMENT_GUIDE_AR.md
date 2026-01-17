# 🚀 خطوات نشر الموقع على Vercel

## المرحلة 1: إعداد Git (إذا لم تفعله بعد)

```bash
# انتقل إلى مجلد المشروع
cd c:\Users\mo7am\Downloads\fom

# إذا لم تكن في مستودع Git
git init

# أضف الملفات
git add .

# قم بـ Commit
git commit -m "Initial commit - ecommerce store with PayPal integration"
```

## المرحلة 2: رفع إلى GitHub

1. اذهب إلى [GitHub.com](https://github.com)
2. أنشئ مستودع جديد باسم `instagram-store`
3. انسخ الأوامر وشغلها:

```bash
git remote add origin https://github.com/YOUR_USERNAME/instagram-store.git
git branch -M main
git push -u origin main
```

## المرحلة 3: نشر على Vercel

### الطريقة 1: عبر Dashboard (الأسهل)
1. اذهب إلى [Vercel.com](https://vercel.com)
2. سجل دخول باستخدام GitHub
3. انقر على **New Project**
4. اختر المستودع `instagram-store`
5. اترك الإعدادات الافتراضية
6. انقر على **Deploy**

### الطريقة 2: عبر CLI
```bash
npm install -g vercel
vercel
```

اتبع التعليمات على الشاشة.

## المرحلة 4: إضافة متغيرات البيئة

في Vercel Dashboard:
1. انتقل إلى المشروع
2. انقر على **Settings > Environment Variables**
3. أضف المتغيرات التالية:

```
VITE_CONVEX_URL = https://precious-robin-642.convex.cloud
VITE_PAYPAL_CLIENT_ID = YOUR_PAYPAL_CLIENT_ID
PAYPAL_SECRET = YOUR_PAYPAL_SECRET
SENDGRID_API_KEY = YOUR_SENDGRID_API_KEY
SENDGRID_FROM_EMAIL = noreply@yourdomain.com
VITE_APP_URL = https://your-vercel-url.vercel.app
```

## المرحلة 5: التحقق

بعد النشر:
- ✅ تأكد من أن الموقع يفتح بدون أخطاء
- ✅ اختبر تسجيل الدخول
- ✅ اختبر الدفع (Sandbox mode)
- ✅ تحقق من الإيميلات

## ⚡ الدومين المخصص (اختياري)

1. اشترِ دومين من GoDaddy أو Namecheap
2. في Vercel Dashboard > Settings > Domains
3. أضف الدومين واتبع التعليمات

## 📊 المراقبة

تابع أداء الموقع عبر:
- Vercel Analytics
- Convex Dashboard
- SendGrid Logs

---

✨ تم! موقعك الآن مباشر!
