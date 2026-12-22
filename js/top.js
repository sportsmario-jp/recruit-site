// ほかのページの「応募する」などから #… つきで来たとき、写真を読み終えたあとに場所を合わせ直す。
// 先に人がスクロールしていたら動かさない。
(function () {
  var moved = false;
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (ev) {
    window.addEventListener(ev, function () { moved = true; }, { passive: true, once: true });
  });
  window.addEventListener('load', function () {
    var el = location.hash.length > 1 && document.getElementById(location.hash.slice(1).split('?')[0]);
    if (el && !moved) el.scrollIntoView();
    setTimeout(function () { document.documentElement.classList.add('is-ready'); }, 100);
  });
})();

// 棒グラフ：画面に入ったら左から順に伸び、金額も一緒に増える（1回だけ）。
// JS が動かないとき・動きを減らす設定のときは、はじめから伸びた形で出る。
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var DUR = 900;
  document.querySelectorAll('.tp-up, .baseup-chart, .eff-chart').forEach(function (chart) {
    var bars = Array.prototype.slice.call(chart.querySelectorAll('.tp-up > div, .bar-fill, .eff-bar'));
    if (!bars.length) return;
    var STEP = Math.min(260, 1500 / bars.length); // 本数が多くても2秒半ほどで終わる
    chart.classList.add('is-wait');
    var io = new IntersectionObserver(function (es) {
      if (!es.some(function (e) { return e.isIntersecting; })) return;
      io.disconnect();
      bars.forEach(function (bar, i) {
        bar.style.transitionDelay = i * STEP + 'ms';
        count(bar.querySelector('b'), i * STEP);
      });
      chart.classList.add('is-go');
      chart.classList.remove('is-wait');
    }, { threshold: 0.45 });
    io.observe(chart);
  });
  function count(el, delay) {
    if (!el) return;
    var text = el.textContent, dec = text.indexOf('.') >= 0;
    var goal = Number(text.replace(/,/g, '')), t0 = performance.now() + delay;
    if (!goal) return;
    el.style.visibility = 'hidden';
    var done = function () { el.style.visibility = ''; el.textContent = text; };
    (function tick(now) {
      var p = Math.min(1, Math.max(0, (now - t0) / DUR));
      if (p >= 1) return done();
      if (p > 0.15) el.style.visibility = '';
      var v = goal * (1 - Math.pow(1 - p, 3));
      el.textContent = dec ? v.toFixed(1) : (Math.round(v / 100) * 100).toLocaleString('ja-JP');
      requestAnimationFrame(tick);
    })(performance.now());
    setTimeout(done, delay + DUR + 80);
  }
})();
