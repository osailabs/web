/**
 * OSAI Labs - Full-Bleed Smooth Bezier 3D Wireframe Footer Background (v12)
 * - Full-bleed edge-to-edge mesh (extends well past both viewport sides at every depth, zero trapezoid side edges)
 * - Soft top horizon fade into void background (zero visible outer boundary or box outline)
 * - C1-smooth quadratic Bezier splines, batched stroke passes, offscreen cached glow, 30fps cap, low CPU
 */
(function () {
  "use strict";

  var footer = document.querySelector(".site-footer");
  if (!footer) return;

  var canvas = document.createElement("canvas");
  canvas.className = "footer-grid-canvas";
  canvas.setAttribute("aria-hidden", "true");
  footer.insertBefore(canvas, footer.firstChild);

  var ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  var reducedMotion = false;
  try {
    reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) {}

  var FRAME_MS = 1000 / 30;
  var speedScale = reducedMotion ? 0.38 : 1.0;
  var width = 0, height = 0, dpr = 1;
  var elapsed = 0;
  var lastWallMs = 0;
  var lastDrawMs = 0;
  var rafId = 0;
  var isVisible = false;
  var isTabVisible = !document.hidden;

  // Offscreen cache for subtle full-bleed grid + royal-blue ambient under-glow
  var bgCache = document.createElement("canvas");
  var bgCtx = bgCache.getContext("2d");

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var rand = mulberry32(20260808);
  var DUST_COUNT = 16;
  var dust = [];
  for (var di = 0; di < DUST_COUNT; di++) {
    dust.push({
      x: rand(), y: 0.25 + rand() * 0.72,
      vx: (rand() - 0.5) * 0.005, vy: -0.003 - rand() * 0.005,
      r: 0.9 + rand() * 1.2, phase: rand() * Math.PI * 2
    });
  }

  function rebuildBgCache() {
    if (!width || !height) return;
    bgCache.width = Math.round(width * dpr);
    bgCache.height = Math.round(height * dpr);
    bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bgCtx.clearRect(0, 0, width, height);

    // Subtle full-bleed ambient royal-blue glow (extends edge to edge, masked smoothly at top by CSS)
    var g = bgCtx.createRadialGradient(width * 0.5, height * 0.92, height * 0.05, width * 0.5, height * 0.85, width * 0.78);
    g.addColorStop(0.0, "rgba(14, 83, 181, 0.22)");
    g.addColorStop(0.55, "rgba(3, 38, 106, 0.09)");
    g.addColorStop(1.0, "rgba(1, 26, 83, 0)");
    bgCtx.fillStyle = g;
    bgCtx.fillRect(0, 0, width, height);
  }

  function waveHeight(nx, nz, t) {
    // Low-frequency smooth rolling hills across the wide full-bleed field
    var flow = nz * 3.8 - t * 0.48;
    var w1 = Math.sin(nx * 4.6 + flow * 0.82 + 0.6) * 0.54;
    var w2 = Math.cos(nx * 7.2 - flow * 0.58 - t * 0.20) * 0.25;
    var w3 = Math.sin((nx * 3.1 + nz * 2.2) * 2.0 + t * 0.32) * 0.21;
    return (w1 + w2 + w3) * (0.90 + 0.26 * Math.sin(nx * 3.4 - 0.35));
  }

  function traceSmoothSpline(xs, ys, offset, stride, count) {
    var x0 = xs[offset], y0 = ys[offset];
    ctx.moveTo(x0, y0);
    for (var i = 1; i < count - 1; i++) {
      var xi = xs[offset + i * stride];
      var yi = ys[offset + i * stride];
      var xn = xs[offset + (i + 1) * stride];
      var yn = ys[offset + (i + 1) * stride];
      ctx.quadraticCurveTo(xi, yi, (xi + xn) * 0.5, (yi + yn) * 0.5);
    }
    var xLast = xs[offset + (count - 1) * stride];
    var yLast = ys[offset + (count - 1) * stride];
    ctx.lineTo(xLast, yLast);
  }

  var gxBuf = null, gyBuf = null, bufSize = 0;

  function drawFrame(t) {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);

    ctx.drawImage(bgCache, 0, 0, width, height);

    var isMobile = width < 680;
    // Wide column count so horizontal cell spacing stays crisp across the full-bleed field
    var COLS = isMobile ? 28 : 44;
    var ROWS = isMobile ? 14 : 20;
    var stride = COLS + 1;
    var needed = (ROWS + 1) * stride;
    if (needed > bufSize) {
      gxBuf = new Float32Array(needed);
      gyBuf = new Float32Array(needed);
      bufSize = needed;
    }

    // Half-width span of 2.45 * width guarantees that even at the farthest horizon (nz = 1, persp ~ 0.288),
    // the left/right mesh boundaries lie at -20% and +120% of the viewport width (never visible!)
    var halfSpan = width * 2.45;
    var ampScale = height * (isMobile ? 0.14 : 0.19);

    for (var r = 0; r <= ROWS; r++) {
      var nz = r / ROWS;
      var persp = 1.0 / (0.62 + nz * 2.85);
      // Horizon rises cleanly into the CSS top-fade zone so the farthest row dissolves smoothly to zero
      var baseY = height * (0.12 + 0.96 * persp);
      var amp = ampScale * persp * (1.0 - nz * 0.35);
      var rowOff = r * stride;
      for (var c = 0; c <= COLS; c++) {
        var nx = (c / COLS) * 2 - 1;
        var h = waveHeight(nx, nz, t);
        gxBuf[rowOff + c] = width * 0.5 + nx * halfSpan * persp;
        gyBuf[rowOff + c] = baseY - h * amp;
      }
    }

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // 1. Batched smooth Bezier longitudinal curves (skip columns completely off-screen at the bottom for speed)
    ctx.beginPath();
    for (var c1 = 0; c1 <= COLS; c1++) {
      var xNear = gxBuf[c1];
      var xFar = gxBuf[ROWS * stride + c1];
      if ((xNear < -40 && xFar < -40) || (xNear > width + 40 && xFar > width + 40)) continue;
      traceSmoothSpline(gxBuf, gyBuf, c1, stride, ROWS + 1);
    }
    ctx.strokeStyle = "rgba(14, 83, 181, 0.38)";
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // 2. Smooth Bezier transverse wave curves batched in 4 depth bands so far horizon dissolves softly
    var rFade = Math.floor(ROWS * 0.72);
    var rMid = Math.floor(ROWS * 0.48);

    // Distant horizon rows (ultra-soft fade into void, zero visible top edge)
    ctx.beginPath();
    for (var rf = rFade; rf <= ROWS; rf++) {
      traceSmoothSpline(gxBuf, gyBuf, rf * stride, 1, COLS + 1);
    }
    ctx.strokeStyle = "rgba(14, 83, 181, 0.12)";
    ctx.lineWidth = 0.75;
    ctx.stroke();

    // Upper-mid receding rows
    ctx.beginPath();
    for (var rb = rMid; rb < rFade; rb++) {
      traceSmoothSpline(gxBuf, gyBuf, rb * stride, 1, COLS + 1);
    }
    ctx.strokeStyle = "rgba(23, 102, 198, 0.30)";
    ctx.lineWidth = 0.9;
    ctx.stroke();

    // Mid rolling rows (sapphire -> cobalt-sky glow)
    ctx.beginPath();
    for (var rm = 4; rm < rMid; rm++) {
      traceSmoothSpline(gxBuf, gyBuf, rm * stride, 1, COLS + 1);
    }
    ctx.strokeStyle = "rgba(14, 83, 181, 0.22)";
    ctx.lineWidth = 3.0;
    ctx.stroke();
    ctx.strokeStyle = "rgba(55, 151, 235, 0.56)";
    ctx.lineWidth = 1.05;
    ctx.stroke();

    // Leading glowing crest ridges (rows 0..3: rich royal-blue bloom + white-hot sky rim)
    ctx.beginPath();
    for (var rl = 0; rl <= 3; rl++) {
      traceSmoothSpline(gxBuf, gyBuf, rl * stride, 1, COLS + 1);
    }
    ctx.strokeStyle = "rgba(14, 83, 181, 0.34)";
    ctx.lineWidth = 7.0;
    ctx.stroke();

    ctx.strokeStyle = "rgba(84, 169, 245, 0.74)";
    ctx.lineWidth = 2.1;
    ctx.stroke();

    ctx.strokeStyle = "rgba(196, 235, 253, 0.88)";
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // 3. Slow glowing light streak gliding smoothly along crest row 1
    var sLocal = t % 11.0;
    if (sLocal < 4.5 && !reducedMotion) {
      var sp = sLocal / 4.5;
      var sEnv = Math.sin(sp * Math.PI);
      var cMin = Math.floor(COLS * 0.28);
      var cMax = Math.floor(COLS * 0.72);
      var startC = Math.max(cMin, Math.floor(cMin + sp * (cMax - cMin - 5)));
      ctx.beginPath();
      traceSmoothSpline(gxBuf, gyBuf, stride + startC, 1, Math.min(6, COLS + 1 - startC));
      ctx.strokeStyle = "rgba(196, 235, 253, " + (sEnv * 0.70).toFixed(3) + ")";
      ctx.lineWidth = 2.3;
      ctx.stroke();
    }

    // 4. Subtle drifting dust motes (batched in a single path)
    ctx.fillStyle = "rgba(172, 224, 252, 0.30)";
    ctx.beginPath();
    for (var dj = 0; dj < DUST_COUNT; dj++) {
      var dm = dust[dj];
      var dx = ((dm.x + t * dm.vx) % 1 + 1) % 1;
      var dy = ((dm.y + t * dm.vy) % 0.78 + 0.78) % 0.78 + 0.20;
      var px = dx * width, py = dy * height;
      ctx.moveTo(px + dm.r, py);
      ctx.arc(px, py, dm.r, 0, Math.PI * 2);
    }
    ctx.fill();

    ctx.restore();
  }

  function resize() {
    var rect = canvas.getBoundingClientRect();
    var w = rect.width || window.innerWidth || footer.clientWidth;
    var h = rect.height || (footer.clientHeight + 240) || 480;
    if (w < 10 || h < 10) return;
    dpr = Math.min(window.devicePixelRatio || 1, w < 680 ? 1.0 : 1.25);
    width = w;
    height = h;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rebuildBgCache();
    drawFrame(elapsed);
  }

  function nowMs() {
    return (window.performance && performance.now) ? performance.now() : Date.now();
  }

  function tick() {
    if (!isVisible || !isTabVisible) { rafId = 0; return; }
    var now = nowMs();
    if (!lastWallMs) lastWallMs = now;
    if (now - lastDrawMs >= FRAME_MS - 2) {
      var rawDt = (now - lastWallMs) / 1000;
      var dt = rawDt <= 0 ? 0.033 : Math.min(0.06, rawDt);
      lastWallMs = now;
      lastDrawMs = now;
      elapsed += dt * speedScale;
      drawFrame(elapsed);
    }
    rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (!isVisible || !isTabVisible || rafId) return;
    lastWallMs = 0; lastDrawMs = 0;
    rafId = requestAnimationFrame(tick);
  }
  function stopLoop() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      var entry = entries[0];
      if (!entry) return;
      isVisible = entry.isIntersecting;
      if (isVisible) { resize(); startLoop(); }
      else stopLoop();
    }, { rootMargin: "200px 0px 60px 0px", threshold: 0 }).observe(footer);
  } else {
    isVisible = true; startLoop();
  }

  document.addEventListener("visibilitychange", function () {
    isTabVisible = !document.hidden;
    if (isTabVisible) startLoop(); else stopLoop();
  });

  if ("ResizeObserver" in window) {
    new ResizeObserver(function () { resize(); }).observe(footer);
  }
  window.addEventListener("resize", resize, { passive: true });
  resize();
})();
