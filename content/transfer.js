// v128 (sisa roadmap v108): minimal pairs, transformasi kalimat, menyimak inti dan rincian. Teks orisinal, belum ditinjau penutur asli.
const PASANG = {
  en: 'ship|sheep;live|leave;full|fool;bad|bed;think|sink;rice|rise',
  de: 'Staat|Stadt;bieten|bitten;Ofen|offen;schon|schön;Kirche|Kirsche;lesen|lösen',
  ar: 'قَلْب|كَلْب;سَيْف|صَيْف;تِين|طِين;حَالٌ|خَالٌ;أَلَم|عَلَم;دَرْب|ضَرْب'
};
const UBAH = {
  en: [
    ['She works here.', 'Jadikan kalimat negatif.', "She does not work here.|She doesn't work here."],
    ['They played football.', 'Jadikan pertanyaan ya atau tidak.', 'Did they play football?'],
    ['Tom wrote the letter.', 'Jadikan pasif.', 'The letter was written by Tom.'],
    ['I am reading a book.', 'Ganti subjek dengan He.', 'He is reading a book.']
  ],
  de: [
    ['Ich habe Zeit.', 'Jadikan negatif dengan kein.', 'Ich habe keine Zeit.'],
    ['Du kommst heute.', 'Jadikan pertanyaan ya atau tidak.', 'Kommst du heute?'],
    ['Ich gehe morgen ins Kino.', 'Mulai dengan Morgen.', 'Morgen gehe ich ins Kino.'],
    [
      'Er ist krank. Er bleibt zu Hause.',
      'Gabungkan dengan weil, dimulai dari Er bleibt.',
      'Er bleibt zu Hause, weil er krank ist.'
    ]
  ],
  ar: [
    ['الطَّالِبُ مُجْتَهِدٌ', 'Awali dengan إِنَّ.', 'إِنَّ الطَّالِبَ مُجْتَهِدٌ'],
    ['البَيْتُ كَبِيرٌ', 'Awali dengan كَانَ.', 'كَانَ البَيْتُ كَبِيرًا'],
    ['ذَهَبَ الوَلَدُ', 'Ubah ke bentuk perempuan (البِنْتُ).', 'ذَهَبَتِ البِنْتُ'],
    ['يَكْتُبُ الدَّرْسَ', 'Jadikan negatif lampau dengan لَمْ.', 'لَمْ يَكْتُبِ الدَّرْسَ']
  ]
};
// [teks, [pertanyaan, jawaban benar, pengecoh, pengecoh]...]. Pertanyaan pertama: inti. Berikutnya: rincian.
const SIMAK = {
  en: [
    'Maya moved to a new town last month. At first she felt lonely. Then she joined a cooking class on Tuesdays, where she met two neighbours. Now they cook together every weekend.',
    [
      'Apa inti cerita ini?',
      'Maya mendapat teman di tempat baru',
      'Maya membuka restoran',
      'Maya ingin pindah lagi'
    ],
    ['Kapan kelas memasaknya?', 'Selasa', 'Kamis', 'Sabtu'],
    ['Berapa tetangga yang ia temui di kelas?', 'Dua', 'Tiga', 'Empat']
  ],
  de: [
    'Jonas fährt jetzt mit dem Fahrrad zur Arbeit. Früher hat er den Bus genommen, aber der Bus war oft zu spät. Die Fahrt dauert zwanzig Minuten. Nur bei Regen nimmt er noch den Bus.',
    [
      'Apa inti teks ini?',
      'Jonas sekarang biasanya bersepeda ke kantor',
      'Jonas membeli mobil',
      'Jonas pindah kerja'
    ],
    ['Berapa lama perjalanannya?', '20 menit', '12 menit', '30 menit'],
    ['Kapan ia masih naik bus?', 'Saat hujan', 'Saat terlambat', 'Setiap Senin']
  ],
  ar: [
    'اِسْمِي سَلْمَى. أَسْكُنُ قَرِيبًا مِنَ المَدْرَسَةِ. أَذْهَبُ إِلَيْهَا مَاشِيَةً فِي السَّاعَةِ السَّابِعَةِ. بَعْدَ الدَّرْسِ أَقْرَأُ فِي المَكْتَبَةِ.',
    ['Apa inti teks ini?', 'Keseharian Salma di sekolah', 'Liburan Salma', 'Keluarga Salma'],
    ['Bagaimana ia pergi ke sekolah?', 'Berjalan kaki', 'Naik bus', 'Naik sepeda'],
    ['Di mana ia membaca setelah pelajaran?', 'Di perpustakaan', 'Di rumah', 'Di kelas']
  ]
};
let TF = { tab: 'bunyi', i: 0, target: null, pilih: {}, l: '' };
function tfSet(o) {
  Object.assign(TF, o);
  render();
}
function tfBunyi() {
  const p = PASANG[S.lang].split(';')[TF.i].split('|');
  TF.target = p[(Math.random() * 2) | 0];
  say(TF.target);
}
function tfTebak(w) {
  if (!TF.target) return;
  const ok = w === TF.target;
  act('listen', ok);
  $('tfh').textContent = (ok ? 'Benar. ' : 'Belum tepat. ') + 'Yang diputar: ' + TF.target;
}
function tfUbah() {
  const v = $('tfi').value,
    x = UBAH[S.lang][TF.i];
  if (!v.trim()) return;
  // Bahasa Arab: harakat boleh dikosongkan seluruhnya; bila ditulis, harus cocok.
  const rapi = (s) => (S.lang === 'ar' && !/[\u064B-\u0652]/.test(v) ? bare(s) : norm(s)),
    ok = x[2].split('|').some((a) => rapi(a) === rapi(v));
  act('write', ok);
  $('tfh').innerHTML = (ok ? 'Benar. ' : 'Belum sama dengan jawaban acuan. ') + tx(x[2].split('|')[0]);
}
function tfSimak() {
  const d = simakKini().slice(1);
  if (d.some((_, i) => !TF.pilih[i])) {
    $('tfh').textContent = 'Jawab semua pertanyaan dulu.';
    return;
  }
  const b = d.filter((x, i) => TF.pilih[i] === x[1]).length;
  act('listen', b === d.length);
  $('tfh').innerHTML =
    `${b} dari ${d.length} benar.<br>` +
    d.map((x) => x[0] + ' ' + x[1]).join('<br>') +
    '<br><br>' +
    tx(simakKini()[0]);
}
IKON.transfer = '<path d="M4 8h13M14 4l4 4-4 4M20 16H7M10 12l-4 4 4 4"/>';
MENU[1][1].push(['transfer', 'Latihan transfer']);
KELOMPOK.find((k) => k[0] === 'latih')[2].splice(1, 0, 'transfer');
V.transfer = () => {
  if (TF.l !== S.lang) Object.assign(TF, { l: S.lang, i: 0, target: null, pilih: {} });
  const tab = `<h1>Latihan transfer</h1><div class="row">${[
    ['bunyi', 'Bunyi mirip'],
    ['ubah', 'Ubah kalimat'],
    ['simak', 'Inti dan rincian']
  ]
    .map(
      ([k, n]) =>
        `<button class="${TF.tab === k ? 'on' : ''}" onclick="tfSet({tab:'${k}',i:0,target:null,pilih:{}})">${n}</button>`
    )
    .join('')}</div>`;
  const lanjut = (n) =>
    `<div class="row"><button onclick="tfSet({i:${(TF.i + 1) % n},target:null})">Berikutnya</button></div>`;
  if (TF.tab === 'bunyi') {
    const a = PASANG[S.lang].split(';');
    return (
      tab +
      `<p><small>Pasangan ${TF.i + 1} dari ${a.length}. Suara dari mesin baca browser; kualitasnya bergantung perangkat.</small></p><div class="box"><button onclick="tfBunyi()">Putar</button><div class="row">${a[
        TF.i
      ]
        .split('|')
        .map((w) => `<button onclick="tfTebak('${w}')">${tx(w)}</button>`)
        .join('')}</div><p id="tfh"></p></div>` +
      lanjut(a.length)
    );
  }
  if (TF.tab === 'ubah') {
    const x = UBAH[S.lang][TF.i];
    return (
      tab +
      `<div class="box">${tx(x[0])}<p>${tx(x[1])}</p><input id="tfi" dir="auto" style="width:100%" aria-label="Kalimat hasil ubahan"><div class="row"><button onclick="tfUbah()">Periksa</button></div><p id="tfh"></p></div>` +
      lanjut(UBAH[S.lang].length)
    );
  }
  return (
    tab +
    `<div class="row"><button onclick="say(simakKini()[0])">Putar teks</button></div>` +
    simakKini()
      .slice(1)
      .map(
        (x, i) =>
          `<div class="box">${x[0]}<div class="row">${x
            .slice(1)
            .map((o, j) => [o, (j + i) % 3])
            .sort((a, b) => a[1] - b[1])
            .map(
              ([o]) =>
                `<button class="${TF.pilih[i] === o ? 'on' : ''}" onclick="TF.pilih[${i}]='${o}';render()">${o}</button>`
            )
            .join('')}</div></div>`
      )
      .join('') +
    '<button onclick="tfSimak()">Periksa</button><p id="tfh"></p>'
  );
};
