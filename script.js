/* =============================================================
   MUHAMMAD NOMAN — PERSONAL PORTFOLIO
   -------------------------------------------------------------
   Plain vanilla JavaScript (classic IIFE, no modules) so the
   site works when opened directly from disk via file://.
   Features: preloader, theme toggle, mobile nav, typing effect,
   scroll reveal, animated skill bars, active links, back-to-top
   and client-side contact form validation.
   ============================================================= */

(function () {
  'use strict';

  /* ---------- Small helpers ---------- */
  const $ = (selector, context) => (context || document).querySelector(selector);
  const $$ = (selector, context) => Array.from((context || document).querySelectorAll(selector));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // localStorage can be blocked on file:// — always guard it.
  function getStored(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function setStored(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
  }

  /* ---------- 01. Preloader ---------- */
  function initPreloader() {
    let hidden = false;
    function hide() {
      if (hidden) return;
      hidden = true;
      // Small delay so the animation is visible instead of flashing.
      window.setTimeout(function () { document.body.classList.add('is-loaded'); }, 400);
    }
    if (document.readyState === 'complete') {
      hide();
    } else {
      window.addEventListener('load', hide);
    }
    // Safety net: never let the preloader trap the page.
    window.setTimeout(hide, 3000);
  }

  /* ---------- 02. Theme toggle (dark by default) ---------- */
  function initTheme() {
    const root = document.documentElement;
    const button = $('#themeToggle');
    const stored = getStored('mn-theme');
    root.setAttribute('data-theme', stored === 'light' ? 'light' : 'dark');

    function syncLabel() {
      if (!button) return;
      const isDark = root.getAttribute('data-theme') === 'dark';
      const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
    }
    syncLabel();

    if (button) {
      button.addEventListener('click', function () {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        setStored('mn-theme', next);
        syncLabel();
      });
    }
  }

  /* ---------- 03. Header shadow + mobile hamburger menu ---------- */
  function initNavigation() {
    const header = $('#siteHeader');
    const toggle = $('#navToggle');
    const menu = $('#navMenu');

    function onScroll() {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 10);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (!toggle || !menu) return;

    function closeMenu() {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation menu');
    }

    toggle.addEventListener('click', function () {
      const willOpen = !menu.classList.contains('is-open');
      menu.classList.toggle('is-open', willOpen);
      toggle.setAttribute('aria-expanded', String(willOpen));
      toggle.setAttribute('aria-label', willOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    // Close after choosing a link.
    $$('.nav-link', menu).forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    // Close when clicking outside the navigation area.
    document.addEventListener('click', function (event) {
      if (!menu.classList.contains('is-open')) return;
      if (!menu.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    });

    // Close on Escape and when returning to desktop width.
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeMenu();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  /* ---------- 04. Hero typing animation ---------- */
  function initTyping() {
    const target = $('#typedText');
    if (!target) return;

    const roles = ['AI Developer', 'Front-end Developer', 'Agentic AI Developer'];

    // Respect reduced motion: keep the first role visible and static.
    if (reducedMotion) {
      target.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const role = roles[roleIndex];
      if (!deleting) {
        charIndex++;
        target.textContent = role.slice(0, charIndex);
        if (charIndex === role.length) {
          deleting = true;
          window.setTimeout(tick, 2500); // pause on the completed word
          return;
        }
        window.setTimeout(tick, 120);
      } else {
        charIndex--;
        target.textContent = role.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          window.setTimeout(tick, 500);
          return;
        }
        window.setTimeout(tick, 65);
      }
    }
    target.textContent = '';
    window.setTimeout(tick, 800);
  }

  /* ---------- 05. Scroll-reveal for content ---------- */
  function initReveal() {
    const items = $$('.reveal');
    if (!items.length) return;

    if (reducedMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- 06. Animated skill bars ---------- */
  function initSkillBars() {
    const section = $('#skills');
    const fills = $$('.skill-fill');
    if (!section || !fills.length) return;

    function fill() {
      fills.forEach(function (bar) {
        const level = Math.min(100, Math.max(0, Number(bar.dataset.level) || 0));
        bar.style.width = level + '%';
        const track = bar.parentElement;
        if (track && track.setAttribute) track.setAttribute('aria-valuenow', String(level));
      });
    }

    if (reducedMotion || !('IntersectionObserver' in window)) {
      fill();
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Tiny delay lets the section reveal begin first.
          window.setTimeout(fill, 350);
          observer.disconnect();
        }
      });
    }, { threshold: 0.25 });
    observer.observe(section);
  }

  /* ---------- 07. Highlight the nav link for the visible section ---------- */
  function initActiveLinks() {
    const links = $$('.nav-link');
    const sections = $$('main section[id]');
    if (!links.length || !sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

    sections.forEach(function (section) { observer.observe(section); });
  }

  /* ---------- 08. Back-to-top button ---------- */
  function initBackToTop() {
    const button = $('#backToTop');
    if (!button) return;

    function toggle() {
      button.classList.toggle('is-visible', window.scrollY > 400);
    }
    toggle();
    window.addEventListener('scroll', toggle, { passive: true });

    button.addEventListener('click', function (event) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- 09. Contact form validation ---------- */
  function initForm() {
    const form = $('#contactForm');
    if (!form) return;

    const status = $('#formStatus');
    const fields = [$('#name'), $('#email'), $('#message')].filter(Boolean);
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function errorFor(field) {
      const value = field.value.trim();
      if (field.id === 'name') {
        if (!value) return 'Please enter your name.';
        if (value.length < 2) return 'Name must be at least 2 characters.';
      }
      if (field.id === 'email') {
        if (!value) return 'Please enter your email address.';
        if (!emailPattern.test(value)) return 'Please enter a valid email address.';
      }
      if (field.id === 'message') {
        if (!value) return 'Please enter a message.';
        if (value.length < 10) return 'Message must be at least 10 characters.';
      }
      return '';
    }

    function showError(field, message) {
      const errorEl = $('#' + field.id + 'Error');
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
      if (errorEl) errorEl.textContent = message;
    }

    // Clear an error as soon as the user starts correcting the field.
    fields.forEach(function (field) {
      field.addEventListener('input', function () {
        if (field.getAttribute('aria-invalid') === 'true') showError(field, '');
        if (status) { status.textContent = ''; status.className = 'form-status'; }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      let firstInvalid = null;

      fields.forEach(function (field) {
        const message = errorFor(field);
        showError(field, message);
        if (message && !firstInvalid) firstInvalid = field;
      });

      if (!status) return;

      if (firstInvalid) {
        status.textContent = 'Please fix the highlighted fields before sending.';
        status.className = 'form-status is-error';
        firstInvalid.focus();
        return;
      }

      const name = $('#name').value.trim();
      status.textContent = 'Thanks, ' + name + '! Your message is valid. Connect this form to a backend or email service to deliver it.';
      status.className = 'form-status is-success';
      form.reset();
      fields.forEach(function (field) { showError(field, ''); });
    });
  }

  /* ---------- 10. Current year in footer ---------- */
  function initYear() {
    const year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* ---------- Boot sequence ---------- */
  function boot() {
    initPreloader();
    initTheme();
    initNavigation();
    initTyping();
    initReveal();
    initSkillBars();
    initActiveLinks();
    initBackToTop();
    initForm();
    initYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
