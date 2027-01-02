// 공부 기록. 언제 들어와서 몇 과의 무엇을 얼마나 했고 무슨 답을 놓았는지 이 기기(localStorage)에 적는다
// 누구인지는 적지 않는다. 로그인한 학생이면 study-sync.js가 같은 줄을 창고로 옮긴다
// 부르는 법: <script src="study.js"></script> 방문만 센다
//           <script src="…/study.js" data-step="숲 게임"></script> 그 화면에 있는 동안을 공부 시간으로 센다
//           <script src="…/study.js" data-toon="rhythm"></script> 만화. 과 화면에서 넘어왔으면 그 과의 만화로 센다
// 시계: 화면이 보이고, 2분 안에 손을 댔거나 영상이 돌고 있을 때만 간다
var Study = (function () {
  var KEY = 'motsam-study', IDLE = 120e3, REST = 60e3, VISIT = 30 * 60e3, el = document.currentScript, set = el && el.dataset || {};
  var nop = function () {}, framed = false;
  try { framed = window !== window.top && window.top.location.origin === location.origin; } catch (e) {}
  function read() { var r; try { r = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} return r && r.v === 1 ? r : { v: 1, study: [], answers: [], visits: [], done: [], open: {}, seen: 0 }; }
  // r.me = 이 기기에 로그인해 둔 학생의 창고 번호. 있으면 새 줄마다 w로 적어서, 형제가 같은 기기를 써도 기록이 안 섞인다
  function change(f) { var r = read(), x = f(r); try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) {} return x; }   // 늘 새로 읽어서 고친다. 창 둘이 같이 열려 있어도 서로 안 지운다
  var id = function () { return crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, function () { return (Math.random() * 16 | 0).toString(16); }); };
  var iso = function (t) { return new Date(t).toISOString(); };
  var api = { KEY: KEY, read: read, change: change, at: nop, off: nop, answer: nop, done: nop, from: nop };
  if (framed) return api;   // 과 화면 안에 틀로 들어온 쪽은 바깥 화면이 센다

  var tab = id(), cur = null, touched = Date.now(), last = 0, prev = Date.now(), saved = 0;
  function close(r, k) { var o = r.open[k]; delete r.open[k]; if (o && o.sec >= 5) r.study.push({ id: o.id, at: o.at, sec: Math.round(o.sec), n: o.n, step: o.step, w: o.w }); }
  function save(t) { saved = t; change(function (r) { r.seen = Math.max(r.seen, touched); if (cur && cur.sec) r.open[tab] = { id: cur.id, at: cur.at, sec: cur.sec, n: cur.n, step: cur.step, w: r.me, upd: t }; }); }
  function finish() { if (!cur) return; save(Date.now()); change(function (r) { close(r, tab); }); cur = { id: id(), at: iso(Date.now()), sec: 0, n: cur.n, step: cur.step }; }

  // 들어온 때: 30분 넘게 비었다가 오면 방문 한 번. 갑자기 닫힌 창이 남긴 줄도 여기서 거둔다
  change(function (r) {
    var t = Date.now();
    Object.keys(r.open).forEach(function (k) { if (t - r.open[k].upd > 5 * REST) close(r, k); });
    if (t - r.seen > VISIT) r.visits.push({ id: id(), at: iso(t), w: r.me });
    r.seen = t;
    if (!r.old) { r.old = 1; old(r); }
  });
  // 이 파일이 생기기 전 기록: 끝낸 과 표시, 1~3과에서 푼 답
  function old(r) {
    var g = function (k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }, d = g('samdol-grammar-done'), L = g('hb3').L || {};
    Object.keys(d).forEach(function (n) { if (d[n]) r.done.push({ n: +n, at: null }); });
    Object.keys(L).forEach(function (n) { var s = L[n], A = s.quiz && s.quiz.ans; if (s.doneAt && A) A.forEach(function (x) { if (x) r.answers.push(row(+n, x.a, x.ws || [x.got], x.ok, x.q, s.doneAt + 'T12:00')); }); });
  }
  function row(n, a, put, ok, q, at) { var x = { id: id(), at: iso(at || Date.now()), n: n, a: String(a).slice(0, 200), put: put.slice(0, 20), ok: !!ok }; if (q) x.q = String(q).slice(0, 300); return x; }

  // 화면을 켜 둔 채 30분 넘게 자리를 비웠다가 손대도 새 방문이다
  var touch = function () { var t = Date.now(); if (t - touched > VISIT) change(function (r) { r.visits.push({ id: id(), at: iso(t), w: r.me }); r.seen = t; }); touched = t; };
  function hook(w) { try { ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart'].forEach(function (e) { w.addEventListener(e, touch, { passive: true, capture: true }); }); w.document.addEventListener('scroll', touch, { passive: true, capture: true }); w.document.addEventListener('timeupdate', touch, true); } catch (e) {} }
  hook(window);
  document.addEventListener('load', function (e) { if (e.target.tagName === 'IFRAME') { touch(); hook(e.target.contentWindow); } }, true);
  setInterval(function () {
    var t = Date.now(), dt = Math.min(t - prev, 2000); prev = t;
    if (!cur || document.visibilityState !== 'visible' || t - touched > IDLE) return;
    if (last && t - last > REST && cur.sec) { finish(); }   // 쉬었다가 다시 왔으면 새 줄로 적는다. 그래야 몇 시에 했는지가 맞다
    if (!cur.sec) cur.at = iso(t - dt);
    cur.sec += dt / 1e3; last = t;
    if (t - saved > 5000) save(t);
  }, 1000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') save(Date.now()); else touch(); });
  window.addEventListener('pagehide', function () { finish(); cur = null; });
  window.addEventListener('pageshow', function (e) { if (e.persisted && api.last) { cur = null; api.at(api.last[0], api.last[1]); } });

  api.at = function (n, step) { api.last = [n, step]; if (cur && cur.n === n && cur.step === step) return; finish(); cur = { id: id(), at: iso(Date.now()), sec: 0, n: n, step: step }; touch(); };
  api.off = function () { finish(); cur = null; api.last = null; };
  api.answer = function (n, a, put, ok, q) { change(function (r) { var x = row(n, a, put, ok, q); x.w = r.me; r.answers.push(x); }); };
  api.done = function (n, on) { change(function (r) { var mine = function (d) { return d.n === n && d.w === r.me; }, had = r.done.some(mine); r.undo = (r.undo || []).filter(function (k) { return k !== n; }); if (on && !had) r.done.push({ n: n, at: iso(Date.now()), w: r.me }); if (!on && had) { r.done = r.done.filter(function (d) { return !mine(d); }); if (r.me) r.undo.push(n); } }); };
  // 만화는 딴 화면이라, 어느 과에서 보냈는지 쪽지를 남긴다
  api.from = function (n, slug) { try { sessionStorage.setItem('motsam-from', JSON.stringify({ n: n, slug: slug })); } catch (e) {} };

  if (set.step) api.at(null, set.step);
  if (set.toon) { var f = {}; try { f = JSON.parse(sessionStorage.getItem('motsam-from')) || {}; } catch (e) {} api.at(f.slug === set.toon ? f.n : null, '만화'); }
  // 로그인해 둔 기기면 적은 줄을 창고로 옮긴다. 들어오고 조금 뒤, 1분마다, 나갈 때
  if (read().me && el && el.src) {
    var s = document.createElement('script'); s.src = el.src.replace(/study\.js/, 'study-sync.js');
    s.onload = function () { var go = function () { Door.push().catch(nop); }; setTimeout(go, 3000); setInterval(go, 60e3); document.addEventListener('visibilitychange', go); };
    document.head.appendChild(s);
  }
  return api;
})();
