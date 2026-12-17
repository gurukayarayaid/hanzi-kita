import { allVocab } from '../data.js';
import {
  getState,
  recordQuiz,
  recordVocabAnswer,
  recordReviewSession,
} from '../store.js';
import { reviewWords, reviewSummary } from '../srs.js';
import { icon } from '../icons.js';
import { speakButton, escapeHtml } from '../ui.js';

const TOTAL_QUESTIONS = 10;
const XP_PER_CORRECT = 2;
const KEYS = ['A', 'B', 'C', 'D'];

const TYPE_META = {
  meaning: { eyebrow: 'Arti kata', prompt: 'Apa arti kata ini?' },
  pinyin: { eyebrow: 'Pelafalan', prompt: 'Bagaimana cara membaca kata ini?' },
  hanzi: { eyebrow: 'Bentuk hanzi', prompt: 'Hanzi mana yang sesuai dengan arti ini?' },
};

const MODE_META = {
  kilat: {
    title: 'Kuis Kilat',
    eyebrow: 'Kuis kilat',
    heading: 'Uji ingatan,<br><span class="text-accent">tanpa tekanan.</span>',
    lead: 'Sepuluh soal acak tentang arti, pinyin, dan bentuk hanzi. Tidak ada batas waktu, jadi nikmati prosesnya.',
  },
  ulangi: {
    title: 'Ulangi Terarah',
    eyebrow: 'Ulangi terarah',
    heading: 'Ulangi kata yang<br><span class="text-accent">paling perlu diingat.</span>',
    lead: 'Kata yang pernah salah atau belum pernah benar muncul lebih dulu. Kata yang sudah benar dijadwalkan ulang 1, 3, 7, 14, atau 30 hari kemudian.',
  },
};

function shuffle(items) {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function uniqueValues(pool, field) {
  const seen = new Set();
  const values = [];
  for (const item of pool) {
    const key = String(item[field]).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    values.push(item[field]);
  }
  return values;
}

function uniqueByHanzi(words) {
  const seen = new Set();
  const out = [];
  for (const word of words) {
    if (seen.has(word.hanzi)) continue;
    seen.add(word.hanzi);
    out.push(word);
  }
  return out;
}

function buildQuestions(mode) {
  const allUnique = uniqueByHanzi(shuffle(allVocab));
  // Mode ulangi: kata dipilih lewat jadwal pengulangan berjeda.
  const chosen =
    mode === 'ulangi'
      ? uniqueByHanzi(reviewWords(TOTAL_QUESTIONS))
      : allUnique.slice(0, TOTAL_QUESTIONS);

  const types = shuffle(chosen.map((_, index) => ['meaning', 'pinyin', 'hanzi'][index % 3]));

  return chosen.map((word, index) => {
    const type = types[index];
    const field = type;
    const correctValue = word[field];
    const distractors = shuffle(
      uniqueValues(allUnique, field).filter(
        (value) => String(value).toLowerCase() !== String(correctValue).toLowerCase(),
      ),
    ).slice(0, 3);

    const options = shuffle([correctValue, ...distractors]).map((value) => ({
      text: value,
      correct: value === correctValue,
    }));

    return {
      word,
      type,
      ...TYPE_META[type],
      options,
    };
  });
}

function headStatsHtml(isReview, summary) {
  if (isReview) {
    return `
      <div class="quiz-stats panel">
        <div class="quiz-stat">
          <span class="stat-icon accent-red">${icon('refresh', 20)}</span>
          <div><span class="stat-label">Pernah salah</span><strong>${summary.wrong} kata</strong></div>
        </div>
        <div class="quiz-stat">
          <span class="stat-icon accent-jade">${icon('target', 20)}</span>
          <div><span class="stat-label">Belum pernah benar</span><strong>${summary.neverCorrect} kata</strong></div>
        </div>
      </div>`;
  }

  return `
    <div class="quiz-stats panel">
      <div class="quiz-stat">
        <span class="stat-icon accent-gold">${icon('trophy', 20)}</span>
        <div><span class="stat-label">Skor terbaik</span><strong data-quiz-best>${getState().quizBest} / ${TOTAL_QUESTIONS}</strong></div>
      </div>
      <div class="quiz-stat">
        <span class="stat-icon accent-jade">${icon('refresh', 20)}</span>
        <div><span class="stat-label">Sudah dicoba</span><strong><span data-quiz-attempts>${getState().quizAttempts}</span> kali</strong></div>
      </div>
    </div>`;
}

export function renderQuiz(mode = 'kilat') {
  const isReview = mode === 'ulangi';
  const meta = isReview ? MODE_META.ulangi : MODE_META.kilat;
  const summary = isReview ? reviewSummary() : null;

  const html = `
    <section class="page-head quiz-head">
      <div class="page-head-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> ${meta.eyebrow}</p>
        <h1>${meta.heading}</h1>
        <p class="page-lead">${meta.lead}</p>
      </div>
      ${headStatsHtml(isReview, summary)}
    </section>
    <div data-quiz></div>`;

  return {
    title: meta.title,
    activeNav: 'ulangi',
    html,
    mount(root) {
      const container = root.querySelector('[data-quiz]');
      let questions = [];
      let index = 0;
      let score = 0;
      let answered = false;
      let selectedIndex = null;

      const updateHeaderStats = () => {
        if (isReview) return;
        const state = getState();
        const bestEl = root.querySelector('[data-quiz-best]');
        const attemptsEl = root.querySelector('[data-quiz-attempts]');
        if (bestEl) bestEl.textContent = `${state.quizBest} / ${TOTAL_QUESTIONS}`;
        if (attemptsEl) attemptsEl.textContent = String(state.quizAttempts);
      };

      const showEmpty = () => {
        container.innerHTML = `
          <section class="empty-state panel">
            <span class="empty-icon">${icon('refresh', 34)}</span>
            <p class="eyebrow">Belum ada kata untuk diulang</p>
            <h1>Selesaikan satu pelajaran dulu.</h1>
            <p>Setelah itu, kosakata dari pelajaran yang selesai muncul di sini dan dijadwalkan ulang secara bertahap.</p>
            <a class="btn btn-primary" href="#/belajar">${icon('map', 18)} Ke jalur belajar</a>
          </section>`;
      };

      const showIntro = () => {
        const state = getState();
        const introArt = `
            <div class="quiz-intro-art" aria-hidden="true">
              <span class="quiz-art-circle"></span>
              <span class="quiz-art-char" lang="zh-CN">问</span>
              <span class="quiz-art-chip chip-a">nǐ hǎo</span>
              <span class="quiz-art-chip chip-b" lang="zh-CN">谢谢</span>
              <span class="quiz-art-spark">✦</span>
            </div>`;

        if (isReview) {
          const plan = reviewSummary();
          if (plan.total === 0) {
            showEmpty();
            return;
          }
          container.innerHTML = `
            <div class="quiz-intro panel reveal">
              ${introArt}
              <div class="quiz-intro-copy">
                <p class="eyebrow">Pengulangan berjeda</p>
                <h2>Kata yang perlu diulang</h2>
                <p>Kata yang pernah salah dan belum pernah benar muncul lebih dulu. Setiap jawaban benar menjadwalkan kata itu untuk diulang nanti.</p>
                <ul class="quiz-facts">
                  <li>${icon('check', 15)} ${plan.planned} kata dalam sesi ini</li>
                  <li>${icon('refresh', 15)} ${plan.wrong} kata pernah salah</li>
                  <li>${icon('target', 15)} ${plan.neverCorrect} kata belum pernah benar</li>
                  <li>${icon('star', 15)} +${XP_PER_CORRECT} XP untuk setiap jawaban benar</li>
                </ul>
                <button type="button" class="btn btn-primary btn-lg" data-quiz-action="start">Mulai ulangi ${icon('arrowRight', 18)}</button>
              </div>
            </div>`;
          return;
        }

        container.innerHTML = `
          <div class="quiz-intro panel reveal">
            ${introArt}
            <div class="quiz-intro-copy">
              <p class="eyebrow">Siap? Santai saja</p>
              <h2>Seberapa kuat ingatanmu?</h2>
              <p>Sepuluh soal acak dari seluruh kosakata. Kamu akan menebak arti, membaca pinyin, dan mengenali bentuk hanzi.</p>
              <ul class="quiz-facts">
                <li>${icon('check', 15)} ${TOTAL_QUESTIONS} soal pilihan ganda</li>
                <li>${icon('star', 15)} +${XP_PER_CORRECT} XP untuk setiap jawaban benar</li>
                <li>${icon('trophy', 15)} Skor terbaik saat ini: <strong>${state.quizBest} / ${TOTAL_QUESTIONS}</strong></li>
              </ul>
              <button type="button" class="btn btn-primary btn-lg" data-quiz-action="start">Mulai kuis ${icon('arrowRight', 18)}</button>
            </div>
          </div>`;
      };

      const showQuestion = () => {
        const question = questions[index];
        const { word, type } = question;
        const isLast = index === questions.length - 1;
        const isCorrect = answered && selectedIndex === question.options.findIndex((option) => option.correct);
        const optionClass = type === 'hanzi' ? 'is-hanzi' : type === 'pinyin' ? 'is-pinyin' : '';

        const optionsMarkup = question.options
          .map((option, optionIndex) => {
            let stateClass = '';
            let mark = '';
            if (answered) {
              if (option.correct) {
                stateClass = 'is-correct';
                mark = icon('check', 18);
              } else if (optionIndex === selectedIndex) {
                stateClass = 'is-wrong';
                mark = icon('close', 18);
              } else {
                stateClass = 'is-dimmed';
              }
            }
            return `
              <button type="button" class="quiz-option ${optionClass} ${stateClass}" data-quiz-action="answer" data-index="${optionIndex}" ${answered ? 'disabled' : ''}>
                <span class="option-key">${KEYS[optionIndex]}</span>
                <span class="option-text" ${type === 'hanzi' ? 'lang="zh-CN"' : ''}>${escapeHtml(option.text)}</span>
                <span class="option-mark">${mark}</span>
              </button>`;
          })
          .join('');

        const promptVisual =
          type === 'hanzi'
            ? `<div class="quiz-quote">“${escapeHtml(word.meaning)}”</div>`
            : `<div class="quiz-hanzi ${word.hanzi.length > 2 ? 'is-long' : ''}" lang="zh-CN">${escapeHtml(word.hanzi)}</div>`;

        const feedbackMarkup = answered
          ? `
            <div class="feedback-card ${isCorrect ? 'is-correct' : 'is-wrong'}" role="status">
              <span class="feedback-icon">${icon(isCorrect ? 'check' : 'close', 20)}</span>
              <div class="feedback-copy">
                <strong>${isCorrect ? 'Tepat sekali!' : 'Belum tepat.'}</strong>
                <p><span lang="zh-CN">${escapeHtml(word.hanzi)}</span> <em>(${escapeHtml(word.pinyin)})</em> berarti “${escapeHtml(word.meaning)}”.</p>
                <p class="feedback-example"><span lang="zh-CN">${escapeHtml(word.example)}</span> — ${escapeHtml(word.exampleMeaning)}</p>
              </div>
              ${speakButton(word.hanzi)}
              <button type="button" class="btn btn-primary" data-quiz-action="next">
                ${isLast ? 'Lihat hasil' : 'Soal berikutnya'} ${icon('arrowRight', 16)}
              </button>
            </div>`
          : '';

        container.innerHTML = `
          <section class="quiz-card panel" aria-labelledby="quiz-question">
            <div class="quiz-top">
              <span class="quiz-counter">Soal <strong>${index + 1}</strong> dari ${questions.length}</span>
              <span class="quiz-score">${icon('star', 15)} <span>${score} benar</span></span>
            </div>
            <div class="progress-track progress-thin"><span class="progress-fill" style="width:${(index / questions.length) * 100}%"></span></div>

            <div class="quiz-prompt">
              <p class="eyebrow">${question.eyebrow}</p>
              <h2 id="quiz-question">${escapeHtml(question.prompt)}</h2>
              ${promptVisual}
              ${type === 'hanzi' ? '<p class="quiz-helper">Pilih hanzi yang tepat.</p>' : '<p class="quiz-helper">Pilih satu jawaban yang paling tepat.</p>'}
            </div>

            <div class="quiz-options" role="group" aria-label="Pilihan jawaban">${optionsMarkup}</div>
            ${feedbackMarkup}
          </section>`;
      };

      const startQuiz = () => {
        questions = buildQuestions(isReview ? 'ulangi' : 'kilat');
        if (questions.length === 0) {
          showEmpty();
          return;
        }
        index = 0;
        score = 0;
        answered = false;
        selectedIndex = null;
        showQuestion();
      };

      const answer = (optionIndex) => {
        if (answered) return;
        const question = questions[index];
        answered = true;
        selectedIndex = optionIndex;
        const correct = Boolean(question.options[optionIndex]?.correct);
        if (correct) score += 1;
        // Simpan benar/salah tiap kosakata, baik di kuis kilat maupun ulangi terarah.
        recordVocabAnswer(question.word.id, correct);
        showQuestion();
        container.querySelector('[data-quiz-action="next"]')?.focus({ preventScroll: true });
      };

      const finishQuiz = () => {
        let isNewBest = false;
        if (isReview) {
          recordReviewSession(score);
        } else {
          ({ isNewBest } = recordQuiz(score));
          updateHeaderStats();
        }

        const state = getState();
        const total = questions.length;
        const xp = score * XP_PER_CORRECT;
        const percent = Math.round((score / total) * 100);
        let title = 'Tidak apa-apa, coba lagi!';
        let message = isReview
          ? 'Kata yang tadi salah akan muncul lagi di sesi berikutnya. Ulangi sebentar lagi, ya.'
          : 'Tidak masalah. Baca ulang kosakata dan pinyin di halaman Materi, lalu coba kuis lagi.';
        if (percent === 100) {
          title = 'Sempurna!';
          message = isReview
            ? 'Semua kata benar. Kata-kata ini akan diulang lagi sesuai jadwal.'
            : 'Semua jawaban benar. Kosakata dan pinyinmu sudah makin kuat.';
        } else if (percent >= 80) {
          title = 'Luar biasa!';
          message = isReview
            ? 'Hampir sempurna! Kata yang tadi keliru akan segera muncul lagi.'
            : 'Hampir sempurna! Pelajari lagi soal yang tadi keliru, lalu coba lagi.';
        } else if (percent >= 60) {
          title = 'Kerja bagus!';
          message = isReview
            ? 'Dasarnya sudah kuat. Kata yang tadi keliru akan segera muncul lagi.'
            : 'Dasarnya sudah kuat. Baca ulang beberapa kosakata, lalu ulangi kuis.';
        }

        container.innerHTML = `
          <section class="quiz-result panel reveal" aria-labelledby="result-title">
            <div class="result-ring" style="--value:${percent * 3.6}deg" role="img" aria-label="Skor ${score} dari ${total}">
              <div class="ring-inner"><strong>${score}</strong><span>/ ${total}</span></div>
            </div>
            <div class="result-copy">
              <p class="eyebrow">${isReview ? 'Ulangi terarah selesai' : 'Kuis selesai'}</p>
              <h2 id="result-title">${title}</h2>
              <p>${message}</p>
              <div class="result-badges">
                <span class="badge-xp">${icon('star', 15)} +${xp} XP</span>
                ${isReview ? '' : isNewBest ? `<span class="badge-new">${icon('trophy', 15)} Rekor baru!</span>` : ''}
                ${
                  isReview
                    ? `<span>${state.reviewSessions} sesi ulangi selesai</span>`
                    : `<span>Skor terbaik ${state.quizBest} / ${total}</span>`
                }
              </div>
              <div class="result-actions">
                <button type="button" class="btn btn-primary" data-quiz-action="restart">${icon('refresh', 18)} ${isReview ? 'Ulangi sesi' : 'Ulangi kuis'}</button>
                <a class="btn btn-outline" href="${isReview ? '#/ulangi' : '#/materi'}">${isReview ? 'Kembali ke Ulangi' : 'Kembali ke materi'}</a>
              </div>
            </div>
          </section>`;
      };

      const onClick = (event) => {
        const button = event.target.closest('[data-quiz-action]');
        if (!button) return;
        const action = button.dataset.quizAction;
        if (action === 'start' || action === 'restart') {
          startQuiz();
        } else if (action === 'answer') {
          answer(Number(button.dataset.index));
        } else if (action === 'next') {
          if (!answered) return;
          if (index === questions.length - 1) {
            finishQuiz();
          } else {
            index += 1;
            answered = false;
            selectedIndex = null;
            showQuestion();
          }
        }
      };

      container.addEventListener('click', onClick);
      showIntro();

      return () => container.removeEventListener('click', onClick);
    },
  };
}
