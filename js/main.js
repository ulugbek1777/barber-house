const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuOpen = document.getElementById('menu-open');
const menuClose = document.getElementById('menu-close');

if (menuBtn && mobileMenu && menuOpen && menuClose) {
  menuBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('hidden') === false;

    // Ikonkalarni almashtirish
    menuOpen.classList.toggle('hidden', isOpen);
    menuClose.classList.toggle('hidden', !isOpen);

    menuBtn.setAttribute('aria-expanded', isOpen);
  });

  // Havola bosilganda menyu yopilsin
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuOpen.classList.remove('hidden');
      menuClose.classList.add('hidden');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}   