/* ── Nav scroll ──────────────────────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── Intersection Observer — reveal on scroll ───────────── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in-view');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .fade-up')
  .forEach((el, i) => {
    el.style.animationDelay = (i * 0.08) + 's';
    observer.observe(el);
  });

/* ── Hero elements animate on load ─────────────────────── */
document.querySelectorAll('.hero .reveal, .hero .reveal-left, .hero .reveal-right').forEach((el, i) => {
  el.style.animationDelay = (i * 0.15) + 's';
  el.classList.add('in-view');
});

/* ── Rose petal rain ────────────────────────────────────── */
// Pink-toned rose petals using inline SVG data URIs for elegance
const petalSVGs = [
  // Rose petal shapes as unicode + coloured spans
  '🌸', '🌺', '🌹', '🪷', '✿', '❀'
];
const container = document.getElementById('petals');

function createPetal() {
  const p = document.createElement('div');
  p.className = 'petal';
  p.textContent = petalSVGs[Math.floor(Math.random() * petalSVGs.length)];
  p.style.left   = Math.random() * 100 + 'vw';
  p.style.fontSize = (Math.random() * .5 + .55) + 'rem';
  p.style.opacity  = (Math.random() * .35 + .2).toFixed(2);
  const dur = Math.random() * 10 + 12;
  p.style.animationDuration = dur + 's';
  p.style.animationDelay   = (Math.random() * 5) + 's';
  container.appendChild(p);
  setTimeout(() => p.remove(), (dur + 6) * 1000);
}

// Initial burst
for (let i = 0; i < 16; i++) setTimeout(createPetal, i * 400);
// Continuous drizzle
setInterval(createPetal, 2200);

/* ── Smooth scroll for nav links ────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ── Parallax: hero flowers + couple ───────────────────── */
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  document.querySelectorAll('.hf').forEach((el, i) => {
    el.style.transform = `translateY(${y * (i % 2 === 0 ? .25 : .12)}px)`;
  });
  const couple = document.querySelector('.couple-illustration');
  if (couple) couple.style.transform = `translateY(calc(-8px * var(--float,0) + ${y * .08}px))`;
}, { passive: true });

/* ── Sparkle on ring icon hover ────────────────────────── */
const ringIcon = document.querySelector('.hero-ring-icon');
if (ringIcon) {
  ringIcon.addEventListener('mouseenter', () => {
    ringIcon.style.transform = 'scale(1.1)';
    ringIcon.style.transition = 'transform .3s';
  });
  ringIcon.addEventListener('mouseleave', () => {
    ringIcon.style.transform = 'scale(1)';
  });
}
