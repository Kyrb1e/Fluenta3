// Standar pelajaran: D(id, tips, 'kalimat=arti;kalimat=arti', 'kata=arti|...')
function D(id, tip, dialog, extra) {
  const r = RULES.find((x) => x[0] === id),
    l = id.slice(0, 2),
    pair = (s) => s.split('=');
  const baru = extra ? extra.split('|').map(pair) : [],
    lama = r[11] ? r[9].split(' · ').map((x) => x.split(' = ')) : [],
    w = [...lama, ...baru];
  r[12] = { tip, dialog: dialog.split(';').map(pair), w };
  r[9] = '';
  r[8].forEach((q) => {
    if (q[3].startsWith('Lihat penjelasan')) q[3] = tip;
  });
  const ada = new Set(VOCAB[l].split('|').map((x) => x.split('=')[0]));
  VOCAB[l] += baru
    .filter((x) => !ada.has(x[0]))
    .map((x) => '|' + x.join('='))
    .join('');
  w.slice(0, 6).forEach(([k, a], i) => {
    const o = [w[(i + 1) % w.length], w[(i + 2) % w.length]],
      why = k + ' = ' + a;
    r[8].push(
      i % 3 === 0
        ? ['Dengarkan, lalu pilih artinya.', a, o.map((x) => x[1]).join(';'), why, k]
        : i % 3 === 1
          ? [`Pilih kata untuk “${a}”.`, k, o.map((x) => x[0]).join(';'), why]
          : [`Ketik kata untuk “${a}”.`, k, '', why]
    );
  });
}

D(
  'en13',
  'Jawab “How are you?” dengan singkat, lalu tanya balik.',
  'Hello, how are you?=Halo, apa kabar?;I am fine, thank you.=Saya baik, terima kasih.',
  'hello=halo|goodbye=selamat tinggal|please=tolong|thank you=terima kasih|sorry=maaf|fine=baik'
);
D(
  'en14',
  'Nama huruf berbeda dengan bunyinya.',
  'How do you spell it?=Bagaimana ejaannya?;B, O, O, K.=B, O, O, K.',
  'letter=huruf|word=kata|vowel=vokal|spell=mengeja|name=nama|sound=bunyi'
);
D(
  'en15',
  'This dan these dekat; that dan those jauh.',
  'What is this?=Apa ini?;This is my bag.=Ini tas saya.',
  'this=ini|that=itu|these=ini (jamak)|those=itu (jamak)|here=di sini|there=di sana'
);
D(
  'en25',
  'Tekankan akhir kata pada -teen.',
  'How old are you?=Berapa umurmu?;I am twenty.=Saya dua puluh tahun.'
);
D(
  'en26',
  'Tanyakan warna dengan What colour.',
  'What colour is it?=Apa warnanya?;It is red.=Warnanya merah.'
);
D(
  'en27',
  'He untuk laki-laki, she untuk perempuan.',
  'Who is she?=Siapa dia?;She is my sister.=Dia saudara perempuan saya.'
);
D(
  'en28',
  'Pakai on untuk hari, in untuk bulan.',
  'When is the class?=Kapan kelasnya?;On Monday.=Hari Senin.'
);
D(
  'en29',
  'Perintah sopan selalu diberi please.',
  'Can you repeat, please?=Bisa diulang?;Yes, listen.=Ya, dengarkan.'
);
D(
  'en30',
  'Panjang pendek vokal mengubah arti.',
  'Is it a ship?=Apakah itu kapal?;No, it is a sheep.=Bukan, itu domba.'
);
D(
  'en31',
  'Kebangsaan berbeda dengan nama negara.',
  'Where are you from?=Kamu dari mana?;I am from Japan.=Saya dari Jepang.'
);

D(
  'de13',
  'Gunakan Sie kepada orang dewasa yang belum akrab.',
  'Wie geht es Ihnen?=Apa kabar?;Gut, danke.=Baik, terima kasih.',
  'hallo=halo|tschüss=dadah|bitte=tolong|danke=terima kasih|Entschuldigung=maaf|gut=baik'
);
D(
  'de14',
  'Umlaut mengubah bunyi dan arti.',
  'Wie schreibt man das?=Bagaimana menulisnya?;Mit Umlaut.=Dengan umlaut.',
  'schön=indah|schon=sudah|Tür=pintu|über=di atas|Öl=minyak|Straße=jalan'
);
D(
  'de15',
  'Angka 1 sampai 12 punya nama sendiri.',
  'Wie viele Brüder hast du?=Punya berapa saudara?;Ich habe zwei.=Saya punya dua.',
  'eins=satu|zwei=dua|drei=tiga|vier=empat|fünf=lima|sechs=enam'
);
D(
  'de26',
  'Umur disebut dengan verba sein.',
  'Wie alt bist du?=Berapa umurmu?;Ich bin zwanzig.=Saya dua puluh tahun.'
);
D('de27', 'Tanya warna: Welche Farbe.', 'Welche Farbe hat das Auto?=Mobilnya warna apa?;Es ist blau.=Biru.');
D(
  'de28',
  'er untuk laki-laki, sie untuk perempuan.',
  'Wer ist das?=Siapa itu?;Das ist mein Vater.=Itu ayah saya.'
);
D('de29', 'am untuk hari, im untuk bulan.', 'Wann ist der Kurs?=Kapan kursusnya?;Am Montag.=Hari Senin.');
D(
  'de30',
  'Di kelas, Wie bitte? berarti minta diulang.',
  'Wie bitte?=Maaf, apa?;Lesen Sie, bitte.=Silakan baca.'
);
D('de31', 'z dibaca “ts”.', 'Wohnst du in Wien?=Kamu tinggal di Wina?;Nein, nie.=Tidak, tidak pernah.');
D(
  'de32',
  'Woher menanyakan asal, wo menanyakan tempat.',
  'Woher kommst du?=Kamu dari mana?;Aus Japan.=Dari Jepang.'
);

D(
  'ar13',
  'Perhatikan jumlah dan letak titik.',
  'مَا هٰذَا الحَرْفُ؟=Huruf apa ini?;هٰذَا بَاءٌ=Ini ba.',
  'أَلِفٌ=alif|بَاءٌ=ba|تَاءٌ=ta|ثَاءٌ=tsa|جِيمٌ=jim|حَاءٌ=ha'
);
D(
  'ar14',
  'Satu harakat satu ketukan.',
  'اِقْرَأْ=Bacalah.;بَ بِ بُ=ba bi bu',
  'بَ=ba|بِ=bi|بُ=bu|تَ=ta|تِ=ti|تُ=tu'
);
D(
  'ar15',
  'Tasydid dibaca dengan menahan huruf.',
  'مَنْ رَبُّكَ؟=Siapa Tuhanmu?;اللهُ رَبِّي=Allah Tuhanku.',
  'مِنْ=dari|هَلْ=apakah|رَبٌّ=Tuhan|أُمٌّ=ibu|جَدٌّ=kakek|حَجٌّ=haji'
);
D('ar28', 'Panjang mad dua ketukan.', 'أَيْنَ البَابُ؟=Di mana pintunya?;هُنَاكَ=Di sana.');
D(
  'ar29',
  'Tanwin tidak berkumpul dengan ال.',
  'مَا هٰذَا؟=Apa ini?;هٰذَا كِتَابٌ=Ini buku.',
  'بَيْتٌ=sebuah rumah'
);
D(
  'ar30',
  'Kenali bentuk awal, tengah, dan akhir.',
  'مَاذَا تَكْتُبُ؟=Kamu menulis apa?;أَكْتُبُ دَرْسًا=Saya menulis pelajaran.',
  'رَسَمَ=menggambar'
);
D(
  'ar31',
  'Jawaban salam berbeda dari salamnya.',
  'السَّلَامُ عَلَيْكُمْ=Salam sejahtera.;وَعَلَيْكُمُ السَّلَامُ=Sejahtera pula atas kalian.'
);
D('ar32', 'Bedakan أَنْتَ dan أَنْتِ.', 'مَا اسْمُكَ؟=Siapa namamu?;اِسْمِي أَحْمَدُ=Nama saya Ahmad.');
D(
  'ar33',
  'Angka 1 dan 2 mengikuti gender benda.',
  'كَمْ قَلَمًا عِنْدَكَ؟=Punya berapa pena?;عِنْدِي قَلَمَانِ=Saya punya dua pena.'
);
D(
  'ar34',
  'هٰذَا untuk mudzakkar, هٰذِهِ untuk muannats.',
  'أَيْنَ الدَّفْتَرُ؟=Di mana buku tulisnya?;عَلَى المَكْتَبِ=Di atas meja.'
);
