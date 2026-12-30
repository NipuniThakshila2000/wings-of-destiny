const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

const closeMenu = () => {
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Open menu');
  nav?.classList.remove('open');
  document.body.classList.remove('menu-open');
};

menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  if (open) {
    closeMenu();
    return;
  }
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.setAttribute('aria-label', 'Close menu');
  nav?.classList.add('open');
  document.body.classList.add('menu-open');
});

nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav?.classList.contains('open')) {
    closeMenu();
    menuButton?.focus();
  }
});
window.matchMedia('(min-width: 901px)').addEventListener('change', event => {
  if (event.matches) closeMenu();
});

document.querySelector('#year').textContent = new Date().getFullYear();

// Match the reference page's upward float-in entrances without changing layout transforms.
const motionSelectors = [
  ['.hero-copy > *, .hero-art', 1200],
  ['.manual-section > h2, .manual-collage, .manual-copy p', 1400],
  ['.panorama img', 1600],
  ['.journey-collage, .journey-copy > *', 1400],
  ['.quote-section blockquote, .quote-section p', 1200],
  ['.reader-card, .reader-map, .reader-medals', 1600],
  ['.book-display, .book-info > *', 1400],
  ['.author-collage, .author-copy > *', 1600],
  ['.about-book-copy h2, .about-book-copy li, .about-book-collage', 1400],
  ['.final-book > *, .site-footer', 1200],
];

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reducedMotion && 'IntersectionObserver' in window) {
  const motionElements = new Set();
  motionSelectors.forEach(([selector, duration]) => {
    document.querySelectorAll(selector).forEach((element) => {
      element.dataset.motion = 'float-in';
      element.style.setProperty('--motion-duration', `${duration}ms`);
      motionElements.add(element);
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        target.classList.add('visible');
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

  motionElements.forEach(element => observer.observe(element));
  document.documentElement.classList.add('motion-ready');
}
