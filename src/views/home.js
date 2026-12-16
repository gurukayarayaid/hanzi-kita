import { lessons, hanzi, dailyPhrases } from '../data.js';
import {
  completedLessonCount,
  masteredCount,
  xpTotal,
  currentStreak,
  isLessonCompleted,
  isHanziMastered,
} from '../store.js';
import { icon } from '../icons.js';
import { speakButton, escapeHtml } from '../ui.js';

function statCard({ iconName, accent, label, value, suffix, note, percent, delay }) {
  return `
    <article class="stat-card reveal" style="--delay:${delay}ms">
      <div class="stat-top">
        <span class="stat-icon accent-${accent}">${icon(iconName, 20)}</span>
        <span class="stat-label">${label}</span>
      </div>
      <p class="stat-value">${value}${suffix ? `<span>${suffix}</span>` : ''}</p>
      ${typeof percent === 'number' ? `<div class="progress-track progress-thin"><span class="progress-fill fill-${accent}" style="width:${percent}%"></span></div>` : ''}
      <p class="stat-note">${note}</p>
    </article>`;
}

export function renderHome() {
  const completed = completedLessonCount();
  const mastered = masteredCount();
  const streak = currentStreak();
  const xp = xpTotal();
  const lessonPercent = Math.round((completed / lessons.length) * 100);
  const hanziPercent = Math.round((mastered / hanzi.length) * 100);

  const nextLesson = lessons.find((lesson) => !isLessonCompleted(lesson.id)) ?? null;
  const nextHanzi = hanzi.find((item) => !isHanziMastered(item.char)) ?? hanzi[0];
  const allHanziMastered = mastered === hanzi.length;

  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - startOfYear) / 86400000);
  const phrase = dailyPhrases[dayOfYear % dailyPhrases.length];

  const heroCta = nextLesson
    ? { href: `#/materi/${nextLesson.id}`, label: completed === 0 ? 'Mulai pelajaran pertama' : 'Lanjut belajar' }
    : { href: '#/kuis', label: 'Uji dengan kuis kilat' };

  const nextLessonMarkup = nextLesson
    ? `<a class="next-lesson-card accent-${nextLesson.accent}" href="#/materi/${nextLesson.id}">
        <div class="next-lesson-top">
          <span class="icon-badge accent-${nextLesson.accent}">${icon(nextLesson.icon, 26)}</span>
          <span class="lesson-number">Pelajaran ${nextLesson.number}</span>
          <span class="next-arrow">${icon('arrowUpRight', 18)}</span>
        </div>
        <p class="lesson-kicker">${escapeHtml(nextLesson.subtitle)}</p>
        <h3>${escapeHtml(nextLesson.title)}</h3>
        <p class="next-lesson-desc">${escapeHtml(nextLesson.description)}</p>
        <div class="lesson-meta">
          <span>${icon('clock', 15)} ${nextLesson.duration} menit</span>
          <span>${nextLesson.vocab.length} kosakata</span>
          <span>${hanzi.filter((item) => item.set === nextLesson.hanziSet).length} hanzi</span>
        </div>
        <div class="next-lesson-progress">
          <span>Progres materi</span>
          <strong>${completed} dari ${lessons.length} selesai</strong>
        </div>
        <div class="progress-track"><span class="progress-fill" style="width:${lessonPercent}%"></span></div>
      </a>`
    : `<div class="all-done-card">
        <span class="all-done-seal">${icon('trophy', 30)}</span>
        <h3>Semua pelajaran sudah selesai!</h3>
        <p>Waktunya menguji ingatan dengan kuis kilat atau mengulang hanzi yang masih sulit.</p>
        <div class="all-done-actions">
          <a class="btn btn-primary" href="#/kuis">Mulai kuis ${icon('arrowRight', 16)}</a>
          <a class="btn btn-outline" href="#/materi">Buka materi</a>
        </div>
      </div>`;

  const html = `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> Mandarin untuk pemula</p>
        <h1>Mulai bicara,<br><span class="hero-em">mulai menulis.</span></h1>
        <p class="hero-lead">Belajar Mandarin dari nol lewat pelajaran singkat, latihan menulis Hanzi di layar sentuh, dan kuis yang ramah pemula.</p>
        <div class="hero-actions">
          <a class="btn btn-primary btn-lg" href="${heroCta.href}">${icon(nextLesson ? 'play' : 'quiz', 18)} ${heroCta.label}</a>
          <a class="btn btn-outline btn-lg" href="#/tulis">${icon('brush', 18)} Latihan menulis</a>
        </div>
        <div class="hero-trust">
          <div class="avatar-stack" aria-hidden="true">
            <span class="avatar-red">你</span><span class="avatar-jade">好</span><span class="avatar-gold">学</span>
          </div>
          <p><strong>${lessons.length} pelajaran</strong> terstruktur<br>${hanzi.length} Hanzi dengan panduan goresan</p>
        </div>
      </div>

      <div class="hero-art" aria-hidden="true">
        <div class="hero-sun"></div>
        <span class="hero-glyph hero-glyph-one">学</span>
        <span class="hero-glyph hero-glyph-two">文</span>
        <div class="hero-flashcard">
          <div class="flashcard-top"><span>Pelajaran 1</span><span class="mini-seal">汉</span></div>
          <div class="flashcard-char">你好</div>
          <div class="flashcard-pinyin">nǐ hǎo</div>
          <div class="flashcard-rule"></div>
          <div class="flashcard-meaning">halo · apa kabar?</div>
          <div class="flashcard-dots"><span></span><span></span><span></span></div>
        </div>
        <div class="hero-chip chip-tones">
          <span class="chip-tone tone-1">mā</span><span class="chip-tone tone-2">má</span><span class="chip-tone tone-3">mǎ</span><span class="chip-tone tone-4">mà</span>
        </div>
        <div class="hero-chip chip-practice">
          ${icon('hand', 20)}
          <div><small>Latihan menulis</small><strong>Tebalkan goresan</strong></div>
        </div>
        <div class="hero-sticker">加油！</div>
      </div>
    </section>

    <section class="stats-grid" aria-label="Ringkasan progres belajar">
      ${statCard({
        iconName: 'book',
        accent: 'red',
        label: 'Pelajaran selesai',
        value: completed,
        suffix: `/ ${lessons.length}`,
        note: completed === 0 ? 'Mulai dari pelajaran pertama.' : `${lessonPercent}% materi sudah dipelajari.`,
        percent: lessonPercent,
        delay: 0,
      })}
      ${statCard({
        iconName: 'brush',
        accent: 'jade',
        label: 'Hanzi dikuasai',
        value: mastered,
        suffix: `/ ${hanzi.length}`,
        note: mastered === 0 ? 'Tebalkan hanzi pertamamu.' : `${hanziPercent}% hanzi sudah dikuasai.`,
        percent: hanziPercent,
        delay: 60,
      })}
      ${statCard({
        iconName: 'flame',
        accent: 'gold',
        label: 'Runtunan belajar',
        value: streak,
        suffix: 'hari',
        note: streak === 0 ? 'Selesaikan satu kegiatan hari ini.' : streak === 1 ? 'Besok lanjutkan, ya!' : 'Konsisten itu kuncinya!',
        delay: 120,
      })}
      ${statCard({
        iconName: 'star',
        accent: 'plum',
        label: 'Total XP',
        value: xp,
        suffix: 'XP',
        note: 'Dari pelajaran, hanzi, dan kuis.',
        delay: 180,
      })}
    </section>

    <div class="home-grid">
      <section class="panel home-next reveal">
        <div class="section-head">
          <div>
            <p class="eyebrow">Rencana belajarmu</p>
            <h2>${nextLesson ? 'Lanjutkan dari sini' : 'Perjalananmu belum berakhir'}</h2>
          </div>
          <a class="text-link" href="#/materi">Semua materi ${icon('arrowRight', 16)}</a>
        </div>
        ${nextLessonMarkup}
      </section>

      <section class="panel home-hanzi reveal" style="--delay:80ms">
        <div class="section-head">
          <div>
            <p class="eyebrow">Latihan menulis</p>
            <h2>Hanzi berikutnya</h2>
          </div>
          <span class="soft-count">${mastered}/${hanzi.length}</span>
        </div>
        <div class="hanzi-spotlight">
          <div class="hanzi-spotlight-stage" aria-hidden="true">
            <span class="spotlight-corner tl"></span><span class="spotlight-corner tr"></span>
            <span class="spotlight-corner bl"></span><span class="spotlight-corner br"></span>
            <span class="spotlight-char">${nextHanzi.char}</span>
          </div>
          <div class="hanzi-spotlight-info">
            <div class="spotlight-pinyin">${escapeHtml(nextHanzi.pinyin)}</div>
            <p class="spotlight-meaning">${escapeHtml(nextHanzi.meaning)}</p>
            <p class="spotlight-note">${allHanziMastered ? 'Semua hanzi sudah dikuasai. Ulangi kapan saja untuk menjaga ingatan.' : 'Tebalkan tiap goresan mengikuti panduan di layar. Latihan bisa pakai jari, mouse, atau stylus.'}</p>
            <a class="btn btn-primary" href="${allHanziMastered ? '#/tulis' : `#/tulis/${nextHanzi.set}`}">${icon(allHanziMastered ? 'refresh' : 'brush', 18)} ${allHanziMastered ? 'Ulangi latihan' : 'Mulai menulis'}</a>
          </div>
        </div>
      </section>
    </div>

    <section class="daily-phrase reveal" style="--delay:120ms" aria-labelledby="phrase-heading">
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
        <a href="#/materi/sapaan" class="btn btn-cream">Belajar sapaan ${icon('arrowRight', 16)}</a>
      </div>
    </section>
  `;

  return {
    title: 'Beranda',
    activeNav: 'beranda',
    html,
  };
}
