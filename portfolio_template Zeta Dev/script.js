/* ============================================================
   PORTFOLIO TEMPLATE — script.js
   ============================================================
   ⚙️ TIDAK PERLU DIUBAH — File ini berjalan otomatis.
   Kecuali kamu ingin menambahkan fungsionalitas baru.
   ============================================================ */

/* ── 1. Custom cursor tracking ───────────────────────────── */
document.addEventListener('mousemove', (e) => {
  document.documentElement.style.setProperty('--cx', e.clientX + 'px');
  document.documentElement.style.setProperty('--cy', e.clientY + 'px');
});

/* ── 2. Navbar — tambahkan class .scrolled saat di-scroll ── */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

/* ── 3. Scroll Reveal — elemen dengan class .reveal ─────── */
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger antar elemen (delay bertahap)
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay * 120);
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

revealEls.forEach((el, i) => {
  el.dataset.delay = i;
  observer.observe(el);
});

/* ── 4. Dark / Light Mode Toggle ────────────────────────── */
const themeBtn = document.getElementById('toggleTheme');
const themeIcon = themeBtn.querySelector('.theme-icon');

// Cek preferensi sistem
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
let isLight = !prefersDark;

// Terapkan tema tersimpan (localStorage)
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  document.body.classList.add('light');
  isLight = true;
  themeIcon.textContent = '○';
} else {
  themeIcon.textContent = '◐';
}

themeBtn.addEventListener('click', () => {
  isLight = !isLight;
  document.body.classList.toggle('light', isLight);
  themeIcon.textContent = isLight ? '○' : '◐';
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

/* ── 5. Hamburger Menu (Mobile) ─────────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// Tutup menu saat link diklik
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
  });
});

/* ── 6. Smooth active nav highlight ─────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = 'var(--gold)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));