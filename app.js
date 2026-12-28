/* ==========================================================================
   بُشرى (Bushra V2 Pro) — Luxury Invitations Studio
   Tactile Paper/Marble Textures • Gold Foil Typography • Wax-Seal Envelope
   Personalized Guest Links (Kart.sa style) • Real QR Code • HD Video Export
   ========================================================================== */

(() => {
  const CFG = window.BUSHRA_CONFIG || {};

  // ---------- 10 Curated Luxury Templates ----------
  const TEMPLATES = [
    {
      id: "royal-night",
      nameAr: "ليلة ملكية",
      nameEn: "Royal Night",
      vip: false,
      light: false,
      bg: ["#070E24", "#122147", "#09132D"],
      foil: ["#FBF0C4", "#DFB75A", "#B8892D"],
      accent: "#E8C76E",
      accentSoft: "rgba(232, 199, 110, 0.34)",
      text: "#FAF7EE",
      subtext: "#CED6EA"
    },
    {
      id: "ivory-pearl",
      nameAr: "عاجي لؤلؤي",
      nameEn: "Ivory Pearl",
      vip: false,
      light: true,
      bg: ["#FCF8F0", "#F3E8D4", "#FAF5EA"],
      foil: ["#B8892D", "#8F6518", "#C89B3C"],
      accent: "#9E7222",
      accentSoft: "rgba(158, 114, 34, 0.25)",
      text: "#241D14",
      subtext: "#665845"
    },
    {
      id: "sage-gold",
      nameAr: "زيتوني ملكي",
      nameEn: "Sage Gold",
      vip: false,
      light: true,
      bg: ["#EFF3EC", "#DFE8DA", "#F3F6F0"],
      foil: ["#8E6D28", "#B68E3B", "#70531A"],
      accent: "#7B5F22",
      accentSoft: "rgba(123, 95, 34, 0.24)",
      text: "#1F2E22",
      subtext: "#506454"
    },
    {
      id: "emerald-gold",
      nameAr: "زمردي فاخر",
      nameEn: "Emerald Gold",
      vip: false,
      light: false,
      bg: ["#06221B", "#0E3C30", "#051B15"],
      foil: ["#FCEFB8", "#E3BD63", "#B98B2E"],
      accent: "#EBD07D",
      accentSoft: "rgba(235, 208, 125, 0.34)",
      text: "#F7FAF8",
      subtext: "#C4DCD3"
    },
    {
      id: "blush-rose",
      nameAr: "وردي ناعم",
      nameEn: "Blush Rose",
      vip: false,
      light: true,
      bg: ["#FDF3F5", "#F6DCE2", "#FCF4F6"],
      foil: ["#9A4D63", "#C2758A", "#7A3649"],
      accent: "#94485E",
      accentSoft: "rgba(148, 72, 94, 0.26)",
      text: "#351B23",
      subtext: "#734B57"
    },
    {
      id: "marble-gold",
      nameAr: "رخام وذهب",
      nameEn: "Marble Gold",
      vip: true,
      light: true,
      bg: ["#FFFFFF", "#F2F0EC", "#FAFAFA"],
      foil: ["#C99A3B", "#9A6E1C", "#DFB75A"],
      accent: "#A87B24",
      accentSoft: "rgba(168, 123, 36, 0.24)",
      text: "#1B1B1F",
      subtext: "#5F5E66"
    },
    {
      id: "velvet-burgundy",
      nameAr: "عنابي مخملي",
      nameEn: "Velvet Burgundy",
      vip: true,
      light: false,
      bg: ["#2B0813", "#4B1124", "#20050E"],
      foil: ["#FCECB9", "#E5BE66", "#BD8D32"],
      accent: "#F2D184",
      accentSoft: "rgba(242, 209, 132, 0.36)",
      text: "#FFF7F2",
      subtext: "#E6C7CE"
    },
    {
      id: "obsidian-champagne",
      nameAr: "أسود شامبين",
      nameEn: "Obsidian Gold",
      vip: true,
      light: false,
      bg: ["#0A0A0D", "#1B1A21", "#08080B"],
      foil: ["#FFF2C6", "#E3BD61", "#B5872A"],
      accent: "#F3D37A",
      accentSoft: "rgba(243, 211, 122, 0.36)",
      text: "#FCFBF7",
      subtext: "#CFCBC0"
    },
    {
      id: "desert-sand",
      nameAr: "رمال ذهبية",
      nameEn: "Desert Gold",
      vip: true,
      light: false,
      bg: ["#2B2118", "#4B3929", "#221911"],
      foil: ["#FCECB9", "#E4BC6A", "#B78934"],
      accent: "#F0CE86",
      accentSoft: "rgba(240, 206, 134, 0.34)",
      text: "#FDF8EE",
      subtext: "#E0D1BC"
    },
    {
      id: "sapphire-silver",
      nameAr: "ياقوت وفضة",
      nameEn: "Sapphire Silver",
      vip: true,
      light: false,
      bg: ["#091D35", "#14375E", "#08192D"],
      foil: ["#FFFFFF", "#CFE4F9", "#93B8DC"],
      accent: "#D9ECFF",
      accentSoft: "rgba(217, 236, 255, 0.34)",
      text: "#FFFFFF",
      subtext: "#C2D8EE"
    }
  ];

  // ---------- Occasion Presets ----------
  const OCCASIONS = {
    wedding: {
      header: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      subtitle: "نتشرف بدعوتكم لحضور حفل زفاف",
      names: "أحمد & سارة",
      message: "بحضوركم تكتمل فرحتنا وتزدان ليلتنا بأجمل الذكريات",
      venue: "قاعة الماسة — القاهرة الجديدة",
      host: "عائلة العريس وعائلة العروس",
      phrases: [
        "بحضوركم تكتمل فرحتنا وتزدان ليلتنا بأجمل الذكريات",
        "بارك الله لهما وبارك عليهما وجمع بينهما في خير",
        "يسعدنا ويشرفنا حضوركم لمشاركتنا أجمل ليالي العمر",
        "تطيب الليالي بحضور الأحبة، نتشرف بدعوتكم لحفل زفافنا"
      ]
    },
    engagement: {
      header: "﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا ﴾",
      subtitle: "يسعدنا دعوتكم لحضور حفل خطوبة",
      names: "يوسف & مريم",
      message: "فرحتنا لا تكتمل إلا بوجودكم معنا في هذه الليلة السعيدة",
      venue: "فيلا النخيل — الشيخ زايد",
      host: "الدعوة عامة للأهل والأحبة",
      phrases: [
        "فرحتنا لا تكتمل إلا بوجودكم معنا في هذه الليلة السعيدة",
        "بكل حب وسرور ندعوكم لمشاركتنا فرحة خطوبتنا",
        "أجمل البدايات تزداد بهجة بوجودكم بيننا"
      ]
    },
    newborn: {
      header: "الحمد لله الذي بنعمته تتم الصالحات",
      subtitle: "رُزقنا بفضل الله بمولودنا الجميل",
      names: "آدم",
      message: "اللهم أنبته نباتاً حسناً واجعله قرة عين لوالديه",
      venue: "بشارة مولود جديد",
      host: "والد ووالدة المولود",
      phrases: [
        "اللهم أنبته نباتاً حسناً واجعله قرة عين لوالديه",
        "نوّرت دنيانا بقدوم أجمل هدية من الرحمن",
        "شاركونا الفرحة والتهنئة بقدوم أميرنا الصغير"
      ]
    },
    graduation: {
      header: "الحمد لله على التمام والنجاح",
      subtitle: "يسعدني دعوتكم لحضور حفل تخرج",
      names: "م. عمر خالد",
      message: "بعد سنوات من التعب والاجتهاد، حان وقت الاحتفال معكم",
      venue: "قاعة المؤتمرات الكبرى",
      host: "بانتظاركم لمشاركتنا الفرحة",
      phrases: [
        "بعد سنوات من التعب والاجتهاد، حان وقت الاحتفال معكم",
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
      phrases: [
        "أعاده الله عليكم وعلى أحبابكم بالخير واليمن والبركات",
        "عساكم من عواده، وجعل الله أيامكم كلها أعياداً وفرحاً",
        "رمضان كريم، أعاده الله علينا وعليكم بالرحمة والمغفرة"
      ]
    },
    custom: {
      header: "دعوة خاصة",
      subtitle: "يسرنا ويشرفنا دعوتكم لحضور",
      names: "حفل الافتتاح الكبير",
      message: "حضوركم يشرفنا ويسعد قلوبنا، أهلاً وسهلاً بكم",
      venue: "العنوان هنا",
      host: "مع أطيب التحيات",
      phrases: [
        "حضوركم يشرفنا ويسعد قلوبنا، أهلاً وسهلاً بكم",
        "نتطلع لاستقبالكم ومشاركتكم هذه اللحظة المميزة"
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
    lang: "ar",
    theme: "dark",
    occasion: "wedding",
    ratio: "9:16",
    templateId: "royal-night",
    ornament: "royal-arch",
    font: "Amiri",
    texture: "paper",
    header: OCCASIONS.wedding.header,
    subtitle: OCCASIONS.wedding.subtitle,
    names: OCCASIONS.wedding.names,
    message: OCCASIONS.wedding.message,
    date: defaultFutureDate,
    time: "الساعة 8:00 مساءً",
    venue: OCCASIONS.wedding.venue,
    host: OCCASIONS.wedding.host,
    guestName: "",
    mapUrl: "",
    rsvpPhone: "",
    showQr: true,
    dimming: 48,
    showWatermark: true,
    customBgImage: null,
    isVip: false,
    vipToken: localStorage.getItem("bushra_vip_token") || ""
  };

  // Cached procedural grain & QR image
  let grainCanvas = null;
  let qrImgCache = { url: "", img: null };

  const particles = Array.from({ length: 36 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.4 + Math.random() * 3.4,
    speedY: 0.0005 + Math.random() * 0.0013,
    phase: Math.random() * Math.PI * 2
  }));

  let isAnimating = false;
  let animFrameId = null;
  let animStartTime = 0;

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
      return new Intl.DateTimeFormat(state.lang === "ar" ? "ar-EG" : "en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      }).format(d);
    } catch {
      return isoDate;
    }
  }

  function getTemplate(id = state.templateId) {
    return TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
  }

  // ---------- Soft Luxury Harp Chime (Web Audio API — zero files) ----------
  function playEnvelopeChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        const start = ctx.currentTime + i * 0.09;
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.08, start + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.95);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 1.0);
      });
    } catch {
      // ignore autoplay blocks
    }
  }

  // ---------- Real Server-Side Analytics & Secure VIP Verification ----------
  function trackEvent(eventName, meta = {}) {
    const base = (CFG.apiBaseUrl || "").replace(/\/+$/, "");
    if (!base) return;
    try {
      fetch(`${base}/api/track`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: eventName,
          occasion: state.occasion,
          template: state.templateId,
          ratio: state.ratio,
          ...meta
        }),
        keepalive: true
      }).catch(() => {});
    } catch {
      // ignore network issues
    }
  }

  async function verifyStoredVipToken() {
    const base = (CFG.apiBaseUrl || "").replace(/\/+$/, "");
    if (!base || !state.vipToken) {
      state.isVip = false;
      updateVipUI();
      return;
    }
    try {
      const res = await fetch(`${base}/api/verify-token`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: state.vipToken })
      });
      const data = await res.json();
      state.isVip = Boolean(res.ok && data.valid);
      if (!state.isVip) {
        localStorage.removeItem("bushra_vip_token");
        state.vipToken = "";
      }
    } catch {
      state.isVip = false;
    }
    updateVipUI();
    renderTemplatesGrid();
    redraw();
  }

  async function redeemVipCodeServer(rawCode) {
    const base = (CFG.apiBaseUrl || "").replace(/\/+$/, "");
    const code = (rawCode || "").trim().toUpperCase();
    if (!code) return { ok: false, error: "أدخل كود التفعيل أولاً." };
    if (!base) return { ok: false, error: "خدمة التحقق من الأكواد قيد التفعيل، تواصل معنا على تليجرام." };
    try {
      const res = await fetch(`${base}/api/redeem`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code })
      });
      const data = await res.json();
      if (res.ok && data.valid && data.token) {
        state.isVip = true;
        state.vipToken = data.token;
        localStorage.setItem("bushra_vip_token", data.token);
        return { ok: true };
      }
      return { ok: false, error: data.error || "الكود غير صحيح أو تم استخدامه مسبقاً." };
    } catch {
      return { ok: false, error: "تعذر الاتصال بخادم التحقق، حاول مرة أخرى." };
    }
  }

  function updateVipUI() {
    const label = $("vip-status-label");
    if (label) label.textContent = state.isVip ? "VIP مفعّل ✓" : "VIP";
    if (state.isVip) {
      $("toggle-watermark").checked = false;
      state.showWatermark = false;
    }
  }

  // ---------- Tactile Paper Grain & Marble Texture ----------
  function getPaperGrainCanvas() {
    if (grainCanvas) return grainCanvas;
    const c = document.createElement("canvas");
    c.width = 240;
    c.height = 240;
    const ctx = c.getContext("2d");
    const img = ctx.createImageData(240, 240);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 255;
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 14;
    }
    ctx.putImageData(img, 0, 0);
    grainCanvas = c;
    return c;
  }

  function drawSurfaceTexture(ctx, w, h, tpl, textureMode) {
    if (textureMode === "clean") return;
    ctx.save();
    if (textureMode === "paper") {
      const pattern = ctx.createPattern(getPaperGrainCanvas(), "repeat");
      ctx.fillStyle = pattern;
      ctx.fillRect(0, 0, w, h);
    } else if (textureMode === "marble") {
      const pattern = ctx.createPattern(getPaperGrainCanvas(), "repeat");
      ctx.fillStyle = pattern;
      ctx.fillRect(0, 0, w, h);
      // Subtle luxury marble gold veins
      ctx.strokeStyle = tpl.accent;
      ctx.globalAlpha = tpl.light ? 0.14 : 0.1;
      for (let k = 0; k < 5; k++) {
        ctx.lineWidth = 1.5 + (k % 2);
        ctx.beginPath();
        let x = (k * 0.23) * w;
        let y = 0;
        ctx.moveTo(x, y);
        for (let step = 1; step <= 6; step++) {
          x += Math.sin(step * 1.4 + k * 2) * (w * 0.12);
          y = (step / 6) * h;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // ---------- Real Scannable QR Code Loader ----------
  function ensureQrLoaded(data, onLoaded) {
    if (!data.showQr) return null;
    const qrPayload = data.mapUrl
      ? data.mapUrl
      : `BUSHRA-PASS|${data.names || "VIP"}|${data.guestName || "GUEST"}|${data.date || ""}`;
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=6&color=111827&bgcolor=ffffff&data=${encodeURIComponent(qrPayload)}`;
    if (qrImgCache.url === url && qrImgCache.img && qrImgCache.img.complete) {
      return qrImgCache.img;
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      qrImgCache = { url, img };
      if (onLoaded) onLoaded();
    };
    img.src = url;
    return qrImgCache.img && qrImgCache.img.complete ? qrImgCache.img : null;
  }

  // ---------- Luxury Ornaments Renderer ----------
  function makeFoilGradient(ctx, x1, y1, x2, y2, tpl) {
    const g = ctx.createLinearGradient(x1, y1, x2, y2);
    g.addColorStop(0, tpl.foil[0]);
    g.addColorStop(0.5, tpl.foil[1]);
    g.addColorStop(1, tpl.foil[2]);
    return g;
  }

  function drawOrnaments(ctx, w, h, tpl, ornament, tNorm) {
    const pad = Math.min(w, h) * 0.052;
    const foil = makeFoilGradient(ctx, pad, pad, w - pad, h - pad, tpl);

    ctx.save();
    ctx.strokeStyle = foil;
    ctx.fillStyle = foil;
    ctx.globalAlpha = 0.88 * Math.min(1, tNorm * 2.2);

    if (ornament === "royal-arch") {
      // Outer subtle border
      ctx.lineWidth = Math.max(1.5, w * 0.0018);
      ctx.globalAlpha *= 0.45;
      ctx.strokeRect(pad * 0.72, pad * 0.72, w - pad * 1.44, h - pad * 1.44);

      // Pointed Royal Islamic Arch
      ctx.globalAlpha = 0.9 * Math.min(1, tNorm * 2.2);
      const ax = pad;
      const ay = pad;
      const aw = w - pad * 2;
      const ah = h - pad * 2;
      const shoulderY = ay + Math.min(aw * 0.34, ah * 0.24);

      ctx.lineWidth = Math.max(3.5, w * 0.0042);
      ctx.beginPath();
      ctx.moveTo(ax, ay + ah);
      ctx.lineTo(ax, shoulderY);
      ctx.bezierCurveTo(ax, ay + ah * 0.05, w / 2 - aw * 0.14, ay + ah * 0.04, w / 2, ay);
      ctx.bezierCurveTo(w / 2 + aw * 0.14, ay + ah * 0.04, ax + aw, ay + ah * 0.05, ax + aw, shoulderY);
      ctx.lineTo(ax + aw, ay + ah);
      ctx.closePath();
      ctx.stroke();

      // Inner delicate arch
      const ins = pad * 0.34;
      ctx.lineWidth = Math.max(1.5, w * 0.0018);
      ctx.globalAlpha *= 0.65;
      ctx.beginPath();
      ctx.moveTo(ax + ins, ay + ah - ins);
      ctx.lineTo(ax + ins, shoulderY + ins * 0.5);
      ctx.bezierCurveTo(ax + ins, ay + ah * 0.07, w / 2 - aw * 0.12, ay + ah * 0.06, w / 2, ay + ins);
      ctx.bezierCurveTo(w / 2 + aw * 0.12, ay + ah * 0.06, ax + aw - ins, ay + ah * 0.07, ax + aw - ins, shoulderY + ins * 0.5);
      ctx.lineTo(ax + aw - ins, ay + ah - ins);
      ctx.closePath();
      ctx.stroke();
    } else if (ornament === "arabesque") {
      ctx.lineWidth = Math.max(3.5, w * 0.004);
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
      ctx.lineWidth = Math.max(1.6, w * 0.0018);
      ctx.globalAlpha *= 0.65;
      ctx.strokeRect(pad * 1.38, pad * 1.38, w - pad * 2.76, h - pad * 2.76);

      // Ornate 8-point corner rosettes
      ctx.globalAlpha = 0.92;
      const d = Math.min(w, h) * 0.032;
      [[pad, pad], [w - pad, pad], [pad, h - pad], [w - pad, h - pad]].forEach(([cx, cy]) => {
        for (let rot = 0; rot < 2; rot++) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate((rot * Math.PI) / 4);
          ctx.strokeRect(-d * 0.55, -d * 0.55, d * 1.1, d * 1.1);
          ctx.restore();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, d * 0.25, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (ornament === "botanical") {
      const r = Math.min(w, h) * 0.055;
      ctx.lineWidth = Math.max(2.6, w * 0.003);
      ctx.beginPath();
      ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, r);
      ctx.stroke();

      // Golden olive / botanical leaves at top & bottom center
      const drawGarland = (cx, cy, flipY) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, flipY);
        const s = Math.min(w, h) / 1080;
        for (let side of [-1, 1]) {
          ctx.save();
          ctx.scale(side, 1);
          ctx.lineWidth = 2.2 * s;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(65 * s, -8 * s, 135 * s, 26 * s);
          ctx.stroke();
          for (let i = 1; i <= 4; i++) {
            ctx.save();
            ctx.translate(i * 28 * s, (i * 5 - 6) * s);
            ctx.rotate(-0.45 + i * 0.14);
            ctx.beginPath();
            ctx.ellipse(0, -10 * s, 5 * s, 14 * s, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          ctx.restore();
        }
        ctx.restore();
      };
      drawGarland(w / 2, pad + 6, 1);
      drawGarland(w / 2, h - pad - 6, -1);
    } else {
      // High-fashion Bliss & Bone editorial double bezel
      ctx.lineWidth = Math.max(2.2, w * 0.0024);
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
      ctx.lineWidth = Math.max(1.2, w * 0.0014);
      ctx.globalAlpha *= 0.45;
      ctx.strokeRect(pad + 14, pad + 14, w - (pad + 14) * 2, h - (pad + 14) * 2);
    }

    // Center metallic 4-point star crown
    ctx.globalAlpha = 0.94 * Math.min(1, tNorm * 2);
    const sx = w / 2;
    const sy = pad * 1.85;
    const sr = Math.min(w, h) * 0.02;
    ctx.beginPath();
    ctx.moveTo(sx, sy - sr);
    ctx.quadraticCurveTo(sx, sy, sx + sr, sy);
    ctx.quadraticCurveTo(sx, sy, sx, sy + sr);
    ctx.quadraticCurveTo(sx, sy, sx - sr, sy);
    ctx.quadraticCurveTo(sx, sy, sx, sy - sr);
    ctx.fill();

    ctx.restore();
  }

  function wrapText(ctx, text, maxWidth) {
    if (!text) return [];
    const words = text.split(/\s+/);
    const lines = [];
    let current = "";
    for (const w of words) {
      const test = current ? current + " " + w : w;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = w;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  // ---------- Main Invitation Canvas Renderer ----------
  function renderInvitation(canvas, data, animProgress = 1, timeMs = 0) {
    const ratioDim = RATIOS[data.ratio] || RATIOS["9:16"];
    if (canvas.width !== ratioDim.w || canvas.height !== ratioDim.h) {
      canvas.width = ratioDim.w;
      canvas.height = ratioDim.h;
    }

    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const isWide = w > h;
    const scale = Math.min(w, h) / 1080;
    const tpl = getTemplate(data.templateId);
    const foil = makeFoilGradient(ctx, w * 0.2, h * 0.2, w * 0.8, h * 0.8, tpl);

    // 1. Background Gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, tpl.bg[0]);
    grad.addColorStop(0.5, tpl.bg[1]);
    grad.addColorStop(1, tpl.bg[2]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Tactile Paper / Marble Texture
    drawSurfaceTexture(ctx, w, h, tpl, data.texture || "paper");

    // Soft radial lighting
    const glow = ctx.createRadialGradient(w * 0.5, h * 0.35, 20, w * 0.5, h * 0.4, Math.max(w, h) * 0.62);
    glow.addColorStop(0, tpl.accentSoft);
    glow.addColorStop(1, "transparent");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // 2. Optional Custom Background Photo
    if (data.customBgImage) {
      const img = data.customBgImage;
      const imgRatio = img.width / img.height;
      const canvasRatio = w / h;
      let dw, dh, dx, dy;
      if (imgRatio > canvasRatio) {
        dh = h; dw = h * imgRatio; dx = (w - dw) / 2; dy = 0;
      } else {
        dw = w; dh = w / imgRatio; dx = 0; dy = (h - dh) / 2;
      }
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.fillStyle = `rgba(7, 12, 26, ${(data.dimming || 48) / 100})`;
      ctx.fillRect(0, 0, w, h);
    }

    // 3. Subtle Shimmer Dust
    ctx.save();
    particles.forEach((p) => {
      const py = ((p.y - (timeMs * p.speedY) / 16) % 1 + 1) % 1;
      const alpha = (tpl.light ? 0.14 : 0.2) + 0.22 * Math.sin(timeMs * 0.003 + p.phase);
      ctx.fillStyle = tpl.accent;
      ctx.globalAlpha = Math.max(0.04, alpha);
      ctx.beginPath();
      ctx.arc(p.x * w, py * h, p.r * scale, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    // 4. Luxury Frame & Ornaments
    drawOrnaments(ctx, w, h, tpl, data.ornament || "royal-arch", animProgress);

    // 5. Typography Content
    const fontBase = data.font || "Amiri";
    const textColor = data.customBgImage ? "#FFFFFF" : tpl.text;
    const subColor = data.customBgImage ? "#E4E8F5" : tpl.subtext;
    const maxTextW = w * 0.76;

    const fade = Math.min(1, Math.max(0, (animProgress - 0.1) / 0.55));
    const slideY = (1 - fade) * 26 * scale;

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.direction = "rtl";
    ctx.globalAlpha = fade;

    let y = (isWide ? h * 0.18 : h * 0.18) + slideY;

    // Personalized Guest Name Ribbon (Kart.sa inspired!)
    if (data.guestName) {
      const ribbonW = Math.min(w * 0.66, 620 * scale);
      const ribbonH = (isWide ? 48 : 60) * scale;
      ctx.save();
      ctx.fillStyle = tpl.light ? "rgba(158, 114, 34, 0.12)" : "rgba(232, 199, 110, 0.14)";
      ctx.strokeStyle = foil;
      ctx.lineWidth = 1.6 * scale;
      ctx.beginPath();
      ctx.roundRect(w / 2 - ribbonW / 2, y - ribbonH / 2, ribbonW, ribbonH, 999);
      ctx.fill();
      ctx.stroke();
      ctx.font = `700 ${Math.round((isWide ? 22 : 28) * scale)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = foil;
      ctx.fillText(`دعوة خاصة إلى: ${data.guestName}`, w / 2, y, ribbonW - 28);
      ctx.restore();
      y += (isWide ? 60 : 88) * scale;
    }

    // Opening Header
    if (data.header) {
      ctx.font = `700 ${Math.round((isWide ? 32 : 40) * scale)}px '${fontBase}', 'Amiri', serif`;
      ctx.fillStyle = foil;
      ctx.fillText(data.header, w / 2, y, maxTextW);
      y += (isWide ? 54 : 80) * scale;
    }

    // Subtitle
    if (data.subtitle) {
      ctx.font = `600 ${Math.round((isWide ? 28 : 36) * scale)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = subColor;
      ctx.fillText(data.subtitle, w / 2, y, maxTextW);
      y += (isWide ? 76 : 114) * scale;
    }

    // Main Names (Foil-Stamped Hero Focal Point)
    if (data.names) {
      ctx.save();
      ctx.shadowColor = tpl.accentSoft;
      ctx.shadowBlur = 22 * scale;
      ctx.font = `700 ${Math.round((isWide ? 74 : 102) * scale)}px '${fontBase}', 'Aref Ruqaa', serif`;
      ctx.fillStyle = foil;
      const nameLines = wrapText(ctx, data.names, maxTextW);
      nameLines.forEach((line) => {
        ctx.fillText(line, w / 2, y, maxTextW);
        y += (isWide ? 82 : 112) * scale;
      });
      ctx.restore();
    }

    // Ornamental divider with diamond center
    y += (isWide ? 6 : 12) * scale;
    ctx.strokeStyle = foil;
    ctx.fillStyle = foil;
    ctx.lineWidth = 1.8 * scale;
    ctx.globalAlpha = fade * 0.72;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 140 * scale, y);
    ctx.lineTo(w / 2 - 16 * scale, y);
    ctx.moveTo(w / 2 + 16 * scale, y);
    ctx.lineTo(w / 2 + 140 * scale, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(w / 2, y - 7 * scale);
    ctx.lineTo(w / 2 + 7 * scale, y);
    ctx.lineTo(w / 2, y + 7 * scale);
    ctx.lineTo(w / 2 - 7 * scale, y);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = fade;
    y += (isWide ? 44 : 68) * scale;

    // Message
    if (data.message) {
      ctx.font = `500 ${Math.round((isWide ? 26 : 36) * scale)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = textColor;
      const msgLines = wrapText(ctx, data.message, maxTextW);
      msgLines.slice(0, 3).forEach((line) => {
        ctx.fillText(line, w / 2, y, maxTextW);
        y += (isWide ? 38 : 54) * scale;
      });
      y += (isWide ? 22 : 42) * scale;
    }

    // Date & Time Pill Box
    const formattedDate = formatArabicDate(data.date);
    if (formattedDate || data.time) {
      const boxW = Math.min(w * 0.74, 760 * scale);
      const boxH = (isWide ? 90 : 128) * scale;
      ctx.save();
      ctx.fillStyle = data.customBgImage
        ? "rgba(7, 13, 31, 0.56)"
        : tpl.light ? "rgba(158, 114, 34, 0.08)" : "rgba(255, 255, 255, 0.05)";
      ctx.strokeStyle = foil;
      ctx.lineWidth = 1.8 * scale;
      ctx.beginPath();
      ctx.roundRect(w / 2 - boxW / 2, y - boxH / 2, boxW, boxH, 22 * scale);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = foil;
      ctx.font = `700 ${Math.round((isWide ? 26 : 36) * scale)}px 'Tajawal', sans-serif`;
      ctx.fillText(formattedDate || "", w / 2, y - (isWide ? 15 : 20) * scale, boxW - 32);

      if (data.time) {
        ctx.fillStyle = textColor;
        ctx.font = `600 ${Math.round((isWide ? 22 : 30) * scale)}px 'Tajawal', sans-serif`;
        ctx.fillText(data.time, w / 2, y + (isWide ? 19 : 26) * scale, boxW - 32);
      }
      ctx.restore();
      y += (isWide ? 74 : 112) * scale;
    }

    // Venue & Host
    if (data.venue) {
      ctx.font = `700 ${Math.round((isWide ? 24 : 34) * scale)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = textColor;
      ctx.fillText("📍 " + data.venue, w / 2, y, maxTextW);
      y += (isWide ? 36 : 56) * scale;
    }

    if (data.host) {
      ctx.font = `500 ${Math.round((isWide ? 20 : 28) * scale)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = subColor;
      ctx.fillText(data.host, w / 2, y, maxTextW);
    }

    // 6. Optional Scannable QR Code Badge (Bottom Center or Corner)
    if (data.showQr) {
      const qrImg = ensureQrLoaded(data, () => {
        if (!isAnimating) renderInvitation(canvas, data, 1, 0);
      });
      const qrSize = Math.round((isWide ? 105 : 138) * scale);
      const qx = isWide ? w - qrSize - Math.min(w, h) * 0.095 : w / 2 - qrSize / 2;
      const qy = h - qrSize - Math.min(w, h) * (data.showWatermark ? 0.135 : 0.095);

      ctx.save();
      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = foil;
      ctx.lineWidth = 2.4 * scale;
      ctx.beginPath();
      ctx.roundRect(qx - 8 * scale, qy - 8 * scale, qrSize + 16 * scale, qrSize + 16 * scale, 14 * scale);
      ctx.fill();
      ctx.stroke();
      if (qrImg) {
        ctx.drawImage(qrImg, qx, qy, qrSize, qrSize);
      }
      ctx.fillStyle = subColor;
      ctx.font = `700 ${Math.round(18 * scale)}px 'Tajawal', sans-serif`;
      ctx.fillText(data.mapUrl ? "امسح لخريطة القاعة" : "باركود الدخول", qx + qrSize / 2, qy + qrSize + 24 * scale);
      ctx.restore();
    }

    // 7. Subtle Viral Watermark (Free version)
    if (data.showWatermark) {
      ctx.globalAlpha = 0.74;
      ctx.font = `700 ${Math.round(22 * scale)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = foil;
      const wm = `✨ صُمم عبر ${CFG.brandNameAr || "بُشرى"} • ${CFG.domainLabel || "bushra-invites.pages.dev"}`;
      ctx.fillText(wm, w / 2, h - Math.min(w, h) * 0.075);
    }

    ctx.restore();
  }

  function redraw() {
    const canvas = $("invite-canvas");
    if (!canvas) return;
    renderInvitation(canvas, state, 1, 0);
    $("preview-ratio-badge").textContent = `${state.ratio} • HD`;
    $("preview-frame-wrap").classList.toggle("wide-mode", state.ratio === "16:9");
  }

  // ---------- Live Animation Preview ----------
  function toggleAnimationPreview() {
    if (isAnimating) {
      isAnimating = false;
      cancelAnimationFrame(animFrameId);
      $("play-icon").textContent = "▶";
      redraw();
      return;
    }
    isAnimating = true;
    animStartTime = performance.now();
    $("play-icon").textContent = "⏹";
    const loop = (now) => {
      if (!isAnimating) return;
      const elapsed = now - animStartTime;
      const progress = Math.min(1, elapsed / 1800);
      renderInvitation($("invite-canvas"), state, progress, elapsed);
      animFrameId = requestAnimationFrame(loop);
    };
    animFrameId = requestAnimationFrame(loop);
  }

  // ---------- HD PNG Download ----------
  function downloadHDImage(canvasEl = $("invite-canvas"), customData = state) {
    renderInvitation(canvasEl, customData, 1, 0);
    const link = document.createElement("a");
    const safeName = (customData.names || "bushra-invite").replace(/[^\w\u0600-\u06FF]+/g, "-");
    link.download = `bushra-${safeName}-${customData.ratio.replace(":", "x")}.png`;
    link.href = canvasEl.toDataURL("image/png", 1.0);
    link.click();
    trackEvent("download_hd");
    showToast("✅ تم تحميل الدعوة بأعلى جودة HD!");
  }

  // ---------- Animated Video Reel Export ----------
  async function exportAnimatedVideo() {
    if (!state.isVip) {
      openModal("vip-modal");
      trackEvent("vip_modal_open", { source: "video_export" });
      showToast("👑 تصدير الفيديو المتحرك HD متاح في باقة VIP");
      return;
    }
    if (typeof MediaRecorder === "undefined") {
      showToast("⚠️ المتصفح لا يدعم تسجيل الفيديو، جرب Chrome أو Safari الحديث.");
      return;
    }

    const canvas = $("invite-canvas");
    const stream = canvas.captureStream(30);
    const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9") ? "video/webm;codecs=vp9" : "video/webm";
    const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 5_000_000 });
    const chunks = [];
    recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };

    const btn = $("quick-video-btn");
    const origText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = "<span>⏳</span><span>جاري التصدير (6ث)...</span>";

    recorder.start();
    const start = performance.now();
    await new Promise((resolve) => {
      const step = (now) => {
        const elapsed = now - start;
        renderInvitation(canvas, state, Math.min(1, elapsed / 2200), elapsed);
        if (elapsed < 6000) requestAnimationFrame(step);
        else resolve();
      };
      requestAnimationFrame(step);
    });

    recorder.stop();
    await new Promise((res) => (recorder.onstop = res));

    const blob = new Blob(chunks, { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bushra-reel-${state.ratio.replace(":", "x")}.webm`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);

    btn.disabled = false;
    btn.innerHTML = origText;
    redraw();
    trackEvent("export_video");
    showToast("🎬 تم تحميل فيديو الدعوة المتحرك بنجاح!");
  }

  // ---------- Interactive Envelope RSVP Payload ----------
  function encodeInvitePayload(overrideGuest = null) {
    const payload = {
      o: state.occasion,
      r: state.ratio,
      t: state.templateId,
      n: state.ornament,
      f: state.font,
      tx: state.texture,
      h: state.header,
      s: state.subtitle,
      nm: state.names,
      m: state.message,
      d: state.date,
      tm: state.time,
      v: state.venue,
      hs: state.host,
      gn: overrideGuest !== null ? overrideGuest : state.guestName,
      mp: state.mapUrl,
      ph: state.rsvpPhone,
      qr: state.showQr ? 1 : 0,
      wm: state.showWatermark ? 1 : 0
    };
    const bytes = new TextEncoder().encode(JSON.stringify(payload));
    let bin = "";
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decodeInvitePayload(encoded) {
    try {
      let b64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      const p = JSON.parse(new TextDecoder().decode(bytes));
      return {
        occasion: p.o || "wedding",
        ratio: p.r || "9:16",
        templateId: p.t || "royal-night",
        ornament: p.n || "royal-arch",
        font: p.f || "Amiri",
        texture: p.tx || "paper",
        header: p.h || "",
        subtitle: p.s || "",
        names: p.nm || "",
        message: p.m || "",
        date: p.d || "",
        time: p.tm || "",
        venue: p.v || "",
        host: p.hs || "",
        guestName: p.gn || "",
        mapUrl: p.mp || "",
        rsvpPhone: p.ph || "",
        showQr: p.qr !== 0,
        showWatermark: p.wm !== 0,
        customBgImage: null
      };
    } catch {
      return null;
    }
  }

  function buildInviteUrl(overrideGuest = null) {
    const baseUrl = window.location.href.split("?")[0].split("#")[0];
    return `${baseUrl}?invite=${encodeInvitePayload(overrideGuest)}`;
  }

  function openRsvpLinkModal() {
    const inviteUrl = buildInviteUrl();
    $("rsvp-link-output").value = inviteUrl;
    const greeting = state.guestName ? `أهلاً ${state.guestName}، ` : "";
    const waText = encodeURIComponent(`✉️ ${greeting}${state.subtitle} ${state.names}\n\nاضغط لفتح المظروف الملكي ومشاهدة تفاصيل الدعوة:\n${inviteUrl}`);
    $("share-rsvp-wa-btn").href = `https://wa.me/?text=${waText}`;
    $("open-rsvp-preview-btn").href = inviteUrl;
    trackEvent("create_rsvp");
    openModal("rsvp-link-modal");
  }

  // ---------- Bulk Personalized WhatsApp Links ----------
  function generateBulkGuestLinks() {
    const raw = $("bulk-guests-input").value.trim();
    const listEl = $("bulk-guests-list");
    listEl.innerHTML = "";
    if (!raw) {
      showToast("اكتب أسماء ضيوفك أولاً (كل اسم في سطر)");
      return;
    }
    const names = raw.split(/\r?\n/).map((s) => s.trim()).filter(Boolean).slice(0, 50);
    names.forEach((guest) => {
      const url = buildInviteUrl(guest);
      const waText = encodeURIComponent(`✉️ دعوة خاصة إلى ${guest}\n${state.subtitle} ${state.names}\n\nاضغط لفتح المظروف الملكي:\n${url}`);
      const row = document.createElement("div");
      row.className = "guest-row";
      row.innerHTML = `
        <strong>👤 ${guest}</strong>
        <div class="guest-row-btns">
          <a class="guest-wa-btn" href="https://wa.me/?text=${waText}" target="_blank" rel="noopener">واتساب</a>
          <button class="guest-copy-btn" type="button">نسخ</button>
        </div>
      `;
      row.querySelector(".guest-copy-btn").addEventListener("click", async () => {
        await navigator.clipboard.writeText(url);
        showToast(`✅ تم نسخ رابط دعوة «${guest}»!`);
      });
      listEl.appendChild(row);
    });
    showToast(`✨ تم تجهيز ${names.length} رابط مظروف مخصص!`);
  }

  // ---------- Guest Wax-Seal Envelope + RSVP View ----------
  let rsvpAnimId = null;

  function mountRsvpGuestView(inviteData, isDemoFromEditor = false) {
    $("editor-view").classList.add("hidden");
    $("rsvp-view").classList.remove("hidden");
    $("envelope-stage").classList.remove("hidden");
    $("rsvp-revealed").classList.add("hidden");
    $("luxury-envelope").classList.remove("opening");

    const backBtn = $("back-to-editor-btn");
    backBtn.classList.toggle("hidden", !isDemoFromEditor);
    backBtn.onclick = () => {
      cancelAnimationFrame(rsvpAnimId);
      $("rsvp-view").classList.add("hidden");
      $("editor-view").classList.remove("hidden");
    };

    $("envelope-guest-banner").textContent = inviteData.guestName
      ? `دعوة خاصة إلى: ${inviteData.guestName}`
      : `${inviteData.subtitle || "دعوة خاصة"}`;
    $("env-peek-title").textContent = inviteData.names || "بُشرى";

    const openEnvelope = () => {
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

    $("luxury-envelope").onclick = openEnvelope;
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
      const elapsed = now - start;
      renderInvitation(canvas, inviteData, Math.min(1, elapsed / 1700), elapsed);
      rsvpAnimId = requestAnimationFrame(loop);
    };
    rsvpAnimId = requestAnimationFrame(loop);

    // Live Countdown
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
      const cleanPhone = inviteData.rsvpPhone.replace(/[^\d]/g, "");
      const who = inviteData.guestName ? ` (${inviteData.guestName})` : "";
      const confirmMsg = encodeURIComponent(`السلام عليكم، أؤكد حضوري${who} لمناسبة (${inviteData.names}) بإذن الله 🌹`);
      waBtn.href = `https://wa.me/${cleanPhone}?text=${confirmMsg}`;
      waBtn.classList.remove("hidden");
    } else {
      waBtn.classList.add("hidden");
    }

    const mapBtn = $("rsvp-map-btn");
    if (inviteData.mapUrl) {
      mapBtn.href = inviteData.mapUrl;
      mapBtn.classList.remove("hidden");
    } else {
      mapBtn.classList.add("hidden");
    }

    $("rsvp-calendar-btn").onclick = () => {
      const dt = (inviteData.date || defaultFutureDate).replace(/-/g, "");
      const ics = [
        "BEGIN:VCALENDAR", "VERSION:2.0", "BEGIN:VEVENT",
        `SUMMARY:${inviteData.subtitle} ${inviteData.names}`,
        `DTSTART:${dt}T180000Z`, `DTEND:${dt}T220000Z`,
        `LOCATION:${inviteData.venue || ""}`,
        `DESCRIPTION:${inviteData.message || ""}`,
        "END:VEVENT", "END:VCALENDAR"
      ].join("\r\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
      a.download = "bushra-event.ics";
      a.click();
    };

    $("rsvp-download-btn").onclick = () => downloadHDImage(canvas, inviteData);
  }

  // ---------- Modals & UI Wiring ----------
  function openModal(id) { $(id).classList.remove("hidden"); }
  function closeModal(id) { $(id).classList.add("hidden"); }

  function renderTemplatesGrid() {
    const grid = $("templates-grid");
    grid.innerHTML = "";
    TEMPLATES.forEach((tpl) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "template-tile" + (tpl.id === state.templateId ? " active" : "");
      btn.innerHTML = `
        ${tpl.vip && !state.isVip ? '<span class="vip-tag">VIP 👑</span>' : ""}
        <span class="template-swatch" style="background: linear-gradient(135deg, ${tpl.bg[0]}, ${tpl.bg[1]}); border-color: ${tpl.accent};"></span>
        <span class="template-name">${state.lang === "ar" ? tpl.nameAr : tpl.nameEn}</span>
      `;
      btn.addEventListener("click", () => {
        if (tpl.vip && !state.isVip) { openModal("vip-modal"); return; }
        state.templateId = tpl.id;
        renderTemplatesGrid();
        redraw();
      });
      grid.appendChild(btn);
    });
  }

  function applyOccasion(occKey) {
    const preset = OCCASIONS[occKey] || OCCASIONS.wedding;
    state.occasion = occKey;
    state.header = preset.header;
    state.subtitle = preset.subtitle;
    state.names = preset.names;
    state.message = preset.message;
    state.venue = preset.venue;
    state.host = preset.host;

    $("input-header").value = state.header;
    $("input-subtitle").value = state.subtitle;
    $("input-names").value = state.names;
    $("input-message").value = state.message;
    $("input-venue").value = state.venue;
    $("input-host").value = state.host;
    redraw();
  }

  function surpriseMe() {
    const availableTpls = state.isVip ? TEMPLATES : TEMPLATES.filter((t) => !t.vip);
    const randTpl = availableTpls[Math.floor(Math.random() * availableTpls.length)];
    const ornaments = ["royal-arch", "arabesque", "botanical", "editorial"];
    const fonts = ["Amiri", "Aref Ruqaa", "Reem Kufi", "Cairo", "Tajawal"];
    const textures = ["paper", "marble", "clean"];

    state.templateId = randTpl.id;
    state.ornament = ornaments[Math.floor(Math.random() * ornaments.length)];
    state.font = fonts[Math.floor(Math.random() * fonts.length)];
    state.texture = textures[Math.floor(Math.random() * textures.length)];

    document.querySelectorAll("#ornament-grid .mini-pill").forEach((b) =>
      b.classList.toggle("active", b.dataset.ornament === state.ornament)
    );
    document.querySelectorAll("#font-grid .mini-pill").forEach((b) =>
      b.classList.toggle("active", b.dataset.font === state.font)
    );
    document.querySelectorAll("#texture-grid .mini-pill").forEach((b) =>
      b.classList.toggle("active", b.dataset.texture === state.texture)
    );
    renderTemplatesGrid();
    redraw();
    showToast("✨ تم توليد تصميم ملكي جديد لك!");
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

    // Studio Tabs
    $("studio-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".studio-tab");
      if (!btn) return;
      document.querySelectorAll(".studio-tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      $(btn.dataset.tab).classList.add("active");
    });

    // Live Envelope Demo Button
    $("demo-envelope-btn").addEventListener("click", () => {
      mountRsvpGuestView({ ...state }, true);
    });

    $("occasion-grid").addEventListener("click", (e) => {
      const btn = e.target.closest(".choice-chip");
      if (!btn) return;
      document.querySelectorAll("#occasion-grid .choice-chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      applyOccasion(btn.dataset.occasion);
    });

    $("ratio-grid").addEventListener("click", (e) => {
      const btn = e.target.closest(".ratio-card");
      if (!btn) return;
      document.querySelectorAll("#ratio-grid .ratio-card").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      state.ratio = btn.dataset.ratio;
      redraw();
    });

    const bindInput = (id, prop) => {
      $(id).addEventListener("input", (e) => {
        state[prop] = e.target.value;
        redraw();
      });
    };
    bindInput("input-header", "header");
    bindInput("input-subtitle", "subtitle");
    bindInput("input-names", "names");
    bindInput("input-message", "message");
    bindInput("input-date", "date");
    bindInput("input-time", "time");
    bindInput("input-venue", "venue");
    bindInput("input-host", "host");
    bindInput("input-guest-name", "guestName");
    bindInput("input-map", "mapUrl");
    bindInput("input-rsvp-phone", "rsvpPhone");

    $("ornament-grid").addEventListener("click", (e) => {
      const btn = e.target.closest(".mini-pill");
      if (!btn) return;
      document.querySelectorAll("#ornament-grid .mini-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.ornament = btn.dataset.ornament;
      redraw();
    });

    $("font-grid").addEventListener("click", (e) => {
      const btn = e.target.closest(".mini-pill");
      if (!btn) return;
      document.querySelectorAll("#font-grid .mini-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.font = btn.dataset.font;
      redraw();
    });

    $("texture-grid").addEventListener("click", (e) => {
      const btn = e.target.closest(".mini-pill");
      if (!btn) return;
      document.querySelectorAll("#texture-grid .mini-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.texture = btn.dataset.texture;
      redraw();
    });

    $("toggle-qr").addEventListener("change", (e) => {
      state.showQr = e.target.checked;
      redraw();
    });

    $("generate-guest-links-btn").addEventListener("click", generateBulkGuestLinks);

    $("bg-file-input").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          state.customBgImage = img;
          $("clear-bg-btn").classList.remove("hidden");
          redraw();
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });

    $("clear-bg-btn").addEventListener("click", () => {
      state.customBgImage = null;
      $("bg-file-input").value = "";
      $("clear-bg-btn").classList.add("hidden");
      redraw();
    });

    $("input-dimming").addEventListener("input", (e) => {
      state.dimming = Number(e.target.value);
      $("dimming-value").textContent = `${state.dimming}%`;
      redraw();
    });

    $("toggle-watermark").addEventListener("change", (e) => {
      if (!e.target.checked && !state.isVip) {
        e.target.checked = true;
        openModal("vip-modal");
        return;
      }
      state.showWatermark = e.target.checked;
      redraw();
    });

    $("phrase-suggest-btn").addEventListener("click", () => {
      const list = $("phrases-list");
      list.innerHTML = "";
      (OCCASIONS[state.occasion] || OCCASIONS.wedding).phrases.forEach((p) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "phrase-item";
        btn.textContent = p;
        btn.addEventListener("click", () => {
          state.message = p;
          $("input-message").value = p;
          closeModal("phrases-modal");
          redraw();
        });
        list.appendChild(btn);
      });
      openModal("phrases-modal");
    });

    $("preview-animate-btn").addEventListener("click", toggleAnimationPreview);
    $("surprise-btn").addEventListener("click", surpriseMe);
    $("export-main-btn").addEventListener("click", () => downloadHDImage());
    $("quick-video-btn").addEventListener("click", exportAnimatedVideo);
    $("quick-rsvp-btn").addEventListener("click", openRsvpLinkModal);
    $("vip-badge-btn").addEventListener("click", () => {
      trackEvent("vip_modal_open", { source: "header_badge" });
      openModal("vip-modal");
    });

    $("copy-rsvp-link-btn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText($("rsvp-link-output").value);
        showToast("✅ تم نسخ رابط المظروف الملكي!");
      } catch {
        $("rsvp-link-output").select();
        document.execCommand("copy");
        showToast("✅ تم نسخ الرابط!");
      }
    });

    $("activate-vip-btn").addEventListener("click", async () => {
      const btn = $("activate-vip-btn");
      const fb = $("vip-feedback");
      btn.disabled = true;
      fb.style.color = "#F9E6A2";
      fb.textContent = "⏳ جاري التحقق من الكود...";
      const result = await redeemVipCodeServer($("vip-code-input").value);
      btn.disabled = false;
      if (result.ok) {
        fb.style.color = "#6EE7B7";
        fb.textContent = "🎉 مبروك! تم تفعيل باقة VIP بنجاح.";
        updateVipUI();
        renderTemplatesGrid();
        redraw();
        setTimeout(() => closeModal("vip-modal"), 1100);
      } else {
        fb.style.color = "#FCA5A5";
        fb.textContent = "❌ " + result.error;
      }
    });

    $("theme-toggle-btn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", state.theme);
      $("theme-toggle-btn").textContent = state.theme === "dark" ? "☀️" : "🌙";
    });

    $("lang-toggle-btn").addEventListener("click", () => {
      state.lang = state.lang === "ar" ? "en" : "ar";
      document.documentElement.lang = state.lang;
      document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
      $("lang-toggle-btn").textContent = state.lang === "ar" ? "English" : "العربية";
      renderTemplatesGrid();
      updateVipUI();
      redraw();
    });

    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.close));
    });
    document.querySelectorAll(".modal").forEach((m) => {
      m.addEventListener("click", (e) => { if (e.target === m) m.classList.add("hidden"); });
    });
  }

  function init() {
    const params = new URLSearchParams(window.location.search);
    const inviteToken = params.get("invite");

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
