/* ============================================================
   Air — shared chrome (global Apple nav + footer)
   Injected on every page so all five variations share identical,
   pixel-consistent apple.com chrome. Theme via <body data-theme>.
   ============================================================ */
(function () {
  const dark = document.body.dataset.theme === 'dark';

  const APPLE_LOGO =
    '<svg viewBox="0 0 814 1000" aria-hidden="true"><path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.5 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/></svg>';
  const SEARCH =
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.5 1a5.5 5.5 0 0 1 4.383 8.823l3.644 3.645a.9.9 0 1 1-1.273 1.272l-3.645-3.644A5.5 5.5 0 1 1 6.5 1zm0 1.6a3.9 3.9 0 1 0 0 7.8 3.9 3.9 0 0 0 0-7.8z"/></svg>';
  const BAG =
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 4.2V4a3 3 0 1 1 6 0v.2h1.55c.52 0 .95.4.99.92l.46 8.2a1 1 0 0 1-1 1.06H3a1 1 0 0 1-1-1.06l.46-8.2c.04-.52.47-.92.99-.92H5zm1.4 0h3.2V4a1.6 1.6 0 1 0-3.2 0v.2z"/></svg>';

  const items = ['Store', 'Mac', 'iPad', 'iPhone', 'Air', 'Watch', 'AirPods', 'Vision', 'TV &amp; Home', 'Support'];
  const links = items
    .map((t) => `<li><a href="${t === 'Air' ? '/' : '#'}"${t === 'Air' ? ' style="opacity:1;font-weight:500"' : ''}>${t}</a></li>`)
    .join('');

  const nav = document.createElement('nav');
  nav.className = 'gnav' + (dark ? ' gnav--dark' : '');
  nav.setAttribute('aria-label', 'Global');
  nav.innerHTML = `
    <div class="gnav__in">
      <a class="gnav__logo" href="/" aria-label="Apple">${APPLE_LOGO}</a>
      <ul class="gnav__list">${links}</ul>
      <div class="gnav__icons">
        <a href="#" aria-label="Search">${SEARCH}</a>
        <a href="#" aria-label="Bag">${BAG}</a>
      </div>
    </div>`;

  const navRoot = document.getElementById('gnav-root');
  if (navRoot) navRoot.replaceWith(nav);
  else document.body.prepend(nav);

  /* ---- Footer ---- */
  const cols = [
    ['Shop and Learn', ['Store', 'Air', 'Air Pro', 'Air mini', 'Refills', 'Accessories']],
    ['Services', ['Air+', 'AirCare', 'Atmosphere One', 'Daily Forecast', 'Refill Subscription']],
    ['Account', ['Manage Your Air ID', 'Air Store Account', 'iCloud for Air']],
    ['Air for Business', ['Air for Business', 'Atmosphere Pro', 'Bulk Refills']],
    ['About Air', ['Newsroom', 'Leadership', 'Career Opportunities', 'Investors', 'Ethics & Compliance']],
  ];
  const colHtml = cols
    .map(
      ([h, ls]) =>
        `<div><h4>${h}</h4><ul>${ls.map((l) => `<li><a href="#">${l}</a></li>`).join('')}</ul></div>`
    )
    .join('');

  const foot = document.createElement('footer');
  foot.className = 'afoot';
  foot.innerHTML = `
    <div class="afoot__in">
      <div class="afoot__note">
        <p>1. Air is a parody. It is not affiliated with, endorsed by, or sponsored by Apple Inc. “Air,” the breathable kind, is available wherever you are, free of charge, and always has been.</p>
        <p>2. Oxygen levels may vary by altitude. Air sold separately is a joke. Do not attempt to purchase the atmosphere.</p>
        <p>Features are subject to change. Breathing is recommended for most humans. Consult lungs before use.</p>
      </div>
      <div class="afoot__cols">${colHtml}</div>
      <div class="afoot__bar">
        <span>Copyright © 2026 Air Parody Co. All rights reserved. Not Apple. Really.</span>
        <span><a href="#">Privacy Policy</a> &nbsp;|&nbsp; <a href="#">Terms of Use</a> &nbsp;|&nbsp; <a href="#">Legal</a> &nbsp;|&nbsp; <a href="/">Air</a> &nbsp;|&nbsp; United States</span>
      </div>
    </div>`;

  const footRoot = document.getElementById('afoot-root');
  if (footRoot) footRoot.replaceWith(foot);
  else document.body.appendChild(foot);
})();
