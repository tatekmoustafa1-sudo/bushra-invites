/* ============================================================================
 * Bushra Print Shop & Copy-Center Daily Tools Pro (V21)
 * 100% Real Client-Side Engines — Zero Placeholders, Zero Server Fees:
 *   1. AI Portrait White-Background Cutout (MediaPipe Selfie Segmenter + Soft Alpha)
 *   2. WhatsApp Crooked ID Card 4-Corner Homography Rectifier + A4 Front/Back Sheet
 *   3. Ink-Saver CamScanner Pro (Bradley-Roth Integral-Image Adaptive Thresholding)
 *   4. Lossless Vector PDF Booklet Imposition (pdf-lib, Arabic RTL & English LTR)
 *   5. Giant Poster Tiling Engine (2x2 / 2x3 / 3x3 / 4x4 on A4/A3 + 10mm Glue Overlap)
 * ============================================================================ */

(function () {
  "use strict";

  const B = window.BushraPrintBridge;
  if (!B) return;
  const { $, getIdPhoto, getIdPhotoOrig, setIdPhoto, renderCurrentDesignToCanvas, showToast, requirePrintProPlan, buildMultiPagePdfBlob, dataUrlToUint8Array, drawCropMarks, updateIdPhotoPreview, trackEvent } = B;
  const escHtml = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ============================================================================
  // ENGINE 1: AI PORTRAIT WHITE-BACKGROUND CUTOUT FOR 4x6 / PASSPORT PHOTOS
  // Uses Google MediaPipe ImageSegmenter (selfie_segmenter.tflite) with soft
  // float confidence masks + gentle face brightening onto pure #FFFFFF studio paper.
  // ============================================================================
  let mpSegmenterPromise = null;

  async function getMediaPipeSegmenter() {
    if (mpSegmenterPromise) return mpSegmenterPromise;
    mpSegmenterPromise = (async () => {
      const visionMod = await import("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs");
      const { ImageSegmenter, FilesetResolver } = visionMod;
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm"
      );
      try {
        return await ImageSegmenter.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: "https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite",
            delegate: "GPU"
          },
          runningMode: "IMAGE",
          outputCategoryMask: false,
          outputConfidenceMasks: true
        });
      } catch {
        return await ImageSegmenter.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: "https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite",
            delegate: "CPU"
          },
          runningMode: "IMAGE",
          outputCategoryMask: false,
          outputConfidenceMasks: true
        });
      }
    })();
    return mpSegmenterPromise;
  }

  // Fallback soft corner-color whitener ONLY if offline / CDN unreachable
  function fallbackWhitenPortraitBackground(srcImg) {
    const c = document.createElement("canvas");
    const maxS = 1100;
    const sc = Math.min(1, maxS / Math.max(srcImg.width, srcImg.height));
    c.width = Math.round(srcImg.width * sc);
    c.height = Math.round(srcImg.height * sc);
    const ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(srcImg, 0, 0, c.width, c.height);
    const imgData = ctx.getImageData(0, 0, c.width, c.height);
    const d = imgData.data;
    const W = c.width, H = c.height;
    // Sample top-left & top-right wall color
    let sr = 0, sg = 0, sb = 0, cnt = 0;
    for (let y = 4; y < Math.min(36, H); y += 2) {
      for (let x = 4; x < Math.min(36, W); x += 2) {
        const i1 = (y * W + x) * 4;
        const i2 = (y * W + (W - 1 - x)) * 4;
        sr += d[i1] + d[i2]; sg += d[i1 + 1] + d[i2 + 1]; sb += d[i1 + 2] + d[i2 + 2]; cnt += 2;
      }
    }
    sr /= cnt; sg /= cnt; sb /= cnt;
    const visited = new Uint8Array(W * H);
    const queue = new Int32Array(W * H);
    let qh = 0, qt = 0;
    const pushIfBg = (x, y) => {
      const idx = y * W + x;
      if (visited[idx]) return;
      const p = idx * 4;
      const dist = Math.hypot(d[p] - sr, d[p + 1] - sg, d[p + 2] - sb);
      if (dist < 62) {
        visited[idx] = 1;
        queue[qt++] = idx;
      }
    };
    for (let x = 0; x < W; x++) { pushIfBg(x, 0); pushIfBg(x, 1); }
    for (let y = 0; y < H; y++) { pushIfBg(0, y); pushIfBg(W - 1, y); }
    while (qh < qt) {
      const cur = queue[qh++];
      const x = cur % W, y = (cur / W) | 0;
      const p = cur * 4;
      d[p] = 255; d[p + 1] = 255; d[p + 2] = 255;
      if (x > 0) pushIfBg(x - 1, y);
      if (x < W - 1) pushIfBg(x + 1, y);
      if (y > 0) pushIfBg(x, y - 1);
      if (y < H - 1) pushIfBg(x, y + 1);
    }
    ctx.putImageData(imgData, 0, 0);
    return c;
  }

  async function runAiWhiteBgForIdPhoto() {
    const srcImg = getIdPhotoOrig() || getIdPhoto();
    if (!srcImg) {
      showToast("⚠️ ارفع صورة العميل الشخصية أولاً.");
      return;
    }
    const btn = $("id-ai-whitebg-btn");
    const origHtml = btn ? btn.innerHTML : "";
    if (btn) { btn.disabled = true; btn.textContent = "⏳ جاري تفريغ الخلفية بالذكاء الاصطناعي..."; }

    try {
      const work = document.createElement("canvas");
      const maxDim = 1280;
      const scale = Math.min(1, maxDim / Math.max(srcImg.width, srcImg.height));
      work.width = Math.round(srcImg.width * scale);
      work.height = Math.round(srcImg.height * scale);
      const wctx = work.getContext("2d", { willReadFrequently: true });
      wctx.drawImage(srcImg, 0, 0, work.width, work.height);

      let outCanvas = null;
      try {
        const segmenter = await getMediaPipeSegmenter();
        const result = segmenter.segment(work);
        const masks = result.confidenceMasks || [];
        // Selfie segmenter outputs [backgroundConfidence, personConfidence] or [personConfidence]
        const personMaskObj = masks.length > 1 ? masks[1] : masks[0];
        if (personMaskObj) {
          const conf = personMaskObj.getAsFloat32Array();
          const mw = personMaskObj.width, mh = personMaskObj.height;

          // Upscale float alpha mask smoothly onto full work canvas
          const maskCan = document.createElement("canvas");
          maskCan.width = mw; maskCan.height = mh;
          const mctx = maskCan.getContext("2d");
          const mImg = mctx.createImageData(mw, mh);
          for (let i = 0; i < conf.length; i++) {
            // Smooth S-curve feather around 0.45 threshold to keep crisp hair without halo
            let a = (conf[i] - 0.28) / 0.44;
            a = Math.max(0, Math.min(1, a));
            a = a * a * (3 - 2 * a);
            const p = i * 4;
            mImg.data[p] = 255; mImg.data[p + 1] = 255; mImg.data[p + 2] = 255;
            mImg.data[p + 3] = Math.round(a * 255);
          }
          mctx.putImageData(mImg, 0, 0);

          const scaledMask = document.createElement("canvas");
          scaledMask.width = work.width; scaledMask.height = work.height;
          const smctx = scaledMask.getContext("2d", { willReadFrequently: true });
          smctx.filter = "blur(1.2px)";
          smctx.drawImage(maskCan, 0, 0, work.width, work.height);
          smctx.filter = "none";

          const srcPixels = wctx.getImageData(0, 0, work.width, work.height);
          const alphaPixels = smctx.getImageData(0, 0, work.width, work.height).data;
          const sd = srcPixels.data;

          // Composite foreground person onto pure #FFFFFF studio paper + gentle face brightening (+5%)
          for (let i = 0; i < sd.length; i += 4) {
            const alpha = alphaPixels[i + 3] / 255;
            const r = Math.min(255, sd[i] * 1.05 + 4);
            const g = Math.min(255, sd[i + 1] * 1.04 + 3);
            const b = Math.min(255, sd[i + 2] * 1.03 + 2);
            sd[i] = Math.round(r * alpha + 255 * (1 - alpha));
            sd[i + 1] = Math.round(g * alpha + 255 * (1 - alpha));
            sd[i + 2] = Math.round(b * alpha + 255 * (1 - alpha));
            sd[i + 3] = 255;
          }
          wctx.putImageData(srcPixels, 0, 0);
          outCanvas = work;
          result.close?.();
        }
      } catch (aiErr) {
        console.warn("MediaPipe fallback:", aiErr);
        outCanvas = fallbackWhitenPortraitBackground(srcImg);
      }

      if (outCanvas) {
        const cleanImg = new Image();
        cleanImg.onload = () => {
          setIdPhoto(cleanImg);
          $("id-reset-bg-btn")?.classList.remove("hidden");
          updateIdPhotoPreview();
          showToast("✨ تم تفريغ الخلفية لأبيض نقي وتفتيح الوجه تلقائياً!");
        };
        cleanImg.src = outCanvas.toDataURL("image/png");
      }
    } finally {
      if (btn) { btn.disabled = false; btn.innerHTML = origHtml; }
    }
  }

  // ============================================================================
  // ENGINE 2: WHATSAPP CROOKED ID CARD 4-CORNER HOMOGRAPHY RECTIFIER & A4 SHEET
  // ============================================================================
  const idCardState = {
    frontImg: null,
    backImg: null,
    frontPts: null, // [{x,y} normalized 0..1: TL, TR, BR, BL]
    backPts: null,
    activeSide: "front",
    cleanBg: true,
    scaleMode: "1x", // "1x" (85.6x54mm exact) | "1.35x" (enlarged copy-center clarity)
    draggingIdx: -1
  };

  function defaultCardCorners() {
    return [
      { x: 0.08, y: 0.10 },
      { x: 0.92, y: 0.10 },
      { x: 0.92, y: 0.90 },
      { x: 0.08, y: 0.90 }
    ];
  }

  // Solve 8x8 linear system for exact 3x3 Projective Homography H mapping dst(u,v) -> src(x,y)
  function solveHomography(dstPts, srcPts) {
    const A = [];
    const b = [];
    for (let i = 0; i < 4; i++) {
      const u = dstPts[i].x, v = dstPts[i].y;
      const x = srcPts[i].x, y = srcPts[i].y;
      A.push([u, v, 1, 0, 0, 0, -x * u, -x * v]);
      b.push(x);
      A.push([0, 0, 0, u, v, 1, -y * u, -y * v]);
      b.push(y);
    }
    // Gaussian elimination with partial pivoting
    const n = 8;
    for (let col = 0; col < n; col++) {
      let maxRow = col;
      for (let r = col + 1; r < n; r++) {
        if (Math.abs(A[r][col]) > Math.abs(A[maxRow][col])) maxRow = r;
      }
      [A[col], A[maxRow]] = [A[maxRow], A[col]];
      [b[col], b[maxRow]] = [b[maxRow], b[col]];
      const pivot = A[col][col] || 1e-12;
      for (let c = col; c < n; c++) A[col][c] /= pivot;
      b[col] /= pivot;
      for (let r = 0; r < n; r++) {
        if (r === col) continue;
        const f = A[r][col];
        for (let c = col; c < n; c++) A[r][c] -= f * A[col][c];
        b[r] -= f * b[col];
      }
    }
    return [b[0], b[1], b[2], b[3], b[4], b[5], b[6], b[7], 1];
  }

  function warpCardPerspective(srcImg, normPts, outW, outH, cleanWhiten) {
    const srcCan = document.createElement("canvas");
    const maxS = 1400;
    const sc = Math.min(1, maxS / Math.max(srcImg.width, srcImg.height));
    srcCan.width = Math.round(srcImg.width * sc);
    srcCan.height = Math.round(srcImg.height * sc);
    const sctx = srcCan.getContext("2d", { willReadFrequently: true });
    sctx.drawImage(srcImg, 0, 0, srcCan.width, srcCan.height);
    const sData = sctx.getImageData(0, 0, srcCan.width, srcCan.height);
    const sd = sData.data;
    const sw = srcCan.width, sh = srcCan.height;

    const srcPts = normPts.map((p) => ({ x: p.x * sw, y: p.y * sh }));
    const dstPts = [
      { x: 0, y: 0 },
      { x: outW, y: 0 },
      { x: outW, y: outH },
      { x: 0, y: outH }
    ];
    const H = solveHomography(dstPts, srcPts);

    const outCan = document.createElement("canvas");
    outCan.width = outW; outCan.height = outH;
    const octx = outCan.getContext("2d");
    const oData = octx.createImageData(outW, outH);
    const od = oData.data;

    for (let y = 0; y < outH; y++) {
      for (let x = 0; x < outW; x++) {
        const denom = H[6] * x + H[7] * y + H[8];
        const sx = (H[0] * x + H[1] * y + H[2]) / denom;
        const sy = (H[3] * x + H[4] * y + H[5]) / denom;
        const x0 = Math.floor(sx), y0 = Math.floor(sy);
        const oi = (y * outW + x) * 4;
        if (x0 >= 0 && y0 >= 0 && x0 < sw - 1 && y0 < sh - 1) {
          const fx = sx - x0, fy = sy - y0;
          const i00 = (y0 * sw + x0) * 4;
          const i10 = i00 + 4;
          const i01 = i00 + sw * 4;
          const i11 = i01 + 4;
          for (let ch = 0; ch < 3; ch++) {
            const top = sd[i00 + ch] * (1 - fx) + sd[i10 + ch] * fx;
            const bot = sd[i01 + ch] * (1 - fx) + sd[i11 + ch] * fx;
            let val = top * (1 - fy) + bot * fy;
            if (cleanWhiten) {
              // Gentle studio-scanner contrast stretch + background paper brightening
              val = (val - 28) * 1.24 + 18;
            }
            od[oi + ch] = Math.max(0, Math.min(255, Math.round(val)));
          }
          od[oi + 3] = 255;
        } else {
          od[oi] = 255; od[oi + 1] = 255; od[oi + 2] = 255; od[oi + 3] = 255;
        }
      }
    }
    octx.putImageData(oData, 0, 0);
    return outCan;
  }

  function drawIdCardCropEditor() {
    const can = $("idcard-crop-canvas");
    if (!can) return;
    const img = idCardState.activeSide === "back" ? idCardState.backImg : idCardState.frontImg;
    const pts = idCardState.activeSide === "back" ? idCardState.backPts : idCardState.frontPts;
    const ctx = can.getContext("2d");
    const W = 540, H = 340;
    can.width = W; can.height = H;
    ctx.fillStyle = "#0F172A";
    ctx.fillRect(0, 0, W, H);

    if (!img || !pts) {
      ctx.fillStyle = "#94A3B8";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.font = "700 16px 'Cairo', sans-serif";
      ctx.fillText(idCardState.activeSide === "back" ? "ارفع صورة ضهر البطاقة لضبط الزوايا" : "ارفع صورة وش البطاقة من واتساب لضبط الزوايا", W / 2, H / 2);
      return;
    }

    // Fit image inside editor canvas cleanly
    const ar = img.width / img.height;
    let dw = W - 24, dh = dw / ar;
    if (dh > H - 24) { dh = H - 24; dw = dh * ar; }
    const ox = (W - dw) / 2, oy = (H - dh) / 2;
    can._imgBox = { ox, oy, dw, dh };

    ctx.drawImage(img, ox, oy, dw, dh);
    // Dim outside polygon
    ctx.fillStyle = "rgba(0,0,0,0.36)";
    ctx.fillRect(ox, oy, dw, dh);

    const screenPts = pts.map((p) => ({ x: ox + p.x * dw, y: oy + p.y * dh }));
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(screenPts[0].x, screenPts[0].y);
    for (let i = 1; i < 4; i++) ctx.lineTo(screenPts[i].x, screenPts[i].y);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(img, ox, oy, dw, dh);
    ctx.restore();

    // Draw crisp gold quad outline + 4 touch-friendly handles
    ctx.strokeStyle = "#F5D076"; ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(screenPts[0].x, screenPts[0].y);
    for (let i = 1; i < 4; i++) ctx.lineTo(screenPts[i].x, screenPts[i].y);
    ctx.closePath(); ctx.stroke();

    screenPts.forEach((pt, idx) => {
      ctx.fillStyle = "#F5D076";
      ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0F172A";
      ctx.font = "800 11px 'Cairo', sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(String(idx + 1), pt.x, pt.y + 0.5);
    });
  }

  function renderWhatsAppIdA4Sheet(targetCanvas, fullRes = false) {
    const W = fullRes ? 2480 : 560;
    const H = fullRes ? 3508 : 792;
    targetCanvas.width = W; targetCanvas.height = H;
    const ctx = targetCanvas.getContext("2d");
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, W, H);

    const pxPerMm = W / 210;
    const mult = idCardState.scaleMode === "1.35x" ? 1.35 : 1.0;
    const cardW = Math.round(85.6 * mult * pxPerMm);
    const cardH = Math.round(54.0 * mult * pxPerMm);
    const x = Math.round((W - cardW) / 2);
    const yFront = Math.round(42 * pxPerMm);
    const yBack = Math.round(yFront + cardH + 22 * pxPerMm);

    const drawCardSlot = (img, pts, yPos, label) => {
      if (img && pts) {
        const warped = warpCardPerspective(img, pts, fullRes ? cardW : Math.min(cardW, 460), fullRes ? cardH : Math.min(cardH, 290), idCardState.cleanBg);
        ctx.drawImage(warped, x, yPos, cardW, cardH);
        ctx.strokeStyle = "#CBD5E1"; ctx.lineWidth = Math.max(1, 0.3 * pxPerMm);
        ctx.strokeRect(x, yPos, cardW, cardH);
        drawCropMarks(ctx, x, yPos, cardW, cardH, 3.5 * pxPerMm, 1.2 * pxPerMm, Math.max(0.8, 0.25 * pxPerMm));
      } else {
        ctx.save();
        ctx.strokeStyle = "#94A3B8"; ctx.lineWidth = Math.max(1.2, 0.4 * pxPerMm); ctx.setLineDash([6 * pxPerMm * 0.4, 4 * pxPerMm * 0.4]);
        ctx.strokeRect(x, yPos, cardW, cardH);
        ctx.fillStyle = "#64748B"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.font = `700 ${Math.round(4.6 * pxPerMm)}px 'Cairo', sans-serif`;
        ctx.fillText(label, W / 2, yPos + cardH / 2);
        ctx.restore();
      }
    };

    drawCardSlot(idCardState.frontImg, idCardState.frontPts, yFront, "الوجه الأمامي للبطاقة (85.6×54mm)");
    drawCardSlot(idCardState.backImg, idCardState.backPts, yBack, "الوجه الخلفي للبطاقة (85.6×54mm)");

    ctx.save();
    ctx.fillStyle = "#64748B"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = `700 ${Math.round(3.1 * pxPerMm)}px 'Cairo', sans-serif`;
    ctx.fillText(`A4 • ${(85.6 * mult).toFixed(1)}×${(54 * mult).toFixed(1)}mm • 300 DPI`, W / 2, H - 8 * pxPerMm);
    ctx.restore();
  }

  function initWhatsAppIdCardTool() {
    const loadSide = (inputId, side) => {
      $(inputId)?.addEventListener("change", (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          const img = new Image();
          img.onload = () => {
            if (side === "front") {
              idCardState.frontImg = img;
              idCardState.frontPts = defaultCardCorners();
              idCardState.activeSide = "front";
            } else {
              idCardState.backImg = img;
              idCardState.backPts = defaultCardCorners();
              idCardState.activeSide = "back";
            }
            document.querySelectorAll("#idcard-side-pills .mini-pill").forEach((b) => b.classList.toggle("active", b.dataset.idside === idCardState.activeSide));
            drawIdCardCropEditor();
            renderWhatsAppIdA4Sheet($("idcard-a4-preview"), false);
            showToast(`✅ تم رفع ${side === "front" ? "وجه" : "ضهر"} البطاقة — اسحب الـ 4 نقط الذهبية على زوايا البطاقة!`);
          };
          img.src = r.result;
        };
        r.readAsDataURL(f);
        e.target.value = "";
      });
    };
    loadSide("idcard-front-input", "front");
    loadSide("idcard-back-input", "back");

    $("idcard-side-pills")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-idside]");
      if (!btn) return;
      idCardState.activeSide = btn.dataset.idside;
      document.querySelectorAll("#idcard-side-pills .mini-pill").forEach((b) => b.classList.toggle("active", b === btn));
      drawIdCardCropEditor();
    });

    $("idcard-clean-toggle")?.addEventListener("change", (e) => {
      idCardState.cleanBg = e.target.checked;
      renderWhatsAppIdA4Sheet($("idcard-a4-preview"), false);
    });
    $("idcard-scale-mode")?.addEventListener("change", (e) => {
      idCardState.scaleMode = e.target.value;
      renderWhatsAppIdA4Sheet($("idcard-a4-preview"), false);
    });

    // Interactive Mouse + Touch Dragging of 4 Corner Handles
    const cropCan = $("idcard-crop-canvas");
    if (cropCan) {
      const getEventPos = (e) => {
        const rect = cropCan.getBoundingClientRect();
        return {
          x: (e.clientX - rect.left) * (cropCan.width / rect.width),
          y: (e.clientY - rect.top) * (cropCan.height / rect.height)
        };
      };
      cropCan.addEventListener("pointerdown", (e) => {
        const pts = idCardState.activeSide === "back" ? idCardState.backPts : idCardState.frontPts;
        const box = cropCan._imgBox;
        if (!pts || !box) return;
        const pos = getEventPos(e);
        let best = -1, bestD = 32;
        pts.forEach((p, idx) => {
          const sx = box.ox + p.x * box.dw, sy = box.oy + p.y * box.dh;
          const d = Math.hypot(pos.x - sx, pos.y - sy);
          if (d < bestD) { bestD = d; best = idx; }
        });
        if (best >= 0) {
          idCardState.draggingIdx = best;
          cropCan.setPointerCapture?.(e.pointerId);
        }
      });
      cropCan.addEventListener("pointermove", (e) => {
        if (idCardState.draggingIdx < 0) return;
        const pts = idCardState.activeSide === "back" ? idCardState.backPts : idCardState.frontPts;
        const box = cropCan._imgBox;
        if (!pts || !box) return;
        const pos = getEventPos(e);
        pts[idCardState.draggingIdx] = {
          x: Math.max(0.01, Math.min(0.99, (pos.x - box.ox) / box.dw)),
          y: Math.max(0.01, Math.min(0.99, (pos.y - box.oy) / box.dh))
        };
        drawIdCardCropEditor();
      });
      const finishDrag = () => {
        if (idCardState.draggingIdx >= 0) {
          idCardState.draggingIdx = -1;
          renderWhatsAppIdA4Sheet($("idcard-a4-preview"), false);
        }
      };
      cropCan.addEventListener("pointerup", finishDrag);
      cropCan.addEventListener("pointercancel", finishDrag);
    }

    $("idcard-export-pdf-btn")?.addEventListener("click", () => {
      if (!requirePrintProPlan("idcard_wa_pdf")) return;
      if (!idCardState.frontImg && !idCardState.backImg) { showToast("⚠️ ارفع صورة وش أو ضهر البطاقة أولاً."); return; }
      showToast("⏳ جاري تصدير ورقة A4 للبطاقة بدقة 300 DPI...");
      setTimeout(() => {
        const off = document.createElement("canvas");
        renderWhatsAppIdA4Sheet(off, true);
        const pdfBlob = buildMultiPagePdfBlob([{ jpegBytes: dataUrlToUint8Array(off.toDataURL("image/jpeg", 0.95)), imgW: off.width, imgH: off.height, wMm: 210, hMm: 297 }]);
        const url = URL.createObjectURL(pdfBlob);
        const a = document.createElement("a");
        a.href = url; a.download = "bushra-id-card-A4-front-back.pdf"; a.click();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
        showToast("🪪 تم تصدير البطاقة وش وضهر على ورقة A4 جاهزة للطباعة!");
      }, 40);
    });

    $("idcard-export-png-btn")?.addEventListener("click", () => {
      if (!requirePrintProPlan("idcard_wa_png")) return;
      if (!idCardState.frontImg && !idCardState.backImg) { showToast("⚠️ ارفع صورة وش أو ضهر البطاقة أولاً."); return; }
      const off = document.createElement("canvas");
      renderWhatsAppIdA4Sheet(off, true);
      const a = document.createElement("a");
      a.download = "bushra-id-card-A4-300dpi.png";
      a.href = off.toDataURL("image/png", 1.0);
      a.click();
      showToast("✅ تم تحميل صورة ورقة البطاقة A4 بدقة 300 DPI!");
    });

    drawIdCardCropEditor();
    if ($("idcard-a4-preview")) renderWhatsAppIdA4Sheet($("idcard-a4-preview"), false);
  }

  // ============================================================================
  // ENGINE 3: INK-SAVER CAMSCANNER PRO (BRADLEY-ROTH INTEGRAL-IMAGE ADAPTIVE THRESHOLDING)
  // Turns dark/shadowed phone photos of notes into spotless pure-white printable pages!
  // ============================================================================
  const inkState = {
    images: [],
    mode: "bw",      // "bw" | "gray" | "magic"
    strength: 14     // adaptive threshold offset % (5..30)
  };

  function processDocumentCleanCanvas(srcImg, mode = "bw", strength = 14, maxDim = 2200) {
    const sc = Math.min(1, maxDim / Math.max(srcImg.width, srcImg.height));
    const W = Math.max(16, Math.round(srcImg.width * sc));
    const H = Math.max(16, Math.round(srcImg.height * sc));
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(srcImg, 0, 0, W, H);

    const imgData = ctx.getImageData(0, 0, W, H);
    const d = imgData.data;
    const gray = new Uint8Array(W * H);
    const integral = new Float64Array((W + 1) * (H + 1));

    // Step 1: Grayscale luminance + O(W*H) 2D Integral Image (Summed-Area Table)
    for (let y = 0; y < H; y++) {
      let rowSum = 0;
      const rowOff = (y + 1) * (W + 1);
      const prevOff = y * (W + 1);
      for (let x = 0; x < W; x++) {
        const idx = y * W + x;
        const p = idx * 4;
        const lum = (d[p] * 77 + d[p + 1] * 150 + d[p + 2] * 29) >> 8;
        gray[idx] = lum;
        rowSum += lum;
        integral[rowOff + x + 1] = integral[prevOff + x + 1] + rowSum;
      }
    }

    // Step 2: Bradley-Roth Local Adaptive Mean Thresholding (eliminates uneven shadows!)
    const sHalf = Math.max(8, Math.round(Math.min(W, H) / 18));
    const tFactor = (100 - strength) / 100;

    for (let y = 0; y < H; y++) {
      const y1 = Math.max(0, y - sHalf);
      const y2 = Math.min(H - 1, y + sHalf);
      const r1 = y1 * (W + 1);
      const r2 = (y2 + 1) * (W + 1);
      for (let x = 0; x < W; x++) {
        const x1 = Math.max(0, x - sHalf);
        const x2 = Math.min(W - 1, x + sHalf);
        const area = (x2 - x1 + 1) * (y2 - y1 + 1);
        const sum = integral[r2 + x2 + 1] - integral[r1 + x2 + 1] - integral[r2 + x1] + integral[r1 + x1];
        const localMean = sum / area;
        const idx = y * W + x;
        const p = idx * 4;
        const gVal = gray[idx];

        if (mode === "bw") {
          const isInk = gVal < localMean * tFactor;
          const out = isInk ? 0 : 255;
          d[p] = out; d[p + 1] = out; d[p + 2] = out;
        } else if (mode === "gray") {
          // Whiten background smoothly to 255 while keeping anti-aliased crisp text
          const norm = Math.min(255, (gVal / Math.max(20, localMean)) * 255);
          const stretched = norm > (255 * tFactor) ? 255 : Math.max(0, Math.round((norm - 40) * 1.35));
          d[p] = stretched; d[p + 1] = stretched; d[p + 2] = stretched;
        } else {
          // Magic Color: divide out shadow illumination per channel so paper becomes pure white while colors pop!
          const gain = 255 / Math.max(28, localMean);
          const isPaper = gVal >= localMean * (tFactor + 0.03) && (Math.max(d[p], d[p + 1], d[p + 2]) - Math.min(d[p], d[p + 1], d[p + 2])) < 26;
          if (isPaper) {
            d[p] = 255; d[p + 1] = 255; d[p + 2] = 255;
          } else {
            d[p] = Math.min(255, Math.round(d[p] * gain));
            d[p + 1] = Math.min(255, Math.round(d[p + 1] * gain));
            d[p + 2] = Math.min(255, Math.round(d[p + 2] * gain));
          }
        }
        d[p + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
    return c;
  }

  function updateInkSaverPreview() {
    const can = $("inksaver-preview-canvas");
    if (!can) return;
    const ctx = can.getContext("2d");
    if (!inkState.images.length) {
      can.width = 560; can.height = 320;
      ctx.fillStyle = "#0F172A"; ctx.fillRect(0, 0, 560, 320);
      ctx.fillStyle = "#94A3B8"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.font = "700 16px 'Cairo', sans-serif";
      ctx.fillText("ارفع صورة ملزمة أو ورق متصور بالموبايل للمعاينة الفورية", 280, 160);
      return;
    }
    const cleaned = processDocumentCleanCanvas(inkState.images[0], inkState.mode, inkState.strength, 760);
    can.width = cleaned.width; can.height = cleaned.height;
    ctx.drawImage(cleaned, 0, 0);
    if ($("summary-inksaver")) $("summary-inksaver").textContent = `${inkState.images.length} صفحة`;
    if ($("inksaver-status")) $("inksaver-status").textContent = `جاهز: ${inkState.images.length} صفحة منظّفة وجاهزة للطباعة`;
  }

  function initInkSaverTool() {
    $("inksaver-files-input")?.addEventListener("change", (e) => {
      const files = Array.from(e.target.files || []).slice(0, 20);
      if (!files.length) return;
      inkState.images = [];
      let loaded = 0;
      files.forEach((f, idx) => {
        const r = new FileReader();
        r.onload = () => {
          const img = new Image();
          img.onload = () => {
            inkState.images[idx] = img;
            loaded++;
            if (loaded === files.length) {
              inkState.images = inkState.images.filter(Boolean);
              updateInkSaverPreview();
              showToast(`📄 تم تنظيف وتبييض ${inkState.images.length} صفحة بنجاح!`);
            }
          };
          img.src = r.result;
        };
        r.readAsDataURL(f);
      });
      e.target.value = "";
    });

    $("inksaver-mode")?.addEventListener("change", (e) => { inkState.mode = e.target.value; updateInkSaverPreview(); });
    $("inksaver-strength")?.addEventListener("input", (e) => { inkState.strength = Number(e.target.value); updateInkSaverPreview(); });

    $("inksaver-export-pdf-btn")?.addEventListener("click", async () => {
      if (!requirePrintProPlan("inksaver_pdf")) return;
      if (!inkState.images.length) { showToast("⚠️ ارفع صور الملازم أو الورق أولاً."); return; }
      showToast(`⏳ جاري تحويل ${inkState.images.length} صفحة منظّفة إلى ملف PDF A4...`);
      const pages = [];
      for (let i = 0; i < inkState.images.length; i++) {
        await new Promise((r) => setTimeout(r, 15));
        const clean = processDocumentCleanCanvas(inkState.images[i], inkState.mode, inkState.strength, 2200);
        // Fit cleanly on A4 Portrait (210x297mm) with tiny 6mm printer margin
        const a4 = document.createElement("canvas");
        const isLand = clean.width > clean.height * 1.15;
        a4.width = isLand ? 2480 : 1754;
        a4.height = isLand ? 1754 : 2480;
        const actx = a4.getContext("2d");
        actx.fillStyle = "#FFFFFF"; actx.fillRect(0, 0, a4.width, a4.height);
        const pad = 42;
        const sc = Math.min((a4.width - pad * 2) / clean.width, (a4.height - pad * 2) / clean.height);
        const dw = clean.width * sc, dh = clean.height * sc;
        actx.drawImage(clean, (a4.width - dw) / 2, (a4.height - dh) / 2, dw, dh);
        pages.push({
          jpegBytes: dataUrlToUint8Array(a4.toDataURL("image/jpeg", 0.90)),
          imgW: a4.width, imgH: a4.height,
          wMm: isLand ? 297 : 210, hMm: isLand ? 210 : 297
        });
      }
      const pdfBlob = buildMultiPagePdfBlob(pages);
      const url = URL.createObjectURL(pdfBlob);
      const a = document.createElement("a");
      a.href = url; a.download = `bushra-clean-scan-${pages.length}pages-A4.pdf`; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      showToast(`✅ تم تصدير ${pages.length} صفحة بيضاء ناصعة بوضع توفير الحبر!`);
    });

    $("inksaver-export-png-btn")?.addEventListener("click", () => {
      if (!requirePrintProPlan("inksaver_png")) return;
      if (!inkState.images.length) { showToast("⚠️ ارفع صورة الورقة أولاً."); return; }
      const clean = processDocumentCleanCanvas(inkState.images[0], inkState.mode, inkState.strength, 2400);
      const a = document.createElement("a");
      a.download = "bushra-clean-scan-page1.png";
      a.href = clean.toDataURL("image/png", 1.0);
      a.click();
      showToast("✅ تم تحميل الصفحة المنظّفة بأعلى جودة!");
    });

    updateInkSaverPreview();
  }

  // ============================================================================
  // ENGINE 4: LOSSLESS VECTOR PDF BOOKLET IMPOSITION (pdf-lib, RTL ARABIC + LTR)
  // ============================================================================
  let pdfLibLoadPromise = null;
  function loadPdfLib() {
    if (window.PDFLib) return Promise.resolve(window.PDFLib);
    if (pdfLibLoadPromise) return pdfLibLoadPromise;
    pdfLibLoadPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js";
      s.onload = () => resolve(window.PDFLib);
      s.onerror = () => reject(new Error("تعذر تحميل مكتبة PDF"));
      document.head.appendChild(s);
    });
    return pdfLibLoadPromise;
  }

  const bookletState = {
    pdfBytes: null,
    fileName: "",
    pageCount: 0
  };

  function computeBookletPairs(totalPages, rtl = true) {
    const M = Math.max(4, Math.ceil(totalPages / 4) * 4);
    const numSheets = M / 4;
    const sides = []; // each side: { sheetNum, isFront, leftPage (1-based or null), rightPage (1-based or null) }
    for (let i = 0; i < numSheets; i++) {
      const p1 = 2 * i + 1;
      const p2 = 2 * i + 2;
      const pBack1 = M - 2 * i;
      const pBack2 = M - 2 * i - 1;
      const valid = (n) => (n <= totalPages ? n : null);

      if (rtl) {
        // Arabic RTL (Spine on RIGHT): Front = [Left: p1, Right: M-2i] | Back = [Left: M-2i-1, Right: p2]
        sides.push({ sheetNum: i + 1, isFront: true,  left: valid(p1), right: valid(pBack1) });
        sides.push({ sheetNum: i + 1, isFront: false, left: valid(pBack2), right: valid(p2) });
      } else {
        // English LTR (Spine on LEFT): Front = [Left: M-2i, Right: p1] | Back = [Left: p2, Right: M-2i-1]
        sides.push({ sheetNum: i + 1, isFront: true,  left: valid(pBack1), right: valid(p1) });
        sides.push({ sheetNum: i + 1, isFront: false, left: valid(p2), right: valid(pBack2) });
      }
    }
    return { paddedTotal: M, numSheets, sides };
  }

  function updateBookletSummaryUi() {
    const infoEl = $("booklet-info-box");
    if (!infoEl) return;
    if (!bookletState.pageCount) {
      infoEl.textContent = "ارفع أي ملف PDF عادي (ملزمة، مذكرة، كتيب) وهنرتب صفحاته تلقائياً للتدبيس من النص (وش وضهر).";
      return;
    }
    const isRtl = ($("booklet-dir")?.value || "rtl") === "rtl";
    const plan = computeBookletPairs(bookletState.pageCount, isRtl);
    const sample1 = plan.sides[0];
    const sample2 = plan.sides[1];
    const fmt = (n) => (n ? `ص${n}` : "فارغة");
    infoEl.innerHTML =
      `ملفك: <b>${escHtml(bookletState.fileName)}</b> (${bookletState.pageCount} صفحة) ← سيتم طباعته على <b>${plan.numSheets} ورقة وش وضهر</b> (${plan.sides.length} أوجه).<br>` +
      `<small>مثال ترتيب الورقة 1: الوش [${fmt(sample1.right)} يمين | ${fmt(sample1.left)} يسار] • الضهر [${fmt(sample2.right)} يمين | ${fmt(sample2.left)} يسار]</small>`;
    if ($("summary-booklet")) $("summary-booklet").textContent = `${plan.numSheets} ورقة`;
  }

  function initBookletTool() {
    $("booklet-pdf-input")?.addEventListener("change", async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      try {
        showToast("⏳ جاري قراءة صفحات ملف الـ PDF...");
        const PDFLib = await loadPdfLib();
        const ab = await f.arrayBuffer();
        const doc = await PDFLib.PDFDocument.load(ab, { ignoreEncryption: true });
        bookletState.pdfBytes = new Uint8Array(ab);
        bookletState.fileName = f.name;
        bookletState.pageCount = doc.getPageCount();
        updateBookletSummaryUi();
        showToast(`📖 تم تحميل الملف (${bookletState.pageCount} صفحة) بنجاح — جاهز لترتيب الملزمة!`);
      } catch (err) {
        console.error(err);
        showToast("❌ تعذر قراءة ملف PDF — تأكد إنه غير محمي بكلمة سر.");
      }
      e.target.value = "";
    });

    $("booklet-dir")?.addEventListener("change", updateBookletSummaryUi);

    $("booklet-build-btn")?.addEventListener("click", async () => {
      if (!requirePrintProPlan("booklet_pdf")) return;
      if (!bookletState.pdfBytes) { showToast("⚠️ ارفع ملف PDF أولاً."); return; }
      const btn = $("booklet-build-btn");
      btn.disabled = true;
      showToast("⏳ جاري ترتيب صفحات الملزمة بجودة فيكتور أصلية (Lossless Vector PDF)...");

      try {
        const PDFLib = await loadPdfLib();
        const { PDFDocument, rgb } = PDFLib;
        const srcDoc = await PDFDocument.load(bookletState.pdfBytes, { ignoreEncryption: true });
        const isRtl = ($("booklet-dir")?.value || "rtl") === "rtl";
        const isA3 = ($("booklet-paper")?.value || "A4") === "A3";
        const foldLine = Boolean($("booklet-fold-line")?.checked);
        const sheetW = isA3 ? 1190.55 : 841.89; // Landscape A3 or A4 in points
        const sheetH = isA3 ? 841.89 : 595.28;
        const halfW = sheetW / 2;

        const plan = computeBookletPairs(srcDoc.getPageCount(), isRtl);
        const outDoc = await PDFDocument.create();

        // Embed all donor pages once (100% lossless vector!)
        const allIndices = Array.from({ length: srcDoc.getPageCount() }, (_, i) => i);
        const embeddedPages = await outDoc.embedPdf(srcDoc, allIndices);

        const drawHalf = (targetPage, pageNum1Based, xOffset) => {
          if (!pageNum1Based) return;
          const emb = embeddedPages[pageNum1Based - 1];
          if (!emb) return;
          const pad = 10;
          const sc = Math.min((halfW - pad * 2) / emb.width, (sheetH - pad * 2) / emb.height);
          const dw = emb.width * sc;
          const dh = emb.height * sc;
          targetPage.drawPage(emb, {
            x: xOffset + (halfW - dw) / 2,
            y: (sheetH - dh) / 2,
            width: dw,
            height: dh
          });
        };

        plan.sides.forEach((side) => {
          const pg = outDoc.addPage([sheetW, sheetH]);
          drawHalf(pg, side.left, 0);
          drawHalf(pg, side.right, halfW);
          if (foldLine) {
            pg.drawLine({
              start: { x: halfW, y: 12 },
              end: { x: halfW, y: sheetH - 12 },
              thickness: 0.4,
              color: rgb(0.75, 0.75, 0.75),
              dashArray: [4, 4]
            });
          }
        });

        const outBytes = await outDoc.save();
        const blob = new Blob([outBytes], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        const cleanBase = bookletState.fileName.replace(/\.pdf$/i, "");
        const a = document.createElement("a");
        a.href = url;
        a.download = `${cleanBase}-BOOKLET-${isRtl ? "RTL" : "LTR"}-${isA3 ? "A3" : "A4"}.pdf`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 6000);
        showToast(`📖 تم تجهيز الملزمة (${plan.numSheets} ورقة وش وضهر — اطبع Flip on Short Edge ودبّس من النص)!`);
      } catch (err) {
        console.error(err);
        showToast("❌ حدث خطأ أثناء تجهيز الملزمة.");
      } finally {
        btn.disabled = false;
      }
    });
  }

  // ============================================================================
  // ENGINE 5: GIANT POSTER TILING ON A4 / A3 (2x2 / 2x3 / 3x3 / 4x4 + 10mm GLUE OVERLAP)
  // ============================================================================
  const tileState = {
    sourceMode: "studio", // "studio" | "upload"
    uploadedImg: null,
    grid: "2x2",
    paper: "A4",
    overlapMm: 10
  };

  function getPosterSourceCanvas() {
    if (tileState.sourceMode === "upload" && tileState.uploadedImg) {
      const c = document.createElement("canvas");
      c.width = tileState.uploadedImg.width;
      c.height = tileState.uploadedImg.height;
      c.getContext("2d").drawImage(tileState.uploadedImg, 0, 0);
      return c;
    }
    const c = document.createElement("canvas");
    renderCurrentDesignToCanvas(c);
    return c;
  }

  function updatePosterTilePreview() {
    const prev = $("poster-tile-preview");
    if (!prev) return;
    const [cols, rows] = tileState.grid.split("x").map(Number);
    const paperW = tileState.paper === "A3" ? 297 : 210;
    const paperH = tileState.paper === "A3" ? 420 : 297;
    const netW = paperW - tileState.overlapMm * 2;
    const netH = paperH - tileState.overlapMm * 2;
    const totalCmW = ((cols * netW) / 10).toFixed(0);
    const totalCmH = ((rows * netH) / 10).toFixed(0);

    if ($("poster-tile-summary")) {
      $("poster-tile-summary").textContent = `النتيجة: ${cols * rows} ورقة ${tileState.paper} ← بوستر عملاق بمقاس تقريبي ${totalCmW}×${totalCmH} سم (بهامش لزق ${tileState.overlapMm}mm)`;
    }
    if ($("summary-poster")) $("summary-poster").textContent = `${cols * rows} ورقات`;

    const src = tileState.sourceMode === "upload" && tileState.uploadedImg
      ? tileState.uploadedImg
      : $("invite-canvas");
    if (!src) return;

    const totalAspect = (cols * netW) / (rows * netH);
    const pw = 520, ph = Math.min(460, Math.round(pw / totalAspect));
    prev.width = pw; prev.height = ph;
    const ctx = prev.getContext("2d");
    ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, pw, ph);

    // Draw cover image across the full giant poster grid
    const srcAr = src.width / src.height;
    let dw = pw, dh = pw / srcAr;
    if (dh < ph) { dh = ph; dw = ph * srcAr; }
    ctx.drawImage(src, (pw - dw) / 2, (ph - dh) / 2, dw, dh);

    // Overlay clear dashed tile cut lines + tile numbers
    const cw = pw / cols, ch = ph / rows;
    ctx.strokeStyle = "#F5D076"; ctx.lineWidth = 2.5; ctx.setLineDash([7, 5]);
    for (let c = 1; c < cols; c++) { ctx.beginPath(); ctx.moveTo(c * cw, 0); ctx.lineTo(c * cw, ph); ctx.stroke(); }
    for (let r = 1; r < rows; r++) { ctx.beginPath(); ctx.moveTo(0, r * ch); ctx.lineTo(pw, r * ch); ctx.stroke(); }
    ctx.setLineDash([]);

    let n = 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx.fillStyle = "rgba(15, 23, 42, 0.78)";
        ctx.beginPath(); ctx.roundRect(c * cw + cw / 2 - 26, r * ch + ch / 2 - 14, 52, 28, 8); ctx.fill();
        ctx.fillStyle = "#FDE68A"; ctx.font = "800 13px 'Cairo', sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(`ورقة ${n++}`, c * cw + cw / 2, r * ch + ch / 2 + 1);
      }
    }
  }

  function initPosterTilingTool() {
    $("poster-source-mode")?.addEventListener("change", (e) => {
      tileState.sourceMode = e.target.value;
      $("poster-upload-row")?.classList.toggle("hidden", tileState.sourceMode !== "upload");
      updatePosterTilePreview();
    });

    $("poster-file-input")?.addEventListener("change", (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        const img = new Image();
        img.onload = () => {
          tileState.uploadedImg = img;
          tileState.sourceMode = "upload";
          if ($("poster-source-mode")) $("poster-source-mode").value = "upload";
          updatePosterTilePreview();
          showToast("🧩 تم تحميل صورة البوستر وتجهيز خريطة التقسيم!");
        };
        img.src = r.result;
      };
      r.readAsDataURL(f);
      e.target.value = "";
    });

    $("poster-grid-select")?.addEventListener("change", (e) => { tileState.grid = e.target.value; updatePosterTilePreview(); });
    $("poster-paper-select")?.addEventListener("change", (e) => { tileState.paper = e.target.value; updatePosterTilePreview(); });

    $("poster-export-pdf-btn")?.addEventListener("click", async () => {
      if (!requirePrintProPlan("poster_tile_pdf")) return;
      const [cols, rows] = tileState.grid.split("x").map(Number);
      const paperW = tileState.paper === "A3" ? 297 : 210;
      const paperH = tileState.paper === "A3" ? 420 : 297;
      const ovMm = tileState.overlapMm;
      const netW = paperW - ovMm * 2;
      const netH = paperH - ovMm * 2;
      showToast(`⏳ جاري تقسيم البوستر على ${cols * rows} ورقة ${tileState.paper} بهوامش لزق 10mm...`);

      const srcCan = getPosterSourceCanvas();
      // Compute cover crop inside srcCan matching the giant total poster aspect ratio
      const giantW = cols * netW, giantH = rows * netH;
      const giantAr = giantW / giantH;
      const srcAr = srcCan.width / srcCan.height;
      let cropW = srcCan.width, cropH = srcCan.height, cropX = 0, cropY = 0;
      if (srcAr > giantAr) {
        cropW = srcCan.height * giantAr;
        cropX = (srcCan.width - cropW) / 2;
      } else {
        cropH = srcCan.width / giantAr;
        cropY = (srcCan.height - cropH) / 2;
      }

      const pageWpx = tileState.paper === "A3" ? 2480 : 1984; // ~240 DPI crisp & memory-safe for up to 16 pages!
      const pageHpx = Math.round(pageWpx * (paperH / paperW));
      const pxPerMm = pageWpx / paperW;
      const ovPx = Math.round(ovMm * pxPerMm);
      const netWpx = pageWpx - ovPx * 2;
      const netHpx = pageHpx - ovPx * 2;

      const tileCanvas = document.createElement("canvas");
      tileCanvas.width = pageWpx; tileCanvas.height = pageHpx;
      const tctx = tileCanvas.getContext("2d");

      const pages = [];
      let tileNum = 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          await new Promise((res) => setTimeout(res, 14));
          tctx.fillStyle = "#FFFFFF";
          tctx.fillRect(0, 0, pageWpx, pageHpx);

          // Draw exact slice of the source image into the printable area (excluding 10mm glue margins)
          const sx = cropX + (c / cols) * cropW;
          const sy = cropY + (r / rows) * cropH;
          const sw = cropW / cols;
          const sh = cropH / rows;
          tctx.drawImage(srcCan, sx, sy, sw, sh, ovPx, ovPx, netWpx, netHpx);

          // Crisp dashed glue/cut alignment box around the exact printable edge
          tctx.save();
          tctx.strokeStyle = "#94A3B8"; tctx.lineWidth = Math.max(1.5, 0.35 * pxPerMm);
          tctx.setLineDash([4 * pxPerMm, 3 * pxPerMm]);
          tctx.strokeRect(ovPx, ovPx, netWpx, netHpx);
          tctx.setLineDash([]);
          drawCropMarks(tctx, ovPx, ovPx, netWpx, netHpx, 4.5 * pxPerMm, 1.2 * pxPerMm, Math.max(1.5, 0.3 * pxPerMm));

          // Helpful Arabic assembly instructions right inside the bottom 10mm glue overlap margin!
          tctx.fillStyle = "#475569";
          tctx.textAlign = "center"; tctx.textBaseline = "middle";
          tctx.font = `700 ${Math.round(3.4 * pxPerMm)}px 'Cairo', sans-serif`;
          tctx.fillText(
            `صف ${r + 1} — عمود ${c + 1}  •  ورقة ${tileNum} من ${cols * rows}  •  هامش لزق ${ovMm}mm  (بُشرى Poster Tiling)`,
            pageWpx / 2, pageHpx - ovPx / 2
          );
          tctx.restore();

          pages.push({
            jpegBytes: dataUrlToUint8Array(tileCanvas.toDataURL("image/jpeg", 0.92)),
            imgW: pageWpx, imgH: pageHpx, wMm: paperW, hMm: paperH
          });
          tileNum++;
        }
      }

      const pdfBlob = buildMultiPagePdfBlob(pages);
      const url = URL.createObjectURL(pdfBlob);
      const a = document.createElement("a");
      a.href = url; a.download = `bushra-poster-${tileState.grid}-${tileState.paper}-${cols * rows}sheets.pdf`; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 6000);
      showToast(`🧩 تم تصدير البوستر مقسّماً على ${cols * rows} ورقة ${tileState.paper} بهوامش اللزق والترقيم!`);
    });

    // Refresh poster preview whenever drawer opens
    $("drawer-poster-tile")?.querySelector(".drawer-trigger")?.addEventListener("click", () => {
      setTimeout(updatePosterTilePreview, 50);
    });
  }

  // Wire AI White Background Buttons inside Drawer 2 (4x6 ID Photo Studio)
  function initIdPhotoAiButtons() {
    $("id-ai-whitebg-btn")?.addEventListener("click", runAiWhiteBgForIdPhoto);
    $("id-reset-bg-btn")?.addEventListener("click", () => {
      const orig = getIdPhotoOrig();
      if (orig) {
        setIdPhoto(orig);
        $("id-reset-bg-btn")?.classList.add("hidden");
        updateIdPhotoPreview();
        showToast("تم الرجوع للصورة الأصلية.");
      }
    });
  }

  // Boot all Print-Shop & Copy-Center Daily Tools Pro!
  initIdPhotoAiButtons();
  initWhatsAppIdCardTool();
  initInkSaverTool();
  initBookletTool();
  initPosterTilingTool();
})();
