/* ==========================================================================
   بُشرى (Bushra V3 Pro Studio)
   19 Categorized Multi-Layout Templates (Free + VIP in every category)
   Subject Photo Masking (Cinematic, Arch Split, Polaroid, Floral Wreath)
   Wax-Seal Envelope • Real QR Code • Server-Side D1 Analytics & VIP Codes
   ========================================================================== */

(() => {
  const CFG = window.BUSHRA_CONFIG || {};

  // ---------- 33 Categorized Templates (Free + VIP in EVERY Category) ----------
  const TEMPLATES = [
    // === 1. WEDDING / AKLEEL ===
    {
      id: "champagne-crown", category: "wedding", vip: false, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-champagne-crown.jpg", icon: "👑", name: "تاج الشامبين الملكي", desc: "ورود عاجية × تاج ذهبي",
      light: true, bg: ["#FBF7EE", "#F2E6CE", "#FAF5EA"],
      foil: ["#B88628", "#8B5E12", "#D4A33E"], accent: "#9B6D1A",
      accentSoft: "rgba(155, 109, 26, 0.25)", text: "#2A2013", subtext: "#6B583D"
    },
    {
      id: "pearl-roses", category: "wedding", vip: false, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-pearl-roses.jpg", icon: "🤍", name: "لؤلؤ الورود البارزة 3D", desc: "أبيض لؤلؤي × ورد مجسّم",
      light: true, bg: ["#FAF8F5", "#F0ECE6", "#F8F6F2"],
      foil: ["#6B4E3D", "#8E6B56", "#4E372A"], accent: "#7A5A46",
      accentSoft: "rgba(122, 90, 70, 0.22)", text: "#2B211B", subtext: "#695A50"
    },
    {
      id: "royal-night", category: "wedding", vip: false, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-royal-navy.jpg", icon: "🕌", name: "ليلة ملكية", desc: "كحلي × قوس ذهبي بارز",
      light: false, bg: ["#070E24", "#122147", "#09132D"],
      foil: ["#FFF3C4", "#DFB75A", "#B8892D"], accent: "#E8C76E",
      accentSoft: "rgba(232, 199, 110, 0.34)", text: "#FAF7EE", subtext: "#CED6EA"
    },
    {
      id: "groom-side-luxury", category: "wedding", vip: true, hasPhoto: true,
      layout: "groom-side-split", artSrc: "./assets/tpl-black-artdeco.jpg", icon: "🤵", name: "بورتريه العريس الجانبي", desc: "صورة جانبية متدرجة وفخمة",
      light: false, bg: ["#1A1410", "#2A1F17", "#110D0A"],
      foil: ["#FCECB9", "#E5BE66", "#BD8D32"], accent: "#EBC872",
      accentSoft: "rgba(235, 200, 114, 0.34)", text: "#FDF9F1", subtext: "#DCD0BE"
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
      layout: "cinematic-photo", artSrc: "./assets/tpl-royal-navy.jpg", icon: "🎬", name: "العريس السينمائي المنقّط", desc: "صورة كاملة + إطار منقّط",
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
    {
      id: "save-date-rings", category: "wedding", vip: true, hasPhoto: true, photoCount: 1,
      layout: "save-the-date-calendar", artSrc: "./assets/tpl-savethedate-rings.jpg", icon: "📅", name: "تقويم Save The Date", desc: "خواتم رومانسية + تقويم حي تلقائي",
      light: false, bg: ["#1A1410", "#2A1F17", "#110D0A"],
      foil: ["#FCECB9", "#E5BE66", "#BD8D32"], accent: "#F2D184",
      accentSoft: "rgba(242, 209, 132, 0.32)", text: "#FFFFFF", subtext: "#E6DAC2"
    },
    {
      id: "katb-ketab-calendar", category: "wedding", vip: true, hasPhoto: true, photoCount: 1,
      layout: "katb-calendar-split", artSrc: "./assets/tpl-grad-pampas.jpg", icon: "💍", name: "كتب كتاب وحنة بالتقويم", desc: "تقويم بقلب + صورة + ثنائي اللغة",
      light: true, bg: ["#F7F1E5", "#EDE3D0", "#F5EEE0"],
      foil: ["#8A6228", "#6B491A", "#B0823E"], accent: "#7A5520",
      accentSoft: "rgba(122, 85, 32, 0.24)", text: "#2B1E12", subtext: "#69553E"
    },
    {
      id: "wed-embossed-calligraphy", category: "wedding", vip: false, hasPhoto: true, photoCount: 1,
      layout: "embossed-floral-arch", artSrc: "./assets/tpl-embossed-ivory-rose.jpg", icon: "🌹", name: "ورود بارزة 3D وقوس ملكي", desc: "داماسك عاجي + قوس صورة متناظر",
      light: true, bg: ["#F8F4EC", "#EFE8DC", "#FAF7F2"],
      foil: ["#8A4F5C", "#663641", "#A86C79"], accent: "#8C5260",
      accentSoft: "rgba(140, 82, 96, 0.22)", text: "#231A1D", subtext: "#665258"
    },
    {
      id: "wed-newspaper-extra", category: "wedding", vip: true, hasPhoto: true, photoCount: 1,
      layout: "wedding-newspaper", artSrc: "", icon: "📰", name: "جريدة الأفراح The Wedding Post", desc: "عدد خاص + صورة + تقويم بقلب",
      light: true, bg: ["#F4EFE6", "#EAE2D3", "#F7F3EC"],
      foil: ["#1A1714", "#38322C", "#0D0B0A"], accent: "#1A1714",
      accentSoft: "rgba(26, 23, 20, 0.2)", text: "#1A1714", subtext: "#524A42"
    },

    // === 2. ENGAGEMENT ===
    {
      id: "lace-burgundy-eng", category: "engagement", vip: false, hasPhoto: true, photoCount: 1,
      layout: "bilingual-lace", artSrc: "./assets/tpl-lace-burgundy.jpg", icon: "🎀", name: "دانتيل عنّابي للخطوبة", desc: "إطار دانتيل + صورتكم + قلوب",
      light: true, bg: ["#F5EAD6", "#EADBC0", "#F3E7D2"],
      foil: ["#6B121F", "#8A1C2C", "#4A0A14"], accent: "#6B121F",
      accentSoft: "rgba(107, 18, 31, 0.25)", text: "#2A1216", subtext: "#6A3B42"
    },
    {
      id: "save-date-eng", category: "engagement", vip: true, hasPhoto: true, photoCount: 1,
      layout: "save-the-date-calendar", artSrc: "./assets/tpl-savethedate-rings.jpg", icon: "📅", name: "تقويم خطوبة Save The Date", desc: "صورة رومانسية + تقويم الشهر",
      light: false, bg: ["#1A1410", "#2A1F17", "#110D0A"],
      foil: ["#FCECB9", "#E5BE66", "#BD8D32"], accent: "#F2D184",
      accentSoft: "rgba(242, 209, 132, 0.32)", text: "#FFFFFF", subtext: "#E6DAC2"
    },
    {
      id: "eng-magazine-vogue", category: "engagement", vip: true, hasPhoto: true, photoCount: 1,
      layout: "magazine-cover", artSrc: "./assets/tpl-savethedate-rings.jpg", icon: "✨", name: "غلاف مجلة ENGAGED الملكي", desc: "ستايل مجلة عالمية + باركود",
      light: false, bg: ["#121014", "#1E1A22", "#0B090C"],
      foil: ["#FCECB9", "#E5BE66", "#BD8D32"], accent: "#F2D184",
      accentSoft: "rgba(242, 209, 132, 0.34)", text: "#FFFFFF", subtext: "#E4DCCB"
    },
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

    // === 3. BIRTHDAY (8 CREATIVE TEMPLATES: 4 FREE + 4 VIP!) ===
    {
      id: "bday-photobooth", category: "birthday", vip: false, hasPhoto: true, photoCount: 4,
      layout: "photobooth-strip", artSrc: "./assets/tpl-scrapbook-photobooth.jpg", icon: "🎞️", name: "شريط Photo Booth (4 صور)", desc: "شريط فيلم 35mm + رسالة بدبوس",
      light: true, bg: ["#F5EFE4", "#EBE1D0", "#F3ECE0"],
      foil: ["#3B2A1E", "#5C4230", "#241911"], accent: "#4A3525",
      accentSoft: "rgba(74, 53, 37, 0.24)", text: "#231912", subtext: "#634E3E"
    },
    {
      id: "bday-paris-ticket", category: "birthday", vip: false, hasPhoto: true, photoCount: 3,
      layout: "vintage-ticket-collage", artSrc: "./assets/tpl-bday-vintage-ticket.jpg", icon: "🎫", name: "تذكرة السعادة وفينيل (3 صور)", desc: "تذكرة فينتاج + فراشة + 3 بولارويد",
      light: true, bg: ["#EFE6D8", "#E3D5C0", "#F3ECE0"],
      foil: ["#4A3322", "#6E4F37", "#2E1E13"], accent: "#6B4A31",
      accentSoft: "rgba(107, 74, 49, 0.24)", text: "#2A1D14", subtext: "#614A38"
    },
    {
      id: "bday-newspaper-front", category: "birthday", vip: true, hasPhoto: true, photoCount: 1,
      layout: "birthday-newspaper", artSrc: "", icon: "📰", name: "جريدة أعياد الميلاد Times", desc: "صفحة أولى حصرية + صورتك + باركود",
      light: true, bg: ["#F4EFE6", "#EAE2D3", "#F7F3EC"],
      foil: ["#1A1714", "#38322C", "#0D0B0A"], accent: "#1A1714",
      accentSoft: "rgba(26, 23, 20, 0.2)", text: "#1A1714", subtext: "#524A42"
    },
    {
      id: "bday-teddy-kraft", category: "birthday", vip: false, hasPhoto: true, photoCount: 1,
      layout: "bday-teddy-frame", artSrc: "./assets/tpl-bday-teddy-kraft.jpg", icon: "🧸", name: "دبدوب كرافت وباقة ورد", desc: "إطار خيش دافئ + صورتك + شمع",
      light: true, bg: ["#D5BE9E", "#C4A882", "#DFCAAE"],
      foil: ["#3E2718", "#613E26", "#29180D"], accent: "#4A2E1B",
      accentSoft: "rgba(74, 46, 27, 0.26)", text: "#2E1C10", subtext: "#5C402C"
    },
    {
      id: "bday-film-calendar", category: "birthday", vip: true, hasPhoto: true, photoCount: 2,
      layout: "bday-calendar-duo", artSrc: "./assets/tpl-bday-pastel-silk.jpg", icon: "📅", name: "تقويم الميلاد بقلب (صورتين)", desc: "شامبين وردي + صورتين + تقويم حي",
      light: true, bg: ["#FBF2EE", "#F4E2DB", "#FDF6F3"],
      foil: ["#8E5248", "#B37469", "#693830"], accent: "#945047",
      accentSoft: "rgba(148, 80, 71, 0.24)", text: "#381F1C", subtext: "#734D47"
    },
    {
      id: "bday-neon-magazine", category: "birthday", vip: true, hasPhoto: true, photoCount: 1,
      layout: "magazine-cover", artSrc: "./assets/tpl-black-artdeco.jpg", icon: "🌟", name: "غلاف مجلة CELEBRATE VIP", desc: "غلاف مجلة مشاهير بصورتك + باركود",
      light: false, bg: ["#100E13", "#1E1924", "#09080B"],
      foil: ["#FCECB9", "#E5BE66", "#BD8D32"], accent: "#F2D184",
      accentSoft: "rgba(242, 209, 132, 0.34)", text: "#FFFFFF", subtext: "#E4DCCB"
    },
    {
      id: "bday-vintage-3", category: "birthday", vip: true, hasPhoto: true, photoCount: 3,
      layout: "scrapbook-3polaroids", artSrc: "./assets/tpl-scrapbook-vintage.jpg", icon: "📸", name: "سكراب بوك 3 صور بولارويد", desc: "كاكاو داكن + دبدوب + 3 صور",
      light: false, bg: ["#2E251F", "#3D3129", "#221B17"],
      foil: ["#F7E5C8", "#E3C79E", "#C49E6E"], accent: "#F0D7B0",
      accentSoft: "rgba(240, 215, 176, 0.32)", text: "#FAF3E8", subtext: "#D9C7B0"
    },
    {
      id: "bday-memories-4", category: "birthday", vip: true, hasPhoto: true, photoCount: 4,
      layout: "scrapbook-4polaroids", artSrc: "./assets/tpl-scrapbook-vintage.jpg", icon: "🎂", name: "كولاج ذكريات 4 صور", desc: "4 إطارات بولارويد + بطاقة تهنئة",
      light: false, bg: ["#2E251F", "#3D3129", "#221B17"],
      foil: ["#F7E5C8", "#E3C79E", "#C49E6E"], accent: "#F0D7B0",
      accentSoft: "rgba(240, 215, 176, 0.32)", text: "#FAF3E8", subtext: "#D9C7B0"
    },

    // === 4. FRIENDS & MEMORIES (8 CREATIVE TEMPLATES: 4 FREE + 4 VIP!) ===
    {
      id: "friends-bestie-dict", category: "friends", vip: false, hasPhoto: true, photoCount: 1,
      layout: "bestfriend-dictionary", artSrc: "", icon: "📖", name: "قاموس أعز صديق Bestie", desc: "تعريف أدبي + بولارويد + قلب مرسوم",
      light: true, bg: ["#EFE4D2", "#E3D3BC", "#F5EDE0"],
      foil: ["#7A1D24", "#9E2A33", "#521015"], accent: "#8C222B",
      accentSoft: "rgba(140, 34, 43, 0.22)", text: "#261E18", subtext: "#5C4E42"
    },
    {
      id: "friends-spotify-card", category: "friends", vip: false, hasPhoto: true, photoCount: 1,
      layout: "music-memory-card", artSrc: "", icon: "🎵", name: "كارت مشغّل الذكريات Player", desc: "غلاف أغنية ذكرياتكم + زجاجي مودرن",
      light: false, bg: ["#141024", "#24193D", "#0B0914"],
      foil: ["#FCECB9", "#F59E9E", "#D4A3FF"], accent: "#F472B6",
      accentSoft: "rgba(244, 114, 182, 0.3)", text: "#FFFFFF", subtext: "#D6CEE8"
    },
    {
      id: "friends-photobooth", category: "friends", vip: false, hasPhoto: true, photoCount: 4,
      layout: "photobooth-strip", artSrc: "./assets/tpl-scrapbook-photobooth.jpg", icon: "🎞️", name: "شريط صور الصحاب (4 صور)", desc: "4 ذكريات في شريط فيلم 35mm",
      light: true, bg: ["#F5EFE4", "#EBE1D0", "#F3ECE0"],
      foil: ["#3B2A1E", "#5C4230", "#241911"], accent: "#4A3525",
      accentSoft: "rgba(74, 53, 37, 0.24)", text: "#231912", subtext: "#634E3E"
    },
    {
      id: "friends-vintage-ticket", category: "friends", vip: false, hasPhoto: true, photoCount: 3,
      layout: "vintage-ticket-collage", artSrc: "./assets/tpl-bday-vintage-ticket.jpg", icon: "🎫", name: "تذكرة الصحاب وفينيل (3 صور)", desc: "فراشة + أسطوانة فينيل + 3 بولارويد",
      light: true, bg: ["#EFE6D8", "#E3D5C0", "#F3ECE0"],
      foil: ["#4A3322", "#6E4F37", "#2E1E13"], accent: "#6B4A31",
      accentSoft: "rgba(107, 74, 49, 0.24)", text: "#2A1D14", subtext: "#614A38"
    },
    {
      id: "friends-receipt-memories", category: "friends", vip: true, hasPhoto: true, photoCount: 1,
      layout: "friendship-receipt", artSrc: "", icon: "🧾", name: "فاتورة الصداقة Receipt", desc: "إيصال ذكريات إبداعي بالباركود وصورتكم",
      light: true, bg: ["#33261E", "#241A14", "#1A120E"],
      foil: ["#231B16", "#42342A", "#140F0C"], accent: "#8C222B",
      accentSoft: "rgba(140, 34, 43, 0.22)", text: "#1F1915", subtext: "#5E5148"
    },
    {
      id: "friends-magazine-duo", category: "friends", vip: true, hasPhoto: true, photoCount: 1,
      layout: "magazine-cover", artSrc: "./assets/tpl-black-artdeco.jpg", icon: "🌟", name: "غلاف مجلة BESTIES VIP", desc: "أعز صحاب السنة على غلاف مجلة",
      light: false, bg: ["#100E13", "#1E1924", "#09080B"],
      foil: ["#FCECB9", "#E5BE66", "#BD8D32"], accent: "#F2D184",
      accentSoft: "rgba(242, 209, 132, 0.34)", text: "#FFFFFF", subtext: "#E4DCCB"
    },
    {
      id: "friends-polaroid-3", category: "friends", vip: true, hasPhoto: true, photoCount: 3,
      layout: "scrapbook-3polaroids", artSrc: "./assets/tpl-scrapbook-vintage.jpg", icon: "✨", name: "ألبوم 3 صور للصحاب", desc: "3 بولارويد مائلة + شريط لاصق",
      light: false, bg: ["#2E251F", "#3D3129", "#221B17"],
      foil: ["#F7E5C8", "#E3C79E", "#C49E6E"], accent: "#F0D7B0",
      accentSoft: "rgba(240, 215, 176, 0.32)", text: "#FAF3E8", subtext: "#D9C7B0"
    },
    {
      id: "friends-favorite-4", category: "friends", vip: true, hasPhoto: true, photoCount: 4,
      layout: "scrapbook-4polaroids", artSrc: "./assets/tpl-scrapbook-vintage.jpg", icon: "💛", name: "أقرب إنسان لقلبي (4 صور)", desc: "4 صور بولارويد + بطاقة إهداء",
      light: false, bg: ["#2E251F", "#3D3129", "#221B17"],
      foil: ["#F7E5C8", "#E3C79E", "#C49E6E"], accent: "#F0D7B0",
      accentSoft: "rgba(240, 215, 176, 0.32)", text: "#FAF3E8", subtext: "#D9C7B0"
    },

    // === 5. NEWBORN / BABY ===
    {
      id: "baby-boy-boutique", category: "newborn", vip: false, hasPhoto: false,
      layout: "art-center", artSrc: "./assets/tpl-baby-boy-boutique.jpg", icon: "🩵", name: "بوتيك المولود السماوي", desc: "ملابس معلّقة × عربة وخيمة",
      light: true, bg: ["#DCEAF4", "#C7DFEE", "#E6F1F8"],
      foil: ["#3B5570", "#243A52", "#517091"], accent: "#395673",
      accentSoft: "rgba(57, 86, 115, 0.24)", text: "#23394F", subtext: "#4E6A85"
    },
    {
      id: "baby-photo-magnolia", category: "newborn", vip: true, hasPhoto: true,
      layout: "baby-wreath", artSrc: "./assets/tpl-pink-magnolia-ring.jpg", icon: "🌸", name: "إكليل الماغنوليا بالصورة", desc: "دائرة ورد 3D + نص مقوّس",
      light: true, bg: ["#FDF5F7", "#F7E4EA", "#FCF2F5"],
      foil: ["#9A4A64", "#B86680", "#763148"], accent: "#94455E",
      accentSoft: "rgba(148, 69, 94, 0.24)", text: "#3A1C26", subtext: "#754E5C"
    },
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
    },

    // === 8. CERTIFICATES & A4 COVERS (11 MUSEUM-GRADE 300 DPI PRINT TEMPLATES: 4 FREE + 7 VIP!) ===
    {
      id: "cert-royal-gold", category: "certificates", vip: false, hasPhoto: false, defaultRatio: "A4-L",
      layout: "certificate-a4", certVariant: "royal", artSrc: "./assets/tpl-cert-executive-navy-gold.jpg", icon: "📜", name: "شهادة تميّز ملكية (كحلي × ذهب)", desc: "A4 أفقي (297×210mm) • كلاسيك ملكي مذهّب",
      light: true, bg: ["#FAF8F3", "#F3EFE6", "#FCFBF8"],
      foil: ["#B88926", "#8C6214", "#D9B04E"], accent: "#0B2147",
      accentSoft: "rgba(11, 33, 71, 0.16)", text: "#0B1E3D", subtext: "#4A5C78"
    },
    {
      id: "cert-modern-geo", category: "certificates", vip: false, hasPhoto: false, defaultRatio: "A4-L",
      layout: "certificate-a4", certVariant: "modern-geo", artSrc: "", icon: "🔷", name: "شهادة مودرن هندسي للأكاديميات", desc: "A4 أفقي • كورسات وتدريب + QR تحقق",
      light: true, bg: ["#FFFFFF", "#F1F5F9", "#FFFFFF"],
      foil: ["#0F4C81", "#0284C7", "#D4A33E"], accent: "#0F4C81",
      accentSoft: "rgba(15, 76, 129, 0.16)", text: "#0F172A", subtext: "#475569"
    },
    {
      id: "cert-corporate-formal", category: "certificates", vip: true, hasPhoto: false, defaultRatio: "A4-L",
      layout: "certificate-a4", certVariant: "corporate", artSrc: "", icon: "🏛️", name: "شهادة رسمية للشركات والجهات", desc: "A4 أفقي • إطار معماري وتوقيع مزدوج",
      light: true, bg: ["#FDFCF9", "#F5F2EA", "#FFFFFF"],
      foil: ["#1E293B", "#334155", "#B88926"], accent: "#1E293B",
      accentSoft: "rgba(30, 41, 59, 0.16)", text: "#0F172A", subtext: "#475569"
    },
    {
      id: "cert-kids-school", category: "certificates", vip: false, hasPhoto: false, defaultRatio: "A4-L",
      layout: "certificate-a4", certVariant: "kids", artSrc: "", icon: "🌟", name: "شهادة تفوق أطفال ومدارس (مبهجة)", desc: "A4 أفقي • ألوان مبهجة ونجوم للمدارس",
      light: true, bg: ["#FFFDF5", "#FEF9E7", "#FFFFFF"],
      foil: ["#E11D48", "#F59E0B", "#0284C7"], accent: "#0284C7",
      accentSoft: "rgba(2, 132, 199, 0.18)", text: "#1E293B", subtext: "#475569"
    },
    {
      id: "cert-quran-tazhib", category: "certificates", vip: true, hasPhoto: false, defaultRatio: "A4-L",
      layout: "certificate-a4", certVariant: "quran", artSrc: "", icon: "🕌", name: "شهادة تحفيظ قرآن (تذهيب إسلامي)", desc: "A4 أفقي • زخارف هندسية إسلامية فاخرة",
      light: false, bg: ["#06241C", "#0D3B2F", "#051C16"],
      foil: ["#FCECB9", "#DFB75A", "#B5872A"], accent: "#EBC872",
      accentSoft: "rgba(235, 200, 114, 0.34)", text: "#FAF7EE", subtext: "#C8E0D7"
    },
    {
      id: "cert-minimal-swiss", category: "certificates", vip: false, hasPhoto: false, defaultRatio: "A4-L",
      layout: "certificate-a4", certVariant: "minimal", artSrc: "", icon: "◻️", name: "شهادة مينيمال عصرية فائقة النقاء", desc: "A4 أفقي • تصميم أبيض نظيف وخطوط ذهبية",
      light: true, bg: ["#FFFFFF", "#FAFAFA", "#FFFFFF"],
      foil: ["#9A7122", "#B88926", "#785513"], accent: "#111827",
      accentSoft: "rgba(17, 24, 39, 0.14)", text: "#111827", subtext: "#6B7280"
    },
    {
      id: "cert-ivory-floral", category: "certificates", vip: false, hasPhoto: false, defaultRatio: "A4-L",
      layout: "certificate-a4", certVariant: "floral", artSrc: "./assets/tpl-ivory-floral.jpg", icon: "🌸", name: "شهادة عاجية بالورود 3D", desc: "A4 أفقي (297×210mm) • للمدارس والأكاديميات",
      light: true, bg: ["#FCF9F2", "#F4EAD8", "#FAF6EE"],
      foil: ["#9C7022", "#755213", "#C4953A"], accent: "#8E651C",
      accentSoft: "rgba(142, 101, 28, 0.24)", text: "#231B12", subtext: "#5E503E"
    },
    {
      id: "cert-navy-academy", category: "certificates", vip: true, hasPhoto: false, defaultRatio: "A4-L",
      layout: "certificate-a4", certVariant: "navy", artSrc: "./assets/tpl-cert-navy-diploma.jpg", icon: "🎓", name: "دبلوم تفوق أكاديمي كحلي وذهب", desc: "A4 أفقي (297×210mm) • شرائط ذهب 3D",
      light: false, bg: ["#09132B", "#13244D", "#070E20"],
      foil: ["#FFF2C6", "#E3BA59", "#B5872A"], accent: "#EBC872",
      accentSoft: "rgba(235, 200, 114, 0.34)", text: "#FAF7EE", subtext: "#CBD5E8"
    },
    {
      id: "cert-black-vip", category: "certificates", vip: true, hasPhoto: false, defaultRatio: "A4-L",
      layout: "certificate-a4", certVariant: "black", artSrc: "./assets/tpl-black-artdeco.jpg", icon: "🖤", name: "شهادة تميز شركات Art Deco", desc: "A4 أفقي (297×210mm) • أسود × ذهب 18K",
      light: false, bg: ["#09090B", "#141418", "#070709"],
      foil: ["#FCECB9", "#E5BE66", "#BD8D32"], accent: "#F2D184",
      accentSoft: "rgba(242, 209, 132, 0.34)", text: "#FAF8F2", subtext: "#CFCBC0"
    },

    // === 8B. ID CARDS & EVENT BADGES (CR80 85.6x54mm HORIZONTAL/VERTICAL FRONT+BACK + A6 VIP BADGES!) ===
    {
      id: "id-corp-h", category: "id-cards", vip: false, hasPhoto: true, photoCount: 1, hasBack: true, defaultRatio: "CR80-H",
      layout: "id-card-pro", idVariant: "corp-h", artSrc: "", icon: "🪪", name: "كارنيه موظف شركة (أفقي كحلي وذهب)", desc: "CR80 أفقي 85.6×54mm • وش وضهر + صورة + QR",
      light: true, bg: ["#FFFFFF", "#F8FAFC", "#FFFFFF"],
      foil: ["#D4A33E", "#B88926", "#F2D184"], accent: "#0B2147",
      accentSoft: "rgba(11, 33, 71, 0.16)", text: "#0F172A", subtext: "#475569",
      sampleText: { names: "أ. كريم محمود حسن", subtitle: "مدير تطوير الأعمال", venue: "شركة النور للتكنولوجيا", notes: "EMP-2026-041", message: "صالح حتى 12/2027 • قسم الإدارة" }
    },
    {
      id: "id-corp-v", category: "id-cards", vip: true, hasPhoto: true, photoCount: 1, hasBack: true, defaultRatio: "CR80-V",
      layout: "id-card-pro", idVariant: "corp-v", artSrc: "", icon: "🏢", name: "كارنيه موظف مودرن (طولي داكن)", desc: "CR80 طولي 54×85.6mm • وش وضهر + فتحة تعليق",
      light: false, bg: ["#0A1224", "#12203E", "#070D1A"],
      foil: ["#FCECB9", "#DFB75A", "#B38327"], accent: "#10B981",
      accentSoft: "rgba(16, 185, 129, 0.28)", text: "#FFFFFF", subtext: "#CBD5E1",
      sampleText: { names: "م. سارة عبد الرحمن", subtitle: "مهندسة برمجيات أولى", venue: "مجموعة أفق الرقمية", notes: "ID-88421", message: "بطاقة تعريف رسمية — دخول مصرح" }
    },
    {
      id: "id-student-v", category: "id-cards", vip: false, hasPhoto: true, photoCount: 1, hasBack: true, defaultRatio: "CR80-V",
      layout: "id-card-pro", idVariant: "student-v", artSrc: "", icon: "🎓", name: "كارنيه طالب مدرسة / جامعة (طولي)", desc: "CR80 طولي • صورة + الفرقة + رقم الطالب + QR",
      light: true, bg: ["#FFFFFF", "#EFF6FF", "#FFFFFF"],
      foil: ["#1D4ED8", "#2563EB", "#F59E0B"], accent: "#1D4ED8",
      accentSoft: "rgba(29, 78, 216, 0.16)", text: "#0F172A", subtext: "#475569",
      sampleText: { names: "يوسف طارق مصطفى", subtitle: "الفرقة الثالثة — هندسة حاسبات", venue: "جامعة القاهرة — كلية الهندسة", notes: "STU-2026-309", message: "العام الجامعي 2026 / 2027" }
    },
    {
      id: "id-academy-h", category: "id-cards", vip: false, hasPhoto: true, photoCount: 1, hasBack: true, defaultRatio: "CR80-H",
      layout: "id-card-pro", idVariant: "academy-h", artSrc: "", icon: "📚", name: "كارنيه أكاديمية ومركز تدريب (أفقي)", desc: "CR80 أفقي • وش وضهر + باركود حضور متدرب",
      light: true, bg: ["#FFFFFF", "#F0FDFA", "#FFFFFF"],
      foil: ["#0F766E", "#14B8A6", "#D97706"], accent: "#0F766E",
      accentSoft: "rgba(15, 118, 110, 0.16)", text: "#0F172A", subtext: "#475569",
      sampleText: { names: "نور الهدى محمد", subtitle: "دبلومة التصميم الجرافيكي", venue: "أكاديمية إبداع للتدريب", notes: "TRN-2026-118", message: "متدرب معتمد • قاعة التدريب الرئيسية" }
    },
    {
      id: "id-clinic-v", category: "id-cards", vip: true, hasPhoto: true, photoCount: 1, hasBack: true, defaultRatio: "CR80-V",
      layout: "id-card-pro", idVariant: "clinic-v", artSrc: "", icon: "🏥", name: "كارنيه طبيب وعيادة طبية (طولي)", desc: "CR80 طولي • أبيض طبي × أزرق + رقم الترخيص",
      light: true, bg: ["#FFFFFF", "#F0F9FF", "#FFFFFF"],
      foil: ["#0369A1", "#0EA5E9", "#0284C7"], accent: "#0369A1",
      accentSoft: "rgba(3, 105, 161, 0.16)", text: "#0F172A", subtext: "#475569",
      sampleText: { names: "د. أحمد الشريف", subtitle: "استشاري طب وجراحة الأسنان", venue: "عيادات الشفاء التخصصية", notes: "MED-44102", message: "طاقم طبي معتمد • الطوارئ 24 ساعة" }
    },
    {
      id: "event-vip-badge", category: "id-cards", vip: true, hasPhoto: true, photoCount: 1, defaultRatio: "BADGE-A6",
      layout: "event-lanyard-badge", artSrc: "", icon: "🎟️", name: "باج مؤتمرات وفعاليات VIP (A6)", desc: "A6 (10×14سم) • فتحة تعليق + صورة + QR + VDP",
      light: false, bg: ["#0A0D16", "#13192B", "#080B12"],
      foil: ["#FCECB9", "#E3BA59", "#B5872A"], accent: "#EBC872",
      accentSoft: "rgba(235, 200, 114, 0.34)", text: "#FFFFFF", subtext: "#B8C4DC",
      sampleText: { names: "أ. طارق مصطفى", subtitle: "متحدث رئيسي • SPEAKER", venue: "CAIRO TECH SUMMIT 2026", notes: "VIP-2026-001", message: "قاعة المؤتمرات الكبرى — دخول شامل" }
    },
    {
      id: "id-gym-club", category: "id-cards", vip: true, hasPhoto: true, photoCount: 1, hasBack: true, defaultRatio: "CR80-H",
      layout: "id-card-pro", idVariant: "gym-h", artSrc: "", icon: "💪", name: "كارنيه عضو جيم ونادي رياضي (أفقي)", desc: "CR80 أفقي • أسود كربوني × ذهبي + عضوية VIP",
      light: false, bg: ["#111318", "#1C2029", "#0B0D11"],
      foil: ["#FACC15", "#EAB308", "#FDE047"], accent: "#FACC15",
      accentSoft: "rgba(250, 204, 21, 0.25)", text: "#FFFFFF", subtext: "#CBD5E1",
      sampleText: { names: "عمر خالد المنصور", subtitle: "عضوية بلاتينيوم • VIP MEMBER", venue: "TITAN FITNESS CLUB", notes: "GYM-9045", message: "دخول شامل: جيم + سبا + مدرب شخصي" }
    },

    // === 8C. HANG TAGS, EVENT TICKETS & PACKAGING CARDS (7 HIGH-DEMAND PRINT TEMPLATES!) ===
    {
      id: "tag-clothing-lux", category: "tickets-tags", vip: false, hasPhoto: false, defaultRatio: "HANGTAG",
      layout: "hang-tag-pro", tagVariant: "cream-gold", artSrc: "", icon: "🏷️", name: "تاج ملابس فاخر (Hang Tag عاجي وذهب)", desc: "50×90mm • فتحة تعليق + مقاس + سعر + باركود",
      light: true, bg: ["#FAF7F0", "#F3EDE0", "#FCFBF7"],
      foil: ["#9A7024", "#B88926", "#785513"], accent: "#8E651C",
      accentSoft: "rgba(142, 101, 28, 0.22)", text: "#1F1A14", subtext: "#5C5142",
      sampleText: { names: "MAISON NOIR", subtitle: "850 ج.م", venue: "COLLECTION 2026", notes: "MN-2026-L85", message: "المقاس: L  •  قطن مصري 100%" }
    },
    {
      id: "tag-clothing-dark", category: "tickets-tags", vip: true, hasPhoto: false, defaultRatio: "HANGTAG",
      layout: "hang-tag-pro", tagVariant: "obsidian-gold", artSrc: "", icon: "🖤", name: "تاج براند داكن جريء (Hang Tag أسود)", desc: "50×90mm • أسود مطفي × ذهب + فتحة تعليق + باركود",
      light: false, bg: ["#0B0C10", "#161822", "#07080B"],
      foil: ["#FCECB9", "#DFB75A", "#B5872A"], accent: "#EBC872",
      accentSoft: "rgba(235, 200, 114, 0.30)", text: "#FAF8F2", subtext: "#CBD5E1",
      sampleText: { names: "VELVET STUDIO", subtitle: "1,250 ج.م", venue: "LIMITED EDITION", notes: "VS-BLK-402", message: "المقاس: XL  •  إصدار محدود" }
    },
    {
      id: "ticket-event-gold", category: "tickets-tags", vip: false, hasPhoto: false, defaultRatio: "TICKET-L",
      layout: "event-ticket-pro", ticketVariant: "royal-gold", artSrc: "", icon: "🎫", name: "تذكرة حفل / مؤتمر VIP (بجزء للقطع Stub)", desc: "180×70mm • خط تقطيع + رقم تسلسلي + QR دخول",
      light: false, bg: ["#0B1224", "#152344", "#080D1B"],
      foil: ["#FCECB9", "#DFB75A", "#B5872A"], accent: "#EBC872",
      accentSoft: "rgba(235, 200, 114, 0.32)", text: "#FFFFFF", subtext: "#CBD5E1",
      sampleText: { names: "حفل التخرج السنوي الكبير", subtitle: "تذكرة دخول VIP — مقعد A12", venue: "قاعة المؤتمرات الدولية — البوابة 3", notes: "TKT-001", message: "الدخول بالباركود • يُرجى الحضور قبل الموعد بـ 30 دقيقة" }
    },
    {
      id: "ticket-event-neon", category: "tickets-tags", vip: true, hasPhoto: false, defaultRatio: "TICKET-L",
      layout: "event-ticket-pro", ticketVariant: "modern-violet", artSrc: "", icon: "🎉", name: "تذكرة إيفنت وفعالية عصرية (مع Stub)", desc: "180×70mm • بنفسجي عصري + جزء للقطع + ترقيم VDP",
      light: false, bg: ["#1E1038", "#311B5E", "#140A26"],
      foil: ["#F472B6", "#C084FC", "#FDE047"], accent: "#F472B6",
      accentSoft: "rgba(244, 114, 182, 0.32)", text: "#FFFFFF", subtext: "#DDD6FE",
      sampleText: { names: "مهرجان الإبداع والفنون 2026", subtitle: "دخول عام — GENERAL PASS", venue: "ساحة الفنون — القاهرة الجديدة", notes: "EV-2026-045", message: "تذكرة صالحة لفرد واحد • لا تُستبدل" }
    },
    {
      id: "pkg-thankyou-card", category: "tickets-tags", vip: false, hasPhoto: false, defaultRatio: "CARD-90x50",
      layout: "pkg-thankyou-card", artSrc: "", icon: "💌", name: "كارت شكر للبراندات والـ Packaging", desc: "90×50mm • يوضع داخل الأوردر + كود خصم + QR",
      light: true, bg: ["#FDF8F3", "#F6ECE2", "#FFFBF7"],
      foil: ["#9A5B52", "#B87A6E", "#7A4038"], accent: "#8C4D44",
      accentSoft: "rgba(140, 77, 68, 0.22)", text: "#241917", subtext: "#66524E",
      sampleText: { names: "شكراً لطلبك من دار المسك", subtitle: "كود خصم 15% لطلبك القادم: VIP15", venue: "DAR AL-MISK BOUTIQUE", notes: "darmisk.eg  •  01130183152", message: "صُنع وغلّف بكل حب خصيصاً لك — يسعدنا تقييمك!" }
    },
    {
      id: "print-price-barcode", category: "tickets-tags", vip: false, hasPhoto: false, defaultRatio: "TAG-30x20",
      layout: "retail-price-tag", artSrc: "", icon: "🏷️", name: "تيكت أسعار وباركود للمنتجات (40/60)", desc: "3×2 سم • 40 أو 60 تيكت في الفرخ + باركود Code-128",
      light: true, bg: ["#FFFFFF", "#F8FAFC", "#FFFFFF"],
      foil: ["#0F172A", "#1E293B", "#0F172A"], accent: "#B45309",
      accentSoft: "rgba(180, 83, 9, 0.16)", text: "#0F172A", subtext: "#475569",
      sampleText: { names: "عود ملكي فاخر 100ml", subtitle: "350 ج.م", venue: "دار المسك للعطور", notes: "BSH-2026-104", message: "صُنع في مصر • جودة أصلية" }
    },
    {
      id: "print-school-label", category: "tickets-tags", vip: false, hasPhoto: true, photoCount: 1, defaultRatio: "LABEL-62x32",
      layout: "school-notebook-label", schoolVariant: "classic-blue", artSrc: "", icon: "📓", name: "تيكت كراسة كلاسيكي أزرق (24/A4)", desc: "6×3 سم • 24 استيكر في A4 + صورة الطالب اختياري",
      light: true, bg: ["#FFFFFF", "#F0F9FF", "#FFFFFF"],
      foil: ["#1D4ED8", "#2563EB", "#1E40AF"], accent: "#2563EB",
      accentSoft: "rgba(37, 99, 235, 0.18)", text: "#0F172A", subtext: "#475569",
      sampleText: { names: "آدم طارق مصطفى", subtitle: "الصف الرابع الابتدائي", venue: "مدرسة النور الحديثة", notes: "2026 / 2027", message: "اللغة العربية" }
    },
    {
      id: "school-label-space", category: "tickets-tags", vip: false, hasPhoto: true, photoCount: 1, defaultRatio: "LABEL-62x32",
      layout: "school-notebook-label", schoolVariant: "space-boys", artSrc: "", icon: "🚀", name: "تيكت كراسة فضاء وكواكب (للأولاد)", desc: "6×3 سم • 24 استيكر في A4 • كحلي فضائي وصاروخ",
      light: false, bg: ["#0B132B", "#1C2541", "#0B132B"],
      foil: ["#38BDF8", "#FACC15", "#818CF8"], accent: "#38BDF8",
      accentSoft: "rgba(56, 189, 248, 0.25)", text: "#F8FAFC", subtext: "#BAE6FD",
      sampleText: { names: "ياسين أحمد علي", subtitle: "الصف الخامس الابتدائي", venue: "مدرسة المستقبل الدولية", notes: "2026 / 2027", message: "العلوم — Science" }
    },
    {
      id: "school-label-princess", category: "tickets-tags", vip: false, hasPhoto: true, photoCount: 1, defaultRatio: "LABEL-62x32",
      layout: "school-notebook-label", schoolVariant: "princess-girls", artSrc: "", icon: "👑", name: "تيكت كراسة أميرات ووردي (للبنات)", desc: "6×3 سم • 24 استيكر في A4 • وردي ناعم وتاج ذهبي",
      light: true, bg: ["#FFF1F5", "#FCE7F3", "#FFFFFF"],
      foil: ["#DB2777", "#EC4899", "#F59E0B"], accent: "#DB2777",
      accentSoft: "rgba(219, 39, 119, 0.18)", text: "#4A044E", subtext: "#9D174D",
      sampleText: { names: "مريم طارق مصطفى", subtitle: "الصف الثالث الابتدائي", venue: "مدرسة الزهور للغات", notes: "2026 / 2027", message: "اللغة الإنجليزية" }
    },
    {
      id: "school-label-football", category: "tickets-tags", vip: true, hasPhoto: true, photoCount: 1, defaultRatio: "LABEL-62x32",
      layout: "school-notebook-label", schoolVariant: "football-sport", artSrc: "", icon: "⚽", name: "تيكت كراسة كرة قدم ورياضة (للأولاد)", desc: "6×3 سم • 24 استيكر في A4 • أخضر ملعب وكرة",
      light: true, bg: ["#F0FDF4", "#DCFCE7", "#FFFFFF"],
      foil: ["#15803D", "#16A34A", "#CA8A04"], accent: "#15803D",
      accentSoft: "rgba(21, 128, 61, 0.18)", text: "#052E16", subtext: "#166534",
      sampleText: { names: "عمر محمود حسن", subtitle: "الصف السادس الابتدائي", venue: "مدرسة الأبطال للغات", notes: "2026 / 2027", message: "الرياضيات — Math" }
    },
    {
      id: "school-label-floral", category: "tickets-tags", vip: true, hasPhoto: true, photoCount: 1, defaultRatio: "LABEL-62x32",
      layout: "school-notebook-label", schoolVariant: "floral-soft", artSrc: "", icon: "🌸", name: "تيكت كراسة زهور ناعمة (بنات وثانوي)", desc: "6×3 سم • 24 استيكر في A4 • عاجي وبوتانيكال راقي",
      light: true, bg: ["#FDFBF7", "#F7EFE5", "#FFFFFF"],
      foil: ["#9A5B52", "#B87A6E", "#6B8E6E"], accent: "#9A5B52",
      accentSoft: "rgba(154, 91, 82, 0.18)", text: "#2C1E1A", subtext: "#6E544C",
      sampleText: { names: "سلمى خالد عبد الله", subtitle: "الصف الثاني الثانوي", venue: "ثانوية النخبة للبنات", notes: "2026 / 2027", message: "الكيمياء" }
    },
    {
      id: "school-label-minimal", category: "tickets-tags", vip: false, hasPhoto: true, photoCount: 1, defaultRatio: "LABEL-62x32",
      layout: "school-notebook-label", schoolVariant: "minimal-uni", artSrc: "", icon: "🎓", name: "تيكت كراسة مينيمال (ثانوي وجامعة)", desc: "6×3 سم • 24 استيكر في A4 • كحلي وذهبي أنيق",
      light: true, bg: ["#FFFFFF", "#F8FAFC", "#FFFFFF"],
      foil: ["#0B2147", "#B88926", "#1E293B"], accent: "#0B2147",
      accentSoft: "rgba(11, 33, 71, 0.16)", text: "#0F172A", subtext: "#475569",
      sampleText: { names: "يوسف كريم الشريف", subtitle: "الفرقة الثانية — هندسة", venue: "جامعة القاهرة", notes: "2026 / 2027", message: "مبادئ البرمجة" }
    },
    {
      id: "school-label-rainbow", category: "tickets-tags", vip: true, hasPhoto: true, photoCount: 1, defaultRatio: "LABEL-62x32",
      layout: "school-notebook-label", schoolVariant: "rainbow-kids", artSrc: "", icon: "🌈", name: "تيكت كراسة ألوان مبهجة (حضانة وابتدائي)", desc: "6×3 سم • 24 استيكر في A4 • قوس قزح ونجوم",
      light: true, bg: ["#FFFBEB", "#FEF3C7", "#FFFFFF"],
      foil: ["#F59E0B", "#EC4899", "#0EA5E9"], accent: "#EA580C",
      accentSoft: "rgba(234, 88, 12, 0.18)", text: "#1E293B", subtext: "#64748B",
      sampleText: { names: "ليان محمد سعيد", subtitle: "KG 2 — روضة الأطفال", venue: "أكاديمية البراعم", notes: "2026 / 2027", message: "الرسم والأنشطة" }
    },

    // === 9. BUSINESS CARDS (FRONT+BACK 90x50mm + vCard) & PRODUCT STICKERS (9 TEMPLATES!) ===
    {
      id: "biz-card-noir", category: "business", vip: false, hasPhoto: false, hasBack: true, defaultRatio: "CARD-90x50",
      layout: "business-card", artSrc: "./assets/tpl-biz-noir-gold.jpg", icon: "💼", name: "كارت شخصي أسود وذهب سائل", desc: "90×50mm وش وضهر • باركود vCard",
      light: false, bg: ["#0B0C10", "#171A24", "#08090D"],
      foil: ["#FCECB9", "#DFB75A", "#B38327"], accent: "#EBC872",
      accentSoft: "rgba(235, 200, 114, 0.32)", text: "#FAF8F2", subtext: "#C9CDD8",
      sampleText: { names: "م. طارق مصطفى", subtitle: "المدير التنفيذي • استوديو إبداع", venue: "القاهرة الجديدة — التجمع الخامس", notes: "www.bushra-studio.com", message: "تصميم هويات بصرية ومطبوعات فاخرة" }
    },
    {
      id: "biz-card-bold", category: "business", vip: false, hasPhoto: false, hasBack: true, defaultRatio: "CARD-90x50",
      layout: "business-card-modern", bizVariant: "bold-brand", artSrc: "", icon: "🔥", name: "كارت شخصي جريء للبراندات (تيراكوتا)", desc: "90×50mm وش وضهر • ألوان جريئة عصرية",
      light: true, bg: ["#FFFFFF", "#FFF7ED", "#FFFFFF"],
      foil: ["#C2410C", "#EA580C", "#0F172A"], accent: "#C2410C",
      accentSoft: "rgba(194, 65, 12, 0.18)", text: "#0F172A", subtext: "#475569",
      sampleText: { names: "أ. زياد الشناوي", subtitle: "مدير إبداعي • Creative Director", venue: "المعادي — شارع 9", notes: "www.boldbrand.eg", message: "هويات بصرية • تغليف منتجات • سوشيال ميديا" }
    },
    {
      id: "biz-card-minimal", category: "business", vip: true, hasPhoto: false, hasBack: true, defaultRatio: "CARD-90x50",
      layout: "business-card-modern", bizVariant: "minimal-light", artSrc: "", icon: "⬜", name: "كارت شخصي فاتح عصري مينيمال", desc: "90×50mm وش وضهر • أبيض ناصع × خطوط ذهبية",
      light: true, bg: ["#FFFFFF", "#FAFAFA", "#FFFFFF"],
      foil: ["#111827", "#374151", "#B88926"], accent: "#111827",
      accentSoft: "rgba(17, 24, 39, 0.14)", text: "#111827", subtext: "#6B7280",
      sampleText: { names: "م. ليلى عبد العزيز", subtitle: "مهندسة ديكور وتصميم داخلي", venue: "الزمالك — القاهرة", notes: "www.laylainteriors.com", message: "تصميم مساحات عصرية بتفاصيل فاخرة" }
    },
    {
      id: "sticker-round-brand", category: "business", vip: false, hasPhoto: false, defaultRatio: "STICKER-50",
      layout: "brand-round-sticker", artSrc: "", icon: "⭕", name: "استيكر دائري فاخر للمتاجر", desc: "5×5سم (50×50mm) • كتابة دائرية مقوّسة",
      light: false, bg: ["#11241E", "#0B1915", "#091410"],
      foil: ["#FCECB9", "#DFB75A", "#B38327"], accent: "#E8C76E",
      accentSoft: "rgba(232, 199, 110, 0.28)", text: "#FAF7EE", subtext: "#CFE0D9",
      sampleText: { names: "دار المسك", subtitle: "عطور وهدايا فاخرة", venue: "THANK YOU FOR YOUR ORDER", notes: "darmisk.eg  •  01130183152", message: "صُنع بكل حب وإتقان" }
    },
    {
      id: "biz-card-ivory", category: "business", vip: true, hasPhoto: false, hasBack: true, defaultRatio: "CARD-90x50",
      layout: "business-card", artSrc: "./assets/tpl-biz-marble-rose.jpg", icon: "✨", name: "كارت رخام كرارا وروز جولد", desc: "90×50mm وش وضهر • للعيادات والبيوتي",
      light: true, bg: ["#FAF7F2", "#F0E8DC", "#FBF9F5"],
      foil: ["#9A5B52", "#784038", "#BD7C72"], accent: "#8C4D44",
      accentSoft: "rgba(140, 77, 68, 0.24)", text: "#241917", subtext: "#66524E",
      sampleText: { names: "د. سارة المنصور", subtitle: "أخصائية التجميل والعناية بالبشرة", venue: "الشيخ زايد — مول أركان", notes: "www.saraclinic.com", message: "جمالك بأعلى معايير الدقة الطبية" }
    },
    {
      id: "biz-card-medical", category: "business", vip: true, hasPhoto: false, hasBack: true, defaultRatio: "CARD-90x50",
      layout: "business-card-modern", artSrc: "", icon: "🏥", name: "كارت عيادات وشركات هندسية", desc: "90×50mm وش وضهر • أزرق تيل مودرن",
      light: true, bg: ["#FFFFFF", "#F0F7FA", "#FFFFFF"],
      foil: ["#0F5C75", "#1781A3", "#093E52"], accent: "#0F6D8C",
      accentSoft: "rgba(15, 109, 140, 0.22)", text: "#0F222D", subtext: "#496575",
      sampleText: { names: "د. كريم عبد الله", subtitle: "استشاري طب وجراحة الأسنان", venue: "مدينة نصر — شارع عباس العقاد", notes: "www.kareemdental.com", message: "ابتسامة صحية بأحدث التقنيات الرقمية" }
    },
    {
      id: "sticker-perfume-gold", category: "business", vip: true, hasPhoto: false, defaultRatio: "4:5",
      layout: "perfume-product-label", artSrc: "./assets/tpl-marble-silk.jpg", icon: "🧴", name: "ليبل عطور ومستحضرات ومنتجات", desc: "استيكر نيش فاخر للزجاجات والشموع",
      light: true, bg: ["#FAF8F4", "#EFECE4", "#FAF8F4"],
      foil: ["#9A7024", "#704F14", "#C2953E"], accent: "#8E661E",
      accentSoft: "rgba(142, 102, 30, 0.24)", text: "#1B1712", subtext: "#5A5248",
      sampleText: { names: "عود السلطان", subtitle: "EAU DE PARFUM  •  عطر فاخر", venue: "MAISON AL-MISK", notes: "100 ML  e  3.4 FL.OZ", message: "عود كمبودي  •  عنبر ملكي  •  مسك أبيض" }
    },
    {
      id: "suite-welcome-board", category: "business", vip: true, hasPhoto: false, defaultRatio: "A3-P",
      layout: "wedding-welcome-board", artSrc: "./assets/tpl-ivory-floral.jpg", icon: "🪧", name: "لوحة ترحيب القاعة (A3 / فوم)", desc: "A3 حقيقي (297×420mm) • 300 DPI",
      light: true, bg: ["#FCF9F2", "#F4EAD8", "#FAF6EE"],
      foil: ["#B8892D", "#8F6518", "#C89B3C"], accent: "#9E7222",
      accentSoft: "rgba(158, 114, 34, 0.24)", text: "#241D14", subtext: "#665845",
      sampleText: { names: "أحمد & سارة", subtitle: "أهلاً وسهلاً بكم في حفل زفاف", venue: "قاعة الماسة — القاهرة الجديدة", notes: "", message: "بحضوركم تكتمل فرحتنا وتزدان ليلتنا" }
    },
    {
      id: "suite-favor-tag", category: "business", vip: true, hasPhoto: false, defaultRatio: "1:1",
      layout: "wedding-favor-tag", artSrc: "./assets/tpl-champagne-crown.jpg", icon: "🎁", name: "استيكر وتاج توزيعات الفرح", desc: "مربع/دائري • 12 استيكر في فرخ A4",
      light: true, bg: ["#FBF7EE", "#F2E6CE", "#FAF5EA"],
      foil: ["#B88628", "#8B5E12", "#D4A33E"], accent: "#9B6D1A",
      accentSoft: "rgba(155, 109, 26, 0.25)", text: "#2A2013", subtext: "#6B583D",
      sampleText: { names: "أحمد & سارة", subtitle: "شكراً لحضوركم ومشاركتنا فرحتنا", venue: "توزيعات الفرح", notes: "", message: "دامت دياركم عامرة بالأفراح" }
    },
    {
      id: "print-cover-research", category: "certificates", vip: true, hasPhoto: false, defaultRatio: "A4-P",
      layout: "cover-academic-research", artSrc: "", icon: "📘", name: "غلاف بحث جامعي أكاديمي (A4)", desc: "A4 طولي 300 DPI • جاهز للجامعات والمدارس",
      light: true, bg: ["#FCFBF8", "#F4F0E8", "#FFFFFF"],
      foil: ["#B88926", "#8C6214", "#D9B04E"], accent: "#0B2147",
      accentSoft: "rgba(11, 33, 71, 0.16)", text: "#0B1E3D", subtext: "#475569",
      sampleText: { names: "دور الذكاء الاصطناعي في تطوير التعليم", subtitle: "إعداد الطالب / أحمد محمد علي", venue: "جامعة القاهرة — كلية الهندسة", notes: "العام الجامعي 2026 / 2027", message: "تحت إشراف الأستاذ الدكتور / محمود عبد الرحمن" }
    },
    {
      id: "print-cover-teacher", category: "certificates", vip: true, hasPhoto: true, photoCount: 1, defaultRatio: "A4-P",
      layout: "cover-teacher-notes", artSrc: "", icon: "📚", name: "غلاف ملزمة ومذكرة مدرس (A4)", desc: "A4 طولي • مع صورة المدرس ورقم التواصل",
      light: true, bg: ["#FFFFFF", "#F8FAFC", "#FFFFFF"],
      foil: ["#D9A844", "#B38222", "#F3D27A"], accent: "#0F4C5C",
      accentSoft: "rgba(15, 76, 92, 0.18)", text: "#0F172A", subtext: "#475569",
      sampleText: { names: "سلسلة المتفوق في اللغة العربية", subtitle: "الصف الثالث الثانوي — الفصل الدراسي الأول", venue: "إعداد الأستاذ / طارق مصطفى", notes: "01130183152", message: "شرح مبسّط • تدريبات شاملة • نماذج امتحانات" }
    }
  ];

  const CATEGORY_TITLES = {
    wedding: "قوالب الزفاف وكتب الكتاب والأكاليل",
    engagement: "قوالب الخطوبة وقراءة الفاتحة",
    birthday: "قوالب أعياد الميلاد والـ Photo Booth",
    friends: "قوالب الصحاب والذكريات والسكراب بوك",
    newborn: "قوالب بشارة المولود والسبوع",
    graduation: "قوالب حفلات التخرج والنجاح",
    eid: "قوالب الأعياد والمناسبات الخاصة",
    certificates: "شهادات التقدير وأغلفة الأبحاث والملازم (A4)",
    "id-cards": "الكارنيهات الرسمية (CR80) وباجات المؤتمرات VIP",
    "tickets-tags": "تاجات الملابس (Hang Tags) وتذاكر الحفلات وتيكت المنتجات",
    business: "الكروت الشخصية (وش وضهر) والاستيكرات (300 DPI)"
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
    birthday: {
      header: "HAPPY BIRTHDAY",
      subtitle: "أسعد عيد ميلاد لأغلى إنسان",
      names: "نور & أجمل سنين",
      message: "كل سنة وأنتِ طيبة وبخير وسعادة، ويا رب سنة جديدة كلها نجاح وضحك وذكريات حلوة متتنسيش",
      venue: "عيد ميلاد سعيد ✦",
      host: "من أعز أصحابك بكل حب",
      notes: "تمنّى أمنية حلوة النهاردة",
      phrases: [
        "كل سنة وأنت طيب وبخير، ويا رب كل أحلامك تتحقق السنة دي",
        "عيد ميلاد سعيد لأجمل وأحن قلب في الدنيا.. وجودك نعمة كبيرة",
        "سنة جديدة سعيدة مليانة فرح وضحك وأجمل الذكريات مع بعض",
        "Wishing you a day full of love, laughter, happiness and beautiful memories."
      ]
    },
    friends: {
      header: "BESTIES FOREVER",
      subtitle: "أقرب إنسان لقلبي",
      names: "مريم — Best Friend",
      message: "الشخص اللي بيحول أي يوم عادي لذكرى متتنسيش، وبيفضل سندك وضحكتك في كل وقت",
      venue: "ذكريات لا تُنسى ✦",
      host: "صداقة للعمر كله — للأبد",
      notes: "شكراً إنك دايماً موجود في حياتي",
      phrases: [
        "الشخص اللي بيحول أي يوم عادي لذكرى متتنسيش، وبيفضل سندك وضحكتك في كل وقت",
        "أجمل ما في الحياة إنك تلاقي صاحب حقيقي يشاركك الفرحة قبل الحزن",
        "You are my favorite person — thank you for every laugh and unforgettable memory.",
        "الصحاب الحقيقيين رزق.. وأنت أحلى رزق في حياتي"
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
    },
    certificates: {
      header: "شهادة شكر وتقدير",
      subtitle: "تتقدم إدارة الأكاديمية بخالص الشكر والتقدير إلى",
      names: "أحمد محمد علي",
      message: "تقديراً لجهوده المتميزة وتفوقه المشرف، سائلين الله له دوام التوفيق والنجاح",
      venue: "أكاديمية النور للتدريب والتفوق",
      host: "توقيع المدير العام",
      notes: "معتمد رسمياً",
      phrases: [
        "تقديراً لجهوده المتميزة وتفوقه المشرف، سائلين الله له دوام التوفيق والنجاح",
        "لإتمامه حفظ كتاب الله الكريم بإتقان وتميز، جعله الله في ميزان حسناته",
        "تقديراً لعطائكم المثمر وتفانيكم في أداء العمل بأعلى معايير الاحترافية"
      ]
    },
    "id-cards": {
      header: "بطاقة تعريف رسمية",
      subtitle: "مدير تطوير الأعمال",
      names: "أ. كريم محمود حسن",
      message: "بطاقة تعريف رسمية — دخول مصرح به",
      venue: "شركة النور للتكنولوجيا",
      host: "إدارة الموارد البشرية",
      notes: "EMP-2026-041"
    },
    "tickets-tags": {
      header: "تذكرة وتاج احترافي",
      subtitle: "850 ج.م",
      names: "MAISON NOIR",
      message: "المقاس: L  •  قطن مصري 100%",
      venue: "COLLECTION 2026",
      host: "إدارة المبيعات",
      notes: "MN-2026-L85"
    },
    business: {
      header: "بطاقة أعمال احترافية",
      subtitle: "المدير التنفيذي ومصمم جرافيك",
      names: "أ. طارق مصطفى",
      message: "أهلاً وسهلاً بكم — نصنع التميز في كل تفصيلة",
      venue: "استوديو بُشرى للتصميم والطباعة — القاهرة",
      host: "إدارة المبيعات",
      notes: "bushra-invites.pages.dev",
      phrases: [
        "أهلاً وسهلاً بكم في حفل زفافنا — حضوركم يسعدنا",
        "شكراً لمشاركتنا فرحتنا — دامت دياركم عامرة بالأفراح",
        "تصميم وطباعة فاخرة بأعلى دقة وجودة احترافية"
      ]
    }
  };

  // TRUE DIGITAL + PHYSICAL ISO 216 & PRINT-SHOP DIMENSIONS (Real mm + Real 300 DPI Export Pixels + Clean LTR Isolates!)
  const RATIOS = {
    // Social / Mobile HD
    "9:16":       { w: 1080, h: 1920, expW: 1080, expH: 1920, wMm: 108, hMm: 192, label: "\u20669:16\u2069 ستوري", badge: "\u20669:16 • HD\u2069", isPrint: false },
    "4:5":        { w: 1080, h: 1350, expW: 1080, expH: 1350, wMm: 120, hMm: 150, label: "\u20664:5\u2069 منشور", badge: "\u20664:5 • HD\u2069", isPrint: false },
    "1:1":        { w: 1080, h: 1080, expW: 1080, expH: 1080, wMm: 120, hMm: 120, label: "\u20661:1\u2069 مربع", badge: "\u20661:1 • HD\u2069", isPrint: false },
    "16:9":       { w: 1920, h: 1080, expW: 1920, expH: 1080, wMm: 192, hMm: 108, label: "\u206616:9\u2069 عرضي", badge: "\u206616:9 • HD\u2069", isPrint: false },
    // Real Physical Print Sizes (Exact ISO 216 mm + True 300 DPI Export Pixel Matrix!)
    "A4-L":       { w: 1754, h: 1240, expW: 3508, expH: 2480, wMm: 297, hMm: 210, label: "A4 أفقي \u2066(297×210mm)\u2069", badge: "A4 أفقي • \u2066297×210mm\u2069", isPrint: true },
    "A4-P":       { w: 1240, h: 1754, expW: 2480, expH: 3508, wMm: 210, hMm: 297, label: "A4 طولي \u2066(210×297mm)\u2069", badge: "A4 طولي • \u2066210×297mm\u2069", isPrint: true },
    "A5-P":       { w: 1240, h: 1754, expW: 1748, expH: 2480, wMm: 148, hMm: 210, label: "A5 \u2066(148×210mm)\u2069", badge: "A5 • \u2066148×210mm\u2069", isPrint: true },
    "A3-P":       { w: 1240, h: 1754, expW: 3508, expH: 4961, wMm: 297, hMm: 420, label: "A3 كبير \u2066(297×420mm)\u2069", badge: "A3 • \u2066297×420mm\u2069", isPrint: true },
    "CARD-90x50":  { w: 1800, h: 1000, expW: 2126, expH: 1181, wMm: 90,   hMm: 50,   label: "كارت \u206690×50mm\u2069", badge: "\u206690×50mm • 300 DPI\u2069", isPrint: true },
    "CR80-H":      { w: 1712, h: 1080, expW: 2022, expH: 1276, wMm: 85.6, hMm: 54,   label: "كارنيه أفقي \u206685.6×54mm\u2069", badge: "\u2066CR80 85.6×54mm • 300 DPI\u2069", isPrint: true },
    "CR80-V":      { w: 1080, h: 1712, expW: 1276, expH: 2022, wMm: 54,   hMm: 85.6, label: "كارنيه طولي \u206654×85.6mm\u2069", badge: "\u2066CR80 54×85.6mm • 300 DPI\u2069", isPrint: true },
    "BADGE-A6":    { w: 1240, h: 1748, expW: 1240, expH: 1748, wMm: 105,  hMm: 148,  label: "باج مؤتمر \u2066A6 10×14cm\u2069", badge: "\u2066A6 105×148mm • 300 DPI\u2069", isPrint: true },
    "HANGTAG":     { w: 1000, h: 1800, expW: 1181, expH: 2126, wMm: 50,   hMm: 90,   label: "تاج ملابس \u206650×90mm\u2069", badge: "\u2066Hang Tag 50×90mm • 300 DPI\u2069", isPrint: true },
    "TICKET-L":    { w: 2160, h: 840,  expW: 2126, expH: 827,  wMm: 180,  hMm: 70,   label: "تذكرة \u2066180×70mm\u2069", badge: "\u2066Ticket 180×70mm • Stub\u2069", isPrint: true },
    "STICKER-50":  { w: 1200, h: 1200, expW: 1181, expH: 1181, wMm: 50,   hMm: 50,   label: "استيكر \u20665×5\u2069 سم", badge: "\u206650×50mm • 300 DPI\u2069", isPrint: true },
    "TAG-30x20":   { w: 1500, h: 1000, expW: 1417, expH: 945,  wMm: 36,  hMm: 24,  label: "تيكت سعر \u20663×2\u2069 سم", badge: "\u206636×24mm • باركود\u2069", isPrint: true },
    "LABEL-62x32": { w: 1860, h: 960,  expW: 1465, expH: 756,  wMm: 62,  hMm: 32,  label: "تيكت كراسة \u20666×3\u2069 سم", badge: "\u206662×32mm • 24/A4\u2069", isPrint: true }
  };

  const defaultFutureDate = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);

  const state = {
    theme: "dark",
    occasion: "wedding",
    tierFilter: "all",
    businessSubFilter: "all",
    certSeal: "gold",
    certShowQr: true,
    lastTemplateOccasion: "certificates",
    isStandalonePrintTools: false,
    ratio: "9:16",
    templateId: "champagne-crown",
    font: "Gulzar",
    fontScale: 100,
    typoPreset: "gulf-royal",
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
    showQr: false,
    qrMode: "auto",       // "auto" | "link" | "upload"
    qrCustomData: "",
    qrLabel: "",
    qrCustomImg: null,
    hideBuiltInQr: false,
    dimming: 48,
    showWatermark: true,
    subjectImage: null,
    subjectImages: [null, null, null, null],
    customBgImage: null,
    isVip: false,
    vipToken: localStorage.getItem("bushra_vip_token") || "",
    vipTier: localStorage.getItem("bushra_vip_tier") || "",
    vipExp: Number(localStorage.getItem("bushra_vip_exp") || 0),
    selectedPlan: "plus",
    selectedDays: 90,
    // Phase 2: Print Shop Pro 2.0 State (Duplex, Bleed Guides, 4x6 ID Maker, 12-Photo Polaroid Sheet, White-Label!)
    printPaper: "A4",
    printGrid: "2x2",
    printCropMarks: true,
    mirrorPrint: false,
    vdpMode: "csv",
    cardSide: "front",
    showBleedGuides: false,
    idPhotoImg: null,
    idPhotoOrigImg: null,
    idPhotoSize: "40x60",
    idPaperSize: "10x15",
    idZoom: 105,
    idBright: 104,
    polBatchImages: [],
    polBatchGrid: "3x3",
    polBatchStyle: "white",
    polBatchCaption: "",
    polBatchSheetTitle: "",
    polBatchPerCaptions: [],
    sheetCustomImg: null,
    sheetCardFreeText: "",
    sheetMarginText: "",
    // V23: Tap-to-Edit Per-Field Style Overrides & Draggable Free Text Layers (Synced across Preview, PNG, PDF & Print Sheets!)
    fieldStyles: {},
    activeTapField: null,
    freeTextLayers: [],
    selectedFreeTextId: null,
    shopName: localStorage.getItem("bushra_shop_name") || "",
    shopPhone: localStorage.getItem("bushra_shop_phone") || "",
    shopLogoDataUrl: localStorage.getItem("bushra_shop_logo") || "",
    shopLogoImg: null,
    useShopBrand: localStorage.getItem("bushra_use_shop_brand") === "1"
  };

  let canvasHitRegions = [];
  let activeFreeTextDeleteBtn = null;
  let freeTextSeq = 1;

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
  const escHtml = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Immediate Offscreen Canvas Memory Cleanup (Prevents Mobile/Desktop RAM Bloat After 300 DPI Exports)
  function releaseCanvasMemory(...canvases) {
    for (const c of canvases) {
      if (c && typeof c === "object" && "width" in c) {
        try { c.width = 1; c.height = 1; } catch {}
      }
    }
  }

  // V27: Multi-Layer Hardware/Browser Fingerprint (Canvas + WebGL + Screen + TZ + Hardware -> SHA-256)
  async function computeDeviceFingerprint() {
    const parts = [];
    try {
      const c = document.createElement("canvas");
      c.width = 240; c.height = 60;
      const g = c.getContext("2d");
      if (g) {
        g.textBaseline = "top";
        g.fillStyle = "#f60"; g.fillRect(12, 6, 90, 28);
        g.fillStyle = "#069"; g.font = "15px Arial, sans-serif";
        g.fillText("BushraFP-2026-بُشرى", 14, 14);
        g.strokeStyle = "rgba(102,204,0,0.7)";
        g.beginPath(); g.arc(170, 30, 18, 0, Math.PI * 2); g.stroke();
        parts.push(c.toDataURL());
      }
      c.width = 1; c.height = 1;
    } catch {}
    try {
      const glCanvas = document.createElement("canvas");
      const gl = glCanvas.getContext("webgl") || glCanvas.getContext("experimental-webgl");
      if (gl) {
        const dbg = gl.getExtension("WEBGL_debug_renderer_info");
        if (dbg) {
          parts.push(String(gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) || ""));
          parts.push(String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || ""));
        } else {
          parts.push(String(gl.getParameter(gl.RENDERER) || ""));
        }
      }
      glCanvas.width = 1; glCanvas.height = 1;
    } catch {}
    try {
      parts.push(`${screen.width}x${screen.height}x${screen.colorDepth || 24}`);
      parts.push(String(window.devicePixelRatio || 1));
      parts.push(String(Intl.DateTimeFormat().resolvedOptions().timeZone || ""));
      parts.push(String(navigator.hardwareConcurrency || 0));
      parts.push(String(navigator.deviceMemory || 0));
      parts.push(String(navigator.platform || ""));
      parts.push(String(navigator.language || ""));
    } catch {}
    const raw = parts.join("|");
    try {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
    } catch {
      let h = 2166136261;
      for (let i = 0; i < raw.length; i++) { h ^= raw.charCodeAt(i); h = Math.imul(h, 16777619); }
      return (h >>> 0).toString(16).padStart(64, "0");
    }
  }

  // V27: 3-Layer Persistent Device Token Store (localStorage + IndexedDB + 1-Year Cookie with Auto-Healing!)
  const DeviceTokenStore = {
    KEY: "bushra_dev_tok",
    _readCookie() {
      try {
        const m = document.cookie.match(/(?:^|;\s*)bushra_dev_tok=([^;]+)/);
        return m ? decodeURIComponent(m[1]) : "";
      } catch { return ""; }
    },
    _writeCookie(val) {
      try {
        document.cookie = `bushra_dev_tok=${encodeURIComponent(val)}; max-age=31536000; path=/; SameSite=Lax`;
      } catch {}
    },
    _openIdb() {
      return new Promise((resolve) => {
        try {
          const req = indexedDB.open("bushra_device_db", 1);
          req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains("meta")) db.createObjectStore("meta");
          };
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => resolve(null);
        } catch { resolve(null); }
      });
    },
    async _readIdb() {
      const db = await this._openIdb();
      if (!db) return "";
      return new Promise((resolve) => {
        try {
          const tx = db.transaction("meta", "readonly");
          const r = tx.objectStore("meta").get(this.KEY);
          r.onsuccess = () => resolve(String(r.result || ""));
          r.onerror = () => resolve("");
        } catch { resolve(""); }
      });
    },
    async _writeIdb(val) {
      const db = await this._openIdb();
      if (!db) return;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction("meta", "readwrite");
          tx.objectStore("meta").put(val, this.KEY);
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        } catch { resolve(); }
      });
    },
    async get() {
      let ls = "";
      try { ls = localStorage.getItem(this.KEY) || ""; } catch {}
      const ck = this._readCookie();
      const idb = await this._readIdb();
      const found = ls || idb || ck || "";
      if (found) await this.set(found); // Auto-heal any cleared layer!
      return found;
    },
    async set(val) {
      if (!val) return;
      try { localStorage.setItem(this.KEY, val); } catch {}
      this._writeCookie(val);
      await this._writeIdb(val);
    }
  };

  function detectClientDeviceLabel() {
    const ua = navigator.userAgent || "";
    const os = /Android/i.test(ua) ? "Android"
      : /iPhone|iPad/i.test(ua) ? "iOS"
      : /Windows/i.test(ua) ? "Windows"
      : /Mac/i.test(ua) ? "Mac" : "Web";
    const br = /Edg/i.test(ua) ? "Edge" : /Chrome/i.test(ua) ? "Chrome" : /Safari/i.test(ua) ? "Safari" : /Firefox/i.test(ua) ? "Firefox" : "Browser";
    return `${os} • ${br}`;
  }

  // Closure-Isolated Server-Verified Subscription & 3-Day Trial State (Unreachable from window / DevTools Console!)
  const _auth = {
    verified: false,
    tier: "",
    isTrial: false,
    exp: 0,
    username: localStorage.getItem("bushra_username") || "",
    serverClockDelta: 0,
    token: localStorage.getItem("bushra_session_token") || localStorage.getItem("bushra_vip_token") || "",
    lastCheckedAt: 0
  };

  function serverNowMs() {
    return Date.now() + (_auth.serverClockDelta || 0);
  }

  function isVipActiveNow() {
    if (!_auth.verified || !_auth.token) return false;
    if (_auth.exp > 0 && serverNowMs() >= _auth.exp) {
      handleAccessExpired(_auth.isTrial);
      return false;
    }
    return true;
  }

  function isPrintProActiveNow() {
    return Boolean(isVipActiveNow() && (_auth.tier === "printpro" || _auth.isTrial));
  }

  function clearAuthState() {
    _auth.verified = false;
    _auth.tier = "";
    _auth.isTrial = false;
    _auth.exp = 0;
    _auth.token = "";
    _auth.username = "";
    state.isVip = false;
    state.vipTier = "";
    state.vipExp = 0;
    state.vipToken = "";
    state.showWatermark = true;
    if ($("toggle-watermark")) $("toggle-watermark").checked = true;
    if ($("print-id-show-watermark")) $("print-id-show-watermark").checked = true;
    localStorage.removeItem("bushra_session_token");
    localStorage.removeItem("bushra_vip_token");
    localStorage.removeItem("bushra_vip_tier");
    localStorage.removeItem("bushra_vip_exp");
    localStorage.removeItem("bushra_vip_trial");
    localStorage.removeItem("bushra_username");
  }

  function handleAccessExpired(wasTrial = false, evicted = false) {
    const hadAuth = _auth.verified || Boolean(_auth.token);
    const prevUsername = _auth.username || localStorage.getItem("bushra_username") || "";
    if (prevUsername) localStorage.setItem("bushra_last_username", prevUsername);
    clearAuthState();
    updateVipUI();
    renderTemplatesGrid();
    renderVipModalPlans();
    redraw();
    if (hadAuth) {
      if (prevUsername && $("vip-new-username")) $("vip-new-username").value = prevUsername;
      if (prevUsername && $("vip-login-username")) $("vip-login-username").value = prevUsername;
      // Switch modal straight to Redeem Paid Code (if expired) or Login (if evicted)
      const targetTab = evicted ? "login" : "redeem";
      document.querySelector(`#vip-auth-tabs .vip-auth-tab[data-authmode="${targetTab}"]`)?.click();
      const fb = $("vip-feedback");
      if (fb) {
        fb.style.color = "#FDE68A";
        fb.textContent = evicted
          ? "📱 تم تسجيل الدخول لحسابك من جهاز آخر (الحد الأقصى جهازان نشطان)، فتم تسجيل خروج هذا الجهاز تلقائياً. يمكنك تسجيل الدخول مجدداً من تبويب «دخول لحسابي»."
          : (wasTrial
            ? "⏰ انتهت فترتك التجريبية المجانية (3 أيام) — أدخل كود الباقة بنفس اسم المستخدم وكلمة المرور لترقية حسابك مباشرة!"
            : "⏰ انتهت صلاحية اشتراكك — جدّد اشتراكك الآن للاستمرار بدون علامة مائية.");
      }
      openModal("vip-modal");
      showToast(evicted ? "📱 تم تسجيل خروج هذا الجهاز بسبب الدخول من جهاز ثالث." : (wasTrial ? "⏰ انتهت فترة التجربة (3 أيام) — اشترك للاستمرار!" : "⏰ انتهت صلاحية الكود — يرجى التجديد."));
    }
  }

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

  function persistVerifiedSession(data, fallbackToken = "") {
    const tok = data.sessionToken || data.token || fallbackToken || _auth.token;
    _auth.verified = true;
    _auth.token = tok;
    _auth.tier = data.tier || "plus";
    _auth.isTrial = Boolean(data.isTrial);
    _auth.exp = Number(data.exp || 0);
    _auth.username = data.username || _auth.username || "";
    _auth.lastCheckedAt = Date.now();
    state.isVip = true;
    state.vipToken = tok;
    state.vipTier = _auth.tier;
    state.vipExp = _auth.exp;
    if (tok) {
      localStorage.setItem("bushra_session_token", tok);
      localStorage.setItem("bushra_vip_token", tok);
    }
    localStorage.setItem("bushra_vip_tier", _auth.tier);
    localStorage.setItem("bushra_vip_trial", _auth.isTrial ? "1" : "0");
    if (_auth.exp) localStorage.setItem("bushra_vip_exp", String(_auth.exp));
    if (_auth.username) localStorage.setItem("bushra_username", _auth.username);
  }

  async function verifyStoredVipToken(openModalOnExpire = false) {
    const base = (CFG.apiBaseUrl || "").replace(/\/+$/, "");
    if (!base || !_auth.token) {
      clearAuthState();
      updateVipUI();
      return false;
    }
    try {
      const res = await fetch(`${base}/api/auth/session`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionToken: _auth.token })
      });
      const data = await res.json();
      if (data && typeof data.serverNow === "number" && data.serverNow > 0) {
        _auth.serverClockDelta = data.serverNow - Date.now();
      }
      _auth.lastCheckedAt = Date.now();
      if (res.ok && data.valid) {
        persistVerifiedSession(data, _auth.token);
        updateVipUI(); renderTemplatesGrid(); renderVipModalPlans(); redraw();
        return true;
      } else {
        const wasTrial = Boolean(data.isTrial || _auth.isTrial || localStorage.getItem("bushra_vip_trial") === "1");
        const evicted = Boolean(data.evicted);
        if (openModalOnExpire || data.expired || data.revoked || evicted) {
          handleAccessExpired(wasTrial, evicted);
        } else {
          clearAuthState();
          updateVipUI(); renderTemplatesGrid(); renderVipModalPlans(); redraw();
        }
        return false;
      }
    } catch {
      if (!_auth.verified || (_auth.exp > 0 && serverNowMs() >= _auth.exp)) {
        _auth.verified = false;
        state.isVip = false;
        updateVipUI(); renderTemplatesGrid(); redraw();
        return false;
      }
      return true;
    }
  }

  async function startAutoTrialServer(rawUsername, rawPassword) {
    const base = (CFG.apiBaseUrl || "").replace(/\/+$/, "");
    const username = (rawUsername || "").trim();
    const password = String(rawPassword || "");
    if (!username || username.length < 3) return { ok: false, error: "اختر اسم مستخدم (3 أحرف على الأقل — بدون إيميل)." };
    if (!password || password.length < 6) return { ok: false, error: "اختر كلمة مرور من 6 أحرف على الأقل." };
    if (!base) return { ok: false, error: "خدمة التجربة غير مفعّلة حالياً." };
    try {
      const [deviceFingerprint, deviceToken] = await Promise.all([
        computeDeviceFingerprint(),
        DeviceTokenStore.get()
      ]);
      const res = await fetch(`${base}/api/trial/start`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          password,
          deviceFingerprint,
          deviceToken,
          deviceLabel: detectClientDeviceLabel()
        })
      });
      const data = await res.json();
      if (data && typeof data.serverNow === "number" && data.serverNow > 0) {
        _auth.serverClockDelta = data.serverNow - Date.now();
      }
      if (res.ok && data.valid && data.sessionToken) {
        if (data.deviceToken) await DeviceTokenStore.set(data.deviceToken);
        persistVerifiedSession(data);
        localStorage.setItem("bushra_last_username", data.username || username);
        return { ok: true, username: data.username || username, isNewAccount: true };
      }
      return {
        ok: false,
        alreadyUsed: Boolean(data.alreadyUsed),
        ipLimited: Boolean(data.ipLimited),
        error: data.error || "تعذر تفعيل التجربة المجانية."
      };
    } catch {
      return { ok: false, error: "تعذر الاتصال بالخادم، حاول مرة أخرى." };
    }
  }

  async function redeemVipCodeServer(rawCode, rawUsername = "", rawPassword = "") {
    const base = (CFG.apiBaseUrl || "").replace(/\/+$/, "");
    const code = (rawCode || "").trim().toUpperCase();
    const username = (rawUsername || "").trim();
    const password = String(rawPassword || "");
    if (!code) return { ok: false, error: "أدخل كود التفعيل أو كود التجربة أولاً." };
    const isRenewingLoggedIn = Boolean(_auth.verified && _auth.username && _auth.token);
    if (!isRenewingLoggedIn) {
      if (!username || username.length < 3) return { ok: false, error: "اختر اسم مستخدم (3 أحرف على الأقل — بدون إيميل)." };
      if (!password || password.length < 6) return { ok: false, error: "اختر كلمة مرور من 6 أحرف على الأقل." };
    }
    if (!base) return { ok: false, error: "خدمة التحقق غير مفعّلة حالياً." };
    try {
      const payload = { code, deviceLabel: detectClientDeviceLabel() };
      if (isRenewingLoggedIn) {
        payload.sessionToken = _auth.token;
      } else {
        payload.username = username;
        payload.password = password;
      }
      const res = await fetch(`${base}/api/redeem`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data && typeof data.serverNow === "number" && data.serverNow > 0) {
        _auth.serverClockDelta = data.serverNow - Date.now();
      }
      if (res.ok && data.valid && (data.sessionToken || data.token)) {
        persistVerifiedSession(data);
        return {
          ok: true,
          tier: _auth.tier,
          isTrial: _auth.isTrial,
          durationDays: data.durationDays || (_auth.isTrial ? 3 : 90),
          username: data.username || username,
          isNewAccount: Boolean(data.isNewAccount)
        };
      }
      return { ok: false, error: data.error || "الكود غير صحيح أو تم استخدامه مسبقاً." };
    } catch { return { ok: false, error: "تعذر الاتصال بخادم التحقق، حاول مرة أخرى." }; }
  }

  async function loginUserServer(rawUsername, rawPassword) {
    const base = (CFG.apiBaseUrl || "").replace(/\/+$/, "");
    const username = (rawUsername || "").trim();
    const password = String(rawPassword || "");
    if (!username || !password) return { ok: false, error: "أدخل اسم المستخدم وكلمة المرور." };
    if (!base) return { ok: false, error: "خدمة الدخول غير مفعّلة حالياً." };
    try {
      const res = await fetch(`${base}/api/auth/login`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, deviceLabel: detectClientDeviceLabel() })
      });
      const data = await res.json();
      if (data && typeof data.serverNow === "number" && data.serverNow > 0) {
        _auth.serverClockDelta = data.serverNow - Date.now();
      }
      if (res.ok && data.valid && data.sessionToken) {
        persistVerifiedSession(data);
        return {
          ok: true,
          tier: _auth.tier,
          isTrial: _auth.isTrial,
          username: data.username || username,
          evictedOldest: Boolean(data.evictedOldest)
        };
      }
      return { ok: false, error: data.error || "بيانات الدخول غير صحيحة." };
    } catch { return { ok: false, error: "تعذر الاتصال بالخادم، حاول مرة أخرى." }; }
  }

  async function logoutUserServer() {
    const base = (CFG.apiBaseUrl || "").replace(/\/+$/, "");
    const tok = _auth.token;
    clearAuthState();
    updateVipUI(); renderTemplatesGrid(); renderVipModalPlans(); redraw();
    if (base && tok) {
      fetch(`${base}/api/auth/logout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionToken: tok }),
        keepalive: true
      }).catch(() => {});
    }
    showToast("👋 تم تسجيل الخروج ومسح بيانات الجلسة من هذا الجهاز بأمان.");
  }

  function updateVipUI() {
    const active = isVipActiveNow();
    state.isVip = active;
    const label = $("vip-status-label");
    const tierShort = { plus: "بلس ✓", royal: "ملكي ✓", printpro: "Pro ✓" };
    if (label) {
      label.textContent = active
        ? (_auth.isTrial ? "تجربة 3 أيام ✓" : (tierShort[_auth.tier] || "VIP مفعّل ✓"))
        : "الباقات";
    }
    const summaryEl = $("vip-active-summary");
    if (summaryEl) {
      if (active) {
        const remMs = Math.max(0, (_auth.exp || 0) - serverNowMs());
        const userTag = _auth.username ? ` (${_auth.username})` : "";
        if (_auth.isTrial) {
          const hrsLeft = Math.max(1, Math.ceil(remMs / 3600000));
          summaryEl.textContent = `🎁 فترة تجريبية مجانية${userTag} — متبقي ${hrsLeft} ساعة`;
        } else {
          const planTitle = CFG.plans?.[_auth.tier]?.name || "باقة VIP";
          const daysLeft = _auth.exp ? Math.max(1, Math.ceil(remMs / 86400000)) : 90;
          summaryEl.textContent = `مفعّل حالياً: ${planTitle}${userTag} — متبقي ${daysLeft} يوم`;
        }
        summaryEl.classList.remove("hidden");
      } else {
        summaryEl.classList.add("hidden");
      }
    }
    const accBar = $("vip-account-bar");
    const accUser = $("vip-acc-username");
    const credsRow = $("vip-new-creds-row");
    const activateBtn = $("activate-vip-btn");
    const redeemHint = $("vip-redeem-hint");
    if (accBar) accBar.classList.toggle("hidden", !(active && _auth.username));
    if (accUser && _auth.username) accUser.textContent = _auth.username;
    if (credsRow) credsRow.classList.toggle("hidden", Boolean(active && _auth.username));
    if (activateBtn) activateBtn.textContent = (active && _auth.username) ? "تفعيل الكود وتمديد اشتراكي" : "تفعيل كود الباقة";
    if (redeemHint) {
      redeemHint.textContent = (active && _auth.username)
        ? `سيتم إضافة مدة الكود مباشرة إلى حسابك الحالي (${_auth.username}).`
        : "لو انتهت تجربتك المجانية، اكتب نفس اسم المستخدم وكلمة المرور مع كود الباقة لترقية حسابك مباشرة بدون إنشاء حساب جديد.";
    }
    // Show First-Time Visitor Auto-Trial Banner ONLY when not logged in & not dismissed
    const trialBanner = $("auto-trial-banner");
    if (trialBanner) {
      const dismissedTrial = sessionStorage.getItem("bushra_trial_banner_closed") === "1";
      trialBanner.classList.toggle("hidden", active || dismissedTrial);
    }
    if (active) {
      if ($("toggle-watermark")) $("toggle-watermark").checked = false;
      if ($("print-id-show-watermark")) $("print-id-show-watermark").checked = false;
      state.showWatermark = false;
    } else {
      if ($("toggle-watermark")) $("toggle-watermark").checked = true;
      if ($("print-id-show-watermark")) $("print-id-show-watermark").checked = true;
      state.showWatermark = true;
    }
  }

  function renderVipModalPlans() {
    const grid = $("vip-plans-grid");
    if (!grid || !CFG.plans) return;
    const days = [30, 60, 90].includes(state.selectedDays) ? state.selectedDays : 90;
    grid.innerHTML = "";
    const planKeys = ["plus", "royal", "printpro"];
    planKeys.forEach((key) => {
      const plan = CFG.plans[key];
      if (!plan) return;
      const d = plan.durations?.[days] || plan.durations?.[90];
      const card = document.createElement("button");
      card.type = "button";
      card.className = "vip-plan-card" + (state.selectedPlan === key ? " selected" : "");
      card.innerHTML = `
        <div class="vip-plan-title">${plan.name}</div>
        <div class="vip-plan-sub">${plan.subtitle}</div>
        <div class="vip-plan-price">
          <strong>${d.egp}</strong>
          <span>• ${d.sar} • ${d.usd}</span>
        </div>
        ${d.save ? `<span class="vip-plan-save">${d.save}</span>` : ""}
        <ul class="vip-plan-feats">${plan.features.map((f) => `<li>${f}</li>`).join("")}</ul>
      `;
      card.addEventListener("click", () => {
        state.selectedPlan = key;
        renderVipModalPlans();
      });
      grid.appendChild(card);
    });

    const activePlan = CFG.plans[state.selectedPlan] || CFG.plans.plus;
    const activeDur = activePlan.durations?.[days] || activePlan.durations?.[90];
    if ($("selected-plan-summary")) {
      $("selected-plan-summary").textContent = `الباقة المختارة: ${activePlan.name} — ${activeDur.label} (${activeDur.egp} / ${activeDur.sar} / ${activeDur.usd})`;
    }
    if ($("vip-telegram-pay-btn") && CFG.telegramUrl) {
      const msg = encodeURIComponent(`أهلاً، حوّلت قيمة اشتراك ${activePlan.name} لمدة ${activeDur.label} (${activeDur.egp}) ومحتاج كود التفعيل 👑`);
      $("vip-telegram-pay-btn").href = `${CFG.telegramUrl}?text=${msg}`;
    }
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

  // Pixel-accurate auto-fit text (Guarantees ZERO overflow outside any frame + Supports V23 Tap-to-Edit Field Overrides!)
  function drawFitText(ctx, text, x, y, maxW, fontFamily, weight, idealPx, minPx = 18) {
    if (!text) return 0;
    const ov = ctx._fieldOverride;
    const useFont = (ov && ov.font && ov.font !== "auto") ? ov.font : fontFamily;
    const useIdeal = (ov && ov.sizeScale) ? idealPx * ov.sizeScale : idealPx;
    let px = Math.round(useIdeal);
    if (ov && ov.color) ctx.fillStyle = ov.color;
    ctx.font = `${weight} ${px}px '${useFont}', 'Tajawal', sans-serif`;
    while (px > minPx && ctx.measureText(text).width > maxW) {
      px -= 2;
      ctx.font = `${weight} ${px}px '${useFont}', 'Tajawal', sans-serif`;
    }
    ctx.fillText(text, x, y, maxW);
    return px;
  }

  // Helper to apply per-field Tap-to-Edit style override cleanly around any draw block
  function withFieldStyle(ctx, data, key, fn) {
    const prev = ctx._fieldOverride;
    ctx._fieldOverride = (data && data.fieldStyles && data.fieldStyles[key]) ? data.fieldStyles[key] : null;
    try { fn(ctx._fieldOverride); } finally { ctx._fieldOverride = prev; }
  }

  // Authentic Arabic Orthographic Kashida Engine (Elongates names like أحمـــد / نيـــرة / عثمـــان / سميـــرة!)
  const NON_CONNECTORS = new Set(["ا", "أ", "إ", "آ", "د", "ذ", "ر", "ز", "و", "ؤ", "ة", "ى", "ء"]);
  function applyArabicKashida(text, count = 2) {
    if (!text || count <= 0) return text;
    const tatweel = "ـ".repeat(count);
    return text.split(" ").map((word) => {
      if (word.length < 3 || !/[\u0621-\u064A]/.test(word)) return word;
      if (word.includes("ـ")) return word;
      for (let i = word.length - 2; i >= 0; i--) {
        const ch = word[i];
        const next = word[i + 1];
        if (/[\u0621-\u064A]/.test(ch) && /[\u0621-\u064A]/.test(next) && !NON_CONNECTORS.has(ch)) {
          return word.slice(0, i + 1) + tatweel + word.slice(i + 1);
        }
      }
      return word;
    }).join(" ");
  }

  // 3D Embossed Metallic Gold Foil Calligraphy Renderer (100% Seamless — ZERO strokeText glyph seams + V23 Field Override!)
  function drawEmbossedCalligraphy(ctx, text, x, y, maxW, fontFamily, weight, idealPx, minPx, foilGrad, isLight, dramaticGlow = false) {
    if (!text) return;
    const ov = ctx._fieldOverride;
    const useFont = (ov && ov.font && ov.font !== "auto") ? ov.font : fontFamily;
    const useIdeal = (ov && ov.sizeScale) ? idealPx * ov.sizeScale : idealPx;
    const useFill = (ov && ov.color) ? ov.color : foilGrad;
    let px = Math.round(useIdeal);
    ctx.font = `${weight} ${px}px '${useFont}', 'Tajawal', sans-serif`;
    while (px > minPx && ctx.measureText(text).width > maxW) {
      px -= 2;
      ctx.font = `${weight} ${px}px '${useFont}', 'Tajawal', sans-serif`;
    }
    ctx.save();
    // 1. Subtle metallic top bevel highlight (pure fillText — seamlessly fuses connected Arabic glyphs!)
    ctx.fillStyle = isLight ? "rgba(255, 252, 240, 0.72)" : "rgba(255, 246, 205, 0.28)";
    ctx.fillText(text, x, y - Math.max(1.2, px * 0.018), maxW);
    // 2. Main metallic foil fill with tactile 3D relief shadow
    ctx.shadowColor = isLight ? "rgba(65, 42, 12, 0.24)" : (dramaticGlow ? "rgba(232, 199, 110, 0.44)" : "rgba(0, 0, 0, 0.62)");
    ctx.shadowBlur = dramaticGlow ? 22 : 10;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = isLight ? 3.5 : 4.5;
    ctx.fillStyle = useFill;
    ctx.fillText(text, x, y, maxW);
    ctx.restore();
  }

  // Active Arabic Font Subset Preloader (Forces Google Fonts Arabic WOFF2 download for ALL 13 fonts!)
  const ARABIC_FONT_SAMPLE = "بِسْمِ اللَّهِ أحمـــد ســـارة دعوة زفاف وبحضوركم 2026";
  const ALL_ARABIC_FONTS = [
    ["400", "Gulzar"],
    ["700", "Aref Ruqaa"], ["400", "Aref Ruqaa"],
    ["400", "Vibes"],
    ["700", "Reem Kufi"], ["500", "Reem Kufi"],
    ["700", "El Messiri"], ["500", "El Messiri"],
    ["700", "Scheherazade New"], ["400", "Scheherazade New"],
    ["700", "Readex Pro"], ["500", "Readex Pro"],
    ["700", "IBM Plex Sans Arabic"], ["500", "IBM Plex Sans Arabic"],
    ["400", "Rakkas"],
    ["700", "Marhey"], ["500", "Marhey"],
    ["700", "Amiri"], ["400", "Amiri"],
    ["700", "Cairo"], ["600", "Cairo"],
    ["700", "Tajawal"], ["500", "Tajawal"],
    ["700", "Dancing Script"], ["500", "Dancing Script"],
    ["700", "Playfair Display"], ["600", "Playfair Display"],
    ["400", "Special Elite"]
  ];

  function preloadAllArabicFonts(onDone) {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    const latinSample = "Save The Date Happy Birthday Best Friend 2026";
    return Promise.allSettled(
      ALL_ARABIC_FONTS.map(([w, fam]) => {
        const isLatin = fam === "Dancing Script" || fam === "Playfair Display" || fam === "Special Elite";
        return document.fonts.load(`${w} 48px '${fam}'`, isLatin ? latinSample : ARABIC_FONT_SAMPLE);
      })
    ).then(() => { if (onDone) onDone(); });
  }

  function ensurePresetFonts(presetKey) {
    const p = TYPO_PRESETS[presetKey] || TYPO_PRESETS["gulf-royal"];
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    const fams = [...new Set([p.headerFont, p.subFont, p.nameFont, p.bodyFont, "Aref Ruqaa", "Gulzar"])];
    return Promise.allSettled(
      fams.flatMap((fam) => [
        document.fonts.load(`700 48px '${fam}'`, ARABIC_FONT_SAMPLE),
        document.fonts.load(`400 48px '${fam}'`, ARABIC_FONT_SAMPLE)
      ])
    );
  }

  // 8 Master Arabic Designer Typography & Layout Presets (Seamless Arabic Ligatures + Flat-Baseline Kashida Only!)
  const TYPO_PRESETS = {
    "gulf-royal": {
      label: "فخامة الخليج",
      headerFont: "Amiri", subFont: "IBM Plex Sans Arabic", nameFont: "Gulzar", bodyFont: "IBM Plex Sans Arabic",
      nameWeight: 400, nameBoost: 1.24, kashida: 0, joiner: "  و  ", emboss: true,
      detailsMode: "khaleeji-badges", divider: "baroque", ornament: "crown-title",
      crownText: "دعوة", closingText: "وبحضوركم يتم لنا الفرح والسرور"
    },
    "egypt-pearl": {
      label: "زفاف اللؤلؤ",
      headerFont: "Aref Ruqaa", subFont: "IBM Plex Sans Arabic", nameFont: "Gulzar", bodyFont: "IBM Plex Sans Arabic",
      nameWeight: 400, nameBoost: 1.22, kashida: 0, joiner: "   ♥   ", emboss: true,
      detailsMode: "pearl-3col", divider: "leaf-heart", ornament: "none",
      crownText: "دعوة زفاف", closingText: "وبحضوركم يتم لنا الفرح والسرور"
    },
    "diwani-classic": {
      label: "الديواني الكلاسيكي",
      headerFont: "Aref Ruqaa", subFont: "Scheherazade New", nameFont: "Vibes", bodyFont: "Tajawal",
      nameWeight: 400, nameBoost: 1.26, kashida: 0, joiner: "  و  ", emboss: true,
      detailsMode: "diwani-box", divider: "baroque", ornament: "none",
      crownText: "دعوة زفاف", closingText: "دامت دياركم عامرة بالأفراح والمسرات"
    },
    "editorial-modern": {
      label: "التحريري العصري",
      headerFont: "El Messiri", subFont: "IBM Plex Sans Arabic", nameFont: "El Messiri", bodyFont: "IBM Plex Sans Arabic",
      nameWeight: 700, nameBoost: 1.08, kashida: 0, joiner: "  ♡  ", emboss: false,
      detailsMode: "editorial-hearts", divider: "heart", ornament: "none",
      crownText: "", closingText: ""
    },
    "minimal-arch": {
      label: "المينيمال المعماري",
      headerFont: "Reem Kufi", subFont: "Readex Pro", nameFont: "Readex Pro", bodyFont: "IBM Plex Sans Arabic",
      nameWeight: 700, nameBoost: 1.04, kashida: 2, joiner: "  &  ", emboss: false,
      detailsMode: "flanked-bars", divider: "double-bar", ornament: "arch-bars",
      crownText: "", closingText: ""
    },
    "cinematic-dotted": {
      label: "السينمائي المنقّط",
      headerFont: "Aref Ruqaa", subFont: "Cairo", nameFont: "Rakkas", bodyFont: "Cairo",
      nameWeight: 400, nameBoost: 1.20, kashida: 0, joiner: "  &  ", emboss: true,
      detailsMode: "dotted-cinematic", divider: "dotted", ornament: "none",
      crownText: "دعوة", closingText: "وبحضوركم يتم لنا الفرح والسرور"
    },
    "baby-modern": {
      label: "بشارة المواليد",
      headerFont: "IBM Plex Sans Arabic", subFont: "Marhey", nameFont: "Marhey", bodyFont: "IBM Plex Sans Arabic",
      nameWeight: 700, nameBoost: 1.22, kashida: 2, joiner: "  ✦  ", emboss: false,
      detailsMode: "baby-clean", divider: "wavy", ornament: "none",
      crownText: "", closingText: ""
    },
    "ornate-corners": {
      label: "الفندقي بالزوايا",
      headerFont: "Aref Ruqaa", subFont: "Scheherazade New", nameFont: "Scheherazade New", bodyFont: "Amiri",
      nameWeight: 700, nameBoost: 1.18, kashida: 0, joiner: "  و  ", emboss: true,
      detailsMode: "capsule", divider: "baroque", ornament: "corners",
      crownText: "", closingText: "مع أطيب التحيات وأرق الأمنيات"
    }
  };

  // Crisp Custom Vector Line Icons on Canvas (Replaces ugly OS emojis!)
  function drawVectorIcon(ctx, type, cx, cy, sz, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = Math.max(1.7, sz * 0.085);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const r = sz * 0.45;
    if (type === "calendar") {
      ctx.beginPath();
      ctx.roundRect(-r, -r * 0.82, r * 2, r * 1.75, r * 0.25);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-r, -r * 0.25); ctx.lineTo(r, -r * 0.25);
      ctx.moveTo(-r * 0.45, -r * 1.1); ctx.lineTo(-r * 0.45, -r * 0.58);
      ctx.moveTo(r * 0.45, -r * 1.1); ctx.lineTo(r * 0.45, -r * 0.58);
      ctx.stroke();
      [[-0.45, 0.22], [0, 0.22], [0.45, 0.22], [-0.45, 0.58], [0, 0.58], [0.45, 0.58]].forEach(([dx, dy]) => {
        ctx.beginPath(); ctx.arc(dx * r, dy * r, r * 0.095, 0, Math.PI * 2); ctx.fill();
      });
    } else if (type === "clock") {
      ctx.beginPath(); ctx.arc(0, 0, r * 0.95, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -r * 0.55); ctx.lineTo(0, 0); ctx.lineTo(r * 0.42, r * 0.18); ctx.stroke();
    } else if (type === "pin") {
      ctx.beginPath();
      ctx.arc(0, -r * 0.22, r * 0.65, Math.PI * 0.82, Math.PI * 0.18, false);
      ctx.lineTo(0, r * 1.0);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -r * 0.22, r * 0.24, 0, Math.PI * 2); ctx.fill();
    } else if (type === "camera") {
      ctx.beginPath();
      ctx.roundRect(-r, -r * 0.65, r * 2, r * 1.45, r * 0.25);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-r * 0.45, -r * 0.65); ctx.lineTo(-r * 0.28, -r * 0.98);
      ctx.lineTo(r * 0.28, -r * 0.98); ctx.lineTo(r * 0.45, -r * 0.65);
      ctx.stroke();
      ctx.beginPath(); ctx.arc(0, r * 0.08, r * 0.36, 0, Math.PI * 2); ctx.stroke();
    } else if (type === "gradcap") {
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.72); ctx.lineTo(r * 1.1, -r * 0.15);
      ctx.lineTo(0, r * 0.42); ctx.lineTo(-r * 1.1, -r * 0.15); ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-r * 0.6, r * 0.12); ctx.lineTo(-r * 0.6, r * 0.65);
      ctx.quadraticCurveTo(0, r * 0.95, r * 0.6, r * 0.65); ctx.lineTo(r * 0.6, r * 0.12);
      ctx.stroke();
      ctx.beginPath(); ctx.moveTo(r * 0.9, -r * 0.05); ctx.lineTo(r * 0.9, r * 0.8); ctx.stroke();
    } else if (type === "phone") {
      // Crisp Classic Telephone Handset Vector Icon
      ctx.beginPath();
      ctx.moveTo(-r * 0.62, -r * 0.78);
      ctx.lineTo(-r * 0.22, -r * 0.78);
      ctx.lineTo(-r * 0.08, -r * 0.34);
      ctx.lineTo(-r * 0.32, -r * 0.16);
      ctx.quadraticCurveTo(-r * 0.12, r * 0.22, r * 0.22, r * 0.36);
      ctx.lineTo(r * 0.40, r * 0.12);
      ctx.lineTo(r * 0.82, r * 0.28);
      ctx.lineTo(r * 0.82, r * 0.68);
      ctx.quadraticCurveTo(r * 0.82, r * 0.88, r * 0.56, r * 0.86);
      ctx.quadraticCurveTo(-r * 0.72, r * 0.72, -r * 0.84, -r * 0.54);
      ctx.quadraticCurveTo(-r * 0.86, -r * 0.78, -r * 0.62, -r * 0.78);
      ctx.closePath();
      ctx.stroke();
    } else if (type === "globe") {
      // Crisp World Web Globe Vector Icon
      ctx.beginPath(); ctx.arc(0, 0, r * 0.88, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.42, r * 0.88, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-r * 0.88, 0); ctx.lineTo(r * 0.88, 0);
      ctx.moveTo(-r * 0.74, -r * 0.44); ctx.lineTo(r * 0.74, -r * 0.44);
      ctx.moveTo(-r * 0.74, r * 0.44); ctx.lineTo(r * 0.74, r * 0.44);
      ctx.stroke();
    } else if (type === "mail") {
      ctx.beginPath();
      ctx.roundRect(-r * 0.92, -r * 0.62, r * 1.84, r * 1.24, r * 0.18);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-r * 0.88, -r * 0.56); ctx.lineTo(0, r * 0.12); ctx.lineTo(r * 0.88, -r * 0.56);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Adobe Illustrator-Style Curved Arc Typography Renderer (For Luxury Round Packaging Stickers!)
  function drawCurvedArcText(ctx, text, cx, cy, radius, arcSpanRad, isBottom = false, fontStr, color) {
    if (!text) return;
    ctx.save();
    ctx.font = fontStr;
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.direction = "ltr";
    const chars = Array.from(text);
    const step = chars.length > 1 ? arcSpanRad / (chars.length - 1) : 0;
    const centerAng = isBottom ? Math.PI / 2 : -Math.PI / 2;
    const startAng = isBottom ? (centerAng + arcSpanRad / 2) : (centerAng - arcSpanRad / 2);

    chars.forEach((ch, i) => {
      const ang = isBottom ? (startAng - i * step) : (startAng + i * step);
      ctx.save();
      ctx.translate(cx + Math.cos(ang) * radius, cy + Math.sin(ang) * radius);
      ctx.rotate(isBottom ? (ang - Math.PI / 2) : (ang + Math.PI / 2));
      ctx.fillText(ch, 0, 0);
      ctx.restore();
    });
    ctx.restore();
  }

  // Realistic Calligraphic Executive Signature Flourish (For Behance-Grade Official Certificates!)
  function drawSignatureFlourish(ctx, cx, cy, w, color, s = 1) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.6 * s;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.42, cy + 6 * s);
    ctx.bezierCurveTo(cx - w * 0.25, cy - 36 * s, cx - w * 0.08, cy - 28 * s, cx - w * 0.14, cy + 4 * s);
    ctx.bezierCurveTo(cx - w * 0.02, cy - 22 * s, cx + w * 0.12, cy - 18 * s, cx + w * 0.06, cy + 2 * s);
    ctx.bezierCurveTo(cx + w * 0.18, cy - 14 * s, cx + w * 0.32, cy - 8 * s, cx + w * 0.44, cy - 16 * s);
    ctx.stroke();
    ctx.lineWidth = 1.6 * s;
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.34, cy + 12 * s);
    ctx.quadraticCurveTo(cx, cy + 4 * s, cx + w * 0.36, cy + 10 * s);
    ctx.stroke();
    ctx.restore();
  }

  function parseDateParts(isoDate) {
    if (!isoDate) return { weekday: "الجمعة", day: "25", month: "نوفمبر", monthNum: "11", year: "2026" };
    try {
      const d = new Date(isoDate + "T12:00:00");
      return {
        weekday: new Intl.DateTimeFormat("ar-EG", { weekday: "long" }).format(d),
        day: new Intl.DateTimeFormat("en-US", { day: "2-digit" }).format(d),
        month: new Intl.DateTimeFormat("ar-EG", { month: "long" }).format(d),
        monthNum: new Intl.DateTimeFormat("en-US", { month: "2-digit" }).format(d),
        year: new Intl.DateTimeFormat("en-US", { year: "numeric" }).format(d)
      };
    } catch { return { weekday: "", day: isoDate, month: "", monthNum: "", year: "" }; }
  }

  // Hand-Crafted Ornamental Bezier Dividers (Matches Images 2, 5, 10, 12!)
  function drawDividerStyle(ctx, style, cx, y, halfW, s, foil) {
    ctx.save();
    ctx.strokeStyle = foil; ctx.fillStyle = foil; ctx.lineWidth = 2.0 * s;
    ctx.lineCap = "round";
    if (style === "baroque") {
      // Flowing symmetrical Arabic baroque S-flourish (Image 12 style!)
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(cx + dir * 18 * s, y);
        ctx.bezierCurveTo(cx + dir * (halfW * 0.35), y - 14 * s, cx + dir * (halfW * 0.65), y + 14 * s, cx + dir * halfW, y - 3 * s);
        ctx.stroke();
        ctx.lineWidth = 1.2 * s;
        ctx.beginPath();
        ctx.moveTo(cx + dir * 24 * s, y + 6 * s);
        ctx.quadraticCurveTo(cx + dir * (halfW * 0.55), y + 14 * s, cx + dir * (halfW * 0.82), y + 4 * s);
        ctx.stroke();
        ctx.lineWidth = 2.0 * s;
      });
      // Center jewel diamond + flanking pearls
      ctx.beginPath();
      ctx.moveTo(cx, y - 9 * s); ctx.lineTo(cx + 9 * s, y);
      ctx.lineTo(cx, y + 9 * s); ctx.lineTo(cx - 9 * s, y); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.arc(cx - 17 * s, y, 2.8 * s, 0, Math.PI * 2);
      ctx.arc(cx + 17 * s, y, 2.8 * s, 0, Math.PI * 2); ctx.fill();
    } else if (style === "leaf-heart") {
      // Delicate botanical sprig + central heart (Image 2 style!)
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(cx + dir * 22 * s, y);
        ctx.quadraticCurveTo(cx + dir * (halfW * 0.55), y - 7 * s, cx + dir * halfW, y);
        ctx.stroke();
        // Tiny leaves along sprig
        [0.35, 0.62, 0.85].forEach((t) => {
          const lx = cx + dir * (22 * s + (halfW - 22 * s) * t);
          ctx.beginPath();
          ctx.ellipse(lx, y - 6 * s, 7 * s, 3 * s, dir * -0.45, 0, Math.PI * 2);
          ctx.ellipse(lx, y + 6 * s, 7 * s, 3 * s, dir * 0.45, 0, Math.PI * 2);
          ctx.fill();
        });
      });
      ctx.font = `700 ${Math.round(24 * s)}px 'Tajawal', sans-serif`;
      ctx.fillText("♥", cx, y + 1 * s);
    } else if (style === "wavy") {
      // Smooth repeating sinusoidal wave curve (Image 10 عثمان style!)
      ctx.lineWidth = 2.8 * s;
      ctx.beginPath();
      const steps = 40;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const wx = cx - halfW + t * (halfW * 2);
        const wy = y + Math.sin(t * Math.PI * 10) * 6.5 * s;
        if (i === 0) ctx.moveTo(wx, wy); else ctx.lineTo(wx, wy);
      }
      ctx.stroke();
    } else if (style === "dotted") {
      ctx.setLineDash([7 * s, 9 * s]);
      ctx.beginPath(); ctx.moveTo(cx - halfW, y); ctx.lineTo(cx + halfW, y); ctx.stroke();
    } else if (style === "double-bar") {
      ctx.lineWidth = 2.6 * s;
      ctx.beginPath(); ctx.moveTo(cx - halfW, y - 4 * s); ctx.lineTo(cx + halfW, y - 4 * s); ctx.stroke();
      ctx.lineWidth = 1.1 * s;
      ctx.beginPath(); ctx.moveTo(cx - halfW * 0.72, y + 4 * s); ctx.lineTo(cx + halfW * 0.72, y + 4 * s); ctx.stroke();
    } else if (style === "heart") {
      ctx.lineWidth = 1.4 * s;
      ctx.beginPath(); ctx.moveTo(cx - halfW, y); ctx.lineTo(cx - 24 * s, y);
      ctx.moveTo(cx + 24 * s, y); ctx.lineTo(cx + halfW, y); ctx.stroke();
      ctx.font = `700 ${Math.round(22 * s)}px 'Tajawal', sans-serif`;
      ctx.fillText("♥", cx, y + 1 * s);
    } else if (style === "stars") {
      ctx.font = `700 ${Math.round(24 * s)}px 'Tajawal', sans-serif`;
      ctx.fillText("✦    ✧    ✦", cx, y);
    } else {
      ctx.beginPath(); ctx.moveTo(cx - halfW, y); ctx.lineTo(cx + halfW, y); ctx.stroke();
    }
    ctx.restore();
  }

  function drawPresetFrameOrnament(ctx, ornament, cx, topY, boxW, boxH, s, foil) {
    if (!ornament || ornament === "none" || ornament === "crown-title") return;
    ctx.save();
    ctx.strokeStyle = foil;
    ctx.fillStyle = foil;
    if (ornament === "corners") {
      const x1 = cx - boxW / 2 + 4 * s, x2 = cx + boxW / 2 - 4 * s;
      const y1 = topY - 24 * s, y2 = topY + boxH + 10 * s;
      const len = 44 * s;
      ctx.lineWidth = 2.4 * s;
      [[x1, y1, 1, 1], [x2, y1, -1, 1], [x1, y2, 1, -1], [x2, y2, -1, -1]].forEach(([x, y, dx, dy]) => {
        ctx.beginPath();
        ctx.moveTo(x, y + dy * len); ctx.lineTo(x, y); ctx.lineTo(x + dx * len, y);
        ctx.stroke();
        ctx.lineWidth = 1.1 * s;
        ctx.beginPath();
        ctx.moveTo(x + dx * 9 * s, y + dy * (len - 10 * s));
        ctx.lineTo(x + dx * 9 * s, y + dy * 9 * s);
        ctx.lineTo(x + dx * (len - 10 * s), y + dy * 9 * s);
        ctx.stroke();
        ctx.lineWidth = 2.4 * s;
        ctx.beginPath();
        ctx.arc(x + dx * 18 * s, y + dy * 18 * s, 3.2 * s, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (ornament === "dashed-frame") {
      const x1 = cx - boxW / 2 - 26 * s, y1 = topY - 50 * s;
      ctx.lineWidth = 2.4 * s;
      ctx.setLineDash([7 * s, 7 * s]);
      ctx.beginPath();
      ctx.roundRect(x1, y1, boxW + 52 * s, boxH + 78 * s, 32 * s);
      ctx.stroke();
    } else if (ornament === "arch-bars") {
      ctx.lineWidth = 3 * s;
      ctx.beginPath();
      ctx.moveTo(cx - boxW * 0.45, topY - 38 * s); ctx.lineTo(cx + boxW * 0.45, topY - 38 * s);
      ctx.moveTo(cx - boxW * 0.45, topY + boxH + 16 * s); ctx.lineTo(cx + boxW * 0.45, topY + boxH + 16 * s);
      ctx.stroke();
      ctx.lineWidth = 1.2 * s;
      ctx.beginPath();
      ctx.moveTo(cx - boxW * 0.34, topY - 29 * s); ctx.lineTo(cx + boxW * 0.34, topY - 29 * s);
      ctx.moveTo(cx - boxW * 0.34, topY + boxH + 7 * s); ctx.lineTo(cx + boxW * 0.34, topY + boxH + 7 * s);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 8 Reference-Matched Designer Details Blocks!
  function drawDesignerDetails(ctx, mode, cx, y, maxW, s, tpl, foil, data, textColor, subColor, bodyFont) {
    const dt = formatArabicDate(data.date) || "التاريخ";
    const parts = parseDateParts(data.date);

    // MODE 1: Khaleeji Pill Badges (Matches Image 12 "مجاهد و مدينة": الزمان | 11/01 2027 | المكان!)
    if (mode === "khaleeji-badges") {
      ctx.save();
      const colW = maxW / 3;
      const badgeH = 38 * s;
      const badgeW = colW * 0.86;
      const rightX = cx + colW;
      const leftX = cx - colW;

      // Right Pill: الزمان
      ctx.strokeStyle = foil; ctx.lineWidth = 1.8 * s;
      ctx.fillStyle = tpl.light ? "rgba(180, 134, 42, 0.09)" : "rgba(232, 199, 110, 0.14)";
      ctx.beginPath(); ctx.roundRect(rightX - badgeW / 2, y - 34 * s, badgeW, badgeH, 999); ctx.fill(); ctx.stroke();
      ctx.fillStyle = foil;
      drawFitText(ctx, "الزمـــان", rightX, y - 15 * s, badgeW - 14 * s, bodyFont, 700, 22 * s, 14);
      ctx.fillStyle = textColor;
      drawFitText(ctx, parts.weekday, rightX, y + 26 * s, colW - 12 * s, bodyFont, 700, 22 * s, 14);
      ctx.fillStyle = subColor;
      drawFitText(ctx, (data.time || "").replace("الساعة ", ""), rightX, y + 54 * s, colW - 12 * s, bodyFont, 600, 20 * s, 13);

      // Center Highlighted Date Box (Matches 5/10 2022!)
      const boxW = colW * 0.84, boxH = 104 * s;
      ctx.fillStyle = tpl.light ? "rgba(180, 134, 42, 0.07)" : "rgba(255, 255, 255, 0.06)";
      ctx.beginPath(); ctx.roundRect(cx - boxW / 2, y - 36 * s, boxW, boxH, 16 * s); ctx.fill(); ctx.stroke();
      ctx.fillStyle = subColor;
      drawFitText(ctx, "بتاريخ", cx, y - 16 * s, boxW - 10 * s, bodyFont, 600, 18 * s, 12);
      ctx.fillStyle = foil;
      drawFitText(ctx, `${parts.day} / ${parts.monthNum}`, cx, y + 18 * s, boxW - 10 * s, bodyFont, 800, 34 * s, 18);
      ctx.fillStyle = textColor;
      drawFitText(ctx, parts.year, cx, y + 50 * s, boxW - 10 * s, bodyFont, 700, 22 * s, 14);

      // Left Pill: المكان
      ctx.fillStyle = tpl.light ? "rgba(180, 134, 42, 0.09)" : "rgba(232, 199, 110, 0.14)";
      ctx.beginPath(); ctx.roundRect(leftX - badgeW / 2, y - 34 * s, badgeW, badgeH, 999); ctx.fill(); ctx.stroke();
      ctx.fillStyle = foil;
      drawFitText(ctx, "المكـــان", leftX, y - 15 * s, badgeW - 14 * s, bodyFont, 700, 22 * s, 14);
      ctx.fillStyle = textColor;
      ctx.font = `700 ${Math.round(20 * s)}px '${bodyFont}', 'Tajawal', sans-serif`;
      wrapText(ctx, data.venue || "", colW - 14 * s).slice(0, 2).forEach((ln, idx) => {
        ctx.fillText(ln, leftX, y + (26 + idx * 27) * s, colW - 10 * s);
      });
      ctx.restore();
      return 104 * s;
    }

    // MODE 2: Pearl Egyptian Borderless 3-Column Icon Row (Matches Image 2 "أحمد ♥ نيرة"!)
    if (mode === "pearl-3col") {
      ctx.save();
      const colW = maxW / 3;
      const items = [
        { icon: "calendar", top: parts.weekday, sub: `${parts.day}.${parts.monthNum}.${parts.year}` },
        { icon: "pin", top: data.venue || "القاعة", sub: "" },
        { icon: "clock", top: "الساعة", sub: (data.time || "").replace("الساعة ", "") }
      ];
      items.forEach((it, idx) => {
        const ix = cx + colW * (1 - idx);
        drawVectorIcon(ctx, it.icon, ix, y - 28 * s, 30 * s, foil);
        ctx.fillStyle = textColor;
        ctx.font = `700 ${Math.round(22 * s)}px '${bodyFont}', 'Tajawal', sans-serif`;
        if (idx === 1) {
          wrapText(ctx, it.top, colW + 24 * s).slice(0, 2).forEach((ln, li) => {
            ctx.fillText(ln, ix, y + (16 + li * 29) * s, colW + 24 * s);
          });
        } else {
          drawFitText(ctx, it.top, ix, y + 14 * s, colW - 10 * s, bodyFont, 700, 23 * s, 14);
          ctx.fillStyle = subColor;
          drawFitText(ctx, it.sub, ix, y + 46 * s, colW - 10 * s, bodyFont, 600, 21 * s, 13);
        }
      });
      ctx.restore();
      return 88 * s;
    }

    // MODE 3: Diwani 2-Column Rounded Box with Icons ON TOP of the Border (Matches Image 6 Mandala!)
    if (mode === "diwani-box") {
      ctx.save();
      const boxW = maxW * 0.94, boxH = 114 * s;
      const bx = cx - boxW / 2, by = y - 34 * s;
      ctx.strokeStyle = foil; ctx.lineWidth = 2.6 * s;
      ctx.fillStyle = tpl.light ? "rgba(180, 134, 42, 0.06)" : "rgba(255, 255, 255, 0.05)";
      ctx.beginPath(); ctx.roundRect(bx, by, boxW, boxH, 18 * s); ctx.fill(); ctx.stroke();
      // Vertical center separator
      ctx.lineWidth = 2.2 * s;
      ctx.beginPath(); ctx.moveTo(cx, by + 18 * s); ctx.lineTo(cx, by + boxH - 18 * s); ctx.stroke();
      // Icons sitting right ON TOP of top border!
      drawVectorIcon(ctx, "calendar", cx + boxW * 0.25, by - 18 * s, 32 * s, foil);
      drawVectorIcon(ctx, "pin", cx - boxW * 0.25, by - 18 * s, 32 * s, foil);
      // Right side: Date + Time
      ctx.fillStyle = textColor;
      drawFitText(ctx, `${parts.weekday} ${parts.day} ${parts.month}`, cx + boxW * 0.25, by + 38 * s, boxW * 0.44, bodyFont, 700, 24 * s, 15);
      ctx.fillStyle = subColor;
      drawFitText(ctx, data.time || "", cx + boxW * 0.25, by + 76 * s, boxW * 0.44, bodyFont, 600, 21 * s, 14);
      // Left side: Venue
      ctx.fillStyle = textColor;
      ctx.font = `700 ${Math.round(23 * s)}px '${bodyFont}', 'Tajawal', sans-serif`;
      wrapText(ctx, data.venue || "", boxW * 0.44).slice(0, 2).forEach((ln, li) => {
        ctx.fillText(ln, cx - boxW * 0.25, by + (40 + li * 34) * s, boxW * 0.44);
      });
      ctx.restore();
      return 112 * s;
    }

    // MODE 4: Editorial Centered Vertical Stack with Hairline Hearts (Matches Image 5 "عائشة"!)
    if (mode === "editorial-hearts") {
      const rows = [
        { icon: "calendar", val: dt },
        { icon: "clock", val: data.time || "" },
        { icon: "pin", val: data.venue || "" }
      ].filter((r) => r.val);
      let cy = y - 24 * s;
      rows.forEach((r, idx) => {
        drawVectorIcon(ctx, r.icon, cx, cy, 30 * s, foil);
        ctx.fillStyle = textColor;
        drawFitText(ctx, r.val, cx, cy + 36 * s, maxW * 0.94, bodyFont, 700, 24 * s, 15);
        if (idx < rows.length - 1) {
          drawDividerStyle(ctx, "heart", cx, cy + 66 * s, maxW * 0.36, s * 0.85, foil);
        }
        cy += 94 * s;
      });
      return cy - y + 6 * s;
    }

    // MODE 5: Architectural Flanked Horizontal Bars (Matches Image 14 "سميرة": يوم الأحد | 27 يوليو | 06 مساءً!)
    if (mode === "flanked-bars") {
      ctx.save();
      const colW = maxW / 3;
      const rightX = cx + colW;
      const leftX = cx - colW;
      ctx.strokeStyle = foil; ctx.lineWidth = 2.0 * s;
      // Right top & bottom bars
      ctx.beginPath();
      ctx.moveTo(rightX - colW * 0.42, y - 28 * s); ctx.lineTo(rightX + colW * 0.42, y - 28 * s);
      ctx.moveTo(rightX - colW * 0.42, y + 28 * s); ctx.lineTo(rightX + colW * 0.42, y + 28 * s);
      // Left top & bottom bars
      ctx.moveTo(leftX - colW * 0.42, y - 28 * s); ctx.lineTo(leftX + colW * 0.42, y - 28 * s);
      ctx.moveTo(leftX - colW * 0.42, y + 28 * s); ctx.lineTo(leftX + colW * 0.42, y + 28 * s);
      ctx.stroke();

      ctx.fillStyle = textColor;
      drawFitText(ctx, parts.weekday, rightX, y + 1 * s, colW * 0.82, bodyFont, 700, 26 * s, 15);
      drawFitText(ctx, (data.time || "").replace("الساعة ", ""), leftX, y + 1 * s, colW * 0.82, bodyFont, 700, 25 * s, 14);

      ctx.fillStyle = foil;
      drawFitText(ctx, parts.day, cx, y - 8 * s, colW * 0.9, bodyFont, 800, 56 * s, 26);
      ctx.fillStyle = subColor;
      drawFitText(ctx, `${parts.month} ${parts.year}`, cx, y + 36 * s, colW * 0.95, bodyFont, 700, 22 * s, 14);
      ctx.restore();

      if (data.venue) {
        ctx.fillStyle = textColor;
        drawFitText(ctx, data.venue, cx, y + 84 * s, maxW * 0.92, bodyFont, 700, 24 * s, 15);
      }
      return 118 * s;
    }

    // MODE 6: Cinematic Dotted Horizontal Rules with Right-Aligned Icons (Matches Image 7 "حفل زواجي"!)
    if (mode === "dotted-cinematic") {
      drawDividerStyle(ctx, "dotted", cx, y - 34 * s, maxW * 0.48, s, foil);
      const icX = cx + maxW * 0.40;
      drawVectorIcon(ctx, "calendar", icX, y + 4 * s, 32 * s, foil);
      ctx.fillStyle = textColor;
      drawFitText(ctx, dt, cx - 10 * s, y - 10 * s, maxW * 0.72, bodyFont, 700, 24 * s, 15);
      ctx.fillStyle = foil;
      drawFitText(ctx, data.time || "", cx - 10 * s, y + 22 * s, maxW * 0.72, bodyFont, 700, 22 * s, 14);
      drawDividerStyle(ctx, "dotted", cx, y + 48 * s, maxW * 0.48, s, foil);
      drawVectorIcon(ctx, "pin", icX, y + 82 * s, 32 * s, foil);
      ctx.fillStyle = textColor;
      drawFitText(ctx, data.venue || "", cx - 10 * s, y + 82 * s, maxW * 0.72, bodyFont, 700, 24 * s, 15);
      return 118 * s;
    }

    // MODE 7: Clean Modern Newborn Schedule (Matches Image 10 "عثمان"!)
    if (mode === "baby-clean") {
      ctx.fillStyle = textColor;
      drawFitText(ctx, data.venue || "", cx, y - 6 * s, maxW * 0.92, bodyFont, 600, 26 * s, 15);
      ctx.fillStyle = foil;
      drawFitText(ctx, `${parts.day}-${parts.monthNum}-${parts.year}   •   ${(data.time || "").replace("الساعة ", "")}`, cx, y + 36 * s, maxW * 0.9, bodyFont, 700, 24 * s, 15);
      return 74 * s;
    }

    // MODE 8: Classic Ornate Pill Capsule
    ctx.save();
    const capW = maxW * 0.90, capH = 66 * s;
    ctx.fillStyle = tpl.light ? "rgba(158, 114, 34, 0.10)" : "rgba(232, 200, 114, 0.14)";
    ctx.strokeStyle = foil; ctx.lineWidth = 2.2 * s;
    ctx.beginPath(); ctx.roundRect(cx - capW / 2, y - capH / 2, capW, capH, 999); ctx.fill(); ctx.stroke();
    ctx.fillStyle = textColor;
    drawFitText(ctx, `${dt}  •  ${data.time || ""}`, cx, y + 1 * s, capW - 28 * s, bodyFont, 700, 24 * s, 14);
    ctx.restore();
    if (data.venue) {
      ctx.fillStyle = subColor;
      drawFitText(ctx, data.venue, cx, y + 58 * s, maxW * 0.92, bodyFont, 700, 24 * s, 14);
    }
    return 94 * s;
  }

  // Per-Artwork Calibrated Safe Zones (cx, top, midY, maxW, scale, compact) — Mathematically Centered Inside Every Wedding & Event Frame!
  const ART_SAFE_ZONES = {
    "./assets/tpl-champagne-crown.jpg":   { cx: 0.50, top: 0.24, midY: 0.505, maxW: 0.54, scale: 0.88 },
    "./assets/tpl-pearl-roses.jpg":       { cx: 0.50, top: 0.25, midY: 0.505, maxW: 0.55, scale: 0.84 },
    "./assets/tpl-baby-boy-boutique.jpg": { cx: 0.50, top: 0.29, midY: 0.52,  maxW: 0.72, scale: 0.84, compact: true },
    "./assets/tpl-pink-magnolia-ring.jpg":{ cx: 0.50, top: 0.29, midY: 0.51,  maxW: 0.58, scale: 0.84 },
    "./assets/tpl-ivory-floral.jpg":      { cx: 0.50, top: 0.22, midY: 0.50,  maxW: 0.56, scale: 0.88 },
    "./assets/tpl-hex-teal.jpg":          { cx: 0.50, top: 0.27, midY: 0.505, maxW: 0.52, scale: 0.82 },
    "./assets/tpl-royal-navy.jpg":        { cx: 0.50, top: 0.22, midY: 0.505, maxW: 0.62, scale: 0.92 },
    "./assets/tpl-mandala-split.jpg":     { cx: 0.34, top: 0.14, midY: 0.49,  maxW: 0.56, scale: 0.88 },
    "./assets/tpl-grad-pampas.jpg":       { cx: 0.52, top: 0.21, midY: 0.50,  maxW: 0.66, scale: 0.92 },
    "./assets/tpl-baby-botanical.jpg":    { cx: 0.50, top: 0.26, midY: 0.51,  maxW: 0.58, scale: 0.84 },
    "./assets/tpl-baby-blue.jpg":         { cx: 0.50, top: 0.22, midY: 0.50,  maxW: 0.68, scale: 0.90 },
    "./assets/tpl-baby-pink.jpg":         { cx: 0.50, top: 0.24, midY: 0.50,  maxW: 0.66, scale: 0.90 },
    "./assets/tpl-acrylic-arch.jpg":      { cx: 0.49, top: 0.30, midY: 0.50,  maxW: 0.43, rot: -0.175, scale: 0.60, compact: true },
    "./assets/tpl-black-artdeco.jpg":     { cx: 0.50, top: 0.18, midY: 0.50,  maxW: 0.66, scale: 0.94 },
    "./assets/tpl-marble-silk.jpg":       { cx: 0.52, top: 0.24, midY: 0.505, maxW: 0.66, scale: 0.92 },
    "./assets/tpl-baby-clouds.jpg":       { cx: 0.50, top: 0.29, midY: 0.51,  maxW: 0.54, scale: 0.80 }
  };

  function resolveTones(tpl, tone) {
    if (tone === "gold") return { foil: ["#FFF0B8", "#E3BA59", "#B8892D"], text: tpl.light ? "#2B2112" : "#FAF7EE", sub: tpl.light ? "#695537" : "#DCD3BF" };
    if (tone === "white") return { foil: ["#FFFFFF", "#F3F6FA", "#D8E2EE"], text: "#FFFFFF", sub: "#E2E8F0" };
    if (tone === "rosegold") return { foil: ["#F7D1C9", "#D4958A", "#A8665B"], text: tpl.light ? "#3B221F" : "#FFF5F3", sub: tpl.light ? "#7A524D" : "#E6C7C2" };
    if (tone === "ink") return { foil: ["#1A1A1F", "#383842", "#141418"], text: "#141418", sub: "#4B4B55" };
    return { foil: tpl.foil, text: tpl.text, sub: tpl.subtext };
  }

  // ---------- Phase 1 Helpers: Live Automatic Monthly Calendar, Hand-Drawn Heart, Realistic Polaroid ----------
  function isMostlyLatin(str) {
    if (!str) return false;
    const latin = (str.match(/[A-Za-z]/g) || []).length;
    const arabic = (str.match(/[\u0600-\u06FF]/g) || []).length;
    return latin > arabic;
  }

  function drawHandHeart(ctx, cx, cy, sz, fill, stroke = null, strokeW = 2) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.moveTo(0, sz * 0.32);
    ctx.bezierCurveTo(-sz * 0.55, -sz * 0.12, -sz * 0.56, -sz * 0.58, -sz * 0.22, -sz * 0.58);
    ctx.bezierCurveTo(-sz * 0.04, -sz * 0.58, 0, -sz * 0.36, 0, -sz * 0.28);
    ctx.bezierCurveTo(0, -sz * 0.36, sz * 0.04, -sz * 0.58, sz * 0.22, -sz * 0.58);
    ctx.bezierCurveTo(sz * 0.56, -sz * 0.58, sz * 0.55, -sz * 0.12, 0, sz * 0.32);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = strokeW; ctx.stroke(); }
    ctx.restore();
  }

  function drawRealMonthlyCalendar(ctx, opts) {
    const {
      isoDate, cx, topY, width, s, textColor, accentColor,
      markStyle = "circle", startSat = true, compact = false
    } = opts;
    const parsed = isoDate ? new Date(isoDate + "T12:00:00") : new Date();
    const year = isNaN(parsed.getTime()) ? 2026 : parsed.getFullYear();
    const monthIdx = isNaN(parsed.getTime()) ? 1 : parsed.getMonth();
    const selectedDay = isNaN(parsed.getTime()) ? 14 : parsed.getDate();

    const firstWeekday = new Date(year, monthIdx, 1).getDay(); // 0=Sun..6=Sat
    const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
    const offset = startSat ? (firstWeekday + 1) % 7 : firstWeekday;
    const headers = startSat
      ? ["SAT", "SUN", "MON", "TUE", "WED", "THU", "FRI"]
      : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

    const colW = width / 7;
    const rowH = (compact ? 42 : 66) * s;
    const leftX = cx - width / 2;

    ctx.save();
    ctx.direction = "ltr";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Day-of-week header row
    ctx.fillStyle = textColor;
    ctx.font = `700 ${Math.round((compact ? 17 : 26) * s)}px 'Playfair Display', 'Tajawal', sans-serif`;
    headers.forEach((hd, i) => {
      ctx.fillText(hd, leftX + colW * (i + 0.5), topY);
    });

    // Days grid
    ctx.font = `600 ${Math.round((compact ? 19 : 31) * s)}px 'Playfair Display', 'Tajawal', sans-serif`;
    let row = 1;
    let col = offset;
    for (let d = 1; d <= daysInMonth; d++) {
      const dx = leftX + colW * (col + 0.5);
      const dy = topY + row * rowH;

      if (d === selectedDay) {
        if (markStyle === "heart") {
          drawHandHeart(ctx, dx, dy + 4 * s, (compact ? 38 : 60) * s, null, accentColor, (compact ? 2.2 : 3.2) * s);
        } else {
          ctx.save();
          ctx.strokeStyle = accentColor;
          ctx.lineWidth = (compact ? 2.4 : 3.4) * s;
          ctx.fillStyle = "rgba(255,255,255,0.12)";
          ctx.beginPath();
          ctx.arc(dx, dy, (compact ? 19 : 30) * s, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }

      ctx.fillStyle = d === selectedDay ? accentColor : textColor;
      ctx.fillText(String(d), dx, dy);

      col++;
      if (col > 6) { col = 0; row++; }
    }
    ctx.restore();
    return (row + (col > 0 ? 1 : 0)) * rowH;
  }

  function drawPolaroidCard(ctx, opts) {
    const {
      x, y, w, h, rot = 0, img = null, tpl, slotLabel = "صورة",
      s = 1, tapeColor = "rgba(222, 196, 154, 0.72)", caption = "", showHeart = true,
      zoom = 100, offsetY = 0
    } = opts;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.shadowColor = "rgba(0, 0, 0, 0.34)";
    ctx.shadowBlur = 28 * s;
    ctx.shadowOffsetY = 10 * s;
    ctx.fillStyle = "#FCF9F4";
    ctx.beginPath();
    ctx.roundRect(-w / 2, -h / 2, w, h, 6 * s);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    const pad = Math.round(w * 0.055);
    const botPad = Math.round(h * 0.16);
    const iw = w - pad * 2;
    const ih = h - pad - botPad;

    ctx.save();
    ctx.beginPath();
    ctx.rect(-w / 2 + pad, -h / 2 + pad, iw, ih);
    ctx.clip();
    if (img) {
      drawCoverImage(ctx, img, -w / 2 + pad, -h / 2 + pad, iw, ih, zoom, offsetY);
    } else {
      drawPhotoPlaceholder(ctx, -w / 2 + pad, -h / 2 + pad, iw, ih, { light: true, accent: "#7A5A3E" }, slotLabel);
    }
    ctx.restore();

    // Subtle inner frame edge
    ctx.strokeStyle = "rgba(90, 70, 50, 0.14)";
    ctx.lineWidth = 1.2 * s;
    ctx.strokeRect(-w / 2 + pad, -h / 2 + pad, iw, ih);

    // Optional caption or drawn heart on bottom white Polaroid lip
    if (caption) {
      ctx.fillStyle = "#5C4738";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `600 ${Math.round(Math.min(22 * s, botPad * 0.44))}px 'Dancing Script', 'Aref Ruqaa', serif`;
      ctx.fillText(caption, 0, h / 2 - botPad * 0.48, iw);
    }
    if (showHeart) {
      drawHandHeart(ctx, w / 2 - pad - 18 * s, h / 2 - botPad * 0.44, 24 * s, null, "#3E2C20", 2.0 * s);
    }

    // Translucent masking / washi tape strip at top center
    if (tapeColor) {
      ctx.save();
      ctx.rotate(-0.04);
      ctx.fillStyle = tapeColor;
      ctx.fillRect(-w * 0.22, -h / 2 - 13 * s, w * 0.44, 26 * s);
      ctx.restore();
    }
    ctx.restore();
  }

  // Crisp Vector UPC Barcode Renderer (for Newspapers, Magazine Covers & Friendship Receipts!)
  function drawVectorBarcode(ctx, x, y, w, h, color = "#1A1714", label = "BUSHRA 2026", s = 1) {
    ctx.save();
    ctx.fillStyle = color;
    const pattern = [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 2, 3, 1, 2, 1, 1, 2];
    const totalUnits = pattern.reduce((a, b) => a + b, 0);
    const barAreaH = h - 22 * s;
    let curX = x;
    pattern.forEach((units, idx) => {
      const bw = (units / totalUnits) * w;
      if (idx % 2 === 0) ctx.fillRect(curX, y, Math.max(1.5, bw), barAreaH);
      curX += bw;
    });
    ctx.direction = "ltr";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${Math.round(14 * s)}px 'Special Elite', monospace`;
    ctx.fillText(label, x + w / 2, y + barAreaH + 13 * s, w);
    ctx.restore();
  }

  function drawPhotoPlaceholder(ctx, x, y, w, h, tpl, label = "أضف صورتك هنا") {
    const grad = ctx.createLinearGradient(x, y, x + w, y + h);
    grad.addColorStop(0, tpl.light ? "#EFE6D6" : "#1B2846");
    grad.addColorStop(1, tpl.light ? "#DFD0B7" : "#0D1529");
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);
    const icSz = Math.min(w, h) * 0.16;
    drawVectorIcon(ctx, "camera", x + w / 2, y + h * 0.43, icSz, tpl.accent);
    ctx.fillStyle = tpl.accent;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${Math.round(Math.min(w, h) * 0.058)}px 'Tajawal', sans-serif`;
    ctx.fillText(label, x + w / 2, y + h * 0.60, w * 0.85);
  }

  function ensureQrLoaded(data, onLoaded, customPayload = null) {
    // 1. User Uploaded Their Own QR Code Image (InstaPay, Shop, Wi-Fi, Maps...)
    if (data.qrMode === "upload" && data.qrCustomImg) return data.qrCustomImg;

    // 2. Determine Active Payload: Custom Link Mode vs Automatic Template Mode
    let qrPayload = "";
    if (data.qrMode === "link" && data.qrCustomData && data.qrCustomData.trim()) {
      qrPayload = data.qrCustomData.trim();
    } else {
      if (!data.showQr && !customPayload) return null;
      qrPayload = customPayload || (data.mapUrl ? data.mapUrl : `BUSHRA|${data.names || "VIP"}|${data.guestName || "GUEST"}|${data.date || ""}`);
    }
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=6&color=111827&bgcolor=ffffff&data=${encodeURIComponent(qrPayload)}`;
    if (qrImgCache.url === url && qrImgCache.img && qrImgCache.img.complete) return qrImgCache.img;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => { qrImgCache = { url, img }; if (onLoaded) onLoaded(); };
    img.src = url;
    return qrImgCache.img && qrImgCache.img.complete ? qrImgCache.img : null;
  }

  function hasPrintProAccess() {
    return isPrintProActiveNow();
  }

  function buildVCardPayload(data) {
    const fn = (data.names || "Bushra Studio").replace(/[\r\n]/g, " ");
    const title = (data.subtitle || "").replace(/[\r\n]/g, " ");
    const org = (data.venue || "").replace(/[\r\n]/g, " ");
    const tel = (data.rsvpPhone || data.shopPhone || "01130183152").replace(/[^\d+]/g, "");
    const url = data.mapUrl || (data.notes && data.notes.includes(".") ? `https://${data.notes.replace(/^https?:\/\//, "")}` : "https://bushra-invites.pages.dev");
    return `BEGIN:VCARD\nVERSION:3.0\nFN:${fn}\nTITLE:${title}\nORG:${org}\nTEL;TYPE=CELL:${tel}\nURL:${url}\nEND:VCARD`;
  }

  function drawDetailsRow(ctx, cx, y, boxW, s, tpl, foil, data, textColor, bodyFont = "Tajawal") {
    const formattedDate = formatArabicDate(data.date);
    const items = [
      { icon: "calendar", text: formattedDate || "التاريخ" },
      { icon: "clock", text: data.time || "الوقت" },
      { icon: "pin", text: data.venue || "المكان" }
    ];
    ctx.save();
    ctx.strokeStyle = foil;
    ctx.lineWidth = 1.6 * s;
    const h = 114 * s;
    ctx.fillStyle = tpl.light ? "rgba(158, 114, 34, 0.08)" : "rgba(255, 255, 255, 0.06)";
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
      drawVectorIcon(ctx, it.icon, ix, y - 24 * s, 26 * s, foil);
      ctx.fillStyle = textColor;
      ctx.font = `700 ${Math.round(20 * s)}px '${bodyFont}', 'Tajawal', sans-serif`;
      const lines = wrapText(ctx, it.text, colW - 18 * s).slice(0, 2);
      lines.forEach((ln, li) => ctx.fillText(ln, ix, y + (12 + li * 25) * s, colW - 14 * s));
    });
    ctx.restore();
  }

  // Measure exact fitted font size + real pixel Ascent/Descent so Arabic ascenders/diacritics NEVER overlap!
  function measureFittedMetrics(ctx, text, maxW, fontFamily, weight, idealPx, minPx = 18) {
    let px = Math.round(idealPx);
    ctx.font = `${weight} ${px}px '${fontFamily}', 'Tajawal', sans-serif`;
    while (px > minPx && ctx.measureText(text).width > maxW) {
      px -= 2;
      ctx.font = `${weight} ${px}px '${fontFamily}', 'Tajawal', sans-serif`;
    }
    const m = ctx.measureText(text);
    const tallScript = (fontFamily === "Gulzar" || fontFamily === "Vibes" || fontFamily === "Aref Ruqaa" || fontFamily === "Scheherazade New");
    const ascent = Math.max(m.actualBoundingBoxAscent || 0, px * (tallScript ? 0.72 : 0.56));
    const descent = Math.max(m.actualBoundingBoxDescent || 0, px * (tallScript ? 0.44 : 0.30));
    return { px, ascent, descent };
  }

  // Unified Preset-Aware Master Calligraphy Block (Real Bounding-Box Spacing + Exact Vertical Auto-Centering Inside Wedding Frames!)
  function drawUnifiedTypographyBlock(ctx, opts) {
    const {
      cx, startY, centerY = null, maxW, s, isWide, tpl, foil, data, textColor, subColor,
      compact = false, hideHeader = false, showOrnament = true, pushHit = null
    } = opts;
    const preset = TYPO_PRESETS[data.typoPreset] || TYPO_PRESETS["gulf-royal"];
    const fScale = (data.fontScale || 100) / 100;
    const sp = compact ? 0.92 : 1.04;

    // Pre-measure exact vertical span when centerY is provided so the block sits DEAD-CENTER inside the wedding frame (zero empty middle/bottom void!)
    const runPass = (originY, dryRun) => {
      let y = originY;
      const blockTopY = y;

      // 1. Calligraphic Crown Title ("دعوة زفاف" / "دعوة" in embossed Aref Ruqaa)
      if (preset.crownText) {
        const cm = measureFittedMetrics(ctx, preset.crownText, maxW * 0.76, "Aref Ruqaa", 700, (isWide ? 44 : 58) * s * fScale * sp, 26);
        if (!dryRun) drawEmbossedCalligraphy(ctx, preset.crownText, cx, y, maxW * 0.76, "Aref Ruqaa", 700, cm.px, 26, foil, tpl.light, !tpl.light);
        y += cm.descent + 24 * s * sp;
        if (preset.ornament === "crown-title") {
          if (!dryRun) drawDividerStyle(ctx, "baroque", cx, y, maxW * 0.28, s * 0.85, foil);
          y += 40 * s * sp;
        } else {
          y += 14 * s * sp;
        }
      }

      if (data.guestName) {
        if (!dryRun) {
          ctx.fillStyle = foil;
          drawFitText(ctx, `دعوة خاصة إلى: ${data.guestName}`, cx, y, maxW, preset.subFont, 700, 27 * s * fScale * sp, 16);
        }
        y += 44 * s * sp;
      }

      if (!hideHeader && data.header) {
        const topNarrowW = maxW * 0.86;
        const hLines = wrapText(ctx, data.header, topNarrowW).slice(0, 2);
        const hStartY = y;
        hLines.forEach((ln) => {
          const hm = measureFittedMetrics(ctx, ln, topNarrowW, preset.headerFont, 700, (isWide ? 27 : 34) * s * fScale * sp, 16);
          if (!dryRun) {
            ctx.fillStyle = foil;
            withFieldStyle(ctx, data, "header", () => drawFitText(ctx, ln, cx, y, topNarrowW, preset.headerFont, 700, hm.px, 16));
          }
          y += hm.descent + 26 * s * sp;
        });
        if (!dryRun && pushHit) pushHit("header", "العبارة الافتتاحية", cx, (hStartY + y) / 2 - 10 * s, topNarrowW, Math.max(44 * s, y - hStartY));
        y += 8 * s * sp;
      }

      if (data.subtitle) {
        const sm = measureFittedMetrics(ctx, data.subtitle, maxW * 0.90, preset.subFont, 600, (isWide ? 24 : 30) * s * fScale * sp, 16);
        if (!dryRun) {
          ctx.fillStyle = subColor;
          withFieldStyle(ctx, data, "subtitle", () => drawFitText(ctx, data.subtitle, cx, y, maxW * 0.90, preset.subFont, 600, sm.px, 16));
          if (pushHit) pushHit("subtitle", "مقدمة الدعوة", cx, y, maxW * 0.88, 44 * s);
        }
        y += sm.descent + 20 * s * sp;
      }

      // 2. Centerpiece Calligraphy Names (Real Pixel Ascent/Descent — NEVER collides with subtitle or divider!)
      if (data.names) {
        const kashidaParts = data.names.split(/\s*&\s*/).map((part) =>
          preset.kashida ? applyArabicKashida(part.trim(), preset.kashida) : part.trim()
        );
        const prettyNames = kashidaParts.join(preset.joiner || "  &  ");
        const rawIdeal = (isWide ? 70 : 102) * (preset.nameBoost || 1) * s * fScale * sp;
        const idealNamePx = Math.min(rawIdeal, (isWide ? 86 : 124) * s * fScale);
        const lines = wrapText(ctx, prettyNames, maxW * 0.96).slice(0, 2);
        const nameTop = y;
        lines.forEach((ln) => {
          const nm = measureFittedMetrics(ctx, ln, maxW * 0.96, preset.nameFont, preset.nameWeight || 400, idealNamePx, 36);
          y += nm.ascent + 14 * s * sp;
          if (!dryRun) {
            if (preset.emboss) {
              withFieldStyle(ctx, data, "names", () => drawEmbossedCalligraphy(ctx, ln, cx, y, maxW * 0.96, preset.nameFont, preset.nameWeight || 400, nm.px, 36, foil, tpl.light, data.typoPreset === "cinematic-dotted"));
            } else {
              ctx.save();
              ctx.shadowColor = tpl.accentSoft; ctx.shadowBlur = 14 * s;
              ctx.fillStyle = foil;
              withFieldStyle(ctx, data, "names", () => drawFitText(ctx, ln, cx, y, maxW * 0.96, preset.nameFont, preset.nameWeight || 700, nm.px, 36));
              ctx.restore();
            }
          }
          y += nm.descent + 20 * s * sp;
        });
        if (!dryRun && pushHit) pushHit("names", "الأسماء الرئيسية", cx, (nameTop + y) / 2, maxW * 0.94, Math.max(84 * s, y - nameTop));
      }

      // 3. Hand-Crafted Ornamental Bezier Divider
      if (!dryRun) drawDividerStyle(ctx, preset.divider, cx, y, maxW * 0.42, s, foil);
      y += 42 * s * sp;

      // 4. Poetic Invitation Message
      if (data.message) {
        const msgOv = (data.fieldStyles && data.fieldStyles.message) || null;
        const msgFont = (msgOv && msgOv.font && msgOv.font !== "auto") ? msgOv.font : preset.bodyFont;
        const msgPx = Math.round((isWide ? 23 : 29) * s * fScale * sp * ((msgOv && msgOv.sizeScale) || 1));
        ctx.font = `500 ${msgPx}px '${msgFont}', 'Tajawal', sans-serif`;
        const mLines = wrapText(ctx, data.message, maxW * 0.94).slice(0, compact ? 2 : 3);
        const mStart = y;
        mLines.forEach((ln) => {
          if (!dryRun) {
            ctx.fillStyle = (msgOv && msgOv.color) ? msgOv.color : textColor;
            ctx.fillText(ln, cx, y, maxW * 0.94);
          }
          y += (isWide ? 36 : 44) * s * sp;
        });
        if (!dryRun && pushHit) pushHit("message", "نص الدعوة", cx, (mStart + y) / 2 - 14 * s, maxW * 0.92, Math.max(54 * s, y - mStart));
        y += (isWide ? 32 : 46) * s * sp;
      }

      // 5. Reference-Matched Designer Details Block
      const detStart = y;
      const detH = dryRun
        ? (preset.detailsMode === "editorial-hearts" ? 270 * s * sp : 112 * s * sp)
        : drawDesignerDetails(ctx, preset.detailsMode, cx, y, maxW, s * sp, tpl, foil, data, textColor, subColor, preset.bodyFont);
      if (!dryRun && pushHit) pushHit("venue", "المكان والتفاصيل", cx, detStart + detH * 0.35, maxW * 0.94, Math.max(88 * s, detH));
      y += detH + 24 * s * sp;

      // 6. Host / Notes
      if (data.host && !compact) {
        if (!dryRun) {
          ctx.fillStyle = subColor;
          withFieldStyle(ctx, data, "host", () => drawFitText(ctx, data.host, cx, y, maxW, preset.subFont, 600, 25 * s * fScale * sp, 15));
          if (pushHit) pushHit("host", "الداعي / العائلة", cx, y, maxW * 0.85, 38 * s);
        }
        y += 36 * s * sp;
      }
      if (data.notes) {
        if (!dryRun) {
          ctx.fillStyle = foil;
          withFieldStyle(ctx, data, "notes", () => drawFitText(ctx, data.notes, cx, y, maxW, preset.bodyFont, 600, 22 * s * fScale * sp, 14));
          if (pushHit) pushHit("notes", "ملاحظات الحفل", cx, y, maxW * 0.85, 36 * s);
        }
        y += 34 * s * sp;
      }

      // 7. Sweeping Calligraphic Closing Footer
      if (preset.closingText && !compact) {
        y += 8 * s * sp;
        if (!dryRun) drawEmbossedCalligraphy(ctx, preset.closingText, cx, y, maxW * 0.88, "Aref Ruqaa", 700, 35 * s * fScale * sp, 20, foil, tpl.light, false);
        y += 30 * s * sp;
      }

      // 8. Tightly Fitted Frame Ornament
      if (!dryRun && showOrnament) {
        const actualBoxH = Math.max(260 * s, y - blockTopY + 14 * s);
        drawPresetFrameOrnament(ctx, preset.ornament, cx, blockTopY, maxW, actualBoxH, s, foil);
      }
      return y - blockTopY;
    };

    let finalStartY = startY;
    if (centerY !== null && !isWide) {
      const measuredH = runPass(startY, true);
      const minSafeTop = startY * 0.86;
      const centeredTop = centerY - measuredH / 2 + 24 * s;
      finalStartY = Math.max(minSafeTop, centeredTop);
    }
    runPass(finalStartY, false);
  }

  // ---------- Master Multi-Layout Canvas Renderer ----------
  function renderInvitation(canvas, data, animProgress = 1, timeMs = 0) {
    const ratioDim = RATIOS[data.ratio] || RATIOS["9:16"];
    const targetW = (data._fullPrintRes && ratioDim.expW) ? ratioDim.expW : ratioDim.w;
    const targetH = (data._fullPrintRes && ratioDim.expH) ? ratioDim.expH : ratioDim.h;
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW; canvas.height = targetH;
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
      // Preserve all 4 corners & borders cleanly on framed A4 certificates and 90x50 business cards!
      if (tpl.layout === "certificate-a4" || tpl.layout === "business-card") {
        ctx.drawImage(artImg, 0, 0, w, h);
      } else {
        drawCoverImage(ctx, artImg, 0, 0, w, h);
      }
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

    // Resolve active layout — works on ANY template when user picks a 1-click photo placement style!
    const activeLayout = (data.photoLayout && data.photoLayout !== "auto") ? data.photoLayout : tpl.layout;
    const trackHits = (canvas === $("invite-canvas") && !data._forExport);
    if (trackHits) {
      canvasHitRegions = [];
      activeFreeTextDeleteBtn = null;
    }
    const pushHit = (key, label, cxPos, cyPos, bw, bh, align = "center") => {
      if (!trackHits) return;
      const rx = align === "right" ? (cxPos - bw) : (align === "left" ? cxPos : (cxPos - bw / 2));
      canvasHitRegions.push({ type: "field", key, label, x: rx, y: cyPos - bh / 2, w: bw, h: bh });
    };

    // ===== LAYOUT 0A: GROOM LUXURY SIDE SPLIT (Exact Match to Reference Image 3 "حميد"!) =====
    if (activeLayout === "groom-side-split") {
      // Velvet espresso / charcoal luxury base
      const darkBase = tpl.light ? "#211913" : tpl.bg[0];
      const darkEdge = tpl.light ? "#16100B" : tpl.bg[2];
      const baseG = ctx.createLinearGradient(0, 0, w, h);
      baseG.addColorStop(0, darkEdge); baseG.addColorStop(1, darkBase);
      ctx.fillStyle = baseG;
      ctx.fillRect(0, 0, w, h);

      // Right 56% portrait photo with seamless horizontal feather fade into velvet left half
      const px = w * 0.44, pw = w * 0.56;
      if (data.subjectImage) {
        drawCoverImage(ctx, data.subjectImage, px, 0, pw, h, data.photoZoom, data.photoOffsetY);
      } else {
        drawPhotoPlaceholder(ctx, px, 0, pw, h, { light: false, accent: "#EBC872" }, "أضف صورة العريس هنا");
      }
      const feather = ctx.createLinearGradient(w * 0.38, 0, w * 0.64, 0);
      feather.addColorStop(0, darkEdge);
      feather.addColorStop(0.45, darkEdge);
      feather.addColorStop(1, "rgba(22,16,11,0)");
      ctx.fillStyle = feather;
      ctx.fillRect(0, 0, w * 0.68, h);

      // Left luxury vertical calligraphy column (honors ALL 8 typography presets!)
      drawUnifiedTypographyBlock(ctx, {
        cx: w * 0.27, startY: h * 0.16, maxW: w * 0.44, s: s * 0.88, isWide: false,
        tpl: { ...tpl, light: false }, foil: makeFoilGradient(ctx, 0, 0, w * 0.5, h, { foil: ["#FFF2C6", "#DFB75A", "#A87822"] }),
        data, textColor: "#FAF7EE", subColor: "#D6CBB8",
        compact: false, hideHeader: true, showOrnament: false
      });
    }

    // ===== LAYOUT 0B: BLURRED PHOTO BACKDROP + CRISP TOP MINI ARCH (Exact Match to Image 14 "سميرة"!) =====
    else if (activeLayout === "blurred-mini-arch") {
      ctx.save();
      if (data.subjectImage) {
        ctx.filter = "blur(18px) brightness(0.40)";
        drawCoverImage(ctx, data.subjectImage, -40, -40, w + 80, h + 80, 115, 0);
        ctx.filter = "none";
      } else {
        const darkBg = ctx.createLinearGradient(0, 0, 0, h);
        darkBg.addColorStop(0, "#1D2A38"); darkBg.addColorStop(1, "#0B131D");
        ctx.fillStyle = darkBg;
        ctx.fillRect(0, 0, w, h);
      }
      ctx.restore();

      // Clean architectural white frame
      const pad = 64 * s;
      ctx.save();
      ctx.strokeStyle = "rgba(255,255,255,0.92)";
      ctx.lineWidth = 4 * s;
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
      ctx.restore();

      // Top title above mini arch (Matches "دعوة حفل تخرج"!)
      ctx.fillStyle = "#FFFFFF";
      drawFitText(ctx, data.subtitle || "دعوة خاصة", w / 2, h * 0.11, w * 0.72, "Readex Pro", 700, 44 * s, 22);

      // Crisp sharp mini arch photo window in top-center
      const aw = 285 * s, ah = 345 * s, ax = w / 2 - aw / 2, ay = h * 0.16;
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
      else drawPhotoPlaceholder(ctx, ax, ay, aw, ah, { light: false, accent: "#F5DE97" }, "أضف صورتك هنا");
      ctx.restore();
      ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 4 * s; ctx.stroke();
      ctx.restore();

      drawUnifiedTypographyBlock(ctx, {
        cx: w / 2, startY: h * 0.42, maxW: w * 0.76, s, isWide,
        tpl: { ...tpl, light: false }, foil: "#FFFFFF", data: { ...data, subtitle: "" },
        textColor: "#FFFFFF", subColor: "#DCE4F5",
        compact: true, hideHeader: true, showOrnament: false
      });
    }

    // ===== LAYOUT 1: CINEMATIC FULL-BLEED PHOTO + DOTTED FRAME (Exact Match to Image 7 "حفل زواجي"!) =====
    else if (activeLayout === "cinematic-photo") {
      const photoH = h * 0.66;
      if (data.subjectImage) {
        drawCoverImage(ctx, data.subjectImage, 0, 0, w, photoH, data.photoZoom, data.photoOffsetY);
      } else {
        drawPhotoPlaceholder(ctx, 0, 0, w, photoH, { light: false, accent: "#EBC872" }, "أضف صورة العريس / صاحب المناسبة");
      }
      const darkBase = "#0C0907";
      const vig = ctx.createLinearGradient(0, photoH * 0.28, 0, photoH + 60 * s);
      vig.addColorStop(0, "rgba(12,9,7,0)");
      vig.addColorStop(0.68, "rgba(12,9,7,0.88)");
      vig.addColorStop(1, darkBase);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      // Full thin dotted luxury frame wrapping lower 62% (Matches Image 7!)
      const pad = 52 * s;
      ctx.save();
      ctx.strokeStyle = "rgba(255, 240, 200, 0.75)";
      ctx.lineWidth = 2.4 * s;
      ctx.setLineDash([7 * s, 7 * s]);
      ctx.beginPath();
      ctx.roundRect(pad, h * 0.36, w - pad * 2, h * 0.59, 44 * s);
      ctx.stroke();
      ctx.restore();

      drawUnifiedTypographyBlock(ctx, {
        cx: w / 2, startY: h * 0.42, maxW: w * 0.78, s, isWide,
        tpl: { ...tpl, light: false }, foil: makeFoilGradient(ctx, 0, h * 0.35, w, h, { foil: ["#FFF2C6", "#E5BE66", "#BD8D32"] }),
        data, textColor: "#FAF7EE", subColor: "#DCD3BF",
        compact: false, hideHeader: true, showOrnament: false
      });
    }

    // ===== LAYOUT 2: TOP PHOTO + RISING ARCH CARD (Matches "أحمد & هبة" Reference!) =====
    else if (activeLayout === "couple-arch") {
      const topH = h * 0.44;
      if (data.subjectImage) drawCoverImage(ctx, data.subjectImage, 0, 0, w, topH, data.photoZoom, data.photoOffsetY);
      else drawPhotoPlaceholder(ctx, 0, 0, w, topH, tpl, "أضف صورة العروسين هنا");

      const archY = h * 0.28;
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.22)"; ctx.shadowBlur = 30 * s;
      ctx.fillStyle = tpl.light ? tpl.bg[0] : "#0C152B";
      ctx.strokeStyle = foil; ctx.lineWidth = 3.2 * s;
      ctx.beginPath();
      ctx.moveTo(42 * s, h - 42 * s);
      ctx.lineTo(42 * s, archY + 250 * s);
      ctx.quadraticCurveTo(42 * s, archY, w / 2, archY);
      ctx.quadraticCurveTo(w - 42 * s, archY, w - 42 * s, archY + 250 * s);
      ctx.lineTo(w - 42 * s, h - 42 * s);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.stroke();
      ctx.lineWidth = 1.2 * s;
      ctx.beginPath();
      ctx.moveTo(58 * s, h - 58 * s);
      ctx.lineTo(58 * s, archY + 254 * s);
      ctx.quadraticCurveTo(58 * s, archY + 18 * s, w / 2, archY + 18 * s);
      ctx.quadraticCurveTo(w - 58 * s, archY + 18 * s, w - 58 * s, archY + 254 * s);
      ctx.lineTo(w - 58 * s, h - 58 * s);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      drawUnifiedTypographyBlock(ctx, {
        cx: w / 2, startY: archY + 108 * s, maxW: w * 0.76, s, isWide,
        tpl, foil, data, textColor, subColor,
        compact: false, hideHeader: true, showOrnament: false
      });
    }

    // ===== LAYOUT 3: MANDALA SPLIT (Calibrated Left Safe Box + All 8 Presets!) =====
    else if (activeLayout === "mandala-split") {
      drawUnifiedTypographyBlock(ctx, {
        cx: w * 0.34, startY: h * 0.14, maxW: w * 0.56, s: s * 0.92, isWide,
        tpl, foil, data, textColor, subColor,
        compact: false, hideHeader: false, showOrnament: true
      });
    }

    // ===== LAYOUT 5: EDITORIAL SIDE POLAROID + RIGHT TYPOGRAPHY COLUMN (Exact Match to Image 5 "عائشة"!) =====
    else if (activeLayout === "polaroid-collage" || activeLayout === "photo-arch-split") {
      // Soft translucent editorial veil over busy floral edges so right-column text stays razor-sharp!
      ctx.save();
      ctx.fillStyle = tpl.light ? "rgba(252, 248, 242, 0.78)" : "rgba(8, 14, 32, 0.72)";
      ctx.fillRect(0, 0, w, h);
      ctx.restore();

      // Left tilted white Polaroid frame with shadow & washi tape
      const pw = w * 0.43, ph = pw * 1.22;
      const px = w * 0.26, py = h * 0.40;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-0.065);
      ctx.shadowColor = "rgba(0,0,0,0.26)";
      ctx.shadowBlur = 32 * s;
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(-pw / 2, -ph / 2, pw, ph);
      ctx.shadowBlur = 0;
      const pad = 18 * s;
      const imgH = ph - pad * 3.8;
      ctx.save();
      ctx.beginPath(); ctx.rect(-pw / 2 + pad, -ph / 2 + pad, pw - pad * 2, imgH); ctx.clip();
      if (data.subjectImage) drawCoverImage(ctx, data.subjectImage, -pw / 2 + pad, -ph / 2 + pad, pw - pad * 2, imgH, data.photoZoom, data.photoOffsetY);
      else drawPhotoPlaceholder(ctx, -pw / 2 + pad, -ph / 2 + pad, pw - pad * 2, imgH, tpl, "أضف صورتك هنا");
      ctx.restore();
      ctx.fillStyle = "rgba(232, 200, 114, 0.55)";
      ctx.fillRect(-58 * s, -ph / 2 - 14 * s, 116 * s, 28 * s);
      ctx.restore();

      // Right full-height editorial typography column (honors ALL 8 presets!)
      if (data.occasion === "graduation") {
        drawVectorIcon(ctx, "gradcap", w * 0.74, h * 0.14, 64 * s, foil);
      }
      drawUnifiedTypographyBlock(ctx, {
        cx: w * 0.74, startY: h * 0.22, maxW: w * 0.44, s: s * 0.84, isWide: false,
        tpl, foil, data, textColor, subColor,
        compact: false, hideHeader: true, showOrnament: false
      });
    }

    // ===== LAYOUT 7: CIRCULAR PORTRAIT WITH CALLIGRAPHY CROWN (Exact Match to Image 9 "نورت الدنيا"!) =====
    else if (activeLayout === "baby-wreath") {
      const isMagnoliaArt = tpl.artSrc === "./assets/tpl-pink-magnolia-ring.jpg";
      const cx = w / 2, cy = isMagnoliaArt ? h * 0.495 : h * 0.33, r = (isMagnoliaArt ? 286 : 230) * s;

      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 22 * s;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
      if (data.subjectImage) drawCoverImage(ctx, data.subjectImage, cx - r, cy - r, r * 2, r * 2, data.photoZoom, data.photoOffsetY);
      else drawPhotoPlaceholder(ctx, cx - r, cy - r, r * 2, r * 2, tpl, "أضف صورة صاحب المناسبة");
      ctx.restore();

      // Crisp pearl/gold frame rings
      ctx.save();
      ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = (isMagnoliaArt ? 7 : 8) * s;
      ctx.beginPath(); ctx.arc(cx, cy, r + 3 * s, 0, Math.PI * 2); ctx.stroke();
      if (!isMagnoliaArt) {
        ctx.strokeStyle = foil; ctx.lineWidth = 2.6 * s;
        ctx.beginPath(); ctx.arc(cx, cy, r + 18 * s, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();

      const topTag = data.occasion === "newborn" ? "نوّرت الدنيا" : (data.subtitle || "دعوة خاصة");
      drawEmbossedCalligraphy(ctx, topTag, cx, isMagnoliaArt ? h * 0.14 : cy - r - 56 * s, w * 0.76, "Aref Ruqaa", 700, (isMagnoliaArt ? 76 : 58) * s, 26, foil, tpl.light, false);

      if (isMagnoliaArt) {
        const subLine = data.occasion === "newborn" ? `بقدوم ${data.names}` : data.names;
        drawEmbossedCalligraphy(ctx, subLine, cx, h * 0.81, w * 0.82, "Gulzar", 400, 74 * s, 30, foil, tpl.light, false);
        ctx.fillStyle = textColor;
        drawFitText(ctx, data.message || "", cx, h * 0.88, w * 0.80, "IBM Plex Sans Arabic", 600, 26 * s, 15);
        ctx.fillStyle = subColor;
        drawFitText(ctx, `${formatArabicDate(data.date)}`, cx, h * 0.92, w * 0.72, "IBM Plex Sans Arabic", 700, 23 * s, 14);
      } else {
        drawUnifiedTypographyBlock(ctx, {
          cx: w / 2, startY: h * 0.56, maxW: w * 0.78, s, isWide,
          tpl, foil, data: { ...data, subtitle: data.occasion === "newborn" ? "بقدوم صغيرنا الغالي" : data.subtitle },
          textColor, subColor,
          compact: true, hideHeader: true, showOrnament: false
        });
      }
    }

    // ===== PHASE 1 LAYOUT A: SAVE THE DATE + LIVE AUTOMATIC MONTHLY CALENDAR =====
    else if (activeLayout === "save-the-date-calendar") {
      // Background: user's uploaded photo OR our romantic rings artwork
      const heroPhoto = (data.subjectImages && data.subjectImages[0]) || data.subjectImage;
      if (heroPhoto) {
        drawCoverImage(ctx, heroPhoto, 0, 0, w, h, data.photoZoom, data.photoOffsetY);
      }
      // Subtle cinematic vignette top & bottom so gold/white typography & calendar are razor-sharp
      const scrim = ctx.createLinearGradient(0, 0, 0, h);
      scrim.addColorStop(0, "rgba(10, 8, 6, 0.68)");
      scrim.addColorStop(0.36, "rgba(10, 8, 6, 0.24)");
      scrim.addColorStop(0.56, "rgba(10, 8, 6, 0.42)");
      scrim.addColorStop(1, "rgba(10, 8, 6, 0.84)");
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, w, h);

      const goldFoil = makeFoilGradient(ctx, 0, 0, w, h * 0.4, { foil: ["#FFF4CC", "#E8C76E", "#C89D3C"] });
      const parsedDate = data.date ? new Date(data.date + "T12:00:00") : new Date();
      const monthEn = !isNaN(parsedDate.getTime())
        ? new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(parsedDate)
        : "February 2026";
      const monthAr = !isNaN(parsedDate.getTime())
        ? new Intl.DateTimeFormat("ar-EG", { month: "long", year: "numeric" }).format(parsedDate)
        : "فبراير 2026";
      const useLatin = isMostlyLatin(data.names);

      ctx.fillStyle = "#F5E6B8";
      ctx.save();
      ctx.direction = "ltr";
      drawFitText(ctx, "Save The Date", w / 2, h * 0.105, w * 0.72, "Playfair Display", 600, 44 * s, 22);
      ctx.restore();

      // Main Couple Names
      if (useLatin) {
        ctx.save();
        ctx.direction = "ltr";
        drawEmbossedCalligraphy(ctx, data.names || "Ahmed & Aml", w / 2, h * 0.195, w * 0.86, "Dancing Script", 700, 120 * s, 44, goldFoil, false, true);
        ctx.restore();
      } else {
        drawEmbossedCalligraphy(ctx, data.names || "أحمد و سارة", w / 2, h * 0.195, w * 0.84, "Gulzar", 400, 112 * s, 42, goldFoil, false, true);
      }

      // Month & Year Header
      ctx.fillStyle = "#F7E7B8";
      ctx.save();
      ctx.direction = useLatin ? "ltr" : "rtl";
      drawFitText(ctx, useLatin ? monthEn : `${monthAr}  •  ${monthEn}`, w / 2, h * 0.285, w * 0.82, useLatin ? "Playfair Display" : "Tajawal", 700, (useLatin ? 56 : 42) * s, 22);
      ctx.restore();

      // Live Automatic Monthly Calendar Grid (Mathematically exact for state.date!)
      const calH = drawRealMonthlyCalendar(ctx, {
        isoDate: data.date,
        cx: w / 2,
        topY: h * 0.56,
        width: w * (isWide ? 0.52 : 0.78),
        s: s * (isWide ? 0.74 : 1),
        textColor: "#FFFFFF",
        accentColor: "#F9E6A2",
        markStyle: "circle",
        startSat: true,
        compact: isWide
      });

      // Venue & Time Footer below calendar
      const footY = Math.min(h * 0.875, h * 0.56 + calH + 34 * s);
      ctx.fillStyle = "#FFFFFF";
      drawFitText(ctx, data.venue || "قاعة الماسة — القاهرة الجديدة", w / 2, footY, w * 0.84, "Tajawal", 700, 32 * s, 18);
      if (data.time) {
        ctx.fillStyle = "#F5E6B8";
        drawFitText(ctx, data.time, w / 2, footY + 46 * s, w * 0.76, "Tajawal", 700, 28 * s, 16);
      }
    }

    // ===== PHASE 1 LAYOUT B: KATB KETAB SPLIT + LIVE HEART CALENDAR (Matches Reference Image 6!) =====
    else if (activeLayout === "katb-calendar-split") {
      ctx.save();
      ctx.fillStyle = "rgba(248, 241, 228, 0.88)";
      ctx.fillRect(0, 0, w, h);
      // Sweeping golden organic contour ribbons behind portrait
      ctx.strokeStyle = "rgba(176, 130, 62, 0.34)";
      ctx.lineWidth = 2.4 * s;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.ellipse(w / 2, h * 0.57, w * (0.37 + i * 0.03), h * (0.24 + i * 0.015), (i - 1) * 0.14, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      const parts = parseDateParts(data.date);
      const darkBrown = "#3B2814";

      // Top-Left: "Save the date" + Live Mini Calendar with Vector Heart on Exact Day!
      ctx.save();
      ctx.direction = "ltr";
      ctx.fillStyle = darkBrown;
      drawFitText(ctx, "Save the date", w * 0.27, h * 0.085, w * 0.42, "Playfair Display", 600, 38 * s, 20);
      ctx.restore();

      const miniCalH = drawRealMonthlyCalendar(ctx, {
        isoDate: data.date,
        cx: w * 0.27,
        topY: h * 0.125,
        width: w * 0.40,
        s: s * 0.84,
        textColor: darkBrown,
        accentColor: "#6B421A",
        markStyle: "heart",
        startSat: false,
        compact: true
      });
      ctx.save();
      ctx.direction = "ltr";
      ctx.fillStyle = darkBrown;
      drawFitText(ctx, `${parts.day}.${parts.monthNum}.${parts.year}`, w * 0.27, h * 0.125 + miniCalH + 14 * s, w * 0.40, "Playfair Display", 700, 30 * s, 16);
      ctx.restore();

      // Center vertical divider line between calendar & headline
      ctx.save();
      ctx.strokeStyle = darkBrown;
      ctx.lineWidth = 3.2 * s;
      ctx.beginPath();
      ctx.moveTo(w * 0.50, h * 0.10);
      ctx.lineTo(w * 0.50, h * 0.255);
      ctx.stroke();
      ctx.restore();

      // Top-Right: Headline ("Welcome to our Katb Ketab" / subtitle)
      const headline = isMostlyLatin(data.subtitle) ? data.subtitle : "Welcome to our Katb Ketab & Henna";
      ctx.save();
      ctx.direction = "ltr";
      ctx.fillStyle = darkBrown;
      ctx.font = `700 ${Math.round(52 * s)}px 'Playfair Display', serif`;
      wrapText(ctx, headline, w * 0.40).slice(0, 4).forEach((ln, idx) => {
        ctx.fillText(ln, w * 0.74, h * 0.125 + idx * 58 * s, w * 0.42);
      });
      ctx.restore();

      // Couple Names with Gold "&" Medallion (Split ONLY on &, ♥, or standalone word "و" — NEVER inside names like يوسف/محمود!)
      const splitNames = (data.names || "رانيا & محمد").split(/\s*(?:&|♥)\s*|\s+و\s+/);
      if (splitNames.length >= 2) {
        const n1 = splitNames[0].trim(), n2 = splitNames[1].trim();
        ctx.fillStyle = darkBrown;
        drawFitText(ctx, n1, w * 0.67, h * 0.355, w * 0.30, "Aref Ruqaa", 700, 74 * s, 32);
        drawFitText(ctx, n2, w * 0.33, h * 0.355, w * 0.30, "Aref Ruqaa", 700, 74 * s, 32);
        ctx.save();
        ctx.fillStyle = "#B08D57";
        ctx.beginPath(); ctx.arc(w / 2, h * 0.355, 32 * s, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#FAF5EB";
        ctx.font = `700 ${Math.round(36 * s)}px 'Playfair Display', serif`;
        ctx.fillText("&", w / 2, h * 0.357);
        ctx.restore();
      } else {
        ctx.fillStyle = darkBrown;
        drawFitText(ctx, data.names || "رانيا & محمد", w / 2, h * 0.355, w * 0.78, "Aref Ruqaa", 700, 78 * s, 34);
      }

      // Soft Portrait Arch Photo Center (generous bottom clearance above VIP badge & watermark)
      const pw = w * 0.62, ph = h * 0.335, px = w / 2 - pw / 2, py = h * 0.405;
      const heroPhoto = (data.subjectImages && data.subjectImages[0]) || data.subjectImage;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(px, py, pw, ph, [pw * 0.45, pw * 0.45, 22 * s, 22 * s]);
      ctx.save();
      ctx.clip();
      if (heroPhoto) drawCoverImage(ctx, heroPhoto, px, py, pw, ph, data.photoZoom, data.photoOffsetY);
      else drawPhotoPlaceholder(ctx, px, py, pw, ph, tpl, "أضف صورة العروسين هنا");
      ctx.restore();
      ctx.strokeStyle = "rgba(176, 130, 62, 0.55)"; ctx.lineWidth = 3 * s; ctx.stroke();
      ctx.restore();

      // Arabic Invitation Message
      ctx.fillStyle = darkBrown;
      ctx.font = `600 ${Math.round(28 * s)}px 'Tajawal', sans-serif`;
      wrapText(ctx, data.message || "ندعوكم لحضور حفل كتب الكتاب بمشيئة الله تعالى", w * 0.80).slice(0, 2).forEach((ln, idx) => {
        ctx.fillText(ln, w / 2, h * 0.775 + idx * 38 * s, w * 0.82);
      });

      // Crisp 3-Column Vector Icon Footer (Date | Venue | Time) — cleanly above bottom badges
      const fy = h * 0.865;
      const cols = [
        { ic: "calendar", val: `${parts.day} | ${parts.monthNum} | ${parts.year}` },
        { ic: "pin", val: data.venue || "القاعة" },
        { ic: "clock", val: data.time || "الساعة 5:00 مساءً" }
      ];
      cols.forEach((c, idx) => {
        const cxCol = w * (0.80 - idx * 0.30);
        drawVectorIcon(ctx, c.ic, cxCol, fy - 24 * s, 34 * s, darkBrown);
        ctx.fillStyle = darkBrown;
        drawFitText(ctx, c.val, cxCol, fy + 22 * s, w * 0.27, "Tajawal", 700, 23 * s, 14);
        if (idx < 2) {
          ctx.strokeStyle = darkBrown; ctx.lineWidth = 1.6 * s;
          ctx.beginPath(); ctx.moveTo(cxCol - w * 0.15, fy - 34 * s); ctx.lineTo(cxCol - w * 0.15, fy + 34 * s); ctx.stroke();
        }
      });
    }

    // ===== PHASE 1 LAYOUT C: BURGUNDY LACE ENGAGEMENT (Matches Reference Image 2!) =====
    else if (activeLayout === "bilingual-lace") {
      const burgundy = "#6B121F";
      const darkInk = "#261015";
      const parts = parseDateParts(data.date);
      const heroPhoto = (data.subjectImages && data.subjectImages[0]) || data.subjectImage;

      // Top English/Arabic Engagement Header inside the cream lace interior (clean margin below crimson bow)
      ctx.fillStyle = darkInk;
      const topTitle = isMostlyLatin(data.subtitle) ? data.subtitle.toUpperCase() : "WELCOME TO OUR ENGAGEMENT";
      ctx.save();
      ctx.direction = "ltr";
      ctx.font = `600 ${Math.round(40 * s)}px 'Playfair Display', serif`;
      wrapText(ctx, topTitle, w * 0.62).slice(0, 2).forEach((ln, idx) => {
        ctx.fillText(ln, w / 2, h * 0.242 + idx * 48 * s, w * 0.62);
      });
      ctx.restore();

      // Split Couple Names around Painted Burgundy Heart (ONLY splits on &, ♥, or standalone "و"!)
      const splitNames = (data.names || "يوسف & مريم").split(/\s*(?:&|♥)\s*|\s+و\s+/);
      drawHandHeart(ctx, w * 0.50, h * 0.355, 92 * s, burgundy, "#4A0A14", 2 * s);
      if (splitNames.length >= 2) {
        const useLat = isMostlyLatin(data.names);
        ctx.fillStyle = darkInk;
        drawFitText(ctx, splitNames[0].trim(), w * 0.31, h * 0.355, w * 0.25, useLat ? "Playfair Display" : "Aref Ruqaa", 700, 56 * s, 26);
        drawFitText(ctx, splitNames[1].trim(), w * 0.69, h * 0.370, w * 0.25, useLat ? "Playfair Display" : "Aref Ruqaa", 700, 56 * s, 26);
      } else {
        ctx.fillStyle = darkInk;
        drawFitText(ctx, data.names || "يوسف & مريم", w / 2, h * 0.41, w * 0.64, "Aref Ruqaa", 700, 62 * s, 28);
      }

      // Left Framed Portrait + Overlapping Burgundy Hearts
      const px = w * 0.16, py = h * 0.45, pw = w * 0.35, ph = h * 0.33;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(px, py, pw, ph, 18 * s);
      ctx.save();
      ctx.clip();
      if (heroPhoto) drawCoverImage(ctx, heroPhoto, px, py, pw, ph, data.photoZoom, data.photoOffsetY);
      else drawPhotoPlaceholder(ctx, px, py, pw, ph, tpl, "صورتكم هنا");
      ctx.restore();
      ctx.strokeStyle = "rgba(107, 18, 31, 0.28)"; ctx.lineWidth = 2.4 * s; ctx.stroke();
      ctx.restore();
      // Decorative overlapping burgundy hearts at bottom-left of portrait
      drawHandHeart(ctx, px + 36 * s, py + ph - 74 * s, 72 * s, burgundy, "#F5EAD6", 2 * s);
      drawHandHeart(ctx, px + 56 * s, py + ph - 12 * s, 88 * s, "#520C17", "#F5EAD6", 2 * s);

      // Right Column: Poetic Quote + Date + Pin & Venue
      const rx = w * 0.685, rMaxW = w * 0.31;
      ctx.fillStyle = darkInk;
      ctx.font = `600 ${Math.round(25 * s)}px 'Amiri', 'Tajawal', serif`;
      wrapText(ctx, data.message || "لقد وقعتُ في فخِّ عيناهُ ♡", rMaxW).slice(0, 3).forEach((ln, idx) => {
        ctx.fillText(ln, rx, h * 0.48 + idx * 36 * s, rMaxW);
      });

      ctx.save();
      ctx.direction = "ltr";
      ctx.fillStyle = darkInk;
      drawFitText(ctx, `${parts.day}.${parts.monthNum}.${parts.year}`, rx, h * 0.59, rMaxW, "Playfair Display", 700, 40 * s, 20);
      ctx.restore();

      drawVectorIcon(ctx, "pin", rx, h * 0.665, 42 * s, burgundy);
      ctx.fillStyle = darkInk;
      ctx.font = `700 ${Math.round(25 * s)}px 'Tajawal', sans-serif`;
      wrapText(ctx, data.venue || "Le Palace Wedding Hall", rMaxW).slice(0, 3).forEach((ln, idx) => {
        ctx.fillText(ln, rx, h * 0.715 + idx * 34 * s, rMaxW);
      });
    }

    // ===== PHASE 1 LAYOUT D: 4-PHOTO 35MM PHOTOBOOTH FILM STRIP (Matches Reference Image 3!) =====
    else if (activeLayout === "photobooth-strip") {
      const imgs = data.subjectImages || [data.subjectImage, null, null, null];
      const darkEspresso = "#2B1E16";
      const isBday = data.occasion === "birthday";

      // RIGHT SIDE: Authentic Matte-Black 35mm PhotoBooth Strip (4 Individual Frames!)
      const stripX = w * 0.535, stripY = h * 0.085, stripW = w * 0.375, stripH = h * 0.79;
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.28)"; ctx.shadowBlur = 24 * s; ctx.shadowOffsetY = 8 * s;
      ctx.fillStyle = "#171412";
      ctx.fillRect(stripX, stripY, stripW, stripH);
      ctx.restore();

      // Film strip header & micro-edge text
      ctx.save();
      ctx.direction = "ltr";
      ctx.fillStyle = "#E8DEC8";
      ctx.font = `700 ${Math.round(17 * s)}px 'Tajawal', sans-serif`;
      ctx.fillText("P H O T O   B O O T H", stripX + stripW * 0.42, stripY + 26 * s);
      ctx.restore();

      // 4 Photo Frames inside the film strip
      const framePadX = 32 * s;
      const frameW = stripW - framePadX * 2;
      const topOff = 48 * s;
      const botOff = 44 * s;
      const gap = 16 * s;
      const frameH = (stripH - topOff - botOff - gap * 3) / 4;
      const edgeLabels = ["HAPPY DAY", "GOOD TIMES", "BEST MEMORIES", "FOREVER"];

      for (let i = 0; i < 4; i++) {
        const fx = stripX + framePadX;
        const fy = stripY + topOff + i * (frameH + gap);
        ctx.save();
        ctx.beginPath(); ctx.rect(fx, fy, frameW, frameH); ctx.clip();
        if (imgs[i]) {
          drawCoverImage(ctx, imgs[i], fx, fy, frameW, frameH, data.photoZoom, data.photoOffsetY);
        } else {
          drawPhotoPlaceholder(ctx, fx, fy, frameW, frameH, { light: true, accent: "#6B523E" }, `صورة ${i + 1}`);
        }
        ctx.restore();
        // Authentic white 35mm triangle ticks on left & right black borders
        ctx.fillStyle = "rgba(255,255,255,0.68)";
        ctx.beginPath();
        ctx.moveTo(stripX + 12 * s, fy + frameH * 0.5);
        ctx.lineTo(stripX + 20 * s, fy + frameH * 0.5 - 6 * s);
        ctx.lineTo(stripX + 20 * s, fy + frameH * 0.5 + 6 * s);
        ctx.fill();
        ctx.save();
        ctx.translate(stripX + stripW - 14 * s, fy + frameH * 0.5);
        ctx.rotate(Math.PI / 2);
        ctx.fillStyle = "rgba(255,255,255,0.55)";
        ctx.font = `700 ${Math.round(11 * s)}px sans-serif`;
        ctx.fillText(edgeLabels[i], 0, 0);
        ctx.restore();
      }
      // Small heart at bottom center of film strip
      drawHandHeart(ctx, stripX + stripW / 2, stripY + stripH - 22 * s, 20 * s, "#FAF4E8");

      // Angled translucent masking tape holding top-right corner of film strip
      ctx.save();
      ctx.translate(stripX + stripW - 18 * s, stripY + 14 * s);
      ctx.rotate(0.45);
      ctx.fillStyle = "rgba(235, 224, 206, 0.78)";
      ctx.fillRect(-74 * s, -22 * s, 148 * s, 44 * s);
      ctx.restore();

      // LEFT EDITORIAL COLUMN (Above the Polaroid camera artwork at bottom-left!)
      const lcx = w * 0.305, lMaxW = w * 0.36;

      // Top Kraft Tape Tag
      ctx.save();
      ctx.translate(lcx, h * 0.145);
      ctx.rotate(-0.08);
      ctx.fillStyle = "#D4BA98";
      ctx.fillRect(-105 * s, -22 * s, 210 * s, 44 * s);
      ctx.fillStyle = darkEspresso;
      drawFitText(ctx, isBday ? "SMILE BIG ✦" : "BESTIES ✦", 0, 1 * s, 190 * s, "Playfair Display", 700, 22 * s, 14);
      ctx.restore();

      // Main Headline ("HAPPY Birthday" or Arabic Equivalent)
      ctx.fillStyle = darkEspresso;
      ctx.save();
      ctx.direction = "ltr";
      drawFitText(ctx, isBday ? "HAPPY" : "BEST", lcx, h * 0.22, lMaxW, "Playfair Display", 700, 62 * s, 30);
      ctx.fillStyle = "#5C3D28";
      drawFitText(ctx, isBday ? "Birthday" : "Memories", lcx, h * 0.285, lMaxW, "Dancing Script", 700, 90 * s, 38);
      ctx.restore();

      // Brushstroke Black Ribbon with User's Name
      ctx.save();
      ctx.fillStyle = "#1B1613";
      ctx.beginPath();
      ctx.roundRect(lcx - lMaxW * 0.48, h * 0.34, lMaxW * 0.96, 62 * s, 14 * s);
      ctx.fill();
      ctx.fillStyle = "#FAF5EC";
      drawFitText(ctx, data.names || (isBday ? "كل سنة وأنتِ طيبة" : "أغلى صحاب"), lcx, h * 0.34 + 32 * s, lMaxW * 0.88, "Tajawal", 800, 30 * s, 16);
      ctx.restore();

      // Torn-Edge White Note Card Clipped with Black Metal Binder Clip!
      const nw = w * 0.32, nh = h * 0.24, nx = lcx, ny = h * 0.55;
      ctx.save();
      ctx.translate(nx, ny);
      ctx.rotate(-0.045);
      ctx.shadowColor = "rgba(0,0,0,0.16)"; ctx.shadowBlur = 18 * s; ctx.shadowOffsetY = 6 * s;
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(-nw / 2, -nh / 2, nw, nh);
      ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;

      // Black binder clip at top center of note
      ctx.fillStyle = "#181513";
      ctx.fillRect(-26 * s, -nh / 2 - 12 * s, 52 * s, 26 * s);
      ctx.strokeStyle = "#3A3532"; ctx.lineWidth = 3 * s;
      ctx.beginPath(); ctx.arc(0, -nh / 2 - 22 * s, 16 * s, 0, Math.PI * 2); ctx.stroke();

      // Note text inside
      ctx.fillStyle = darkEspresso;
      ctx.font = `600 ${Math.round(23 * s)}px 'Tajawal', 'Playfair Display', sans-serif`;
      const noteLines = wrapText(ctx, data.message || "كل سنة وأنت بخير وسعادة وذكريات حلوة", nw - 34 * s).slice(0, 5);
      noteLines.forEach((ln, idx) => {
        ctx.fillText(ln, 0, -nh * 0.25 + idx * 35 * s, nw - 28 * s);
      });
      drawHandHeart(ctx, 0, nh * 0.34, 28 * s, null, darkEspresso, 2.2 * s);
      ctx.restore();
    }

    // ===== PHASE 1 LAYOUT E: TEDDY BEAR KRAFT BIRTHDAY FRAME (Matches Reference Image 7!) =====
    else if (activeLayout === "bday-teddy-frame") {
      const heroPhoto = (data.subjectImages && data.subjectImages[0]) || data.subjectImage;
      const espresso = "#3A2212";

      // Top "Happy BIRTHDAY" Script + Serif Header above the burlap inset
      ctx.save();
      ctx.fillStyle = "#FAF5EC";
      drawFitText(ctx, isMostlyLatin(data.subtitle) ? data.subtitle : "Happy", w / 2, h * 0.13, w * 0.68, "Dancing Script", 700, 82 * s, 34);
      ctx.fillStyle = espresso;
      ctx.strokeStyle = "rgba(255, 250, 240, 0.85)";
      ctx.lineWidth = 8 * s;
      ctx.lineJoin = "round";
      ctx.font = `800 ${Math.round(76 * s)}px 'Playfair Display', serif`;
      ctx.direction = "ltr";
      ctx.strokeText("BIRTHDAY", w / 2, h * 0.215);
      ctx.fillText("BIRTHDAY", w / 2, h * 0.215);
      ctx.restore();

      // Photo Inset calibrated neatly onto the center burlap rectangle of tpl-bday-teddy-kraft.jpg!
      const fx = w * 0.20, fy = h * 0.285, fw = w * 0.60, fh = h * 0.395;
      ctx.save();
      ctx.shadowColor = "rgba(30, 18, 8, 0.32)"; ctx.shadowBlur = 22 * s;
      ctx.fillStyle = "#FBF7F0";
      ctx.fillRect(fx - 12 * s, fy - 12 * s, fw + 24 * s, fh + 24 * s);
      ctx.shadowBlur = 0;
      ctx.beginPath(); ctx.rect(fx, fy, fw, fh); ctx.clip();
      if (heroPhoto) drawCoverImage(ctx, heroPhoto, fx, fy, fw, fh, data.photoZoom, data.photoOffsetY);
      else drawPhotoPlaceholder(ctx, fx, fy, fw, fh, { light: true, accent: "#5C3A21" }, "أضف صورتك هنا");
      ctx.restore();

      // Subtle Name & Wish Kraft Ribbon below photo (clear of teddy bottom-left & tulips bottom-right!)
      ctx.save();
      ctx.fillStyle = "rgba(58, 34, 18, 0.86)";
      ctx.beginPath(); ctx.roundRect(w * 0.20, h * 0.71, w * 0.60, 58 * s, 999); ctx.fill();
      ctx.fillStyle = "#FDF7EC";
      drawFitText(ctx, data.names || "عيد ميلاد سعيد", w / 2, h * 0.71 + 30 * s, w * 0.54, "Tajawal", 800, 30 * s, 16);
      ctx.restore();

      if (data.message) {
        ctx.fillStyle = espresso;
        ctx.font = `700 ${Math.round(23 * s)}px 'Tajawal', sans-serif`;
        wrapText(ctx, data.message, w * 0.54).slice(0, 2).forEach((ln, idx) => {
          ctx.fillText(ln, w / 2, h * 0.795 + idx * 32 * s, w * 0.54);
        });
      }
    }

    // ===== PHASE 1 LAYOUT F: 3-POLAROID & 4-POLAROID DARK COCOA SCRAPBOOK (Matches Images 4, 5, 8!) =====
    else if (activeLayout === "scrapbook-3polaroids" || activeLayout === "scrapbook-4polaroids") {
      const imgs = data.subjectImages || [data.subjectImage, null, null, null];
      const is4 = activeLayout === "scrapbook-4polaroids";
      const isBday = data.occasion === "birthday";

      // Top Glowing Cream Script / Arabic Headline (clear of teddy top-left!)
      const headline = isBday ? "happiest birthday!" : "favorite memories ♥";
      ctx.save();
      ctx.direction = "ltr";
      ctx.fillStyle = "#FCEBD2";
      ctx.shadowColor = "rgba(0,0,0,0.45)"; ctx.shadowBlur = 12 * s;
      drawFitText(ctx, headline, w * 0.58, h * 0.125, w * 0.62, "Dancing Script", 700, 74 * s, 32);
      ctx.restore();

      // Cream Ribbon Sub-Banner with User Names
      ctx.save();
      ctx.fillStyle = "#F5E9D6";
      ctx.beginPath(); ctx.roundRect(w * 0.30, h * 0.175, w * 0.54, 46 * s, 8 * s); ctx.fill();
      ctx.fillStyle = "#32241A";
      drawFitText(ctx, data.names || "أجمل الذكريات", w * 0.57, h * 0.175 + 24 * s, w * 0.50, "Tajawal", 800, 25 * s, 14);
      ctx.restore();

      if (!is4) {
        // 3 Tilted Polaroids + Kraft Wish Note Card
        drawPolaroidCard(ctx, { x: w * 0.64, y: h * 0.365, w: w * 0.45, h: h * 0.255, rot: 0.045, img: imgs[0], tpl, slotLabel: "صورة 1", s, caption: "memories ♥", zoom: data.photoZoom, offsetY: data.photoOffsetY });
        drawPolaroidCard(ctx, { x: w * 0.29, y: h * 0.585, w: w * 0.43, h: h * 0.245, rot: -0.055, img: imgs[1], tpl, slotLabel: "صورة 2", s, caption: "good times", zoom: data.photoZoom, offsetY: data.photoOffsetY });
        drawPolaroidCard(ctx, { x: w * 0.68, y: h * 0.755, w: w * 0.42, h: h * 0.235, rot: 0.035, img: imgs[2], tpl, slotLabel: "صورة 3", s, caption: "forever", zoom: data.photoZoom, offsetY: data.photoOffsetY });

        // Small Torn Kraft Wish Card on middle-left
        ctx.save();
        ctx.translate(w * 0.22, h * 0.36);
        ctx.rotate(-0.07);
        ctx.fillStyle = "#E8D5B8";
        ctx.shadowColor = "rgba(0,0,0,0.28)"; ctx.shadowBlur = 16 * s;
        ctx.fillRect(-w * 0.155, -h * 0.08, w * 0.31, h * 0.16);
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#3A2618";
        ctx.font = `700 ${Math.round(20 * s)}px 'Tajawal', sans-serif`;
        wrapText(ctx, data.message || "أجمل الذكريات مع أغلى الناس", w * 0.27).slice(0, 4).forEach((ln, idx) => {
          ctx.fillText(ln, 0, -h * 0.04 + idx * 30 * s, w * 0.28);
        });
        ctx.restore();
      } else {
        // 4 Staggered Polaroid Collage + Center Quote Pill!
        drawPolaroidCard(ctx, { x: w * 0.30, y: h * 0.355, w: w * 0.41, h: h * 0.225, rot: -0.05, img: imgs[0], tpl, slotLabel: "صورة 1", s, caption: "love", zoom: data.photoZoom, offsetY: data.photoOffsetY });
        drawPolaroidCard(ctx, { x: w * 0.71, y: h * 0.395, w: w * 0.41, h: h * 0.225, rot: 0.055, img: imgs[1], tpl, slotLabel: "صورة 2", s, caption: "smiles", zoom: data.photoZoom, offsetY: data.photoOffsetY });
        drawPolaroidCard(ctx, { x: w * 0.29, y: h * 0.655, w: w * 0.41, h: h * 0.225, rot: 0.04, img: imgs[2], tpl, slotLabel: "صورة 3", s, caption: "always", zoom: data.photoZoom, offsetY: data.photoOffsetY });
        drawPolaroidCard(ctx, { x: w * 0.71, y: h * 0.695, w: w * 0.41, h: h * 0.225, rot: -0.045, img: imgs[3], tpl, slotLabel: "صورة 4", s, caption: "forever", zoom: data.photoZoom, offsetY: data.photoOffsetY });

        // Floating Torn Kraft Quote Strip across bottom-center
        ctx.save();
        ctx.fillStyle = "rgba(245, 233, 214, 0.95)";
        ctx.shadowColor = "rgba(0,0,0,0.3)"; ctx.shadowBlur = 14 * s;
        ctx.beginPath(); ctx.roundRect(w * 0.14, h * 0.835, w * 0.72, 64 * s, 12 * s); ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#2E1E14";
        drawFitText(ctx, data.message || "أقرب إنسان لقلبي — ذكريات متتنسيش", w / 2, h * 0.835 + 33 * s, w * 0.66, "Tajawal", 700, 23 * s, 14);
        ctx.restore();
      }
    }

    // ===== PHASE 1 LAYOUT G: BEST FRIEND DICTIONARY CARD (Viral Friendship Scrapbook!) =====
    else if (activeLayout === "bestfriend-dictionary") {
      const heroPhoto = (data.subjectImages && data.subjectImages[0]) || data.subjectImage;

      // 1. Warm Kraft Paper Base + Layered Tilted Lined Vintage Notebook Sheet
      ctx.fillStyle = "#DFCEB6";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = ctx.createPattern(getPaperGrainCanvas(), "repeat");
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.translate(w * 0.52, h * 0.50);
      ctx.rotate(0.015);
      ctx.shadowColor = "rgba(40, 26, 12, 0.22)"; ctx.shadowBlur = 28 * s;
      ctx.fillStyle = "#FBF7EE";
      ctx.fillRect(-w * 0.43, -h * 0.44, w * 0.86, h * 0.88);
      ctx.shadowBlur = 0;
      // Subtle horizontal notebook rule lines
      ctx.strokeStyle = "rgba(165, 142, 114, 0.24)";
      ctx.lineWidth = 1.4 * s;
      for (let ly = -h * 0.38; ly < h * 0.42; ly += 42 * s) {
        ctx.beginPath(); ctx.moveTo(-w * 0.40, ly); ctx.lineTo(w * 0.40, ly); ctx.stroke();
      }
      ctx.restore();

      // 2. Delicate Painted Botanical Wildflower Vine Climbing Along Left Border
      ctx.save();
      ctx.strokeStyle = "#6B7C5E"; ctx.lineWidth = 3.2 * s;
      ctx.beginPath();
      ctx.moveTo(w * 0.08, h * 0.94);
      ctx.bezierCurveTo(w * 0.13, h * 0.72, w * 0.05, h * 0.46, w * 0.11, h * 0.12);
      ctx.stroke();
      for (let i = 0; i < 9; i++) {
        const t = i / 8;
        const vy = h * (0.16 + t * 0.74);
        const vx = w * 0.095 + Math.sin(t * Math.PI * 3) * 18 * s;
        ctx.fillStyle = "#7D916D";
        ctx.beginPath(); ctx.ellipse(vx + 16 * s, vy, 18 * s, 7 * s, 0.45, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(vx - 14 * s, vy + 10 * s, 16 * s, 6 * s, -0.5, 0, Math.PI * 2); ctx.fill();
        if (i % 2 === 0) {
          ctx.fillStyle = "#E8A6B2";
          for (let p = 0; p < 5; p++) {
            const ang = (p / 5) * Math.PI * 2;
            ctx.beginPath(); ctx.arc(vx + Math.cos(ang) * 10 * s, vy - 8 * s + Math.sin(ang) * 10 * s, 7.5 * s, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = "#F5D276";
          ctx.beginPath(); ctx.arc(vx, vy - 8 * s, 5 * s, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();

      // 3. Large Centered Polaroid Photo + Hand-Drawn Crimson Heart at Bottom-Right Corner!
      drawPolaroidCard(ctx, {
        x: w * 0.52, y: h * 0.33, w: w * 0.58, h: h * 0.36, rot: -0.025,
        img: heroPhoto, tpl, slotLabel: "أضف صورتكم سوا هنا", s,
        tapeColor: "rgba(218, 190, 148, 0.80)", caption: "", showHeart: false,
        zoom: data.photoZoom, offsetY: data.photoOffsetY
      });
      drawHandHeart(ctx, w * 0.77, h * 0.47, 108 * s, "#9E1F28", "#6B1018", 2.6 * s);

      // 4. Vintage Dictionary Typography Block below Polaroid
      const dx = w * 0.52, dMaxW = w * 0.72;
      ctx.fillStyle = "#231914";
      drawFitText(ctx, data.names || "Best Friend — أعز صديق", dx, h * 0.585, dMaxW, isMostlyLatin(data.names) ? "Special Elite" : "Aref Ruqaa", 700, 56 * s, 26);

      ctx.fillStyle = "#8C222B";
      drawFitText(ctx, "(اسم • noun)  —  /ˈbest ˌfrend/", dx, h * 0.635, dMaxW, "Special Elite", 400, 26 * s, 16);

      // Hairline Dictionary Divider
      ctx.strokeStyle = "rgba(35, 25, 20, 0.28)"; ctx.lineWidth = 1.8 * s;
      ctx.beginPath(); ctx.moveTo(dx - dMaxW * 0.42, h * 0.668); ctx.lineTo(dx + dMaxW * 0.42, h * 0.668); ctx.stroke();

      // Numbered Dictionary Definition Lines
      ctx.fillStyle = "#2E221B";
      ctx.font = `600 ${Math.round(28 * s)}px 'Tajawal', 'Special Elite', sans-serif`;
      const def1 = wrapText(ctx, `١. ${data.message || "الشخص اللي بيحول أي يوم عادي لذكرى متتنسيش"}`, dMaxW * 0.94).slice(0, 3);
      def1.forEach((ln, idx) => {
        ctx.fillText(ln, dx, h * 0.715 + idx * 42 * s, dMaxW);
      });

      if (data.host) {
        ctx.fillStyle = "#5C4738";
        drawFitText(ctx, `٢. ${data.host}`, dx, h * 0.845, dMaxW, "Tajawal", 700, 25 * s, 15);
      }
      if (data.notes) {
        ctx.fillStyle = "#8C222B";
        drawFitText(ctx, `✦ ${data.notes} ✦`, dx, h * 0.895, dMaxW, "Tajawal", 700, 23 * s, 14);
      }
    }

    // ===== CREATIVE ENGINE 1: VINTAGE TICKET TO HAPPINESS & VINYL SCRAPBOOK (3 PHOTOS!) =====
    else if (activeLayout === "vintage-ticket-collage") {
      const imgs = data.subjectImages || [data.subjectImage, null, null, null];
      const isBday = data.occasion === "birthday";
      const espresso = "#362316";

      // Top Script Headline + Kraft Ribbon with Names
      ctx.save();
      ctx.direction = "ltr";
      ctx.fillStyle = "#FAF5EC";
      ctx.strokeStyle = espresso;
      ctx.lineWidth = 10 * s;
      ctx.lineJoin = "round";
      ctx.font = `700 ${Math.round(86 * s)}px 'Dancing Script', serif`;
      const topScript = isBday ? "Happy Birthday" : "Best Memories";
      ctx.strokeText(topScript, w * 0.52, h * 0.115);
      ctx.fillStyle = espresso;
      ctx.fillText(topScript, w * 0.52, h * 0.115);
      ctx.restore();

      // Names Pill Badge
      ctx.save();
      ctx.fillStyle = "#4A3322";
      ctx.beginPath(); ctx.roundRect(w * 0.24, h * 0.165, w * 0.52, 52 * s, 999); ctx.fill();
      ctx.fillStyle = "#FAF2E4";
      drawFitText(ctx, data.names || "ذكريات لا تُنسى", w / 2, h * 0.165 + 27 * s, w * 0.46, "Tajawal", 800, 26 * s, 15);
      ctx.restore();

      // Perforated Vintage Kraft Ticket Stub ("TICKET TO HAPPINESS") on middle-left!
      const tx = w * 0.30, ty = h * 0.34, tw = w * 0.38, th = 112 * s;
      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(-0.045);
      ctx.shadowColor = "rgba(40, 24, 12, 0.22)"; ctx.shadowBlur = 16 * s;
      ctx.fillStyle = "#C9A982";
      ctx.beginPath();
      ctx.roundRect(-tw / 2, -th / 2, tw, th, 8 * s);
      ctx.fill();
      ctx.shadowBlur = 0;
      // Scalloped left & right ticket punch notches
      ctx.fillStyle = "#F4ECE0";
      ctx.beginPath();
      ctx.arc(-tw / 2, 0, 14 * s, 0, Math.PI * 2);
      ctx.arc(tw / 2, 0, 14 * s, 0, Math.PI * 2);
      ctx.fill();
      // Dashed inner border
      ctx.strokeStyle = espresso; ctx.lineWidth = 2 * s; ctx.setLineDash([6 * s, 5 * s]);
      ctx.strokeRect(-tw / 2 + 16 * s, -th / 2 + 12 * s, tw - 32 * s, th - 24 * s);
      ctx.setLineDash([]);
      ctx.direction = "ltr";
      ctx.fillStyle = espresso;
      drawFitText(ctx, isBday ? "TICKET TO" : "BESTIES", 0, -16 * s, tw - 48 * s, "Special Elite", 400, 22 * s, 13);
      drawFitText(ctx, isBday ? "HAPPINESS" : "FOREVER ★", 0, 18 * s, tw - 48 * s, "Special Elite", 400, 26 * s, 14);
      ctx.restore();

      // 3 Staggered Polaroid Frames (matching Pinterest vintage collage composition!)
      drawPolaroidCard(ctx, { x: w * 0.69, y: h * 0.37, w: w * 0.40, h: h * 0.25, rot: 0.03, img: imgs[0], tpl, slotLabel: "صورة 1", s, caption: "sweet", zoom: data.photoZoom, offsetY: data.photoOffsetY });
      drawPolaroidCard(ctx, { x: w * 0.31, y: h * 0.59, w: w * 0.40, h: h * 0.25, rot: -0.04, img: imgs[1], tpl, slotLabel: "صورة 2", s, caption: "moments", zoom: data.photoZoom, offsetY: data.photoOffsetY });
      drawPolaroidCard(ctx, { x: w * 0.65, y: h * 0.74, w: w * 0.39, h: h * 0.24, rot: 0.025, img: imgs[2], tpl, slotLabel: "صورة 3", s, caption: "always ♥", zoom: data.photoZoom, offsetY: data.photoOffsetY });

      // Vintage Dedication Note at bottom-center (above watermark)
      if (data.message) {
        ctx.fillStyle = espresso;
        drawFitText(ctx, data.message, w * 0.54, h * 0.89, w * 0.64, "Tajawal", 700, 22 * s, 14);
      }
    }

    // ===== CREATIVE ENGINE 2: VIRAL EDITORIAL NEWSPAPER FRONT PAGE (BIRTHDAY & WEDDING!) =====
    else if (activeLayout === "birthday-newspaper" || activeLayout === "wedding-newspaper") {
      const heroPhoto = (data.subjectImages && data.subjectImages[0]) || data.subjectImage;
      const isWed = activeLayout === "wedding-newspaper";
      const parts = parseDateParts(data.date);
      const ink = "#181512";

      // Warm Authentic Vintage Newsprint Paper Base
      ctx.fillStyle = "#F3EEE4";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = ctx.createPattern(getPaperGrainCanvas(), "repeat");
      ctx.fillRect(0, 0, w, h);

      const m = 54 * s;
      // Outer Editorial Newspaper Frame
      ctx.strokeStyle = ink; ctx.lineWidth = 3 * s;
      ctx.strokeRect(m, m, w - m * 2, h - m * 2 - 44 * s);

      // Top Dateline Header Strip
      const topY = m + 30 * s;
      ctx.fillStyle = ink;
      ctx.save(); ctx.direction = "ltr";
      ctx.font = `700 ${Math.round(18 * s)}px 'Special Elite', monospace`;
      ctx.textAlign = "left";
      ctx.fillText(`VOL. 01 • NO. ${parts.year}`, m + 18 * s, topY);
      ctx.textAlign = "center";
      ctx.fillText("SPECIAL COLLECTOR'S EDITION", w / 2, topY);
      ctx.textAlign = "right";
      ctx.fillText(`${parts.day}.${parts.monthNum}.${parts.year}`, w - m - 18 * s, topY);
      ctx.restore();

      // Double Rule Below Dateline
      ctx.strokeStyle = ink; ctx.lineWidth = 4 * s;
      ctx.beginPath(); ctx.moveTo(m + 14 * s, topY + 24 * s); ctx.lineTo(w - m - 14 * s, topY + 24 * s); ctx.stroke();
      ctx.lineWidth = 1.4 * s;
      ctx.beginPath(); ctx.moveTo(m + 14 * s, topY + 32 * s); ctx.lineTo(w - m - 14 * s, topY + 32 * s); ctx.stroke();

      // Giant Classic Serif Masthead
      ctx.save();
      ctx.direction = "ltr";
      ctx.fillStyle = ink;
      drawFitText(ctx, isWed ? "THE WEDDING POST" : "THE BIRTHDAY TIMES", w / 2, topY + 96 * s, w - m * 2 - 40 * s, "Playfair Display", 700, 82 * s, 38);
      ctx.restore();

      // Black Breaking-News Arabic Banner
      const banY = topY + 148 * s;
      ctx.fillStyle = ink;
      ctx.fillRect(m + 14 * s, banY, w - m * 2 - 28 * s, 54 * s);
      ctx.fillStyle = "#F7F3EB";
      const arBanner = isWed ? "عـاجـل  ★  خـبـر فـرحـة الـعـمـر  ★  عـدد خـاص" : "خـبـر حـصـري  ★  أجـمـل يـوم في الـسـنـة  ★  عـدد خـاص";
      drawFitText(ctx, arBanner, w / 2, banY + 28 * s, w - m * 2 - 60 * s, "Tajawal", 800, 26 * s, 15);

      // Giant Bold Feature Headline (Names!)
      const headY = banY + 114 * s;
      ctx.fillStyle = ink;
      drawFitText(ctx, data.names || (isWed ? "أحمد & سارة" : "نور — عيد ميلاد سعيد"), w / 2, headY, w - m * 2 - 44 * s, "Aref Ruqaa", 700, 88 * s, 36);
      ctx.fillStyle = "#4A423A";
      drawFitText(ctx, data.subtitle || (isWed ? "يسعدنا دعوتكم لحضور حفل زفافنا" : "الكل يحتفل اليوم بأسعد عيد ميلاد"), w / 2, headY + 62 * s, w - m * 2 - 50 * s, "Tajawal", 700, 28 * s, 16);

      // Large Hero Editorial Portrait Frame
      const px = m + 28 * s, py = headY + 96 * s, pw = w - (m + 28 * s) * 2, ph = h * 0.34;
      ctx.save();
      ctx.beginPath(); ctx.rect(px, py, pw, ph); ctx.clip();
      if (heroPhoto) drawCoverImage(ctx, heroPhoto, px, py, pw, ph, data.photoZoom, data.photoOffsetY);
      else drawPhotoPlaceholder(ctx, px, py, pw, ph, { light: true, accent: "#3B322A" }, isWed ? "أضف صورة العروسين للخبر الرئيسي" : "أضف صورتك لغلاف الجريدة");
      ctx.restore();
      ctx.strokeStyle = ink; ctx.lineWidth = 3 * s; ctx.strokeRect(px, py, pw, ph);

      // Bottom 2-Column Editorial Story Section
      const colTop = py + ph + 30 * s;
      ctx.strokeStyle = ink; ctx.lineWidth = 2 * s;
      ctx.beginPath(); ctx.moveTo(px, colTop); ctx.lineTo(px + pw, colTop); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(w / 2, colTop + 14 * s); ctx.lineTo(w / 2, h - m - 110 * s); ctx.stroke();

      // Right Column: Arabic Editorial Story + Venue & Time
      const rCx = w * 0.72, colMaxW = pw * 0.45;
      ctx.fillStyle = ink;
      drawFitText(ctx, isWed ? "تفاصيل الحفل" : "كلمة العدد", rCx, colTop + 34 * s, colMaxW, "Tajawal", 800, 28 * s, 16);
      ctx.fillStyle = "#2E2822";
      ctx.font = `600 ${Math.round(23 * s)}px 'Tajawal', sans-serif`;
      wrapText(ctx, data.message || "", colMaxW).slice(0, 4).forEach((ln, idx) => {
        ctx.fillText(ln, rCx, colTop + 78 * s + idx * 34 * s, colMaxW);
      });
      if (data.venue) {
        ctx.fillStyle = ink;
        drawFitText(ctx, `📍 ${data.venue}`, rCx, colTop + 232 * s, colMaxW, "Tajawal", 700, 22 * s, 14);
      }
      if (data.time) {
        ctx.fillStyle = "#4A423A";
        drawFitText(ctx, `⏰ ${data.time}`, rCx, colTop + 266 * s, colMaxW, "Tajawal", 700, 21 * s, 14);
      }

      // Left Column: Live Mini Heart Calendar (for Wedding) OR Exclusive Stamp + Barcode (for Birthday)
      const lCx = w * 0.28;
      if (isWed) {
        ctx.save(); ctx.direction = "ltr";
        ctx.fillStyle = ink;
        drawFitText(ctx, "SAVE THE DATE", lCx, colTop + 30 * s, colMaxW, "Playfair Display", 700, 24 * s, 14);
        ctx.restore();
        drawRealMonthlyCalendar(ctx, {
          isoDate: data.date, cx: lCx, topY: colTop + 68 * s, width: colMaxW * 0.96, s: s * 0.76,
          textColor: ink, accentColor: "#8C1D28", markStyle: "heart", startSat: false, compact: true
        });
      } else {
        ctx.strokeStyle = ink; ctx.lineWidth = 2.4 * s;
        ctx.strokeRect(lCx - colMaxW * 0.44, colTop + 24 * s, colMaxW * 0.88, 124 * s);
        ctx.fillStyle = ink;
        drawFitText(ctx, "★ EXCLUSIVE ★", lCx, colTop + 56 * s, colMaxW * 0.8, "Special Elite", 400, 22 * s, 13);
        ctx.fillStyle = "#3A312A";
        ctx.font = `700 ${Math.round(21 * s)}px 'Tajawal', sans-serif`;
        wrapText(ctx, data.host || "أغلى هدية من أصحابك", colMaxW * 0.78).slice(0, 2).forEach((ln, idx) => {
          ctx.fillText(ln, lCx, colTop + 96 * s + idx * 30 * s, colMaxW * 0.8);
        });
        drawVectorBarcode(ctx, lCx - 105 * s, colTop + 174 * s, 210 * s, 86 * s, ink, `BIRTHDAY-${parts.year}`, s);
      }
    }

    // ===== CREATIVE ENGINE 3: LUXURY GLOSSY MAGAZINE COVER (VOGUE / CELEBRATE / BESTIES / ENGAGED!) =====
    else if (activeLayout === "magazine-cover") {
      const heroPhoto = (data.subjectImages && data.subjectImages[0]) || data.subjectImage;
      const parts = parseDateParts(data.date);
      const parsedDate = data.date ? new Date(data.date + "T12:00:00") : new Date();
      const monthEn = !isNaN(parsedDate.getTime())
        ? new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(parsedDate).toUpperCase()
        : "SPECIAL EDITION";

      // Full-bleed Portrait Cover Photo
      if (heroPhoto) {
        drawCoverImage(ctx, heroPhoto, 0, 0, w, h, data.photoZoom, data.photoOffsetY);
      } else {
        drawPhotoPlaceholder(ctx, 0, 0, w, h, { light: false, accent: "#F2D184" }, "أضف صورتك لغلاف المجلة العالمية");
      }

      // Editorial Dark Scrim Top & Bottom for Razor-Sharp Magazine Typography
      const topScrim = ctx.createLinearGradient(0, 0, 0, h * 0.34);
      topScrim.addColorStop(0, "rgba(8, 7, 12, 0.82)");
      topScrim.addColorStop(1, "rgba(8, 7, 12, 0)");
      ctx.fillStyle = topScrim; ctx.fillRect(0, 0, w, h * 0.34);

      const botScrim = ctx.createLinearGradient(0, h * 0.56, 0, h);
      botScrim.addColorStop(0, "rgba(8, 7, 12, 0)");
      botScrim.addColorStop(0.55, "rgba(8, 7, 12, 0.72)");
      botScrim.addColorStop(1, "rgba(8, 7, 12, 0.94)");
      ctx.fillStyle = botScrim; ctx.fillRect(0, h * 0.56, w, h * 0.44);

      // Subtle Luxury Gold Editorial Border
      ctx.strokeStyle = "rgba(249, 230, 162, 0.52)"; ctx.lineWidth = 3 * s;
      ctx.strokeRect(32 * s, 32 * s, w - 64 * s, h - 64 * s);

      // Giant Glossy Magazine Masthead
      const magTitle = data.occasion === "engagement" ? "ENGAGED" : (data.occasion === "friends" ? "BESTIES" : "CELEBRATE");
      const goldGrad = makeFoilGradient(ctx, 0, 40 * s, w, 240 * s, { foil: ["#FFF5D6", "#E8C366", "#B8892D"] });
      ctx.save();
      ctx.direction = "ltr";
      drawEmbossedCalligraphy(ctx, magTitle, w / 2, h * 0.115, w * 0.88, "Playfair Display", 700, 152 * s, 66, goldGrad, false, true);
      ctx.fillStyle = "#F5E6C4";
      drawFitText(ctx, `COLLECTOR'S EDITION  •  ${monthEn}`, w / 2, h * 0.175, w * 0.82, "Playfair Display", 600, 24 * s, 14);
      ctx.restore();

      // Right Margin Editorial Callout Badge ("نجم العدد")
      ctx.save();
      ctx.fillStyle = "rgba(249, 230, 162, 0.92)";
      ctx.beginPath(); ctx.roundRect(w * 0.65, h * 0.23, w * 0.27, 46 * s, 8 * s); ctx.fill();
      ctx.fillStyle = "#14100C";
      drawFitText(ctx, data.occasion === "engagement" ? "★ قصة حب العام ★" : "★ نجم الغلاف ★", w * 0.785, h * 0.23 + 24 * s, w * 0.25, "Tajawal", 800, 22 * s, 14);
      ctx.restore();

      // Lower-Right Big Cover Story Feature (Names + Message)
      ctx.save();
      ctx.textAlign = "right";
      ctx.fillStyle = "#F9E6A2";
      drawFitText(ctx, data.subtitle || "العدد الحصري الخاص", w - 66 * s, h * 0.645, w * 0.76, "Tajawal", 700, 30 * s, 16);
      drawEmbossedCalligraphy(ctx, data.names || "نجم العدد", w - 66 * s, h * 0.715, w * 0.82, "Aref Ruqaa", 700, 88 * s, 38, goldGrad, false, true);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `600 ${Math.round(27 * s)}px 'Tajawal', sans-serif`;
      wrapText(ctx, data.message || "", w * 0.62).slice(0, 2).forEach((ln, idx) => {
        ctx.fillText(ln, w - 66 * s, h * 0.785 + idx * 38 * s, w * 0.64);
      });
      if (data.venue) {
        ctx.fillStyle = "#E8C76E";
        drawFitText(ctx, data.venue, w - 66 * s, h * 0.865, w * 0.60, "Tajawal", 700, 24 * s, 14);
      }
      ctx.restore();

      // Bottom-Left Authentic White UPC Barcode Box
      const bx = 56 * s, by = h * 0.79, bw = 200 * s, bh = 104 * s;
      ctx.save();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 8 * s); ctx.fill();
      drawVectorBarcode(ctx, bx + 14 * s, by + 12 * s, bw - 28 * s, bh - 16 * s, "#121212", `9 772026 ${parts.day}${parts.monthNum}`, s);
      ctx.restore();
    }

    // ===== CREATIVE ENGINE 4: VIRAL MUSIC / MEMORY PLAYER CARD (FRIENDS!) =====
    else if (activeLayout === "music-memory-card") {
      const heroPhoto = (data.subjectImages && data.subjectImages[0]) || data.subjectImage;

      // Blurred Atmospheric Photo Backdrop (or Deep Velvet Rose-Indigo Gradient)
      ctx.save();
      if (heroPhoto) {
        ctx.filter = "blur(26px) brightness(0.45) saturate(1.25)";
        drawCoverImage(ctx, heroPhoto, -50, -50, w + 100, h + 100, 120, 0);
        ctx.filter = "none";
      } else {
        const bgG = ctx.createLinearGradient(0, 0, w, h);
        bgG.addColorStop(0, "#1E1433"); bgG.addColorStop(0.5, "#361C3D"); bgG.addColorStop(1, "#0E0D1C");
        ctx.fillStyle = bgG; ctx.fillRect(0, 0, w, h);
      }
      ctx.restore();

      // Top Subtle "NOW PLAYING • OUR MEMORIES" Pill
      ctx.save();
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.strokeStyle = "rgba(255,255,255,0.28)"; ctx.lineWidth = 1.6 * s;
      ctx.beginPath(); ctx.roundRect(w * 0.24, h * 0.085, w * 0.52, 48 * s, 999); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F9E6A2";
      drawFitText(ctx, "♫  أجـمـل ذكـريـاتـنـا  •  NOW PLAYING", w / 2, h * 0.085 + 25 * s, w * 0.46, "Tajawal", 700, 21 * s, 13);
      ctx.restore();

      // Centered Frosted Glass Music Player Card
      const cw = w * 0.80, ch = h * 0.62, cxCard = w / 2 - cw / 2, cyCard = h * 0.145;
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.48)"; ctx.shadowBlur = 42 * s;
      ctx.fillStyle = "rgba(18, 16, 30, 0.72)";
      ctx.strokeStyle = "rgba(255, 255, 255, 0.22)"; ctx.lineWidth = 2 * s;
      ctx.beginPath(); ctx.roundRect(cxCard, cyCard, cw, ch, 36 * s); ctx.fill(); ctx.stroke();
      ctx.restore();

      // Square Album Cover Art inside Glass Card
      const pad = 42 * s;
      const artSize = cw - pad * 2;
      const artX = cxCard + pad, artY = cyCard + pad;
      ctx.save();
      ctx.beginPath(); ctx.roundRect(artX, artY, artSize, artSize, 24 * s);
      ctx.save(); ctx.clip();
      if (heroPhoto) drawCoverImage(ctx, heroPhoto, artX, artY, artSize, artSize, data.photoZoom, data.photoOffsetY);
      else drawPhotoPlaceholder(ctx, artX, artY, artSize, artSize, { light: false, accent: "#F472B6" }, "أضف صورتكم كغلاف للأغنية");
      ctx.restore();
      ctx.strokeStyle = "rgba(255,255,255,0.18)"; ctx.lineWidth = 2 * s; ctx.stroke();
      ctx.restore();

      // Track Title + Artist + Glowing Heart Icon
      const metaY = artY + artSize + 54 * s;
      ctx.save();
      ctx.textAlign = "right";
      ctx.fillStyle = "#FFFFFF";
      drawFitText(ctx, data.names || "أعز صديق في الدنيا", artX + artSize, metaY, artSize * 0.78, "Tajawal", 800, 42 * s, 22);
      ctx.fillStyle = "#D4CBE6";
      drawFitText(ctx, data.subtitle || "ذكرياتنا اللي متتنسيش", artX + artSize, metaY + 46 * s, artSize * 0.78, "Tajawal", 600, 26 * s, 15);
      ctx.restore();
      drawHandHeart(ctx, artX + 34 * s, metaY + 18 * s, 56 * s, "#F43F5E", "#FFE4E6", 2 * s);

      // Playback Scrubber Progress Bar
      const barY = metaY + 104 * s;
      ctx.fillStyle = "rgba(255,255,255,0.22)";
      ctx.beginPath(); ctx.roundRect(artX, barY, artSize, 8 * s, 999); ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath(); ctx.roundRect(artX, barY, artSize * 0.64, 8 * s, 999); ctx.fill();
      ctx.beginPath(); ctx.arc(artX + artSize * 0.64, barY + 4 * s, 13 * s, 0, Math.PI * 2); ctx.fill();

      ctx.save(); ctx.direction = "ltr"; ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.font = `600 ${Math.round(20 * s)}px 'Tajawal', monospace`;
      ctx.textAlign = "left"; ctx.fillText("01:48", artX, barY + 32 * s);
      ctx.textAlign = "right"; ctx.fillText("∞ : ∞", artX + artSize, barY + 32 * s);
      ctx.restore();

      // Crisp Vector Playback Controls (Prev | White Play Circle | Next)
      const ctrlY = barY + 96 * s;
      ctx.save();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath(); ctx.arc(w / 2, ctrlY, 44 * s, 0, Math.PI * 2); ctx.fill();
      // Pause / Play icon inside circle
      ctx.fillStyle = "#161224";
      ctx.fillRect(w / 2 - 14 * s, ctrlY - 17 * s, 10 * s, 34 * s);
      ctx.fillRect(w / 2 + 4 * s, ctrlY - 17 * s, 10 * s, 34 * s);
      // Prev & Next skip triangles
      ctx.fillStyle = "rgba(255,255,255,0.88)";
      [-1, 1].forEach((dir) => {
        const sx = w / 2 + dir * 124 * s;
        ctx.beginPath();
        ctx.moveTo(sx + dir * 18 * s, ctrlY);
        ctx.lineTo(sx - dir * 14 * s, ctrlY - 18 * s);
        ctx.lineTo(sx - dir * 14 * s, ctrlY + 18 * s);
        ctx.closePath(); ctx.fill();
        ctx.fillRect(sx + dir * 18 * s - (dir > 0 ? 0 : 6 * s), ctrlY - 18 * s, 6 * s, 36 * s);
      });
      ctx.restore();

      // Dedication Lyric / Quote Below Player Card
      if (data.message) {
        ctx.fillStyle = "#FAF5FF";
        ctx.font = `600 ${Math.round(28 * s)}px 'Tajawal', sans-serif`;
        wrapText(ctx, `“ ${data.message} ”`, w * 0.80).slice(0, 2).forEach((ln, idx) => {
          ctx.fillText(ln, w / 2, h * 0.815 + idx * 42 * s, w * 0.82);
        });
      }
      if (data.host) {
        ctx.fillStyle = "#F9E6A2";
        drawFitText(ctx, data.host, w / 2, h * 0.895, w * 0.72, "Tajawal", 700, 23 * s, 14);
      }
    }

    // ===== CREATIVE ENGINE 5: VIRAL FRIENDSHIP RECEIPT WITH BARCODE (FRIENDS!) =====
    else if (activeLayout === "friendship-receipt") {
      const heroPhoto = (data.subjectImages && data.subjectImages[0]) || data.subjectImage;
      const parts = parseDateParts(data.date);

      // Rich Warm Espresso Kraft Desk Background
      const deskG = ctx.createLinearGradient(0, 0, w, h);
      deskG.addColorStop(0, "#382920"); deskG.addColorStop(0.5, "#281D16"); deskG.addColorStop(1, "#1D140F");
      ctx.fillStyle = deskG; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = ctx.createPattern(getPaperGrainCanvas(), "repeat");
      ctx.fillRect(0, 0, w, h);

      // Authentic Serrated-Edge Cream Thermal Receipt Paper!
      const rw = w * 0.76, rh = h * 0.82, rx = w / 2 - rw / 2, ry = h * 0.065;
      const teeth = 28, toothW = rw / teeth, toothH = 14 * s;
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.48)"; ctx.shadowBlur = 38 * s; ctx.shadowOffsetY = 12 * s;
      ctx.fillStyle = "#FBF8F1";
      ctx.beginPath();
      ctx.moveTo(rx, ry + toothH);
      for (let i = 0; i < teeth; i++) {
        ctx.lineTo(rx + i * toothW + toothW / 2, ry);
        ctx.lineTo(rx + (i + 1) * toothW, ry + toothH);
      }
      ctx.lineTo(rx + rw, ry + rh - toothH);
      for (let i = teeth - 1; i >= 0; i--) {
        ctx.lineTo(rx + i * toothW + toothW / 2, ry + rh);
        ctx.lineTo(rx + i * toothW, ry + rh - toothH);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      const ink = "#221B16";
      const dashLine = (ly) => {
        ctx.save(); ctx.strokeStyle = "rgba(34,27,22,0.45)"; ctx.lineWidth = 2 * s; ctx.setLineDash([7 * s, 7 * s]);
        ctx.beginPath(); ctx.moveTo(rx + 36 * s, ly); ctx.lineTo(rx + rw - 36 * s, ly); ctx.stroke();
        ctx.restore();
      };

      // Receipt Store Masthead
      ctx.fillStyle = ink;
      ctx.save(); ctx.direction = "ltr";
      drawFitText(ctx, "★  BUSHRA MEMORIES RECEIPT  ★", w / 2, ry + 64 * s, rw - 60 * s, "Special Elite", 400, 29 * s, 16);
      ctx.fillStyle = "#5C4E44";
      drawFitText(ctx, `ORDER #2026-BFF   •   ${parts.day}/${parts.monthNum}/${parts.year}`, w / 2, ry + 104 * s, rw - 60 * s, "Special Elite", 400, 20 * s, 13);
      ctx.restore();
      dashLine(ry + 132 * s);

      // Centered Crisp Square Photo on Receipt with Masking Tape
      const pSz = 290 * s, px = w / 2 - pSz / 2, py = ry + 158 * s;
      ctx.save();
      ctx.beginPath(); ctx.roundRect(px, py, pSz, pSz, 12 * s);
      ctx.save(); ctx.clip();
      if (heroPhoto) drawCoverImage(ctx, heroPhoto, px, py, pSz, pSz, data.photoZoom, data.photoOffsetY);
      else drawPhotoPlaceholder(ctx, px, py, pSz, pSz, { light: true, accent: "#6B503E" }, "صورتكم سوا");
      ctx.restore();
      ctx.strokeStyle = "rgba(34,27,22,0.22)"; ctx.lineWidth = 2 * s; ctx.stroke();
      ctx.restore();

      // Recipient Name
      ctx.fillStyle = "#8C222B";
      drawFitText(ctx, data.names || "أعز صديق في حياتي", w / 2, py + pSz + 46 * s, rw - 70 * s, "Aref Ruqaa", 700, 50 * s, 24);
      dashLine(py + pSz + 84 * s);

      // Itemized Creative Friendship Receipt Rows!
      const items = [
        ["01  ضحك لحد الدموع", "100%"],
        ["02  خروجات ومغامرات", "∞"],
        ["03  أسرار في بئر غويط", "100%"],
        ["04  سند وقت الشدة", "PRICELESS"]
      ];
      let iy = py + pSz + 124 * s;
      items.forEach(([label, price]) => {
        ctx.save();
        ctx.fillStyle = ink;
        ctx.font = `700 ${Math.round(25 * s)}px 'Tajawal', sans-serif`;
        ctx.textAlign = "right"; ctx.fillText(label, rx + rw - 46 * s, iy);
        ctx.font = `700 ${Math.round(23 * s)}px 'Special Elite', monospace`;
        ctx.textAlign = "left"; ctx.fillStyle = "#8C222B"; ctx.fillText(price, rx + 46 * s, iy);
        ctx.restore();
        iy += 54 * s;
      });
      dashLine(iy - 8 * s);

      // TOTAL Line + Personal Message
      ctx.fillStyle = ink;
      drawFitText(ctx, "الإجمالي:  صداقة للعمر كله  ♥", w / 2, iy + 36 * s, rw - 70 * s, "Tajawal", 800, 32 * s, 18);
      if (data.message) {
        ctx.fillStyle = "#4A3E36";
        ctx.font = `600 ${Math.round(22 * s)}px 'Tajawal', sans-serif`;
        wrapText(ctx, data.message, rw - 84 * s).slice(0, 2).forEach((ln, idx) => {
          ctx.fillText(ln, w / 2, iy + 84 * s + idx * 32 * s, rw - 76 * s);
        });
      }

      // Real Crisp Vector Barcode at Bottom of Receipt
      drawVectorBarcode(ctx, w / 2 - 155 * s, ry + rh - 134 * s, 310 * s, 92 * s, ink, "THANK YOU FOR BEING MY BESTIE", s);
    }

    // ===== CREATIVE ENGINE 6: BIRTHDAY LIVE HEART CALENDAR + 2 POLAROIDS (CHAMPAGNE SILK!) =====
    else if (activeLayout === "bday-calendar-duo") {
      const imgs = data.subjectImages || [data.subjectImage, null, null, null];
      const roseInk = "#6B3832";
      const parsedDate = data.date ? new Date(data.date + "T12:00:00") : new Date();
      const monthEn = !isNaN(parsedDate.getTime())
        ? new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(parsedDate)
        : "Birthday Month";

      // Top Script "Born to Shine" + Names
      ctx.save(); ctx.direction = "ltr"; ctx.fillStyle = roseInk;
      drawFitText(ctx, "Born to Shine ✦", w / 2, h * 0.11, w * 0.72, "Dancing Script", 700, 74 * s, 32);
      ctx.restore();

      const roseFoil = makeFoilGradient(ctx, 0, h * 0.14, w, h * 0.24, { foil: ["#9C5950", "#6B3832", "#B8786E"] });
      drawEmbossedCalligraphy(ctx, data.names || "عيد ميلاد سعيد", w / 2, h * 0.185, w * 0.78, "Gulzar", 400, 78 * s, 32, roseFoil, true, false);

      // 2 Overlapping Tilted Polaroids Side-by-Side
      drawPolaroidCard(ctx, { x: w * 0.34, y: h * 0.375, w: w * 0.41, h: h * 0.255, rot: -0.065, img: imgs[0], tpl, slotLabel: "صورة 1", s, caption: "make a wish", zoom: data.photoZoom, offsetY: data.photoOffsetY });
      drawPolaroidCard(ctx, { x: w * 0.67, y: h * 0.405, w: w * 0.41, h: h * 0.255, rot: 0.055, img: imgs[1], tpl, slotLabel: "صورة 2", s, caption: "happy day ♥", zoom: data.photoZoom, offsetY: data.photoOffsetY });

      // Translucent Pearl Card Holding Live Automatic Birthday Month Calendar with Heart!
      const calBoxX = w * 0.12, calBoxY = h * 0.56, calBoxW = w * 0.76, calBoxH = h * 0.275;
      ctx.save();
      ctx.fillStyle = "rgba(255, 252, 249, 0.78)";
      ctx.strokeStyle = "rgba(148, 80, 71, 0.32)"; ctx.lineWidth = 2 * s;
      ctx.beginPath(); ctx.roundRect(calBoxX, calBoxY, calBoxW, calBoxH, 24 * s); ctx.fill(); ctx.stroke();
      ctx.restore();

      ctx.save(); ctx.direction = "ltr"; ctx.fillStyle = roseInk;
      drawFitText(ctx, monthEn, w / 2, calBoxY + 34 * s, calBoxW - 40 * s, "Playfair Display", 700, 32 * s, 18);
      ctx.restore();

      drawRealMonthlyCalendar(ctx, {
        isoDate: data.date, cx: w / 2, topY: calBoxY + 78 * s, width: calBoxW * 0.86, s: s * 0.88,
        textColor: "#4A2925", accentColor: "#B83244", markStyle: "heart", startSat: true, compact: true
      });

      // Bottom Birthday Wish (cleanly above VIP badge & watermark)
      if (data.message) {
        ctx.fillStyle = "#3E211E";
        ctx.font = `600 ${Math.round(24 * s)}px 'Tajawal', sans-serif`;
        wrapText(ctx, data.message, w * 0.78).slice(0, 2).forEach((ln, idx) => {
          ctx.fillText(ln, w / 2, h * 0.862 + idx * 34 * s, w * 0.80);
        });
      }
    }

    // ===== CREATIVE ENGINE 7: 3D EMBOSSED IVORY BROCADE + SYMMETRICAL ROYAL ARCH & SCHEDULE =====
    else if (activeLayout === "embossed-floral-arch") {
      const heroPhoto = (data.subjectImages && data.subjectImages[0]) || data.subjectImage;
      const parts = parseDateParts(data.date);
      const cx = w * 0.50;
      const roseInk = "#6D3B47";
      const darkInk = "#261B1E";
      const roseGoldFoil = makeFoilGradient(ctx, w * 0.2, h * 0.2, w * 0.8, h * 0.4, { foil: ["#8E5260", "#5C2F3A", "#A86C79"] });

      // Soft luminous center veil inside the sculpted rectangular molding so calligraphy & schedule read like silk print
      ctx.save();
      ctx.fillStyle = "rgba(252, 248, 242, 0.52)";
      ctx.beginPath(); ctx.roundRect(w * 0.135, h * 0.105, w * 0.73, h * 0.79, 22 * s); ctx.fill();
      ctx.strokeStyle = "rgba(142, 82, 96, 0.34)"; ctx.lineWidth = 1.8 * s; ctx.stroke();
      ctx.restore();

      // 1. Centered Opening Verse & Subtitle
      if (data.header) {
        ctx.fillStyle = roseInk;
        drawFitText(ctx, data.header, cx, h * 0.145, w * 0.56, "Amiri", 700, 32 * s, 18);
      }
      if (data.subtitle) {
        ctx.fillStyle = "#665258";
        drawFitText(ctx, data.subtitle, cx, h * 0.192, w * 0.62, "IBM Plex Sans Arabic", 600, 25 * s, 15);
      }

      // 2. Balanced Centered Embossed Calligraphy Names + Botanical Leaf-Heart Divider
      const prettyNames = (data.names || "أحمد & سارة").replace(/\s*&\s*/g, "  ♥  ");
      drawEmbossedCalligraphy(ctx, prettyNames, cx, h * 0.275, w * 0.66, "Gulzar", 400, 84 * s, 36, roseGoldFoil, true, false);
      drawDividerStyle(ctx, "leaf-heart", cx, h * 0.335, w * 0.24, s * 0.9, roseInk);

      // 3. Symmetrical Centered Royal Arch Portrait Frame with Double Rose-Gold Border
      const pw = w * 0.48, ph = h * 0.335;
      const px = cx - pw / 2, py = h * 0.37;
      ctx.save();
      ctx.shadowColor = "rgba(65, 38, 45, 0.18)"; ctx.shadowBlur = 24 * s; ctx.shadowOffsetY = 8 * s;
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath(); ctx.roundRect(px - 10 * s, py - 10 * s, pw + 20 * s, ph + 20 * s, [pw * 0.5, pw * 0.5, 22 * s, 22 * s]); ctx.fill();
      ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
      ctx.beginPath(); ctx.roundRect(px, py, pw, ph, [pw * 0.48, pw * 0.48, 16 * s, 16 * s]);
      ctx.save(); ctx.clip();
      if (heroPhoto) drawCoverImage(ctx, heroPhoto, px, py, pw, ph, data.photoZoom, data.photoOffsetY);
      else drawPhotoPlaceholder(ctx, px, py, pw, ph, { light: true, accent: roseInk }, "أضف صورتكم هنا");
      ctx.restore();
      ctx.strokeStyle = roseInk; ctx.lineWidth = 2.6 * s; ctx.stroke();
      // Outer hairline halo arch
      ctx.strokeStyle = "rgba(142, 82, 96, 0.45)"; ctx.lineWidth = 1.4 * s;
      ctx.beginPath(); ctx.roundRect(px - 16 * s, py - 16 * s, pw + 32 * s, ph + 32 * s, [pw * 0.52, pw * 0.52, 26 * s, 26 * s]); ctx.stroke();
      ctx.restore();

      // 4. Clean Symmetrical Flanked Date Bar (Day | 12 • 01 • 2027 | Time) + Venue Pill
      const schedY = h * 0.775;
      const barW = w * 0.64;
      ctx.save();
      ctx.strokeStyle = "rgba(109, 59, 71, 0.45)"; ctx.lineWidth = 1.6 * s;
      ctx.beginPath();
      ctx.moveTo(cx - barW / 2, schedY - 26 * s); ctx.lineTo(cx + barW / 2, schedY - 26 * s);
      ctx.moveTo(cx - barW / 2, schedY + 26 * s); ctx.lineTo(cx + barW / 2, schedY + 26 * s);
      ctx.stroke();

      ctx.fillStyle = darkInk;
      drawFitText(ctx, parts.weekday, cx + barW * 0.34, schedY + 1 * s, barW * 0.28, "IBM Plex Sans Arabic", 700, 24 * s, 14);
      drawFitText(ctx, (data.time || "").replace("الساعة ", ""), cx - barW * 0.34, schedY + 1 * s, barW * 0.28, "IBM Plex Sans Arabic", 700, 22 * s, 14);

      ctx.direction = "ltr";
      ctx.fillStyle = roseInk;
      drawFitText(ctx, `${parts.day} • ${parts.monthNum} • ${parts.year}`, cx, schedY + 1 * s, barW * 0.36, "Playfair Display", 700, 30 * s, 16);
      ctx.restore();

      // Venue & Short Message Cleanly Centered Below
      if (data.venue) {
        ctx.fillStyle = darkInk;
        drawFitText(ctx, data.venue, cx, h * 0.84, w * 0.64, "IBM Plex Sans Arabic", 700, 25 * s, 15);
      }
      if (data.message) {
        ctx.fillStyle = "#6E565D";
        drawFitText(ctx, data.message, cx, h * 0.875, w * 0.62, "IBM Plex Sans Arabic", 600, 20 * s, 13);
      }
    }

    // ===== PHASE 2 ENGINE 1: BEHANCE-GRADE 2K A4 LANDSCAPE CERTIFICATE (HIGH-CONTRAST DARK & LIGHT PALETTES!) =====
    else if (activeLayout === "certificate-a4") {
      const cx = w / 2;
      const cv = tpl.certVariant || "royal";
      const isExecutiveWhite = tpl.artSrc === "./assets/tpl-cert-executive-navy-gold.jpg";
      const sealMode = data.certSeal || "gold";

      // Custom Architectural Backgrounds for New Certificate Styles (100% Vector-Crisp at 300 DPI!)
      if (!tpl.artSrc) {
        if (cv === "modern-geo") {
          ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, w, h);
          ctx.save();
          // Modern diagonal geometric corner ribbons (Navy + Cyan + Gold)
          ctx.fillStyle = "#0B2147";
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w * 0.28, 0); ctx.lineTo(0, h * 0.36); ctx.closePath(); ctx.fill();
          ctx.beginPath(); ctx.moveTo(w, h); ctx.lineTo(w * 0.72, h); ctx.lineTo(w, h * 0.64); ctx.closePath(); ctx.fill();
          ctx.fillStyle = "#0284C7";
          ctx.beginPath(); ctx.moveTo(w * 0.28, 0); ctx.lineTo(w * 0.33, 0); ctx.lineTo(0, h * 0.42); ctx.lineTo(0, h * 0.36); ctx.closePath(); ctx.fill();
          ctx.beginPath(); ctx.moveTo(w * 0.72, h); ctx.lineTo(w * 0.67, h); ctx.lineTo(w, h * 0.58); ctx.lineTo(w, h * 0.64); ctx.closePath(); ctx.fill();
          ctx.fillStyle = "#D4A33E";
          ctx.beginPath(); ctx.moveTo(w * 0.33, 0); ctx.lineTo(w * 0.345, 0); ctx.lineTo(0, h * 0.44); ctx.lineTo(0, h * 0.42); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = "#CBD5E1"; ctx.lineWidth = 3 * s;
          ctx.strokeRect(42 * s, 42 * s, w - 84 * s, h - 84 * s);
          ctx.restore();
        } else if (cv === "corporate") {
          ctx.fillStyle = "#FDFCF9"; ctx.fillRect(0, 0, w, h);
          ctx.save();
          ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 10 * s;
          ctx.strokeRect(36 * s, 36 * s, w - 72 * s, h - 72 * s);
          ctx.strokeStyle = "#B88926"; ctx.lineWidth = 2.8 * s;
          ctx.strokeRect(54 * s, 54 * s, w - 108 * s, h - 108 * s);
          ctx.strokeStyle = "#94A3B8"; ctx.lineWidth = 1.2 * s;
          ctx.strokeRect(64 * s, 64 * s, w - 128 * s, h - 128 * s);
          // Formal corner squares
          [[36, 36], [w - 84, 36], [36, h - 84], [w - 84, h - 84]].forEach(([bx, by]) => {
            ctx.fillStyle = "#1E293B"; ctx.fillRect(bx * s / s, by * s / s, 48 * s, 48 * s);
            ctx.strokeStyle = "#D9B04E"; ctx.lineWidth = 2 * s; ctx.strokeRect(bx + 8 * s, by + 8 * s, 32 * s, 32 * s);
          });
          ctx.restore();
        } else if (cv === "kids") {
          ctx.fillStyle = "#FFFDF5"; ctx.fillRect(0, 0, w, h);
          ctx.save();
          // Cheerful multi-color playful school border + floating gold stars!
          ctx.strokeStyle = "#0284C7"; ctx.lineWidth = 16 * s;
          ctx.beginPath(); ctx.roundRect(34 * s, 34 * s, w - 68 * s, h - 68 * s, 34 * s); ctx.stroke();
          ctx.strokeStyle = "#F59E0B"; ctx.lineWidth = 5 * s; ctx.setLineDash([18 * s, 10 * s]);
          ctx.beginPath(); ctx.roundRect(56 * s, 56 * s, w - 112 * s, h - 112 * s, 24 * s); ctx.stroke();
          ctx.setLineDash([]);
          const stars = [[130, 125, "#F59E0B", 24], [w - 130, 125, "#E11D48", 24], [170, 185, "#0284C7", 15], [w - 170, 185, "#10B981", 15], [130, h - 125, "#10B981", 22], [w - 130, h - 125, "#F59E0B", 22]];
          stars.forEach(([sx, sy, col, sr]) => {
            ctx.fillStyle = col; ctx.beginPath();
            for (let k = 0; k < 10; k++) {
              const ang = (k * Math.PI) / 5 - Math.PI / 2;
              const rr = k % 2 === 0 ? sr * s : sr * 0.45 * s;
              const px = sx + Math.cos(ang) * rr, py = sy + Math.sin(ang) * rr;
              if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath(); ctx.fill();
          });
          ctx.restore();
        } else if (cv === "quran") {
          const qg = ctx.createRadialGradient(cx, h * 0.48, 80 * s, cx, h * 0.5, w * 0.72);
          qg.addColorStop(0, "#0E4234"); qg.addColorStop(1, "#051B15");
          ctx.fillStyle = qg; ctx.fillRect(0, 0, w, h);
          ctx.save();
          ctx.strokeStyle = "#EBC872"; ctx.lineWidth = 6 * s;
          ctx.strokeRect(36 * s, 36 * s, w - 72 * s, h - 72 * s);
          ctx.lineWidth = 2 * s;
          ctx.strokeRect(54 * s, 54 * s, w - 108 * s, h - 108 * s);
          // 8-Point Islamic Geometric Corner Rosettes
          [[76, 76], [w - 76, 76], [76, h - 76], [w - 76, h - 76]].forEach(([rx, ry]) => {
            ctx.save(); ctx.translate(rx, ry);
            ctx.strokeStyle = "#F5E6C8"; ctx.lineWidth = 2.2 * s;
            for (let r = 0; r < 2; r++) {
              ctx.rotate(Math.PI / 4);
              ctx.strokeRect(-26 * s, -26 * s, 52 * s, 52 * s);
            }
            ctx.fillStyle = "#EBC872"; ctx.beginPath(); ctx.arc(0, 0, 8 * s, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          });
          ctx.restore();
        } else if (cv === "minimal") {
          ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, w, h);
          ctx.save();
          ctx.strokeStyle = "#D4A33E"; ctx.lineWidth = 2.5 * s;
          ctx.strokeRect(48 * s, 48 * s, w - 96 * s, h - 96 * s);
          ctx.strokeStyle = "#E5E7EB"; ctx.lineWidth = 1.4 * s;
          ctx.strokeRect(62 * s, 62 * s, w - 124 * s, h - 124 * s);
          // Sleek top & bottom gold accent bars
          ctx.fillStyle = "#B88926";
          ctx.fillRect(cx - 120 * s, 45 * s, 240 * s, 6 * s);
          ctx.fillRect(cx - 120 * s, h - 51 * s, 240 * s, 6 * s);
          ctx.restore();
        }
      }

      // High-Contrast Certificate Palette (100% Legible on BOTH Dark Emerald/Navy/Black AND White/Ivory Paper!)
      const certFoil = tpl.light
        ? makeFoilGradient(ctx, 0, 0, w, h, { foil: cv === "modern-geo" ? ["#0F4C81", "#0284C7", "#0B2147"] : (cv === "kids" ? ["#E11D48", "#F59E0B", "#0284C7"] : ["#8A6A1C", "#6E5010", "#9E7A24"]) })
        : makeFoilGradient(ctx, 0, 0, w, h, { foil: ["#FFFFFF", "#F5E6C8", "#E6C77E"] });
      const certTitleColor = tpl.light
        ? (cv === "modern-geo" ? "#0B2147" : (cv === "kids" ? "#E11D48" : (isExecutiveWhite ? "#1B2A4A" : "#7A5512")))
        : "#F5E6C8";
      const certNameColor = tpl.light
        ? (cv === "kids" ? "#0284C7" : (isExecutiveWhite ? "#8A6A1C" : "#1B2A4A"))
        : certFoil;
      const certTextColor = tpl.light ? "#1B2A4A" : "#FFFFFF";
      const certSubColor = tpl.light ? "#334155" : "#F5E6C8";

      // Soft inner contrast veil ONLY for busy floral/hex artworks
      if (tpl.artSrc === "./assets/tpl-ivory-floral.jpg" || tpl.artSrc === "./assets/tpl-hex-teal.jpg") {
        ctx.save();
        ctx.fillStyle = tpl.light ? "rgba(252, 248, 240, 0.84)" : "rgba(6, 26, 22, 0.88)";
        ctx.beginPath(); ctx.roundRect(w * 0.10, h * 0.09, w * 0.80, h * 0.82, 22 * s); ctx.fill();
        ctx.strokeStyle = certFoil; ctx.lineWidth = 3 * s; ctx.stroke();
        ctx.restore();
      }

      // Optional Shop / Academy Logo Top-Center
      const hasLogo = !!(data.shopLogoImg && data.useShopBrand);
      if (hasLogo) {
        const lSize = 86 * s;
        ctx.drawImage(data.shopLogoImg, cx - lSize / 2, h * 0.085, lSize, lSize);
      }

      // Clean non-Nastaliq certificate fonts (NEVER Gulzar — prevents vertical overlap on tight horizontal lines!)
      const activePresetObj = TYPO_PRESETS[data.typoPreset] || TYPO_PRESETS["gulf-royal"];
      const safeNameFont = (activePresetObj?.nameFont && activePresetObj.nameFont !== "Gulzar" && activePresetObj.nameFont !== "Rakkas")
        ? activePresetObj.nameFont
        : "El Messiri";
      const safeTitleFont = (activePresetObj?.titleFont && activePresetObj.titleFont !== "Gulzar")
        ? activePresetObj.titleFont
        : (cv === "modern-geo" || cv === "minimal" ? "Cairo" : "Aref Ruqaa");

      // Mathematically Spaced Vertical Rhythm
      const yOrg = hasLogo ? h * 0.195 : h * 0.148;
      const yTitle = hasLogo ? h * 0.285 : h * 0.246;
      const yDiv = hasLogo ? h * 0.362 : h * 0.336;
      const yIntro = hasLogo ? h * 0.418 : h * 0.398;
      const yName = hasLogo ? h * 0.515 : h * 0.502;
      const yRule = hasLogo ? h * 0.588 : h * 0.578;
      const yBody = hasLogo ? h * 0.658 : h * 0.652;

      // Organization / Issuing Entity Name
      if (data.venue) {
        ctx.fillStyle = certSubColor;
        withFieldStyle(ctx, data, "venue", () => drawFitText(ctx, data.venue, cx, yOrg, w * 0.66, "IBM Plex Sans Arabic", 700, 31 * s, 18));
        pushHit("venue", "الجهة المانحة", cx, yOrg, w * 0.56, 48 * s);
      }

      // Official Serial Number Stamp (Top-Right)
      if (data.notes) {
        ctx.save();
        ctx.direction = "ltr";
        ctx.fillStyle = certSubColor;
        ctx.globalAlpha = 0.90;
        withFieldStyle(ctx, data, "notes", (ov) => {
          const nf = (ov && ov.font && ov.font !== "auto") ? ov.font : "Special Elite";
          const ns = Math.round(21 * s * ((ov && ov.sizeScale) || 1));
          if (ov && ov.color) ctx.fillStyle = ov.color;
          ctx.font = `700 ${ns}px '${nf}', monospace`;
          ctx.textAlign = "right";
          ctx.fillText(data.notes, w * 0.865, h * 0.142);
        });
        ctx.restore();
        pushHit("notes", "رقم الشهادة", w * 0.865, h * 0.142, w * 0.24, 42 * s, "right");
      }

      // Optional Certificate Verification QR (Top-Left inside frame!)
      if (data.certShowQr !== false && !data.hideBuiltInQr) {
        const certQr = ensureQrLoaded(data, () => { if (!isAnimating) renderInvitation(canvas, data, 1, 0); }, `CERT-VERIFY|${data.venue}|${data.names}|${data.notes || "CERT-001"}`);
        const qSz = 94 * s, qx = w * 0.105, qy = h * 0.105;
        ctx.save();
        ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = certFoil; ctx.lineWidth = 2 * s;
        ctx.beginPath(); ctx.roundRect(qx - 6 * s, qy - 6 * s, qSz + 12 * s, qSz + 12 * s, 10 * s); ctx.fill(); ctx.stroke();
        if (certQr) ctx.drawImage(certQr, qx, qy, qSz, qSz);
        ctx.restore();
      }

      // LEVEL 1: COMMANDING CALLIGRAPHY TITLE
      withFieldStyle(ctx, data, "header", () => drawEmbossedCalligraphy(ctx, data.header || "شهادة شكر وتقدير", cx, yTitle, w * 0.72, safeTitleFont, 700, 92 * s, 46, certTitleColor, tpl.light, !tpl.light));
      pushHit("header", "عنوان الشهادة", cx, yTitle, w * 0.66, 98 * s);
      if (isExecutiveWhite || cv === "corporate" || cv === "minimal") {
        ctx.save(); ctx.direction = "ltr"; ctx.fillStyle = "#8A6A1C";
        drawFitText(ctx, "C E R T I F I C A T E   O F   A P P R E C I A T I O N", cx, yDiv - 6 * s, w * 0.56, "Playfair Display", 700, 18 * s, 12);
        ctx.restore();
      } else {
        drawDividerStyle(ctx, "baroque", cx, yDiv, w * 0.22, s * 1.05, certFoil);
      }

      // Subtitle Clause
      ctx.fillStyle = certSubColor;
      withFieldStyle(ctx, data, "subtitle", () => drawFitText(ctx, data.subtitle || "تتقدم الإدارة بخالص الشكر والتقدير إلى", cx, yIntro, w * 0.74, "IBM Plex Sans Arabic", 600, 29 * s, 18));
      pushHit("subtitle", "عبارة التقديم", cx, yIntro, w * 0.68, 44 * s);

      // LEVEL 2: HERO RECIPIENT NAME
      const recName = `❖   ${data.names || "أحمد محمد علي"}   ❖`;
      withFieldStyle(ctx, data, "names", () => drawEmbossedCalligraphy(ctx, recName, cx, yName, w * 0.74, safeNameFont, 700, 86 * s, 42, certNameColor, tpl.light, !tpl.light));
      pushHit("names", "اسم المكرّم", cx, yName, w * 0.70, 96 * s);

      // Double Architectural Underline Below Recipient Name
      ctx.save();
      ctx.strokeStyle = certFoil; ctx.lineWidth = 2.8 * s;
      ctx.beginPath(); ctx.moveTo(cx - w * 0.25, yRule); ctx.lineTo(cx + w * 0.25, yRule); ctx.stroke();
      ctx.lineWidth = 1.2 * s;
      ctx.beginPath(); ctx.moveTo(cx - w * 0.17, yRule + 10 * s); ctx.lineTo(cx + w * 0.17, yRule + 10 * s); ctx.stroke();
      ctx.restore();

      // LEVEL 3: APPRECIATION BODY COPY
      withFieldStyle(ctx, data, "message", (ov) => {
        const mf = (ov && ov.font && ov.font !== "auto") ? ov.font : "IBM Plex Sans Arabic";
        const ms = Math.round(31 * s * ((ov && ov.sizeScale) || 1));
        ctx.fillStyle = (ov && ov.color) ? ov.color : certTextColor;
        ctx.font = `600 ${ms}px '${mf}', sans-serif`;
        wrapText(ctx, data.message || "", w * 0.70).slice(0, 2).forEach((ln, idx) => {
          ctx.fillText(ln, cx, yBody + idx * 46 * s, w * 0.72);
        });
      });
      pushHit("message", "سبب التكريم", cx, yBody + 18 * s, w * 0.68, 92 * s);

      // LEVEL 4: SELECTABLE OFFICIAL SEAL (Gold / Navy / Star / Quran Emerald / None!)
      if (sealMode !== "none") {
        const sealY = h * 0.805;
        const sealPalette = {
          gold:    { fill: certFoil, inner: tpl.light ? "#FAF6EC" : "#09132B", text: "معتمد" },
          navy:    { fill: "#0B2147", inner: "#F8FAFC", text: "اعتماد رسمي" },
          star:    { fill: "#D97706", inner: "#FFFBEB", text: "★ تميّز ★" },
          emerald: { fill: "#047857", inner: "#ECFDF5", text: "إجازة وحفظ" }
        }[sealMode] || { fill: certFoil, inner: tpl.light ? "#FAF6EC" : "#09132B", text: "معتمد" };
        ctx.save();
        ctx.fillStyle = sealPalette.fill;
        ctx.beginPath();
        ctx.moveTo(cx - 26 * s, sealY + 16 * s); ctx.lineTo(cx - 42 * s, sealY + 102 * s); ctx.lineTo(cx - 16 * s, sealY + 82 * s); ctx.lineTo(cx - 4 * s, sealY + 102 * s); ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx + 26 * s, sealY + 16 * s); ctx.lineTo(cx + 42 * s, sealY + 102 * s); ctx.lineTo(cx + 16 * s, sealY + 82 * s); ctx.lineTo(cx + 4 * s, sealY + 102 * s); ctx.closePath(); ctx.fill();
        ctx.beginPath();
        const spikes = sealMode === "star" ? 12 : 22, outerR = 52 * s, innerR = sealMode === "star" ? 36 * s : 44 * s;
        for (let i = 0; i < spikes * 2; i++) {
          const ang = (i * Math.PI) / spikes;
          const rad = i % 2 === 0 ? outerR : innerR;
          const sx = cx + Math.cos(ang) * rad, sy = sealY + Math.sin(ang) * rad;
          if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        }
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = sealPalette.inner;
        ctx.beginPath(); ctx.arc(cx, sealY, 34 * s, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = sealPalette.fill;
        drawFitText(ctx, sealPalette.text, cx, sealY + 2 * s, 58 * s, "Tajawal", 800, 19 * s, 12);
        ctx.restore();
      }

      // Dual Signature Lines + Calligraphic Flourish
      const sigY = h * 0.818;
      drawSignatureFlourish(ctx, w * 0.745, sigY - 24 * s, 200 * s, certFoil, s);
      ctx.save();
      ctx.strokeStyle = certFoil; ctx.lineWidth = 2.4 * s;
      ctx.beginPath();
      ctx.moveTo(w * 0.635, sigY); ctx.lineTo(w * 0.855, sigY);
      ctx.moveTo(w * 0.145, sigY); ctx.lineTo(w * 0.365, sigY);
      ctx.stroke();
      ctx.fillStyle = certTextColor;
      withFieldStyle(ctx, data, "host", () => drawFitText(ctx, data.host || "توقيع المدير العام", w * 0.745, sigY + 36 * s, w * 0.24, "IBM Plex Sans Arabic", 700, 29 * s, 18));
      pushHit("host", "التوقيع", w * 0.745, sigY + 36 * s, w * 0.24, 52 * s);
      withFieldStyle(ctx, data, "date", () => drawFitText(ctx, formatArabicDate(data.date) || "التاريخ", w * 0.255, sigY + 36 * s, w * 0.24, "IBM Plex Sans Arabic", 700, 28 * s, 18));
      ctx.restore();
    }

    // ===== PHASE 2 ENGINE 2: BEHANCE-GRADE DOUBLE-SIDED 90x50mm BUSINESS CARDS (ZERO DEAD VOID, REAL ICONS!) =====
    else if (activeLayout === "business-card" || activeLayout === "business-card-modern") {
      const isBack = data.cardSide === "back";
      const isModern = activeLayout === "business-card-modern";

      // Layered Corporate/Medical Teal, Bold Brand Terracotta, or Minimal Light Cardstock
      if (isModern) {
        const bv = tpl.bizVariant || "medical";
        ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, w, h);
        ctx.save();
        if (bv === "minimal-light") {
          ctx.strokeStyle = "#E5E7EB"; ctx.lineWidth = 4 * s;
          ctx.strokeRect(26 * s, 26 * s, w - 52 * s, h - 52 * s);
          ctx.fillStyle = "#111827";
          ctx.fillRect(0, 0, w * 0.28, h);
          ctx.fillStyle = "#D4A33E";
          ctx.fillRect(w * 0.28, 0, 8 * s, h);
        } else {
          const g1 = ctx.createLinearGradient(0, 0, w * 0.38, h);
          if (bv === "bold-brand") {
            g1.addColorStop(0, "#7C2D12"); g1.addColorStop(1, "#EA580C");
          } else {
            g1.addColorStop(0, "#073447"); g1.addColorStop(1, "#0E7490");
          }
          ctx.fillStyle = g1;
          ctx.beginPath();
          ctx.moveTo(0, 0); ctx.lineTo(w * 0.31, 0);
          ctx.bezierCurveTo(w * 0.36, h * 0.35, w * 0.23, h * 0.68, w * 0.29, h);
          ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
          ctx.fillStyle = bv === "bold-brand" ? "rgba(251, 146, 60, 0.30)" : "rgba(56, 189, 248, 0.25)";
          ctx.beginPath();
          ctx.moveTo(w * 0.31, 0); ctx.lineTo(w * 0.34, 0);
          ctx.bezierCurveTo(w * 0.39, h * 0.35, w * 0.26, h * 0.68, w * 0.32, h);
          ctx.lineTo(w * 0.29, h); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }

      if (isBack) {
        // === BACK SIDE: COMMANDING EXECUTIVE BRAND IDENTITY (BEHANCE STYLE!) ===
        const bCx = w * 0.59;
        if (data.shopLogoImg && data.useShopBrand) {
          const lSz = 260 * s;
          ctx.drawImage(data.shopLogoImg, bCx - lSz / 2, h * 0.14, lSz, lSz);
        } else {
          // Architectural Double-Diamond Luxury Crest Monogram (Huge, Bold, Zero Empty Feel!)
          ctx.save();
          ctx.translate(bCx, h * 0.31);
          ctx.strokeStyle = foil; ctx.lineWidth = 5 * s;
          ctx.beginPath();
          ctx.moveTo(0, -135 * s); ctx.lineTo(135 * s, 0); ctx.lineTo(0, 135 * s); ctx.lineTo(-135 * s, 0); ctx.closePath();
          ctx.stroke();
          ctx.lineWidth = 2 * s;
          ctx.beginPath();
          ctx.moveTo(0, -112 * s); ctx.lineTo(112 * s, 0); ctx.lineTo(0, 112 * s); ctx.lineTo(-112 * s, 0); ctx.closePath();
          ctx.stroke();
          const monogram = (data.shopName || data.names || "ب").replace(/^(?:أ\.|م\.|د\.)\s*/, "").trim().slice(0, 2);
          drawEmbossedCalligraphy(ctx, monogram, 0, 6 * s, 160 * s, "Aref Ruqaa", 700, 96 * s, 44, foil, tpl.light, !tpl.light);
          ctx.restore();
        }
        const brandHead = (data.useShopBrand && data.shopName) ? data.shopName : (data.names || "استوديو بُشرى");
        drawEmbossedCalligraphy(ctx, brandHead, bCx, h * 0.575, w * 0.64, "El Messiri", 700, 86 * s, 38, foil, tpl.light, !tpl.light);
        ctx.fillStyle = subColor;
        drawFitText(ctx, data.subtitle || data.message || "تصميم هويات بصرية ومطبوعات فاخرة", bCx, h * 0.685, w * 0.64, "IBM Plex Sans Arabic", 600, 38 * s, 20);
        drawDividerStyle(ctx, "double-bar", bCx, h * 0.77, w * 0.22, s * 1.1, foil);
        ctx.save(); ctx.direction = "ltr"; ctx.fillStyle = foil;
        drawFitText(ctx, `${data.notes || "www.bushra-studio.com"}   •   ${data.shopPhone || data.rsvpPhone || "01130183152"}`, bCx, h * 0.855, w * 0.64, "IBM Plex Sans Arabic", 700, 34 * s, 18);
        ctx.restore();
      } else {
        // === FRONT SIDE: BALANCED BEHANCE COMPOSITION (CLEAR OF LEFT LIQUID-GOLD ARTWORK!) ===
        const rightX = w - 108 * s;

        // Upper-Right: Commanding Executive Name + Tracked Job Title + Gold Architectural Bar
        let yTop = h * 0.225;
        if (data.shopLogoImg && data.useShopBrand) {
          const lSz = 104 * s;
          ctx.drawImage(data.shopLogoImg, rightX - lSz, h * 0.085, lSz, lSz);
          yTop = h * 0.285;
        }

        ctx.save();
        ctx.textAlign = "right";
        withFieldStyle(ctx, data, "names", () => drawEmbossedCalligraphy(ctx, data.names || "م. طارق مصطفى", rightX, yTop, w * 0.62, "El Messiri", 700, 118 * s, 52, foil, tpl.light, !tpl.light));
        pushHit("names", "الاسم الكامل", rightX, yTop, w * 0.56, 118 * s, "right");
        ctx.fillStyle = subColor;
        withFieldStyle(ctx, data, "subtitle", () => drawFitText(ctx, data.subtitle || "المدير التنفيذي", rightX, yTop + 96 * s, w * 0.62, "IBM Plex Sans Arabic", 600, 44 * s, 24));
        pushHit("subtitle", "المسمى الوظيفي", rightX, yTop + 96 * s, w * 0.56, 62 * s, "right");

        // Bold Gold Architectural Rule Separating Identity from Contact Block
        ctx.fillStyle = foil;
        ctx.fillRect(rightX - 300 * s, yTop + 148 * s, 300 * s, 6 * s);

        // Lower-Right: Generously Sized Contact Rows with REAL Vector Icons (Phone, Location Pin, Web Globe!)
        const phoneTxt = data.rsvpPhone || data.shopPhone || "01130183152";
        const rows = [
          { ic: "phone", key: "rsvpPhone", lbl: "رقم الهاتف", txt: phoneTxt },
          { ic: "pin", key: "venue", lbl: "العنوان", txt: data.venue || "القاهرة الجديدة — مصر" },
          { ic: "globe", key: "notes", lbl: "الموقع / رابط الـ QR", txt: data.notes || "www.bushra-studio.com" }
        ].filter((r) => r.txt);

        let ry = h * 0.58;
        rows.forEach((r) => {
          // Subtle metallic icon badge circle
          ctx.save();
          ctx.fillStyle = tpl.light ? "rgba(140, 77, 68, 0.11)" : "rgba(235, 200, 114, 0.14)";
          ctx.strokeStyle = foil; ctx.lineWidth = 2 * s;
          ctx.beginPath(); ctx.arc(rightX - 28 * s, ry, 28 * s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.restore();
          drawVectorIcon(ctx, r.ic, rightX - 28 * s, ry, 30 * s, foil);
          ctx.fillStyle = textColor;
          withFieldStyle(ctx, data, r.key, () => drawFitText(ctx, r.txt, rightX - 76 * s, ry + 2 * s, w * 0.42, "IBM Plex Sans Arabic", 700, 40 * s, 22));
          pushHit(r.key, r.lbl, rightX, ry, w * 0.46, 66 * s, "right");
          ry += 98 * s;
        });
        ctx.restore();

        // Compact Refined vCard 3.0 / Custom QR Badge Nestled Cleanly in Bottom-Left Safe Zone (Clear of Left Waves!)
        if (!data.hideBuiltInQr) {
          const vcard = buildVCardPayload(data);
          const qrImg = ensureQrLoaded(data, () => { if (!isAnimating) renderInvitation(canvas, data, 1, 0); }, vcard);
          const qrSz = 236 * s;
          const qrCx = isModern ? w * 0.155 : w * 0.305;
          const qx = qrCx - qrSz / 2, qy = h * 0.69 - qrSz / 2;
          ctx.save();
          ctx.shadowColor = "rgba(0,0,0,0.34)"; ctx.shadowBlur = 24 * s;
          ctx.fillStyle = "#FFFFFF";
          ctx.strokeStyle = isModern ? "#FFFFFF" : foil; ctx.lineWidth = 4 * s;
          ctx.beginPath(); ctx.roundRect(qx - 16 * s, qy - 16 * s, qrSz + 32 * s, qrSz + 32 * s, 20 * s); ctx.fill(); ctx.stroke();
          ctx.shadowBlur = 0;
          if (qrImg) ctx.drawImage(qrImg, qx, qy, qrSz, qrSz);
          ctx.fillStyle = isModern ? "#E0F2FE" : foil;
          const qrCap = (data.qrLabel || "").trim() || (data.qrMode === "link" ? "امسح لفتح الرابط" : data.qrMode === "upload" ? "امسح الباركود" : "امسح لحفظ الرقم");
          drawFitText(ctx, qrCap, qrCx, qy + qrSz + 46 * s, 290 * s, "IBM Plex Sans Arabic", 700, 26 * s, 16);
          ctx.restore();
        }
      }
    }

    // ===== PHASE 2 ENGINE 3A: LUXURY CURVED-ARC ROUND PACKAGING STICKER (BEHANCE / FREEPIK FOIL SEAL!) =====
    else if (activeLayout === "brand-round-sticker") {
      const cx = w / 2, cy = h / 2, r = Math.min(w, h) * 0.455;
      // Rich matte velvet-emerald packaging backdrop + subtle paper grain
      const bgG = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r * 1.15);
      bgG.addColorStop(0, "#17332A"); bgG.addColorStop(1, "#091713");
      ctx.fillStyle = "#F5EFE6"; ctx.fillRect(0, 0, w, h);

      // Circular Die-Cut Packaging Sticker Disc
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.28)"; ctx.shadowBlur = 34 * s;
      ctx.fillStyle = bgG;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
      // Triple Gold Foil Rim (Outer Solid + Middle Hairline + Inner Dotted Halo!)
      ctx.strokeStyle = foil; ctx.lineWidth = 7 * s; ctx.stroke();
      ctx.lineWidth = 2 * s;
      ctx.beginPath(); ctx.arc(cx, cy, r - 22 * s, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 2.2 * s; ctx.setLineDash([4 * s, 10 * s]);
      ctx.beginPath(); ctx.arc(cx, cy, r - 118 * s, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // REAL ADOBE-ILLUSTRATOR STYLE CURVED ARC TYPOGRAPHY ALONG TOP & BOTTOM PERIMETER!
      const topArcTxt = (data.venue && isMostlyLatin(data.venue)) ? data.venue.toUpperCase() : "THANK YOU FOR YOUR ORDER";
      drawCurvedArcText(ctx, `★  ${topArcTxt}  ★`, cx, cy, r - 66 * s, Math.PI * 0.84, false, `700 ${Math.round(30 * s)}px 'Playfair Display', serif`, "#F9E6A2");
      drawCurvedArcText(ctx, "PREMIUM QUALITY  •  HANDMADE WITH LOVE", cx, cy, r - 64 * s, Math.PI * 0.82, true, `700 ${Math.round(24 * s)}px 'Playfair Display', serif`, "#D8B768");

      // Centerpiece Brand Logo OR Interlocked Serif Monogram Crest
      if (data.shopLogoImg && data.useShopBrand) {
        const lSz = 160 * s;
        ctx.drawImage(data.shopLogoImg, cx - lSz / 2, cy - r * 0.42, lSz, lSz);
      } else {
        ctx.save();
        const my = cy - r * 0.26;
        ctx.fillStyle = "rgba(232, 199, 110, 0.09)";
        ctx.strokeStyle = foil; ctx.lineWidth = 3.2 * s;
        ctx.beginPath(); ctx.arc(cx, my, 74 * s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.lineWidth = 1.6 * s;
        ctx.beginPath(); ctx.arc(cx, my, 62 * s, 0, Math.PI * 2); ctx.stroke();
        [[cx, my - 74 * s], [cx, my + 74 * s], [cx - 74 * s, my], [cx + 74 * s, my]].forEach(([dx, dy]) => {
          ctx.fillStyle = "#FCECB9"; ctx.beginPath(); ctx.arc(dx, dy, 4 * s, 0, Math.PI * 2); ctx.fill();
        });
        const mono = (data.names || "م").trim().slice(0, 1);
        drawEmbossedCalligraphy(ctx, mono, cx, my + 6 * s, 100 * s, "Aref Ruqaa", 700, 82 * s, 36, foil, false, true);
        ctx.restore();
      }

      // Bold Brand Name + Arabic Subtitle + Social Handle Pill
      withFieldStyle(ctx, data, "names", () => drawEmbossedCalligraphy(ctx, data.names || "دار المسك", cx, cy + r * 0.05, r * 1.24, "El Messiri", 700, 92 * s, 38, foil, false, true));
      pushHit("names", "اسم البراند", cx, cy + r * 0.05, r * 1.24, 96 * s);
      ctx.fillStyle = "#E4EFEA";
      withFieldStyle(ctx, data, "subtitle", () => drawFitText(ctx, data.subtitle || "عطور وهدايا فاخرة", cx, cy + r * 0.25, r * 1.15, "IBM Plex Sans Arabic", 600, 32 * s, 18));
      pushHit("subtitle", "وصف البراند", cx, cy + r * 0.25, r * 1.1, 48 * s);
      drawDividerStyle(ctx, "leaf-heart", cx, cy + r * 0.37, r * 0.34, s * 0.85, foil);
      ctx.save(); ctx.direction = "ltr"; ctx.fillStyle = "#F9E6A2";
      withFieldStyle(ctx, data, "notes", () => drawFitText(ctx, (data.notes || data.shopPhone || "darmisk.eg  •  01130183152").replace(/^@/, ""), cx, cy + r * 0.51, r * 1.05, "IBM Plex Sans Arabic", 700, 27 * s, 16));
      pushHit("notes", "رقم التواصل / الحساب", cx, cy + r * 0.51, r * 1.05, 44 * s);
      ctx.restore();
    }

    // ===== PHASE 2 ENGINE 3B: NICHE LUXURY PERFUME / COSMETIC BOTTLE LABEL (BYREDO / JO MALONE STYLE!) =====
    else if (activeLayout === "perfume-product-label") {
      const cx = w / 2;
      const m = 66 * s;
      // Rich cotton-paper label with deep dark charcoal architectural outer border & metallic gold inner trim
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.22)"; ctx.shadowBlur = 32 * s;
      ctx.fillStyle = "#FCF9F2";
      ctx.fillRect(m, m, w - m * 2, h - m * 2);
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#161310"; ctx.lineWidth = 8 * s;
      ctx.strokeRect(m, m, w - m * 2, h - m * 2);
      ctx.strokeStyle = foil; ctx.lineWidth = 2.4 * s;
      ctx.strokeRect(m + 24 * s, m + 24 * s, w - (m + 24 * s) * 2, h - (m + 24 * s) * 2);
      // Four tiny gold corner studs
      [[m + 38 * s, m + 38 * s], [w - m - 38 * s, m + 38 * s], [m + 38 * s, h - m - 38 * s], [w - m - 38 * s, h - m - 38 * s]].forEach(([dx, dy]) => {
        ctx.fillStyle = foil; ctx.beginPath(); ctx.arc(dx, dy, 5 * s, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();

      // Top Luxury Maison Header
      ctx.save(); ctx.direction = "ltr"; ctx.fillStyle = "#161310";
      drawFitText(ctx, (data.venue || "MAISON AL-MISK").toUpperCase(), cx, h * 0.17, w * 0.68, "Playfair Display", 700, 38 * s, 20);
      ctx.restore();
      drawDividerStyle(ctx, "baroque", cx, h * 0.23, w * 0.20, s, foil);

      // Dramatic Calligraphy Fragrance Title
      drawEmbossedCalligraphy(ctx, data.names || "عود السلطان", cx, h * 0.39, w * 0.72, "Aref Ruqaa", 700, 122 * s, 48, foil, true, false);

      // Concentration Subtitle in Tracked Black Serif
      ctx.save(); ctx.direction = "ltr"; ctx.fillStyle = "#161310";
      drawFitText(ctx, (data.subtitle || "EAU DE PARFUM  •  عطر فاخر").toUpperCase(), cx, h * 0.515, w * 0.70, "Playfair Display", 600, 32 * s, 18);
      ctx.restore();

      // Fragrance Pyramid / Notes Box
      ctx.save();
      ctx.strokeStyle = "rgba(22, 19, 16, 0.22)"; ctx.lineWidth = 1.6 * s;
      ctx.beginPath();
      ctx.moveTo(w * 0.22, h * 0.585); ctx.lineTo(w * 0.78, h * 0.585);
      ctx.moveTo(w * 0.22, h * 0.695); ctx.lineTo(w * 0.78, h * 0.695);
      ctx.stroke();
      ctx.fillStyle = "#3A3128";
      ctx.font = `700 ${Math.round(30 * s)}px 'IBM Plex Sans Arabic', sans-serif`;
      wrapText(ctx, data.message || "عود كمبودي  •  عنبر ملكي  •  مسك أبيض", w * 0.64).slice(0, 2).forEach((ln, idx) => {
        ctx.fillText(ln, cx, h * 0.625 + idx * 42 * s, w * 0.66);
      });
      ctx.restore();

      // Authentic Niche Volume & Batch Micro-Footer
      ctx.save(); ctx.direction = "ltr"; ctx.fillStyle = "#161310";
      drawFitText(ctx, data.notes || "100 ML  e  3.4 FL.OZ", cx, h * 0.785, w * 0.64, "Playfair Display", 700, 30 * s, 18);
      ctx.fillStyle = "#6E6254";
      drawFitText(ctx, "CRAFTED WITH FINEST ORIENTAL OILS", cx, h * 0.84, w * 0.64, "Playfair Display", 600, 19 * s, 13);
      ctx.restore();
    }

    // ===== PHASE 2 ENGINE 3C: MODERN DRIBBBLE/BEHANCE CONFERENCE VIP LANYARD PASS (ZERO WEDDING ARCHES!) =====
    else if (activeLayout === "event-lanyard-badge") {
      const cx = w / 2;
      const heroPhoto = (data.subjectImages && data.subjectImages[0]) || data.subjectImage;

      // 1. Sleek Architectural Dark Obsidian Base + Subtle Diagonal Tech Grid Lines
      const bgGrad2 = ctx.createLinearGradient(0, 0, w, h);
      bgGrad2.addColorStop(0, "#0A0E1A"); bgGrad2.addColorStop(0.55, "#11182C"); bgGrad2.addColorStop(1, "#070A12");
      ctx.fillStyle = bgGrad2; ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.strokeStyle = "rgba(249, 230, 162, 0.08)"; ctx.lineWidth = 2 * s;
      for (let i = -6; i < 16; i++) {
        ctx.beginPath(); ctx.moveTo(i * 110 * s, 0); ctx.lineTo(i * 110 * s - 320 * s, h * 0.36); ctx.stroke();
      }
      // Subtle Giant Outlined "VIP" Graphic Watermark behind Header
      ctx.direction = "ltr";
      ctx.strokeStyle = "rgba(249, 230, 162, 0.14)";
      ctx.lineWidth = 3 * s;
      ctx.font = `800 ${Math.round(240 * s)}px 'Playfair Display', sans-serif`;
      ctx.strokeText("VIP", cx, h * 0.20);
      ctx.restore();

      // Die-Cut Realistic Lanyard Punch Slot at Top Center
      ctx.save();
      ctx.fillStyle = "#04060A";
      ctx.strokeStyle = "rgba(249, 230, 162, 0.55)"; ctx.lineWidth = 2.5 * s;
      ctx.beginPath(); ctx.roundRect(cx - 82 * s, 44 * s, 164 * s, 30 * s, 999); ctx.fill(); ctx.stroke();
      ctx.restore();

      // Event Brand Masthead
      ctx.save(); ctx.direction = "ltr"; ctx.fillStyle = "#F9E6A2";
      drawFitText(ctx, (data.venue || "CAIRO TECH SUMMIT 2026").toUpperCase(), cx, h * 0.13, w * 0.82, "Playfair Display", 700, 38 * s, 20);
      ctx.restore();

      // 2. Crisp High-Contrast Light Bento Identity Card in Middle (Modular Dribbble Layout!)
      const cardX = 56 * s, cardY = h * 0.21, cardW = w - 112 * s, cardH = h * 0.56;
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.45)"; ctx.shadowBlur = 36 * s;
      ctx.fillStyle = "#F8FAFC";
      ctx.beginPath(); ctx.roundRect(cardX, cardY, cardW, cardH, 32 * s); ctx.fill();
      ctx.restore();

      // Rounded-Square Attendee Portrait (Top-Center of White Bento Card)
      const pSz = 290 * s, px = cx - pSz / 2, py = cardY + 42 * s;
      ctx.save();
      ctx.beginPath(); ctx.roundRect(px, py, pSz, pSz, 28 * s);
      ctx.save(); ctx.clip();
      if (heroPhoto) drawCoverImage(ctx, heroPhoto, px, py, pSz, pSz, data.photoZoom, data.photoOffsetY);
      else drawPhotoPlaceholder(ctx, px, py, pSz, pSz, { light: true, accent: "#0F172A" }, "صورة المشارك");
      ctx.restore();
      ctx.strokeStyle = "#D8B256"; ctx.lineWidth = 5 * s; ctx.stroke();
      ctx.restore();

      // Giant Bold Attendee Name + High-Contrast Role Pill
      ctx.fillStyle = "#0F172A";
      drawFitText(ctx, data.names || "أ. طارق مصطفى", cx, py + pSz + 56 * s, cardW - 60 * s, "Cairo", 800, 62 * s, 30);

      ctx.save();
      ctx.fillStyle = "#0F172A";
      ctx.beginPath(); ctx.roundRect(cx - 240 * s, py + pSz + 96 * s, 480 * s, 54 * s, 999); ctx.fill();
      ctx.fillStyle = "#F9E6A2";
      drawFitText(ctx, data.subtitle || "متحدث رئيسي • SPEAKER", cx, py + pSz + 124 * s, 440 * s, "IBM Plex Sans Arabic", 800, 26 * s, 16);
      ctx.restore();

      // Modular Bento Tech Footer Inside Card (Left: QR Code | Right: Access Info & Serial ID)
      const footY = py + pSz + 178 * s;
      ctx.strokeStyle = "#E2E8F0"; ctx.lineWidth = 2 * s;
      ctx.beginPath(); ctx.moveTo(cardX + 34 * s, footY); ctx.lineTo(cardX + cardW - 34 * s, footY); ctx.stroke();

      if (!data.hideBuiltInQr) {
        const badgeQr = ensureQrLoaded(data, () => { if (!isAnimating) renderInvitation(canvas, data, 1, 0); }, `BUSHRA-BADGE|${data.names}|${data.subtitle}|${data.notes || "VIP-001"}`);
        const qSz = 148 * s;
        if (badgeQr) ctx.drawImage(badgeQr, cardX + 42 * s, footY + 24 * s, qSz, qSz);
        ctx.strokeStyle = "#CBD5E1"; ctx.lineWidth = 2 * s;
        ctx.strokeRect(cardX + 38 * s, footY + 20 * s, qSz + 8 * s, qSz + 8 * s);
      }

      ctx.save();
      ctx.textAlign = data.hideBuiltInQr ? "center" : "right";
      const infoX = data.hideBuiltInQr ? cx : (cardX + cardW - 42 * s);
      const infoW = data.hideBuiltInQr ? cardW * 0.84 : cardW * 0.56;
      ctx.fillStyle = "#64748B";
      drawFitText(ctx, (data.qrLabel || "").trim() || "تصريح دخول إلكتروني معتمد", infoX, footY + 56 * s, infoW, "IBM Plex Sans Arabic", 700, 23 * s, 14);
      ctx.fillStyle = "#0F172A";
      drawFitText(ctx, data.message || "قاعة المؤتمرات الكبرى — دخول شامل", infoX, footY + 98 * s, infoW, "IBM Plex Sans Arabic", 700, 25 * s, 15);
      ctx.direction = "ltr";
      ctx.fillStyle = "#9A6E1C";
      drawFitText(ctx, `ID: ${data.notes || "VIP-2026-001"}`, infoX, footY + 144 * s, infoW, "Special Elite", 400, 26 * s, 16);
      ctx.restore();

      // 3. Full-Width High-Visibility Gold Access Tier Ribbon at Bottom!
      const stripY = h * 0.805;
      ctx.save();
      ctx.fillStyle = foil;
      ctx.beginPath(); ctx.roundRect(cardX, stripY, cardW, 74 * s, 18 * s); ctx.fill();
      ctx.direction = "ltr";
      ctx.fillStyle = "#0A0E1A";
      drawFitText(ctx, "★   V I P   •   A L L   A C C E S S   ★", cx, stripY + 38 * s, cardW - 40 * s, "Cairo", 800, 34 * s, 18);
      ctx.restore();
    }

    // ===== V26 ENGINE A: PROFESSIONAL CR80 ID CARDS (HORIZONTAL & VERTICAL • FRONT & BACK DUPLEX!) =====
    else if (activeLayout === "id-card-pro") {
      const cx = w / 2;
      const isVertical = h > w;
      const isBack = data.cardSide === "back";
      const iv = tpl.idVariant || "corp-h";
      const heroPhoto = (data.subjectImages && data.subjectImages[0]) || data.subjectImage;
      const primaryCol = tpl.accent || "#0B2147";
      const accentCol = iv === "gym-h" ? "#FACC15" : (iv === "corp-v" ? "#10B981" : (iv === "student-v" ? "#F59E0B" : "#D4A33E"));
      const isDarkCard = !tpl.light;

      // Base Card Stock
      ctx.fillStyle = isDarkCard ? tpl.bg[0] : "#FFFFFF";
      ctx.fillRect(0, 0, w, h);

      if (isBack) {
        // DUPLEX BACK SIDE (Official Terms + Large Scannable QR + Emergency/Contact Footer)
        ctx.fillStyle = primaryCol;
        ctx.fillRect(0, 0, w, isVertical ? h * 0.14 : h * 0.18);
        ctx.fillStyle = accentCol;
        ctx.fillRect(0, isVertical ? h * 0.14 : h * 0.18, w, 10 * s);
        ctx.fillStyle = "#FFFFFF";
        drawFitText(ctx, data.venue || "بطاقة تعريف رسمية", cx, (isVertical ? h * 0.07 : h * 0.09), w * 0.84, "Cairo", 800, 38 * s, 18);

        if (!data.hideBuiltInQr) {
          const backQr = ensureQrLoaded(data, () => { if (!isAnimating) renderInvitation(canvas, data, 1, 0); }, `ID|${data.venue}|${data.names}|${data.notes || "ID-001"}`);
          const qSz = isVertical ? 280 * s : 260 * s;
          const qx = cx - qSz / 2, qy = isVertical ? h * 0.23 : h * 0.27;
          ctx.save();
          ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = accentCol; ctx.lineWidth = 4 * s;
          ctx.beginPath(); ctx.roundRect(qx - 14 * s, qy - 14 * s, qSz + 28 * s, qSz + 28 * s, 20 * s); ctx.fill(); ctx.stroke();
          if (backQr) ctx.drawImage(backQr, qx, qy, qSz, qSz);
          ctx.restore();
        }
        ctx.fillStyle = isDarkCard ? "#F8FAFC" : "#0F172A";
        drawFitText(ctx, data.message || "هذه البطاقة ملك للجهة المصدرة ويجب إعادتها عند الفقد.", cx, isVertical ? h * 0.64 : h * 0.72, w * 0.84, "IBM Plex Sans Arabic", 700, 28 * s, 15);
        ctx.fillStyle = isDarkCard ? "#94A3B8" : "#475569";
        drawFitText(ctx, `ID: ${data.notes || "EMP-2026-001"}  •  ${data.phone || data.shopPhone || "01130183152"}`, cx, isVertical ? h * 0.76 : h * 0.84, w * 0.84, "Cairo", 700, 26 * s, 14);
        ctx.fillStyle = primaryCol;
        ctx.fillRect(0, h - 22 * s, w, 22 * s);
      } else if (isVertical) {
        // VERTICAL CR80 ID CARD (54x85.6mm — Corporate / Student / Clinic)
        // Top Header Wave + Lanyard Punch Mark
        ctx.save();
        ctx.fillStyle = primaryCol;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h * 0.27); ctx.quadraticCurveTo(cx, h * 0.34, 0, h * 0.27); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = accentCol; ctx.lineWidth = 8 * s;
        ctx.beginPath(); ctx.moveTo(0, h * 0.27); ctx.quadraticCurveTo(cx, h * 0.34, w, h * 0.27); ctx.stroke();
        // Die-cut Lanyard Slot
        ctx.fillStyle = "rgba(0,0,0,0.45)";
        ctx.beginPath(); ctx.roundRect(cx - 72 * s, 32 * s, 144 * s, 26 * s, 999); ctx.fill();
        ctx.restore();

        // Org Name + Optional Logo
        if (data.shopLogoImg && data.useShopBrand) {
          ctx.drawImage(data.shopLogoImg, w - 118 * s, 72 * s, 76 * s, 76 * s);
        }
        ctx.fillStyle = "#FFFFFF";
        withFieldStyle(ctx, data, "venue", () => drawFitText(ctx, data.venue || "شركة النور للتكنولوجيا", cx, h * 0.115, w * 0.82, "Cairo", 800, 38 * s, 18));
        pushHit("venue", "اسم الجهة", cx, h * 0.115, w * 0.82, 56 * s);

        // Circular or Rounded-Square Portrait
        const pSz = 340 * s, px = cx - pSz / 2, py = h * 0.185;
        ctx.save();
        ctx.beginPath();
        if (iv === "student-v" || iv === "clinic-v") ctx.roundRect(px, py, pSz, pSz, 34 * s);
        else ctx.arc(cx, py + pSz / 2, pSz / 2, 0, Math.PI * 2);
        ctx.save(); ctx.clip();
        if (heroPhoto) drawCoverImage(ctx, heroPhoto, px, py, pSz, pSz, data.photoZoom, data.photoOffsetY);
        else drawPhotoPlaceholder(ctx, px, py, pSz, pSz, { light: !isDarkCard, accent: primaryCol }, "صورة شخصية");
        ctx.restore();
        ctx.strokeStyle = accentCol; ctx.lineWidth = 8 * s; ctx.stroke();
        ctx.restore();

        // Name + Role Pill + ID # + QR
        ctx.fillStyle = isDarkCard ? "#FFFFFF" : "#0F172A";
        withFieldStyle(ctx, data, "names", () => drawFitText(ctx, data.names || "الاسم الكامل", cx, h * 0.56, w * 0.86, "Cairo", 800, 56 * s, 26));
        pushHit("names", "الاسم", cx, h * 0.56, w * 0.86, 68 * s);

        ctx.save();
        ctx.fillStyle = primaryCol;
        ctx.beginPath(); ctx.roundRect(cx - 260 * s, h * 0.612, 520 * s, 58 * s, 999); ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        withFieldStyle(ctx, data, "subtitle", () => drawFitText(ctx, data.subtitle || "المسمى الوظيفي / الفرقة", cx, h * 0.641, 470 * s, "IBM Plex Sans Arabic", 700, 28 * s, 15));
        ctx.restore();
        pushHit("subtitle", "المسمى / الفرقة", cx, h * 0.641, 480 * s, 58 * s);

        ctx.fillStyle = isDarkCard ? "#CBD5E1" : "#475569";
        withFieldStyle(ctx, data, "message", () => drawFitText(ctx, data.message || "", cx, h * 0.71, w * 0.84, "IBM Plex Sans Arabic", 600, 25 * s, 14));
        pushHit("message", "التفاصيل", cx, h * 0.71, w * 0.84, 42 * s);

        // Footer Bar with QR + ID Number
        const qSz = 148 * s;
        if (!data.hideBuiltInQr) {
          const idQr = ensureQrLoaded(data, () => { if (!isAnimating) renderInvitation(canvas, data, 1, 0); }, `ID|${data.names}|${data.notes || "ID-001"}`);
          ctx.fillStyle = "#FFFFFF"; ctx.fillRect(62 * s, h * 0.765, qSz + 12 * s, qSz + 12 * s);
          if (idQr) ctx.drawImage(idQr, 68 * s, h * 0.765 + 6 * s, qSz, qSz);
        }
        ctx.save();
        ctx.textAlign = "right";
        ctx.fillStyle = accentCol;
        drawFitText(ctx, "الرقم التعريفي / ID", w - 64 * s, h * 0.805, w * 0.50, "IBM Plex Sans Arabic", 700, 24 * s, 14);
        ctx.direction = "ltr";
        ctx.fillStyle = isDarkCard ? "#FFFFFF" : "#0F172A";
        withFieldStyle(ctx, data, "notes", () => drawFitText(ctx, data.notes || "ID-2026-001", w - 64 * s, h * 0.855, w * 0.50, "Special Elite", 700, 34 * s, 18));
        ctx.restore();
        pushHit("notes", "الرقم التعريفي", w - 64 * s, h * 0.855, w * 0.45, 52 * s, "right");

        ctx.fillStyle = primaryCol;
        ctx.fillRect(0, h - 28 * s, w, 28 * s);
      } else {
        // HORIZONTAL CR80 ID CARD (85.6x54mm — Corporate / Academy / Gym)
        ctx.save();
        ctx.fillStyle = primaryCol;
        ctx.fillRect(0, 0, w, h * 0.23);
        ctx.fillStyle = accentCol;
        ctx.fillRect(0, h * 0.23, w, 12 * s);
        if (iv === "gym-h") {
          ctx.fillStyle = "rgba(250, 204, 21, 0.14)";
          ctx.beginPath(); ctx.moveTo(0, h * 0.24); ctx.lineTo(w * 0.22, h * 0.24); ctx.lineTo(w * 0.10, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
        }
        ctx.restore();

        // Top Brand / Organization Header
        if (data.shopLogoImg && data.useShopBrand) {
          ctx.drawImage(data.shopLogoImg, 54 * s, h * 0.045, 110 * s, 110 * s);
        }
        ctx.save();
        ctx.textAlign = "right";
        ctx.fillStyle = iv === "gym-h" ? "#0B0D11" : "#FFFFFF";
        withFieldStyle(ctx, data, "venue", () => drawFitText(ctx, data.venue || "شركة النور للتكنولوجيا", w - 64 * s, h * 0.12, w * 0.72, "Cairo", 800, 48 * s, 24));
        ctx.restore();
        pushHit("venue", "اسم الجهة", w - 64 * s, h * 0.12, w * 0.72, 68 * s, "right");

        // Left Portrait Box
        const pSz = 380 * s, px = 72 * s, py = h * 0.32;
        ctx.save();
        ctx.beginPath();
        if (iv === "corp-h") ctx.arc(px + pSz / 2, py + pSz / 2, pSz / 2, 0, Math.PI * 2);
        else ctx.roundRect(px, py, pSz, pSz, 34 * s);
        ctx.save(); ctx.clip();
        if (heroPhoto) drawCoverImage(ctx, heroPhoto, px, py, pSz, pSz, data.photoZoom, data.photoOffsetY);
        else drawPhotoPlaceholder(ctx, px, py, pSz, pSz, { light: !isDarkCard, accent: primaryCol }, "صورة شخصية");
        ctx.restore();
        ctx.strokeStyle = accentCol; ctx.lineWidth = 8 * s; ctx.stroke();
        ctx.restore();

        // Right Side: Name, Role, Details, ID + QR
        ctx.save();
        ctx.textAlign = "right";
        const rx = w - 72 * s, rMaxW = w * 0.56;
        ctx.fillStyle = isDarkCard ? "#FFFFFF" : "#0F172A";
        withFieldStyle(ctx, data, "names", () => drawFitText(ctx, data.names || "أ. كريم محمود حسن", rx, h * 0.39, rMaxW, "Cairo", 800, 62 * s, 30));
        pushHit("names", "الاسم الكامل", rx, h * 0.39, rMaxW, 74 * s, "right");

        ctx.fillStyle = accentCol;
        withFieldStyle(ctx, data, "subtitle", () => drawFitText(ctx, data.subtitle || "مدير تطوير الأعمال", rx, h * 0.50, rMaxW, "IBM Plex Sans Arabic", 700, 38 * s, 20));
        pushHit("subtitle", "المسمى الوظيفي", rx, h * 0.50, rMaxW, 54 * s, "right");

        ctx.fillStyle = isDarkCard ? "#CBD5E1" : "#475569";
        withFieldStyle(ctx, data, "message", () => drawFitText(ctx, data.message || "", rx, h * 0.61, rMaxW, "IBM Plex Sans Arabic", 600, 30 * s, 16));
        pushHit("message", "التفاصيل", rx, h * 0.61, rMaxW, 46 * s, "right");

        ctx.direction = "ltr";
        ctx.fillStyle = isDarkCard ? "#FDE68A" : primaryCol;
        withFieldStyle(ctx, data, "notes", () => drawFitText(ctx, `ID: ${data.notes || "EMP-2026-041"}`, rx, h * 0.74, rMaxW * 0.65, "Special Elite", 700, 34 * s, 18));
        pushHit("notes", "الرقم التعريفي", rx, h * 0.74, rMaxW * 0.55, 50 * s, "right");
        ctx.restore();

        if (!data.hideBuiltInQr) {
          const idQr = ensureQrLoaded(data, () => { if (!isAnimating) renderInvitation(canvas, data, 1, 0); }, `ID|${data.venue}|${data.names}|${data.notes || "EMP-001"}`);
          const qSz = 166 * s, qx = w * 0.33, qy = h * 0.68;
          ctx.fillStyle = "#FFFFFF"; ctx.fillRect(qx - 8 * s, qy - 8 * s, qSz + 16 * s, qSz + 16 * s);
          if (idQr) ctx.drawImage(idQr, qx, qy, qSz, qSz);
        }

        ctx.fillStyle = primaryCol;
        ctx.fillRect(0, h - 28 * s, w, 28 * s);
      }
    }

    // ===== V26 ENGINE B: CLOTHING & PRODUCT HANG TAGS (50x90mm WITH PUNCH EYELET + CODE-128 BARCODE!) =====
    else if (activeLayout === "hang-tag-pro") {
      const cx = w / 2;
      const isDarkTag = !tpl.light;
      ctx.fillStyle = isDarkTag ? tpl.bg[0] : tpl.bg[0];
      ctx.fillRect(0, 0, w, h);

      // Luxury Double Architectural Frame
      ctx.save();
      ctx.strokeStyle = foil; ctx.lineWidth = 5 * s;
      ctx.strokeRect(42 * s, 42 * s, w - 84 * s, h - 84 * s);
      ctx.lineWidth = 1.6 * s;
      ctx.strokeRect(58 * s, 58 * s, w - 116 * s, h - 116 * s);

      // Realistic Top Hang-Tag Punch Eyelet Ring
      ctx.fillStyle = isDarkTag ? "#020305" : "#E2DDD2";
      ctx.beginPath(); ctx.arc(cx, 136 * s, 34 * s, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = foil; ctx.lineWidth = 7 * s; ctx.stroke();
      ctx.restore();

      // Optional Brand Logo
      if (data.shopLogoImg && data.useShopBrand) {
        ctx.drawImage(data.shopLogoImg, cx - 64 * s, 210 * s, 128 * s, 128 * s);
      }

      // Collection / Sub-tag
      ctx.save(); ctx.direction = "ltr"; ctx.fillStyle = subColor;
      withFieldStyle(ctx, data, "venue", () => drawFitText(ctx, (data.venue || "COLLECTION 2026").toUpperCase(), cx, h * 0.24, w * 0.76, "Playfair Display", 700, 32 * s, 16));
      ctx.restore();
      pushHit("venue", "اسم المجموعة", cx, h * 0.24, w * 0.76, 48 * s);

      // Hero Brand Name
      withFieldStyle(ctx, data, "names", () => drawEmbossedCalligraphy(ctx, data.names || "MAISON NOIR", cx, h * 0.36, w * 0.78, "Playfair Display", 700, 82 * s, 34, foil, !isDarkTag, isDarkTag));
      pushHit("names", "اسم البراند", cx, h * 0.36, w * 0.78, 92 * s);

      drawDividerStyle(ctx, "diamond", cx, h * 0.44, w * 0.28, s, foil);

      // Size & Material Details
      ctx.fillStyle = textColor;
      withFieldStyle(ctx, data, "message", () => drawFitText(ctx, data.message || "المقاس: L • قطن مصري 100%", cx, h * 0.525, w * 0.78, "IBM Plex Sans Arabic", 700, 34 * s, 18));
      pushHit("message", "المقاس والخامة", cx, h * 0.525, w * 0.78, 52 * s);

      // Bold Price Pill
      ctx.save();
      ctx.fillStyle = isDarkTag ? foil : "#0F172A";
      ctx.beginPath(); ctx.roundRect(cx - 210 * s, h * 0.59, 420 * s, 96 * s, 22 * s); ctx.fill();
      ctx.fillStyle = isDarkTag ? "#0B0C10" : "#FDE68A";
      withFieldStyle(ctx, data, "subtitle", () => drawFitText(ctx, data.subtitle || "850 ج.م", cx, h * 0.59 + 49 * s, 380 * s, "Cairo", 800, 56 * s, 28));
      ctx.restore();
      pushHit("subtitle", "السعر", cx, h * 0.59 + 49 * s, 420 * s, 96 * s);

      // Real Scannable Vector Barcode Panel at Bottom
      const bcBoxW = w * 0.76, bcBoxH = 220 * s, bcX = cx - bcBoxW / 2, bcY = h * 0.73;
      ctx.save();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath(); ctx.roundRect(bcX, bcY, bcBoxW, bcBoxH, 16 * s); ctx.fill();
      drawVectorBarcode(ctx, bcX + 26 * s, bcY + 24 * s, bcBoxW - 52 * s, 174 * s, "#0F172A", (data.notes || "MN-2026-L85").trim(), s * 1.15);
      ctx.restore();
      pushHit("notes", "كود الباركود SKU", cx, bcY + 184 * s, bcBoxW, 44 * s);
    }

    // ===== V26 ENGINE C: EVENT & CONCERT TICKETS (180x70mm WITH PERFORATED TEAR-OFF STUB + SERIAL + QR!) =====
    else if (activeLayout === "event-ticket-pro") {
      const isViolet = tpl.ticketVariant === "modern-violet";
      const bgG = ctx.createLinearGradient(0, 0, w, h);
      bgG.addColorStop(0, tpl.bg[0]); bgG.addColorStop(0.55, tpl.bg[1]); bgG.addColorStop(1, tpl.bg[2]);
      ctx.fillStyle = bgG; ctx.fillRect(0, 0, w, h);

      // Perforation Line dividing Main Ticket (Right 72%) and Tear-Off Stub (Left 28%)
      const stubX = w * 0.27;
      ctx.save();
      ctx.strokeStyle = foil; ctx.lineWidth = 4 * s;
      ctx.strokeRect(28 * s, 28 * s, w - 56 * s, h - 56 * s);
      // Dashed tear-off perforation line
      ctx.strokeStyle = "rgba(255,255,255,0.55)"; ctx.lineWidth = 4 * s; ctx.setLineDash([16 * s, 14 * s]);
      ctx.beginPath(); ctx.moveTo(stubX, 28 * s); ctx.lineTo(stubX, h - 28 * s); ctx.stroke();
      ctx.setLineDash([]);
      // Semicircular Ticket Cutout Notches on Top & Bottom of Perforation
      ctx.fillStyle = "#070D1F";
      ctx.beginPath(); ctx.arc(stubX, 28 * s, 28 * s, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(stubX, h - 28 * s, 28 * s, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // LEFT TEAR-OFF STUB: QR Entry + Rotated Serial Number (Auto-Increments in VDP!)
      const stubCx = stubX / 2;
      if (!data.hideBuiltInQr) {
        const tktQr = ensureQrLoaded(data, () => { if (!isAnimating) renderInvitation(canvas, data, 1, 0); }, `TICKET|${data.names}|${data.notes || "TKT-001"}`);
        const qSz = 240 * s;
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath(); ctx.roundRect(stubCx - qSz / 2 - 12 * s, h * 0.14, qSz + 24 * s, qSz + 24 * s, 18 * s); ctx.fill();
        if (tktQr) ctx.drawImage(tktQr, stubCx - qSz / 2, h * 0.14 + 12 * s, qSz, qSz);
      }
      ctx.save();
      ctx.fillStyle = foil; ctx.direction = "ltr";
      withFieldStyle(ctx, data, "notes", () => drawFitText(ctx, data.notes || "TKT-001", stubCx, h * 0.65, stubX * 0.80, "Special Elite", 700, 44 * s, 22));
      ctx.fillStyle = "#FFFFFF";
      drawFitText(ctx, "ADMIT ONE", stubCx, h * 0.78, stubX * 0.76, "Cairo", 800, 28 * s, 16);
      ctx.restore();
      pushHit("notes", "الرقم التسلسلي", stubCx, h * 0.65, stubX * 0.8, 56 * s);

      // RIGHT MAIN TICKET BODY
      const mainCx = stubX + (w - stubX) / 2;
      const mainW = (w - stubX) * 0.86;
      // Top VIP Ribbon Pill
      ctx.save();
      ctx.fillStyle = foil;
      ctx.beginPath(); ctx.roundRect(mainCx - 240 * s, h * 0.10, 480 * s, 58 * s, 999); ctx.fill();
      ctx.fillStyle = isViolet ? "#1E1038" : "#0B1224";
      withFieldStyle(ctx, data, "subtitle", () => drawFitText(ctx, data.subtitle || "تذكرة دخول VIP — مقعد A12", mainCx, h * 0.10 + 30 * s, 440 * s, "Cairo", 800, 28 * s, 16));
      ctx.restore();
      pushHit("subtitle", "فئة التذكرة / المقعد", mainCx, h * 0.135, 480 * s, 60 * s);

      // Event Title
      withFieldStyle(ctx, data, "names", () => drawEmbossedCalligraphy(ctx, data.names || "حفل التخرج السنوي الكبير", mainCx, h * 0.38, mainW, "Cairo", 800, 74 * s, 34, "#FFFFFF", false, true));
      pushHit("names", "اسم الفعالية / الحفل", mainCx, h * 0.38, mainW, 86 * s);

      // Venue + Date Row
      ctx.fillStyle = foil;
      withFieldStyle(ctx, data, "venue", () => drawFitText(ctx, `${data.venue || "قاعة المؤتمرات"}  •  ${formatArabicDate(data.date)}`, mainCx, h * 0.59, mainW, "IBM Plex Sans Arabic", 700, 32 * s, 18));
      pushHit("venue", "المكان والبوابة", mainCx, h * 0.59, mainW, 48 * s);

      // Footer Notes
      ctx.fillStyle = subColor;
      withFieldStyle(ctx, data, "message", () => drawFitText(ctx, data.message || "", mainCx, h * 0.77, mainW, "IBM Plex Sans Arabic", 600, 26 * s, 15));
      pushHit("message", "تعليمات الدخول", mainCx, h * 0.77, mainW, 44 * s);
    }

    // ===== V26 ENGINE D: BOUTIQUE PACKAGING THANK-YOU CARD (90x50mm + DISCOUNT CODE + QR!) =====
    else if (activeLayout === "pkg-thankyou-card") {
      const cx = w / 2;
      ctx.fillStyle = tpl.bg[0]; ctx.fillRect(0, 0, w, h);
      ctx.save();
      ctx.strokeStyle = foil; ctx.lineWidth = 4 * s;
      ctx.strokeRect(38 * s, 38 * s, w - 76 * s, h - 76 * s);
      ctx.lineWidth = 1.4 * s;
      ctx.strokeRect(52 * s, 52 * s, w - 104 * s, h - 104 * s);
      ctx.restore();

      // Right Content Block (70%) + Left QR Block (30%)
      const rightX = w * 0.62, maxW2 = w * 0.62;
      ctx.save(); ctx.direction = "ltr"; ctx.fillStyle = subColor;
      withFieldStyle(ctx, data, "venue", () => drawFitText(ctx, (data.venue || "DAR AL-MISK BOUTIQUE").toUpperCase(), rightX, h * 0.17, maxW2, "Playfair Display", 700, 26 * s, 14));
      ctx.restore();
      pushHit("venue", "اسم البراند", rightX, h * 0.17, maxW2, 42 * s);

      withFieldStyle(ctx, data, "names", () => drawEmbossedCalligraphy(ctx, data.names || "شكراً لطلبك من دار المسك", rightX, h * 0.36, maxW2, "El Messiri", 700, 62 * s, 30, foil, true, false));
      pushHit("names", "رسالة الشكر", rightX, h * 0.36, maxW2, 74 * s);

      ctx.fillStyle = textColor;
      withFieldStyle(ctx, data, "message", () => drawFitText(ctx, data.message || "", rightX, h * 0.54, maxW2, "IBM Plex Sans Arabic", 600, 28 * s, 15));
      pushHit("message", "الرسالة الترحيبية", rightX, h * 0.54, maxW2, 44 * s);

      // Discount Code Pill
      ctx.save();
      ctx.fillStyle = "#8C4D44";
      ctx.beginPath(); ctx.roundRect(rightX - 280 * s, h * 0.63, 560 * s, 68 * s, 999); ctx.fill();
      ctx.fillStyle = "#FFFBF7";
      withFieldStyle(ctx, data, "subtitle", () => drawFitText(ctx, data.subtitle || "كود خصم 15%: VIP15", rightX, h * 0.63 + 35 * s, 520 * s, "Cairo", 800, 28 * s, 15));
      ctx.restore();
      pushHit("subtitle", "كود الخصم", rightX, h * 0.665, 560 * s, 68 * s);

      ctx.fillStyle = subColor;
      withFieldStyle(ctx, data, "notes", () => drawFitText(ctx, data.notes || "", rightX, h * 0.84, maxW2, "Tajawal", 700, 26 * s, 14));
      pushHit("notes", "حسابات التواصل", rightX, h * 0.84, maxW2, 40 * s);

      if (!data.hideBuiltInQr) {
        const pkgQr = ensureQrLoaded(data, () => { if (!isAnimating) renderInvitation(canvas, data, 1, 0); }, data.qrCustomData || data.notes || "https://bushra-invites.pages.dev");
        const qSz = 260 * s, qx = 96 * s, qy = h * 0.28;
        ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = foil; ctx.lineWidth = 3 * s;
        ctx.beginPath(); ctx.roundRect(qx - 14 * s, qy - 14 * s, qSz + 28 * s, qSz + 68 * s, 18 * s); ctx.fill(); ctx.stroke();
        if (pkgQr) ctx.drawImage(pkgQr, qx, qy, qSz, qSz);
        ctx.fillStyle = "#241917";
        drawFitText(ctx, "امسح لمتابعتنا", qx + qSz / 2, qy + qSz + 30 * s, qSz, "IBM Plex Sans Arabic", 700, 22 * s, 13);
      }
    }

    // ===== PHASE 2 ENGINE 3: WEDDING RECEPTION WELCOME BOARD (A3 / 50x70cm PRINT!) =====
    else if (activeLayout === "wedding-welcome-board") {
      const cx = w / 2;
      ctx.save();
      ctx.fillStyle = "rgba(252, 248, 240, 0.72)";
      ctx.beginPath(); ctx.roundRect(w * 0.12, h * 0.10, w * 0.76, h * 0.80, 28 * s); ctx.fill();
      ctx.strokeStyle = foil; ctx.lineWidth = 3.2 * s; ctx.stroke();
      ctx.restore();

      ctx.save(); ctx.direction = "ltr"; ctx.fillStyle = foil;
      drawFitText(ctx, "WELCOME TO OUR WEDDING", cx, h * 0.21, w * 0.66, "Playfair Display", 600, 34 * s, 18);
      ctx.restore();

      ctx.fillStyle = subColor;
      drawFitText(ctx, "أهلاً وسهلاً بضيوفنا الكرام في حفل زفاف", cx, h * 0.285, w * 0.68, "IBM Plex Sans Arabic", 700, 32 * s, 16);

      drawEmbossedCalligraphy(ctx, (data.names || "أحمد & سارة").replace(/\s*&\s*/g, "  و  "), cx, h * 0.44, w * 0.70, "Gulzar", 400, 124 * s, 48, foil, true, false);
      drawDividerStyle(ctx, "baroque", cx, h * 0.555, w * 0.26, s, foil);

      ctx.fillStyle = textColor;
      drawFitText(ctx, formatArabicDate(data.date), cx, h * 0.65, w * 0.66, "IBM Plex Sans Arabic", 700, 36 * s, 18);
      if (data.venue) {
        ctx.fillStyle = subColor;
        drawFitText(ctx, data.venue, cx, h * 0.725, w * 0.66, "IBM Plex Sans Arabic", 600, 30 * s, 16);
      }
      ctx.fillStyle = foil;
      drawFitText(ctx, data.message || "بحضوركم تكتمل فرحتنا وتزدان ليلتنا", cx, h * 0.805, w * 0.66, "Aref Ruqaa", 700, 40 * s, 20);
    }

    // ===== PHASE 2 ENGINE 4: ROUND/SQUARE WEDDING FAVOR TAG & STICKER (12-UP ON A4!) =====
    else if (activeLayout === "wedding-favor-tag") {
      const cx = w / 2, cy = h / 2;
      const r = Math.min(w, h) * 0.42;

      ctx.save();
      ctx.fillStyle = "rgba(252, 248, 240, 0.88)";
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = foil; ctx.lineWidth = 5 * s; ctx.stroke();
      ctx.lineWidth = 1.6 * s;
      ctx.beginPath(); ctx.arc(cx, cy, r - 18 * s, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      ctx.fillStyle = subColor;
      drawFitText(ctx, "شكراً لحضوركم ومشاركتنا فرحتنا", cx, cy - r * 0.46, r * 1.45, "IBM Plex Sans Arabic", 700, 30 * s, 16);

      drawEmbossedCalligraphy(ctx, (data.names || "أحمد & سارة").replace(/\s*&\s*/g, " ♥ "), cx, cy - r * 0.04, r * 1.5, "Gulzar", 400, 96 * s, 38, foil, true, false);
      drawDividerStyle(ctx, "leaf-heart", cx, cy + r * 0.25, r * 0.46, s * 0.9, foil);

      const parts = parseDateParts(data.date);
      ctx.save(); ctx.direction = "ltr"; ctx.fillStyle = textColor;
      drawFitText(ctx, `${parts.day} • ${parts.monthNum} • ${parts.year}`, cx, cy + r * 0.46, r * 1.2, "Playfair Display", 700, 36 * s, 18);
      ctx.restore();
    }

    // ===== PHASE 2B ENGINE 5: RETAIL PRICE & REAL SCANNABLE CODE-128B BARCODE TAG (40 / 60 PER SHEET!) =====
    else if (activeLayout === "retail-price-tag") {
      const pad = 28 * s;
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, w, h);

      // Sleek Dark Retail Header Band with Brand Name
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, w, h * 0.23);
      ctx.fillStyle = "#F5D076";
      ctx.fillRect(0, h * 0.23, w, 6 * s);

      ctx.fillStyle = "#FFFFFF";
      drawFitText(ctx, (data.useShopBrand && data.shopName) ? data.shopName : (data.venue || "دار المسك للعطور"), w / 2, h * 0.118, w * 0.88, "Cairo", 800, 56 * s, 26);

      // Outer crisp hairline print frame
      ctx.strokeStyle = "#CBD5E1"; ctx.lineWidth = 4 * s;
      ctx.strokeRect(pad * 0.4, pad * 0.4, w - pad * 0.8, h - pad * 0.8);

      // Product Name (Right-Aligned Clean Retail Block) + High-Contrast Price Pill (Left!)
      const priceTxt = (data.subtitle || "350 ج.م").trim();
      const pillW = w * 0.34, pillH = h * 0.22;
      const pillX = pad * 1.5, pillY = h * 0.295;
      ctx.save();
      ctx.fillStyle = "#0F172A";
      ctx.beginPath(); ctx.roundRect(pillX, pillY, pillW, pillH, 18 * s); ctx.fill();
      ctx.fillStyle = "#FDE68A";
      withFieldStyle(ctx, data, "subtitle", () => drawFitText(ctx, priceTxt, pillX + pillW / 2, pillY + pillH / 2 + 2 * s, pillW * 0.88, "Cairo", 800, 74 * s, 32));
      pushHit("subtitle", "السعر", pillX + pillW / 2, pillY + pillH / 2, pillW, pillH);
      ctx.restore();

      ctx.save();
      ctx.textAlign = "right";
      ctx.fillStyle = "#0F172A";
      withFieldStyle(ctx, data, "names", () => drawFitText(ctx, data.names || "عود ملكي فاخر 100ml", w - pad * 1.5, h * 0.365, w * 0.54, "Cairo", 800, 62 * s, 28));
      pushHit("names", "اسم المنتج", w - pad * 1.5, h * 0.365, w * 0.54, 72 * s, "right");
      ctx.fillStyle = "#64748B";
      withFieldStyle(ctx, data, "message", () => drawFitText(ctx, data.message || "صُنع في مصر • جودة أصلية", w - pad * 1.5, h * 0.465, w * 0.54, "IBM Plex Sans Arabic", 600, 34 * s, 18));
      pushHit("message", "الوصف / الوزن", w - pad * 1.5, h * 0.465, w * 0.54, 52 * s, "right");
      ctx.restore();

      // Subtle dashed separator
      ctx.save();
      ctx.strokeStyle = "#E2E8F0"; ctx.lineWidth = 3 * s; ctx.setLineDash([12 * s, 8 * s]);
      ctx.beginPath(); ctx.moveTo(pad * 1.5, h * 0.56); ctx.lineTo(w - pad * 1.5, h * 0.56); ctx.stroke();
      ctx.restore();

      // REAL SCANNABLE CODE-128B VECTOR BARCODE + SKU NUMBER!
      const sku = (data.notes || "BSH-2026-104").replace(/[^\x20-\x7E]/g, "").trim() || "BSH-2026-104";
      drawRealCode128Barcode(ctx, sku, w * 0.10, h * 0.60, w * 0.80, h * 0.24, "#0F172A");
      ctx.save();
      ctx.direction = "ltr";
      ctx.fillStyle = "#1E293B";
      drawFitText(ctx, sku, w / 2, h * 0.905, w * 0.80, "Special Elite", 400, 44 * s, 20);
      ctx.restore();
    }

    // ===== PHASE 2B ENGINE 6: 7-THEME SCHOOL NOTEBOOK & TEXTBOOK NAME LABELS (24-UP ON A4 • 300 DPI!) =====
    else if (activeLayout === "school-notebook-label") {
      const sv = tpl.schoolVariant || "classic-blue";
      const heroPhoto = (data.subjectImages && data.subjectImages[0]) || data.subjectImage;
      const themes = {
        "classic-blue":   { outer: "#F0F9FF", grad: ["#2563EB", "#0EA5E9", "#10B981"], card: "#FFFFFF", dash: "#F59E0B", lbl: "#1D4ED8", line: "#93C5FD", txt: "#0F172A", badgeBg: "#FEF3C7", badgeStr: "#F59E0B", dark: false },
        "space-boys":     { outer: "#070D1F", grad: ["#1E3A8A", "#312E81", "#0F172A"], card: "#0F172A", dash: "#38BDF8", lbl: "#38BDF8", line: "#334155", txt: "#F8FAFC", badgeBg: "#1E293B", badgeStr: "#FACC15", dark: true },
        "princess-girls": { outer: "#FFF1F5", grad: ["#EC4899", "#F472B6", "#FBCFE8"], card: "#FFFFFF", dash: "#F472B6", lbl: "#BE185D", line: "#FBCFE8", txt: "#4A044E", badgeBg: "#FCE7F3", badgeStr: "#EC4899", dark: false },
        "football-sport": { outer: "#ECFDF5", grad: ["#15803D", "#16A34A", "#22C55E"], card: "#FFFFFF", dash: "#16A34A", lbl: "#15803D", line: "#86EFAC", txt: "#052E16", badgeBg: "#DCFCE7", badgeStr: "#15803D", dark: false },
        "floral-soft":    { outer: "#FAF6F0", grad: ["#9A5B52", "#C48F84", "#7C9A7E"], card: "#FFFDF9", dash: "#C48F84", lbl: "#8C4D44", line: "#E7D3C9", txt: "#2C1E1A", badgeBg: "#F7EFE5", badgeStr: "#9A5B52", dark: false },
        "minimal-uni":    { outer: "#F8FAFC", grad: ["#0B2147", "#1E3A5F", "#B88926"], card: "#FFFFFF", dash: "#B88926", lbl: "#0B2147", line: "#CBD5E1", txt: "#0F172A", badgeBg: "#F1F5F9", badgeStr: "#0B2147", dark: false },
        "rainbow-kids":   { outer: "#FFFBEB", grad: ["#EF4444", "#F59E0B", "#0EA5E9"], card: "#FFFFFF", dash: "#F59E0B", lbl: "#EA580C", line: "#FDE68A", txt: "#1E293B", badgeBg: "#FEF3C7", badgeStr: "#EC4899", dark: false }
      };
      const th = themes[sv] || themes["classic-blue"];

      ctx.fillStyle = th.outer;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      const gradTop = ctx.createLinearGradient(0, 0, w, h);
      gradTop.addColorStop(0, th.grad[0]); gradTop.addColorStop(0.5, th.grad[1]); gradTop.addColorStop(1, th.grad[2]);
      ctx.fillStyle = gradTop;
      ctx.beginPath(); ctx.roundRect(18 * s, 18 * s, w - 36 * s, h - 36 * s, sv === "minimal-uni" ? 22 * s : 44 * s); ctx.fill();

      ctx.fillStyle = th.card;
      ctx.beginPath(); ctx.roundRect(44 * s, 44 * s, w - 88 * s, h - 88 * s, sv === "minimal-uni" ? 14 * s : 32 * s); ctx.fill();

      ctx.strokeStyle = th.dash; ctx.lineWidth = sv === "minimal-uni" ? 3 * s : 4 * s;
      if (sv !== "minimal-uni") ctx.setLineDash([14 * s, 10 * s]);
      ctx.beginPath(); ctx.roundRect(62 * s, 62 * s, w - 124 * s, h - 124 * s, sv === "minimal-uni" ? 10 * s : 24 * s); ctx.stroke();
      ctx.setLineDash([]);

      // Subtle themed background accents
      if (sv === "space-boys") {
        ctx.fillStyle = "rgba(250, 204, 21, 0.55)";
        [[w * 0.34, h * 0.14, 7], [w * 0.56, h * 0.11, 5], [w * 0.88, h * 0.88, 6], [w * 0.25, h * 0.85, 5], [w * 0.42, h * 0.89, 4]].forEach(([sx, sy, sr]) => {
          ctx.beginPath(); ctx.arc(sx, sy, sr * s, 0, Math.PI * 2); ctx.fill();
        });
      } else if (sv === "princess-girls") {
        ctx.fillStyle = "rgba(244, 114, 182, 0.28)";
        [[w * 0.33, h * 0.14, 14], [w * 0.89, h * 0.86, 16]].forEach(([hx, hy, hr]) => {
          ctx.beginPath(); ctx.arc(hx - hr * 0.4 * s, hy, hr * 0.5 * s, 0, Math.PI * 2); ctx.arc(hx + hr * 0.4 * s, hy, hr * 0.5 * s, 0, Math.PI * 2); ctx.fill();
        });
      }
      ctx.restore();

      // Left Circular Emblem: Student Photo (if uploaded) OR Custom Themed 300 DPI Vector Artwork!
      const badgeX = w * 0.15, badgeY = h * 0.47, badgeR = 142 * s;
      ctx.save();
      ctx.beginPath(); ctx.arc(badgeX, badgeY, badgeR, 0, Math.PI * 2);
      ctx.fillStyle = th.badgeBg; ctx.fill();
      if (heroPhoto) {
        ctx.save(); ctx.clip();
        drawCoverImage(ctx, heroPhoto, badgeX - badgeR, badgeY - badgeR, badgeR * 2, badgeR * 2, data.photoZoom, data.photoOffsetY);
        ctx.restore();
      } else if (sv === "space-boys") {
        // Rocket + Saturn Ring Vector
        ctx.fillStyle = "#F8FAFC";
        ctx.beginPath(); ctx.ellipse(badgeX, badgeY - 12 * s, 36 * s, 68 * s, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#EF4444";
        ctx.beginPath(); ctx.moveTo(badgeX, badgeY - 88 * s); ctx.lineTo(badgeX - 30 * s, badgeY - 40 * s); ctx.lineTo(badgeX + 30 * s, badgeY - 40 * s); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(badgeX - 34 * s, badgeY + 18 * s); ctx.lineTo(badgeX - 60 * s, badgeY + 56 * s); ctx.lineTo(badgeX - 20 * s, badgeY + 46 * s); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(badgeX + 34 * s, badgeY + 18 * s); ctx.lineTo(badgeX + 60 * s, badgeY + 56 * s); ctx.lineTo(badgeX + 20 * s, badgeY + 46 * s); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#38BDF8"; ctx.beginPath(); ctx.arc(badgeX, badgeY - 14 * s, 18 * s, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#FACC15"; ctx.beginPath(); ctx.moveTo(badgeX - 16 * s, badgeY + 54 * s); ctx.lineTo(badgeX, badgeY + 92 * s); ctx.lineTo(badgeX + 16 * s, badgeY + 54 * s); ctx.closePath(); ctx.fill();
      } else if (sv === "princess-girls") {
        // Royal Gold Princess Crown Vector
        ctx.fillStyle = "#F59E0B";
        ctx.beginPath();
        ctx.moveTo(badgeX - 74 * s, badgeY + 42 * s); ctx.lineTo(badgeX - 84 * s, badgeY - 34 * s);
        ctx.lineTo(badgeX - 38 * s, badgeY + 4 * s); ctx.lineTo(badgeX, badgeY - 58 * s);
        ctx.lineTo(badgeX + 38 * s, badgeY + 4 * s); ctx.lineTo(badgeX + 84 * s, badgeY - 34 * s);
        ctx.lineTo(badgeX + 74 * s, badgeY + 42 * s); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#EC4899";
        [badgeX - 84 * s, badgeX, badgeX + 84 * s].forEach((px, idx) => {
          ctx.beginPath(); ctx.arc(px, idx === 1 ? badgeY - 62 * s : badgeY - 38 * s, 11 * s, 0, Math.PI * 2); ctx.fill();
        });
      } else if (sv === "football-sport") {
        // Soccer Ball Vector
        ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 6 * s;
        ctx.beginPath(); ctx.arc(badgeX, badgeY, 74 * s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#0F172A";
        ctx.beginPath();
        for (let k = 0; k < 5; k++) {
          const a = (k * Math.PI * 2) / 5 - Math.PI / 2;
          const px = badgeX + Math.cos(a) * 28 * s, py = badgeY + Math.sin(a) * 28 * s;
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath(); ctx.fill();
      } else if (sv === "floral-soft") {
        // Delicate Botanical Flower Rosette
        ctx.fillStyle = "#E8B4B8";
        for (let k = 0; k < 6; k++) {
          const a = (k * Math.PI) / 3;
          ctx.beginPath(); ctx.ellipse(badgeX + Math.cos(a) * 40 * s, badgeY + Math.sin(a) * 40 * s, 32 * s, 20 * s, a, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = "#D4A33E"; ctx.beginPath(); ctx.arc(badgeX, badgeY, 22 * s, 0, Math.PI * 2); ctx.fill();
      } else if (sv === "minimal-uni") {
        // Clean Graduation Cap Vector
        ctx.fillStyle = "#0B2147";
        ctx.beginPath(); ctx.moveTo(badgeX, badgeY - 46 * s); ctx.lineTo(badgeX + 82 * s, badgeY - 8 * s); ctx.lineTo(badgeX, badgeY + 30 * s); ctx.lineTo(badgeX - 82 * s, badgeY - 8 * s); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#B88926";
        ctx.fillRect(badgeX - 44 * s, badgeY + 26 * s, 88 * s, 26 * s);
      } else if (sv === "rainbow-kids") {
        // Cheerful Rainbow Arc Vector
        [["#EF4444", 78], ["#F59E0B", 62], ["#10B981", 46], ["#0EA5E9", 30]].forEach(([col, rad]) => {
          ctx.strokeStyle = col; ctx.lineWidth = 14 * s;
          ctx.beginPath(); ctx.arc(badgeX, badgeY + 36 * s, rad * s, Math.PI, 0); ctx.stroke();
        });
      } else {
        // Classic Open Book Vector
        ctx.strokeStyle = "#1D4ED8"; ctx.lineWidth = 8 * s; ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(badgeX, badgeY - 40 * s); ctx.lineTo(badgeX, badgeY + 46 * s);
        ctx.moveTo(badgeX, badgeY - 40 * s); ctx.quadraticCurveTo(badgeX - 42 * s, badgeY - 62 * s, badgeX - 78 * s, badgeY - 40 * s);
        ctx.lineTo(badgeX - 78 * s, badgeY + 38 * s); ctx.quadraticCurveTo(badgeX - 42 * s, badgeY + 20 * s, badgeX, badgeY + 46 * s);
        ctx.moveTo(badgeX, badgeY - 40 * s); ctx.quadraticCurveTo(badgeX + 42 * s, badgeY - 62 * s, badgeX + 78 * s, badgeY - 40 * s);
        ctx.lineTo(badgeX + 78 * s, badgeY + 38 * s); ctx.quadraticCurveTo(badgeX + 42 * s, badgeY + 20 * s, badgeX, badgeY + 46 * s);
        ctx.stroke();
      }
      ctx.strokeStyle = th.badgeStr; ctx.lineWidth = 6 * s;
      ctx.beginPath(); ctx.arc(badgeX, badgeY, badgeR, 0, Math.PI * 2); ctx.stroke();

      if (data.notes) {
        ctx.fillStyle = th.lbl;
        ctx.direction = "ltr";
        withFieldStyle(ctx, data, "notes", () => drawFitText(ctx, data.notes, badgeX, badgeY + 195 * s, 260 * s, "Cairo", 800, 36 * s, 18));
      }
      ctx.restore();

      // Structured Arabic Student Fields on Right
      const fields = [
        { key: "names", lbl: "الاســـم :", val: data.names || "" },
        { key: "subtitle", lbl: "الصــف :", val: data.subtitle || "" },
        { key: "message", lbl: "المـادة :", val: data.message || "" },
        { key: "venue", lbl: "المدرسة :", val: data.venue || "" }
      ];
      const rightStart = w - 108 * s;
      const lineLeft = w * 0.285;
      let fy = h * 0.21;
      const rowStep = h * 0.19;
      ctx.save();
      fields.forEach((f) => {
        ctx.fillStyle = th.lbl;
        ctx.textAlign = "right";
        ctx.font = `800 ${Math.round(52 * s)}px 'Cairo', sans-serif`;
        ctx.fillText(f.lbl, rightStart, fy);

        ctx.strokeStyle = th.line; ctx.lineWidth = 4 * s; ctx.setLineDash([10 * s, 10 * s]);
        ctx.beginPath(); ctx.moveTo(lineLeft, fy + 26 * s); ctx.lineTo(rightStart - 210 * s, fy + 26 * s); ctx.stroke();
        ctx.setLineDash([]);

        if (f.val) {
          ctx.fillStyle = th.txt;
          withFieldStyle(ctx, data, f.key, () => drawFitText(ctx, f.val, rightStart - 224 * s, fy - 2 * s, rightStart - 230 * s - lineLeft, "Cairo", 700, 50 * s, 24));
        }
        pushHit(f.key, f.lbl.replace(":", "").trim(), (rightStart - 210 * s + lineLeft) / 2, fy, rightStart - 210 * s - lineLeft, 64 * s);
        fy += rowStep;
      });
      ctx.restore();
    }

    // ===== PHASE 2B ENGINE 7: OFFICIAL UNIVERSITY / SCHOOL ACADEMIC RESEARCH COVER (A4 PORTRAIT!) =====
    else if (activeLayout === "cover-academic-research") {
      const cx = w / 2;
      ctx.fillStyle = "#FCFBF8";
      ctx.fillRect(0, 0, w, h);

      const m = 48 * s;
      ctx.save();
      ctx.strokeStyle = "#0B2147"; ctx.lineWidth = 10 * s;
      ctx.strokeRect(m, m, w - m * 2, h - m * 2);
      ctx.strokeStyle = "#C89B3C"; ctx.lineWidth = 3 * s;
      ctx.strokeRect(m + 18 * s, m + 18 * s, w - (m + 18 * s) * 2, h - (m + 18 * s) * 2);

      ctx.fillStyle = "#0B2147";
      ctx.fillRect(m + 24 * s, m + 24 * s, w - (m + 24 * s) * 2, h * 0.13);
      ctx.fillStyle = "#D4AF37";
      ctx.fillRect(m + 24 * s, m + 24 * s + h * 0.13, w - (m + 24 * s) * 2, 7 * s);

      [[m + 34 * s, h - m - 34 * s], [w - m - 34 * s, h - m - 34 * s]].forEach(([dx, dy]) => {
        ctx.fillStyle = "#C89B3C";
        ctx.beginPath(); ctx.arc(dx, dy, 7 * s, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();

      ctx.fillStyle = "#FAF7EE";
      withFieldStyle(ctx, data, "venue", () => drawFitText(ctx, data.venue || "جامعة القاهرة — كلية الهندسة", cx, m + 24 * s + h * 0.065, w * 0.80, "Cairo", 800, 44 * s, 22));
      pushHit("venue", "الجامعة والكلية", cx, m + 24 * s + h * 0.065, w * 0.78, 76 * s);

      const crestY = h * 0.275;
      if (data.shopLogoImg && data.useShopBrand) {
        const lSz = 165 * s;
        ctx.drawImage(data.shopLogoImg, cx - lSz / 2, crestY - lSz / 2, lSz, lSz);
      } else {
        ctx.save();
        ctx.translate(cx, crestY);
        ctx.strokeStyle = "#C89B3C"; ctx.lineWidth = 3.5 * s;
        for (let k = 0; k < 2; k++) {
          ctx.save(); ctx.rotate((k * Math.PI) / 4);
          ctx.strokeRect(-56 * s, -56 * s, 112 * s, 112 * s);
          ctx.restore();
        }
        ctx.fillStyle = "#0B2147";
        ctx.beginPath(); ctx.arc(0, 0, 40 * s, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#F9E6A2";
        drawFitText(ctx, "بحث", 0, 2 * s, 68 * s, "Aref Ruqaa", 700, 34 * s, 18);
        ctx.restore();
      }

      ctx.fillStyle = "#9A6E1C";
      drawFitText(ctx, "بحث أكاديمي / مشروع تخرج بعنوان", cx, h * 0.375, w * 0.72, "IBM Plex Sans Arabic", 700, 28 * s, 16);

      const boxY = h * 0.402, boxH = h * 0.188;
      ctx.save();
      ctx.fillStyle = "rgba(11, 33, 71, 0.045)";
      ctx.strokeStyle = "#0B2147"; ctx.lineWidth = 3 * s;
      ctx.beginPath(); ctx.roundRect(w * 0.11, boxY, w * 0.78, boxH, 18 * s); ctx.fill(); ctx.stroke();
      withFieldStyle(ctx, data, "names", (ov) => {
        const nf = (ov && ov.font && ov.font !== "auto") ? ov.font : "El Messiri";
        const ns = Math.round(52 * s * ((ov && ov.sizeScale) || 1));
        ctx.fillStyle = (ov && ov.color) ? ov.color : "#0B2147";
        ctx.font = `800 ${ns}px '${nf}', 'Cairo', sans-serif`;
        const titleLines = wrapText(ctx, data.names || "عنوان البحث الأكاديمي", w * 0.70).slice(0, 3);
        const tStart = boxY + boxH / 2 - ((titleLines.length - 1) * 68 * s) / 2;
        titleLines.forEach((ln, i) => ctx.fillText(ln, cx, tStart + i * 68 * s, w * 0.72));
      });
      pushHit("names", "عنوان البحث", cx, boxY + boxH / 2, w * 0.76, boxH);
      ctx.restore();

      const infoY = h * 0.628;
      ctx.save();
      ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#CBD5E1"; ctx.lineWidth = 2.4 * s;
      ctx.beginPath(); ctx.roundRect(w * 0.14, infoY, w * 0.72, h * 0.158, 16 * s); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0B2147";
      withFieldStyle(ctx, data, "subtitle", () => drawFitText(ctx, data.subtitle || "إعداد الطالب / أحمد محمد علي", cx, infoY + h * 0.050, w * 0.66, "Cairo", 800, 34 * s, 18));
      pushHit("subtitle", "اسم الطالب", cx, infoY + h * 0.050, w * 0.68, 62 * s);
      ctx.strokeStyle = "#E2E8F0"; ctx.lineWidth = 2 * s;
      ctx.beginPath(); ctx.moveTo(w * 0.22, infoY + h * 0.084); ctx.lineTo(w * 0.78, infoY + h * 0.084); ctx.stroke();
      ctx.fillStyle = "#475569";
      withFieldStyle(ctx, data, "message", () => drawFitText(ctx, data.message || "تحت إشراف الأستاذ الدكتور / محمود عبد الرحمن", cx, infoY + h * 0.120, w * 0.66, "IBM Plex Sans Arabic", 700, 29 * s, 16));
      pushHit("message", "اسم المشرف", cx, infoY + h * 0.120, w * 0.68, 60 * s);
      ctx.restore();

      ctx.save();
      ctx.fillStyle = "#0B2147";
      ctx.beginPath(); ctx.roundRect(w * 0.24, h * 0.818, w * 0.52, 54 * s, 999); ctx.fill();
      ctx.fillStyle = "#F9E6A2";
      withFieldStyle(ctx, data, "notes", () => drawFitText(ctx, data.notes || "العام الدراسي 2026 / 2027", cx, h * 0.818 + 28 * s, w * 0.46, "Cairo", 700, 26 * s, 16));
      pushHit("notes", "العام الدراسي", cx, h * 0.818 + 28 * s, w * 0.52, 58 * s);
      ctx.restore();
    }

    // ===== PHASE 2B ENGINE 8: MODERN TEACHER STUDY GUIDE / NOTEBOOK COVER (A4 PORTRAIT + PHOTO!) =====
    else if (activeLayout === "cover-teacher-notes") {
      const cx = w / 2;
      const heroPhoto = (data.subjectImages && data.subjectImages[0]) || data.subjectImage;
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      const gTop = ctx.createLinearGradient(0, 0, w, h * 0.44);
      gTop.addColorStop(0, "#0A2540"); gTop.addColorStop(1, "#0F5B6B");
      ctx.fillStyle = gTop;
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h * 0.34);
      ctx.lineTo(0, h * 0.43); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#E3B857";
      ctx.beginPath();
      ctx.moveTo(0, h * 0.43); ctx.lineTo(w, h * 0.34);
      ctx.lineTo(w, h * 0.354); ctx.lineTo(0, h * 0.444); ctx.closePath(); ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.fillStyle = "rgba(255,255,255,0.14)";
      ctx.strokeStyle = "#E3B857"; ctx.lineWidth = 2.2 * s;
      ctx.beginPath(); ctx.roundRect(cx - 210 * s, h * 0.055, 420 * s, 50 * s, 999); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FDE68A";
      drawFitText(ctx, "مذكرة الشرح والتدريبات", cx, h * 0.055 + 26 * s, 380 * s, "Cairo", 800, 26 * s, 15);
      ctx.restore();

      ctx.save();
      withFieldStyle(ctx, data, "names", (ov) => {
        const nf = (ov && ov.font && ov.font !== "auto") ? ov.font : "Cairo";
        const ns = Math.round(78 * s * ((ov && ov.sizeScale) || 1));
        ctx.fillStyle = (ov && ov.color) ? ov.color : "#FFFFFF";
        ctx.font = `800 ${ns}px '${nf}', sans-serif`;
        const subjLines = wrapText(ctx, data.names || "سلسلة المتفوق في اللغة العربية", w * 0.84).slice(0, 2);
        subjLines.forEach((ln, idx) => ctx.fillText(ln, cx, h * 0.168 + idx * 96 * s, w * 0.86));
      });
      pushHit("names", "عنوان المادة", cx, h * 0.21, w * 0.84, 170 * s);
      ctx.restore();

      const pR = 160 * s, pY = h * 0.465;
      ctx.save();
      ctx.shadowColor = "rgba(10, 37, 64, 0.28)"; ctx.shadowBlur = 32 * s;
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath(); ctx.arc(cx, pY, pR + 14 * s, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#E3B857"; ctx.lineWidth = 6 * s; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, pY, pR, 0, Math.PI * 2); ctx.clip();
      if (heroPhoto) {
        drawCoverImage(ctx, heroPhoto, cx - pR, pY - pR, pR * 2, pR * 2, data.photoZoom || 100, data.photoOffsetY || 0);
      } else {
        drawPhotoPlaceholder(ctx, cx - pR, pY - pR, pR * 2, pR * 2, { light: true, accent: "#0F5B6B" }, "صورة المدرس");
      }
      ctx.restore();

      ctx.save();
      ctx.fillStyle = "#0F5B6B";
      ctx.beginPath(); ctx.roundRect(w * 0.14, h * 0.625, w * 0.72, 66 * s, 16 * s); ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      withFieldStyle(ctx, data, "subtitle", () => drawFitText(ctx, data.subtitle || "الصف الثالث الثانوي — الفصل الدراسي الأول", cx, h * 0.625 + 34 * s, w * 0.66, "Cairo", 800, 34 * s, 18));
      pushHit("subtitle", "الصف الدراسي", cx, h * 0.625 + 34 * s, w * 0.72, 68 * s);
      ctx.restore();

      ctx.fillStyle = "#0A2540";
      withFieldStyle(ctx, data, "venue", () => drawFitText(ctx, data.venue || "إعداد الأستاذ / طارق مصطفى", cx, h * 0.725, w * 0.82, "El Messiri", 700, 56 * s, 26));
      pushHit("venue", "اسم الأستاذ", cx, h * 0.725, w * 0.80, 68 * s);

      ctx.fillStyle = "#475569";
      withFieldStyle(ctx, data, "message", () => drawFitText(ctx, data.message || "شرح مبسّط • تدريبات شاملة • نماذج امتحانات", cx, h * 0.79, w * 0.82, "IBM Plex Sans Arabic", 700, 30 * s, 16));
      pushHit("message", "مميزات المذكرة", cx, h * 0.79, w * 0.80, 52 * s);

      ctx.fillStyle = "#0A2540";
      ctx.fillRect(0, h * 0.885, w, h * 0.115);
      ctx.fillStyle = "#E3B857";
      ctx.fillRect(0, h * 0.885, w, 6 * s);
      const tPhone = data.notes || data.rsvpPhone || data.shopPhone || "01130183152";
      drawVectorIcon(ctx, "phone", cx + 220 * s, h * 0.942, 34 * s, "#FDE68A");
      ctx.save(); ctx.direction = "rtl"; ctx.fillStyle = "#FFFFFF";
      withFieldStyle(ctx, data, "notes", () => drawFitText(ctx, `للحجز والاستفسار:  \u2066${tPhone}\u2069`, cx - 12 * s, h * 0.944, w * 0.78, "Cairo", 800, 36 * s, 20));
      pushHit("notes", "رقم التواصل", cx, h * 0.944, w * 0.78, 66 * s);
      ctx.restore();
    }

    // ===== LAYOUT 9: STUDIO ARTWORK CENTERED (Mathematically Centered Inside Every Wedding Frame + Exact Tap-to-Edit Hits!) =====
    else {
      const zone = ART_SAFE_ZONES[tpl.artSrc] || { cx: 0.50, top: 0.22, midY: 0.50, maxW: 0.60, rot: 0, scale: 0.92 };
      const cx = w * zone.cx;
      const maxW = w * (isWide ? Math.min(0.70, zone.maxW + 0.08) : zone.maxW);
      const startY = h * (isWide ? 0.16 : zone.top);
      const centerY = (!isWide && zone.midY) ? (h * zone.midY) : null;
      const zoneScale = s * (isWide ? 0.88 : (zone.scale || 0.92));

      ctx.save();
      if (zone.rot && !isWide) {
        ctx.translate(cx, h * 0.47);
        ctx.rotate(zone.rot);
        ctx.translate(-cx, -h * 0.47);
      }
      drawUnifiedTypographyBlock(ctx, {
        cx, startY, centerY, maxW, s: zoneScale, isWide, tpl, foil, data, textColor, subColor,
        compact: isWide || Boolean(zone.compact), hideHeader: false, showOrnament: !zone.rot,
        pushHit: !zone.rot ? pushHit : null
      });
      ctx.restore();
    }

    // Subtle Shimmer Particles (Animated Digital Invitations ONLY — Never Draw Toner Specks on Print Certificates / Business Cards / Stickers!)
    const skipParticles = ratioDim.isPrint || ["certificate-a4", "business-card", "business-card-modern", "brand-round-sticker", "perfume-product-label", "event-lanyard-badge", "id-card-pro", "hang-tag-pro", "event-ticket-pro", "pkg-thankyou-card", "retail-price-tag", "school-notebook-label", "cover-academic-research", "cover-teacher-notes", "newspaper-frontpage", "friendship-receipt"].includes(activeLayout);
    if (!skipParticles) {
      ctx.save();
      particles.forEach((p) => {
        const py = ((p.y - (timeMs * p.speedY) / 16) % 1 + 1) % 1;
        ctx.fillStyle = tpl.accent;
        ctx.globalAlpha = Math.max(0.05, 0.16 + 0.18 * Math.sin(timeMs * 0.003 + p.phase));
        ctx.beginPath(); ctx.arc(p.x * w, py * h, p.r * s, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
    }

    // Optional Scannable QR Code (for invitations/posters — never duplicates built-in QR on Business Cards / VIP Badges / ID Cards / Tickets!)
    const hasBuiltInQr = ["business-card", "business-card-modern", "event-lanyard-badge", "id-card-pro", "event-ticket-pro", "pkg-thankyou-card", "certificate-a4"].includes(activeLayout);
    if (data.showQr && !hasBuiltInQr) {
      const qrImg = ensureQrLoaded(data, () => { if (!isAnimating) renderInvitation(canvas, data, 1, 0); });
      const qrSize = Math.round((isWide ? 100 : 120) * s);
      const qx = activeLayout === "photo-arch-split" ? w * 0.74 - qrSize / 2 : w / 2 - qrSize / 2;
      const qy = h - qrSize - (data.showWatermark ? 142 : 102) * s;
      ctx.save();
      ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = foil; ctx.lineWidth = 2.2 * s;
      ctx.beginPath(); ctx.roundRect(qx - 8 * s, qy - 8 * s, qrSize + 16 * s, qrSize + 40 * s, 12 * s); ctx.fill(); ctx.stroke();
      if (qrImg) ctx.drawImage(qrImg, qx, qy, qrSize, qrSize);
      ctx.fillStyle = "#111827";
      const invQrCap = (data.qrLabel || "").trim() || (data.qrMode === "link" ? "امسح لفتح الرابط" : data.qrMode === "upload" ? "امسح الباركود" : (data.mapUrl ? "امسح للوكيشن" : "باركود الدعوة"));
      drawFitText(ctx, invQrCap, qx + qrSize / 2, qy + qrSize + 18 * s, qrSize + 10 * s, "IBM Plex Sans Arabic", 700, 16 * s, 11);
      ctx.restore();
    }

    // Anti-Tamper Server-Verified VIP & Watermark Enforcement (Immune to DevTools Inspect!)
    const verifiedVipNow = isVipActiveNow();
    const verifiedProNow = isPrintProActiveNow();

    // Watermark (Free version) or VIP Preview Ribbon (cleanly positioned above watermark — zero top overlap!)
    if (tpl.vip && !verifiedVipNow) {
      ctx.save();
      ctx.fillStyle = "rgba(7, 13, 31, 0.84)";
      ctx.strokeStyle = "rgba(249, 230, 162, 0.55)";
      ctx.lineWidth = 1.6 * s;
      const pillW = 450 * s, pillH = 46 * s;
      const pillY = h - 136 * s;
      ctx.beginPath(); ctx.roundRect(w / 2 - pillW / 2, pillY, pillW, pillH, 999); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F9E6A2";
      ctx.font = `800 ${Math.round(22 * s)}px 'Tajawal', sans-serif`;
      ctx.fillText("معاينة قالب VIP — فعّل للتحميل بدون شعار", w / 2, pillY + pillH / 2 + 1 * s);
      ctx.restore();
    }

    // White-Label Brand allowed on export ONLY for verified PrintPro / Trial users (preview allowed on screen!)
    const allowShopBrandHere = Boolean(data.useShopBrand && (data.shopName || data.shopPhone) && (!data._forExport || verifiedProNow));
    // Non-VIP users ALWAYS get Bushra watermark (cannot be bypassed by toggling checkbox via Inspect Element!)
    const mustDrawBushraWatermark = !allowShopBrandHere && (Boolean(data.showWatermark) || (!verifiedVipNow && !data._proofWatermarkBypass));

    if (allowShopBrandHere) {
      const wmY = activeLayout === "cover-academic-research"
        ? (h - 90 * s)
        : (activeLayout === "cover-teacher-notes"
          ? (h * 0.855)
          : (activeLayout === "certificate-a4"
            ? (h - 76 * s)
            : (activeLayout === "perfume-product-label"
              ? (h - 112 * s)
              : (activeLayout === "school-notebook-label" ? (h - 84 * s) : (h - 50 * s)))));
      ctx.globalAlpha = 0.86;
      ctx.font = `700 ${Math.round(21 * s)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = foil;
      const shopLine = [data.shopName, data.shopPhone].filter(Boolean).join("  •  ");
      ctx.fillText(shopLine, w / 2, wmY);
    } else if (mustDrawBushraWatermark) {
      const wmY = activeLayout === "cover-academic-research"
        ? (h - 90 * s)
        : (activeLayout === "cover-teacher-notes"
          ? (h * 0.855)
          : (activeLayout === "certificate-a4"
            ? (h - 76 * s)
            : (activeLayout === "perfume-product-label"
              ? (h - 112 * s)
              : (activeLayout === "school-notebook-label" ? (h - 84 * s) : (h - 54 * s)))));
      ctx.globalAlpha = 0.78;
      ctx.font = `700 ${Math.round(22 * s)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = foil;
      ctx.fillText(`✨ صُمم عبر ${CFG.brandNameAr || "بُشرى"} • ${CFG.domainLabel || "bushra-invites.pages.dev"}`, w / 2, wmY);
    }

    // Fallback Tap-to-Edit Hit Regions for Templates that didn't register custom print regions (Covers Events, Stickers, Teacher Cover, Retail Tags, Badges!)
    if (trackHits && canvasHitRegions.length === 0) {
      pushHit("venue", "العنوان / الجهة / المكان", w * 0.5, h * 0.14, w * 0.78, h * 0.12);
      pushHit("names", "الاسم / العنوان الرئيسي", w * 0.5, h * 0.38, w * 0.82, h * 0.18);
      pushHit("subtitle", "الوصف / السعر / الصفة", w * 0.5, h * 0.56, w * 0.78, h * 0.12);
      pushHit("message", "التفاصيل / النص", w * 0.5, h * 0.72, w * 0.78, h * 0.12);
      pushHit("notes", "رقم التواصل / الكود / الملاحظات", w * 0.5, h * 0.88, w * 0.78, h * 0.11);
    }

    // Highlight Tapped Template Field cleanly on Live Preview Only (NEVER exported!)
    if (trackHits && state.activeTapField) {
      const hitReg = canvasHitRegions.find((r) => r.key === state.activeTapField);
      if (hitReg) {
        ctx.save();
        ctx.strokeStyle = "rgba(249, 230, 162, 0.92)";
        ctx.lineWidth = Math.max(2, 3 * s);
        ctx.setLineDash([10 * s, 6 * s]);
        ctx.beginPath();
        ctx.roundRect(hitReg.x - 8 * s, hitReg.y - 6 * s, hitReg.w + 16 * s, hitReg.h + 12 * s, 12 * s);
        ctx.stroke();
        ctx.restore();
      }
    }

    // V23: Draggable Free Text Overlay Layers (Rendered at Full 300 DPI in Preview, PNG, PDF, Client Proof & Print Sheets!)
    const layers = Array.isArray(data.freeTextLayers) ? data.freeTextLayers : [];
    layers.forEach((layer) => {
      if (!layer || !layer.text) return;
      if (tpl.hasBack && layer.side && layer.side !== "all" && layer.side !== (data.cardSide || "front")) return;
      const lx = Math.max(0.05, Math.min(0.95, Number(layer.x ?? 0.5))) * w;
      const ly = Math.max(0.05, Math.min(0.95, Number(layer.y ?? 0.5))) * h;
      const fontPx = Math.round((Number(layer.size) || 44) * s);
      const fontFam = (layer.font && layer.font !== "auto") ? layer.font : "Cairo";
      ctx.save();
      ctx.globalAlpha = 1;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.direction = "rtl";
      ctx.font = `800 ${fontPx}px '${fontFam}', 'Cairo', 'Tajawal', sans-serif`;
      const metrics = ctx.measureText(layer.text);
      const textW = Math.min(w * 0.88, Math.max(80 * s, metrics.width));
      const padX = 24 * s, padY = 14 * s;
      const boxW = textW + padX * 2;
      const boxH = fontPx * 1.32 + padY * 2;
      const bx = lx - boxW / 2;
      const by = ly - boxH / 2;

      if (layer.hasBg) {
        ctx.fillStyle = layer.bgColor || "#0B152A";
        ctx.shadowColor = "rgba(0,0,0,0.28)";
        ctx.shadowBlur = 14 * s;
        ctx.beginPath();
        ctx.roundRect(bx, by, boxW, boxH, 16 * s);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = "rgba(249, 230, 162, 0.45)";
        ctx.lineWidth = Math.max(1.5, 2 * s);
        ctx.stroke();
      }

      ctx.fillStyle = layer.color || "#FFFFFF";
      ctx.fillText(layer.text, lx, ly + 1 * s, w * 0.86);

      if (trackHits) {
        canvasHitRegions.push({ type: "free", id: layer.id, x: bx, y: by, w: boxW, h: boxH });
        if (layer.id === state.selectedFreeTextId) {
          ctx.strokeStyle = "#F9E6A2";
          ctx.lineWidth = Math.max(2.2, 3 * s);
          ctx.setLineDash([8 * s, 5 * s]);
          ctx.beginPath();
          ctx.roundRect(bx - 6 * s, by - 6 * s, boxW + 12 * s, boxH + 12 * s, 18 * s);
          ctx.stroke();
          ctx.setLineDash([]);
          // Corner Delete (×) Badge
          const delR = 19 * s;
          const delX = bx - 4 * s;
          const delY = by - 4 * s;
          ctx.fillStyle = "#DC2626";
          ctx.beginPath(); ctx.arc(delX, delY, delR, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2.5 * s; ctx.stroke();
          ctx.fillStyle = "#FFFFFF";
          ctx.font = `800 ${Math.round(24 * s)}px 'Cairo', sans-serif`;
          ctx.fillText("×", delX, delY + 1 * s);
          activeFreeTextDeleteBtn = { id: layer.id, cx: delX, cy: delY, r: delR * 1.45 };
        }
      }
      ctx.restore();
    });

    // VistaPrint / InDesign-Grade Live Pre-Press Bleed (3mm) & Safe-Zone Overlay (NEVER exported to file!)
    if (data.showBleedGuides && !data._forExport) {
      const bleedPx = Math.round(Math.min(w, h) * 0.032);
      const safePx = Math.round(Math.min(w, h) * 0.068);
      ctx.save();
      // Magenta solid Trim Line
      ctx.strokeStyle = "rgba(236, 72, 153, 0.92)";
      ctx.lineWidth = Math.max(2, 3 * s);
      ctx.strokeRect(bleedPx, bleedPx, w - bleedPx * 2, h - bleedPx * 2);
      // Cyan dashed Safe Zone (keep text inside!)
      ctx.strokeStyle = "rgba(56, 189, 248, 0.92)";
      ctx.lineWidth = Math.max(2, 2.6 * s);
      ctx.setLineDash([12 * s, 8 * s]);
      ctx.strokeRect(safePx, safePx, w - safePx * 2, h - safePx * 2);
      ctx.setLineDash([]);
      // Compact Pre-Press Legend Pill at top-center
      ctx.fillStyle = "rgba(7, 13, 31, 0.88)";
      ctx.beginPath(); ctx.roundRect(w / 2 - 230 * s, bleedPx + 10 * s, 460 * s, 38 * s, 999); ctx.fill();
      ctx.fillStyle = "#38BDF8";
      ctx.font = `800 ${Math.round(18 * s)}px 'Tajawal', sans-serif`;
      ctx.fillText("خط أزرق: منطقة الأمان (Safe)  •  خط وردي: خط القص (Trim 3mm)", w / 2, bleedPx + 30 * s);
      ctx.restore();
    }

    ctx.restore();
  }

  function pulsePreview() {
    const wrap = $("preview-frame-wrap");
    if (!wrap) return;
    wrap.classList.remove("pulse-update");
    void wrap.offsetWidth;
    wrap.classList.add("pulse-update");
  }

  function renderMultiPhotoSlots() {
    const bar = $("multi-photo-bar");
    const slotsEl = $("multi-photo-slots");
    if (!bar || !slotsEl) return;
    const tpl = getTemplate();
    const count = tpl.photoCount || 1;
    const isMulti = count > 1;
    const isPrintNoPhoto = (state.occasion === "certificates" || state.occasion === "business") && !tpl.hasPhoto;
    bar.classList.toggle("hidden", !isMulti);
    $("subject-photo-bar")?.classList.toggle("hidden", isMulti || isPrintNoPhoto);
    if (!isMulti) return;

    if ($("multi-photo-title")) $("multi-photo-title").textContent = `صور الكولاج (${count} صور)`;
    slotsEl.style.gridTemplateColumns = `repeat(${count}, 1fr)`;
    slotsEl.innerHTML = "";

    for (let i = 0; i < count; i++) {
      const img = state.subjectImages[i];
      const slot = document.createElement("label");
      slot.className = "mphoto-slot" + (img ? " filled" : "");
      if (img) slot.style.backgroundImage = `url('${img.src}')`;
      slot.innerHTML = `
        ${img ? "" : `<svg class="ic" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><span>صورة ${i + 1}</span>`}
        <span class="mphoto-slot-num">${i + 1}</span>
        ${img ? `<button type="button" class="mphoto-slot-clear" data-clear-idx="${i}" title="حذف">✕</button>` : ""}
        <input type="file" accept="image/*" hidden data-slot-idx="${i}" />
      `;
      const input = slot.querySelector("input");
      input.addEventListener("change", (ev) => {
        const file = ev.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const loaded = new Image();
          loaded.onload = () => {
            state.subjectImages[i] = loaded;
            if (i === 0) state.subjectImage = loaded;
            renderMultiPhotoSlots();
            redraw();
            pulsePreview();
          };
          loaded.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
      const clearBtn = slot.querySelector(".mphoto-slot-clear");
      if (clearBtn) {
        clearBtn.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          state.subjectImages[i] = null;
          if (i === 0) state.subjectImage = null;
          renderMultiPhotoSlots();
          redraw();
        });
      }
      slotsEl.appendChild(slot);
    }
  }

  function updateDrawerSummaries() {
    const activePreset = TYPO_PRESETS[state.typoPreset] || TYPO_PRESETS["gulf-royal"];
    if ($("summary-typo")) $("summary-typo").textContent = `${activePreset.label} • ${state.fontScale}%`;

    const photoLabels = {
      auto: "قالب فني", "groom-side-split": "بورتريه جانبي", "cinematic-photo": "سينمائي منقّط",
      "blurred-mini-arch": "مموه + قوس", "polaroid-collage": "بولارويد جانبي",
      "couple-arch": "علوية + قوس", "baby-wreath": "دائرة مقوّسة"
    };
    if ($("summary-photo")) $("summary-photo").textContent = photoLabels[state.photoLayout] || "قالب فني";

    const rObj = RATIOS[state.ratio] || RATIOS["9:16"];
    if ($("summary-ratio")) $("summary-ratio").textContent = rObj.label || state.ratio;

    if ($("summary-voice")) $("summary-voice").textContent = state.voiceBlob ? "مجهّز ✓" : "حصري";
    const tplForQr = getTemplate(state.templateId);
    const isBuiltInQrTpl = ["business-card", "business-card-modern", "event-lanyard-badge", "id-card-pro", "event-ticket-pro", "pkg-thankyou-card"].includes(tplForQr.layout);
    const isQrVisibleNow = (isBuiltInQrTpl && !state.hideBuiltInQr && !(tplForQr.hasBack && state.cardSide === "back")) || (state.showQr && !isBuiltInQrTpl);

    if ($("summary-qr")) {
      if (state.qrMode === "upload" && state.qrCustomImg) $("summary-qr").textContent = "صورة مرفوعة ✓";
      else if (state.qrMode === "link" && state.qrCustomData.trim()) $("summary-qr").textContent = "رابط مخصص ✓";
      else if (isQrVisibleNow) $("summary-qr").textContent = "تلقائي ✓";
      else $("summary-qr").textContent = "اختياري";
    }

    // Toggle built-in QR hide checkbox vs invitation show-QR checkbox cleanly
    $("toggle-qr-wrap")?.classList.toggle("hidden", isBuiltInQrTpl);
    $("toggle-hide-builtin-qr-wrap")?.classList.toggle("hidden", !isBuiltInQrTpl);

    // Update Live Contextual QR Explainer Strip Right Below the Canvas!
    const qrBar = $("qr-context-bar");
    if (qrBar) {
      qrBar.classList.toggle("hidden", !isQrVisibleNow);
      if (isQrVisibleNow) {
        const titleEl = $("qr-context-title"), descEl = $("qr-context-desc");
        if (state.qrMode === "upload" && state.qrCustomImg) {
          titleEl.textContent = "الباركود الظاهر: صورة QR مرفوعة من جهازك";
          descEl.textContent = "يتم عرض صورة الباركود التي رفعتها مباشرة داخل التصميم — يمكنك تغييرها أو حذفها من هنا.";
        } else if (state.qrMode === "link" && state.qrCustomData.trim()) {
          titleEl.textContent = "الباركود الظاهر: رابط مخصص جاهز للمسح";
          descEl.textContent = `عند مسحه بكاميرا الموبايل يفتح فوراً: ${state.qrCustomData.trim().slice(0, 52)}`;
        } else if (tplForQr.layout === "business-card" || tplForQr.layout === "business-card-modern") {
          titleEl.textContent = "باركود حفظ رقمك وبياناتك تلقائياً (vCard)";
          descEl.textContent = "أي عميل يمسحه بكاميرا موبايله هيتحفظ اسمك ورقمك وموقعك فوراً — أو اضغط لتغييره لرابط واتساب/لوكيشن أو رفع QR جاهز.";
        } else if (tplForQr.layout === "event-lanyard-badge") {
          titleEl.textContent = "باركود تصريح الدخول الإلكتروني (VIP Pass)";
          descEl.textContent = "يحمل اسم الحاضر ورقم التصريح للمسح على البوابة — أو اضغط لتحويله لرابط مخصص أو رفع QR جاهز.";
        } else {
          titleEl.textContent = state.mapUrl ? "باركود موقع القاعة (Google Maps)" : "باركود تعريفي للدعوة";
          descEl.textContent = state.mapUrl
            ? "أي ضيف يمسحه يفتح موقع القاعة على خرائط جوجل فوراً — تقدر تعدله أو ترفع QR خاص من هنا."
            : "اضغط لإضافة رابط Google Maps أو رابط واتساب أو رفع صورة QR جاهزة داخل الدعوة.";
        }
      }
    }
    const gridNames = { "2x2": "4 كروت", "2x3": "6 كروت", "3x3": "9 صور", "2x5": "10 كروت 90×50", "3x7": "21 كارت (33×48)", "3x4": "12 استيكر", "4x5": "20 استيكر", "3x8": "24 تيكت كراسة", "5x8": "40 تيكت سعر", "6x10": "60 تيكت سعر", "1x1": "صفحة كاملة" };
    if ($("summary-sheet")) $("summary-sheet").textContent = `${state.printPaper} • ${gridNames[state.printGrid] || state.printGrid}`;
    if ($("summary-shop")) $("summary-shop").textContent = state.useShopBrand && (state.shopName || state.shopLogoDataUrl) ? "مفعّل ✓" : "غير مفعّل";
    if ($("summary-idphoto")) $("summary-idphoto").textContent = state.idPhotoSize === "35x45" ? "3.5×4.5 سم" : (state.idPhotoSize === "50x50" ? "5×5 سم" : "4×6 سم");
    if ($("summary-polbatch")) $("summary-polbatch").textContent = `${state.polBatchImages.length} صورة`;
    const tpl = getTemplate();
    $("card-side-bar")?.classList.toggle("hidden", !tpl.hasBack);
    $("cert-seal-bar")?.classList.toggle("hidden", tpl.layout !== "certificate-a4");
    $("export-duplex-pdf-btn")?.classList.toggle("hidden", !tpl.hasBack);
    const showBleedOption = ["certificates", "id-cards", "tickets-tags", "business"].includes(tpl.category) || $("tab-print")?.classList.contains("active");
    $("bleed-inline-toggle")?.classList.toggle("hidden", !showBleedOption);
    if ($("preflight-strip")) {
      const mmHints = { "2x5": "10 كروت 90×50mm", "3x7": "21 كارت 90×50mm", "3x4": "12 استيكر 5×5سم", "4x5": "20 استيكر 4×4سم", "3x8": "24 تيكت كراسة", "5x8": "40 تيكت سعر", "6x10": "60 تيكت سعر", "1x1": "صفحة كاملة", "2x2": "4 دعوات A5", "2x3": "6 كروت/باجات", "3x3": "9 بولارويد" };
      $("preflight-strip").textContent = `300 DPI ✓  •  ${state.printPaper}  •  ${mmHints[state.printGrid] || state.printGrid}  •  Bleed 3mm ✓${state.mirrorPrint ? "  •  MIRROR ⇄" : ""}`;
    }
  }

  // ---------- REAL ISO/IEC 15417 CODE-128B SCANNABLE VECTOR BARCODE GENERATOR ----------
  const CODE128_PATTERNS = [
    "212222","222122","222221","121223","121322","131222","122213","122312","132212","221213",
    "221312","231212","112232","122132","122231","113222","123122","123221","223211","221132",
    "221231","213212","223112","312131","311222","321122","321221","312212","322112","322211",
    "212123","212321","232121","111323","131123","131321","112313","132113","132311","211313",
    "231113","231311","112133","112331","132131","113123","113321","133121","313121","211331",
    "231131","213113","213311","213131","311123","311321","331121","312113","312311","332111",
    "314111","221411","431111","111224","111422","121124","121421","141122","141221","112214",
    "112412","122114","122411","142112","142211","241211","221114","413111","241112","134111",
    "111242","121142","121241","114212","124112","124211","411212","421112","421211","212141",
    "214121","412121","111143","111341","131141","114113","114311","411113","411311","113141",
    "114131","311141","411131","211412","211214","211232","2331112"
  ];

  function drawRealCode128Barcode(ctx, text, x, y, w, h, color = "#0F172A") {
    const codes = [104];
    let checksum = 104;
    for (let i = 0; i < text.length; i++) {
      const c = text.charCodeAt(i) - 32;
      if (c >= 0 && c <= 94) {
        codes.push(c);
        checksum += c * (codes.length - 1);
      }
    }
    codes.push(checksum % 103);
    codes.push(106);

    const widths = [];
    let totalModules = 0;
    codes.forEach((code) => {
      const pat = CODE128_PATTERNS[code] || CODE128_PATTERNS[0];
      for (let j = 0; j < pat.length; j++) {
        const mw = parseInt(pat[j], 10);
        widths.push(mw);
        totalModules += mw;
      }
    });
    const modW = w / Math.max(1, totalModules);
    ctx.save();
    ctx.fillStyle = color;
    let cxPos = x;
    for (let i = 0; i < widths.length; i++) {
      const bw = widths[i] * modW;
      if (i % 2 === 0) ctx.fillRect(cxPos, y, Math.max(1, bw), h);
      cxPos += bw;
    }
    ctx.restore();
  }

  // ---------- PHASE 2: REAL 300 DPI PRINT SHEET IMPOSITION (A4 / A3 / SRA3 33×48cm) + MIRROR PRINT + BULK VDP ----------
  const PAPER_SPECS = {
    A4:    { wMm: 210, hMm: 297, fullW: 2480, fullH: 3508, prevW: 620, prevH: 877 },
    A3:    { wMm: 297, hMm: 420, fullW: 2806, fullH: 3968, prevW: 620, prevH: 877 },
    A4L:   { wMm: 297, hMm: 210, fullW: 3508, fullH: 2480, prevW: 877, prevH: 620 },
    SRA3:  { wMm: 330, hMm: 480, fullW: 3300, fullH: 4800, prevW: 605, prevH: 880 },
    SRA3L: { wMm: 480, hMm: 330, fullW: 4800, fullH: 3300, prevW: 880, prevH: 605 }
  };

  function parseGridSpec(gridStr) {
    const [c, r] = (gridStr || "2x2").split("x").map(Number);
    return { cols: Math.max(1, c || 2), rows: Math.max(1, r || 2) };
  }

  function drawCropMarks(ctx, x, y, w, h, len, gap, lineW) {
    ctx.save();
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = lineW;
    ctx.beginPath();
    // Top-left
    ctx.moveTo(x - gap - len, y); ctx.lineTo(x - gap, y);
    ctx.moveTo(x, y - gap - len); ctx.lineTo(x, y - gap);
    // Top-right
    ctx.moveTo(x + w + gap, y); ctx.lineTo(x + w + gap + len, y);
    ctx.moveTo(x + w, y - gap - len); ctx.lineTo(x + w, y - gap);
    // Bottom-left
    ctx.moveTo(x - gap - len, y + h); ctx.lineTo(x - gap, y + h);
    ctx.moveTo(x, y + h + gap); ctx.lineTo(x, y + h + gap + len);
    // Bottom-right
    ctx.moveTo(x + w + gap, y + h); ctx.lineTo(x + w + gap + len, y + h);
    ctx.moveTo(x + w, y + h + gap); ctx.lineTo(x + w, y + h + gap + len);
    ctx.stroke();
    ctx.restore();
  }

  function renderPrintSheetCanvas(targetCanvas, cardCanvases, opts = {}) {
    const paperKey = opts.paper || state.printPaper || "A4";
    const spec = PAPER_SPECS[paperKey] || PAPER_SPECS.A4;
    const isFull = Boolean(opts.fullRes);
    const W = isFull ? spec.fullW : spec.prevW;
    const H = isFull ? spec.fullH : spec.prevH;
    targetCanvas.width = W;
    targetCanvas.height = H;
    const ctx = targetCanvas.getContext("2d");

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, W, H);

    const { cols, rows } = parseGridSpec(opts.grid || state.printGrid || "2x2");
    const showCrops = opts.cropMarks !== undefined ? opts.cropMarks : state.printCropMarks;
    const pxPerMm = W / spec.wMm;

    const marginX = (cols === 1 && rows === 1 ? 8 : 12) * pxPerMm;
    const marginY = (cols === 1 && rows === 1 ? 8 : 14) * pxPerMm;
    const bleedGap = (showCrops ? 6 : 4) * pxPerMm;

    const availW = W - marginX * 2 - bleedGap * (cols - 1);
    const availH = H - marginY * 2 - bleedGap * (rows - 1) - (isFull ? 10 : 8) * pxPerMm;
    const cellW = availW / cols;
    const cellH = availH / rows;

    const cropLen = 4.2 * pxPerMm;
    const cropGap = 1.4 * pxPerMm;
    const lineW = Math.max(0.8, 0.28 * pxPerMm);

    // Exact physical mm card dimensions for industry-standard grids (90x50mm biz cards, 50x50mm stickers, 62x32mm school labels, 36x24mm & 30x20mm price tags!)
    const exactMmMap = {
      "2x5":  { wMm: 90, hMm: 50 },
      "3x7":  { wMm: 90, hMm: 50 },
      "3x4":  { wMm: 54, hMm: 54 },
      "4x5":  { wMm: 42, hMm: 42 },
      "3x8":  { wMm: 62, hMm: 32 },
      "5x8":  { wMm: 36, hMm: 24 },
      "6x10": { wMm: 30, hMm: 20 }
    };
    const exactSpec = exactMmMap[opts.grid || state.printGrid];
    const doMirror = opts.mirrorPrint !== undefined ? opts.mirrorPrint : Boolean(state.mirrorPrint);
    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const colPos = opts.mirrorCols ? (cols - 1 - c) : c;
        const card = cardCanvases[idx % cardCanvases.length];
        if (!card) continue;
        if (opts.noRepeat && idx >= cardCanvases.length) break;

        let dw, dh, dx, dy;
        if (exactSpec && !opts.ignoreExactMm && (exactSpec.wMm * cols + 14 <= spec.wMm) && (exactSpec.hMm * rows + 16 <= spec.hMm)) {
          dw = exactSpec.wMm * pxPerMm;
          dh = exactSpec.hMm * pxPerMm;
          const totalGridW = cols * dw + (cols - 1) * bleedGap;
          const totalGridH = rows * dh + (rows - 1) * bleedGap;
          const startX = (W - totalGridW) / 2;
          const startY = (H - totalGridH - 8 * pxPerMm) / 2;
          dx = startX + colPos * (dw + bleedGap);
          dy = startY + r * (dh + bleedGap);
        } else {
          const cx0 = marginX + colPos * (cellW + bleedGap);
          const cy0 = marginY + r * (cellH + bleedGap);
          const ar = card.width / card.height;
          dw = cellW; dh = cellW / ar;
          if (dh > cellH) { dh = cellH; dw = cellH * ar; }
          dx = cx0 + (cellW - dw) / 2;
          dy = cy0 + (cellH - dh) / 2;
        }

        if (doMirror) {
          ctx.save();
          ctx.translate(dx + dw, dy);
          ctx.scale(-1, 1);
          ctx.drawImage(card, 0, 0, dw, dh);
          ctx.restore();
        } else {
          ctx.drawImage(card, dx, dy, dw, dh);
        }
        // Optional V23 Free Text Overlay on EVERY Card in the Sheet (Price / Phone / Order Code!)
        const cardOverlay = (opts.cardFreeText !== undefined ? opts.cardFreeText : (state.sheetCardFreeText || "")).trim();
        if (cardOverlay) {
          ctx.save();
          const pillH = Math.max(12, Math.min(dh * 0.17, 7.2 * pxPerMm));
          const pillW = Math.min(dw * 0.90, Math.max(dw * 0.42, cardOverlay.length * pillH * 0.48 + pillH));
          const px0 = dx + (dw - pillW) / 2;
          const py0 = dy + dh - pillH - Math.max(3, 1.8 * pxPerMm);
          ctx.fillStyle = "rgba(11, 21, 42, 0.88)";
          ctx.beginPath(); ctx.roundRect(px0, py0, pillW, pillH, pillH * 0.35); ctx.fill();
          ctx.fillStyle = "#F9E6A2";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.direction = "rtl";
          ctx.font = `800 ${Math.round(pillH * 0.58)}px 'Cairo', 'Tajawal', sans-serif`;
          ctx.fillText(cardOverlay, dx + dw / 2, py0 + pillH / 2 + 0.5, pillW - 6);
          ctx.restore();
        }
        if (showCrops) {
          drawCropMarks(ctx, dx, dy, dw, dh, cropLen, cropGap, lineW);
        }
        idx++;
      }
    }

    // Discreet Print Shop Footer Registration Line + Optional Custom Sheet Margin Text (Phone / Order # / Shop Name!)
    ctx.save();
    ctx.fillStyle = "#334155";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.direction = "rtl";
    ctx.font = `700 ${Math.round(3.2 * pxPerMm)}px 'Cairo', 'Tajawal', sans-serif`;
    const customMargin = (opts.marginText !== undefined ? opts.marginText : (state.sheetMarginText || "")).trim();
    const defaultFoot = (state.useShopBrand && (state.shopName || state.shopPhone))
      ? [state.shopName, state.shopPhone].filter(Boolean).join(" • ")
      : `BUSHRA PRINT PRO • ${paperKey} (${spec.wMm}×${spec.hMm}mm) • 300 DPI${showCrops ? " • CROP MARKS" : ""}`;
    const finalFoot = customMargin ? `${customMargin}   |   ${paperKey} • 300 DPI` : defaultFoot;
    ctx.fillText(finalFoot, W / 2, H - 5.2 * pxPerMm, W - 16 * pxPerMm);
    ctx.restore();
  }

  function updatePrintSheetPreview() {
    const prevCanvas = $("print-sheet-preview");
    const mainCanvas = $("invite-canvas");
    if (!prevCanvas || !mainCanvas) return;
    let sourceCard = mainCanvas;
    if (state.sheetCustomImg) {
      const c = document.createElement("canvas");
      c.width = state.sheetCustomImg.naturalWidth || state.sheetCustomImg.width || 1200;
      c.height = state.sheetCustomImg.naturalHeight || state.sheetCustomImg.height || 800;
      c.getContext("2d").drawImage(state.sheetCustomImg, 0, 0, c.width, c.height);
      sourceCard = c;
    }
    renderPrintSheetCanvas(prevCanvas, [sourceCard], {
      paper: state.printPaper,
      grid: state.printGrid,
      cropMarks: state.printCropMarks,
      fullRes: false
    });
  }

  // Zero-Dependency Real Multi-Page PDF 1.4 Binary Builder (Exact Physical mm -> pt MediaBox!)
  function dataUrlToUint8Array(dataUrl) {
    const base64 = dataUrl.split(",")[1];
    const bin = atob(base64);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr;
  }

  function buildMultiPagePdfBlob(pages) {
    // pages: [{ jpegBytes: Uint8Array, imgW, imgH, wMm, hMm }]
    const enc = new TextEncoder();
    const chunks = [];
    const offsets = [0];
    let byteLen = 0;

    const pushBytes = (u8) => { chunks.push(u8); byteLen += u8.length; };
    const pushStr = (s) => pushBytes(enc.encode(s));

    pushStr("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");

    // Object 1: Catalog, Object 2: Pages
    const pageObjIds = [];
    const firstPageObj = 3;
    for (let i = 0; i < pages.length; i++) pageObjIds.push(firstPageObj + i * 3);

    offsets.push(byteLen);
    pushStr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

    offsets.push(byteLen);
    pushStr(`2 0 obj\n<< /Type /Pages /Count ${pages.length} /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(" ")}] >>\nendobj\n`);

    pages.forEach((pg, i) => {
      const pageId = firstPageObj + i * 3;
      const imgId = pageId + 1;
      const contentId = pageId + 2;
      const wPt = (pg.wMm * 72 / 25.4).toFixed(2);
      const hPt = (pg.hMm * 72 / 25.4).toFixed(2);

      // Page object
      offsets.push(byteLen);
      pushStr(
        `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${wPt} ${hPt}] ` +
        `/Resources << /XObject << /Im0 ${imgId} 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
      );

      // Embedded 300 DPI JPEG Image XObject
      offsets.push(byteLen);
      pushStr(
        `${imgId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${pg.imgW} /Height ${pg.imgH} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${pg.jpegBytes.length} >>\nstream\n`
      );
      pushBytes(pg.jpegBytes);
      pushStr("\nendstream\nendobj\n");

      // Page Drawing Content Stream (fills exact physical MediaBox 1:1)
      const streamStr = `q\n${wPt} 0 0 ${hPt} 0 0 cm\n/Im0 Do\nQ\n`;
      offsets.push(byteLen);
      pushStr(`${contentId} 0 obj\n<< /Length ${streamStr.length} >>\nstream\n${streamStr}endstream\nendobj\n`);
    });

    // Valid Cross-Reference Table (xref)
    const xrefOffset = byteLen;
    const totalObjs = offsets.length;
    pushStr(`xref\n0 ${totalObjs}\n0000000000 65535 f \n`);
    for (let i = 1; i < totalObjs; i++) {
      pushStr(String(offsets[i]).padStart(10, "0") + " 00000 n \n");
    }
    pushStr(`trailer\n<< /Size ${totalObjs} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);
    return new Blob(chunks, { type: "application/pdf" });
  }

  function requirePrintProPlan(actionLabel) {
    if (hasPrintProAccess()) return true;
    state.selectedPlan = "printpro";
    renderVipModalPlans();
    openModal("vip-modal");
    trackEvent("vip_modal_open", { source: "printpro_" + actionLabel });
    showToast("🖨️ هذه الميزة ضمن باقة «مكاتب الطباعة والمصممين Pro» — اختر المدة المناسبة وفعّلها الآن!");
    return false;
  }

  function exportPrintSheet(format = "pdf") {
    if (!requirePrintProPlan("sheet_" + format)) return;
    showToast("⏳ جاري تجهيز فرخ الطباعة بدقة 300 DPI...");
    const offCard = document.createElement("canvas");
    if (state.sheetCustomImg) {
      offCard.width = state.sheetCustomImg.naturalWidth || state.sheetCustomImg.width || 1600;
      offCard.height = state.sheetCustomImg.naturalHeight || state.sheetCustomImg.height || 1000;
      offCard.getContext("2d").drawImage(state.sheetCustomImg, 0, 0, offCard.width, offCard.height);
    } else {
      renderInvitation(offCard, { ...state, showWatermark: false, _forExport: true }, 1, 0);
    }

    const sheetCanvas = document.createElement("canvas");
    renderPrintSheetCanvas(sheetCanvas, [offCard], {
      paper: state.printPaper,
      grid: state.printGrid,
      cropMarks: state.printCropMarks,
      fullRes: true
    });

    const spec = PAPER_SPECS[state.printPaper] || PAPER_SPECS.A4;
    if (format === "png") {
      const a = document.createElement("a");
      a.download = `bushra-sheet-${state.printPaper}-${state.printGrid}-300dpi.png`;
      a.href = sheetCanvas.toDataURL("image/png", 1.0);
      a.click();
      releaseCanvasMemory(offCard, sheetCanvas);
      trackEvent("print_sheet_png");
      showToast("✅ تم تحميل شيت الطباعة 300 DPI بنجاح!");
      return;
    }

    const jpegBytes = dataUrlToUint8Array(sheetCanvas.toDataURL("image/jpeg", 0.94));
    const pdfBlob = buildMultiPagePdfBlob([{ jpegBytes, imgW: sheetCanvas.width, imgH: sheetCanvas.height, wMm: spec.wMm, hMm: spec.hMm }]);
    releaseCanvasMemory(offCard, sheetCanvas);
    const url = URL.createObjectURL(pdfBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bushra-print-${state.printPaper}-${state.printGrid}.pdf`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    trackEvent("print_sheet_pdf");
    showToast("🖨️ تم تصدير ملف PDF جاهز للمطبعة بدقة 300 DPI!");
  }

  // TRUE AUTO-MIRRORED DUPLEX FRONT + BACK PDF EXPORTER (Page 1 = Fronts, Page 2 = Column-Mirrored Backs!)
  function exportDuplexPdf() {
    if (!requirePrintProPlan("duplex_pdf")) return;
    showToast("🔄 جاري تجهيز ملف PDF وش وضهر متطابق بالملليمتر (Duplex 300 DPI)...");
    const spec = PAPER_SPECS[state.printPaper] || PAPER_SPECS.A4;
    const frontCard = document.createElement("canvas");
    const backCard = document.createElement("canvas");
    renderInvitation(frontCard, { ...state, cardSide: "front", showWatermark: false, _forExport: true }, 1, 0);
    renderInvitation(backCard, { ...state, cardSide: "back", showWatermark: false, _forExport: true }, 1, 0);

    const sheet1 = document.createElement("canvas");
    renderPrintSheetCanvas(sheet1, [frontCard], { paper: state.printPaper, grid: state.printGrid, cropMarks: state.printCropMarks, fullRes: true, mirrorCols: false });
    const sheet2 = document.createElement("canvas");
    renderPrintSheetCanvas(sheet2, [backCard], { paper: state.printPaper, grid: state.printGrid, cropMarks: state.printCropMarks, fullRes: true, mirrorCols: true });

    const pdfBlob = buildMultiPagePdfBlob([
      { jpegBytes: dataUrlToUint8Array(sheet1.toDataURL("image/jpeg", 0.94)), imgW: sheet1.width, imgH: sheet1.height, wMm: spec.wMm, hMm: spec.hMm },
      { jpegBytes: dataUrlToUint8Array(sheet2.toDataURL("image/jpeg", 0.94)), imgW: sheet2.width, imgH: sheet2.height, wMm: spec.wMm, hMm: spec.hMm }
    ]);
    releaseCanvasMemory(frontCard, backCard, sheet1, sheet2);
    const url = URL.createObjectURL(pdfBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bushra-duplex-front-back-${state.printPaper}-${state.printGrid}.pdf`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    trackEvent("print_duplex_pdf");
    showToast("✅ تم تصدير PDF وش وضهر متطابق (صفحتين) جاهز للطباعة المزدوجة!");
  }

  // ===== REAL 4x6 / 3.5x4.5 / 5x5 PASSPORT & ID PHOTO SHEET ENGINE (EXACT MILLIMETER 300 DPI!) =====
  function renderIdPhotoSheet(targetCanvas, fullRes = false) {
    const isA4 = state.idPaperSize === "A4";
    const paperWMm = isA4 ? 210 : 150;
    const paperHMm = isA4 ? 297 : 100;
    const dpiScale = fullRes ? (300 / 25.4) : (isA4 ? (600 / 210) : (600 / 150));
    const W = Math.round(paperWMm * dpiScale);
    const H = Math.round(paperHMm * dpiScale);
    targetCanvas.width = W;
    targetCanvas.height = H;
    const ctx = targetCanvas.getContext("2d");

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, W, H);

    const sizeMap = {
      "40x60": { wMm: 40, hMm: 60 },
      "35x45": { wMm: 35, hMm: 45 },
      "50x50": { wMm: 50, hMm: 50 }
    };
    const pSpec = sizeMap[state.idPhotoSize] || sizeMap["40x60"];
    const gapMm = 3.5;
    const marginMm = isA4 ? 10 : 4;

    // Auto-pick best orientation on 10x15cm (portrait vs landscape photo slots) to maximize count!
    const colsNormal = Math.floor((paperWMm - marginMm * 2 + gapMm) / (pSpec.wMm + gapMm));
    const rowsNormal = Math.floor((paperHMm - marginMm * 2 + gapMm) / (pSpec.hMm + gapMm));
    const countNormal = colsNormal * rowsNormal;

    const colsRot = Math.floor((paperWMm - marginMm * 2 + gapMm) / (pSpec.hMm + gapMm));
    const rowsRot = Math.floor((paperHMm - marginMm * 2 + gapMm) / (pSpec.wMm + gapMm));
    const countRot = colsRot * rowsRot;

    const rotateSlot = !isA4 && countRot > countNormal;
    const cols = Math.max(1, rotateSlot ? colsRot : colsNormal);
    const rows = Math.max(1, rotateSlot ? rowsRot : rowsNormal);
    const slotWMm = rotateSlot ? pSpec.hMm : pSpec.wMm;
    const slotHMm = rotateSlot ? pSpec.wMm : pSpec.hMm;

    const sw = slotWMm * dpiScale;
    const sh = slotHMm * dpiScale;
    const gPx = gapMm * dpiScale;
    const totalW = cols * sw + (cols - 1) * gPx;
    const totalH = rows * sh + (rows - 1) * gPx;
    const startX = (W - totalW) / 2;
    const startY = (H - totalH) / 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const dx = startX + c * (sw + gPx);
        const dy = startY + r * (sh + gPx);
        ctx.save();
        ctx.beginPath(); ctx.rect(dx, dy, sw, sh); ctx.clip();
        if (state.idPhotoImg) {
          ctx.filter = `brightness(${state.idBright || 104}%)`;
          if (rotateSlot) {
            ctx.translate(dx + sw / 2, dy + sh / 2);
            ctx.rotate(Math.PI / 2);
            drawCoverImage(ctx, state.idPhotoImg, -sh / 2, -sw / 2, sh, sw, state.idZoom || 105, 0);
          } else {
            drawCoverImage(ctx, state.idPhotoImg, dx, dy, sw, sh, state.idZoom || 105, 0);
          }
          ctx.filter = "none";
        } else {
          drawPhotoPlaceholder(ctx, dx, dy, sw, sh, { light: true, accent: "#4A5568" }, `${pSpec.wMm / 10}×${pSpec.hMm / 10}`);
        }
        ctx.restore();
        // Crisp light scissor cut border around every ID photo
        ctx.strokeStyle = "#CCCCCC";
        ctx.lineWidth = Math.max(1, 0.25 * dpiScale);
        ctx.strokeRect(dx, dy, sw, sh);
        drawCropMarks(ctx, dx, dy, sw, sh, 2.2 * dpiScale, 0.6 * dpiScale, Math.max(0.7, 0.22 * dpiScale));
      }
    }
    return { count: cols * rows, wMm: paperWMm, hMm: paperHMm };
  }

  function updateIdPhotoPreview() {
    const c = $("id-sheet-preview");
    if (!c) return;
    const info = renderIdPhotoSheet(c, false);
    if ($("id-photo-status")) {
      $("id-photo-status").textContent = state.idPhotoImg ? `جاهز: ${info.count} صورة (${state.idPaperSize})` : `معاينة: ${info.count} صورة (${state.idPaperSize})`;
    }
  }

  function exportIdPhotoSheet(format = "pdf") {
    if (!requirePrintProPlan("id_sheet_" + format)) return;
    if (!state.idPhotoImg) { showToast("⚠️ ارفع صورة العميل الشخصية أولاً."); return; }
    showToast("⏳ جاري تجهيز شيت الصور الشخصية 300 DPI...");
    const off = document.createElement("canvas");
    const info = renderIdPhotoSheet(off, true);
    if (format === "png") {
      const a = document.createElement("a");
      a.download = `bushra-id-${state.idPhotoSize}-${state.idPaperSize}-300dpi.png`;
      a.href = off.toDataURL("image/png", 1.0);
      a.click();
      releaseCanvasMemory(off);
      showToast(`✅ تم تحميل شيت ${info.count} صورة شخصية بدقة 300 DPI!`);
      return;
    }
    const pdfBlob = buildMultiPagePdfBlob([{ jpegBytes: dataUrlToUint8Array(off.toDataURL("image/jpeg", 0.95)), imgW: off.width, imgH: off.height, wMm: info.wMm, hMm: info.hMm }]);
    releaseCanvasMemory(off);
    const url = URL.createObjectURL(pdfBlob);
    const a = document.createElement("a");
    a.href = url; a.download = `bushra-id-${state.idPhotoSize}-${state.idPaperSize}.pdf`; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    trackEvent("print_id_pdf", { size: state.idPhotoSize, paper: state.idPaperSize });
    showToast(`🪪 تم تصدير شيت ${info.count} صورة شخصية PDF جاهز للطابعة!`);
  }

  // ===== REAL 12-DIFFERENT-PHOTOS POLAROID A4 PRINT SHEET ENGINE (300 DPI + CROP MARKS!) =====
  function renderPolaroidBatchSheet(targetCanvas, fullRes = false) {
    const spec = PAPER_SPECS.A4;
    const W = fullRes ? spec.fullW : spec.prevW;
    const H = fullRes ? spec.fullH : spec.prevH;
    targetCanvas.width = W;
    targetCanvas.height = H;
    const ctx = targetCanvas.getContext("2d");
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, W, H);

    const { cols, rows } = parseGridSpec(state.polBatchGrid || "3x3");
    const pxPerMm = W / spec.wMm;
    const sheetTitle = (state.polBatchSheetTitle || "").trim();
    const topHeadMm = sheetTitle ? 14 : 0;
    const marginX = 11 * pxPerMm, marginY = (12 + topHeadMm) * pxPerMm;
    const gap = 6 * pxPerMm;
    const cellW = (W - marginX * 2 - gap * (cols - 1)) / cols;
    const cellH = (H - marginY - 12 * pxPerMm - gap * (rows - 1) - 10 * pxPerMm) / rows;
    const style = state.polBatchStyle || "white";
    const globalCap = (state.polBatchCaption || "").trim();

    if (sheetTitle) {
      ctx.save();
      ctx.fillStyle = "#0F172A";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.direction = "rtl";
      ctx.font = `800 ${Math.round(6.4 * pxPerMm)}px 'El Messiri', 'Cairo', sans-serif`;
      ctx.fillText(sheetTitle, W / 2, 12.5 * pxPerMm, W - 26 * pxPerMm);
      ctx.restore();
    }

    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = marginX + c * (cellW + gap);
        const y = marginY + r * (cellH + gap);
        const img = state.polBatchImages[idx] || null;
        const cap = ((state.polBatchPerCaptions && state.polBatchPerCaptions[idx]) || "").trim() || globalCap;

        // Polaroid Frame Surface
        const bgCol = style === "black" ? "#161413" : (style === "kraft" ? "#DFCCA8" : "#FFFFFF");
        const txtCol = style === "black" ? "#F5EFE6" : "#3A2C22";
        ctx.fillStyle = bgCol;
        ctx.fillRect(x, y, cellW, cellH);

        const pad = style === "full" ? 0 : Math.round(cellW * 0.065);
        const botPad = style === "full" ? 0 : Math.round(cellH * 0.19);
        const iw = cellW - pad * 2;
        const ih = cellH - pad - botPad;

        ctx.save();
        ctx.beginPath(); ctx.rect(x + pad, y + pad, iw, ih); ctx.clip();
        if (img) {
          drawCoverImage(ctx, img, x + pad, y + pad, iw, ih, 100, 0);
        } else {
          drawPhotoPlaceholder(ctx, x + pad, y + pad, iw, ih, { light: true, accent: "#7A6248" }, `صورة ${idx + 1}`);
        }
        ctx.restore();

        if (style !== "full") {
          ctx.strokeStyle = style === "black" ? "rgba(255,255,255,0.12)" : "#E2DCD2";
          ctx.lineWidth = Math.max(1, 0.25 * pxPerMm);
          ctx.strokeRect(x, y, cellW, cellH);
          if (cap) {
            ctx.save();
            ctx.fillStyle = txtCol;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.font = `700 ${Math.round(Math.min(cellW * 0.095, botPad * 0.42))}px 'Aref Ruqaa', 'Dancing Script', 'Tajawal', sans-serif`;
            ctx.fillText(cap, x + cellW / 2, y + cellH - botPad * 0.48, iw);
            ctx.restore();
          }
        }
        drawCropMarks(ctx, x, y, cellW, cellH, 3.6 * pxPerMm, 1.0 * pxPerMm, Math.max(0.7, 0.24 * pxPerMm));
        idx++;
      }
    }

    ctx.save();
    ctx.fillStyle = "#555555"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = `700 ${Math.round(2.9 * pxPerMm)}px 'Tajawal', sans-serif`;
    const brandFoot = (state.useShopBrand && (state.shopName || state.shopPhone))
      ? [state.shopName, state.shopPhone].filter(Boolean).join(" • ")
      : `BUSHRA POLAROID PRINT PRO • A4 300 DPI • ${cols * rows} PHOTOS`;
    ctx.fillText(brandFoot, W / 2, H - 5 * pxPerMm);
    ctx.restore();
  }

  function updatePolaroidBatchPreview() {
    const c = $("polbatch-sheet-preview");
    if (!c) return;
    renderPolaroidBatchSheet(c, false);
  }

  function exportPolaroidBatchSheet(format = "pdf") {
    if (!requirePrintProPlan("polbatch_" + format)) return;
    if (!state.polBatchImages.length) { showToast("⚠️ اختر صور العميل أولاً (حتى 12 صورة مختلفة)."); return; }
    showToast("⏳ جاري تجهيز فرخ البولارويد بدقة 300 DPI...");
    const off = document.createElement("canvas");
    renderPolaroidBatchSheet(off, true);
    if (format === "png") {
      const a = document.createElement("a");
      a.download = `bushra-polaroids-${state.polBatchGrid}-300dpi.png`;
      a.href = off.toDataURL("image/png", 1.0);
      a.click();
      releaseCanvasMemory(off);
      showToast("✅ تم تحميل فرخ البولارويد 300 DPI بنجاح!");
      return;
    }
    const spec = PAPER_SPECS.A4;
    const pdfBlob = buildMultiPagePdfBlob([{ jpegBytes: dataUrlToUint8Array(off.toDataURL("image/jpeg", 0.94)), imgW: off.width, imgH: off.height, wMm: spec.wMm, hMm: spec.hMm }]);
    releaseCanvasMemory(off);
    const url = URL.createObjectURL(pdfBlob);
    const a = document.createElement("a");
    a.href = url; a.download = `bushra-polaroids-${state.polBatchGrid}.pdf`; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    trackEvent("print_polaroid_batch_pdf", { count: state.polBatchImages.length });
    showToast("📸 تم تصدير فرخ البولارويد PDF بعلامات القص بنجاح!");
  }

  async function runBulkVdpPdfExport() {
    if (!requirePrintProPlan("bulk_vdp")) return;

    let rowsData = [];
    const targetField = $("vdp-target-field")?.value || "names";
    const outputMode = $("vdp-output-mode")?.value || "single";
    const autoSerial = Boolean($("vdp-auto-serial")?.checked);

    if (state.vdpMode === "seq") {
      const prefix = ($("vdp-seq-prefix")?.value || "NO.").trim();
      const startNum = Math.max(1, parseInt($("vdp-seq-start")?.value || "1", 10) || 1);
      const endNumRaw = parseInt($("vdp-seq-end")?.value || "50", 10) || 50;
      const endNum = Math.min(startNum + 499, Math.max(startNum, endNumRaw));
      const padLen = Math.max(1, Math.min(6, parseInt($("vdp-seq-pad")?.value || "3", 10) || 3));
      const seqField = $("vdp-seq-target")?.value || "notes";
      for (let n = startNum; n <= endNum; n++) {
        const formatted = `${prefix ? prefix + " " : ""}${String(n).padStart(padLen, "0")}`;
        rowsData.push({ col1: formatted, col2: "", col3: formatted, _seqField: seqField });
      }
    } else {
      const raw = ($("vdp-names-input")?.value || "").trim();
      rowsData = raw.split(/\r?\n/).map((line) => {
        const cols = line.split(",").map((s) => s.replace(/^"|"$/g, "").trim());
        return { col1: cols[0] || "", col2: cols[1] || "", col3: cols[2] || "" };
      }).filter((r) => r.col1).slice(0, 120);
    }

    if (!rowsData.length) {
      showToast("⚠️ اكتب الأسماء أولاً (كل صف في سطر) أو اختر وضع الترقيم المتسلسل التلقائي.");
      return;
    }

    const btn = $("run-vdp-pdf-btn");
    const progWrap = $("vdp-progress-wrap");
    const progBar = $("vdp-progress-bar");
    const progTxt = $("vdp-progress-text");

    btn.disabled = true;
    progWrap?.classList.remove("hidden");

    const buildItemData = (row, idx) => {
      if (row._seqField) {
        return { ...state, showWatermark: false, _forExport: true, [row._seqField]: row.col1 };
      }
      const serial = `CERT-${new Date().getFullYear()}-${String(idx + 1).padStart(3, "0")}`;
      const d = { ...state, showWatermark: false, _forExport: true, [targetField]: row.col1 };
      if (row.col2) {
        if (state.occasion === "certificates") d.message = row.col2;
        else d.subtitle = row.col2;
      }
      if (row.col3) d.notes = row.col3;
      else if (autoSerial) d.notes = serial;
      return d;
    };

    const pdfPages = [];
    const spec = PAPER_SPECS[state.printPaper] || PAPER_SPECS.A4;
    const { cols, rows } = parseGridSpec(state.printGrid || "2x2");
    const perSheet = cols * rows;

    if (outputMode === "single") {
      const rSpec = RATIOS[state.ratio] || RATIOS["A4-L"];
      const pageWMm = rSpec.wMm || 210;
      const pageHMm = rSpec.hMm || 297;
      const off = document.createElement("canvas");

      for (let i = 0; i < rowsData.length; i++) {
        const pct = Math.round(((i + 1) / rowsData.length) * 100);
        if (progBar) progBar.style.width = `${pct}%`;
        if (progTxt) progTxt.textContent = `جاري التوليد ${i + 1} / ${rowsData.length} (${rowsData[i].col1})...`;
        if (i % 4 === 0) await new Promise((r) => setTimeout(r, 8));

        renderInvitation(off, buildItemData(rowsData[i], i), 1, 0);
        const jpegBytes = dataUrlToUint8Array(off.toDataURL("image/jpeg", 0.90));
        pdfPages.push({ jpegBytes, imgW: off.width, imgH: off.height, wMm: pageWMm, hMm: pageHMm });
      }
    } else {
      const totalSheets = Math.ceil(rowsData.length / perSheet);
      const sheetCanvas = document.createElement("canvas");
      for (let sIdx = 0; sIdx < totalSheets; sIdx++) {
        const slice = rowsData.slice(sIdx * perSheet, (sIdx + 1) * perSheet);
        const pct = Math.round(((sIdx + 1) / totalSheets) * 100);
        if (progBar) progBar.style.width = `${pct}%`;
        if (progTxt) progTxt.textContent = `جاري رص الفرخ ${sIdx + 1} / ${totalSheets}...`;
        await new Promise((r) => setTimeout(r, 12));

        const cardCanvases = slice.map((row, j) => {
          const c = document.createElement("canvas");
          renderInvitation(c, buildItemData(row, sIdx * perSheet + j), 1, 0);
          return c;
        });
        renderPrintSheetCanvas(sheetCanvas, cardCanvases, {
          paper: state.printPaper,
          grid: state.printGrid,
          cropMarks: state.printCropMarks,
          fullRes: true,
          noRepeat: true
        });
        const jpegBytes = dataUrlToUint8Array(sheetCanvas.toDataURL("image/jpeg", 0.90));
        pdfPages.push({ jpegBytes, imgW: sheetCanvas.width, imgH: sheetCanvas.height, wMm: spec.wMm, hMm: spec.hMm });
      }
    }

    const pdfBlob = buildMultiPagePdfBlob(pdfPages);
    const url = URL.createObjectURL(pdfBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bushra-${state.vdpMode === "seq" ? "serials" : "vdp"}-${rowsData.length}-items.pdf`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 6000);

    btn.disabled = false;
    setTimeout(() => progWrap?.classList.add("hidden"), 1800);
    trackEvent("vdp_bulk_pdf", { count: rowsData.length });
    showToast(`🎉 تم توليد ملف PDF بـ ${rowsData.length} عنصر (${pdfPages.length} صفحة) بنجاح!`);
  }

  function redraw() {
    const canvas = $("invite-canvas");
    if (!canvas) return;
    renderInvitation(canvas, state, 1, 0);
    const rObj = RATIOS[state.ratio] || RATIOS["9:16"];
    $("preview-ratio-badge").textContent = rObj.badge || `${state.ratio} • HD`;
    const mainBtnSpan = $("export-main-btn")?.querySelector(".export-btn-text") || $("export-main-btn")?.querySelector("span");
    if (mainBtnSpan) {
      const isPrintModeNow = state.occasion === "certificates" || state.occasion === "business";
      mainBtnSpan.innerHTML = isPrintModeNow
        ? `حمّل <span dir="ltr">(PDF / PNG)</span>`
        : `حمّل التصميم <span dir="ltr">(HD / PDF)</span>`;
    }
    const activePreset = TYPO_PRESETS[state.typoPreset] || TYPO_PRESETS["gulf-royal"];
    if ($("preview-style-badge")) $("preview-style-badge").textContent = activePreset.label;
    $("preview-frame-wrap").classList.toggle("wide-mode", state.ratio === "16:9");
    const tpl = getTemplate();
    const hasAnyPhoto = Boolean(state.subjectImage) || state.subjectImages.some(Boolean);
    const hasPhotoActive = tpl.hasPhoto || (state.photoLayout && state.photoLayout !== "auto") || hasAnyPhoto;
    $("photo-adjust-bar")?.classList.toggle("hidden", !hasAnyPhoto);
    $("subject-photo-label").textContent = state.subjectImage ? "تغيير صورة صاحب المناسبة" : (hasPhotoActive ? `ارفع صورتك داخل «${tpl.name}»` : "أضف صورتك الشخصية للقالب");
    $("clear-subject-btn").classList.toggle("hidden", !state.subjectImage);
    renderMultiPhotoSlots();
    updateDrawerSummaries();
    if ($("drawer-sheet")?.classList.contains("open")) updatePrintSheetPreview();
  }

  function toggleAnimationPreview() {
    if (isAnimating) {
      isAnimating = false; cancelAnimationFrame(animFrameId);
      $("play-icon-svg")?.classList.remove("hidden");
      $("stop-icon-svg")?.classList.add("hidden");
      redraw(); return;
    }
    isAnimating = true; animStartTime = performance.now();
    $("play-icon-svg")?.classList.add("hidden");
    $("stop-icon-svg")?.classList.remove("hidden");
    const loop = (now) => {
      if (!isAnimating) return;
      const elapsed = now - animStartTime;
      renderInvitation($("invite-canvas"), state, Math.min(1, elapsed / 1800), elapsed);
      animFrameId = requestAnimationFrame(loop);
    };
    animFrameId = requestAnimationFrame(loop);
  }

  function updateExportModalSummary() {
    const rObj = RATIOS[state.ratio] || RATIOS["9:16"];
    const tpl = getTemplate(state.templateId);
    if ($("export-live-spec")) {
      $("export-live-spec").innerHTML = `المقاس المختار: <b>${rObj.label}</b> — أبعاد الملف الفعلية: <b dir="ltr">${rObj.wMm} × ${rObj.hMm} mm</b> • دقة التصدير: <b dir="ltr">${rObj.expW} × ${rObj.expH} px</b> (${rObj.isPrint ? "طباعة \u2066300 DPI\u2069" : "HD"})`;
    }
    document.querySelectorAll("#export-size-pills .mini-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.ratio === state.ratio);
    });
    const duplexWrap = $("export-duplex-wrap");
    if (duplexWrap) duplexWrap.classList.toggle("hidden", !tpl.hasBack);
    const pdfBtnTxt = $("export-do-pdf-btn")?.querySelector("span");
    if (pdfBtnTxt) pdfBtnTxt.textContent = `تحميل PDF جاهز للطباعة \u2066(${rObj.wMm}×${rObj.hMm}mm • 300 DPI)\u2069`;
    const pngBtnTxt = $("export-do-png-btn")?.querySelector("span");
    if (pngBtnTxt) pngBtnTxt.textContent = `تحميل PNG بدقة \u2066${rObj.expW}×${rObj.expH} px\u2069 (${rObj.isPrint ? "\u2066300 DPI\u2069" : "HD"})`;
  }

  function openExportModal() {
    const tpl = getTemplate(state.templateId);
    if (tpl.vip && !isVipActiveNow()) {
      openModal("vip-modal");
      trackEvent("vip_modal_open", { source: "vip_template_download" });
      showToast("👑 هذا القالب ضمن باقة VIP — فعّل الكود أو كود التجربة (3 أيام) للتحميل!");
      return;
    }
    updateExportModalSummary();
    openModal("export-modal");
  }

  function buildSingleDesignExportCanvas(customData, { withBleedCrops = false, forPrint300 = true, mirrorPrint = false } = {}) {
    const rObj = RATIOS[customData.ratio] || RATIOS["9:16"];
    const baseCanvas = document.createElement("canvas");
    renderInvitation(baseCanvas, { ...customData, _forExport: true, _fullPrintRes: forPrint300 }, 1, 0);

    let sourceCanvas = baseCanvas;
    if (mirrorPrint) {
      const mCan = document.createElement("canvas");
      mCan.width = baseCanvas.width; mCan.height = baseCanvas.height;
      const mctx = mCan.getContext("2d");
      mctx.translate(mCan.width, 0);
      mctx.scale(-1, 1);
      mctx.drawImage(baseCanvas, 0, 0);
      sourceCanvas = mCan;
    }

    if (!withBleedCrops) {
      return { canvas: sourceCanvas, wMm: rObj.wMm, hMm: rObj.hMm };
    }
    const pxPerMm = sourceCanvas.width / rObj.wMm;
    const marginMm = 7;
    const marginPx = Math.round(marginMm * pxPerMm);
    const out = document.createElement("canvas");
    out.width = sourceCanvas.width + marginPx * 2;
    out.height = sourceCanvas.height + marginPx * 2;
    const octx = out.getContext("2d");
    octx.fillStyle = "#FFFFFF";
    octx.fillRect(0, 0, out.width, out.height);
    octx.drawImage(sourceCanvas, marginPx, marginPx);

    const x1 = marginPx, y1 = marginPx, x2 = marginPx + sourceCanvas.width, y2 = marginPx + sourceCanvas.height;
    const gap = Math.max(8, Math.round(1.5 * pxPerMm));
    const len = Math.max(20, Math.round(4.5 * pxPerMm));
    octx.strokeStyle = "#000000";
    octx.lineWidth = Math.max(1.5, Math.round(0.25 * pxPerMm));
    octx.beginPath();
    octx.moveTo(x1 - gap - len, y1); octx.lineTo(x1 - gap, y1);
    octx.moveTo(x1, y1 - gap - len); octx.lineTo(x1, y1 - gap);
    octx.moveTo(x2 + gap, y1); octx.lineTo(x2 + gap + len, y1);
    octx.moveTo(x2, y1 - gap - len); octx.lineTo(x2, y1 - gap);
    octx.moveTo(x1 - gap - len, y2); octx.lineTo(x1 - gap, y2);
    octx.moveTo(x1, y2 + gap); octx.lineTo(x1, y2 + gap + len);
    octx.moveTo(x2 + gap, y2); octx.lineTo(x2 + gap + len, y2);
    octx.moveTo(x2, y2 + gap); octx.lineTo(x2, y2 + gap + len);
    octx.stroke();

    return { canvas: out, wMm: rObj.wMm + marginMm * 2, hMm: rObj.hMm + marginMm * 2 };
  }

  // SAFE WATERMARKED CLIENT PROOF EXPORTER (Low-Res WhatsApp Preview Stamped with Print Shop Name!)
  function exportClientProofWatermark() {
    const src = document.createElement("canvas");
    renderInvitation(src, { ...state, showWatermark: false, _proofWatermarkBypass: true, _forExport: true, _fullPrintRes: false }, 1, 0);

    const maxSide = 980;
    const scale = Math.min(1, maxSide / Math.max(src.width, src.height));
    const pw = Math.round(src.width * scale);
    const ph = Math.round(src.height * scale);
    const out = document.createElement("canvas");
    out.width = pw; out.height = ph;
    const pctx = out.getContext("2d");
    pctx.drawImage(src, 0, 0, pw, ph);

    const shopLabel = (state.useShopBrand && state.shopName) ? state.shopName : "استوديو بُشرى للطباعة";
    const shopTel = (state.useShopBrand && state.shopPhone) ? ` • ${state.shopPhone}` : "";
    const stampText = `بروفة للمراجعة فقط — ${shopLabel}${shopTel}`;

    pctx.save();
    pctx.direction = "rtl";
    pctx.translate(pw / 2, ph / 2);
    pctx.rotate(-Math.PI / 6);
    const fontSize = Math.max(15, Math.round(Math.min(pw, ph) * 0.036));
    pctx.font = `800 ${fontSize}px 'Cairo', sans-serif`;
    pctx.textAlign = "center";
    pctx.textBaseline = "middle";
    const measuredW = pctx.measureText(stampText).width;
    const diag = Math.hypot(pw, ph);
    const stepY = fontSize * 4.8;
    const stepX = Math.max(360, measuredW + 120);
    for (let y = -diag; y <= diag; y += stepY) {
      for (let x = -diag; x <= diag; x += stepX) {
        pctx.fillStyle = "rgba(0, 0, 0, 0.20)";
        pctx.fillText(stampText, x + 1.5, y + 1.5);
        pctx.fillStyle = "rgba(255, 255, 255, 0.34)";
        pctx.fillText(stampText, x, y);
      }
    }
    pctx.restore();

    pctx.save();
    pctx.fillStyle = "rgba(15, 23, 42, 0.86)";
    pctx.fillRect(0, ph - 42, pw, 42);
    pctx.fillStyle = "#FDE68A";
    pctx.textAlign = "center"; pctx.textBaseline = "middle";
    pctx.font = "800 15px 'Cairo', sans-serif";
    pctx.fillText(`🛡️ ${stampText} — يرجى مراجعة البيانات قبل الطباعة`, pw / 2, ph - 21, pw - 20);
    pctx.restore();

    const safeName = (state.names || "bushra").replace(/[^\w\u0600-\u06FF]+/g, "-");
    const a = document.createElement("a");
    a.download = `PROOF-بروفة-مراجعة-${safeName}.jpg`;
    a.href = out.toDataURL("image/jpeg", 0.76);
    a.click();
    releaseCanvasMemory(src, out);
    trackEvent("export_client_proof");
    closeModal("export-modal");
    showToast("🛡️ تم تحميل «بروفة المراجعة» بعلامة مائية باسم مطبعتك — جاهزة للإرسال للعميل على واتساب بأمان!");
  }

  async function exportRealPdfDesign() {
    const tpl = getTemplate(state.templateId);
    if (tpl.vip) {
      if (!isVipActiveNow()) { openModal("vip-modal"); return; }
      if (Date.now() - _auth.lastCheckedAt > 10 * 60 * 1000) {
        const stillValid = await verifyStoredVipToken(true);
        if (!stillValid) return;
      }
    }
    const withCrops = !!$("export-include-crops")?.checked;
    const includeBack = tpl.hasBack && !!$("export-include-back")?.checked;
    const doMirror = !!$("export-mirror-print")?.checked || Boolean(state.mirrorPrint);
    const rObj = RATIOS[state.ratio] || RATIOS["9:16"];
    showToast(`⏳ جاري بناء ملف PDF حقيقي بمقاس ${rObj.wMm}×${rObj.hMm}mm (300 DPI${doMirror ? " • معكوس" : ""})...`);

    setTimeout(() => {
      const pages = [];
      const frontRes = buildSingleDesignExportCanvas({ ...state, cardSide: "front" }, { withBleedCrops: withCrops, forPrint300: true, mirrorPrint: doMirror });
      pages.push({
        jpegBytes: dataUrlToUint8Array(frontRes.canvas.toDataURL("image/jpeg", 0.96)),
        imgW: frontRes.canvas.width,
        imgH: frontRes.canvas.height,
        wMm: frontRes.wMm,
        hMm: frontRes.hMm
      });
      releaseCanvasMemory(frontRes.canvas);
      if (includeBack) {
        const backRes = buildSingleDesignExportCanvas({ ...state, cardSide: "back" }, { withBleedCrops: withCrops, forPrint300: true, mirrorPrint: doMirror });
        pages.push({
          jpegBytes: dataUrlToUint8Array(backRes.canvas.toDataURL("image/jpeg", 0.96)),
          imgW: backRes.canvas.width,
          imgH: backRes.canvas.height,
          wMm: backRes.wMm,
          hMm: backRes.hMm
        });
        releaseCanvasMemory(backRes.canvas);
      }
      const pdfBlob = buildMultiPagePdfBlob(pages);
      const url = URL.createObjectURL(pdfBlob);
      const safeName = (state.names || "bushra").replace(/[^\w\u0600-\u06FF]+/g, "-");
      const a = document.createElement("a");
      a.href = url;
      a.download = `bushra-${safeName}-${state.ratio.replace(":", "x")}-${rObj.wMm}x${rObj.hMm}mm${doMirror ? "-MIRROR" : ""}-300dpi.pdf`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      trackEvent("export_real_pdf", { ratio: state.ratio, pages: pages.length });
      closeModal("export-modal");
      showToast(`📄 تم تحميل ملف PDF حقيقي (${rObj.wMm}×${rObj.hMm}mm • 300 DPI${doMirror ? " • معكوس سبليميشن" : ""}${includeBack ? " • وش وضهر" : ""})!`);
    }, 60);
  }

  async function downloadHDImage(canvasEl = $("invite-canvas"), customData = state, format = "png") {
    const tpl = getTemplate(customData.templateId);
    if (tpl.vip && customData === state) {
      if (!isVipActiveNow()) {
        openModal("vip-modal");
        trackEvent("vip_modal_open", { source: "vip_template_download" });
        showToast("👑 هذا القالب ضمن باقة VIP — فعّل الكود أو كود التجربة (3 أيام) للتحميل!");
        return;
      }
      if (Date.now() - _auth.lastCheckedAt > 10 * 60 * 1000) {
        const stillValid = await verifyStoredVipToken(true);
        if (!stillValid) return;
      }
    }
    const withCrops = customData === state && format === "png" && !!$("export-include-crops")?.checked;
    const doMirror = customData === state && (!!$("export-mirror-print")?.checked || Boolean(state.mirrorPrint));
    const built = customData === state
      ? buildSingleDesignExportCanvas(customData, { withBleedCrops: withCrops, forPrint300: format === "png", mirrorPrint: doMirror })
      : (() => { renderInvitation(canvasEl, { ...customData, _forExport: true }, 1, 0); return { canvas: canvasEl }; })();

    const outW = built.canvas.width, outH = built.canvas.height;
    const link = document.createElement("a");
    const safeName = (customData.names || "bushra-invite").replace(/[^\w\u0600-\u06FF]+/g, "-");
    if (format === "jpg") {
      link.download = `bushra-${safeName}-${customData.ratio.replace(":", "x")}-mobile.jpg`;
      link.href = built.canvas.toDataURL("image/jpeg", 0.92);
    } else {
      link.download = `bushra-${safeName}-${customData.ratio.replace(":", "x")}-${outW}x${outH}px.png`;
      link.href = built.canvas.toDataURL("image/png", 1.0);
    }
    link.click();
    if (built.canvas !== canvasEl) releaseCanvasMemory(built.canvas);
    if (customData === state) { redraw(); closeModal("export-modal"); }
    trackEvent("download_hd", { ratio: customData.ratio, format });
    showToast(`✅ تم التحميل بدقة حقيقية (${outW}×${outH} px)!`);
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
      tp: state.typoPreset, tn: state.textTone, pl: state.photoLayout,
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
        occasion: p.o || "wedding", ratio: p.r || "9:16", templateId: p.t || "royal-night", font: p.f || "Aref Ruqaa", fontScale: p.fs || 100,
        typoPreset: p.tp || "gulf-royal", textTone: p.tn || "auto", photoLayout: p.pl || "auto",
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
      row.innerHTML = `<strong>👤 ${escHtml(guest)}</strong><div class="guest-row-btns"><a class="guest-wa-btn" href="https://wa.me/?text=${waText}" target="_blank" rel="noopener">واتساب</a><button class="guest-copy-btn" type="button">نسخ</button></div>`;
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
      if (state.occasion === "business" && state.businessSubFilter && state.businessSubFilter !== "all") {
        const subMap = {
          cards: ["biz-card-noir", "biz-card-ivory", "biz-card-medical"],
          stickers: ["sticker-round-brand", "sticker-perfume-gold", "suite-favor-tag", "print-price-barcode"],
          school: ["print-school-label"],
          events: ["event-vip-badge", "suite-welcome-board"]
        };
        const allowed = subMap[state.businessSubFilter] || [];
        if (!allowed.includes(t.id)) return false;
      }
      if (state.tierFilter === "free") return !t.vip;
      if (state.tierFilter === "vip") return t.vip;
      return true;
    });
    $("business-subfilter")?.classList.toggle("hidden", state.occasion !== "business");
    if ($("gallery-count-pill")) $("gallery-count-pill").textContent = `${filtered.length} قالب`;

    filtered.forEach((tpl) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tpl-card-v3" + (tpl.id === state.templateId ? " active" : "");
      const bgStyle = tpl.artSrc
        ? `background-image:url('${tpl.artSrc}');border-color:${tpl.accent};`
        : `background:linear-gradient(135deg,${tpl.bg[0]},${tpl.bg[1]});border-color:${tpl.accent};`;
      const getMiniThumb = (t) => {
        if (t.artSrc) return "";
        if (t.layout === "certificate-a4") {
          const cv = t.certVariant || "modern-geo";
          const bgC = cv === "quran" ? "#06241C" : (cv === "kids" ? "#FFFDF5" : "#FFFFFF");
          const brC = cv === "quran" ? "#EBC872" : (cv === "kids" ? "#0284C7" : (cv === "modern-geo" ? "#0B2147" : "#8A6A1C"));
          const txC = cv === "quran" ? "#F5E6C8" : "#0F172A";
          return `<svg viewBox="0 0 180 120" style="width:100%;height:100%;display:block;"><rect width="180" height="120" fill="${bgC}"/><rect x="10" y="10" width="160" height="100" rx="${cv === "kids" ? 12 : 2}" fill="none" stroke="${brC}" stroke-width="3.5"/><rect x="16" y="16" width="148" height="88" fill="none" stroke="${brC}" stroke-width="1" opacity="0.6"/>${cv === "modern-geo" ? '<polygon points="0,0 50,0 0,44" fill="#0B2147"/><polygon points="180,120 130,120 180,76" fill="#0284C7"/>' : ""}<rect x="52" y="28" width="76" height="9" rx="3" fill="${brC}"/><rect x="44" y="48" width="92" height="12" rx="4" fill="${txC}"/><rect x="58" y="68" width="64" height="5" rx="2" fill="${txC}" opacity="0.5"/><circle cx="90" cy="90" r="10" fill="#D4A33E"/></svg>`;
        }
        if (t.layout === "id-card-pro") {
          const vert = t.defaultRatio === "CR80-V";
          const bgC = t.light ? "#FFFFFF" : t.bg[0];
          const ac = t.accent || "#0B2147";
          return vert
            ? `<svg viewBox="0 0 180 120" style="width:100%;height:100%;display:block;"><rect width="180" height="120" fill="#0E172A"/><rect x="54" y="6" width="72" height="108" rx="8" fill="${bgC}"/><rect x="54" y="6" width="72" height="28" rx="6" fill="${ac}"/><circle cx="90" cy="46" r="15" fill="#E2E8F0" stroke="#D4A33E" stroke-width="2"/><rect x="66" y="68" width="48" height="7" rx="3" fill="${t.light ? "#0F172A" : "#FFFFFF"}"/><rect x="72" y="80" width="36" height="8" rx="4" fill="${ac}"/><rect x="62" y="96" width="14" height="14" fill="#0F172A"/></svg>`
            : `<svg viewBox="0 0 180 120" style="width:100%;height:100%;display:block;"><rect width="180" height="120" fill="${bgC}"/><rect width="180" height="28" fill="${ac}"/><circle cx="38" cy="68" r="22" fill="#E2E8F0" stroke="#D4A33E" stroke-width="2.5"/><rect x="86" y="42" width="76" height="10" rx="3" fill="${t.light ? "#0F172A" : "#FFFFFF"}"/><rect x="102" y="58" width="60" height="6" rx="2" fill="${ac}"/><rect x="74" y="76" width="22" height="22" fill="${t.light ? "#0F172A" : "#FFFFFF"}"/></svg>`;
        }
        if (t.layout === "hang-tag-pro") {
          const dk = !t.light;
          return `<svg viewBox="0 0 180 120" style="width:100%;height:100%;display:block;"><rect width="180" height="120" fill="#1E293B"/><rect x="58" y="6" width="64" height="108" rx="5" fill="${dk ? "#0B0C10" : "#FAF7F0"}" stroke="#D4A33E" stroke-width="2"/><circle cx="90" cy="18" r="4.5" fill="#1E293B" stroke="#D4A33E" stroke-width="1.5"/><rect x="68" y="34" width="44" height="9" rx="2" fill="#D4A33E"/><rect x="72" y="52" width="36" height="14" rx="4" fill="${dk ? "#D4A33E" : "#0F172A"}"/><rect x="68" y="78" width="44" height="26" rx="3" fill="#FFFFFF"/><g fill="#0F172A"><rect x="73" y="82" width="3" height="14"/><rect x="79" y="82" width="5" height="14"/><rect x="87" y="82" width="2" height="14"/><rect x="92" y="82" width="4" height="14"/><rect x="99" y="82" width="3" height="14"/><rect x="104" y="82" width="4" height="14"/></g></svg>`;
        }
        if (t.layout === "event-ticket-pro") {
          return `<svg viewBox="0 0 180 120" style="width:100%;height:100%;display:block;"><rect width="180" height="120" fill="${t.bg[0]}"/><rect x="8" y="18" width="164" height="84" rx="6" fill="${t.bg[1]}" stroke="${t.accent}" stroke-width="2"/><line x1="54" y1="18" x2="54" y2="102" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="4 3"/><rect x="18" y="32" width="26" height="26" rx="3" fill="#FFFFFF"/><rect x="18" y="68" width="26" height="8" rx="2" fill="${t.accent}"/><rect x="76" y="30" width="76" height="10" rx="5" fill="${t.accent}"/><rect x="68" y="52" width="92" height="14" rx="3" fill="#FFFFFF"/><rect x="82" y="76" width="64" height="7" rx="2" fill="#CBD5E1"/></svg>`;
        }
        if (t.layout === "pkg-thankyou-card") {
          return `<svg viewBox="0 0 180 120" style="width:100%;height:100%;display:block;"><rect width="180" height="120" fill="#FDF8F3"/><rect x="8" y="8" width="164" height="104" fill="none" stroke="#8C4D44" stroke-width="2"/><rect x="18" y="36" width="34" height="34" rx="4" fill="#FFFFFF" stroke="#8C4D44" stroke-width="1.5"/><rect x="74" y="28" width="84" height="12" rx="3" fill="#8C4D44"/><rect x="82" y="48" width="76" height="6" rx="2" fill="#66524E"/><rect x="78" y="66" width="80" height="16" rx="8" fill="#8C4D44"/></svg>`;
        }
        if (t.layout === "brand-round-sticker") {
          return `<svg viewBox="0 0 180 120" style="width:100%;height:100%;display:block;"><rect width="180" height="120" fill="#F5EFE6"/><circle cx="90" cy="60" r="46" fill="#0F261E" stroke="#DFB75A" stroke-width="3"/><circle cx="90" cy="60" r="40" fill="none" stroke="#DFB75A" stroke-width="0.9"/><circle cx="90" cy="60" r="28" fill="none" stroke="#DFB75A" stroke-width="0.8" stroke-dasharray="2 3"/><circle cx="90" cy="46" r="10" fill="none" stroke="#FCECB9" stroke-width="1"/><rect x="64" y="62" width="52" height="7" rx="3" fill="#DFB75A"/><rect x="72" y="73" width="36" height="3.5" rx="1.5" fill="#CFE0D9"/></svg>`;
        }
        if (t.layout === "business-card-modern") {
          return `<svg viewBox="0 0 180 120" style="width:100%;height:100%;display:block;"><rect width="180" height="120" fill="#FFFFFF"/><path d="M0,0 L56,0 C66,42 42,80 52,120 L0,120 Z" fill="#0B556D"/><path d="M56,0 L62,0 C72,42 48,80 58,120 L52,120 Z" fill="#38BDF8" opacity="0.35"/><rect x="14" y="62" width="24" height="24" rx="3" fill="#FFFFFF"/><rect x="18" y="66" width="16" height="16" fill="#0F222D" opacity="0.8"/><rect x="96" y="24" width="66" height="9" rx="3" fill="#0F6D8C"/><rect x="112" y="38" width="50" height="4.5" rx="2" fill="#64748B"/><rect x="128" y="48" width="34" height="2.5" rx="1" fill="#0F6D8C"/><rect x="108" y="68" width="54" height="4" rx="2" fill="#1E293B"/><rect x="116" y="79" width="46" height="4" rx="2" fill="#1E293B"/><rect x="104" y="90" width="58" height="4" rx="2" fill="#1E293B"/></svg>`;
        }
        if (t.layout === "event-lanyard-badge") {
          return `<svg viewBox="0 0 180 120" style="width:100%;height:100%;display:block;"><rect width="180" height="120" fill="#0B101D"/><rect x="74" y="6" width="32" height="5" rx="2.5" fill="#1E293B" stroke="#EBC872" stroke-width="0.8"/><rect x="34" y="22" width="112" height="68" rx="8" fill="#FFFFFF"/><rect x="74" y="29" width="32" height="26" rx="5" fill="#E8DCCB"/><rect x="58" y="61" width="64" height="7" rx="3" fill="#0F172A"/><rect x="64" y="72" width="52" height="8" rx="4" fill="#13192B"/><rect x="34" y="96" width="112" height="14" rx="4" fill="#DFB75A"/></svg>`;
        }
        if (t.layout === "retail-price-tag") {
          return `<svg viewBox="0 0 180 120" style="width:100%;height:100%;display:block;"><rect width="180" height="120" fill="#FFFFFF"/><rect width="180" height="28" fill="#0F172A"/><rect y="28" width="180" height="3" fill="#EAB308"/><rect x="14" y="38" width="52" height="26" rx="6" fill="#0F172A"/><rect x="22" y="47" width="36" height="8" rx="3" fill="#FDE68A"/><rect x="86" y="41" width="80" height="9" rx="3" fill="#0F172A"/><rect x="108" y="55" width="58" height="5" rx="2" fill="#94A3B8"/><g fill="#0F172A"><rect x="24" y="74" width="4" height="28"/><rect x="31" y="74" width="2" height="28"/><rect x="36" y="74" width="6" height="28"/><rect x="46" y="74" width="3" height="28"/><rect x="53" y="74" width="5" height="28"/><rect x="62" y="74" width="2" height="28"/><rect x="68" y="74" width="6" height="28"/><rect x="78" y="74" width="3" height="28"/><rect x="85" y="74" width="5" height="28"/><rect x="94" y="74" width="2" height="28"/><rect x="100" y="74" width="6" height="28"/><rect x="110" y="74" width="3" height="28"/><rect x="117" y="74" width="5" height="28"/><rect x="126" y="74" width="2" height="28"/><rect x="132" y="74" width="6" height="28"/><rect x="142" y="74" width="4" height="28"/><rect x="150" y="74" width="5" height="28"/></g></svg>`;
        }
        if (t.layout === "school-notebook-label") {
          const sv = t.schoolVariant || "classic-blue";
          const pal = {
            "classic-blue":   ["#E0F2FE", "#2563EB", "#FFFFFF", "#F59E0B", "#93C5FD"],
            "space-boys":     ["#070D1F", "#1E3A8A", "#0F172A", "#38BDF8", "#334155"],
            "princess-girls": ["#FFF1F5", "#EC4899", "#FFFFFF", "#F472B6", "#FBCFE8"],
            "football-sport": ["#ECFDF5", "#15803D", "#FFFFFF", "#16A34A", "#86EFAC"],
            "floral-soft":    ["#FAF6F0", "#9A5B52", "#FFFDF9", "#C48F84", "#E7D3C9"],
            "minimal-uni":    ["#F8FAFC", "#0B2147", "#FFFFFF", "#B88926", "#CBD5E1"],
            "rainbow-kids":   ["#FFFBEB", "#EA580C", "#FFFFFF", "#F59E0B", "#FDE68A"]
          }[sv] || ["#E0F2FE", "#2563EB", "#FFFFFF", "#F59E0B", "#93C5FD"];
          return `<svg viewBox="0 0 180 120" style="width:100%;height:100%;display:block;"><rect width="180" height="120" fill="${pal[0]}"/><rect x="8" y="8" width="164" height="104" rx="14" fill="${pal[1]}"/><rect x="16" y="16" width="148" height="88" rx="10" fill="${pal[2]}"/><rect x="21" y="21" width="138" height="78" rx="7" fill="none" stroke="${pal[3]}" stroke-width="1.5" stroke-dasharray="4 3"/><circle cx="44" cy="60" r="18" fill="${pal[0]}" stroke="${pal[3]}" stroke-width="2"/><rect x="72" y="34" width="76" height="6" rx="3" fill="${pal[1]}" opacity="0.85"/><rect x="72" y="50" width="76" height="5" rx="2.5" fill="${pal[4]}"/><rect x="72" y="65" width="76" height="5" rx="2.5" fill="${pal[4]}"/><rect x="72" y="80" width="76" height="5" rx="2.5" fill="${pal[4]}"/></svg>`;
        }
        if (t.layout === "cover-academic-research") {
          return `<svg viewBox="0 0 180 120" style="width:100%;height:100%;display:block;"><rect width="180" height="120" fill="#FCFBF8"/><rect x="42" y="6" width="96" height="108" fill="#FFFFFF" stroke="#0B2147" stroke-width="3"/><rect x="46" y="10" width="88" height="16" fill="#0B2147"/><circle cx="90" cy="40" r="9" fill="#0B2147" stroke="#C89B3C" stroke-width="1.5"/><rect x="54" y="56" width="72" height="22" rx="4" fill="#F1F5F9" stroke="#0B2147" stroke-width="1.2"/><rect x="62" y="63" width="56" height="6" rx="2" fill="#0B2147"/><rect x="60" y="86" width="60" height="8" rx="3" fill="#CBD5E1"/><rect x="66" y="99" width="48" height="8" rx="4" fill="#0B2147"/></svg>`;
        }
        if (t.layout === "cover-teacher-notes") {
          return `<svg viewBox="0 0 180 120" style="width:100%;height:100%;display:block;"><rect width="180" height="120" fill="#F8FAFC"/><rect x="42" y="6" width="96" height="108" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/><path d="M42,6 L138,6 L138,44 L42,54 Z" fill="#0F4C5C"/><path d="M42,54 L138,44 L138,47 L42,57 Z" fill="#E3B857"/><circle cx="90" cy="56" r="16" fill="#E8DCCB" stroke="#E3B857" stroke-width="2"/><rect x="56" y="78" width="68" height="10" rx="4" fill="#0F5B6B"/><rect x="64" y="93" width="52" height="6" rx="2" fill="#0A2540"/><rect x="42" y="102" width="96" height="12" fill="#0A2540"/></svg>`;
        }
        return `<span>${t.icon}</span>`;
      };
      btn.innerHTML = `
        <div class="tpl-preview-box" style="${bgStyle}">
          ${getMiniThumb(tpl)}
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
        // Apply realistic industry sample text when switching between distinct B2B templates (e.g. Card -> Perfume Label -> VIP Badge!)
        if (tpl.sampleText) {
          ["names", "subtitle", "venue", "notes", "message"].forEach((k) => {
            if (tpl.sampleText[k] !== undefined) {
              state[k] = tpl.sampleText[k];
              const inp = $(`input-${k}`);
              if (inp) inp.value = tpl.sampleText[k];
            }
          });
        }
        // Reset card side to front when switching templates
        state.cardSide = "front";
        document.querySelectorAll("#card-side-switcher .side-pill").forEach((b) => b.classList.toggle("active", b.dataset.side === "front"));
        // Auto-snap ideal aspect ratio for certificates (16:9), business cards (16:9), or favor tags (1:1)!
        if (tpl.defaultRatio && state.ratio !== tpl.defaultRatio) {
          state.ratio = tpl.defaultRatio;
          document.querySelectorAll("#ratio-grid .ratio-card").forEach((c) => c.classList.toggle("active", c.dataset.ratio === state.ratio));
        } else if (!tpl.defaultRatio && (state.ratio === "16:9" && tpl.category !== "certificates" && tpl.category !== "business")) {
          state.ratio = "9:16";
          document.querySelectorAll("#ratio-grid .ratio-card").forEach((c) => c.classList.toggle("active", c.dataset.ratio === "9:16"));
        }
        // Reset photo layout override to template default unless user explicitly has a photo uploaded on a non-photo template
        state.photoLayout = "auto";
        document.querySelectorAll("#photo-style-bar .photo-wf-card").forEach((b) => {
          b.classList.toggle("active", b.dataset.playout === (tpl.hasPhoto ? tpl.layout : "auto"));
        });
        syncNavHubForOccasion(state.occasion);
        syncDynamicFieldsUI();
        renderTemplatesGrid();
        redraw();
        pulsePreview();
        if (tpl.vip && !state.isVip) {
          showToast("قالب VIP — جرّبه بكل الستايلات وفعّل الكود وقت التحميل");
        }
      });
      grid.appendChild(btn);
    });
  }

  // ============================================================================
  // V23: DYNAMIC FIELDS PER TEMPLATE, TAP-TO-EDIT, DRAGGABLE FREE TEXT & QUICK FILL
  // ============================================================================
  const DYNAMIC_SCHEMAS = {
    "id-card-pro": {
      title: "بيانات الكارنيه الرسمي (CR80 وش وضهر)",
      explain: "ارفع الصورة الشخصية من أسفل المعاينة، وعدّل بيانات الجهة والاسم والرقم التعريفي (يدعم الوجه والظهر).",
      show: ["venue", "names", "subtitle-main", "notes-main", "message", "phone-main"],
      labels: {
        venue: "اسم الشركة / المدرسة / الجامعة / العيادة",
        names: "الاسم الكامل",
        "subtitle-main": "المسمى الوظيفي / الفرقة / التخصص",
        "notes-main": "الرقم التعريفي (ID Number)",
        message: "تفاصيل إضافية / الصلاحية",
        "phone-main": "رقم الطوارئ / التواصل (يظهر على الظهر)"
      }
    },
    "event-lanyard-badge": "id-card-pro",
    "hang-tag-pro": {
      title: "بيانات تاج الملابس والمنتجات (Hang Tag)",
      explain: "أدخل اسم البراند والمجموعة والمقاس والسعر وكود الباركود ليظهر التاج جاهزاً للقص والتعليق.",
      show: ["venue", "names", "message", "subtitle-main", "notes-main"],
      labels: {
        venue: "اسم المجموعة / Collection",
        names: "اسم البراند / المتجر",
        message: "المقاس والخامة (مثال: المقاس L • قطن 100%)",
        "subtitle-main": "السعر (مثال: 850 ج.م)",
        "notes-main": "كود الباركود / SKU (إنجليزي)"
      }
    },
    "event-ticket-pro": {
      title: "بيانات تذكرة الفعالية / الحفل (مع Stub للقطع)",
      explain: "عدّل اسم الفعالية والفئة والمقعد والمكان والرقم التسلسلي — وتقدر ترقّم 500 تذكرة تلقائياً من أداة VDP!",
      show: ["names", "subtitle-main", "venue", "date", "notes-main", "message"],
      labels: {
        names: "اسم الحفل / المؤتمر / الفعالية",
        "subtitle-main": "فئة التذكرة والمقعد (مثال: VIP — مقعد A12)",
        venue: "المكان والبوابة",
        date: "تاريخ الفعالية",
        "notes-main": "الرقم التسلسلي على الجزء القابل للقطع",
        message: "تعليمات الدخول"
      }
    },
    "pkg-thankyou-card": {
      title: "بيانات كارت الشكر للبراندات والـ Packaging",
      explain: "خصّص رسالة الشكر وكود الخصم وحسابات التواصل لوضعها داخل طلبات عملائك.",
      show: ["venue", "names", "message", "subtitle-main", "notes-main"],
      labels: {
        venue: "اسم البراند بالإنجليزية أو العربية",
        names: "عنوان الشكر الرئيسي",
        message: "الرسالة الودودة للعميل",
        "subtitle-main": "كود الخصم للطلب القادم",
        "notes-main": "حسابات التواصل / رقم الواتساب"
      }
    },
    "business-card": {
      title: "بيانات الكارت الشخصي (90×50mm)",
      explain: "عدّل بيانات الكارت أو اضغط على أي نص فوق المعاينة لتغيير الخط والحجم واللون فوراً.",
      show: ["names", "subtitle-main", "phone-main", "venue", "notes-main", "message"],
      labels: {
        names: "الاسم الكامل",
        "subtitle-main": "المسمى الوظيفي / التخصص",
        "phone-main": "رقم الهاتف / واتساب",
        venue: "العنوان / المقر",
        "notes-main": "الموقع الإلكتروني / رابط الـ QR",
        message: "النبذة / الشعار (يظهر على ظهر الكارت)"
      },
      placeholders: {
        names: "مثال: م. طارق مصطفى",
        "subtitle-main": "مثال: المدير التنفيذي",
        "phone-main": "مثال: 01130183152",
        venue: "مثال: القاهرة الجديدة — التجمع الخامس",
        "notes-main": "مثال: www.bushra-studio.com",
        message: "مثال: تصميم هويات بصرية ومطبوعات فاخرة"
      }
    },
    "business-card-modern": "business-card",
    "cover-academic-research": {
      title: "بيانات غلاف البحث الجامعي (A4)",
      explain: "أدخل بيانات الجامعة والبحث والطالب والمشرف لتظهر تلقائياً بتنسيق أكاديمي رسمي.",
      show: ["venue", "names", "subtitle-main", "message", "notes-main"],
      labels: {
        venue: "الجامعة والكلية",
        names: "عنوان البحث / مشروع التخرج",
        "subtitle-main": "اسم الطالب",
        message: "اسم المشرف",
        "notes-main": "العام الدراسي / الجامعي"
      },
      placeholders: {
        venue: "مثال: جامعة القاهرة — كلية الهندسة",
        names: "مثال: دور الذكاء الاصطناعي في تطوير التعليم",
        "subtitle-main": "مثال: إعداد الطالب / أحمد محمد علي",
        message: "مثال: تحت إشراف أ.د / محمود عبد الرحمن",
        "notes-main": "مثال: العام الجامعي 2026 / 2027"
      }
    },
    "cover-teacher-notes": {
      title: "بيانات غلاف الملزمة / مذكرة المدرس (A4)",
      explain: "أدخل اسم المادة والصف والأستاذ ورقم الحجز — وأضف صورة المدرس من أسفل المعاينة.",
      show: ["names", "subtitle-main", "venue", "message", "notes-main"],
      labels: {
        names: "عنوان المادة / السلسلة",
        "subtitle-main": "الصف والفصل الدراسي",
        venue: "اسم الأستاذ / المحاضر",
        message: "مميزات المذكرة (نقاط مختصرة)",
        "notes-main": "رقم التواصل / الحجز واتساب"
      },
      placeholders: {
        names: "مثال: سلسلة المتفوق في اللغة العربية",
        "subtitle-main": "مثال: الصف الثالث الثانوي — الفصل الأول",
        venue: "مثال: إعداد الأستاذ / طارق مصطفى",
        message: "مثال: شرح مبسّط • تدريبات شاملة • نماذج امتحانات",
        "notes-main": "مثال: 01130183152"
      }
    },
    "brand-round-sticker": {
      title: "بيانات الاستيكر / ليبل المنتج",
      explain: "خصّص اسم البراند والوصف ورقم التواصل — جاهز للرص 12 أو 20 استيكر على فرخ A4.",
      show: ["names", "subtitle-main", "venue", "notes-main"],
      labels: {
        names: "اسم البراند / المتجر",
        "subtitle-main": "الوصف المختصر / النشاط",
        venue: "النص المقوّس العلوي (إنجليزي أو عربي)",
        "notes-main": "رقم التواصل / حساب إنستجرام"
      },
      placeholders: {
        names: "مثال: دار المسك",
        "subtitle-main": "مثال: عطور وهدايا فاخرة",
        venue: "مثال: THANK YOU FOR YOUR ORDER",
        "notes-main": "مثال: darmisk.eg • 01130183152"
      }
    },
    "perfume-product-label": {
      title: "بيانات ليبل المنتج / العطور",
      explain: "أدخل اسم الدار والمنتج والمكونات والحجم لطباعة ليبل نيش فاخر بدقة 300 DPI.",
      show: ["venue", "names", "subtitle-main", "message", "notes-main"],
      labels: {
        venue: "اسم الدار / البراند",
        names: "اسم المنتج / العطر",
        "subtitle-main": "النوع / التركيز",
        message: "المكونات / الوصف",
        "notes-main": "الوزن / الحجم أو السعر"
      }
    },
    "retail-price-tag": {
      title: "بيانات تيكت السعر والباركود (Code-128)",
      explain: "اكتب اسم المنتج والسعر وكود الباركود الإنجليزي ليتم توليد باركود حقيقي قابل للمسح فوراً.",
      show: ["venue", "names", "subtitle-main", "message", "notes-main"],
      labels: {
        venue: "اسم المتجر / البراند",
        names: "اسم المنتج",
        "subtitle-main": "السعر (مثال: 350 ج.م)",
        message: "وصف مختصر / الوزن",
        "notes-main": "كود الباركود (أحرف وأرقام إنجليزية)"
      }
    },
    "school-notebook-label": {
      title: "بيانات تيكت الكراسات المدرسية (24 في A4)",
      explain: "أدخل بيانات الطالب أو اترك أي خانة فارغة لتُطبع بنقط جاهزة للكتابة بالقلم.",
      show: ["names", "subtitle-main", "message", "venue", "notes-main"],
      labels: {
        names: "اسم الطالب",
        "subtitle-main": "الصف الدراسي",
        message: "المادة الدراسية",
        venue: "اسم المدرسة",
        "notes-main": "العام الدراسي"
      }
    },
    "certificate-a4": {
      title: "بيانات شهادة الشكر والتقدير (A4)",
      explain: "عدّل الجهة المانحة واسم المكرّم وسبب التكريم والتاريخ والتوقيع — جاهزة لطباعة A4 أو بالجملة VDP.",
      show: ["venue", "header-main", "subtitle-main", "names", "message", "date", "host-main", "notes-main"],
      labels: {
        venue: "الجهة المانحة (الأكاديمية / المدرسة / الشركة)",
        "header-main": "عنوان الشهادة",
        "subtitle-main": "عبارة التقديم",
        names: "اسم المكرّم",
        message: "سبب التكريم",
        date: "التاريخ",
        "host-main": "التوقيع (اسم المدير / الجهة)",
        "notes-main": "الرقم التسلسلي / كود الشهادة (اختياري)"
      }
    },
    "event-lanyard-badge": {
      title: "بيانات باج المؤتمر / الفعالية (VIP)",
      explain: "أدخل اسم الحاضر وصفته واسم الفعالية ورقم التصريح — متوافق مع الطباعة بالجملة VDP.",
      show: ["venue", "names", "subtitle-main", "message", "notes-main"],
      labels: {
        venue: "اسم المؤتمر / الفعالية",
        names: "اسم الحاضر / المتحدث",
        "subtitle-main": "الصفة / اللقب",
        message: "تفاصيل الدخول / القاعة",
        "notes-main": "رقم التصريح (ID)"
      }
    }
  };

  function syncDynamicFieldsUI() {
    const tpl = getTemplate(state.templateId);
    let schema = DYNAMIC_SCHEMAS[tpl.layout];
    if (typeof schema === "string") schema = DYNAMIC_SCHEMAS[schema];

    const isCustomPrint = Boolean(schema);
    if ($("content-card-title")) $("content-card-title").textContent = isCustomPrint ? schema.title : "البيانات الأساسية للدعوة";
    if ($("content-card-explain")) $("content-card-explain").textContent = isCustomPrint ? schema.explain : "أي تعديل تكتبه هنا بيظهر مباشرةً على التصميم — وتقدر تضغط على أي نص فوق المعاينة لتعديله.";
    $("phrase-suggest-btn")?.classList.toggle("hidden", isCustomPrint && tpl.layout !== "certificate-a4");
    $("extra-texts-stack")?.classList.toggle("hidden", isCustomPrint);

    const allWraps = ["header-main", "names", "subtitle-main", "phone-main", "date", "time", "venue", "message", "host-main", "notes-main"];
    const visibleSet = new Set(isCustomPrint ? schema.show : ["names", "date", "time", "venue", "message"]);

    allWraps.forEach((k) => {
      const wrap = $(`field-wrap-${k}`);
      if (wrap) wrap.classList.toggle("hidden", !visibleSet.has(k));
    });
    const dtRow = $("field-wrap-datetime");
    if (dtRow) dtRow.classList.toggle("hidden", !visibleSet.has("date") && !visibleSet.has("time"));

    const defaultLabels = {
      "header-main": "عنوان الشهادة",
      names: "الأسماء الرئيسية (العروسين / صاحب عيد الميلاد / الصديق)",
      "subtitle-main": "المسمى الوظيفي / الوصف",
      "phone-main": "رقم الهاتف / واتساب",
      date: "التاريخ (يحدّث التقويم الحي تلقائياً)",
      time: "الوقت",
      venue: "المكان / القاعة / الكنيسة / الجامعة",
      message: "نص الدعوة أو التهنئة",
      "host-main": "التوقيع",
      "notes-main": "الموقع / رابط الـ QR / الرقم التسلسلي"
    };

    allWraps.forEach((k) => {
      const lblEl = $(`lbl-${k}`);
      if (lblEl) lblEl.textContent = (isCustomPrint && schema.labels?.[k]) || defaultLabels[k] || "";
    });

    // Keep synced 2-way values for promoted dynamic inputs
    if ($("input-header-main")) $("input-header-main").value = state.header || "";
    if ($("input-subtitle-main")) $("input-subtitle-main").value = state.subtitle || "";
    if ($("input-phone-main")) $("input-phone-main").value = state.rsvpPhone || state.shopPhone || "";
    if ($("input-host-main")) $("input-host-main").value = state.host || "";
    if ($("input-notes-main")) $("input-notes-main").value = state.notes || "";
    if ($("input-names")) $("input-names").value = state.names || "";
    if ($("input-venue")) $("input-venue").value = state.venue || "";
    if ($("input-message")) $("input-message").value = state.message || "";

    if (isCustomPrint && schema.placeholders) {
      Object.entries(schema.placeholders).forEach(([k, ph]) => {
        const inp = $(`input-${k}`);
        if (inp) inp.placeholder = ph;
      });
    }
    renderFreeTextLayersList();
  }

  function renderFreeTextLayersList() {
    const list = $("free-text-layers-list");
    if (!list) return;
    if (!state.freeTextLayers.length) {
      list.innerHTML = `<div class="free-layer-empty">لا توجد نصوص حرة مضافة بعد — اضغط «+ أضف نص حر» لإضافة نص قابل للسحب فوق المعاينة.</div>`;
      return;
    }
    list.innerHTML = "";
    state.freeTextLayers.forEach((layer, idx) => {
      const row = document.createElement("div");
      row.className = "free-layer-row" + (layer.id === state.selectedFreeTextId ? " active" : "");
      row.innerHTML = `
        <span>#${idx + 1} • ${escHtml(layer.text)}</span>
        <button type="button" class="tap-edit-del-btn" data-del-layer="${escHtml(layer.id)}" title="حذف">×</button>
      `;
      row.addEventListener("click", (e) => {
        const delBtn = e.target.closest("[data-del-layer]");
        if (delBtn) {
          deleteFreeTextLayer(delBtn.dataset.delLayer);
          return;
        }
        state.selectedFreeTextId = layer.id;
        state.activeTapField = null;
        openTapEditBar("free", layer.id);
        renderFreeTextLayersList();
        redraw();
      });
      list.appendChild(row);
    });
  }

  function addFreeTextLayer(initialText = "نص حر — اسحبني لأي مكان") {
    const id = `ft-${Date.now()}-${freeTextSeq++}`;
    const offset = (state.freeTextLayers.length % 4) * 0.08;
    const tpl = getTemplate(state.templateId);
    const layer = {
      id,
      text: initialText,
      x: tpl.hasBack ? 0.36 : 0.5,
      y: Math.min(0.84, (tpl.hasBack ? 0.46 : 0.30) + offset),
      side: tpl.hasBack ? (state.cardSide || "front") : "all",
      size: 46,
      font: "Cairo",
      color: "#F9E6A2",
      bgColor: "#0B152A",
      hasBg: true
    };
    state.freeTextLayers.push(layer);
    state.selectedFreeTextId = id;
    state.activeTapField = null;
    renderFreeTextLayersList();
    openTapEditBar("free", id);
    redraw();
    if ($("drawer-sheet")?.classList.contains("open")) updatePrintSheetPreview();
    showToast("✨ تم إضافة نص حر — اسحبه بإصبعك أو بالماوس فوق التصميم!");
    return layer;
  }

  function deleteFreeTextLayer(id) {
    state.freeTextLayers = state.freeTextLayers.filter((l) => l.id !== id);
    if (state.selectedFreeTextId === id) {
      state.selectedFreeTextId = null;
      closeTapEditBar();
    }
    renderFreeTextLayersList();
    redraw();
    if ($("drawer-sheet")?.classList.contains("open")) updatePrintSheetPreview();
  }

  function closeTapEditBar() {
    state.activeTapField = null;
    state.selectedFreeTextId = null;
    $("tap-edit-bar")?.classList.add("hidden");
    renderFreeTextLayersList();
    redraw();
  }

  function openTapEditBar(mode, targetKeyOrId, labelText = "") {
    const bar = $("tap-edit-bar");
    if (!bar) return;
    bar.classList.remove("hidden");
    bar.dataset.mode = mode;
    bar.dataset.target = targetKeyOrId;

    const titleEl = $("tap-edit-title");
    const txtInp = $("tap-edit-text");
    const fontSel = $("tap-edit-font");
    const sizeSlider = $("tap-edit-size");
    const colorInp = $("tap-edit-color");
    const delBtn = $("tap-edit-delete-btn");
    const bgWrap = $("tap-bg-wrap");
    const bgToggle = $("tap-edit-bg-toggle");
    const bgColor = $("tap-edit-bg-color");

    if (mode === "free") {
      const layer = state.freeTextLayers.find((l) => l.id === targetKeyOrId);
      if (!layer) { closeTapEditBar(); return; }
      if (titleEl) titleEl.textContent = "تعديل نص حر (اسحبه فوق المعاينة)";
      if (txtInp) txtInp.value = layer.text || "";
      if (fontSel) fontSel.value = layer.font || "Cairo";
      if (sizeSlider) { sizeSlider.min = "22"; sizeSlider.max = "130"; sizeSlider.value = String(layer.size || 46); }
      if (colorInp) colorInp.value = layer.color || "#F9E6A2";
      delBtn?.classList.remove("hidden");
      bgWrap?.classList.remove("hidden");
      if (bgToggle) bgToggle.checked = Boolean(layer.hasBg);
      if (bgColor) bgColor.value = layer.bgColor || "#0B152A";
    } else {
      const ov = state.fieldStyles[targetKeyOrId] || {};
      if (titleEl) titleEl.textContent = `تعديل مباشر: ${labelText || targetKeyOrId}`;
      if (txtInp) txtInp.value = state[targetKeyOrId] || "";
      if (fontSel) fontSel.value = ov.font || "auto";
      if (sizeSlider) { sizeSlider.min = "65"; sizeSlider.max = "155"; sizeSlider.value = String(Math.round((ov.sizeScale || 1) * 100)); }
      if (colorInp) colorInp.value = ov.color || "#F9E6A2";
      delBtn?.classList.add("hidden");
      bgWrap?.classList.add("hidden");
    }
  }

  function runQuickFillShopData() {
    const hasData = Boolean((state.shopName || "").trim() || (state.shopPhone || "").trim() || state.shopLogoImg);
    if (!hasData) {
      const tab3 = document.querySelector('#studio-tabs .studio-tab[data-tab="tab-guests"]');
      if (tab3) tab3.click();
      setTimeout(() => {
        $("print-id-shop-name")?.focus();
        $("print-identity-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 80);
      showToast("🏪 أدخل اسم ورقم ولوجو مطبعتك مرة واحدة في «الهوية والـ QR» ليتم حفظهم للإدراج السريع!");
      return;
    }

    state.useShopBrand = true;
    localStorage.setItem("bushra_use_shop_brand", "1");
    if ($("toggle-shop-brand")) $("toggle-shop-brand").checked = true;
    if ($("print-id-use-brand")) $("print-id-use-brand").checked = true;

    const tpl = getTemplate(state.templateId);
    if (state.shopName) {
      if (tpl.layout === "business-card" || tpl.layout === "business-card-modern" || tpl.layout === "brand-round-sticker") {
        state.names = state.shopName;
      } else if (tpl.layout === "certificate-a4" || tpl.layout === "retail-price-tag" || tpl.layout === "perfume-product-label" || tpl.layout === "cover-teacher-notes") {
        state.venue = state.shopName;
      }
    }
    if (state.shopPhone) {
      state.rsvpPhone = state.shopPhone;
      if ($("input-rsvp-phone")) $("input-rsvp-phone").value = state.shopPhone;
      if (tpl.layout === "cover-teacher-notes" || tpl.layout === "brand-round-sticker") {
        state.notes = state.shopPhone;
      }
    }
    const marginCombo = [state.shopName, state.shopPhone].filter(Boolean).join(" • ");
    if (marginCombo) {
      state.sheetMarginText = marginCombo;
      if ($("sheet-margin-free-text")) $("sheet-margin-free-text").value = marginCombo;
    }
    syncDynamicFieldsUI();
    redraw();
    if ($("drawer-sheet")?.classList.contains("open")) updatePrintSheetPreview();
    pulsePreview();
    showToast("⚡ تم إدراج بيانات مطبعتك المحفوظة بنجاح!");
  }

  function renderPolaroidPerPhotoInputs() {
    const wrap = $("polbatch-per-photo-wrap");
    const list = $("polbatch-per-photo-list");
    if (!wrap || !list) return;
    const count = state.polBatchImages.length;
    wrap.classList.toggle("hidden", count === 0);
    if (!count) { list.innerHTML = ""; return; }
    list.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const inp = document.createElement("input");
      inp.type = "text";
      inp.maxLength = 32;
      inp.placeholder = `صورة ${i + 1}: نص أو تاريخ...`;
      inp.value = state.polBatchPerCaptions[i] || "";
      inp.addEventListener("input", (e) => {
        state.polBatchPerCaptions[i] = e.target.value;
        updatePolaroidBatchPreview();
      });
      list.appendChild(inp);
    }
  }

  function wireCanvasTapAndDrag() {
    const canvas = $("invite-canvas");
    if (!canvas) return;
    let dragState = null;

    const getCanvasPoint = (ev) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((ev.clientX - rect.left) / Math.max(1, rect.width)) * canvas.width,
        y: ((ev.clientY - rect.top) / Math.max(1, rect.height)) * canvas.height
      };
    };

    canvas.addEventListener("pointerdown", (ev) => {
      const pt = getCanvasPoint(ev);
      // 1. Check Delete (×) corner badge of currently selected Free Text Layer
      if (activeFreeTextDeleteBtn) {
        const dist = Math.hypot(pt.x - activeFreeTextDeleteBtn.cx, pt.y - activeFreeTextDeleteBtn.cy);
        if (dist <= activeFreeTextDeleteBtn.r) {
          deleteFreeTextLayer(activeFreeTextDeleteBtn.id);
          return;
        }
      }

      // 2. Check Free Text Layers first (topmost first!) -> allows immediate dragging!
      const freeHits = canvasHitRegions.filter((r) => r.type === "free");
      for (let i = freeHits.length - 1; i >= 0; i--) {
        const reg = freeHits[i];
        if (pt.x >= reg.x && pt.x <= reg.x + reg.w && pt.y >= reg.y && pt.y <= reg.y + reg.h) {
          const layer = state.freeTextLayers.find((l) => l.id === reg.id);
          if (!layer) continue;
          state.selectedFreeTextId = layer.id;
          state.activeTapField = null;
          dragState = {
            id: layer.id,
            offsetX: pt.x / canvas.width - layer.x,
            offsetY: pt.y / canvas.height - layer.y
          };
          canvas.classList.add("dragging-layer");
          try { canvas.setPointerCapture(ev.pointerId); } catch {}
          openTapEditBar("free", layer.id);
          renderFreeTextLayersList();
          redraw();
          return;
        }
      }

      // 3. Check Template Text Fields (Tap-to-Edit directly on preview!)
      const fieldHits = canvasHitRegions.filter((r) => r.type === "field");
      for (let i = fieldHits.length - 1; i >= 0; i--) {
        const reg = fieldHits[i];
        if (pt.x >= reg.x && pt.x <= reg.x + reg.w && pt.y >= reg.y && pt.y <= reg.y + reg.h) {
          state.activeTapField = reg.key;
          state.selectedFreeTextId = null;
          openTapEditBar("field", reg.key, reg.label);
          renderFreeTextLayersList();
          redraw();
          return;
        }
      }

      // Tapped empty background -> clear active selection cleanly
      if (state.activeTapField || state.selectedFreeTextId) {
        closeTapEditBar();
      }
    });

    canvas.addEventListener("pointermove", (ev) => {
      if (!dragState) return;
      ev.preventDefault();
      const pt = getCanvasPoint(ev);
      const layer = state.freeTextLayers.find((l) => l.id === dragState.id);
      if (!layer) return;
      layer.x = Math.max(0.06, Math.min(0.94, pt.x / canvas.width - dragState.offsetX));
      layer.y = Math.max(0.06, Math.min(0.94, pt.y / canvas.height - dragState.offsetY));
      redraw();
    });

    const endDrag = () => {
      if (!dragState) return;
      dragState = null;
      canvas.classList.remove("dragging-layer");
      if ($("drawer-sheet")?.classList.contains("open")) updatePrintSheetPreview();
    };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    // Wire Tap-to-Edit Bar Controls (Text, Font, Size, Color Swatches, Picker, Bg Toggle & Delete)
    $("tap-edit-close-btn")?.addEventListener("click", closeTapEditBar);
    $("tap-edit-delete-btn")?.addEventListener("click", () => {
      const bar = $("tap-edit-bar");
      if (bar?.dataset.mode === "free" && bar.dataset.target) {
        deleteFreeTextLayer(bar.dataset.target);
      }
    });
    $("tap-edit-text")?.addEventListener("input", (e) => {
      const bar = $("tap-edit-bar");
      if (!bar) return;
      const val = e.target.value;
      if (bar.dataset.mode === "free") {
        const layer = state.freeTextLayers.find((l) => l.id === bar.dataset.target);
        if (layer) {
          layer.text = val;
          renderFreeTextLayersList();
          redraw();
        }
      } else {
        const key = bar.dataset.target;
        state[key] = val;
        // Sync all matching Tab 2 inputs cleanly
        const syncMap = {
          names: ["input-names"],
          subtitle: ["input-subtitle", "input-subtitle-main"],
          venue: ["input-venue"],
          message: ["input-message"],
          notes: ["input-notes", "input-notes-main"],
          header: ["input-header", "input-header-main"],
          host: ["input-host", "input-host-main"],
          rsvpPhone: ["input-rsvp-phone", "input-phone-main"]
        };
        (syncMap[key] || []).forEach((id) => { if ($(id)) $(id).value = val; });
        redraw();
      }
    });
    $("tap-edit-font")?.addEventListener("change", (e) => {
      const bar = $("tap-edit-bar");
      if (!bar) return;
      if (bar.dataset.mode === "free") {
        const layer = state.freeTextLayers.find((l) => l.id === bar.dataset.target);
        if (layer) { layer.font = e.target.value === "auto" ? "Cairo" : e.target.value; redraw(); }
      } else {
        const key = bar.dataset.target;
        state.fieldStyles[key] = { ...(state.fieldStyles[key] || {}), font: e.target.value };
        redraw();
      }
    });
    $("tap-edit-size")?.addEventListener("input", (e) => {
      const bar = $("tap-edit-bar");
      if (!bar) return;
      const v = Number(e.target.value);
      if (bar.dataset.mode === "free") {
        const layer = state.freeTextLayers.find((l) => l.id === bar.dataset.target);
        if (layer) { layer.size = v; redraw(); }
      } else {
        const key = bar.dataset.target;
        state.fieldStyles[key] = { ...(state.fieldStyles[key] || {}), sizeScale: v / 100 };
        redraw();
      }
    });
    const applyTapColor = (hex) => {
      const bar = $("tap-edit-bar");
      if (!bar) return;
      if (bar.dataset.mode === "free") {
        const layer = state.freeTextLayers.find((l) => l.id === bar.dataset.target);
        if (layer) { layer.color = hex || "#F9E6A2"; redraw(); }
      } else {
        const key = bar.dataset.target;
        state.fieldStyles[key] = { ...(state.fieldStyles[key] || {}), color: hex || "" };
        redraw();
      }
    };
    $("tap-edit-swatches")?.addEventListener("click", (e) => {
      const sw = e.target.closest(".tap-swatch");
      if (!sw) return;
      document.querySelectorAll("#tap-edit-swatches .tap-swatch").forEach((s) => s.classList.toggle("active", s === sw));
      const col = sw.dataset.color || "";
      if (col && $("tap-edit-color")) $("tap-edit-color").value = col;
      applyTapColor(col);
    });
    $("tap-edit-color")?.addEventListener("input", (e) => applyTapColor(e.target.value));
    $("tap-edit-bg-toggle")?.addEventListener("change", (e) => {
      const bar = $("tap-edit-bar");
      if (bar?.dataset.mode !== "free") return;
      const layer = state.freeTextLayers.find((l) => l.id === bar.dataset.target);
      if (layer) { layer.hasBg = e.target.checked; redraw(); }
    });
    $("tap-edit-bg-color")?.addEventListener("input", (e) => {
      const bar = $("tap-edit-bar");
      if (bar?.dataset.mode !== "free") return;
      const layer = state.freeTextLayers.find((l) => l.id === bar.dataset.target);
      if (layer) { layer.bgColor = e.target.value; redraw(); }
    });
  }

  function syncNavHubForOccasion(occKey) {
    const cleanOcc = occKey === "akleel" ? "wedding" : occKey;
    const OCC_HUB_MAP = {
      wedding: "events", engagement: "events", newborn: "events", graduation: "events", eid: "events",
      birthday: "social", friends: "social",
      certificates: "print", "id-cards": "print", "tickets-tags": "print", business: "print", "print-tools": "print"
    };
    const hub = OCC_HUB_MAP[cleanOcc] || "events";
    const isPrintHub = hub === "print";
    const isStandaloneTools = cleanOcc === "print-tools";
    state.isStandalonePrintTools = isStandaloneTools;
    if (!isStandaloneTools) state.lastTemplateOccasion = cleanOcc;

    // Dedicated Standalone Print Tools Workspace: Hides Template Preview, Editing Tabs & Sticky Bar!
    $("main-workspace")?.classList.toggle("print-tools-standalone", isStandaloneTools);
    document.body.classList.toggle("print-tools-mode", isStandaloneTools);
    $("print-standalone-header")?.classList.toggle("hidden", !isStandaloneTools);

    document.querySelectorAll("#hub-switcher .hub-card").forEach((h) => {
      const isAct = h.dataset.hub === hub;
      h.classList.toggle("active", isAct);
      h.setAttribute("aria-selected", isAct ? "true" : "false");
    });
    const occGrid = $("occasion-grid");
    if (occGrid) occGrid.classList.toggle("print-single-row", isPrintHub);
    document.querySelectorAll("#occasion-grid .cat-pill").forEach((p) => {
      const inHub = p.dataset.hub === hub;
      p.classList.toggle("hidden", !inHub);
      p.classList.toggle("active", p.dataset.occasion === cleanOcc);
    });

    // Hide redundant guide tip inside Print Hub for clean direct workspace
    if ($("studio-guide-tip")) {
      const dismissed = localStorage.getItem("bushra_guide_dismissed") === "1";
      $("studio-guide-tip").classList.toggle("hidden", isPrintHub || dismissed);
    }

    // Preview Meta Bar: Print mode shows Size + Inline Bleed Toggle (hides wedding calligraphy style pill!)
    $("preview-style-badge")?.classList.toggle("hidden", isPrintHub);

    // Context-Aware Header, Stage & Sticky Bottom Bar
    if ($("demo-envelope-label")) {
      $("demo-envelope-label").textContent = isPrintHub ? "وضع المطبعة" : "معاينة المظروف";
    }
    $("demo-btn-ic-env")?.classList.toggle("hidden", isPrintHub);
    $("demo-btn-ic-print")?.classList.toggle("hidden", !isPrintHub);
    $("quick-export-events")?.classList.toggle("hidden", isPrintHub);
    $("quick-export-print")?.classList.toggle("hidden", !isPrintHub);
    $("preview-animate-btn")?.classList.toggle("hidden", isPrintHub);
    if ($("demo-envelope-btn")) {
      $("demo-envelope-btn").dataset.mode = isPrintHub ? "print" : "envelope";
    }

    // Bottom Sticky Bar: Swap "فاجئني" -> "بروفة للعميل" in Print Mode!
    if ($("surprise-btn")) {
      $("surprise-btn").dataset.mode = isPrintHub ? "proof" : "surprise";
    }
    if ($("surprise-btn-label")) {
      $("surprise-btn-label").textContent = isPrintHub ? "بروفة للعميل" : "فاجئني";
    }
    $("surprise-ic-sparkle")?.classList.toggle("hidden", isPrintHub);
    $("surprise-ic-shield")?.classList.toggle("hidden", !isPrintHub);

    // Customize the 4 Studio Bottom Tabs specifically for Print Mode vs Events/Social!
    const tabConfig = isPrintHub
      ? {
          "tab-templates": ["القوالب", "التصميم، المقاس، الألوان"],
          "tab-content":   ["البيانات والنص", "حقول ديناميكية + نص حر"],
          "tab-guests":    ["الهوية والـ QR", "لوجو، QR/باركود، علامة"],
          "tab-print":     ["التصدير والفرخ", "A4/A3/33×48، بروفة، VDP"]
        }
      : {
          "tab-templates": ["القوالب", "التصميم والخط والمقاس"],
          "tab-content":   ["النصوص", "الأسماء والتاريخ والمكان"],
          "tab-guests":    ["الصوت والضيوف", "صوت وQR ومظروف"],
          "tab-print":     ["استوديو الطباعة", "فرخ A4/A3 وPDF بالجملة"]
        };
    Object.entries(tabConfig).forEach(([tabId, [lbl, hint]]) => {
      const tabBtn = document.querySelector(`#studio-tabs .studio-tab[data-tab="${tabId}"]`);
      if (!tabBtn) return;
      const st = tabBtn.querySelector("strong");
      const sm = tabBtn.querySelector(".tab-hint");
      if (st) st.textContent = lbl;
      if (sm) sm.textContent = hint;
    });

    // Hide Wedding-Only Elements Inside Tab 3 when in Print Mode & Show Dedicated Brand Identity Card!
    $("print-identity-card")?.classList.toggle("hidden", !isPrintHub);
    $("drawer-voice")?.classList.toggle("hidden", isPrintHub);
    $("drawer-bulk")?.classList.toggle("hidden", isPrintHub);
    $("field-guest-name-wrap")?.classList.toggle("hidden", isPrintHub);
  }

  function applyOccasion(occKey) {
    const preset = OCCASIONS[occKey] || OCCASIONS.wedding;
    if (occKey !== "akleel") state.occasion = occKey;
    syncNavHubForOccasion(state.occasion);
    state.header = preset.header; state.subtitle = preset.subtitle;
    state.names = preset.names; state.message = preset.message;
    state.venue = preset.venue; state.host = preset.host; state.notes = preset.notes || "";

    // Pick first template & best matching Master Calligraphy Preset for this category
    const catPresetMap = { wedding: "gulf-royal", engagement: "egypt-pearl", birthday: "baby-modern", friends: "editorial-modern", newborn: "baby-modern", graduation: "editorial-modern", eid: "diwani-classic" };
    state.typoPreset = catPresetMap[state.occasion] || "gulf-royal";
    state.photoLayout = "auto";
    state.cardSide = "front";
    document.querySelectorAll("#card-side-switcher .side-pill").forEach((b) => b.classList.toggle("active", b.dataset.side === "front"));
    document.querySelectorAll("#typo-preset-grid .typo-preset-card").forEach((b) => b.classList.toggle("active", b.dataset.preset === state.typoPreset));
    document.querySelectorAll("#photo-style-bar .photo-wf-card").forEach((b) => b.classList.toggle("active", b.dataset.playout === "auto"));

    const catTemplates = TEMPLATES.filter((t) => t.category === state.occasion);
    if (catTemplates.length && !catTemplates.some((t) => t.id === state.templateId)) {
      state.templateId = catTemplates[0].id;
    }
    const chosenTpl = getTemplate(state.templateId);
    // Sync sample text of the chosen template immediately so sub-tab preview is NEVER mismatched!
    if (chosenTpl.sampleText) {
      ["names", "subtitle", "venue", "notes", "message"].forEach((k) => {
        if (chosenTpl.sampleText[k] !== undefined) state[k] = chosenTpl.sampleText[k];
      });
    }

    $("input-header").value = state.header; $("input-subtitle").value = state.subtitle;
    $("input-names").value = state.names; $("input-message").value = state.message;
    $("input-venue").value = state.venue; $("input-host").value = state.host;
    $("input-notes").value = state.notes;

    if (chosenTpl.defaultRatio) {
      state.ratio = chosenTpl.defaultRatio;
    } else if (state.occasion !== "certificates" && state.occasion !== "business" && (RATIOS[state.ratio]?.isPrint || state.ratio === "16:9")) {
      state.ratio = "9:16";
    }
    document.querySelectorAll("#ratio-grid .ratio-card").forEach((c) => c.classList.toggle("active", c.dataset.ratio === state.ratio));
    syncNavHubForOccasion(state.occasion);
    syncDynamicFieldsUI();
    renderTemplatesGrid();
    redraw();
  }

  function surpriseMe() {
    const catList = TEMPLATES.filter((t) => t.category === state.occasion);
    const randTpl = catList[Math.floor(Math.random() * catList.length)] || TEMPLATES[0];
    const presetKeys = Object.keys(TYPO_PRESETS);
    const randPreset = presetKeys[Math.floor(Math.random() * presetKeys.length)];
    state.templateId = randTpl.id;
    state.typoPreset = randPreset;
    state.photoLayout = "auto";
    document.querySelectorAll("#typo-preset-grid .typo-preset-card").forEach((b) => b.classList.toggle("active", b.dataset.preset === randPreset));
    document.querySelectorAll("#photo-style-bar .photo-wf-card").forEach((b) => b.classList.toggle("active", b.dataset.playout === "auto"));
    syncNavHubForOccasion(state.occasion);
    renderTemplatesGrid();
    ensurePresetFonts(randPreset).then(() => { redraw(); pulsePreview(); });
    redraw();
    showToast(`تم اختيار «${randTpl.name}» بستايل ${TYPO_PRESETS[randPreset].label}`);
  }

  function wireEditorEvents() {
    $("input-date").value = state.date;
    $("pay-instapay").textContent = CFG.instapayHandle || "tarekmoustafa15@instapay";
    $("pay-vfcash").textContent = CFG.vodafoneCash || "01130183152";
    if ($("pay-instapay-link") && CFG.instapayUrl) $("pay-instapay-link").href = CFG.instapayUrl;
    if ($("vip-instapay-btn") && CFG.instapayUrl) $("vip-instapay-btn").href = CFG.instapayUrl;
    if ($("vip-telegram-pay-btn") && CFG.telegramUrl) $("vip-telegram-pay-btn").href = CFG.telegramUrl;

    // Coordinated 1 / 2 / 3 Month Duration Switcher inside VIP Modal
    $("vip-duration-switcher")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".dur-btn");
      if (!btn) return;
      document.querySelectorAll("#vip-duration-switcher .dur-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.selectedDays = Number(btn.dataset.days) || 90;
      renderVipModalPlans();
    });
    renderVipModalPlans();

    // Multi-Photo Batch Upload ("اختر الكل معاً" — up to 4 photos at once!)
    $("multi-photo-batch-input")?.addEventListener("change", (e) => {
      const files = Array.from(e.target.files || []).slice(0, 4);
      if (!files.length) return;
      let loadedCount = 0;
      files.forEach((file, idx) => {
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            state.subjectImages[idx] = img;
            if (idx === 0) state.subjectImage = img;
            loadedCount++;
            if (loadedCount === files.length) {
              renderMultiPhotoSlots();
              redraw();
              pulsePreview();
              showToast(`📸 تم إضافة ${loadedCount} صور داخل الكولاج!`);
            }
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
      e.target.value = "";
    });

    // Level 1: 3-Hub Main Section Switcher (Events / Friends & Birthdays / Print Shop Pro)
    if ($("hub-switcher")) {
      $("hub-switcher").addEventListener("click", (e) => {
        const hubBtn = e.target.closest(".hub-card");
        if (!hubBtn) return;
        const targetOcc = hubBtn.dataset.defaultOcc || "wedding";
        applyOccasion(targetOcc);
      });
    }

    // Level 2: Sub-Category Pills (Including Dedicated Print Tools Section!)
    $("occasion-grid").addEventListener("click", (e) => {
      const btn = e.target.closest(".cat-pill");
      if (!btn) return;
      const occ = btn.dataset.occasion;
      if (occ === "print-tools") {
        syncNavHubForOccasion("print-tools");
        const printTabBtn = document.querySelector('#studio-tabs .studio-tab[data-tab="tab-print"]');
        if (printTabBtn) {
          printTabBtn.click();
          $("studio-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }
      applyOccasion(occ);
      // Ensure Templates gallery tab is visible when switching to a template category
      const tplTabBtn = document.querySelector('#studio-tabs .studio-tab[data-tab="tab-templates"]');
      if (tplTabBtn && !tplTabBtn.classList.contains("active")) tplTabBtn.click();
    });

    // Back to Templates button inside Standalone Print Tools Header
    $("exit-print-tools-btn")?.addEventListener("click", () => {
      const targetOcc = (state.lastTemplateOccasion && state.lastTemplateOccasion !== "print-tools") ? state.lastTemplateOccasion : "certificates";
      applyOccasion(targetOcc);
      const tplTabBtn = document.querySelector('#studio-tabs .studio-tab[data-tab="tab-templates"]');
      if (tplTabBtn) tplTabBtn.click();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Certificate Seal & Verification QR Selector
    $("cert-seal-pills")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-seal]");
      if (!btn) return;
      state.certSeal = btn.dataset.seal || "gold";
      document.querySelectorAll("#cert-seal-pills .mini-pill").forEach((b) => b.classList.toggle("active", b === btn));
      redraw();
      pulsePreview();
    });
    $("toggle-cert-qr")?.addEventListener("change", (e) => {
      state.certShowQr = Boolean(e.target.checked);
      redraw();
    });

    // Quick-jump button inside Print Hub explainer -> opens dedicated Print Tools section
    if ($("jump-print-studio-btn")) {
      $("jump-print-studio-btn").addEventListener("click", () => {
        syncNavHubForOccasion("print-tools");
        const tabBtn = document.querySelector('#studio-tabs .studio-tab[data-tab="tab-print"]');
        if (tabBtn) {
          tabBtn.click();
          $("studio-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    // Commercial Template Sub-Filter inside Business/Print Gallery
    $("business-subfilter")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-bsub]");
      if (!btn) return;
      state.businessSubFilter = btn.dataset.bsub || "all";
      document.querySelectorAll("#business-subfilter .mini-pill").forEach((b) => b.classList.toggle("active", b === btn));
      renderTemplatesGrid();
    });

    // Print Tools Focused 4-Category Filter inside Tab 4
    $("print-tools-filter")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pcat]");
      if (!btn) return;
      const cat = btn.dataset.pcat || "all";
      document.querySelectorAll("#print-tools-filter .mini-pill").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll('#tab-print .tool-drawer[data-print-cat]').forEach((dr) => {
        dr.classList.toggle("hidden", cat !== "all" && dr.dataset.printCat !== cat);
      });
      document.querySelectorAll('#tab-print .print-group-divider[data-print-group]').forEach((dv) => {
        dv.classList.toggle("hidden", cat !== "all" && dv.dataset.printGroup !== cat);
      });
    });

    // Dismissible Explainers (Saves Precious Vertical Space on Mobile Phones!)
    if (localStorage.getItem("bushra_explainer_dismissed") === "1") {
      $("occasion-explainer")?.classList.add("hidden");
    }
    if (localStorage.getItem("bushra_guide_dismissed") === "1") {
      $("studio-guide-tip")?.classList.add("hidden");
    }
    $("dismiss-explainer-btn")?.addEventListener("click", () => {
      $("occasion-explainer")?.classList.add("hidden");
      localStorage.setItem("bushra_explainer_dismissed", "1");
    });
    $("dismiss-guide-btn")?.addEventListener("click", () => {
      $("studio-guide-tip")?.classList.add("hidden");
      localStorage.setItem("bushra_guide_dismissed", "1");
    });

    // Tier filter (All / Free / VIP)
    $("tier-filter").addEventListener("click", (e) => {
      const btn = e.target.closest(".mini-pill");
      if (!btn) return;
      document.querySelectorAll("#tier-filter .mini-pill").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      state.tierFilter = btn.dataset.tier;
      syncNavHubForOccasion(state.occasion);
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

    // Studio Tabs + Dynamic Contextual Micro-Guide
    const TAB_GUIDES = {
      "tab-templates": "اختر التصميم المناسب من المعرض، واضغط على أي أداة بالأسفل لو حابب تغيّر الخط أو شكل الصورة أو المقاس.",
      "tab-content": "اكتب الأسماء والتاريخ والمكان براحتك — كل حرف بتعدّله بيظهر فوراً على التصميم قدامك.",
      "tab-guests": "اضغط على أي أداة بالأسفل لإضافة رسالة صوتية بصوتك أو باركود QR أو توليد روابط واتساب بالاسم.",
      "tab-print": "استوديو مكاتب الطباعة Pro — اضغط على أي أداة لتوليد فرخ A4/A3 بعلامات القص، أو طباعة شهادات وكروت بالجملة PDF!"
    };
    $("studio-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".studio-tab");
      if (!btn) return;
      document.querySelectorAll(".studio-tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      $(btn.dataset.tab).classList.add("active");
      if ($("studio-guide-text") && TAB_GUIDES[btn.dataset.tab]) {
        $("studio-guide-text").textContent = TAB_GUIDES[btn.dataset.tab];
      }
      // Mobile Sticky Mini Preview when Typing in Tab 2!
      $("main-workspace")?.classList.toggle("mobile-typing-mode", btn.dataset.tab === "tab-content");
      if (btn.dataset.tab === "tab-content") syncDynamicFieldsUI();
      if (btn.dataset.tab === "tab-guests") {
        // In Print Hub, auto-open QR Studio drawer so Identity + QR/Barcode show cleanly!
        if (state.occasion === "certificates" || state.occasion === "business") {
          const qrDr = $("drawer-qr");
          if (qrDr && !qrDr.classList.contains("open")) {
            qrDr.classList.add("open");
            qrDr.querySelector(".drawer-trigger")?.setAttribute("aria-expanded", "true");
          }
        }
      }
      if (btn.dataset.tab === "tab-print") {
        updateDrawerSummaries();
        updatePrintSheetPreview();
      }
    });

    // Clean Single-Open Accordion Tool Drawers (All Collapsed by Default!)
    document.querySelectorAll(".drawer-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const drawer = trigger.closest(".tool-drawer");
        const stack = trigger.closest(".drawers-stack");
        if (!drawer) return;
        const willOpen = !drawer.classList.contains("open");
        if (stack) {
          stack.querySelectorAll(".tool-drawer.open").forEach((other) => {
            if (other !== drawer) {
              other.classList.remove("open");
              other.querySelector(".drawer-trigger")?.setAttribute("aria-expanded", "false");
            }
          });
        }
        drawer.classList.toggle("open", willOpen);
        trigger.setAttribute("aria-expanded", String(willOpen));
        if (willOpen && drawer.id === "drawer-sheet") updatePrintSheetPreview();
        if (willOpen && drawer.id === "drawer-idphoto") updateIdPhotoPreview();
        if (willOpen && drawer.id === "drawer-polaroid-batch") updatePolaroidBatchPreview();
      });
    });

    // Double-Sided Card Switcher (Front / Back) + Live Bleed/Safe-Zone Pre-Press Overlay
    $("card-side-switcher")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".side-pill");
      if (!btn) return;
      document.querySelectorAll("#card-side-switcher .side-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.cardSide = btn.dataset.side || "front";
      redraw();
      pulsePreview();
    });
    $("toggle-bleed-guides")?.addEventListener("change", (e) => {
      state.showBleedGuides = e.target.checked;
      redraw();
    });

    // Phase 2: Print Shop Pro 2.0 Controls (Duplex, 4x6 ID Maker, 12-Photo Polaroids, 3-Col VDP, White-Label, Presets)
    $("print-paper-size")?.addEventListener("change", (e) => { state.printPaper = e.target.value; updateDrawerSummaries(); updatePrintSheetPreview(); });
    $("print-grid-mode")?.addEventListener("change", (e) => { state.printGrid = e.target.value; updateDrawerSummaries(); updatePrintSheetPreview(); });
    $("toggle-crop-marks")?.addEventListener("change", (e) => { state.printCropMarks = e.target.checked; updatePrintSheetPreview(); });
    $("export-sheet-pdf-btn")?.addEventListener("click", () => exportPrintSheet("pdf"));
    $("export-sheet-png-btn")?.addEventListener("click", () => exportPrintSheet("png"));
    $("export-duplex-pdf-btn")?.addEventListener("click", exportDuplexPdf);

    // 4x6 / 3.5x4.5 Passport & ID Photo Maker Events
    $("id-photo-input")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          state.idPhotoImg = img;
          state.idPhotoOrigImg = img;
          $("id-reset-bg-btn")?.classList.add("hidden");
          updateIdPhotoPreview();
          showToast("🪪 تم تجهيز شيت الصور الشخصية بدقة 300 DPI!");
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
    $("id-photo-size")?.addEventListener("change", (e) => { state.idPhotoSize = e.target.value; updateDrawerSummaries(); updateIdPhotoPreview(); });
    $("id-paper-size")?.addEventListener("change", (e) => { state.idPaperSize = e.target.value; updateIdPhotoPreview(); });
    $("id-zoom")?.addEventListener("input", (e) => { state.idZoom = Number(e.target.value); updateIdPhotoPreview(); });
    $("id-bright")?.addEventListener("input", (e) => { state.idBright = Number(e.target.value); updateIdPhotoPreview(); });
    $("export-id-pdf-btn")?.addEventListener("click", () => exportIdPhotoSheet("pdf"));
    $("export-id-png-btn")?.addEventListener("click", () => exportIdPhotoSheet("png"));

    // 12-Different-Photos Polaroid Batch A4 Sheet Events
    $("polbatch-files-input")?.addEventListener("change", (e) => {
      const files = Array.from(e.target.files || []).slice(0, 12);
      if (!files.length) return;
      state.polBatchImages = [];
      let done = 0;
      files.forEach((file, idx) => {
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            state.polBatchImages[idx] = img;
            done++;
            if (done === files.length) {
              state.polBatchPerCaptions = new Array(files.length).fill("");
              $("polbatch-clear-btn")?.classList.remove("hidden");
              renderPolaroidPerPhotoInputs();
              updateDrawerSummaries();
              updatePolaroidBatchPreview();
              showToast(`📸 تم رص ${done} صورة مختلفة في شيت البولارويد A4!`);
            }
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
      e.target.value = "";
    });
    $("polbatch-clear-btn")?.addEventListener("click", () => {
      state.polBatchImages = [];
      state.polBatchPerCaptions = [];
      $("polbatch-clear-btn")?.classList.add("hidden");
      renderPolaroidPerPhotoInputs();
      updateDrawerSummaries();
      updatePolaroidBatchPreview();
    });
    $("polbatch-sheet-title")?.addEventListener("input", (e) => { state.polBatchSheetTitle = e.target.value; updatePolaroidBatchPreview(); });
    $("polbatch-grid")?.addEventListener("change", (e) => { state.polBatchGrid = e.target.value; updatePolaroidBatchPreview(); });
    $("polbatch-style")?.addEventListener("change", (e) => { state.polBatchStyle = e.target.value; updatePolaroidBatchPreview(); });
    $("polbatch-caption")?.addEventListener("input", (e) => { state.polBatchCaption = e.target.value; updatePolaroidBatchPreview(); });
    $("export-polbatch-pdf-btn")?.addEventListener("click", () => exportPolaroidBatchSheet("pdf"));
    $("export-polbatch-png-btn")?.addEventListener("click", () => exportPolaroidBatchSheet("png"));

    // Sheet Generator Custom Uploaded Design + Card/Margin Free Text Events (V23!)
    $("sheet-custom-file-input")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          state.sheetCustomImg = img;
          $("sheet-custom-clear-btn")?.classList.remove("hidden");
          updatePrintSheetPreview();
          showToast("✅ تم تحميل تصميمك الجاهز على الفرخ — أضف أي نص حر أو صدّر PDF مباشرة!");
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
      e.target.value = "";
    });
    $("sheet-custom-clear-btn")?.addEventListener("click", () => {
      state.sheetCustomImg = null;
      $("sheet-custom-clear-btn")?.classList.add("hidden");
      updatePrintSheetPreview();
      showToast("تم الرجوع لتصميم الاستوديو الحالي على الفرخ.");
    });
    $("sheet-card-free-text")?.addEventListener("input", (e) => { state.sheetCardFreeText = e.target.value; updatePrintSheetPreview(); });
    $("sheet-margin-free-text")?.addEventListener("input", (e) => { state.sheetMarginText = e.target.value; updatePrintSheetPreview(); });
    $("sheet-add-canvas-text-btn")?.addEventListener("click", () => {
      addFreeTextLayer("01130183152");
      $("preview-stage")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("sheet-fill-shop-margin-btn")?.addEventListener("click", () => {
      const combo = [state.shopName, state.shopPhone].filter(Boolean).join(" • ");
      if (!combo) {
        runQuickFillShopData();
        return;
      }
      state.sheetMarginText = combo;
      if ($("sheet-margin-free-text")) $("sheet-margin-free-text").value = combo;
      updatePrintSheetPreview();
      showToast("⚡ تم إدراج بيانات مطبعتك على هامش الفرخ!");
    });

    // Multi-Column CSV Bulk VDP Events
    $("vdp-names-input")?.addEventListener("input", (e) => {
      const cnt = e.target.value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean).length;
      if ($("vdp-count-label")) $("vdp-count-label").textContent = `${cnt} صف`;
    });
    $("vdp-csv-input")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const lines = String(reader.result || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
        if ($("vdp-names-input")) {
          $("vdp-names-input").value = lines.slice(0, 60).join("\n");
          $("vdp-names-input").dispatchEvent(new Event("input"));
          showToast(`📄 تم استيراد ${Math.min(60, lines.length)} صف من الملف!`);
        }
      };
      reader.readAsText(file, "UTF-8");
      e.target.value = "";
    });
    $("run-vdp-pdf-btn")?.addEventListener("click", runBulkVdpPdfExport);

    // White-Label Shop Mode (Persisted Locally + Synced 2-Way with Tab 3 Identity Card!)
    if ($("input-shop-name")) $("input-shop-name").value = state.shopName;
    if ($("input-shop-phone")) $("input-shop-phone").value = state.shopPhone;
    if ($("toggle-shop-brand")) $("toggle-shop-brand").checked = state.useShopBrand;
    if ($("print-id-shop-name")) $("print-id-shop-name").value = state.shopName;
    if ($("print-id-shop-phone")) $("print-id-shop-phone").value = state.shopPhone;
    if ($("print-id-use-brand")) $("print-id-use-brand").checked = state.useShopBrand;
    if ($("print-id-show-watermark")) $("print-id-show-watermark").checked = state.showWatermark;

    const loadShopLogoImg = (dataUrl) => {
      if (!dataUrl) {
        state.shopLogoImg = null;
        $("shop-logo-thumb")?.classList.add("hidden");
        $("clear-shop-logo-btn")?.classList.add("hidden");
        $("print-id-logo-thumb")?.classList.add("hidden");
        $("print-id-clear-logo-btn")?.classList.add("hidden");
        return;
      }
      const img = new Image();
      img.onload = () => {
        state.shopLogoImg = img;
        if ($("shop-logo-thumb")) { $("shop-logo-thumb").src = dataUrl; $("shop-logo-thumb").classList.remove("hidden"); }
        $("clear-shop-logo-btn")?.classList.remove("hidden");
        if ($("print-id-logo-thumb")) { $("print-id-logo-thumb").src = dataUrl; $("print-id-logo-thumb").classList.remove("hidden"); }
        $("print-id-clear-logo-btn")?.classList.remove("hidden");
        redraw();
      };
      img.src = dataUrl;
    };
    if (state.shopLogoDataUrl) loadShopLogoImg(state.shopLogoDataUrl);

    $("shop-logo-input")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.shopLogoDataUrl = String(reader.result || "");
        try { localStorage.setItem("bushra_shop_logo", state.shopLogoDataUrl); } catch {}
        loadShopLogoImg(state.shopLogoDataUrl);
        showToast("🏪 تم حفظ لوجو مطبعتك بنجاح!");
      };
      reader.readAsDataURL(file);
    });
    const clearShopLogo = () => {
      state.shopLogoDataUrl = ""; localStorage.removeItem("bushra_shop_logo"); loadShopLogoImg(""); redraw();
    };
    $("clear-shop-logo-btn")?.addEventListener("click", clearShopLogo);
    $("print-id-clear-logo-btn")?.addEventListener("click", clearShopLogo);

    const setShopName = (val) => {
      state.shopName = val;
      localStorage.setItem("bushra_shop_name", val);
      if ($("input-shop-name") && $("input-shop-name").value !== val) $("input-shop-name").value = val;
      if ($("print-id-shop-name") && $("print-id-shop-name").value !== val) $("print-id-shop-name").value = val;
      redraw();
    };
    const setShopPhone = (val) => {
      state.shopPhone = val;
      localStorage.setItem("bushra_shop_phone", val);
      if ($("input-shop-phone") && $("input-shop-phone").value !== val) $("input-shop-phone").value = val;
      if ($("print-id-shop-phone") && $("print-id-shop-phone").value !== val) $("print-id-shop-phone").value = val;
      redraw();
    };
    const setUseShopBrand = (checked) => {
      if (checked && !hasPrintProAccess()) {
        showToast("👁️ معاينة وضع المطبعة مفعّلة — التصدير النهائي متاح في باقة مكاتب الطباعة Pro");
      }
      state.useShopBrand = checked;
      localStorage.setItem("bushra_use_shop_brand", checked ? "1" : "0");
      if ($("toggle-shop-brand")) $("toggle-shop-brand").checked = checked;
      if ($("print-id-use-brand")) $("print-id-use-brand").checked = checked;
      redraw();
    };
    $("input-shop-name")?.addEventListener("input", (e) => setShopName(e.target.value));
    $("print-id-shop-name")?.addEventListener("input", (e) => setShopName(e.target.value));
    $("input-shop-phone")?.addEventListener("input", (e) => setShopPhone(e.target.value));
    $("print-id-shop-phone")?.addEventListener("input", (e) => setShopPhone(e.target.value));
    $("toggle-shop-brand")?.addEventListener("change", (e) => setUseShopBrand(e.target.checked));
    $("print-id-use-brand")?.addEventListener("change", (e) => setUseShopBrand(e.target.checked));
    $("print-id-show-watermark")?.addEventListener("change", (e) => {
      if (!e.target.checked && !isVipActiveNow()) { e.target.checked = true; openModal("vip-modal"); return; }
      state.showWatermark = e.target.checked;
      if ($("toggle-watermark")) $("toggle-watermark").checked = state.showWatermark;
      redraw();
    });

    // 1-Tap Print Size Presets (6 Real Industry Print-Shop Standards!)
    $("print-presets-row")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-ppreset]");
      if (!btn) return;
      const map = {
        "cert-a4": { ratio: "A4-L", paper: "A4L", grid: "1x1", label: "شهادة A4 أفقي حقيقي (297×210mm)" },
        "biz-9x5": { ratio: "CARD-90x50", paper: "A4", grid: "2x5", label: "كارت 90×50mm دقيق (10 في A4)" },
        "biz-sra3": { ratio: "CARD-90x50", paper: "SRA3", grid: "3x7", label: "21 كارت 90×50mm على ربع كوشيه 33×48 سم" },
        "badge-6": { ratio: "4:5", paper: "A4", grid: "2x3", label: "باجات مؤتمرات VIP (6 في A4)" },
        "sticker-12": { ratio: "STICKER-50", paper: "A4", grid: "3x4", label: "استيكر دائري 5×5سم (12 في A4)" },
        "price-40": { ratio: "TAG-30x20", paper: "A4", grid: "5x8", label: "40 تيكت سعر وباركود 3×2سم في A4" },
        "school-24": { ratio: "LABEL-62x32", paper: "A4", grid: "3x8", label: "24 تيكت كراسات مدرسية في A4" },
        "invite-4": { ratio: "A5-P", paper: "A4", grid: "2x2", label: "دعوات A5 حقيقي (4 في A4)" }
      };
      const p = map[btn.dataset.ppreset];
      if (!p) return;
      state.ratio = p.ratio; state.printPaper = p.paper; state.printGrid = p.grid;
      if ($("print-paper-size")) $("print-paper-size").value = p.paper;
      if ($("print-grid-mode")) $("print-grid-mode").value = p.grid;
      document.querySelectorAll("#ratio-grid .ratio-card").forEach((c) => c.classList.toggle("active", c.dataset.ratio === state.ratio));
      redraw();
      updatePrintSheetPreview();
      showToast(`📐 تم الضبط على: ${p.label}`);
    });

    $("demo-envelope-btn").addEventListener("click", () => {
      if ($("demo-envelope-btn").dataset.mode === "print") {
        syncNavHubForOccasion("print-tools");
        const tab4 = document.querySelector('#studio-tabs .studio-tab[data-tab="tab-print"]');
        if (tab4) tab4.click();
        // Reset filter to All or Shop and open White-Label Print Shop Mode drawer cleanly!
        const shopPill = document.querySelector('#print-tools-filter .mini-pill[data-pcat="shop"]');
        if (shopPill) shopPill.click();
        const wl = $("drawer-whitelabel");
        if (wl) {
          wl.classList.add("open");
          wl.querySelector(".drawer-trigger")?.setAttribute("aria-expanded", "true");
          setTimeout(() => wl.scrollIntoView({ behavior: "smooth", block: "center" }), 70);
        }
        return;
      }
      mountRsvpGuestView({ ...state }, true);
    });

    $("quick-print-sheet-btn")?.addEventListener("click", () => {
      state.sheetCustomImg = null;
      syncNavHubForOccasion("print-tools");
      const tab4 = document.querySelector('#studio-tabs .studio-tab[data-tab="tab-print"]');
      if (tab4) tab4.click();
      const pressPill = document.querySelector('#print-tools-filter .mini-pill[data-pcat="press"]');
      if (pressPill) pressPill.click();
      const sh = $("drawer-sheet");
      if (sh) {
        sh.classList.add("open");
        sh.querySelector(".drawer-trigger")?.setAttribute("aria-expanded", "true");
        updatePrintSheetPreview();
        setTimeout(() => sh.scrollIntoView({ behavior: "smooth", block: "start" }), 70);
      }
      showToast("🖨️ تم إرسال تصميمك الحالي لفرخ الطباعة A4 / A3 / 33×48!");
    });
    $("quick-stage-shop-btn")?.addEventListener("click", () => {
      const tab3 = document.querySelector('#studio-tabs .studio-tab[data-tab="tab-guests"]');
      if (tab3) tab3.click();
      setTimeout(() => {
        $("print-identity-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 70);
    });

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
      pulsePreview();
      ensurePresetFonts(state.typoPreset).then(() => redraw());
      const pLabel = TYPO_PRESETS[state.typoPreset]?.label || "";
      if (pLabel) showToast(`تم تطبيق ستايل «${pLabel}»`);
    });

    $("tone-grid")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".mini-pill");
      if (!btn) return;
      document.querySelectorAll("#tone-grid .mini-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.textTone = btn.dataset.tone;
      redraw();
      pulsePreview();
    });

    $("input-font-scale")?.addEventListener("input", (e) => {
      state.fontScale = Number(e.target.value);
      if ($("font-scale-val")) $("font-scale-val").textContent = `${state.fontScale}%`;
      redraw();
    });

    $("input-photo-zoom")?.addEventListener("input", (e) => { state.photoZoom = Number(e.target.value); redraw(); });
    $("input-photo-y")?.addEventListener("input", (e) => { state.photoOffsetY = Number(e.target.value); redraw(); });

    $("photo-style-bar")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".photo-wf-card");
      if (!btn) return;
      document.querySelectorAll("#photo-style-bar .photo-wf-card").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.photoLayout = btn.dataset.playout;
      redraw();
      pulsePreview();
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
      updateDrawerSummaries();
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
      updateDrawerSummaries();
    });

    const bindInput = (id, prop, mirrorId = "") => {
      const el = $(id);
      if (!el) return;
      el.addEventListener("input", (e) => {
        state[prop] = e.target.value;
        if (mirrorId && $(mirrorId) && $(mirrorId).value !== e.target.value) $(mirrorId).value = e.target.value;
        redraw();
      });
    };
    bindInput("input-header", "header", "input-header-main");
    bindInput("input-header-main", "header", "input-header");
    bindInput("input-subtitle", "subtitle", "input-subtitle-main");
    bindInput("input-subtitle-main", "subtitle", "input-subtitle");
    bindInput("input-names", "names");
    bindInput("input-message", "message");
    bindInput("input-date", "date");
    bindInput("input-time", "time");
    bindInput("input-venue", "venue");
    bindInput("input-host", "host", "input-host-main");
    bindInput("input-host-main", "host", "input-host");
    bindInput("input-notes", "notes", "input-notes-main");
    bindInput("input-notes-main", "notes", "input-notes");
    bindInput("input-guest-name", "guestName");
    bindInput("input-map", "mapUrl");
    bindInput("input-rsvp-phone", "rsvpPhone", "input-phone-main");
    bindInput("input-phone-main", "rsvpPhone", "input-rsvp-phone");

    // V23: Free Text Layer + Quick Fill Shop Data + Tap-to-Edit on Canvas!
    $("add-free-text-btn")?.addEventListener("click", () => addFreeTextLayer("نص حر — اسحبني لأي مكان"));
    $("quick-fill-shop-btn")?.addEventListener("click", runQuickFillShopData);
    wireCanvasTapAndDrag();

    // Subject Photo Upload (Works on ANY template — auto-picks best photo layout!)
    $("subject-photo-input").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          state.subjectImage = img;
          state.subjectImages[0] = img;
          const tpl = getTemplate();
          if (!tpl.hasPhoto && state.photoLayout === "auto") {
            const bestPhotoMap = { wedding: "couple-arch", engagement: "polaroid-collage", birthday: "bday-teddy-frame", friends: "polaroid-collage", newborn: "baby-wreath", graduation: "photo-arch-split", eid: "cinematic-photo" };
            state.photoLayout = bestPhotoMap[state.occasion] || "couple-arch";
            document.querySelectorAll("#photo-style-bar .photo-wf-card").forEach((b) => b.classList.toggle("active", b.dataset.playout === state.photoLayout));
          }
          redraw();
          pulsePreview();
          showToast("تم دمج صورتك داخل القالب — جرب التبديل بين ستايلات وضع الصورة!");
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });

    $("clear-subject-btn").addEventListener("click", () => {
      state.subjectImage = null; state.subjectImages[0] = null; $("subject-photo-input").value = ""; redraw();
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
      if (!e.target.checked && !isVipActiveNow()) { e.target.checked = true; openModal("vip-modal"); return; }
      state.showWatermark = e.target.checked;
      if ($("print-id-show-watermark")) $("print-id-show-watermark").checked = state.showWatermark;
      redraw();
    });

    $("toggle-qr").addEventListener("change", (e) => { state.showQr = e.target.checked; redraw(); });
    if ($("toggle-hide-builtin-qr")) {
      $("toggle-hide-builtin-qr").addEventListener("change", (e) => { state.hideBuiltInQr = e.target.checked; redraw(); });
    }
    // Smart 3-Mode QR Switcher (Auto / Custom Link / Upload Own QR Image)
    if ($("qr-mode-pills")) {
      $("qr-mode-pills").addEventListener("click", (e) => {
        const btn = e.target.closest(".mini-pill");
        if (!btn) return;
        state.qrMode = btn.dataset.qrmode || "auto";
        document.querySelectorAll("#qr-mode-pills .mini-pill").forEach((b) => b.classList.toggle("active", b === btn));
        $("qr-custom-link-box")?.classList.toggle("hidden", state.qrMode !== "link");
        $("qr-upload-box")?.classList.toggle("hidden", state.qrMode !== "upload");
        // If user switches to Link or Upload on a standard invitation, auto-enable showQr so they immediately see it!
        const curTpl = getTemplate(state.templateId);
        const isBuiltIn = curTpl.layout === "business-card" || curTpl.layout === "business-card-modern" || curTpl.layout === "event-lanyard-badge";
        if (!isBuiltIn && (state.qrMode === "link" || state.qrMode === "upload") && !state.showQr) {
          state.showQr = true;
          if ($("toggle-qr")) $("toggle-qr").checked = true;
        }
        redraw();
      });
    }
    if ($("input-qr-custom-data")) {
      $("input-qr-custom-data").addEventListener("input", (e) => {
        state.qrCustomData = e.target.value;
        redraw();
      });
    }
    if ($("input-qr-label")) {
      $("input-qr-label").addEventListener("input", (e) => {
        state.qrLabel = e.target.value;
        redraw();
      });
    }
    if ($("qr-custom-file-input")) {
      $("qr-custom-file-input").addEventListener("change", (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          const img = new Image();
          img.onload = () => {
            state.qrCustomImg = img;
            state.qrMode = "upload";
            document.querySelectorAll("#qr-mode-pills .mini-pill").forEach((b) => b.classList.toggle("active", b.dataset.qrmode === "upload"));
            $("qr-upload-box")?.classList.remove("hidden");
            $("qr-custom-link-box")?.classList.add("hidden");
            if ($("qr-custom-thumb")) { $("qr-custom-thumb").src = r.result; $("qr-custom-thumb").classList.remove("hidden"); }
            $("clear-qr-custom-btn")?.classList.remove("hidden");
            showToast("✅ تم وضع صورة الباركود الخاصة بك داخل التصميم!");
            redraw();
          };
          img.src = r.result;
        };
        r.readAsDataURL(f);
        e.target.value = "";
      });
    }
    if ($("clear-qr-custom-btn")) {
      $("clear-qr-custom-btn").addEventListener("click", () => {
        state.qrCustomImg = null;
        state.qrMode = "auto";
        document.querySelectorAll("#qr-mode-pills .mini-pill").forEach((b) => b.classList.toggle("active", b.dataset.qrmode === "auto"));
        $("qr-upload-box")?.classList.add("hidden");
        $("qr-custom-thumb")?.classList.add("hidden");
        $("clear-qr-custom-btn")?.classList.add("hidden");
        showToast("تم الرجوع للباركود التلقائي.");
        redraw();
      });
    }
    // 1-Tap Jump from Live QR Context Bar right underneath the canvas -> opens Tab 3 + expands QR Studio Drawer!
    if ($("qr-context-edit-btn")) {
      $("qr-context-edit-btn").addEventListener("click", () => {
        const tab3 = document.querySelector('#studio-tabs .studio-tab[data-tab="tab-guests"]');
        if (tab3) tab3.click();
        const drawerQr = $("drawer-qr");
        if (drawerQr) {
          document.querySelectorAll('[data-acc-group="guests"] .tool-drawer.open').forEach((o) => {
            if (o !== drawerQr) { o.classList.remove("open"); o.querySelector(".drawer-trigger")?.setAttribute("aria-expanded", "false"); }
          });
          drawerQr.classList.add("open");
          drawerQr.querySelector(".drawer-trigger")?.setAttribute("aria-expanded", "true");
          setTimeout(() => drawerQr.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
        }
      });
    }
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
    $("surprise-btn").addEventListener("click", () => {
      if ($("surprise-btn").dataset.mode === "proof") {
        exportClientProofWatermark();
      } else {
        surpriseMe();
      }
    });
    $("export-main-btn").addEventListener("click", openExportModal);
    $("export-size-pills")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-ratio]");
      if (!btn) return;
      state.ratio = btn.dataset.ratio;
      document.querySelectorAll("#ratio-grid .ratio-card").forEach((c) => c.classList.toggle("active", c.dataset.ratio === state.ratio));
      redraw();
      updateExportModalSummary();
    });
    $("export-do-pdf-btn")?.addEventListener("click", exportRealPdfDesign);
    $("export-do-png-btn")?.addEventListener("click", () => downloadHDImage($("invite-canvas"), state, "png"));
    $("export-do-jpg-btn")?.addEventListener("click", () => downloadHDImage($("invite-canvas"), state, "jpg"));
    $("export-do-proof-btn")?.addEventListener("click", exportClientProofWatermark);
    $("quick-proof-btn")?.addEventListener("click", exportClientProofWatermark);
    $("toggle-mirror-sheet")?.addEventListener("change", (e) => {
      state.mirrorPrint = e.target.checked;
      if ($("export-mirror-print")) $("export-mirror-print").checked = state.mirrorPrint;
      updateDrawerSummaries();
      updatePrintSheetPreview();
    });
    $("export-mirror-print")?.addEventListener("change", (e) => {
      state.mirrorPrint = e.target.checked;
      if ($("toggle-mirror-sheet")) $("toggle-mirror-sheet").checked = state.mirrorPrint;
      updateDrawerSummaries();
    });
    $("vdp-mode-pills")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-vdpmode]");
      if (!btn) return;
      state.vdpMode = btn.dataset.vdpmode || "csv";
      document.querySelectorAll("#vdp-mode-pills .mini-pill").forEach((b) => b.classList.toggle("active", b === btn));
      $("vdp-csv-panel")?.classList.toggle("hidden", state.vdpMode !== "csv");
      $("vdp-seq-panel")?.classList.toggle("hidden", state.vdpMode !== "seq");
    });
    $("export-jump-sheet-btn")?.addEventListener("click", () => {
      closeModal("export-modal");
      syncNavHubForOccasion("print-tools");
      const tab4 = document.querySelector('#studio-tabs .studio-tab[data-tab="tab-print"]');
      if (tab4) tab4.click();
      const sheetDr = $("drawer-sheet");
      if (sheetDr) {
        sheetDr.classList.add("open");
        sheetDr.querySelector(".drawer-trigger")?.setAttribute("aria-expanded", "true");
        updatePrintSheetPreview();
        setTimeout(() => sheetDr.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
      }
    });
    $("quick-video-btn").addEventListener("click", exportAnimatedVideo);
    $("quick-rsvp-btn").addEventListener("click", openRsvpLinkModal);
    $("vip-badge-btn").addEventListener("click", () => { trackEvent("vip_modal_open", { source: "header_badge" }); openModal("vip-modal"); });

    $("copy-rsvp-link-btn").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText($("rsvp-link-output").value); showToast("✅ تم نسخ رابط المظروف الملكي!"); }
      catch { $("rsvp-link-output").select(); document.execCommand("copy"); showToast("✅ تم نسخ الرابط!"); }
    });

    // First-Time Visitor Auto-Trial Banner Buttons
    $("open-auto-trial-btn")?.addEventListener("click", () => {
      openModal("vip-modal");
      document.querySelector('#vip-auth-tabs .vip-auth-tab[data-authmode="trial"]')?.click();
      setTimeout(() => $("trial-new-username")?.focus(), 100);
    });
    $("dismiss-trial-banner-btn")?.addEventListener("click", () => {
      sessionStorage.setItem("bushra_trial_banner_closed", "1");
      $("auto-trial-banner")?.classList.add("hidden");
    });

    // Hybrid Auth Mode Tabs (3-Day Auto-Trial vs Redeem Code vs Login)
    $("vip-auth-tabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".vip-auth-tab");
      if (!btn) return;
      const mode = btn.dataset.authmode;
      document.querySelectorAll("#vip-auth-tabs .vip-auth-tab").forEach((b) => b.classList.toggle("active", b === btn));
      $("vip-trial-panel")?.classList.toggle("hidden", mode !== "trial");
      $("vip-redeem-panel")?.classList.toggle("hidden", mode !== "redeem");
      $("vip-login-panel")?.classList.toggle("hidden", mode !== "login");
      if ($("vip-feedback")) $("vip-feedback").textContent = "";
    });

    $("start-auto-trial-btn")?.addEventListener("click", async () => {
      const btn = $("start-auto-trial-btn"), fb = $("vip-feedback");
      const rawUser = $("trial-new-username")?.value || "";
      const rawPass = $("trial-new-password")?.value || "";
      btn.disabled = true; fb.style.color = "#F9E6A2"; fb.textContent = "⏳ جاري تفعيل تجربتك المجانية (3 أيام) وتأمين الجلسة...";
      const result = await startAutoTrialServer(rawUser, rawPass);
      btn.disabled = false;
      if (result.ok) {
        if ($("trial-new-password")) $("trial-new-password").value = "";
        fb.style.color = "#6EE7B7";
        fb.textContent = "🎁 مبروك! تم تفعيل تجربتك المجانية الكاملة لمدة 3 أيام (72 ساعة) — كل القوالب وأدوات المطابع مفتوحة لك الآن!";
        updateVipUI(); renderTemplatesGrid(); renderVipModalPlans(); redraw();
        $("saved-cred-user").textContent = result.username;
        $("saved-cred-pass").textContent = rawPass;
        _lastSavedCredsText = `بيانات حساب بُشرى:\nاسم المستخدم: ${result.username}\nكلمة المرور: ${rawPass}`;
        $("credentials-saved-alert")?.classList.remove("hidden");
        $("credentials-saved-alert")?.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        fb.style.color = "#FCA5A5";
        fb.textContent = "❌ " + result.error;
      }
    });

    $("vip-logout-btn")?.addEventListener("click", () => {
      logoutUserServer();
      $("credentials-saved-alert")?.classList.add("hidden");
    });

    let _lastSavedCredsText = "";
    $("copy-creds-btn")?.addEventListener("click", async () => {
      if (!_lastSavedCredsText) return;
      try { await navigator.clipboard.writeText(_lastSavedCredsText); showToast("✅ تم نسخ اسم المستخدم وكلمة المرور!"); }
      catch { showToast("انسخ البيانات الظاهرة أمامك واحفظها في مكان آمن."); }
    });
    $("dismiss-creds-btn")?.addEventListener("click", () => {
      $("credentials-saved-alert")?.classList.add("hidden");
      closeModal("vip-modal");
    });

    $("activate-vip-btn").addEventListener("click", async () => {
      const btn = $("activate-vip-btn"), fb = $("vip-feedback");
      const rawCode = $("vip-code-input").value;
      const rawUser = $("vip-new-username")?.value || "";
      const rawPass = $("vip-new-password")?.value || "";
      btn.disabled = true; fb.style.color = "#F9E6A2"; fb.textContent = "⏳ جاري التحقق من الكود وتأمين الجلسة...";
      const result = await redeemVipCodeServer(rawCode, rawUser, rawPass);
      btn.disabled = false;
      if (result.ok) {
        $("vip-code-input").value = "";
        if ($("vip-new-password")) $("vip-new-password").value = "";
        if (result.isTrial) {
          fb.style.color = "#6EE7B7";
          fb.textContent = "🎁 مبروك! تم تفعيل الفترة التجريبية المجانية (3 أيام / 72 ساعة) — كل القوالب وأدوات المطابع مفتوحة لك الآن!";
        } else {
          const planTitle = CFG.plans?.[result.tier]?.name || "باقة VIP";
          fb.style.color = "#6EE7B7";
          fb.textContent = `🎉 مبروك! تم تفعيل ${planTitle} (${result.durationDays || 90} يوم) بنجاح.`;
        }
        updateVipUI(); renderTemplatesGrid(); renderVipModalPlans(); redraw();
        if (result.isNewAccount && result.username && rawPass) {
          $("saved-cred-user").textContent = result.username;
          $("saved-cred-pass").textContent = rawPass;
          _lastSavedCredsText = `بيانات حساب بُشرى:\nاسم المستخدم: ${result.username}\nكلمة المرور: ${rawPass}`;
          $("credentials-saved-alert")?.classList.remove("hidden");
          $("credentials-saved-alert")?.scrollIntoView({ behavior: "smooth", block: "center" });
        } else {
          setTimeout(() => closeModal("vip-modal"), 1400);
        }
      } else {
        fb.style.color = "#FCA5A5"; fb.textContent = "❌ " + result.error;
      }
    });

    $("vip-login-btn")?.addEventListener("click", async () => {
      const btn = $("vip-login-btn"), fb = $("vip-feedback");
      btn.disabled = true; fb.style.color = "#F9E6A2"; fb.textContent = "⏳ جاري تسجيل الدخول...";
      const result = await loginUserServer($("vip-login-username")?.value, $("vip-login-password")?.value);
      btn.disabled = false;
      if (result.ok) {
        if ($("vip-login-password")) $("vip-login-password").value = "";
        fb.style.color = "#6EE7B7";
        fb.textContent = result.evictedOldest
          ? `✅ أهلاً بك مجدداً (${result.username})! تم فتح اشتراكك على هذا الجهاز وتسجيل خروج أقدم جهاز تلقائياً.`
          : `✅ أهلاً بك مجدداً (${result.username})! تم استعادة اشتراكك بالكامل.`;
        updateVipUI(); renderTemplatesGrid(); renderVipModalPlans(); redraw();
        setTimeout(() => closeModal("vip-modal"), 1400);
      } else {
        fb.style.color = "#FCA5A5"; fb.textContent = "❌ " + result.error;
      }
    });

    $("theme-toggle-btn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", state.theme);
      $("theme-icon-sun")?.classList.toggle("hidden", state.theme === "light");
      $("theme-icon-moon")?.classList.toggle("hidden", state.theme === "dark");
    });

    document.querySelectorAll("[data-close]").forEach((btn) => btn.addEventListener("click", () => closeModal(btn.dataset.close)));
    document.querySelectorAll(".modal").forEach((m) => m.addEventListener("click", (e) => { if (e.target === m) m.classList.add("hidden"); }));
  }

  // ---------- Smart PWA Install Prompt (Android Chrome + iOS Safari) ----------
  function setupPwaInstall() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js?v=35").then((reg) => { reg.update().catch(() => {}); }).catch(() => {});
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
        preloadAllArabicFonts(() => mountRsvpGuestView(guestData, false));
        return;
      }
    }
    syncNavHubForOccasion(state.occasion);
    syncDynamicFieldsUI();
    renderTemplatesGrid();
    updateVipUI();
    wireEditorEvents();
    verifyStoredVipToken(false);
    // Lightweight background session verification every 10 min (avoids redundant server calls while enforcing expiry & eviction!)
    setInterval(() => { if (_auth.token) verifyStoredVipToken(true); }, 10 * 60 * 1000);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && _auth.token && (Date.now() - _auth.lastCheckedAt > 3 * 60 * 1000)) {
        verifyStoredVipToken(true);
      }
    });
    trackEvent("page_view");
    redraw();
    document.fonts.ready.then(() => redraw());
    preloadAllArabicFonts(() => redraw());
  }

  // Hardened, Frozen Bridge for `print-tools-pro.js` — ZERO raw state or auth exposure to window / DevTools!
  window.BushraPrintBridge = Object.freeze({
    PAPER_SPECS,
    RATIOS,
    $,
    showToast,
    getIdPhoto: () => state.idPhotoImg,
    getIdPhotoOrig: () => state.idPhotoOrigImg,
    setIdPhoto: (img) => { state.idPhotoImg = img; },
    renderCurrentDesignToCanvas: (targetCanvas) => {
      renderInvitation(targetCanvas, { ...state, showWatermark: !isVipActiveNow(), _forExport: true, _fullPrintRes: true }, 1, 0);
    },
    requirePrintProPlan,
    buildMultiPagePdfBlob,
    dataUrlToUint8Array,
    drawCropMarks,
    updateIdPhotoPreview,
    releaseCanvasMemory,
    trackEvent
  });

  init();
})();
