/* =========================================
   Robros Industries — Main Initialization
   Pure White & Blue Theme
   ========================================= */

(function () {
  'use strict';

  // Footer year auto-update
  var yearEls = document.querySelectorAll('[data-year]');
  var now = new Date();
  yearEls.forEach(function (el) {
    el.textContent = now.getFullYear();
  });

  // Header scroll effect — transparent background after scrolling
  var header = document.getElementById('siteHeader');
  var strip = document.querySelector('.strip');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
      if (strip) strip.classList.add('hidden');
    } else {
      header.classList.remove('scrolled');
      if (strip) strip.classList.remove('hidden');
    }
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Back to top button
  var totop = document.querySelector('.totop');
  if (totop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 300) {
        totop.classList.add('visible');
      } else {
        totop.classList.remove('visible');
      }
    });

    totop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Form submission handler (demo)
  var contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      console.log('Contact form submitted:', new FormData(contactForm));
    });
  }

  console.log('Robros Industries website loaded.');
})();
