/* =========================================
   Robros Industries — Mobile Navigation
   Ankuroil Exact Match
   ========================================= */

(function () {
  var burger = document.querySelector('.burger');
  var mnav = document.getElementById('mnav');

  if (!burger || !mnav) return;

  burger.addEventListener('click', function () {
    var isOpen = mnav.classList.contains('open');
    if (isOpen) {
      mnav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    } else {
      mnav.classList.add('open');
      burger.setAttribute('aria-expanded', 'true');
    }
  });

  // Close menu when a link is clicked
  mnav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mnav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  // Close dropdowns when clicking outside
  document.addEventListener('click', function (e) {
    var dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(function (dropdown) {
      if (!dropdown.contains(e.target)) {
        // Dropdown closes on hover in CSS, but we can reset state here if needed
      }
    });
  });
})();
