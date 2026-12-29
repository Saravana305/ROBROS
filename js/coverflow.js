/* =========================================
   Robros Industries — Looping Product Coverflow
   Infinitely looping 3D fan carousel
   ========================================= */

(function () {
  'use strict';

  var roots = document.querySelectorAll('[data-coverflow]');
  if (!roots.length) return;

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  Array.prototype.forEach.call(roots, function (root) {
    initCoverflow(root);
  });

  function initCoverflow(root) {
    var viewport = root.querySelector('[data-coverflow-viewport]');
    var stage = root.querySelector('[data-coverflow-stage]');
    var track = root.querySelector('[data-coverflow-track]');
    var dotsWrap = root.querySelector('[data-coverflow-dots]');
    var prevBtn = root.querySelector('[data-coverflow-prev]');
    var nextBtn = root.querySelector('[data-coverflow-next]');
    if (!track || !stage) return;

    var originals = Array.prototype.slice.call(track.querySelectorAll('[data-cover-item]'));
    var N = originals.length;
    if (!N) return;

    var COPIES = 3;
    var TRANSITION = 560;

    // Build the looping track: [copy A][copy B — live][copy C]
    track.innerHTML = '';
    for (var c = 0; c < COPIES; c++) {
      originals.forEach(function (el, i) {
        var card = el.cloneNode(true);
        card.setAttribute('data-cover-item', '');
        card.setAttribute('data-orig', String(i));
        track.appendChild(card);
      });
    }

    var cards = Array.prototype.slice.call(track.querySelectorAll('[data-cover-item]'));
    var active = N; // first card of the middle copy
    var busy = false;
    var paused = false;
    var timer = null;
    var finishTimer = null;
    var swipeGuard = false;

    var SCALES = [1, 0.88, 0.78, 0.68];
    var DIMS = [0, 0.18, 0.34, 0.5];
    var ROTS = [0, 10, 15, 20];

    root.classList.add('is-ready');

    function mod(n, m) {
      return ((n % m) + m) % m;
    }

    function visibleRadius() {
      var w = stage.clientWidth || window.innerWidth;
      if (w < 560) return 1;
      if (w < 900) return 2;
      return 3;
    }

    function layoutCards(silent) {
      if (silent) track.classList.add('no-anim');

      var w = cards[0].offsetWidth || 240;
      var step = w * 0.62;
      var R = visibleRadius();

      cards.forEach(function (card, i) {
        var d = i - active;
        var abs = Math.abs(d);
        var dir = d < 0 ? -1 : 1;
        var isActive = d === 0;

        if (abs > R) {
          card.classList.remove('is-active');
          card.style.zIndex = '0';
          card.style.opacity = '0';
          card.style.pointerEvents = 'none';
          card.style.setProperty('--dim', '0.6');
          card.style.transform =
            'translate(-50%, 0) translateX(' + (dir * step * (R + 0.55)).toFixed(2) + 'px)' +
            ' translateY(' + (R * w * 0.085).toFixed(2) + 'px) scale(0.64)';
          card.setAttribute('aria-hidden', 'true');
          card.tabIndex = -1;
          return;
        }

        var x = dir * step * abs * (1 - (abs - 1) * 0.05);
        var y = abs * w * 0.085;
        var scale = SCALES[abs];
        var rot = dir * ROTS[abs];

        card.style.zIndex = String(100 - abs);
        card.style.opacity = abs === R ? '0.72' : '1';
        card.style.pointerEvents = 'auto';
        card.style.setProperty('--dim', String(DIMS[abs]));
          card.style.transform =
            'translate(-50%, 0) translateX(' + x.toFixed(2) + 'px)' +
            ' translateY(' + y.toFixed(2) + 'px) scale(' + scale + ')' +
            ' perspective(1200px) rotateY(' + rot + 'deg)';
        card.classList.toggle('is-active', isActive);
        card.setAttribute('aria-hidden', isActive ? 'false' : 'true');
        card.tabIndex = isActive ? 0 : -1;
      });

      // Pagination dots
      var orig = mod(active, N);
      dots.forEach(function (dot, i) {
        dot.classList.toggle('on', i === orig);
        if (i === orig) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });

      if (silent) {
        void track.offsetWidth;
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            track.classList.remove('no-anim');
          });
        });
      }
    }

    function finishMove() {
      finishTimer = null;
      var norm = N + mod(active, N);
      if (norm !== active) {
        active = norm;
        layoutCards(true);
      }
      busy = false;
    }

    function moveBy(delta) {
      if (!delta) return;
      busy = true;
      active += delta;
      layoutCards(false);
      if (finishTimer) clearTimeout(finishTimer);
      finishTimer = window.setTimeout(finishMove, reduced ? 30 : TRANSITION + 40);
    }

    function goTo(origIndex) {
      var cur = mod(active, N);
      var delta = origIndex - cur;
      if (delta > N / 2) delta -= N;
      if (delta < -N / 2) delta += N;
      if (delta) moveBy(delta);
    }

    // Pagination dots
    var dots = [];
    if (dotsWrap) {
      dotsWrap.innerHTML = '';
      for (var di = 0; di < N; di++) {
        (function (idx) {
          var dot = document.createElement('button');
          dot.type = 'button';
          dot.setAttribute('aria-label', 'Show product ' + (idx + 1));
          dot.addEventListener('click', function () {
            goTo(idx);
            restartAutoplay();
          });
          dotsWrap.appendChild(dot);
          dots.push(dot);
        })(di);
      }
    }

    // Arrows
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        moveBy(-1);
        restartAutoplay();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        moveBy(1);
        restartAutoplay();
      });
    }

    // Card click: side cards center first, active card follows its link
    track.addEventListener('click', function (e) {
      var card = e.target.closest ? e.target.closest('[data-cover-item]') : null;
      if (!card) return;
      if (swipeGuard) {
        e.preventDefault();
        return;
      }
      var idx = cards.indexOf(card);
      if (idx !== active) {
        e.preventDefault();
        var orig = parseInt(card.getAttribute('data-orig'), 10);
        if (!isNaN(orig)) goTo(orig);
        restartAutoplay();
      }
    });

    // Keyboard support
    if (viewport) {
      viewport.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          moveBy(-1);
          restartAutoplay();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          moveBy(1);
          restartAutoplay();
        }
      });
    }

    // Swipe / drag support
    var startX = 0;
    var startY = 0;
    var tracking = false;

    stage.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      tracking = true;
      startX = e.clientX;
      startY = e.clientY;
    });

    stage.addEventListener('pointerup', function (e) {
      if (!tracking) return;
      tracking = false;
      var dx = e.clientX - startX;
      var dy = e.clientY - startY;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)) {
        swipeGuard = true;
        window.setTimeout(function () { swipeGuard = false; }, 80);
        moveBy(dx < 0 ? 1 : -1);
        restartAutoplay();
      }
    });

    stage.addEventListener('pointercancel', function () {
      tracking = false;
    });

    // Auto-play, pauses on hover / focus / hidden tab
    function stopAutoplay() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function startAutoplay() {
      if (reduced) return;
      stopAutoplay();
      timer = window.setInterval(function () {
        if (!paused && !document.hidden && !finishTimer) moveBy(1);
      }, 4200);
    }

    function restartAutoplay() {
      if (!reduced) startAutoplay();
    }

    root.addEventListener('mouseenter', function () { paused = true; });
    root.addEventListener('mouseleave', function () { paused = false; });
    root.addEventListener('focusin', function () { paused = true; });
    root.addEventListener('focusout', function () { paused = false; });
    document.addEventListener('visibilitychange', function () {
      paused = !!document.hidden;
    });

    // Re-layout on resize
    var resizeRaf = null;
    window.addEventListener('resize', function () {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(function () {
        layoutCards(true);
      });
    });

    // First paint
    layoutCards(true);
    if (document.readyState === 'complete') {
      layoutCards(true);
    } else {
      window.addEventListener('load', function () { layoutCards(true); });
    }
    startAutoplay();
  }
})();
