// Pendalaman A0 Inggris. X(id, [penjelasan], 'kata=arti|...', 'kalimat=arti;...', [[soal,jawaban,pengecoh,alasan]])
const DALAM_A0 = {};
function X(id, info, kata, dialog, soal) {
  const r = RULES.find((x) => x[0] === id),
    d = r[12],
    l = id.slice(0, 2),
    p = (s) => s.split('=');
  const baru = kata
    .split('|')
    .map(p)
    .filter((x) => !d.w.some((y) => y[0] === x[0]));
  d.w.push(...baru);
  d.dialog.push(...dialog.split(';').map(p));
  r[8].push(...soal);
  DALAM_A0[id] = info;
  const ada = new Set(VOCAB[l].split('|').map((x) => x.split('=')[0]));
  VOCAB[l] += baru
    .filter((x) => !ada.has(x[0]))
    .map((x) => '|' + x.join('='))
    .join('');
}

X(
  'en14',
  [
    '26 huruf: 5 vokal (a, e, i, o, u) dan 21 konsonan.',
    'Nama huruf saat mengeja: A “ei”, E “i”, I “ai”, G “ji”, J “jei”, R “ar”.',
    'Huruf kembar disebut double: BOOK dieja B, double O, K.',
    'Sering tertukar: E dan I, G dan J.'
  ],
  'consonant=konsonan|capital=huruf besar|small letter=huruf kecil|double=ganda|again=sekali lagi',
  'What is your name?=Siapa namamu?;My name is Rina. R, I, N, A.=Namaku Rina. R, I, N, A.',
  [
    ['Huruf yang namanya dibaca “ai” ialah ___.', 'I', 'E;A', 'E dibaca “i”, A dibaca “ei”.'],
    ['Ejaan double L ditulis ___.', 'LL', 'L;DL', 'double berarti dua huruf sama.'],
    ['Ketik lima huruf vokal tanpa spasi, urut abjad.', 'aeiou', '', 'a, e, i, o, u.']
  ]
);
X(
  'en13',
  [
    'Sapaan menurut waktu: Good morning (pagi), Good afternoon (siang dan sore), Good evening (petang, saat bertemu).',
    'Good night dipakai saat berpisah atau mau tidur, bukan untuk menyapa.',
    'Berkenalan: My name is … lalu Nice to meet you.',
    'Kesalahan lain: menjawab “Thank you” dengan “Yes”. Jawab You are welcome.'
  ],
  'good morning=selamat pagi|good afternoon=selamat siang|good evening=selamat malam|good night=selamat tidur|see you=sampai jumpa|welcome=selamat datang',
  'Nice to meet you.=Senang berkenalan.;Nice to meet you, too.=Saya juga senang.',
  [
    ['Pukul 8 pagi, sapaanmu ___.', 'Good morning', 'Good night;Good evening', 'morning artinya pagi.'],
    ['Balasan “Thank you” ialah ___.', 'You are welcome', 'Yes;Goodbye', 'Ungkapan tetap.'],
    ['Nice to ___ you.', 'meet', 'see you;name', 'Dipakai saat pertama berkenalan.']
  ]
);
X(
  'en15',
  [
    'Satu benda: this (dekat), that (jauh), diikuti is.',
    'Banyak benda: these (dekat), those (jauh), diikuti are, dan bendanya jamak.',
    'Bertanya: What is this? atau What are these?',
    'Kesalahan lain: “This is books”. Yang benar These are books.'
  ],
  'book=buku|pen=pena|bag=tas|key=kunci|phone=telepon',
  'What are those?=Apa itu?;Those are my keys.=Itu kunci-kunciku.',
  [
    ['___ are my pens. (dekat)', 'These', 'This;That', 'Jamak dan dekat.'],
    ['___ is a phone over there.', 'That', 'Those;These', 'Satu benda dan jauh.'],
    ['Those ___ bags.', 'are', 'is;am', 'Jamak memakai are.']
  ]
);
X(
  'en25',
  [
    'Hafalkan 1 sampai 12 satu per satu.',
    '13 sampai 19 berakhiran -teen: fourteen, sixteen. Bentuk khusus: thirteen, fifteen.',
    'Puluhan berakhiran -ty: twenty, thirty, forty (tanpa u), fifty.',
    'Puluhan dan satuan digabung dengan tanda hubung: twenty-one.'
  ],
  'four=empat|five=lima|eleven=sebelas|twelve=dua belas|fifteen=lima belas|twenty=dua puluh|forty=empat puluh|fifty=lima puluh',
  'What is your phone number?=Berapa nomor teleponmu?;It is five, one, two, nine.=Lima, satu, dua, sembilan.',
  [
    ['Ketik angka 40 dengan huruf.', 'forty', '', 'Tanpa huruf u.'],
    ['15 ditulis ___.', 'fifteen', 'fiveteen;fifty', 'Bentuk khusus.'],
    ['21 ditulis ___.', 'twenty-one', 'one-twenty;twelve-one', 'Puluhan disebut dulu.']
  ]
);
X(
  'en26',
  [
    'Warna diletakkan sebelum benda (a red pen) atau sesudah is (The pen is red).',
    'Warna tidak berubah untuk benda jamak: two red pens.',
    'Muda memakai light, tua memakai dark: light blue, dark green.',
    'Ejaan Inggris: colour. Ejaan Amerika: color.'
  ],
  'brown=cokelat|orange=jingga|pink=merah muda|grey=abu-abu|purple=ungu|light=muda (warna)|dark=tua (warna)',
  'What colour is your bag?=Apa warna tasmu?;It is dark blue.=Biru tua.',
  [
    ['two ___ pens', 'red', 'reds;red are', 'Warna tidak dijamakkan.'],
    ['“Hijau muda” ialah ___.', 'light green', 'dark green;green light', 'light sebelum warna.'],
    ['The cat is ___.', 'black', 'a black;blacks', 'Sesudah is tanpa a.']
  ]
);
X(
  'en27',
  [
    'my (milikku), your (milikmu), his (milik laki-laki), her (milik perempuan).',
    'He is my father. She is my mother.',
    'grand menandai dua generasi: grandmother, grandfather.',
    'Kesalahan lain: “She is mother”. Tambahkan pemiliknya: She is my mother.'
  ],
  'grandmother=nenek|grandfather=kakek|husband=suami|wife=istri|son=anak laki-laki|daughter=anak perempuan',
  'Do you have a sister?=Punya saudara perempuan?;Yes, her name is Dina.=Ya, namanya Dina.',
  [
    [
      'Ibu dari ayahku ialah my ___.',
      'grandmother',
      'grandfather;daughter',
      'Perempuan, dua generasi di atas.'
    ],
    ['This is Budi. ___ wife is Ani.', 'His', 'Her;She', 'Pemiliknya laki-laki.'],
    ['Anak perempuan ialah ___.', 'daughter', 'son;wife', 'son untuk laki-laki.']
  ]
);
X(
  'en28',
  [
    'Tujuh hari: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.',
    'Bulan: January, February, March, April, May, June, July, August, September, October, November, December.',
    'on untuk hari dan tanggal (on Friday), in untuk bulan (in May).',
    'Wednesday dibaca “wens-dei”.'
  ],
  'Tuesday=Selasa|Wednesday=Rabu|Thursday=Kamis|Saturday=Sabtu|tomorrow=besok|yesterday=kemarin|week=minggu (pekan)|month=bulan',
  'What day is it today?=Hari apa sekarang?;It is Thursday.=Hari Kamis.',
  [
    ['Hari setelah Tuesday ialah ___.', 'Wednesday', 'Thursday;Monday', 'Urutan hari.'],
    ['My birthday is ___ June.', 'in', 'on;at', 'Bulan memakai in.'],
    ['See you ___ Saturday.', 'on', 'in;of', 'Hari memakai on.']
  ]
);
X(
  'en29',
  [
    'Perintah memakai verba dasar tanpa subjek: Open your book.',
    'Larangan memakai Do not: Do not close the book.',
    'Minta bantuan: Can you help me, please?',
    'Tidak paham: Sorry, I do not understand.'
  ],
  'help=bantu|understand=paham|question=pertanyaan|answer=jawaban|slowly=pelan-pelan|page=halaman',
  'I do not understand.=Saya tidak paham.;OK, I will say it slowly.=Baik, saya ucapkan pelan-pelan.',
  [
    ['“Jangan dibuka” ialah ___ open.', 'Do not', 'No;Not do', 'Larangan: Do not + verba.'],
    ['Speak ___, please.', 'slowly', 'page;answer', 'slowly artinya pelan-pelan.'],
    ['I do not ___.', 'understand', 'understanding;understands', 'Setelah do not pakai verba dasar.']
  ]
);
X(
  'en30',
  [
    'Bunyi i pendek (ship, sit) dan i panjang (sheep, seat) membedakan arti.',
    'e di akhir kata sering diam dan memanjangkan vokal: cap dan cape, kit dan kite.',
    'th: ujung lidah di antara gigi, seperti pada thin dan three.',
    'sh berbunyi seperti “sy” pada kata syarat.'
  ],
  'cap=topi|cape=jubah|kit=perlengkapan|kite=layang-layang|three=tiga|tree=pohon',
  'Is it three or tree?=Three atau tree?;It is a tree.=Itu pohon.',
  [
    ['Kata yang vokalnya berbunyi “ai” ialah ___.', 'kite', 'kit;sit', 'e diam memanjangkan i.'],
    ['Kata dengan bunyi th ialah ___.', 'three', 'tree;tin', 't dan th berbeda.'],
    ['Ketik kata untuk “pohon”.', 'tree', '', 'Tanpa bunyi th.']
  ]
);
X(
  'en31',
  [
    'I am from + negara: I am from Indonesia.',
    'I am + kebangsaan: I am Indonesian.',
    'Bahasa memakai speak: I speak English.',
    'Negara, kebangsaan, dan bahasa selalu diawali huruf besar.'
  ],
  'Indonesian=orang Indonesia|Japanese=orang atau bahasa Jepang|German=orang atau bahasa Jerman|Egyptian=orang Mesir|English=bahasa atau orang Inggris|speak=berbicara',
  'Do you speak English?=Kamu bisa bahasa Inggris?;Yes, a little.=Ya, sedikit.',
  [
    ['I am from ___.', 'Japan', 'Japanese;a Japan', 'Sesudah from pakai nama negara.'],
    ['She is from Egypt. She is ___.', 'Egyptian', 'Egypt;Egyptish', 'Kebangsaan.'],
    ['I ___ Indonesian and English.', 'speak', 'am;from', 'Bahasa memakai speak.']
  ]
);
