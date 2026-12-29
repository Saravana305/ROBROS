/* =========================================
   Robros Industries — Loading Screen
   Liquid wordmark preloader
   ========================================= */

(function () {
  'use strict';

  var screen = document.getElementById('loading-screen');
  if (!screen) return;

  var root = document.documentElement;
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var wave = screen.querySelector('[data-loader-wave]');
  var count = screen.querySelector('[data-loader-count]');
  var finished = false;
  var failsafe = 0;

  // Finish: fade the loader away and release the page
  function finish() {
    if (finished) return;
    finished = true;
    window.clearTimeout(failsafe);
    screen.classList.add('is-done');
    screen.setAttribute('aria-hidden', 'true');
    root.classList.remove('is-loading');
    window.setTimeout(function () {
      screen.classList.add('is-hidden');
    }, reduceMotion ? 350 : 750);
  }

  // Product photos shown inside the wordmark cut-out
  var PRODUCTS = [
    'assets/images/Premier Toilet Cleaner.png',
    'assets/images/FLORIC Products.png',
    'assets/images/Sopal.png',
    'assets/images/Phenolic.png',
    'assets/images/Caustic Soda.png',
    'assets/images/Washing Soda.png',
    'assets/images/Pestinok Rapid Killer.png',
    'assets/images/_0030__0001_9-GLASSER.png'
  ];

  // Each column lists 4 products; the list is duplicated in the DOM for a seamless vertical loop
  var COLUMNS = [
    { dir: 'down', dur: '17s', delay: '-3s', items: [0, 4, 2, 6] },
    { dir: 'up', dur: '20s', delay: '-11s', items: [1, 5, 7, 3] },
    { dir: 'down', dur: '15s', delay: '-7s', items: [2, 6, 0, 4] },
    { dir: 'up', dur: '22s', delay: '-2s', items: [3, 7, 5, 1] },
    { dir: 'down', dur: '18s', delay: '-13s', items: [6, 2, 4, 0] }
  ];

  try {
    var collage = screen.querySelector('[data-loader-collage]');
    if (collage) {
      var frag = document.createDocumentFragment();
      COLUMNS.forEach(function (col) {
        var column = document.createElement('div');
        column.className = 'loader__col' + (col.dir === 'up' ? ' loader__col--up' : '');
        column.style.setProperty('--dur', col.dur);
        column.style.setProperty('--delay', col.delay);
        col.items.concat(col.items).forEach(function (index) {
          var tile = document.createElement('div');
          tile.className = 'loader__tile';
          var img = document.createElement('img');
          img.src = PRODUCTS[index];
          img.alt = '';
          img.width = 500;
          img.height = 500;
          img.draggable = false;
          img.decoding = 'async';
          tile.appendChild(img);
          column.appendChild(tile);
        });
        frag.appendChild(column);
      });
      collage.appendChild(frag);
    }
  } catch (err) {
    // The collage is decorative; never let it block the loader
  }

  function render(value) {
    var clamped = Math.max(0, Math.min(1, value));
    if (wave) wave.style.height = (clamped * 100).toFixed(2) + '%';
    if (count) count.textContent = String(Math.min(100, Math.round(clamped * 100)));
  }

  // Easing helpers
  function easeInQuad(t) { return t * t; }
  function easeOutQuad(t) { return 1 - (1 - t) * (1 - t); }
  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  // Rising liquid timeline (seconds, progress 0..1)
  var SEGMENTS = [
    { end: 0.55, from: 0, to: 0.16, ease: easeInQuad },
    { end: 1.45, from: 0.16, to: 0.46, ease: easeInOutQuad },
    { end: 2.45, from: 0.46, to: 0.78, ease: easeInOutQuad },
    { end: 2.95, from: 0.78, to: 0.92, ease: easeInOutQuad },
    { end: 3.35, from: 0.92, to: 1, ease: easeOutQuad }
  ];
  var TOTAL = SEGMENTS[SEGMENTS.length - 1].end;

  function valueAt(elapsed) {
    if (elapsed >= TOTAL) return 1;
    for (var i = 0; i < SEGMENTS.length; i++) {
      var seg = SEGMENTS[i];
      if (elapsed < seg.end) {
        var prevEnd = i === 0 ? 0 : SEGMENTS[i - 1].end;
        var t = (elapsed - prevEnd) / (seg.end - prevEnd);
        t = Math.max(0, Math.min(1, t));
        return seg.from + (seg.to - seg.from) * seg.ease(t);
      }
    }
    return 1;
  }

  // Once the wave has filled the wordmark, wait briefly for the page to finish loading (capped)
  function complete() {
    render(1);
    var hold = reduceMotion ? 120 : 240;

    if (document.readyState === 'complete') {
      window.setTimeout(finish, hold);
      return;
    }

    var settled = false;
    var onLoad = function () {
      if (settled) return;
      settled = true;
      window.setTimeout(finish, hold);
    };
    window.addEventListener('load', onLoad, { once: true });

    var cap = window.setInterval(function () {
      if (settled || finished) {
        window.clearInterval(cap);
        return;
      }
      if (document.readyState === 'complete') {
        settled = true;
        window.clearInterval(cap);
        window.setTimeout(finish, hold);
      }
    }, 100);

    // Hard cap: never hold the finished loader for more than 900ms waiting on the page
    window.setTimeout(function () {
      if (settled) return;
      settled = true;
      window.clearInterval(cap);
      window.removeEventListener('load', onLoad);
      window.setTimeout(finish, hold);
    }, 900);
  }

  var startTime = null;

  function tick(now) {
    if (finished) return;
    if (startTime === null) startTime = now;
    var elapsed = (now - startTime) / 1000;
    render(valueAt(elapsed));
    if (elapsed < TOTAL) {
      window.requestAnimationFrame(tick);
    } else {
      complete();
    }
  }

  // Safety net: never let the loader trap the page
  failsafe = window.setTimeout(finish, 9000);

  if (reduceMotion) {
    render(1);
    window.setTimeout(finish, 400);
    return;
  }

  root.classList.add('is-loading');
  render(0);
  window.requestAnimationFrame(tick);

  // If the page is restored from the back/forward cache, hide the loader right away
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) {
      render(1);
      finish();
    }
  });
})();
