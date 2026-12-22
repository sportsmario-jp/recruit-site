// Meta（インスタ広告）の計測。広告アカウントのピクセル「採用サイト」に次の3つだけを送る。
//   PageView          ページの表示
//   Lead              お店を選んだ「応募する」ボタンのクリック（アルバイトのページと各店のページ）
//   SubmitApplication 応募の完了（js/application-form.js から呼ぶ）
// 氏名・メール・電話などの応募の中身は送らない。ボタンや入力欄を自動で拾う機能も切っている（autoConfig=false）。
(function (w, d) {
  var ID = '1352874540081797';
  if (w.fbq) return;
  var n = w.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
  if (!w._fbq) w._fbq = n;
  n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];

  // 手元（localhost）では Meta に送らず、fbq.queue にためるだけ
  if (w.location.hostname === 'recruit.sportsmario.co.jp') {
    var s = d.createElement('script');
    s.async = true;
    s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    d.head.appendChild(s);
  }

  w.fbq('set', 'autoConfig', false, ID);
  w.fbq('init', ID);
  w.fbq('track', 'PageView');

  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="application-form-wrap"]');
    if (!a) return;
    var q = new URL(a.href, w.location.href).searchParams;
    if (!q.get('shop')) return;
    w.fbq('track', 'Lead', { content_name: q.get('shop'), content_category: q.get('category') || '' });
  });
})(window, document);
