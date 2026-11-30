/*
 * Blog panes (wide screens, >= 1280px, where Toha shows both side panes):
 *
 *   - A toggle at the top left hides/shows the post sidebar, and one at the
 *     top right hides/shows the table of contents. Shortcuts: [ and ].
 *   - The sidebar's right edge is a thin divider you can drag to resize
 *     (200-440px). Arrow keys resize it when focused; double-click resets.
 *     Dragging it narrower than 150px hides the sidebar.
 *   - A thin line under the TOC header shows how far through the post you are.
 *
 * State lives in localStorage and is applied before first paint by
 * layouts/partials/pane-state.html. Styles: "Blog panes" in sketchbook.scss.
 * Below 1280px Toha's own behaviour (the sidebar button in the navbar) applies.
 */
(function () {
  'use strict';

  var root = document.documentElement;
  var sidebar = document.getElementById('sidebar-section');
  var toc = document.getElementById('toc-section');
  var hasToc = !!(toc && toc.querySelector('#TableOfContents li'));
  if (!sidebar && !hasToc) return;

  var MIN = 200, MAX = 440, DEFAULT = 288, COLLAPSE_BELOW = 150;
  var wide = window.matchMedia('(min-width: 1280px)');

  function store(key, val) { try { localStorage.setItem(key, val); } catch (e) { /* ignore */ } }
  function read(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function clamp(v) { return Math.max(MIN, Math.min(MAX, Math.round(v))); }
  function width() {
    var w = parseInt(getComputedStyle(root).getPropertyValue('--sb-w'), 10);
    return isNaN(w) ? DEFAULT : w;
  }

  var ICON_SIDEBAR =
    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/><path d="M5.5 8h1.5M5.5 11h1.5"/></svg>';
  var ICON_TOC =
    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/></svg>';

  function makeButton(cls, icon, controls) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'pane-toggle ' + cls;
    b.innerHTML = icon;
    b.setAttribute('aria-controls', controls);
    document.body.appendChild(b);
    return b;
  }

  // ---------------------------------------------------------------- sidebar
  var sbButton = null, resizer = null;

  function setSidebar(hidden, save) {
    root.classList.toggle('sb-hidden', hidden);
    if (sbButton) {
      sbButton.setAttribute('aria-expanded', String(!hidden));
      sbButton.setAttribute('aria-label', hidden ? 'Show sidebar' : 'Hide sidebar');
      sbButton.title = (hidden ? 'Show sidebar' : 'Hide sidebar') + ' ( [ )';
    }
    if (wide.matches) {
      if (hidden && sidebar.contains(document.activeElement)) sbButton.focus();
      sidebar.inert = hidden;
    }
    if (save) store('pane.sb.hidden', hidden ? '1' : '0');
  }

  function setWidth(w, save) {
    w = clamp(w);
    root.style.setProperty('--sb-w', w + 'px');
    if (resizer) {
      resizer.setAttribute('aria-valuenow', String(w));
      resizer.setAttribute('aria-valuetext', w + ' pixels');
    }
    if (save) store('pane.sb.width', String(w));
  }

  if (sidebar) {
    sbButton = makeButton('pane-toggle--sidebar', ICON_SIDEBAR, 'sidebar-section');
    sbButton.addEventListener('click', function () { setSidebar(!root.classList.contains('sb-hidden'), true); });

    resizer = document.createElement('div');
    resizer.className = 'pane-resizer';
    resizer.tabIndex = 0;
    resizer.setAttribute('role', 'separator');
    resizer.setAttribute('aria-orientation', 'vertical');
    resizer.setAttribute('aria-controls', 'sidebar-section');
    resizer.setAttribute('aria-label', 'Resize sidebar');
    resizer.setAttribute('aria-valuemin', String(MIN));
    resizer.setAttribute('aria-valuemax', String(MAX));
    resizer.title = 'Drag to resize. Double-click to reset.';
    sidebar.appendChild(resizer);
    setWidth(width(), false);

    var drag = null;
    resizer.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      e.preventDefault();
      drag = { left: sidebar.getBoundingClientRect().left, raw: width() };
      resizer.setPointerCapture(e.pointerId);
      root.classList.add('is-resizing');
    });
    resizer.addEventListener('pointermove', function (e) {
      if (!drag) return;
      drag.raw = e.clientX - drag.left;
      setWidth(drag.raw, false);
      root.classList.toggle('will-collapse', drag.raw < COLLAPSE_BELOW);
    });
    function endDrag() {
      if (!drag) return;
      root.classList.remove('is-resizing', 'will-collapse');
      if (drag.raw < COLLAPSE_BELOW) {
        setWidth(parseInt(read('pane.sb.width'), 10) || DEFAULT, false);
        setSidebar(true, true);
      } else {
        setWidth(drag.raw, true);
      }
      drag = null;
    }
    resizer.addEventListener('pointerup', endDrag);
    resizer.addEventListener('pointercancel', endDrag);
    resizer.addEventListener('dblclick', function () { setWidth(DEFAULT, true); });
    resizer.addEventListener('keydown', function (e) {
      var step = e.shiftKey ? 48 : 16, w = width();
      if (e.key === 'ArrowLeft') w -= step;
      else if (e.key === 'ArrowRight') w += step;
      else if (e.key === 'Home') w = MIN;
      else if (e.key === 'End') w = MAX;
      else return;
      e.preventDefault();
      setWidth(w, true);
    });

    setSidebar(root.classList.contains('sb-hidden'), false);
  }

  // ---------------------------------------------------------------- table of contents
  var tocButton = null;

  function setToc(hidden, save) {
    root.classList.toggle('toc-hidden', hidden);
    tocButton.setAttribute('aria-expanded', String(!hidden));
    tocButton.setAttribute('aria-label', hidden ? 'Show table of contents' : 'Hide table of contents');
    tocButton.title = (hidden ? 'Show contents' : 'Hide contents') + ' ( ] )';
    if (wide.matches) {
      if (hidden && toc.contains(document.activeElement)) tocButton.focus();
      toc.inert = hidden;
    }
    if (save) store('pane.toc.hidden', hidden ? '1' : '0');
  }

  if (hasToc) {
    tocButton = makeButton('pane-toggle--toc', ICON_TOC, 'toc-section');
    tocButton.addEventListener('click', function () { setToc(!root.classList.contains('toc-hidden'), true); });
    setToc(root.classList.contains('toc-hidden'), false);

    // reading progress under the TOC header
    var holder = toc.querySelector('.toc-holder');
    var bar = document.createElement('div');
    bar.className = 'toc-progress';
    bar.setAttribute('aria-hidden', 'true');
    bar.innerHTML = '<span></span>';
    var heading = holder && holder.querySelector('h5');
    if (heading) heading.insertAdjacentElement('afterend', bar);
    var fill = bar.firstChild, article = document.getElementById('post-content'), ticking = false;
    function progress() {
      ticking = false;
      if (!article) return;
      var r = article.getBoundingClientRect(), view = window.innerHeight;
      var k = (view * 0.35 - r.top) / Math.max(1, r.height - view * 0.35);
      fill.style.transform = 'scaleX(' + Math.max(0, Math.min(1, k)).toFixed(3) + ')';
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(progress); } }, { passive: true });
    progress();
  }

  // ---------------------------------------------------------------- shortcuts
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey || !wide.matches) return;
    var t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (e.key === '[' && sbButton) { e.preventDefault(); setSidebar(!root.classList.contains('sb-hidden'), true); }
    else if (e.key === ']' && tocButton) { e.preventDefault(); setToc(!root.classList.contains('toc-hidden'), true); }
  });

  // Hidden panes only exist as a choice on wide screens; below that Toha takes over.
  wide.addEventListener('change', function () {
    if (sidebar) sidebar.inert = wide.matches && root.classList.contains('sb-hidden');
    if (hasToc) toc.inert = wide.matches && root.classList.contains('toc-hidden');
  });
})();
