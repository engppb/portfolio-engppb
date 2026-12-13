// Main client-side entry point
// Lenis smooth scroll + GSAP ScrollTrigger + Magnetic buttons + Reveal animations + Intro animation

import Lenis from 'https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/+esm';
import gsap from 'https://cdn.jsdelivr.net/npm/gsap@3.12.7/+esm';
import { ScrollTrigger } from 'https://cdn.jsdelivr.net/npm/gsap@3.12.7/ScrollTrigger.js';

gsap.registerPlugin(ScrollTrigger);

// ============================================================
// LENIS SMOOTH SCROLL
// ============================================================
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis = null;

if (!prefersReducedMotion) {
  try {
    lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      smoothTouch: false,
      lerp: 0.08,
    });

    function raf(time) {
      lenis?.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Sync ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis?.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        lenis?.scrollTo(target, { offset: -80 });
      });
    });
  } catch (e) {
    console.warn('Lenis failed to initialize:', e);
    lenis = null;
  }
}

// Fallback for native smooth scroll when Lenis not available
if (!lenis) {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  });
}

// ============================================================
// HEADER SCROLL STATE
// ============================================================
const header = document.querySelector('.hdr');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header?.classList.toggle('scrolled', y > 20);
  lastScroll = y;
}, { passive: true });

// ============================================================
// INTRO ANIMATION
// ============================================================
const intro = document.getElementById('intro');
const skipIntro = () => {
  if (!intro) return;
  document.documentElement.classList.remove('intro-on');
  document.body.style.overflow = '';
  sessionStorage.setItem('intro-seen', '1');
};

// Auto-hide intro after animation
setTimeout(skipIntro, 2800);

// Skip on click/key
document.addEventListener('click', skipIntro, { once: true });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') skipIntro();
}, { once: true });

// Respect sessionStorage
if (sessionStorage.getItem('intro-seen') === '1' || prefersReducedMotion) {
  skipIntro();
}

// ============================================================
// REVEAL ANIMATIONS (GSAP ScrollTrigger)
// ============================================================
if (!prefersReducedMotion) {
  // Reveal elements with .reveal class
  gsap.utils.toArray('.reveal').forEach((el, i) => {
    gsap.fromTo(el,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      }
    );
  });

  // Stagger for grid items
  const staggerContainers = [
    '.wall',
    '.rows',
    '.plans',
    '.reels',
    '.stats',
    '.tags',
  ];

  staggerContainers.forEach(selector => {
    const container = document.querySelector(selector);
    if (!container) return;
    const items = container.querySelectorAll('.reveal');
    gsap.fromTo(items,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 85%',
          once: true,
        },
      }
    );
  });

  // Hero title split animation (if data-split present)
  document.querySelectorAll('[data-split]').forEach(el => {
    const text = el.textContent || '';
    const lines = text.split('\n').filter(l => l.trim());
    if (lines.length <= 1) return;

    el.innerHTML = lines.map(l => `<span class="split-line">${l.trim()}</span>`).join('<br>');

    gsap.fromTo(el.querySelectorAll('.split-line'),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.3,
      }
    );
  });

  // Parallax for hero giant text
  const giant = document.querySelector('.hero__giant-in');
  if (giant && lenis) {
    gsap.to(giant, {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.8,
      },
    });
  }

  // Ribbon pause on hover (CSS handles, but ensure)
  const ribbonWrap = document.getElementById('ribbon-wrap');
  const ribbonTrack = document.getElementById('ribbon-track');
  if (ribbonWrap && ribbonTrack) {
    ribbonWrap.addEventListener('mouseenter', () => ribbonTrack.style.animationPlayState = 'paused');
    ribbonWrap.addEventListener('mouseleave', () => ribbonTrack.style.animationPlayState = 'running');
    ribbonWrap.addEventListener('focusin', () => ribbonTrack.style.animationPlayState = 'paused');
    ribbonWrap.addEventListener('focusout', () => ribbonTrack.style.animationPlayState = 'running');
  }
} else {
  // Reduced motion: show all immediately
  document.querySelectorAll('.reveal').forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
}

// ============================================================
// MAGNETIC BUTTONS
// ============================================================
if (!prefersReducedMotion) {
  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    let bounds = null;
    let rafId = null;

    const handleMove = (e) => {
      if (!bounds) return;
      const x = e.clientX - bounds.left - bounds.width / 2;
      const y = e.clientY - bounds.top - bounds.height / 2;
      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    };

    const handleEnter = () => {
      bounds = btn.getBoundingClientRect();
      window.addEventListener('mousemove', handleMove);
    };

    const handleLeave = () => {
      window.removeEventListener('mousemove', handleMove);
      btn.style.transform = '';
    };

    btn.addEventListener('mouseenter', handleEnter);
    btn.addEventListener('mouseleave', handleLeave);
    btn.addEventListener('touchstart', handleEnter, { passive: true });
    btn.addEventListener('touchend', handleLeave);
  });
}

// ============================================================
// MOBILE MENU (Header)
// ============================================================
const mobileToggle = document.querySelector('[data-mobile-toggle]');
const mobileNav = document.querySelector('.hdr__nav');
if (mobileToggle && mobileNav) {
  mobileToggle.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    mobileToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });

  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      mobileToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

// ============================================================
// LANGUAGE SWITCHER
// ============================================================
document.querySelectorAll('.lang button').forEach(btn => {
  btn.addEventListener('click', () => {
    const lang = btn.dataset.lang;
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.replaceState({}, '', url);
    window.location.reload();
  });
});

// ============================================================
// LAB ACCORDION
// ============================================================
const labToggle = document.getElementById('labx-toggle');
const labBody = document.getElementById('labx-body');
if (labToggle && labBody) {
  labToggle.addEventListener('click', () => {
    const expanded = labToggle.getAttribute('aria-expanded') === 'true';
    labToggle.setAttribute('aria-expanded', String(!expanded));
    labBody.hidden = expanded;
    labBody.inert = expanded;
    if (!expanded) {
      labBody.querySelectorAll('.reveal').forEach((el, i) => {
        setTimeout(() => el.classList.add('is-visible'), i * 80);
      });
    }
  });
}

// ============================================================
// COPY EMAIL (Contact)
// ============================================================
const copyBtn = document.getElementById('copy-mail');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.copy;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.classList.add('copied');
      const span = copyBtn.querySelector('span');
      if (span) span.textContent = 'Copiado!';
      setTimeout(() => {
        copyBtn.classList.remove('copied');
        if (span) span.textContent = 'Copiar';
      }, 2000);
    } catch {
      const input = document.createElement('input');
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      copyBtn.classList.add('copied');
      setTimeout(() => copyBtn.classList.remove('copied'), 2000);
    }
  });
}

// ============================================================
// FEATURE PREVIEW TOOLTIPS (Pricing)
// ============================================================
document.querySelectorAll('.feat__btn').forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    btn.querySelector('.feat__eye')?.classList.add('visible');
  });
  btn.addEventListener('mouseleave', () => {
    btn.querySelector('.feat__eye')?.classList.remove('visible');
  });
});

// ============================================================
// REFRESH SCROLLTRIGGER ON RESIZE
// ============================================================
let resizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => {
    ScrollTrigger.refresh();
  }, 150);
}, { passive: true });