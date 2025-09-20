// ====== Mobile menu ======
const hamburger = document.querySelector('.hamburger');
const menu = document.getElementById('menu');

if (hamburger && menu) {
  hamburger.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  // close menu when clicking a link (mobile)
  menu.addEventListener('click', (e) => {
    if (e.target.matches('a.nav-link')) {
      menu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
}

// ====== Smooth scroll for in-page links ======
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;

  const id = link.getAttribute('href').slice(1);
  const target = document.getElementById(id);
  if (!target) return;

  e.preventDefault();
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// ====== Active link highlighting while scrolling ======
const sections = ['home','about','services','gallery','contact']
  .map(id => document.getElementById(id))
  .filter(Boolean);
const links = Array.from(document.querySelectorAll('.nav-link'));

const obs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
    }
  });
}, { threshold: 0.6 });

sections.forEach(sec => obs.observe(sec));

// ====== Hero rotating words (your idea, JS version) ======
const rotateEl = document.getElementById('rotate-words');
const places = ['India','China','Jordan','Italy','Mexico','Brazil','Peru'];
let idx = 0;
function rotateWord() {
  if (!rotateEl) return;
  idx = (idx + 1) % places.length;
  // small fade effect
  rotateEl.style.opacity = 0;
  setTimeout(() => {
    rotateEl.textContent = places[idx];
    rotateEl.style.opacity = 1;
  }, 200);
}
setInterval(rotateWord, 2000);

// ====== Gallery filter ======
const search = document.getElementById('gallery-search');
const cards = document.querySelectorAll('.card');

function filterCards(q) {
  const s = q.trim().toLowerCase();
  cards.forEach(card => {
    const name = (card.dataset.name || card.textContent).toLowerCase();
    card.style.display = name.includes(s) ? '' : 'none';
  });
}
if (search) {
  search.addEventListener('input', (e) => filterCards(e.target.value));
}

// ====== Lightbox ======
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCap = document.getElementById('lightbox-caption');
const lightboxClose = document.querySelector('.lightbox-close');

function openLightbox(src, caption) {
  if (!lightbox) return;
  lightboxImg.src = src;
  lightboxImg.alt = caption || '';
  lightboxCap.textContent = caption || '';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}
function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
}

cards.forEach(card => {
  const img = card.querySelector('img');
  if (!img) return;
  img.addEventListener('click', () => openLightbox(img.src, card.textContent.trim()));
});
if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightbox) {
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
}

// ====== Newsletter form (validation + localStorage demo) ======
const form = document.getElementById('newsletter-form');
const emailInput = document.getElementById('email');
const emailMsg = document.getElementById('email-msg');

function isValidEmail(v){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}
if (form && emailInput && emailMsg) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = emailInput.value.trim();

    if (!isValidEmail(v)) {
      emailMsg.textContent = 'Please enter a valid email.';
      emailMsg.style.color = '#ffb3b3';
      emailInput.focus();
      return;
    }

    // demo persistence
    const list = JSON.parse(localStorage.getItem('ww_subscribers') || '[]');
    if (!list.includes(v)) list.push(v);
    localStorage.setItem('ww_subscribers', JSON.stringify(list));

    emailMsg.textContent = 'Subscribed! Check your inbox for confirmation.';
    emailMsg.style.color = '#9effd6';
    form.reset();
  });
}

// ====== Back to top ======
const toTop = document.getElementById('to-top');
window.addEventListener('scroll', () => {
  if (!toTop) return;
  toTop.classList.toggle('show', window.scrollY > 600);
});
if (toTop) {
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
