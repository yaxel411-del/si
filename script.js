/* ==============================
   EL PULSO — script.js
============================== */

const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.content-section');
const accentBar = document.getElementById('accentBar');
const tickerWrap = document.querySelector('.ticker-wrap');

// Color map per section
const sectionColors = {
  deportes: { hex: '#FF3B3B', rgb: '255,59,59' },
  arte:     { hex: '#A855F7', rgb: '168,85,247' },
  moda:     { hex: '#EC4899', rgb: '236,72,153' },
  comida:   { hex: '#F97316', rgb: '249,115,22' },
  video:    { hex: '#14B8A6', rgb: '20,184,166' },
};

function switchSection(targetId) {
  const color = sectionColors[targetId];

  // Update nav buttons
  navBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.section === targetId);
    if (btn.dataset.section === targetId) {
      btn.style.setProperty('--current-color', color.hex);
    }
  });

  // Show/hide sections
  sections.forEach(sec => {
    sec.classList.toggle('active', sec.id === targetId);
  });

  // Update accent bar gradient
  accentBar.style.background = `linear-gradient(90deg, ${color.hex} 0%, transparent 100%)`;

  // Update ticker color
  tickerWrap.style.background = color.hex;

  // Update CSS accent variable on root
  document.documentElement.style.setProperty('--accent', color.hex);

  // Update hero section variable
  const activeHero = document.querySelector(`#${targetId} .section-hero`);
  if (activeHero) {
    activeHero.style.setProperty('--accent', color.hex);
  }

  // Scroll to top of content
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Bind nav buttons
navBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    switchSection(btn.dataset.section);
  });
});

// Initialize first section
switchSection('deportes');

// Animate cards on section switch
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .video-card').forEach((card, i) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(24px)';
  card.style.transition = `opacity 0.4s ease ${i * 0.07}s, transform 0.4s ease ${i * 0.07}s, box-shadow 0.25s ease, border-color 0.25s ease`;
  observer.observe(card);
});

// Re-animate cards when section becomes active
const sectionObserver = new MutationObserver(() => {
  document.querySelectorAll('.content-section.active .card, .content-section.active .video-card')
    .forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(24px)';
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, i * 80);
    });
});

sections.forEach(sec => {
  sectionObserver.observe(sec, { attributes: true, attributeFilter: ['class'] });
});
