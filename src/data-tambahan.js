// Materi tambahan dari rangkuman "Mandarin Dasar v2" (BAB 1–5).
// File ini dipakai oleh src/data.js dan digabung ke jalur belajar.

export const extraLessons = [
  // ================= BAB 5 · TATA BAHASA & WAKTU =================
  {
    id: 'tata-bahasa',
    number: '09',
    title: 'Tata Bahasa Dasar',
    subtitle: 'Susun kalimat Mandarin pertamamu',
    description:
      'Pahami urutan Subjek–Predikat–Objek, kata ganti orang, kata kerja 是, kata sifat dengan 很, kepemilikan 的, pertanyaan, dan negasi.',
    duration: 12,
    icon: 'book',
    accent: 'red',
    hanziSet: 'tatabahasa',
    speaking: {
      hanzi: '我吃炒饭，你呢？',
      pinyin: 'Wǒ chī chǎofàn, nǐ ne?',
      meaning: 'Saya makan nasi goreng, kamu bagaimana?',
      tip: 'Partikel 呢 (ne) dipakai untuk mengembalikan pertanyaan kepada lawan bicara.',
    },
    goals: [
      'Menyusun kalimat S + P + O sederhana',
      'Menggunakan 是, 很, 的, 不, dan 有 dengan tepat',
      'Bertanya dengan 吗 dan kata tanya',
    ],
    vocab: [
      ['我们', 'wǒmen', 'kami; kita', '我们学习汉语。', 'Wǒmen xuéxí Hànyǔ.', 'Kami belajar bahasa Mandarin.'],
      ['你们', 'nǐmen', 'kalian', '你们是学生吗？', 'Nǐmen shì xuéshēng ma?', 'Apakah kalian murid?'],
      ['他们', 'tāmen', 'mereka', '他们喝茶。', 'Tāmen hē chá.', 'Mereka minum teh.'],
      ['学生', 'xuéshēng', 'pelajar', '我是学生。', 'Wǒ shì xuéshēng.', 'Saya pelajar.'],
      ['炒饭', 'chǎofàn', 'nasi goreng', '我吃炒饭。', 'Wǒ chī chǎofàn.', 'Saya makan nasi goreng.'],
      ['汉语', 'Hànyǔ', 'bahasa Mandarin', '我们学习汉语。', 'Wǒmen xuéxí Hànyǔ.', 'Kami belajar bahasa Mandarin.'],
      ['什么', 'shénme', 'apa', '你叫什么名字？', 'Nǐ jiào shénme míngzi?', 'Namamu siapa?'],
      ['谁', 'shéi', 'siapa', '他是谁？', 'Tā shì shéi?', 'Dia siapa?'],
      ['哪里', 'nǎlǐ', 'di mana', '你在哪里？', 'Nǐ zài nǎlǐ?', 'Kamu di mana?'],
      ['为什么', 'wèishénme', 'mengapa', '你为什么学习汉语？', 'Nǐ wèishénme xuéxí Hànyǔ?', 'Mengapa kamu belajar bahasa Mandarin?'],
      ['怎么', 'zěnme', 'bagaimana', '这个字怎么写？', 'Zhège zì zěnme xiě?', 'Bagaimana cara menulis karakter ini?'],
      ['喜欢', 'xǐhuan', 'suka', '我喜欢吃炒饭。', 'Wǒ xǐhuan chī chǎofàn.', 'Saya suka makan nasi goreng.'],
    ],
    grammar: {
      title: 'Struktur kalimat dasar: S + P + O',
      pattern: 'Subjek + Predikat + Objek',
      explanation:
        'Urutan kalimat Mandarin sama seperti bahasa Indonesia. Kata kerja tidak berubah bentuk; waktu ditandai dengan kata keterangan.',
      examples: [
        ['我吃炒饭。', 'Wǒ chī chǎofàn.', 'Saya makan nasi goreng.'],
        ['他喝茶。', 'Tā hē chá.', 'Dia minum teh.'],
        ['我们学习汉语。', 'Wǒmen xuéxí Hànyǔ.', 'Kami belajar bahasa Mandarin.'],
      ],
    },
    grammarPoints: [
      {
        title: 'Kata ganti orang',
        pattern: '我 / 你 / 他 / 她 + 们 (jamak untuk manusia)',
        explanation:
          '们 (men) menandai jamak dan hanya dipakai untuk manusia: 我们 (kami/kita), 你们 (kalian), 他们 (mereka).',
        examples: [
          ['我们是学生。', 'Wǒmen shì xuéshēng.', 'Kami pelajar.'],
          ['她是老师。', 'Tā shì lǎoshī.', 'Dia guru.'],
          ['你们喝茶吗？', 'Nǐmen hē chá ma?', 'Apakah kalian minum teh?'],
        ],
      },
      {
        title: 'Kata kerja “adalah”: 是 (shì)',
        pattern: 'A + 是 + B',
        explanation:
          'Pakai 是 untuk menghubungkan dua kata benda. Jangan pakai 是 di depan kata sifat: 我很好 benar, 我是很好 salah.',
        examples: [
          ['我是学生。', 'Wǒ shì xuéshēng.', 'Saya pelajar.'],
          ['他是老师。', 'Tā shì lǎoshī.', 'Dia guru.'],
          ['我很好。', 'Wǒ hěn hǎo.', 'Saya baik.'],
        ],
      },
      {
        title: 'Kata sifat dengan 很 (hěn)',
        pattern: 'Subjek + 很 + Kata Sifat',
        explanation:
          '很 sering tidak perlu diterjemahkan “sangat”. Fungsinya menjadi penghubung antara subjek dan kata sifat.',
        examples: [
          ['炒饭很好吃。', 'Chǎofàn hěn hǎochī.', 'Nasi goreng sangat enak.'],
          ['汉语很难。', 'Hànyǔ hěn nán.', 'Bahasa Mandarin sangat sulit.'],
          ['我很好。', 'Wǒ hěn hǎo.', 'Saya baik.'],
        ],
      },
      {
        title: 'Kepemilikan dengan 的 (de)',
        pattern: 'Pemilik + 的 + Benda',
        explanation:
          '的 berarti “milik” atau “dari”. Untuk anggota keluarga dekat, 的 sering tidak dipakai.',
        examples: [
          ['我的炒饭', 'wǒ de chǎofàn', 'nasi goreng saya'],
          ['他的书', 'tā de shū', 'bukunya dia'],
          ['四川的菜', 'Sìchuān de cài', 'masakan Sichuan'],
        ],
      },
      {
        title: 'Bertanya dengan 吗 dan kata tanya',
        pattern: 'Kalimat + 吗？ · Kata tanya tanpa 吗',
        explanation:
          'Tambahkan 吗 di akhir kalimat untuk pertanyaan ya/tidak. Untuk kata tanya seperti 什么, 谁, 哪里, 为什么, 怎么, jangan tambahkan 吗.',
        examples: [
          ['你吃炒饭吗？', 'Nǐ chī chǎofàn ma?', 'Apakah kamu makan nasi goreng?'],
          ['你叫什么名字？', 'Nǐ jiào shénme míngzi?', 'Namamu siapa?'],
          ['你在哪里？', 'Nǐ zài nǎlǐ?', 'Kamu di mana?'],
        ],
      },
      {
        title: 'Menyangkal dengan 不 (bù)',
        pattern: '不 + Kata Kerja / Kata Sifat · 没有 = belum/tidak punya',
        explanation:
          '不 berubah bunyi menjadi bú sebelum nada ke-4, misalnya 不是 dibaca bú shì. Untuk “belum” atau “tidak punya”, pakai 没有 (méiyǒu).',
        examples: [
          ['我不吃。', 'Wǒ bù chī.', 'Saya tidak makan.'],
          ['他不高。', 'Tā bù gāo.', 'Dia tidak tinggi.'],
          ['我没有钱。', 'Wǒ méiyǒu qián.', 'Saya tidak punya uang.'],
        ],
      },
      {
        title: 'Kata kerja “ada/punya”: 有 (yǒu)',
        pattern: 'Subjek + 有 + Benda',
        explanation: '有 berarti “punya” atau “ada”. Bentuk negasinya 没有 (méiyǒu).',
        examples: [
          ['我有炒饭。', 'Wǒ yǒu chǎofàn.', 'Saya punya nasi goreng.'],
          ['这里有餐厅。', 'Zhèlǐ yǒu cāntīng.', 'Di sini ada restoran.'],
          ['我没有钱。', 'Wǒ méiyǒu qián.', 'Saya tidak punya uang.'],
        ],
      },
      {
        title: 'Contoh gabungan',
        pattern: 'Subjek + 很 + 喜欢 + Objek，因为 …',
        explanation:
          '喜欢 (xǐhuan) = suka, 因为 (yīnwèi) = karena, 它 (tā) = ia untuk benda.',
        examples: [
          [
            '我很喜欢吃四川炒饭，因为它很好吃。',
            'Wǒ hěn xǐhuan chī Sìchuān chǎofàn, yīnwèi tā hěn hǎochī.',
            'Saya sangat suka makan nasi goreng Sichuan, karena sangat enak.',
          ],
        ],
      },
    ],
  },
  {
    id: 'aspek-waktu',
    number: '10',
    title: 'Aspek Waktu & Kata Kerja Bantu',
    subtitle: 'Kapan aksi terjadi dan bagaimana rasanya',
    description:
      'Tandai aksi yang sudah, sedang, akan, ingin, atau pernah terjadi dengan 了, 在, 要, 会, 想, 过, dan 正在.',
    duration: 12,
    icon: 'clock',
    accent: 'gold',
    hanziSet: 'aspekwaktu',
    speaking: {
      hanzi: '我正在学习汉语。',
      pinyin: 'Wǒ zhèngzài xuéxí Hànyǔ.',
      meaning: 'Saya sedang belajar bahasa Mandarin.',
      tip: '正在 (zhèngzài) membuat aksi yang sedang berlangsung terdengar lebih formal.',
    },
    goals: [
      'Menandai aksi selesai dengan 了 dan menyangkalnya dengan 没',
      'Membedakan 要, 会, dan 想',
      'Menggunakan 在, 正在, 过, dan kata keterangan waktu',
    ],
    vocab: [
      ['了', 'le', 'sudah (partikel)', '我吃了炒饭。', 'Wǒ chī le chǎofàn.', 'Saya sudah makan nasi goreng.'],
      ['在', 'zài', 'sedang; di', '我在家。', 'Wǒ zài jiā.', 'Saya di rumah.'],
      ['要', 'yào', 'akan; mau', '我要去餐厅。', 'Wǒ yào qù cāntīng.', 'Saya mau pergi ke restoran.'],
      ['会', 'huì', 'bisa; akan', '我会说汉语。', 'Wǒ huì shuō Hànyǔ.', 'Saya bisa bicara bahasa Mandarin.'],
      ['想', 'xiǎng', 'ingin; pikir', '我想吃炒饭。', 'Wǒ xiǎng chī chǎofàn.', 'Saya ingin makan nasi goreng.'],
      ['过', 'guò', 'pernah (partikel)', '我去过四川。', 'Wǒ qù guò Sìchuān.', 'Saya pernah ke Sichuan.'],
      ['正在', 'zhèngzài', 'sedang (lebih formal)', '我正在吃饭。', 'Wǒ zhèngzài chīfàn.', 'Saya sedang makan.'],
      ['没', 'méi', 'belum; tidak', '我没吃炒饭。', 'Wǒ méi chī chǎofàn.', 'Saya belum makan nasi goreng.'],
      ['以后', 'yǐhòu', 'nanti; setelah', '放学以后我回家。', 'Fàngxué yǐhòu wǒ huí jiā.', 'Setelah sekolah saya pulang.'],
      ['以前', 'yǐqián', 'dulu; sebelum', '以前我不会说汉语。', 'Yǐqián wǒ bú huì shuō Hànyǔ.', 'Dulu saya tidak bisa bicara bahasa Mandarin.'],
    ],
    grammar: {
      title: '了 (le) = sudah / perubahan keadaan',
      pattern: 'Kata Kerja + 了',
      explanation:
        '了 menandai aksi yang sudah selesai. Di akhir kalimat, 了 juga bisa menunjukkan perubahan keadaan: 我饿了 = saya jadi lapar, 下雨了 = sekarang hujan. Untuk menyangkal, pakai 没(有) dan hapus 了: 我没吃炒饭 benar, 我没吃了 salah.',
      examples: [
        ['我吃了炒饭。', 'Wǒ chī le chǎofàn.', 'Saya sudah makan nasi goreng.'],
        ['他来了。', 'Tā lái le.', 'Dia sudah datang.'],
        ['我饿了。', 'Wǒ è le.', 'Saya jadi lapar.'],
        ['我没吃炒饭。', 'Wǒ méi chī chǎofàn.', 'Saya belum makan nasi goreng.'],
      ],
    },
    grammarPoints: [
      {
        title: '在 (zài) + kata kerja = sedang',
        pattern: '在 + Kata Kerja · 在 + Tempat',
        explanation:
          '在 sebelum kata kerja berarti “sedang”. 在 juga berarti “di” untuk tempat: 我在家 = saya di rumah.',
        examples: [
          ['我在吃炒饭。', 'Wǒ zài chī chǎofàn.', 'Saya sedang makan nasi goreng.'],
          ['他在学习。', 'Tā zài xuéxí.', 'Dia sedang belajar.'],
          ['我在餐厅吃炒饭。', 'Wǒ zài cāntīng chī chǎofàn.', 'Saya makan nasi goreng di restoran.'],
        ],
      },
      {
        title: '要 (yào) / 会 (huì) / 想 (xiǎng)',
        pattern: '要 = akan/mau · 会 = bisa/akan · 想 = ingin',
        explanation:
          '要 menyatakan niat yang kuat, 想 keinginan yang lebih halus, dan 会 kemampuan atau kemungkinan. 要 lebih tegas daripada 想.',
        examples: [
          ['我要去。', 'Wǒ yào qù.', 'Saya mau pergi.'],
          ['我会说汉语。', 'Wǒ huì shuō Hànyǔ.', 'Saya bisa bicara bahasa Mandarin.'],
          ['我想吃炒饭。', 'Wǒ xiǎng chī chǎofàn.', 'Saya ingin makan nasi goreng.'],
        ],
      },
      {
        title: '过 (guò) = pernah',
        pattern: 'Kata Kerja + 过 · Negasi: 没 + KK + 过',
        explanation: '过 setelah kata kerja menyatakan pengalaman yang pernah dialami.',
        examples: [
          ['我去过四川。', 'Wǒ qù guò Sìchuān.', 'Saya pernah ke Sichuan.'],
          ['他吃过四川炒饭。', 'Tā chī guò Sìchuān chǎofàn.', 'Dia pernah makan nasi goreng Sichuan.'],
          ['我没去过四川。', 'Wǒ méi qù guò Sìchuān.', 'Saya belum pernah ke Sichuan.'],
        ],
      },
      {
        title: '正在 (zhèngzài) = sedang (lebih formal)',
        pattern: '正在 + Kata Kerja',
        explanation: '正在 dipakai untuk aksi yang sedang berlangsung, biasanya dalam bahasa yang lebih formal.',
        examples: [['我正在吃饭。', 'Wǒ zhèngzài chīfàn.', 'Saya sedang makan.']],
      },
      {
        title: 'Ringkasan pola waktu',
        pattern: '了 · 没 · 在 · 要/会 · 想 · 过',
        explanation:
          'Sudah: KK + 了. Belum: 没 + KK. Sedang: 在 + KK. Akan: 要/会 + KK. Ingin: 想 + KK. Pernah: KK + 过.',
        examples: [
          ['我吃了。', 'Wǒ chī le.', 'Saya sudah makan.'],
          ['我没吃。', 'Wǒ méi chī.', 'Saya belum makan.'],
          ['我在吃。', 'Wǒ zài chī.', 'Saya sedang makan.'],
          ['我要吃。', 'Wǒ yào chī.', 'Saya mau makan.'],
          ['我想吃。', 'Wǒ xiǎng chī.', 'Saya ingin makan.'],
          ['我吃过。', 'Wǒ chī guò.', 'Saya pernah makan.'],
        ],
      },
      {
        title: 'Kata keterangan waktu',
        pattern: 'Waktu + Subjek + Kata Kerja',
        explanation:
          '今天 (hari ini), 明天 (besok), 昨天 (kemarin), 现在 (sekarang), 以后 (nanti/setelah), dan 以前 (dulu/sebelum) biasanya diletakkan di awal kalimat.',
        examples: [
          ['昨天我吃了四川炒饭。', 'Zuótiān wǒ chī le Sìchuān chǎofàn.', 'Kemarin saya sudah makan nasi goreng Sichuan.'],
          ['明天我要去餐厅。', 'Míngtiān wǒ yào qù cāntīng.', 'Besok saya akan pergi ke restoran.'],
          ['现在我正在学习汉语。', 'Xiànzài wǒ zhèngzài xuéxí Hànyǔ.', 'Sekarang saya sedang belajar bahasa Mandarin.'],
        ],
      },
      {
        title: 'Kalimat gabungan lengkap',
        pattern: 'Waktu + Subjek + 和 + 朋友 + 去 + 了 + 一家 + 餐厅',
        explanation:
          '和 (hé) = dan untuk kata benda, 一家 (yī jiā) = sebuah untuk restoran atau toko, 朋友 (péngyou) = teman.',
        examples: [
          [
            '昨天我和朋友去了一家四川餐厅，我们吃了很好吃的炒饭。',
            'Zuótiān wǒ hé péngyou qù le yī jiā Sìchuān cāntīng, wǒmen chī le hěn hǎochī de chǎofàn.',
            'Kemarin saya dan teman pergi ke sebuah restoran Sichuan, kami makan nasi goreng yang sangat enak.',
          ],
        ],
      },
    ],
  },

  // ================= BAB 6 · PENGHUBUNG & RESTORAN =================
  {
    id: 'penghubung',
    number: '11',
    title: 'Kata Penghubung & Kalimat Majemuk',
    subtitle: 'Gabungkan ide menjadi kalimat panjang',
    description:
      'Pakai 和, 因为…所以…, 虽然…但是…, 如果…就…, 一边…一边…, 不但…而且…, dan partikel akhir untuk membuat kalimat majemuk.',
    duration: 12,
    icon: 'chat',
    accent: 'jade',
    hanziSet: 'penghubung',
    speaking: {
      hanzi: '虽然四川炒饭很辣，但是很好吃。',
      pinyin: 'Suīrán Sìchuān chǎofàn hěn là, dànshì hěn hǎochī.',
      meaning: 'Walaupun nasi goreng Sichuan sangat pedas, tetapi sangat enak.',
      tip: 'Pasangan 虽然…但是… dipakai bersama. Berhenti sebentar setelah klausa pertama.',
    },
    goals: [
      'Menggunakan 和, 但是, 因为…所以…, dan 虽然…但是…',
      'Menyusun kalimat dengan 如果…就…, 一边…一边…, dan 不但…而且…',
      'Membedakan 或者 dan 还是 serta memakai partikel akhir',
    ],
    vocab: [
      ['和', 'hé', 'dan (kata benda)', '我和朋友吃炒饭。', 'Wǒ hé péngyou chī chǎofàn.', 'Saya dan teman makan nasi goreng.'],
      ['因为', 'yīnwèi', 'karena', '因为下雨，所以我没去。', 'Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.', 'Karena hujan, jadi saya tidak pergi.'],
      ['所以', 'suǒyǐ', 'jadi; karena itu', '我很饿，所以吃了两碗炒饭。', 'Wǒ hěn è, suǒyǐ chī le liǎng wǎn chǎofàn.', 'Saya sangat lapar, jadi makan dua mangkuk nasi goreng.'],
      ['但是', 'dànshì', 'tapi', '炒饭很好吃，但是很辣。', 'Chǎofàn hěn hǎochī, dànshì hěn là.', 'Nasi goreng enak, tapi sangat pedas.'],
      ['可是', 'kěshì', 'tapi (lebih lisan)', '我想去，可是我很忙。', 'Wǒ xiǎng qù, kěshì wǒ hěn máng.', 'Saya ingin pergi, tapi saya sibuk.'],
      ['或者', 'huòzhě', 'atau (pernyataan)', '我想吃炒饭或者面条。', 'Wǒ xiǎng chī chǎofàn huòzhě miàntiáo.', 'Saya ingin makan nasi goreng atau mi.'],
      ['还是', 'háishì', 'atau (pertanyaan)', '你吃炒饭还是面条？', 'Nǐ chī chǎofàn háishì miàntiáo?', 'Kamu makan nasi goreng atau mi?'],
      ['虽然', 'suīrán', 'walaupun', '虽然很辣，但是我很喜欢。', 'Suīrán hěn là, dànshì wǒ hěn xǐhuan.', 'Walaupun sangat pedas, tapi saya sangat suka.'],
      ['如果', 'rúguǒ', 'kalau', '如果明天下雨，我们就不去。', 'Rúguǒ míngtiān xià yǔ, wǒmen jiù bú qù.', 'Kalau besok hujan, kita tidak pergi.'],
      ['一边', 'yībiān', 'sambil', '我一边吃炒饭，一边看电视。', 'Wǒ yībiān chī chǎofàn, yībiān kàn diànshì.', 'Saya sambil makan nasi goreng, sambil nonton TV.'],
      ['还有', 'háiyǒu', 'dan juga; selain itu', '我吃了炒饭，还有喝了茶。', 'Wǒ chī le chǎofàn, háiyǒu hē le chá.', 'Saya makan nasi goreng, dan juga minum teh.'],
      ['吧', 'ba', 'yuk; ayo (ajakan)', '我们明天一起去吧！', 'Wǒmen míngtiān yīqǐ qù ba!', 'Besok kita pergi bersama, yuk!'],
    ],
    grammar: {
      title: 'Kata penghubung dasar',
      pattern: 'A + 和 + B · 因为…所以… · …，但是…',
      explanation:
        '和 hanya menghubungkan kata benda, bukan kalimat. 因为…所以… berarti “karena… jadi…”, sedangkan 但是 dan 可是 berarti “tapi” dan diletakkan di awal klausa kedua.',
      examples: [
        ['我和朋友吃炒饭。', 'Wǒ hé péngyou chī chǎofàn.', 'Saya dan teman makan nasi goreng.'],
        ['因为下雨，所以我没去。', 'Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.', 'Karena hujan, jadi saya tidak pergi.'],
        ['炒饭很好吃，但是很辣。', 'Chǎofàn hěn hǎochī, dànshì hěn là.', 'Nasi goreng enak, tapi sangat pedas.'],
      ],
    },
    grammarPoints: [
      {
        title: '因为…所以… (karena… jadi…)',
        pattern: '因为 + alasan，所以 + hasil',
        explanation: '因为 menjelaskan alasan, lalu 所以 menunjukkan hasilnya.',
        examples: [
          [
            '因为我很饿，所以我吃了两碗炒饭。',
            'Yīnwèi wǒ hěn è, suǒyǐ wǒ chī le liǎng wǎn chǎofàn.',
            'Karena saya sangat lapar, jadi saya makan dua mangkuk nasi goreng.',
          ],
        ],
      },
      {
        title: '虽然…但是… (walaupun… tapi…)',
        pattern: '虽然 + fakta，但是 + kontras',
        explanation: 'Pasangan ini menunjukkan fakta dan hal yang berlawanan dengannya.',
        examples: [
          [
            '虽然四川炒饭很辣，但是我很喜欢。',
            'Suīrán Sìchuān chǎofàn hěn là, dànshì wǒ hěn xǐhuan.',
            'Walaupun nasi goreng Sichuan sangat pedas, tapi saya sangat suka.',
          ],
        ],
      },
      {
        title: '如果…就… (kalau… maka…)',
        pattern: '如果 + syarat，就 + hasil',
        explanation: '如果 menentukan syarat, lalu 就 menunjukkan hasil yang mengikuti syarat itu.',
        examples: [
          [
            '如果你去四川，我就跟你一起去。',
            'Rúguǒ nǐ qù Sìchuān, wǒ jiù gēn nǐ yīqǐ qù.',
            'Kalau kamu pergi ke Sichuan, saya ikut pergi bersamamu.',
          ],
          [
            '如果明天不下雨，我们就去餐厅。',
            'Rúguǒ míngtiān bù xià yǔ, wǒmen jiù qù cāntīng.',
            'Kalau besok tidak hujan, kita pergi ke restoran.',
          ],
        ],
      },
      {
        title: '一边…一边… (sambil… sambil…)',
        pattern: '一边 + KK1，一边 + KK2',
        explanation: 'Dipakai untuk dua aksi yang dilakukan pada saat yang bersamaan.',
        examples: [
          [
            '我一边吃炒饭，一边看电视。',
            'Wǒ yībiān chī chǎofàn, yībiān kàn diànshì.',
            'Saya sambil makan nasi goreng, sambil nonton TV.',
          ],
        ],
      },
      {
        title: '不但…而且… (tidak hanya… tapi juga…)',
        pattern: '不但 + A，而且 + B',
        explanation: 'Menambahkan sifat kedua yang searah atau lebih kuat dari sifat pertama.',
        examples: [
          [
            '四川炒饭不但很好吃，而且很便宜。',
            'Sìchuān chǎofàn bùdàn hěn hǎochī, érqiě hěn piányi.',
            'Nasi goreng Sichuan tidak hanya enak, tapi juga murah.',
          ],
        ],
      },
      {
        title: '或者 vs 还是 (atau)',
        pattern: '或者 = atau (pernyataan) · 还是 = atau (pertanyaan)',
        explanation: 'Gunakan 或者 dalam kalimat pernyataan, dan 还是 dalam kalimat pertanyaan.',
        examples: [
          ['我想吃炒饭或者面条。', 'Wǒ xiǎng chī chǎofàn huòzhě miàntiáo.', 'Saya ingin makan nasi goreng atau mi.'],
          ['你吃炒饭还是面条？', 'Nǐ chī chǎofàn háishì miàntiáo?', 'Kamu makan nasi goreng atau mi?'],
        ],
      },
      {
        title: '还有 (háiyǒu) = dan juga / selain itu',
        pattern: 'Kalimat 1，还有 + Kalimat 2',
        explanation: '还有 menambahkan informasi lain setelah pernyataan pertama.',
        examples: [
          ['我吃了炒饭，还有喝了茶。', 'Wǒ chī le chǎofàn, háiyǒu hē le chá.', 'Saya makan nasi goreng, dan juga minum teh.'],
        ],
      },
      {
        title: 'Kalimat majemuk lengkap',
        pattern: '虽然…但是…因为…所以…一边…一边…如果…就…',
        explanation: '也 (yě) = juga, 那 (nà) = itu, 吧 (ba) = partikel ajakan seperti “yuk”.',
        examples: [
          [
            '虽然四川炒饭很辣，但是因为它很好吃，所以我一边吃，一边喝水。如果你也想吃，我们明天就一起去那家餐厅吧！',
            'Suīrán Sìchuān chǎofàn hěn là, dànshì yīnwèi tā hěn hǎochī, suǒyǐ wǒ yībiān chī, yībiān hē shuǐ. Rúguǒ nǐ yě xiǎng chī, wǒmen míngtiān jiù yīqǐ qù nà jiā cāntīng ba!',
            'Walaupun nasi goreng Sichuan sangat pedas, tapi karena sangat enak, jadi saya sambil makan, sambil minum air. Kalau kamu juga ingin makan, besok kita pergi bersama ke restoran itu, yuk!',
          ],
        ],
      },
      {
        title: 'Partikel akhir kalimat',
        pattern: '吗 · 吧 · 呢 · 啊',
        explanation:
          '吗 = pertanyaan ya/tidak, 吧 = ajakan atau saran, 呢 = “bagaimana dengan…”, 啊 = penekanan atau kejutan.',
        examples: [
          ['你好吗？', 'Nǐ hǎo ma?', 'Apa kabar?'],
          ['我们去吧！', 'Wǒmen qù ba!', 'Ayo kita pergi!'],
          ['你呢？', 'Nǐ ne?', 'Kamu bagaimana?'],
          ['好吃啊！', 'Hǎochī a!', 'Enak banget!'],
        ],
      },
    ],
  },
  {
    id: 'restoran',
    number: '12',
    title: 'Percakapan di Restoran',
    subtitle: 'Pesan makanan dan bayar dengan percaya diri',
    description:
      'Kuasai kosakata meja makan, frasa memesan, cara minta pedas atau tidak pedas, angka harga, dan dialog lengkap di restoran.',
    duration: 12,
    icon: 'utensils',
    accent: 'plum',
    hanziSet: 'restoran',
    speaking: {
      hanzi: '我要一份四川炒饭，少辣。',
      pinyin: 'Wǒ yào yī fèn Sìchuān chǎofàn, shǎo là.',
      meaning: 'Saya mau satu porsi nasi goreng Sichuan, kurang pedas.',
      tip: '份 (fèn) dipakai untuk porsi makanan. 少辣 (shǎo là) berarti kurang pedas.',
    },
    goals: [
      'Menyebut peralatan makan dan minuman di restoran',
      'Memesan makanan dan mengatur tingkat pedas',
      'Menanyakan harga, membayar, dan membungkus makanan',
    ],
    vocab: [
      ['餐厅', 'cāntīng', 'restoran', '这里有餐厅吗？', 'Zhèlǐ yǒu cāntīng ma?', 'Apakah di sini ada restoran?'],
      ['菜单', 'càidān', 'menu', '有菜单吗？', 'Yǒu càidān ma?', 'Ada menu?'],
      ['服务员', 'fúwùyuán', 'pelayan', '服务员，结账！', 'Fúwùyuán, jiézhàng!', 'Pelayan, bayar!'],
      ['筷子', 'kuàizi', 'sumpit', '请给我一双筷子。', 'Qǐng gěi wǒ yì shuāng kuàizi.', 'Tolong beri saya sepasang sumpit.'],
      ['勺子', 'sháozi', 'sendok', '我需要一个勺子。', 'Wǒ xūyào yí ge sháozi.', 'Saya perlu satu sendok.'],
      ['杯子', 'bēizi', 'gelas', '桌上有杯子。', 'Zhuō shàng yǒu bēizi.', 'Di meja ada gelas.'],
      ['碗', 'wǎn', 'mangkuk', '我要一碗米饭。', 'Wǒ yào yì wǎn mǐfàn.', 'Saya mau semangkuk nasi.'],
      ['盘子', 'pánzi', 'piring', '盘子很大。', 'Pánzi hěn dà.', 'Piringnya besar.'],
      ['啤酒', 'píjiǔ', 'bir', '我要一瓶啤酒。', 'Wǒ yào yì píng píjiǔ.', 'Saya mau sebotol bir.'],
      ['炒饭', 'chǎofàn', 'nasi goreng', '四川炒饭很好吃。', 'Sìchuān chǎofàn hěn hǎochī.', 'Nasi goreng Sichuan sangat enak.'],
      ['辣', 'là', 'pedas', '这个辣吗？', 'Zhège là ma?', 'Ini pedas?'],
      ['结账', 'jiézhàng', 'bayar; minta bon', '服务员，结账！', 'Fúwùyuán, jiézhàng!', 'Pelayan, bayar!'],
      ['打包', 'dǎbāo', 'bungkus', '请打包，谢谢。', 'Qǐng dǎbāo, xièxie.', 'Tolong bungkus, terima kasih.'],
      ['推荐', 'tuījiàn', 'rekomendasi', '你们有什么推荐？', 'Nǐmen yǒu shénme tuījiàn?', 'Apa rekomendasi kalian?'],
      ['请问', 'qǐngwèn', 'permisi (mau tanya)', '请问，洗手间在哪里？', 'Qǐngwèn, xǐshǒujiān zài nǎlǐ?', 'Permisi, di mana toilet?'],
      ['好吃', 'hǎochī', 'enak', '这碗面条很好吃。', 'Zhè wǎn miàntiáo hěn hǎochī.', 'Semangkuk mi ini sangat enak.'],
      ['便宜', 'piányi', 'murah', '这家餐厅很便宜。', 'Zhè jiā cāntīng hěn piányi.', 'Restoran ini murah.'],
      ['一共', 'yīgòng', 'totalnya; seluruhnya', '一共多少钱？', 'Yīgòng duōshao qián?', 'Totalnya berapa?'],
      ['可以', 'kěyǐ', 'bisa; boleh', '可以刷卡吗？', 'Kěyǐ shuā kǎ ma?', 'Bisa bayar pakai kartu?'],
    ],
    grammar: {
      title: 'Frasa memesan makanan',
      pattern: '我要 + 一份 / 一杯 / 一碗 + makanan/minuman',
      explanation:
        '份 (fèn) = porsi makanan, 杯 (bēi) = gelas untuk minuman, 碗 (wǎn) = mangkuk untuk nasi atau mi. Untuk tingkat pedas, pakai 不要辣 (tidak pedas), 少辣 (kurang pedas), atau 多辣 (lebih pedas).',
      examples: [
        ['我要一份炒饭。', 'Wǒ yào yī fèn chǎofàn.', 'Saya mau satu porsi nasi goreng.'],
        ['这个辣吗？', 'Zhège là ma?', 'Ini pedas?'],
        ['我要一杯茶。', 'Wǒ yào yī bēi chá.', 'Saya mau satu gelas teh.'],
        ['再来一份。', 'Zài lái yī fèn.', 'Tambah satu porsi lagi.'],
      ],
    },
    grammarPoints: [
      {
        title: 'Frasa memesan lainnya',
        pattern: '有菜单吗？ · 你们有什么推荐？ · 不要辣 / 少辣 / 多辣',
        explanation:
          '我要这个 = saya mau ini. 不要辣 berarti jangan pedas, 少辣 kurang pedas, 多辣 lebih pedas.',
        examples: [
          ['有菜单吗？', 'Yǒu càidān ma?', 'Ada menu?'],
          ['你们有什么推荐？', 'Nǐmen yǒu shénme tuījiàn?', 'Apa rekomendasi kalian?'],
          ['不要辣。', 'Bù yào là.', 'Jangan pedas.'],
          ['少辣。', 'Shǎo là.', 'Kurang pedas.'],
          ['我要这个。', 'Wǒ yào zhège.', 'Saya mau ini.'],
        ],
      },
      {
        title: 'Frasa penting lainnya',
        pattern: '请问 · 几位？ · 请稍等 · 一共多少钱？ · 可以刷卡吗？',
        explanation:
          '现金 (xiànjīn) = tunai, 发票 (fāpiào) = struk/faktur. 我吃饱了 berarti saya kenyang, dan 太辣了 berarti terlalu pedas.',
        examples: [
          ['请问，几位？', 'Qǐngwèn, jǐ wèi?', 'Permisi, berapa orang?'],
          ['请稍等。', 'Qǐng shāo děng.', 'Mohon tunggu sebentar.'],
          ['一共多少钱？', 'Yīgòng duōshao qián?', 'Totalnya berapa?'],
          ['可以刷卡吗？', 'Kěyǐ shuā kǎ ma?', 'Bisa bayar pakai kartu?'],
          ['我吃饱了。', 'Wǒ chī bǎo le.', 'Saya kenyang.'],
        ],
      },
      {
        title: 'Angka untuk harga',
        pattern: '二 (èr) untuk angka · 两 (liǎng) + satuan',
        explanation:
          '两 dipakai sebelum satuan: 两碗 = dua mangkuk, 两位 = dua orang. 二 dipakai untuk angka dan nomor: 二十 = 20, 二月 = Februari.',
        examples: [
          ['两碗面条', 'liǎng wǎn miàntiáo', 'dua mangkuk mi'],
          ['二十', 'èrshí', 'dua puluh'],
          ['五十', 'wǔshí', 'lima puluh'],
          ['一百', 'yībǎi', 'seratus'],
        ],
      },
      {
        title: 'Kalimat gabungan di restoran',
        pattern: '如果 … 就 … · 虽然 … 但是 … · 以后',
        explanation: '点 (diǎn) = pesan makanan, 能 (néng) = bisa, 吃完 (chī wán) = selesai makan.',
        examples: [
          ['你可以点一份四川炒饭。', 'Nǐ kěyǐ diǎn yī fèn Sìchuān chǎofàn.', 'Kamu bisa pesan satu porsi nasi goreng Sichuan.'],
          ['如果你不能吃辣，你可以说“少辣”。', 'Rúguǒ nǐ bù néng chī là, nǐ kěyǐ shuō “shǎo là”.', 'Kalau kamu tidak bisa makan pedas, kamu bisa bilang “kurang pedas”.'],
          ['吃完以后，你要说“服务员，结账！”', 'Chī wán yǐhòu, nǐ yào shuō “fúwùyuán, jiézhàng!”', 'Setelah selesai makan, kamu harus bilang “pelayan, bayar!”'],
        ],
      },
    ],
  },

  // ================= BAB 7 · KOSAKATA TAMBAHAN =================
  {
    id: 'kata-kerja',
    number: '13',
    title: 'Kata Kerja Umum',
    subtitle: 'Aksi sehari-hari dalam bahasa Mandarin',
    description:
      'Perluas kosakata dengan kata kerja yang sering dipakai: makan, minum, pergi, datang, melihat, mendengar, berbicara, dan banyak lagi.',
    duration: 10,
    icon: 'play',
    accent: 'red',
    hanziSet: 'katakerja',
    speaking: {
      hanzi: '我喜欢学习汉语。',
      pinyin: 'Wǒ xǐhuan xuéxí Hànyǔ.',
      meaning: 'Saya suka belajar bahasa Mandarin.',
      tip: '喜欢 (xǐhuan) diikuti kata kerja lain: 喜欢学习 = suka belajar.',
    },
    goals: [
      'Mengenali 16 kata kerja umum',
      'Memakai kata kerja dalam kalimat sederhana',
      'Menyusun kata kerja setelah subjek',
    ],
    vocab: [
      ['吃', 'chī', 'makan', '我吃米饭。', 'Wǒ chī mǐfàn.', 'Saya makan nasi.'],
      ['喝', 'hē', 'minum', '你喝茶吗？', 'Nǐ hē chá ma?', 'Apakah kamu minum teh?'],
      ['去', 'qù', 'pergi', '明天我去学校。', 'Míngtiān wǒ qù xuéxiào.', 'Besok saya pergi ke sekolah.'],
      ['来', 'lái', 'datang', '他来了。', 'Tā lái le.', 'Dia sudah datang.'],
      ['看', 'kàn', 'lihat; nonton', '晚上我看书。', 'Wǎnshang wǒ kàn shū.', 'Malam hari saya membaca buku.'],
      ['听', 'tīng', 'dengar', '我听音乐。', 'Wǒ tīng yīnyuè.', 'Saya mendengar musik.'],
      ['说', 'shuō', 'bicara', '我会说汉语。', 'Wǒ huì shuō Hànyǔ.', 'Saya bisa bicara bahasa Mandarin.'],
      ['写', 'xiě', 'tulis', '我写汉字。', 'Wǒ xiě Hànzì.', 'Saya menulis huruf Han.'],
      ['读', 'dú', 'baca', '我读课文。', 'Wǒ dú kèwén.', 'Saya membaca teks pelajaran.'],
      ['学习', 'xuéxí', 'belajar', '我们学习汉语。', 'Wǒmen xuéxí Hànyǔ.', 'Kami belajar bahasa Mandarin.'],
      ['买', 'mǎi', 'beli', '我买四本书。', 'Wǒ mǎi sì běn shū.', 'Saya membeli empat buku.'],
      ['做', 'zuò', 'buat; lakukan', '你做什么？', 'Nǐ zuò shénme?', 'Kamu sedang melakukan apa?'],
      ['喜欢', 'xǐhuan', 'suka', '我喜欢喝茶。', 'Wǒ xǐhuan hē chá.', 'Saya suka minum teh.'],
      ['想', 'xiǎng', 'ingin; pikir', '我想吃炒饭。', 'Wǒ xiǎng chī chǎofàn.', 'Saya ingin makan nasi goreng.'],
      ['知道', 'zhīdào', 'tahu', '我知道他的名字。', 'Wǒ zhīdào tā de míngzi.', 'Saya tahu namanya.'],
      ['认识', 'rènshi', 'kenal', '认识你很高兴。', 'Rènshi nǐ hěn gāoxìng.', 'Senang berkenalan denganmu.'],
    ],
    grammar: {
      title: 'Kata kerja dalam kalimat',
      pattern: 'Subjek + Kata Kerja + Objek',
      explanation:
        'Kata kerja Mandarin tidak berubah bentuk. Letakkan kata kerja setelah subjek, lalu objek setelah kata kerja. Waktu dijelaskan dengan kata keterangan atau partikel seperti 了 dan 在.',
      examples: [
        ['我吃炒饭。', 'Wǒ chī chǎofàn.', 'Saya makan nasi goreng.'],
        ['他喝茶。', 'Tā hē chá.', 'Dia minum teh.'],
        ['我们学习汉语。', 'Wǒmen xuéxí Hànyǔ.', 'Kami belajar bahasa Mandarin.'],
      ],
    },
  },
  {
    id: 'kata-sifat',
    number: '14',
    title: 'Kata Sifat Umum',
    subtitle: 'Deskripsikan benda dan suasana',
    description:
      'Gunakan kata sifat untuk menyebut ukuran, harga, rasa, cuaca, dan kondisi benda. Lengkap dengan pola 很 dan bentuk penyangkalannya.',
    duration: 10,
    icon: 'sparkles',
    accent: 'gold',
    hanziSet: 'katasifat',
    speaking: {
      hanzi: '这个苹果很便宜。',
      pinyin: 'Zhège píngguǒ hěn piányi.',
      meaning: 'Apel ini murah.',
      tip: '很 (hěn) menghubungkan subjek dengan kata sifat. Bunyinya tidak harus “sangat”.',
    },
    goals: [
      'Mengenali 12 kata sifat umum',
      'Memakai pola Subjek + 很 + Kata Sifat',
      'Menyangkal kata sifat dengan 不',
    ],
    vocab: [
      ['好', 'hǎo', 'baik; bagus', '今天天气很好。', 'Jīntiān tiānqì hěn hǎo.', 'Hari ini cuacanya sangat baik.'],
      ['大', 'dà', 'besar', '这个盘子很大。', 'Zhège pánzi hěn dà.', 'Piring ini besar.'],
      ['小', 'xiǎo', 'kecil', '我的猫很小。', 'Wǒ de māo hěn xiǎo.', 'Kucing saya kecil.'],
      ['多', 'duō', 'banyak', '这里的人很多。', 'Zhèlǐ de rén hěn duō.', 'Di sini orangnya banyak.'],
      ['少', 'shǎo', 'sedikit', '今天人很少。', 'Jīntiān rén hěn shǎo.', 'Hari ini orangnya sedikit.'],
      ['高', 'gāo', 'tinggi', '爸爸很高。', 'Bàba hěn gāo.', 'Ayah tinggi.'],
      ['便宜', 'piányi', 'murah', '这家餐厅很便宜。', 'Zhè jiā cāntīng hěn piányi.', 'Restoran ini murah.'],
      ['贵', 'guì', 'mahal', '这本书很贵。', 'Zhè běn shū hěn guì.', 'Buku ini mahal.'],
      ['热', 'rè', 'panas', '今天很热。', 'Jīntiān hěn rè.', 'Hari ini panas.'],
      ['冷', 'lěng', 'dingin', '今天很冷。', 'Jīntiān hěn lěng.', 'Hari ini dingin.'],
      ['新', 'xīn', 'baru', '他的手机很新。', 'Tā de shǒujī hěn xīn.', 'Ponselnya baru.'],
      ['旧', 'jiù', 'lama', '这个桌子很旧。', 'Zhège zhuōzi hěn jiù.', 'Meja ini lama.'],
    ],
    grammar: {
      title: 'Kata sifat dengan 很',
      pattern: 'Subjek + 很 + Kata Sifat',
      explanation:
        'Kata sifat biasanya didahului 很. Untuk menyangkal, ganti 很 dengan 不: 不贵 (tidak mahal), 不冷 (tidak dingin).',
      examples: [
        ['今天很热。', 'Jīntiān hěn rè.', 'Hari ini panas.'],
        ['这本书很便宜。', 'Zhè běn shū hěn piányi.', 'Buku ini murah.'],
        ['他的手机不新。', 'Tā de shǒujī bù xīn.', 'Ponselnya tidak baru.'],
      ],
    },
  },
  {
    id: 'kata-tanya',
    number: '15',
    title: 'Kata Tanya',
    subtitle: 'Tanyakan apa saja dengan tepat',
    description:
      'Latih kata tanya 什么, 谁, 哪里, 什么时候, 为什么, 怎么, 多少, dan 几. Letakkan kata tanya di posisi jawaban, tanpa 吗.',
    duration: 9,
    icon: 'target',
    accent: 'jade',
    hanziSet: 'kata-tanya',
    speaking: {
      hanzi: '你什么时候去中国？',
      pinyin: 'Nǐ shénme shíhou qù Zhōngguó?',
      meaning: 'Kapan kamu pergi ke Tiongkok?',
      tip: '什么时候 (shénme shíhou) berarti “kapan” dan diletakkan sebelum kata kerja.',
    },
    goals: [
      'Mengenali 8 kata tanya penting',
      'Meletakkan kata tanya di posisi jawaban',
      'Membedakan 几 dan 多少 untuk menanyakan jumlah',
    ],
    vocab: [
      ['什么', 'shénme', 'apa', '你喜欢什么？', 'Nǐ xǐhuan shénme?', 'Kamu suka apa?'],
      ['谁', 'shéi', 'siapa', '他是谁？', 'Tā shì shéi?', 'Dia siapa?'],
      ['哪里', 'nǎlǐ', 'di mana', '你在哪里？', 'Nǐ zài nǎlǐ?', 'Kamu di mana?'],
      ['什么时候', 'shénme shíhou', 'kapan', '你什么时候去中国？', 'Nǐ shénme shíhou qù Zhōngguó?', 'Kapan kamu pergi ke Tiongkok?'],
      ['为什么', 'wèishénme', 'mengapa', '你为什么学习汉语？', 'Nǐ wèishénme xuéxí Hànyǔ?', 'Mengapa kamu belajar bahasa Mandarin?'],
      ['怎么', 'zěnme', 'bagaimana', '这个字怎么写？', 'Zhège zì zěnme xiě?', 'Bagaimana cara menulis karakter ini?'],
      ['多少', 'duōshao', 'berapa (jumlah)', '一共多少钱？', 'Yīgòng duōshao qián?', 'Totalnya berapa?'],
      ['几', 'jǐ', 'berapa (kecil)', '你有几个朋友？', 'Nǐ yǒu jǐ ge péngyou?', 'Kamu punya berapa teman?'],
    ],
    grammar: {
      title: 'Kata tanya menggantikan jawaban',
      pattern: 'Subjek + Kata Kerja + Kata Tanya',
      explanation:
        'Letakkan kata tanya di posisi tempat jawaban seharusnya muncul. Jangan tambahkan 吗 jika kalimat sudah memakai kata tanya. 几 dipakai untuk jumlah kecil; 多少 untuk jumlah yang tidak pasti atau harga.',
      examples: [
        ['你去哪里？', 'Nǐ qù nǎlǐ?', 'Kamu pergi ke mana?'],
        ['你什么时候来？', 'Nǐ shénme shíhou lái?', 'Kapan kamu datang?'],
        ['你有几个朋友？', 'Nǐ yǒu jǐ ge péngyou?', 'Kamu punya berapa teman?'],
      ],
    },
  },
];

export const extraHanziSets = [
  { id: 'tatabahasa', label: 'Tata Bahasa', lessonId: 'tata-bahasa' },
  { id: 'aspekwaktu', label: 'Aspek Waktu', lessonId: 'aspek-waktu' },
  { id: 'penghubung', label: 'Penghubung', lessonId: 'penghubung' },
  { id: 'restoran', label: 'Restoran', lessonId: 'restoran' },
  { id: 'katakerja', label: 'Kata Kerja', lessonId: 'kata-kerja' },
  { id: 'katasifat', label: 'Kata Sifat', lessonId: 'kata-sifat' },
  { id: 'kata-tanya', label: 'Kata Tanya', lessonId: 'kata-tanya' },
];

export const extraHanzi = [
  // Tata bahasa.
  { char: '学', pinyin: 'xué', meaning: 'belajar', set: 'tatabahasa' },
  { char: '习', pinyin: 'xí', meaning: 'berlatih', set: 'tatabahasa' },
  { char: '汉', pinyin: 'hàn', meaning: 'Tionghoa', set: 'tatabahasa' },
  { char: '语', pinyin: 'yǔ', meaning: 'bahasa', set: 'tatabahasa' },
  { char: '说', pinyin: 'shuō', meaning: 'bicara', set: 'tatabahasa' },
  { char: '问', pinyin: 'wèn', meaning: 'bertanya', set: 'tatabahasa' },
  { char: '写', pinyin: 'xiě', meaning: 'menulis', set: 'tatabahasa' },
  { char: '字', pinyin: 'zì', meaning: 'huruf; karakter', set: 'tatabahasa' },
  // Aspek waktu.
  { char: '去', pinyin: 'qù', meaning: 'pergi', set: 'aspekwaktu' },
  { char: '来', pinyin: 'lái', meaning: 'datang', set: 'aspekwaktu' },
  { char: '过', pinyin: 'guò', meaning: 'melewati; pernah', set: 'aspekwaktu' },
  { char: '会', pinyin: 'huì', meaning: 'bisa; akan', set: 'aspekwaktu' },
  { char: '想', pinyin: 'xiǎng', meaning: 'ingin; pikir', set: 'aspekwaktu' },
  { char: '要', pinyin: 'yào', meaning: 'mau; akan', set: 'aspekwaktu' },
  { char: '在', pinyin: 'zài', meaning: 'di; sedang', set: 'aspekwaktu' },
  { char: '没', pinyin: 'méi', meaning: 'belum; tidak', set: 'aspekwaktu' },
  // Penghubung.
  { char: '和', pinyin: 'hé', meaning: 'dan', set: 'penghubung' },
  { char: '因', pinyin: 'yīn', meaning: 'sebab', set: 'penghubung' },
  { char: '为', pinyin: 'wèi', meaning: 'untuk', set: 'penghubung' },
  { char: '所', pinyin: 'suǒ', meaning: 'tempat', set: 'penghubung' },
  { char: '以', pinyin: 'yǐ', meaning: 'dengan', set: 'penghubung' },
  { char: '但', pinyin: 'dàn', meaning: 'tetapi', set: 'penghubung' },
  { char: '还', pinyin: 'hái', meaning: 'masih; juga', set: 'penghubung' },
  { char: '或', pinyin: 'huò', meaning: 'atau', set: 'penghubung' },
  // Restoran.
  { char: '餐', pinyin: 'cān', meaning: 'makan; santapan', set: 'restoran' },
  { char: '厅', pinyin: 'tīng', meaning: 'ruang; aula', set: 'restoran' },
  { char: '菜', pinyin: 'cài', meaning: 'sayur; masakan', set: 'restoran' },
  { char: '单', pinyin: 'dān', meaning: 'daftar; satu', set: 'restoran' },
  { char: '筷', pinyin: 'kuài', meaning: 'sumpit', set: 'restoran' },
  { char: '碗', pinyin: 'wǎn', meaning: 'mangkuk', set: 'restoran' },
  { char: '盘', pinyin: 'pán', meaning: 'piring', set: 'restoran' },
  { char: '辣', pinyin: 'là', meaning: 'pedas', set: 'restoran' },
  { char: '结', pinyin: 'jié', meaning: 'mengikat; menutup', set: 'restoran' },
  { char: '账', pinyin: 'zhàng', meaning: 'tagihan', set: 'restoran' },
  // Kata kerja.
  { char: '看', pinyin: 'kàn', meaning: 'melihat', set: 'katakerja' },
  { char: '听', pinyin: 'tīng', meaning: 'mendengar', set: 'katakerja' },
  { char: '读', pinyin: 'dú', meaning: 'membaca', set: 'katakerja' },
  { char: '买', pinyin: 'mǎi', meaning: 'membeli', set: 'katakerja' },
  { char: '做', pinyin: 'zuò', meaning: 'membuat; melakukan', set: 'katakerja' },
  { char: '知', pinyin: 'zhī', meaning: 'tahu', set: 'katakerja' },
  { char: '道', pinyin: 'dào', meaning: 'jalan; tahu', set: 'katakerja' },
  { char: '认', pinyin: 'rèn', meaning: 'mengenal', set: 'katakerja' },
  { char: '识', pinyin: 'shí', meaning: 'mengetahui', set: 'katakerja' },
  // Kata sifat.
  { char: '多', pinyin: 'duō', meaning: 'banyak', set: 'katasifat' },
  { char: '少', pinyin: 'shǎo', meaning: 'sedikit', set: 'katasifat' },
  { char: '高', pinyin: 'gāo', meaning: 'tinggi', set: 'katasifat' },
  { char: '贵', pinyin: 'guì', meaning: 'mahal', set: 'katasifat' },
  { char: '热', pinyin: 'rè', meaning: 'panas', set: 'katasifat' },
  { char: '冷', pinyin: 'lěng', meaning: 'dingin', set: 'katasifat' },
  { char: '新', pinyin: 'xīn', meaning: 'baru', set: 'katasifat' },
  { char: '旧', pinyin: 'jiù', meaning: 'lama', set: 'katasifat' },
  { char: '便', pinyin: 'biàn', meaning: 'mudah; murah', set: 'katasifat' },
  { char: '宜', pinyin: 'yí', meaning: 'sesuai; pantas', set: 'katasifat' },
  // Kata tanya.
  { char: '谁', pinyin: 'shéi', meaning: 'siapa', set: 'kata-tanya' },
  { char: '哪', pinyin: 'nǎ', meaning: 'mana', set: 'kata-tanya' },
  { char: '什', pinyin: 'shén', meaning: 'apa (bagian kata)', set: 'kata-tanya' },
  { char: '么', pinyin: 'me', meaning: 'partikel tanya', set: 'kata-tanya' },
  { char: '候', pinyin: 'hòu', meaning: 'waktu; menunggu', set: 'kata-tanya' },
];

export const extraUnits = [
  {
    id: 'tata-bahasa-waktu',
    number: '5',
    title: 'Tata Bahasa & Waktu',
    subtitle: 'Susun kalimat dan tandai waktu aksi',
    accent: 'gold',
    lessonIds: ['tata-bahasa', 'aspek-waktu'],
    pitStop: {
      storyId: 'rencana-akhir-pekan',
      speaking: {
        hanzi: '我一边吃饭，一边听音乐。',
        pinyin: 'Wǒ yībiān chīfàn, yībiān tīng yīnyuè.',
        meaning: 'Saya sambil makan, sambil mendengar musik.',
        tip: '一边…一边… dipakai untuk dua aksi yang berlangsung bersamaan.',
      },
      review: [
        ['喜欢', 'xǐhuan', 'suka'],
        ['但是', 'dànshì', 'tapi'],
        ['因为', 'yīnwèi', 'karena'],
        ['炒饭', 'chǎofàn', 'nasi goreng'],
      ],
    },
  },
  {
    id: 'hubungan-restoran',
    number: '6',
    title: 'Penghubung & Restoran',
    subtitle: 'Kalimat majemuk dan percakapan di restoran',
    accent: 'jade',
    lessonIds: ['penghubung', 'restoran'],
    pitStop: {
      storyId: 'restoran-sichuan',
      speaking: {
        hanzi: '请问，一共多少钱？',
        pinyin: 'Qǐngwèn, yīgòng duōshao qián?',
        meaning: 'Permisi, totalnya berapa?',
        tip: '请问 (qǐngwèn) dipakai di awal pertanyaan agar terdengar sopan.',
      },
      review: [
        ['虽然', 'suīrán', 'walaupun'],
        ['如果', 'rúguǒ', 'kalau'],
        ['餐厅', 'cāntīng', 'restoran'],
        ['菜单', 'càidān', 'menu'],
      ],
    },
  },
  {
    id: 'kosakata-harian',
    number: '7',
    title: 'Kosakata Tambahan',
    subtitle: 'Kata kerja, kata sifat, dan kata tanya sehari-hari',
    accent: 'plum',
    lessonIds: ['kata-kerja', 'kata-sifat', 'kata-tanya'],
    pitStop: {
      storyId: 'hari-sibuk',
      speaking: {
        hanzi: '请问，这个字怎么写？',
        pinyin: 'Qǐngwèn, zhège zì zěnme xiě?',
        meaning: 'Permisi, bagaimana cara menulis karakter ini?',
        tip: '怎么写 (zěnme xiě) berarti “bagaimana cara menulis”.',
      },
      review: [
        ['汉语', 'Hànyǔ', 'bahasa Mandarin'],
        ['学习', 'xuéxí', 'belajar'],
        ['便宜', 'piányi', 'murah'],
        ['什么时候', 'shénme shíhou', 'kapan'],
      ],
    },
  },
];

export const extraStories = [
  {
    id: 'rencana-akhir-pekan',
    title: 'Rencana Akhir Pekan',
    subtitle: 'Bab 5 · Ana dan Xiaoming merencanakan akhir pekan.',
    level: 'Bab 5',
    char: '时',
    accent: 'gold',
    lines: [
      ['小明', '明天你要去哪里？', 'Míngtiān nǐ yào qù nǎlǐ?', 'Besok kamu mau pergi ke mana?'],
      ['Ana', '我想去四川餐厅。你去过四川吗？', 'Wǒ xiǎng qù Sìchuān cāntīng. Nǐ qù guò Sìchuān ma?', 'Saya ingin pergi ke restoran Sichuan. Apakah kamu pernah ke Sichuan?'],
      ['小明', '我没去过四川，但是我很喜欢吃四川炒饭。', 'Wǒ méi qù guò Sìchuān, dànshì wǒ hěn xǐhuan chī Sìchuān chǎofàn.', 'Saya belum pernah ke Sichuan, tapi saya sangat suka makan nasi goreng Sichuan.'],
      ['Ana', '太好了！明天我们一起去吧。', 'Tài hǎo le! Míngtiān wǒmen yīqǐ qù ba.', 'Bagus sekali! Besok kita pergi bersama, yuk.'],
      ['小明', '好！我正在学汉语，我可以点菜。', 'Hǎo! Wǒ zhèngzài xué Hànyǔ, wǒ kěyǐ diǎn cài.', 'Baik! Saya sedang belajar bahasa Mandarin, saya bisa memesan makanan.'],
      ['Ana', '我们可以一边吃炒饭，一边喝茶。', 'Wǒmen kěyǐ yībiān chī chǎofàn, yībiān hē chá.', 'Kita bisa sambil makan nasi goreng, sambil minum teh.'],
    ],
  },
  {
    id: 'restoran-sichuan',
    title: 'Di Restoran Sichuan',
    subtitle: 'Bab 6 · Memesan makanan, minta kurang pedas, lalu membayar.',
    level: 'Bab 6',
    char: '食',
    accent: 'jade',
    lines: [
      ['服务员', '你好！请问几位？', 'Nǐ hǎo! Qǐngwèn jǐ wèi?', 'Halo! Permisi, berapa orang?'],
      ['小明', '两位。', 'Liǎng wèi.', 'Dua orang.'],
      ['服务员', '请这边坐。这是菜单。', 'Qǐng zhèbiān zuò. Zhè shì càidān.', 'Silakan duduk di sini. Ini menunya.'],
      ['Ana', '谢谢。你们有什么推荐？', 'Xièxie. Nǐmen yǒu shénme tuījiàn?', 'Terima kasih. Apa rekomendasi kalian?'],
      ['服务员', '我们的四川炒饭很好吃，但是很辣。', 'Wǒmen de Sìchuān chǎofàn hěn hǎochī, dànshì hěn là.', 'Nasi goreng Sichuan kami sangat enak, tapi sangat pedas.'],
      ['小明', '那我要一份四川炒饭，少辣。还要一杯茶。', 'Nà wǒ yào yī fèn Sìchuān chǎofàn, shǎo là. Háiyào yī bēi chá.', 'Kalau begitu saya mau satu porsi nasi goreng Sichuan, kurang pedas. Juga satu gelas teh.'],
      ['服务员', '好的，请稍等。', 'Hǎo de, qǐng shāo děng.', 'Baik, mohon tunggu sebentar.'],
      ['Ana', '服务员，结账！一共多少钱？', 'Fúwùyuán, jiézhàng! Yīgòng duōshao qián?', 'Pelayan, bayar! Totalnya berapa?'],
      ['服务员', '一共五十块。', 'Yīgòng wǔshí kuài.', 'Totalnya 50 yuan.'],
      ['小明', '可以刷卡吗？', 'Kěyǐ shuā kǎ ma?', 'Bisa bayar pakai kartu?'],
      ['服务员', '可以。谢谢！', 'Kěyǐ. Xièxie!', 'Bisa. Terima kasih!'],
    ],
  },
  {
    id: 'hari-sibuk',
    title: 'Hari yang Sibuk',
    subtitle: 'Bab 7 · Ana bercerita tentang kegiatannya hari ini.',
    level: 'Bab 7',
    char: '学',
    accent: 'plum',
    lines: [
      ['小明', '你今天做什么？', 'Nǐ jīntiān zuò shénme?', 'Kamu hari ini melakukan apa?'],
      ['Ana', '早上我去学校学习汉语。', 'Zǎoshang wǒ qù xuéxiào xuéxí Hànyǔ.', 'Pagi saya pergi ke sekolah belajar bahasa Mandarin.'],
      ['小明', '汉语难吗？', 'Hànyǔ nán ma?', 'Apakah bahasa Mandarin sulit?'],
      ['Ana', '汉语很难，但是很有意思。', 'Hànyǔ hěn nán, dànshì hěn yǒu yìsi.', 'Bahasa Mandarin sulit, tapi sangat menarik.'],
      ['小明', '下午你去哪里？', 'Xiàwǔ nǐ qù nǎlǐ?', 'Sore kamu pergi ke mana?'],
      ['Ana', '下午我去买新书，然后在家听音乐。', 'Xiàwǔ wǒ qù mǎi xīn shū, ránhòu zài jiā tīng yīnyuè.', 'Sore saya pergi membeli buku baru, lalu di rumah mendengar musik.'],
      ['小明', '你真喜欢学习！', 'Nǐ zhēn xǐhuan xuéxí!', 'Kamu benar-benar suka belajar!'],
      ['Ana', '谢谢！我们明天一起读课文吧。', 'Xièxie! Wǒmen míngtiān yīqǐ dú kèwén ba.', 'Terima kasih! Besok kita membaca teks pelajaran bersama, yuk.'],
    ],
  },
];
