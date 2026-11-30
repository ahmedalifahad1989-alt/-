مستكشف المعرفة — الإصدار 2.2 (جاهز لـ GitHub + Vercel + تطبيق الهاتف)

المحتويات
- index.html: الواجهة (PDF وDOCX وTXT وMD، التحليل، دفتر المعرفة).
- api/analyze.js: وظيفة Vercel (تستدعي OpenAI والمفتاح سري في الخادم).
- netlify/functions/analyze.mjs + netlify.toml: بقيت لمن يريد Netlify.
- manifest.webmanifest + sw.js + icons/: تحويل الموقع إلى تطبيق قابل للتثبيت (PWA) يعمل واجهته دون اتصال.
- vendor/: مكتبات قراءة PDF (pdf.js) وDOCX (JSZip) داخل المشروع نفسه، فلا يعتمد على أي موقع خارجي.
- config.js: عنوان واجهة التحليل (يُترك فارغاً على Vercel/Netlify).

==== 1) الرفع إلى GitHub ====
1. أنشئ مستودعاً جديداً (Private يفضّل) على github.com.
2. ارفع محتويات هذا المجلد كما هي (index.html في الجذر).
3. لا ترفع أي مفتاح API. ملف .gitignore يمنع رفع .env.

==== 2) النشر على Vercel (بكل الميزات) ====
1. vercel.com > Add New > Project > اختر المستودع > Deploy (Framework: Other، دون أمر بناء).
2. Settings > Environment Variables: أضف OPENAI_API_KEY (القيمة مفتاحك) لكل البيئات.
3. Deployments > Redeploy (ضروري بعد إضافة المتغير).
4. افتح الرابط وجرّب لصق نص من 100 حرف فأكثر ثم "حلّل".
اختياري: OPENAI_MODEL لتغيير النموذج (الافتراضي gpt-4.1-mini).
كل push إلى GitHub ينشر تلقائياً.

ملاحظة: GitHub Pages وحده لا يشغّل وظائف خادم، لذلك التحليل يحتاج Vercel. إن أردت الواجهة على GitHub Pages فضع في config.js:
window.API_BASE = "https://اسم-مشروعك.vercel.app";

==== 3) التثبيت كتطبيق على الهاتف ====
أندرويد (Chrome): افتح الرابط > زر "تثبيت التطبيق" في أعلى الصفحة أو قائمة ⋮ > تثبيت التطبيق.
آيفون (Safari): مشاركة > إضافة إلى الشاشة الرئيسية.
يظهر بالشعار والاسم «مستكشف المعرفة» ويفتح بملء الشاشة. التحليل نفسه يحتاج إنترنتاً.

==== 4) ملف APK حقيقي (اختياري) ====
1. بعد نشر Vercel افتح pwabuilder.com وأدخل رابط موقعك.
2. اختر Package for stores > Android > Generate، ثم نزّل الحزمة وثبّت ملف APK (أو AAB لمتجر Google Play).
(الأيقونات والاسم يؤخذان من manifest.webmanifest.)

==== أمان ====
- لا تضع المفتاح في index.html ولا في GitHub.
- واجهة /api/analyze عامة: أي شخص يعرف الرابط قد يستهلك رصيدك. ضع حداً للإنفاق في حساب OpenAI، وفكّر بتقييد ALLOWED_ORIGIN لاحقاً.
- النص الذي تحلله يُرسل إلى مزود الذكاء الاصطناعي. لا ترفع كتباً لا تملك حق استخدامها.
- قراءة PDF المصوّر (مسح ضوئي) تحتاج OCR وغير مدعومة بعد.
