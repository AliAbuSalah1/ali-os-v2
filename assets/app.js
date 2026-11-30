// الوضع الداكن/الفاتح فقط. لا طلبات خارجية ولا تتبع.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme');
  if (!btn) return;
  function label() {
    var dark = root.getAttribute('data-theme') !== 'light';
    btn.textContent = dark ? btn.getAttribute('data-to-light') : btn.getAttribute('data-to-dark');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0A0613' : '#F7F3FF');
  }
  btn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    label();
  });
  label();
})();
