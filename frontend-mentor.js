/* ============================================================
   THEME (shared logic with the main site — kept local here since
   this page doesn't load script.js, which assumes the boot
   terminal markup exists)
   ============================================================ */
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

function applyTheme(mode) {
  document.body.classList.toggle('light', mode === 'light');
  themeIcon.classList.toggle('fa-moon', mode !== 'light');
  themeIcon.classList.toggle('fa-sun', mode === 'light');
}

(function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem('sm-theme'); } catch (e) { }
  const preferred = saved || (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  applyTheme(preferred);
})();

themeToggle.addEventListener('click', () => {
  const next = document.body.classList.contains('light') ? 'dark' : 'light';
  applyTheme(next);
  try { localStorage.setItem('sm-theme', next); } catch (e) { }
});

document.getElementById('year').textContent = '© ' + new Date().getFullYear() + ' Swapnil Markal — built with HTML, CSS & a bit of terminal magic.';

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => io.observe(el));
}
initReveal();

/* ============================================================
   DIFFICULTY FILTER
   ============================================================ */
const fmFilters = document.getElementById('fmFilters');
const fmGrid = document.getElementById('fmGrid');
const fmCards = Array.from(fmGrid.querySelectorAll('.fm-card'));

fmFilters.addEventListener('click', (e) => {
  const btn = e.target.closest('.fm-filter-btn');
  if (!btn) return;

  fmFilters.querySelectorAll('.fm-filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const filter = btn.dataset.filter;
  let visibleCount = 0;

  fmCards.forEach(card => {
    const match = filter === 'all' || card.dataset.difficulty === filter;
    card.style.display = match ? 'flex' : 'none';
    if (match) visibleCount++;
  });

  let emptyMsg = fmGrid.querySelector('.fm-empty');
  if (visibleCount === 0) {
    if (!emptyMsg) {
      emptyMsg = document.createElement('div');
      emptyMsg.className = 'fm-empty';
      emptyMsg.textContent = 'No challenges in this difficulty yet — check back soon.';
      fmGrid.appendChild(emptyMsg);
    }
  } else if (emptyMsg) {
    emptyMsg.remove();
  }
});
