// 과 화면의 걸음. 맨 위 역 띠에서 역을 누르면 그 걸음이 열리고, 끝낸 역은 노래진다. 한 번에 한 걸음만 보인다.
// 호출: renderSteps(rootElement, D)  — D는 card.html이 data.js · extra.js · quiz.js · station.js에서 모아 만든다.
// D = { id, video(「3분 33초」), old[], neu[], quiz{core,qs[]}, lap, steps[{name,sub,hash}], done[], words, game, toon|null, next|null, again(단추), finish(), at(걸음 이름), answer(바른 문장, 놓은 낱말들, 맞았나) }
function renderSteps(root, D) {
  var $ = function (s, r) { return (r || root).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || root).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var mark = function (t) { return esc(t).replace(/([A-Za-z])?\*\*([^*]+)\*\*/g, function (_, p, x) { return p ? p + '<mark style="padding:1px 0">' + x + '</mark>' : '<mark>' + x + '</mark>'; }); }; // 낱말 속 칠은 옆 여백 없이
  var KEY = 'motsam-steps-' + D.id;
  var nop = function () {}; D.at = D.at || nop; D.answer = D.answer || nop; if (D.toon) D.toon.leave = D.toon.leave || nop;   // 옛 card.html이 브라우저에 남아 있어도 안 멈추게
  root.classList.add('v4');

  /* ── 설명 그리기 (data.js 형식) ── */
  // 「@train 누가: I | 한다: love | 누구를: you // 밑줄 글」 → 펠트 기차. 첫 칸 누가 + 둘째 칸 한다 = 붙은 기관차(동사 칸만 불),
  // 무엇을·누구를 = 분홍 칸, 짐: = 짐칸
  // bare: 밑줄 글 없이 기차만 (연습문제 정답 밑)
  function train(spec, bare) {
    var cap = bare ? '' : '칸 순서는 절대 바뀌지 않는다', k = spec.indexOf(' // ');
    if (k >= 0) { cap = spec.slice(k + 4).trim(); spec = spec.slice(0, k); }
    var TERM = { '누가': '주어', '한다': '동사', '무엇을': '목적어', '누구를': '목적어' };
    var cars = spec.split('|').map(function (p, i) {
      p = p.trim();
      var c = p.indexOf(': '), lab = c > 0 ? p.slice(0, c).trim() : '', w = c > 0 ? p.slice(c + 2).trim() : p;
      var role = i === 0 ? 's' : i === 1 ? 'v' : TERM[lab] === '목적어' ? 'o' : 'c';
      return { role: role, top: role === 'c' ? '짐칸' : lab, term: role === 'c' ? '' : (TERM[lab] || ''), w: w };
    });
    // 칸 그림: [파일, 시트 픽셀 폭]. 앞 두 칸은 붙여서 기관차, 뒤 칸은 털실 고리로 잇는다. 낱말과 칸 이름은 칸 밑에
    var IMG = { s: ['s', 320], v: ['v-on', 264], o: ['o', 268], c: ['c', 248] };
    function car(c) {
      var f = IMG[c.role];
      return '<div class="fc ' + c.role + '" style="--w:' + f[1] + '"><span class="im"><img src="images/train/' + f[0] + '.webp" alt="">' +
        (c.role === 's' ? '<img class="sm" src="images/train/smoke.webp" alt="">' : '') + '</span>' +
        '<span class="w">' + esc(c.w) + '</span><span class="q"><b>' + esc(c.top) + '</b>' + (c.term ? esc(c.term) : '') + '</span></div>';
    }
    var link = '<div class="fc cl" style="--w:46"><span class="im"><img src="images/train/link.webp" alt=""></span></div>';
    var h = car(cars[0]) + (cars[1] ? car(cars[1]) : '');
    for (var i = 2; i < cars.length; i++) h += link + car(cars[i]);
    var say = cars.map(function (c) { return c.w + '(' + (c.term || c.top) + ')'; }).join(' ');
    return '<div class="fig' + (bare ? ' bare' : '') + '"><div class="tr2" role="img" aria-label="' + esc('기차: ' + say) + '">' + h + '</div>' + (cap ? '<p>' + esc(cap) + '</p>' : '') + '</div>';
  }
  function compare(spec) {
    var p = (spec || '').split('::').map(function (x) { return x.trim(); });
    function col(t, o, ws, cls) {
      return '<div class="cmp ' + cls + '"><b>' + esc(t) + '</b><small>' + esc(o) + '</small><div class="chips2">' +
        ws.split('/').map(function (x) { return '<span>' + esc(x.trim()) + '</span>'; }).join('') + '</div></div>';
    }
    return '<div class="cmpw">' + col(p[0], p[1], p[2] || '', 'ko') + col(p[3], p[4], p[5] || '', 'en') + '</div>';
  }
  var isDlg = function (l) { return /^[^\s:\[\(@=~!>+#]{1,8}: /.test(l) && l.indexOf('상황: ') !== 0; };
  function render(lines) {
    var html = '', inD = false, after = false;
    function flush() { if (inD) { html += '</div>'; inD = false; } }
    lines.forEach(function (l) {
      if (isDlg(l)) {
        if (!inD) { html += '<div class="dlg">'; inD = true; }
        var k = l.indexOf(': ');
        html += '<p class="dl"><b>' + esc(l.slice(0, k)) + '</b><span>' + mark(l.slice(k + 2)).replace(/____/g, '<span class="blank"></span>') + '</span></p>';
        after = true; return;
      }
      if (inD) {
        flush();
        if (after && !/^(##|@|=|~|!|>|\+)/.test(l)) { html += '<p class="gloss">' + mark(l) + '</p>'; after = false; return; }
      }
      after = false;
      if (l.indexOf('## ') === 0) html += '<h3 class="sec">' + mark(l.slice(3)) + '</h3>';
      else if (l.indexOf('@train') === 0) html += train(l.slice(6));
      else if (l.indexOf('@compare') === 0) html += compare(l.slice(8));
      // 「@say 만화 대사 :: 누구에게 무엇이 :: 뜻」
      else if (l.indexOf('@say ') === 0) {
        var s = l.slice(5).split('::').map(function (x) { return x.trim(); });
        html += '<div class="say"><p class="en" lang="en">' + mark(s[0]) + '</p><p class="how">' + mark(s[1] || '') + '</p><p class="ko">' + esc(s[2] || '') + '</p></div>';
      }
      else if (l.indexOf('= ') === 0) html += '<div class="formula"><span class="fl">핵심 공식</span>' + mark(l.slice(2)) + '</div>';
      else if (l.indexOf('! ') === 0) html += '<div class="note warn"><p>' + mark(l.slice(2)) + '</p></div>';
      else if (l.indexOf('~ ') === 0) html += '<div class="note aha"><p>' + mark(l.slice(2)) + '</p></div>';
      else if (l.indexOf('+ ') === 0) html += '<div class="point"><b>이 과의 핵심</b><p>' + mark(l.slice(2)) + '</p></div>';
      else if (l.indexOf('> 정답: ') === 0) {
        var a = l.slice(6), j = a.indexOf(' — ');
        html += '<details class="ans"><summary>정답 보기</summary><div>' + (j > 0 ? '<b>' + esc(a.slice(0, j)) + '</b>' + mark(a.slice(j)) : mark(a)) + '</div></details>';
      }
      else if (l.indexOf('> ') === 0) html += '<blockquote class="pull">' + mark(l.slice(2)) + '</blockquote>';
      else if (l.indexOf('상황: ') === 0) html += '<p class="sit">' + esc(l) + '</p>';
      else if (l.indexOf('____') >= 0) html += '<p class="fill">' + esc(l).replace(/(____ ?)+/g, function (m) { return '<span class="blank"></span>'.repeat(Math.max(1, m.trim().split(/\s+/).length)); }) + '</p>';
      else html += '<p>' + mark(l) + '</p>';
    });
    flush();
    return html;
  }

  /* ── 연습문제: 순서 맞추기 7문제. 칩을 눌러 놓고 확인 ── */
  var norm = function (s) { return String(s).toLowerCase().replace(/[.,!?]/g, '').replace(/\s+/g, ' ').trim(); };
  var qstate = [];
  // 푼 답은 기기에 남는다. 새로 열어도 틀린 문제가 그대로 있다. 문제 글이 바뀌었으면(a가 다르면) 그 칸은 버린다
  function kept() { try { return (JSON.parse(localStorage.getItem(KEY)) || {}).quiz || []; } catch (e) { return []; } }
  function keep() {
    var o = {}; try { o = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
    o.quiz = qstate.map(function (s, i) { return s.res === null ? null : { a: D.quiz.qs[i].a, pick: s.pick, res: s.res }; });
    try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
  }
  function quizShell() {
    var Q = D.quiz;
    return '<div class="core"><b>핵심</b>' + mark(Q.core) + '</div>' +
      '<div class="score" id="score"></div><div id="qlist">' + Q.qs.map(function (q, i) {
        return '<div class="qi" data-i="' + i + '"><div class="qn"><b>' + (i + 1) + '</b><span>' + (q.ctx ? '장면에서' : '조립하기') + '</span></div>' +
          (q.ctx ? '<p class="qctx">' + esc(q.ctx) + '</p>' : '') +
          '<p class="qq">' + esc(q.q) + '</p><div class="chips"></div><div class="tray" aria-live="polite"></div>' +
          '<div class="acts"><button class="btn" type="button" data-act="check">확인</button><button class="btn text" type="button" data-act="clear">지우기</button></div></div>';
      }).join('') + '</div><div id="fin"></div>';
  }
  function quizInit(box) {
    var Q = D.quiz.qs; var old = kept();
    qstate = Q.map(function (q, i) { var o = old[i]; return o && o.a === q.a ? { pick: o.pick, res: o.res } : { pick: [], res: null }; });
    function paint(i) {
      var el = $('.qi[data-i="' + i + '"]', box), s = qstate[i], q = Q[i];
      $('.chips', el).innerHTML = q.words.map(function (w, k) {
        return '<button class="chip" type="button" data-k="' + k + '"' + (s.pick.indexOf(k) >= 0 || s.res !== null ? ' disabled' : '') + '>' + esc(w) + '</button>';
      }).join('');
      $('.tray', el).innerHTML = s.pick.length ? s.pick.map(function (k) {
        return '<button class="pl" type="button" data-p="' + k + '"' + (s.res !== null ? ' disabled' : '') + '>' + esc(q.words[k]) + '</button>';
      }).join('') : '<span class="ph">칩을 눌러 순서대로 놓아요</span>';
      el.classList.toggle('right', s.res === true); el.classList.toggle('wrong', s.res === false);
      var v = $('.verdict', el); if (v) v.remove();
      if (s.res !== null) {
        var d = document.createElement('div'); d.className = 'verdict ' + (s.res ? 'right' : 'wrong');
        d.innerHTML = (s.res ? '맞았어요. <b>' + esc(q.a) + '</b>' : '정답 <b>' + esc(q.a) + '</b>') + (q.why ? ' — ' + esc(q.why) : '') + (q.tr ? train(q.tr, true) : '');
        $('.acts', el).before(d);
      }
      var ck = $('[data-act="check"]', el), cl = $('[data-act="clear"]', el);
      ck.disabled = s.res !== null || !s.pick.length;
      cl.textContent = s.res === false ? '다시 풀기' : '지우기';
      cl.disabled = s.res === true || (!s.pick.length && s.res === null);
      if (s.res === false) cl.disabled = false;
    }
    function score(first) {
      var n = qstate.filter(function (s) { return s.res !== null; }).length, r = qstate.filter(function (s) { return s.res === true; }).length;
      $('#score', box).innerHTML = '<span>푼 문제 ' + n + ' / ' + Q.length + '</span><span><b>' + r + '</b> 맞음</span>';
      var fin = $('#fin', box);
      if (n === Q.length) {
        fin.innerHTML = '<div class="done-card felt y"><img src="images/ch/victory_active.webp" width="640" height="391" alt=""><div><h3>' + D.id + '과를 끝냈어요!</h3><p>' + Q.length + '문제 중 ' + r + '개 맞았어요.' + (r < Q.length ? ' 틀린 건 위에서 「다시 풀기」로 한 번 더 놓아 봐요.' : '') + '</p>' +
          '<a class="go" href="' + (D.next ? D.next.href + '">' + D.next.id + '과로 가기 →' : 'grammar.html">전체 노선 보기') + '</a></div></div>';
        if (!first) { markDone(LAST); D.finish(); }   // 새로 열어서 되살린 것이면 끝낸 표시를 다시 건드리지 않는다
      } else fin.innerHTML = '';
    }
    if (box._h) box.removeEventListener('click', box._h);
    box._h = function (e) {
      var el = e.target.closest('.qi'); if (!el) return;
      var i = +el.getAttribute('data-i'), s = qstate[i], q = Q[i];
      var chip = e.target.closest('.chip'), pl = e.target.closest('.pl'), btn = e.target.closest('[data-act]');
      if (chip && s.res === null) { s.pick.push(+chip.getAttribute('data-k')); paint(i); return; }
      if (pl && s.res === null) { var k = +pl.getAttribute('data-p'); s.pick.splice(s.pick.indexOf(k), 1); paint(i); return; }
      if (btn && btn.getAttribute('data-act') === 'check' && s.pick.length && s.res === null) {
        s.res = norm(s.pick.map(function (k) { return q.words[k]; }).join(' ')) === norm(q.a); keep(); D.answer(q.a, s.pick.map(function (k) { return q.words[k]; }), s.res); paint(i); score(); return;
      }
      if (btn && btn.getAttribute('data-act') === 'clear') { s.pick = []; s.res = null; keep(); paint(i); score(); }
    };
    box.addEventListener('click', box._h);
    Q.forEach(function (_, i) { paint(i); }); score(true);
  }

  /* ── 걸음마다 들어가는 것 ── */
  function toonBody() {
    var f = D.toon;
    return '<div class="cover felt l"><img src="' + esc(f.cover) + '" width="900" height="1613" alt="' + esc('「' + f.name + '」 ' + f.eps[0].ep + '화 첫 장면') + '"></div>' +
      '<div class="eps">' + f.eps.map(function (e) { return '<a class="go seen" href="' + esc(e.href) + '">' + e.ep + '화 보기 →</a>'; }).join('') + '</div>' +
      (D.lap ? '<p class="cap2">만화를 보고 나면 낱말, 게임, 문제가 이어져요.</p>' : '');
  }

  // 과 설명 영상(video/N.mp4). 누르면 그때 불러와서 튼다
  function film() {
    return '<div class="vid"><video playsinline preload="none" poster="video/' + D.id + '.webp" src="video/' + D.id + '.mp4"></video><button type="button" aria-label="' + D.id + '과 설명 영상 보기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15L19.5 12z"/></svg></button></div>' +
      '<p class="cap2">' + D.video + ' · 소리 없이 보는 영상이에요</p>';
  }

  // 낱말 장면(scene/?l=N)과 기차 게임(lap/gameN.html)은 무거워서 걸음을 열 때 불러온다. 낱말 틀의 키는 안쪽 화면이 맞춘다
  function frame(src, name) { return '<iframe class="gframe" data-src="' + esc(src) + '" title="' + D.id + '과 ' + name + '"></iframe>'; }
  var BODY = {
    '만화': toonBody, '낱말': function () { return frame(D.words, '낱말 장면'); }, '설명': function () { return (D.video ? film() : '') + render(D.old); },
    '추가 설명': function () { return render(D.neu); }, '게임': function () { return frame(D.game, '기차 게임'); }, '연습문제': quizShell
  };
  var SAY = { '만화': '봤어요', '낱말': '알았어요', '설명': '이해했어요', '추가 설명': '이해했어요', '게임': '놀았어요' };
  var TO = { '낱말': '낱말로', '설명': '설명으로', '추가 설명': '추가 설명으로', '게임': '게임으로', '연습문제': '연습문제로' };

  var S = D.steps, N = S.length, LAST = N - 1, done = D.done, open = 0;
  root.innerHTML = '<nav class="band" id="band" aria-label="이 과의 걸음"><ol>' + S.map(function (s, i) { return '<li><button type="button" data-go="' + i + '">' + s.name + '</button></li>'; }).join('') +
    '</ol><img class="loco" src="station/train.webp" width="449" height="150" alt=""></nav>' +
    S.map(function (s, i) {
      return '<section class="step" data-i="' + i + '" aria-label="' + s.name + '" hidden><p class="lede">' + esc(s.sub) + '</p><div class="body">' + BODY[s.name]() + '</div>' +
        (i < LAST ? '<button class="go" type="button" data-next="' + i + '">' + SAY[s.name] + '. ' + TO[S[i + 1].name] + ' →</button>' : '') + '</section>';
    }).join('');
  var band = $('#band'), quizBox = $('[data-i="' + LAST + '"] .body');
  quizInit(quizBox);

  function paint() {
    $$('.band button').forEach(function (b, i) {
      b.className = (done[i] ? 'd ' : '') + (i === open ? 'n' : '');
      if (i === open) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    $$('.step').forEach(function (el, i) { el.hidden = i !== open; });
    var v = $('.step[hidden] video'); if (v) v.pause();
    var f = $('.step:not([hidden]) iframe[data-src]');
    if (f) { f.src = f.getAttribute('data-src'); f.removeAttribute('data-src'); }
  }
  function markDone(i) { if (done[i]) return; done[i] = true; try { var o = JSON.parse(localStorage.getItem(KEY)) || {}; o.done = done; localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} paint(); }
  function drive(ms) { setTimeout(function () { band.style.setProperty('--at', (open + .5) / N * 100 + '%'); }, ms); }
  // 띠가 보이는 자리로 올라간 다음에 기차가 떠난다
  function go(i) { open = i; paint(); D.at(S[i].name); band.scrollIntoView({ behavior: 'smooth', block: 'start' }); drive(350); }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-go]'), nx = e.target.closest('[data-next]');
    if (b) go(+b.getAttribute('data-go'));
    else if (nx) { markDone(+nx.getAttribute('data-next')); go(+nx.getAttribute('data-next') + 1); }
    else if (e.target.closest('.seen')) { markDone(0); D.toon.leave(); }
  });
  if (D.video) $('.vid button').addEventListener('click', function () {
    var v = this.previousSibling; v.controls = true; this.hidden = true; v.play();
  });
  D.again.addEventListener('click', function () {
    done = S.map(function () { return false; });
    try { localStorage.removeItem(KEY); } catch (e) {}
    quizBox.innerHTML = quizShell(); quizInit(quizBox); go(0);
  });

  // 주소가 걸음을 가리키면 그 걸음을, 아니면 아직 안 끝낸 걸음을 연다
  var at = S.findIndex(function (s) { return '#' + s.hash === location.hash; });
  open = at >= 0 ? at : Math.max(done.indexOf(false), 0);
  paint(); drive(60); D.at(S[open].name);
  if (location.search.indexOf('&v') > 0) $('.vid').scrollIntoView({ block: 'center' });   // 「영상」 탭에서 왔으면 영상부터 보인다
}
