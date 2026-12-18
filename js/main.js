// 知念華子 公式サイト — 共通スクリプト
(function () {
  // スマホのメニュー開閉
  var toggle = document.querySelector('.menu-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.site-nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        document.body.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 講座の詳細を開く／閉じる
  document.querySelectorAll('.event-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (panel) panel.hidden = open;
    });
  });

  // Journal のカテゴリー絞り込み
  var filters = document.querySelectorAll('.filter');
  if (filters.length) {
    var items = document.querySelectorAll('.post-item');
    var empty = document.querySelector('.empty');
    var apply = function (cat) {
      var shown = 0;
      items.forEach(function (item) {
        var hit = cat === 'all' || item.dataset.category === cat;
        item.hidden = !hit;
        if (hit) shown++;
      });
      if (empty) empty.hidden = shown > 0;
    };
    filters.forEach(function (f) {
      f.addEventListener('click', function () {
        filters.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        f.setAttribute('aria-pressed', 'true');
        apply(f.dataset.filter);
      });
    });
    var start = (new URLSearchParams(location.search).get('cat')) || 'all';
    var startBtn = document.querySelector('.filter[data-filter="' + start + '"]');
    if (!startBtn) { start = 'all'; startBtn = document.querySelector('.filter[data-filter="all"]'); }
    filters.forEach(function (x) { x.setAttribute('aria-pressed', x === startBtn ? 'true' : 'false'); });
    apply(start);
  }

  // スクロールでふわっと表示
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('.fade').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.fade').forEach(function (el) { el.classList.add('is-in'); });
  }
})();
