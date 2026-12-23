/* Excel Media Recruiting site script: mobile menu, booking modal, Driver DNA ad audit */
(() => {
  const BOOKING_URL = 'https://api.leadconnectorhq.com/widget/booking/VvcJKT1nr8szLIpp0NPc';

  // Mobile menu
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('mobileMenu');
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open;
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  }
  if (toggle && menu) {
    toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); } });
    window.addEventListener('resize', () => { if (window.innerWidth > 1000 && !menu.hidden) setMenu(false); });
  }

  // Booking modal
  const dialog = document.getElementById('bookingDialog');
  const frame = document.getElementById('bookingFrame');
  if (dialog && dialog.showModal) {
    document.addEventListener('click', (e) => {
      const a = e.target.closest && e.target.closest('.booking-link');
      if (!a) return;
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const url = a.getAttribute('href') || BOOKING_URL;
      if (frame && !frame.src) frame.src = url;
      dialog.showModal();
    });
    dialog.querySelector('.close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  }

  // Driver DNA ad audit
  const form = document.getElementById('auditForm');
  const audit = document.getElementById('ad-audit');
  if (form && audit) {
    const boxes = Array.from(form.querySelectorAll('input[type="checkbox"]'));
    const num = document.getElementById('scoreNum');
    const ring = document.getElementById('scoreRing');
    const msg = document.getElementById('scoreMsg');
    const cta = document.getElementById('auditCta');
    const update = () => {
      const score = boxes.filter((b) => b.checked).length;
      num.textContent = String(score);
      ring.style.setProperty('--p', String(Math.round((score / 7) * 100)));
      if (score === 0) {
        audit.dataset.state = 'none';
        msg.textContent = 'Start checking the boxes your ad covers.';
        cta.hidden = true;
      } else if (score < 5) {
        audit.dataset.state = 'low';
        msg.textContent = 'You checked ' + score + ' of 7. Fewer than 5: your ad is likely underperforming.';
        cta.hidden = false;
      } else {
        audit.dataset.state = 'good';
        msg.textContent = score === 7
          ? 'You checked 7 of 7. Your ad covers every Driver DNA pillar. Keep the same message consistent in follow-up.'
          : 'You checked ' + score + ' of 7. Solid coverage. Tightening the remaining pillars can lift conversions further.';
        cta.hidden = false;
      }
    };
    form.addEventListener('change', update);
    form.addEventListener('submit', (e) => e.preventDefault());
    update();
  }

  const y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
})();
