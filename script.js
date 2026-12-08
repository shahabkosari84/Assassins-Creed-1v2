const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

window.addEventListener('load', () => {
  setTimeout(() => $('#preloader')?.classList.add('hide'), 500);
});

const intro = $('#intro');
const enterBtn = $('#enterBtn');
enterBtn?.addEventListener('click', () => {
  enterBtn.classList.add('clicked');
  document.body.classList.remove('locked');
  intro.classList.add('exit');
  window.setTimeout(() => intro.remove(), 1400);
});
document.body.classList.add('locked');

// Scroll effects: header, progress, parallax and reveal.
const topbar = $('#topbar');
const progress = $('#progress');
const heroImage = $('.hero-image img');
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  topbar?.classList.toggle('scrolled', y > 40);
  if (progress) progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
  if (heroImage && window.innerWidth > 760 && y < window.innerHeight) {
    heroImage.style.transform = `translateY(${y * .18}px) scale(${1.04 + y * .00012})`;
  }
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
}, { passive: true });
onScroll();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${Math.min(index % 5, 4) * 80}ms`;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
$$('.reveal').forEach(el => observer.observe(el));

// Mobile navigation.
const menuToggle = $('#menuToggle');
const nav = $('#nav');
function closeMenu() {
  menuToggle?.classList.remove('active');
  nav?.classList.remove('open');
  document.body.classList.remove('locked');
}
menuToggle?.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  menuToggle.classList.toggle('active', open);
  nav.classList.toggle('open', open);
  document.body.classList.toggle('locked', open);
});
$$('.nav a').forEach(link => link.addEventListener('click', closeMenu));
window.addEventListener('resize', () => { if (window.innerWidth > 760) closeMenu(); });

// Subtle cursor aura on desktop.
const glow = $('#cursorGlow');
if (glow && matchMedia('(pointer:fine)').matches) {
  window.addEventListener('mousemove', e => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
    glow.style.opacity = '.9';
  }, { passive: true });
  document.addEventListener('mouseleave', () => glow.style.opacity = '0');
}

// Image cards respond to pointer tilt without affecting touch devices.
if (matchMedia('(pointer:fine)').matches) {
  $$('.city-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      const img = $('img', card);
      if (img) img.style.transform = `scale(1.08) translate(${x * -9}px, ${y * -9}px)`;
    });
    card.addEventListener('mouseleave', () => {
      const img = $('img', card);
      if (img) img.style.transform = '';
    });
  });
}

// Smooth anchor navigation with mobile menu cleanup.
$$('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', event => {
    const target = $(anchor.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    closeMenu();
    target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
});
