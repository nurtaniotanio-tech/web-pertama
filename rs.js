/* ===== Slider generik ===== */
function initSlider(id, interval = 5000) {
  const root = document.getElementById(id);
  if (!root) return;
  const slides = root.querySelectorAll('.slide');
  const dotsBox = root.querySelector('.dots');
  if (!slides.length || !dotsBox) return;
  let cur = 0, timer;

  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', 'Slide ' + (i + 1));
    b.addEventListener('click', () => { go(i); restart(); });
    dotsBox.appendChild(b);
  });
  const dots = dotsBox.querySelectorAll('button');

  function go(n) {
    slides[cur].classList.remove('active'); dots[cur].classList.remove('active');
    cur = (n + slides.length) % slides.length;
    slides[cur].classList.add('active'); dots[cur].classList.add('active');
  }
  function restart() { clearInterval(timer); timer = setInterval(() => go(cur + 1), interval); }

  root.querySelector('.prev')?.addEventListener('click', () => { go(cur - 1); restart(); });
  root.querySelector('.next')?.addEventListener('click', () => { go(cur + 1); restart(); });

  /* geser jari / kursor di layar sentuh */
  let x0 = null;
  root.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  root.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); restart(); }
  });
  /* jeda saat tab tidak terlihat */
  document.addEventListener('visibilitychange', () => document.hidden ? clearInterval(timer) : restart());
  go(0); restart();
}
initSlider('heroSlider', 5000);

/* ===== Menu mobile & dropdown ===== */
const menu = document.getElementById('menu');
const toggle = document.getElementById('menuToggle');
if (menu && toggle) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 800) {
      menu.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
      menu.querySelectorAll('.has-sub.open').forEach(li => li.classList.remove('open'));
    }
  });
}
document.querySelectorAll('.has-sub > a').forEach(a => {
  a.addEventListener('click', e => {
    if (a.getAttribute('href') === '#') e.preventDefault();   /* tidak lompat ke atas */
    if (window.innerWidth <= 800) a.parentElement.classList.toggle('open');
  });
});

/* ===== Tandai menu aktif ===== */
document.querySelectorAll('.menu > li > a[href]').forEach(a => {
  if (a.getAttribute('href') === '#') return;
  const p = new URL(a.href, location.href).pathname;
  const sama = p === location.pathname || (location.pathname === '/' && p.endsWith('/index.html'));
  const dokter = p.endsWith('/dokterkami/dokterkami.html') && location.pathname.includes('/dokterkami/');
  if (sama || dokter) { a.classList.add('active'); a.setAttribute('aria-current', 'page'); }
});

/* ===== Bayangan navbar saat digulir ===== */
const nav = document.querySelector('.navbar');
const backTop = document.getElementById('backTop');
function onScroll() {
  nav?.classList.toggle('scrolled', window.scrollY > 8);
  backTop?.classList.toggle('show', window.scrollY > 300);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ===== Bahasa ===== */
document.getElementById('lang')?.addEventListener('change', e => {
  console.log('Bahasa dipilih:', e.target.value);
});