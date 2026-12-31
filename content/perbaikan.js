// Perbaikan A0: huruf, bulan, gabung pelajaran ganda, Ulangan, ujian, kalimat, bacaan
const cari = (id) => RULES.find((r) => r[0] === id),
  sp = (s) => s.split(';').map((x) => x.split('='));
function tambahKata(id, s) {
  const d = cari(id)[12],
    l = id.slice(0, 2);
  s.split('|')
    .map((x) => x.split('='))
    .forEach((x) => {
      if (!d.w.some((y) => y[0] === x[0])) d.w.push(x);
      if (!VOCAB[l].split('|').some((v) => v.split('=')[0] === x[0])) VOCAB[l] += '|' + x.join('=');
    });
}
tambahKata(
  'ar13',
  'ظَاءٌ=zha|غَيْنٌ=ghain|كَافٌ=kaf|لَامٌ=lam|مِيمٌ=mim|نُونٌ=nun|هَاءٌ=ha besar|وَاوٌ=wawu|يَاءٌ=ya'
);
tambahKata('en28', 'September=September|October=Oktober|November=November|December=Desember');
tambahKata(
  'de29',
  'Juli=Juli|August=Agustus|September=September|Oktober=Oktober|November=November|Dezember=Desember'
);
// gabung pelajaran ganda; id lama dipetakan agar progres tidak hilang
const GABUNG = { en40: 'en30', en41: 'en31', de40: 'de31', de41: 'de32' },
  GESER = {};
for (const [a, b] of Object.entries(GABUNG)) {
  const x = cari(a),
    y = cari(b);
  GESER[a] = y[8].length;
  y[8].push(...x[8]);
  tambahKata(b, x[12].w.map((k) => k.join('=')).join('|'));
  y[12].dialog.push(...x[12].dialog);
  RULES.splice(RULES.indexOf(x), 1);
}
function pindah(d) {
  if (!d || !Array.isArray(d.log) || !d.cards) return d;
  const cards = {};
  for (const [k, c] of Object.entries(d.cards)) {
    const [t, id, i] = k.split(':');
    cards[t === 'r' && GABUNG[id] ? `r:${GABUNG[id]}:${+i + GESER[id]}` : k] = c;
  }
  return { ...d, cards, log: d.log.map((x) => (GABUNG[x?.r] ? { ...x, r: GABUNG[x.r] } : x)) };
}

// kalimat negatif, tanya-jawab, dan konteks kata (ditambah di akhir)
const plus = (id, s) => KAL7[id].push(...sp(s));
plus('en13', 'I am not tired.=Saya tidak lelah.;Are you a student? Yes, I am.=Kamu siswa? Ya.');
plus(
  'en14',
  'E is not a consonant.=E bukan konsonan.;Is this your pencil? No, it is not.=Ini pensilmu? Bukan.'
);
plus(
  'en15',
  'This is not my chair.=Ini bukan kursiku.;Where is the umbrella? It is by the door.=Di mana payungnya? Di dekat pintu.'
);
plus(
  'en25',
  'I am not nineteen.=Saya tidak berumur sembilan belas.;How many pens? Seven pens.=Berapa pena? Tujuh pena.'
);
plus(
  'en26',
  'The flower is not purple.=Bunga itu tidak ungu.;Is the leaf brown? No, it is green.=Daunnya cokelat? Bukan, hijau.'
);
plus(
  'en27',
  'He is not my husband.=Dia bukan suamiku.;Who is the girl? She is my daughter.=Siapa gadis itu? Dia anak perempuanku.'
);
plus(
  'en28',
  'The test is not in December.=Ujiannya bukan bulan Desember.;Is it September? No, it is October.=Sekarang September? Bukan, Oktober.'
);
plus('en29', 'Do not stand up.=Jangan berdiri.;Do you have homework? No, I do not.=Kamu punya PR? Tidak.');
plus(
  'en30',
  'The rice is not bad.=Nasinya tidak buruk.;Where is the fan? It is on the bed.=Di mana kipasnya? Di atas tempat tidur.'
);
plus(
  'en31',
  'I am not from India.=Saya bukan dari India.;Which city do you live in? I live in Surabaya.=Kamu tinggal di kota mana? Di Surabaya.'
);
plus('de13', 'Ich bin nicht froh.=Saya tidak senang.;Bist du Anna? Nein.=Kamu Anna? Bukan.');
plus(
  'de15',
  'Ich habe keine Brüder.=Saya tidak punya saudara laki-laki.;Wie viel ist drei und vier? Sieben.=Tiga tambah empat? Tujuh.'
);
plus(
  'de27',
  'Die Blume ist nicht lila.=Bunganya tidak ungu.;Ist der Schuh rot? Nein, braun.=Sepatunya merah? Bukan, cokelat.'
);
plus(
  'de28',
  'Er ist nicht mein Onkel.=Dia bukan paman saya.;Wo ist die Tante? Sie ist hier.=Di mana bibi? Dia di sini.'
);
plus(
  'de30',
  'Ich habe kein Heft.=Saya tidak punya buku tulis.;Verstehen Sie? Ja, ein bisschen.=Anda paham? Ya, sedikit.'
);
plus(
  'de32',
  'Ich komme nicht aus Indien.=Saya bukan dari India.;Wo liegt Wien? In Österreich.=Di mana Wina? Di Austria.'
);
plus('ar13', 'هٰذَا لَيْسَ مِيمًا=Ini bukan mim.;هَلْ هٰذَا نُونٌ؟=Apakah ini nun?');
plus('ar32', 'أَنَا لَسْتُ مُعَلِّمًا=Saya bukan guru.;هَلْ أَنْتَ طَالِبٌ؟=Apakah kamu siswa?');
plus('ar34', 'هٰذَا لَيْسَ كُرْسِيًّا=Ini bukan kursi.;هَلْ هٰذِهِ نَافِذَةٌ؟=Apakah ini jendela?');
plus(
  'ar29',
  'الخُبْزُ لَيْسَ بَارِدًا=Roti itu tidak dingin.;هَلِ الشَّمْسُ نَجْمٌ؟=Apakah matahari itu bintang?'
);
// bacaan gabungan: [judul, baris, [[soal,jawaban,pengecoh]]]
const B = (j, s, q) => [j, sp(s), q.map((x) => x.split('|'))];
const BACAAN = {
  en: [
    B(
      'Perkenalan',
      'Good morning. My name is Rina.=Selamat pagi. Namaku Rina.;Are you a new student?=Kamu siswa baru?;Yes, I am. Nice to meet you.=Ya. Senang berkenalan.;How do you spell your name?=Bagaimana ejaan namamu?;R, I, N, A.=R, I, N, A.;Is this your bag? No, it is not.=Ini tasmu? Bukan.',
      ['Siapa nama siswa baru itu?|Rina|Dina;Ani', 'Apakah tas itu miliknya?|Bukan|Ya;Tidak disebut']
    ),
    B(
      'Keluargaku',
      'This is my family.=Ini keluargaku.;My mother is forty.=Ibuku empat puluh tahun.;I have one sister.=Saya punya satu saudara perempuan.;She is not a teacher.=Dia bukan guru.;Her bag is red.=Tasnya merah.;My father has a blue car.=Ayahku punya mobil biru.',
      ['Berapa umur ibu?|40|14;44', 'Apa warna tas saudara perempuan itu?|merah|biru;hijau']
    ),
    B(
      'Di kelas',
      'Today is Monday.=Hari ini Senin.;The lesson is at school.=Pelajarannya di sekolah.;Open your book, please.=Tolong buka bukumu.;I do not understand.=Saya tidak paham.;Can you repeat, please?=Bisa diulang?;The test is on Friday.=Ujiannya hari Jumat.',
      ['Kapan ujiannya?|Jumat|Senin;Minggu', 'Apa yang diminta pembicara?|diulang|ditutup;ditulis']
    ),
    B(
      'Dari mana',
      'Where are you from?=Kamu dari mana?;I am from Indonesia.=Saya dari Indonesia.;Are you from Japan?=Kamu dari Jepang?;No, I am from China.=Bukan, saya dari Cina.;I live in a big city.=Saya tinggal di kota besar.;I speak English a little.=Saya bisa sedikit bahasa Inggris.',
      [
        'Orang kedua berasal dari ___.|China|Japan;India',
        'Seberapa bisa bahasa Inggrisnya?|sedikit|lancar;tidak bisa'
      ]
    )
  ],
  de: [
    B(
      'Kennenlernen',
      'Guten Tag. Ich heiße Sari.=Selamat siang. Nama saya Sari.;Wie geht es dir?=Apa kabarmu?;Gut, danke. Und dir?=Baik. Kamu?;Nicht so gut.=Tidak begitu baik.;Wie schreibt man Sari?=Bagaimana menulis Sari?;S, A, R, I.=S, A, R, I.',
      [
        'Siapa nama pembicara pertama?|Sari|Anna;Rina',
        'Bagaimana kabar orang kedua?|kurang baik|sangat baik;senang'
      ]
    ),
    B(
      'Meine Familie',
      'Das ist meine Familie.=Ini keluarga saya.;Mein Vater ist fünfzig.=Ayah saya lima puluh tahun.;Ich habe eine Schwester.=Saya punya satu saudara perempuan.;Ich habe keinen Bruder.=Saya tidak punya saudara laki-laki.;Ihr Hemd ist blau.=Kemejanya biru.;Die Oma wohnt hier.=Nenek tinggal di sini.',
      ['Berapa umur ayah?|50|15;55', 'Apakah pembicara punya saudara laki-laki?|Tidak|Ya, satu;Ya, dua']
    ),
    B(
      'Im Kurs',
      'Heute ist Montag.=Hari ini Senin.;Der Kurs beginnt jetzt.=Kursus mulai sekarang.;Öffnen Sie das Buch.=Buka bukunya.;Ich verstehe nicht.=Saya tidak paham.;Noch einmal, bitte.=Sekali lagi.;Am Freitag ist die Pause lang.=Hari Jumat istirahatnya panjang.',
      ['Hari apa sekarang?|Senin|Jumat;Sabtu', 'Apa yang diminta?|diulang|istirahat;menulis']
    ),
    B(
      'Woher kommst du',
      'Woher kommst du?=Kamu dari mana?;Ich komme aus Indonesien.=Saya dari Indonesia.;Kommst du aus Japan?=Kamu dari Jepang?;Nein, aus China.=Bukan, dari Cina.;Ich wohne in Berlin.=Saya tinggal di Berlin.;Die Stadt ist schön.=Kotanya indah.',
      ['Orang kedua berasal dari ___.|China|Japan;Indien', 'Ia tinggal di ___.|Berlin|Wien;Surabaya']
    )
  ],
  ar: [
    B(
      'حُرُوفٌ',
      'مَا هٰذَا؟=Apa ini?;هٰذَا حَرْفٌ=Ini huruf.;هَلْ هُوَ بَاءٌ؟=Apakah ba?;لَا، هُوَ تَاءٌ=Bukan, ta.;اِقْرَأِ الحَرْفَ=Bacalah hurufnya.;اُكْتُبِ الحَرْفَ=Tulislah hurufnya.',
      ['Huruf apa itu?|ta|ba;tsa', 'Perintah terakhir ialah ___.|menulis|membaca;duduk']
    ),
    B(
      'البَيْتُ',
      'هٰذَا بَيْتٌ=Ini rumah.;البَيْتُ كَبِيرٌ=Rumah itu besar.;البَابُ صَغِيرٌ=Pintunya kecil.;هَلِ البَيْتُ جَدِيدٌ؟=Apakah rumahnya baru?;نَعَمْ، هُوَ جَدِيدٌ=Ya, baru.;فِي البَيْتِ مَاءٌ=Di rumah ada air.',
      ['Bagaimana pintunya?|kecil|besar;baru', 'Apa yang ada di rumah?|air|roti;buku']
    ),
    B(
      'التَّعَارُفُ',
      'السَّلَامُ عَلَيْكُمْ=Salam sejahtera.;وَعَلَيْكُمُ السَّلَامُ=Sejahtera pula.;مَا اسْمُكَ؟=Siapa namamu?;اِسْمِي أَحْمَدُ=Nama saya Ahmad.;أَنَا طَالِبٌ=Saya siswa.;أَنَا لَسْتُ مُعَلِّمًا=Saya bukan guru.',
      ['Siapa namanya?|Ahmad|Zaid;Ali', 'Apakah dia guru?|Bukan|Ya;Tidak disebut']
    ),
    B(
      'الفَصْلُ',
      'هٰذَا فَصْلٌ=Ini kelas.;فِي الفَصْلِ خَمْسَةُ طُلَّابٍ=Ada lima siswa.;أَيْنَ الكِتَابُ؟=Di mana bukunya?;الكِتَابُ عَلَى المَكْتَبِ=Di atas meja.;الحَقِيبَةُ تَحْتَ الكُرْسِيِّ=Tas di bawah kursi.;هٰذِهِ لَيْسَتْ سَاعَتِي=Ini bukan jamku.',
      ['Berapa siswa di kelas?|lima|tiga;sepuluh', 'Di mana bukunya?|di atas meja|di bawah kursi;di rumah']
    )
  ]
};
// Ulangan: 8 soal buatan tangan + 4 campuran
const tangan = (r) =>
  r[8].filter(
    (q) => !/^(Dengarkan, lalu|Pilih kata untuk|Ketik kata untuk|Apa arti|Mana yang berarti)/.test(q[0])
  );
const keSoal = (q) => {
  const a = q[1].split('|')[0];
  return { t: q[0], a, alt: q[1].split('|'), o: q[2] ? kocok([a, ...q[2].split(';')]) : null, s: q[4] };
};
const isiLama = isiSesi;
isiSesi = (r, n) => {
  if (namaSesi(r[0])[n] !== 'Ulangan') return isiLama(r, n);
  const t = kocok(tangan(r)).slice(0, 8).map(keSoal);
  return kocok([
    ...t,
    ...campur(
      pembuat(r, r[12].w),
      pecah(CAMPUR.Ulangan).filter((x) => x !== 'pelajaran'),
      12 - t.length,
      t
    )
  ]);
};
// ujian A0 (30 soal acak): 10 tata bahasa, 8 menyimak, 6 ketik, 6 bacaan
function soalUjian() {
  const R = rules().filter((r) => r[1] === 'A0'),
    ambil = (a, n) => kocok(a).slice(0, n),
    w = R.flatMap((r) => r[12].w),
    arti = w.map((x) => x[1]);
  const opsi = (a, all) => lain(all, a).slice(0, 2).join(';');
  return kocok([
    ...ambil(
      R.flatMap(tangan).filter((q) => q[2] && !q[4]),
      10
    ),
    ...ambil(w, 8).map((x) => ['Dengarkan, lalu pilih artinya.', x[1], opsi(x[1], arti), '', x[0]]),
    ...ambil(w, 6).map((x) => [
      `Ketik kata untuk “${x[1]}”.`,
      w
        .filter((y) => y[1] === x[1])
        .map((y) => y[0])
        .join('|'),
      '',
      ''
    ]),
    ...ambil(
      BACAAN[S.lang].flatMap((b) => b[2].map((q) => [b[1].map((x) => x[0]).join('\n'), q])),
      6
    ).map(([t, q]) => [t + '\n\n' + q[0], q[1], q[2], ''])
  ]);
}
globalThis.bare ||= (s) => norm(s).replace(/[\u064B-\u0652]/g, '');
const ujianAwal = startExam;
startExam = (v) => {
  const lama = E;
  ujianAwal(v);
  if (v === 'A0' && E && E !== lama) {
    E.q = soalUjian();
    render();
  }
};

function jawabBaca(el, ok) {
  el.parentNode.nextElementSibling.textContent = ok ? 'Benar.' : 'Belum tepat, baca lagi.';
}
V.baca = () =>
  '<h1>Bacaan</h1>' +
  BACAAN[S.lang]
    .map(
      (b, i) =>
        `<details class="box"><summary>${tx(b[0])}</summary>${b[1].map((x, j) => `<p>${tx(x[0])}<br><small>${esc(x[1])}</small><br><button onclick="say(BACAAN[S.lang][${i}][1][${j}][0])">Dengar</button></p>`).join('')}${b[2]
          .map(
            (q) =>
              `<p><b>${esc(q[0])}</b></p><div class="row">${kocok([q[1], ...q[2].split(';')])
                .map((o) => `<button onclick="jawabBaca(this,${o === q[1]})">${esc(o)}</button>`)
                .join('')}</div><p></p>`
          )
          .join('')}</details>`
    )
    .join('');
latihanDasar.push(['baca', 'Bacaan']);
IKON.baca = BENDA.buku;
