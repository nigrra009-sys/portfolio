const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
const root = document.documentElement;

if (prefersLight) {
  root.setAttribute('data-theme', 'light');
}

const toggle = document.getElementById('themeToggle');
toggle?.addEventListener('click', () => {
  const isLight = root.getAttribute('data-theme') === 'light';
  root.setAttribute('data-theme', isLight ? 'dark' : 'light');
  toggle.textContent = isLight ? '☀️' : '🌙';
});

document.querySelectorAll('[data-scroll]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = document.querySelector(btn.getAttribute('data-scroll'));
    target?.scrollIntoView({ behavior: 'smooth' });
  });
});

