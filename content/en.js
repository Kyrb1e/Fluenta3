RULES.push(
  [
    'en1',
    'A1',
    'Simple present: orang ketiga',
    '',
    'EN_AGREEMENT',
    'Untuk kebiasaan atau fakta. Subjek he, she, it membuat verba mendapat -s/-es. Negatif dan tanya memakai does + verba dasar.',
    ['She works in a bank.', 'Dia bekerja di bank.'],
    'Penutur Indonesia sering lupa -s karena verba Indonesia tidak berubah menurut subjek.',
    [
      [
        'My father ___ coffee every morning.',
        'drinks',
        'drink;drinking',
        '“My father” = he, jadi verba + -s.'
      ],
      [
        'Ubah ke negatif: He likes fish.',
        "He does not like fish|He doesn't like fish",
        '',
        'Setelah does not, verba kembali ke bentuk dasar.'
      ],
      ['___ he play football?', 'Does', 'Do;Is', 'he memakai does.']
    ],
    'S + V(-s) ; S + does not + V',
    ['Does she live here?', 'Apakah dia tinggal di sini?']
  ],
  [
    'en2',
    'A2',
    'Simple past',
    'en1',
    'EN_TENSE_PAST',
    'Untuk peristiwa yang selesai pada waktu lampau yang jelas. Verba beraturan + -ed; negatif: did not + verba dasar.',
    ['We visited Malang last week.', 'Kami mengunjungi Malang minggu lalu.'],
    'Menulis “did not went”. Setelah did, gunakan verba dasar.',
    [
      ['I ___ him yesterday.', 'saw', 'see;have seen', '“Yesterday” adalah waktu lampau yang selesai.'],
      ['Ubah ke lampau: They go home.', 'They went home', '', 'Bentuk lampau go adalah went.'],
      ['She did not ___ the email.', 'send', 'sent;sends', 'Setelah did: V1.']
    ],
    'S + V2 ; S + did not + V1',
    ['Did you sleep well?', 'Apakah tidurmu nyenyak?']
  ],
  [
    'en3',
    'B1',
    'Present perfect',
    'en2',
    'EN_TENSE_PRESENT_PERFECT',
    'have/has + past participle menghubungkan masa lalu dengan sekarang: pengalaman, hasil, atau keadaan yang masih berlangsung (for, since).',
    ['I have lived here since 2020.', 'Saya tinggal di sini sejak 2020.'],
    'Memakai present perfect dengan waktu selesai seperti “yesterday”.',
    [
      [
        'She ___ in Surabaya since May.',
        'has lived',
        'lives;lived',
        'since + titik awal yang berlanjut sampai kini.'
      ],
      ['We have ___ (eat) already. Tulis bentuk verbanya.', 'eaten', '', 'Past participle eat adalah eaten.'],
      ['I have known her ___ 2019.', 'since', 'for;from', 'since + titik waktu.']
    ],
    'S + have/has + V3',
    ['Have you ever been to Bali?', 'Pernahkah kamu ke Bali?']
  ],
  [
    'en4',
    'B2',
    'Second conditional',
    'en2',
    'EN_CONDITIONAL',
    'If + past, would + verba dasar: situasi hipotetis atau kecil kemungkinannya, sekarang atau nanti.',
    ['If I had time, I would learn German.', 'Seandainya punya waktu, saya akan belajar bahasa Jerman.'],
    'Menaruh would di klausa if.',
    [
      ['If she ___ more, she would pass.', 'studied', 'would study;studies', 'Klausa if memakai past.'],
      ['If I were rich, I ___ travel.', 'would', 'will;am', 'Klausa hasil memakai would.'],
      ['If I ___ a bird, I would fly.', 'were', 'am;will be', 'were lazim untuk pengandaian.']
    ],
    'If + V2, S + would + V1',
    ['What would you do if you won?', 'Apa yang kamu lakukan seandainya menang?']
  ],
  [
    'en5',
    'C1',
    'Inversi setelah adverbia negatif',
    'en3',
    'EN_INVERSION',
    'Jika never, rarely, not only, dsb. diletakkan di awal untuk penekanan, auxiliary mendahului subjek. Register formal.',
    ['Never have I seen such care.', 'Belum pernah saya melihat ketelitian seperti itu.'],
    'Tetap memakai urutan biasa: “Never I have seen”.',
    [
      [
        'Rarely ___ such a clear argument.',
        'do we hear',
        'we hear;we do hear',
        'Auxiliary do mendahului subjek.'
      ],
      [
        'Mulai dengan Never: I have never been there.',
        'Never have I been there',
        '',
        'have pindah ke depan subjek I.'
      ],
      ['Seldom ___ she complain.', 'does', 'do;is', 'she memakai does.']
    ],
    'Adverbia negatif + aux + S + V',
    ['Not only did he lie, he also left.', 'Ia bukan hanya berbohong, tetapi juga pergi.']
  ],
  [
    'en6',
    'C2',
    'Cleft sentence',
    'en5',
    'EN_CLEFT',
    'It + be + bagian yang ditekankan + who/that + sisa kalimat.',
    ['It was Rina who solved it.', 'Rinalah yang menyelesaikannya.'],
    'Menghilangkan subjek “It”.',
    [
      ['It ___ the price that surprised us.', 'was', 'were;am', 'It selalu tunggal.'],
      [
        'Tekankan Tom: Tom broke the window.',
        'It was Tom who broke the window|It was Tom that broke the window',
        '',
        'It was + Tom + who.'
      ],
      ['___ I want is an answer.', 'What', 'That;Which', 'Pseudo-cleft diawali What.']
    ],
    'It + be + fokus + who/that + klausa',
    ['What I need is rest.', 'Yang saya butuhkan adalah istirahat.']
  ],
  [
    'en7',
    'A1',
    'Artikel a dan an',
    '',
    'EN_ARTICLE',
    'a sebelum bunyi konsonan, an sebelum bunyi vokal. Yang menentukan bunyi, bukan huruf.',
    ['She waited for an hour.', 'Dia menunggu satu jam.'],
    'Menulis “a hour”.',
    [
      ['She is ___ honest person.', 'an', 'a', 'h pada honest tidak dibaca.'],
      ['He studies at ___ university.', 'a', 'an', 'university diawali bunyi /j/.'],
      ['It is ___ umbrella.', 'an', 'a', 'Diawali bunyi vokal.']
    ],
    'a + bunyi konsonan; an + bunyi vokal; the + sudah diketahui',
    ['I saw a dog. The dog was big.', 'Saya melihat seekor anjing. Anjing itu besar.']
  ],
  [
    'en8',
    'A2',
    'Modal verbs',
    'en1',
    'EN_MODAL',
    'Modal (can, must, should) diikuti verba dasar, tanpa to dan tanpa -s.',
    ['She can swim.', 'Dia bisa berenang.'],
    'Menulis “She cans swim”.',
    [
      ['You must ___ a helmet.', 'wear', 'wears;to wear', 'Setelah modal: verba dasar.'],
      ['Ubah ke negatif: He can drive.', "He cannot drive|He can't drive", '', 'Tambahkan not setelah can.'],
      ['He can ___ three languages.', 'speak', 'speaks;speaking', 'Modal + V1.']
    ],
    'S + modal + V1',
    ['May I sit here?', 'Boleh saya duduk di sini?']
  ],
  [
    'en9',
    'B1',
    'Passive voice',
    'en2',
    'EN_PASSIVE',
    'be + past participle. Dipakai saat tindakan atau penerimanya lebih penting daripada pelaku.',
    ['The bridge was built in 1990.', 'Jembatan itu dibangun pada 1990.'],
    'Lupa be.',
    [
      ['The letter ___ yesterday.', 'was sent', 'sent;is sent', 'Lampau pasif: was + V3.'],
      [
        'Pasifkan: Someone stole my bike.',
        'My bike was stolen|My bike was stolen by someone',
        '',
        'Objek menjadi subjek.'
      ],
      ['These houses ___ built in 1980.', 'were', 'was;are being', 'Jamak dan lampau.']
    ],
    'S + be + V3 (+ by pelaku)',
    ['English is spoken here.', 'Bahasa Inggris digunakan di sini.']
  ],
  [
    'en10',
    'B2',
    'Reported speech',
    'en2',
    'EN_REPORTED',
    'Setelah “said”, tense biasanya mundur satu langkah.',
    ['He said he was busy.', 'Dia bilang dia sibuk.'],
    'Tetap memakai kata ganti “I”.',
    [
      ['“I am tired,” she said. She said she ___ tired.', 'was', 'were;be', 'am mundur menjadi was.'],
      [
        'He said, “I can help.” Ubah: He said ...',
        'He said he could help|He said that he could help|he could help|that he could help',
        '',
        'can menjadi could.'
      ],
      ['“I will come.” He said he ___ come.', 'would', 'will;can', 'will menjadi would.']
    ],
    'S + said (that) + klausa (tense mundur)',
    ['She said she had finished.', 'Dia bilang sudah selesai.']
  ],
  [
    'en11',
    'B2',
    'Gerund dan infinitive',
    'en8',
    'EN_VERB_PATTERN',
    'Sebagian verba diikuti -ing (enjoy, avoid), sebagian to + verba (decide, hope).',
    ['I enjoy reading.', 'Saya senang membaca.'],
    'Menulis “enjoy to read”.',
    [
      ['They avoid ___ late.', 'arriving', 'to arrive;arrive', 'avoid + gerund.'],
      ['She decided ___ home.', 'to go', 'going;go', 'decide + to.'],
      ['We hope ___ you soon.', 'to see', 'seeing;see', 'hope + to.']
    ],
    'V + V-ing / V + to V1',
    ['He finished writing.', 'Dia selesai menulis.']
  ],
  [
    'en12',
    'C1',
    'Substitusi dengan so',
    'en5',
    'EN_SUBSTITUTION',
    'so menggantikan klausa atau frasa agar tidak diulang.',
    ['I like tea, and so does she.', 'Saya suka teh, dia juga.'],
    'Menulis “so she does” untuk arti “dia juga”.',
    [
      ['I like jazz, and so ___ my brother.', 'does', 'is;do', 'Auxiliary mengikuti verba dan subjek.'],
      ['“Will it rain?” “I think ___.”', 'so', 'such;too', 'so menggantikan klausa.'],
      ['I don’t smoke, and ___ does she.', 'neither', 'so;either', 'Persetujuan negatif.']
    ],
    'so/neither + aux + S',
    ['I can’t swim, and neither can he.', 'Saya tidak bisa berenang, dia juga.']
  ],
  [
    'en13',
    'A0',
    'Salam dan perkenalan',
    '',
    'DASAR_A0',
    'Sapaan dasar: Hello, My name is …, How are you?',
    ['My name is Rina.', 'Nama saya Rina.'],
    'Mengatakan “Me name”.',
    [
      [
        '___ name is Budi.',
        'My',
        'I;Me',
        'Lihat penjelasan: Sapaan dasar: Hello, My name is …, How are you?'
      ],
      ['How ___ you?', 'are', 'is;am', 'Lihat penjelasan: Sapaan dasar: Hello, My name is …, How are you?'],
      ['I ___ Sari.', 'am', 'is;are', 'I berpasangan dengan am.']
    ],
    'My name is + nama. / I am from + tempat.',
    ['I am from Indonesia.', 'Saya dari Indonesia.']
  ],
  [
    'en14',
    'A0',
    'Alfabet dan vokal',
    '',
    'DASAR_A0',
    'Alfabet Inggris punya 26 huruf; huruf vokalnya a, i, u, e, o.',
    ['A is for apple.', 'A untuk apel.'],
    'Membaca huruf seperti dalam bahasa Indonesia.',
    [
      [
        'Manakah huruf vokal?',
        'e',
        'b;t',
        'Lihat penjelasan: Alfabet Inggris punya 26 huruf; huruf vokalnya a, i, u, e, o.'
      ],
      [
        'Jumlah huruf alfabet Inggris?',
        '26',
        '24;28',
        'Lihat penjelasan: Alfabet Inggris punya 26 huruf; huruf vokalnya a, i, u, e, o.'
      ],
      ['Huruf pertama kata “egg”?', 'e', 'a;g', 'egg dieja E-G-G.']
    ],
    'Vokal: a, e, i, o, u',
    ['B-O-O-K spells book.', 'B-O-O-K mengeja “book”.']
  ],
  [
    'en15',
    'A0',
    'This dan these',
    '',
    'DASAR_A0',
    'This untuk satu benda dekat; these untuk banyak.',
    ['These are my shoes.', 'Ini sepatu saya.'],
    'Menulis “this are”.',
    [
      [
        '___ is a book.',
        'This',
        'These;Those',
        'Lihat penjelasan: This untuk satu benda dekat; these untuk banyak.'
      ],
      [
        '___ are my keys.',
        'These',
        'This;That',
        'Lihat penjelasan: This untuk satu benda dekat; these untuk banyak.'
      ],
      ['___ car over there is red.', 'That', 'This;Those', 'Tunggal dan jauh.']
    ],
    'This/That + tunggal; These/Those + jamak',
    ['Those books are old.', 'Buku-buku (di sana) itu tua.']
  ],
  [
    'en16',
    'A2',
    'Perbandingan',
    'en1',
    'EN_COMPARATIVE',
    'Kata pendek: -er / the -est. Kata panjang: more / the most.',
    ['This road is longer than that one.', 'Jalan ini lebih panjang dari itu.'],
    'Menulis “more longer”.',
    [
      ['She is ___ than me.', 'taller', 'more tall;tallest', 'Kata pendek + -er.'],
      ['This is ___ expensive than that.', 'more', 'most;very', 'Kata panjang memakai more.'],
      ['Bentuk perbandingan dari good?', 'better', 'gooder;more good', 'Tidak beraturan.']
    ],
    'adj-er than / more + adj + than',
    ['It is the most useful book.', 'Itu buku paling berguna.']
  ],
  [
    'en17',
    'B1',
    'First conditional',
    'en2',
    'EN_CONDITIONAL_1',
    'Kemungkinan nyata di masa depan.',
    ['If it rains, we will stay home.', 'Jika hujan, kami di rumah.'],
    'Menaruh will di klausa if.',
    [
      ['If she ___, we will start.', 'comes', 'will come;came', 'Klausa if memakai present.'],
      ['If I see him, I ___ him.', 'will tell', 'told;would tell', 'Hasil memakai will.'],
      ['Ubah ke negatif: We will go.', "We will not go|We won't go", '', 'will not.']
    ],
    'If + present, will + V1',
    ['If you study, you will pass.', 'Jika belajar, kamu lulus.']
  ],
  [
    'en18',
    'B2',
    'Relative clauses',
    'en3',
    'EN_RELATIVE',
    'who untuk orang, which untuk benda, whose untuk kepemilikan.',
    ['The woman who called is my aunt.', 'Wanita yang menelepon itu bibi saya.'],
    'Mengulang subjek: “who she called”.',
    [
      ['The man ___ lives here is a doctor.', 'who', 'which;whose', 'Orang: who.'],
      ['The girl ___ bag was lost cried.', 'whose', 'who;which', 'Kepemilikan.'],
      ['This is the phone ___ I want.', 'which', 'who;whose', 'Benda: which.']
    ],
    'nomina + who/which/whose + klausa',
    ['The car which I bought is old.', 'Mobil yang saya beli sudah tua.']
  ]
);
