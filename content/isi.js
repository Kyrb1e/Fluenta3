// v135: tambahan latihan transfer, fungsi kalimat, dan soal asesmen baru (di luar soal pelajaran). Belum ditinjau penutur asli.
for (const [l, v] of Object.entries({
  en: 'cat|cut;pen|pan;walk|work;light|right',
  de: 'Mutter|Mütter;schwül|schwul;Tier|Tür;Beet|Bett',
  ar: 'سَار|صَار;قَال|كَال;ذَلَّ|زَلَّ;حَرَم|هَرَم'
}))
  PASANG[l] += ';' + v;
UBAH.en.push(
  ['He can drive.', 'Jadikan pertanyaan ya atau tidak.', 'Can he drive?'],
  ['I saw a movie.', 'Jadikan negatif.', "I did not see a movie.|I didn't see a movie."],
  ['This house is big.', 'Ubah ke jamak.', 'These houses are big.'],
  ['We will call you.', 'Jadikan negatif.', "We will not call you.|We won't call you."]
);
UBAH.de.push(
  ['Ich stehe um sechs auf.', 'Jadikan pertanyaan ya atau tidak dengan du.', 'Stehst du um sechs auf?'],
  ['Er spielt Fußball.', 'Ubah ke Perfekt.', 'Er hat Fußball gespielt.'],
  ['Das Kind ist klein.', 'Ubah ke jamak.', 'Die Kinder sind klein.'],
  ['Ich muss lernen.', 'Ganti subjek dengan er.', 'Er muss lernen.']
);
UBAH.ar.push(
  ['المُعَلِّمُ حَاضِرٌ', 'Ubah ke bentuk perempuan.', 'المُعَلِّمَةُ حَاضِرَةٌ'],
  ['كَتَبَ الطَّالِبُ', 'Ubah ke bentuk sekarang (mudhari’).', 'يَكْتُبُ الطَّالِبُ'],
  ['هٰذَا كِتَابٌ', 'Ganti كِتَاب dengan مَجَلَّة.', 'هٰذِهِ مَجَلَّةٌ'],
  ['أَنَا أَفْهَمُ', 'Jadikan negatif dengan لَا.', 'أَنَا لَا أَفْهَمُ']
);
const SIMAK2 = {
  en: [
    'The library in our town will close for repairs in June. Members can still borrow books from a small bus that stops near the market on Mondays and Fridays.',
    [
      'Apa inti teks ini?',
      'Layanan pinjam tetap ada selama perpustakaan diperbaiki',
      'Perpustakaan ditutup selamanya',
      'Pasar akan dipindahkan'
    ],
    ['Kapan perbaikan dimulai?', 'Juni', 'Januari', 'Juli'],
    ['Di mana bus berhenti?', 'Dekat pasar', 'Dekat stasiun', 'Di depan sekolah']
  ],
  de: [
    'Lena möchte gesünder leben. Deshalb kocht sie jetzt dreimal pro Woche selbst. Am Sonntag kauft sie Gemüse auf dem Markt. Süße Getränke trinkt sie nur noch selten.',
    [
      'Apa inti teks ini?',
      'Lena mengubah kebiasaan agar lebih sehat',
      'Lena membuka toko sayur',
      'Lena belajar jadi koki'
    ],
    ['Berapa kali seminggu ia memasak?', 'Tiga kali', 'Dua kali', 'Lima kali'],
    ['Kapan ia ke pasar?', 'Minggu', 'Sabtu', 'Senin']
  ],
  ar: [
    'لِأَحْمَدَ حَدِيقَةٌ صَغِيرَةٌ. يَسْقِي الأَزْهَارَ كُلَّ صَبَاحٍ. فِي يَوْمِ الجُمُعَةِ يُسَاعِدُهُ أَخُوهُ. يُحِبُّ أَحْمَدُ الوَرْدَ الأَحْمَرَ.',
    ['Apa inti teks ini?', 'Ahmad merawat kebunnya', 'Ahmad berjualan bunga', 'Ahmad pindah rumah'],
    ['Kapan saudaranya membantu?', 'Hari Jumat', 'Hari Ahad', 'Setiap pagi'],
    ['Bunga apa yang ia sukai?', 'Mawar merah', 'Mawar putih', 'Melati']
  ]
};
const simakKini = () => [SIMAK, SIMAK2][TF.i % 2][S.lang];
// [potongan kalimat, fungsi tiap potongan]
const FUNGSI = {
  en: [
    ['Rina|reads|a book|in the library', 'Subjek|Predikat|Objek|Keterangan'],
    ['Tom|is|a doctor', 'Subjek|Predikat|Pelengkap'],
    ['My mother|cooks|rice|every morning', 'Subjek|Predikat|Objek|Keterangan']
  ],
  de: [
    ['Ich|lese|ein Buch|am Abend', 'Subjek|Predikat|Objek|Keterangan'],
    ['Der Mann|kauft|einen Apfel', 'Subjek|Predikat|Objek'],
    ['Morgen|besucht|Anna|ihre Oma', 'Keterangan|Predikat|Subjek|Objek']
  ],
  ar: [
    ['قَرَأَ|الطَّالِبُ|الكِتَابَ', 'Fi’il|Fa’il|Maf’ul bih'],
    ['البَيْتُ|كَبِيرٌ', 'Mubtada|Khabar'],
    ['شَرِبَ|الوَلَدُ|اللَّبَنَ|صَبَاحًا', 'Fi’il|Fa’il|Maf’ul bih|Zharaf']
  ]
};
function cekFungsi() {
  const [a, b] = FUNGSI[S.lang][TF.i % 3],
    k = b.split('|');
  if (k.some((_, i) => !$('fs' + i).value)) {
    $('tfh').textContent = 'Isi semua fungsi dulu.';
    return;
  }
  const n = k.filter((x, i) => $('fs' + i).value === x).length;
  act('write', n === k.length);
  $('tfh').innerHTML =
    n +
    ' dari ' +
    k.length +
    ' benar.<br>' +
    a
      .split('|')
      .map((w, i) => tx(w) + ': ' + k[i])
      .join('<br>');
}
const transferIsi = V.transfer;
V.transfer = () => {
  const tab = (h) =>
    h.replace(
      'Inti dan rincian</button>',
      `Inti dan rincian</button><button class="${TF.tab === 'fungsi' ? 'on' : ''}" onclick="tfSet({tab:'fungsi',i:0})">Fungsi kalimat</button>`
    );
  if (TF.tab !== 'fungsi' || TF.l !== S.lang) {
    const h = tab(transferIsi());
    return TF.tab === 'simak'
      ? h + '<div class="row"><button onclick="tfSet({i:TF.i+1,pilih:{}})">Teks lain</button></div>'
      : h;
  }
  const pil =
    S.lang === 'ar'
      ? ['Fi’il', 'Fa’il', 'Maf’ul bih', 'Mubtada', 'Khabar', 'Zharaf']
      : ['Subjek', 'Predikat', 'Objek', 'Pelengkap', 'Keterangan'];
  return (
    tab(
      '<h1>Latihan transfer</h1><div class="row">' +
        [
          ['bunyi', 'Bunyi mirip'],
          ['ubah', 'Ubah kalimat'],
          ['simak', 'Inti dan rincian']
        ]
          .map(([k, n]) => `<button onclick="tfSet({tab:'${k}',i:0,target:null,pilih:{}})">${n}</button>`)
          .join('') +
        '</div>'
    ) +
    `<div class="box">${FUNGSI[S.lang][TF.i % 3][0]
      .split('|')
      .map(
        (w, i) =>
          `<p>${tx(w)} <select id="fs${i}" aria-label="Fungsi bagian ${i + 1}"><option value="">Pilih fungsi</option>${pil.map((p) => `<option>${p}</option>`).join('')}</select></p>`
      )
      .join(
        ''
      )}<button onclick="cekFungsi()">Periksa</button><p id="tfh"></p></div><div class="row"><button onclick="tfSet({i:TF.i+1})">Berikutnya</button></div>`
  );
};
// Soal asesmen baru: [soal, jawaban, pengecoh]
const BARU = {
  en: {
    A1: 'She ___ to school every day.~goes~go;going|There ___ two chairs.~are~is;be|I can ___.~swim~swims;swimming|He doesn’t ___ coffee.~like~likes;liked|___ is your birthday?~When~Who;Which',
    A2: 'We ___ Bali last year.~visited~visit;visits|This bag is ___ than mine.~heavier~heavy;heaviest|I have never ___ snow.~seen~saw;see|You ___ wear a helmet; it is the law.~must~might;would|She is going ___ her aunt tomorrow.~to visit~visiting;visit'
  },
  de: {
    A1: 'Er ___ aus Japan.~kommt~komme;kommst|Ich trinke ___ Kaffee.~einen~ein;eine|___ Tasche ist neu.~Die~Der;Das|Wir ___ heute nicht arbeiten.~können~kann;könnt|Am Montag ___ ich Deutsch.~lerne~lernst;lernt',
    A2: 'Ich ___ gestern ins Kino gegangen.~bin~habe;werde|Er hilft ___ Frau.~der~die;das|Mein Auto ist ___ als deins.~schneller~schnell;schnellsten|Ich bleibe zu Hause, weil ich krank ___.~bin~ist;sein|Wir haben Pizza ___.~gegessen~essen;aß'
  },
  ar: {
    A1: 'هٰذِهِ ___ جَدِيدَةٌ~مَدْرَسَةٌ~كِتَابٌ;قَلَمٌ|أَنَا ___ المَاءَ~أَشْرَبُ~يَشْرَبُ;تَشْرَبُونَ|الكِتَابُ ___ المَكْتَبِ (di atas)~عَلَى~إِلَى;مِنْ|___ اسْمُكَ؟~مَا~أَيْنَ;مَتَى|هُوَ طَالِبٌ وَهِيَ ___~طَالِبَةٌ~طَالِبٌ;طُلَّابٌ',
    A2: 'أَمْسِ ___ إِلَى السُّوقِ~ذَهَبْتُ~أَذْهَبُ;سَأَذْهَبُ|غَدًا ___ صَدِيقِي~سَأَزُورُ~زُرْتُ;زَارَ|سَلَّمْتُ عَلَى ___~المُعَلِّمِ~المُعَلِّمُ;المُعَلِّمَ|إِنَّ ___ جَمِيلٌ~الجَوَّ~الجَوُّ;الجَوِّ|فِي الفَصْلِ ثَلَاثَةُ ___~طُلَّابٍ~طَالِبٍ;طَالِبَاتٍ'
  }
};
const levelIsi = soalLevel;
soalLevel = (lv) =>
  levelIsi(lv).concat(
    (BARU[S.lang][lv] || '')
      .split('|')
      .filter(Boolean)
      .map((s) => {
        const [f, a, o] = s.split('~');
        return { baru: [f, a, o, ''], o: acakAs([a, ...o.split(';')]) };
      })
  );
