(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


  /* ----------------------------------------------------------
     Contact form — set FormSubmit _next redirect to current origin
     so it goes to our own thanks.html instead of formsubmit.co
     ---------------------------------------------------------- */
  const nextInput = document.querySelector('.contact-form input[name="_next"]');
  if (nextInput && window.location.origin && window.location.origin !== 'null') {
    nextInput.value = window.location.origin + '/thanks.html';
  }


  /* ----------------------------------------------------------
     Fade-in on scroll
     ---------------------------------------------------------- */
  const fadeEls = document.querySelectorAll('.fade-in');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    fadeEls.forEach(el => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    fadeEls.forEach(el => observer.observe(el));
  }


  /* ----------------------------------------------------------
     Mobile nav overlay toggle
     ---------------------------------------------------------- */
  const toggleBtn = document.querySelector('.nav-toggle');
  const overlay = document.getElementById('nav-overlay');
  const overlayLinks = overlay ? overlay.querySelectorAll('a') : [];

  function setMenuOpen(open) {
    if (!toggleBtn || !overlay) return;
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    overlay.setAttribute('aria-hidden', String(!open));
    overlay.classList.toggle('is-open', open);
    document.body.classList.toggle('no-scroll', open);
  }

  if (toggleBtn && overlay) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    overlayLinks.forEach(link => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    });
  }
})();
