/* =========================================
   Robros Industries — Scroll Animations
   ========================================= */

(function () {
  // Respect reduced motion preference
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px'
  };

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        if (prefersReduced) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'none';
        } else {
          entry.target.classList.add('revealed');
        }
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all reveal elements
  var reveals = document.querySelectorAll('.reveal');
  reveals.forEach(function (el) {
    observer.observe(el);
  });

  // Observe stagger containers
  var staggers = document.querySelectorAll('.stagger');
  staggers.forEach(function (el) {
    observer.observe(el);
  });

  // Process step activation on scroll
  var processSteps = document.querySelectorAll('.process-step');
  var processObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        // Remove active from all, add to this one
        processSteps.forEach(function (s) { s.classList.remove('active'); });
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.3, rootMargin: '0px 0px -100px 0px' });

  processSteps.forEach(function (step) {
    processObserver.observe(step);
  });
})();