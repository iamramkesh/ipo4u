// ipo4u.com — main.js

const PAGES = [
  { href: 'index.html',              label: 'Home',        icon: '🏠' },
  { href: 'analyser.html',           label: 'AI Analyser', icon: '🤖' },
  { href: 'gmp-tracker.html',        label: 'GMP Tracker', icon: '📊' },
  { href: 'ipo-calendar.html',       label: 'IPO Calendar',icon: '📅' },
  { href: 'calculator.html',         label: 'Calculator',  icon: '🧮' },
  { href: 'subscription-status.html',label: 'Subscriptions',icon:'📈' },
  { href: 'blog.html',               label: 'Learn',       icon: '📰' },
];

const TOOL_PAGES = [
  { href: 'analyser.html',           label: 'AI IPO Analyser' },
  { href: 'gmp-tracker.html',        label: 'GMP Tracker' },
  { href: 'ipo-calendar.html',       label: 'IPO Calendar' },
  { href: 'calculator.html',         label: 'Return Calculator' },
  { href: 'should-i-apply.html',     label: 'Should I Apply?' },
  { href: 'drhp-summariser.html',    label: 'DRHP Summariser' },
  { href: 'subscription-status.html',label: 'Subscription Status' },
];

const COMPANY_PAGES = [
  { href: 'about.html',          label: 'About Us' },
  { href: 'contact.html',        label: 'Contact' },
  { href: 'privacy-policy.html', label: 'Privacy Policy' },
  { href: 'terms.html',          label: 'Terms of Service' },
  { href: 'disclaimer.html',     label: 'Disclaimer' },
];

const ARTICLE_PAGES = [
  { href: 'reliance-jio-ipo.html', label: 'Reliance Jio IPO' },
  { href: 'zepto-ipo.html',        label: 'Zepto IPO' },
  { href: 'phonepe-ipo.html',      label: 'PhonePe IPO' },
];

// ── Detect current page ──────────────────────────────────────────────
function currentPage() {
  const path = location.pathname.split('/').pop() || 'index.html';
  return path || 'index.html';
}

// ── Render SEBI bar ──────────────────────────────────────────────────
function renderSEBI() {
  return `<div class="sebi-bar" role="alert">
    <strong>⚠ Disclaimer:</strong> ipo4u.com is <strong>NOT SEBI registered</strong>. All content is for educational purposes only and does not constitute financial advice. <a href="disclaimer.html" style="color:var(--gold-l);text-decoration:underline">Read full disclaimer →</a>
  </div>`;
}

// ── Render Navbar ────────────────────────────────────────────────────
function renderNav(active) {
  const cp = active || currentPage();
  const links = PAGES.map(p => {
    const isActive = p.href === cp ? 'active' : '';
    return `<li><a href="${p.href}" class="${isActive}">${p.label}</a></li>`;
  }).join('');

  const mobileLinks = PAGES.map(p => {
    const isActive = p.href === cp ? 'active' : '';
    return `<li><a href="${p.href}" class="${isActive}">${p.icon} ${p.label}</a></li>`;
  }).join('');

  return `
${renderSEBI()}
<div class="gold-bar-top"></div>
<nav class="navbar" role="navigation" aria-label="Main navigation">
  <div class="container">
    <div class="navbar__inner">
      <a href="index.html" class="navbar__logo" aria-label="ipo4u home">
        <span class="navbar__logo-main">ipo4u</span>
        <span class="navbar__logo-dot">.</span>
        <span class="navbar__logo-com">com</span>
      </a>
      <ul class="navbar__links" role="list">${links}</ul>
      <div class="navbar__right">
        <a href="analyser.html" class="btn-nav">⚡ Free Analysis</a>
        <button class="navbar__hamburger" id="hamburger" aria-label="Toggle menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </div>
  <div class="navbar__mobile" id="mobileMenu" role="dialog" aria-label="Mobile menu">
    <div class="mobile-section-label">Navigation</div>
    <ul class="navbar__mobile-links">${mobileLinks}</ul>
    <div class="mobile-section-label">IPO Articles</div>
    <ul class="navbar__mobile-links">
      ${ARTICLE_PAGES.map(p=>`<li><a href="${p.href}">📄 ${p.label}</a></li>`).join('')}
    </ul>
    <div class="mobile-section-label">Company</div>
    <ul class="navbar__mobile-links">
      ${COMPANY_PAGES.map(p=>`<li><a href="${p.href}">${p.label}</a></li>`).join('')}
    </ul>
    <a href="analyser.html" class="navbar__mobile-cta">⚡ Try Free AI Analyser</a>
    <div class="disclaimer-box" style="margin-top:16px;font-size:11px">
      ⚠ Not SEBI registered · Educational use only · <a href="disclaimer.html">Disclaimer</a>
    </div>
  </div>
</nav>`;
}

// ── Render Footer ────────────────────────────────────────────────────
function renderFooter() {
  const year = new Date().getFullYear();
  const toolLinks = TOOL_PAGES.map(p=>`<li><a href="${p.href}">${p.label}</a></li>`).join('');
  const articleLinks = ARTICLE_PAGES.map(p=>`<li><a href="${p.href}">${p.label}</a></li>`).join('');
  const companyLinks = COMPANY_PAGES.map(p=>`<li><a href="${p.href}">${p.label}</a></li>`).join('');

  return `
<footer class="footer" role="contentinfo">
  <div class="container">
    <div class="footer-grid">
      <div>
        <div class="footer-logo">ipo4u.com</div>
        <p class="footer-desc">India's most trusted AI-powered IPO intelligence platform. Free tools, real-time GMP data, and expert analysis for retail investors across India and globally.</p>
        <p style="font-size:12px;color:var(--muted);margin-bottom:8px">📧 contact@ipo4u.com</p>
        <a href="https://t.me/ipo4u" target="_blank" rel="noopener" style="font-size:12px;color:var(--gold)">📱 Telegram: @ipo4u</a>
        <div class="disclaimer-box" style="margin-top:16px;font-size:11px">
          ⚠ <strong>Not SEBI Registered.</strong> All content is for educational and informational purposes only. Not financial advice.
        </div>
      </div>
      <div>
        <div class="footer-heading">Tools</div>
        <ul class="footer-links">${toolLinks}</ul>
      </div>
      <div>
        <div class="footer-heading">IPO Guides</div>
        <ul class="footer-links">${articleLinks}
          <li><a href="blog.html">All Articles →</a></li>
        </ul>
      </div>
      <div>
        <div class="footer-heading">Company</div>
        <ul class="footer-links">${companyLinks}</ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p class="footer-copy">© ${year} ipo4u.com · All rights reserved</p>
      <p class="footer-disclaimer-text">⚠ Not registered with SEBI. Content is for informational purposes only. Investing in IPOs involves significant risk. Always consult a SEBI-registered advisor before investing.</p>
    </div>
  </div>
</footer>
<div class="gold-bar-thin"></div>`;
}

// ── Mobile nav toggle ────────────────────────────────────────────────
function initNav() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!btn.contains(e.target) && !menu.contains(e.target) && menu.classList.contains('open')) {
      menu.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

// ── FAQ accordion ────────────────────────────────────────────────────
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
      // Open clicked if it was closed
      if (!isOpen) item.classList.add('open');
    });
  });
}

// ── Smooth scroll anchors ────────────────────────────────────────────
function initScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ── Init all ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initFAQ();
  initScroll();
});

// ── Ad slot helper ───────────────────────────────────────────────────
function adSlot(size = 'banner') {
  const labels = { banner: '728×90', rect: '300×250', leader: '728×90' };
  const classes = { banner: 'ad-slot ad-banner', rect: 'ad-slot ad-rect', leader: 'ad-slot ad-leader' };
  return `<div class="${classes[size]||'ad-slot ad-banner'}" aria-label="Advertisement">Advertisement · ${labels[size]||'728×90'}</div>`;
}
