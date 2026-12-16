import { lessons, units, hanzi, dailyPhrases, getLesson } from '../data.js';
import {
  isLessonCompleted,
  completedLessonCount,
  currentStreak,
  xpTotal,
} from '../store.js';
import { icon } from '../icons.js';
import { speakButton, escapeHtml } from '../ui.js';

// Sebuah pelajaran terbuka jika pelajaran sebelumnya sudah selesai.
function lessonStatus(lesson) {
  const index = lessons.findIndex((item) => item.id === lesson.id);
  const done = isLessonCompleted(lesson.id);
  const previous = index > 0 ? lessons[index - 1] : null;
  const unlocked = index === 0 || Boolean(previous && isLessonCompleted(previous.id));
  return { done, unlocked };
}

function nodeMarkup(lesson, isCurrent) {
  const { done, unlocked } = lessonStatus(lesson);
  const hanziCount = hanzi.filter((item) => item.set === lesson.hanziSet).length;
  const state = done ? 'is-done' : unlocked ? 'is-open' : 'is-locked';
  const dot = done ? icon('check', 22) : unlocked ? icon(lesson.icon, 22) : icon('lock', 20);
  const label = done ? 'Selesai' : unlocked ? 'Mulai' : 'Terkunci';

  const inner = `
    <span class="path-dot">${dot}</span>
    <span class="path-node-body">
      <span class="path-node-kicker">Pelajaran ${lesson.number}${isCurrent ? ' · lanjutkan di sini' : ''}</span>
      <strong>${escapeHtml(lesson.title)}</strong>
      <span class="path-node-meta">${lesson.duration} menit · ${lesson.vocab.length} kosakata · ${hanziCount} hanzi</span>
    </span>
    <span class="path-node-state">${label}</span>`;

  return unlocked
    ? `<li class="path-node ${state} ${isCurrent ? 'is-current' : ''}">
        <a class="path-node-link" href="#/materi/${lesson.id}">${inner}</a>
      </li>`
    : `<li class="path-node ${state}">
        <div class="path-node-link" aria-disabled="true">${inner}</div>
      </li>`;
}

export function renderPath() {
  const completed = completedLessonCount();
  const percent = Math.round((completed / lessons.length) * 100);
  const nextLesson = lessons.find((lesson) => {
    const { done, unlocked } = lessonStatus(lesson);
    return unlocked && !done;
  }) ?? null;

  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - startOfYear) / 86400000);
  const phrase = dailyPhrases[dayOfYear % dailyPhrases.length];

  const unitSections = units
    .map((unit) => {
      const unitLessons = unit.lessonIds.map(getLesson).filter(Boolean);
      const doneCount = unitLessons.filter((lesson) => isLessonCompleted(lesson.id)).length;
      const nodes = unitLessons
        .map((lesson) => nodeMarkup(lesson, nextLesson?.id === lesson.id))
        .join('');

      return `
        <section class="path-unit accent-${unit.accent} reveal" aria-labelledby="unit-${unit.id}">
          <header class="unit-head">
            <span class="unit-badge">Bab ${unit.number}</span>
            <div class="unit-head-copy">
              <h2 id="unit-${unit.id}">${escapeHtml(unit.title)}</h2>
              <p>${escapeHtml(unit.subtitle)}</p>
            </div>
            <span class="unit-count">${doneCount}/${unitLessons.length}</span>
          </header>
          <ol class="path-list">${nodes}</ol>
        </section>`;
    })
    .join('');

  const html = `
    <section class="page-head path-head">
      <div class="page-head-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> Jalur belajar</p>
        <h1>Belajar Mandarin,<br><span class="text-accent">satu bab demi satu.</span></h1>
        <p class="page-lead">Ikuti urutan dari atas ke bawah. Selesaikan satu pelajaran untuk membuka pelajaran berikutnya.</p>
      </div>
      <div class="path-summary panel">
        <div class="ring" style="--value:${percent * 3.6}deg" role="img" aria-label="${percent}% jalur selesai">
          <div class="ring-inner"><strong>${percent}%</strong><span>selesai</span></div>
        </div>
        <div class="path-summary-copy">
          <p class="eyebrow">Progres jalur</p>
          <p class="overall-progress-value">${completed} <span>/ ${lessons.length} pelajaran</span></p>
          <p class="overall-progress-note">${currentStreak()} hari runtunan · ${xpTotal()} XP</p>
        </div>
      </div>
    </section>

    ${
      nextLesson
        ? `<a class="path-continue accent-${nextLesson.accent}" href="#/materi/${nextLesson.id}">
            <span class="path-continue-icon">${icon('play', 22)}</span>
            <span class="path-continue-copy">
              <span class="path-continue-kicker">${completed === 0 ? 'Mulai dari sini' : 'Lanjutkan belajar'}</span>
              <strong>${escapeHtml(nextLesson.title)}</strong>
              <span class="path-continue-meta">Pelajaran ${nextLesson.number} · ${nextLesson.duration} menit</span>
            </span>
            ${icon('arrowRight', 20)}
          </a>`
        : `<div class="path-continue is-done">
            <span class="path-continue-icon">${icon('trophy', 22)}</span>
            <span class="path-continue-copy">
              <span class="path-continue-kicker">Semua bab selesai</span>
              <strong>Jaga ingatan dengan ulangan</strong>
              <span class="path-continue-meta">Kuis kilat dan latihan menulis menunggumu</span>
            </span>
            <a class="btn btn-cream" href="#/ulangi">Ulangi</a>
          </div>`
    }

    <div class="path-units">${unitSections}</div>

    <section class="daily-phrase reveal" aria-labelledby="phrase-heading">
      <div class="phrase-deco" aria-hidden="true">“</div>
      <div class="phrase-copy">
        <p class="eyebrow eyebrow-light" id="phrase-heading">Frasa hari ini</p>
        <div class="phrase-hanzi">${escapeHtml(phrase.hanzi)}</div>
        <div class="phrase-pinyin">${escapeHtml(phrase.pinyin)}</div>
        <div class="phrase-meaning">${escapeHtml(phrase.meaning)}</div>
        <p class="phrase-tip">${icon('bulb', 16)} ${escapeHtml(phrase.tip)}</p>
      </div>
      <div class="phrase-actions">
        ${speakButton(phrase.hanzi, { label: 'Dengarkan', extraClass: 'btn-on-dark-ghost' })}
        <a href="#/materi" class="btn btn-cream">Lihat semua materi ${icon('arrowRight', 16)}</a>
      </div>
    </section>
  `;

  return {
    title: 'Belajar',
    activeNav: 'belajar',
    html,
  };
}
