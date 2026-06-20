/* ============================================================
   Air — inline SVG icon set (SF-Symbols-inspired, line style)
   Replaces every emoji on the site. Usage:
     <span class="sf" data-sf="wind" style="font-size:48px;color:#fff"></span>
   Icons inherit `currentColor` and scale with font-size (1em).
   ============================================================ */
(function () {
  var I = {
    // brand / product
    wind:    '<path d="M3 8h9a3 3 0 1 0-3-3"/><path d="M3 12h13.5a3 3 0 1 1-3 3"/><path d="M3 16h7a2.4 2.4 0 1 1-2.4 2.4"/>',
    gauge:   '<path d="M4 15a8 8 0 1 1 16 0"/><path d="M12 15l4.2-3.4"/><circle cx="12" cy="15" r="1.15" fill="currentColor" stroke="none"/>',
    bubbles: '<circle cx="9.5" cy="13.5" r="4.3"/><circle cx="16.2" cy="8.2" r="2.5"/><circle cx="17.6" cy="15" r="1.5"/>',
    globe:   '<circle cx="12" cy="12" r="8.4"/><path d="M3.6 12h16.8"/><path d="M12 3.6c2.6 2.5 4 5.4 4 8.4s-1.4 5.9-4 8.4c-2.6-2.5-4-5.4-4-8.4s1.4-5.9 4-8.4z"/>',
    sunrise: '<path d="M2.5 18.5h19"/><path d="M6.8 18.5a5.2 5.2 0 0 1 10.4 0"/><path d="M12 3.6v3"/><path d="M5 8.4l1.7 1.7"/><path d="M19 8.4l-1.7 1.7"/><path d="M2.6 13.2H5"/><path d="M19 13.2h2.4"/>',
    // editions
    mountain:'<path d="M2.5 19l6.2-10.4 4 6 2.2-3.4L21.5 19z"/><circle cx="16.8" cy="6.6" r="1.5"/>',
    waves:   '<path d="M2 9c2 0 2 1.6 4 1.6S8 9 10 9s2 1.6 4 1.6S16 9 18 9s2 1.6 4 1.6"/><path d="M2 14c2 0 2 1.6 4 1.6S8 14 10 14s2 1.6 4 1.6S16 14 18 14s2 1.6 4 1.6"/>',
    tree:    '<path d="M12 3l5.2 8h-3.2l3.4 5.2H6.6L10 11H6.8z"/><path d="M12 16.2V21"/>',
    sun:     '<circle cx="12" cy="12" r="4"/><path d="M12 2.2v2.4M12 19.4v2.4M2.2 12h2.4M19.4 12h2.4M5.1 5.1l1.7 1.7M17.2 17.2l1.7 1.7M18.9 5.1l-1.7 1.7M6.8 17.2l-1.7 1.7"/>',
    moon:    '<path d="M20 14.6A8 8 0 1 1 9.4 4 6.6 6.6 0 0 0 20 14.6z"/><path d="M16.8 3.6l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6z"/>',
    flower:  '<circle cx="12" cy="12" r="2.2"/><path d="M12 3.2a2.3 2.3 0 0 1 0 5.6 2.3 2.3 0 0 1 0-5.6z"/><path d="M12 15.2a2.3 2.3 0 0 1 0 5.6 2.3 2.3 0 0 1 0-5.6z"/><path d="M3.2 12a2.3 2.3 0 0 1 5.6 0 2.3 2.3 0 0 1-5.6 0z"/><path d="M15.2 12a2.3 2.3 0 0 1 5.6 0 2.3 2.3 0 0 1-5.6 0z"/>',
    // environment pledges
    leaf:    '<path d="M5 19c-.5-8 5-13.5 15-14 .5 10-5 15.5-13.5 14.5"/><path d="M5 19c3-5.5 6.5-8 10.5-9"/>',
    recycle: '<path d="M7 9.5a6 6 0 0 1 9.7-1.4L18.4 9.8"/><path d="M18.8 6.3l.4 3.8-3.8.4"/><path d="M17.2 15a6 6 0 0 1-9.7 1.4L5.8 14.7"/><path d="M5.4 18.2L5 14.4l3.8-.4"/>',
    box:     '<path d="M3.6 7.6L12 3l8.4 4.6v8.8L12 21l-8.4-4.6z"/><path d="M3.6 7.6L12 12.2l8.4-4.6"/><path d="M12 12.2V21"/>',
  };

  function svg(name) {
    var p = I[name];
    if (!p) return '';
    return '<svg class="sf-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }

  function render(root) {
    (root || document).querySelectorAll('[data-sf]').forEach(function (el) {
      if (el.dataset.sfDone) return;
      el.innerHTML = svg(el.dataset.sf);
      el.dataset.sfDone = '1';
      el.classList.add('sf');
    });
  }

  window.SF = svg;
  window.SFRender = render;
  if (document.readyState !== 'loading') render();
  else document.addEventListener('DOMContentLoaded', function () { render(); });
})();
