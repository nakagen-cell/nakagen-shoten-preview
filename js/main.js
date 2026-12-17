// ハンバーガーメニュー トグル
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');

  if (!toggle || !nav) return;

  const label = toggle.querySelector('.nav-toggle-text');

  // 開閉状態に合わせてボタンの表示と読み上げを切り替える
  function setState(isOpen) {
    nav.classList.toggle('is-open', isOpen);
    toggle.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    toggle.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
    if (label) label.textContent = isOpen ? '閉じる' : 'メニュー';
  }

  toggle.addEventListener('click', function () {
    setState(!nav.classList.contains('is-open'));
  });

  // ナビ内のリンクをクリックしたら閉じる
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) {
      setState(false);
    }
  });

  // 画面外クリックで閉じる
  document.addEventListener('click', function (e) {
    if (!nav.classList.contains('is-open')) return;
    if (toggle.contains(e.target) || nav.contains(e.target)) return;
    setState(false);
  });

  // ESCキーで閉じる
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setState(false);
      toggle.focus();
    }
  });
})();
