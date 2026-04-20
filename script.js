/* ═══════════════════════════════════════════════════════
   RESTAURANTE EL DESCANSO — script.js
   ═══════════════════════════════════════════════════════ */

// ── SPA Navigation ──
const pages    = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link, [data-page]');

function showPage(id) {
  pages.forEach(p => p.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  // Update active nav link
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.page === id);
  });
  // Close mobile menu
  navLinksEl.classList.remove('open');
  hamburger.classList.remove('open');
}

// Intercept all [data-page] clicks
document.addEventListener('click', e => {
  const el = e.target.closest('[data-page]');
  if (el && el.dataset.page) {
    e.preventDefault();
    showPage(el.dataset.page);
  }
});

// Also handle href="#..." anchor clicks
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (a && !a.dataset.page) {
    const id = a.getAttribute('href').slice(1);
    if (id && document.getElementById(id)) {
      e.preventDefault();
      showPage(id);
    }
  }
});

// ── Hamburger ──
const hamburger  = document.getElementById('hamburger');
const navLinksEl = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksEl.classList.toggle('open');
});

// ── Navbar scroll shadow ──
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
});

// ── Menu filter ──
const filterBtns = document.querySelectorAll('.filter-btn');
const menuCards  = document.querySelectorAll('.menu-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    menuCards.forEach(card => {
      if (cat === 'all' || card.dataset.cat === cat) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeUp .4s ease both';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ── Scroll fade-in observer ──
const fadeEls = document.querySelectorAll(
  '.highlight-card, .menu-card, .about-card, .testimonial, .gallery-item, .value-item, .info-item'
);
fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.12 }
);
fadeEls.forEach(el => observer.observe(el));

// ── WhatsApp contact form ──
document.getElementById('send-btn')?.addEventListener('click', () => {
  const name  = document.getElementById('cf-name').value.trim();
  const phone = document.getElementById('cf-phone').value.trim();
  const msg   = document.getElementById('cf-msg').value.trim();

  if (!msg) {
    alert('Por favor escribí un mensaje antes de enviar.');
    return;
  }

  const text = encodeURIComponent(
    `Hola! Soy ${name || 'un cliente'}.${phone ? ' Mi número es ' + phone + '.' : ''}\n\n${msg}`
  );
  window.open(`https://wa.me/542625400449?text=${text}`, '_blank');
});

// ── Gallery lightbox (simple version) ──
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const overlay = item.querySelector('.gi-overlay');
    const emoji = overlay?.querySelector('span')?.textContent || '🍽️';
    const label = overlay?.querySelector('p')?.textContent || '';

    const lb = document.createElement('div');
    lb.style.cssText = `
      position:fixed; inset:0; z-index:9998;
      background:rgba(45,26,14,.92);
      display:flex; flex-direction:column;
      align-items:center; justify-content:center;
      cursor:pointer; animation:fadeIn .3s ease;
    `;
    lb.innerHTML = `
      <div style="font-size:6rem; margin-bottom:1rem;">${emoji}</div>
      <p style="color:#fdf6ed; font-family:'Playfair Display',serif; font-size:1.5rem; text-align:center; padding:0 2rem;">${label}</p>
      <p style="color:rgba(255,255,255,.5); font-size:.85rem; margin-top:1.5rem;">Toca para cerrar</p>
    `;
    lb.addEventListener('click', () => lb.remove());
    document.body.appendChild(lb);
  });
});
