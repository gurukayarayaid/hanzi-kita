// Semua materi pelajaran Hanzi Kita ada di file ini.
// Kamu bisa menambah kosakata atau pelajaran baru tanpa mengubah tampilan.

export const lessons = [
  {
    id: 'pinyin',
    number: '01',
    title: 'Pinyin & Nada',
    subtitle: 'Fondasi bunyi Mandarin',
    description:
      'Kenali empat nada Mandarin dan bunyi dasar yang paling sering dipakai setiap hari.',
    duration: 8,
    icon: 'volume',
    accent: 'red',
    hanziSet: 'dasar',
    speaking: {
      hanzi: '你好！',
      pinyin: 'Nǐ hǎo!',
      meaning: 'Halo!',
      tip: 'Ucapkan “ní hǎo”. Dua nada 3 berdampingan, jadi nada pertama naik seperti nada 2.',
    },
    goals: [
      'Membedakan empat nada Mandarin',
      'Membaca pinyin dengan percaya diri',
      'Mengucapkan sapaan pertama',
    ],
    tones: [
      {
        tone: 1,
        mark: 'mā',
        title: 'Nada 1 · Datar',
        desc: 'Suara tinggi dan rata. Tahan seperti sedang menyanyi satu nada.',
        word: '妈',
        meaning: 'ibu',
      },
      {
        tone: 2,
        mark: 'má',
        title: 'Nada 2 · Naik',
        desc: 'Suara naik seperti saat bertanya “ha?”.',
        word: '麻',
        meaning: 'rami',
      },
      {
        tone: 3,
        mark: 'mǎ',
        title: 'Nada 3 · Turun lalu naik',
        desc: 'Suara turun dulu, lalu naik sedikit. Nada ini terasa paling panjang.',
        word: '马',
        meaning: 'kuda',
      },
      {
        tone: 4,
        mark: 'mà',
        title: 'Nada 4 · Turun tajam',
        desc: 'Suara turun cepat dan tegas, seperti memberi perintah.',
        word: '骂',
        meaning: 'memarahi',
      },
    ],
    vocab: [
      ['你好', 'nǐ hǎo', 'halo', '你好，我叫 Ana。', 'Nǐ hǎo, wǒ jiào Ana.', 'Halo, nama saya Ana.'],
      ['谢谢', 'xièxie', 'terima kasih', '谢谢你！', 'Xièxie nǐ!', 'Terima kasih!'],
      ['我', 'wǒ', 'saya', '我是学生。', 'Wǒ shì xuéshēng.', 'Saya murid.'],
      ['人', 'rén', 'orang', '他是中国人。', 'Tā shì Zhōngguórén.', 'Dia orang Tionghoa.'],
      ['妈妈', 'māma', 'ibu', '这是我妈妈。', 'Zhè shì wǒ māma.', 'Ini ibu saya.'],
      ['马', 'mǎ', 'kuda', '我有一匹马。', 'Wǒ yǒu yì pǐ mǎ.', 'Saya punya seekor kuda.'],
      ['你好吗？', 'nǐ hǎo ma?', 'apa kabar?', '我很好，谢谢。', 'Wǒ hěn hǎo, xièxie.', 'Saya baik, terima kasih.'],
      ['再见', 'zàijiàn', 'sampai jumpa', '明天见！', 'Míngtiān jiàn!', 'Sampai besok!'],
    ],
    grammar: {
      title: 'Aturan nada yang sering dipakai',
      pattern: 'Nada 3 + Nada 3 → Nada 2 + Nada 3',
      explanation:
        'Kalau dua suku kata bernada 3 berdampingan, suku kata pertama berubah menjadi nada 2. Jadi 你好 dibaca ní hǎo, bukan nǐ hǎo.',
      examples: [
        ['你好', 'ní hǎo', 'halo'],
        ['很好', 'hén hǎo', 'sangat baik'],
        ['你好吗？', 'ní hǎo ma?', 'apa kabar?'],
      ],
    },
  },
  {
    id: 'sapaan',
    number: '02',
    title: 'Sapaan Pertama',
    subtitle: 'Kenalan dan bersikap sopan',
    description:
      'Sapa orang baru, ucapkan terima kasih, minta maaf, dan berpamitan dengan percaya diri.',
    duration: 9,
    icon: 'chat',
    accent: 'gold',
    hanziSet: 'sapaan',
    speaking: {
      hanzi: '认识你很高兴。',
      pinyin: 'Rènshi nǐ hěn gāoxìng.',
      meaning: 'Senang berkenalan denganmu.',
      tip: 'Ucapkan perlahan. Berhenti sebentar setelah 认识 (rènshi).',
    },
    goals: [
      'Menyapa dengan 你好 dan 您好',
      'Mengucapkan terima kasih dan maaf',
      'Menggunakan 是 dan 不是',
    ],
    vocab: [
      ['你好', 'nǐ hǎo', 'halo', '你好，认识你很高兴。', 'Nǐ hǎo, rènshi nǐ hěn gāoxìng.', 'Halo, senang berkenalan denganmu.'],
      ['您好', 'nín hǎo', 'halo (hormat)', '您好，老师！', 'Nín hǎo, lǎoshī!', 'Halo, Guru!'],
      ['谢谢', 'xièxie', 'terima kasih', '谢谢你的帮助。', 'Xièxie nǐ de bāngzhù.', 'Terima kasih atas bantuanmu.'],
      ['不客气', 'bú kèqi', 'sama-sama', '不客气，没关系。', 'Bú kèqi, méi guānxi.', 'Sama-sama, tidak apa-apa.'],
      ['对不起', 'duìbuqǐ', 'maaf', '对不起，我来晚了。', 'Duìbuqǐ, wǒ lái wǎn le.', 'Maaf, saya datang terlambat.'],
      ['再见', 'zàijiàn', 'sampai jumpa', '再见，明天见！', 'Zàijiàn, míngtiān jiàn!', 'Sampai jumpa, sampai besok!'],
      ['是', 'shì', 'adalah; ya', '我是印尼人。', 'Wǒ shì Yìnnírén.', 'Saya orang Indonesia.'],
      ['不是', 'bú shì', 'bukan; tidak', '他不是我哥哥。', 'Tā bú shì wǒ gēge.', 'Dia bukan kakak laki-laki saya.'],
    ],
    grammar: {
      title: 'Mengubah pernyataan menjadi pertanyaan',
      pattern: 'Pernyataan + 吗 (ma) = pertanyaan ya/tidak',
      explanation:
        'Tambahkan 吗 di akhir kalimat untuk bertanya. Urutan kata tidak berubah dan tidak perlu kata tanya tambahan.',
      examples: [
        ['你好吗？', 'Nǐ hǎo ma?', 'Apa kabar?'],
        ['你是老师吗？', 'Nǐ shì lǎoshī ma?', 'Apakah kamu guru?'],
        ['他是你朋友吗？', 'Tā shì nǐ péngyou ma?', 'Apakah dia temanmu?'],
      ],
    },
  },
  {
    id: 'angka',
    number: '03',
    title: 'Angka 1–10',
    subtitle: 'Hitung benda di sekitarmu',
    description:
      'Hafalkan angka satu sampai sepuluh, lalu susun angka belasan dan puluhan dengan mudah.',
    duration: 8,
    icon: 'hash',
    accent: 'jade',
    hanziSet: 'angka',
    speaking: {
      hanzi: '我家有三个人。',
      pinyin: 'Wǒ jiā yǒu sān ge rén.',
      meaning: 'Keluarga saya ada tiga orang.',
      tip: 'Perhatikan 三 (sān) memakai nada 1 yang datar dan panjang.',
    },
    goals: [
      'Menyebut angka 1–10 dengan nada tepat',
      'Menyusun angka 11–99',
      'Menggunakan angka dalam kalimat sederhana',
    ],
    vocab: [
      ['一', 'yī', 'satu', '我有一个哥哥。', 'Wǒ yǒu yí ge gēge.', 'Saya punya satu kakak laki-laki.'],
      ['二', 'èr', 'dua', '我在二月去中国。', 'Wǒ zài Èryuè qù Zhōngguó.', 'Saya pergi ke Tiongkok pada bulan Februari.'],
      ['三', 'sān', 'tiga', '我家有三个人。', 'Wǒ jiā yǒu sān ge rén.', 'Keluarga saya ada tiga orang.'],
      ['四', 'sì', 'empat', '我买四本书。', 'Wǒ mǎi sì běn shū.', 'Saya membeli empat buku.'],
      ['五', 'wǔ', 'lima', '桌上有五杯茶。', 'Zhuō shàng yǒu wǔ bēi chá.', 'Di meja ada lima cangkir teh.'],
      ['六', 'liù', 'enam', '我六点起床。', 'Wǒ liù diǎn qǐchuáng.', 'Saya bangun jam enam.'],
      ['七', 'qī', 'tujuh', '一周有七天。', 'Yì zhōu yǒu qī tiān.', 'Satu minggu ada tujuh hari.'],
      ['八', 'bā', 'delapan', '我八点上课。', 'Wǒ bā diǎn shàngkè.', 'Saya mulai kelas jam delapan.'],
      ['九', 'jiǔ', 'sembilan', '九月天气很好。', 'Jiǔyuè tiānqì hěn hǎo.', 'Cuaca bulan September sangat baik.'],
      ['十', 'shí', 'sepuluh', '我十点睡觉。', 'Wǒ shí diǎn shuìjiào.', 'Saya tidur jam sepuluh.'],
    ],
    grammar: {
      title: 'Menyusun angka 11–99',
      pattern: '十 (shí) + angka satuan',
      explanation:
        'Angka 11–19 dibentuk dari 十 + angka satuan. Untuk 20 ke atas, tulis angka puluhan + 十 + satuan. Contoh: 十一 = 11, 二十 = 20, 二十五 = 25.',
      examples: [
        ['十一', 'shíyī', 'sebelas'],
        ['二十', 'èrshí', 'dua puluh'],
        ['二十五', 'èrshíwǔ', 'dua puluh lima'],
      ],
    },
  },
  {
    id: 'keluarga',
    number: '04',
    title: 'Keluarga & Teman',
    subtitle: 'Memperkenalkan orang terdekat',
    description:
      'Perkenalkan keluarga dan temanmu, serta bedakan 他 dan 她 dalam percakapan.',
    duration: 9,
    icon: 'users',
    accent: 'plum',
    hanziSet: 'keluarga',
    speaking: {
      hanzi: '这是我妈妈。',
      pinyin: 'Zhè shì wǒ māma.',
      meaning: 'Ini ibu saya.',
      tip: '妈妈 (māma) diucapkan dengan suku kata kedua lebih ringan.',
    },
    goals: [
      'Menyebut anggota keluarga inti',
      'Membedakan 他 dan 她',
      'Menunjukkan kepemilikan dengan 的',
    ],
    vocab: [
      ['我', 'wǒ', 'saya', '我叫 Sari。', 'Wǒ jiào Sari.', 'Nama saya Sari.'],
      ['你', 'nǐ', 'kamu', '你是哪里人？', 'Nǐ shì nǎlǐ rén?', 'Kamu orang mana?'],
      ['他', 'tā', 'dia (laki-laki)', '他是我爸爸。', 'Tā shì wǒ bàba.', 'Dia ayah saya.'],
      ['她', 'tā', 'dia (perempuan)', '她是我妈妈。', 'Tā shì wǒ māma.', 'Dia ibu saya.'],
      ['妈妈', 'māma', 'ibu', '我妈妈是老师。', 'Wǒ māma shì lǎoshī.', 'Ibu saya guru.'],
      ['爸爸', 'bàba', 'ayah', '我爸爸喜欢喝茶。', 'Wǒ bàba xǐhuan hē chá.', 'Ayah saya suka minum teh.'],
      ['朋友', 'péngyou', 'teman', '他是我的好朋友。', 'Tā shì wǒ de hǎo péngyou.', 'Dia teman baik saya.'],
      ['老师', 'lǎoshī', 'guru', '老师，早上好！', 'Lǎoshī, zǎoshang hǎo!', 'Guru, selamat pagi!'],
    ],
    grammar: {
      title: 'Menunjukkan kepemilikan dengan 的 (de)',
      pattern: 'Pemilik + 的 + yang dimiliki',
      explanation:
        'Partikel 的 berarti “milik” atau “dari”. Untuk anggota keluarga dekat, 的 sering tidak dipakai. Contoh: 我妈妈 = ibu saya.',
      examples: [
        ['我的妈妈', 'wǒ de māma', 'ibu saya'],
        ['他是我的朋友', 'tā shì wǒ de péngyou', 'dia teman saya'],
        ['这是老师的书', 'zhè shì lǎoshī de shū', 'ini buku guru'],
      ],
    },
  },
  {
    id: 'makanan',
    number: '05',
    title: 'Makan & Minum',
    subtitle: 'Pesan makanan dan minuman',
    description:
      'Sebutkan makanan dan minuman favoritmu, lalu praktikkan cara memesan dengan sopan.',
    duration: 10,
    icon: 'utensils',
    accent: 'gold',
    hanziSet: 'makanan',
    speaking: {
      hanzi: '我要喝茶。',
      pinyin: 'Wǒ yào hē chá.',
      meaning: 'Saya mau minum teh.',
      tip: '要 (yào) memakai nada 4 yang turun tajam. 茶 (chá) memakai nada 2 yang naik.',
    },
    goals: [
      'Menyebut makanan dan minuman umum',
      'Menggunakan 吃 dan 喝 dengan tepat',
      'Memesan dengan pola 我要…',
    ],
    vocab: [
      ['水', 'shuǐ', 'air', '请给我一杯水。', 'Qǐng gěi wǒ yì bēi shuǐ.', 'Tolong beri saya segelas air.'],
      ['茶', 'chá', 'teh', '我喜欢喝中国茶。', 'Wǒ xǐhuan hē Zhōngguó chá.', 'Saya suka minum teh Tiongkok.'],
      ['米饭', 'mǐfàn', 'nasi', '我想吃米饭。', 'Wǒ xiǎng chī mǐfàn.', 'Saya ingin makan nasi.'],
      ['面条', 'miàntiáo', 'mi', '这碗面条很好吃。', 'Zhè wǎn miàntiáo hěn hǎochī.', 'Semangkuk mi ini sangat enak.'],
      ['苹果', 'píngguǒ', 'apel', '我每天吃一个苹果。', 'Wǒ měitiān chī yí ge píngguǒ.', 'Saya makan satu apel setiap hari.'],
      ['鸡蛋', 'jīdàn', 'telur', '早餐我吃鸡蛋。', 'Zǎocān wǒ chī jīdàn.', 'Untuk sarapan saya makan telur.'],
      ['吃', 'chī', 'makan', '我们一起吃午饭吧。', 'Wǒmen yìqǐ chī wǔfàn ba.', 'Ayo kita makan siang bersama.'],
      ['喝', 'hē', 'minum', '你喝茶吗？', 'Nǐ hē chá ma?', 'Apakah kamu minum teh?'],
    ],
    grammar: {
      title: 'Memesan dengan 要 (yào)',
      pattern: 'Subjek + 要 + makanan/minuman',
      explanation:
        '要 berarti “ingin” atau “mau”. Gunakan 喝 untuk minuman dan 吃 untuk makanan. Tambahkan 吧 (ba) agar ajakan terdengar ramah.',
      examples: [
        ['我要喝茶。', 'Wǒ yào hē chá.', 'Saya mau minum teh.'],
        ['你吃米饭吗？', 'Nǐ chī mǐfàn ma?', 'Apakah kamu makan nasi?'],
        ['我们吃面条吧！', 'Wǒmen chī miàntiáo ba!', 'Ayo kita makan mi!'],
      ],
    },
  },
  {
    id: 'waktu',
    number: '06',
    title: 'Waktu & Sehari-hari',
    subtitle: 'Bicara tentang hari dan jam',
    description:
      'Gunakan kata waktu seperti hari ini, besok, pagi, dan malam dalam kalimat sederhana.',
    duration: 9,
    icon: 'clock',
    accent: 'jade',
    hanziSet: 'waktu',
    speaking: {
      hanzi: '今天天气很好。',
      pinyin: 'Jīntiān tiānqì hěn hǎo.',
      meaning: 'Hari ini cuacanya sangat baik.',
      tip: '很好 dibaca hén hǎo karena dua nada 3 berdampingan.',
    },
    goals: [
      'Menyebut hari ini, kemarin, dan besok',
      'Membagi hari menjadi pagi, sore, dan malam',
      'Meletakkan kata waktu di awal kalimat',
    ],
    vocab: [
      ['今天', 'jīntiān', 'hari ini', '今天天气很好。', 'Jīntiān tiānqì hěn hǎo.', 'Hari ini cuacanya sangat baik.'],
      ['明天', 'míngtiān', 'besok', '明天我去学校。', 'Míngtiān wǒ qù xuéxiào.', 'Besok saya pergi ke sekolah.'],
      ['昨天', 'zuótiān', 'kemarin', '昨天我很忙。', 'Zuótiān wǒ hěn máng.', 'Kemarin saya sibuk.'],
      ['早上', 'zǎoshang', 'pagi', '早上好！', 'Zǎoshang hǎo!', 'Selamat pagi!'],
      ['上午', 'shàngwǔ', 'pagi menjelang siang', '上午我有课。', 'Shàngwǔ wǒ yǒu kè.', 'Pagi ini saya ada kelas.'],
      ['下午', 'xiàwǔ', 'sore', '下午我们喝茶吧。', 'Xiàwǔ wǒmen hē chá ba.', 'Sore nanti kita minum teh, yuk.'],
      ['晚上', 'wǎnshang', 'malam', '晚上我看书。', 'Wǎnshang wǒ kàn shū.', 'Malam hari saya membaca buku.'],
      ['现在', 'xiànzài', 'sekarang', '现在几点？', 'Xiànzài jǐ diǎn?', 'Sekarang jam berapa?'],
    ],
    grammar: {
      title: 'Urutan waktu dalam kalimat',
      pattern: 'Waktu + Subjek + Kata kerja',
      explanation:
        'Keterangan waktu biasanya diletakkan di awal kalimat, sebelum subjek. Pola ini membuat kalimatmu terdengar alami.',
      examples: [
        ['今天我很忙。', 'Jīntiān wǒ hěn máng.', 'Hari ini saya sibuk.'],
        ['明天见！', 'Míngtiān jiàn!', 'Sampai besok!'],
        ['现在几点了？', 'Xiànzài jǐ diǎn le?', 'Sekarang jam berapa?'],
      ],
    },
  },
];

// Ubah baris kosakata menjadi objek yang mudah dipakai di tampilan.
for (const lesson of lessons) {
  lesson.vocab = lesson.vocab.map((row, index) => ({
    id: `${lesson.id}-${index + 1}`,
    hanzi: row[0],
    pinyin: row[1],
    meaning: row[2],
    example: row[3],
    examplePinyin: row[4],
    exampleMeaning: row[5],
  }));
  lesson.grammar.examples = lesson.grammar.examples.map((row) => ({
    hanzi: row[0],
    pinyin: row[1],
    meaning: row[2],
  }));
}

export const hanziSets = [
  { id: 'dasar', label: 'Dasar', lessonId: 'pinyin' },
  { id: 'sapaan', label: 'Sapaan', lessonId: 'sapaan' },
  { id: 'angka', label: 'Angka', lessonId: 'angka' },
  { id: 'keluarga', label: 'Keluarga', lessonId: 'keluarga' },
  { id: 'makanan', label: 'Makanan', lessonId: 'makanan' },
  { id: 'waktu', label: 'Waktu', lessonId: 'waktu' },
];

export const hanzi = [
  // Dasar: goresan sederhana untuk pemanasan.
  { char: '一', pinyin: 'yī', meaning: 'satu', set: 'dasar' },
  { char: '二', pinyin: 'èr', meaning: 'dua', set: 'dasar' },
  { char: '三', pinyin: 'sān', meaning: 'tiga', set: 'dasar' },
  { char: '十', pinyin: 'shí', meaning: 'sepuluh', set: 'dasar' },
  { char: '人', pinyin: 'rén', meaning: 'orang', set: 'dasar' },
  { char: '口', pinyin: 'kǒu', meaning: 'mulut', set: 'dasar' },
  { char: '日', pinyin: 'rì', meaning: 'matahari; hari', set: 'dasar' },
  { char: '月', pinyin: 'yuè', meaning: 'bulan', set: 'dasar' },
  // Sapaan.
  { char: '你', pinyin: 'nǐ', meaning: 'kamu', set: 'sapaan' },
  { char: '好', pinyin: 'hǎo', meaning: 'baik; bagus', set: 'sapaan' },
  { char: '我', pinyin: 'wǒ', meaning: 'saya', set: 'sapaan' },
  { char: '是', pinyin: 'shì', meaning: 'adalah', set: 'sapaan' },
  { char: '谢', pinyin: 'xiè', meaning: 'terima kasih', set: 'sapaan' },
  { char: '见', pinyin: 'jiàn', meaning: 'melihat; bertemu', set: 'sapaan' },
  // Angka.
  { char: '四', pinyin: 'sì', meaning: 'empat', set: 'angka' },
  { char: '五', pinyin: 'wǔ', meaning: 'lima', set: 'angka' },
  { char: '六', pinyin: 'liù', meaning: 'enam', set: 'angka' },
  { char: '七', pinyin: 'qī', meaning: 'tujuh', set: 'angka' },
  { char: '八', pinyin: 'bā', meaning: 'delapan', set: 'angka' },
  { char: '九', pinyin: 'jiǔ', meaning: 'sembilan', set: 'angka' },
  // Keluarga.
  { char: '妈', pinyin: 'mā', meaning: 'ibu', set: 'keluarga' },
  { char: '爸', pinyin: 'bà', meaning: 'ayah', set: 'keluarga' },
  { char: '朋', pinyin: 'péng', meaning: 'teman', set: 'keluarga' },
  { char: '友', pinyin: 'yǒu', meaning: 'sahabat', set: 'keluarga' },
  { char: '老', pinyin: 'lǎo', meaning: 'tua; senior', set: 'keluarga' },
  { char: '师', pinyin: 'shī', meaning: 'guru', set: 'keluarga' },
  // Makanan.
  { char: '水', pinyin: 'shuǐ', meaning: 'air', set: 'makanan' },
  { char: '茶', pinyin: 'chá', meaning: 'teh', set: 'makanan' },
  { char: '吃', pinyin: 'chī', meaning: 'makan', set: 'makanan' },
  { char: '喝', pinyin: 'hē', meaning: 'minum', set: 'makanan' },
  { char: '米', pinyin: 'mǐ', meaning: 'beras', set: 'makanan' },
  { char: '果', pinyin: 'guǒ', meaning: 'buah', set: 'makanan' },
  // Waktu.
  { char: '今', pinyin: 'jīn', meaning: 'sekarang; ini', set: 'waktu' },
  { char: '天', pinyin: 'tiān', meaning: 'hari; langit', set: 'waktu' },
  { char: '明', pinyin: 'míng', meaning: 'terang; besok', set: 'waktu' },
  { char: '早', pinyin: 'zǎo', meaning: 'pagi; awal', set: 'waktu' },
  { char: '晚', pinyin: 'wǎn', meaning: 'malam; lambat', set: 'waktu' },
  { char: '时', pinyin: 'shí', meaning: 'waktu', set: 'waktu' },
];

export const dailyPhrases = [
  {
    hanzi: '你好！',
    pinyin: 'Nǐ hǎo!',
    meaning: 'Halo!',
    tip: 'Dibaca “ní hǎo” karena dua nada 3 berdampingan.',
  },
  {
    hanzi: '谢谢你！',
    pinyin: 'Xièxie nǐ!',
    meaning: 'Terima kasih!',
    tip: 'Ucapkan dengan senyum, nada 4 diturunkan dengan tegas.',
  },
  {
    hanzi: '对不起。',
    pinyin: 'Duìbuqǐ.',
    meaning: 'Maaf.',
    tip: 'Dipakai saat kamu membuat kesalahan kecil atau datang terlambat.',
  },
  {
    hanzi: '我们喝茶吧！',
    pinyin: 'Wǒmen hē chá ba!',
    meaning: 'Ayo kita minum teh!',
    tip: 'Partikel 吧 (ba) membuat ajakan terdengar ramah.',
  },
  {
    hanzi: '明天见！',
    pinyin: 'Míngtiān jiàn!',
    meaning: 'Sampai besok!',
    tip: 'Cara singkat dan hangat untuk berpamitan.',
  },
];

export const allVocab = lessons.flatMap((lesson) =>
  lesson.vocab.map((word) => ({ ...word, lessonId: lesson.id })),
);

export function getLesson(id) {
  return lessons.find((lesson) => lesson.id === id);
}

export function getLessonByHanziSet(setId) {
  return lessons.find((lesson) => lesson.hanziSet === setId);
}

export function getHanziSetLabel(setId) {
  return hanziSets.find((set) => set.id === setId)?.label ?? setId;
}

/* ---------- Jalur belajar ---------- */
// Pelajaran dikelompokkan menjadi bab. Urutannya mengikuti alur aplikasi belajar
// Mandarin populer: bunyi dulu, lalu sapaan, angka, keluarga, makanan, dan waktu.

export const units = [
  {
    id: 'dasar-sapaan',
    number: '1',
    title: 'Dasar & Sapaan',
    subtitle: 'Bunyi, nada, dan sapaan pertama',
    accent: 'red',
    lessonIds: ['pinyin', 'sapaan'],
  },
  {
    id: 'angka-keluarga',
    number: '2',
    title: 'Angka & Keluarga',
    subtitle: 'Hitung benda dan perkenalkan orang terdekat',
    accent: 'jade',
    lessonIds: ['angka', 'keluarga'],
  },
  {
    id: 'makanan-waktu',
    number: '3',
    title: 'Makanan & Waktu',
    subtitle: 'Pesan makanan dan bicara soal hari',
    accent: 'gold',
    lessonIds: ['makanan', 'waktu'],
  },
];

export function getUnitForLesson(lessonId) {
  return units.find((unit) => unit.lessonIds.includes(lessonId)) ?? null;
}

/* ---------- Cerita pendek ---------- */
// Dialog singkat yang hanya memakai kosakata dari pelajaran di atas.

export const stories = [
  {
    id: 'kenalan',
    title: 'Kenalan di Kafe',
    subtitle: 'Dua orang baru bertemu dan berkenalan.',
    level: 'Bab 1',
    char: '友',
    accent: 'red',
    lines: [
      ['Ana', '你好！我叫 Ana。', 'Nǐ hǎo! Wǒ jiào Ana.', 'Halo! Nama saya Ana.'],
      ['小明', '你好，Ana！我叫小明。', 'Nǐ hǎo, Ana! Wǒ jiào Xiǎomíng.', 'Halo, Ana! Nama saya Xiaoming.'],
      ['Ana', '认识你很高兴。', 'Rènshi nǐ hěn gāoxìng.', 'Senang berkenalan denganmu.'],
      ['小明', '我也是。你是学生吗？', 'Wǒ yě shì. Nǐ shì xuéshēng ma?', 'Saya juga. Apakah kamu murid?'],
      ['Ana', '是，我是学生。', 'Shì, wǒ shì xuéshēng.', 'Ya, saya murid.'],
    ],
  },
  {
    id: 'makan-siang',
    title: 'Makan Siang',
    subtitle: 'Memesan makanan dan minuman sederhana.',
    level: 'Bab 2',
    char: '食',
    accent: 'gold',
    lines: [
      ['小明', '你吃什么？', 'Nǐ chī shénme?', 'Kamu makan apa?'],
      ['Ana', '我吃米饭和鸡蛋。', 'Wǒ chī mǐfàn hé jīdàn.', 'Saya makan nasi dan telur.'],
      ['小明', '你喝茶吗？', 'Nǐ hē chá ma?', 'Apakah kamu minum teh?'],
      ['Ana', '我喝水，谢谢。', 'Wǒ hē shuǐ, xièxie.', 'Saya minum air, terima kasih.'],
    ],
  },
  {
    id: 'besok-sekolah',
    title: 'Besok ke Sekolah',
    subtitle: 'Bicara tentang hari, jam, dan janji bertemu.',
    level: 'Bab 3',
    char: '时',
    accent: 'jade',
    lines: [
      ['Ana', '明天你去学校吗？', 'Míngtiān nǐ qù xuéxiào ma?', 'Besok apakah kamu pergi ke sekolah?'],
      ['小明', '去。明天早上八点。', 'Qù. Míngtiān zǎoshang bā diǎn.', 'Ya. Besok pagi jam delapan.'],
      ['Ana', '现在几点？', 'Xiànzài jǐ diǎn?', 'Sekarang jam berapa?'],
      ['小明', '现在晚上九点。', 'Xiànzài wǎnshang jiǔ diǎn.', 'Sekarang malam jam sembilan.'],
      ['Ana', '明天见！', 'Míngtiān jiàn!', 'Sampai besok!'],
    ],
  },
];

for (const story of stories) {
  story.lines = story.lines.map((row) => ({
    speaker: row[0],
    hanzi: row[1],
    pinyin: row[2],
    meaning: row[3],
  }));
}

export function getStory(id) {
  return stories.find((story) => story.id === id) ?? null;
}
