/* ── 10과 ── */
scene('afraid', 'He|is|afraid', '그는|다|무서워한', () => {
  const s = new Kid('s', 150).still(.8), a = s.now; s.into('worry', 2), s.leave(); const T = s.now - .5; s.act('clap', 1.4).still(2);
  return { on: [.3, a + .4, a + 1], len: T + 3.6, still: a + 1.6, cam: [[0, 1.2, 200, 182], [a + 1, 1.36, 176, 188], [T, 1.36, 176, 188], [T + .8, 1.24, 200, 182]], draw(g, t) {
    const k = smooth(span(t, .5, a + 1.6)), gone = span(t, T, T + .4); prop(g, 'dogS', lerp(430, 268, k), G0 + 6, 150 + 50 * k + 3 * Math.sin(t * 5), { flip: -1, a: .5 * k * (1 - gone), rot: Math.sin(t * 2.4) * .03 });
    const jit = t > a + .5 && t < T ? Math.sin(t * 46) * 1.1 : 0; s.draw(g, t, { dx: jit - 14 * smooth(span(t, a + .1, a + .6)) + 14 * smooth(span(t, T + .3, T + .9)) });
    if (t > T - .6) { const x = dog(g, t, [[T - .4, 400], [T + .9, 218]], 40, { flip: -1 }); hearts(g, t, T + 1, x, 188, 4, 8); }
  } };
});

/* ── 11과 ── */
scene('slow', 'He|is|slow', '그는|다|느리', () => {
  const m = new Kid('m', 0).run(2.7); m.F = m.F.filter((f) => f[2] < 460); const s = new Kid('s', 62).walk(170, { rate: .42 }); s.still(3);
  return { on: [.3, 1.4, 2.3], len: s.now - 1.6, still: 2.7, cam: [[0, 1.14, 200, 180], [2, 1.14, 200, 180], [3.4, 1.3, 160, 186]], draw(g, t) {
    const lane = (y, x0, x, col) => { g.strokeStyle = col; g.lineWidth = 4; g.lineCap = 'round'; g.setLineDash([1, 9]); g.beginPath(); g.moveTo(x0, y); g.lineTo(Math.max(x0, x), y); g.stroke(); g.setLineDash([]); };
    lane(G0 + 6, 20, Math.min(m.X(t), 440) - 10, 'rgba(122,104,174,.8)'); if (t < m.now) { m.draw(g, t, { y: G0 - 4 }); for (let i = 0; i < 3; i++) { const x = m.X(t) - 34 - i * 4; g.strokeStyle = 'rgba(122,104,174,.6)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x, G0 - 30 - i * 24); g.lineTo(x - 26 + i * 4, G0 - 30 - i * 24); g.stroke(); } }
    lane(G0 + 24, 62, s.X(t) - 6, RED); s.draw(g, t, { y: G0 + 16 });
  } };
});
scene('ready', 'We|are|ready', '우리는|됐어|준비', () => {
  const s = new Kid('s', 24).walk(142), m = new Kid('m', 376, -1).walk(226), T = Math.max(s.now, m.now); s.until(T + .4).act('up', .7).still(2); m.until(T + .2).act('aha', .9).still(2); const F = T + 1.5;
  return { on: [T - .4, T + .4, F], len: F + 2.6, still: F + .5, cam: [[0, 1.16, 200, 180], [F, 1.28, 196, 184]], draw(g, t) {
    g.strokeStyle = '#FFFFFF'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(286, G0 - 8); g.lineTo(300, G0 + 34); g.stroke();
    const k = back(span(t, F - .1, F + .3)); if (k > .02) prop(g, 'stake', 306, G0 - 8, 92, { sy: k, rot: .04 * Math.sin(t * 5) });
    s.draw(g, t, { y: G0 + 8 }); m.draw(g, t, { y: G0 + 2 });
    ['#E26D5A', '#F2B84B', '#7DB24A'].forEach((c, i) => { const on = t > T + .4 + i * .55; A(g, span(t, T - .2, T), () => { g.fillStyle = on ? c : 'rgba(255,255,255,.8)'; g.beginPath(); g.arc(158 + i * 24, 106, on ? 9 : 7.5, 0, 7); g.fill(); g.strokeStyle = 'rgba(80,60,50,.35)'; g.lineWidth = 1.4; g.stroke(); }); }); sparkle(g, t, F, 206, 106, 24, 8, '#7DB24A');
  } };
});

/* ── 13과 ── */
scene('broken', 'The window|is|broken', '창문이|다|깨졌', () => {
  const T = 1.5, s = new Kid('s', 120).still(.4).into('up', .35); s.leave().act('worry', .5).act('scratch', 1.3).still(2); const m = new Kid('m', 330).still(T + .1).act('shock', 1.6).still(2);
  return { bg: room, on: [.3, T, T + .8], len: T + 5.2, still: T + 1.6, cam: [[0, 1.16, 206, 176], [T, 1.16, 206, 176], [T + .7, 1.42, 222, 168], [T + 2.4, 1.42, 222, 168], [T + 3.2, 1.2, 212, 176]], draw(g, t) {
    const sh = t > T && t < T + .4 ? Math.sin(t * 70) * 3 * (1 - span(t, T, T + .4)) : 0, wx = 234 + sh; prop(g, 'winwall', wx, 196, 104);
    const cx = wx + 8, cy = 150, k = out(span(t, T, T + .22)); if (k > 0) { g.fillStyle = 'rgba(50,60,80,.55)'; g.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, q = (i % 2 ? 5 : 10) * k; g.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); } g.closePath(); g.fill(); g.strokeStyle = '#FFFFFF'; g.lineCap = 'round'; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + .2, L = (21 + (i * 7) % 11) * k; g.lineWidth = 1.8; g.beginPath(); g.moveTo(cx + Math.cos(a) * 7, cy + Math.sin(a) * 7); g.lineTo(cx + Math.cos(a + .12) * L * .6, cy + Math.sin(a + .12) * L * .6); g.lineTo(cx + Math.cos(a) * L, cy + Math.sin(a) * L); g.stroke(); } }
    for (let i = 0; i < 8; i++) { const p = span(t, T, T + .7); if (p <= 0 || p >= 1) continue; const x = cx + (i - 3.5) * 11 * p, y = cy - 20 * p * (i % 3) + 95 * p * p; A(g, 1 - p, () => { g.translate(x, y); g.rotate(i + p * 6); g.fillStyle = '#BFE3F5'; g.beginPath(); g.moveTo(0, -5); g.lineTo(5, 4); g.lineTo(-4, 3); g.fill(); }); }
    const f = span(t, T - .6, T), bx = t < T ? lerp(138, cx, f) : cx - 34 * out(span(t, T, T + .8)), by = t < T ? lerp(G0 - 60, cy, f) - Math.sin(Math.PI * f) * 34 : cy + (G0 - 2 - 9 - cy) * Math.min(1, Math.pow(span(t, T, T + .5), 2)) - Math.abs(Math.sin(span(t, T + .5, T + 1.1) * Math.PI)) * 14 * (1 - span(t, T + .5, T + 1.1));
    s.draw(g, t); m.draw(g, t); if (t > .4) prop(g, 'ball', t < T - .6 ? 104 : bx, t < T - .6 ? G0 - 78 - 10 * span(t, .5, T - .6) : by, 20, { mid: 1, rot: t * 9 * (t < T + 1 ? 1 : 0) });
  } };
});

/* ── 14과 ── */
scene('rain', 'It|is going to|rain', '비가|거야|올', () => {
  const s = new Kid('s', 150).still(.9).into('up', 1.2), T = s.now + .3; s.leave().act('clap', 1.8).still(2); const m = new Kid('m', 256).still(T + .2).act('shock', .5).still(4);
  return { on: [.4, 1.5, T], len: T + 4, still: T + 1, cam: [[0, 1.16, 200, 172]], draw(g, t) {
    const k = smooth(span(t, .2, T)); tint(g, .42 * k, '#8D9BB8'); s.draw(g, t); m.draw(g, t);
    const D = (x, y, L, a) => { g.strokeStyle = `rgba(74,134,196,${a})`; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 2, y + L); g.stroke(); };
    const p0 = span(t, T - .5, T); if (p0 > 0 && p0 < 1) D(150, 100 + p0 * 55, 8, .95);
    const n = Math.round(46 * span(t, T, T + 1)); for (let i = 0; i < n; i++) { const v = (t * 1.5 + i * .377) % 1, x = 44 + (i * 61.7) % 312, y0 = G0 + (i * 13) % 30; D(x, 84 + v * (y0 - 90), 9, .8); if (v > .93) { g.strokeStyle = 'rgba(74,134,196,.6)'; g.lineWidth = 1.4; g.beginPath(); g.ellipse(x, y0, 5, 1.7, 0, 0, 7); g.stroke(); } }
    for (const [x, y, z, d] of [[96, 78, 1.35, -1], [200, 70, 1.7, 1], [304, 80, 1.4, 1], [150, 90, 1.1, -1], [256, 92, 1.1, 1]]) { sky(g, x + d * 230 * (1 - k), y, z, 1, 0); sky(g, x + d * 230 * (1 - k), y, z, span(k, .15, .9), 1); };
  } };
});
scene('win', 'Now we|are going to|win', '이제 우리는|거야|이길', () => {
  const m = new Kid('m', 10).run(1.8).halt(), T = m.now - .7, X = m.x + 12; m.last = 'stop'; m.act('hooray', 1).still(2); const P = [[0, 96], [T + .9, X - 122]];
  const s = new Kid('s', X - 86 - 68 * (T + 1.1)).walk(X - 86), S = s.now;
  s.act('clap', 1.6).still(4);
  return { on: [.3, 1, T], len: Math.max(T + 3.6, S + 1.6), still: T + 1.6, draw(g, t, W, H) {
    const cx = Math.min(m.X(t) + 30, X - 22); camera(g, W, H, t, [[0, 1.18, cx, 180]]); for (let i = 0; i < 5; i++) prop(g, 'tree', 60 + i * 130, G0 - 14, 92 + (i * 31) % 24);
    g.fillStyle = 'rgba(255,255,255,.9)'; for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) if ((r + i) % 2) g.fillRect(X - 14 + r * 7 - i * 1.2, G0 - 6 + i * 6, 7, 6); prop(g, 'stake', X + 34, G0 - 6, 104, { rot: t > T ? Math.sin(t * 9) * .05 : 0 });
    dog(g, t, P, 38); s.draw(g, t, { y: G0 + 10 }); m.draw(g, t);
    for (let i = 0; i < 34; i++) { const p = span(t, T + .35 + ((i * 7) % 11) * .05, T + 2.6 + (i * 5) % 7 * .12); if (p <= 0 || p >= 1) continue; const x = X - 10 + ((i * 47) % 150 - 75) * out(p * 2), y = 150 + (i * 31) % 30 - (52 + (i * 17) % 34) * Math.sin(Math.min(1, p * 2.4) * Math.PI / 2) + 170 * p * p; A(g, 1 - span(p, .8, 1), () => { g.translate(x, y); g.rotate(i + t * 5); g.fillStyle = ['#E26D5A', '#F2B84B', '#7A68AE', '#7DB24A'][i % 4]; g.fillRect(-3, -2, 6, 4); }); }
  } };
});

/* ── 15과 ── */
scene('happy', 'I|was|very happy', '나는|했어|아주 행복', () => {
  const m = new Kid('m', 214).still(1).into('hooray', 1.2), a = m.at.hooray - .9; m.leave().act('hug', 1.2).still(2);
  const s = new Kid('s', 118).still(.2).into('look', a - .9).leave().until(a + .6).act('clap', 2).still(3);
  return { on: [.3, a - .2, a + .4], len: a + 4.6, still: a + .9, cam: [[0, 1.2, 200, 182]], draw(g, t) {
    for (const [x, h, d] of [[60, 34, .5], [92, 26, .9], [158, 30, .3], [262, 32, .2], [292, 40, .6], [330, 30, 1], [350, 24, .4], [276, 24, 1.2]]) { const k = back(span(t, a + d, a + d + .5)); if (k > .02) prop(g, 'flower', x, G0 + (x * 7) % 16 - 4, h * k, { rot: Math.sin(t * 3 + x) * .07 }); }
    s.draw(g, t); m.draw(g, t); const p = span(t, .35, a - .1); prop(g, 'gift', 168, G0 - 2, 38, { sh: 1, rot: Math.sin(t * 22) * .07 * Math.sin(Math.PI * p) }); sparkle(g, t, .4, 168, G0 - 22, 34, 8);
    hearts(g, t, a + .5, 214, 128, 7, 30); sparkle(g, t, a + .2, 214, 150, 66, 12);
  } };
});

/* ── 16과 ── */
function door(g, x, y, w, h, op, inside) { g.fillStyle = '#C89A6E'; g.fillRect(x - w / 2 - 7, y - h - 7, w + 14, h + 7); g.save(); g.beginPath(); g.rect(x - w / 2, y - h, w, h); g.clip(); const c = g.createLinearGradient(0, y - h, 0, y); c.addColorStop(0, '#BFE3F2'); c.addColorStop(.7, '#E9F2D8'); c.addColorStop(.72, '#A9C76A'); c.addColorStop(1, '#BFD47E'); g.fillStyle = c; g.fillRect(x - w / 2, y - h, w, h); if (inside) inside(); g.restore(); const lw = w * (1 - op * .82), sk = op * 12; g.fillStyle = '#8A5637'; g.beginPath(); g.moveTo(x - w / 2, y - h); g.lineTo(x - w / 2 + lw, y - h - sk * .5); g.lineTo(x - w / 2 + lw, y + sk * .6); g.lineTo(x - w / 2, y); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,.12)'; for (const [a, b] of [[.12, .42], [.54, .9]]) g.fillRect(x - w / 2 + lw * .2, y - h + h * a, lw * .6, h * (b - a)); g.fillStyle = '#F2C35B'; g.beginPath(); g.arc(x - w / 2 + lw * .86, y - h * .47, 3.6 * (1 - op * .5), 0, 7); g.fill(); }
scene('close', 'The door|is|closed', '문이|있어|닫혀', () => {
  const T = 2.4, m = new Kid('m', 236).still(9), s = new Kid('s', 128).still(.3).into('look', T); s.leave().act('dunno', .9).still(2);
  return { bg: room, on: [.3, T - .2, T + .1], len: T + 3.4, still: T + .8, cam: [[0, 1.16, 200, 178], [T, 1.34, 210, 178]], draw(g, t) {
    const k = 1 - Math.pow(span(t, 1.1, T), 2.2), sh = t > T && t < T + .25 ? Math.sin(t * 90) * 1.6 : 0; door(g, 236 + sh, 232, 78, 132, k, () => { prop(g, 'tree', 258, 214, 52); m.draw(g, t, { y: 236, s: .86 }); });
    s.draw(g, t, { y: G0 + 4 }); A(g, span(t, T, T + .05) * (1 - span(t, T + .25, T + .6)), () => { g.strokeStyle = DARK; g.lineWidth = 2.6; g.lineCap = 'round'; for (const [x, y, a] of [[284, 120, -.6], [290, 150, 0], [284, 180, .6]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 12, y + Math.sin(a) * 12); g.stroke(); } });
  } };
});

/* ── 17과 ── */
scene('dream', 'I|have|a dream', '나는|있다|꿈이', () => {
  const s = new Kid('s', 136).still(.6).into('sit', 5.6), a = s.at.sit; const fl = new Kid('s', 0).still(9);
  return { on: [.25, a + .3, a + 1.1], len: a + 5.4, still: a + 2.4, cam: [[0, 1.2, 200, 180], [a + .6, 1.16, 200, 170]], draw(g, t) {
    tint(g, .5 * smooth(span(t, .4, a + .6))); s.draw(g, t);
    cloud(g, t, a + .2, 146, G0 - 72, 246, 116, 176, () => { g.save(); g.beginPath(); g.ellipse(0, 4, 74, 50, 0, 0, 7); g.clip(); const c = g.createLinearGradient(0, -50, 0, 56); c.addColorStop(0, '#5B64A8'); c.addColorStop(1, '#B9A7DA'); g.fillStyle = c; g.fillRect(-90, -60, 180, 130); for (let i = 0; i < 9; i++) star(g, -64 + (i * 37) % 130, -36 + (i * 23) % 62, 2 + i % 3 * .6, t + i, .6 + .4 * Math.sin(t * 4 + i), '#FFE7A8'); prop(g, 'moon', 44, 10, 46); const p = smooth(span(t, a + .9, a + 4.4)), x = lerp(-46, 14, p), y = 52 - 34 * p + Math.sin(t * 2) * 2; prop(g, 'balloon', x + 9, y - 26, 34, { rot: .1 }); fl.dir = 1; const f = fl.f(t); g.translate(x - f[2], y - G0); fl.draw(g, t, { s: .42, y: G0, noShadow: 1 }); g.restore(); });
  } };
});

/* ── 18과 ── */
scene('open', 'Have you|opened|it?', '너|열어 봤어?|그걸', () => {
  const s = new Kid('s', 128).still(.3).into('look', .5).leave(), T = s.now + .2; s.until(T).act('clap', 2).still(2); const m = new Kid('m', 292).still(T + .1).act('aha', 1).still(2);
  return { on: [.4, T, T + .8], len: T + 4, still: T + 1.2, cam: [[0, 1.2, 208, 182], [T, 1.4, 208, 188]], draw(g, t) {
    m.draw(g, t); const x = 208, h = 66, w = PROP.gift[0] / PROP.gift[1] * h, cut = .46, sq = t < T ? 1 - .06 * Math.max(0, Math.sin((t - T) * 16)) * span(t, T - .7, T - .5) : 1, k = span(t, T, T + 1.1), im = IMG.gift, [pw, ph] = PROP.gift; shade(g, x, G0 + 6, 38);
    if (k > 0) { g.fillStyle = '#A8485A'; g.beginPath(); g.ellipse(x, G0 + 8 - h * (1 - cut) + 1, w * .42, 5, 0, 0, 7); g.fill(); const up = back(span(t, T + .1, T + .6)); prop(g, 'flower', x, G0 + 2 - 24 * up, 62 * Math.max(.05, up), { rot: Math.sin(t * 3) * .06 }); }
    g.drawImage(im, 0, ph * cut, pw, ph * (1 - cut), x - w / 2, G0 + 8 - h * (1 - cut) * sq, w, h * (1 - cut) * sq);
    A(g, 1 - span(k, .85, 1), () => { g.translate(x + 64 * k, G0 + 8 - h * (1 - cut) * sq - h * cut / 2 - 92 * Math.sin(Math.min(1, k * 1.15) * Math.PI) * .9); g.rotate(k * 3.4); g.drawImage(im, 0, 0, pw, ph * cut, -w / 2, -h * cut / 2, w, h * cut); });
    s.draw(g, t); sparkle(g, t, T + .15, x, G0 - 60, 52, 12); hearts(g, t, T + .5, x, G0 - 80, 5, 22);
  } };
});
scene('meet', 'I|have met|her', '나는|만난 적 있다|그 애를', () => {
  const s = new Kid('s', 14).walk(160), m = new Kid('m', 396, -1).walk(232), T = Math.max(s.now, m.now); s.until(T).wave(1.4).still(2); m.until(T + .15).wave(1.1).still(2);
  return { on: [.4, T - .2, T + .5], len: T + 4.2, still: T + 1.2, cam: [[0, 1.12, 200, 180], [T, 1.36, 198, 188]], draw(g, t) {
    const dots = (x0, x1, col) => { for (let i = 0, n = Math.abs(x1 - x0) / 13; i < n; i++) { g.fillStyle = col; g.beginPath(); g.ellipse(x0 + Math.sign(x1 - x0) * i * 13, G0 + 14 + (i % 2) * 5, 3.4, 1.8, 0, 0, 7); g.fill(); } }; dots(20, s.X(t) - 8, 'rgba(217,84,63,.75)'); dots(390, m.X(t) + 10, 'rgba(122,104,174,.75)');
    const k = back(span(t, T - .1, T + .3)); A(g, .25 * k, () => { g.fillStyle = '#F2B84B'; g.beginPath(); g.ellipse(197, G0 + 4, 74 * k, 15 * k, 0, 0, 7); g.fill(); }); s.draw(g, t); m.draw(g, t); heart(g, 196, 122, 9 * k * (1 + .06 * Math.sin(t * 8)), 0, 1);
  } };
});

/* ── 19과 ── */
scene('haveto', 'You|have to|come alone', '너는|해야 한다|혼자 와야', () => {
  const s = new Kid('s', 20).walk(196, { rate: .62 }), a = s.now; s.act('worry', .9).act('dunno', .4).still(2);
  return { on: [.4, 1.7, 3], len: a + 3.4, still: 2.6, cam: [[0, 1.2, 190, 180], [a, 1.36, 196, 188]], draw(g, t) {
    const x = s.X(t), w = t < a - .3, b = Math.abs(Math.sin(t * 6.2)) * (w ? 2 : 0), f = smooth(span(t, a - .75, a - .2)); prop(g, 'pack', x - 23 * (1 - f), G0 - 20 + b, lerp(62, 70, f), { sx: lerp(.78, 1.12, f), rot: lerp(-.12, 0, f) + (w ? Math.sin(t * 6.2) * .03 : 0) }); s.draw(g, t, { up: b * .4, rot: .05 * (1 - f) });
    g.strokeStyle = '#A07CC0'; g.lineWidth = 5.4; g.lineCap = 'round'; if (f < .5) { g.beginPath(); g.moveTo(x - 9, G0 - 50 + b); g.quadraticCurveTo(x + 8, G0 - 47 + b, x + 7, G0 - 30 + b); g.stroke(); } else for (const q of [-1, 1]) { g.beginPath(); g.moveTo(x + q * 15, G0 - 49); g.quadraticCurveTo(x + q * 14, G0 - 38, x + q * 17, G0 - 27); g.stroke(); }
    for (let i = 0; i < 2; i++) { const p = (t * .8 + i * .5) % 1; A(g, (w ? 1 : .4) * Math.sin(p * Math.PI), () => { g.fillStyle = '#7FB7E0'; g.beginPath(); g.ellipse(x + 20 + p * 8, G0 - 74 - 6 * p + 14 * p * p, 2.2, 3.4, -.5, 0, 7); g.fill(); }); }
  } };
});

/* ── 20과 ── */
scene('break', "Let's|have|a break", '우리|하자|좀 쉬', () => {
  const s = new Kid('s', 8).walk(166), a = s.now; s.into('sit', 3.2); const T = s.at.sit; const m = new Kid('m', 60).walk(252), b = m.now; m.act('hug', 1.2).still(4);
  return { on: [a, T - .4, T + .1], len: T + 3.2, still: T + 1, cam: [[0, 1.16, 200, 180], [T, 1.32, 206, 188]], draw(g, t) {
    prop(g, 'tree', 330, G0 - 4, 128); prop(g, 'cushion', 166, G0 + 7, 17); m.draw(g, t, { y: G0 - 5 }); s.draw(g, t, { up: -5 * smooth(span(t, T - .5, T)) });
    const n = 14, x1 = Math.min(s.X(t), 166); for (let i = 0; i < n; i++) { const x = 18 + i * 10; if (x < x1 - 8) { g.fillStyle = 'rgba(217,84,63,.6)'; g.beginPath(); g.ellipse(x, G0 + 18 + (i % 2) * 5, 3.2, 1.7, 0, 0, 7); g.fill(); } }
    A(g, span(t, T - .3, T), () => { g.strokeStyle = 'rgba(217,84,63,.45)'; g.lineWidth = 2; for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(188 + i * 11 + (i > 0 ? 0 : 0), G0 + 18 + (i % 2) * 5, 3.2, 1.7, 0, 0, 7); g.stroke(); } });
    for (let i = 0; i < 3; i++) { const p = ((t - T) / 2.4 + i / 3) % 1; if (t > T) A(g, Math.sin(p * Math.PI) * .8, () => { g.strokeStyle = '#8FB9D8'; g.lineWidth = 2.4; g.lineCap = 'round'; const x = 120 + p * 110, y = 140 + i * 17; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 12, y - 6, x + 24, y); g.quadraticCurveTo(x + 32, y + 4, x + 38, y - 2); g.stroke(); }); }
  } };
});
