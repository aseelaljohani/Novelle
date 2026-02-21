/**
 * Photographer Portfolio Template - Main JavaScript
 * Handles config injection, animations, navigation, and interactivity
 */

(function () {
  'use strict';

  // --- Inject content from CONFIG (if available) ---
  function injectConfig() {
    if (typeof CONFIG === 'undefined') return;

    const config = CONFIG;

    // Hero
    if (config.hero) {
      const heroHeadline = document.querySelector('[data-config="hero.headline"]');
      if (heroHeadline) heroHeadline.textContent = config.hero.headline;
      const heroName = document.querySelector('[data-config="hero.name"]');
      if (heroName) heroName.textContent = config.hero.name;
      const heroTagline = document.querySelector('[data-config="hero.tagline"]');
      if (heroTagline) heroTagline.textContent = config.hero.tagline;
      const heroCta = document.querySelector('[data-config="hero.ctaText"]');
      if (heroCta) heroCta.textContent = config.hero.ctaText;
      if (config.hero.ctaHref && heroCta) heroCta.href = config.hero.ctaHref;
    }

    // About
    if (config.about) {
      const aboutImg = document.querySelector('[data-config="about.image"]');
      if (aboutImg && config.about.image) {
        aboutImg.src = config.about.image;
        if (config.about.imageAlt) aboutImg.alt = config.about.imageAlt;
      }
      const aboutBio = document.querySelector('[data-config="about.bio"]');
      if (aboutBio && config.about.bio) aboutBio.textContent = config.about.bio;
      const aboutQuote = document.querySelector('[data-config="about.highlightText"]');
      if (aboutQuote && config.about.highlightText) aboutQuote.textContent = config.about.highlightText;
    }

    // Nav logo (initials)
    if (config.hero && config.hero.name) {
      const navLogo = document.querySelector('.nav-logo');
      if (navLogo) {
        const initials = config.hero.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
        navLogo.textContent = initials;
      }
    }

    // Contact
    if (config.contact) {
      const contactTagline = document.querySelector('[data-config="contact.tagline"]');
      if (contactTagline && config.contact.tagline) contactTagline.textContent = config.contact.tagline;
      const contactEmail = document.querySelector('[data-config="contact.email"]');
      if (contactEmail && config.contact.email) {
        contactEmail.textContent = config.contact.email;
        contactEmail.href = 'mailto:' + config.contact.email;
      }
      const socialContainer = document.querySelector('[data-config="contact.socialLinks"]');
      if (socialContainer && config.contact.socialLinks && config.contact.socialLinks.length) {
        socialContainer.innerHTML = config.contact.socialLinks
          .map(function (s) {
            return '<a href="' + s.url + '" target="_blank" rel="noopener noreferrer" aria-label="' + s.platform + '">' + s.platform + '</a>';
          })
          .join('');
      }
    }

    // Footer name
    const footerName = document.getElementById('footer-name');
    if (footerName && config.hero && config.hero.name) footerName.textContent = config.hero.name;

    // Meta
    if (config.meta) {
      if (config.meta.title) document.title = config.meta.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && config.meta.description) metaDesc.content = config.meta.description;
    }
  }

  // --- Mobile navigation ---
  function initMobileNav() {
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.querySelector('.nav-menu');

    if (!toggle || !menu) return;

    toggle.addEventListener('click', function () {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !expanded);
      menu.classList.toggle('open');
      document.body.style.overflow = expanded ? '' : 'hidden';
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.setAttribute('aria-expanded', 'false');
        menu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Header scroll state (light/dark on hero) ---
  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    const hero = document.querySelector('.hero');

    if (!header || !hero) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          header.classList.toggle('hero-visible', entry.isIntersecting);
        });
      },
      { threshold: 0.5, rootMargin: '0px' }
    );

    observer.observe(hero);
  }

  // --- Portfolio filter ---
  function initPortfolioFilter() {
    const filters = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.portfolio-item');

    if (!filters.length || !items.length) return;

    filters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.dataset.filter;
        filters.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        items.forEach(function (item) {
          const category = item.dataset.category;
          const match = filter === 'all' || category === filter;
          item.classList.toggle('hidden', !match);
        });
      });
    });
  }

  // --- Scroll-triggered animations ---
  function initScrollAnimations() {
    const sections = document.querySelectorAll('.about, .portfolio, .services, .contact');
    const portfolioGrid = document.querySelector('.portfolio-grid');
    const servicesGrid = document.querySelector('.services-grid');

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    sections.forEach(function (section) {
      section.classList.add('animate-on-scroll');
      observer.observe(section);
    });

    if (portfolioGrid) {
      portfolioGrid.classList.add('stagger-children');
      observer.observe(portfolioGrid);
    }
    if (servicesGrid) {
      servicesGrid.classList.add('stagger-children');
      observer.observe(servicesGrid);
    }
  }

  // --- Smooth scroll for anchor links ---
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // --- Contact form (Netlify Forms compatible) ---
  function initContactForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;

      // Netlify Forms: submit via fetch
      const formData = new FormData(form);
      if (form.hasAttribute('data-netlify')) {
        formData.append('form-name', 'contact');
      }

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString()
      })
        .then(function () {
          btn.textContent = 'Message Sent!';
          form.reset();
        })
        .catch(function () {
          btn.textContent = 'Try Again';
        })
        .finally(function () {
          setTimeout(function () {
            btn.textContent = originalText;
            btn.disabled = false;
          }, 2500);
        });
    });
  }

  // --- Footer year ---
  function setFooterYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  // --- Initialize ---
  function init() {
    injectConfig();
    initMobileNav();
    initHeaderScroll();
    initPortfolioFilter();
    initScrollAnimations();
    initSmoothScroll();
    initContactForm();
    setFooterYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
