/* 단어 장면 엔진. 시간을 넣으면 그 순간의 그림이 나온다: SCENES.love().draw(g, 초)
   걷기는 그림 한 장마다 재 둔 거리만큼만 몸을 옮긴다. 그래서 발이 안 미끄러진다. */
const FPS = 36, G0 = 244, KID = { s: 84 / 262, m: 109 / 311 }, IMG = {}, DARK = '#3B2F2A', RED = '#D9543F', LAV = '#7A68AE';
const R = (a, b) => { const r = [], d = a <= b ? 1 : -1; for (let i = a; d > 0 ? i <= b : i >= b; i += d) r.push(i); return r; };
const clamp = (v) => Math.max(0, Math.min(1, v)), smooth = (v) => { v = clamp(v); return v * v * (3 - 2 * v); }, span = (t, a, b) => clamp((t - a) / (b - a));
const out = (v) => 1 - Math.pow(1 - clamp(v), 3), back = (v) => { v = clamp(v); return v === 0 ? 0 : 1 + 2.7 * Math.pow(v - 1, 3) + 1.7 * Math.pow(v - 1, 2); }, lerp = (a, b, k) => a + (b - a) * k;
/* key(t, [[초, 값], …]): 사이를 부드럽게 잇는다 */
const key = (t, K, e = smooth) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return lerp(K[i - 1][1], K[i][1], e(span(t, K[i - 1][0], K[i][0]))); return K[K.length - 1][1]; };

/* 쉬는 구간: [버티는 처음, 끝] */
const POSE = { s_look: [20, 26], s_tilt: [24, 32], s_worry: [32, 41], s_clap: [14, 22], s_up: [20, 34], s_sit: [30, 48], s_scratch: [16, 25], s_dunno: [14, 24], m_think: [22, 42], m_aha: [32, 50], m_shock: [32, 48], m_hooray: [48, 56], m_hug: [55, 84], m_push: [48, 76], m_listen: [40, 72] };
const REST = { s: [...R(14, 26), ...R(25, 0), ...R(1, 13)], m: [...R(14, 28), ...R(27, 0), ...R(1, 13)] };
const EXIT = { s: [64, 32], m: [60, 30] }, STOP = { s: 23, m: 26 }, TURN = { s: [9, 56], m: [13, 12] };

class Kid {
  constructor(k, x, dir = 1) { this.k = k; this.x = x; this.dir = dir; this.F = []; this.at = {}; this.q = 0; }
  get now() { return this.F.length / FPS; }
  mark(n) { this.at[n] = this.now; return this; }
  put(sheet, cells, { mix = 4, sign = 1, scale = 1, rate = 1 } = {}) {
    const prev = this.F[this.F.length - 1], M = META[sheet], dx = M.dx || (M.L && this.ldx);
    let acc = 0, n = 0;
    for (const c of cells) {
      acc += 1 / rate;
      while (acc > .001) { acc -= 1; const f = [sheet, c, this.x, this.dir]; if (mix && prev && n < mix) f.push(prev, (n + 1) / (mix + 1)); this.F.push(f); n++; if (dx) this.x += (dx[c] || 0) * KID[this.k] * this.dir * sign * scale * rate; }
    }
    return this;
  }
  still(sec) { const s = REST[this.k], n = Math.round(sec * FPS), a = this.last !== 'rest'; const c = Array.from({ length: n }, () => s[this.q++ % s.length]); this.put(this.k + '_breathe', c, { mix: a ? 4 : 0 }); this.last = 'rest'; return this; }
  until(t) { return t > this.now ? this.still(t - this.now) : this; }
  /* 동작에 들어가서 hold초 버틴다. 돌아오는 건 back() */
  into(name, hold = .6, rate = 1) {
    const sh = this.k + '_' + name, q = META[sh].seq, [lo, hi] = POSE[sh]; this.mark(name + 0); this.put(sh, q.slice(0, q.indexOf(hi) + 1), { rate }); this.mark(name); this.open = [sh, hi];
    return this.stay(hold);
  }
  stay(sec) { const [sh, hi] = this.open, lo = POSE[sh][0], n = Math.round(sec * FPS), w = [...R(hi - 1, lo), ...R(lo + 1, hi)], c = []; for (let i = 0; i < n; i++) c.push(w[i % w.length]); let e = c.length ? c[c.length - 1] : hi; this.put(sh, c, { mix: 0 }); this.cell = e; return this; }
  leave() { const [sh] = this.open, q = META[sh].seq; this.put(sh, q.slice(q.indexOf(this.cell ?? this.open[1]) + 1), { mix: 0 }); this.last = 'act'; return this; }
  act(name, hold = .6, rate = 1) { return this.into(name, hold, rate).leave(); }
  freeze(sec) { const f = this.F[this.F.length - 1]; for (let i = 0; i < sec * FPS; i++) this.F.push([f[0], f[1], this.x, this.dir]); return this; }
  link(n) { const L = META[this.k + '_link'].L[n]; this.ldx = Object.fromEntries(L.dx.map((d, i) => [L.at + i, d])); return this.put(this.k + '_link', R(L.at, L.at + L.n - 1), { mix: 0 }); }
  face(dir) { this.dir = dir; return this; }
  /* to까지 걷는다. 서 있었으면 돌아서서 걷고, 화면 밖이면 걸으며 들어온다. stop=false면 걷던 채로 끝난다 */
  walk(to, { stop = true, rate = 1 } = {}) {
    const k = this.k, W = k + '_walk', dx = META[W].dx, n = dx.length, u = KID[k]; if (Math.abs(to - this.x) > 1) this.dir = to > this.x ? 1 : -1;
    const tail = stop ? META[k + '_greet'].dx.slice(0, STOP[k] + 1).reduce((a, b) => a + b, 0) * u : 0;
    let from;
    if (this.F.length && this.last !== 'walk') { this.put(k + '_greet', R(STOP[k], TURN[k][0]), { sign: -1 }); this.link('turnwalk'); from = TURN[k][1]; }
    const D = Math.abs(to - this.x) - tail; let best;
    for (const e of (stop ? EXIT[k] : [...dx.keys()])) for (const s0 of (from === undefined ? [...dx.keys()] : [from])) {
      let c = s0, d = dx[c] * u, L = [c]; for (let g = 0; g < 900; g++) { if (c === e) { const q = Math.abs(Math.log(D / d)); if (!best || q < best[0]) best = [q, L.slice(), D / d]; if (d > D * 1.6) break; } c = (c + 1) % n; L.push(c); d += dx[c] * u; }
    }
    if (best[0] > .16) console.warn('걸음 늘임', k, Math.round(D), best[2].toFixed(2));
    this.slip = Math.max(this.slip || 0, best[0]);
    this.put(W, best[1], { scale: best[2], mix: from === undefined && this.F.length ? 3 : 0, rate }); this.last = 'walk';
    if (stop) { this.put(k + '_greet', R(0, STOP[k]), { mix: best[1][best[1].length - 1] === EXIT[k][0] ? 0 : 3, rate }); this.last = 'stop'; }
    return this;
  }
  wave(sec = 1.2) { const k = this.k, u = k + '_greet', [a, b, e, d] = k === 's' ? [41, 74, 75, 37] : [62, 80, 109, 51], w = R(a, b), n = Math.max(1, Math.round(sec * FPS / w.length)); this.put(u, R(STOP[k], a - 1)).mark('wave'); for (let i = 0; i < n; i++) this.put(u, w, { mix: 0 }); this.put(u, R(b + 1, e), { mix: 0 }); this.link('handdown'); this.put(u, R(d, STOP[k]), { mix: 0 }); this.last = 'act'; return this; }
  run(sec) { const u = 'm_run', n = META[u].n; if (this.last !== 'run' && this.F.length) { this.put('m_greet', R(26, 13), { sign: -1 }); this.link('turnwalk'); this.put('m_walk', R(12, 20), { mix: 0 }); this.link('walkrun'); this.c = 18; } this.c = this.c || 0; this.mark('run'); const c = []; for (let i = 0; i < sec * FPS; i++) c.push(this.c++ % n); while (this.c % n !== 15) c.push(this.c++ % n); this.put(u, c, { mix: 0 }); this.last = 'run'; return this; }
  halt() { this.link('runwalk'); this.put('m_walk', R(26, 30), { mix: 0 }); this.put('m_greet', R(0, 26), { mix: 3 }); this.last = 'stop'; return this; }
  f(t) { return this.F[Math.max(0, Math.min(Math.floor(t * FPS), this.F.length - 1))]; }
  X(t) { return this.f(t)[2]; }
  draw(g, t, o = {}) {
    const f = this.f(t), k = KID[this.k] * (o.s || 1), base = g.globalAlpha, y = (o.y ?? G0) + (this.k === 'm' ? 2 : 0) * (o.s || 1), x = f[2] + (o.dx || 0);
    if (!o.noShadow && !o.only) shade(g, x, (o.y ?? G0) - 1, (this.k === 'm' ? 27 : 21) * (o.s || 1));
    const one = ([sh, n, px, dir], al) => { const s = o.only ? sh + o.only : sh, M = META[sh]; if (o.only && !M.h_) return; const w = M.w * k, h = M.h * k; g.globalAlpha = base * al; g.save(); g.translate(px + (o.dx || 0), y + (o.up || 0)); if (o.rot) g.rotate(o.rot); g.scale(dir, 1); const I = IMG[s], cw = I.width / 12, ch = I.height / Math.round(I.height / (M.h * cw / M.w)); g.drawImage(I, n % 12 * cw, (n / 12 | 0) * ch, cw, ch, -w * M.cx, -h + M.foot * k, w, h); g.restore(); };
    if (f[4]) one(f[4], Math.min(1, 3 - 3 * f[5])); one(f, f[4] ? f[5] : 1); g.globalAlpha = base;
  }
  /* 품에 든 물건 앞에 손만 한 번 더 그린다 */
  hands(g, t, o = {}) { this.draw(g, t, { ...o, only: '_h' }); }
}

/* 그리기 도구 */
function shade(g, x, y, r, a = 1) { g.save(); g.translate(x, y); g.scale(1, .2); const c = g.createRadialGradient(0, 0, 2, 0, 0, r); c.addColorStop(0, `rgba(70,60,40,${.34 * a})`); c.addColorStop(.6, `rgba(70,60,40,${.18 * a})`); c.addColorStop(1, 'rgba(70,60,40,0)'); g.fillStyle = c; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.restore(); }
const A = (g, a, fn) => { if (a <= .003) return; const b = g.globalAlpha; g.save(); g.globalAlpha = b * Math.min(1, a); fn(); g.restore(); g.globalAlpha = b; };
/* 물건: 발밑 가운데가 (x,y), 키가 h */
function prop(g, n, x, y, h, { rot = 0, flip = 1, a = 1, sx = 1, sy = 1, sh = 0, mid = 0 } = {}) {
  const [pw, ph] = PROP[n], w = pw / ph * h; if (sh) shade(g, x, y - 1, w * .55, sh);
  A(g, a, () => { g.translate(x, mid ? y : y - h / 2 * sy); g.rotate(rot); g.scale(flip * sx, sy); g.drawImage(IMG[n], -w / 2, -h / 2, w, h); });
}
function heartPath(g, r) { g.beginPath(); g.moveTo(0, r * .95); g.bezierCurveTo(-r * 1.55, -r * .05, -r * .95, -r * 1.15, 0, -r * .38); g.bezierCurveTo(r * .95, -r * 1.15, r * 1.55, -r * .05, 0, r * .95); g.closePath(); }
function heart(g, x, y, r, rot = 0, a = 1) { if (r <= .1) return; A(g, a, () => { g.translate(x, y); g.rotate(rot); const c = g.createRadialGradient(-r * .4, -r * .45, r * .1, 0, 0, r * 1.5); c.addColorStop(0, '#FF9A94'); c.addColorStop(.45, '#EE5A5A'); c.addColorStop(1, '#C93B48'); heartPath(g, r); g.fillStyle = c; g.fill(); g.beginPath(); g.ellipse(-r * .5, -r * .38, r * .2, r * .12, -.6, 0, 7); g.fillStyle = 'rgba(255,255,255,.55)'; g.fill(); }); }
function note(g, x, y, s, rot = 0, a = 1, col = LAV) { A(g, a, () => { g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = g.strokeStyle = col; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.ellipse(-3, 6, 4.4, 3.3, -.35, 0, 7); g.fill(); g.beginPath(); g.moveTo(1, 5.5); g.lineTo(1, -9); g.quadraticCurveTo(3, -4, 7.5, -3.5); g.stroke(); }); }
function star(g, x, y, r, rot = 0, a = 1, col = '#F2B84B') { A(g, a, () => { g.translate(x, y); g.rotate(rot); g.beginPath(); for (let i = 0; i < 10; i++) { const q = i % 2 ? r * .45 : r, n = i * Math.PI / 5 - Math.PI / 2; g.lineTo(Math.cos(n) * q, Math.sin(n) * q); } g.closePath(); g.fillStyle = col; g.lineJoin = 'round'; g.fill(); }); }
/* 화살표가 k(0~1)만큼 자란다 */
function arrow(g, x0, y0, x1, y1, k, { col = RED, w = 5, a = 1, head = 1, dash = 0 } = {}) {
  if (k <= 0) return; const x = lerp(x0, x1, k), y = lerp(y0, y1, k), q = Math.atan2(y1 - y0, x1 - x0), H = w * 2.6 * head;
  A(g, a, () => { g.strokeStyle = g.fillStyle = col; g.lineWidth = w; g.lineCap = dash ? 'butt' : 'round'; if (dash) g.setLineDash([dash, dash * .8]); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x - Math.cos(q) * H * .8, y - Math.sin(q) * H * .8); g.stroke(); g.setLineDash([]); if (head) { g.translate(x, y); g.rotate(q); g.beginPath(); g.moveTo(0, 0); g.lineTo(-H, -H * .72); g.lineTo(-H, H * .72); g.closePath(); g.lineJoin = 'round'; g.fill(); } });
}
function puff(g, x, y, w, h) { g.beginPath(); for (const [a, b, r] of [[-.3, .08, .3], [0, -.12, .38], [.3, .06, .31], [-.12, .2, .3], [.14, .2, .3]]) { g.moveTo(x + a * w + r * h, y + b * h); g.arc(x + a * w, y + b * h, r * h * 1.15, 0, 7); } g.fill(); }
/* 생각 구름: (hx,hy) 머리에서 방울이 올라와 (x,y)에 크기 w로 뜬다. fn은 구름 안 그림 */
function cloud(g, t, t0, hx, hy, x, y, w, fn, t1 = 1e9) {
  const a = span(t, t0, t0 + .15) * (1 - span(t, t1, t1 + .3)); if (a <= 0) return; const s = back(span(t, t0 + .3, t0 + .75)), d = x > hx ? 1 : -1;
  A(g, a, () => { g.fillStyle = 'rgba(255,255,255,.95)'; g.shadowColor = 'rgba(90,75,60,.22)'; g.shadowBlur = 8; for (const [i, k, r] of [[0, .15, 2.4], [1, .38, 4]]) { const v = back(span(t, t0 + i * .13, t0 + i * .13 + .2)); g.beginPath(); g.arc(lerp(hx, x - d * w * .3, k), lerp(hy, y + w * .28, k), r * v, 0, 7); g.fill(); } if (s > .02) { g.translate(x, y + Math.sin(t * 1.6) * 1.5); g.scale(s, s); puff(g, 0, 0, w, w * .62); g.shadowColor = 'transparent'; if (fn) fn(); } });
}
function sky(g, x, y, s, a = 1, dark = 0) { A(g, a, () => { g.translate(x, y); g.scale(s, s); g.fillStyle = dark ? '#9AA7B8' : '#FFFFFF'; puff(g, 0, 0, 70, 34); g.fillStyle = dark ? 'rgba(80,92,112,.25)' : 'rgba(150,180,205,.25)'; g.beginPath(); g.ellipse(0, 13, 30, 4, 0, 0, 7); g.fill(); }); }
function bulb(g, x, y, s, on) { g.save(); g.translate(x, y); g.scale(s, s); if (on > 0) { g.strokeStyle = `rgba(242,184,75,${on})`; g.lineWidth = 2.6; g.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; if (i === 2) continue; g.beginPath(); g.moveTo(Math.cos(a) * 17, Math.sin(a) * 17); g.lineTo(Math.cos(a) * (19 + 5 * on), Math.sin(a) * (19 + 5 * on)); g.stroke(); } } const c = g.createRadialGradient(-3, -4, 1, 0, 0, 14); c.addColorStop(0, on > 0 ? '#FFFBE6' : '#F4F1EA'); c.addColorStop(1, on > 0 ? '#F7C64E' : '#CFC8BC'); g.fillStyle = c; g.beginPath(); g.arc(0, 0, 12, Math.PI * .72, Math.PI * .28); g.quadraticCurveTo(5, 13, 5, 16); g.lineTo(-5, 16); g.quadraticCurveTo(-5, 13, -8.6, 9); g.fill(); g.fillStyle = '#A08D7A'; g.fillRect(-5, 16, 10, 6); g.fillRect(-3, 22, 6, 2); g.restore(); }
/* 강아지: x까지 깡충깡충. T=[[초,x],…] */
function dog(g, t, T, h = 42, o = {}) { const x = key(t, T, (v) => v), x2 = key(t + .05, T, (v) => v), mv = Math.abs(x2 - x) > .2, b = mv ? Math.abs(Math.sin(t * 11)) : 0; prop(g, 'dog', x, G0 + (o.y || 0) - b * 9, h, { flip: o.flip || (x2 < x ? -1 : 1), sy: 1 - (mv ? .07 * (1 - b) : .015 * Math.sin(t * 3)), rot: (o.rot || 0) + (mv ? (x2 < x ? -1 : 1) * -.09 * b : 0) }); return x; }
const sparkle = (g, t, t0, x, y, r = 26, n = 7, col) => { const p = span(t, t0, t0 + .6); if (p <= 0 || p >= 1) return; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + .4; star(g, x + Math.cos(a) * r * (.45 + .55 * out(p)), y + Math.sin(a) * r * (.45 + .55 * out(p)), 4.5 * (1 - p * .5), a + p, 1 - p, col); } };
const hearts = (g, t, t0, x, y, n = 6, w = 20) => { for (let i = 0; i < n; i++) { const p = (t - t0 - i * .3) / 1.5; if (p <= 0 || p >= 1) continue; const s = i % 2 ? 1 : -1; heart(g, x + s * (w + (i * 5) % 9) + Math.sin(p * 5 + i) * 3, y - p * 44, 3 + (i % 3) * 1.1, s * .2, Math.min(1, p * 6, (1 - p) * 2.2)); } };
/* 바깥: 들판이 옆으로 끝없이 이어진다 */
function field(g, cx = 200) { const w = 760, h = 424.2, x0 = -180 + (cx - 200) * .7; for (let i = Math.floor((cx - 420 - x0) / w); i <= Math.ceil((cx + 420 - x0) / w); i++) { g.save(); g.translate(x0 + i * w + (i % 2 ? w : 0), -84.1); g.scale(i % 2 ? -1 : 1, 1); g.drawImage(IMG.bg, 0, 0, w + .6, h); g.restore(); } }
function room(g) { const c = g.createLinearGradient(0, -80, 0, 226); c.addColorStop(0, '#F6E9D6'); c.addColorStop(1, '#F1DFC6'); g.fillStyle = c; g.fillRect(-200, -100, 900, 326); g.fillStyle = '#FFF8EC'; g.fillRect(-200, 222, 900, 7); const f = g.createLinearGradient(0, 229, 0, 340); f.addColorStop(0, '#D9B48C'); f.addColorStop(1, '#C99F74'); g.fillStyle = f; g.fillRect(-200, 229, 900, 200); g.strokeStyle = 'rgba(120,80,50,.16)'; g.lineWidth = 1; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-200, 240 + i * 14 + i * i * 2); g.lineTo(700, 240 + i * 14 + i * i * 2); g.stroke(); } }
/* 카메라를 놓고 뒤 배경까지 칠한다. K=[[초,배율,cx,cy],…] */
function camera(g, W, H, t, K, bg = field) {
  const z = key(t, K.map((k) => [k[0], k[1]])), cx = key(t, K.map((k) => [k[0], k[2]])), cy = key(t, K.map((k) => [k[0], k[3]])), u = W / 400;
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = '#CFE8F5'; g.fillRect(0, 0, W, H); g.setTransform(u * z, 0, 0, u * z, u * (200 - cx * z), u * (150 - cy * z)); bg(g, cx); return cx;
}
const tint = (g, a, c = '#6E7BC4') => A(g, a, () => { g.globalCompositeOperation = 'multiply'; g.fillStyle = c; g.fillRect(-2000, -300, 9000, 900); });   // 곱하기로 어둡게: 색이 안 뿌옇다
