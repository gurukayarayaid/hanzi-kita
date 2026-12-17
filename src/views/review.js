import { lessons, hanzi, stories } from '../data.js';
import {
  getState,
  isLessonCompleted,
  completedLessonCount,
  masteredCount,
  currentStreak,
  xpTotal,
} from '../store.js';
import { icon } from '../icons.js';
import { escapeHtml } from '../ui.js';
import { reviewSummary } from '../srs.js';

function taskCard({ href, iconName, accent, title, desc, meta, cta }) {
  return `
    <a class="review-card accent-${accent}" href="${href}">
      <span class="icon-badge accent-${accent}">${icon(iconName, 24)}</span>
      <div class="review-card-copy">
        <h2>${escapeHtml(title)}</h2>
        <p>${escapeHtml(desc)}</p>
        <span class="review-card-meta">${meta}</span>
      </div>
      <span class="review-card-cta">${escapeHtml(cta)} ${icon('arrowRight', 16)}</span>
    </a>`;
}

export function renderReview() {
  const state = getState();
  const completed = completedLessonCount();
  const mastered = masteredCount();

  const doneLessons = lessons.filter((lesson) => isLessonCompleted(lesson.id));
  const plan = reviewSummary();

  const hardestHtml = plan.hardest.length
    ? `<div class="review-hard">
        <p class="eyebrow">Kata tersulit</p>
        <ul class="review-hard-list">
          ${plan.hardest
            .map(
              (row) => `
            <li>
              <span class="review-hard-hanzi" lang="zh-CN">${escapeHtml(row.hanzi)}</span>
              <span class="review-hard-copy"><strong>${escapeHtml(row.pinyin)}</strong><small>${escapeHtml(row.meaning)}</small></span>
              <span class="review-hard-count">${row.wrong}× salah</span>
            </li>`,
            )
            .join('')}
        </ul>
      </div>`
    : '';

  const planPanel =
    plan.total === 0
      ? `<section class="panel review-plan reveal" aria-labelledby="plan-heading">
          <div class="review-plan-head">
            <span class="icon-badge accent-red">${icon('refresh', 24)}</span>
            <div class="review-plan-copy">
              <p class="eyebrow">Pengulangan berjeda</p>
              <h2 id="plan-heading">Ulangi terarah</h2>
              <p>Kata yang pernah salah atau belum pernah benar muncul lebih dulu. Kata yang sudah benar dijadwalkan ulang 1, 3, 7, 14, atau 30 hari kemudian.</p>
            </div>
          </div>
          <p class="review-empty">${icon('bulb', 16)} Selesaikan satu pelajaran dulu, lalu kosakatanya muncul di sini untuk diulang.</p>
        </section>`
      : `<section class="panel review-plan reveal" aria-labelledby="plan-heading">
          <div class="review-plan-head">
            <span class="icon-badge accent-red">${icon('refresh', 24)}</span>
            <div class="review-plan-copy">
              <p class="eyebrow">Pengulangan berjeda</p>
              <h2 id="plan-heading">Ulangi terarah</h2>
              <p>Kata yang pernah salah atau belum pernah benar muncul lebih dulu. Kata yang sudah benar dijadwalkan ulang 1, 3, 7, 14, atau 30 hari kemudian.</p>
            </div>
            <a class="btn btn-primary" href="#/ulangi/fokus">Mulai ulangi ${icon('arrowRight', 16)}</a>
          </div>
          <div class="review-plan-stats">
            <div><span>Kata siap diulang</span><strong>${plan.planned}</strong></div>
            <div><span>Pernah salah</span><strong>${plan.wrong}</strong></div>
            <div><span>Belum pernah benar</span><strong>${plan.neverCorrect}</strong></div>
            <div><span>Jatuh tempo hari ini</span><strong>${plan.dueNow}</strong></div>
          </div>
          ${hardestHtml}
        </section>`;
  const repeatList = doneLessons.length
    ? `<ul class="repeat-list">
        ${doneLessons
          .map(
            (lesson) => `
          <li>
            <a class="repeat-item" href="#/materi/${lesson.id}">
              <span class="repeat-number">${lesson.number}</span>
              <span class="repeat-copy">
                <strong>${escapeHtml(lesson.title)}</strong>
                <small>${lesson.vocab.length} kosakata · ${lesson.duration} menit</small>
              </span>
              ${icon('refresh', 16)}
            </a>
          </li>`,
          )
          .join('')}
      </ul>`
    : `<p class="review-empty">${icon('bulb', 16)} Selesaikan satu pelajaran dulu, lalu pelajaran itu muncul di sini untuk diulang.</p>`;

  const html = `
    <section class="page-head">
      <div class="page-head-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> Ulangi</p>
        <h1>Ulangi yang sudah<br><span class="text-accent">kamu pelajari.</span></h1>
        <p class="page-lead">Ingatan menguat saat diulang. Pilih latihan singkat di bawah ini, tidak perlu waktu lama.</p>
      </div>
      <div class="review-stats panel">
        <div class="review-stat"><span>Runtunan</span><strong>${currentStreak()} hari</strong></div>
        <div class="review-stat"><span>Total XP</span><strong>${xpTotal()} XP</strong></div>
        <div class="review-stat"><span>Pelajaran selesai</span><strong>${completed} / ${lessons.length}</strong></div>
      </div>
    </section>

    ${planPanel}

    <section class="review-grid" aria-label="Pilihan latihan ulangan">
      ${taskCard({
        href: '#/kuis',
        iconName: 'quiz',
        accent: 'gold',
        title: 'Kuis kilat',
        desc: 'Sepuluh soal acak tentang arti, pinyin, dan bentuk hanzi.',
        meta: `Skor terbaik ${state.quizBest} · ${state.quizAttempts} kali dicoba`,
        cta: 'Mulai kuis',
      })}
      ${taskCard({
        href: '#/tulis',
        iconName: 'brush',
        accent: 'jade',
        title: 'Latihan menulis',
        desc: 'Tebalkan goresan hanzi di layar sentuh, lalu uji dari ingatan.',
        meta: `${mastered} dari ${hanzi.length} hanzi dikuasai`,
        cta: 'Buka latihan',
      })}
      ${taskCard({
        href: '#/cerita',
        iconName: 'chat',
        accent: 'red',
        title: 'Baca cerita',
        desc: 'Dialog pendek yang memakai kosakata dari pelajaranmu.',
        meta: `${stories.length} cerita pendek`,
        cta: 'Baca cerita',
      })}
    </section>

    <section class="panel review-repeat reveal" aria-labelledby="repeat-heading">
      <div class="section-head">
        <div>
          <p class="eyebrow">Ulang pelajaran</p>
          <h2 id="repeat-heading">Buka lagi bab yang sudah selesai</h2>
        </div>
        <a class="text-link" href="#/belajar">Jalur belajar ${icon('arrowRight', 16)}</a>
      </div>
      ${repeatList}
    </section>
  `;

  return {
    title: 'Ulangi',
    activeNav: 'ulangi',
    html,
  };
}
