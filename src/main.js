import './styles.css';
import { icon } from './icons.js';
import {
  getState,
  subscribe,
  currentStreak,
  xpTotal,
  resetProgress,
} from './store.js';
import {
  speak,
  showToast,
  openConfirmDialog,
} from './ui.js';
import { renderHome } from './views/home.js';
import { renderLessons, renderLessonDetail, renderNotFound } from './views/lessons.js';
import { renderWriting } from './views/writing.js';
import { renderQuiz } from './views/quiz.js';

const app = document.getElementById('app');

const NAV_ITEMS = [
  { id: 'beranda', label: 'Beranda', href: '#/beranda', icon: 'home' },
  { id: 'materi', label: 'Materi', href: '#/materi', icon: 'book' },
  { id: 'tulis', label: 'Tulis Hanzi', href: '#/tulis', icon: 'brush' },
  { id: 'kuis', label: 'Kuis', href: '#/kuis', icon: 'quiz' },
];

let activeNav = 'beranda';
let activeCleanup = null;
let pendingToast = null;

function headerHtml() {
  const streak = currentStreak();
  const xp = xpTotal();

  const nav = NAV_ITEMS.map((item) => {
    const isActive = item.id === activeNav;
    return `<a class="nav-link ${isActive ? 'is-active' : ''}" href="${item.href}" ${isActive ? 'aria-current="page"' : ''}>
      ${icon(item.icon, 20)}
      <span>${item.label}</span>
    </a>`;
  }).join('');

  return `
    <header class="site-header">
      <div class="header-inner">
        <a class="brand" href="#/beranda" aria-label="Hanzi Kita, kembali ke beranda">
          <span class="brand-seal" aria-hidden="true">汉</span>
          <span class="brand-text">
            <span class="brand-name">Hanzi Kita</span>
            <span class="brand-sub">Mandarin untuk pemula</span>
          </span>
        </a>
        <nav class="main-nav" aria-label="Navigasi utama">${nav}</nav>
        <div class="header-tools">
          <span class="xp-pill" title="Total pengalaman belajar">${icon('star', 15)}<span>${xp} XP</span></span>
          <span class="streak-pill" title="Runtunan hari belajar">${icon('flame', 16)}<span>${streak} hari</span></span>
        </div>
      </div>
    </header>`;
}

function footerHtml() {
  return `
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-brand-block">
          <a class="footer-brand" href="#/beranda"><span class="brand-seal brand-seal-sm" aria-hidden="true">汉</span><span>Hanzi Kita</span></a>
          <p>Belajar Mandarin sedikit demi sedikit. Progres tersimpan di perangkat ini.</p>
        </div>
        <div class="footer-links">
          <a href="#/materi">Materi</a>
          <a href="#/tulis">Tulis Hanzi</a>
          <a href="#/kuis">Kuis</a>
          <button type="button" class="link-btn" data-action="reset-progress">Atur ulang progres</button>
        </div>
      </div>
    </footer>`;
}

function parseRoute() {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  const segments = raw
    .split('?')[0]
    .split('/')
    .filter(Boolean)
    .map((segment) => {
      try {
        return decodeURIComponent(segment);
      } catch {
        return segment;
      }
    });

  if (segments.length === 0 || segments[0] === 'beranda') return { name: 'home' };
  if (segments[0] === 'materi') {
    return segments[1] ? { name: 'lesson', id: segments[1] } : { name: 'lessons' };
  }
  if (segments[0] === 'tulis') {
    return { name: 'writing', setId: segments[1] ?? 'semua' };
  }
  if (segments[0] === 'kuis') return { name: 'quiz' };
  return { name: 'notFound' };
}

function viewForRoute(route) {
  switch (route.name) {
    case 'home':
      return renderHome();
    case 'lessons':
      return renderLessons();
    case 'lesson':
      return renderLessonDetail(route.id);
    case 'writing':
      return renderWriting(route.setId);
    case 'quiz':
      return renderQuiz();
    default:
      return renderNotFound();
  }
}

function renderRoute() {
  if (activeCleanup) {
    try {
      activeCleanup();
    } catch {
      // Abaikan pembersihan yang gagal agar halaman baru tetap tampil.
    }
    activeCleanup = null;
  }

  const view = viewForRoute(parseRoute());
  activeNav = view.activeNav;
  document.title = `${view.title} · Hanzi Kita`;

  app.innerHTML = `
    <div id="site-header-slot">${headerHtml()}</div>
    <main id="konten" class="page" tabindex="-1">${view.html}</main>
    ${footerHtml()}
    <div id="dialog-root"></div>
    <div id="toast-region" class="toast-region" aria-live="polite" aria-atomic="true"></div>`;

  window.scrollTo(0, 0);

  const cleanup = typeof view.mount === 'function' ? view.mount(app) : null;
  activeCleanup = typeof cleanup === 'function' ? cleanup : null;

  app.querySelector('#konten')?.focus({ preventScroll: true });

  if (pendingToast) {
    showToast(pendingToast.message, pendingToast.tone);
    pendingToast = null;
  }
}

function updateHeader() {
  const slot = document.getElementById('site-header-slot');
  if (slot) slot.innerHTML = headerHtml();
}

async function handleResetProgress() {
  const state = getState();
  const hasProgress =
    state.completedLessons.length > 0 ||
    state.masteredHanzi.length > 0 ||
    state.quizAttempts > 0;

  const confirmed = await openConfirmDialog({
    title: 'Atur ulang progres?',
    message: hasProgress
      ? 'Semua tanda selesai, hanzi yang dikuasai, skor kuis, XP, dan runtunan hari akan dihapus dari perangkat ini.'
      : 'Belum ada progres yang tersimpan. Dialog ini bisa ditutup dengan aman.',
    confirmText: 'Ya, atur ulang',
    cancelText: 'Batal',
    danger: true,
  });
  if (!confirmed) return;

  resetProgress();
  pendingToast = { message: 'Progres sudah diatur ulang. Mulai lagi dari awal, yuk!', tone: 'success' };

  const route = parseRoute();
  if (route.name === 'home') renderRoute();
  else window.location.hash = '#/beranda';
}

/* ---------- Event global ---------- */

document.addEventListener('click', (event) => {
  const skipLink = event.target.closest('[data-skip]');
  if (skipLink) {
    event.preventDefault();
    app.querySelector('#konten')?.focus();
    return;
  }

  const speakButton = event.target.closest('[data-speak]');
  if (speakButton) {
    event.preventDefault();
    const ok = speak(speakButton.dataset.speak);
    if (!ok) {
      showToast('Browser ini belum mendukung suara Mandarin. Coba Chrome atau Edge.', 'error');
      return;
    }
    speakButton.classList.add('is-speaking');
    window.setTimeout(() => speakButton.classList.remove('is-speaking'), 1200);
    return;
  }

  const resetButton = event.target.closest('[data-action="reset-progress"]');
  if (resetButton) {
    event.preventDefault();
    handleResetProgress();
  }
});

subscribe(updateHeader);
window.addEventListener('hashchange', renderRoute);

if (!window.location.hash) {
  window.history.replaceState(null, '', '#/beranda');
}
renderRoute();
