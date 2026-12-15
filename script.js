// Small progressive enhancements only: nothing here is required to read the page.

(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var targets = document.querySelectorAll('.section__head, .card, .rows, .split, .prose');

  if (reduce || !('IntersectionObserver' in window)) {
    document.documentElement.classList.remove('js');
    return;
  }

  targets.forEach(function (el) {
    el.classList.add('reveal');
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

  targets.forEach(function (el) {
    io.observe(el);
  });
})();

// Certificate and Brilliant-move cards open full size in a dialog.
(function () {
  var dlg = document.getElementById('lightbox');
  if (!dlg || typeof dlg.showModal !== 'function') return;
  var img = dlg.querySelector('img');
  document.querySelectorAll('[data-full]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      img.src = btn.getAttribute('data-full');
      img.alt = btn.getAttribute('data-title') || '';
      dlg.showModal();
    });
  });
  function close() { dlg.close(); img.src = ''; }
  dlg.querySelector('.lightbox__close').addEventListener('click', close);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
  dlg.addEventListener('cancel', function () { img.src = ''; });
})();
