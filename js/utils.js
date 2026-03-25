export function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal, .timeline-item').forEach(el => observer.observe(el));
}

export function initProjectCardGlow() {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
      const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(1);
      card.style.setProperty('--mx', x + '%');
      card.style.setProperty('--my', y + '%');
    });
  });
}

export function handleMailto(e) {
  e.preventDefault();
  const name = document.querySelector('.form-input').value;
  const message = document.querySelector('.form-textarea').value;
  const subject = encodeURIComponent('Contacto desde portafolio' + (name ? ' - ' + name : ''));
  const body = encodeURIComponent(message || 'Hola Eduardo, me gustaría hablar contigo.');
  window.location.href = `mailto:eduardohv2009@gmail.com?subject=${subject}&body=${body}`;
}
