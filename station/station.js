// 기찻길: 홈 · 전체 목록 · 과 화면이 같이 쓰는 것. data.js · lap/lessons.js · scene/lessons.js 다음에 부른다
var Station = (function () {
  var KEY = 'samdol-grammar-done', AT = document.currentScript.src.replace(/[^/]*$/, '');
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function read(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var done = read(KEY);
  function mark(id, on) { done = read(KEY); if (on) done[id] = true; else delete done[id]; write(KEY, done); }

  var isLap = function (id) { return lapLessons.indexOf(id) >= 0; };   // 1~3과는 만화부터 문제까지가 lap/ 한 화면이다
  var title = function (d) { return d.title.replace(/^\d+\.\s*/, ''); };
  var words = function (id) { return !isLap(id) && LESSON[id] || []; };
  var href = function (id) { return isLap(id) ? 'lap/#l' + id + '-webtoon' : 'card.html?id=' + id; };

  /* 과의 걸음. at은 그 걸음을 바로 여는 주소 */
  function steps(d) {
    if (isLap(d.id)) return [['만화', 'webtoon'], ['낱말', 'words'], ['설명', 'explain'], ['게임', 'game'], ['연습문제', 'quiz']].map(function (s) { return { name: s[0], key: s[1], at: 'lap/#l' + d.id + '-' + s[1] }; });
    return cardSteps(d);
  }
  /* 과 화면(card.html)의 걸음. #stepN은 낱말이 없던 때의 차례라(만화 쪽지들이 #step2로 설명을 연다) 낱말만 #words로 연다 */
  function cardSteps(d) {
    var n = 0, game = lapGames.indexOf(d.id) >= 0;
    return (!d.toon ? ['설명', '추가 설명', '연습문제'] : ['만화'].concat(words(d.id).length ? '낱말' : [], '설명', game ? '게임' : [], '연습문제'))
      .map(function (s) { return { name: s, at: 'card.html?id=' + d.id + (s === '낱말' ? '#words' : '#step' + ++n) }; });
  }
  /* 과 화면에 저장된 걸음. 게임 · 낱말 걸음이 생기기 전에 저장한 칸은 새 자리만 비워 넣어 살린다 */
  function cardDone(d) {
    var S = cardSteps(d), has = function (n) { return S.some(function (s) { return s.name === n; }); }, a = read('motsam-steps-' + d.id).done || [];
    if (has('게임') && a.length === 3) a.splice(2, 0, false);
    if (has('낱말') && a.length === S.length - 1) a.splice(1, 0, false);
    return S.map(function (_, i) { return a.length === S.length && !!a[i]; });
  }
  function stepsDone(d) {
    if (!isLap(d.id)) return cardDone(d);
    var did = ((read('hb3').L || {})[d.id] || {}).did || {};
    return steps(d).map(function (s) { return !!did[s.key]; });
  }

  var next = function () { return grammarData.filter(function (d) { return !done[d.id]; })[0] || null; };
  var count = function () { return grammarData.filter(function (d) { return done[d.id]; }).length; };
  function stn(d, now) { return 'stn' + (done[d.id] ? ' done' : d.id === now ? ' now' : ''); }

  /* 노선도. 한 줄에 여덟 역(좁으면 넷). 홀수 줄은 오른쪽으로, 짝수 줄은 왼쪽으로 간다. 처음 보일 때 기차가 앞 역에서 지금 역으로 온다 */
  function map(box) {
    var total = grammarData.length, nx = next(), now = nx ? nx.id : total, came = false;
    function draw() {
      var W = box.clientWidth; if (!W) return;
      var wide = W > 700, N = wide ? 8 : 4, H = wide ? 132 : 106, pad = wide ? 88 : 50, top = wide ? 96 : 100, rows = Math.ceil(total / N), r = H / 2;
      var at = function (n) { var R = Math.floor((n - 1) / N), x = pad + (W - pad * 2) * ((n - 1) % N) / (N - 1); return { x: R % 2 ? W - x : x, y: top + R * H, back: R % 2 }; };
      var path = function (to) {
        var d = 'M-900 ' + top;
        for (var R = 0; R < rows; R++) {
          d += 'H' + at(Math.min(to, (R + 1) * N)).x;
          if (to <= (R + 1) * N) return d;
          d += 'H' + (R % 2 ? pad : W - pad) + 'a' + r + ' ' + r + ' 0 0 ' + (R % 2 ? 0 : 1) + ' 0 ' + H;
        }
        return d;
      };
      var h = '<svg aria-hidden="true"><path d="' + path(total) + '" fill="none" stroke="#C9B79C" stroke-width="4" stroke-dasharray="15 13" stroke-linecap="round"/>' +
        '<path d="' + path(now) + '" fill="none" stroke="#D9AE22" stroke-width="7" stroke-linecap="round"/></svg>';
      grammarData.forEach(function (d) {
        var p = at(d.id);
        h += '<a class="' + stn(d, now) + '" href="' + href(d.id) + '" style="left:' + p.x + 'px;top:' + p.y + 'px" title="' + esc(title(d)) + '" aria-label="' + d.id + '과 ' + esc(title(d)) + (done[d.id] ? ', 끝냈어요' : '') + '">' + d.id + '</a>';
        if (d.id > 1 && grammarData[d.id - 2].month === d.month) return;
        var in_ = d.id === now ? (wide ? 104 : 76) : -26, t = monthMeta[d.month].theme;   // 기차가 선 역이면 달 이름을 기차 옆으로 비킨다
        h += '<p class="sign" style="top:' + (p.y - 34) + 'px;' + (p.back ? 'right:' + (W - p.x + in_) : 'left:' + (p.x + in_)) + 'px"><b>' + d.month + '달</b><span>' + esc(wide ? t : t.split(' · ')[0]) + '</span></p>';
      });
      var p = at(now), q = !came && now > 1 && at(now - 1).y === p.y ? at(now - 1) : p;
      h += '<img class="loco" src="' + AT + 'train.webp" alt="" style="left:' + q.x + 'px;top:' + (p.y - (wide ? 34 : 32)) + 'px;--d:' + (p.back ? 1 : -1) + '">';
      box.innerHTML = h;
      // 기차가 서거나 지나가는 자리에 달 이름이 있으면 「1달」만 남기고 바깥으로 비킨다
      var sg = box.querySelectorAll('.sign')[grammarData[now - 1].month - 1], L = box.getBoundingClientRect().left, b = sg.getBoundingClientRect(), half = box.lastChild.offsetWidth / 2 + 6;
      if (sg.offsetTop === p.y - 34 && b.left < L + Math.max(p.x, q.x) + half && L + Math.min(p.x, q.x) - half < b.right) { sg.lastChild.remove(); if (wide) sg.style.translate = (p.back ? 16 : -16) + 'px'; }
      box.style.height = top + (rows - 1) * H + 60 + 'px';
      box.go = function () { came = true; box.lastChild.style.left = p.x + 'px'; };
    }
    new ResizeObserver(draw).observe(box); draw();
    var io = new IntersectionObserver(function (E) { if (E[0].isIntersecting) { io.disconnect(); box.go(); } }, { rootMargin: '0px 0px -35% 0px' });
    io.observe(box);
  }

  return { esc: esc, at: AT, mark: mark, isDone: function (id) { return !!done[id]; }, isLap: isLap, title: title, words: words, href: href, steps: steps, stepsDone: stepsDone, cardSteps: cardSteps, cardDone: cardDone, next: next, count: count, stn: stn, map: map };
})();
