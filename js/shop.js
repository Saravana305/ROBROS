/* =========================================
   Robros Industries — Storefront
   Demo accounts (retail + wholesale), role-aware
   pricing, Wishlist and Buy Now — saved locally
   in the browser via localStorage.
   ========================================= */

(function () {
  'use strict';

  var CATALOG = window.ROBROS_CATALOG || {};

  var KEYS = {
    users: 'robros_users_v1',
    session: 'robros_session_v1',
    guestWishlist: 'robros_wishlist_guest_v1',
    wishPrefix: 'robros_wishlist_user_',
    ordersPrefix: 'robros_orders_user_'
  };

  var DEMO_USERS = [
    {
      id: 'u-demo-retail',
      name: 'Ananya Rao',
      email: 'retail@robros.demo',
      phone: '90000 00001',
      password: 'demo1234',
      role: 'retail',
      address: '12, Lake View Street, Vadavalli',
      city: 'Coimbatore',
      state: 'Tamil Nadu',
      pincode: '641041'
    },
    {
      id: 'u-demo-wholesale',
      name: 'Karthik Subramanian',
      email: 'wholesale@robros.demo',
      phone: '90000 00002',
      password: 'demo1234',
      role: 'wholesale',
      business: 'Sri Balaji Traders',
      gstin: '33ABCDE1234F1Z5',
      address: '45, Market Road, R.S. Puram',
      city: 'Coimbatore',
      state: 'Tamil Nadu',
      pincode: '641002'
    }
  ];

  var state = {
    users: [],
    user: null,
    wishlist: [],
    orders: []
  };

  var auth = { mode: 'signin', role: 'retail', pending: null, notice: '', completing: false };
  var quick = { pid: null, vi: 0, qty: 1 };
  var buy = { pid: null, vi: 0, qty: 1, step: 'form', order: null, form: null };

  var activeOverlay = null;
  var lastFocus = null;
  var accountMenuOpen = false;
  var toastTimer = null;

  /* ---------------- Icons ---------------- */
  var ICON = {
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    chevron: '<svg class="shop-account__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="5" x2="12" y2="19"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    retail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8"/></svg>',
    wholesale: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>'
  };

  /* ---------------- Helpers ---------------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (err) {}
  }

  function removeKey(key) {
    try { localStorage.removeItem(key); } catch (err) {}
  }

  function fmt(n) {
    return '\u20B9' + Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 });
  }

  function getProduct(pid) { return CATALOG[pid] || null; }
  function isWholesale() { return !!(state.user && state.user.role === 'wholesale'); }
  function minQty(p) { return isWholesale() && p ? (p.moq || 1) : 1; }
  function variantName(v) { return v.sub ? v.label + ' \u00B7 ' + v.sub : v.label; }
  function firstName(name) { return String(name || '').trim().split(/\s+/)[0] || 'there'; }

  function initials(name) {
    var parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'RB';
    return (parts[0].charAt(0) + (parts.length > 1 ? parts[parts.length - 1].charAt(0) : '')).toUpperCase();
  }

  function paymentLabel(value) {
    return value === 'bank' ? 'Bank transfer / UPI' : 'Cash on Delivery';
  }

  function formatDate(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    try {
      return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) + ', ' +
        d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
    } catch (err) {
      return d.toDateString();
    }
  }

  function focusEl(sel) {
    if (!sel) return;
    var el = typeof sel === 'string' ? $(sel) : sel;
    if (el && el.focus) {
      try { el.focus({ preventScroll: true }); } catch (err) { el.focus(); }
    }
  }

  /* ---------------- Storage / state ---------------- */
  function loadUsers() {
    var users = readJSON(KEYS.users, []);
    if (!Array.isArray(users)) users = [];
    var changed = false;
    DEMO_USERS.forEach(function (demo) {
      var exists = users.some(function (u) { return u && String(u.email || '').toLowerCase() === demo.email; });
      if (!exists) {
        users.push({
          id: demo.id, name: demo.name, email: demo.email, phone: demo.phone,
          password: demo.password, role: demo.role, address: demo.address,
          city: demo.city, state: demo.state, pincode: demo.pincode,
          business: demo.business || '', gstin: demo.gstin || ''
        });
        changed = true;
      }
    });
    if (changed) writeJSON(KEYS.users, users);
    return users;
  }

  function wishKey() { return state.user ? KEYS.wishPrefix + state.user.id : KEYS.guestWishlist; }
  function ordersKey() { return state.user ? KEYS.ordersPrefix + state.user.id : null; }

  function loadUserData() {
    var wl = readJSON(wishKey(), []);
    if (!Array.isArray(wl)) wl = [];
    state.wishlist = wl.filter(function (pid, i, arr) { return !!getProduct(pid) && arr.indexOf(pid) === i; });
    state.orders = state.user ? (readJSON(ordersKey(), []) || []) : [];
    if (!Array.isArray(state.orders)) state.orders = [];
  }

  function saveWishlist() { writeJSON(wishKey(), state.wishlist); }
  function saveOrders() { if (state.user) writeJSON(ordersKey(), state.orders); }

  function bootState() {
    state.users = loadUsers();
    var sessionId = readJSON(KEYS.session, null);
    state.user = state.users.filter(function (u) { return u && u.id === sessionId; })[0] || null;
    if (sessionId && !state.user) removeKey(KEYS.session);
    loadUserData();
  }

  /* ---------------- Header tools ---------------- */
  function injectHeaderTools() {
    var hdrEnd = $('.hdr-end');
    if (!hdrEnd || $('.shop-tools', hdrEnd)) return;

    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<div class="shop-tools" data-shop-tools>' +
        '<button class="shop-tool" type="button" data-shop-wishlist-open aria-label="Open wishlist" title="Wishlist">' +
          ICON.heart +
          '<span class="shop-tool__count is-empty" data-wish-count>0</span>' +
        '</button>' +
        '<div class="shop-account-wrap">' +
          '<button class="shop-account is-guest" type="button" data-shop-account aria-haspopup="true" aria-expanded="false" aria-label="Customer sign in or create an account">' +
            '<span class="shop-account__avatar" data-account-avatar>' + ICON.user + '</span>' +
            '<span class="shop-account__meta"><b data-account-name>Customer Sign in</b><i data-account-role hidden></i></span>' +
            ICON.chevron +
          '</button>' +
          '<div class="shop-menu" data-shop-menu hidden></div>' +
        '</div>' +
      '</div>';

    var tools = wrap.firstElementChild;
    var before = hdrEnd.querySelector('.burger') || hdrEnd.querySelector('.btn');
    hdrEnd.insertBefore(tools, before || null);
  }

  /* ---------------- Overlay shells ---------------- */
  function injectShells() {
    if ($('[data-shop-overlay="auth"]')) return;

    var html = '';

    /* Quick view */
    html +=
      '<div class="shop-modal shop-modal--wide" data-shop-overlay="quick" id="shopQuick" role="dialog" aria-modal="true" aria-labelledby="shopQuickTitle" hidden>' +
        '<div class="shop-modal__backdrop" data-shop-close></div>' +
        '<div class="shop-modal__panel" tabindex="-1">' +
          '<div class="shop-panel__head">' +
            '<h2 class="shop-panel__title" id="shopQuickTitle">Product details</h2>' +
            '<button class="shop-close" type="button" data-shop-close aria-label="Close product details">' + ICON.close + '</button>' +
          '</div>' +
          '<div class="shop-panel__body" data-shop-quick-body></div>' +
        '</div>' +
      '</div>';

    /* Auth */
    html +=
      '<div class="shop-modal" data-shop-overlay="auth" id="shopAuth" role="dialog" aria-modal="true" aria-labelledby="shopAuthTitle" hidden>' +
        '<div class="shop-modal__backdrop" data-shop-close></div>' +
        '<div class="shop-modal__panel" tabindex="-1">' +
          '<div class="shop-panel__head">' +
            '<h2 class="shop-panel__title" id="shopAuthTitle">' + ICON.user + '<span data-shop-auth-title>Sign in to Robros</span></h2>' +
            '<button class="shop-close" type="button" data-shop-close aria-label="Close sign in">' + ICON.close + '</button>' +
          '</div>' +
          '<div class="shop-panel__body">' +
            '<div class="shop-alert" data-auth-notice hidden></div>' +
            '<div class="shop-roles" role="radiogroup" aria-label="Account type">' +
              '<button class="shop-role is-on" type="button" role="radio" aria-checked="true" data-auth-role="retail">' +
                '<span class="shop-role__top"><span class="shop-role__ico">' + ICON.retail + '</span>Retail Customer</span>' +
                '<small>Shop household essentials at MRP with home delivery.</small>' +
              '</button>' +
              '<button class="shop-role" type="button" role="radio" aria-checked="false" data-auth-role="wholesale">' +
                '<span class="shop-role__top"><span class="shop-role__ico">' + ICON.wholesale + '</span>Wholesale Distributor</span>' +
                '<small>Unlock distributor pricing, bulk packs and MOQ ordering.</small>' +
              '</button>' +
            '</div>' +
            '<div class="shop-tabs" role="tablist" aria-label="Account access">' +
              '<button class="is-on" type="button" role="tab" aria-selected="true" data-auth-tab="signin">Sign in</button>' +
              '<button type="button" role="tab" aria-selected="false" data-auth-tab="register">Create account</button>' +
            '</div>' +

            '<form class="shop-auth__panel" data-auth-form="signin" autocomplete="on">' +
              '<div class="shop-field">' +
                '<label for="siEmail">Email address</label>' +
                '<input class="shop-input" id="siEmail" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>' +
              '</div>' +
              '<div class="shop-field">' +
                '<label for="siPassword">Password</label>' +
                '<input class="shop-input" id="siPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter your password" minlength="6" required>' +
              '</div>' +
              '<div class="shop-alert" data-auth-error="signin" hidden></div>' +
              '<button class="shop-btn shop-btn--buy shop-btn--block" type="submit">Sign in</button>' +
              '<div class="shop-divider">or</div>' +
              '<div class="shop-auth__demo">' +
                '<p class="shop-hint" data-auth-demo-hint></p>' +
                '<button class="shop-btn shop-btn--ghost shop-btn--block" type="button" data-auth-demo>Use demo account</button>' +
              '</div>' +
            '</form>' +

            '<form class="shop-auth__panel" data-auth-form="register" hidden autocomplete="on">' +
              '<div class="shop-grid-2">' +
                '<div class="shop-field">' +
                  '<label for="regName">Full name</label>' +
                  '<input class="shop-input" id="regName" name="name" type="text" autocomplete="name" placeholder="Your full name" required minlength="2">' +
                '</div>' +
                '<div class="shop-field">' +
                  '<label for="regPhone">Phone number</label>' +
                  '<input class="shop-input" id="regPhone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="90000 00001" pattern="[0-9+\\-\\s]{10,15}" title="Enter a 10-digit mobile number" required>' +
                '</div>' +
              '</div>' +
              '<div class="shop-field">' +
                '<label for="regEmail">Email address</label>' +
                '<input class="shop-input" id="regEmail" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>' +
              '</div>' +
              '<div class="shop-grid-2">' +
                '<div class="shop-field">' +
                  '<label for="regPassword">Password</label>' +
                  '<input class="shop-input" id="regPassword" name="password" type="password" autocomplete="new-password" placeholder="Minimum 6 characters" required minlength="6">' +
                '</div>' +
                '<div class="shop-field">' +
                  '<label for="regCity">City</label>' +
                  '<input class="shop-input" id="regCity" name="city" type="text" autocomplete="address-level2" placeholder="City" required minlength="2">' +
                '</div>' +
              '</div>' +
              '<div class="shop-wholesale-fields" data-wholesale-fields hidden>' +
                '<div class="shop-grid-2">' +
                  '<div class="shop-field">' +
                    '<label for="regBusiness">Business name</label>' +
                    '<input class="shop-input" id="regBusiness" name="business" type="text" autocomplete="organization" placeholder="Distributor or firm name">' +
                  '</div>' +
                  '<div class="shop-field">' +
                    '<label for="regGstin">GSTIN <span>(optional)</span></label>' +
                    '<input class="shop-input" id="regGstin" name="gstin" type="text" placeholder="15-character GSTIN" pattern="[0-9A-Za-z]{15}" title="GSTIN must be 15 letters or digits" maxlength="15">' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="shop-alert" data-auth-error="register" hidden></div>' +
              '<button class="shop-btn shop-btn--buy shop-btn--block" type="submit">Create account</button>' +
            '</form>' +
            '<p class="shop-auth__note"><b>Demo store:</b> accounts, orders and wishlists are saved only in this browser. No real payment or server account is created.</p>' +
          '</div>' +
        '</div>' +
      '</div>';

    /* Wishlist drawer */
    html +=
      '<div class="shop-modal shop-modal--drawer" data-shop-overlay="wishlist" id="shopWishlist" role="dialog" aria-modal="true" aria-labelledby="shopWishlistTitle" hidden>' +
        '<div class="shop-modal__backdrop" data-shop-close></div>' +
        '<div class="shop-modal__panel" tabindex="-1">' +
          '<div class="shop-panel__head">' +
            '<h2 class="shop-panel__title" id="shopWishlistTitle">' + ICON.heart + 'My Wishlist <span class="shop-panel__title-count" data-wishlist-count>0</span></h2>' +
            '<button class="shop-close" type="button" data-shop-close aria-label="Close wishlist">' + ICON.close + '</button>' +
          '</div>' +
          '<div class="shop-panel__body" data-shop-wishlist-body></div>' +
        '</div>' +
      '</div>';

    /* Buy Now / checkout drawer */
    html +=
      '<div class="shop-modal shop-modal--drawer" data-shop-overlay="checkout" id="shopCheckout" role="dialog" aria-modal="true" aria-labelledby="shopCheckoutTitle" hidden>' +
        '<div class="shop-modal__backdrop" data-shop-close></div>' +
        '<div class="shop-modal__panel" tabindex="-1">' +
          '<div class="shop-panel__head">' +
            '<h2 class="shop-panel__title" id="shopCheckoutTitle">' + ICON.bag + 'Buy Now</h2>' +
            '<button class="shop-close" type="button" data-shop-close aria-label="Close Buy Now">' + ICON.close + '</button>' +
          '</div>' +
          '<div class="shop-checkout-root" data-shop-checkout-root></div>' +
        '</div>' +
      '</div>';

    /* Orders drawer */
    html +=
      '<div class="shop-modal shop-modal--drawer" data-shop-overlay="orders" id="shopOrders" role="dialog" aria-modal="true" aria-labelledby="shopOrdersTitle" hidden>' +
        '<div class="shop-modal__backdrop" data-shop-close></div>' +
        '<div class="shop-modal__panel" tabindex="-1">' +
          '<div class="shop-panel__head">' +
            '<h2 class="shop-panel__title" id="shopOrdersTitle">' + ICON.bag + 'My Orders</h2>' +
            '<button class="shop-close" type="button" data-shop-close aria-label="Close orders">' + ICON.close + '</button>' +
          '</div>' +
          '<div class="shop-panel__body" data-shop-orders-body></div>' +
        '</div>' +
      '</div>';

    /* Toast */
    html += '<div class="shop-toast" data-shop-toast role="status" aria-live="polite"></div>';

    var holder = document.createElement('div');
    holder.innerHTML = html;
    while (holder.firstChild) document.body.appendChild(holder.firstChild);
  }

  /* ---------------- Product cards ---------------- */
  function priceView(p) {
    var wholesale = isWholesale();
    var vals = p.variants.map(function (v) { return wholesale ? v.wholesale : v.mrp; });
    var mrpVals = p.variants.map(function (v) { return v.mrp; });
    var min = Math.min.apply(null, vals);
    var max = Math.max.apply(null, vals);
    return {
      wholesale: wholesale,
      min: min,
      max: max,
      multiple: min !== max,
      mrpMin: Math.min.apply(null, mrpVals)
    };
  }

  function cardPriceHTML(p) {
    var pv = priceView(p);
    var retail = !!(state.user && state.user.role === 'retail');
    // The home page shows product cards without pricing; the products page keeps it.
    if (document.body.classList.contains('p-home')) return '';
    return '<div class="shop-price' + (pv.wholesale ? ' shop-price--wholesale' : '') + '">' +
      '<span class="shop-price__tag">' + (pv.wholesale ? 'Wholesale' : (retail ? 'Retail price' : 'MRP')) + '</span>' +
      '<span class="shop-price__now">' + (pv.multiple ? 'From ' : '') + fmt(pv.min) + '</span>' +
      (pv.wholesale ? '<s class="shop-price__was" aria-label="MRP">' + fmt(pv.mrpMin) + '</s>' : '') +
      '<span class="shop-price__note">' + (pv.wholesale ? 'MOQ ' + p.moq + ' units \u00B7 GST extra' : (retail ? 'MRP incl. GST' : 'Incl. GST')) + '</span>' +
    '</div>';
  }

  function cardActionsHTML(pid) {
    var p = getProduct(pid);
    return '<div class="shop-actions">' +
      '<button class="shop-btn shop-btn--buy" type="button" data-shop-buy="' + pid + '">Buy Now</button>' +
      '<button class="shop-btn shop-btn--wish" type="button" data-shop-wish="' + pid + '" aria-pressed="false" aria-label="Add ' + esc(p.name) + ' to wishlist">' +
        ICON.heart + '<span data-wish-label>Wishlist</span>' +
      '</button>' +
    '</div>';
  }

  function enhanceProducts() {
    $all('[data-product]').forEach(function (host) {
      var pid = host.getAttribute('data-product');
      var p = getProduct(pid);
      if (!p) return;
      var cls = '';
      if (host.classList.contains('item')) cls = 'item__shop';
      else if (host.classList.contains('cover-card')) cls = 'cover-card__shop';
      else if (host.classList.contains('oil-item')) cls = 'oil-item__shop';
      if (!cls) return;
      var block = host.querySelector('.' + cls);
      if (!block) {
        block = document.createElement('div');
        block.className = cls;
        host.appendChild(block);
      }
      block.setAttribute('data-shop-block', pid);
      block.innerHTML = cardPriceHTML(p) + cardActionsHTML(pid);
    });
  }

  function refreshCardBlocks() {
    $all('[data-shop-block]').forEach(function (block) {
      var pid = block.getAttribute('data-shop-block');
      var p = getProduct(pid);
      if (!p) return;
      block.innerHTML = cardPriceHTML(p) + cardActionsHTML(pid);
    });
  }

  function updateWishlistUI() {
    $all('[data-shop-wish]').forEach(function (btn) {
      var pid = btn.getAttribute('data-shop-wish');
      var p = getProduct(pid);
      if (!p) return;
      var on = state.wishlist.indexOf(pid) !== -1;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', (on ? 'Remove ' : 'Add ') + p.name + (on ? ' from wishlist' : ' to wishlist'));
      var label = btn.querySelector('[data-wish-label]');
      if (label) label.textContent = on ? 'Wishlisted' : 'Wishlist';
    });
    $all('[data-wish-count]').forEach(function (el) {
      el.textContent = state.wishlist.length;
      el.classList.toggle('is-empty', state.wishlist.length === 0);
    });
    var headingCount = $('[data-wishlist-count]');
    if (headingCount) headingCount.textContent = state.wishlist.length;
  }

  /* ---------------- Account button and menu ---------------- */
  function renderHeader() {
    var btn = $('[data-shop-account]');
    if (btn) {
      var user = state.user;
      var avatar = $('[data-account-avatar]', btn);
      var nameEl = $('[data-account-name]', btn);
      var roleEl = $('[data-account-role]', btn);
      btn.classList.toggle('is-guest', !user);
      btn.setAttribute('aria-label', user ? 'Account menu for ' + user.name : 'Customer sign in or create an account');
      if (avatar) avatar.innerHTML = user ? esc(initials(user.name)) : ICON.user;
      if (nameEl) nameEl.textContent = user ? firstName(user.name) : 'Customer Sign in';
      if (roleEl) {
        roleEl.hidden = !user;
        roleEl.textContent = user ? (user.role === 'wholesale' ? 'Wholesale' : 'Retail') : '';
      }
    }
    updateWishlistUI();
    renderAccountMenu();
    if (!state.user && accountMenuOpen) setAccountMenu(false);
  }

  function roleLabel(user) {
    return user && user.role === 'wholesale' ? 'Wholesale distributor' : 'Retail customer';
  }

  function renderAccountMenu() {
    var menu = $('[data-shop-menu]');
    if (!menu) return;
    var user = state.user;
    if (!user) { menu.innerHTML = ''; return; }
    var extra = '';
    if (user.role === 'wholesale' && user.business) {
      extra += '<span>' + esc(user.business) + (user.gstin ? ' \u00B7 GSTIN ' + esc(user.gstin) : '') + '</span>';
    }
    extra += '<span>' + esc(user.email) + '</span>';
    menu.innerHTML =
      '<div class="shop-menu__head">' +
        '<span class="shop-role-badge' + (user.role === 'wholesale' ? ' shop-role-badge--wholesale' : '') + '">' + roleLabel(user) + '</span>' +
        '<strong>' + esc(user.name) + '</strong>' +
        extra +
      '</div>' +
      '<div class="shop-menu__list">' +
        '<button class="shop-menu__item" type="button" data-shop-wishlist-open><span>My wishlist</span><b>' + state.wishlist.length + '</b></button>' +
        '<button class="shop-menu__item" type="button" data-shop-orders-open><span>My orders</span><b>' + state.orders.length + '</b></button>' +
        '<button class="shop-menu__item" type="button" data-shop-auth-open="signin" data-shop-switch><span>Switch account</span></button>' +
      '</div>' +
      '<div class="shop-menu__foot">' +
        '<button class="shop-menu__item shop-menu__item--out" type="button" data-shop-signout><span>Sign out</span></button>' +
      '</div>';
  }

  function setAccountMenu(open) {
    var menu = $('[data-shop-menu]');
    var btn = $('[data-shop-account]');
    if (!menu || !btn) return;
    if (!state.user) open = false;
    accountMenuOpen = !!open;
    if (accountMenuOpen) renderAccountMenu();
    menu.hidden = !accountMenuOpen;
    btn.setAttribute('aria-expanded', accountMenuOpen ? 'true' : 'false');
  }

  function closeAccountMenu() { setAccountMenu(false); }
  function toggleAccountMenu() { setAccountMenu(!accountMenuOpen); }

  /* ---------------- Overlays ---------------- */
  function closeMobileNav() {
    var mnav = document.getElementById('mnav');
    var burger = $('.burger');
    if (mnav) mnav.classList.remove('open');
    if (burger) burger.setAttribute('aria-expanded', 'false');
  }

  function closeOverlay(name, opts) {
    opts = opts || {};
    name = name || activeOverlay;
    if (!name) return;
    var el = $('[data-shop-overlay="' + name + '"]');
    if (el) {
      el.hidden = true;
      el.classList.remove('is-open');
    }
    if (name === 'auth' && !auth.completing) auth.pending = null;
    if (activeOverlay === name) activeOverlay = null;
    if (!activeOverlay) {
      document.body.classList.remove('shop-lock');
      var target = lastFocus;
      lastFocus = null;
      if (!opts.noFocus && target && document.contains(target) && target.focus) focusEl(target);
    }
  }

  function openOverlay(name, focusSel) {
    var el = $('[data-shop-overlay="' + name + '"]');
    if (!el) return;
    if (activeOverlay && activeOverlay !== name) closeOverlay(activeOverlay);
    closeAccountMenu();
    closeMobileNav();
    if (!activeOverlay) lastFocus = document.activeElement;
    el.hidden = false;
    el.classList.add('is-open');
    document.body.classList.add('shop-lock');
    activeOverlay = name;
    window.setTimeout(function () {
      if (activeOverlay !== name) return;
      var target = focusSel ? $(focusSel, el) : null;
      if (!target) target = $('.shop-modal__panel', el);
      focusEl(target);
    }, 40);
  }

  /* ---------------- Toast ---------------- */
  function toast(message) {
    var el = $('[data-shop-toast]');
    if (!el) return;
    el.innerHTML = ICON.check + '<span>' + esc(message) + '</span>';
    el.classList.add('is-on');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('is-on'); }, 2600);
  }

  /* ---------------- Wishlist ---------------- */
  function toggleWishlist(pid) {
    if (!getProduct(pid)) return;
    var idx = state.wishlist.indexOf(pid);
    if (idx === -1) {
      state.wishlist.push(pid);
      toast('Added to wishlist');
    } else {
      state.wishlist.splice(idx, 1);
      toast('Removed from wishlist');
    }
    saveWishlist();
    updateWishlistUI();
    renderAccountMenu();
    if (activeOverlay === 'wishlist') renderWishlist();
  }

  function openWishlist() {
    renderWishlist();
    openOverlay('wishlist', '.shop-close');
  }

  function renderWishlist() {
    var body = $('[data-shop-wishlist-body]');
    if (!body) return;
    var top = body.scrollTop;
    updateWishlistUI();

    if (!state.wishlist.length) {
      body.innerHTML =
        '<div class="shop-empty">' +
          '<div class="shop-empty__ico">' + ICON.heart + '</div>' +
          '<h3>Your wishlist is empty</h3>' +
          '<p>Tap the heart on any product to save it here for later.</p>' +
          '<a class="shop-btn shop-btn--buy" href="products.html">Browse products</a>' +
        '</div>';
      return;
    }

    var html = '<div class="shop-wish-list">';
    state.wishlist.forEach(function (pid) {
      var p = getProduct(pid);
      if (!p) return;
      var pv = priceView(p);
      html +=
        '<article class="shop-wish-item">' +
          '<div class="shop-wish-item__im"><img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy"></div>' +
          '<div class="shop-wish-item__body">' +
            '<div class="shop-wish-item__top">' +
              '<div>' +
                '<span class="shop-wish-item__tag">' + esc(p.category) + '</span>' +
                '<h3 class="shop-wish-item__name">' + esc(p.name) + '</h3>' +
              '</div>' +
              '<button class="shop-icon-btn" type="button" data-shop-wish-remove="' + pid + '" aria-label="Remove ' + esc(p.name) + ' from wishlist" title="Remove">' + ICON.trash + '</button>' +
            '</div>' +
            '<p class="shop-wish-item__price"><b>' + (pv.multiple ? 'From ' : '') + fmt(pv.min) + '</b>' +
              '<small>' + (pv.wholesale ? 'Wholesale \u00B7 MOQ ' + p.moq + ' \u00B7 GST extra' : 'MRP incl. GST') + '</small></p>' +
            '<div class="shop-wish-item__actions">' +
              '<button class="shop-btn shop-btn--buy" type="button" data-shop-buy="' + pid + '">Buy Now</button>' +
            '</div>' +
          '</div>' +
        '</article>';
    });
    html += '</div>';
    body.innerHTML = html;
    body.scrollTop = top;
  }

  /* ---------------- Auth ---------------- */
  function showAuthError(which, message) {
    var el = $('[data-auth-error="' + which + '"]');
    if (!el) return;
    el.hidden = false;
    el.innerHTML = ICON.alert + '<span>' + esc(message) + '</span>';
  }

  function syncAuthUI() {
    $all('[data-auth-role]').forEach(function (el) {
      var on = el.getAttribute('data-auth-role') === auth.role;
      el.classList.toggle('is-on', on);
      el.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    $all('[data-auth-tab]').forEach(function (el) {
      var on = el.getAttribute('data-auth-tab') === auth.mode;
      el.classList.toggle('is-on', on);
      el.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $all('[data-auth-form]').forEach(function (form) {
      form.hidden = form.getAttribute('data-auth-form') !== auth.mode;
    });

    var wholesaleReg = auth.mode === 'register' && auth.role === 'wholesale';
    var wf = $('[data-wholesale-fields]');
    if (wf) wf.hidden = !wholesaleReg;
    var biz = $('[data-reg-business]') || $('#regBusiness');
    if (biz) biz.required = wholesaleReg;

    var notice = $('[data-auth-notice]');
    if (notice) {
      notice.hidden = !auth.notice;
      notice.innerHTML = auth.notice ? ICON.alert + '<span>' + esc(auth.notice) + '</span>' : '';
    }

    var title = $('[data-shop-auth-title]');
    if (title) title.textContent = auth.mode === 'register' ? 'Create your account' : 'Sign in to Robros';

    var demoHint = $('[data-auth-demo-hint]');
    if (demoHint) {
      demoHint.textContent = auth.role === 'wholesale'
        ? 'Demo distributor: wholesale@robros.demo \u00B7 Password: demo1234'
        : 'Demo customer: retail@robros.demo \u00B7 Password: demo1234';
    }
    var demoBtn = $('[data-auth-demo]');
    if (demoBtn) {
      demoBtn.textContent = auth.role === 'wholesale' ? 'Use demo distributor account' : 'Use demo customer account';
    }

    $all('[data-auth-error]').forEach(function (el) {
      el.hidden = true;
      el.innerHTML = '';
    });
  }

  function openAuth(mode, opts) {
    opts = opts || {};
    auth.mode = mode === 'register' ? 'register' : 'signin';
    auth.role = opts.role === 'wholesale' ? 'wholesale' : (opts.role === 'retail' ? 'retail' : 'retail');
    auth.pending = opts.pending || null;
    auth.notice = opts.notice || '';
    ['signin', 'register'].forEach(function (which) {
      var form = $('[data-auth-form="' + which + '"]');
      if (form) form.reset();
    });
    var biz = $('#regBusiness');
    if (biz) biz.required = false;
    syncAuthUI();
    openOverlay('auth', auth.mode === 'register' ? '#regName' : '#siEmail');
  }

  function refreshAfterAuthChange() {
    refreshCardBlocks();
    updateWishlistUI();
    renderHeader();
  }

  function completeSignIn(user) {
    // Merge a guest wishlist into the account wishlist on sign-in.
    var guest = readJSON(KEYS.guestWishlist, []);
    var userList = readJSON(KEYS.wishPrefix + user.id, []);
    if (!Array.isArray(userList)) userList = [];
    if (Array.isArray(guest) && guest.length) {
      guest.forEach(function (pid) {
        if (getProduct(pid) && userList.indexOf(pid) === -1) userList.push(pid);
      });
    }
    userList = userList.filter(function (pid, i, arr) { return !!getProduct(pid) && arr.indexOf(pid) === i; });
    writeJSON(KEYS.wishPrefix + user.id, userList);
    removeKey(KEYS.guestWishlist);

    state.users = loadUsers();
    state.user = state.users.filter(function (u) { return u.id === user.id; })[0] || user;
    writeJSON(KEYS.session, state.user.id);
    loadUserData();

    var pending = auth.pending;
    auth.pending = null;
    refreshAfterAuthChange();
    closeAccountMenu();

    auth.completing = true;
    closeOverlay('auth');
    auth.completing = false;

    toast((state.user.role === 'wholesale' ? 'Signed in as wholesale distributor' : 'Signed in as retail customer') + ' \u2014 welcome, ' + firstName(state.user.name) + '!');

    if (pending && pending.type === 'buy') {
      openBuy(pending.pid, pending.vi, pending.qty);
    }
  }

  function handleSignIn(form) {
    var email = String(form.elements.email.value || '').trim().toLowerCase();
    var password = String(form.elements.password.value || '');
    var user = state.users.filter(function (u) { return String(u.email || '').toLowerCase() === email; })[0];
    if (!user || user.password !== password) {
      showAuthError('signin', 'We could not find an account with those details. Check your email and password, or try a demo account below.');
      focusEl(form.elements.password);
      return;
    }
    form.reset();
    completeSignIn(user);
  }

  function handleDemoSignIn() {
    var email = auth.role === 'wholesale' ? 'wholesale@robros.demo' : 'retail@robros.demo';
    var user = state.users.filter(function (u) { return String(u.email || '').toLowerCase() === email; })[0];
    if (!user) {
      showAuthError('signin', 'The demo account is unavailable. Please create a new account instead.');
      return;
    }
    completeSignIn(user);
  }

  function handleRegister(form) {
    var els = form.elements;
    var data = {
      name: String(els.name.value || '').trim(),
      phone: String(els.phone.value || '').trim(),
      email: String(els.email.value || '').trim().toLowerCase(),
      password: String(els.password.value || ''),
      city: String(els.city.value || '').trim(),
      business: String(els.business.value || '').trim(),
      gstin: String(els.gstin.value || '').trim().toUpperCase()
    };

    if (data.name.length < 2) {
      showAuthError('register', 'Please enter your full name.');
      focusEl(els.name);
      return;
    }
    if (state.users.some(function (u) { return String(u.email || '').toLowerCase() === data.email; })) {
      showAuthError('register', 'An account with this email already exists. Try signing in instead.');
      focusEl(els.email);
      return;
    }
    var digits = data.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      showAuthError('register', 'Enter a valid phone number with at least 10 digits.');
      focusEl(els.phone);
      return;
    }
    if (auth.role === 'wholesale' && !data.business) {
      showAuthError('register', 'Please enter your business or firm name for the wholesale account.');
      focusEl(els.business);
      return;
    }

    var user = {
      id: 'u-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      name: data.name,
      email: data.email,
      phone: data.phone,
      password: data.password,
      role: auth.role,
      address: '',
      city: data.city,
      state: 'Tamil Nadu',
      pincode: '',
      business: auth.role === 'wholesale' ? data.business : '',
      gstin: auth.role === 'wholesale' ? data.gstin : ''
    };
    state.users.push(user);
    writeJSON(KEYS.users, state.users);
    form.reset();
    completeSignIn(user);
  }

  function signOut() {
    state.user = null;
    removeKey(KEYS.session);
    loadUserData();
    refreshAfterAuthChange();
    closeAccountMenu();
    closeMobileNav();
    toast('You have been signed out');
  }

  /* ---------------- Quick view ---------------- */
  function quickPriceHTML(p, v) {
    var wholesale = isWholesale();
    var unit = wholesale ? v.wholesale : v.mrp;
    var tag = wholesale ? 'Wholesale price' : (state.user ? 'Retail price' : 'MRP');
    var note = wholesale
      ? 'Wholesale price \u00B7 GST extra \u00B7 MOQ ' + p.moq + ' units'
      : 'Inclusive of GST';
    var save = wholesale && v.mrp > 0 ? Math.round((1 - v.wholesale / v.mrp) * 100) : 0;
    return '<div class="shop-price shop-price--lg' + (wholesale ? ' shop-price--wholesale' : '') + '">' +
      '<span class="shop-price__tag">' + tag + '</span>' +
      '<span class="shop-price__now">' + fmt(unit) + ' <small>/ ' + esc(variantName(v)) + '</small></span>' +
      (wholesale ? '<s class="shop-price__was" aria-label="MRP">MRP ' + fmt(v.mrp) + '</s>' : '') +
      (save > 0 ? '<span class="shop-price__save">Save ' + save + '%</span>' : '') +
      '<span class="shop-price__note">' + note + '</span>' +
    '</div>';
  }

  function openQuick(pid) {
    var p = getProduct(pid);
    if (!p) return;
    quick = { pid: pid, vi: 0, qty: minQty(p) };
    renderQuick();
    openOverlay('quick', '.shop-close');
  }

  function renderQuick() {
    var p = getProduct(quick.pid);
    if (!p) return;
    var body = $('[data-shop-quick-body]');
    if (!body) return;
    if (quick.vi < 0 || quick.vi >= p.variants.length) quick.vi = 0;
    var v = p.variants[quick.vi];
    var min = minQty(p);
    if (quick.qty < min) quick.qty = min;
    if (quick.qty > 9999) quick.qty = 9999;
    var on = state.wishlist.indexOf(quick.pid) !== -1;
    var hasSub = p.variants.some(function (x) { return !!x.sub; });

    var chips = p.variants.map(function (vr, i) {
      return '<button class="shop-chip' + (i === quick.vi ? ' is-on' : '') + '" type="button" data-shop-quick-var="' + i + '" aria-pressed="' + (i === quick.vi ? 'true' : 'false') + '">' +
        esc(variantName(vr)) + '</button>';
    }).join('');

    body.innerHTML =
      '<div class="shop-quick">' +
        '<div class="shop-quick__media"><img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" width="500" height="500"></div>' +
        '<div class="shop-quick__info">' +
          '<span class="shop-quick__tag">' + esc(p.category) + '</span>' +
          '<h3 class="shop-quick__name">' + esc(p.name) + '</h3>' +
          '<p class="shop-quick__desc">' + esc(p.desc) + '</p>' +
          '<div class="shop-choice-label"><span>Choose ' + (hasSub ? 'fragrance' : 'pack size') + '</span><small>' + p.variants.length + ' options</small></div>' +
          '<div class="shop-chips" role="group" aria-label="Choose variant">' + chips + '</div>' +
          '<div class="shop-quick__price">' +
            quickPriceHTML(p, v) +
            (!state.user
              ? '<p class="shop-hint shop-quick__signin">Sign in as a wholesale distributor to unlock distributor pricing and bulk MOQ ordering. ' +
                '<button class="shop-link" type="button" data-shop-auth-open="signin" data-auth-role-preset="wholesale">Sign in</button></p>'
              : '') +
          '</div>' +
          '<div class="shop-quick__row">' +
            '<div>' +
              '<span class="shop-choice-label shop-choice-label--tight">Quantity</span>' +
              '<div class="shop-qty">' +
                '<button type="button" data-shop-quick-minus aria-label="Decrease quantity">' + ICON.minus + '</button>' +
                '<output aria-label="Quantity">' + quick.qty + '</output>' +
                '<button type="button" data-shop-quick-plus aria-label="Increase quantity">' + ICON.plus + '</button>' +
              '</div>' +
            '</div>' +
            (isWholesale() ? '<span class="shop-role-badge shop-role-badge--wholesale">Wholesale \u00B7 MOQ ' + p.moq + '</span>' : '') +
          '</div>' +
          '<div class="shop-quick__cta">' +
            '<button class="shop-btn shop-btn--buy" type="button" data-shop-quick-buy>Buy Now</button>' +
            '<button class="shop-btn shop-btn--wish' + (on ? ' is-on' : '') + '" type="button" data-shop-wish="' + quick.pid + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
              ICON.heart + '<span data-wish-label>' + (on ? 'Wishlisted' : 'Wishlist') + '</span>' +
            '</button>' +
          '</div>' +
          '<div class="shop-quick__trust">' +
            '<span>' + ICON.check + 'Genuine Robros formulation</span>' +
            '<span>' + ICON.check + 'Dispatch in 2\u20133 working days</span>' +
            '<span>' + ICON.check + (isWholesale() ? 'GST invoice available' : 'Home delivery available') + '</span>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  /* ---------------- Buy Now / Checkout ---------------- */
  function defaultCheckoutForm() {
    var u = state.user || {};
    return {
      name: u.name || '',
      phone: u.phone || '',
      address: u.address || '',
      city: u.city || '',
      state: u.state || 'Tamil Nadu',
      pincode: u.pincode || '',
      business: u.business || '',
      gstin: u.gstin || '',
      payment: u.role === 'wholesale' ? 'bank' : 'cod'
    };
  }

  function openBuy(pid, vi, qty) {
    var p = getProduct(pid);
    if (!p) return;
    vi = parseInt(vi, 10);
    if (isNaN(vi) || vi < 0 || vi >= p.variants.length) vi = 0;
    qty = parseInt(qty, 10);
    if (isNaN(qty) || qty < 1) qty = 1;

    if (!state.user) {
      openAuth('signin', {
        pending: { type: 'buy', pid: pid, vi: vi, qty: qty },
        notice: 'Sign in or create an account to continue with Buy Now. Wholesale distributors unlock distributor pricing and MOQ ordering.'
      });
      return;
    }

    buy = {
      pid: pid,
      vi: vi,
      qty: Math.max(minQty(p), Math.min(9999, qty)),
      step: 'form',
      order: null,
      form: defaultCheckoutForm()
    };
    renderCheckout();
    openOverlay('checkout', '.shop-close');
  }

  function checkoutTotals() {
    var p = getProduct(buy.pid);
    var v = p.variants[buy.vi];
    var wholesale = isWholesale();
    var unit = wholesale ? v.wholesale : v.mrp;
    var qty = buy.qty;
    var subtotal = unit * qty;
    var gst = wholesale ? Math.round(subtotal * 0.18) : 0;
    var shipping = wholesale ? 0 : (subtotal >= 499 ? 0 : 49);
    var total = subtotal + gst + shipping;
    var savings = wholesale ? (v.mrp - v.wholesale) * qty : 0;
    return {
      p: p, v: v, wholesale: wholesale, unit: unit, qty: qty,
      subtotal: subtotal, gst: gst, shipping: shipping, total: total, savings: savings
    };
  }

  function checkoutSummaryHTML(t) {
    var html = '';
    html += '<div class="shop-line"><span>Subtotal (' + t.qty + ' \u00D7 ' + fmt(t.unit) + ')</span><b>' + fmt(t.subtotal) + '</b></div>';
    if (t.wholesale) {
      html += '<div class="shop-line"><span>GST (18%)</span><b>' + fmt(t.gst) + '</b></div>';
      html += '<div class="shop-line shop-line--save"><span>Wholesale savings vs MRP</span><b>' + fmt(t.savings) + '</b></div>';
      html += '<div class="shop-line"><span>Delivery</span><b>FREE</b></div>';
    } else {
      html += '<div class="shop-line"><span>Delivery' + (t.shipping === 0 ? ' (orders above \u20B9499)' : '') + '</span><b>' + (t.shipping === 0 ? 'FREE' : fmt(t.shipping)) + '</b></div>';
    }
    html += '<div class="shop-line shop-line--total"><span>Total payable</span><b>' + fmt(t.total) + '</b></div>';
    html += '<p class="shop-hint shop-summary__note">' + (t.wholesale
      ? 'Wholesale rates are exclusive of GST. GST is added at 18% and delivery is free on wholesale orders.'
      : 'MRP is inclusive of GST. Free delivery on retail orders above \u20B9499.') + '</p>';
    return html;
  }

  function renderCheckout() {
    var root = $('[data-shop-checkout-root]');
    if (!root || !buy.pid) return;
    if (buy.step === 'success' && buy.order) {
      root.innerHTML = checkoutSuccessHTML(buy.order);
      return;
    }

    var t = checkoutTotals();
    var p = t.p;
    var f = buy.form || defaultCheckoutForm();
    var wholesale = t.wholesale;
    var min = minQty(p);
    var hasSub = p.variants.some(function (x) { return !!x.sub; });

    var chips = p.variants.map(function (vr, i) {
      return '<button class="shop-chip' + (i === buy.vi ? ' is-on' : '') + '" type="button" data-shop-co-var="' + i + '" aria-pressed="' + (i === buy.vi ? 'true' : 'false') + '">' +
        esc(variantName(vr)) + '</button>';
    }).join('');

    root.innerHTML =
      '<form class="shop-checkout" data-shop-checkout-form>' +
        '<div class="shop-panel__body">' +
          '<div class="shop-co-product">' +
            '<div class="shop-co-product__im"><img src="' + esc(p.image) + '" alt="' + esc(p.name) + '"></div>' +
            '<div class="shop-co-product__info">' +
              '<span class="shop-wish-item__tag">' + esc(p.category) + '</span>' +
              '<h3 class="shop-co-product__name">' + esc(p.name) + '</h3>' +
              '<p class="shop-co-product__meta">' + esc(p.desc) + '</p>' +
            '</div>' +
          '</div>' +

          '<span class="shop-choice-label"><span>Choose ' + (hasSub ? 'fragrance' : 'pack size') + '</span><small>' + p.variants.length + ' options</small></span>' +
          '<div class="shop-chips" role="group" aria-label="Choose variant">' + chips + '</div>' +

          '<div class="shop-co-row">' +
            '<div class="shop-co-row__label">Quantity<small>' + (wholesale ? 'Minimum order ' + p.moq + ' units' : 'Any quantity from 1') + '</small></div>' +
            '<div class="shop-qty shop-qty--lg">' +
              '<button type="button" data-shop-co-minus aria-label="Decrease quantity">' + ICON.minus + '</button>' +
              '<input type="number" inputmode="numeric" min="' + min + '" max="9999" step="1" value="' + buy.qty + '" data-shop-co-qty aria-label="Quantity">' +
              '<button type="button" data-shop-co-plus aria-label="Increase quantity">' + ICON.plus + '</button>' +
            '</div>' +
          '</div>' +

          '<div class="shop-co-unit" data-co-unit>' + quickPriceHTML(p, t.v) + '</div>' +

          '<div class="shop-section-title">Price summary</div>' +
          '<div class="shop-summary" data-co-summary aria-live="polite">' + checkoutSummaryHTML(t) + '</div>' +

          '<div class="shop-section-title">Delivery details</div>' +
          '<div class="shop-grid-2">' +
            '<div class="shop-field">' +
              '<label for="coName">Full name</label>' +
              '<input class="shop-input" id="coName" name="name" type="text" autocomplete="name" value="' + esc(f.name) + '" required minlength="2">' +
            '</div>' +
            '<div class="shop-field">' +
              '<label for="coPhone">Phone number</label>' +
              '<input class="shop-input" id="coPhone" name="phone" type="tel" inputmode="tel" autocomplete="tel" value="' + esc(f.phone) + '" pattern="[0-9+\\-\\s]{10,15}" title="Enter a 10-digit mobile number" required>' +
            '</div>' +
          '</div>' +
          '<div class="shop-field">' +
            '<label for="coAddress">Delivery address</label>' +
            '<textarea class="shop-input shop-input--area" id="coAddress" name="address" rows="2" autocomplete="street-address" placeholder="House / street / area" required minlength="8">' + esc(f.address) + '</textarea>' +
          '</div>' +
          '<div class="shop-grid-2">' +
            '<div class="shop-field">' +
              '<label for="coCity">City</label>' +
              '<input class="shop-input" id="coCity" name="city" type="text" autocomplete="address-level2" value="' + esc(f.city) + '" required minlength="2">' +
            '</div>' +
            '<div class="shop-field">' +
              '<label for="coPincode">PIN code</label>' +
              '<input class="shop-input" id="coPincode" name="pincode" type="text" inputmode="numeric" autocomplete="postal-code" value="' + esc(f.pincode) + '" pattern="[0-9]{6}" maxlength="6" title="Enter a 6-digit PIN code" required>' +
            '</div>' +
          '</div>' +
          '<div class="shop-field">' +
            '<label for="coState">State</label>' +
            '<input class="shop-input" id="coState" name="state" type="text" autocomplete="address-level1" value="' + esc(f.state) + '" required minlength="2">' +
          '</div>' +

          '<div class="shop-wholesale-fields"' + (wholesale ? '' : ' hidden') + '>' +
            '<div class="shop-grid-2">' +
              '<div class="shop-field">' +
                '<label for="coBusiness">Business name</label>' +
                '<input class="shop-input" id="coBusiness" name="business" type="text" autocomplete="organization" value="' + esc(f.business) + '"' + (wholesale ? ' required' : '') + '>' +
              '</div>' +
              '<div class="shop-field">' +
                '<label for="coGstin">GSTIN <span>(optional)</span></label>' +
                '<input class="shop-input" id="coGstin" name="gstin" type="text" value="' + esc(f.gstin) + '" pattern="[0-9A-Za-z]{15}" maxlength="15" title="GSTIN must be 15 letters or digits">' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="shop-section-title">Payment method</div>' +
          '<div class="shop-pay">' +
            '<label><input type="radio" name="payment" value="cod"' + (f.payment === 'cod' ? ' checked' : '') + '><span>Cash on Delivery<small>Pay in cash when your order arrives (demo).</small></span></label>' +
            '<label><input type="radio" name="payment" value="bank"' + (f.payment === 'bank' ? ' checked' : '') + '><span>Bank transfer / UPI<small>We share payment details after order confirmation (demo).</small></span></label>' +
          '</div>' +
        '</div>' +
        '<div class="shop-panel__foot">' +
          '<button class="shop-btn shop-btn--buy shop-checkout__submit" type="submit" data-co-submit>Place order \u00B7 ' + fmt(t.total) + '</button>' +
          '<p class="shop-panel__note">Demo checkout \u2014 no payment is collected. Your order is saved on this device.</p>' +
        '</div>' +
      '</form>';

    var body = $('.shop-panel__body', root);
    if (body) body.scrollTop = 0;
  }

  function syncCheckout() {
    if (buy.step !== 'form' || !buy.pid) return;
    var p = getProduct(buy.pid);
    if (!p) return;
    var t = checkoutTotals();

    $all('[data-shop-co-var]').forEach(function (btn) {
      var on = parseInt(btn.getAttribute('data-shop-co-var'), 10) === buy.vi;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    var qtyInput = $('[data-shop-co-qty]');
    if (qtyInput) {
      qtyInput.min = String(minQty(p));
      qtyInput.value = buy.qty;
    }

    var unit = $('[data-co-unit]');
    if (unit) unit.innerHTML = quickPriceHTML(p, t.v);
    var summary = $('[data-co-summary]');
    if (summary) summary.innerHTML = checkoutSummaryHTML(t);
    var submit = $('[data-co-submit]');
    if (submit) submit.textContent = 'Place order \u00B7 ' + fmt(t.total);
  }

  function checkoutSuccessHTML(order) {
    var c = order.customer;
    var item = order.items[0];
    var wholesale = order.role === 'wholesale';
    return '<div class="shop-panel__body">' +
      '<div class="shop-success">' +
        '<div class="shop-success__ico">' + ICON.check + '</div>' +
        '<span class="shop-role-badge' + (wholesale ? ' shop-role-badge--wholesale' : '') + '">' + (wholesale ? 'Wholesale distributor' : 'Retail customer') + '</span>' +
        '<h3>Order placed!</h3>' +
        '<p>Thank you, ' + esc(firstName(c.name)) + '. Your order has been recorded and our team will contact you on ' + esc(c.phone) + ' to confirm dispatch.</p>' +
        '<div class="shop-success__card">' +
          '<div class="shop-success__id"><span>Order ID</span><b>' + esc(order.id) + '</b></div>' +
          '<div class="shop-success__item"><span>' + esc(item.name) + ' \u00B7 ' + esc(item.variant) + ' \u00D7 ' + item.qty + '</span><b>' + fmt(order.subtotal) + '</b></div>' +
          (order.gst ? '<div class="shop-line"><span>GST (18%)</span><b>' + fmt(order.gst) + '</b></div>' : '') +
          '<div class="shop-line"><span>Delivery</span><b>' + (order.shipping ? fmt(order.shipping) : 'FREE') + '</b></div>' +
          '<div class="shop-line shop-line--total"><span>Total \u00B7 ' + esc(paymentLabel(order.payment)) + '</span><b>' + fmt(order.total) + '</b></div>' +
          '<div class="shop-success__addr"><b>Deliver to:</b> ' + esc(c.name) + ', ' + esc(c.address) + ', ' + esc(c.city) + ', ' + esc(c.state) + ' \u2013 ' + esc(c.pincode) +
            (wholesale && c.business ? '<br><b>' + esc(c.business) + '</b>' + (c.gstin ? ' \u00B7 GSTIN ' + esc(c.gstin) : '') : '') +
          '</div>' +
        '</div>' +
        '<p class="shop-hint shop-success__note">Demo order \u2014 no payment has been collected. Expected dispatch in 2\u20133 working days.</p>' +
        '<div class="shop-success__actions">' +
          '<button class="shop-btn shop-btn--buy shop-btn--block" type="button" data-shop-orders-open>View my orders</button>' +
          '<button class="shop-btn shop-btn--ghost shop-btn--block" type="button" data-shop-close>Continue shopping</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function handlePlaceOrder(form) {
    if (buy.step !== 'form' || !state.user) return;
    var p = getProduct(buy.pid);
    if (!p) return;
    var qtyInput = $('[data-shop-co-qty]', form);
    if (qtyInput) {
      var typedQty = parseInt(qtyInput.value, 10);
      if (isNaN(typedQty) || typedQty < minQty(p)) typedQty = minQty(p);
      if (typedQty > 9999) typedQty = 9999;
      buy.qty = typedQty;
      qtyInput.value = String(buy.qty);
    }
    var t = checkoutTotals();
    var fd = new FormData(form);
    function val(key) { return String(fd.get(key) || '').trim(); }

    var c = {
      name: val('name'),
      phone: val('phone'),
      address: val('address'),
      city: val('city'),
      state: val('state'),
      pincode: val('pincode'),
      business: t.wholesale ? val('business') : '',
      gstin: t.wholesale ? val('gstin').toUpperCase() : '',
      payment: fd.get('payment') === 'bank' ? 'bank' : 'cod'
    };

    var digits = c.phone.replace(/\D/g, '');
    if (c.name.length < 2 || digits.length < 10 || c.address.length < 8 || c.city.length < 2 || c.state.length < 2 || !/^[0-9]{6}$/.test(c.pincode) || (t.wholesale && !c.business)) {
      if (form.reportValidity) form.reportValidity();
      toast('Please check the delivery details and try again');
      return;
    }

    var order = {
      id: 'RB-' + Date.now().toString(36).toUpperCase().slice(-5) + '-' + Math.floor(100 + Math.random() * 900),
      createdAt: new Date().toISOString(),
      userId: state.user.id,
      role: state.user.role,
      items: [{
        pid: buy.pid,
        name: p.name,
        variant: variantName(t.v),
        qty: t.qty,
        unit: t.unit,
        mrp: t.v.mrp,
        image: p.image
      }],
      subtotal: t.subtotal,
      gst: t.gst,
      shipping: t.shipping,
      total: t.total,
      savings: t.savings,
      customer: {
        name: c.name, phone: c.phone, email: state.user.email,
        address: c.address, city: c.city, state: c.state, pincode: c.pincode,
        business: c.business, gstin: c.gstin
      },
      payment: c.payment,
      status: 'Confirmed'
    };

    state.orders.unshift(order);
    saveOrders();

    // Remember delivery details on the account for next time.
    var idx = -1;
    for (var i = 0; i < state.users.length; i++) {
      if (state.users[i].id === state.user.id) { idx = i; break; }
    }
    if (idx !== -1) {
      var u = state.users[idx];
      u.phone = c.phone;
      u.address = c.address;
      u.city = c.city;
      u.state = c.state;
      u.pincode = c.pincode;
      if (t.wholesale) {
        u.business = c.business;
        u.gstin = c.gstin;
      }
      writeJSON(KEYS.users, state.users);
      state.user = u;
    }

    buy.step = 'success';
    buy.order = order;
    renderAccountMenu();
    renderCheckout();
    var overlay = $('[data-shop-overlay="checkout"]');
    if (overlay) focusEl($('.shop-close', overlay));
    toast('Order placed successfully');
  }

  /* ---------------- Orders ---------------- */
  function openOrders() {
    if (!state.user) {
      openAuth('signin');
      return;
    }
    renderOrders();
    openOverlay('orders', '.shop-close');
  }

  function orderHTML(o) {
    var wholesale = o.role === 'wholesale';
    var items = (o.items || []).map(function (it) {
      return '<div class="shop-order__item">' +
        '<span>' + esc(it.name) + ' <small>\u00B7 ' + esc(it.variant) + ' \u00D7 ' + it.qty + '</small></span>' +
        '<b>' + fmt(it.unit * it.qty) + '</b>' +
      '</div>';
    }).join('');
    return '<article class="shop-order">' +
      '<div class="shop-order__head">' +
        '<div>' +
          '<span class="shop-order__id">' + esc(o.id) + '</span>' +
          '<span class="shop-order__date">' + esc(formatDate(o.createdAt)) + ' \u00B7 ' + esc(paymentLabel(o.payment)) + '</span>' +
        '</div>' +
        '<span class="shop-role-badge' + (wholesale ? ' shop-role-badge--wholesale' : '') + '">' + (wholesale ? 'Wholesale' : 'Retail') + '</span>' +
      '</div>' +
      items +
      (o.gst ? '<div class="shop-order__item"><span>GST (18%)</span><b>' + fmt(o.gst) + '</b></div>' : '') +
      (o.shipping ? '<div class="shop-order__item"><span>Delivery</span><b>' + fmt(o.shipping) + '</b></div>' : '') +
      '<div class="shop-order__foot"><span>Total</span><b>' + fmt(o.total) + '</b></div>' +
    '</article>';
  }

  function renderOrders() {
    var body = $('[data-shop-orders-body]');
    if (!body) return;
    if (!state.orders.length) {
      body.innerHTML =
        '<div class="shop-empty">' +
          '<div class="shop-empty__ico">' + ICON.bag + '</div>' +
          '<h3>No orders yet</h3>' +
          '<p>When you place a Buy Now order, it will appear here along with its order ID and total.</p>' +
          '<button class="shop-btn shop-btn--buy" type="button" data-shop-close>Continue shopping</button>' +
        '</div>';
      return;
    }
    body.innerHTML = '<div class="shop-orders-list">' + state.orders.map(orderHTML).join('') + '</div>';
  }

  /* ---------------- Events ---------------- */
  function onDocClick(e) {
    var t = e.target;
    if (t && t.nodeType !== 1) t = t.parentElement;
    if (!t || !t.closest) return;
    var el;

    /* Buy Now (cards, wishlist, etc.) */
    el = t.closest('[data-shop-buy]');
    if (el) {
      e.preventDefault();
      e.stopPropagation();
      closeAccountMenu();
      openBuy(el.getAttribute('data-shop-buy'));
      return;
    }

    /* Wishlist toggles */
    el = t.closest('[data-shop-wish]');
    if (el) {
      e.preventDefault();
      e.stopPropagation();
      toggleWishlist(el.getAttribute('data-shop-wish'));
      return;
    }

    el = t.closest('[data-shop-wish-remove]');
    if (el) {
      e.preventDefault();
      e.stopPropagation();
      toggleWishlist(el.getAttribute('data-shop-wish-remove'));
      if (activeOverlay === 'wishlist') focusEl($('.shop-close', $('[data-shop-overlay="wishlist"]')));
      return;
    }

    /* Quick view open */
    el = t.closest('[data-shop-view]');
    if (el) {
      var coverCard = el.closest('[data-cover-item]');
      if (coverCard && !coverCard.classList.contains('is-active')) return; // let coverflow center the side card first
      e.preventDefault();
      e.stopPropagation();
      var viewPid = el.getAttribute('data-shop-view');
      if (viewPid) openQuick(viewPid);
      return;
    }

    /* Quick view controls */
    el = t.closest('[data-shop-quick-var]');
    if (el) {
      e.preventDefault();
      e.stopPropagation();
      var qp = getProduct(quick.pid);
      var qvi = parseInt(el.getAttribute('data-shop-quick-var'), 10);
      if (qp && !isNaN(qvi) && qvi >= 0 && qvi < qp.variants.length) {
        quick.vi = qvi;
        renderQuick();
        focusEl('[data-shop-quick-var="' + quick.vi + '"]');
      }
      return;
    }

    el = t.closest('[data-shop-quick-minus], [data-shop-quick-plus]');
    if (el) {
      e.preventDefault();
      e.stopPropagation();
      var qpp = getProduct(quick.pid);
      if (qpp) {
        var qdelta = el.hasAttribute('data-shop-quick-plus') ? 1 : -1;
        quick.qty = Math.max(minQty(qpp), Math.min(9999, quick.qty + qdelta));
        renderQuick();
        focusEl(el.hasAttribute('data-shop-quick-plus') ? '[data-shop-quick-plus]' : '[data-shop-quick-minus]');
      }
      return;
    }

    el = t.closest('[data-shop-quick-buy]');
    if (el) {
      e.preventDefault();
      e.stopPropagation();
      openBuy(quick.pid, quick.vi, quick.qty);
      return;
    }

    /* Checkout controls */
    el = t.closest('[data-shop-co-var]');
    if (el) {
      e.preventDefault();
      e.stopPropagation();
      if (buy.step === 'form') {
        var cp = getProduct(buy.pid);
        var cvi = parseInt(el.getAttribute('data-shop-co-var'), 10);
        if (cp && !isNaN(cvi) && cvi >= 0 && cvi < cp.variants.length) {
          buy.vi = cvi;
          syncCheckout();
          focusEl('[data-shop-co-var="' + buy.vi + '"]');
        }
      }
      return;
    }

    el = t.closest('[data-shop-co-minus], [data-shop-co-plus]');
    if (el) {
      e.preventDefault();
      e.stopPropagation();
      if (buy.step === 'form' && buy.pid) {
        var coP = getProduct(buy.pid);
        if (coP) {
          var cdelta = el.hasAttribute('data-shop-co-plus') ? 1 : -1;
          buy.qty = Math.max(minQty(coP), Math.min(9999, buy.qty + cdelta));
          syncCheckout();
          focusEl(el.hasAttribute('data-shop-co-plus') ? '[data-shop-co-plus]' : '[data-shop-co-minus]');
        }
      }
      return;
    }

    /* Auth modal demo account */

    /* Account button and menu */
    el = t.closest('[data-shop-account]');
    if (el) {
      e.preventDefault();
      e.stopPropagation();
      if (!state.user) openAuth('signin');
      else toggleAccountMenu();
      return;
    }

    el = t.closest('[data-shop-wishlist-open]');
    if (el) {
      e.preventDefault();
      e.stopPropagation();
      closeAccountMenu();
      openWishlist();
      return;
    }

    el = t.closest('[data-shop-orders-open]');
    if (el) {
      e.preventDefault();
      e.stopPropagation();
      closeAccountMenu();
      openOrders();
      return;
    }

    el = t.closest('[data-shop-signout]');
    if (el) {
      e.preventDefault();
      e.stopPropagation();
      closeAccountMenu();
      signOut();
      return;
    }

    el = t.closest('[data-shop-auth-open]');
    if (el) {
      e.preventDefault();
      e.stopPropagation();
      var mode = el.getAttribute('data-shop-auth-open') === 'register' ? 'register' : 'signin';
      var role = el.getAttribute('data-auth-role-preset');
      if (el.hasAttribute('data-shop-switch')) {
        role = (state.user && state.user.role === 'retail') ? 'wholesale' : 'retail';
      }
      closeAccountMenu();
      openAuth(mode, { role: role || 'retail' });
      return;
    }

    /* Auth modal controls */
    el = t.closest('[data-auth-role]');
    if (el) {
      e.preventDefault();
      e.stopPropagation();
      auth.role = el.getAttribute('data-auth-role') === 'wholesale' ? 'wholesale' : 'retail';
      syncAuthUI();
      focusEl(el);
      return;
    }

    el = t.closest('[data-auth-tab]');
    if (el) {
      e.preventDefault();
      e.stopPropagation();
      auth.mode = el.getAttribute('data-auth-tab') === 'register' ? 'register' : 'signin';
      syncAuthUI();
      focusEl(el);
      return;
    }

    el = t.closest('[data-auth-demo]');
    if (el) {
      e.preventDefault();
      e.stopPropagation();
      handleDemoSignIn();
      return;
    }

    /* Close buttons and backdrops */
    el = t.closest('[data-shop-close]');
    if (el) {
      e.preventDefault();
      e.stopPropagation();
      var overlay = el.closest('[data-shop-overlay]');
      closeOverlay(overlay ? overlay.getAttribute('data-shop-overlay') : activeOverlay);
      return;
    }

    /* Clicking the empty backdrop area closes the overlay */
    if (activeOverlay && t.classList && t.classList.contains('shop-modal__backdrop')) {
      closeOverlay(activeOverlay);
    }
  }

  function onDocSubmit(e) {
    var form = e.target;
    if (!form || !form.matches) return;
    if (form.matches('[data-auth-form="signin"]')) {
      e.preventDefault();
      handleSignIn(form);
    } else if (form.matches('[data-auth-form="register"]')) {
      e.preventDefault();
      handleRegister(form);
    } else if (form.matches('[data-shop-checkout-form]')) {
      e.preventDefault();
      handlePlaceOrder(form);
    }
  }

  function onDocChange(e) {
    var t = e.target;
    if (!t || !t.matches) return;
    if (t.matches('[data-shop-co-qty]') && buy.step === 'form' && buy.pid) {
      var p = getProduct(buy.pid);
      if (!p) return;
      var n = parseInt(t.value, 10);
      if (isNaN(n) || n < minQty(p)) n = minQty(p);
      if (n > 9999) n = 9999;
      buy.qty = n;
      syncCheckout();
    }
  }

  function onDocKeydown(e) {
    if (e.key === 'Escape') {
      if (activeOverlay) {
        e.preventDefault();
        closeOverlay(activeOverlay);
        return;
      }
      if (accountMenuOpen) {
        e.preventDefault();
        var accountBtn = $('[data-shop-account]');
        closeAccountMenu();
        if (accountBtn) focusEl(accountBtn);
        return;
      }
      var mnav = document.getElementById('mnav');
      if (mnav && mnav.classList.contains('open')) closeMobileNav();
      return;
    }

    if (e.key === 'Tab' && activeOverlay) {
      var overlay = $('[data-shop-overlay="' + activeOverlay + '"]');
      if (!overlay) return;
      var focusables = $all('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', overlay).filter(function (node) {
        return node.offsetParent !== null && node.getAttribute('aria-hidden') !== 'true';
      });
      if (!focusables.length) {
        e.preventDefault();
        focusEl($('.shop-modal__panel', overlay));
        return;
      }
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      var current = document.activeElement;
      if (e.shiftKey) {
        if (current === first || !overlay.contains(current)) {
          e.preventDefault();
          focusEl(last);
        }
      } else if (current === last || !overlay.contains(current)) {
        e.preventDefault();
        focusEl(first);
      }
    }
  }

  function bindStaticEvents() {
    document.addEventListener('click', onDocClick, true);
    document.addEventListener('submit', onDocSubmit);
    document.addEventListener('change', onDocChange);
    document.addEventListener('keydown', onDocKeydown);

    // Close the account menu on outside clicks
    document.addEventListener('click', function (e) {
      if (!accountMenuOpen) return;
      var t = e.target;
      if (t && t.closest && t.closest('.shop-account-wrap')) return;
      closeAccountMenu();
    });

    // Keep the custom cursor's expanded state working for dynamically added controls
    document.addEventListener('mouseover', function (e) {
      var cursor = document.getElementById('customCursor');
      if (!cursor || !e.target || !e.target.closest) return;
      if (e.target.closest('a, button, input, textarea, select, label, [role="button"]')) cursor.classList.add('hovered');
    });
    document.addEventListener('mouseout', function (e) {
      var cursor = document.getElementById('customCursor');
      if (!cursor || !e.target || !e.target.closest) return;
      if (e.target.closest('a, button, input, textarea, select, label, [role="button"]')) cursor.classList.remove('hovered');
    });
  }

  /* ---------------- Init ---------------- */
  function init() {
    if (!document.querySelector('.hdr')) return;
    bootState();
    injectHeaderTools();
    injectShells();
    enhanceProducts();
    refreshCardBlocks();
    renderHeader();
    bindStaticEvents();
  }

  init();


})();
