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
