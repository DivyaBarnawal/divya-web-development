const menuIcon = document.getElementById('menu-icon');
const navLinks = document.getElementById('menu');

menuIcon.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.menu a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

const sections = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.menu a');

window.addEventListener('scroll', () => {
  let current = 'home';
  sections.forEach(section => {
    const top = section.offsetTop - 150;
    if (window.scrollY >= top) current = section.id;
  });
  links.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
});

document.getElementById('year').textContent = new Date().getFullYear();
