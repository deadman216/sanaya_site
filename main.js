/* ============================================================
   SANAYA Establishment — Website JavaScript
   main.js
   ============================================================ */

/* ══════════════════════════════════════════
   NAV — scroll effect + mobile burger
══════════════════════════════════════════ */
const nav       = document.getElementById('nav');
const navBurger = document.getElementById('navBurger');
const mobileNav = document.getElementById('mobileNav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

navBurger.addEventListener('click', () => {
  mobileNav.classList.toggle('open');
});

function closeMobileNav() {
  mobileNav.classList.remove('open');
}

// Close mobile nav when clicking outside
mobileNav.addEventListener('click', (e) => {
  if (e.target === mobileNav) closeMobileNav();
});

/* ══════════════════════════════════════════
   HERO SLIDESHOW
══════════════════════════════════════════ */
const slides = document.querySelectorAll('.hero-slide');
const dots   = document.querySelectorAll('.slide-dot');

const SLIDE_CAPTIONS = [
  'Building With Purpose',
  'SANAYA Engineer — On-Site Commissioning',
  'Sewage Lifting Station — RTU Kiosk Installed',
  'Siemens SITRANS + LoRaWAN Integration',
  'MEP & ICA Contracting — Oman',
  'Lifting Station — Muscat Airport Project'
];

const SLIDE_NUMS = ['01','02','03','04','05','06'];

let currentSlide = 0;
let slideTimer;

function goToSlide(n) {
  // Remove active from current
  slides[currentSlide].classList.remove('active');
  slides[currentSlide].classList.add('exit');
  dots[currentSlide].classList.remove('active');

  const prev = currentSlide;
  setTimeout(() => slides[prev].classList.remove('exit'), 1400);

  currentSlide = n;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');

  document.getElementById('slideNum').textContent = SLIDE_NUMS[currentSlide];
  document.getElementById('slideCap').textContent = SLIDE_CAPTIONS[currentSlide];

  // Reset timer
  clearInterval(slideTimer);
  slideTimer = setInterval(nextSlide, 5500);
}

function nextSlide() {
  goToSlide((currentSlide + 1) % slides.length);
}

// Auto-play
slideTimer = setInterval(nextSlide, 5500);

// Expose goToSlide globally (called from HTML onclick)
window.goToSlide = goToSlide;

// Swipe support for hero on mobile
let touchStartX = 0;
document.querySelector('.hero').addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });
document.querySelector('.hero').addEventListener('touchend', (e) => {
  const diff = touchStartX - e.changedTouches[0].screenX;
  if (Math.abs(diff) > 50) {
    goToSlide(diff > 0
      ? (currentSlide + 1) % slides.length
      : (currentSlide - 1 + slides.length) % slides.length
    );
  }
}, { passive: true });

/* ══════════════════════════════════════════
   INTERSECTION OBSERVER — reveal animations
══════════════════════════════════════════ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach((el) => {
  revealObserver.observe(el);
});

/* ══════════════════════════════════════════
   COUNTER ANIMATION — stats bar
══════════════════════════════════════════ */
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !entry.target.dataset.animated) {
      entry.target.dataset.animated = '1';

      entry.target.querySelectorAll('[data-target]').forEach((el) => {
        const target = parseFloat(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        let current = 0;
        const step = target / 40;

        const interval = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = Math.floor(current) + suffix;
          if (current >= target) clearInterval(interval);
        }, 30);
      });
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stats-bar').forEach((el) => {
  statObserver.observe(el);
});

/* ══════════════════════════════════════════
   LIGHTBOX
══════════════════════════════════════════ */

// Collect all lightbox-able images from the gallery
const galleryItems = Array.from(document.querySelectorAll('.gallery-item img'));

const LB_IMAGES = galleryItems.map(img => img.src);
const LB_CAPTIONS = galleryItems.map(img => img.alt);

let lbIndex = 0;

function openLightbox(i) {
  lbIndex = i;
  document.getElementById('lbImg').src = LB_IMAGES[i];
  document.getElementById('lbImg').alt = LB_CAPTIONS[i];
  document.getElementById('lbCap').textContent = LB_CAPTIONS[i];
  document.getElementById('lbCounter').textContent = (i + 1) + ' / ' + LB_IMAGES.length;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function lbNav(dir) {
  lbIndex = (lbIndex + dir + LB_IMAGES.length) % LB_IMAGES.length;
  openLightbox(lbIndex);
}

// Close on backdrop click
document.getElementById('lightbox').addEventListener('click', (e) => {
  if (e.target === document.getElementById('lightbox')) closeLightbox();
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (!document.getElementById('lightbox').classList.contains('open')) return;
  if (e.key === 'Escape')      closeLightbox();
  if (e.key === 'ArrowRight')  lbNav(1);
  if (e.key === 'ArrowLeft')   lbNav(-1);
});

// Swipe support in lightbox
let lbTouchStart = 0;
document.getElementById('lightbox').addEventListener('touchstart', (e) => {
  lbTouchStart = e.changedTouches[0].screenX;
}, { passive: true });
document.getElementById('lightbox').addEventListener('touchend', (e) => {
  const diff = lbTouchStart - e.changedTouches[0].screenX;
  if (Math.abs(diff) > 40) lbNav(diff > 0 ? 1 : -1);
}, { passive: true });

// Expose globally (called from inline onclick)
window.openLightbox  = openLightbox;
window.closeLightbox = closeLightbox;
window.lbNav         = lbNav;

/* ══════════════════════════════════════════
   CONTACT FORM — mock submit
══════════════════════════════════════════ */
function handleFormSubmit(e) {
  e.preventDefault();
  const btn     = document.querySelector('.form-submit');
  const success = document.getElementById('formSuccess');

  btn.textContent = 'Sending...';
  btn.disabled = true;

  // Simulate send (replace with real fetch/POST to your backend)
  setTimeout(() => {
    btn.textContent = 'Send Message';
    btn.disabled = false;
    success.classList.add('show');
    // Reset form fields
    document.querySelectorAll('.form-input').forEach(el => el.value = '');
    setTimeout(() => success.classList.remove('show'), 5000);
  }, 1200);
}

window.handleFormSubmit = handleFormSubmit;

/* ══════════════════════════════════════════
   SMOOTH ACTIVE NAV LINK HIGHLIGHT
══════════════════════════════════════════ */
const sections = document.querySelectorAll('section[id], div[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = 'var(--gold)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach((s) => sectionObserver.observe(s));
