const menu = document.querySelector('.mobile-menu');
const trigger = menu.querySelector('summary');

menu.addEventListener('keydown', (event) => {
  if (menu.open && event.key === 'Escape') {
    event.preventDefault();
    trigger.focus();
    menu.open = false;
  }
});

menu.addEventListener('focusout', (event) => {
  if (!menu.contains(event.relatedTarget)) menu.open = false;
});
