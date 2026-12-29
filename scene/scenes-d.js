/* 12/29에 나온 새 동작(삼돌이 여덟 개, 못난이 춤 노래 쓰기 귀 기울이기)으로 만든 장면 */
const PX = .776 * KID.s, px = (x, y) => [(x - 140.5) * PX, (y - 391) * PX];   // 동작 시트 한 칸(292x403) 속 자리 → 장면 자리
const along = (T, c) => { if (c <= T[0][0]) return T[0].slice(1); for (let i = 1; i < T.length; i++) if (c <= T[i][0]) { const k = (c - T[i - 1][0]) / (T[i][0] - T[i - 1][0]); return T[i].slice(1).map((v, j) => lerp(T[i - 1][j + 1], v, k)); } return T[T.length - 1].slice(1); };
const HAND = [[0, 122, 164], [4, 126, 165], [8, 128, 160], [10, 124, 161], [12, 119, 166], [13, 112, 170], [14, 108, 177], [15, 104, 184], [16, 101, 191], [17, 97, 199], [18, 91, 207], [19, 84, 216], [20, 80, 226], [21, 73, 234], [25, 55, 260]];   // 먹기: 음식을 쥔 손
const CUPL = [[12, 92, 212], [14, 109, 193], [16, 116, 178], [18, 116, 166], [20, 116, 160], [22, 115, 155], [26, 116, 149], [40, 118, 146], [42, 116, 152], [44, 118, 154], [46, 122, 167], [48, 116, 179], [50, 116, 194], [52, 117, 207], [54, 118, 219], [56, 118, 229], [58, 122, 231]];
const CUPR = [[12, 178, 212], [14, 163, 193], [16, 165, 178], [18, 163, 164], [20, 166, 160], [22, 169, 155], [26, 170, 149], [40, 170, 146], [42, 170, 152], [44, 165, 154], [46, 163, 167], [48, 153, 179], [50, 157, 194], [52, 159, 207], [54, 162, 219], [56, 162, 229], [58, 159, 232]];
/* 휘어지는 화살표 */
function arc(g, x0, y0, x1, y1, h, k, { col = RED, w = 5, a = 1 } = {}) { if (k <= .02) return; const P = (v) => [lerp(x0, x1, v), lerp(y0, y1, v) - 4 * h * v * (1 - v)]; A(g, a, () => { g.strokeStyle = g.fillStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); const e = Math.max(0, k - .09); for (let i = 0; i <= 24; i++) { const [x, y] = P(e * i / 24); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); const [x, y] = P(k), [u, v] = P(e), q = Math.atan2(y - v, x - u), H = w * 2.7; g.translate(x, y); g.rotate(q); g.beginPath(); g.moveTo(0, 0); g.lineTo(-H, -H * .62); g.lineTo(-H, H * .62); g.closePath(); g.fill(); }); }
/* 유리컵: 밑바닥 가운데가 (x,y), tip은 입에 대고 기울인 정도, full은 남은 주스 */
function cup(g, x, y, h, full = 1, tip = 0) {
  const w = h * .72, H = h * (1 - .3 * tip), t = w * .5, b = w * lerp(.4, .46, tip); g.save(); g.translate(x, y);
  g.beginPath(); g.moveTo(-t, -H); g.lineTo(-b, 0); g.quadraticCurveTo(0, h * .13, b, 0); g.lineTo(t, -H); g.closePath(); g.fillStyle = 'rgba(236,243,250,.72)'; g.fill();
  if (full > .01) { const yy = -H * (.08 + .76 * full), k = lerp(b, t, -yy / H) * .9; g.beginPath(); g.moveTo(-k, yy); g.lineTo(-b * .88, -h * .05); g.quadraticCurveTo(0, h * .07, b * .88, -h * .05); g.lineTo(k, yy); g.closePath(); g.fillStyle = '#F59F3D'; g.fill(); g.beginPath(); g.ellipse(0, yy, k, h * .06, 0, 0, 7); g.fillStyle = '#FFC06B'; g.fill(); }
  g.strokeStyle = 'rgba(122,104,174,.75)'; g.lineWidth = h * .055; g.beginPath(); g.moveTo(-t, -H); g.lineTo(-b, 0); g.quadraticCurveTo(0, h * .13, b, 0); g.lineTo(t, -H); g.stroke(); g.beginPath(); g.ellipse(0, -H, t, h * .075, 0, 0, 7); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = h * .06; g.lineCap = 'round'; g.beginPath(); g.moveTo(-t * .62, -H * .78); g.lineTo(-b * .66, -H * .3); g.stroke(); g.restore();
}
/* 앞에 놓인 상. 윗면의 y를 돌려준다 */
function desk(g, x, h = 42, sx = 1) { shade(g, x, G0 + 9, 46 * sx); const I = IMG.table, k = h / PROP.table[1], w = PROP.table[0] * k, W = w * sx, c = .42; const u = I.width; for (const [a, b, X0, X1] of [[0, c, x - W / 2, x - W / 2 + w * c], [1 - c, 1, x + W / 2 - w * c, x + W / 2], [c, 1 - c, x - W / 2 + w * c - .4, x + W / 2 - w * c + .4]]) g.drawImage(I, a * u, 0, (b - a) * u, I.height, X0, G0 + 11 - h, X1 - X0, h); return G0 + 11 - h + 3; }
/* 김밥 한 접시. n개 남았다 */
function gimbap(g, x, y, n, m = 3, s = 12) { prop(g, 'plate', x, y + 3, s * 1.05); for (let i = 0; i < m; i++) if (i < n) prop(g, 'roll', x + (i - (m - 1) / 2) * s * .82, y - 2.5, s); }
/* 한 입에 하나. 집은 뒤로 몇 개째인지와 손에 든 것을 그린다 */
function bite(s, n, rate = .85) { s.bites = s.bites || []; for (let i = 0; i < n; i++) { if (i === 0) s.put('s_eat', R(25, 21), { mix: 5, rate }); const a = s.now; s.put('s_eat', R(20, 0), { mix: 0, rate }); const m = s.now; s.put('s_eat', [0, 0, 1, 1, 2, 2, ...R(3, 20)], { mix: 0, rate }); s.bites.push([a, m]); } s.put('s_eat', [...R(21, 58), ...R(57, 34), ...R(35, 67)], { mix: 0 }); s.last = 'act'; return s; }
const left = (s, t, n) => n - s.bites.filter(([a]) => t >= a).length;
function held(g, s, t, x, y, h = 12) { const b = s.bites.find(([a], i) => t >= a && (i + 1 === s.bites.length || t < s.bites[i + 1][0])); if (!b) return; const f = s.f(t); if (f[0] !== 's_eat') return; const [hx, hy] = px(...along(HAND, f[1])), up = smooth(span(t, b[0], b[0] + .16)), gone = t > b[1] ? smooth(span(f[1], 3, 10)) : 0; if (gone >= 1 || t > b[1] && f[1] > 10) return; const q = smooth(span(f[1], 14, 5)), tx = f[2] + hx + lerp(-2, 3.5, q), ty = (y ?? G0) + hy + lerp(-1, .5, q); prop(g, 'roll', lerp(x, tx, up), lerp(G0 - 34, ty, up), h * (1 - .75 * gone), { mid: 1, rot: q * .3 }); }

/* ── 3과 ── */
scene('eat', 'I|eat|gimbap', '나는|먹는다|김밥을', () => {
  const s = new Kid('s', 200).still(.9); bite(s, 3).still(2); const [b0, b1] = s.bites, E = s.bites[2][1];
  return { on: [.3, b0[1] - .25, b1[1] - .1], len: E + 3.4, still: b1[1] - .05, cam: [[0, 1.3, 200, 186], [b0[0], 1.62, 198, 198]], draw(g, t) {
    s.draw(g, t); const y = desk(g, 194, 42, 1.08); gimbap(g, 180, y, left(s, t, 3), 3, 13); held(g, s, t, 180);
    hearts(g, t, E + 1, 200, G0 - 88, 5, 14); sparkle(g, t, E + 1.1, 200, G0 - 54, 40, 8);
  } };
});
scene('take', 'I|take|a book', '나는|집는다|책을', () => {
  const s = new Kid('s', 10).walk(160); s.still(.25).put('s_take', [72, 73, 74, ...R(0, 32), 32, 32], { mix: 5, rate: .85 }); const T = s.now; s.put('s_take', R(33, 52), { mix: 3, rate: .8 }).put('s_take', [...R(51, 45), ...R(46, 52), ...R(51, 45), ...R(46, 52), ...R(51, 45), ...R(46, 52), ...R(51, 45), ...R(46, 52)], { mix: 0, rate: .6 });
  return { bg: room, on: [.6, T - .45, T + .3], len: T + 3.6, still: T + 1.4, cam: [[0, 1.2, 190, 180], [T - .8, 1.42, 184, 190]], draw(g, t) {
    const x = 222, bx = 192; shade(g, x, G0, 52); prop(g, 'table', x, G0 + 2, 50); const k = span(t, T - .02, T + .1); if (k < 1) prop(g, 'book', bx - 4 * k, G0 - 44 - 3 * k, 27, { a: 1 - k * k }); else A(g, .3 * (1 - span(t, T, T + 1)), () => { g.strokeStyle = LAV; g.setLineDash([4, 4]); g.lineWidth = 2; g.strokeRect(bx - 10, G0 - 71, 20, 26); });
    s.draw(g, t); arc(g, 214, G0 - 88, 168, G0 - 88, 14, smooth(span(t, T, T + .5)), { a: 1 - span(t, T + 1.4, T + 1.8) }); sparkle(g, t, T + .7, 160, G0 - 46, 36, 9);
  } };
});

/* ── 10과 ── */
scene('hungry', 'He|is|hungry', '그는|다|배고프', () => {
  const s = new Kid('s', 160).still(.7); const a = s.now; s.put('s_rub', [103, 104, 105, ...R(0, 78)], { mix: 5, rate: .85 }).put('s_rub', [...R(77, 24), ...R(25, 78)], { mix: 0, rate: .85 }); const T = a + 1.1;
  return { on: [.3, T, T + .9], len: T + 5.2, still: T + 2.4, cam: [[0, 1.2, 196, 180], [T + .4, 1.3, 196, 180]], draw(g, t) {
    s.draw(g, t); const k = span(t, T - .1, T + .4), p = .5 + .5 * Math.sin(t * 5);
    A(g, k * (.55 + .35 * p), () => { g.strokeStyle = RED; g.lineWidth = 2.4; g.setLineDash([5, 4]); g.lineDashOffset = -t * 10; g.beginPath(); g.ellipse(160.5, G0 - 29, 14 + p, 12 + p, 0, 0, 7); g.stroke(); });
    for (const q of [-1, 1]) for (let i = 0; i < 2; i++) { const v = ((t - T) * .9 + i * .5) % 1; if (t > T && v > 0) A(g, Math.sin(v * Math.PI) * .9, () => { g.strokeStyle = RED; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); for (let j = 0; j <= 8; j++) { const x = 160 + q * (27 + v * 11 + Math.sin(j * 1.5) * 2), y = G0 - 39 + j * 2.6; j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }); }
    cloud(g, t, T + .6, 172, G0 - 78, 248, 122, 122, () => { const w = Math.sin(t * 3) * 1.5; prop(g, 'plate', 0, 32, 20); for (let i = 0; i < 3; i++) prop(g, 'roll', (i - 1) * 18, 24 + w * (i % 2 ? 1 : -1) * .4, 25); });
  } };
});

/* ── 12과 ── */
scene('cry', 'The baby|is|crying', '아기가|있다|울고', () => {
  const s = new Kid('s', 178).still(.9).into('up', .1, 1.5), L = .95; s.leave(); const a = s.at.up + .55; s.F.length = Math.round(a * FPS); s.put('s_cry', [...R(12, 62)], { mix: 6, rate: .9 }).put('s_cry', [...R(61, 30), ...R(31, 62), ...R(61, 30), ...R(31, 62)], { mix: 0, rate: .9 }); const T = a + .75, m = new Kid('m', 262).still(L + .2).into('shock', 6);
  return { on: [.35, T, T + .6], len: T + 5, still: T + 2, cam: [[0, 1.14, 205, 172], [L + .8, 1.14, 205, 172], [T + .4, 1.5, 190, 194]], draw(g, t) {
    m.draw(g, t); const [hx, hy] = px(65, 262), u = Math.max(0, t - L), bx = 178 + hx - 2 - 26 * u + Math.sin(t * 2.4) * (1.5 + 3 * Math.min(1, u)), by = G0 + hy + 3 - 62 * u * Math.min(1, .5 + u * .5); if (by > -40) prop(g, 'balloon', bx, by, 62, { rot: Math.sin(t * 2) * .05 });
    const w = span(t, T + .3, T + 3.6); if (w > 0) A(g, .75, () => { g.fillStyle = '#8CC7EE'; for (const [q, r] of [[-15, 15], [14, 13]]) { g.beginPath(); g.ellipse(178 + q, G0 + 3, r * out(w), 3.6 * out(w), 0, 0, 7); g.fill(); } });
    s.draw(g, t); for (let i = 0; i < 14; i++) { const v = ((t - T - i * .16) % 1.12) / .8, q = i % 2 ? 1 : -1; if (t - T - i * .16 < 0 || v <= 0 || v >= 1 || i >= 7) continue; const x = 178 + (q > 0 ? 5.5 : -7) + q * (4 + i % 3 * 3.5) * v * 1.7, y = G0 - 62 - 4 * Math.sin(Math.min(1, v * 1.6) * Math.PI) + 63 * v * v; A(g, Math.min(1, v * 8), () => { g.fillStyle = '#5BB4EC'; g.translate(x, y); g.rotate(-q * .5 * (1 - v)); g.beginPath(); g.moveTo(0, -5); g.bezierCurveTo(3.4, -.6, 3, 3.4, 0, 3.4); g.bezierCurveTo(-3, 3.4, -3.4, -.6, 0, -5); g.fill(); g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.arc(-1, 1, .8, 0, 7); g.fill(); }); }
  } };
});

/* ── 20과 ── */
scene('dinner', 'I|have|dinner', '나는|먹는다|저녁을', () => {
  const s = new Kid('s', 158).still(2.5), m = new Kid('m', 252, -1).still(1).act('aha', .4).still(8); bite(s, 2).still(2); const [b0, b1] = s.bites;
  return { bg: room, on: [.4, b0[1] - .2, b1[1] - .1], len: b1[1] + 3.2, still: b1[1], cam: [[0, 1.16, 204, 172], [b0[0], 1.3, 200, 182]], draw(g, t) {
    const n = smooth(span(t, .3, 1.9)), mix = (a, b) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], n))).join(',')})`; g.save(); g.translate(206, 122); g.fillStyle = '#9A6B4A'; g.beginPath(); g.roundRect(-39, -39, 78, 72, 6); g.fill(); g.beginPath(); g.roundRect(-34, -34, 68, 62, 3); g.clip(); const c = g.createLinearGradient(0, -34, 0, 28); c.addColorStop(0, mix([244, 166, 120], [44, 52, 104])); c.addColorStop(1, mix([255, 214, 150], [104, 104, 168])); g.fillStyle = c; g.fillRect(-34, -34, 68, 62); A(g, 1 - n, () => { g.fillStyle = '#FF9B54'; g.beginPath(); g.arc(-16, 20 + 26 * n, 10, 0, 7); g.fill(); }); for (let i = 0; i < 7; i++) star(g, -28 + (i * 23) % 58, -28 + (i * 17) % 40, 1.7, i, n * (.6 + .4 * Math.sin(t * 3 + i)), '#FFE7A8'); prop(g, 'moon', 13, lerp(40, -8, n), 25, { mid: 1 }); g.restore(); g.fillStyle = '#9A6B4A'; g.fillRect(204.5, 88, 3, 62); g.fillRect(172, 117.5, 68, 3);
    tint(g, .2 * n, '#8088C0'); const lx = 206; A(g, n * .34, () => { const q = g.createRadialGradient(lx, G0 - 40, 6, lx, G0 - 40, 110); q.addColorStop(0, '#FFE3A0'); q.addColorStop(1, 'rgba(255,227,160,0)'); g.fillStyle = q; g.fillRect(lx - 120, G0 - 150, 240, 230); });
    m.draw(g, t); s.draw(g, t); const y = desk(g, 200, 42, 2.1), P = (i) => back(span(t, 1.05 + i * .28, 1.4 + i * .28)), pop = (i, x, fn) => { const k = P(i); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.translate(-x, -y); fn(); g.restore(); };
    pop(0, 142, () => gimbap(g, 142, y, left(s, t, 3), 3, 12)); pop(1, 184, () => { g.fillStyle = '#7A68AE'; g.beginPath(); g.moveTo(171, y - 9); g.quadraticCurveTo(173, y + 4, 184, y + 4); g.quadraticCurveTo(195, y + 4, 197, y - 9); g.closePath(); g.fill(); g.fillStyle = '#9C8BCB'; g.beginPath(); g.ellipse(184, y - 9, 13, 3.6, 0, 0, 7); g.fill(); g.fillStyle = '#E8A15B'; g.beginPath(); g.ellipse(184, y - 8.6, 10.6, 2.6, 0, 0, 7); g.fill(); for (let i = 0; i < 2; i++) { const v = (t * .5 + i * .5) % 1; A(g, Math.sin(v * Math.PI) * .6, () => { g.strokeStyle = '#fff'; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); for (let j = 0; j < 7; j++) { const X = 180 + i * 8 + Math.sin(j + t * 3) * 1.6, Y = y - 14 - v * 9 - j * 1.8; j ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); }); } });
    pop(2, 210, () => cup(g, 210, y + 3, 14, .9)); pop(3, 246, () => gimbap(g, 246, y, 3, 3, 12)); held(g, s, t, 142, undefined, 12); hearts(g, t, b1[1] + 1, 158, G0 - 86, 5, 12);
  } };
});

/* ── 33과 ── */
scene('drink', 'Drink|it|with me', '마셔|그걸|나랑', () => {
  const o = { mix: 0, rate: .8 }, s = new Kid('s', 156).still(1.2).put('s_drink', [93, 94, 95, ...R(0, 12)], { mix: 5, rate: .8 }); const a = s.now; s.put('s_drink', R(13, 27), o); const D = s.now; s.put('s_drink', [...R(28, 38), ...R(37, 28), ...R(29, 38)], o); const E = s.now; s.put('s_drink', R(39, 60), o); const F = s.now; s.put('s_drink', [...R(61, 70), ...R(69, 60), ...R(61, 70), ...R(69, 60), ...R(61, 70), ...R(69, 60)], o);
  const m = new Kid('m', 238, -1).still(.25).act('aha', .5).still(1).act('hooray', .6).still(4);
  return { on: [D - .1, E - .2, F + .25], len: F + 2.4, still: F + .6, cam: [[0, 1.2, 198, 180], [a, 1.42, 190, 190], [E, 1.42, 190, 190], [F + .3, 1.28, 197, 184]], draw(g, t) {
    m.draw(g, t); s.draw(g, t); const y = desk(g, 197, 42, 1.75); cup(g, 226, y + 3, 15, 1); const f = s.f(t), on = f[0] === 's_drink' && t >= a - .02, full = lerp(1, 0, smooth(span(t, D, E))), rest = [156, y + 4];
    if (!on) cup(g, ...rest, 15, 1);
    else { const L = px(...along(CUPL, f[1])), P = px(...along(CUPR, f[1])), k = smooth(span(t, a, a + .22)), tip = smooth(span(t, D - .35, D)) * (1 - smooth(span(t, E, E + .4))), cx = f[2] + (L[0] + P[0]) / 2, cy = G0 + (L[1] + P[1]) / 2, X = lerp(rest[0], cx, k), Y = lerp(rest[1], cy + 6.5 - tip * 2, k); cup(g, X, Y, 15, full, tip);
      for (const [q, h] of [[-1, L], [1, P]]) { g.save(); g.beginPath(); g.ellipse(f[2] + h[0] - q * -.6, G0 + h[1], 5.2, 4.8, 0, 0, 7); g.clip(); s.draw(g, t, { noShadow: 1 }); g.restore(); } }
    for (let i = 0; i < 3; i++) { const v = ((t - D) * 1.7 - i / 3) % 1; if (t > D && t < E && v > 0) A(g, Math.sin(v * Math.PI), () => arrow(g, 184, G0 - 60 + v * 14, 184, G0 - 46 + v * 14, 1, { w: 3.6 })); } hearts(g, t, F, 156, G0 - 86, 6, 12); sparkle(g, t, F + .1, 156, G0 - 50, 40, 8);
  } };
});

/* 폴짝: 뜬 동안만 D만큼 옮긴다. lift(t)는 그림보다 더 띄울 높이 */
Kid.prototype.leap = function (D, hi, { rate = .8, to = 57, from = 12 } = {}) { const i0 = this.F.length, x0 = this.x; this.put('s_jump', R(from, to), { mix: 5, rate }); for (let i = i0; i < this.F.length; i++) this.F[i][2] = x0 + D * smooth(span(this.F[i][1], 26, 41)); this.x = x0 + D; const at = (c) => this.F.findIndex((f, i) => i >= i0 && f[1] >= c) / FPS; this.J = { go: at(27), top: at(34), down: at(41), hi }; this.last = 'act'; return this; };
const lift = (s, t) => { const f = s.f(t); return f[0] === 's_jump' ? -s.J.hi * Math.sin(Math.PI * span(f[1], 27, 41)) : 0; };
const drops = (g, t, t0, x, y, n = 12, w = 34, h = 40) => { for (let i = 0; i < n; i++) { const p = (t - t0 - (i % 3) * .05) / (.55 + (i % 4) * .08); if (p <= 0 || p >= 1) continue; const q = (i / (n - 1) - .5) * 2; A(g, .95, () => { g.fillStyle = i % 3 ? '#79C3F0' : '#BFE4FA'; g.beginPath(); g.arc(x + q * w * (.4 + .9 * p), y - 4 * (h * (.55 + (i * 7 % 5) * .11)) * p * (1 - p) + 8 * p, 2.1 + i % 3 * .8, 0, 7); g.fill(); }); } };

/* ── 37과 ── */
scene('over', 'Jump|over|the fence', '폴짝|넘어|울타리를', () => {
  const s = new Kid('s', 10).walk(150, { stop: false, rate: 1.1 }).leap(100, 26, { to: 70 }), J = s.J; s.act('clap', 1).still(2);
  return { on: [J.go - .15, J.go + .16, J.top + .3], len: J.down + 3.3, still: J.top, cam: [[0, 1.16, 200, 176], [J.go, 1.3, 204, 182]], draw(g, t) {
    const x = 203, h = 44, w = PROP.fence[0] / PROP.fence[1] * h; for (const q of [-150, 190]) prop(g, 'tuft', x + q, G0 + 4, 18); shade(g, x, G0 + 1, 24); g.drawImage(IMG.fence, 0, 0, IMG.fence.width * .405, IMG.fence.height, x - w * .2, G0 + 3 - h, w * .405, h);
    arc(g, 156, G0 - 92, 252, G0 - 92, 34, smooth(span(t, J.go, J.down)), { a: 1 - span(t, J.down + 1.4, J.down + 1.8) }); s.draw(g, t, { up: lift(s, t) });
    for (const q of [-1, 1]) for (let i = 0; i < 2; i++) { const p = span(t, J.down - .05, J.down + .5); if (p > 0 && p < 1) A(g, 1 - p, () => { g.fillStyle = '#fff'; g.beginPath(); g.arc(250 + q * (20 + 16 * out(p) + i * 6), G0 - i * 4 - p * 5, 4 - i, 0, 7); g.fill(); }); }
  } };
});

/* ── 38과 ── 물속에 선 삼돌이: 물 밑은 물빛으로, 앞 벽은 그 위에 */
const POOL = { h: 54, y: G0 + 13, sink: -7 }, pool = (g, x, s, t, inside, y, o = {}) => {
  const { h, y: b } = POOL, w = PROP.pool[0] / PROP.pool[1] * h, wy = b - h * .8; shade(g, x, b - 3, w * .5); prop(g, 'pool', x, b, h);
  if (!inside) return; s.draw(g, t, { y, noShadow: 1, ...o }); g.save(); g.beginPath(); g.ellipse(x, wy, w * .43, h * .16, 0, 0, Math.PI); g.lineTo(x - w * .43, b); g.lineTo(x + w * .43, b); g.closePath(); g.clip(); g.fillStyle = 'rgba(120,190,232,.8)'; g.beginPath(); g.ellipse(x, wy + 1, w * .4, h * .15, 0, 0, 7); if (y > G0 - 26) g.fill(); g.restore();
  if (y > G0 - 26) A(g, .9, () => { g.strokeStyle = '#EAF7FF'; g.lineWidth = 1.6; const k = 1 + .06 * Math.sin(t * 5); g.beginPath(); g.ellipse(s.X(t), wy + 3.5, 21 * k, 4 * k, 0, 0, 7); g.stroke(); }); prop(g, 'poolF', x, b, h);
};
scene('into', 'jump|into|the pool', '폴짝|안으로|수영장', () => {
  const X = 252, s = new Kid('s', 20).walk(166, { stop: false, rate: 1.1 }).leap(X - 166, 40, { to: 72 }), J = s.J; s.act('clap', 1).still(2);
  return { on: [J.go - .15, J.top + .15, J.down + .5], len: J.down + 3.4, still: J.down + 1.6, cam: [[0, 1.14, 206, 174], [J.go, 1.28, 214, 180]], draw(g, t) {
    const inn = t >= J.top + .06, y = lerp(G0, G0 + POOL.sink, span(t, J.go, J.down)) + 5 * Math.exp(-Math.max(0, t - J.down) * 4) * Math.sin(Math.max(0, t - J.down) * 12); arc(g, 176, G0 - 104, X, G0 - 98, 26, smooth(span(t, J.go, J.down)), { a: 1 - span(t, J.down + 1.5, J.down + 1.9) });
    pool(g, X, s, t, inn, t < J.down - .06 ? G0 - 30 : y, inn && t < J.down - .06 ? { y, up: lift(s, t) } : {}); if (!inn) s.draw(g, t, { y, up: lift(s, t), noShadow: t > J.go }); drops(g, t, J.down - .1, X, G0 - 30, 15, 44, 60); drops(g, t, J.down + .05, X, G0 - 30, 9, 26, 40);
  } };
});
scene('outof', 'get|out of|the pool', '나온다|밖으로|수영장', () => {
  const X = 146, s = new Kid('s', X).still(.5).act('clap', .4); s.leap(92, 42, { from: 0, to: 72 }); const J = s.J; s.still(.2).act('look', .4).still(2);
  return { on: [J.go - .2, J.top + .1, J.down + .5], len: J.down + 3, still: J.down + 1, cam: [[0, 1.2, 192, 178], [J.go, 1.28, 194, 180]], draw(g, t) {
    const y = lerp(G0 + POOL.sink, G0, span(t, J.go, J.down)), inn = t < J.go + .1; arc(g, X, G0 - 98, 240, G0 - 98, 26, smooth(span(t, J.go, J.down)), { a: 1 - span(t, J.down + 1.4, J.down + 1.8) }); pool(g, X, s, t, inn, y, { up: lift(s, t) }); if (!inn) s.draw(g, t, { y, up: lift(s, t), noShadow: t < J.down - .1 });
    drops(g, t, J.go - .02, X, G0 - 30, 13, 36, 46); for (let i = 0; i < 10; i++) { const p = (t - J.top - i * .1) / .5; if (p > 0 && p < 1) A(g, 1 - p * .5, () => { g.fillStyle = '#79C3F0'; g.beginPath(); g.arc(s.X(t) - 12 + (i * 9) % 26, G0 - 40 + (i * 13) % 26 + p * 30, 2, 0, 7); g.fill(); }); }
    const w = span(t, J.down, J.down + 1); A(g, .55 * w, () => { g.fillStyle = '#8CC7EE'; g.beginPath(); g.ellipse(238, G0 + 4, 26 * out(w), 4.4 * out(w), 0, 0, 7); g.fill(); }); if (w > 0) s.draw(g, t, { noShadow: 1 });
  } };
});

/* ── 39과 ── */
scene('up', 'Go|up|the stairs', '가|위로|계단을', () => {
  const N = 4, DX = 27, DY = 14, X = 172, s = new Kid('s', 30).walk(X - 24, { stop: false, rate: 1.1 }); const a = s.now, i0 = s.F.length, x0 = s.x; s.put('s_stair', [18, 19, 20, ...R(21, 24)], { mix: 5 }); const seg = []; for (let n = 0; n < N; n++) { const j = s.F.length; s.put('s_stair', n % 2 ? R(58, 79) : R(25, 57), { mix: n && n % 2 === 0 ? 4 : 0, rate: n % 2 ? .85 : 1.1 }); seg.push([j, s.F.length, n % 2 ? [61, 74] : [37, 52]]); }
  const H = []; let n = 0; for (let i = i0; i < s.F.length; i++) { const k = seg.findIndex(([p, q]) => i >= p && i < q), c = s.F[i][1], v = k < 0 ? 0 : k + smooth(span(c, ...seg[k][2])); s.F[i][2] = x0 + v * DX; H[i] = v * DY; } const top = s.now, xe = x0 + N * DX; s.x = xe; s.put('s_stair', R(18, 0), { mix: 5 }).act('clap', 1.1).still(3); const hy = (t) => { const i = Math.floor(t * FPS); return i < i0 ? 0 : i < H.length ? H[i] : N * DY; };
  return { on: [a - .6, a + .6, a + 1.7], len: top + 3, still: top - .5, cam: [[0, 1.14, 200, 176], [a, 1.2, 212, 176], [top, 1.26, 226, 166]], draw(g, t) {
    shade(g, 240, G0 + 4, 78, .8); for (let i = N - 1; i >= 0; i--) { const x = X - 10 + i * DX, h = (i + 1) * DY + 9, w = i === N - 1 ? 74 : DX + 4, y = G0 + 5 - h, I = IMG[i % 2 ? 'house2' : 'house'], u = I.width / 340; g.save(); g.beginPath(); g.roundRect(x, y, w, h, 4); g.clip(); g.drawImage(I, 46 * u, 196 * u, 66 * u, 118 * u, x, y, w, 64); const q = g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, 'rgba(255,255,255,.55)'); q.addColorStop(Math.min(.9, 7 / h), 'rgba(255,255,255,.3)'); q.addColorStop(Math.min(.95, 7.6 / h), 'rgba(90,50,70,.10)'); q.addColorStop(1, 'rgba(90,50,70,.02)'); g.fillStyle = q; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(80,40,60,.12)'; g.fillRect(x, y + 7, 3.5, h); g.restore(); }
    prop(g, 'stake', X + 3 * DX + 52, G0 - N * DY + 2, 52); s.draw(g, t, { y: G0 - hy(t) }); arrow(g, X - 24, G0 - 104, X + 58, G0 - 104 - 46, smooth(span(t, a + .4, top - .4)), { a: 1 - span(t, top + .8, top + 1.2) }); sparkle(g, t, top + .5, xe, G0 - N * DY - 50, 44, 9);
  } };
});
scene('wakeup', 'Wake|up!', '깨어|일어나', () => {
  const s = new Kid('s', 178).into('sit', 3.2); const cut = Math.round((s.at.sit + .4) * FPS); s.F = s.F.slice(cut); const T = 1.7; s.F.length = Math.round((T + .35) * FPS); s.cell = s.F[s.F.length - 1][1]; s.leave(); const U = s.now; s.put('s_stretch', R(0, 48), { mix: 5, rate: .95 }).put('s_stretch', [...R(47, 38), ...R(39, 48)], { mix: 0, rate: .7 }); const V = s.now; s.put('s_stretch', [49, 50, 51], { mix: 6 }).still(3);
  return { on: [T + .1, U + .5], len: V + 1.8, still: V - .4, cam: [[0, 1.34, 190, 188], [T, 1.34, 190, 188], [U + .6, 1.2, 200, 174]], draw(g, t) {
    const day = smooth(span(t, T - .1, U + .4)), sy = lerp(158, 98, smooth(span(t, T, U + 1))); A(g, .35 * day, () => { g.fillStyle = '#FFE08A'; g.beginPath(); g.arc(112, sy, 27, 0, 7); g.fill(); }); A(g, day, () => { g.fillStyle = '#FFC93F'; g.beginPath(); g.arc(112, sy, 17, 0, 7); g.fill(); }); A(g, 1 - day, () => prop(g, 'moon', 116, 104 - 20 * day, 28, { mid: 1 }));
    prop(g, 'cushion', 178, G0 + 9, 23, { sh: .8 }); const r = t > T - .15 && t < T + 1.5 ? Math.sin(t * 70) * .1 : 0, cx = 262, cy = G0 + 2; prop(g, 'clock', cx + r * 12, cy, 50, { rot: r * .7, sh: .8 }); const q = [cx + r * 12, cy - 29]; g.strokeStyle = DARK; g.lineCap = 'round'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(...q); g.lineTo(q[0], q[1] - 11); g.moveTo(...q); g.lineTo(q[0] - 7, q[1] + 5); g.stroke();
    s.draw(g, t, { noShadow: 1 }); tint(g, .62 * (1 - day)); if (r) for (const v of [-1, 1]) for (let i = 0; i < 2; i++) { g.strokeStyle = RED; g.lineWidth = 3.4; g.beginPath(); g.arc(cx, cy - 27, 32 + i * 8 + 2 * Math.sin(t * 30), v > 0 ? -.55 : Math.PI - .55 + .0, v > 0 ? .25 : Math.PI + .25); g.stroke(); }
    for (let i = 0; i < 3; i++) { const p = (t * .5 + i / 3) % 1; if (t < T) A(g, Math.sin(p * Math.PI) * (1 - span(t, T - .3, T)), () => { g.fillStyle = '#EDE7FF'; g.font = `800 ${9 + p * 9}px sans-serif`; g.fillText('z', 192 + p * 26, G0 - 62 - p * 34); }); }
    sparkle(g, t, U + 1.3, 178, G0 - 62, 54, 11);
  } };
});

/* ── 못난이 새 동작 ── */
Object.assign(POSE, { m_dance: [0, 23], m_sing: [20, 41], m_write: [4, 54], m_listen: [38, 66] });
const MX = 109 / 311 * 238 / 281, mx = (x, y) => [(x - 138.3) * MX, (y - 408) * MX + 2];   // 못난이 시트 한 칸(281x413) 속 자리 → 장면 자리

/* 2과 dance: 발을 디딜 때마다 음표가 튄다 */
scene('dance', 'I am|dancing', '나는 있다|춤추고', () => {
  const m = new Kid('m', 222).still(.7).into('dance', 4.6), a = m.at.dance0, b = m.at.dance; m.leave().still(1.5);
  const s = new Kid('s', 118).still(b - .3).act('clap', 3.8).still(3), beat = []; for (let i = 1; i < m.F.length; i++) if (m.F[i][0] === 'm_dance' && m.F[i][1] !== m.F[i - 1][1] && (m.F[i][1] === 0 || m.F[i][1] === 12 || m.F[i][1] === 23) && i / FPS > a + .3) beat.push([i / FPS, m.F[i][1]]);
  return { on: [.35, a + .7], len: b + 6, still: b + 1.3, cam: [[0, 1.2, 188, 176], [b, 1.34, 200, 178]], draw(g, t) {
    beat.forEach(([q], i) => { const p = (t - q) / .55; if (p > 0 && p < 1) A(g, (1 - p) * .8, () => { g.strokeStyle = i % 2 ? RED : LAV; g.lineWidth = 3; g.beginPath(); g.ellipse(222, G0 + 2, 26 + 30 * out(p), 5 + 5 * out(p), 0, 0, 7); g.stroke(); }); });
    s.draw(g, t); m.draw(g, t);
    beat.forEach(([q, c], i) => { const p = (t - q) / 1.25; if (p <= 0 || p >= 1) return; const d = c === 12 ? -1 : 1, n = (i >> 1) % 3, x = 222 + d * (40 + [0, 32, 14][n] + 6 * p), y = G0 - 70 - [26, 40, 60][n] * back(Math.min(1, p * 2.2)) - 8 * p; note(g, x, y, 1.35, Math.sin(p * 9) * .25, Math.min(1, p * 8, (1 - p) * 3), i % 2 ? RED : LAV); });
  } };
});

/* 2과 sing: 입에서 나온 가락이 줄을 타고 간다 */
scene('sing', 'She|sings|at night', '그 애는|노래한다|밤에', () => {
  const m = new Kid('m', 150).still(.9).into('sing', 4.4), a = m.at.sing0, b = m.at.sing; m.leave().still(1.5); const T0 = a + .42, T1 = b + 4.3;
  const line = (v, k, t) => [159 + v * 199, G0 - 76 - v * 36 + Math.sin(v * 7 - t * 1.6) * 9 + (k - 1) * 6 * (.35 + v)];
  return { on: [.3, T0, T0 + 1.9], len: b + 6.1, still: b + 2.6, cam: [[0, 1.24, 190, 176], [b, 1.3, 212, 170]], draw(g, t) {
    tint(g, .56); for (let i = 0; i < 12; i++) star(g, 70 + (i * 71) % 300, 62 + (i * 37) % 74, 2 + i % 3 * .5, i, .55 + .4 * Math.sin(t * 3 + i * 2), '#FFE7A8'); A(g, .3, () => { g.fillStyle = '#FFE9A8'; g.beginPath(); g.arc(112, 104, 24, 0, 7); g.fill(); }); prop(g, 'moon', 112, 104, 34, { mid: 1 });
    const k = smooth(span(t, T0, T0 + 1.5)), e = span(t, T1, T1 + .7); m.draw(g, t);
    A(g, (1 - e) * .75, () => { g.strokeStyle = '#EDE7FF'; g.lineWidth = 1.8; g.lineCap = 'round'; for (let j = 0; j < 3; j++) { g.beginPath(); for (let i = 0; i <= 40 * k; i++) { const [x, y] = line(i / 40, j, t); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } });
    for (let i = 0; i < 12; i++) { const v = (t - T0 - i * .42) / 2.4; if (v <= 0 || v >= 1 || T0 + i * .42 > T1) continue; const [x, y] = line(v, 1, t); note(g, x, y + [0, -5, 4, -2][i % 4], .8 + .7 * v, Math.sin(t * 3 + i) * .18, Math.min(1, v * 9, (1 - v) * 5), ['#FFD76A', '#FF9C8C', '#C9BBF5'][i % 3]); }
  } };
});

/* 4과 write: 손이 움직이는 만큼 큰 종이에 글줄이 남는다 */
scene('write', 'She|writes', '그 애는|쓴다', () => {
  const m = new Kid('m', 134).still(.6).into('write', 1.9), a = m.at.write0; let i0 = m.F.findIndex((f) => f[0] === 'm_write' && f[1] === 0); const W = i0 / FPS, D = 1.65; m.leave().act('aha', .7).still(1.5);
  const pt = (v) => { const x = 108 * v, q = v * 86; return [x - 3.4 * Math.sin(q), -4.2 * (1 - Math.cos(q)) * (.75 + .4 * Math.sin(v * 21))]; }, gap = (v) => [[.17, .22], [.48, .53], [.74, .79]].some(([p, q]) => v > p && v < q);
  return { on: [.3, W], len: W + 2 * D + 3.1, still: W + 1.5 * D, two: W + D + .1, cam: [[0, 1.2, 196, 178], [a + .4, 1.28, 208, 172]], draw(g, t) {
    const k = back(span(t, a + .25, a + .8));
    A(g, span(t, a + .5, a + .9) * .8, () => { g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.moveTo(136, G0 - 54); g.lineTo(206, G0 - 116); g.lineTo(206, G0 - 22); g.closePath(); g.fill(); }); m.draw(g, t); if (k <= 0) return;
    g.save(); g.translate(268, G0 - 68); g.rotate(.025); g.scale(k, k); g.fillStyle = 'rgba(70,60,40,.16)'; g.beginPath(); g.roundRect(-64, -52, 134, 112, 7); g.fill(); g.fillStyle = '#FFFDF7'; g.beginPath(); g.roundRect(-67, -56, 134, 112, 7); g.fill();
    g.strokeStyle = '#D9E3EE'; g.lineWidth = 1.2; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-58, -24 + i * 24); g.lineTo(58, -24 + i * 24); g.stroke(); } g.strokeStyle = '#F0A9A0'; g.beginPath(); g.moveTo(-59, -50); g.lineTo(-59, 50); g.stroke();
    let tip = [-54, -26]; g.strokeStyle = DARK; g.lineWidth = 2.3; g.lineCap = g.lineJoin = 'round';
    for (let j = 0; j < 2; j++) { const v = span(t, W + j * D, W + j * D + D * .93); if (v <= 0) continue; g.beginPath(); let up = true; for (let i = 0; i <= 260 * v; i++) { const u = i / 260; if (gap(u)) { up = true; continue; } const [x, y] = pt(u); up ? g.moveTo(x - 54, y - 26 + j * 24) : g.lineTo(x - 54, y - 26 + j * 24); up = false; } g.stroke(); const [x, y] = pt(v); tip = [x - 54, y - 26 + j * 24]; }
    const e = span(t, W + 2 * D + .1, W + 2 * D + .5); A(g, 1 - e, () => { g.translate(tip[0] + e * 14, tip[1] - e * 14); g.rotate(.62); g.fillStyle = '#D8B25A'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-3.4, -4, -2.8, -9); g.lineTo(2.8, -9); g.quadraticCurveTo(3.4, -4, 0, 0); g.fill(); g.strokeStyle = DARK; g.lineWidth = .9; g.beginPath(); g.moveTo(0, -1); g.lineTo(0, -6); g.stroke(); g.fillStyle = DARK; g.fillRect(-3.2, -13, 6.4, 4.4); g.fillStyle = LAV; g.beginPath(); g.roundRect(-3.9, -43, 7.8, 31, 3); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-1.9, -40, 1.8, 26); g.fillStyle = '#D8B25A'; g.fillRect(2.2, -41, 2.6, 13); }); g.restore();
    sparkle(g, t, W + 2 * D + .5, 268, G0 - 68, 74, 10);
  } };
});

/* 32과 listen: 소리가 귀로 들어간다 */
scene('listen', 'I came|to|listen', '나는 왔다|쪽으로|듣는', () => {
  const m = new Kid('m', 20).walk(136).into('listen', 4.2), a = m.at.listen0, b = m.at.listen; m.leave().still(1.4); const E = [149, G0 - 83], X = 292;
  return { on: [.4, a + .1, a + 1], len: b + 5.6, still: b + 2, cam: [[0, 1.16, 200, 176], [a, 1.2, 206, 176], [b, 1.32, 212, 176]], draw(g, t) {
    const sing = (t > .3) * (1 - span(t, b + 4, b + 4.4)), j = Math.abs(Math.sin(t * 5)) * 4 * sing; shade(g, X, G0, 22); prop(g, 'dog', X, G0 - j, 50, { flip: -1, rot: Math.sin(t * 5) * .06 * sing }); m.draw(g, t);
    const k = smooth(span(t, a + .2, a + .9)); for (let i = 0; i < 16; i++) { const t0 = .5 + i * .5, v = (t - t0) / 1.9; if (v <= 0 || v >= 1 || t0 > b + 3.2) continue; const u = smooth(v) * .5 + v * .5, hit = smooth(span(t0 + 1, a, a + .6)), x1 = lerp(200, E[0], hit), y1 = lerp(G0 - 128, E[1], hit), x = lerp(X - 24, x1, u), y = lerp(G0 - 36, y1, u) - 26 * Math.sin(Math.PI * u) + Math.sin(v * 9 + i) * 3; note(g, x, y, lerp(1.25, lerp(1.1, .55, hit), u), Math.sin(v * 7 + i) * .2, Math.min(1, v * 7, (1 - v) * (hit > .5 ? 9 : 3)), i % 2 ? RED : LAV); }
    if (k > 0) for (let i = 0; i < 2; i++) { const p = ((t * 1.1 + i / 2) % 1); A(g, k * Math.sin(p * Math.PI) * .8 * (1 - span(t, b + 4, b + 4.4)), () => { g.strokeStyle = LAV; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.arc(E[0] + 2, E[1], lerp(30, 14, p), -.75, .6); g.stroke(); }); }
  } };
});
