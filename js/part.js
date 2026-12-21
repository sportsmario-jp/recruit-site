// アルバイト・パートのページ：募集中のお店を data/shops.json から並べる（店の情報の正本は shops.json のまま）
(function () {
  var list = document.getElementById('ptShopList');
  var CAT = encodeURIComponent('アルバイト・パート');
  function yen(n) { return Number(n).toLocaleString('ja-JP'); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function push(ev, shop) { (window.dataLayer = window.dataLayer || []).push({ event: ev, shop_id: shop || '' }); }

  fetch('data/shops.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
    var rows = [];
    (d.shops || []).forEach(function (s) {
      if (s.active === false || s.hidden) return;
      (s.jobs || []).forEach(function (j) {
        if (j.type !== 'parttime' || j.recruiting === false) return;
        rows.push({ s: s, j: j });
      });
    });
    if (!rows.length) { list.innerHTML = '<p class="pt-small">いま募集しているお店はありません。</p>'; return; }
    list.innerHTML = rows.map(function (x) {
      var s = x.s, j = x.j;
      var img = (s.images && s.images.hero) || '';
      return '<div class="pt-shop">' +
        (img ? '<img src="' + esc(img) + '" alt="' + esc(s.name) + '" loading="lazy">' : '<span></span>') +
        '<div><p class="pt-shop-brand">' + esc(s.brandLabel) + '</p>' +
        '<p class="pt-shop-name">' + esc(s.name) + '</p>' +
        '<p class="pt-shop-wage">' + yen(j.salary.min) + '<small> 円〜／時</small></p>' +
        '<p class="pt-shop-hours">' + esc(j.hours) + '</p>' +
        '<div class="pt-shop-links"><a class="pt-shop-apply" data-shop="' + esc(s.id) + '" href="index.html?shop=' + encodeURIComponent(s.id) + '&category=' + CAT + '#application-form-wrap">このお店に応募する</a>' +
        '<a class="pt-shop-more" href="shops/' + encodeURIComponent(s.id) + '.html">お店のくわしく</a></div></div></div>';
    }).join('');
  }).catch(function () {
    list.innerHTML = '<p class="pt-small"><a href="shops/">お店の一覧はこちら →</a></p>';
  });

  var fl = document.querySelector('.pt-float'), shops = document.getElementById('shops');
  function onScroll() { if (!fl) return; var y = window.scrollY, sTop = shops ? shops.offsetTop - window.innerHeight * 0.6 : 1e9; fl.classList.toggle('is-on', y > 520 && y < sTop); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    if (a.dataset.shop) push('part_apply_click', a.dataset.shop);
    else if (a.dataset.ev) push('part_cta_click', a.dataset.ev);
  });
})();
