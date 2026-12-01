// Shared script for every free draft site.
(() => {
  // Phones get a real text message. Computers (and iPads, which report a Mac) get a QR code to scan instead.
  const isPhone = /Android|iPhone|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mobi/i.test(navigator.userAgent));
  const qr = document.querySelector('.qr');
  document.querySelectorAll('.js-sms').forEach((a) => {
    a.addEventListener('click', (e) => {
      if (isPhone || !qr) return;
      e.preventDefault();
      const box = qr.querySelector('.qr__code');
      if (window.qrcode && !box.dataset.done) {
        const q = window.qrcode(0, 'M');
        q.addData(`SMSTO:${a.dataset.phone}:${a.dataset.body || ''}`);
        q.make();
        box.innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
        box.dataset.done = '1';
      }
      qr.hidden = false;
    });
  });
  if (qr) {
    qr.addEventListener('click', (e) => { if (e.target === qr || e.target.closest('.qr__x')) qr.hidden = true; });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') qr.hidden = true; });
  }

  // Services page tabs (also opens the tab named in the link, e.g. services.html#drain-cleaning).
  const tabs = [...document.querySelectorAll('.stabs [role="tab"]')];
  const show = (id) => {
    tabs.forEach((t) => {
      const on = t.getAttribute('aria-controls') === id;
      t.setAttribute('aria-selected', on);
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  };
  tabs.forEach((t) => t.addEventListener('click', () => { show(t.getAttribute('aria-controls')); history.replaceState(null, '', `#${t.getAttribute('aria-controls')}`); }));
  const want = location.hash.slice(1);
  if (want && tabs.some((t) => t.getAttribute('aria-controls') === want)) show(want);
})();
