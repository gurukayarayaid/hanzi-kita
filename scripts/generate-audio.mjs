// Buat berkas audio Mandarin lokal untuk semua teks yang punya tombol suara.
// Simpan ke public/audio/ beserta index.json (peta teks -> nama berkas).
// Jalankan: node scripts/generate-audio.mjs
// Berkas yang sudah ada dipakai ulang, jadi skrip ini aman dijalankan lagi.

import { createHash } from 'node:crypto';
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { lessons, hanzi, stories, dailyPhrases, units } from '../src/data.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'audio');
const indexPath = path.join(outDir, 'index.json');

const CONCURRENCY = 3;
const DELAY_MS = 150;
const MAX_ATTEMPTS = 4;

function collectTexts() {
  const texts = new Set();

  for (const lesson of lessons) {
    for (const word of lesson.vocab) texts.add(word.hanzi);
    if (lesson.speaking?.hanzi) texts.add(lesson.speaking.hanzi);
    if (lesson.tones) for (const tone of lesson.tones) texts.add(tone.word);
    for (const point of [lesson.grammar, ...(lesson.grammarPoints ?? [])]) {
      if (!point) continue;
      for (const example of point.examples) texts.add(example.hanzi);
    }
  }
  for (const item of hanzi) texts.add(item.char);
  for (const story of stories) for (const line of story.lines) texts.add(line.hanzi);
  for (const phrase of dailyPhrases) texts.add(phrase.hanzi);
  for (const unit of units) {
    if (unit.pitStop?.speaking?.hanzi) texts.add(unit.pitStop.speaking.hanzi);
  }

  return [...texts].filter((text) => typeof text === 'string' && text.trim().length > 0);
}

function fileNameFor(text) {
  return `${createHash('sha1').update(text).digest('hex').slice(0, 16)}.mp3`;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

function looksLikeAudio(buffer) {
  if (buffer.length < 500) return false;
  const head = buffer.subarray(0, 3).toString('latin1');
  return head === 'ID3' || buffer[0] === 0xff;
}

async function downloadAudio(text) {
  const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=zh-CN&q=${encodeURIComponent(text)}`;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
          Accept: 'audio/mpeg,*/*',
        },
      });
      if (response.ok) {
        const buffer = Buffer.from(await response.arrayBuffer());
        if (looksLikeAudio(buffer)) return buffer;
      }
    } catch {
      // Coba lagi di bawah.
    }
    await sleep(700 * attempt);
  }
  throw new Error(`Gagal mengunduh audio untuk teks: ${text}`);
}

async function main() {
  await mkdir(outDir, { recursive: true });

  let previousIndex = {};
  try {
    previousIndex = JSON.parse(await readFile(indexPath, 'utf8'));
  } catch {
    previousIndex = {};
  }

  const texts = collectTexts();
  const index = {};
  const todo = [];

  for (const text of texts) {
    const file = previousIndex[text] || fileNameFor(text);
    index[text] = file;
    if (!(await exists(path.join(outDir, file)))) todo.push({ text, file });
  }

  console.log(`Total teks: ${texts.length}. Perlu diunduh: ${todo.length}.`);

  let done = 0;
  let failed = 0;
  let cursor = 0;

  async function worker() {
    while (cursor < todo.length) {
      const item = todo[cursor];
      cursor += 1;
      try {
        const buffer = await downloadAudio(item.text);
        await writeFile(path.join(outDir, item.file), buffer);
        done += 1;
        if (done % 25 === 0 || done === todo.length) {
          console.log(`  ${done}/${todo.length} selesai`);
        }
      } catch (error) {
        failed += 1;
        delete index[item.text];
        console.error(`  ${error.message}`);
      }
      await sleep(DELAY_MS);
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

  // Tulis index setelah semua selesai, diurutkan agar diff stabil.
  const sortedIndex = Object.fromEntries(Object.entries(index).sort(([a], [b]) => a.localeCompare(b, 'zh')));
  await writeFile(indexPath, `${JSON.stringify(sortedIndex, null, 2)}\n`);

  console.log(`Selesai. Berhasil diunduh: ${done}. Gagal: ${failed}. Teks di indeks: ${Object.keys(sortedIndex).length}.`);
  if (failed > 0) process.exitCode = 1;
}

await main();
