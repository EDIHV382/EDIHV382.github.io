import { initScrollReveal, initProjectCardGlow, handleMailto } from './utils.js';

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initProjectCardGlow();
  
  const contactBtn = document.querySelector('.contact-form .btn-primary');
  if (contactBtn) {
    contactBtn.addEventListener('click', handleMailto);
  }
});

const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

function closeMobile() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
}

window.closeMobile = closeMobile;
