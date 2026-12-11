'use strict';
document.getElementById('year').textContent = new Date().getFullYear();
const menu = document.getElementById('menu');
const nav = document.getElementById('navigation');
menu.addEventListener('click', () => {
  const opened = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(opened));
  nav.classList.toggle('open', opened);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));
