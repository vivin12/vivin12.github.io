// Screenshot viewer: arrows, dots, keyboard arrows and swipe flip through each project's screenshots
document.querySelectorAll('.viewer').forEach(function (v) {
  var slides = v.querySelectorAll('.slide');
  var dots = v.querySelectorAll('.dot');
  var i = 0;
  function show(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach(function (s, k) {
      s.classList.toggle('is-active', k === i);
      s.setAttribute('aria-hidden', k === i ? 'false' : 'true');
      var a = s.querySelector('a'); if (a) a.tabIndex = k === i ? 0 : -1;
    });
    dots.forEach(function (d, k) {
      d.classList.toggle('is-active', k === i);
      d.setAttribute('aria-current', k === i ? 'true' : 'false');
    });
  }
  v.querySelectorAll('.viewer__btn').forEach(function (b) {
    b.addEventListener('click', function () { show(i + Number(b.dataset.dir)); });
  });
  dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k); }); });
  v.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { show(i - 1); e.preventDefault(); }
    if (e.key === 'ArrowRight') { show(i + 1); e.preventDefault(); }
  });
  var x0 = null;
  v.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  v.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1));
    x0 = null;
  });
  show(0);
});
