/* ============================================================
   DHAWAN ASSOCIATES VALUER — LUXURY EXPERIENCE ENGINE
   ============================================================
   Table of Contents:
   1.  Loader
   2.  Navigation (Mobile Menu, Scroll Effects, Active Link)
   3.  Scroll Progress Indicator
   4.  Mouse Glow Effect (Hardware Accelerated Lerp)
   5.  Magnetic Buttons
   6.  Scroll Reveal Engine
   7.  Animated Counters
   8.  FAQ Accordion
   9.  Testimonial Slider (With Touch & Auto-play)
   10. Marquee Animation
   11. Valuation Calculator (With Digit-Rolling Animation)
   12. Parallax Effects (Optimized requestAnimationFrame)
   13. Smooth Anchor Scrolling
   14. Form Handling
   15. Back to Top
   16. Page Transitions
   17. Analytics & Performance Optimizations
   18. Init
   ============================================================ */

(function () {
  'use strict';

  // Throttling helper for scroll and resize performance optimization
  function throttle(func, wait) {
    let timeout = null;
    let previous = 0;
    return function (...args) {
      const now = Date.now();
      if (!previous) previous = now;
      const remaining = wait - (now - previous);
      if (remaining <= 0 || remaining > wait) {
        if (timeout) {
          clearTimeout(timeout);
          timeout = null;
        }
        previous = now;
        func.apply(this, args);
      } else if (!timeout) {
        timeout = setTimeout(() => {
          previous = Date.now();
          timeout = null;
          func.apply(this, args);
        }, remaining);
      }
    };
  }

  // DOM READY
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    loader();
    navigation();
    scrollProgress();
    mouseGlow();
    magneticButtons();
    scrollReveal();
    counters();
    accordion();
    testimonialSlider();
    marquee();
    calculator();
    parallax();
    smoothScroll();
    formHandler();
    backToTop();
    pageTransition();
    performanceOptimizations();
  }

  // ============================================================
  // 1. LOADER
  // ============================================================
  function loader() {
    const loaderEl = document.querySelector('.loader');
    if (!loaderEl) return;

    const hideLoader = () => {
      if (!loaderEl.classList.contains('hidden')) {
        loaderEl.classList.add('hidden');
        document.body.style.overflow = '';
      }
    };

    window.addEventListener('load', function () {
      setTimeout(hideLoader, 600);
    });

    // Fallback: hide loader after 4s
    setTimeout(hideLoader, 4000);
  }

  // ============================================================
  // 2. NAVIGATION
  // ============================================================
  function navigation() {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileOverlay = document.querySelector('.mobile-menu-overlay');
    const closeBtn = document.querySelector('.mobile-menu-close');
    const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];

    if (!navbar) return;

    // Scroll effect - optimized using throttled check
    const handleScroll = throttle(() => {
      const currentScroll = window.pageYOffset;
      if (currentScroll > 60) {
        document.body.classList.add('has-scrolled');
      } else {
        document.body.classList.remove('has-scrolled');
      }
    }, 16);

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Mobile menu toggle
    function openMenu() {
      if (hamburger) hamburger.classList.add('active');
      if (mobileMenu) mobileMenu.classList.add('open');
      if (mobileOverlay) mobileOverlay.classList.add('show');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      if (hamburger) hamburger.classList.remove('active');
      if (mobileMenu) mobileMenu.classList.remove('open');
      if (mobileOverlay) mobileOverlay.classList.remove('show');
      document.body.style.overflow = '';
    }

    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', function () {
        if (mobileMenu.classList.contains('open')) {
          closeMenu();
        } else {
          openMenu();
        }
      });
    }

    if (mobileOverlay) {
      mobileOverlay.addEventListener('click', closeMenu);
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeMenu);
    }

    mobileLinks.forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    // Active nav link highlighting
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    navLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      if (href === currentPath) {
        link.classList.add('active');
      }
    });
  }

  // ============================================================
  // 3. SCROLL PROGRESS INDICATOR
  // ============================================================
  function scrollProgress() {
    const bar = document.querySelector('.scroll-progress-bar');
    if (!bar) return;

    const handleScroll = throttle(() => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = progress + '%';
    }, 16);

    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  // ============================================================
  // 4. MOUSE GLOW EFFECT (Hardware Accelerated Interpolation)
  // ============================================================
  function mouseGlow() {
    const glow = document.querySelector('.mouse-glow');
    if (!glow) return;

    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;
    let isVisible = false;

    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        glow.classList.add('visible');
      }
    });

    document.addEventListener('mouseleave', function () {
      isVisible = false;
      glow.classList.remove('visible');
    });

    // Smooth interpolation (lerp) animation loop
    function animateGlow() {
      // Butter smooth interpolation
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;
      glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(animateGlow);
    }

    requestAnimationFrame(animateGlow);
  }

  // ============================================================
  // 5. MAGNETIC BUTTONS
  // ============================================================
  function magneticButtons() {
    const magnets = document.querySelectorAll('.magnetic-wrap');

    magnets.forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate3d(${x * 0.25}px, ${y * 0.25}px, 0)`;
      });

      el.addEventListener('mouseleave', function () {
        el.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  // ============================================================
  // 6. SCROLL REVEAL ENGINE
  // ============================================================
  function scrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    if (!revealElements.length) return;

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Trigger once
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  // ============================================================
  // 7. ANIMATED COUNTERS
  // ============================================================
  function counters() {
    const counterEls = document.querySelectorAll('.counter');
    if (!counterEls.length) return;

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target'), 10);
          if (isNaN(target)) return;

          const suffix = el.getAttribute('data-suffix') || '';
          const duration = parseInt(el.getAttribute('data-duration'), 10) || 1600;
          let startTime = null;

          function updateCounter(currentTime) {
            if (!startTime) startTime = currentTime;
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Quintic out easing
            const eased = 1 - Math.pow(1 - progress, 5);
            const current = Math.floor(eased * target);

            el.textContent = current.toLocaleString('en-IN') + suffix;

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              el.textContent = target.toLocaleString('en-IN') + suffix;
            }
          }

          requestAnimationFrame(updateCounter);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.1 });

    counterEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  // ============================================================
  // 8. FAQ ACCORDION
  // ============================================================
  function accordion() {
    const accordionItems = document.querySelectorAll('.accordion-item');

    accordionItems.forEach(function (item) {
      const header = item.querySelector('.accordion-header');
      if (!header) return;

      header.addEventListener('click', function () {
        const isActive = item.classList.contains('active');

        // Close all items in same accordion context
        const parent = item.closest('.accordion');
        if (parent) {
          parent.querySelectorAll('.accordion-item.active').forEach(function (other) {
            if (other !== item) {
              other.classList.remove('active');
            }
          });
        }

        // Toggle current state
        if (isActive) {
          item.classList.remove('active');
        } else {
          item.classList.add('active');
        }
      });
    });
  }

  // ============================================================
  // 9. TESTIMONIAL SLIDER
  // ============================================================
  function testimonialSlider() {
    const slider = document.querySelector('.testimonials-slider');
    if (!slider) return;

    const track = slider.querySelector('.testimonials-track');
    const cards = track ? track.querySelectorAll('.testimonial-card') : [];
    const prevBtn = slider.querySelector('.slider-btn.prev');
    const nextBtn = slider.querySelector('.slider-btn.next');
    const dots = slider.querySelectorAll('.slider-dot');

    if (!cards.length || !track) return;

    let currentIndex = 0;

    function getGap() {
      const style = getComputedStyle(track);
      return parseFloat(style.gap) || 24;
    }

    function getVisibleCount() {
      if (window.innerWidth < 768) return 1;
      if (window.innerWidth < 1024) return 2;
      return 3;
    }

    function getMaxIndex() {
      return Math.max(0, cards.length - getVisibleCount());
    }

    function goTo(index) {
      const max = getMaxIndex();
      currentIndex = Math.max(0, Math.min(index, max));

      const cardW = cards[0].offsetWidth;
      const gap = getGap();
      const offset = currentIndex * (cardW + gap);

      track.style.transform = `translate3d(-${offset}px, 0, 0)`;

      // Update dots
      dots.forEach(function (dot, i) {
        dot.classList.toggle('active', i === currentIndex);
      });
    }

    function next() {
      if (currentIndex >= getMaxIndex()) {
        goTo(0);
      } else {
        goTo(currentIndex + 1);
      }
    }

    function prev() {
      if (currentIndex <= 0) {
        goTo(getMaxIndex());
      } else {
        goTo(currentIndex - 1);
      }
    }

    // Event listeners
    if (nextBtn) nextBtn.addEventListener('click', next);
    if (prevBtn) prevBtn.addEventListener('click', prev);

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        goTo(i);
      });
    });

    // Touch support for mobile swiping
    let touchStartX = 0;
    let touchEndX = 0;

    slider.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    slider.addEventListener('touchend', function (e) {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) next();
        else prev();
      }
    }, { passive: true });

    // Resize handler (optimized with throttle)
    const handleResize = throttle(() => {
      goTo(currentIndex);
    }, 150);

    window.addEventListener('resize', handleResize);

    // Dynamic Autoplay
    let autoplay = setInterval(next, 5000);

    slider.addEventListener('mouseenter', function () {
      clearInterval(autoplay);
    });

    slider.addEventListener('mouseleave', function () {
      autoplay = setInterval(next, 5000);
    });

    // Initial setup
    goTo(0);
  }

  // ============================================================
  // 10. MARQUEE ANIMATION
  // ============================================================
  function marquee() {
    const track = document.querySelector('.marquee-track');
    if (!track) return;

    // Clone child nodes for infinite loop structure
    const items = Array.from(track.children);
    items.forEach(function (item) {
      const clone = item.cloneNode(true);
      track.appendChild(clone);
    });
  }

  // ============================================================
  // 11. VALUATION CALCULATOR (Digit-Rolling Animation)
  // ============================================================
  function calculator() {
    const calc = document.querySelector('.valuation-calculator');
    if (!calc) return;

    const propertyType = calc.querySelector('#property-type');
    const propertyArea = calc.querySelector('#property-area');
    const locationFactor = calc.querySelector('#location-factor');
    const resultEl = calc.querySelector('#calc-result');
    const calcBtn = calc.querySelector('.calc-btn');

    let currentAnimation = null;

    function calculate() {
      const area = parseFloat(propertyArea.value) || 0;
      const location = parseFloat(locationFactor.value) || 1;

      if (area <= 0) {
        if (resultEl) resultEl.textContent = '—';
        return;
      }

      // Base rates per sq ft
      let baseRate = 4500;
      if (propertyType) {
        switch (propertyType.value) {
          case 'residential': baseRate = 4500; break;
          case 'commercial': baseRate = 8000; break;
          case 'industrial': baseRate = 3500; break;
          case 'land': baseRate = 2000; break;
          case 'agricultural': baseRate = 800; break;
        }
      }

      const estimatedValue = Math.round(area * baseRate * location);

      // Cancel previous animation frame loop if active
      if (currentAnimation) cancelAnimationFrame(currentAnimation);

      // Roll values dynamically (Micro-interaction)
      let startTime = null;
      const duration = 1000; // 1s roll duration
      const startVal = 0;

      function rollValue(currentTime) {
        if (!startTime) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Circular Ease Out
        const eased = Math.sqrt(1 - Math.pow(progress - 1, 2));
        const currentVal = Math.floor(startVal + eased * (estimatedValue - startVal));

        if (resultEl) {
          resultEl.textContent = '₹ ' + currentVal.toLocaleString('en-IN');
        }

        if (progress < 1) {
          currentAnimation = requestAnimationFrame(rollValue);
        } else {
          if (resultEl) {
            resultEl.textContent = '₹ ' + estimatedValue.toLocaleString('en-IN');
          }
        }
      }

      currentAnimation = requestAnimationFrame(rollValue);
    }

    if (calcBtn) {
      calcBtn.addEventListener('click', calculate);
    }

    if (propertyType) propertyType.addEventListener('change', calculate);
    if (propertyArea) propertyArea.addEventListener('input', calculate);
    if (locationFactor) locationFactor.addEventListener('change', calculate);
  }

  // ============================================================
  // 12. PARALLAX EFFECTS (Optimized requestAnimationFrame)
  // ============================================================
  function parallax() {
    const parallaxEls = document.querySelectorAll('.parallax');
    if (!parallaxEls.length) return;

    let lastScrollY = window.pageYOffset;
    let ticking = false;

    function updateParallax() {
      parallaxEls.forEach(function (el) {
        const speed = parseFloat(el.getAttribute('data-speed')) || 0.25;
        const offset = lastScrollY * speed;
        el.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      lastScrollY = window.pageYOffset;
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
  }

  // ============================================================
  // 13. SMOOTH ANCHOR SCROLLING
  // ============================================================
  function smoothScroll() {
    document.addEventListener('click', function (e) {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;

      const targetId = link.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const offset = 80; // Offset navbar height
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    });
  }

  // ============================================================
  // 14. FORM HANDLING (Subtle Loading states and success checks)
  // ============================================================
  function formHandler() {
    const forms = document.querySelectorAll('form');

    forms.forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();

        let valid = true;
        const requiredFields = form.querySelectorAll('[required]');

        requiredFields.forEach(function (field) {
          const error = field.parentElement.querySelector('.form-error');
          if (!field.value.trim()) {
            field.classList.add('error');
            if (error) error.textContent = 'This field is required';
            valid = false;
          } else {
            field.classList.remove('error');
            if (error) error.textContent = '';
          }

          // Email regex validation
          if (field.type === 'email' && field.value.trim()) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value.trim())) {
              field.classList.add('error');
              if (error) error.textContent = 'Please enter a valid email address';
              valid = false;
            }
          }

          // Phone regex validation
          if (field.type === 'tel' && field.value.trim()) {
            const phoneRegex = /^[\d\s\-+()]{10,15}$/;
            if (!phoneRegex.test(field.value.trim())) {
              field.classList.add('error');
              if (error) error.textContent = 'Please enter a valid phone number';
              valid = false;
            }
          }
        });

        if (!valid) return;

        // Button interactive loading animation states
        const btn = form.querySelector('button[type="submit"]');
        if (!btn) return;

        const originalText = btn.innerHTML;
        btn.innerHTML = `
          <svg class="spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="animation: spin 1s linear infinite; margin-right: 8px;">
            <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.2)"></circle>
            <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
          </svg> Sending Securely...
        `;
        btn.disabled = true;

        // Simulate secure database submission
        setTimeout(function () {
          btn.innerHTML = 'Sent Successfully ✓';
          btn.style.background = 'var(--success)';
          btn.style.boxShadow = '0 4px 15px rgba(22, 163, 74, 0.3)';

          setTimeout(function () {
            btn.innerHTML = originalText;
            btn.style.background = '';
            btn.style.boxShadow = '';
            btn.disabled = false;
            form.reset();
          }, 3000);
        }, 1200);
      });

      // Clear layout shifting error elements dynamically on input typing
      const inputs = form.querySelectorAll('.form-input, .form-textarea');
      inputs.forEach(function (input) {
        input.addEventListener('input', function () {
          this.classList.remove('error');
          const error = this.parentElement.querySelector('.form-error');
          if (error) error.textContent = '';
        });
      });
    });
  }

  // ============================================================
  // 15. BACK TO TOP
  // ============================================================
  function backToTop() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;

    const handleScroll = throttle(() => {
      if (window.pageYOffset > 500) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }, 100);

    window.addEventListener('scroll', handleScroll, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ============================================================
  // 16. PAGE TRANSITIONS
  // ============================================================
  function pageTransition() {
    // Add page transition overlay smoothly to body
    const transition = document.createElement('div');
    transition.className = 'page-transition';
    transition.style.cssText = `
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: var(--bg-primary);
      transform: translate3d(0, 100%, 0);
      transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
      pointer-events: none;
      will-change: transform;
    `;
    document.body.appendChild(transition);

    document.addEventListener('click', function (e) {
      const link = e.target.closest('a:not([href^="#"]):not([href^="tel:"]):not([href^="mailto:"]):not([target="_blank"])');
      if (!link) return;

      const href = link.getAttribute('href');
      if (!href || href === '' || href === '#') return;
      if (href.startsWith('http') && !href.includes(window.location.hostname)) return;
      if (href.endsWith('.pdf') || href.endsWith('.doc') || href.endsWith('.docx')) return;

      e.preventDefault();

      transition.style.transform = 'translate3d(0, 0, 0)';

      setTimeout(function () {
        window.location.href = href;
      }, 550);
    });
  }

  // ============================================================
  // 17. PERFORMANCE OPTIMIZATIONS
  // ============================================================
  function performanceOptimizations() {
    // Add loading attributes to off-screen image components
    if ('loading' in HTMLImageElement.prototype) {
      const images = document.querySelectorAll('img:not([loading])');
      images.forEach(function (img) {
        img.loading = 'lazy';
      });
    }

    // Support system reduced-motion preference configurations
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReducedMotion.matches) {
      document.querySelectorAll('.reveal').forEach(function (el) {
        el.classList.add('visible');
        el.style.transition = 'none';
      });
    }
  }

})();
