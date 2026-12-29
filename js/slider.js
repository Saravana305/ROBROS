/* =========================================
   Robros Industries — Hero Slider
   Ankuroil Exact Match
   ========================================= */

(function () {
  var slider = document.querySelector('[data-slider]');
  if (!slider) return;

  var slides = slider.querySelectorAll('.hero__s');
  var prevBtn = slider.querySelector('.hero__ar--p');
  var nextBtn = slider.querySelector('.hero__ar--n');
  var navContainer = slider.querySelector('.hero__nav');

  if (slides.length === 0) return;

  var current = 0;

  // Build navigation dots
  slides.forEach(function (_, i) {
    var dot = document.createElement('button');
    dot.className = i === 0 ? 'on' : '';
    dot.setAttribute('aria-label', 'Slide ' + (i + 1));
    dot.setAttribute('type', 'button');
    dot.addEventListener('click', function () {
      goTo(i);
    });
    navContainer.appendChild(dot);
  });

  var dots = navContainer.querySelectorAll('button');

  function update() {
    slides.forEach(function (slide, i) {
      if (i === current) {
        slide.classList.add('on');
        slide.removeAttribute('hidden');
      } else {
        slide.classList.remove('on');
        slide.setAttribute('hidden', '');
      }
    });

    dots.forEach(function (dot, i) {
      if (i === current) {
        dot.classList.add('on');
      } else {
        dot.classList.remove('on');
      }
    });
  }

  function next() {
    current = (current + 1) % slides.length;
    update();
  }

  function prev() {
    current = (current - 1 + slides.length) % slides.length;
    update();
  }

  function goTo(index) {
    current = index;
    update();
  }

  if (prevBtn) prevBtn.addEventListener('click', prev);
  if (nextBtn) nextBtn.addEventListener('click', next);

  // Auto-advance every 5 seconds
  var timer = setInterval(next, 5000);

  // Pause on hover
  slider.addEventListener('mouseenter', function () {
    clearInterval(timer);
  });

  slider.addEventListener('mouseleave', function () {
    timer = setInterval(next, 5000);
  });

  update();
})();
