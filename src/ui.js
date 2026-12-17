import { icon } from './icons.js';

export function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => {
    switch (char) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      default:
        return '&#39;';
    }
  });
}

/* ---------- Pelafalan: suara sistem, lalu audio lokal sebagai cadangan ---------- */

const AUDIO_BASE = `${import.meta.env.BASE_URL || './'}audio/`;

let cachedVoices = [];
let audioIndex = null;
let audioIndexPromise = null;
let currentAudio = null;

function refreshVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  cachedVoices = window.speechSynthesis.getVoices() || [];
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
}

// Peta teks -> nama berkas audio di public/audio/.
function loadAudioIndex() {
  if (audioIndexPromise) return audioIndexPromise;
  audioIndexPromise = fetch(`${AUDIO_BASE}index.json`)
    .then((response) => (response.ok ? response.json() : {}))
    .then((data) => {
      audioIndex = data && typeof data === 'object' ? data : {};
      return audioIndex;
    })
    .catch(() => {
      audioIndex = {};
      return audioIndex;
    });
  return audioIndexPromise;
}

loadAudioIndex();

function findChineseVoice() {
  if (cachedVoices.length === 0) refreshVoices();
  return (
    cachedVoices.find((voice) => /^zh[-_]CN/i.test(voice.lang)) ||
    cachedVoices.find((voice) => /^zh/i.test(voice.lang)) ||
    cachedVoices.find((voice) => /chinese|mandarin|中文|普通话/i.test(voice.name)) ||
    null
  );
}

function cleanForSpeech(text) {
  return String(text)
    .replace(/[？?！!。，,、；;：:]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stopLocalAudio() {
  if (!currentAudio) return;
  try {
    currentAudio.pause();
  } catch {
    // Abaikan bila elemen audio sudah tidak aktif.
  }
  currentAudio = null;
}

function speakWithSynthesis(clean, voice) {
  if (
    typeof window === 'undefined' ||
    !('speechSynthesis' in window) ||
    typeof window.SpeechSynthesisUtterance === 'undefined'
  ) {
    return false;
  }

  try {
    stopLocalAudio();
    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = 'zh-CN';
    utterance.rate = 0.78;
    utterance.pitch = 1;
    if (voice) utterance.voice = voice;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

// Putar audio lokal. Mengembalikan true bila berkas untuk teks ini tersedia.
function playLocalAudio(text) {
  const file = audioIndex ? audioIndex[text] : null;
  if (!file || typeof window === 'undefined' || typeof window.Audio !== 'function') return false;

  try {
    stopLocalAudio();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    const audio = new window.Audio(`${AUDIO_BASE}${file}`);
    currentAudio = audio;
    audio.addEventListener('ended', () => {
      if (currentAudio === audio) currentAudio = null;
    });
    const started = audio.play();
    if (started && typeof started.catch === 'function') {
      started.catch(() => {
        if (currentAudio === audio) currentAudio = null;
      });
    }
    return true;
  } catch {
    return false;
  }
}

export function speak(text) {
  const raw = String(text ?? '').trim();
  const clean = cleanForSpeech(raw);
  if (!clean) return false;

  const canSynthesize =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined';
  const chineseVoice = canSynthesize ? findChineseVoice() : null;

  // 1. Perangkat punya suara Mandarin: pakai suara sistem.
  if (chineseVoice) return speakWithSynthesis(clean, chineseVoice);

  // 2. Tidak ada suara Mandarin: pakai audio lokal sebagai cadangan.
  if (audioIndex === null) {
    // Indeks audio masih dimuat. Putar begitu siap.
    loadAudioIndex().then((index) => {
      if (index[raw] || index[clean]) {
        playLocalAudio(index[raw] ? raw : clean);
      } else if (canSynthesize) {
        speakWithSynthesis(clean, null);
      }
    });
    return true;
  }

  if (playLocalAudio(raw) || (clean !== raw && playLocalAudio(clean))) return true;

  // 3. Audio lokal tidak tersedia untuk teks ini: coba suara sistem apa adanya.
  if (canSynthesize) return speakWithSynthesis(clean, null);
  return false;
}

export function speakButton(text, { label = '', extraClass = '' } = {}) {
  const hasLabel = Boolean(label);
  return `<button type="button" class="speak-btn ${hasLabel ? 'speak-btn-label' : ''} ${extraClass}" data-speak="${escapeHtml(text)}" aria-label="Dengarkan pelafalan ${escapeHtml(text)}" title="Dengarkan pelafalan">${icon('volume', 18)}${hasLabel ? `<span>${escapeHtml(label)}</span>` : ''}</button>`;
}

/* ---------- Notifikasi singkat ---------- */

export function showToast(message, tone = 'default') {
  const region = document.getElementById('toast-region');
  if (!region) return;
  const toast = document.createElement('div');
  toast.className = `toast toast-${tone}`;
  toast.setAttribute('role', 'status');
  toast.innerHTML = `${icon(tone === 'success' ? 'check' : tone === 'error' ? 'close' : 'sparkles', 18)}<span>${escapeHtml(message)}</span>`;
  region.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('is-visible'));
  window.setTimeout(() => {
    toast.classList.remove('is-visible');
    window.setTimeout(() => toast.remove(), 260);
  }, 3200);
}

/* ---------- Dialog konfirmasi ---------- */

export function openConfirmDialog({
  title,
  message,
  confirmText = 'Ya, lanjutkan',
  cancelText = 'Batal',
  danger = false,
}) {
  return new Promise((resolve) => {
    const root = document.getElementById('dialog-root') || document.body;
    const overlay = document.createElement('div');
    overlay.className = 'dialog-backdrop';
    overlay.innerHTML = `
      <div class="dialog-card" role="alertdialog" aria-modal="true" aria-labelledby="dialog-title" aria-describedby="dialog-desc">
        <div class="dialog-icon ${danger ? 'is-danger' : ''}">${icon(danger ? 'refresh' : 'bulb', 22)}</div>
        <h2 id="dialog-title">${escapeHtml(title)}</h2>
        <p id="dialog-desc">${escapeHtml(message)}</p>
        <div class="dialog-actions">
          <button type="button" class="btn btn-outline" data-dialog-action="cancel">${escapeHtml(cancelText)}</button>
          <button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-dialog-action="confirm">${escapeHtml(confirmText)}</button>
        </div>
      </div>`;

    const previouslyFocused = document.activeElement;
    const close = (result) => {
      document.removeEventListener('keydown', onKeydown);
      overlay.remove();
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus?.();
      resolve(result);
    };
    const onKeydown = (event) => {
      if (event.key === 'Escape') close(false);
    };

    overlay.addEventListener('click', (event) => {
      if (event.target === overlay) close(false);
      const button = event.target.closest('[data-dialog-action]');
      if (button) close(button.dataset.dialogAction === 'confirm');
    });
    document.addEventListener('keydown', onKeydown);
    document.body.appendChild(overlay);
    overlay.querySelector('[data-dialog-action="confirm"]')?.focus();
  });
}
