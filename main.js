const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));

function showMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  menu.querySelector('use').setAttribute('href', `assets/icons.svg#${open ? 'close' : 'menu'}`);
  nav.classList.toggle('open', open);
}

menu.addEventListener('click', event => {
  const open = !nav.classList.contains('open');
  showMenu(open);
  if (open && event.detail === 0) links[0].focus();
});
document.addEventListener('click', event => {
  if (nav.classList.contains('open') && !menu.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('nav, .menu') && nav.classList.contains('open')) showMenu(false);
});

function markSection() {
  const atBottom = Math.ceil(window.scrollY + innerHeight) >= document.documentElement.scrollHeight;
  const current = atBottom ? sections.at(-1) : sections.findLast(section => section.getBoundingClientRect().top <= 130);
  links.forEach((link, index) => {
    if (sections[index] === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
markSection();
window.addEventListener('scroll', markSection, { passive: true });
window.addEventListener('resize', markSection);

for (const link of document.querySelectorAll('.read')) {
  const dialog = document.querySelector(link.hash);
  link.setAttribute('aria-haspopup', 'dialog');
  if (location.hash === link.hash) dialog.showModal();
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      dialog.close();
    }
  });
}
