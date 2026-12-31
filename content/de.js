RULES.push(
  [
    'de1',
    'A1',
    'Gender dan artikel Nominativ',
    '',
    'DE_ARTICLE_GENDER',
    'Setiap nomina punya gender: der (maskulin), die (feminin), das (netral). Plural memakai die. Subjek kalimat berkasus Nominativ.',
    ['Der Tisch ist neu.', 'Meja itu baru.'],
    'Menghafal nomina tanpa artikelnya.',
    [
      ['___ Buch ist gut.', 'Das', 'Der;Die', 'Buch netral: das Buch.'],
      ['___ Frau arbeitet hier.', 'Die', 'Der;Das', 'Frau feminin: die Frau.'],
      ['___ Kind lacht.', 'Das', 'Der;Die', 'das Kind netral.']
    ],
    'der (m), die (f), das (n), die (jamak)',
    ['Die Kinder spielen.', 'Anak-anak bermain.']
  ],
  [
    'de2',
    'A1',
    'Aturan V2',
    '',
    'DE_WORD_ORDER',
    'Dalam kalimat berita, verba terkonjugasi menempati posisi kedua. Jika keterangan di depan, subjek pindah ke belakang verba.',
    ['Heute lerne ich Deutsch.', 'Hari ini saya belajar bahasa Jerman.'],
    '“Heute ich lerne” mengikuti urutan bahasa Indonesia.',
    [
      [
        'Mulai dengan Heute: Ich trinke heute Kaffee.',
        'Heute trinke ich Kaffee',
        '',
        'Verba tetap di posisi kedua.'
      ],
      [
        'Am Montag ___ nach Berlin.',
        'fährt er',
        'er fährt;er fahren',
        'Setelah keterangan: verba lalu subjek.'
      ],
      ['Jetzt ___ wir.', 'essen', 'wir;isst', 'Verba di posisi kedua.']
    ],
    'Posisi 1 + verba + subjek/sisanya',
    ['Morgen fahre ich nach Hause.', 'Besok saya pulang.']
  ],
  [
    'de3',
    'A2',
    'Akkusativ',
    'de1',
    'DE_CASE_AKK',
    'Objek langsung berkasus Akkusativ. Hanya maskulin yang artikelnya berubah: der → den, ein → einen.',
    ['Ich sehe den Mann.', 'Saya melihat pria itu.'],
    'Tetap memakai der/ein untuk objek maskulin.',
    [
      ['Ich kaufe ___ Apfel. (ein)', 'einen', 'ein;einem', 'Apfel maskulin dan objek langsung.'],
      ['Er liest ___ Zeitung. (tentu)', 'die', 'der;den', 'Zeitung feminin; Akkusativ tetap die.'],
      ['Ich brauche ___ Stift. (tentu)', 'den', 'der;dem', 'Stift maskulin, objek.']
    ],
    'm: den/einen; f: die/eine; n: das/ein',
    ['Er hat einen Hund.', 'Dia punya anjing.']
  ],
  [
    'de4',
    'A2',
    'Dativ',
    'de3',
    'DE_CASE_DAT',
    'Penerima berkasus Dativ: dem (mask./netral), der (fem.), den + -n (plural). Verba seperti helfen selalu meminta Dativ.',
    ['Ich gebe dem Mann das Buch.', 'Saya memberi pria itu buku tersebut.'],
    'Menerjemahkan “membantu dia (laki-laki)” menjadi “helfe ihn”; yang benar “helfe ihm”.',
    [
      ['Ich helfe ___ Frau.', 'der', 'die;den', 'helfen + Dativ; feminin → der.'],
      ['Er dankt ___ Lehrer.', 'dem', 'den;der', 'danken + Dativ; maskulin → dem.'],
      ['Ich fahre mit ___ Bus.', 'dem', 'den;der', 'mit + Dativ.']
    ],
    'm/n: dem; f: der; jamak: den + -n',
    ['Sie gibt den Kindern Obst.', 'Dia memberi anak-anak buah.']
  ],
  [
    'de5',
    'B1',
    'Nebensatz dengan weil',
    'de2',
    'DE_SUBORDINATE_ORDER',
    'Dalam anak kalimat (weil, dass, wenn), verba terkonjugasi berada di akhir.',
    ['Ich bleibe zu Hause, weil ich krank bin.', 'Saya di rumah karena sakit.'],
    '“weil ich bin krank” memakai urutan kalimat utama.',
    [
      ['Er lernt, weil er eine Prüfung ___.', 'hat', 'haben;hast', 'Subjek er, verba di akhir.'],
      [
        'Gabungkan dengan weil: Sie geht. Sie ist müde.',
        'Sie geht, weil sie müde ist',
        '',
        'ist pindah ke akhir anak kalimat.'
      ],
      ['Ich weiß, dass du müde ___.', 'bist', 'ist;sein', 'Verba sesuai du, di akhir.']
    ],
    '…, weil/dass/wenn + S + … + verba',
    ['Ich glaube, dass er kommt.', 'Saya kira dia akan datang.']
  ],
  [
    'de6',
    'C1',
    'Konjunktiv I',
    'de5',
    'DE_KONJUNKTIV_I',
    'Dipakai dalam ujaran tidak langsung yang formal, misalnya berita.',
    ['Er sagt, er sei krank.', 'Ia mengatakan bahwa ia sakit.'],
    'Memakai indikatif dalam gaya berita formal.',
    [
      ['Konjunktiv I: Sie sagt, sie ___ keine Zeit.', 'habe', 'hat;haben', 'Orang ketiga tunggal: habe.'],
      ['Konjunktiv I dari sein untuk er?', 'sei', '', 'er sei.'],
      ['Er sagt, er ___ Hunger.', 'habe', 'hat;haben', 'Konjunktiv I: habe.']
    ],
    'Er sagt, S + Konjunktiv I',
    ['Sie sagt, er komme morgen.', 'Katanya dia datang besok.']
  ],
  [
    'de7',
    'A1',
    'Verba sein',
    '',
    'DE_SEIN',
    'sein tidak beraturan: ich bin, du bist, er ist, wir sind, ihr seid, sie sind.',
    ['Ich bin Student.', 'Saya mahasiswa.'],
    'Menghilangkan sein: “Ich Student”.',
    [
      ['Du ___ nett.', 'bist', 'bin;ist', 'du bist.'],
      ['Wir ___ hier.', 'sind', 'seid;ist', 'wir sind.'],
      ['Er ___ Arzt.', 'ist', 'bin;sind', 'er ist.']
    ],
    'ich bin, du bist, er ist, wir sind, ihr seid',
    ['Ihr seid früh.', 'Kalian datang awal.']
  ],
  [
    'de8',
    'A2',
    'Modalverben',
    'de2',
    'DE_MODAL',
    'Modal di posisi kedua, infinitif di akhir.',
    ['Ich kann gut schwimmen.', 'Saya pandai berenang.'],
    'Menaruh infinitif tepat setelah modal.',
    [
      ['Er ___ Deutsch lernen. (müssen)', 'muss', 'musst;müssen', 'er muss.'],
      [
        'Susun: ich / können / kommen / heute',
        'Ich kann heute kommen|Heute kann ich kommen',
        '',
        'Infinitif di akhir.'
      ],
      ['Wir ___ jetzt gehen. (müssen)', 'müssen', 'muss;müsst', 'wir müssen.']
    ],
    'S + modal + … + infinitif',
    ['Darf ich hier sitzen?', 'Bolehkah saya duduk di sini?']
  ],
  [
    'de9',
    'A2',
    'Verba terpisah',
    'de2',
    'DE_SEPARABLE',
    'Awalan seperti auf-, an- pindah ke akhir kalimat utama.',
    ['Ich stehe früh auf.', 'Saya bangun pagi.'],
    'Membiarkan awalan menempel: “Ich aufstehe”.',
    [
      ['Ich stehe um sechs Uhr ___.', 'auf', 'an;aus', 'aufstehen.'],
      ['Susun: er / anrufen / seine Mutter', 'Er ruft seine Mutter an', '', 'an pindah ke akhir.'],
      ['Er macht das Fenster ___. (zumachen)', 'zu', 'auf;an', 'zumachen: menutup.']
    ],
    'S + verba + … + awalan',
    ['Der Zug kommt um acht an.', 'Kereta tiba pukul delapan.']
  ],
  [
    'de10',
    'B1',
    'Wechselpräpositionen',
    'de4',
    'DE_TWO_WAY_PREP',
    'in, an, auf, dll: posisi (wo?) memakai Dativ, arah (wohin?) memakai Akkusativ.',
    ['Das Buch liegt auf dem Tisch.', 'Buku itu ada di meja.'],
    'Memakai satu kasus untuk keduanya.',
    [
      ['Die Katze schläft auf ___ Stuhl.', 'dem', 'den;der', 'Posisi: Dativ.'],
      ['Ich lege das Buch auf ___ Tisch.', 'den', 'dem;der', 'Arah: Akkusativ.'],
      ['Wir sind in ___ Schule.', 'der', 'die;den', 'Posisi: Dativ feminin.']
    ],
    'Wo? + Dativ; Wohin? + Akkusativ',
    ['Er geht in die Schule.', 'Dia pergi ke sekolah.']
  ],
  [
    'de11',
    'B2',
    'Passiv proses',
    'de8',
    'DE_PASSIVE',
    'werden + Partizip II menekankan proses.',
    ['Das Haus wird gebaut.', 'Rumah itu sedang dibangun.'],
    'Memakai haben.',
    [
      ['Der Brief ___ geschrieben.', 'wird', 'hat;werden', 'Subjek tunggal: wird.'],
      ['Pasifkan: Man öffnet die Tür.', 'Die Tür wird geöffnet', '', 'Objek menjadi subjek.'],
      ['Die Autos ___ repariert.', 'werden', 'wird;haben', 'Subjek jamak.']
    ],
    'S + werden + … + Partizip II',
    ['Die Briefe werden geschickt.', 'Surat-surat dikirim.']
  ],
  [
    'de12',
    'C2',
    'Nominalstil',
    'de6',
    'DE_NOMINALSTIL',
    'Gaya akademik memadatkan klausa menjadi frasa nomina.',
    ['Wegen des Regens bleiben wir hier.', 'Karena hujan, kami tetap di sini.'],
    'Memakai wegen dengan verba.',
    [
      ['weil es regnet → wegen ___ Regens', 'des', 'dem;der', 'wegen + Genitiv dalam register formal.'],
      ['Nomina dari ankommen?', 'die Ankunft', 'die Ankommung;der Ankomm', 'ankommen → die Ankunft.'],
      ['trotz ___ Wetters (das)', 'des', 'dem;den', 'trotz + Genitiv.']
    ],
    'klausa → preposisi + nomina (Genitiv)',
    ['Nach der Ankunft essen wir.', 'Setelah tiba, kami makan.']
  ],
  [
    'de13',
    'A0',
    'Salam dan perkenalan',
    '',
    'DASAR_A0',
    'Guten Morgen, Ich heiße …',
    ['Ich heiße Rina.', 'Nama saya Rina.'],
    'Mengatakan “Ich bin heiße”.',
    [
      ['Ich ___ Budi.', 'heiße', 'heißt;heißen', 'Lihat penjelasan: Guten Morgen, Ich heiße …'],
      [
        'Ucapan selamat pagi?',
        'Guten Morgen',
        'Gute Nacht;Auf Wiedersehen',
        'Lihat penjelasan: Guten Morgen, Ich heiße …'
      ],
      ['Wie ___ du?', 'heißt', 'heiße;heißen', 'du heißt.']
    ],
    'Ich heiße … / Wie heißt du?',
    ['Wie heißt du?', 'Siapa namamu?']
  ],
  [
    'de14',
    'A0',
    'Alfabet dan umlaut',
    '',
    'DASAR_A0',
    'Selain 26 huruf, ada ä, ö, ü, dan ß.',
    ['schön', 'indah'],
    'Mengabaikan titik umlaut.',
    [
      ['Manakah huruf berumlaut?', 'ü', 'u;y', 'Lihat penjelasan: Selain 26 huruf, ada ä, ö, ü, dan ß.'],
      ['Bunyi “sch” mirip?', 'sy', 'sk;s', 'Lihat penjelasan: Selain 26 huruf, ada ä, ö, ü, dan ß.'],
      ['Huruf yang dibaca seperti “ss”?', 'ß', 'ü;ö', 'ß berbunyi s tajam.']
    ],
    'ä, ö, ü, ß',
    ['Die Tür ist grün.', 'Pintu itu hijau.']
  ],
  [
    'de15',
    'A0',
    'Angka 1 sampai 20',
    '',
    'DASAR_A0',
    'Angka 1 sampai 20.',
    ['Ich habe zwei Bücher.', 'Saya punya dua buku.'],
    'Tertukar drei dan dreizehn.',
    [
      ['drei berarti?', '3', '13;30', 'Lihat penjelasan: eins, zwei, drei.'],
      ['Tulis angka 2 dalam bahasa Jerman.', 'zwei', '', 'Lihat penjelasan: eins, zwei, drei.'],
      ['fünf berarti?', '5', '4;15', 'fünf = lima.']
    ],
    'eins, zwei, drei, vier, fünf',
    ['Ich habe drei Brüder.', 'Saya punya tiga saudara laki-laki.']
  ],
  [
    'de16',
    'B1',
    'Genitiv',
    'de4',
    'DE_CASE_GEN',
    'Menyatakan kepemilikan. Maskulin/netral: des + nomina -(e)s; feminin/jamak: der.',
    ['Das ist das Auto des Mannes.', 'Itu mobil pria itu.'],
    'Lupa akhiran -(e)s.',
    [
      ['Das Haus ___ Lehrers.', 'des', 'der;dem', 'Maskulin.'],
      ['Die Tasche ___ Frau.', 'der', 'des;den', 'Feminin.'],
      ['Das Dach des ___. (Haus)', 'Hauses', 'Haus;Hausen', 'Netral: -es.']
    ],
    'des …-(e)s / der …',
    ['Die Farbe der Blume ist rot.', 'Warna bunga itu merah.']
  ],
  [
    'de17',
    'B2',
    'Deklinasi adjektiva',
    'de3',
    'DE_ADJ_DECLENSION',
    'Akhiran adjektiva bergantung pada artikel, gender, dan kasus.',
    ['Der alte Mann liest.', 'Pria tua itu membaca.'],
    'Membiarkan adjektiva tanpa akhiran sebelum nomina.',
    [
      ['der ___ Hund (klein)', 'kleine', 'kleiner;kleinen', 'Setelah der: -e.'],
      ['ein ___ Hund (klein)', 'kleiner', 'kleine;kleines', 'ein maskulin: -er.'],
      ['Ich sehe den ___ Hund. (klein)', 'kleinen', 'kleine;kleiner', 'Akkusativ maskulin: -en.']
    ],
    'der gute / ein guter / ein gutes',
    ['Ein kleines Kind spielt.', 'Seorang anak kecil bermain.']
  ],
  [
    'de18',
    'B2',
    'Relativsatz',
    'de5',
    'DE_RELATIVE',
    'Kata ganti relatif mengikuti gender nomina; kasusnya mengikuti fungsi di anak kalimat. Verba di akhir.',
    ['Der Mann, der dort steht, ist mein Lehrer.', 'Pria yang berdiri di sana guru saya.'],
    'Menaruh verba di posisi kedua.',
    [
      ['Das Kind, ___ lacht, ist klein.', 'das', 'der;die', 'Netral.'],
      ['Der Mann, ___ ich sehe, ist alt.', 'den', 'der;dem', 'Objek langsung.'],
      ['Die Frau, ___ ich helfe, ist nett.', 'der', 'die;den', 'helfen + Dativ.']
    ],
    'nomina, der/die/das … verba, …',
    ['Das ist die Frau, die hier arbeitet.', 'Itu wanita yang bekerja di sini.']
  ]
);
