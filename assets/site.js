// ── THEME TOGGLE ──
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
let isLight = document.documentElement.classList.contains('light');

function applyTheme(light) {
  document.documentElement.classList.toggle('light', light);
  themeIcon.textContent = light ? '🌙' : '☀️';
  try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) { }
}

// Sync icon to whatever was loaded from localStorage
applyTheme(isLight);

themeToggle.addEventListener('click', () => {
  isLight = !isLight;

  // Spin animation on the icon
  themeIcon.classList.remove('spin');
  void themeIcon.offsetWidth; // force reflow to restart animation
  themeIcon.classList.add('spin');

  // Ripple on the button
  themeToggle.classList.remove('pop');
  void themeToggle.offsetWidth;
  themeToggle.classList.add('pop');

  // Change icon text at the invisible midpoint (~40% through 480ms)
  setTimeout(() => { themeIcon.textContent = isLight ? '🌙' : '☀️'; }, 190);

  // Smooth transition for everything else
  document.documentElement.classList.add('transitioning');
  applyTheme(isLight);
  setTimeout(() => document.documentElement.classList.remove('transitioning'), 420);

  themeIcon.addEventListener('animationend', () => themeIcon.classList.remove('spin'), { once: true });
  themeToggle.addEventListener('animationend', () => themeToggle.classList.remove('pop'), { once: true });
});

// ── PROGRESS BAR ──
const progressBar = document.getElementById('progress');
window.addEventListener('scroll', () => {
  const s = document.documentElement;
  progressBar.style.width = (s.scrollTop / (s.scrollHeight - s.clientHeight) * 100) + '%';
}, { passive: true });

// ── NAV ──
const navEl = document.getElementById('nav');
window.addEventListener('scroll', () => {
  navEl.classList.toggle('solid', window.scrollY > 50);
}, { passive: true });

// ── MOBILE MENU ──
const hbg = document.getElementById('hbg');
const navLinks = document.getElementById('nav-links');
hbg.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  hbg.textContent = open ? '✕' : '☰';
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  hbg.textContent = '☰';
}));
