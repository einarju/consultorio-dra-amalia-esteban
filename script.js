// ===========================
// NAV: scroll state + burger
// ===========================
const nav    = document.getElementById('nav');
const burger = document.getElementById('burger');
const menu   = document.getElementById('menu');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

// Close menu on link click
menu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  });
});

// ===========================
// SMOOTH SCROLL (fallback)
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ===========================
// SCROLL REVEAL
// ===========================
const revealEls = document.querySelectorAll(
  '.trust__item, .service-card, .about__text, .about__image, .why__feature, .why__visual, .contact__info, .contact__map'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

// Add base reveal styles via JS (avoids FOUC if CSS loads late)
const style = document.createElement('style');
style.textContent = `
  .trust__item, .service-card, .about__text, .about__image,
  .why__feature, .why__visual, .contact__info, .contact__map {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .service-card:nth-child(2), .why__feature:nth-child(2) { transition-delay: 0.1s; }
  .service-card:nth-child(3), .why__feature:nth-child(3) { transition-delay: 0.2s; }
  .service-card:nth-child(4), .why__feature:nth-child(4) { transition-delay: 0.1s; }
  .service-card:nth-child(5) { transition-delay: 0.2s; }
  .service-card:nth-child(6) { transition-delay: 0.3s; }
  .revealed { opacity: 1 !important; transform: translateY(0) !important; }
`;
document.head.appendChild(style);

revealEls.forEach(el => observer.observe(el));

// ===========================
// ACTIVE NAV LINK
// ===========================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// Add active link style
const activeStyle = document.createElement('style');
activeStyle.textContent = `
  .nav.scrolled .nav__link.active { color: var(--gold-dark); font-weight: 500; }
`;
document.head.appendChild(activeStyle);
