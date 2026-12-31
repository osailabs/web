/**
 * OSAI Labs - Hero 3D-Projected Canvas Animation + Space Comets + Subtle Desktop Parallax (v12)
 * Continuous 17.0s smooth Bezier loop (zero kinks, zero scribble, zero noise):
 *   0.0 -  3.4s : Airy 3D constellation (16 soft round dots + gently curved Bezier neuron axons)
 *   3.4 -  6.2s : Coherent calm morph: nodes glide onto the ribbon as a unified parallel Mobius band unfolds
 *   6.2 - 10.6s : Flowing 3D Mobius string-art ribbon with soft glowing dots gliding along the strands
 *  10.6 - 13.0s : Smooth Bezier resolution into the compact un-mirrored OSAI Labs emblem
 *  13.0 - 15.0s : Calm emblem hold with subtle breathing glow
 *  15.0 - 17.0s : Coherent gentle dissolve back into the curved-axon constellation and loop
 */
(function () {
  "use strict";

  var canvas = document.getElementById("hero-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  var cometCanvas = document.getElementById("hero-comets");
  var cometCtx = cometCanvas ? cometCanvas.getContext("2d", { alpha: true }) : null;

  var reducedMotion = false;
  try {
    reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) {}

  var btnPause = document.getElementById("hero-pause");
  var btnReplay = document.getElementById("hero-replay");

  var EMBLEM_STRANDS = [[[0.471,-0.314,0.721,-0.797,0.387,-1,-0.095,-0.809],[-0.095,-0.809,-0.33,-0.736,-0.591,-0.481,-0.591,-0.191],[-0.591,-0.191,-0.59,0.658,0.95,0.648,0.979,-0.144],[0.979,-0.144,0.986,-0.401,0.599,-0.472,0.495,-0.278]],[[0.471,-0.314,0.646,-0.784,0.332,-0.989,-0.183,-0.766],[-0.183,-0.766,-0.428,-0.677,-0.659,-0.42,-0.657,-0.148],[-0.657,-0.148,-0.653,0.688,0.894,0.687,0.958,-0.093],[0.958,-0.093,0.978,-0.348,0.626,-0.441,0.495,-0.278]],[[0.471,-0.314,0.587,-0.761,0.291,-0.972,-0.252,-0.731],[-0.252,-0.731,-0.517,-0.628,-0.721,-0.364,-0.719,-0.106],[-0.719,-0.106,-0.714,0.722,0.841,0.73,0.938,-0.04],[0.938,-0.04,0.969,-0.294,0.645,-0.412,0.495,-0.278]],[[0.471,-0.314,0.541,-0.733,0.259,-0.95,-0.304,-0.701],[-0.304,-0.701,-0.595,-0.587,-0.778,-0.311,-0.775,-0.063],[-0.775,-0.063,-0.765,0.76,0.791,0.772,0.916,0.014],[0.916,0.014,0.958,-0.24,0.656,-0.384,0.495,-0.278]],[[0.471,-0.314,0.505,-0.704,0.229,-0.924,-0.344,-0.674],[-0.344,-0.674,-0.665,-0.548,-0.832,-0.26,-0.823,-0.013],[-0.823,-0.013,-0.8,0.805,0.739,0.811,0.892,0.07],[0.892,0.07,0.945,-0.187,0.659,-0.357,0.495,-0.278]],[[0.471,-0.314,0.477,-0.678,0.196,-0.895,-0.374,-0.646],[-0.374,-0.646,-0.724,-0.508,-0.881,-0.207,-0.861,0.046],[-0.861,0.046,-0.812,0.86,0.686,0.841,0.863,0.128],[0.863,0.128,0.928,-0.136,0.656,-0.33,0.495,-0.278]],[[0.471,-0.314,0.454,-0.658,0.159,-0.864,-0.398,-0.617],[-0.398,-0.617,-0.773,-0.465,-0.924,-0.147,-0.881,0.118],[-0.881,0.118,-0.788,0.916,0.634,0.859,0.83,0.184],[0.83,0.184,0.909,-0.09,0.647,-0.304,0.495,-0.278]],[[0.471,-0.314,0.434,-0.644,0.119,-0.832,-0.417,-0.585],[-0.417,-0.585,-0.81,-0.417,-0.958,-0.074,-0.876,0.204],[-0.876,0.204,-0.714,0.964,0.591,0.862,0.794,0.237],[0.794,0.237,0.887,-0.049,0.633,-0.281,0.495,-0.278]],[[0.471,-0.314,0.415,-0.635,0.081,-0.799,-0.433,-0.549],[-0.433,-0.549,-0.84,-0.361,-0.98,0.017,-0.844,0.302],[-0.844,0.302,-0.601,0.995,0.557,0.852,0.757,0.284],[0.757,0.284,0.861,-0.014,0.616,-0.26,0.495,-0.278]],[[0.471,-0.314,0.397,-0.629,0.047,-0.764,-0.444,-0.51],[-0.444,-0.51,-0.868,-0.297,-0.986,0.126,-0.786,0.403],[-0.786,0.403,-0.472,1,0.529,0.833,0.718,0.325],[0.718,0.325,0.832,0.02,0.6,-0.241,0.495,-0.278]],[[0.471,-0.314,0.379,-0.623,0.019,-0.726,-0.45,-0.469],[-0.45,-0.469,-0.895,-0.225,-0.972,0.249,-0.707,0.501],[-0.707,0.501,-0.342,0.983,0.505,0.808,0.677,0.357],[0.677,0.357,0.797,0.05,0.585,-0.222,0.495,-0.278]],[[0.471,-0.314,0.361,-0.617,-0.005,-0.688,-0.45,-0.426],[-0.45,-0.426,-0.914,-0.147,-0.937,0.373,-0.612,0.592],[-0.612,0.592,-0.223,0.954,0.481,0.778,0.634,0.382],[0.634,0.382,0.758,0.075,0.572,-0.203,0.495,-0.278]],[[0.471,-0.314,0.344,-0.612,-0.026,-0.652,-0.444,-0.381],[-0.444,-0.381,-0.919,-0.064,-0.882,0.489,-0.508,0.669],[-0.508,0.669,-0.124,0.92,0.456,0.748,0.59,0.398],[0.59,0.398,0.715,0.093,0.558,-0.185,0.495,-0.278]],[[0.471,-0.314,0.33,-0.607,-0.045,-0.62,-0.434,-0.336],[-0.434,-0.336,-0.905,0.02,-0.815,0.588,-0.404,0.725],[-0.404,0.725,-0.048,0.883,0.427,0.72,0.545,0.406],[0.545,0.406,0.67,0.104,0.544,-0.168,0.495,-0.278]],[[0.471,-0.314,0.317,-0.601,-0.063,-0.595,-0.421,-0.293],[-0.421,-0.293,-0.868,0.1,-0.74,0.662,-0.311,0.757],[-0.311,0.757,0.004,0.844,0.393,0.696,0.5,0.408],[0.5,0.408,0.627,0.11,0.528,-0.152,0.495,-0.278]],[[0.471,-0.314,0.306,-0.596,-0.08,-0.578,-0.407,-0.255],[-0.407,-0.255,-0.814,0.17,-0.665,0.703,-0.238,0.767],[-0.238,0.767,0.034,0.806,0.356,0.672,0.456,0.406],[0.456,0.406,0.586,0.115,0.514,-0.139,0.495,-0.278]],[[0.471,-0.314,0.296,-0.592,-0.097,-0.569,-0.395,-0.224],[-0.395,-0.224,-0.748,0.222,-0.596,0.712,-0.191,0.757],[-0.191,0.757,0.044,0.767,0.314,0.644,0.412,0.402],[0.412,0.402,0.548,0.121,0.502,-0.129,0.495,-0.278]],[[0.471,-0.314,0.287,-0.59,-0.111,-0.564,-0.386,-0.201],[-0.386,-0.201,-0.684,0.249,-0.537,0.694,-0.165,0.731],[-0.165,0.731,0.039,0.726,0.27,0.612,0.366,0.396],[0.366,0.396,0.511,0.126,0.494,-0.123,0.495,-0.278]],[[0.471,-0.314,0.279,-0.591,-0.121,-0.561,-0.381,-0.185],[-0.381,-0.185,-0.63,0.251,-0.493,0.658,-0.156,0.69],[-0.156,0.69,0.023,0.679,0.224,0.575,0.319,0.387],[0.319,0.387,0.476,0.13,0.489,-0.119,0.495,-0.278]],[[0.471,-0.314,0.272,-0.593,-0.128,-0.557,-0.377,-0.174],[-0.377,-0.174,-0.591,0.242,-0.464,0.614,-0.157,0.642],[-0.157,0.642,0.003,0.629,0.181,0.536,0.278,0.373],[0.278,0.373,0.445,0.131,0.486,-0.116,0.495,-0.278]],[[0.471,-0.314,0.264,-0.594,-0.13,-0.552,-0.373,-0.164],[-0.373,-0.164,-0.567,0.232,-0.45,0.568,-0.162,0.59],[-0.162,0.59,-0.017,0.578,0.144,0.496,0.248,0.351],[0.248,0.351,0.422,0.128,0.484,-0.113,0.495,-0.278]],[[0.471,-0.314,0.257,-0.594,-0.129,-0.545,-0.367,-0.155],[-0.367,-0.155,-0.552,0.225,-0.448,0.522,-0.171,0.537],[-0.171,0.537,-0.036,0.528,0.114,0.457,0.227,0.324],[0.227,0.324,0.406,0.122,0.483,-0.111,0.495,-0.278]],[[0.471,-0.314,0.251,-0.595,-0.125,-0.537,-0.359,-0.145],[-0.359,-0.145,-0.542,0.222,-0.456,0.477,-0.182,0.485],[-0.182,0.485,-0.053,0.479,0.092,0.419,0.214,0.294],[0.214,0.294,0.395,0.112,0.482,-0.109,0.495,-0.278]],[[0.471,-0.314,0.245,-0.594,-0.119,-0.53,-0.348,-0.135],[-0.348,-0.135,-0.531,0.226,-0.472,0.434,-0.194,0.434],[-0.194,0.434,-0.069,0.434,0.078,0.382,0.207,0.264],[0.207,0.264,0.389,0.099,0.481,-0.109,0.495,-0.278]]];
  var isNarrow = window.innerWidth < 680;
  var RIBBON_COUNT = isNarrow ? 24 : 30;
  var NODE_COUNT = 16;
  var STEPS = isNarrow ? 48 : 56;
  var TRAVELER_COUNT = isNarrow ? 9 : 12;

  var width = 0, height = 0, dpr = 1;
  var cWidth = 0, cHeight = 0, cDpr = 1;

  var CYCLE = 17.0;
  var FRAME_MS = 1000 / 30;
  var speedScale = reducedMotion ? 0.45 : 1.0;
  var elapsed = 0.0;
  var cometTime = 2.5;
  var lastWallMs = 0;
  var lastDrawMs = 0;
  var rafId = 0;
  var isUserPaused = false;
  var isVisible = true;
  var isTabVisible = !document.hidden;

  // Prerender pure soft round glow sprite (exact color-ref-emblem.png palette, zero spikes)
  var softDotSprite = document.createElement("canvas");
  softDotSprite.width = 64;
  softDotSprite.height = 64;
  (function () {
    var sctx = softDotSprite.getContext("2d");
    var g = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0.00, "rgba(255, 255, 255, 0.96)");
    g.addColorStop(0.16, "rgba(196, 235, 253, 0.84)");
    g.addColorStop(0.36, "rgba(55, 151, 235, 0.48)");
    g.addColorStop(0.66, "rgba(14, 83, 181, 0.20)");
    g.addColorStop(1.00, "rgba(1, 26, 83, 0)");
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 64, 64);
  })();

  // Prerender subtle ambient royal-blue aura sprite
  var auraSprite = document.createElement("canvas");
  auraSprite.width = 160;
  auraSprite.height = 160;
  (function () {
    var actx = auraSprite.getContext("2d");
    var g = actx.createRadialGradient(80, 80, 6, 80, 80, 80);
    g.addColorStop(0.0, "rgba(14, 83, 181, 0.20)");
    g.addColorStop(0.5, "rgba(3, 38, 106, 0.08)");
    g.addColorStop(1.0, "rgba(1, 26, 83, 0)");
    actx.fillStyle = g;
    actx.fillRect(0, 0, 160, 160);
  })();

  // Prerender comet head sprite
  var cometHeadSprite = document.createElement("canvas");
  cometHeadSprite.width = 24;
  cometHeadSprite.height = 24;
  (function () {
    var cctx = cometHeadSprite.getContext("2d");
    var g = cctx.createRadialGradient(12, 12, 0, 12, 12, 12);
    g.addColorStop(0.0, "rgba(255, 255, 255, 0.92)");
    g.addColorStop(0.35, "rgba(172, 224, 252, 0.50)");
    g.addColorStop(1.0, "rgba(14, 83, 181, 0)");
    cctx.fillStyle = g;
    cctx.fillRect(0, 0, 24, 24);
  })();

  function syncPauseButton() {
    if (!btnPause) return;
    btnPause.setAttribute("aria-pressed", String(isUserPaused));
    btnPause.setAttribute("aria-label", isUserPaused ? "Play animation" : "Pause animation");
    btnPause.setAttribute("title", isUserPaused ? "Play animation" : "Pause animation");
    btnPause.innerHTML = isUserPaused
      ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>'
      : '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var rand = mulberry32(20261231);

  // 16 evenly spaced constellation nodes (clean, calm, zero clumping)
  var nodes = [];
  for (var ni = 0; ni < NODE_COUNT; ni++) {
    var phi = Math.acos(1 - (2 * (ni + 0.5)) / NODE_COUNT);
    var theta = Math.PI * (1 + Math.sqrt(5)) * ni + (rand() - 0.5) * 0.2;
    var rad = 0.68 + (ni % 3) * 0.16;
    nodes.push({
      x: rad * Math.sin(phi) * Math.cos(theta),
      y: rad * Math.sin(phi) * Math.sin(theta) * 0.86,
      z: rad * Math.cos(phi) * 0.52,
      phase: rand() * Math.PI * 2,
      speed: 0.30 + rand() * 0.25,
      size: ni % 5 === 0 ? 1.15 : 0.80 + rand() * 0.24,
      uTarget: ni / NODE_COUNT,
      // Target outer/mid strands cleanly so nodes glide smoothly onto the ribbon
      sTarget: (ni % 2 === 0) ? 0 : (RIBBON_COUNT - 1)
    });
  }

  // Curved neuron axon links (2-3 nearest neighbors per node, gentle consistent bow)
  var edges = [];
  var edgeSeen = {};
  for (var ei = 0; ei < NODE_COUNT; ei++) {
    var cands = [];
    for (var ej = 0; ej < NODE_COUNT; ej++) {
      if (ei === ej) continue;
      var dx = nodes[ei].x - nodes[ej].x;
      var dy = nodes[ei].y - nodes[ej].y;
      var dz = nodes[ei].z - nodes[ej].z;
      var dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist < 1.05) cands.push({ j: ej, dist: dist });
    }
    cands.sort(function (a, b) { return a.dist - b.dist; });
    var maxDeg = ei % 3 === 0 ? 3 : 2;
    for (var ci = 0; ci < Math.min(maxDeg, cands.length); ci++) {
      var aIdx = Math.min(ei, cands[ci].j);
      var bIdx = Math.max(ei, cands[ci].j);
      var key = aIdx + "_" + bIdx;
      if (!edgeSeen[key]) {
        edgeSeen[key] = true;
        // Gentle organic axon curve bow (consistent direction + slight variation, no wobble)
        var bow = ((edges.length % 2 === 0 ? 1 : -1) * (0.16 + (edges.length % 3) * 0.04));
        edges.push({ i: aIdx, j: bIdx, bow: bow, pulseOffset: rand(), hasPulse: edges.length % 4 === 0 });
      }
    }
  }

  // Soft glowing dots smoothly gliding along the ribbon strands
  var travelers = [];
  for (var ti = 0; ti < TRAVELER_COUNT; ti++) {
    travelers.push({
      strand: Math.floor((ti / TRAVELER_COUNT) * (RIBBON_COUNT - 1)),
      u0: rand(),
      speed: 0.085 + rand() * 0.05,
      size: 0.72 + rand() * 0.34,
      phase: rand() * Math.PI * 2
    });
  }

  function sampleRawEmblem(strandIdx, u) {
    var segs = EMBLEM_STRANDS[strandIdx];
    var total = segs.length;
    var scaled = Math.min(0.99999, u) * total;
    var idx = Math.floor(scaled);
    var lt = scaled - idx;
    var s = segs[idx];
    var mt = 1 - lt;
    var mt2 = mt * mt;
    var lt2 = lt * lt;
    return {
      x: mt2 * mt * s[0] + 3 * mt2 * lt * s[2] + 3 * mt * lt2 * s[4] + lt2 * lt * s[6],
      y: mt2 * mt * s[1] + 3 * mt2 * lt * s[3] + 3 * mt * lt2 * s[5] + lt2 * lt * s[7]
    };
  }

  var EMBLEM_PTS = [];
  var EMBLEM_SCALE = 0.82;
  for (var ri = 0; ri < RIBBON_COUNT; ri++) {
    var fIdx = (ri / (RIBBON_COUNT - 1)) * (EMBLEM_STRANDS.length - 1);
    var i0 = Math.floor(fIdx);
    var i1 = Math.min(EMBLEM_STRANDS.length - 1, i0 + 1);
    var frac = fIdx - i0;
    var pts = new Float32Array((STEPS + 1) * 3);
    for (var k = 0; k <= STEPS; k++) {
      var u = k / STEPS;
      var p0 = sampleRawEmblem(i0, u);
      var p1 = sampleRawEmblem(i1, u);
      pts[k * 3]     = (p0.x + (p1.x - p0.x) * frac) * EMBLEM_SCALE;
      pts[k * 3 + 1] = (p0.y + (p1.y - p0.y) * frac) * EMBLEM_SCALE;
      pts[k * 3 + 2] = Math.sin(u * Math.PI * 2 + ri * 0.1) * 0.04;
    }
    EMBLEM_PTS.push(pts);
  }

  function smootherstep(e0, e1, x) {
    var t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  var pxOut = 0, pyOut = 0, ppOut = 1;
  function projectInto(x, y, z, cz, sz, cy, sy, cx, sx, scale, centerX, centerY) {
    var x1 = x * cz - y * sz;
    var y1 = x * sz + y * cz;
    var x2 = x1 * cy + z * sy;
    var z2 = -x1 * sy + z * cy;
    var y3 = y1 * cx - z2 * sx;
    var z3 = y1 * sx + z2 * cx;
    var persp = 3.9 / (5.05 + z3);
    pxOut = centerX + x2 * scale * persp;
    pyOut = centerY + y3 * scale * persp;
    ppOut = persp;
  }

  function drawSprite(sprite, x, y, radius, alpha) {
    if (alpha <= 0.01 || radius <= 0.5) return;
    ctx.globalAlpha = Math.min(1, alpha);
    var d = radius * 2;
    ctx.drawImage(sprite, x - radius, y - radius, d, d);
  }

  // Trace a C1-smooth quadratic Bezier spline for a strand (zero polyline corners/kinks at any DPR!)
  function traceSmoothStrand(baseIdx) {
    var x0 = strandX[baseIdx], y0 = strandY[baseIdx];
    ctx.moveTo(x0, y0);
    for (var k = 1; k < STEPS; k++) {
      var xi = strandX[baseIdx + k];
      var yi = strandY[baseIdx + k];
      var xn = strandX[baseIdx + k + 1];
      var yn = strandY[baseIdx + k + 1];
      ctx.quadraticCurveTo(xi, yi, (xi + xn) * 0.5, (yi + yn) * 0.5);
    }
    ctx.lineTo(strandX[baseIdx + STEPS], strandY[baseIdx + STEPS]);
  }

  var strandX = new Float32Array(RIBBON_COUNT * (STEPS + 1));
  var strandY = new Float32Array(RIBBON_COUNT * (STEPS + 1));
  var npx = new Float32Array(NODE_COUNT);
  var npy = new Float32Array(NODE_COUNT);
  var npp = new Float32Array(NODE_COUNT);

  function drawFrame(t) {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);

    var ct = ((t % CYCLE) + CYCLE) % CYCLE;
    var isMob = width < 480;
    var scale = Math.min(width, height) * (isMob ? 0.44 : 0.42);
    var centerX = width * 0.5;
    var centerY = isMob ? height * 0.48 : height * 0.45;

    // Smooth, coherent timeline (ZERO scribble, ZERO snaps!)
    var netLineIn = smootherstep(0.35, 1.9, ct);
    var toRibbon = smootherstep(3.2, 6.0, ct);
    var ribbonSpread = 0.14 + 0.86 * smootherstep(3.4, 6.2, ct); // Coherent bundle gently widens into full Mobius band
    var mobiusOpen = smootherstep(7.8, 10.2, ct);
    var toEmblem = smootherstep(10.0, 12.6, ct) * (1 - smootherstep(15.2, 16.9, ct));
    var dissolveOut = smootherstep(14.9, 16.8, ct);

    var ribbonAlpha = smootherstep(3.5, 5.8, ct) * (1 - dissolveOut);
    var nodeAlpha = (1 - smootherstep(4.0, 5.8, ct)) + smootherstep(15.1, 16.8, ct);
    var edgeAlpha = netLineIn * (1 - smootherstep(3.2, 5.0, ct)) + smootherstep(15.6, 17.0, ct) * 0.45;
    var travelerAlpha = smootherstep(5.4, 6.8, ct) * (1 - smootherstep(13.2, 15.0, ct));

    var emblemLock = 1 - toEmblem;
    var rotY = Math.sin(ct * 0.44) * 0.36 * emblemLock;
    var rotX = Math.cos(ct * 0.35) * 0.22 * emblemLock;
    var rotZ = Math.sin(ct * 0.24) * 0.10 * emblemLock;

    var cz = Math.cos(rotZ), sz = Math.sin(rotZ);
    var cy = Math.cos(rotY), sy = Math.sin(rotY);
    var cx = Math.cos(rotX), sx = Math.sin(rotX);

    // Subtle soft deep-blue aura
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    drawSprite(auraSprite, centerX, centerY, Math.min(width, height) * 0.36, 0.9);
    ctx.restore();

    // Compute coherent parallel ribbon -> emblem vertices (NO per-strand random anchors!)
    var mobPhase = (ct - 3.2) * 0.65;
    var pinch = 1 - mobiusOpen * 0.85;
    var mobR = (0.76 + 0.32 * toRibbon) - 0.14 * mobiusOpen;
    // Gentle coherent contraction on dissolve (keeps strands parallel, never scribbles)
    var dissolveScale = 1 - dissolveOut * 0.16;

    if (ribbonAlpha > 0.005 || toRibbon > 0.001) {
      for (var s = 0; s < RIBBON_COUNT; s++) {
        var v = ((s / (RIBBON_COUNT - 1)) * 2 - 1) * ribbonSpread;
        var ePts = EMBLEM_PTS[s];
        var baseIdx = s * (STEPS + 1);

        for (var k = 0; k <= STEPS; k++) {
          var u = k / STEPS;
          var a = u * Math.PI * 2;
          var sinA = Math.sin(a), cosA = Math.cos(a), sin2A = Math.sin(a * 2);

          var mcx = cosA * mobR;
          var mcy = (sin2A * 0.42 * pinch) + (sinA * 0.86 * mobiusOpen);
          var mcz = sinA * 0.34 * pinch + Math.cos(a * 2 + mobPhase * 0.45) * 0.12;
          var twist = a * 0.5 + mobPhase * 0.38;
          var off = v * (0.40 + 0.04 * Math.sin(a * 2 - mobPhase * 0.5));
          var sinTw = Math.sin(twist), cosTw = Math.cos(twist);

          var mx = mcx + sinA * sinTw * 0.36 * off;
          var my = mcy + cosTw * 0.94 * off;
          var mz = mcz + sinTw * 0.68 * off;

          // Smooth parametric morph: coherent Mobius ribbon -> exact un-mirrored OSAI Labs emblem
          var fx = (mx + (ePts[k * 3]     - mx) * toEmblem) * dissolveScale;
          var fy = (my + (ePts[k * 3 + 1] - my) * toEmblem) * dissolveScale;
          var fz = (mz + (ePts[k * 3 + 2] - mz) * toEmblem) * dissolveScale;

          projectInto(fx, fy, fz, cz, sz, cy, sy, cx, sx, scale, centerX, centerY);
          strandX[baseIdx + k] = pxOut;
          strandY[baseIdx + k] = pyOut;
        }
      }
    }

    // 1. Airy 3D Constellation with Gently Curved Bezier Neuron Axons (ZERO straight lines!)
    if (nodeAlpha > 0.01 || edgeAlpha > 0.01) {
      var glide = toRibbon * (1 - dissolveOut);
      // On return dissolve, nodes smoothly emerge from the emblem perimeter outward to their calm constellation spots
      var returnOut = dissolveOut > 0.001 ? (1 - smootherstep(15.0, 16.9, ct)) : 0;
      var mixToStrand = Math.max(glide, returnOut);

      for (var ni = 0; ni < NODE_COUNT; ni++) {
        var nd = nodes[ni];
        var nx = nd.x + Math.sin(t * nd.speed + nd.phase) * 0.035;
        var ny = nd.y + Math.cos(t * nd.speed * 0.85 + nd.phase) * 0.035;
        var nz = nd.z + Math.sin(t * nd.speed * 0.65 + nd.phase) * 0.025;

        projectInto(nx, ny, nz, cz, sz, cy, sy, cx, sx, scale, centerX, centerY);
        var sx0 = pxOut, sy0 = pyOut, sp0 = ppOut;

        if (mixToStrand > 0.001) {
          var tIdx = nd.sTarget * (STEPS + 1) + Math.floor(nd.uTarget * STEPS);
          sx0 += (strandX[tIdx] - sx0) * mixToStrand;
          sy0 += (strandY[tIdx] - sy0) * mixToStrand;
        }
        npx[ni] = sx0; npy[ni] = sy0; npp[ni] = sp0;
      }

      ctx.save();
      ctx.globalCompositeOperation = "screen";

      if (edgeAlpha > 0.01) {
        ctx.lineCap = "round";
        ctx.beginPath();
        for (var e = 0; e < edges.length; e++) {
          var ed = edges[e];
          var ax = npx[ed.i], ay = npy[ed.i];
          var bx = npx[ed.j], by = npy[ed.j];
          var dx = bx - ax, dy = by - ay;
          // Smooth quadratic Bezier neuron-axon curve (perpendicular organic bow)
          var cpx = (ax + bx) * 0.5 - dy * ed.bow;
          var cpy = (ay + by) * 0.5 + dx * ed.bow;
          ctx.moveTo(ax, ay);
          ctx.quadraticCurveTo(cpx, cpy, bx, by);
        }
        ctx.globalAlpha = Math.min(0.42, edgeAlpha * 0.36);
        ctx.strokeStyle = "#3797eb";
        ctx.lineWidth = 0.92;
        ctx.stroke();

        // Subtle traveling neural pulse along a few curved axons
        if (!reducedMotion && edgeAlpha > 0.25) {
          for (var ep = 0; ep < edges.length; ep++) {
            var edp = edges[ep];
            if (!edp.hasPulse) continue;
            var axp = npx[edp.i], ayp = npy[edp.i];
            var bxp = npx[edp.j], byp = npy[edp.j];
            var cpxp = (axp + bxp) * 0.5 - (byp - ayp) * edp.bow;
            var cpyp = (ayp + byp) * 0.5 + (bxp - axp) * edp.bow;
            var pt = (t * 0.28 + edp.pulseOffset) % 1;
            var omt = 1 - pt;
            var qx = omt * omt * axp + 2 * omt * pt * cpxp + pt * pt * bxp;
            var qy = omt * omt * ayp + 2 * omt * pt * cpyp + pt * pt * byp;
            var pEnv = Math.sin(pt * Math.PI);
            drawSprite(softDotSprite, qx, qy, isMob ? 4.5 : 5.5, edgeAlpha * pEnv * 0.55);
          }
        }
      }

      if (nodeAlpha > 0.01) {
        var baseNodeR = isMob ? 11.5 : 14.0;
        for (var nj = 0; nj < NODE_COUNT; nj++) {
          var nd2 = nodes[nj];
          var nPulse = reducedMotion ? 1.0 : (0.88 + 0.12 * Math.sin(t * 1.9 + nd2.phase));
          drawSprite(softDotSprite, npx[nj], npy[nj], baseNodeR * nd2.size * npp[nj] * nPulse, Math.min(0.88, nodeAlpha * 0.85));
        }
      }
      ctx.restore();
    }

    // 2. Smooth C1 Bezier Mobius Ribbon -> Compact Un-Mirrored OSAI Emblem (color-ref-emblem.png palette)
    if (ribbonAlpha > 0.005) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Batch A: Deep navy shadow + royal blue body (#03266a / #0e53b5)
      ctx.beginPath();
      for (var s1 = 2; s1 < RIBBON_COUNT - 2; s1++) {
        traceSmoothStrand(s1 * (STEPS + 1));
      }
      ctx.globalAlpha = Math.min(1, ribbonAlpha * 0.42);
      ctx.strokeStyle = "#03266a";
      ctx.lineWidth = 2.2;
      ctx.stroke();

      ctx.globalAlpha = Math.min(1, ribbonAlpha * (0.64 + 0.18 * toEmblem));
      ctx.strokeStyle = "#0e53b5";
      ctx.lineWidth = 0.88;
      ctx.stroke();

      // Batch B: Near-edge cobalt strands (#1766c6)
      ctx.beginPath();
      var nearEdge = [2, 3, RIBBON_COUNT - 4, RIBBON_COUNT - 3];
      for (var ni2 = 0; ni2 < nearEdge.length; ni2++) {
        traceSmoothStrand(nearEdge[ni2] * (STEPS + 1));
      }
      ctx.globalAlpha = Math.min(1, ribbonAlpha * 0.72);
      ctx.strokeStyle = "#1766c6";
      ctx.lineWidth = 0.98;
      ctx.stroke();

      // Batch C: Luminous outer edges (#0e53b5 halo -> #3797eb highlight -> #c4ebfd crisp white-blue rim)
      ctx.beginPath();
      var outerIdx = [0, 1, RIBBON_COUNT - 2, RIBBON_COUNT - 1];
      for (var oi = 0; oi < outerIdx.length; oi++) {
        traceSmoothStrand(outerIdx[oi] * (STEPS + 1));
      }
      ctx.globalAlpha = Math.min(1, ribbonAlpha * 0.46);
      ctx.strokeStyle = "#0e53b5";
      ctx.lineWidth = 6.4;
      ctx.stroke();

      ctx.globalAlpha = Math.min(1, ribbonAlpha * 0.82);
      ctx.strokeStyle = "#3797eb";
      ctx.lineWidth = 2.3;
      ctx.stroke();

      ctx.globalAlpha = Math.min(1, ribbonAlpha * 0.94);
      ctx.strokeStyle = "#c4ebfd";
      ctx.lineWidth = 1.05;
      ctx.stroke();

      // Soft glowing dots gliding smoothly along the ribbon strands
      if (travelerAlpha > 0.01) {
        ctx.globalCompositeOperation = "screen";
        var dotBaseR = isMob ? 6.0 : 7.2;
        for (var ti = 0; ti < TRAVELER_COUNT; ti++) {
          var tr = travelers[ti];
          var tu = (tr.u0 + t * tr.speed) % 1;
          var fStep = tu * STEPS;
          var k0 = Math.floor(fStep);
          var k1 = Math.min(STEPS, k0 + 1);
          var kf = fStep - k0;
          var tb = tr.strand * (STEPS + 1);
          var tx = strandX[tb + k0] + (strandX[tb + k1] - strandX[tb + k0]) * kf;
          var ty = strandY[tb + k0] + (strandY[tb + k1] - strandY[tb + k0]) * kf;
          var tPulse = reducedMotion ? 0.9 : (0.80 + 0.20 * Math.sin(t * 2.1 + tr.phase));
          drawSprite(softDotSprite, tx, ty, dotBaseR * tr.size * tPulse, travelerAlpha * 0.84);
        }
      }

      // Soft upper-right emblem pinch highlight
      if (toEmblem > 0.2) {
        ctx.globalCompositeOperation = "screen";
        var spX = strandX[0], spY = strandY[0];
        var breathe = reducedMotion ? 1.0 : (0.92 + 0.08 * Math.sin(t * 2.2));
        drawSprite(softDotSprite, spX, spY, (isMob ? 14 : 18) * breathe, ribbonAlpha * toEmblem * 0.88);
      }

      ctx.restore();
    }
  }

  // ── Subtle Slow Glowing Comets on Space Layer ────────────────────────────
  var COMETS = [
    { period: 16.0, active: 5.5, offset: 1.0,  x0: 0.08, y0: 0.14, vx: 0.42, vy: 0.11, len: 105, alpha: 0.28 },
    { period: 22.0, active: 6.2, offset: 9.5,  x0: 0.92, y0: 0.09, vx: -0.38, vy: 0.13, len: 92,  alpha: 0.24 },
    { period: 28.0, active: 6.0, offset: 17.0, x0: 0.22, y0: 0.06, vx: 0.34, vy: 0.09, len: 84,  alpha: 0.20 }
  ];

  function drawComets(t) {
    if (!cometCtx || !cWidth || !cHeight) return;
    cometCtx.clearRect(0, 0, cWidth, cHeight);
    cometCtx.save();
    cometCtx.globalCompositeOperation = "lighter";
    cometCtx.lineCap = "round";

    for (var i = 0; i < COMETS.length; i++) {
      var c = COMETS[i];
      var localT = (t + c.offset) % c.period;
      if (localT > c.active) continue;
      var p = localT / c.active;
      var a = c.alpha * Math.sin(p * Math.PI);
      if (a <= 0.01) continue;

      var hx = (c.x0 + c.vx * p) * cWidth;
      var hy = (c.y0 + c.vy * p) * cHeight;
      var mag = Math.sqrt(c.vx * c.vx + c.vy * c.vy) || 1;
      var ux = c.vx / mag, uy = c.vy / mag;

      cometCtx.globalAlpha = a * 0.85;
      cometCtx.strokeStyle = "#ace0fc";
      cometCtx.lineWidth = 1.5;
      cometCtx.beginPath();
      cometCtx.moveTo(hx, hy);
      cometCtx.lineTo(hx - ux * c.len * 0.35, hy - uy * c.len * 0.35);
      cometCtx.stroke();

      cometCtx.globalAlpha = a * 0.32;
      cometCtx.strokeStyle = "#3797eb";
      cometCtx.lineWidth = 1.0;
      cometCtx.beginPath();
      cometCtx.moveTo(hx - ux * c.len * 0.35, hy - uy * c.len * 0.35);
      cometCtx.lineTo(hx - ux * c.len, hy - uy * c.len);
      cometCtx.stroke();

      cometCtx.globalAlpha = Math.min(0.95, a * 2.2);
      cometCtx.drawImage(cometHeadSprite, hx - 7, hy - 7, 14, 14);
    }
    cometCtx.restore();
  }

  // Tiny desktop-only pointer parallax (disabled on touch & reduced-motion)
  var heroEl = document.querySelector(".hero");
  var isFinePointer = false;
  try { isFinePointer = window.matchMedia("(pointer: fine)").matches; } catch (e) {}
  var updateParallax = null;
  if (heroEl && isFinePointer && !reducedMotion) {
    var targetPx = 0, targetPy = 0, curPx = 0, curPy = 0;
    heroEl.addEventListener("pointermove", function (ev) {
      var r = heroEl.getBoundingClientRect();
      if (!r.width || !r.height) return;
      targetPx = ((ev.clientX - r.left) / r.width - 0.5) * 2;
      targetPy = ((ev.clientY - r.top) / r.height - 0.5) * 2;
    }, { passive: true });
    heroEl.addEventListener("pointerleave", function () { targetPx = 0; targetPy = 0; }, { passive: true });
    updateParallax = function () {
      if (Math.abs(targetPx - curPx) < 0.002 && Math.abs(targetPy - curPy) < 0.002) return;
      curPx += (targetPx - curPx) * 0.10;
      curPy += (targetPy - curPy) * 0.10;
      heroEl.style.setProperty("--px", curPx.toFixed(4));
      heroEl.style.setProperty("--py", curPy.toFixed(4));
    };
  }

  function safeDraw(t) {
    try {
      drawFrame(t);
      drawComets(cometTime);
    } catch (err) {
      if (window.console && console.error) console.error("OSAI hero canvas error:", err);
    }
  }

  function resize() {
    var parent = canvas.parentElement;
    var rect = canvas.getBoundingClientRect();
    var w = rect.width || (parent ? parent.clientWidth : 0) || 340;
    var h = rect.height || (parent ? parent.clientHeight : 0) || 240;
    if (w >= 10 && h >= 10) {
      dpr = Math.min(window.devicePixelRatio || 1, w < 520 ? 1.5 : 1.5);
      width = w;
      height = h;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    if (cometCanvas && cometCtx) {
      var cr = cometCanvas.getBoundingClientRect();
      cDpr = 1;
      cWidth = cr.width || window.innerWidth || 1280;
      cHeight = cr.height || window.innerHeight || 720;
      cometCanvas.width = Math.round(cWidth * cDpr);
      cometCanvas.height = Math.round(cHeight * cDpr);
      cometCtx.setTransform(cDpr, 0, 0, cDpr, 0, 0);
    }
    safeDraw(elapsed);
  }

  function nowMs() {
    return (window.performance && performance.now) ? performance.now() : Date.now();
  }

  function tick() {
    if (isUserPaused || !isVisible || !isTabVisible) { rafId = 0; return; }
    var now = nowMs();
    if (!lastWallMs) lastWallMs = now;
    if (now - lastDrawMs >= FRAME_MS - 2) {
      var rawDt = (now - lastWallMs) / 1000;
      var dt = rawDt <= 0 ? 0.033 : Math.min(0.06, rawDt);
      lastWallMs = now;
      lastDrawMs = now;
      elapsed = (elapsed + dt * speedScale) % CYCLE;
      cometTime += dt * speedScale;
      if (updateParallax) updateParallax();
      safeDraw(elapsed);
    }
    rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (isUserPaused || !isVisible || !isTabVisible || rafId) return;
    lastWallMs = 0; lastDrawMs = 0;
    rafId = requestAnimationFrame(tick);
  }
  function stopLoop() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      var entry = entries[0];
      if (!entry || (entry.boundingClientRect && entry.boundingClientRect.height === 0)) return;
      isVisible = entry.isIntersecting;
      if (isVisible) startLoop(); else stopLoop();
    }, { rootMargin: "100px 0px 100px 0px", threshold: 0 }).observe(canvas);
  }

  document.addEventListener("visibilitychange", function () {
    isTabVisible = !document.hidden;
    if (isTabVisible) startLoop(); else stopLoop();
  });

  if (btnPause) {
    btnPause.addEventListener("click", function () {
      isUserPaused = !isUserPaused;
      syncPauseButton();
      if (isUserPaused) stopLoop(); else startLoop();
    });
  }
  if (btnReplay) {
    btnReplay.addEventListener("click", function () {
      elapsed = 0; isUserPaused = false;
      syncPauseButton(); safeDraw(elapsed); startLoop();
    });
  }

  if ("ResizeObserver" in window && canvas.parentElement) {
    new ResizeObserver(function () { resize(); }).observe(canvas.parentElement);
  }
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("load", function () { resize(); startLoop(); }, { passive: true });

  window.__osaiSetHeroTime = function (sec, cSec) {
    elapsed = ((sec % CYCLE) + CYCLE) % CYCLE;
    if (typeof cSec === "number") cometTime = cSec;
    safeDraw(elapsed);
  };

  syncPauseButton();
  resize();
  startLoop();
})();
