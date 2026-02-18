import './styles/main.scss';

function setupMobileNav() {
  const btn = document.querySelector('#menuButton');
  const panel = document.querySelector('#mobileNav');
  if (!btn || !panel) return;

  const close = () => {
    panel.classList.add('hidden');
    btn.setAttribute('aria-expanded', 'false');
  };

  const open = () => {
    panel.classList.remove('hidden');
    btn.setAttribute('aria-expanded', 'true');
  };

  btn.addEventListener('click', () => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    if (isOpen) close();
    else open();
  });

  // Close when clicking a link (better UX)
  panel.addEventListener('click', (e) => {
    const target = e.target;
    if (target && target.matches('a[href^="#"]')) close();
  });

  // Close on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

function setupFooterYear() {
  const el = document.querySelector('#year');
  if (el) el.textContent = String(new Date().getFullYear());
}

setupMobileNav();
setupFooterYear();
