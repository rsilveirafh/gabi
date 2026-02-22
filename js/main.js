/* ══════════════════════════════════════════════════════
   MAIN.JS — Gabi Portfolio
   ══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  initRevealAnimations();
  initTabs();
  initMobileMenu();
  initHeaderScroll();
  initSmoothScroll();
});


/* ── Reveal Animations (IntersectionObserver) ── */

function initRevealAnimations() {
  const reveals = document.querySelectorAll('.reveal');

  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach((el) => observer.observe(el));
}


/* ── Portfolio Tabs ── */

function initTabs() {
  const tabButtons = document.querySelectorAll('.tabs__btn');
  const tabContents = document.querySelectorAll('.tab-content');

  if (!tabButtons.length) return;

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;

      // Update buttons
      tabButtons.forEach((b) => b.classList.remove('tabs__btn--active'));
      btn.classList.add('tabs__btn--active');

      // Update content
      tabContents.forEach((content) => {
        content.classList.remove('tab-content--active');
        if (content.dataset.tabContent === targetTab) {
          content.classList.add('tab-content--active');
        }
      });
    });
  });
}


/* ── Mobile Menu ── */

function initMobileMenu() {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('nav__toggle--active');
    menu.classList.toggle('nav__menu--open');
    document.body.style.overflow = menu.classList.contains('nav__menu--open') ? 'hidden' : '';
  });

  // Close menu when clicking a link
  menu.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', () => {
      toggle.classList.remove('nav__toggle--active');
      menu.classList.remove('nav__menu--open');
      document.body.style.overflow = '';
    });
  });
}


/* ── Header Scroll Effect ── */

function initHeaderScroll() {
  const header = document.getElementById('header');

  if (!header) return;

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 50) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }

    lastScroll = currentScroll;
  }, { passive: true });
}


/* ── Smooth Scroll for anchor links ── */

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}
