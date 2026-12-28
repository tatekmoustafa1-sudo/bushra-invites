# بُشرى (Bushra) — صانع الدعوات والمناسبات الفخمة

موقع ويب سريع (100% Client-Side) لتصميم بطاقات وفيديوهات دعوات الزفاف، الخطوبة، بشارة المولود، التخرج، والأعياد، مع ميزة **رابط الدعوة التفاعلي (RSVP)** بالعد التنازلي وخريطة القاعة وتأكيد الحضور عبر واتساب.

## 1. تعديل بياناتك قبل النشر
افتح ملف `config.js` وعدّل:
- `whatsappNumber`: رقم الواتساب بصيغة دولية بدون `+`
- `instapayHandle`: عنوان InstaPay الخاص بك
- `vodafoneCash`: رقم فودافون كاش
- `vipSecretSalt`: كلمة سر خاصة بك لتوليد أكواد VIP (استخدم نفس الكلمة في `admin-codes.html` محلياً على جهازك فقط)

> **ملاحظة أمنية:** ملف `admin-codes.html` مضاف في `.gitignore` عشان يفضل على جهازك فقط وما يترفعش على GitHub.

## 2. النشر على حساب Cloudflare مستقل عن «رتّل»
1. أنشئ Repository جديد على GitHub وارفع فيه محتويات فولدر `bushra`.
2. افتح **حساب Cloudflare جديد بإيميل مختلف**.
3. من لوحة Cloudflare اختر **Workers & Pages → Create → Pages → Connect to Git** (أو **Import an existing Git repository**).
4. اختر الـ Repo الجديد، وسيب Build command فاضي و Build output directory على `/` (أو `.`) واضغط **Save and Deploy**.
5. خلال دقيقة واحدة هيكون عندك رابط شغّال بترافيك مجاني غير محدود ومفصول تماماً عن «رتّل».
