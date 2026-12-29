/* 장면마다 만드는 함수 하나. en/ko는 켜지는 순서대로 끊은 문장, on은 켜지는 때, still은 멈춘 그림으로 쓸 때의 초 */
const SCENES = {}, scene = (id, en, ko, make) => { SCENES[id] = () => ({ id, en: en.split('|'), ko: ko.split('|'), ...make() }); };

/* ── 1과 ── */
/* love: 삼돌이가 와서(I) 마음을 꺼내 보내면(love) 못난이가 품에 안는다(you) */
scene('love', 'I|love|you', '나는|사랑해|너를', () => {
  const N = { mix: 0 }, s = new Kid('s', -4).put('s_walk', R(20, 64)).put('s_greet', R(0, 20), N); s.x += 2 * KID.s; s.mark('clap').put('s_clap', [0, 0, 1, 1, 2, ...R(3, 22)], { mix: 5 }).put('s_clap', [...R(21, 17), ...R(18, 22)], N).mark('open').put('s_clap', R(21, 0), N)
    .put('s_look', [47, 48, 49, ...R(0, 26), ...R(25, 20), ...R(21, 26), ...R(25, 20), ...R(20, 46), 50, 51, 52], N).put('s_clap', [23, 24, 25, ...R(0, 22), ...R(21, 16), ...R(17, 22), ...R(21, 0), 26, 27, 28], N).still(2.5);
  const H = s.at.open + .3, m = new Kid('m', 262).still(H).put('m_hug', [87, 88, 89, ...R(0, 33)], N).mark('close').put('m_hug', R(34, 54), N); for (let i = 0; i < 4; i++) m.put('m_hug', [...R(55, 84), ...R(83, 56)], N);
  const B = s.at.clap + 14 / FPS, GO = s.at.open + .32, C = m.at.close + 7 / FPS, I = C + .34, hx = s.X(B), hy = G0 - 40, tx = 261, ty = G0 - 59;
  return { on: [.45, B, C - .1], len: 8.3, still: C - .25, cam: [[.4, 1.1, 200, 180], [C + .6, 1.37, 183, 192]], draw(g, t) {
    m.draw(g, t); s.draw(g, t);
    if (t >= B && t < I) {
      const b = span(t, B, B + .5), big = b < 1 ? 1 - Math.pow(1 - b, 3) * Math.cos(b * 7) : 1, up = smooth(span(t, B + .3, GO)), f = span(t, GO, C), ez = (v) => v < .5 ? 2 * v * v : 1 - Math.pow(-2 * v + 2, 2) / 2, e = ez(f), inn = smooth(span(t, C, I)), y0 = hy - 7 * up;
      for (let i = 1; i < 6 && f > 0; i++) { const q = clamp(f - i * .075), k = ez(q); if (q > 0) heart(g, hx + (tx - hx) * k, y0 + (ty - y0) * k - Math.sin(Math.PI * k) * 34 + 3, 3.4 - i * .45, 0, (.6 - i * .1) * (1 - f * f)); }
      heart(g, hx + (tx - hx) * e, y0 + (ty - y0) * e - Math.sin(Math.PI * e) * 34 + inn * 3, (9.5 * big + 3 * up) * (1 + .05 * Math.sin(t * 9)) * (1 - .55 * inn), Math.sin(t * 5) * .06 + .12 * Math.sin(Math.PI * e), 1 - smooth(span(t, C + .16, I)));
    }
    for (let i = 0; i < 7; i++) { const p = (t - I - .05 - i * .34) / 1.5; if (p <= 0 || p >= 1) continue; const q = i % 2 ? 1 : -1; heart(g, tx + q * (17 + (i * 5) % 9) + Math.sin(p * 5 + i) * 3, G0 - 74 - p * 46, 3 + (i % 3) * 1.1, q * .2, Math.min(1, p * 6, (1 - p) * 2.2)); }
  } };
});
scene('need', 'I|need|you', '나는|필요해|네가', () => {
  const s = new Kid('s', 146).still(.5).into('look', .5).leave(), t1 = s.at.look0 + .6; s.act('worry', .3); s.into('look', 1.3);
  const m = new Kid('m', 400, -1); while (m.now < s.now - 2.3) m.still(.1); m.F = m.F.map((f) => ['m_walk', 0, 420, -1]); m.last = 'walk'; m.x = 400; m.walk(238); const tm = m.now - .55; m.still(4);
  s.leave().act('clap', 1.6).still(3);
  return { on: [.3, t1, tm], len: tm + 3.6, still: tm + 1.6, cam: [[0, 1.2, 200, 182], [tm + 1, 1.34, 194, 190]], draw(g, t) {
    const a = 1 - span(t, tm - .1, tm + .35), w = PROP.gap[0] / PROP.gap[1] * 114; if (a > 0) { shade(g, 238, G0, 24, .5 * a); prop(g, 'gap', 238, G0 + 4, 114 * (1 + .02 * Math.sin(t * 4)), { a: a * (.75 + .25 * Math.sin(t * 4)) * span(t, .1, .5) }); }
    if (m.X(t) < 415) m.draw(g, t); s.draw(g, t); sparkle(g, t, tm + .1, 238, 190, 62, 10, LAV); hearts(g, t, tm + .8, 192, 172, 6, 6);
  } };
});
scene('push', 'I|push|the ball', '나는|민다|공을', () => {
  const m = new Kid('m', 140).still(.8).into('push', .9), t0 = m.at.push - .75, t1 = m.now - .1; m.leave().act('hooray', .5).still(2);
  const s = new Kid('s', 78); s.still(t1 + .3).act('clap', 1.8).still(3);
  const X0 = 214;
  return { on: [.3, t0, t0 + .8], len: t1 + 4, still: t0 + 1, cam: [[0, 1.2, 190, 184], [t0 + .6, 1.26, 205, 188], [t1 + 1.4, 1.12, 214, 180]], draw(g, t) {
    const p = X0 + 9 * out(span(t, t0, t1)) + 190 * smooth(span(t, t1 - .15, t1 + 2.6)) * 1, r = 40, sh = t > t0 && t < t1 ? Math.sin(t * 40) * .5 : 0;
    s.draw(g, t, { y: G0 - 10, s: .96 }); shade(g, p, G0, 40); prop(g, 'ball', p + sh, G0 + 2 - r, r * 2, { rot: (p - X0) / r, mid: 1 }); m.draw(g, t);
    for (let i = 0; i < 3; i++) A(g, span(t, t0, t0 + .15) * (1 - span(t, t1, t1 + .3)) * (.5 + .5 * Math.sin(t * 14 + i)), () => { g.strokeStyle = RED; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(p - r - 7 - i * 1.5, G0 - 82 - i * 8); g.lineTo(p - r + 5 + i * 3, G0 - 88 - i * 9); g.stroke(); });
  } };
});

/* ── 2과 ── */
scene('run', 'I|run|every day', '나는|달린다|날마다', () => {
  const m = new Kid('m', 120).still(.7).run(4.6).halt().still(1.6), a = m.at.run, b = m.now - 2.2;
  const day = (t) => span(t, a + .2, b + .5) * 2;
  return { on: [.25, a - .1, a + 1.75], len: m.now - .1, still: a + 1, draw(g, t, W, H) {
    const x = m.X(t), cx = x + 14 * smooth(span(t, a - .3, a + .6)) * (1 - smooth(span(t, b, b + 1))), d = day(t), f = d % 1, night = smooth(span(f, .34, .56)) * (1 - smooth(span(f, .8, 1))) * (d < 2 ? 1 : 0);
    camera(g, W, H, t, [[0, 1.24, cx, 184]]); const orb = (n0) => {
    for (const [q, n] of [[f / .5, 0], [(f - .45) / .5, 1]]) if (q > 0 && q < 1 && d < 2 || (n === 0 && d >= 2)) { if (n !== n0) continue; const v = d >= 2 ? .45 : q, X = cx - 135 + 270 * v, Y = 118 - Math.sin(v * Math.PI) * 42; if (n) prop(g, 'moon', X, Y, 26, { mid: 1 }); else { A(g, .35, () => { g.fillStyle = '#FFD76A'; g.beginPath(); g.arc(X, Y, 20, 0, 7); g.fill(); }); g.fillStyle = '#FFC93F'; g.beginPath(); g.arc(X, Y, 13, 0, 7); g.fill(); } } }; orb(0);
    for (let i = 0; i < 12; i++) prop(g, 'tree', 20 + i * 118 + (i * 53) % 40, G0 - 14 + (i % 3) * 2, 92 + (i * 37) % 26); for (let i = 0; i < 26; i++) prop(g, 'tuft', i * 52 + (i * 29) % 30 - 40, G0 + 2 - (i % 2) * 9, 9 + i % 4);
    tint(g, night * .75); orb(1); m.draw(g, t); for (let i = 0; i < 16; i++) { prop(g, 'tuft', i * 97 + (i * 41) % 50 - 60, G0 + 26 + (i % 2) * 8, 17); if (i % 3 === 0) prop(g, 'flower', i * 97 + 30, G0 + 27, 22); }
    tint(g, night * .25);
  } };
});

/* dance: 발을 디딜 때(D)마다 음표가 튄다. 가운데 걸음은 앞뒤가 같은 그림이라 한 번 더 돌린다 */
scene('dance', 'I|am dancing', '나는|춤추고 있다', () => {
  const q = META.m_dance.seq, r = .8, m = new Kid('m', 200).still(.5), a = m.now, T = (i) => a + i / FPS / r; m.put('m_dance', [...q.slice(0, 93), ...q.slice(27)], { rate: r }); m.last = 'act'; const e = m.now; m.still(1);
  const D = [16, 26, 36, 46, 59, 72, 82, 92, 102, 112, 125, 138, 148, 158, 168].map(T);
  return { on: [.25, T(16)], len: e + .7, still: T(59), cam: [[0, 1.24, 200, 182], [T(16), 1.34, 200, 187]], draw(g, t) {
    const i = D.filter((d) => t >= d).length - 1, f = i < 0 ? 0 : span(t, D[i], D[i + 1] ?? D[i] + .4), on = span(t, D[0] - .2, D[0]) * (1 - span(t, e - .5, e));
    if (i >= 0) A(g, on * .7 * (1 - f), () => { g.strokeStyle = '#FFFDF0'; g.lineWidth = 2.6; g.beginPath(); g.ellipse(200, G0, 26 + 26 * out(f), 5 + 5 * out(f), 0, 0, 7); g.stroke(); });
    m.draw(g, t); for (let k = 0; k < 6; k++) { const s = k % 2 ? 1 : -1, x = 200 + s * (64 + (k >> 1) * 25), h = (i + (k >> 1)) % 2 ? 34 : 9; note(g, x, G0 - [34, 44, 62, 26, 40, 68][k] - Math.sin(Math.PI * f) * h, 1.35, s * Math.sin(Math.PI * f) * .3, on, k % 3 ? LAV : RED); }
  } };
});
/* sing: 입을 벌린 동안(P)만 입에서 음표가 나온다 */
scene('sing', 'She|sings|at night', '그 애는|노래한다|밤에', () => {
  const r = .68, m = new Kid('m', 176).still(.6), a = m.now, T = (i) => a + i / FPS / r; m.put('m_sing', META.m_sing.seq, { rate: r }); m.last = 'act'; m.still(2);
  const P = []; for (const [x, y] of [[T(14), T(42)], [T(56), T(90)]]) for (let t = x; t < y; t += .34) P.push(t); const N = T(26);
  return { on: [.3, T(14), N], len: T(109) + 1.2, still: T(74), cam: [[0, 1.2, 200, 178], [N, 1.26, 208, 178]], draw(g, t) {
    const n = smooth(span(t, N - .7, N + .5)); tint(g, .5 + .35 * n); for (let i = 0; i < 16; i++) star(g, 48 + (i * 83) % 310, 64 + (i * 29) % 71, 1.8 + i % 3 * .7, i, n * (.55 + .45 * Math.sin(t * 3 + i * 2)), '#FFE7A8'); A(g, .18 * n, () => { g.fillStyle = '#FFE7A8'; g.beginPath(); g.arc(102, 112 - 14 * n, 25, 0, 7); g.fill(); }); prop(g, 'moon', 102, 112 - 14 * n, 34, { mid: 1, a: n });
    m.draw(g, t); P.forEach((p, i) => { const v = (t - p) / 2; if (v <= 0 || v >= 1) return; note(g, 188 + 142 * v, G0 - 74 - 62 * v + Math.sin(v * 9 + i) * 7, .7 + .8 * out(v * 2), Math.sin(v * 7 + i) * .25, Math.min(1, v * 9, (1 - v) * 4), i % 3 ? '#E9DFFF' : '#FFB3A6'); });
  } };
});

/* ── 3과 ── */
scene('have', 'I|have|a book', '나는|가지고 있다|책을', () => {
  const m = new Kid('m', 236).into('hug', 7.4); m.F = m.F.slice(Math.round(m.at.hug * FPS) + 74); const s = new Kid('s', 20).walk(140).act('look', .9).act('tilt', .5).act('clap', .8).still(2);
  return { on: [.3, 1.3, 2.1], len: 7, still: 3.4, cam: [[0, 1.2, 200, 182], [2.4, 1.36, 206, 190]], draw(g, t) {
    const r = 1 + .03 * Math.sin(t * 3); A(g, .9 * span(t, 1.1, 1.7), () => { g.strokeStyle = LAV; g.lineWidth = 2.6; g.setLineDash([7, 6]); g.lineDashOffset = -t * 8; g.beginPath(); g.ellipse(236, G0 - 53, 46 * r, 64 * r, 0, 0, 7); g.stroke(); g.fillStyle = 'rgba(122,104,174,.10)'; g.fill(); });
    s.draw(g, t); m.draw(g, t); prop(g, 'book', 237, G0 - 34, 33, { rot: -.05 }); m.hands(g, t); sparkle(g, t, 2.1, 237, G0 - 52, 32, 8);
  } };
});

/* ── 4과 ── */
/* write: 손이 움직이는 동안(B~E) 큰 종이에 글줄이 자란다 */
scene('write', 'She|writes', '그 애는|쓴다', () => {
  const r = .7, m = new Kid('m', 140).still(.5), a = m.now, T = (i) => a + i / FPS / r; m.put('m_write', META.m_write.seq, { rate: r }); m.last = 'act'; m.still(2); const B = T(27), E = T(88);
  const ALL = [[17, 23, 12], [23, 12, 17], [12, 23]].flatMap((L, j) => { let x0 = 0; return L.flatMap((w, i) => { const P = []; for (let x = 0; x <= w; x += .5) P.push([x0 + x + 2.7 * Math.sin(x * 1.09), j * 21 - (x > 5.8 * i && x < 5.8 * i + 5.8 ? 6 : 3.4) * (1 - Math.cos(x * 1.09))]); x0 += w + 8; return [...P, null]; }); });
  return { on: [.3, B], len: T(115) + 1, still: T(72), cam: [[0, 1.2, 200, 180], [B, 1.27, 206, 182]], draw(g, t) {
    m.draw(g, t); const k = back(span(t, B - .45, B)), n = Math.floor(ALL.length * span(t, B, E)); if (k <= 0) return;
    A(g, .8 * clamp(k) * (1 - span(t, E, E + .3)), () => { g.strokeStyle = LAV; g.lineWidth = 2; g.setLineDash([4, 5]); g.beginPath(); g.moveTo(158, G0 - 56); g.lineTo(lerp(158, 226, clamp(k)), G0 - 78); g.stroke(); });
    g.save(); g.translate(272, G0 - 88); g.rotate(.045); g.scale(k, k); g.shadowColor = 'rgba(90,75,60,.28)'; g.shadowBlur = 9; g.fillStyle = '#FFFDF7'; g.beginPath(); g.roundRect(-48, -46, 96, 92, 7); g.fill(); g.shadowColor = 'transparent';
    g.strokeStyle = '#DCD3EE'; g.lineWidth = 1; for (let j = 0; j < 3; j++) { g.beginPath(); g.moveTo(-38, -14 + j * 21); g.lineTo(38, -14 + j * 21); g.stroke(); }
    g.translate(-35, -16); g.strokeStyle = '#4A4F8A'; g.lineWidth = 1.5; g.lineCap = g.lineJoin = 'round'; g.beginPath(); let up = true, tip = ALL[0]; for (let i = 0; i < n; i++) { const p = ALL[i]; if (!p) { up = true; continue; } if (up) g.moveTo(...p); else g.lineTo(...p); up = false; tip = p; } g.stroke();
    A(g, span(t, B - .1, B + .1) * (1 - span(t, E, E + .3)), () => { g.translate(...tip); g.rotate(.62); g.fillStyle = '#F2B84B'; g.fillRect(-3.4, -36, 6.8, 28); g.fillStyle = '#E58A86'; g.fillRect(-3.4, -41, 6.8, 5.5); g.fillStyle = '#F3DFC1'; g.beginPath(); g.moveTo(-3.4, -8.4); g.lineTo(3.4, -8.4); g.lineTo(0, 0); g.fill(); g.fillStyle = DARK; g.beginPath(); g.moveTo(-1.3, -3.2); g.lineTo(1.3, -3.2); g.lineTo(0, 0); g.fill(); }); g.restore();
    sparkle(g, t, E + .1, 272, G0 - 88, 60, 9);
  } };
});

/* ── 5과 ── */
scene('find', 'Find|a new dancer', '찾아|새 춤꾼을', () => {
  const s = new Kid('s', 40).walk(158); s.face(-1).act('look', .5); s.face(1).into('look', 1); const t0 = s.now - .5; s.leave().act('clap', 2.4).still(2);
  return { on: [t0, t0 + 1], len: t0 + 4.4, still: t0 + 1.6, cam: [[0, 1.2, 200, 182], [t0, 1.3, 212, 188]], draw(g, t) {
    const j = smooth(span(t, t0 - .1, t0 + .55)), x = 286 - 38 * j, d = t > t0 + .9, b = Math.abs(Math.sin((t - t0) * 6)), y = -Math.sin(Math.PI * j) * 22 - (d ? b * 13 : 0);
    if (j < 1) { shade(g, x, G0, 18); } else shade(g, x, G0, 20);
    const pet = () => prop(g, 'dog', x, G0 + y, 46, { flip: j < 1 ? -1 : Math.sin((t - t0) * 3) > 0 ? 1 : -1, rot: d ? Math.sin((t - t0) * 6) * .16 : 0 });
    if (j < .5) pet(); prop(g, 'tree', 300, G0 + 3, 122); if (j >= .5) pet(); s.draw(g, t);
    A(g, span(t, s.at.look + .35, s.at.look + .6) * (1 - span(t, t0 + .5, t0 + .8)), () => arrow(g, 184, G0 - 62, 262, G0 - 40, out(span(t, t0 - .6, t0)), { col: LAV, w: 3.4, dash: 7 }));
    sparkle(g, t, t0 + .1, x, G0 - 28, 38, 9); for (let i = 0; i < 4; i++) { const p = ((t - t0 - 1 - i * .45) / 1.5); if (p > 0 && p < 1) note(g, x + (i % 2 ? 30 : -26), G0 - 58 - p * 38, .9, Math.sin(p * 8) * .2, Math.min(1, p * 5, (1 - p) * 3), i % 2 ? RED : LAV); }
  } };
});
scene('idea', 'I|have|an idea', '나는|있다|생각이', () => {
  const m = new Kid('m', 200).still(.5).into('think', .7), a = m.at.think0; m.leave().into('aha', 1.9); const b = m.at.aha - .42; m.leave().still(1);
  return { on: [.25, a + .5, b], len: b + 3, still: b + .9, cam: [[0, 1.24, 200, 180], [b, 1.4, 200, 172]], draw(g, t) {
    m.draw(g, t); for (let i = 0; i < 3; i++) A(g, span(t, a + .5 + i * .25, a + .7 + i * .25) * (1 - span(t, b - .5, b - .2)), () => { g.fillStyle = LAV; g.beginPath(); g.arc(228 + i * 9, G0 - 112 - i * 9 + Math.sin(t * 5 - i) * 2, 2.6 + i * .9, 0, 7); g.fill(); });
    const s = back(span(t, b - .15, b + .3)); if (s > .02) bulb(g, 200, G0 - 137, s * 1.05, clamp((t - b) * 4) * (.85 + .15 * Math.sin(t * 9)));
  } };
});

/* ── 6과 ── */
scene('box', 'There are|only boxes|now', '있다|상자들만|이제', () => {
  const s = new Kid('s', 200).still(.5).into('up', .6), a = s.at.up - .1; s.leave().act('shock' in POSE ? 'shock' : 'worry', .5).act('dunno', 1.1).still(1.5);
  const B = [[118, 0, 44, 0], [284, 4, 46, .5], [82, 14, 40, .85], [322, 16, 42, 1.1], [150, 20, 34, 1.4], [254, 20, 36, 1.65], [118, -44, 34, 2], [286, -42, 36, 2.25]];
  return { on: [a + .35, a + 1.1, a + 2.3], len: a + 5, still: a + 3, cam: [[0, 1.16, 200, 180]], draw(g, t) {
    let dr = 0; const put = (f) => { for (const [x, y, h, d] of B) if ((y > 8) === f) { const p = (t - a - d) / .45; if (p <= 0) continue; const Y = G0 + y - 190 * (1 - clamp(p) * clamp(p)), q = p > 1 ? Math.exp(-(p - 1) * 6) * Math.sin((p - 1) * 14) : 0; prop(g, 'gift', x, Y, h, { sy: 1 - q * .14, sx: 1 + q * .1, sh: y >= 0 ? clamp(p) : 0 }); } };
    put(false); s.draw(g, t); put(true);
  } };
});

/* ── 7과 ── */
scene('stop', 'Stop|the music', '멈춰|음악을', () => {
  const s = new Kid('s', 142).still(.2).into('clap', .9); for (let i = 0; i < 2; i++) { s.put('s_clap', [...R(21, 6), ...R(7, 21)], { mix: 0 }); } const m = new Kid('m', 258).still(1.7).into('aha', 1.6), T = m.at.aha - .3;
  s.F = s.F.slice(0, Math.round(T * FPS)); s.freeze(1.5); s.last = 'act'; s.into('worry', .6).leave().still(2); m.leave().still(2);
  return { on: [T, T + .7], len: T + 4, still: T + .5, cam: [[0, 1.2, 200, 178], [T - .1, 1.2, 200, 178], [T + .12, 1.3, 200, 182]], draw(g, t) {
    const q = Math.min(t, T), f = Math.max(0, t - T - .75); s.draw(g, t); m.draw(g, t);
    for (let i = 0; i < 9; i++) { const v = (q * .42 + i / 9) % 1, x = 70 + v * 260, y = 124 + Math.sin(v * 9 + i * 2) * 16, Y = Math.min(y + f * f * 380, G0 + 8 + (i % 3) * 5); note(g, x, Y, 1.15, Y > G0 ? 1.4 : Math.sin(q * 5 + i) * .25, Math.min(1, v * 8, (1 - v) * 8) * (1 - span(t, T + 2.6, T + 3.2)), i % 3 ? LAV : RED); }
    A(g, span(t, T, T + .1) * (1 - span(t, T + .3, T + .6)), () => { g.strokeStyle = RED; g.lineWidth = 3.4; g.lineCap = 'round'; for (let i = 0; i < 5; i++) { const a = -2.3 + i * .36, x = 236, y = G0 - 84; g.beginPath(); g.moveTo(x + Math.cos(a) * 15, y + Math.sin(a) * 15); g.lineTo(x + Math.cos(a) * 23, y + Math.sin(a) * 23); g.stroke(); } });
  } };
});

/* ── 8과 ── */
scene('come', 'She|comes|back', '그 애는|온다|돌아', () => {
  const m = new Kid('m', 168).walk(395, { stop: false }), T = m.now + .6, n = Math.round(.6 * FPS); m.freeze(.6); m.last = 'walk'; m.walk(212); const e = m.now; m.wave(1.2).still(2);
  const s = new Kid('s', 118).still(.4).into('look', T + .3).leave(); s.until(e - .3).act('clap', 1.6).still(3);
  return { on: [.2, T + .4, e - .5], len: e + 3, still: e + .6, cam: [[0, 1.2, 196, 182], [e, 1.32, 176, 188]], draw(g, t) {
    arrow(g, 356, G0 + 22, 238, G0 + 22, smooth(span(t, T + .2, e - .2)), { a: 1 - span(t, e + .6, e + 1) }); m.draw(g, t); s.draw(g, t); hearts(g, t, e, 166, 168, 4, 8);
  } };
});
scene('hide', 'She|hides', '그 애는|숨는다', () => {
  const m = new Kid('m', 148).still(.3).walk(268); const T = m.now; m.still(8);
  const s = new Kid('s', 10); s.freeze || 0; s.x = 10; s.put('s_walk', Array(Math.round((T - .2) * FPS)).fill(0), { mix: 0, scale: 0 }); s.x = -10; s.last = 'walk'; s.walk(128).act('look', .5).act('dunno', 1.2).still(2);
  return { on: [.25, T - .5], len: s.now - 1, still: s.at.dunno + .8, cam: [[0, 1.2, 200, 182]], draw(g, t) {
    const pk = smooth(span(t, s.at.dunno, s.at.dunno + .35)) * (1 - smooth(span(t, s.at.dunno + 1.3, s.at.dunno + 1.6))); g.save(); g.beginPath(); g.rect(-300, -300, 1200, 300 + G0 + 6); g.clip(); m.draw(g, t, { up: t > T ? 24 - 68 * pk : 24 * smooth(span(t, T - .5, T)) }); g.restore();
    const q = Math.sin(t * 30) * .05 * (Math.max(0, 1 - Math.abs(t - T + .4) * 3) + pk * .25); for (const [x, y, h] of [[252, -2, 104], [286, -2, 104], [269, -3, 112], [214, 0, 74], [322, 0, 76], [240, 2, 100], [296, 2, 102], [268, 4, 104], [226, 12, 66], [310, 12, 66], [254, 14, 80], [284, 14, 82], [269, 20, 62], [246, 19, 50], [292, 19, 50]]) prop(g, 'tuft', x, G0 + y, h, { rot: q * (x > 268 ? 1 : -1), sx: 1.15 });
    s.draw(g, t);
  } };
});

/* ── 9과 ── */
scene('tall', 'She|is|tall', '그 애는|다|키가 크', () => {
  const s = new Kid('s', 30).walk(152), T = s.now; s.into('look', 2.4).leave().act('dunno', .7).still(2); const m = new Kid('m', 246).still(9);
  return { on: [.3, T + .5, T + 1.7], len: T + 5, still: T + 2.6, cam: [[0, 1.2, 200, 182], [T + 1, 1.36, 204, 186]], draw(g, t) {
    const hs = 84, hm = 110, bar = (x, h, k, col) => { if (k <= 0) return; const H = h * k; g.fillStyle = col; g.beginPath(); g.roundRect(x - 5, G0 - H, 10, H, 4); g.fill(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 1.5; for (let y = 10; y < H - 3; y += 10) { g.beginPath(); g.moveTo(x - 5, G0 - y); g.lineTo(x - (y % 50 ? 1 : -2), G0 - y); g.stroke(); } };
    const k1 = out(span(t, T + .1, T + .7)), k2 = out(span(t, T + .9, T + 1.7)); bar(198, hm, k2 * 1, RED); bar(198, hs, Math.min(1, k1), '#E9B7A8');
    for (const [y, a, x0, x1] of [[hs, span(t, T + .6, T + .8), 128, 198], [hm, span(t, T + 1.6, T + 1.8), 198, 276]]) A(g, a, () => { g.strokeStyle = DARK; g.lineWidth = 1.8; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(x0, G0 - y); g.lineTo(x1, G0 - y); g.stroke(); });
    s.draw(g, t); m.draw(g, t); sparkle(g, t, T + 1.7, 246, G0 - 112, 26, 7);
  } };
});
scene('empty', 'The room|is|empty', '방이|있다|비어', () => {
  const s = new Kid('s', 118).still(1).walk(420, { stop: false }), m = new Kid('m', 214).still(.4).walk(440, { stop: false }), T = s.now;
  return { bg: room, on: [.3, T - .7, T], len: T + 2.8, still: T + 1.4, cam: [[0, 1.16, 200, 178], [T, 1.16, 200, 178], [T + 1.6, 1.26, 200, 176]], draw(g, t) {
    prop(g, 'winwall', 128, 178, 78); shade(g, 300, G0 - 3, 40, .7 * (1 - span(t, .9, 1.6))); const u = smooth(span(t, .8, 2)); prop(g, 'table', 300 + u * 190, G0 - 2, 44); prop(g, 'flower', 300 + u * 190, G0 - 42, 26); prop(g, 'ball', 60 + 380 * smooth(span(t, 1.3, 3.1)), G0 - 10, 26, { mid: 1, rot: 380 * smooth(span(t, 1.3, 3.1)) / 13 });
    A(g, .5 * span(t, T - .3, T + .8), () => { const c = g.createLinearGradient(120, 130, 260, 260); c.addColorStop(0, 'rgba(255,244,200,.9)'); c.addColorStop(1, 'rgba(255,244,200,0)'); g.fillStyle = c; g.beginPath(); g.moveTo(112, 122); g.lineTo(146, 122); g.lineTo(296, 262); g.lineTo(196, 262); g.closePath(); g.fill(); });
    m.draw(g, t); s.draw(g, t);
  } };
});
