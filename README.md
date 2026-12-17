# Hanzi Kita

Aplikasi web statis untuk belajar bahasa Mandarin dari nol. Materi berbahasa Indonesia, latihan menulis Hanzi di layar sentuh dengan panduan tebalkan, dan kuis kosakata.

Tidak ada server atau basis data. Semua progres belajar disimpan di `localStorage` perangkat pengguna.

## Fitur

- **Menu bawah bergaya aplikasi ponsel**: Belajar, Ulangi, Cerita, dan Profil.
- **Alur belajar mirip HelloChinese**: kursus pinyin dulu, lalu bab berisi pelajaran pendek, dan tiap bab ditutup dengan **Pit stop** (satu bab cerita, satu latihan bicara, dan ulangan kosakata lama).
- **Jalur belajar bertahap**: 7 bab berisi 15 pelajaran. Bab 1–4 memuat materi dasar (Pinyin & Nada, Sapaan, Keluarga & Hewan, Makanan & Angka, Waktu & Tanggal). Bab 5–7 melengkapi materi dengan rangkuman Mandarin Dasar: Tata Bahasa Dasar, Aspek Waktu & Kata Kerja Bantu, Kata Penghubung & Kalimat Majemuk, Percakapan di Restoran, Kata Kerja Umum, Kata Sifat Umum, dan Kata Tanya. Pelajaran berikutnya terbuka setelah pelajaran sebelumnya selesai.
- **Cerita pendek**: 7 dialog singkat yang berlanjut dari bab ke bab dan memakai kosakata yang sudah dipelajari.
- **155 kosakata** dengan pinyin, arti, contoh kalimat, terjemahan, dan tombol pelafalan.
- **Pelafalan selalu berbunyi**: aplikasi memakai suara Mandarin bawaan perangkat bila ada. Bila perangkat tidak punya suara Mandarin, tombol suara memutar audio lokal dari `public/audio/` (368 berkas MP3 untuk kosakata, contoh kalimat, frasa, nada, cerita, dan hanzi).
- **Peta bunyi dan peta nada**: awalan, akhiran, bunyi yang mirip, serta nada 1–4 untuk pelajaran Pinyin.
- **Latihan bicara**: setiap pelajaran dan setiap Pit stop menampilkan satu frasa untuk diucapkan, lengkap dengan contoh suara dan tombol tanda selesai manual.
- **Tulis Hanzi**: 109 karakter dengan data goresan yang disimpan lokal di proyek.
  - Mode **Tebalkan**: garis bayangan karakter tetap terlihat sebagai panduan.
  - Mode **Uji ingatan**: garis bantuan disembunyikan.
  - Petunjuk goresan, animasi urutan goresan, hitungan kesalahan, dan umpan balik setelah selesai.
  - Bisa ditulis dengan jari atau stylus di ponsel/tablet, atau dengan mouse di komputer.
- **Kuis kilat**: 10 soal acak pilihan ganda tentang arti, pinyin, dan bentuk hanzi.
- **Ulangi terarah (pengulangan berjeda)**: aplikasi mencatat benar/salah tiap kosakata. Halaman Ulangi lalu memprioritaskan kata yang pernah salah atau belum pernah benar, dan menjadwalkan kata yang sudah benar untuk diulang 1, 3, 7, 14, atau 30 hari kemudian.
- **Progres belajar**: pelajaran selesai, hanzi dikuasai, XP, skor terbaik kuis, dan runtunan hari belajar.
- **Tampilan responsif** untuk ponsel, tablet, dan desktop.
- **Siap GitHub Pages** dengan alamat relatif (`base: './'`), jadi situs berjalan di subfolder seperti `/hanzi-kita/`.

## Menjalankan di komputer

Prasyarat: Node.js `20.19+` atau `22.12+` (disarankan versi 24) dan npm.

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite, biasanya `http://127.0.0.1:5173`.

Untuk mencoba hasil produksi:

```bash
npm run build
npm run preview
```

## Publikasi ke GitHub Pages

Situs terbit di <https://gurukayarayaid.github.io/hanzi-kita/>.

Branch `main` berisi kode sumber. Branch `gh-pages` berisi hasil build, dan GitHub Pages menyajikan isi branch itu.

### Memperbarui situs

Setiap kali materi atau tampilan diubah, bangun ulang lalu unggah hasil build:

```bash
npm run build
TMP=$(mktemp -d)
cp -r dist/. "$TMP/"
cd "$TMP"
git init -b gh-pages
git add -A
git commit -m "Bangun situs"
git push -f https://github.com/gurukayarayaid/hanzi-kita.git gh-pages
```

Tunggu satu sampai dua menit, lalu muat ulang situs.

### Deploy otomatis dengan GitHub Actions (opsional)

Proyek ini menyertakan `.github/workflows/deploy.yml`. Workflow itu baru bisa di-push jika akun `gh` punya izin `workflow`:

```bash
gh auth refresh -h github.com -s workflow
git add -f .github/workflows/deploy.yml
git commit -m "Tambah workflow deploy"
git push
```

Setelah itu, ubah **Settings → Pages → Source** menjadi **GitHub Actions**. Workflow memakai `npm ci`, jadi `package-lock.json` harus ikut di-commit.

## Unduh APK Android

APK Android (debug) tersedia di halaman rilis: <https://github.com/gurukayarayaid/hanzi-kita/releases/latest>. Unduh `HanziKita.apk`, lalu izinkan pemasangan dari sumber tidak dikenal di ponsel. APK dibangun otomatis oleh workflow `.github/workflows/build-apk.yml` setiap push ke `main`.

## Mengubah materi

- **Pelajaran, bab (`units` berisi `lessonIds` dan `pitStop`), cerita (`stories`), kosakata, frasa latihan bicara (`speaking`), peta bunyi (`soundBoard`), dan daftar hanzi** ada di `src/data.js`. Materi tambahan dari `mandarin_dasar_v2.docx` ada di `src/data-tambahan.js` dan digabung ke `src/data.js`. Pelajaran dengan banyak pola kalimat memakai `grammarPoints`.
- **Data goresan hanzi** ada di `public/hanzi-data/{hanzi}.json`. Data ini berasal dari paket npm `hanzi-writer-data`. Jika menambah karakter baru, tambahkan juga entri karakter di `src/data.js` dan salin file JSON-nya ke folder tersebut.
- **Tampilan** ada di `src/styles.css` dan file-file di `src/views/`.
- **Progres dan XP** diatur di `src/store.js`.

## Struktur proyek

```text
.
├─ .github/workflows/deploy.yml   # Deploy otomatis (opsional, lihat bagian publikasi)
├─ index.html
├─ public/
│  ├─ favicon.svg
│  ├─ .nojekyll
│  ├─ audio/                      # MP3 pelafalan lokal + index.json
│  └─ hanzi-data/                 # 109 data goresan + lisensi Arphic
├─ scripts/
│  └─ generate-audio.mjs          # Pembuat audio pelafalan lokal
├─ src/
│  ├─ main.js                     # Router hash dan kerangka halaman
│  ├─ data.js                     # Materi pelajaran dan daftar hanzi
│  ├─ data-tambahan.js            # Materi tambahan dari rangkuman Mandarin Dasar v2
│  ├─ store.js                    # Progres di localStorage
│  ├─ srs.js                      # Pengulangan berjeda: pilih kata yang perlu diulang
│  ├─ ui.js                       # Suara, toast, dialog
│  ├─ icons.js                    # Ikon SVG
│  ├─ styles.css
│  └─ views/
│     ├─ path.js                  # Jalur belajar per bab
│     ├─ lessons.js               # Daftar materi dan detail pelajaran
│     ├─ review.js                # Halaman Ulangi
│     ├─ stories.js               # Daftar dan isi cerita
│     ├─ profile.js               # Halaman Profil
│     ├─ writing.js               # Latihan menulis hanzi
│     └─ quiz.js                  # Kuis kilat
├─ package.json
└─ vite.config.js
```

## Catatan

- Navigasi memakai hash (`#/belajar`, `#/ulangi`, `#/ulangi/fokus`, `#/cerita`, `#/profil`, `#/materi`, `#/materi/{id}`, `#/cerita/{id}`, `#/tulis`, `#/kuis`), sehingga halaman aman dimuat ulang di GitHub Pages tanpa pengaturan rewrite.
- **Latihan bicara** dan **Pit stop** tidak merekam atau memeriksa suara. Pengguna mendengar contoh, mengucapkan frasa, lalu menekan tombol tanda selesai sendiri. Frasa pelajaran ada di kolom `speaking` tiap pelajaran, sedangkan frasa Pit stop ada di `units[].pitStop.speaking` di `src/data.js`.
- **Pit stop** adalah penutup tiap bab di halaman Belajar. Isinya cerita bab itu, satu frasa latihan bicara, dan daftar kosakata lama untuk diulang. Tanda selesainya disimpan di `localStorage` sebagai `pitStopsDone`.
- **Pelafalan** memakai Web Speech API bawaan browser (`speechSynthesis`, bahasa `zh-CN`) bila perangkat punya suara Mandarin. Bila tidak ada, aplikasi memutar audio lokal dari `public/audio/` yang dipetakan lewat `public/audio/index.json`. Untuk membuat ulang audio setelah menambah teks baru, jalankan `node scripts/generate-audio.mjs`; berkas yang sudah ada dipakai ulang.
- **Progres** hanya tersimpan di browser yang dipakai. Membuka di perangkat lain akan mulai dari nol. Tombol **Atur ulang progres** ada di bagian bawah halaman.
- Latihan menulis membutuhkan JavaScript aktif dan koneksi saat pertama memuat halaman (untuk mengambil berkas aplikasi dan data goresan).

## Kredit dan lisensi pihak ketiga

- [Hanzi Writer](https://hanziwriter.org/) oleh David Chanin — lisensi MIT. Dipakai untuk animasi urutan goresan dan pemeriksaan goresan pada mode latihan.
- [Hanzi Writer Data](https://github.com/chanind/hanzi-writer-data), diturunkan dari proyek [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) — lisensi [Arphic Public License](public/hanzi-data/ARPHICPL.TXT).

Salinan lisensi Arphic disertakan di `public/hanzi-data/ARPHICPL.TXT`. Lihat juga `THIRD_PARTY_NOTICES.md`.
