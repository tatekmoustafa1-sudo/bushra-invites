/* ==========================================================================
   بُشرى (Bushra V3 Pro Studio)
   19 Categorized Multi-Layout Templates (Free + VIP in every category)
   Subject Photo Masking (Cinematic, Arch Split, Polaroid, Floral Wreath)
   Wax-Seal Envelope • Real QR Code • Server-Side D1 Analytics & VIP Codes
   ========================================================================== */

(() => {
  const CFG = window.BUSHRA_CONFIG || {};

  // ---------- 19 Categorized Templates (Free + VIP in EVERY Category) ----------
  const TEMPLATES = [
    // === 1. WEDDING / AKLEEL ===
    {
      id: "royal-night", category: "wedding", vip: false, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-royal-navy.jpg", icon: "🕌", name: "ليلة ملكية", desc: "كحلي × قوس ذهبي بارز",
      light: false, bg: ["#070E24", "#122147", "#09132D"],
      foil: ["#FBF0C4", "#DFB75A", "#B8892D"], accent: "#E8C76E",
      accentSoft: "rgba(232, 199, 110, 0.34)", text: "#FAF7EE", subtext: "#CED6EA"
    },
    {
      id: "ivory-wedding", category: "wedding", vip: false, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-ivory-floral.jpg", icon: "🤍", name: "بطاقة زفاف بالورود 3D", desc: "عاجي لؤلؤي وورد ذهبي",
      light: true, bg: ["#FCF9F2", "#F4EAD8", "#FAF6EE"],
      foil: ["#B8892D", "#8F6518", "#C89B3C"], accent: "#9E7222",
      accentSoft: "rgba(158, 114, 34, 0.24)", text: "#241D14", subtext: "#665845"
    },
    {
      id: "olive-classic", category: "wedding", vip: false, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-grad-pampas.jpg", icon: "🌿", name: "بامباس وذهبي ناعم", desc: "كريمي × أغصان زيتون",
      light: true, bg: ["#F7F3EB", "#EDE4D5", "#F5F0E6"],
      foil: ["#8E6D28", "#B68E3B", "#70531A"], accent: "#7B5F22",
      accentSoft: "rgba(123, 95, 34, 0.24)", text: "#241E15", subtext: "#5C5242"
    },
    {
      id: "groom-cinematic", category: "wedding", vip: true, hasPhoto: true,
      layout: "cinematic-photo", artSrc: "./assets/tpl-royal-navy.jpg", icon: "🤵", name: "العريس السينمائي", desc: "صورة العريس + تدرج فخم",
      light: false, bg: ["#1A1410", "#2B2017", "#0E0B08"],
      foil: ["#FCECB9", "#E5BE66", "#BD8D32"], accent: "#EBC872",
      accentSoft: "rgba(235, 200, 114, 0.34)", text: "#FDF9F1", subtext: "#DCD0BE"
    },
    {
      id: "couple-arch", category: "wedding", vip: true, hasPhoto: true,
      layout: "couple-arch", artSrc: "./assets/tpl-baby-pink.jpg", icon: "💐", name: "قوس العروسين بالصورة", desc: "صورة علوية + قوس وردي",
      light: true, bg: ["#FDF5F6", "#F7E6E9", "#FBF2F4"],
      foil: ["#9A4D63", "#B96C81", "#783549"], accent: "#94485E",
      accentSoft: "rgba(148, 72, 94, 0.24)", text: "#321A22", subtext: "#724E59"
    },
    {
      id: "mandala-split", category: "wedding", vip: true, hasPhoto: false,
      layout: "mandala-split", artSrc: "./assets/tpl-mandala-split.jpg", icon: "✴️", name: "ماندالا ملكية بارزة", desc: "شريط ذهبي وزخرفة 3D",
      light: true, bg: ["#FBF3DE", "#F2E2BE", "#F9F0D8"],
      foil: ["#B88224", "#8F5F10", "#D19D3B"], accent: "#A3701B",
      accentSoft: "rgba(163, 112, 27, 0.25)", text: "#1E170B", subtext: "#5D4B2A"
    },
    {
      id: "hex-floral", category: "wedding", vip: true, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-hex-teal.jpg", icon: "🌹", name: "السداسي بالورود البيضاء", desc: "ممتاز للزفاف والأكاليل",
      light: false, bg: ["#0A2530", "#103949", "#071B24"],
      foil: ["#F7DF94", "#D4AC4B", "#A67C23"], accent: "#E7C568",
      accentSoft: "rgba(231, 197, 104, 0.32)", text: "#F6FAF9", subtext: "#BFD6DC"
    },
    {
      id: "acrylic-wedding", category: "wedding", vip: true, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-acrylic-arch.jpg", icon: "🪞", name: "أكريليك مصنفر وأوركيد", desc: "تريند 2026 الأعلى طلباً",
      light: true, bg: ["#F5EBE0", "#E9D9C8", "#F2E6D8"],
      foil: ["#8A6424", "#B38637", "#6E4D17"], accent: "#8C6523",
      accentSoft: "rgba(140, 101, 35, 0.24)", text: "#2C2217", subtext: "#665543"
    },
    {
      id: "black-artdeco-wed", category: "wedding", vip: true, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-black-artdeco.jpg", icon: "🖤", name: "أسود مخملي Art Deco", desc: "فخامة سوداء × ذهب 18k",
      light: false, bg: ["#09090B", "#141418", "#070709"],
      foil: ["#FCECB9", "#E5BE66", "#BD8D32"], accent: "#F2D184",
      accentSoft: "rgba(242, 209, 132, 0.34)", text: "#FAF8F2", subtext: "#CFCBC0"
    },
    {
      id: "marble-silk-wed", category: "wedding", vip: false, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-marble-silk.jpg", icon: "🤍", name: "رخام أبيض وشريط حرير", desc: "عروق ذهب ووردة بيضاء",
      light: true, bg: ["#F9F8F6", "#EFECE6", "#FAFAFA"],
      foil: ["#A67C29", "#C89B3C", "#825E18"], accent: "#9D7322",
      accentSoft: "rgba(157, 115, 34, 0.24)", text: "#221E18", subtext: "#615A4F"
    },

    // === 2. ENGAGEMENT ===
    {
      id: "blush-engagement", category: "engagement", vip: false, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-baby-pink.jpg", icon: "🌸", name: "وردي مائي ناعم", desc: "زهور مائية ورومانسية",
      light: true, bg: ["#FDF3F5", "#F6DCE2", "#FCF4F6"],
      foil: ["#9A4D63", "#C2758A", "#7A3649"], accent: "#94485E",
      accentSoft: "rgba(148, 72, 94, 0.26)", text: "#351B23", subtext: "#734B57"
    },
    {
      id: "gold-arch-eng", category: "engagement", vip: false, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-ivory-floral.jpg", icon: "✨", name: "ورود عاجية وذهب", desc: "عاجي × ورد 3D",
      light: true, bg: ["#FCF7EC", "#F2E5CA", "#FAF4E7"],
      foil: ["#B8892D", "#8F6518", "#C89B3C"], accent: "#A27622",
      accentSoft: "rgba(162, 118, 34, 0.25)", text: "#261E13", subtext: "#665845"
    },
    {
      id: "couple-polaroid", category: "engagement", vip: true, hasPhoto: true,
      layout: "polaroid-collage", artSrc: "./assets/tpl-grad-pampas.jpg", icon: "📸", name: "بولارويد العروسين", desc: "صورة مائلة وأغصان ناعمة",
      light: true, bg: ["#FBF6F0", "#F3E8DE", "#F9F3EC"],
      foil: ["#9A5B47", "#C0816B", "#7A4232"], accent: "#8F513E",
      accentSoft: "rgba(143, 81, 62, 0.24)", text: "#2F1E18", subtext: "#6E544A"
    },
    {
      id: "velvet-eng", category: "engagement", vip: true, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-hex-teal.jpg", icon: "💎", name: "السداسي الملكي", desc: "فخامة بترولي وذهب",
      light: false, bg: ["#0A2530", "#103949", "#071B24"],
      foil: ["#F7DF94", "#D4AC4B", "#A67C23"], accent: "#E7C568",
      accentSoft: "rgba(231, 197, 104, 0.34)", text: "#F6FAF9", subtext: "#BFD6DC"
    },
    {
      id: "marble-eng", category: "engagement", vip: false, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-marble-silk.jpg", icon: "🎀", name: "رخام وشريط حرير", desc: "أنيق للخطوبة وقراءة الفاتحة",
      light: true, bg: ["#F9F8F6", "#EFECE6", "#FAFAFA"],
      foil: ["#A67C29", "#C89B3C", "#825E18"], accent: "#9D7322",
      accentSoft: "rgba(157, 115, 34, 0.24)", text: "#221E18", subtext: "#615A4F"
    },
    {
      id: "acrylic-eng", category: "engagement", vip: true, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-acrylic-arch.jpg", icon: "🪞", name: "أكريليك الخطوبة الفاخر", desc: "قوس زجاجي مصنفر وأوركيد",
      light: true, bg: ["#F5EBE0", "#E9D9C8", "#F2E6D8"],
      foil: ["#8A6424", "#B38637", "#6E4D17"], accent: "#8C6523",
      accentSoft: "rgba(140, 101, 35, 0.24)", text: "#2C2217", subtext: "#665543"
    },

    // === 3. NEWBORN / BABY ===
    {
      id: "baby-boy-sky", category: "newborn", vip: false, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-baby-blue.jpg", icon: "🩵", name: "بشارة ولد سماوي", desc: "غيوم مائية وحصان لطيف",
      light: true, bg: ["#ECF7FF", "#D5EEFF", "#F2FAFF"],
      foil: ["#2B7AB8", "#4D9CD6", "#1F5E91"], accent: "#2F7FB9",
      accentSoft: "rgba(47, 127, 185, 0.24)", text: "#16324A", subtext: "#496F8E"
    },
    {
      id: "baby-girl-pink", category: "newborn", vip: false, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-baby-pink.jpg", icon: "🩷", name: "بشارة بنت وردي", desc: "رايات مائية وورد ناعم",
      light: true, bg: ["#FFF0F5", "#FADCE7", "#FFF4F8"],
      foil: ["#B85B7F", "#D47D9F", "#933F60"], accent: "#B25579",
      accentSoft: "rgba(178, 85, 121, 0.24)", text: "#431D2D", subtext: "#7B4F61"
    },
    {
      id: "baby-photo-wreath", category: "newborn", vip: true, hasPhoto: true,
      layout: "baby-wreath", artSrc: "./assets/tpl-baby-pink.jpg", icon: "👶", name: "دائرة ورد بصورة الطفل", desc: "صورة المولود بورد مائي",
      light: true, bg: ["#FDF6F7", "#F6E5E8", "#FCF3F5"],
      foil: ["#A65A70", "#C88095", "#844155"], accent: "#A0546B",
      accentSoft: "rgba(160, 84, 107, 0.25)", text: "#381D26", subtext: "#73505B"
    },
    {
      id: "baby-botanical", category: "newborn", vip: true, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-baby-botanical.jpg", icon: "🧸", name: "بيج دافئ بوتانيكال", desc: "قوس بيج وهلال وأغصان",
      light: true, bg: ["#F7F4EE", "#EBE4D6", "#F5F1E9"],
      foil: ["#7A6648", "#9D8562", "#5D4C34"], accent: "#6F5B3E",
      accentSoft: "rgba(111, 91, 62, 0.24)", text: "#2E261B", subtext: "#665A48"
    },
    {
      id: "baby-clouds", category: "newborn", vip: false, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-baby-clouds.jpg", icon: "☁️", name: "سحب المولود الدافئة", desc: "غيوم مائية ونجوم ذهبية",
      light: true, bg: ["#FBF7F2", "#F4EAE0", "#FAF5EE"],
      foil: ["#B67D52", "#D19A6E", "#8E5E39"], accent: "#A87046",
      accentSoft: "rgba(168, 112, 70, 0.24)", text: "#38261B", subtext: "#755B4B"
    },

    // === 4. GRADUATION ===
    {
      id: "grad-classic", category: "graduation", vip: false, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-grad-pampas.jpg", icon: "🎓", name: "تخرج بيج وبامباس", desc: "أنيق بلمسة بوتانيكال",
      light: true, bg: ["#FBF9F4", "#F0E9DC", "#FAF7F0"],
      foil: ["#B6862B", "#8D6315", "#C99A3B"], accent: "#9D701E",
      accentSoft: "rgba(157, 112, 30, 0.24)", text: "#1F1A12", subtext: "#5C5242"
    },
    {
      id: "grad-noir", category: "graduation", vip: false, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-royal-navy.jpg", icon: "🏛️", name: "تخرج كحلي ملكي", desc: "قوس ذهبي فخم",
      light: false, bg: ["#070E24", "#122147", "#09132D"],
      foil: ["#FFF2C6", "#E3BD61", "#B5872A"], accent: "#F3D37A",
      accentSoft: "rgba(243, 211, 122, 0.34)", text: "#FCFBF7", subtext: "#CFCBC0"
    },
    {
      id: "grad-arch-split", category: "graduation", vip: true, hasPhoto: true,
      layout: "photo-arch-split", artSrc: "./assets/tpl-grad-pampas.jpg", icon: "✨", name: "قوس التخرج بالصورة", desc: "صورة بقوس ذهبي + QR",
      light: true, bg: ["#F8F4EC", "#EEE5D5", "#F6F1E7"],
      foil: ["#B8892D", "#8F6518", "#CE9F41"], accent: "#9D701E",
      accentSoft: "rgba(157, 112, 30, 0.24)", text: "#231D14", subtext: "#655844"
    },
    {
      id: "grad-polaroid", category: "graduation", vip: true, hasPhoto: true,
      layout: "polaroid-collage", artSrc: "./assets/tpl-grad-pampas.jpg", icon: "📷", name: "بولارويد التخرج الفخم", desc: "صورة مائلة وأغصان ناعمة",
      light: true, bg: ["#FBF6F1", "#F2E7DC", "#F9F3EC"],
      foil: ["#7D5A48", "#A67C65", "#5F4132"], accent: "#7B5542",
      accentSoft: "rgba(123, 85, 66, 0.24)", text: "#281D17", subtext: "#665349"
    },
    {
      id: "grad-artdeco", category: "graduation", vip: true, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-black-artdeco.jpg", icon: "🖤", name: "تخرج أسود Art Deco", desc: "فخامة سوداء × ذهب 18k",
      light: false, bg: ["#09090B", "#141418", "#070709"],
      foil: ["#FCECB9", "#E5BE66", "#BD8D32"], accent: "#F2D184",
      accentSoft: "rgba(242, 209, 132, 0.34)", text: "#FAF8F2", subtext: "#CFCBC0"
    },

    // === 5. EID / GENERAL ===
    {
      id: "eid-crescent", category: "eid", vip: false, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-royal-navy.jpg", icon: "🌙", name: "هلال وقوس ملكي", desc: "كحلي × ذهب بارز",
      light: false, bg: ["#070E24", "#122147", "#09132D"],
      foil: ["#FBF0C4", "#DFB75A", "#B8892D"], accent: "#E8C76E",
      accentSoft: "rgba(232, 199, 110, 0.34)", text: "#FAF7EE", subtext: "#CED6EA"
    },
    {
      id: "eid-emerald", category: "eid", vip: false, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-ivory-floral.jpg", icon: "🤍", name: "ورود العيد العاجية", desc: "عاجي × ورد 3D",
      light: true, bg: ["#FCF9F2", "#F4EAD8", "#FAF6EE"],
      foil: ["#B8892D", "#8F6518", "#C89B3C"], accent: "#9E7222",
      accentSoft: "rgba(158, 114, 34, 0.26)", text: "#241D14", subtext: "#665845"
    },
    {
      id: "eid-photo-card", category: "eid", vip: true, hasPhoto: true,
      layout: "cinematic-photo", artSrc: "./assets/tpl-royal-navy.jpg", icon: "✨", name: "تهنئة بصورة خاصة", desc: "صورة عائلية / شخصية",
      light: false, bg: ["#0B152A", "#192C52", "#070E1D"],
      foil: ["#FBF0C4", "#DFB75A", "#B8892D"], accent: "#E8C76E",
      accentSoft: "rgba(232, 199, 110, 0.34)", text: "#FAF7EE", subtext: "#CED6EA"
    }
  ];

  const CATEGORY_TITLES = {
    wedding: "قوالب الزفاف وكتب الكتاب والأكاليل",
    engagement: "قوالب الخطوبة وقراءة الفاتحة",
    newborn: "قوالب بشارة المولود والسبوع",
    graduation: "قوالب حفلات التخرج والنجاح",
    eid: "قوالب الأعياد والمناسبات الخاصة"
  };

  const OCCASIONS = {
    wedding: {
      header: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      subtitle: "نتشرف بدعوتكم لحضور حفل زفاف",
      names: "أحمد & سارة",
      message: "بحضوركم تكتمل فرحتنا وتزدان ليلتنا بأجمل الذكريات",
      venue: "قاعة الماسة — القاهرة الجديدة",
      host: "عائلة العريس وعائلة العروس",
      notes: "لطفاً ممنوع اصطحاب الأطفال",
      phrases: [
        "بحضوركم تكتمل فرحتنا وتزدان ليلتنا بأجمل الذكريات",
        "بارك الله لهما وبارك عليهما وجمع بينهما في خير",
        "يسعدنا ويشرفنا حضوركم لمشاركتنا أجمل ليالي العمر",
        "دامت دياركم عامرة بالأفراح والمسرات"
      ]
    },
    akleel: {
      header: "«وَالآنَ قَدِ اخْتَرْتُ وَقَدَّسْتُ هذَا الْبَيْتَ لِيَكُونَ اسْمِي فِيهِ إِلَى الأَبَدِ»",
      subtitle: "يتشرفون بدعوتكم لحضور صلاة الإكليل المبارك",
      names: "كيرلس & مارينا",
      message: "بكل محبة وفرح ندعوكم لمشاركتنا هذه اللحظة المباركة",
      venue: "كنيسة مارمرقس الرسول — قاعة الحفل",
      host: "عائلة العريس وعائلة العروس",
      notes: "بحضوركم تكتمل فرحتنا"
    },
    engagement: {
      header: "﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا ﴾",
      subtitle: "يسعدنا دعوتكم لحضور حفل خطوبة",
      names: "يوسف & مريم",
      message: "فرحتنا لا تكتمل إلا بوجودكم معنا في هذه الليلة السعيدة",
      venue: "فيلا النخيل — الشيخ زايد",
      host: "الدعوة عامة للأهل والأحبة",
      notes: "",
      phrases: [
        "فرحتنا لا تكتمل إلا بوجودكم معنا في هذه الليلة السعيدة",
        "بكل حب وسرور ندعوكم لمشاركتنا فرحة خطوبتنا",
        "أجمل البدايات تزداد بهجة بوجودكم بيننا"
      ]
    },
    newborn: {
      header: "الحمد لله الذي بنعمته تتم الصالحات",
      subtitle: "انضم إلى عائلتنا فرد جديد",
      names: "يحيى",
      message: "اللهم أنبته نباتاً حسناً واجعله قرة عين لوالديه",
      venue: "بشارة مولود جديد",
      host: "والد ووالدة المولود",
      notes: "",
      phrases: [
        "اللهم أنبته نباتاً حسناً واجعله قرة عين لوالديه",
        "نوّرت دنيانا بقدوم أجمل هدية من الرحمن",
        "شاركونا الفرحة والتهنئة بقدوم أميرنا الصغير"
      ]
    },
    graduation: {
      header: "بكل فخر وامتنان.. أدعوكم لحضور حفل تخرجي",
      subtitle: "الخريجة / الصيدلانية",
      names: "عائشة عبد الصاحب",
      message: "بعد سنوات من الجد والاجتهاد، ها أنا اليوم أتوج حلمي بحضوركم",
      venue: "قاعة المؤتمرات الكبرى — الجامعة",
      host: "بحضوركم تطيب الأفراح",
      notes: "لطفاً ممنوع اصطحاب الأطفال",
      phrases: [
        "بعد سنوات من الجد والاجتهاد، ها أنا اليوم أتوج حلمي بحضوركم",
        "نجاحي يزداد جمالاً بوجود أحبتي بجانبي",
        "بحمد الله أتممت مسيرتي الجامعية ويسعدني حضوركم"
      ]
    },
    eid: {
      header: "تقبّل الله منا ومنكم صالح الأعمال",
      subtitle: "أطيب التهاني وأصدق الأمنيات بمناسبة",
      names: "عيد سعيد",
      message: "أعاده الله عليكم وعلى أحبابكم بالخير واليمن والبركات",
      venue: "كل عام وأنتم بخير",
      host: "مع خالص المحبة — عائلتكم",
      notes: "",
      phrases: [
        "أعاده الله عليكم وعلى أحبابكم بالخير واليمن والبركات",
        "عساكم من عواده، وجعل الله أيامكم كلها أعياداً وفرحاً",
        "رمضان كريم، أعاده الله علينا وعليكم بالرحمة والمغفرة"
      ]
    }
  };

  const RATIOS = {
    "9:16": { w: 1080, h: 1920 },
    "4:5":  { w: 1080, h: 1350 },
    "1:1":  { w: 1080, h: 1080 },
    "16:9": { w: 1920, h: 1080 }
  };

  const defaultFutureDate = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);

  const state = {
    theme: "dark",
    occasion: "wedding",
    tierFilter: "all",
    ratio: "9:16",
    templateId: "royal-night",
    font: "Amiri",
    fontScale: 100,
    typoPreset: "royal-gulf",
    textTone: "auto",
    photoLayout: "auto",
    photoZoom: 100,
    photoOffsetY: 0,
    voiceBlob: null,
    voiceMime: "",
    voiceUrl: "",
    voiceId: "",
    header: OCCASIONS.wedding.header,
    subtitle: OCCASIONS.wedding.subtitle,
    names: OCCASIONS.wedding.names,
    message: OCCASIONS.wedding.message,
    date: defaultFutureDate,
    time: "الساعة 8:00 مساءً",
    venue: OCCASIONS.wedding.venue,
    host: OCCASIONS.wedding.host,
    notes: OCCASIONS.wedding.notes,
    guestName: "",
    mapUrl: "",
    rsvpPhone: "",
    showQr: true,
    dimming: 48,
    showWatermark: true,
    subjectImage: null,
    customBgImage: null,
    isVip: false,
    vipToken: localStorage.getItem("bushra_vip_token") || ""
  };

  let grainCanvas = null;
  let qrImgCache = { url: "", img: null };
  const templateArtCache = {};

  function getTemplateArt(src, onLoaded) {
    if (!src) return null;
    if (templateArtCache[src]) {
      return templateArtCache[src].complete && templateArtCache[src].naturalWidth > 0 ? templateArtCache[src] : null;
    }
    const img = new Image();
    img.onload = () => { if (onLoaded) onLoaded(); };
    img.src = src;
    templateArtCache[src] = img;
    return null;
  }
  let isAnimating = false;
  let animFrameId = null;
  let animStartTime = 0;

  const particles = Array.from({ length: 32 }, () => ({
    x: Math.random(), y: Math.random(),
    r: 1.4 + Math.random() * 3.2,
    speedY: 0.0005 + Math.random() * 0.0012,
    phase: Math.random() * Math.PI * 2
  }));

  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.add("hidden"), 2800);
  }

  function formatArabicDate(isoDate) {
    if (!isoDate) return "";
    try {
      const d = new Date(isoDate + "T12:00:00");
      return new Intl.DateTimeFormat("ar-EG", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(d);
    } catch { return isoDate; }
  }

  function getTemplate(id = state.templateId) {
    return TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
  }

  // ---------- Soft Luxury Harp Chime ----------
  function playEnvelopeChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine"; osc.frequency.value = freq;
        const start = ctx.currentTime + i * 0.09;
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.08, start + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.95);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(start); osc.stop(start + 1.0);
      });
    } catch {}
  }

  // ---------- Real Server-Side Analytics & Secure VIP Verification ----------
  function trackEvent(eventName, meta = {}) {
    const base = (CFG.apiBaseUrl || "").replace(/\/+$/, "");
    if (!base) return;
    try {
      fetch(`${base}/api/track`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: eventName, occasion: state.occasion, template: state.templateId, ratio: state.ratio, ...meta }),
        keepalive: true
      }).catch(() => {});
    } catch {}
  }

  async function verifyStoredVipToken() {
    const base = (CFG.apiBaseUrl || "").replace(/\/+$/, "");
    if (!base || !state.vipToken) { state.isVip = false; updateVipUI(); return; }
    try {
      const res = await fetch(`${base}/api/verify-token`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: state.vipToken })
      });
      const data = await res.json();
      state.isVip = Boolean(res.ok && data.valid);
      if (!state.isVip) { localStorage.removeItem("bushra_vip_token"); state.vipToken = ""; }
    } catch { state.isVip = false; }
    updateVipUI(); renderTemplatesGrid(); redraw();
  }

  async function redeemVipCodeServer(rawCode) {
    const base = (CFG.apiBaseUrl || "").replace(/\/+$/, "");
    const code = (rawCode || "").trim().toUpperCase();
    if (!code) return { ok: false, error: "أدخل كود التفعيل أولاً." };
    if (!base) return { ok: false, error: "خدمة التحقق غير مفعّلة حالياً." };
    try {
      const res = await fetch(`${base}/api/redeem`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code })
      });
      const data = await res.json();
      if (res.ok && data.valid && data.token) {
        state.isVip = true; state.vipToken = data.token;
        localStorage.setItem("bushra_vip_token", data.token);
        return { ok: true };
      }
      return { ok: false, error: data.error || "الكود غير صحيح أو تم استخدامه مسبقاً." };
    } catch { return { ok: false, error: "تعذر الاتصال بخادم التحقق، حاول مرة أخرى." }; }
  }

  function updateVipUI() {
    const label = $("vip-status-label");
    if (label) label.textContent = state.isVip ? "VIP مفعّل ✓" : "VIP";
    if (state.isVip) { $("toggle-watermark").checked = false; state.showWatermark = false; }
  }

  // ---------- Canvas Helpers ----------
  function getPaperGrainCanvas() {
    if (grainCanvas) return grainCanvas;
    const c = document.createElement("canvas");
    c.width = 200; c.height = 200;
    const ctx = c.getContext("2d");
    const img = ctx.createImageData(200, 200);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 255;
      img.data[i] = v; img.data[i + 1] = v; img.data[i + 2] = v; img.data[i + 3] = 12;
    }
    ctx.putImageData(img, 0, 0);
    grainCanvas = c; return c;
  }

  function makeFoilGradient(ctx, x1, y1, x2, y2, tpl) {
    const g = ctx.createLinearGradient(x1, y1, x2, y2);
    g.addColorStop(0, tpl.foil[0]); g.addColorStop(0.5, tpl.foil[1]); g.addColorStop(1, tpl.foil[2]);
    return g;
  }

  function wrapText(ctx, text, maxWidth) {
    if (!text) return [];
    const words = text.split(/\s+/);
    const lines = [];
    let current = "";
    for (const w of words) {
      const test = current ? current + " " + w : w;
      if (ctx.measureText(test).width > maxWidth && current) { lines.push(current); current = w; }
      else current = test;
    }
    if (current) lines.push(current);
    return lines;
  }

  function drawCoverImage(ctx, img, x, y, w, h, zoomPct = 100, offsetYPct = 0) {
    const ir = img.width / img.height;
    const br = w / h;
    const z = Math.max(1, (zoomPct || 100) / 100);
    let dw, dh, dx, dy;
    if (ir > br) { dh = h * z; dw = dh * ir; }
    else { dw = w * z; dh = dw / ir; }
    dx = x + (w - dw) / 2;
    dy = y + (h - dh) / 2 + (offsetYPct || 0) * (h * 0.01);
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  // Pixel-accurate auto-fit text (Guarantees ZERO overflow outside any frame!)
  function drawFitText(ctx, text, x, y, maxW, fontFamily, weight, idealPx, minPx = 18) {
    if (!text) return;
    let px = Math.round(idealPx);
    ctx.font = `${weight} ${px}px '${fontFamily}', 'Tajawal', sans-serif`;
    while (px > minPx && ctx.measureText(text).width > maxW) {
      px -= 2;
      ctx.font = `${weight} ${px}px '${fontFamily}', 'Tajawal', sans-serif`;
    }
    ctx.fillText(text, x, y, maxW);
  }

  // 5 Master Arabic Designer Typography Presets (Multi-Font Pairings + Custom Dividers & Details Layout)
  const TYPO_PRESETS = {
    "royal-gulf": {
      headerFont: "Aref Ruqaa", subFont: "Amiri", nameFont: "Aref Ruqaa", bodyFont: "Amiri",
      detailsMode: "cols3", divider: "diamond", crownText: "دعوة"
    },
    "formal-arab": {
      headerFont: "Scheherazade New", subFont: "Tajawal", nameFont: "Reem Kufi", bodyFont: "Tajawal",
      detailsMode: "cols3", divider: "line", crownText: ""
    },
    "editorial-mag": {
      headerFont: "El Messiri", subFont: "El Messiri", nameFont: "El Messiri", bodyFont: "Cairo",
      detailsMode: "stacked", divider: "heart", crownText: ""
    },
    "baby-playful": {
      headerFont: "Tajawal", subFont: "Marhey", nameFont: "Marhey", bodyFont: "Amiri",
      detailsMode: "simple", divider: "stars", crownText: "✦"
    },
    "cinematic-dots": {
      headerFont: "Aref Ruqaa", subFont: "Cairo", nameFont: "Rakkas", bodyFont: "Cairo",
      detailsMode: "dotted", divider: "dotted", crownText: "دعوة"
    }
  };

  function drawDividerStyle(ctx, style, cx, y, halfW, s, foil) {
    ctx.save();
    ctx.strokeStyle = foil; ctx.fillStyle = foil; ctx.lineWidth = 1.6 * s;
    if (style === "dotted") {
      ctx.setLineDash([6 * s, 7 * s]);
      ctx.beginPath(); ctx.moveTo(cx - halfW, y); ctx.lineTo(cx + halfW, y); ctx.stroke();
    } else if (style === "heart") {
      ctx.beginPath(); ctx.moveTo(cx - halfW, y); ctx.lineTo(cx - 22 * s, y);
      ctx.moveTo(cx + 22 * s, y); ctx.lineTo(cx + halfW, y); ctx.stroke();
      ctx.font = `700 ${Math.round(22 * s)}px 'Tajawal', sans-serif`;
      ctx.fillText("♡", cx, y + 1 * s);
    } else if (style === "stars") {
      ctx.font = `700 ${Math.round(20 * s)}px 'Tajawal', sans-serif`;
      ctx.fillText("✦   ✦   ✦", cx, y);
    } else if (style === "diamond") {
      ctx.beginPath(); ctx.moveTo(cx - halfW, y); ctx.lineTo(cx - 14 * s, y);
      ctx.moveTo(cx + 14 * s, y); ctx.lineTo(cx + halfW, y); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, y - 6 * s); ctx.lineTo(cx + 6 * s, y);
      ctx.lineTo(cx, y + 6 * s); ctx.lineTo(cx - 6 * s, y); ctx.closePath(); ctx.fill();
    } else {
      ctx.beginPath(); ctx.moveTo(cx - halfW, y); ctx.lineTo(cx + halfW, y); ctx.stroke();
    }
    ctx.restore();
  }

  function drawDesignerDetails(ctx, mode, cx, y, maxW, s, tpl, foil, data, textColor, subColor, bodyFont) {
    const dt = formatArabicDate(data.date) || "التاريخ";
    if (mode === "stacked") {
      // Editorial Magazine Stacked Schedule (Graduation / Modern style!)
      const rows = [
        { icon: "📅", val: dt },
        { icon: "⏰", val: data.time || "" },
        { icon: "📍", val: data.venue || "" }
      ].filter((r) => r.val);
      let cy = y - 24 * s;
      rows.forEach((r, idx) => {
        ctx.fillStyle = textColor;
        drawFitText(ctx, `${r.icon}  ${r.val}`, cx, cy, maxW, bodyFont, 700, 23 * s, 14);
        if (idx < rows.length - 1) {
          drawDividerStyle(ctx, "line", cx, cy + 20 * s, maxW * 0.28, s, foil);
        }
        cy += 42 * s;
      });
      return cy - y + 14 * s;
    }
    if (mode === "dotted") {
      drawDividerStyle(ctx, "dotted", cx, y - 34 * s, maxW * 0.48, s, foil);
      ctx.fillStyle = foil;
      drawFitText(ctx, `📅 ${dt}   •   ⏰ ${data.time || ""}`, cx, y - 4 * s, maxW, bodyFont, 700, 22 * s, 14);
      ctx.fillStyle = textColor;
      drawFitText(ctx, `📍 ${data.venue || ""}`, cx, y + 32 * s, maxW, bodyFont, 700, 22 * s, 14);
      drawDividerStyle(ctx, "dotted", cx, y + 60 * s, maxW * 0.48, s, foil);
      return 86 * s;
    }
    if (mode === "simple") {
      ctx.fillStyle = foil;
      drawFitText(ctx, `${dt}  •  ${data.time || ""}`, cx, y - 6 * s, maxW, bodyFont, 700, 24 * s, 15);
      ctx.fillStyle = subColor;
      drawFitText(ctx, data.venue || "", cx, y + 30 * s, maxW, bodyFont, 600, 21 * s, 14);
      return 56 * s;
    }
    drawDetailsRow(ctx, cx, y, maxW, s * 0.78, tpl, foil, data, textColor);
    return 78 * s;
  }

  // Per-Artwork Calibrated Safe Zones (cx, top, maxW as % of canvas)
  const ART_SAFE_ZONES = {
    "./assets/tpl-ivory-floral.jpg":    { cx: 0.50, top: 0.27, maxW: 0.55, defaultFont: "Amiri" },
    "./assets/tpl-hex-teal.jpg":        { cx: 0.50, top: 0.33, maxW: 0.50, defaultFont: "Scheherazade New" },
    "./assets/tpl-royal-navy.jpg":      { cx: 0.50, top: 0.27, maxW: 0.62, defaultFont: "Amiri" },
    "./assets/tpl-mandala-split.jpg":   { cx: 0.34, top: 0.16, maxW: 0.56, defaultFont: "Aref Ruqaa" },
    "./assets/tpl-grad-pampas.jpg":     { cx: 0.52, top: 0.23, maxW: 0.66, defaultFont: "El Messiri" },
    "./assets/tpl-baby-botanical.jpg":  { cx: 0.50, top: 0.28, maxW: 0.58, defaultFont: "Marhey" },
    "./assets/tpl-baby-blue.jpg":       { cx: 0.50, top: 0.24, maxW: 0.68, defaultFont: "Marhey" },
    "./assets/tpl-baby-pink.jpg":       { cx: 0.50, top: 0.26, maxW: 0.66, defaultFont: "Marhey" },
    "./assets/tpl-acrylic-arch.jpg":    { cx: 0.51, top: 0.37, maxW: 0.46, rot: -0.17, defaultFont: "El Messiri" },
    "./assets/tpl-black-artdeco.jpg":   { cx: 0.50, top: 0.20, maxW: 0.66, defaultFont: "Reem Kufi" },
    "./assets/tpl-marble-silk.jpg":     { cx: 0.52, top: 0.28, maxW: 0.68, defaultFont: "Amiri" },
    "./assets/tpl-baby-clouds.jpg":     { cx: 0.50, top: 0.33, maxW: 0.52, defaultFont: "Marhey" }
  };

  function resolveTones(tpl, tone) {
    if (tone === "gold") return { foil: ["#FFF0B8", "#E3BA59", "#B8892D"], text: tpl.light ? "#2B2112" : "#FAF7EE", sub: tpl.light ? "#695537" : "#DCD3BF" };
    if (tone === "white") return { foil: ["#FFFFFF", "#F3F6FA", "#D8E2EE"], text: "#FFFFFF", sub: "#E2E8F0" };
    if (tone === "rosegold") return { foil: ["#F7D1C9", "#D4958A", "#A8665B"], text: tpl.light ? "#3B221F" : "#FFF5F3", sub: tpl.light ? "#7A524D" : "#E6C7C2" };
    if (tone === "ink") return { foil: ["#1A1A1F", "#383842", "#141418"], text: "#141418", sub: "#4B4B55" };
    return { foil: tpl.foil, text: tpl.text, sub: tpl.subtext };
  }

  function drawPhotoPlaceholder(ctx, x, y, w, h, tpl, label = "ارفع صورتك هنا 📸") {
    const grad = ctx.createLinearGradient(x, y, x + w, y + h);
    grad.addColorStop(0, tpl.light ? "#E9DFCE" : "#1B2846");
    grad.addColorStop(1, tpl.light ? "#D8C9B0" : "#0D1529");
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = tpl.accent;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${Math.round(Math.min(w, h) * 0.14)}px 'Tajawal', sans-serif`;
    ctx.fillText("📸", x + w / 2, y + h * 0.44);
    ctx.font = `700 ${Math.round(Math.min(w, h) * 0.062)}px 'Tajawal', sans-serif`;
    ctx.fillText(label, x + w / 2, y + h * 0.58, w * 0.85);
  }

  function ensureQrLoaded(data, onLoaded) {
    if (!data.showQr) return null;
    const qrPayload = data.mapUrl ? data.mapUrl : `BUSHRA|${data.names || "VIP"}|${data.guestName || "GUEST"}|${data.date || ""}`;
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=6&color=111827&bgcolor=ffffff&data=${encodeURIComponent(qrPayload)}`;
    if (qrImgCache.url === url && qrImgCache.img && qrImgCache.img.complete) return qrImgCache.img;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => { qrImgCache = { url, img }; if (onLoaded) onLoaded(); };
    img.src = url;
    return qrImgCache.img && qrImgCache.img.complete ? qrImgCache.img : null;
  }

  function drawFlowerCluster(ctx, cx, cy, s, color1, color2) {
    ctx.save();
    ctx.translate(cx, cy);
    for (let k = 0; k < 6; k++) {
      ctx.save();
      ctx.rotate((k * Math.PI) / 3);
      ctx.fillStyle = color1;
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.ellipse(0, -18 * s, 9 * s, 18 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = color2;
    ctx.globalAlpha = 0.9;
    ctx.beginPath();
    ctx.arc(0, 0, 8 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawDetailsRow(ctx, cx, y, boxW, s, tpl, foil, data, textColor) {
    const formattedDate = formatArabicDate(data.date);
    const items = [
      { icon: "📅", text: formattedDate || "التاريخ" },
      { icon: "⏰", text: data.time || "الوقت" },
      { icon: "📍", text: data.venue || "المكان" }
    ];
    ctx.save();
    ctx.strokeStyle = foil;
    ctx.lineWidth = 1.6 * s;
    const h = 112 * s;
    ctx.fillStyle = tpl.light ? "rgba(158, 114, 34, 0.07)" : "rgba(255, 255, 255, 0.06)";
    ctx.beginPath();
    ctx.roundRect(cx - boxW / 2, y - h / 2, boxW, h, 20 * s);
    ctx.fill();
    ctx.stroke();

    const colW = boxW / 3;
    items.forEach((it, idx) => {
      const ix = cx + boxW / 2 - colW * (idx + 0.5);
      if (idx > 0) {
        const lx = cx + boxW / 2 - colW * idx;
        ctx.beginPath(); ctx.moveTo(lx, y - h * 0.34); ctx.lineTo(lx, y + h * 0.34); ctx.stroke();
      }
      ctx.fillStyle = foil;
      ctx.font = `700 ${Math.round(26 * s)}px 'Tajawal', sans-serif`;
      ctx.fillText(it.icon, ix, y - 24 * s);
      ctx.fillStyle = textColor;
      ctx.font = `700 ${Math.round(21 * s)}px 'Tajawal', sans-serif`;
      const lines = wrapText(ctx, it.text, colW - 18 * s).slice(0, 2);
      lines.forEach((ln, li) => ctx.fillText(ln, ix, y + (10 + li * 26) * s, colW - 14 * s));
    });
    ctx.restore();
  }

  // ---------- Master Multi-Layout Canvas Renderer ----------
  function renderInvitation(canvas, data, animProgress = 1, timeMs = 0) {
    const ratioDim = RATIOS[data.ratio] || RATIOS["9:16"];
    if (canvas.width !== ratioDim.w || canvas.height !== ratioDim.h) {
      canvas.width = ratioDim.w; canvas.height = ratioDim.h;
    }
    const ctx = canvas.getContext("2d");
    const w = canvas.width, h = canvas.height;
    const s = Math.min(w, h) / 1080;
    const isWide = w > h;
    const tpl = getTemplate(data.templateId);
    const resolved = resolveTones(tpl, data.textTone || "auto");
    const foil = makeFoilGradient(ctx, 0, 0, w, h, { foil: resolved.foil });
    const fontBase = data.font || "Amiri";

    // Base Background: Real Studio Artwork (High-Res!) or Fallback Gradient
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, tpl.bg[0]); bgGrad.addColorStop(0.5, tpl.bg[1]); bgGrad.addColorStop(1, tpl.bg[2]);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    const artImg = getTemplateArt(tpl.artSrc, () => { if (!isAnimating) renderInvitation(canvas, data, 1, 0); });
    if (artImg) {
      drawCoverImage(ctx, artImg, 0, 0, w, h);
    } else {
      ctx.fillStyle = ctx.createPattern(getPaperGrainCanvas(), "repeat");
      ctx.fillRect(0, 0, w, h);
    }

    if (data.customBgImage) {
      drawCoverImage(ctx, data.customBgImage, 0, 0, w, h);
      ctx.fillStyle = `rgba(7, 12, 26, ${(data.dimming || 48) / 100})`;
      ctx.fillRect(0, 0, w, h);
    }

    const textColor = data.customBgImage ? "#FFFFFF" : resolved.text;
    const subColor = data.customBgImage ? "#E4E8F5" : resolved.sub;
    const fade = Math.min(1, Math.max(0, (animProgress - 0.08) / 0.55));

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.direction = "rtl";
    ctx.globalAlpha = fade;

    // Resolve active layout (allows 1-click photo placement switching on any photo template!)
    const activeLayout = (tpl.hasPhoto && data.photoLayout && data.photoLayout !== "auto") ? data.photoLayout : tpl.layout;

    // ===== LAYOUT 0: BLURRED PHOTO BACKDROP + CRISP TOP MINI ARCH (Reference Image 5!) =====
    if (activeLayout === "blurred-mini-arch") {
      ctx.save();
      if (data.subjectImage) {
        ctx.filter = "blur(18px) brightness(0.42)";
        drawCoverImage(ctx, data.subjectImage, -40, -40, w + 80, h + 80, 115, 0);
        ctx.filter = "none";
      } else {
        ctx.fillStyle = "#16202C";
        ctx.fillRect(0, 0, w, h);
      }
      ctx.restore();

      // Clean thin white architectural border
      const pad = 68 * s;
      ctx.save();
      ctx.strokeStyle = "rgba(255,255,255,0.88)";
      ctx.lineWidth = 4 * s;
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
      ctx.restore();

      const preset = TYPO_PRESETS[data.typoPreset] || TYPO_PRESETS["editorial-mag"];
      const fScale = (data.fontScale || 100) / 100;

      // Top Header above mini arch
      ctx.fillStyle = "#FFFFFF";
      drawFitText(ctx, data.subtitle || "دعوة حفل تخرج", w / 2, h * 0.14, w * 0.72, preset.headerFont, 700, 44 * s * fScale, 22);

      // Crisp sharp mini arch photo window in top-center
      const aw = 290 * s, ah = 360 * s, ax = w / 2 - aw / 2, ay = h * 0.20;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(ax, ay + ah);
      ctx.lineTo(ax, ay + aw / 2);
      ctx.arc(w / 2, ay + aw / 2, aw / 2, Math.PI, 0);
      ctx.lineTo(ax + aw, ay + ah);
      ctx.closePath();
      ctx.save();
      ctx.clip();
      if (data.subjectImage) drawCoverImage(ctx, data.subjectImage, ax, ay, aw, ah, data.photoZoom, data.photoOffsetY);
      else drawPhotoPlaceholder(ctx, ax, ay, aw, ah, tpl, "ارفع صورتك هنا 📸");
      ctx.restore();
      ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 4 * s; ctx.stroke();
      ctx.restore();

      let y = h * 0.45;
      ctx.fillStyle = "#FFFFFF";
      drawFitText(ctx, data.names, w / 2, y, w * 0.74, preset.nameFont, 700, 82 * s * fScale, 32);
      y += 92 * s;
      ctx.font = `500 ${Math.round(28 * s * fScale)}px '${preset.bodyFont}', 'Tajawal', sans-serif`;
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      wrapText(ctx, data.message, w * 0.70).slice(0, 2).forEach((ln) => { ctx.fillText(ln, w / 2, y); y += 44 * s; });
      y += 48 * s;
      drawDesignerDetails(ctx, "dotted", w / 2, y, w * 0.74, s, tpl, "#F5DE97", data, "#FFFFFF", "#DCE3F0", preset.bodyFont);
    }

    // ===== LAYOUT 1: CINEMATIC GROOM / PORTRAIT PHOTO (Images 13 & 15) =====
    else if (activeLayout === "cinematic-photo") {
      const photoH = h * 0.62;
      if (data.subjectImage) {
        drawCoverImage(ctx, data.subjectImage, 0, 0, w, photoH, data.photoZoom, data.photoOffsetY);
      } else {
        drawPhotoPlaceholder(ctx, 0, 0, w, photoH, tpl, "ارفع صورة العريس أو صاحب المناسبة 📸");
      }
      // Rich cinematic fade to bottom
      const vig = ctx.createLinearGradient(0, photoH * 0.35, 0, photoH + 60 * s);
      vig.addColorStop(0, "rgba(14,11,8,0)");
      vig.addColorStop(0.75, tpl.bg[2]);
      vig.addColorStop(1, tpl.bg[2]);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      // Dotted luxury inner frame
      const pad = 48 * s;
      ctx.save();
      ctx.strokeStyle = foil;
      ctx.lineWidth = 2.2 * s;
      ctx.setLineDash([7 * s, 7 * s]);
      ctx.beginPath();
      ctx.roundRect(pad, h * 0.44, w - pad * 2, h * 0.51, 34 * s);
      ctx.stroke();
      ctx.restore();

      let y = h * 0.50;
      if (data.guestName) {
        ctx.font = `700 ${Math.round(28 * s)}px 'Tajawal', sans-serif`;
        ctx.fillStyle = foil;
        ctx.fillText(`دعوة خاصة إلى: ${data.guestName}`, w / 2, y, w * 0.78);
        y += 56 * s;
      }
      ctx.font = `700 ${Math.round(62 * s)}px '${fontBase}', serif`;
      ctx.fillStyle = foil;
      ctx.fillText("دعوة", w / 2, y);
      y += 66 * s;
      ctx.font = `600 ${Math.round(32 * s)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = subColor;
      ctx.fillText(data.subtitle, w / 2, y, w * 0.78);
      y += 88 * s;
      ctx.font = `700 ${Math.round(86 * s)}px '${fontBase}', serif`;
      ctx.fillStyle = foil;
      ctx.fillText(data.names, w / 2, y, w * 0.78);
      y += 96 * s;
      drawDetailsRow(ctx, w / 2, y, w * 0.80, s, tpl, foil, data, textColor);
      y += 95 * s;
      if (data.notes) {
        ctx.font = `600 ${Math.round(24 * s)}px 'Tajawal', sans-serif`;
        ctx.fillStyle = subColor;
        ctx.fillText(data.notes, w / 2, y, w * 0.78);
      }
    }

    // ===== LAYOUT 2: COUPLE ARCH SPLIT (Image 4) =====
    else if (activeLayout === "couple-arch") {
      const topH = h * 0.42;
      if (data.subjectImage) drawCoverImage(ctx, data.subjectImage, 0, 0, w, topH);
      else drawPhotoPlaceholder(ctx, 0, 0, w, topH, tpl, "ارفع صورة العروسين هنا 💐");

      // Rising arch card
      const archY = h * 0.28;
      ctx.save();
      ctx.fillStyle = tpl.bg[0];
      ctx.strokeStyle = foil;
      ctx.lineWidth = 3 * s;
      ctx.beginPath();
      ctx.moveTo(46 * s, h - 46 * s);
      ctx.lineTo(46 * s, archY + 260 * s);
      ctx.quadraticCurveTo(46 * s, archY, w / 2, archY);
      ctx.quadraticCurveTo(w - 46 * s, archY, w - 46 * s, archY + 260 * s);
      ctx.lineTo(w - 46 * s, h - 46 * s);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      drawFlowerCluster(ctx, 90 * s, archY + 220 * s, 2.2 * s, "#E5A8B8", foil);
      drawFlowerCluster(ctx, w - 90 * s, archY + 220 * s, 2.2 * s, "#E5A8B8", foil);

      let y = archY + 125 * s;
      ctx.font = `600 ${Math.round(32 * s)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = subColor;
      ctx.fillText(data.subtitle, w / 2, y, w * 0.72);
      y += 92 * s;
      ctx.font = `700 ${Math.round(88 * s)}px '${fontBase}', serif`;
      ctx.fillStyle = foil;
      ctx.fillText(data.names, w / 2, y, w * 0.72);
      y += 96 * s;
      ctx.font = `500 ${Math.round(32 * s)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = textColor;
      wrapText(ctx, data.message, w * 0.70).slice(0, 2).forEach((ln) => { ctx.fillText(ln, w / 2, y); y += 46 * s; });
      y += 45 * s;
      drawDetailsRow(ctx, w / 2, y, w * 0.76, s, tpl, foil, data, textColor);
      y += 96 * s;
      if (data.notes) {
        ctx.font = `600 ${Math.round(24 * s)}px 'Tajawal', sans-serif`;
        ctx.fillStyle = subColor;
        ctx.fillText(data.notes, w / 2, y, w * 0.74);
      }
    }

    // ===== LAYOUT 3: MANDALA SPLIT (Calibrated Left Parchment Safe Box) =====
    else if (activeLayout === "mandala-split") {
      const fScale = (data.fontScale || 100) / 100;
      const cx = w * 0.34;
      const maxW = w * 0.56;
      let y = h * 0.17;
      ctx.fillStyle = textColor;
      drawFitText(ctx, data.header, cx, y, maxW, fontBase, 700, 44 * s * fScale, 20);
      y += 74 * s;
      ctx.fillStyle = subColor;
      drawFitText(ctx, data.subtitle, cx, y, maxW, "Tajawal", 600, 28 * s * fScale, 18);
      y += 92 * s;
      ctx.fillStyle = foil;
      drawFitText(ctx, data.names, cx, y, maxW, fontBase, 700, 76 * s * fScale, 30);
      y += 88 * s;
      ctx.font = `500 ${Math.round(27 * s * fScale)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = textColor;
      wrapText(ctx, data.message, maxW).slice(0, 3).forEach((ln) => { ctx.fillText(ln, cx, y, maxW); y += 42 * s; });
      y += 46 * s;
      drawDetailsRow(ctx, cx, y, maxW, s * 0.82, tpl, foil, data, textColor);
      y += 90 * s;
      if (data.host) {
        ctx.fillStyle = textColor;
        drawFitText(ctx, data.host, cx, y, maxW, "Tajawal", 700, 24 * s * fScale, 16);
        y += 38 * s;
      }
      if (data.notes) {
        ctx.fillStyle = foil;
        drawFitText(ctx, data.notes, cx, y, maxW, "Tajawal", 600, 21 * s * fScale, 15);
      }
    }

    // ===== LAYOUT 4: HEXAGONAL FLORAL (Image 12 — Weddings & Akleel!) =====
    else if (activeLayout === "hex-floral") {
      const cx = w / 2, cy = h * 0.49;
      const rx = w * 0.43, ry = h * 0.40;
      const drawHex = (scaleF, lw) => {
        ctx.save();
        ctx.strokeStyle = foil; ctx.lineWidth = lw;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const ang = (i * Math.PI) / 3 - Math.PI / 2;
          const px = cx + Math.cos(ang) * rx * scaleF;
          const py = cy + Math.sin(ang) * ry * scaleF;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath(); ctx.stroke(); ctx.restore();
      };
      drawHex(1, 5 * s);
      drawHex(0.95, 2 * s);
      drawFlowerCluster(ctx, cx + rx * 0.65, cy - ry * 0.68, 3.0 * s, "#D8E4E6", foil);
      drawFlowerCluster(ctx, cx - rx * 0.65, cy + ry * 0.68, 3.0 * s, "#D8E4E6", foil);

      let y = h * 0.24;
      ctx.font = `700 ${Math.round(32 * s)}px '${fontBase}', serif`;
      ctx.fillStyle = foil;
      wrapText(ctx, data.header, w * 0.66).slice(0, 2).forEach((ln) => { ctx.fillText(ln, cx, y); y += 48 * s; });
      y += 22 * s;
      ctx.font = `600 ${Math.round(30 * s)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = subColor;
      ctx.fillText(data.subtitle, cx, y, w * 0.68);
      y += 90 * s;
      ctx.font = `700 ${Math.round(86 * s)}px '${fontBase}', serif`;
      ctx.fillStyle = foil;
      ctx.fillText(data.names, cx, y, w * 0.68);
      y += 96 * s;
      ctx.font = `500 ${Math.round(28 * s)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = textColor;
      wrapText(ctx, data.message, w * 0.66).slice(0, 2).forEach((ln) => { ctx.fillText(ln, cx, y); y += 44 * s; });
      y += 45 * s;
      drawDetailsRow(ctx, cx, y, w * 0.72, s * 0.92, tpl, foil, data, textColor);
    }

    // ===== LAYOUT 5: GRADUATION ARCH SPLIT (Image 6) =====
    else if (activeLayout === "photo-arch-split") {
      // Left tall golden arch photo
      const ax = 54 * s, ay = h * 0.20, aw = w * 0.44, ah = h * 0.64;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(ax, ay + ah);
      ctx.lineTo(ax, ay + aw * 0.5);
      ctx.arc(ax + aw / 2, ay + aw * 0.5, aw / 2, Math.PI, 0);
      ctx.lineTo(ax + aw, ay + ah);
      ctx.closePath();
      ctx.save();
      ctx.clip();
      if (data.subjectImage) drawCoverImage(ctx, data.subjectImage, ax, ay, aw, ah, data.photoZoom, data.photoOffsetY);
      else drawPhotoPlaceholder(ctx, ax, ay, aw, ah, tpl, "ارفع صورة الخريج 🎓");
      ctx.restore();
      ctx.strokeStyle = foil; ctx.lineWidth = 6 * s; ctx.stroke();
      ctx.restore();

      // Right side typography
      const rx = w * 0.74;
      const rw = w * 0.42;
      let y = h * 0.24;
      ctx.font = `700 ${Math.round(48 * s)}px 'Tajawal', sans-serif`;
      ctx.fillText("🎓", rx, y);
      y += 66 * s;
      ctx.font = `600 ${Math.round(28 * s)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = subColor;
      wrapText(ctx, data.subtitle, rw).slice(0, 2).forEach((ln) => { ctx.fillText(ln, rx, y); y += 40 * s; });
      y += 38 * s;
      ctx.font = `700 ${Math.round(62 * s)}px '${fontBase}', serif`;
      ctx.fillStyle = foil;
      wrapText(ctx, data.names, rw).slice(0, 2).forEach((ln) => { ctx.fillText(ln, rx, y); y += 72 * s; });
      y += 30 * s;
      ctx.font = `500 ${Math.round(26 * s)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = textColor;
      wrapText(ctx, data.message, rw).slice(0, 3).forEach((ln) => { ctx.fillText(ln, rx, y); y += 38 * s; });
      y += 42 * s;
      ctx.fillStyle = foil;
      ctx.font = `700 ${Math.round(26 * s)}px 'Tajawal', sans-serif`;
      ctx.fillText("📅 " + formatArabicDate(data.date), rx, y, rw); y += 44 * s;
      ctx.fillText("⏰ " + data.time, rx, y, rw); y += 44 * s;
      ctx.fillStyle = textColor;
      ctx.fillText("📍 " + data.venue, rx, y, rw); y += 52 * s;
      if (data.notes) {
        ctx.fillStyle = subColor;
        ctx.font = `600 ${Math.round(22 * s)}px 'Tajawal', sans-serif`;
        ctx.fillText(data.notes, rx, y, rw);
      }
    }

    // ===== LAYOUT 6: POLAROID COLLAGE (Images 5 & 8) =====
    else if (activeLayout === "polaroid-collage") {
      // Tilted Polaroid frame at top
      const pw = w * 0.56, ph = pw * 1.12;
      const px = w / 2, py = h * 0.30;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-0.07);
      ctx.shadowColor = "rgba(0,0,0,0.22)";
      ctx.shadowBlur = 32 * s;
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(-pw / 2, -ph / 2, pw, ph);
      ctx.shadowBlur = 0;
      const pad = 22 * s;
      const imgH = ph - pad * 3.8;
      ctx.save();
      ctx.beginPath(); ctx.rect(-pw / 2 + pad, -ph / 2 + pad, pw - pad * 2, imgH); ctx.clip();
      if (data.subjectImage) drawCoverImage(ctx, data.subjectImage, -pw / 2 + pad, -ph / 2 + pad, pw - pad * 2, imgH, data.photoZoom, data.photoOffsetY);
      else drawPhotoPlaceholder(ctx, -pw / 2 + pad, -ph / 2 + pad, pw - pad * 2, imgH, tpl, "ارفع صورتك داخل البولارويد 📷");
      ctx.restore();
      // Translucent tape strip
      ctx.fillStyle = "rgba(232, 200, 114, 0.42)";
      ctx.fillRect(-70 * s, -ph / 2 - 18 * s, 140 * s, 36 * s);
      ctx.restore();

      drawFlowerCluster(ctx, w * 0.16, h * 0.16, 2.2 * s, "#DFB8A8", foil);
      drawFlowerCluster(ctx, w * 0.84, h * 0.42, 2.2 * s, "#DFB8A8", foil);

      let y = h * 0.56;
      ctx.font = `600 ${Math.round(30 * s)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = subColor;
      ctx.fillText(data.subtitle, w / 2, y, w * 0.78);
      y += 78 * s;
      ctx.font = `700 ${Math.round(78 * s)}px '${fontBase}', serif`;
      ctx.fillStyle = foil;
      ctx.fillText(data.names, w / 2, y, w * 0.78);
      y += 80 * s;
      ctx.font = `500 ${Math.round(28 * s)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = textColor;
      wrapText(ctx, data.message, w * 0.76).slice(0, 2).forEach((ln) => { ctx.fillText(ln, w / 2, y); y += 42 * s; });
      y += 45 * s;
      drawDetailsRow(ctx, w / 2, y, w * 0.80, s, tpl, foil, data, textColor);
    }

    // ===== LAYOUT 7: BABY PHOTO WREATH (Images 1, 3, 11) =====
    else if (activeLayout === "baby-wreath") {
      const cx = w / 2, cy = h * 0.31, r = 215 * s;
      // Floral wreath petals around circle
      for (let i = 0; i < 14; i++) {
        const ang = (i * Math.PI * 2) / 14;
        drawFlowerCluster(ctx, cx + Math.cos(ang) * (r + 22 * s), cy + Math.sin(ang) * (r + 22 * s), 1.5 * s, "#F2BAC9", "#FFF4F7");
      }
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
      if (data.subjectImage) drawCoverImage(ctx, data.subjectImage, cx - r, cy - r, r * 2, r * 2, data.photoZoom, data.photoOffsetY);
      else drawPhotoPlaceholder(ctx, cx - r, cy - r, r * 2, r * 2, tpl, "ارفع صورة المولود 👶");
      ctx.restore();
      ctx.strokeStyle = foil; ctx.lineWidth = 6 * s;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();

      let y = h * 0.56;
      ctx.font = `600 ${Math.round(34 * s)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = subColor;
      ctx.fillText(data.subtitle, cx, y, w * 0.78);
      y += 88 * s;
      ctx.font = `700 ${Math.round(98 * s)}px '${fontBase}', serif`;
      ctx.fillStyle = foil;
      ctx.fillText(data.names, cx, y, w * 0.78);
      y += 96 * s;
      ctx.font = `600 ${Math.round(32 * s)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = textColor;
      wrapText(ctx, data.message, w * 0.76).slice(0, 3).forEach((ln) => { ctx.fillText(ln, cx, y); y += 48 * s; });
      y += 45 * s;
      ctx.font = `700 ${Math.round(28 * s)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = foil;
      ctx.fillText(`📅 ${formatArabicDate(data.date)}`, cx, y, w * 0.78);
    }

    // ===== LAYOUT 8: BABY PASTEL & BOTANICAL (Images 7 & 10) =====
    else if (activeLayout === "baby-pastel" || activeLayout === "baby-botanical") {
      // Top bunting flags for pastel
      if (tpl.layout === "baby-pastel") {
        ctx.save();
        ctx.strokeStyle = foil; ctx.lineWidth = 3 * s;
        ctx.beginPath(); ctx.moveTo(60 * s, 90 * s); ctx.quadraticCurveTo(w / 2, 190 * s, w - 60 * s, 90 * s); ctx.stroke();
        for (let i = 0; i < 7; i++) {
          const fx = 140 * s + i * ((w - 280 * s) / 6);
          const fy = 115 * s + Math.sin((i / 6) * Math.PI) * 52 * s;
          ctx.fillStyle = i % 2 === 0 ? foil : "#FFFFFF";
          ctx.beginPath(); ctx.moveTo(fx - 34 * s, fy); ctx.lineTo(fx + 34 * s, fy); ctx.lineTo(fx, fy + 68 * s); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      } else {
        // Warm beige arch
        ctx.save();
        ctx.fillStyle = "rgba(182, 160, 128, 0.26)";
        ctx.beginPath();
        ctx.roundRect(120 * s, 210 * s, w - 240 * s, h * 0.56, [380 * s, 380 * s, 40 * s, 40 * s]);
        ctx.fill();
        ctx.restore();
      }

      let y = h * 0.26;
      ctx.font = `700 ${Math.round(34 * s)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = subColor;
      ctx.fillText(data.header, w / 2, y, w * 0.76);
      y += 72 * s;
      ctx.font = `600 ${Math.round(32 * s)}px 'Tajawal', sans-serif`;
      ctx.fillText(data.subtitle, w / 2, y, w * 0.76);
      y += 110 * s;
      ctx.font = `700 ${Math.round(112 * s)}px '${fontBase}', serif`;
      ctx.fillStyle = foil;
      ctx.fillText(data.names, w / 2, y, w * 0.76);
      y += 116 * s;
      ctx.font = `600 ${Math.round(34 * s)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = textColor;
      wrapText(ctx, data.message, w * 0.74).slice(0, 3).forEach((ln) => { ctx.fillText(ln, w / 2, y); y += 52 * s; });
      y += 50 * s;
      drawDetailsRow(ctx, w / 2, y, w * 0.80, s, tpl, foil, data, textColor);
    }

    // ===== LAYOUT 9: STUDIO ARTWORK CENTERED (5 One-Click Designer Typography Styles!) =====
    else {
      const fScale = (data.fontScale || 100) / 100;
      const preset = TYPO_PRESETS[data.typoPreset] || TYPO_PRESETS["royal-gulf"];
      const zone = ART_SAFE_ZONES[tpl.artSrc] || { cx: 0.50, top: 0.24, maxW: 0.60, rot: 0 };
      const cx = w * zone.cx;
      const maxW = w * (isWide ? Math.min(0.70, zone.maxW + 0.08) : zone.maxW);
      let y = h * (isWide ? 0.20 : zone.top);

      ctx.save();
      if (zone.rot && !isWide) {
        ctx.translate(cx, h * 0.56);
        ctx.rotate(zone.rot);
        ctx.translate(-cx, -h * 0.56);
      }

      if (preset.crownText) {
        ctx.fillStyle = foil;
        drawFitText(ctx, preset.crownText, cx, y - 34 * s, maxW * 0.5, preset.headerFont, 700, 44 * s * fScale, 22);
        y += 22 * s;
      }

      if (data.guestName) {
        ctx.fillStyle = foil;
        drawFitText(ctx, `دعوة خاصة إلى: ${data.guestName}`, cx, y, maxW, preset.subFont, 700, 24 * s * fScale, 15);
        y += 44 * s;
      }
      if (data.header) {
        ctx.fillStyle = foil;
        const hLines = wrapText(ctx, data.header, maxW).slice(0, 2);
        hLines.forEach((ln) => {
          drawFitText(ctx, ln, cx, y, maxW, preset.headerFont, 700, (isWide ? 28 : 34) * s * fScale, 16);
          y += (isWide ? 36 : 44) * s;
        });
        y += 6 * s;
      }
      if (data.subtitle) {
        ctx.fillStyle = subColor;
        drawFitText(ctx, data.subtitle, cx, y, maxW, preset.subFont, 600, (isWide ? 24 : 28) * s * fScale, 15);
        y += (isWide ? 54 : 76) * s;
      }
      if (data.names) {
        ctx.save();
        ctx.shadowColor = tpl.accentSoft; ctx.shadowBlur = 16 * s;
        ctx.fillStyle = foil;
        const prettyNames = data.typoPreset === "royal-gulf" ? data.names.replace(/\s*&\s*/g, "  ♥  ") : data.names;
        wrapText(ctx, prettyNames, maxW * 0.96).slice(0, 2).forEach((ln) => {
          drawFitText(ctx, ln, cx, y, maxW * 0.96, preset.nameFont, 700, (isWide ? 64 : 84) * s * fScale, 32);
          y += (isWide ? 70 : 90) * s;
        });
        ctx.restore();
      }
      drawDividerStyle(ctx, preset.divider, cx, y - 20 * s, maxW * 0.36, s, foil);
      y += 16 * s;

      if (data.message) {
        ctx.font = `500 ${Math.round((isWide ? 22 : 26) * s * fScale)}px '${preset.bodyFont}', 'Tajawal', sans-serif`;
        ctx.fillStyle = textColor;
        wrapText(ctx, data.message, maxW).slice(0, 3).forEach((ln) => { ctx.fillText(ln, cx, y, maxW); y += (isWide ? 32 : 40) * s; });
        y += (isWide ? 22 : 34) * s;
      }

      y += drawDesignerDetails(ctx, preset.detailsMode, cx, y, maxW, s, tpl, foil, data, textColor, subColor, preset.bodyFont);

      if (data.host) {
        ctx.fillStyle = subColor;
        drawFitText(ctx, data.host, cx, y, maxW, preset.subFont, 600, 22 * s * fScale, 14);
        y += 32 * s;
      }
      if (data.notes) {
        ctx.fillStyle = foil;
        drawFitText(ctx, data.notes, cx, y, maxW, preset.bodyFont, 600, 19 * s * fScale, 13);
      }
      ctx.restore();
    }

    // Subtle Shimmer Particles
    ctx.save();
    particles.forEach((p) => {
      const py = ((p.y - (timeMs * p.speedY) / 16) % 1 + 1) % 1;
      ctx.fillStyle = tpl.accent;
      ctx.globalAlpha = Math.max(0.05, 0.16 + 0.18 * Math.sin(timeMs * 0.003 + p.phase));
      ctx.beginPath(); ctx.arc(p.x * w, py * h, p.r * s, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();

    // Optional Scannable QR Code
    if (data.showQr) {
      const qrImg = ensureQrLoaded(data, () => { if (!isAnimating) renderInvitation(canvas, data, 1, 0); });
      const qrSize = Math.round((isWide ? 100 : 124) * s);
      const qx = tpl.layout === "photo-arch-split" ? w * 0.74 - qrSize / 2 : w / 2 - qrSize / 2;
      const qy = h - qrSize - (data.showWatermark ? 128 : 88) * s;
      ctx.save();
      ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = foil; ctx.lineWidth = 2.2 * s;
      ctx.beginPath(); ctx.roundRect(qx - 7 * s, qy - 7 * s, qrSize + 14 * s, qrSize + 14 * s, 12 * s); ctx.fill(); ctx.stroke();
      if (qrImg) ctx.drawImage(qrImg, qx, qy, qrSize, qrSize);
      ctx.restore();
    }

    // Watermark (Free version) or VIP Preview Ribbon
    if (tpl.vip && !data.isVip) {
      ctx.save();
      ctx.fillStyle = "rgba(7, 13, 31, 0.76)";
      ctx.beginPath(); ctx.roundRect(w / 2 - 220 * s, 32 * s, 440 * s, 50 * s, 999); ctx.fill();
      ctx.fillStyle = "#F9E6A2";
      ctx.font = `800 ${Math.round(24 * s)}px 'Tajawal', sans-serif`;
      ctx.fillText("👑 معاينة قالب VIP — فعّل للتحميل بدون شعار", w / 2, 58 * s);
      ctx.restore();
    }

    if (data.showWatermark) {
      ctx.globalAlpha = 0.76;
      ctx.font = `700 ${Math.round(22 * s)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = foil;
      ctx.fillText(`✨ صُمم عبر ${CFG.brandNameAr || "بُشرى"} • ${CFG.domainLabel || "bushra-invites.pages.dev"}`, w / 2, h - 54 * s);
    }

    ctx.restore();
  }

  function redraw() {
    const canvas = $("invite-canvas");
    if (!canvas) return;
    renderInvitation(canvas, state, 1, 0);
    $("preview-ratio-badge").textContent = `${state.ratio} • HD`;
    $("preview-frame-wrap").classList.toggle("wide-mode", state.ratio === "16:9");
    const tpl = getTemplate();
    $("subject-photo-bar").classList.toggle("hidden", !tpl.hasPhoto);
    $("photo-style-bar")?.classList.toggle("hidden", !tpl.hasPhoto);
    $("photo-adjust-bar")?.classList.toggle("hidden", !(tpl.hasPhoto && state.subjectImage));
    $("subject-photo-label").textContent = state.subjectImage ? "📸 تغيير صورة صاحب المناسبة" : `📸 ارفع صورة داخل قالب «${tpl.name}»`;
    $("clear-subject-btn").classList.toggle("hidden", !state.subjectImage);
  }

  function toggleAnimationPreview() {
    if (isAnimating) {
      isAnimating = false; cancelAnimationFrame(animFrameId);
      $("play-icon").textContent = "▶"; redraw(); return;
    }
    isAnimating = true; animStartTime = performance.now(); $("play-icon").textContent = "⏹";
    const loop = (now) => {
      if (!isAnimating) return;
      const elapsed = now - animStartTime;
      renderInvitation($("invite-canvas"), state, Math.min(1, elapsed / 1800), elapsed);
      animFrameId = requestAnimationFrame(loop);
    };
    animFrameId = requestAnimationFrame(loop);
  }

  function downloadHDImage(canvasEl = $("invite-canvas"), customData = state) {
    const tpl = getTemplate(customData.templateId);
    if (tpl.vip && !state.isVip && customData === state) {
      openModal("vip-modal");
      trackEvent("vip_modal_open", { source: "vip_template_download" });
      showToast("👑 هذا القالب ضمن باقة VIP — فعّل الكود لتحميله بدون علامة مائية!");
      return;
    }
    renderInvitation(canvasEl, customData, 1, 0);
    const link = document.createElement("a");
    const safeName = (customData.names || "bushra-invite").replace(/[^\w\u0600-\u06FF]+/g, "-");
    link.download = `bushra-${safeName}-${customData.ratio.replace(":", "x")}.png`;
    link.href = canvasEl.toDataURL("image/png", 1.0);
    link.click();
    trackEvent("download_hd");
    showToast("✅ تم تحميل الدعوة بأعلى جودة HD!");
  }

  async function exportAnimatedVideo() {
    if (!state.isVip) {
      openModal("vip-modal");
      trackEvent("vip_modal_open", { source: "video_export" });
      showToast("👑 تصدير الفيديو المتحرك HD متاح في باقة VIP");
      return;
    }
    if (typeof MediaRecorder === "undefined") { showToast("⚠️ المتصفح لا يدعم تسجيل الفيديو."); return; }
    const canvas = $("invite-canvas");
    const stream = canvas.captureStream(30);
    const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9") ? "video/webm;codecs=vp9" : "video/webm";
    const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 5_000_000 });
    const chunks = [];
    recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
    const btn = $("quick-video-btn"), orig = btn.innerHTML;
    btn.disabled = true; btn.innerHTML = "<span>⏳</span><span>جاري التصدير (6ث)...</span>";
    recorder.start();
    const start = performance.now();
    await new Promise((resolve) => {
      const step = (now) => {
        const el = now - start;
        renderInvitation(canvas, state, Math.min(1, el / 2200), el);
        if (el < 6000) requestAnimationFrame(step); else resolve();
      };
      requestAnimationFrame(step);
    });
    recorder.stop();
    await new Promise((res) => (recorder.onstop = res));
    const url = URL.createObjectURL(new Blob(chunks, { type: mimeType }));
    const a = document.createElement("a"); a.href = url; a.download = `bushra-reel-${state.ratio.replace(":", "x")}.webm`; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    btn.disabled = false; btn.innerHTML = orig; redraw();
    trackEvent("export_video");
    showToast("🎬 تم تحميل فيديو الدعوة المتحرك بنجاح!");
  }

  // ---------- Interactive Envelope RSVP Payload (With Real Voice Note & Guestbook!) ----------
  async function ensureVoiceUploaded() {
    if (!state.voiceBlob || state.voiceId) return state.voiceId || "";
    const base = (CFG.apiBaseUrl || "").replace(/\/+$/, "");
    if (!base) return "";
    try {
      const b64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result).split(",")[1] || "");
        reader.onerror = reject;
        reader.readAsDataURL(state.voiceBlob);
      });
      const res = await fetch(`${base}/api/voice`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mime: state.voiceMime || "audio/webm", data: b64 })
      });
      const data = await res.json();
      if (res.ok && data.id) {
        state.voiceId = data.id;
        return data.id;
      }
    } catch {}
    return "";
  }

  function encodeInvitePayload(overrideGuest = null) {
    const payload = {
      o: state.occasion, r: state.ratio, t: state.templateId, f: state.font, fs: state.fontScale,
      h: state.header, s: state.subtitle, nm: state.names, m: state.message,
      d: state.date, tm: state.time, v: state.venue, hs: state.host, nt: state.notes,
      gn: overrideGuest !== null ? overrideGuest : state.guestName,
      mp: state.mapUrl, ph: state.rsvpPhone, qr: state.showQr ? 1 : 0, wm: state.showWatermark ? 1 : 0,
      vid: state.voiceId || ""
    };
    const bytes = new TextEncoder().encode(JSON.stringify(payload));
    let bin = ""; bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decodeInvitePayload(encoded) {
    try {
      let b64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      const bin = atob(b64);
      const p = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
      return {
        occasion: p.o || "wedding", ratio: p.r || "9:16", templateId: p.t || "royal-night", font: p.f || "Amiri", fontScale: p.fs || 100,
        header: p.h || "", subtitle: p.s || "", names: p.nm || "", message: p.m || "",
        date: p.d || "", time: p.tm || "", venue: p.v || "", host: p.hs || "", notes: p.nt || "",
        guestName: p.gn || "", mapUrl: p.mp || "", rsvpPhone: p.ph || "",
        showQr: p.qr !== 0, showWatermark: p.wm !== 0, voiceId: p.vid || "",
        inviteKey: (encoded || "").slice(0, 24),
        isVip: true, subjectImage: null, customBgImage: null
      };
    } catch { return null; }
  }

  function buildInviteUrl(overrideGuest = null) {
    return `${window.location.href.split("?")[0].split("#")[0]}?invite=${encodeInvitePayload(overrideGuest)}`;
  }

  async function openRsvpLinkModal() {
    if (state.voiceBlob && !state.voiceId) {
      showToast("🎙️ جاري حفظ رسالتك الصوتية داخل المظروف...");
      await ensureVoiceUploaded();
    }
    const inviteUrl = buildInviteUrl();
    $("rsvp-link-output").value = inviteUrl;
    const greeting = state.guestName ? `أهلاً ${state.guestName}، ` : "";
    const voiceHint = state.voiceId ? " (مع رسالة صوتية خاصة 🎙️)" : "";
    const waText = encodeURIComponent(`✉️ ${greeting}${state.subtitle} ${state.names}${voiceHint}\n\nاضغط لفتح المظروف الملكي ومشاهدة تفاصيل الدعوة:\n${inviteUrl}`);
    $("share-rsvp-wa-btn").href = `https://wa.me/?text=${waText}`;
    $("open-rsvp-preview-btn").href = inviteUrl;
    trackEvent("create_rsvp");
    openModal("rsvp-link-modal");
  }

  function generateBulkGuestLinks() {
    const raw = $("bulk-guests-input").value.trim();
    const listEl = $("bulk-guests-list");
    listEl.innerHTML = "";
    if (!raw) { showToast("اكتب أسماء ضيوفك أولاً (كل اسم في سطر)"); return; }
    const names = raw.split(/\r?\n/).map((s) => s.trim()).filter(Boolean).slice(0, 50);
    names.forEach((guest) => {
      const url = buildInviteUrl(guest);
      const waText = encodeURIComponent(`✉️ دعوة خاصة إلى ${guest}\n${state.subtitle} ${state.names}\n\nاضغط لفتح المظروف الملكي:\n${url}`);
      const row = document.createElement("div");
      row.className = "guest-row";
      row.innerHTML = `<strong>👤 ${guest}</strong><div class="guest-row-btns"><a class="guest-wa-btn" href="https://wa.me/?text=${waText}" target="_blank" rel="noopener">واتساب</a><button class="guest-copy-btn" type="button">نسخ</button></div>`;
      row.querySelector(".guest-copy-btn").addEventListener("click", async () => {
        await navigator.clipboard.writeText(url);
        showToast(`✅ تم نسخ رابط دعوة «${guest}»!`);
      });
      listEl.appendChild(row);
    });
    showToast(`✨ تم تجهيز ${names.length} رابط مظروف مخصص!`);
  }

  // ---------- Guest Wax-Seal Envelope View ----------
  let rsvpAnimId = null;
  function mountRsvpGuestView(inviteData, isDemoFromEditor = false) {
    $("editor-view").classList.add("hidden");
    $("rsvp-view").classList.remove("hidden");
    $("envelope-stage").classList.remove("hidden");
    $("rsvp-revealed").classList.add("hidden");
    $("luxury-envelope").classList.remove("opening");

    const backBtn = $("back-to-editor-btn");
    backBtn.classList.toggle("hidden", !isDemoFromEditor);
    backBtn.onclick = () => { cancelAnimationFrame(rsvpAnimId); $("rsvp-view").classList.add("hidden"); $("editor-view").classList.remove("hidden"); };

    $("envelope-guest-banner").textContent = inviteData.guestName ? `دعوة خاصة إلى: ${inviteData.guestName}` : (inviteData.subtitle || "دعوة خاصة");
    $("env-peek-title").textContent = inviteData.names || "بُشرى";

    $("luxury-envelope").onclick = () => {
      const env = $("luxury-envelope");
      if (env.classList.contains("opening")) return;
      env.classList.add("opening");
      playEnvelopeChime();
      setTimeout(() => {
        $("envelope-stage").classList.add("hidden");
        $("rsvp-revealed").classList.remove("hidden");
        startRevealedGuestCard(inviteData);
      }, 900);
    };
    $("rsvp-replay-env-btn").onclick = () => {
      cancelAnimationFrame(rsvpAnimId);
      $("rsvp-revealed").classList.add("hidden");
      $("envelope-stage").classList.remove("hidden");
      $("luxury-envelope").classList.remove("opening");
    };
  }

  function startRevealedGuestCard(inviteData) {
    const canvas = $("rsvp-canvas");
    const start = performance.now();
    const loop = (now) => {
      const el = now - start;
      renderInvitation(canvas, inviteData, Math.min(1, el / 1700), el);
      rsvpAnimId = requestAnimationFrame(loop);
    };
    rsvpAnimId = requestAnimationFrame(loop);

    // Host Voice Message Playback (Server voiceId or local editor preview voiceUrl)
    const base = (CFG.apiBaseUrl || "").replace(/\/+$/, "");
    const voiceSrc = inviteData.voiceId && base
      ? `${base}/api/voice/${encodeURIComponent(inviteData.voiceId)}`
      : (inviteData.voiceUrl || "");
    const vBox = $("rsvp-voice-box");
    const vAudio = $("rsvp-voice-audio");
    if (voiceSrc && vBox && vAudio) {
      vAudio.src = voiceSrc;
      vBox.classList.remove("hidden");
      vAudio.play().catch(() => {});
    } else if (vBox) {
      vBox.classList.add("hidden");
    }

    // Live Guestbook Wishes Wall
    const wishesKey = inviteData.inviteKey || "demo";
    const loadWishes = async () => {
      if (!base || !$("wishes-list")) return;
      try {
        const res = await fetch(`${base}/api/wishes/${encodeURIComponent(wishesKey)}`);
        const data = await res.json();
        const items = data.wishes || [];
        $("wishes-list").innerHTML = items.map((w) => {
          const div = document.createElement("div");
          div.className = "wish-item";
          const st = document.createElement("strong"); st.textContent = "💌 " + w.guest_name;
          const sp = document.createElement("span"); sp.textContent = w.wish_text;
          div.appendChild(st); div.appendChild(sp);
          return div.outerHTML;
        }).join("");
      } catch {}
    };
    loadWishes();
    if ($("wish-submit-btn")) {
      $("wish-submit-btn").onclick = async () => {
        const gName = ($("wish-guest-name")?.value || "").trim();
        const wText = ($("wish-text")?.value || "").trim();
        if (!gName || !wText) { showToast("اكتب اسمك والتهنئة أولاً"); return; }
        if (!base) { showToast("✅ تم حفظ تهنئتك!"); return; }
        const res = await fetch(`${base}/api/wishes`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ inviteKey: wishesKey, guestName: gName, wishText: wText })
        });
        if (res.ok) {
          $("wish-guest-name").value = ""; $("wish-text").value = "";
          showToast("💌 تم إضافة تهنئتك بنجاح!");
          loadWishes();
        }
      };
    }

    if (inviteData.date) {
      const target = new Date(inviteData.date + "T20:00:00").getTime();
      if (target > Date.now()) {
        $("rsvp-countdown-box").classList.remove("hidden");
        const updateCd = () => {
          const diff = Math.max(0, target - Date.now());
          $("cd-days").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
          $("cd-hours").textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, "0");
          $("cd-mins").textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, "0");
          $("cd-secs").textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
        };
        updateCd();
        clearInterval(window._bushraCdTimer);
        window._bushraCdTimer = setInterval(updateCd, 1000);
      }
    }

    const waBtn = $("rsvp-whatsapp-btn");
    if (inviteData.rsvpPhone) {
      const clean = inviteData.rsvpPhone.replace(/[^\d]/g, "");
      const who = inviteData.guestName ? ` (${inviteData.guestName})` : "";
      waBtn.href = `https://wa.me/${clean}?text=${encodeURIComponent(`السلام عليكم، أؤكد حضوري${who} لمناسبة (${inviteData.names}) بإذن الله 🌹`)}`;
      waBtn.classList.remove("hidden");
    } else waBtn.classList.add("hidden");

    const mapBtn = $("rsvp-map-btn");
    if (inviteData.mapUrl) { mapBtn.href = inviteData.mapUrl; mapBtn.classList.remove("hidden"); }
    else mapBtn.classList.add("hidden");

    $("rsvp-calendar-btn").onclick = () => {
      const dt = (inviteData.date || defaultFutureDate).replace(/-/g, "");
      const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "BEGIN:VEVENT", `SUMMARY:${inviteData.subtitle} ${inviteData.names}`, `DTSTART:${dt}T180000Z`, `DTEND:${dt}T220000Z`, `LOCATION:${inviteData.venue || ""}`, `DESCRIPTION:${inviteData.message || ""}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
      a.download = "bushra-event.ics"; a.click();
    };
    $("rsvp-download-btn").onclick = () => downloadHDImage(canvas, inviteData);
  }

  // ---------- Categorized Template Gallery ----------
  function openModal(id) { $(id).classList.remove("hidden"); }
  function closeModal(id) { $(id).classList.add("hidden"); }

  function renderTemplatesGrid() {
    const grid = $("templates-grid");
    grid.innerHTML = "";
    $("gallery-title").textContent = CATEGORY_TITLES[state.occasion] || "القوالب";
    $("wedding-style-row").classList.toggle("hidden", state.occasion !== "wedding");

    const filtered = TEMPLATES.filter((t) => {
      if (t.category !== state.occasion) return false;
      if (state.tierFilter === "free") return !t.vip;
      if (state.tierFilter === "vip") return t.vip;
      return true;
    });

    filtered.forEach((tpl) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tpl-card-v3" + (tpl.id === state.templateId ? " active" : "");
      const bgStyle = tpl.artSrc
        ? `background-image:url('${tpl.artSrc}');border-color:${tpl.accent};`
        : `background:linear-gradient(135deg,${tpl.bg[0]},${tpl.bg[1]});border-color:${tpl.accent};`;
      btn.innerHTML = `
        <div class="tpl-preview-box" style="${bgStyle}">
          ${tpl.artSrc ? "" : `<span>${tpl.icon}</span>`}
          <span class="tier-badge ${tpl.vip ? "tier-vip" : "tier-free"}">${tpl.vip ? (state.isVip ? "👑 مفتوح" : "👑 VIP") : "مجاني"}</span>
          ${tpl.hasPhoto ? '<span class="photo-badge">📸 بالصورة</span>' : ""}
        </div>
        <div class="tpl-meta">
          <strong>${tpl.name}</strong>
          <small>${tpl.desc}</small>
        </div>
      `;
      btn.addEventListener("click", () => {
        state.templateId = tpl.id;
        // Auto-apply curated matching Arabic font for this template's visual style!
        const zone = ART_SAFE_ZONES[tpl.artSrc];
        if (zone?.defaultFont) {
          state.font = zone.defaultFont;
          document.querySelectorAll("#font-grid .mini-pill").forEach((b) => b.classList.toggle("active", b.dataset.font === state.font));
        }
        renderTemplatesGrid();
        redraw();
        if (tpl.vip && !state.isVip) {
          showToast("👑 بتعاين قالب VIP — جرّبه بصورتك وفعّل الباقة وقت التحميل!");
        }
      });
      grid.appendChild(btn);
    });
  }

  function applyOccasion(occKey) {
    const preset = OCCASIONS[occKey] || OCCASIONS.wedding;
    if (occKey !== "akleel") state.occasion = occKey;
    state.header = preset.header; state.subtitle = preset.subtitle;
    state.names = preset.names; state.message = preset.message;
    state.venue = preset.venue; state.host = preset.host; state.notes = preset.notes || "";

    $("input-header").value = state.header; $("input-subtitle").value = state.subtitle;
    $("input-names").value = state.names; $("input-message").value = state.message;
    $("input-venue").value = state.venue; $("input-host").value = state.host;
    $("input-notes").value = state.notes;

    // Pick first template & best matching Designer Typography Preset for this category
    const catPresetMap = { wedding: "royal-gulf", engagement: "editorial-mag", newborn: "baby-playful", graduation: "editorial-mag", eid: "royal-gulf" };
    state.typoPreset = catPresetMap[state.occasion] || "royal-gulf";
    document.querySelectorAll("#typo-preset-grid .typo-preset-card").forEach((b) => b.classList.toggle("active", b.dataset.preset === state.typoPreset));
    const catTemplates = TEMPLATES.filter((t) => t.category === state.occasion);
    if (catTemplates.length && !catTemplates.some((t) => t.id === state.templateId)) {
      state.templateId = catTemplates[0].id;
    }
    renderTemplatesGrid();
    redraw();
  }

  function surpriseMe() {
    const catList = TEMPLATES.filter((t) => t.category === state.occasion);
    const randTpl = catList[Math.floor(Math.random() * catList.length)] || TEMPLATES[0];
    const fonts = ["Amiri", "Aref Ruqaa", "Reem Kufi", "Cairo", "Tajawal"];
    state.templateId = randTpl.id;
    state.font = fonts[Math.floor(Math.random() * fonts.length)];
    document.querySelectorAll("#font-grid .mini-pill").forEach((b) => b.classList.toggle("active", b.dataset.font === state.font));
    renderTemplatesGrid();
    redraw();
    showToast(`✨ تم اختيار قالب «${randTpl.name}»!`);
  }

  function wireEditorEvents() {
    $("input-date").value = state.date;
    $("vip-price-egp").textContent = CFG.priceEGP || "99 ج.م";
    $("vip-price-sar").textContent = CFG.priceSAR || "19 ر.س";
    $("vip-price-usd").textContent = CFG.priceUSD || "$5";
    $("pay-instapay").textContent = CFG.instapayHandle || "tarekmoustafa15@instapay";
    $("pay-vfcash").textContent = CFG.vodafoneCash || "01130183152";
    if ($("pay-instapay-link") && CFG.instapayUrl) $("pay-instapay-link").href = CFG.instapayUrl;
    if ($("vip-instapay-btn") && CFG.instapayUrl) $("vip-instapay-btn").href = CFG.instapayUrl;
    if ($("vip-telegram-pay-btn") && CFG.telegramUrl) $("vip-telegram-pay-btn").href = CFG.telegramUrl;

    // Category bar
    $("occasion-grid").addEventListener("click", (e) => {
      const btn = e.target.closest(".cat-pill");
      if (!btn) return;
      document.querySelectorAll("#occasion-grid .cat-pill").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      applyOccasion(btn.dataset.occasion);
    });

    // Tier filter (All / Free / VIP)
    $("tier-filter").addEventListener("click", (e) => {
      const btn = e.target.closest(".mini-pill");
      if (!btn) return;
      document.querySelectorAll("#tier-filter .mini-pill").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      state.tierFilter = btn.dataset.tier;
      renderTemplatesGrid();
    });

    // Wedding Islamic vs Akleel quick toggle
    $("wedding-style-row").addEventListener("click", (e) => {
      const btn = e.target.closest(".mini-pill");
      if (!btn) return;
      document.querySelectorAll("#wedding-style-row .mini-pill").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      applyOccasion(btn.dataset.wstyle === "akleel" ? "akleel" : "wedding");
    });

    // Studio Tabs
    $("studio-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".studio-tab");
      if (!btn) return;
      document.querySelectorAll(".studio-tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      $(btn.dataset.tab).classList.add("active");
    });

    $("demo-envelope-btn").addEventListener("click", () => mountRsvpGuestView({ ...state }, true));

    $("ratio-grid").addEventListener("click", (e) => {
      const btn = e.target.closest(".ratio-card");
      if (!btn) return;
      document.querySelectorAll("#ratio-grid .ratio-card").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      state.ratio = btn.dataset.ratio;
      redraw();
    });

    $("typo-preset-grid")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".typo-preset-card");
      if (!btn) return;
      document.querySelectorAll("#typo-preset-grid .typo-preset-card").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.typoPreset = btn.dataset.preset;
      redraw();
    });

    $("tone-grid")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".mini-pill");
      if (!btn) return;
      document.querySelectorAll("#tone-grid .mini-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.textTone = btn.dataset.tone;
      redraw();
    });

    $("input-font-scale")?.addEventListener("input", (e) => {
      state.fontScale = Number(e.target.value);
      if ($("font-scale-val")) $("font-scale-val").textContent = `${state.fontScale}%`;
      redraw();
    });

    $("input-photo-zoom")?.addEventListener("input", (e) => { state.photoZoom = Number(e.target.value); redraw(); });
    $("input-photo-y")?.addEventListener("input", (e) => { state.photoOffsetY = Number(e.target.value); redraw(); });

    $("photo-style-bar")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".mini-pill");
      if (!btn) return;
      document.querySelectorAll("#photo-style-bar .mini-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.photoLayout = btn.dataset.playout;
      redraw();
    });

    // Voice Recorder (Mic up to 20s) + Any Audio File Upload
    let micRecorder = null, micChunks = [], micTimer = null;
    const setVoicePreview = (blob, mime) => {
      if (state.voiceUrl) URL.revokeObjectURL(state.voiceUrl);
      state.voiceBlob = blob; state.voiceMime = mime || blob.type || "audio/webm";
      state.voiceId = "";
      state.voiceUrl = URL.createObjectURL(blob);
      $("voice-preview-audio").src = state.voiceUrl;
      $("voice-preview-box").classList.remove("hidden");
      showToast("🎙️ تم تجهيز رسالتك الصوتية داخل الدعوة!");
    };

    $("voice-rec-btn")?.addEventListener("click", async () => {
      const btn = $("voice-rec-btn");
      if (micRecorder && micRecorder.state === "recording") {
        clearTimeout(micTimer);
        micRecorder.stop();
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mime = MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? "audio/webm;codecs=opus" : "audio/webm";
        micRecorder = new MediaRecorder(stream, { mimeType: mime, audioBitsPerSecond: 32000 });
        micChunks = [];
        micRecorder.ondataavailable = (ev) => { if (ev.data.size > 0) micChunks.push(ev.data); };
        micRecorder.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          btn.textContent = "🎙️ سجّل بصوتك الآن";
          setVoicePreview(new Blob(micChunks, { type: "audio/webm" }), "audio/webm");
        };
        micRecorder.start();
        btn.textContent = "⏹ إيقاف التسجيل (جاري...)";
        micTimer = setTimeout(() => { if (micRecorder?.state === "recording") micRecorder.stop(); }, 20000);
      } catch {
        showToast("⚠️ اسمح للمتصفح بالوصول للميكروفون أو ارفع ملف صوتي.");
      }
    });

    // Automatic Video-to-Voice Extractor (100% Client-Side: Decodes any MP4/MOV/WebM/MP3 -> clean 16kHz Mono Voice WAV)
    async function extractVoiceFromMediaFile(file) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const arrBuf = await file.arrayBuffer();
      const ctx = new AudioCtx();
      const decoded = await ctx.decodeAudioData(arrBuf.slice(0));
      const maxSec = Math.min(decoded.duration, 18);
      const targetRate = 16000;
      const length = Math.floor(maxSec * targetRate);
      const offline = new OfflineAudioContext(1, length, targetRate);
      const src = offline.createBufferSource();
      src.buffer = decoded;
      src.connect(offline.destination);
      src.start(0);
      const rendered = await offline.startRendering();
      ctx.close().catch(() => {});

      // Encode 16kHz Mono 16-bit PCM WAV (~32KB/sec -> 18s = ~576KB, instant & universal!)
      const samples = rendered.getChannelData(0);
      const wavBuf = new ArrayBuffer(44 + samples.length * 2);
      const view = new DataView(wavBuf);
      const writeStr = (off, str) => { for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i)); };
      writeStr(0, "RIFF"); view.setUint32(4, 36 + samples.length * 2, true);
      writeStr(8, "WAVE"); writeStr(12, "fmt "); view.setUint32(16, 16, true);
      view.setUint16(20, 1, true); view.setUint16(22, 1, true);
      view.setUint32(24, targetRate, true); view.setUint32(28, targetRate * 2, true);
      view.setUint16(32, 2, true); view.setUint16(34, 16, true);
      writeStr(36, "data"); view.setUint32(40, samples.length * 2, true);
      let offset = 44;
      for (let i = 0; i < samples.length; i++) {
        const s = Math.max(-1, Math.min(1, samples[i]));
        view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
        offset += 2;
      }
      return new Blob([wavBuf], { type: "audio/wav" });
    }

    $("voice-file-input")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const isVideo = (file.type || "").startsWith("video/") || /\.(mp4|mov|webm|mkv|avi)$/i.test(file.name);
      if (isVideo || file.size > 600000) {
        showToast(isVideo ? "🎬 جاري استخراج الصوت من الفيديو وتحويله لريكورد..." : "⏳ جاري ضغط وتحويل الصوت...");
        try {
          const wavBlob = await extractVoiceFromMediaFile(file);
          setVoicePreview(wavBlob, "audio/wav");
          showToast("✅ تم تحويل الفيديو إلى رسالة صوتية بنجاح!");
        } catch {
          showToast("⚠️ تعذر استخراج الصوت من هذا الملف، جرب فيديو MP4 أو ملف صوتي آخر.");
        }
        return;
      }
      setVoicePreview(file, file.type || "audio/mpeg");
    });

    $("voice-clear-btn")?.addEventListener("click", () => {
      if (state.voiceUrl) URL.revokeObjectURL(state.voiceUrl);
      state.voiceBlob = null; state.voiceUrl = ""; state.voiceId = "";
      $("voice-preview-audio").src = "";
      $("voice-preview-box").classList.add("hidden");
    });

    const bindInput = (id, prop) => { const el = $(id); if (el) el.addEventListener("input", (e) => { state[prop] = e.target.value; redraw(); }); };
    bindInput("input-header", "header"); bindInput("input-subtitle", "subtitle");
    bindInput("input-names", "names"); bindInput("input-message", "message");
    bindInput("input-date", "date"); bindInput("input-time", "time");
    bindInput("input-venue", "venue"); bindInput("input-host", "host");
    bindInput("input-notes", "notes"); bindInput("input-guest-name", "guestName");
    bindInput("input-map", "mapUrl"); bindInput("input-rsvp-phone", "rsvpPhone");

    // Subject Photo Upload (For Photo-Frame Templates!)
    $("subject-photo-input").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => { state.subjectImage = img; redraw(); showToast("📸 تم دمج صورتك داخل القالب بنجاح!"); };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });

    $("clear-subject-btn").addEventListener("click", () => {
      state.subjectImage = null; $("subject-photo-input").value = ""; redraw();
    });

    // Optional Custom Background Upload
    $("bg-file-input").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => { state.customBgImage = img; $("clear-bg-btn").classList.remove("hidden"); redraw(); };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });

    $("clear-bg-btn").addEventListener("click", () => {
      state.customBgImage = null; $("bg-file-input").value = ""; $("clear-bg-btn").classList.add("hidden"); redraw();
    });

    $("input-dimming").addEventListener("input", (e) => {
      state.dimming = Number(e.target.value); $("dimming-value").textContent = `${state.dimming}%`; redraw();
    });

    $("toggle-watermark").addEventListener("change", (e) => {
      if (!e.target.checked && !state.isVip) { e.target.checked = true; openModal("vip-modal"); return; }
      state.showWatermark = e.target.checked; redraw();
    });

    $("toggle-qr").addEventListener("change", (e) => { state.showQr = e.target.checked; redraw(); });
    $("generate-guest-links-btn").addEventListener("click", generateBulkGuestLinks);

    $("phrase-suggest-btn").addEventListener("click", () => {
      const list = $("phrases-list"); list.innerHTML = "";
      (OCCASIONS[state.occasion]?.phrases || OCCASIONS.wedding.phrases).forEach((p) => {
        const btn = document.createElement("button");
        btn.type = "button"; btn.className = "phrase-item"; btn.textContent = p;
        btn.addEventListener("click", () => { state.message = p; $("input-message").value = p; closeModal("phrases-modal"); redraw(); });
        list.appendChild(btn);
      });
      openModal("phrases-modal");
    });

    $("preview-animate-btn").addEventListener("click", toggleAnimationPreview);
    $("surprise-btn").addEventListener("click", surpriseMe);
    $("export-main-btn").addEventListener("click", () => downloadHDImage());
    $("quick-video-btn").addEventListener("click", exportAnimatedVideo);
    $("quick-rsvp-btn").addEventListener("click", openRsvpLinkModal);
    $("vip-badge-btn").addEventListener("click", () => { trackEvent("vip_modal_open", { source: "header_badge" }); openModal("vip-modal"); });

    $("copy-rsvp-link-btn").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText($("rsvp-link-output").value); showToast("✅ تم نسخ رابط المظروف الملكي!"); }
      catch { $("rsvp-link-output").select(); document.execCommand("copy"); showToast("✅ تم نسخ الرابط!"); }
    });

    $("activate-vip-btn").addEventListener("click", async () => {
      const btn = $("activate-vip-btn"), fb = $("vip-feedback");
      btn.disabled = true; fb.style.color = "#F9E6A2"; fb.textContent = "⏳ جاري التحقق من الكود...";
      const result = await redeemVipCodeServer($("vip-code-input").value);
      btn.disabled = false;
      if (result.ok) {
        fb.style.color = "#6EE7B7"; fb.textContent = "🎉 مبروك! تم تفعيل باقة VIP بنجاح.";
        updateVipUI(); renderTemplatesGrid(); redraw();
        setTimeout(() => closeModal("vip-modal"), 1100);
      } else {
        fb.style.color = "#FCA5A5"; fb.textContent = "❌ " + result.error;
      }
    });

    $("theme-toggle-btn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", state.theme);
      $("theme-toggle-btn").textContent = state.theme === "dark" ? "☀️" : "🌙";
    });

    document.querySelectorAll("[data-close]").forEach((btn) => btn.addEventListener("click", () => closeModal(btn.dataset.close)));
    document.querySelectorAll(".modal").forEach((m) => m.addEventListener("click", (e) => { if (e.target === m) m.classList.add("hidden"); }));
  }

  // ---------- Smart PWA Install Prompt (Android Chrome + iOS Safari) ----------
  function setupPwaInstall() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }

    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    if (isStandalone) return;

    const banner = $("pwa-banner");
    const topBtn = $("pwa-top-install-btn");
    const installBtn = $("pwa-install-btn");
    const dismissBtn = $("pwa-dismiss-btn");
    const subText = $("pwa-banner-sub");
    const dismissed = localStorage.getItem("bushra_pwa_dismissed") === "1";

    let deferredPrompt = null;
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (topBtn) topBtn.classList.remove("hidden");
      if (banner && !dismissed) banner.classList.remove("hidden");
    });

    if (isIOS && banner && !dismissed) {
      subText.textContent = "اضغط زر المشاركة ⬆️ ثم «إضافة إلى الشاشة الرئيسية»";
      installBtn.textContent = "الطريقة";
      banner.classList.remove("hidden");
      if (topBtn) topBtn.classList.remove("hidden");
    }

    const triggerInstall = async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === "accepted") {
          showToast("🎉 تم تثبيت تطبيق «بُشرى» على موبايلك!");
          banner?.classList.add("hidden");
          topBtn?.classList.add("hidden");
        }
        deferredPrompt = null;
      } else if (isIOS) {
        showToast("📲 في Safari: اضغط أيقونة المشاركة ⬆️ أسفل الشاشة ثم «إضافة إلى الشاشة الرئيسية»");
      }
    };

    installBtn?.addEventListener("click", triggerInstall);
    topBtn?.addEventListener("click", triggerInstall);
    dismissBtn?.addEventListener("click", () => {
      banner?.classList.add("hidden");
      localStorage.setItem("bushra_pwa_dismissed", "1");
    });
  }

  function init() {
    setupPwaInstall();
    const inviteToken = new URLSearchParams(window.location.search).get("invite");
    if (inviteToken) {
      const guestData = decodeInvitePayload(inviteToken);
      if (guestData) {
        trackEvent("rsvp_guest_open", { occasion: guestData.occasion, template: guestData.templateId });
        document.fonts.ready.then(() => mountRsvpGuestView(guestData, false));
        return;
      }
    }
    renderTemplatesGrid();
    updateVipUI();
    wireEditorEvents();
    verifyStoredVipToken();
    trackEvent("page_view");
    document.fonts.ready.then(() => redraw());
    redraw();
  }

  init();
})();
