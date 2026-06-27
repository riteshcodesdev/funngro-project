/**
 * Funngro Revamp – Main JavaScript
 * Handles: Navbar, Animations, Counter, Form, Mobile Menu, Scroll
 */

'use strict';

/* =============================================
   1. DOM READY
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initCounters();
  initScrollTop();
  initContactForm();
  initProjectCards();
  initSmoothScroll();
});

/* =============================================
   2. NAVBAR — scroll detection
   ============================================= */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run on init

  // Active link highlight based on scroll
  highlightActiveSection();
  window.addEventListener('scroll', highlightActiveSection, { passive: true });
}

function highlightActiveSection() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  let currentId = '';

  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 120 && rect.bottom >= 120) {
      currentId = section.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === `#${currentId}`) {
      link.classList.add('active');
    }
  });
}

/* =============================================
   3. MOBILE MENU
   ============================================= */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    const isOpen = mobileNav.classList.contains('open');
    mobileNav.classList.toggle('open', !isOpen);
    hamburger.classList.toggle('open', !isOpen);
    hamburger.setAttribute('aria-expanded', (!isOpen).toString());
    document.body.style.overflow = isOpen ? '' : 'hidden';
  });

  // Close on link click
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
      mobileNav.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

/* =============================================
   4. SCROLL REVEAL ANIMATIONS
   ============================================= */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger delay for sibling elements
          const el = entry.target;
          const delay = parseFloat(el.style.transitionDelay) || 0;
          setTimeout(() => {
            el.classList.add('visible');
          }, delay * 1000);
          observer.unobserve(el);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  elements.forEach(el => observer.observe(el));
}

/* =============================================
   5. COUNTER ANIMATIONS
   ============================================= */
function initCounters() {
  // Hero stat counters (index.html)
  const counterConfigs = [
    { id: 'stat-teens',     target: 1000, suffix: '+',   prefix: '',  duration: 2000 },
    { id: 'stat-companies', target: 500,  suffix: '+',   prefix: '',  duration: 1600 },
    { id: 'stat-projects',  target: 10,   suffix: 'K+',  prefix: '',  duration: 1800 },
  ];

  counterConfigs.forEach(config => {
    const el = document.getElementById(config.id);
    if (!el) return;

    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        animateCounter(el, config.target, config.suffix, config.prefix, config.duration);
        observer.unobserve(el);
      }
    }, { threshold: 0.5 });

    observer.observe(el);
  });

  // Stat section counters
  animateStatSections();
}

function animateCounter(el, target, suffix, prefix, duration) {
  let start = 0;
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = prefix + Math.floor(start).toLocaleString('en-IN') + suffix;
  }, 16);
}

function animateStatSections() {
  const statItems = document.querySelectorAll('.stat-item h2');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.textContent.trim();

        // Parse: "1,000+", "500+", "10K+", "98%"
        const match = text.match(/^([\d,]+)(K?)([+%]?)$/);
        if (!match) return;

        let raw = parseInt(match[1].replace(/,/g, ''));
        const isK = match[2] === 'K';
        const suffix = match[3];

        const target = isK ? raw : raw;
        const displaySuffix = isK ? 'K+' : suffix;

        animateCounterFormatted(el, target, displaySuffix, isK, 2000);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statItems.forEach(el => observer.observe(el));
}

function animateCounterFormatted(el, target, suffix, isK, duration) {
  let start = 0;
  const increment = target / (duration / 16);

  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    const val = Math.floor(start);
    if (isK) {
      el.textContent = val + 'K+';
    } else {
      el.textContent = val.toLocaleString('en-IN') + suffix;
    }
  }, 16);
}

/* =============================================
   6. SCROLL TO TOP BUTTON
   ============================================= */
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* =============================================
   7. CONTACT FORM
   ============================================= */
function initContactForm() {
  const form = document.getElementById('companyContactForm');
  if (!form) return;

  const inputs = form.querySelectorAll('input, textarea, select');
  const successMsg = document.getElementById('formSuccess');

  // Live validation
  inputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) validateField(input);
    });
  });

  // Submit handler
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    let isValid = true;
    inputs.forEach(input => {
      if (!validateField(input)) isValid = false;
    });

    if (!isValid) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    // Loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    // Simulate async submission
    await new Promise(resolve => setTimeout(resolve, 1800));

    // Success
    submitBtn.innerHTML = '<i class="fas fa-check"></i> Sent Successfully!';
    submitBtn.style.background = 'linear-gradient(135deg, #4CAF50, #2E7D32)';

    if (successMsg) {
      successMsg.classList.add('show');
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    form.reset();
    inputs.forEach(input => {
      input.classList.remove('error', 'success');
      const errorEl = form.querySelector(`[data-for="${input.id}"]`);
      if (errorEl) errorEl.remove();
    });

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      submitBtn.style.background = '';
      if (successMsg) successMsg.classList.remove('show');
    }, 5000);
  });
}

function validateField(input) {
  const value = input.value.trim();
  let isValid = true;
  let message = '';

  // Remove old error
  const oldError = input.parentNode.querySelector('.field-error');
  if (oldError) oldError.remove();

  if (input.hasAttribute('required') && !value) {
    isValid = false;
    message = 'This field is required.';
  } else if (input.type === 'email' && value) {
    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailReg.test(value)) {
      isValid = false;
      message = 'Please enter a valid email address.';
    }
  }

  input.classList.toggle('error', !isValid);
  input.classList.toggle('success', isValid && !!value);

  if (!isValid) {
    const errEl = document.createElement('span');
    errEl.className = 'field-error';
    errEl.setAttribute('role', 'alert');
    errEl.style.cssText = 'font-size: 0.75rem; color: #EF5350; margin-top: 4px; display: block;';
    errEl.textContent = message;
    input.parentNode.appendChild(errEl);
  }

  return isValid;
}

// Add success/error border styles dynamically
(function injectFormStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .form-group input.success,
    .form-group textarea.success,
    .form-group select.success {
      border-color: var(--primary-green) !important;
    }
    .form-group input.error,
    .form-group textarea.error,
    .form-group select.error {
      border-color: #EF5350 !important;
      box-shadow: 0 0 0 3px rgba(239, 83, 80, 0.1) !important;
    }
  `;
  document.head.appendChild(style);
})();

/* =============================================
   8. PROJECT CARD HOVER INTERACTIONS
   ============================================= */
function initProjectCards() {
  const cards = document.querySelectorAll('.project-card, .why-card, .feature-card');

  cards.forEach(card => {
    card.addEventListener('mouseenter', function () {
      this.style.willChange = 'transform, box-shadow';
    });
    card.addEventListener('mouseleave', function () {
      this.style.willChange = '';
    });
  });
}

/* =============================================
   9. SMOOTH SCROLL FOR ANCHOR LINKS
   ============================================= */
function initSmoothScroll() {
  const NAVBAR_HEIGHT = 80;

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const offsetTop = target.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    });
  });
}

/* =============================================
   10. FLOATING BADGE ENTRANCE ANIMATION
   ============================================= */
(function initFloatingBadges() {
  window.addEventListener('load', () => {
    const badges = document.querySelectorAll('.float-badge');
    badges.forEach((badge, i) => {
      badge.style.opacity = '0';
      badge.style.transform = 'translateY(10px)';
      setTimeout(() => {
        badge.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        badge.style.opacity = '1';
        badge.style.transform = 'translateY(0)';
      }, 1000 + i * 400);
    });
  });
})();

/* =============================================
   11. DASHBOARD ANIMATED PROGRESS BARS (Company Page)
   ============================================= */
(function initProgressBars() {
  const progressItems = document.querySelectorAll('.dash-metric h3');
  if (!progressItems.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-pop');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  progressItems.forEach(el => observer.observe(el));

  // Pop animation style
  const style = document.createElement('style');
  style.textContent = `
    .dash-metric h3 {
      transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .dash-metric h3.animate-pop {
      animation: pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    @keyframes pop {
      0% { transform: scale(0.5); opacity: 0; }
      100% { transform: scale(1); opacity: 1; }
    }
  `;
  document.head.appendChild(style);
})();

/* =============================================
   12. TYPING EFFECT (Hero heading – optional enhancement)
   ============================================= */
(function initTypingEffect() {
  const highlights = document.querySelectorAll('.hero-title .highlight');
  if (!highlights.length) return;

  highlights.forEach(el => {
    el.style.borderRight = '2px solid var(--primary-green)';
    el.style.paddingRight = '2px';

    setTimeout(() => {
      el.style.borderRight = 'none';
    }, 3500);
  });
})();

/* =============================================
   13. TOOLTIP ENHANCEMENT FOR PROJECT CARDS
   ============================================= */
(function initTooltips() {
  const projectEarns = document.querySelectorAll('.illu-project-earn');

  projectEarns.forEach(el => {
    el.title = 'Estimated earning for this project';
    el.style.cursor = 'help';
  });
})();

/* =============================================
   14. KEYBOARD NAVIGATION SUPPORT
   ============================================= */
document.addEventListener('keydown', (e) => {
  // Close mobile menu on Escape
  if (e.key === 'Escape') {
    const mobileNav = document.getElementById('mobileNav');
    const hamburger = document.getElementById('hamburger');
    if (mobileNav && mobileNav.classList.contains('open')) {
      mobileNav.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      hamburger.focus();
    }
  }
});

/* =============================================
   15. PERFORMANCE: Lazy loading images
   ============================================= */
(function lazyLoadImages() {
  if ('loading' in HTMLImageElement.prototype) return;

  const images = document.querySelectorAll('img[loading="lazy"]');
  if (!images.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }
        observer.unobserve(img);
      }
    });
  });

  images.forEach(img => observer.observe(img));
})();

/* =============================================
   16. PAGE LOAD ANIMATION
   ============================================= */
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});

console.log('%c🚀 Funngro Platform Loaded', 'color: #00C853; font-size: 14px; font-weight: bold;');
console.log('%cBuilt with ❤️ for teen entrepreneurs', 'color: #64B5F6; font-size: 12px;');
