// Konteks untuk semua kosakata A0, nama huruf, keyboard Arab, ujian 100 soal
const lama = {};
for (const r of RULES) if (r[1] === 'A0' && r[12]) lama[r[0]] = r[12].w.length;
// jumlah sesi Kenalan sebelum kosakata ditambah (untuk memindahkan progres sesi)
const K_AWAL = { ar13: 4, en28: 4, de29: 3, en30: 4, en31: 4, de31: 3, de32: 3 };
function pindahSesi(d) {
  if (!d || d.sesiV === 2 || !d.sesi) return d;
  const s = { ...d.sesi };
  for (const [id, k] of Object.entries(K_AWAL)) {
    const b = jumlahKenalan(cari(id));
    if (s[id] > k) s[id] += b - k;
  }
  return { ...d, sesi: s };
}

S.sesiV = 2;
plus(
  'en13',
  'Goodbye, mister. Good night.=Selamat tinggal, Tuan. Selamat tidur.;Sorry, good afternoon.=Maaf, selamat siang.;Good evening and welcome.=Selamat malam dan selamat datang.'
);
plus(
  'en14',
  'The sound is long.=Bunyinya panjang.;Write a small letter, not double.=Tulis huruf kecil, jangan ganda.;The alphabet is on the paper.=Abjadnya ada di kertas.;Read the example line in the dictionary.=Baca baris contoh di kamus.;English is a language.=Bahasa Inggris adalah sebuah bahasa.'
);
plus(
  'en15',
  'The key is on the table.=Kuncinya di atas meja.;My glasses are by the window.=Kacamataku di dekat jendela.'
);
plus(
  'en25',
  'I have six, not eight.=Saya punya enam, bukan delapan.;Eleven and thirteen are numbers.=Sebelas dan tiga belas adalah angka.;He is fourteen or sixteen.=Dia berumur empat belas atau enam belas.;Count seventeen, eighteen, and zero.=Hitung tujuh belas, delapan belas, dan nol.;Fifty, sixty, seventy.=Lima puluh, enam puluh, tujuh puluh.;Eighty and ninety.=Delapan puluh dan sembilan puluh.'
);
plus(
  'en26',
  'The orange and pink bags are new.=Tas jingga dan merah muda itu baru.;The sky is light grey.=Langitnya abu-abu muda.;Is it gold or silver?=Ini emas atau perak?'
);
plus(
  'en27',
  'Her parents have one child.=Orang tuanya punya satu anak.;My brother is a boy.=Saudara laki-lakiku seorang anak lelaki.;My grandfather and grandmother are here.=Kakek dan nenekku ada di sini.;She is his wife.=Dia istrinya.'
);
plus(
  'en28',
  'January is a month.=Januari adalah sebuah bulan.;February comes before March.=Februari datang sebelum Maret.;April, June, and July are months.=April, Juni, dan Juli adalah bulan.;Saturday in November is my day.=Sabtu di bulan November hariku.;A year has twelve months.=Setahun ada dua belas bulan.'
);
plus('en29', 'Write your answer, please.=Tolong tulis jawabanmu.');
plus(
  'en30',
  'The cake is in the tin.=Kuenya di dalam kaleng.;He is thin.=Dia kurus.;The cape and pin are in the van.=Jubah dan peniti ada di mobil van.;This kit is for lice.=Perlengkapan ini untuk kutu.;Is the seat full of food?=Apakah kursinya penuh makanan?'
);
plus(
  'en31',
  'England, France, and Germany are countries.=Inggris, Prancis, dan Jerman adalah negara.;I am Indonesian, not Japanese.=Saya orang Indonesia, bukan Jepang.;Is he Egyptian? He is from Egypt.=Dia orang Mesir? Dia dari Mesir.;Australia is far.=Australia jauh.'
);
plus(
  'de13',
  'Hallo und tschüss.=Halo dan dadah.;Entschuldigung, guten Abend.=Maaf, selamat malam.;Die Lehrerin ist hier.=Ibu gurunya di sini.'
);
plus(
  'de14',
  'Ich bin schon hier.=Saya sudah di sini.;Der Käse ist über dem Öl.=Kejunya di atas minyak.;Die Straße hat fünf Häuser.=Jalan itu punya lima rumah.;Das ist der Buchstabe A.=Itu huruf A.'
);
plus(
  'de15',
  'Ich zähle sechs, neun, elf.=Saya menghitung enam, sembilan, sebelas.;Zehn ist eine Zahl.=Sepuluh adalah angka.;Er ist dreizehn oder vierzehn.=Dia tiga belas atau empat belas tahun.;Sechzehn, siebzehn, neunzehn.=Enam belas, tujuh belas, sembilan belas.;Wir zählen bis zwanzig.=Kita menghitung sampai dua puluh.'
);
plus(
  'de26',
  'Das sind einundzwanzig Euro.=Itu dua puluh satu euro.;Sechzig, achtzig oder neunzig?=Enam puluh, delapan puluh, atau sembilan puluh?'
);
plus(
  'de27',
  'Ist es hell oder dunkel?=Terang atau gelap?;Die Blume ist rosa und orange.=Bunganya merah muda dan jingga.'
);
plus(
  'de28',
  'Die Mutter und das Kind.=Ibu dan anak.;Die Eltern haben einen Sohn.=Orang tua itu punya anak laki-laki.;Der Opa hat eine Ehefrau.=Kakek punya istri.'
);
plus(
  'de29',
  'Sonntag im Januar ist schön.=Hari Minggu di bulan Januari indah.;Der Monat Mai kommt nach April.=Bulan Mei datang setelah April.;Februar, Juli und August.=Februari, Juli, dan Agustus.;September, Oktober, November, Dezember.=September, Oktober, November, Desember.'
);
plus(
  'de30',
  'Schreiben Sie die Seite.=Tulis halaman itu.;Wir wiederholen und fragen.=Kita mengulang dan bertanya.'
);
plus(
  'de31',
  'Wein und Bier trinke ich nicht.=Saya tidak minum anggur dan bir.;Wir spielen. Sport ist gut.=Kami bermain. Olahraga itu baik.'
);
plus(
  'de32',
  'Deutschland ist ein Land.=Jerman adalah negara.;Sie wohnen nicht in Ägypten.=Mereka tidak tinggal di Mesir.;Die Schweiz und die Türkei sind schön.=Swiss dan Turki indah.'
);
plus(
  'ar13',
  'هٰذَا أَلِفٌ، لَا ثَاءٌ=Ini alif, bukan tsa.;أَهٰذَا حَاءٌ أَمْ خَاءٌ؟=Ini ha atau kha?;بَعْدَ دَالٍ ذَالٌ=Sesudah dal ada dzal.;رَاءٌ ثُمَّ زَايٌ=Ra lalu zai.;هُنَا شِينٌ وَصَادٌ=Di sini ada syin dan shad.;ضَادٌ ثُمَّ طَاءٌ ثُمَّ ظَاءٌ=Dhad, lalu tha, lalu zha.;عَيْنٌ ثُمَّ غَيْنٌ=Ain lalu ghain.;فَاءٌ قَبْلَ قَافٍ=Fa sebelum qaf.;كَافٌ ثُمَّ لَامٌ ثُمَّ مِيمٌ=Kaf, lalu lam, lalu mim.;هَاءٌ ثُمَّ وَاوٌ ثُمَّ يَاءٌ=Ha, lalu wawu, lalu ya.'
);
plus('ar14', 'اِقْرَأْ: تَ دَ سَ مَ=Bacalah: ta da sa ma.');
plus('ar14', 'هٰذِهِ فَتْحَةٌ وَهٰذِهِ كَسْرَةٌ=Ini fathah dan ini kasrah.');
plus(
  'ar15',
  'رَبٌّ وَاحِدٌ=Tuhan yang satu.;هٰذِهِ أُمٌّ وَهٰذَا أَبٌ=Ini ibu dan ini ayah.;لِي جَدٌّ وَعَمٌّ=Saya punya kakek dan paman.;قُلْ: هٰذَا حَجٌّ=Katakan: ini haji.;الكُلُّ هُنَا=Semua ada di sini.;هٰذَا قِطٌّ لَهُ ظِلٌّ=Ini kucing yang punya bayangan.;خَدُّ الطِّفْلِ أَحْمَرُ=Pipi anak itu merah.'
);
plus(
  'ar28',
  'هٰذَا بَابٌ وَهٰذِهِ دَارٌ=Ini pintu dan ini rumah.;هٰذَا نُورٌ=Ini cahaya.;هُنَاكَ فِيلٌ فِي السُّوقِ=Di sana ada gajah di pasar.;مُحَمَّدٌ رَسُولٌ=Muhammad adalah utusan.;لِي مَالٌ=Saya punya harta.;اليَوْمَ عِيدٌ=Hari ini hari raya.;هٰذَا حُوتٌ كَبِيرٌ=Ini ikan paus besar.'
);
plus('ar29', 'هِيَ بِنْتٌ=Dia anak perempuan.;هٰذَا قَمَرٌ لَا شَمْسٌ=Ini bulan, bukan matahari.');
plus(
  'ar30',
  'عِنْدِي دَرْسٌ فِي عِلْمٍ=Saya punya pelajaran tentang suatu ilmu.;وَرَدَ الخَبَرُ=Kabar itu datang.;رَسَمَ الوَلَدُ بَيْتًا=Anak itu menggambar rumah.;قَرَأَ ثُمَّ جَلَسَ=Ia membaca lalu duduk.'
);
plus(
  'ar31',
  'صَبَاحُ النُّورِ يَا أَحْمَدُ=Selamat pagi juga, Ahmad.;مَرْحَبًا، مَسَاءُ الخَيْرِ=Selamat datang, selamat sore.;اِجْلِسْ مِنْ فَضْلِكَ=Silakan duduk.;عَفْوًا يَا صَدِيقِي=Sama-sama, temanku.'
);
plus(
  'ar32',
  'لِي صَدِيقٌ=Saya punya teman.;لَهُ اِسْمٌ جَمِيلٌ=Ia punya nama yang indah.;هٰذَا بَلَدٌ كَبِيرٌ=Ini negeri yang besar.'
);
plus(
  'ar33',
  'اِثْنَانِ وَسِتَّةٌ تُسَاوِي ثَمَانِيَةً=Dua dan enam sama dengan delapan.;تِسْعَةٌ لَيْسَتْ صِفْرًا=Sembilan bukan nol.;أَحَدَ عَشَرَ ثُمَّ اِثْنَا عَشَرَ=Sebelas lalu dua belas.;ثَلَاثَةَ عَشَرَ عَدَدٌ=Tiga belas adalah bilangan.;هٰذَا رَقْمٌ: مِائَةٌ=Ini nomor: seratus.;ثَلَاثُونَ وَأَرْبَعُونَ وَخَمْسُونَ=Tiga puluh, empat puluh, dan lima puluh.;هٰذَا نِصْفٌ=Ini setengah.'
);
plus(
  'ar34',
  'فِي الفَصْلِ سَبُّورَةٌ وَمَكْتَبٌ=Di kelas ada papan tulis dan meja.;هٰذَا كُرْسِيٌّ وَهٰذَا دَفْتَرٌ=Ini kursi dan ini buku tulis.;هٰذِهِ وَرَقَةٌ وَمِسْطَرَةٌ=Ini kertas dan penggaris.'
);
// nama 26 huruf Inggris (ejaan bunyi untuk penutur Indonesia)
const NAMA = 'ei bi si di i ef ji eic ai jei kei el em en ou pi kyu ar es ti yu vi dabelyu eks wai zi'.split(
    ' '
  ),
  ABJ = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
cari('en14')[8].push(
  ...ABJ.map((h, i) => [
    'Huruf mana yang kamu dengar?',
    h,
    ABJ[(i + 4) % 26] + ';' + ABJ[(i + 9) % 26],
    `${h} dibaca “${NAMA[i]}”.`,
    h
  ])
);
let hu = 0,
  huPesan = '',
  huOpsi = null;
function pilihHuruf(h) {
  if (h === ABJ[hu]) {
    huPesan = 'Benar: ' + h + '.';
    hu = (hu + 1) % 26;
    huOpsi = null;
  } else huPesan = 'Belum tepat, dengarkan lagi.';
  render();
}
V.huruf = () => {
  huOpsi ||= kocok([ABJ[hu], ...lain(ABJ, ABJ[hu])]);
  return `<h1>Nama huruf</h1><div class="box abjad">${ABJ.map((h, i) => `<button onclick="say('${h}')">${h} “${NAMA[i]}”</button>`).join(' ')}</div><h3>Latihan ${hu + 1} dari 26</h3><button onclick="say(ABJ[hu])">Putar suara</button><div class="row">${huOpsi.map((h) => `<button onclick="pilihHuruf('${h}')">${h}</button>`).join('')}</div><p>${huPesan}</p>`;
};
IKON.huruf = BENDA.buku;

// keyboard Arab untuk semua soal ketik
function tekan(c) {
  const e = $('ex') || $('in');
  if (!e || e.disabled) return;
  e.value = c ? e.value + c : e.value.slice(0, -1);
}
const papan = () =>
  `<div class="papan harakat" dir="rtl">${[...'\u064E\u0650\u064F\u064B\u064D\u064C\u0652\u0651'].map((c) => `<button onclick="tekan('${c}')">ـ${c}</button>`).join('')}</div><div class="papan" dir="rtl">${[...'ابتثجحخدذرزسشصضطظعغفقكلمنهويأإآءئؤةى'].map((c) => `<button onclick="tekan('${c}')">${c}</button>`).join('')}<button class="lebar" onclick="tekan(' ')">مسافة</button><button class="lebar" onclick="tekan('')">حذف</button></div>`;
const soalPapan = soalHTML;
soalHTML = (x) => {
  const h = soalPapan(x);
  return S.lang === 'ar' && h.includes('id="in"') ? h + papan() : h;
};

// ujian A0: 35 tata bahasa, 25 menyimak, 20 ketik, 20 bacaan
soalUjian = () => {
  const R = rules().filter((r) => r[1] === 'A0'),
    ambil = (a, n) => kocok(a).slice(0, n),
    unik = (a, k) => [...new Map(a.map((x) => [k(x), x])).values()];
  const w = unik(
      R.flatMap((r) => r[12].w),
      (x) => x[0]
    ),
    arti = w.map((x) => x[1]),
    acak = ambil(
      unik(w, (x) => x[1]),
      45
    ),
    opsi = (a, all) => lain(all, a).slice(0, 3).join(';');
  const baris = unik(
    BACAAN[S.lang].flatMap((b) => b[1]),
    (x) => x[0]
  );
  return kocok([
    ...ambil(
      unik(
        R.flatMap(tangan).filter((q) => q[2] && !q[4]),
        (q) => q[0] + q[1]
      ),
      35
    ),
    ...acak.slice(0, 25).map((x) => ['Dengarkan, lalu pilih artinya.', x[1], opsi(x[1], arti), '', x[0]]),
    ...acak.slice(25).map((x) => [
      `Ketik kata untuk “${x[1]}”.`,
      w
        .filter((y) => y[1] === x[1])
        .map((y) => y[0])
        .join('|'),
      '',
      ''
    ]),
    ...BACAAN[S.lang].flatMap((b) =>
      b[2].map((q) => [b[1].map((x) => x[0]).join('\n') + '\n\n' + q[0], q[1], q[2], ''])
    ),
    ...ambil(baris, 12).map((x) => [
      `Apa arti kalimat ini?\n\n${x[0]}`,
      x[1],
      opsi(
        x[1],
        baris.map((y) => y[1])
      ),
      ''
    ])
  ]);
};
