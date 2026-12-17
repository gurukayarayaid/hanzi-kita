// Pengulangan berjeda: pilih kosakata yang perlu diulang lebih dulu.
// Kata yang pernah salah dan belum pernah benar ada di urutan teratas.

import { allVocab, lessons } from './data.js';
import { getState, getVocabStats, todayKey } from './store.js';

export const REVIEW_LIMIT = 10;

const lessonOrder = new Map(lessons.map((lesson, index) => [lesson.id, index]));

function isDue(stat, today) {
  return stat.due ? stat.due <= today : true;
}

// Urutan prioritas: angka tier kecil berarti lebih perlu diulang.
function rankOf(stat, today) {
  if (!stat || (stat.correct === 0 && stat.wrong === 0)) {
    // Belum pernah dijawab.
    return { tier: 3, weight: 0, due: '9999-12-31' };
  }
  if (stat.wrong > 0 && stat.correct === 0) {
    // Pernah salah dan belum pernah benar.
    return { tier: 0, weight: stat.wrong, due: stat.due ?? '0000-00-00' };
  }
  if (isDue(stat, today) && stat.wrong > 0) {
    // Jatuh tempo dan pernah salah.
    return { tier: 1, weight: stat.wrong, due: stat.due ?? '0000-00-00' };
  }
  if (isDue(stat, today)) {
    // Jatuh tempo, sudah pernah benar.
    return { tier: 2, weight: 0, due: stat.due ?? '0000-00-00' };
  }
  // Belum jatuh tempo.
  return { tier: 4, weight: stat.wrong, due: stat.due ?? '9999-12-31' };
}

// Hanya kosakata dari pelajaran yang sudah selesai. Satu hanzi cukup muncul sekali.
function rankedItems() {
  const today = todayKey();
  const stats = getVocabStats();
  const completed = new Set(getState().completedLessons);
  if (completed.size === 0) return { items: [], today };

  const items = [];
  for (const word of allVocab) {
    if (!completed.has(word.lessonId)) continue;
    const stat = stats[word.id] ? { ...stats[word.id] } : null;
    items.push({
      word,
      stat,
      rank: rankOf(stat, today),
      order: lessonOrder.get(word.lessonId) ?? 0,
    });
  }

  items.sort(
    (a, b) =>
      a.rank.tier - b.rank.tier ||
      b.rank.weight - a.rank.weight ||
      String(a.rank.due).localeCompare(String(b.rank.due)) ||
      a.order - b.order,
  );

  const seen = new Set();
  const unique = [];
  for (const item of items) {
    if (seen.has(item.word.hanzi)) continue;
    seen.add(item.word.hanzi);
    unique.push(item);
  }
  return { items: unique, today };
}

export function reviewWords(limit = REVIEW_LIMIT) {
  return rankedItems()
    .items.slice(0, limit)
    .map((item) => item.word);
}

export function reviewSummary(limit = REVIEW_LIMIT) {
  const { items, today } = rankedItems();
  let wrong = 0;
  let neverCorrect = 0;
  let dueNow = 0;
  const hardest = [];

  for (const { word, stat } of items) {
    if (!stat || (stat.correct === 0 && stat.wrong === 0)) {
      neverCorrect += 1;
      continue;
    }
    if (stat.wrong > 0) wrong += 1;
    if (stat.correct === 0) neverCorrect += 1;
    if (stat.wrong > 0 && isDue(stat, today)) dueNow += 1;
    if (stat.wrong > 0) hardest.push({ word, stat });
  }

  hardest.sort(
    (a, b) => b.stat.wrong - a.stat.wrong || a.stat.correct - b.stat.correct || 0,
  );

  return {
    total: items.length,
    wrong,
    neverCorrect,
    dueNow,
    planned: Math.min(limit, items.length),
    hardest: hardest.slice(0, 5).map(({ word, stat }) => ({
      hanzi: word.hanzi,
      pinyin: word.pinyin,
      meaning: word.meaning,
      wrong: stat.wrong,
      correct: stat.correct,
    })),
  };
}
