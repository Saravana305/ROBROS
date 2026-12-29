/* =========================================
   Robros Industries — Custom Mouse Pointer
   ========================================= */

(function () {
  var cursor = document.getElementById('customCursor');
  if (!cursor) return;

  // Hide cursor on touch devices
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
    cursor.classList.add('hidden');
    return;
  }

  var pos = { x: 0, y: 0 };
  var mousePos = { x: 0, y: 0 };
  var speed = 0.15; // lerp factor for smooth follow

  function updateCursor() {
    // Smooth interpolation toward mouse position
    pos.x += (mousePos.x - pos.x) * speed;
    pos.y += (mousePos.y - pos.y) * speed;

    cursor.style.left = pos.x + 'px';
    cursor.style.top = pos.y + 'px';

    requestAnimationFrame(updateCursor);
  }

  window.addEventListener('mousemove', function (e) {
    mousePos.x = e.clientX;
    mousePos.y = e.clientY;
    cursor.classList.remove('hidden');
  });

  // Expand cursor on interactive elements
  var interactables = document.querySelectorAll('a, button, .btn, input, textarea, select, label');
  interactables.forEach(function (el) {
    el.addEventListener('mouseenter', function () {
      cursor.classList.add('hovered');
    });
    el.addEventListener('mouseleave', function () {
      cursor.classList.remove('hovered');
    });
  });

  // Start animation loop
  requestAnimationFrame(updateCursor);
})();