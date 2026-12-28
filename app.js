/* ==========================================================================
   بُشرى (Bushra) — Luxury Invitations & Occasions Studio
   100% Client-Side Canvas Engine + Animated Video Export + Interactive RSVP
   ========================================================================== */

(() => {
  const CFG = window.BUSHRA_CONFIG || {};

  // ---------- Templates (8 Luxury Palettes) ----------
  const TEMPLATES = [
    {
      id: "royal-night",
      nameAr: "ليلة ملكية",
      nameEn: "Royal Night",
      vip: false,
      bg: ["#081128", "#132248", "#0A142E"],
      accent: "#E7C76F",
      accentSoft: "rgba(231, 199, 111, 0.35)",
      text: "#FAF7EE",
      subtext: "#D2D9EC"
    },
    {
      id: "emerald-gold",
      nameAr: "زمردي فاخر",
      nameEn: "Emerald Gold",
      vip: false,
      bg: ["#07241D", "#0E3B30", "#061D17"],
      accent: "#EBD07D",
      accentSoft: "rgba(235, 208, 125, 0.35)",
      text: "#F7FAF8",
      subtext: "#C8DDD5"
    },
    {
      id: "ivory-pearl",
      nameAr: "عاجي لؤلؤي",
      nameEn: "Ivory Pearl",
      vip: false,
      bg: ["#FAF5EB", "#F2E7D3", "#FBF7EF"],
      accent: "#A87C2D",
      accentSoft: "rgba(168, 124, 45, 0.35)",
      text: "#241D14",
      subtext: "#665845"
    },
    {
      id: "blush-rose",
      nameAr: "وردي ناعم",
      nameEn: "Blush Rose",
      vip: false,
      bg: ["#FDF2F4", "#F7DCE2", "#FCF4F6"],
      accent: "#9E5368",
      accentSoft: "rgba(158, 83, 104, 0.32)",
      text: "#351B23",
      subtext: "#734B57"
    },
    {
      id: "velvet-burgundy",
      nameAr: "عنابي مخملي",
      nameEn: "Velvet Burgundy",
      vip: true,
      bg: ["#2B0914", "#4A1124", "#21060F"],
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
      bg: ["#0B0B0E", "#1B1A20", "#09090C"],
      accent: "#F3D37A",
      accentSoft: "rgba(243, 211, 122, 0.38)",
      text: "#FCFBF7",
      subtext: "#CFCBC0"
    },
    {
      id: "desert-sand",
      nameAr: "رمال ذهبية",
      nameEn: "Desert Gold",
      vip: true,
      bg: ["#2B2118", "#4A3828", "#231A12"],
      accent: "#F0CE86",
      accentSoft: "rgba(240, 206, 134, 0.35)",
      text: "#FDF8EE",
      subtext: "#E0D1BC"
    },
    {
      id: "sapphire-mist",
      nameAr: "ياقوت سماوي",
      nameEn: "Sapphire Mist",
      vip: true,
      bg: ["#0A1E36", "#14375E", "#091A2E"],
      accent: "#D9ECFF",
      accentSoft: "rgba(217, 236, 255, 0.36)",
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

  // ---------- App State ----------
  const defaultFutureDate = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);

  const state = {
    lang: "ar",
    theme: "dark",
    occasion: "wedding",
    ratio: "9:16",
    templateId: "royal-night",
    ornament: "arch",
    font: "Amiri",
    header: OCCASIONS.wedding.header,
    subtitle: OCCASIONS.wedding.subtitle,
    names: OCCASIONS.wedding.names,
    message: OCCASIONS.wedding.message,
    date: defaultFutureDate,
    time: "الساعة 8:00 مساءً",
    venue: OCCASIONS.wedding.venue,
    host: OCCASIONS.wedding.host,
    mapUrl: "",
    rsvpPhone: "",
    dimming: 48,
    showWatermark: true,
    customBgImage: null,
    isVip: localStorage.getItem("bushra_vip_unlocked") === "true"
  };

  // Particles for animation
  const particles = Array.from({ length: 34 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.5 + Math.random() * 3.5,
    speedY: 0.0006 + Math.random() * 0.0014,
    phase: Math.random() * Math.PI * 2
  }));

  let isAnimating = false;
  let animFrameId = null;
  let animStartTime = 0;

  // ---------- DOM Helpers ----------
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

  // ---------- VIP Code Verification ----------
  function computeHashCode(seed) {
    const salt = CFG.vipSecretSalt || "BUSHRA_2026_GOLD_KEY";
    const str = (seed + ":" + salt).toUpperCase();
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36).toUpperCase().padStart(6, "0").slice(0, 6);
  }

  function isValidVipCode(rawCode) {
    const code = (rawCode || "").trim().toUpperCase();
    if (!code) return false;
    if ((CFG.staticDemoCodes || []).includes(code)) return true;
    // Dynamic format: BUSHRA-XXXX-YYYYYY (seed XXXX -> 6-char hash YYYYYY)
    const parts = code.split("-");
    if (parts.length === 3 && parts[0] === "BUSHRA") {
      return computeHashCode(parts[1]) === parts[2];
    }
    return false;
  }

  function updateVipUI() {
    const label = $("vip-status-label");
    if (label) {
      label.textContent = state.isVip ? (state.lang === "ar" ? "VIP مفعّل ✓" : "VIP Active ✓") : "VIP";
    }
    if (state.isVip) {
      $("toggle-watermark").checked = false;
      state.showWatermark = false;
    }
  }

  // ---------- Canvas Rendering Engine ----------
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

  function drawOrnaments(ctx, w, h, tpl, ornament, tNorm) {
    const pad = Math.min(w, h) * 0.055;
    ctx.save();
    ctx.strokeStyle = tpl.accent;
    ctx.fillStyle = tpl.accent;
    ctx.globalAlpha = 0.78 * Math.min(1, tNorm * 2.2);

    if (ornament === "arch") {
      // Royal Islamic / Wedding Arch
      const archX = pad;
      const archY = pad;
      const archW = w - pad * 2;
      const archH = h - pad * 2;
      const topRadius = archW / 2;

      ctx.lineWidth = Math.max(3, w * 0.004);
      ctx.beginPath();
      ctx.moveTo(archX, archY + archH);
      ctx.lineTo(archX, archY + topRadius * 0.55);
      ctx.quadraticCurveTo(archX, archY, w / 2, archY);
      ctx.quadraticCurveTo(archX + archW, archY, archX + archW, archY + topRadius * 0.55);
      ctx.lineTo(archX + archW, archY + archH);
      ctx.closePath();
      ctx.stroke();

      // Inner delicate line
      const inner = pad * 0.35;
      ctx.lineWidth = Math.max(1.5, w * 0.0018);
      ctx.globalAlpha *= 0.55;
      ctx.beginPath();
      ctx.moveTo(archX + inner, archY + archH - inner);
      ctx.lineTo(archX + inner, archY + topRadius * 0.55 + inner);
      ctx.quadraticCurveTo(archX + inner, archY + inner, w / 2, archY + inner);
      ctx.quadraticCurveTo(archX + archW - inner, archY + inner, archX + archW - inner, archY + topRadius * 0.55 + inner);
      ctx.lineTo(archX + archW - inner, archY + archH - inner);
      ctx.closePath();
      ctx.stroke();
    } else if (ornament === "geometric") {
      // Double geometric frame + diamond corners
      ctx.lineWidth = Math.max(3, w * 0.0038);
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
      ctx.lineWidth = Math.max(1.5, w * 0.0018);
      ctx.globalAlpha *= 0.6;
      ctx.strokeRect(pad * 1.35, pad * 1.35, w - pad * 2.7, h - pad * 2.7);

      // Corner diamonds
      ctx.globalAlpha = 0.85;
      const corners = [
        [pad, pad], [w - pad, pad], [pad, h - pad], [w - pad, h - pad]
      ];
      const d = Math.min(w, h) * 0.024;
      corners.forEach(([cx, cy]) => {
        ctx.beginPath();
        ctx.moveTo(cx, cy - d);
        ctx.lineTo(cx + d, cy);
        ctx.lineTo(cx, cy + d);
        ctx.lineTo(cx - d, cy);
        ctx.closePath();
        ctx.fill();
      });
    } else if (ornament === "floral") {
      // Soft rounded frame + botanical corner petals
      const r = Math.min(w, h) * 0.06;
      ctx.lineWidth = Math.max(2.5, w * 0.0032);
      ctx.beginPath();
      ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, r);
      ctx.stroke();

      // Delicate petals at top & bottom center
      const drawSpray = (cx, cy, dir) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, dir);
        for (let i = -2; i <= 2; i++) {
          ctx.save();
          ctx.rotate(i * 0.34);
          ctx.beginPath();
          ctx.ellipse(0, -18, 6, 18, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.restore();
      };
      drawSpray(w / 2, pad + 6, -1);
      drawSpray(w / 2, h - pad - 6, 1);
    } else {
      // Minimal modern
      ctx.lineWidth = Math.max(2, w * 0.0025);
      ctx.globalAlpha *= 0.55;
      ctx.strokeRect(pad * 1.15, pad * 1.15, w - pad * 2.3, h - pad * 2.3);
    }

    // Center star/diamond flourish at top
    ctx.globalAlpha = 0.9 * Math.min(1, tNorm * 2);
    const sx = w / 2;
    const sy = pad * 1.65;
    const sr = Math.min(w, h) * 0.018;
    ctx.beginPath();
    ctx.moveTo(sx, sy - sr);
    ctx.quadraticCurveTo(sx, sy, sx + sr, sy);
    ctx.quadraticCurveTo(sx, sy, sx, sy + sr);
    ctx.quadraticCurveTo(sx, sy, sx - sr, sy);
    ctx.quadraticCurveTo(sx, sy, sx, sy - sr);
    ctx.fill();

    ctx.restore();
  }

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

    // 1. Background Gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, tpl.bg[0]);
    grad.addColorStop(0.5, tpl.bg[1]);
    grad.addColorStop(1, tpl.bg[2]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Soft radial glow
    const glow = ctx.createRadialGradient(w * 0.5, h * 0.36, 20, w * 0.5, h * 0.42, Math.max(w, h) * 0.6);
    glow.addColorStop(0, tpl.accentSoft);
    glow.addColorStop(1, "transparent");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // 2. Optional Custom Background Image + Dimming
    if (data.customBgImage) {
      const img = data.customBgImage;
      const imgRatio = img.width / img.height;
      const canvasRatio = w / h;
      let dw, dh, dx, dy;
      if (imgRatio > canvasRatio) {
        dh = h;
        dw = h * imgRatio;
        dx = (w - dw) / 2;
        dy = 0;
      } else {
        dw = w;
        dh = w / imgRatio;
        dx = 0;
        dy = (h - dh) / 2;
      }
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.fillStyle = `rgba(7, 12, 26, ${(data.dimming || 48) / 100})`;
      ctx.fillRect(0, 0, w, h);
    }

    // 3. Subtle Shimmer Particles
    ctx.save();
    particles.forEach((p) => {
      const py = ((p.y - (timeMs * p.speedY) / 16) % 1 + 1) % 1;
      const alpha = 0.16 + 0.25 * Math.sin(timeMs * 0.003 + p.phase);
      ctx.fillStyle = tpl.accent;
      ctx.globalAlpha = Math.max(0.05, alpha);
      ctx.beginPath();
      ctx.arc(p.x * w, py * h, p.r * scale, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    // 4. Luxury Frame & Ornaments
    drawOrnaments(ctx, w, h, tpl, data.ornament, animProgress);

    // 5. Typography Content
    const fontBase = data.font || "Amiri";
    const textColor = data.customBgImage ? "#FFFFFF" : tpl.text;
    const subColor = data.customBgImage ? "#E4E8F5" : tpl.subtext;
    const maxTextW = w * 0.76;

    const fade = Math.min(1, Math.max(0, (animProgress - 0.1) / 0.55));
    const slideY = (1 - fade) * 28 * scale;

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.direction = "rtl";
    ctx.globalAlpha = fade;

    let y = isWide ? h * 0.20 : h * 0.21;
    y += slideY;

    // Top Header (Bismillah / Opening)
    if (data.header) {
      ctx.font = `700 ${Math.round((isWide ? 34 : 42) * scale)}px '${fontBase}', 'Amiri', serif`;
      ctx.fillStyle = tpl.accent;
      ctx.fillText(data.header, w / 2, y, maxTextW);
      y += (isWide ? 62 : 90) * scale;
    }

    // Subtitle
    if (data.subtitle) {
      ctx.font = `600 ${Math.round((isWide ? 30 : 38) * scale)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = subColor;
      ctx.fillText(data.subtitle, w / 2, y, maxTextW);
      y += (isWide ? 82 : 125) * scale;
    }

    // Main Names (Hero Focal Point)
    if (data.names) {
      ctx.save();
      ctx.shadowColor = tpl.accentSoft;
      ctx.shadowBlur = 24 * scale;
      ctx.font = `700 ${Math.round((isWide ? 76 : 104) * scale)}px '${fontBase}', 'Aref Ruqaa', serif`;
      ctx.fillStyle = tpl.accent;
      const nameLines = wrapText(ctx, data.names, maxTextW);
      nameLines.forEach((line) => {
        ctx.fillText(line, w / 2, y, maxTextW);
        y += (isWide ? 86 : 118) * scale;
      });
      ctx.restore();
    }

    // Ornamental divider line
    y += (isWide ? 8 : 16) * scale;
    ctx.strokeStyle = tpl.accent;
    ctx.lineWidth = 2 * scale;
    ctx.globalAlpha = fade * 0.65;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 120 * scale, y);
    ctx.lineTo(w / 2 + 120 * scale, y);
    ctx.stroke();
    ctx.globalAlpha = fade;
    y += (isWide ? 48 : 78) * scale;

    // Invitation Message
    if (data.message) {
      ctx.font = `500 ${Math.round((isWide ? 28 : 38) * scale)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = textColor;
      const msgLines = wrapText(ctx, data.message, maxTextW);
      msgLines.slice(0, 3).forEach((line) => {
        ctx.fillText(line, w / 2, y, maxTextW);
        y += (isWide ? 42 : 58) * scale;
      });
      y += (isWide ? 26 : 48) * scale;
    }

    // Date & Time Pill Box
    const formattedDate = formatArabicDate(data.date);
    if (formattedDate || data.time) {
      const boxW = Math.min(w * 0.74, 760 * scale);
      const boxH = (isWide ? 96 : 138) * scale;
      ctx.save();
      ctx.fillStyle = data.customBgImage ? "rgba(7, 13, 31, 0.55)" : "rgba(255, 255, 255, 0.06)";
      ctx.strokeStyle = tpl.accent;
      ctx.lineWidth = 1.8 * scale;
      ctx.beginPath();
      ctx.roundRect(w / 2 - boxW / 2, y - boxH / 2, boxW, boxH, 24 * scale);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = tpl.accent;
      ctx.font = `700 ${Math.round((isWide ? 28 : 38) * scale)}px 'Tajawal', sans-serif`;
      ctx.fillText(formattedDate || "", w / 2, y - (isWide ? 16 : 22) * scale, boxW - 32);

      if (data.time) {
        ctx.fillStyle = textColor;
        ctx.font = `600 ${Math.round((isWide ? 24 : 32) * scale)}px 'Tajawal', sans-serif`;
        ctx.fillText(data.time, w / 2, y + (isWide ? 20 : 28) * scale, boxW - 32);
      }
      ctx.restore();
      y += (isWide ? 84 : 124) * scale;
    }

    // Venue
    if (data.venue) {
      ctx.font = `700 ${Math.round((isWide ? 26 : 36) * scale)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = textColor;
      ctx.fillText("📍 " + data.venue, w / 2, y, maxTextW);
      y += (isWide ? 42 : 64) * scale;
    }

    // Host
    if (data.host) {
      ctx.font = `500 ${Math.round((isWide ? 22 : 30) * scale)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = subColor;
      ctx.fillText(data.host, w / 2, y, maxTextW);
    }

    // Subtle Viral Watermark (Free version)
    if (data.showWatermark) {
      ctx.globalAlpha = 0.72;
      ctx.font = `700 ${Math.round(24 * scale)}px 'Tajawal', sans-serif`;
      ctx.fillStyle = tpl.accent;
      const wm = `✨ صُمم عبر ${CFG.brandNameAr || "بُشرى"} • ${CFG.domainLabel || "bushra.workers.dev"}`;
      ctx.fillText(wm, w / 2, h - Math.min(w, h) * 0.085);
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
  function downloadHDImage(canvasEl = $("invite-canvas")) {
    renderInvitation(canvasEl, state, 1, 0);
    const link = document.createElement("a");
    const safeName = (state.names || "bushra-invite").replace(/[^\w\u0600-\u06FF]+/g, "-");
    link.download = `bushra-${safeName}-${state.ratio.replace(":", "x")}.png`;
    link.href = canvasEl.toDataURL("image/png", 1.0);
    link.click();
    showToast("✅ تم تحميل الدعوة بأعلى جودة HD!");
  }

  // ---------- Animated Video Reel Export (Client-side MediaRecorder) ----------
  async function exportAnimatedVideo() {
    if (!state.isVip) {
      openModal("vip-modal");
      showToast("👑 تصدير الفيديو المتحرك HD متاح في باقة VIP (جرّب كود BUSHRA-FREE-TEST)");
      return;
    }
    if (typeof MediaRecorder === "undefined") {
      showToast("⚠️ المتصفح لا يدعم تسجيل الفيديو، جرب Chrome أو Safari الحديث.");
      return;
    }

    const canvas = $("invite-canvas");
    const stream = canvas.captureStream(30);
    const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
      ? "video/webm;codecs=vp9"
      : "video/webm";

    const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 5_000_000 });
    const chunks = [];
    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };

    const btn = $("quick-video-btn");
    const origText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = "<span>⏳</span><span>جاري تصدير الفيديو (6ث)...</span>";

    recorder.start();
    const start = performance.now();
    const duration = 6000;

    await new Promise((resolve) => {
      const step = (now) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / 2200);
        renderInvitation(canvas, state, progress, elapsed);
        if (elapsed < duration) {
          requestAnimationFrame(step);
        } else {
          resolve();
        }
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
    showToast("🎬 تم تحميل فيديو الدعوة المتحرك بنجاح!");
  }

  // ---------- Interactive RSVP Link Encoding (Zero-Server Viral Engine) ----------
  function encodeInvitePayload() {
    const payload = {
      o: state.occasion,
      r: state.ratio,
      t: state.templateId,
      n: state.ornament,
      f: state.font,
      h: state.header,
      s: state.subtitle,
      nm: state.names,
      m: state.message,
      d: state.date,
      tm: state.time,
      v: state.venue,
      hs: state.host,
      mp: state.mapUrl,
      ph: state.rsvpPhone,
      wm: state.showWatermark ? 1 : 0
    };
    const json = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(json);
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
        ornament: p.n || "arch",
        font: p.f || "Amiri",
        header: p.h || "",
        subtitle: p.s || "",
        names: p.nm || "",
        message: p.m || "",
        date: p.d || "",
        time: p.tm || "",
        venue: p.v || "",
        host: p.hs || "",
        mapUrl: p.mp || "",
        rsvpPhone: p.ph || "",
        showWatermark: p.wm !== 0,
        customBgImage: null
      };
    } catch {
      return null;
    }
  }

  function openRsvpLinkModal() {
    const token = encodeInvitePayload();
    const baseUrl = window.location.href.split("?")[0].split("#")[0];
    const inviteUrl = `${baseUrl}?invite=${token}`;

    $("rsvp-link-output").value = inviteUrl;
    const waText = encodeURIComponent(`✨ ${state.subtitle} ${state.names}\n\nشاهد بطاقة الدعوة التفاعلية وموقع الحفل:\n${inviteUrl}`);
    $("share-rsvp-wa-btn").href = `https://wa.me/?text=${waText}`;
    $("open-rsvp-preview-btn").href = inviteUrl;

    openModal("rsvp-link-modal");
  }

  // ---------- Guest RSVP View Mode ----------
  function mountRsvpGuestView(inviteData) {
    $("editor-view").classList.add("hidden");
    $("rsvp-view").classList.remove("hidden");

    const canvas = $("rsvp-canvas");
    const start = performance.now();
    const animateGuestCard = (now) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / 1800);
      renderInvitation(canvas, inviteData, progress, elapsed);
      requestAnimationFrame(animateGuestCard);
    };
    requestAnimationFrame(animateGuestCard);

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
        setInterval(updateCd, 1000);
      }
    }

    // WhatsApp RSVP button
    if (inviteData.rsvpPhone) {
      const cleanPhone = inviteData.rsvpPhone.replace(/[^\d]/g, "");
      const confirmMsg = encodeURIComponent(`السلام عليكم، أؤكد حضوري لمناسبة (${inviteData.names}) بإذن الله 🌹`);
      const waBtn = $("rsvp-whatsapp-btn");
      waBtn.href = `https://wa.me/${cleanPhone}?text=${confirmMsg}`;
      waBtn.classList.remove("hidden");
    }

    // Google Maps button
    if (inviteData.mapUrl) {
      const mapBtn = $("rsvp-map-btn");
      mapBtn.href = inviteData.mapUrl;
      mapBtn.classList.remove("hidden");
    }

    // Add to Calendar (.ics)
    $("rsvp-calendar-btn").addEventListener("click", () => {
      const dt = (inviteData.date || defaultFutureDate).replace(/-/g, "");
      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "BEGIN:VEVENT",
        `SUMMARY:${inviteData.subtitle} ${inviteData.names}`,
        `DTSTART:${dt}T180000Z`,
        `DTEND:${dt}T220000Z`,
        `LOCATION:${inviteData.venue || ""}`,
        `DESCRIPTION:${inviteData.message || ""}`,
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");
      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "bushra-event.ics";
      a.click();
    });

    // Save Card Image
    $("rsvp-download-btn").addEventListener("click", () => {
      const link = document.createElement("a");
      link.download = "bushra-invitation.png";
      link.href = canvas.toDataURL("image/png", 1.0);
      link.click();
    });
  }

  // ---------- Modals & UI Wiring ----------
  function openModal(id) {
    $(id).classList.remove("hidden");
  }

  function closeModal(id) {
    $(id).classList.add("hidden");
  }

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
        if (tpl.vip && !state.isVip) {
          openModal("vip-modal");
          return;
        }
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
    const ornaments = ["arch", "geometric", "floral", "minimal"];
    const fonts = ["Amiri", "Aref Ruqaa", "Reem Kufi", "Cairo", "Tajawal"];

    state.templateId = randTpl.id;
    state.ornament = ornaments[Math.floor(Math.random() * ornaments.length)];
    state.font = fonts[Math.floor(Math.random() * fonts.length)];

    document.querySelectorAll("#ornament-grid .mini-pill").forEach((b) =>
      b.classList.toggle("active", b.dataset.ornament === state.ornament)
    );
    document.querySelectorAll("#font-grid .mini-pill").forEach((b) =>
      b.classList.toggle("active", b.dataset.font === state.font)
    );
    renderTemplatesGrid();
    redraw();
    showToast("✨ تم توليد تصميم جديد لك!");
  }

  function wireEditorEvents() {
    $("input-date").value = state.date;

    // VIP Config display
    $("vip-price-egp").textContent = CFG.priceEGP || "99 ج.م";
    $("vip-price-sar").textContent = CFG.priceSAR || "19 ر.س";
    $("vip-price-usd").textContent = CFG.priceUSD || "$5";
    $("pay-instapay").textContent = CFG.instapayHandle || "bushra@instapay";
    $("pay-vfcash").textContent = CFG.vodafoneCash || "0100-000-0000";
    const payMsg = encodeURIComponent("السلام عليكم، أريد تفعيل باقة بُشرى VIP للمناسبة وإرسال صورة التحويل 👑");
    $("vip-whatsapp-pay-btn").href = `https://wa.me/${CFG.whatsappNumber || "201000000000"}?text=${payMsg}`;

    // Occasion buttons
    $("occasion-grid").addEventListener("click", (e) => {
      const btn = e.target.closest(".choice-chip");
      if (!btn) return;
      document.querySelectorAll("#occasion-grid .choice-chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      applyOccasion(btn.dataset.occasion);
    });

    // Ratio buttons
    $("ratio-grid").addEventListener("click", (e) => {
      const btn = e.target.closest(".ratio-card");
      if (!btn) return;
      document.querySelectorAll("#ratio-grid .ratio-card").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      state.ratio = btn.dataset.ratio;
      redraw();
    });

    // Live inputs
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
    bindInput("input-map", "mapUrl");
    bindInput("input-rsvp-phone", "rsvpPhone");

    // Ornaments & Fonts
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

    // Custom Background Upload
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

    // Phrase suggestions
    $("phrase-suggest-btn").addEventListener("click", () => {
      const list = $("phrases-list");
      list.innerHTML = "";
      const phrases = (OCCASIONS[state.occasion] || OCCASIONS.wedding).phrases;
      phrases.forEach((p) => {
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

    // Actions
    $("preview-animate-btn").addEventListener("click", toggleAnimationPreview);
    $("surprise-btn").addEventListener("click", surpriseMe);
    $("export-main-btn").addEventListener("click", () => downloadHDImage());
    $("quick-video-btn").addEventListener("click", exportAnimatedVideo);
    $("quick-rsvp-btn").addEventListener("click", openRsvpLinkModal);
    $("vip-badge-btn").addEventListener("click", () => openModal("vip-modal"));

    // Copy RSVP Link
    $("copy-rsvp-link-btn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText($("rsvp-link-output").value);
        showToast("✅ تم نسخ رابط الدعوة التفاعلي!");
      } catch {
        $("rsvp-link-output").select();
        document.execCommand("copy");
        showToast("✅ تم نسخ الرابط!");
      }
    });

    // Activate VIP Code
    $("activate-vip-btn").addEventListener("click", () => {
      const code = $("vip-code-input").value;
      const fb = $("vip-feedback");
      if (isValidVipCode(code)) {
        state.isVip = true;
        localStorage.setItem("bushra_vip_unlocked", "true");
        fb.style.color = "#6EE7B7";
        fb.textContent = "🎉 مبروك! تم تفعيل باقة VIP بنجاح.";
        updateVipUI();
        renderTemplatesGrid();
        redraw();
        setTimeout(() => closeModal("vip-modal"), 1100);
      } else {
        fb.style.color = "#FCA5A5";
        fb.textContent = "❌ الكود غير صحيح، تأكد منه أو تواصل معنا على واتساب.";
      }
    });

    // Theme & Language Toggle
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

    // Close modals
    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.close));
    });
    document.querySelectorAll(".modal").forEach((m) => {
      m.addEventListener("click", (e) => {
        if (e.target === m) m.classList.add("hidden");
      });
    });
  }

  // ---------- Bootstrap ----------
  function init() {
    const params = new URLSearchParams(window.location.search);
    const inviteToken = params.get("invite");

    if (inviteToken) {
      const guestData = decodeInvitePayload(inviteToken);
      if (guestData) {
        document.fonts.ready.then(() => mountRsvpGuestView(guestData));
        return;
      }
    }

    renderTemplatesGrid();
    updateVipUI();
    wireEditorEvents();
    document.fonts.ready.then(() => redraw());
    redraw();
  }

  init();
})();
