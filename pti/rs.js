/* ===== Slider generik ===== */
function initSlider(id, interval = 5000) {
  const root = document.getElementById(id);
  if (!root) return;
  const slides = root.querySelectorAll('.slide');
  const dotsBox = root.querySelector('.dots');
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
}
document.querySelectorAll('.has-sub > a').forEach(a => {
  a.addEventListener('click', e => {
    if (window.innerWidth <= 800) {
      e.preventDefault();
      a.parentElement.classList.toggle('open');
    }
  });
});

/* ===== Bahasa ===== */
const lang = document.getElementById('lang');
if (lang) {
  lang.addEventListener('change', e => {
    console.log('Bahasa dipilih:', e.target.value);
  });
}

/* ===== Back to top ===== */
const backTop = document.getElementById('backTop');
if (backTop) {
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('show', window.scrollY > 300);
  });
}