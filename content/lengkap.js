// Angka Arab lengkap, latihan tata bahasa, nama huruf Jerman, latihan harakat
const K33 = jumlahKenalan(cari('ar33'));
tambahKata(
  'ar33',
  'أَرْبَعَةَ عَشَرَ=empat belas|خَمْسَةَ عَشَرَ=lima belas|سِتَّةَ عَشَرَ=enam belas|سَبْعَةَ عَشَرَ=tujuh belas|ثَمَانِيَةَ عَشَرَ=delapan belas|تِسْعَةَ عَشَرَ=sembilan belas|سِتُّونَ=enam puluh|سَبْعُونَ=tujuh puluh|ثَمَانُونَ=delapan puluh|تِسْعُونَ=sembilan puluh'
);
plus(
  'ar33',
  'أَرْبَعَةَ عَشَرَ ثُمَّ خَمْسَةَ عَشَرَ=Empat belas lalu lima belas.;سِتَّةَ عَشَرَ ثُمَّ سَبْعَةَ عَشَرَ=Enam belas lalu tujuh belas.;ثَمَانِيَةَ عَشَرَ ثُمَّ تِسْعَةَ عَشَرَ=Delapan belas lalu sembilan belas.;سِتُّونَ وَسَبْعُونَ=Enam puluh dan tujuh puluh.;ثَمَانُونَ وَتِسْعُونَ=Delapan puluh dan sembilan puluh.'
);
// progres sesi ar33 digeser sekali (versi data 3)

S.sesiV = 3;
// [pelajaran, soal, jawaban, pengecoh, alasan]
const TATA = {
  en: [
    ['en13', 'I ___ not tired.', 'am', 'is;are', 'I memakai am.'],
    ['en13', '___ you a student?', 'Are', 'Is;Am', 'you memakai are.'],
    ['en13', 'She ___ my teacher.', 'is', 'am;are', 'she memakai is.'],
    ['en15', '___ this your pen?', 'Is', 'Are;Am', 'Satu benda memakai is.'],
    ['en15', 'These ___ not my keys.', 'are', 'is;am', 'Jamak memakai are.'],
    ['en15', 'Where ___ the umbrella?', 'is', 'are;am', 'Satu benda.'],
    ['en26', 'The flowers ___ red.', 'are', 'is;am', 'Jamak.'],
    ['en27', '___ is she? She is my aunt.', 'Who', 'Where;When', 'Menanyakan orang.'],
    ['en27', 'I have ___ sister.', 'one', 'a lot;two', 'sister tunggal.'],
    ['en28', '___ is the test? On Monday.', 'When', 'Who;Where', 'Menanyakan waktu.'],
    ['en29', '___ not close the door.', 'Do', 'Is;Are', 'Larangan: Do not.'],
    ['en29', 'Do you understand? No, I ___ not.', 'do', 'am;is', 'Jawaban pendek memakai do.'],
    ['en31', '___ are you from?', 'Where', 'Who;When', 'Menanyakan asal.'],
    ['en31', 'He ___ German.', 'speaks', 'speak;speaking', 'he mendapat -s.'],
    ['en25', 'How old ___ you?', 'are', 'is;do', 'Umur memakai be.'],
    ['en25', 'There ___ ten books.', 'are', 'is;am', 'Jamak.']
  ],
  de: [
    ['de13', 'Ich ___ Anna.', 'heiße', 'heißt;heißen', 'ich: -e.'],
    ['de13', 'Wie ___ du?', 'heißt', 'heiße;heißen', 'du heißt.'],
    ['de13', 'Er ___ froh.', 'ist', 'bin;bist', 'er ist.'],
    ['de15', 'Ich ___ zwei Brüder.', 'habe', 'hast;hat', 'ich habe.'],
    ['de15', 'Er ___ ein Buch.', 'hat', 'habe;hast', 'er hat.'],
    ['de28', 'Ich habe ___ Bruder.', 'einen', 'ein;eine', 'Akusatif maskulin.'],
    ['de28', 'Das ist ___ Tante.', 'meine', 'mein;meinen', 'Feminin.'],
    ['de30', 'Ich verstehe ___.', 'nicht', 'kein;nein', 'Menegasikan verba.'],
    ['de30', 'Ich habe ___ Heft.', 'kein', 'nicht;nein', 'Menegasikan nomina netral.'],
    ['de31', 'Wir ___ in Wien.', 'wohnen', 'wohnt;wohne', 'wir: -en.'],
    ['de31', 'Du ___ heute.', 'spielst', 'spiele;spielen', 'du: -st.'],
    ['de32', '___ kommst du?', 'Woher', 'Wo;Wer', 'Menanyakan asal.'],
    ['de32', '___ wohnst du?', 'Wo', 'Woher;Was', 'Menanyakan tempat.'],
    ['de27', 'Die Blume ___ rot.', 'ist', 'sind;bin', 'Tunggal.'],
    ['de29', 'Der Kurs ist ___ Montag.', 'am', 'im;um', 'Hari memakai am.'],
    ['de26', 'Wie alt ___ Sie?', 'sind', 'ist;bist', 'Sie memakai sind.']
  ]
};
for (const l in TATA) for (const [id, ...q] of TATA[l]) cari(id)[8].push(q);
let ti = 0,
  tPesan = '',
  tOpsi = null,
  tL = '';
function pilihTata(k) {
  const q = TATA[S.lang][ti];
  tPesan = (tOpsi[k] === q[2] ? 'Benar. ' : 'Belum tepat. Jawaban: ' + q[2] + '. ') + q[4];
  render();
}
function lanjutTata() {
  ti = (ti + 1) % 16;
  tOpsi = null;
  tPesan = '';
  render();
}
V.tata = () => {
  if (!TATA[S.lang])
    return '<h1>Latihan tata bahasa</h1><p>Latihan ini belum tersedia untuk bahasa Arab.</p><button onclick="go(\'path\')">Buka kurikulum</button>';
  if (tL !== S.lang) {
    tL = S.lang;
    ti = 0;
    tOpsi = null;
    tPesan = '';
  }
  const q = TATA[S.lang][ti];
  tOpsi ||= kocok([q[2], ...q[3].split(';')]);
  return `<h1>Latihan tata bahasa</h1><p>Soal ${ti + 1} dari 16</p><div class="box">${esc(q[1])}</div><div class="row">${tOpsi.map((o, k) => `<button onclick="pilihTata(${k})">${esc(o)}</button>`).join('')}</div><p>${esc(tPesan)}</p><button onclick="lanjutTata()">Lanjut</button>`;
};
// nama huruf Jerman
const DH = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜß'],
  DN = 'a be tse de e ef ge ha i yot ka el em en o pe ku er es te u fau we iks upsilon tset'
    .split(' ')
    .concat('e-terbuka', 'e-bulat', 'i-bulat', 'es-tset');
let di = 0,
  dOpsi = null,
  dPesan = '';
function pilihAbjad(i) {
  if (DH[i] === DH[di]) {
    dPesan = 'Benar: ' + DH[di] + '.';
    di = (di + 1) % 30;
    dOpsi = null;
  } else dPesan = 'Belum tepat, dengarkan lagi.';
  render();
}
V.abjad = () => {
  dOpsi ||= kocok([di, (di + 5) % 30, (di + 11) % 30, (di + 17) % 30]);
  return `<h1>Nama huruf</h1><div class="box abjad">${DH.map((h, i) => `<button onclick="say(DH[${i}])">${h} “${DN[i]}”</button>`).join(' ')}</div><h3>Latihan ${di + 1} dari 30</h3><button onclick="say(DH[di])">Putar suara</button><div class="row">${dOpsi.map((i) => `<button onclick="pilihAbjad(${i})">${DH[i]}</button>`).join('')}</div><p>${dPesan}</p>`;
};
// membaca harakat pada 28 huruf
const BUNYI = [
    '',
    'b',
    't',
    'ts',
    'j',
    'h (ha)',
    'kh',
    'd',
    'dz',
    'r',
    'z',
    's',
    'sy',
    'sh',
    'dh',
    'th',
    'zh',
    '‘',
    'gh',
    'f',
    'q',
    'k',
    'l',
    'm',
    'n',
    'h',
    'w',
    'y'
  ],
  HR = [
    ['\u064E', 'a'],
    ['\u0650', 'i'],
    ['\u064F', 'u'],
    ['\u064B', 'an'],
    ['\u064D', 'in'],
    ['\u064C', 'un']
  ];
BUNYI[0] = '’';
let soalH = null,
  hPesan = '';
const acakH = () => {
  const i = Math.floor(Math.random() * 28),
    [m, v] = acakSatu(HR),
    h = i ? HURUF[i] : 'أ';
  return {
    t: h + m,
    a: BUNYI[i] + v,
    o: kocok([v, ...kocok(HR.map((x) => x[1]).filter((x) => x !== v)).slice(0, 3)]).map((x) => BUNYI[i] + x)
  };
};
function pilihH(k) {
  hPesan = soalH.o[k] === soalH.a ? 'Benar.' : 'Belum tepat. Dibaca ' + soalH.a + '.';
  render();
}
function lanjutH() {
  soalH = null;
  hPesan = '';
  render();
}
V.harakat = () => {
  soalH ||= acakH();
  return `<h1>Latihan harakat</h1><p>Bagaimana bunyinya?</p><div class="box" style="text-align:center;font-size:48px">${tx(soalH.t)}</div><div class="row">${soalH.o.map((o, k) => `<button onclick="pilihH(${k})">${esc(o)}</button>`).join('')}</div><p>${esc(hPesan)}</p><button onclick="lanjutH()">Lanjut</button>`;
};
IKON.tata = IKON.harakat = BENDA.pena;
IKON.abjad = BENDA.buku;
