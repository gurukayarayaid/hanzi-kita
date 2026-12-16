# Hanzi Kita

Aplikasi web statis untuk belajar bahasa Mandarin dari nol. Materi berbahasa Indonesia, latihan menulis Hanzi di layar sentuh dengan panduan tebalkan, dan kuis kosakata.

Tidak ada server atau basis data. Semua progres belajar disimpan di `localStorage` perangkat pengguna.

## Fitur

- **6 pelajaran terstruktur**: Pinyin & Nada, Sapaan Pertama, Angka 1–10, Keluarga & Teman, Makan & Minum, serta Waktu & Sehari-hari.
- **50 kosakata** dengan pinyin, arti, contoh kalimat, terjemahan, dan tombol pelafalan.
- **Peta nada** interaktif untuk membedakan nada 1–4.
- **Tulis Hanzi**: 38 karakter dengan data goresan yang disimpan lokal di proyek.
  - Mode **Tebalkan**: garis bayangan karakter tetap terlihat sebagai panduan.
  - Mode **Uji ingatan**: garis bantuan disembunyikan.
  - Petunjuk goresan, animasi urutan goresan, hitungan kesalahan, dan umpan balik setelah selesai.
  - Bisa ditulis dengan jari atau stylus di ponsel/tablet, atau dengan mouse di komputer.
- **Kuis kilat**: 10 soal acak pilihan ganda tentang arti, pinyin, dan bentuk hanzi.
- **Progres belajar**: pelajaran selesai, hanzi dikuasai, XP, skor terbaik kuis, dan runtunan hari belajar.
- **Tampilan responsif** untuk ponsel, tablet, dan desktop.
- **Siap GitHub Pages** dengan alamat relatif (`base: './'`) dan workflow deploy otomatis.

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

### Cara otomatis (disarankan)

1. Buat repositori baru yang kosong di GitHub, misalnya `hanzi-kita`. Jangan centang "Add a README".
2. Di folder proyek ini, jalankan:

   ```bash
   git init -b main
   git add .
   git commit -m "Buat aplikasi Hanzi Kita"
   git remote add origin https://github.com/USERNAME/NAMA-REPO.git
   git push -u origin main
   ```

   Ganti `USERNAME` dan `NAMA-REPO` sesuai milikmu.

3. Buka repositori di GitHub, lalu masuk ke **Settings → Pages**.
4. Pada **Build and deployment → Source**, pilih **GitHub Actions**.
5. Workflow `.github/workflows/deploy.yml` akan berjalan setiap kali ada push ke branch `main`. Tunggu sampai proses selesai, lalu buka:

   ```text
   https://USERNAME.github.io/NAMA-REPO/
   ```

Jika branch utamamu bernama `master`, ubah `branches: [main]` di `.github/workflows/deploy.yml` menjadi `branches: [master]`.

Workflow memakai `npm ci`, jadi `package-lock.json` harus ikut di-commit (file itu sudah ada di proyek).

### Alternatif tanpa GitHub Actions

Jalankan `npm run build`, lalu unggah seluruh isi folder `dist/` ke hosting statis apa pun (Netlify Drop, Cloudflare Pages, atau branch `gh-pages`). Semua alamat aset dan data goresan memakai alamat relatif, jadi situs tetap berjalan di subfolder seperti `/nama-repo/`.

## Mengubah materi

- **Pelajaran, kosakata, dan daftar hanzi** ada di `src/data.js`.
- **Data goresan hanzi** ada di `public/hanzi-data/{hanzi}.json`. Data ini berasal dari paket npm `hanzi-writer-data`. Jika menambah karakter baru, tambahkan juga entri karakter di `src/data.js` dan salin file JSON-nya ke folder tersebut.
- **Tampilan** ada di `src/styles.css` dan file-file di `src/views/`.
- **Progres dan XP** diatur di `src/store.js`.

## Struktur proyek

```text
.
├─ .github/workflows/deploy.yml   # Deploy otomatis ke GitHub Pages
├─ index.html
├─ public/
│  ├─ favicon.svg
│  ├─ .nojekyll
│  └─ hanzi-data/                 # 38 data goresan + lisensi Arphic
├─ src/
│  ├─ main.js                     # Router hash dan kerangka halaman
│  ├─ data.js                     # Materi pelajaran dan daftar hanzi
│  ├─ store.js                    # Progres di localStorage
│  ├─ ui.js                       # Suara, toast, dialog
│  ├─ icons.js                    # Ikon SVG
│  ├─ styles.css
│  └─ views/
│     ├─ home.js
│     ├─ lessons.js
│     ├─ writing.js
│     └─ quiz.js
├─ package.json
└─ vite.config.js
```

## Catatan

- Navigasi memakai hash (`#/materi`, `#/tulis`, `#/kuis`), sehingga halaman aman dimuat ulang di GitHub Pages tanpa pengaturan rewrite.
- **Pelafalan** memakai Web Speech API bawaan browser (`speechSynthesis`, bahasa `zh-CN`). Kualitas dan ketersediaan suara Mandarin bergantung pada browser dan suara yang terpasang di perangkat. Jika tidak ada suara Mandarin, teks dan pinyin tetap bisa dipelajari; pasang paket suara Mandarin di sistem atau gunakan browser lain.
- **Progres** hanya tersimpan di browser yang dipakai. Membuka di perangkat lain akan mulai dari nol. Tombol **Atur ulang progres** ada di bagian bawah halaman.
- Latihan menulis membutuhkan JavaScript aktif dan koneksi saat pertama memuat halaman (untuk mengambil berkas aplikasi dan data goresan).

## Kredit dan lisensi pihak ketiga

- [Hanzi Writer](https://hanziwriter.org/) oleh David Chanin — lisensi MIT. Dipakai untuk animasi urutan goresan dan pemeriksaan goresan pada mode latihan.
- [Hanzi Writer Data](https://github.com/chanind/hanzi-writer-data), diturunkan dari proyek [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) — lisensi [Arphic Public License](public/hanzi-data/ARPHICPL.TXT).

Salinan lisensi Arphic disertakan di `public/hanzi-data/ARPHICPL.TXT`. Lihat juga `THIRD_PARTY_NOTICES.md`.
