// مشهد 3D: مبنى كسحابة نقاط يُمسح بالرؤية الحاسوبية. canvas خالص بلا مكتبات. رسم توضيحي فقط.
(function () {
  var cv = document.getElementById('scan'); if (!cv) return;
  var ctx = cv.getContext('2d'); if (!ctx) return;
  var ar = document.documentElement.lang === 'ar';
  var LABEL = ar ? 'منطقة ضرر' : 'DAMAGE ZONE';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saver = navigator.connection && navigator.connection.saveData;
  var pts = [], dmg = [];
  var W = 1.1, D = 1.1, H = 1.3, step = 0.16;
  function add(x, y, z) {
    var hit = x > 0.4 && y > 0.5 && z > 0.3 && Math.abs(x) <= W + .01 && Math.abs(z) <= D + .01;
    if (hit) { if (Math.random() < 0.35) return; x += (Math.random() - .5) * .22; y += (Math.random() - .5) * .26; z += (Math.random() - .5) * .22; }
    var p = { x: x, y: y, z: z, d: hit }; pts.push(p); if (hit) dmg.push(p);
  }
  for (var y = -H; y <= H + .001; y += step) {
    for (var u = -W; u <= W + .001; u += step) {
      add(u, y, D); add(u, y, -D); add(W, y, u); add(-W, y, u);
    }
  }
  for (var a = 0; a < 140; a++) { var t = a / 140 * Math.PI * 2; pts.push({ x: Math.cos(t) * 2.2, y: H + .15, z: Math.sin(t) * 2.2, d: false, g: true }); }
  var css = getComputedStyle(document.documentElement);
  function col(n, f) { return (css.getPropertyValue(n) || f).trim() || f; }
  var vw, vh, dpr, rot = 0.6, tilt = 0.32, px = 0, tx = 0, t0 = performance.now();
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    vw = cv.clientWidth; vh = Math.round(vw * 0.75);
    cv.width = vw * dpr; cv.height = vh * dpr; cv.style.height = vh + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function proj(p, r) {
    var c = Math.cos(r), s = Math.sin(r);
    var x = p.x * c - p.z * s, z = p.x * s + p.z * c;
    var ct = Math.cos(tilt), st = Math.sin(tilt);
    var y = p.y * ct - z * st; z = p.y * st + z * ct;
    var f = 4.2 / (4.2 + z * 0.9), k = vh * 0.19;
    return { x: vw / 2 + x * f * k, y: vh / 2 + y * f * k, z: z, f: f };
  }
  function draw(now) {
    var t = (now - t0) / 1000;
    var r = rot + (reduce || saver ? 0 : t * 0.35) + px;
    ctx.clearRect(0, 0, vw, vh);
    var dark = document.documentElement.getAttribute('data-theme') !== 'light';
    var base = dark ? '169,139,255' : '91,33,230', hot = dark ? '200,255,61' : '176,18,107', pink = '255,111,181';
    var scan = reduce || saver ? 0.55 : (t * 0.28) % 1.4;
    var sy = -H + scan * (2 * H) * 1.0;
    var any = false, minx = 1e9, miny = 1e9, maxx = -1e9, maxy = -1e9;
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i], q = proj(p, r);
      var near = Math.abs(p.y - sy) < 0.16, seen = p.y < sy;
      var a = Math.max(.18, Math.min(1, .55 + q.z * -.18)) * q.f;
      var rad = (p.g ? 1 : 1.6) * q.f * (near ? 1.9 : 1);
      ctx.fillStyle = near ? 'rgba(' + hot + ',.95)' : (p.d && seen ? 'rgba(' + pink + ',' + a + ')' : 'rgba(' + base + ',' + a + ')');
      ctx.beginPath(); ctx.arc(q.x, q.y, rad, 0, 6.283); ctx.fill();
      if (p.d && seen) { any = true; if (q.x < minx) minx = q.x; if (q.x > maxx) maxx = q.x; if (q.y < miny) miny = q.y; if (q.y > maxy) maxy = q.y; }
    }
    // خط المسح
    var a1 = proj({ x: -W - .4, y: sy, z: D + .4 }, r), a2 = proj({ x: W + .4, y: sy, z: D + .4 }, r), a3 = proj({ x: W + .4, y: sy, z: -D - .4 }, r), a4 = proj({ x: -W - .4, y: sy, z: -D - .4 }, r);
    ctx.strokeStyle = 'rgba(' + hot + ',.55)'; ctx.lineWidth = 1.2; ctx.beginPath();
    ctx.moveTo(a1.x, a1.y); ctx.lineTo(a2.x, a2.y); ctx.lineTo(a3.x, a3.y); ctx.lineTo(a4.x, a4.y); ctx.closePath(); ctx.stroke();
    // مربع الكشف
    if (any && sy > 0.2) {
      var pad = 10, bx = minx - pad, by = miny - pad, bw = maxx - minx + pad * 2, bh = maxy - miny + pad * 2;
      var pulse = reduce || saver ? 1 : .75 + .25 * Math.sin(t * 5);
      ctx.strokeStyle = 'rgba(' + pink + ',' + pulse + ')'; ctx.lineWidth = 2; ctx.strokeRect(bx, by, bw, bh);
      ctx.font = '700 13px "IBM Plex Sans Arabic",system-ui,sans-serif'; ctx.textBaseline = 'alphabetic';
      var tw = ctx.measureText(LABEL).width + 16;
      ctx.fillStyle = 'rgb(' + pink + ')'; ctx.fillRect(bx, by - 24, tw, 22);
      ctx.fillStyle = '#0A0613'; ctx.textAlign = 'left'; ctx.fillText(LABEL, bx + 8, by - 8);
    }
  }
  function loop(now) { draw(now); if (!reduce && !saver && !document.hidden) raf = requestAnimationFrame(loop); else raf = 0; }
  var raf = 0;
  function start() { if (!raf) raf = requestAnimationFrame(loop); }
  size(); window.addEventListener('resize', function () { size(); draw(performance.now()); });
  if (reduce || saver) { draw(performance.now()); } else {
    cv.addEventListener('pointermove', function (e) { var b = cv.getBoundingClientRect(); tx = ((e.clientX - b.left) / b.width - .5) * 1.4; });
    (function ease() { px += (tx - px) * .06; requestAnimationFrame(ease); })();
    document.addEventListener('visibilitychange', start);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { if (e[0].isIntersecting) start(); }).observe(cv); else start();
  }
})();
