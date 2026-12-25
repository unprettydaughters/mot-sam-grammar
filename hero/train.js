// 첫 화면. 펠트 기차가 두 아이를 태우고 들어온다. 앞 칸 아이가 손을 흔들면 낱말이 앞에서부터 뜨고, 「앞뒤 바꾸기」를 누르면 두 아이가 자리를 바꾼다
(() => {
  const stage = document.querySelector('#hero'), $ = (s) => stage.querySelector(s), train = $('.train'); let calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cars = [...stage.querySelectorAll('.car')], wheels = [...stage.querySelectorAll('.wh')].map((el) => ({ el, r: +el.style.getPropertyValue('--r') })), words = [...stage.querySelectorAll('.word')];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms)), 곳 = document.currentScript.src.replace(/[^/]*$/, 'sheet/');

  /* 두 아이. 자리와 키는 기차 그림의 픽셀로 센다(기차 898 × 301). y는 철길에서 위로 */
  const 자리 = [{ x: 232, y: 281, car: 0 }, { x: 764, y: 239, car: 2 }], 키 = { m: 230, s: 177 }, 그림키 = { m: 201.6, s: 155.4 };
  const bmp = new Map(), load = (n) => { if (!bmp.has(n)) bmp.set(n, (async () => { const i = new Image(); i.src = 곳 + n + '.webp'; await i.decode(); return createImageBitmap(i); })()); return bmp.get(n); };
  const span = (a, b, f) => { const r = [], d = a <= b ? 1 : -1; for (let i = a; d > 0 ? i <= b : i >= b; i += d) r.push(f(i)); return r; };
  function frames(c, a) {
    if (a !== 'wave') return HERO[c].v7.seq[a].map((k) => [a, k]);
    const S = HERO[c].v6, [p, q] = S.shake, H = S.link.handdown, w = (i) => ['wave', i - S.wave.at];
    return [...span(S.stop, q, w), ...span(p, q, w), ...span(q + 1, H.a, w), ...H.dx.map((_, t) => ['link', H.at + t]), ...span(H.b, S.stop, w)];
  }
  class Kid {
    constructor(c, seat) {
      Object.assign(this, { c, seat, F: [], i: 0, t: 0, id: 0, map: {}, x: 자리[seat].x, y: 자리[seat].y });
      this.el = document.createElement('div'); this.el.className = 'kid'; this.el.hidden = true;
      this.cv = document.createElement('canvas'); this.el.append(this.cv); $('.kids').append(this.el); this.g = this.cv.getContext('2d');
    }
    /* 동작을 차례로 한 번씩 하고, 쉬는 동작을 되풀이한다 */
    async act(L, idle = ['breathe']) {
      const my = ++this.id, N = [...new Set(L.flatMap((a) => a === 'wave' ? ['wave', 'link'] : [a]))], B = await Promise.all(N.map((n) => load(this.c + '_' + n))).catch(() => 0);
      if (!B || my !== this.id && this.F.length) return; N.forEach((n, i) => { this.map[n] = B[i]; });
      Object.assign(this, { F: L.flatMap((a) => frames(this.c, a)), i: 0, t: 0, end: my === this.id ? () => this.act([idle[0]], [...idle.slice(1), idle[0]]) : null });
    }
    hop(seat, h) { this.fly = { a: { x: this.x, y: this.y }, t: 0, h }; this.seat = seat; }
    tick(dt) {
      const f = this.fly, P = 자리[this.seat];
      if (f) { f.t = Math.min(f.t + dt / .7, 1); const e = f.t * f.t * (3 - 2 * f.t); this.x = f.a.x + (P.x - f.a.x) * e; this.y = f.a.y + (P.y - f.a.y) * e + Math.sin(Math.PI * f.t) * f.h; if (f.t === 1) { this.fly = null; 흔들[P.car] = 0; } }
      if (this.F.length) { this.t += dt * 40; this.i = Math.min(Math.ceil(this.t), this.F.length - 1); if (this.t >= this.F.length && this.end) { const g = this.end; this.end = null; g(); } }
      this.el.classList.toggle('up', !!f);
      const q = this.F[this.i], b = q && this.map[q[0]], key = q && q[0] + q[1];
      if (b && key !== this.key) {
        this.key = key; const S = HERO[this.c][q[0] === 'wave' || q[0] === 'link' ? 'v6' : 'v7'], { w, h, cols } = S;
        if (S !== this.S) { this.S = S; this.cv.width = w; this.cv.height = h; this.cv.style.cssText = `left:${-w * S.cx}px;top:${S.foot - h}px`; }
        this.g.clearRect(0, 0, w, h); this.g.drawImage(b, q[1] % cols * w, (q[1] / cols | 0) * h, w, h, 0, 0, w, h); this.el.hidden = false;
      }
      const m = f ? [0, 0] : 몸[P.car]; this.el.style.transform = `translate(${this.x * k + m[0] * this.y}px,${(301 - this.y) * k + m[1]}px) scale(${키[this.c] * k / 그림키[this.c]})`;
    }
  }

  /* 기차. X는 멈출 자리에서 떨어진 거리, 흔들은 칸마다 덜컹한 뒤로 지난 초 */
  let k = 1, X = 0, 달림 = null, T = 0, 연기때 = 0; const 흔들 = [9, 9, 9], 몸 = [[0, 0], [0, 0], [0, 0]], 연기 = [];
  const measure = () => { k = train.clientWidth / 898; }; measure(); new ResizeObserver(() => { measure(); if (calm || !보임) draw(0); }).observe(stage);
  function puff() { const el = $('.smoke').cloneNode(); el.hidden = false; $('.puffs').append(el); 연기.push({ el, t: 0, x: train.offsetLeft + X + 98 * k, y: train.offsetTop, s: 연기.length % 2 ? 1 : -1 }); }
  function draw(dt) {
    T += dt;
    if (달림) { 달림.t = Math.min(달림.t + dt / 2.6, 1); X = 달림.a * (1 - 달림.t) ** 2.4; if (달림.t === 1) { 달림.end(); 달림 = null; 흔들.fill(0); } }
    train.style.transform = `translateX(${X}px)`; wheels.forEach((w) => { w.el.style.transform = `rotate(${X / w.r / k}rad)`; });
    const 빠르기 = 달림 ? Math.min((1 - 달림.t) * 1.6, 1) : 0;
    cars.forEach((c, i) => {
      흔들[i] += dt; const 덜컹 = Math.exp(-흔들[i] * 4) * Math.sin(흔들[i] * 15), y = -Math.abs(Math.sin(X / k / 95 + i * .9)) * 5 * k * 빠르기, r = 덜컹 * -.022, 숨 = i || 달림 || calm ? 0 : Math.sin(T * 5) * .006;
      c.style.transform = `translateY(${y}px) rotate(${r}rad) scaleY(${1 + 숨})`; 몸[i] = [r * k, y - 숨 * 자리[0].y * k];
    });
    if (!calm && (연기때 -= dt) < 0) { puff(); 연기때 = 달림 ? .32 : 1.5; }
    for (let i = 연기.length; i--;) { const p = 연기[i]; p.t += dt / 2.6; if (p.t >= 1) { p.el.remove(); 연기.splice(i, 1); continue; } const e = 1 - (1 - p.t) ** 2; p.el.style.transform = `translate(${p.x - e * 34 * k + Math.sin(p.t * 5) * 7 * k * p.s}px,${p.y - e * 140 * k}px) scale(${.3 + e * .45})`; p.el.style.opacity = p.t < .45 ? 1 : (1 - p.t) / .55; }
    m.tick(dt); s.tick(dt);
  }

  const m = new Kid('m', 0), s = new Kid('s', 1), 이름 = { m: ['Motnan', '못난이'], s: ['Samdol', '삼돌이'] }; let 바뀜 = false, 바쁨 = true;
  const 두아이 = () => 바뀜 ? [s, m] : [m, s];
  function write() { 두아이().forEach((a, i) => { const w = words[i * 2]; w.querySelector('b').textContent = 이름[a.c][0]; w.querySelector('span').textContent = 이름[a.c][1] + (i ? '를' : '가'); }); }
  /* 앞 칸 아이가 부르고, 낱말이 앞에서부터 하나씩 뜨고, 뒤 칸 아이가 대답한다 */
  async function call() {
    const [a, b] = 두아이(); a.act(['wave'], ['breathe', 'breathe', 'breathe', 'breathe', 'wave']); load('s_wave'); load('s_link');
    write(); await wait(250); for (const [i, w] of words.entries()) { w.classList.add('on'); if (i === 1) stage.classList.add('lit'); await wait(280); }
    const 답 = b === s ? 'clap' : 'hooray'; b.act([답], ['breathe', 'breathe', 'breathe', 'breathe', 답]); stage.classList.add('ready'); 바쁨 = false;
  }
  async function turn() {
    if (바쁨) return; 바쁨 = true; 바뀜 = !바뀜; load('m_hooray'); words.forEach((w) => w.classList.remove('on')); stage.classList.remove('lit');
    m.act(['breathe']); s.act(['breathe']); m.hop(바뀜 ? 1 : 0, 30); s.hop(바뀜 ? 0 : 1, 15); if (calm) { calm = false; $('.smoke').hidden = true; loop(performance.now()); }
    await wait(780); call();
  }
  $('.turn').addEventListener('click', turn); train.addEventListener('click', turn);

  /* 화면에 보일 때만 돈다. 「움직임 줄이기」를 켠 사람에게는 다 온 모습으로 멈춰 두고, 누르면 그때 움직인다 */
  let 보임 = false, last = 0;
  function loop(t) { last = t; requestAnimationFrame(function f(n) { if (!보임) return; draw(Math.min(n - last, 40) / 1000); last = n; requestAnimationFrame(f); }); }
  const ready = Promise.race([Promise.all([load('m_breathe'), load('s_breathe')]), wait(3000)]).catch(() => 0);
  async function start() {
    await ready; const 섰다 = Promise.all([m.act(['breathe']), s.act(['breathe'])]); load('m_wave'); load('m_link');
    if (calm) { write(); words.forEach((w) => w.classList.add('on')); stage.classList.add('lit', 'ready'); $('.smoke').hidden = false; await 섰다; draw(0); stage.classList.remove('wait'); 바쁨 = false; return; }
    X = stage.clientWidth / 2 + train.clientWidth * .55; draw(0); stage.classList.remove('wait'); 달림 = { a: X, t: 0, end: call }; loop(performance.now());
  }
  let 처음 = true; new IntersectionObserver(([e]) => { const v = e.isIntersecting; if (v === 보임) return; 보임 = v; if (!v) return; if (처음) { 처음 = false; start(); } else if (!calm) loop(performance.now()); }, { threshold: .05 }).observe(stage);
})();
