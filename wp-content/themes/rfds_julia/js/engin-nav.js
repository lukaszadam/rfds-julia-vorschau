(function () {
  'use strict';

  /* ── Mobile Drawer ── */
  var hamburger = document.getElementById('hamburger');
  var drawer    = document.getElementById('mobileDrawer');
  var overlay   = document.getElementById('drawerOverlay');
  var closeBtn  = document.getElementById('drawerClose');

  if (hamburger && drawer) {
    function openDrawer() {
      drawer.classList.add('open');
      overlay.classList.add('open');
      hamburger.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      drawer.removeAttribute('inert');
      hamburger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      drawer.classList.remove('open');
      overlay.classList.remove('open');
      hamburger.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      drawer.setAttribute('inert', '');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (overlay)  overlay.addEventListener('click', closeDrawer);

    document.querySelectorAll('.drawer-parent').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item  = btn.closest('.drawer-item');
        var sub   = item.querySelector('.drawer-sub');
        var isOpen = item.classList.contains('sub-open');

        document.querySelectorAll('.drawer-item.sub-open').forEach(function (el) {
          el.classList.remove('sub-open');
          el.querySelector('.drawer-parent').setAttribute('aria-expanded', 'false');
          el.querySelector('.drawer-sub').style.maxHeight = null;
        });

        if (!isOpen) {
          item.classList.add('sub-open');
          btn.setAttribute('aria-expanded', 'true');
          sub.style.maxHeight = sub.scrollHeight + 'px';
        }
      });
    });
  }

  /* ── Julia: Kopfzeile beim Hochscrollen einblenden (Engin-Wunsch 24.11.) ──
     Runter: nur Menüleiste klebt oben. Hoch (und nicht ganz oben): Kopfzeile "Julia Povel / Praxis & Zentrum"
     gleitet über der Menüleiste ein. Ganz oben: normale Ansicht mit Bannerbild. */
  var topbar = document.querySelector('.site-header .topbar');
  var hero   = document.querySelector('.julia-hero');
  var nav    = document.getElementById('main-nav');
  if (topbar && nav) {
    var float = document.createElement('div');
    float.className = 'topbar-float';
    float.setAttribute('aria-hidden', 'true');
    float.setAttribute('inert', '');
    float.appendChild(topbar.cloneNode(true));
    document.body.appendChild(float);

    var last = window.scrollY, ticking = false, shown = false;
    function setShown(on) {
      if (on === shown) return;
      shown = on;
      document.documentElement.style.setProperty('--tb-float-h', float.offsetHeight + 'px');
      document.body.classList.toggle('topbar-float-on', on);
    }
    function update() {
      ticking = false;
      var y = window.scrollY;
      var limit = topbar.offsetHeight + (hero ? hero.offsetHeight : 0);
      if (y <= limit) { setShown(false); }
      else if (y < last - 4) { setShown(true); }
      else if (y > last + 4) { setShown(false); }
      last = y;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
  }
})();
