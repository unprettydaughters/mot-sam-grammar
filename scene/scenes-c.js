/* ── 21과 ── */
scene('get', 'I|got|a book', '나는|생겼다|책이', () => {
  const m = new Kid('m', 214).still(.5), a0 = m.now, sh = 'm_hug', q = META[sh].seq; m.put(sh, q.slice(0, q.indexOf(33) + 1)); const a = m.now; m.put(sh, [...R(32, 20), ...R(21, 33)], { mix: 0 }); const T = m.now; m.put(sh, R(34, 54), { mix: 0 }); m.put(sh, [...R(55, 84), ...R(83, 55), ...R(56, 84), ...R(83, 55)], { mix: 0 });
  const s = new Kid('s', 112).still(a0).into('look', T - a0 + .1).leave().act('clap', 1.4).still(2);
  return { on: [.25, T - .1, T + .6], len: T + 3.6, still: T + 1, cam: [[0, 1.2, 206, 180], [T, 1.34, 204, 186]], draw(g, t) {
    const p = span(t, a - .5, T), e = p * p * (3 - 2 * p), x = lerp(396, 214, e), y = lerp(110, G0 - 48, e) - Math.sin(Math.PI * e) * 26, c = smooth(span(t, T, T + .5));
    A(g, .85 * (1 - span(t, T + .8, T + 1.3)) * span(t, .4, .8), () => { g.strokeStyle = LAV; g.lineWidth = 2.6; g.setLineDash([7, 6]); g.beginPath(); g.ellipse(214, G0 - 53, 58 + 6 * (1 - c) * Math.sin(p * 3), 72, 0, 0, 7); g.stroke(); });
    s.draw(g, t); m.draw(g, t); if (p > 0) { for (let i = 1; i < 5 && p < 1; i++) { const q = clamp(p - i * .045), f = q * q * (3 - 2 * q); star(g, lerp(396, 214, f) + 8, lerp(110, G0 - 48, f) - Math.sin(Math.PI * f) * 26 - 14, 5 - i * .7, i, .7 - i * .12); } prop(g, 'book', lerp(x, 215, c), lerp(y, G0 - 34, c), 33, { rot: lerp((1 - e) * 1.1, -.05, c) }); }
    if (t > T - .2) m.hands(g, t); sparkle(g, t, T + .1, 214, G0 - 52, 44, 10);
  } };
});
scene('tired', 'I|get|tired', '나는|된다|피곤하게', () => {
  const s = new Kid('s', 40).walk(112, { stop: false }).walk(154, { stop: false, rate: .72 }).walk(212, { rate: .52 }), a = s.now; s.into('sit', 3); const T = s.at.sit;
  return { on: [.4, a - 1.2, T - .3], len: T + 2.8, still: T + .9, cam: [[0, 1.16, 196, 178], [a, 1.2, 200, 180], [T, 1.34, 208, 188]], draw(g, t) {
    const x = s.X(t), dn = smooth(span(t, T - .55, T)), y = G0 - 104 + 27 * dn, v = Math.max(.07, 1 - span(t, .2, T - .3) * .93), col = v > .55 ? '#7DB24A' : v > .25 ? '#F2B84B' : '#E2543F'; s.draw(g, t);
    A(g, span(t, .1, .5), () => { g.fillStyle = '#fff'; g.strokeStyle = DARK; g.lineWidth = 2.2; g.beginPath(); g.roundRect(x - 19, y - 9, 36, 18, 4.5); g.fill(); g.stroke(); g.fillStyle = DARK; g.fillRect(x + 18, y - 4, 3.4, 8); g.fillStyle = col; if (v > .1 || Math.sin(t * 10) > 0) { g.beginPath(); g.roundRect(x - 16, y - 6, 30 * v, 12, 2.4); g.fill(); } });
  } };
});

/* ── 22과 ── */
scene('walk', "I'll|take|a walk", '나는|할래|산책', () => {
  const m = new Kid('m', 150).walk(560, { stop: false }), s = new Kid('s', 92).still(.35).walk(520, { stop: false });
  return { on: [.3, 1, 1.8], len: 7, still: 3, draw(g, t, W, H) {
    const cx = (m.X(t) + s.X(t)) / 2 + 22; camera(g, W, H, t, [[0, 1.22, cx, 183]]); for (let i = 0; i < 9; i++) prop(g, 'tree', 40 + i * 104 + (i * 43) % 30, G0 - 14, 94 + (i * 37) % 24); for (let i = 0; i < 14; i++) if (i % 3) prop(g, 'tuft', i * 57 + (i * 29) % 24, G0 + 1, 11);
    m.draw(g, t, { y: G0 - 3 }); s.draw(g, t, { y: G0 + 4 }); for (let i = 0; i < 14; i++) prop(g, i % 2 ? 'flower' : 'tuft', i * 61 + (i * 23) % 30, G0 + 27 + (i % 3) * 3, i % 2 ? 23 : 16, { rot: Math.sin(t * 2 + i) * .05 });
  } };
});

/* ── 25과 ── */
const school = (g, x, y, h = 128) => { prop(g, 'stake', x + 46, y - 4, h * .98); prop(g, 'house', x, y, h); };
scene('to', 'I go|to|school', '나는 간다|로|학교', () => {
  const s = new Kid('s', 30).walk(240), T = s.now; s.act('clap', 1).still(2);
  return { on: [.4, T - 1.1, T - .3], len: T + 2.8, still: T - .2, cam: [[0, 1.14, 200, 180], [T, 1.2, 214, 182]], draw(g, t) {
    school(g, 296, G0 - 4); arrow(g, 48, G0 + 20, 296, G0 + 20, clamp((s.X(t) - 40) / 200) * .8 + .2 * smooth(span(t, T - .7, T)), { w: 6 }); const k = span(t, T - .4, T); A(g, .8 * k * (1 - span(t, T + .5, T + 1)), () => { g.strokeStyle = RED; g.lineWidth = 3; g.beginPath(); g.ellipse(296, G0 + 20, 14 + 16 * span(t, T - .1, T + .9), 5 + 5 * span(t, T - .1, T + .9), 0, 0, 7); g.stroke(); }); s.draw(g, t);
  } };
});
scene('give', 'Give|this|to him', '줘|이거|걔한테', () => {
  const sh = 'm_hug', m = new Kid('m', 262, 1); m.put(sh, [...R(60, 84), ...R(83, 55)]); m.put(sh, R(54, 33), { mix: 0 }); const T = m.now; m.put(sh, [...R(32, 20), ...R(21, 33), ...R(32, 20)], { mix: 0 }); m.put(sh, R(18, 0), { mix: 0 }); m.last = 'act'; m.still(3); const G = T + .15, C = G + .8;
  const s = new Kid('s', 138).still(.4).into('look', G - 1).leave(); s.into('clap', 2.4).leave().still(2); const cl = s.at.clap;
  return { on: [T - .1, T + .5, Math.max(C, cl)], len: C + 3.4, still: C + .5, cam: [[0, 1.22, 200, 182], [C, 1.36, 190, 188]], draw(g, t) {
    const c = smooth(span(t, T - .5, T)), G1 = Math.max(G, cl - .8), e = smooth(span(t, G1, G1 + .8)), x = lerp(lerp(263, 252, c), 138, e), y = lerp(lerp(G0 - 34, G0 - 48, c), G0 - 22, e) - Math.sin(Math.PI * e) * 34; m.draw(g, t); s.draw(g, t);
    arrow(g, 240, G0 - 116, 164, G0 - 112, out(span(t, G1 - .1, G1 + .6)), { w: 5, a: 1 - span(t, G1 + 1.4, G1 + 1.8) }); prop(g, 'gift', x, y, 32 + 2 * e); if (t < T + .1) m.hands(g, t); if (e > .95) s.hands(g, t); hearts(g, t, G1 + .9, 138, 164, 6, 22);
  } };
});

/* ── 26과 ── */
scene('sit', 'I just want|to|sit down', '나는 그냥 싶다|고|앉', () => {
  const s = new Kid('s', 6).walk(204), a = s.now; s.into('sit', 3); const T = s.at.sit;
  return { on: [.5, a, T - .35], len: T + 2.9, still: T + .7, cam: [[0, 1.2, 190, 182], [T, 1.42, 204, 192]], draw(g, t) {
    const k = span(t, T - .25, T), sq = k > 0 && t < T + .5 ? 1 - .22 * Math.sin(span(t, T - .25, T + .5) * Math.PI) : 1; prop(g, 'cushion', 204, G0 + 9, 23, { sy: sq, sx: 2 - sq, sh: .8 }); arrow(g, 262, G0 - 92, 262, G0 - 22, out(span(t, T - .9, T - .1)), { a: 1 - span(t, T + 1.2, T + 1.6) }); s.draw(g, t, { up: -4 * smooth(span(t, T - 1.6, T - .4)), noShadow: k > 0 });
    for (const q of [-1, 1]) for (let i = 0; i < 2; i++) { const p = span(t, T - .15, T + .45); if (p > 0 && p < 1) A(g, 1 - p, () => { g.fillStyle = '#fff'; g.beginPath(); g.arc(204 + q * (34 + 18 * out(p) + i * 7), G0 + 2 - i * 5 - p * 5, 4.4 - i, 0, 7); g.fill(); }); }
  } };
});
scene('remember', 'I|remember|locking it', '나는|기억난다|잠근 것이', () => {
  const m = new Kid('m', 128).still(.4).into('think', 1.5), a = m.at.think0; m.leave().act('aha', 1).still(2); const b = m.at.aha - .45, sm = new Kid('m', 0).still(9);
  return { on: [.25, a + .9, a + 2.4], len: b + 3, still: a + 3, cam: [[0, 1.2, 196, 178]], draw(g, t) {
    m.draw(g, t); cloud(g, t, a + .3, 140, G0 - 104, 258, 124, 186, () => { g.save(); g.beginPath(); g.ellipse(0, 4, 78, 54, 0, 0, 7); g.clip(); g.fillStyle = '#F6E9D6'; g.fillRect(-90, -60, 180, 130); g.fillStyle = '#D9B48C'; g.fillRect(-90, 42, 180, 40); const c = span(t, a + 1.1, a + 2), L = span(t, a + 2.2, a + 2.5); g.translate(0, 46); g.scale(.62, .62); door(g, 26, 0, 74, 126, 1 - c); g.translate(-38 - sm.f(t)[2], 4 - G0); sm.draw(g, t, { s: .98, noShadow: 1 }); g.translate(38 + sm.f(t)[2], G0 - 4); A(g, span(t, a + 2, a + 2.15), () => { const x = 50, y = -40; g.strokeStyle = '#8E8A86'; g.lineWidth = 5; g.beginPath(); g.arc(x, y - 6 - 9 * (1 - L), 9, Math.PI, 0); g.lineTo(x + 9, y + (1 - L) * -5); g.stroke(); g.fillStyle = '#F2B84B'; g.beginPath(); g.roundRect(x - 14, y - 4, 28, 23, 5); g.fill(); g.fillStyle = DARK; g.beginPath(); g.arc(x, y + 6, 3, 0, 7); g.fill(); }); sparkle(g, t, a + 2.45, 50, -36, 26, 7); g.restore(); });
    arrow(g, 214, 92, 172, 104, 0); sparkle(g, t, b, 128, G0 - 116, 24, 7);
  } };
});

/* ── 27과 ── */
scene('for', 'This|is|for you', '이건|야|네 거', () => {
  const sh = 'm_hug', m = new Kid('m', 140, -1); m.put(sh, [...R(60, 84), ...R(83, 55)]); m.put(sh, R(54, 33), { mix: 0 }); const T = m.now; for (let i = 0; i < 6; i++) m.put(sh, [...R(32, 20), ...R(21, 33)], { mix: 0 });
  const s = new Kid('s', 268, -1).still(.6).into('look', T - .4).leave().act('clap', 2).still(2);
  return { on: [.4, T - .1, T + .7], len: T + 4, still: T + 1.3, cam: [[0, 1.22, 200, 182], [T + .5, 1.32, 206, 186]], draw(g, t) {
    const c = smooth(span(t, T - .5, T)); s.draw(g, t); m.draw(g, t); prop(g, 'gift', lerp(141, 154, c), lerp(G0 - 34, G0 - 47, c), 34); if (t < T + .1) m.hands(g, t);
    for (let i = 0; i < 7; i++) { const p = ((t - T - .2) / 1.7 - i / 7); if (p < 0) continue; const q = p % 1; if (t > T + 3.6) continue; heart(g, lerp(182, 246, q), G0 - 62 - Math.sin(Math.PI * q) * 16, 4.4 + 2.2 * q, Math.PI / 2 * -.0, Math.min(1, q * 6, (1 - q) * 6)); } hearts(g, t, T + 1.5, 268, 158, 5, 20);
  } };
});
function clock(g, x, y, h, turn) { prop(g, 'clock', x, y, h, { sh: .8 }); const cx = x, cy = y - h * .555; for (const [L, w, r] of [[h * .19, 4.4, turn / 12], [h * .28, 3, turn]]) { g.save(); g.translate(cx, cy); g.rotate(r * 6.283); g.strokeStyle = DARK; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -L); g.stroke(); g.restore(); } g.fillStyle = RED; g.beginPath(); g.arc(cx, cy, 3.6, 0, 7); g.fill(); }
scene('wait', "I'm|waiting|for you", '나는|기다린다|너를', () => {
  const s = new Kid('s', 168).still(.3).act('look', .4).into('sit', .6).leave(); const T = s.now + .8; s.into('look', .9).leave().act('clap', 1.4).still(2);
  const m = new Kid('m', 420, -1); m.put('m_walk', Array(Math.max(1, Math.round((T - 1.3) * FPS))).fill(0), { mix: 0, scale: 0 }); m.x = 420; m.last = 'walk'; m.walk(246); const E = m.now; m.wave(.6).still(3);
  return { on: [.3, 1.1, E - .5], len: E + 2.8, still: 2.6, cam: [[0, 1.2, 176, 182], [T, 1.2, 176, 182], [E, 1.26, 186, 184]], draw(g, t) {
    clock(g, 92, G0 - 2, 104, 9 + span(t, .4, E - .6) * 3); s.draw(g, t); if (t > T - 1.4) m.draw(g, t); hearts(g, t, E - .1, 206, 160, 5, 14);
  } };
});

/* ── 28과 ── */
scene('in', 'in|your bag', '안에|네 가방', () => {
  const s = new Kid('s', 108).still(.3).into('up', .4).leave(), T = 1.9; s.into('look', .7).leave().act('clap', 1.2).still(2);
  return { on: [T, T + .9], len: 6.2, still: T + 1.1, cam: [[0, 1.2, 200, 182], [T, 1.38, 214, 186]], draw(g, t) {
    const x = 236, y = G0 + 6, h = 122, p = span(t, .7, T), e = p < 1 ? p * p : 1, b = t > T ? Math.exp(-(t - T) * 5) * Math.sin((t - T) * 18) * .05 : 0; s.draw(g, t); prop(g, 'bag', x, y, h, { sh: 1, sy: 1 - b, sx: 1 + b });
    const by = lerp(84, y - 13, e); g.save(); if (by > y - 40) { } prop(g, 'book', x, by, 52, { rot: lerp(-.5, .06, e) }); g.restore(); prop(g, 'bagF', x, y, h, { sy: 1 - b, sx: 1 + b });
    A(g, span(t, T + .1, T + .4), () => { g.strokeStyle = LAV; g.lineWidth = 3; g.setLineDash([8, 6]); g.lineDashOffset = -t * 9; g.beginPath(); g.ellipse(x, y - 40, 58, 50, 0, 0, 7); g.stroke(); }); arrow(g, x + 62, 104, x + 62, 158, out(span(t, .9, T)), { a: 1 - span(t, T + .3, T + .7) });
  } };
});

/* ── 29과 ── */
scene('at', "I'm|at|school", '나는|에 있다|학교', () => {
  const s = new Kid('s', 200).still(9), T = 1.9;
  return { on: [.4, T, T + .7], len: 6.2, still: T + 1.4, cam: [[0, .82, 200, 152], [1, .82, 200, 152], [T + 1.2, 1.36, 206, 186]], draw(g, t) {
    for (const [x, h] of [[-20, 70], [44, 84], [360, 78], [430, 92]]) prop(g, 'tree', x, G0 - 12, h); prop(g, 'house2', 104, G0 - 10, 74); school(g, 262, G0 - 6, 118); s.draw(g, t, { y: G0 + 8 });
    const p = span(t, 1, T), y = lerp(60, G0 - 88, p * p) - Math.abs(Math.sin(span(t, T, T + .5) * Math.PI)) * 9; A(g, span(t, .9, 1.1), () => { g.fillStyle = RED; g.beginPath(); g.arc(200, y - 20, 13, Math.PI * .87, Math.PI * .13); g.lineTo(200, y + 6); g.closePath(); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(200, y - 21, 5.2, 0, 7); g.fill(); });
    for (let i = 0; i < 2; i++) { const q = span(t, T + i * .3, T + 1 + i * .3); if (q > 0 && q < 1) A(g, 1 - q, () => { g.strokeStyle = RED; g.lineWidth = 3; g.beginPath(); g.ellipse(200, G0 + 9, 16 + 46 * q, 4 + 11 * q, 0, 0, 7); g.stroke(); }); } A(g, span(t, T, T + .1), () => { g.fillStyle = RED; g.beginPath(); g.ellipse(200, G0 + 14, 5, 2.4, 0, 0, 7); g.fill(); });
  } };
});
scene('look', 'Look|at|me', '봐|를|나', () => {
  const m = new Kid('m', 262).still(.6).wave(1.6).still(3), s = new Kid('s', 138); s.face(-1).into('look', .7).leave(); s.face(1).into('look', 2.2); const T = s.at.look; s.leave().still(2);
  return { on: [T - .3, T + .15, T + .7], len: T + 3.6, still: T + .9, cam: [[0, 1.2, 200, 182], [T, 1.34, 202, 186]], draw(g, t) {
    m.draw(g, t); s.draw(g, t); const k = out(span(t, T, T + .7)), a = 1 - span(t, T + 2, T + 2.4); A(g, a * k * .9, () => arrow(g, 162, G0 - 60, 232, G0 - 82, k, { col: LAV, w: 4.6, dash: 8 })); const q = span(t, T + .6, T + 1); A(g, q * a, () => { g.strokeStyle = LAV; g.lineWidth = 2.6; g.beginPath(); g.arc(262, G0 - 82, 33 - 5 * out(q), 0, 7); g.stroke(); });
  } };
});

/* ── 30과 ── */
scene('on', 'The book|is on|the table', '책이|위에 있다|탁자', () => {
  const T = 2, s = new Kid('s', 124).still(.3).into('up', .7).leave().act('look', .6).act('clap', .9).still(2);
  return { bg: room, on: [.4, T, T + .8], len: 6, still: T + 1, cam: [[0, 1.16, 200, 178], [T, 1.34, 204, 184]], draw(g, t) {
    const x = 246, top = G0 - 60, p = span(t, .5, T), y = lerp(96, top + 7, p * p), b = t > T ? Math.exp(-(t - T) * 6) * Math.sin((t - T) * 20) : 0; s.draw(g, t); shade(g, x, G0, 60); prop(g, 'table', x, G0 + 2, 64); A(g, .35 * p, () => { g.fillStyle = '#5b3a24'; g.beginPath(); g.ellipse(x, top + 7, 22, 3.2, 0, 0, 7); g.fill(); }); prop(g, 'book', x, y, 46, { sy: 1 - b * .05 });
    A(g, span(t, T, T + .15), () => { g.strokeStyle = RED; g.lineWidth = 4; g.lineCap = 'round'; const w = 34 * out(span(t, T, T + .35)); g.beginPath(); g.moveTo(x - w, top + 9); g.lineTo(x + w, top + 9); g.stroke(); });
  } };
});

/* ── 31과 ── */
scene('off', 'get|off|the bus', '내린다|에서|버스', () => {
  const T = 1.9, D = 168, s = new Kid('s', D, -1); s.still(T).walk(78); const E = s.now; s.wave(1).still(2);
  return { on: [T - .2, T + .6, T + 1.4], len: E + 2.6, still: T + 1, cam: [[0, 1.12, 200, 178], [T, 1.12, 200, 178], [E, 1.2, 184, 182]], draw(g, t) {
    const px = PROP.bus[0] / PROP.bus[1], h = 132, w = h * px, door0 = .212, bx = key(t, [[0, -190], [1.45, D - w * door0 + 0]], (v) => out(v)) + 460 * Math.pow(span(t, E - .5, E + 2), 2), mv = t < 1.4 || t > E - .5, j = mv ? Math.sin(t * 30) * .8 : 0; prop(g, 'bus', bx, G0 - 2 + j, h, { sh: 1 });
    const dw = w * 56 / 340, dh = h * 93 / 193, dx = bx + w * (214 / 340 - .5), dy = G0 - 2 - h + j + h * 28 / 193, op = smooth(span(t, 1.45, 1.8)) * (1 - smooth(span(t, E - .95, E - .6))), st = span(t, T + .05, T + .6), e = smooth(st);
    if (op > .01) {   // 문이 옆으로 접히고, 안에 서 있던 삼돌이가 보인다
      g.save(); g.beginPath(); g.roundRect(dx, dy, dw, dh, 5); g.clip(); const q = g.createLinearGradient(0, dy, 0, dy + dh); q.addColorStop(0, '#FBE3A6'); q.addColorStop(1, '#D19A4A'); g.fillStyle = '#6B4A2E'; g.fillRect(dx, dy, dw, dh); g.fillStyle = q; g.fillRect(dx + 2.5, dy + 2.5, dw - 5, dh - 4); if (st <= 0) s.draw(g, t, { y: dy + dh - 2, s: .68, noShadow: 1 }); g.restore();
      const I = IMG.bus, ix = I.width / 340, iy = I.height / 193; g.drawImage(I, 214 * ix, 28 * iy, 56 * ix, 93 * iy, dx - dw * .24 * op, dy, dw * (1 - op * .72), dh);
    }
    if (st > 0) s.draw(g, t, { y: lerp(dy + dh - 2, G0, e) - 9 * Math.sin(Math.PI * st), s: lerp(.68, 1, e), noShadow: st < .8 });
    arrow(g, D - 8, G0 + 22, 92, G0 + 22, smooth(span(t, T + .1, E - .4)), { a: 1 - span(t, E + .4, E + .9) });
  } };
});

/* ── 32과 ── */
/* listen: 걸어온 길이 to의 화살표가 되고, 손을 귀에 대면(T) 음표가 귀로 들어간다 */
scene('listen', 'I came|to|listen', '나는 왔다|쪽으로|듣기', () => {
  const m = new Kid('m', 24).walk(176), e = m.now; m.still(.25).into('listen', 2.2); const T = m.at.listen0 + 20 / FPS, Z = m.now; m.leave().still(1.5);
  return { on: [.4, e - .9, T], len: Z + 1.9, still: T + 1.2, cam: [[0, 1.14, 200, 180], [e, 1.2, 208, 180], [T + .4, 1.36, 212, 182]], draw(g, t) {
    arrow(g, 40, G0 + 21, 176, G0 + 21, clamp((m.X(t) - 44) / 132), { w: 6, a: 1 - span(t, T + .3, T + .8) }); m.draw(g, t);
    for (let i = 0; i < 16; i++) { const v = (t - .2 - i * .42) / 2.4; if (v <= 0 || v >= 1 || t > Z + .5) continue; const k = smooth(span(t, T - .2, T + .3)), x = lerp(392, lerp(250, 194, k), v), y = lerp(112, lerp(126, G0 - 78, k), v) + Math.sin(v * 10 + i) * 9 * (1 - v); note(g, x, y, 1.35 * (1 - .6 * k * v * v), Math.sin(v * 8 + i) * .25, Math.min(1, v * 6, (1 - v) * 12) * (1 - span(t, Z, Z + .5)), i % 3 ? LAV : RED); }
    for (let i = 0; i < 2; i++) { const p = ((t - T) * 1.1 + i * .5) % 1; if (t > T + .2 && t < Z) A(g, (1 - p) * .7, () => { g.strokeStyle = LAV; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.arc(190, G0 - 79, 32 - 18 * p, -.8, .5); g.stroke(); }); }
  } };
});

/* ── 33과 ── */
scene('with', 'go|with|my sister', '간다|같이|언니랑', () => {
  const m = new Kid('m', 170).walk(600, { stop: false, rate: .85 }), s = new Kid('s', 0).walk(256, { stop: false, rate: 1.6 }); const T = s.now; s.walk(256 + 330, { stop: false, rate: .85 });
  return { on: [.4, T - .15, T + .7], len: T + 4, still: T + 1.2, draw(g, t, W, H) {
    const cx = m.X(t) - 8; camera(g, W, H, t, [[0, 1.2, cx, 182], [T, 1.2, cx, 182], [T + .8, 1.34, cx - 8, 187]]); for (let i = 0; i < 9; i++) prop(g, 'tree', 60 + i * 116, G0 - 14, 94 + (i * 37) % 24);
    const x = (m.X(t) + s.X(t)) / 2, k = back(span(t, T - .1, T + .4)); A(g, .9 * span(t, T - .1, T + .2), () => { g.strokeStyle = LAV; g.lineWidth = 2.8; g.setLineDash([8, 6]); g.lineDashOffset = -t * 9; g.beginPath(); g.ellipse(x + 4, G0 - 50, 66 * k, 70 * k, 0, 0, 7); g.stroke(); g.fillStyle = 'rgba(122,104,174,.10)'; g.fill(); }); m.draw(g, t, { y: G0 - 3 }); s.draw(g, t, { y: G0 + 4 }); for (let i = 0; i < 12; i++) prop(g, i % 2 ? 'flower' : 'tuft', i * 71, G0 + 28, i % 2 ? 22 : 16); hearts(g, t, T + .2, x, 128, 4, 6);
  } };
});

/* ── 34과 ── */
scene('by', 'sit|by|the window', '앉는다|곁에|창문', () => {
  const s = new Kid('s', 10).walk(150), a = s.now; s.into('sit', 3.4); const T = s.at.sit;
  return { bg: room, on: [T - .4, T + .2, T + .9], len: T + 3.2, still: T + 1.2, cam: [[0, 1.16, 200, 176], [T, 1.36, 196, 180]], draw(g, t) {
    prop(g, 'winwall', 236, 224, 128); A(g, .5, () => { g.fillStyle = '#FFF4CE'; g.beginPath(); g.moveTo(196, 234); g.lineTo(278, 234); g.lineTo(236, 276); g.lineTo(122, 276); g.fill(); }); prop(g, 'cushion', 150, G0 + 9, 20); s.draw(g, t, { up: -4 * smooth(span(t, T - .5, T)), noShadow: t > T - .3 });
    A(g, span(t, T + .2, T + .5), () => { g.strokeStyle = LAV; g.lineWidth = 2.8; g.setLineDash([8, 6]); g.lineDashOffset = -t * 9; g.beginPath(); g.roundRect(114, 88, 190, 176, 40); g.stroke(); });
  } };
});

/* ── 35과 ── */
scene('from', 'come|from|school', '온다|에서|학교', () => {
  const s = new Kid('s', 104); s.put('s_breathe', Array(Math.round(.7 * FPS)).fill(0), { mix: 0 }); s.last = 'rest'; s.walk(262); const T = s.now; s.wave(1).still(2);
  return { on: [.9, 1.9, 2.7], len: T + 2.6, still: 2.4, cam: [[0, 1.2, 176, 182], [T, 1.2, 186, 182]], draw(g, t) {
    school(g, 98, G0 - 8); A(g, 1 - span(t, .3, .7), () => {}); s.draw(g, t); const k = span(t, .5, .9), q = (t * .9) % 1; A(g, k, () => { g.fillStyle = RED; g.beginPath(); g.ellipse(98, G0 + 20, 8, 4.6, 0, 0, 7); g.fill(); g.strokeStyle = RED; g.lineWidth = 2.6; g.globalAlpha *= 1 - q; g.beginPath(); g.ellipse(98, G0 + 20, 8 + 18 * q, 4.6 + 8 * q, 0, 0, 7); g.stroke(); }); arrow(g, 98, G0 + 20, 272, G0 + 20, clamp((s.X(t) - 112) / 150), { w: 6 });
  } };
});

/* ── 36과 ── */
scene('about', 'This book|is about|a dog', '이 책은|에 대한 이야기다|개', () => {
  const s = new Kid('s', 92).still(.6).into('look', 1).leave().act('clap', 1).still(4);
  return { on: [.4, 1.3, 2.2], len: 6.6, still: 3, cam: [[0, 1.16, 200, 176], [1.4, 1.2, 202, 180]], draw(g, t) {
    s.draw(g, t); const x = 236, y = G0 - 30, k = back(span(t, .9, 1.6)), it = [['book', 34], ['ball', 24], ['house', 34], ['flower', 30], ['balloon', 36]], P = it.map(([n, h], i) => { const a = t * 1.15 + i / it.length * 6.283; return [n, h, x + Math.cos(a) * 88 * k, y + Math.sin(a) * 27 * k, Math.sin(a)]; }); const dr = (f) => P.filter((p) => (p[4] > 0) === f).sort((a, b) => a[4] - b[4]).forEach(([n, h, X, Y, d]) => prop(g, n, X, Y + h / 2, h * (1 + d * .16) * k, { sh: 0 }));
    A(g, .8 * span(t, 1, 1.5), () => { g.strokeStyle = LAV; g.lineWidth = 2.6; g.setLineDash([8, 7]); g.lineDashOffset = -t * 40; g.beginPath(); g.ellipse(x, y, 88 * k, 27 * k, 0, 0, 7); g.stroke(); }); if (k > .02) dr(false); shade(g, x, G0, 24); prop(g, 'dog', x, G0, 62, { sy: 1 - .015 * Math.sin(t * 4), rot: Math.sin(t * 2) * .03 }); if (k > .02) dr(true);
  } };
});
scene('think', 'What are you|thinking|about?', '뭘 하고 있어?|생각|무슨', () => {
  const m = new Kid('m', 148).still(.2).into('think', 4), a = m.at.think0; m.leave().still(1); const s = new Kid('s', 410, -1); s.put('s_walk', [0], { mix: 0 }); s.last = 'walk'; s.x = 330; s.walk(236); const T = s.now; s.act('tilt', 1.2).still(4);
  return { on: [T, T + .8, T + 1.6], len: 7.6, still: T + 1.6, cam: [[0, 1.16, 200, 170]], draw(g, t) {
    m.draw(g, t); s.draw(g, t); cloud(g, t, a + .5, 162, G0 - 106, 246, 102, 150, () => { const L = ['roll', 'moon', 'dog', 'balloon'], q = t * .75; for (let i = 0; i < 4; i++) { const p = ((i - q) % 4 + 4) % 4, x = (p - 1) * 46; if (p > 2.6) continue; const a2 = Math.min(1, p * 1.6, (2.4 - p) * 1.6); prop(g, L[i], x - 6, 6 + Math.sin(t * 3 + i) * 2, 34 * (.75 + .25 * (1 - Math.abs(p - 1.2))), { a: clamp(a2), mid: 1 }); } });
  } };
});

/* ── 37과 ── */
scene('under', 'under|the table', '아래에|탁자', () => {
  const T = 2.1, s = new Kid('s', 104).still(.9).into('look', 1.6).leave().act('clap', .9).still(2);
  return { bg: room, on: [T, T + .8], len: 5.8, still: T + 1.2, cam: [[0, 1.14, 200, 178], [T, 1.3, 202, 186]], draw(g, t) {
    const x = 240; s.draw(g, t); shade(g, x, G0, 74); dog(g, t, [[.4, 392], [T, x]], 44, { flip: t < T + .3 ? -1 : 1 }); prop(g, 'table', x, G0 + 6, 88); prop(g, 'flower', x + 26, G0 - 76, 34);
    A(g, span(t, T, T + .2), () => { const k = out(span(t, T, T + .4)); g.strokeStyle = RED; g.lineWidth = 4.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 58 * k, G0 - 57); g.lineTo(x + 58 * k, G0 - 57); g.stroke(); }); for (let i = 0; i < 3; i++) { const p = ((t - T - .2) * .8 + i / 3) % 1; if (t > T + .2 && t < T + 2.6) A(g, .9 * Math.sin(p * Math.PI), () => arrow(g, x - 84, G0 - 84 + p * 34, x - 84, G0 - 62 + p * 34, 1, { w: 4.4 })); }
  } };
});

/* ── 39과 ── */
scene('down', 'They|keep falling|down', '그것들이|계속 쏟아져|아래로', () => {
  const s = new Kid('s', 164).still(.5).into('up', .5).leave().act('worry', .9).act('dunno', .8).still(2), m = new Kid('m', 250).still(.9).act('shock', 1.8).still(3), N = ['book', 'ball', 'gift', 'letter', 'book', 'flower', 'ball', 'gift', 'letter', 'balloon', 'book', 'ball', 'gift', 'letter'];
  const B = N.map((n, i) => ({ n: n === 'balloon' ? 'ball' : n, x: [92, 312, 128, 346, 60, 288, 110, 330, 206, 76, 300, 140, 360, 270][i], y: [2, 6, 16, 0, 10, 18, 26, 24, 24, 28, 30, 32, 14, 30][i], h: { book: 34, ball: 28, gift: 34, letter: 24, flower: 30 }[n === 'balloon' ? 'ball' : n], d: .6 + i * .3 }));
  return { on: [.7, 1.4, 2.3], len: 7, still: 3, cam: [[0, 1.12, 206, 176]], draw(g, t) {
    arrow(g, 206, 74, 206, 122, out(span(t, 1.9, 2.4)), { w: 7, a: 1 - span(t, 4.6, 5) }); const dr = (f) => { for (const o of B) if ((o.y > 7) === f) { const p = (t - o.d) / .62; if (p <= 0) continue; const e = Math.min(1, p) ** 2, q = p > 1 ? Math.exp(-(p - 1) * 5) * Math.abs(Math.sin((p - 1) * 6)) * 12 : 0; prop(g, o.n, o.x, G0 + o.y - 210 * (1 - e) - q, o.h, { rot: (1 - e) * 2.4 + (o.n === 'letter' ? .1 : o.n === 'book' ? .06 : 0), sh: e * .8 }); } };
    dr(false); m.draw(g, t); s.draw(g, t); dr(true);
  } };
});
