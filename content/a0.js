// A0(bahasa, nomor, unit roadmap, penjelasan, 'kata=arti|...', contoh, arti, kesalahan umum)
function A0(l, n, unit, info, list, ex, arti, salah) {
  const p = list.split('|').map((x) => x.split('='));
  const q = [0, 1, 2].map((i) => {
    const a = p[i],
      o = [p[(i + 1) % p.length], p[(i + 2) % p.length]],
      balik = i === 1;
    return balik
      ? [`Mana yang berarti “${a[1]}”?`, a[0], o.map((x) => x[0]).join(';'), a[0] + ' = ' + a[1]]
      : [`Apa arti “${a[0]}”?`, a[1], o.map((x) => x[1]).join(';'), a[0] + ' = ' + a[1]];
  });
  RULES.push([
    l + n,
    'A0',
    unit,
    '',
    'DASAR_A0',
    info,
    [ex, arti],
    salah,
    q,
    p.map((x) => x[0] + ' = ' + x[1]).join(' · '),
    [p[3][0], p[3][1]],
    unit
  ]);
  const ada = new Set(VOCAB[l].split('|').map((x) => x.split('=')[0]));
  VOCAB[l] += p
    .filter((x) => !ada.has(x[0]))
    .map((x) => '|' + x.join('='))
    .join('');
}

A0(
  'en',
  25,
  'Angka',
  'Angka 13 sampai 19 berakhiran -teen; puluhan berakhiran -ty.',
  'one=satu|two=dua|three=tiga|ten=sepuluh|thirteen=tiga belas|thirty=tiga puluh|one hundred=seratus',
  'I have two brothers.',
  'Saya punya dua saudara laki-laki.',
  'Tertukar thirteen dan thirty.'
);
A0(
  'en',
  26,
  'Warna',
  'Warna diletakkan sebelum benda: a red car.',
  'red=merah|blue=biru|green=hijau|yellow=kuning|black=hitam|white=putih',
  'It is a blue bag.',
  'Itu tas biru.',
  'Menulis “a bag blue”.'
);
A0(
  'en',
  27,
  'Keluarga',
  'Gunakan my untuk menyebut keluarga sendiri.',
  'mother=ibu|father=ayah|sister=saudara perempuan|brother=saudara laki-laki|child=anak|parents=orang tua',
  'This is my mother.',
  'Ini ibu saya.',
  'Mengira parents berarti kerabat.'
);
A0(
  'en',
  28,
  'Hari dan bulan',
  'Nama hari dan bulan diawali huruf besar.',
  'Monday=Senin|Friday=Jumat|Sunday=Minggu|January=Januari|May=Mei|today=hari ini',
  'Today is Friday.',
  'Hari ini Jumat.',
  'Menulis “monday” dengan huruf kecil.'
);
A0(
  'en',
  29,
  'Bahasa kelas',
  'Ungkapan singkat untuk meminta bantuan saat belajar.',
  'repeat=ulangi|listen=dengarkan|read=baca|write=tulis|open=buka|close=tutup',
  'Please repeat.',
  'Tolong ulangi.',
  'Lupa menambahkan please.'
);
A0(
  'en',
  30,
  'Bunyi dasar',
  'Huruf yang sama bisa berbunyi beda. Bandingkan pasangan pendek dan panjang.',
  'ship=kapal|sheep=domba|cat=kucing|cake=kue|thin=kurus|tin=kaleng',
  'The sheep is on the ship.',
  'Domba itu di kapal.',
  'Membaca th seperti t.'
);
A0(
  'en',
  31,
  'Negara',
  'Nama negara dan bahasa diawali huruf besar. Gunakan I am from.',
  'Japan=Jepang|Germany=Jerman|Egypt=Mesir|Indonesia=Indonesia|England=Inggris',
  'I am from Indonesia.',
  'Saya dari Indonesia.',
  'Menulis “I from”.'
);

A0(
  'de',
  26,
  'Angka sampai 100',
  'Satuan disebut sebelum puluhan: einundzwanzig.',
  'zehn=sepuluh|zwanzig=dua puluh|hundert=seratus|zwölf=dua belas|einundzwanzig=dua puluh satu',
  'Ich bin zwanzig.',
  'Saya berumur dua puluh.',
  'Menyebut puluhan lebih dulu.'
);
A0(
  'de',
  27,
  'Warna',
  'Warna setelah ist tidak berakhiran.',
  'rot=merah|blau=biru|grün=hijau|gelb=kuning|schwarz=hitam|weiß=putih',
  'Der Ball ist rot.',
  'Bola itu merah.',
  'Memberi akhiran setelah ist.'
);
A0(
  'de',
  28,
  'Keluarga',
  'meine untuk feminin, mein untuk maskulin.',
  'die Mutter=ibu|der Vater=ayah|die Schwester=saudara perempuan|der Bruder=saudara laki-laki|die Eltern=orang tua',
  'Das ist meine Mutter.',
  'Ini ibu saya.',
  'Mengatakan “mein Mutter”.'
);
A0(
  'de',
  29,
  'Hari dan bulan',
  'Hari dan bulan bergender maskulin dan diawali huruf besar.',
  'Montag=Senin|Freitag=Jumat|Sonntag=Minggu|Januar=Januari|Mai=Mei|heute=hari ini',
  'Heute ist Montag.',
  'Hari ini Senin.',
  'Menulis nama hari dengan huruf kecil.'
);
A0(
  'de',
  30,
  'Di kelas',
  'Tambahkan bitte agar sopan.',
  'hören=mendengar|lesen=membaca|schreiben=menulis|wiederholen=mengulang|fragen=bertanya',
  'Wiederholen Sie, bitte.',
  'Tolong ulangi.',
  'Lupa Sie pada bentuk sopan.'
);
A0(
  'de',
  31,
  'Pelafalan',
  'ei dibaca “ai”, ie dibaca i panjang, w dibaca “v”.',
  'nein=tidak|nie=tidak pernah|Wein=anggur (minuman)|Wien=Wina|vier=empat',
  'Nein, nie.',
  'Tidak, tidak pernah.',
  'Tertukar ei dan ie.'
);
A0(
  'de',
  32,
  'Negara',
  'Gunakan Ich komme aus untuk asal.',
  'Deutschland=Jerman|Indonesien=Indonesia|Österreich=Austria|Japan=Jepang|Ägypten=Mesir',
  'Ich komme aus Indonesien.',
  'Saya berasal dari Indonesia.',
  'Mengatakan “Ich komme von”.'
);

A0(
  'ar',
  28,
  'Bacaan panjang',
  'Alif, wawu, dan ya memanjangkan bunyi a, u, dan i.',
  'بَابٌ=pintu|نُورٌ=cahaya|فِيلٌ=gajah|دَارٌ=rumah|سُوقٌ=pasar',
  'هٰذَا بَابٌ',
  'Ini pintu.',
  'Membaca mad sependek harakat biasa.'
);
A0(
  'ar',
  29,
  'Tanwin',
  'Tanwin berbunyi an, in, atau un di akhir isim.',
  'كِتَابٌ=sebuah buku (un)|كِتَابًا=sebuah buku (an)|كِتَابٍ=sebuah buku (in)|قَلَمٌ=sebuah pena',
  'قَلَمٌ جَدِيدٌ',
  'Sebuah pena baru.',
  'Memberi tanwin pada kata ber-ال.'
);
A0(
  'ar',
  30,
  'Sambung huruf',
  'Huruf ا د ذ ر ز و tidak bersambung ke huruf sesudahnya.',
  'كَتَبَ=menulis (ka-ta-ba)|دَرَسَ=belajar (da-ra-sa)|وَرَدَ=datang (wa-ra-da)|عِلْمٌ=ilmu (‘ain-lam-mim)',
  'كَتَبَ دَرْسًا',
  'Ia menulis pelajaran.',
  'Menyambung huruf sesudah dal atau ra.'
);
A0(
  'ar',
  31,
  'Salam',
  'Salam dan jawabannya.',
  'السَّلَامُ عَلَيْكُمْ=semoga keselamatan atas kalian|وَعَلَيْكُمُ السَّلَامُ=jawaban salam|صَبَاحُ الخَيْرِ=selamat pagi|صَبَاحُ النُّورِ=jawaban selamat pagi|مَعَ السَّلَامَةِ=selamat jalan',
  'أَهْلًا وَسَهْلًا',
  'Selamat datang.',
  'Menjawab صباح الخير dengan kalimat yang sama saja.'
);
A0(
  'ar',
  32,
  'Perkenalan',
  'اِسْمِي untuk menyebut nama, أَنَا untuk diri sendiri.',
  'اِسْمِي=nama saya|أَنَا=saya|أَنْتَ=kamu (lk)|أَنْتِ=kamu (pr)|مِنْ=dari',
  'أَنَا مِنْ إِنْدُونِيسِيَا',
  'Saya dari Indonesia.',
  'Memakai أَنْتَ untuk perempuan.'
);
A0(
  'ar',
  33,
  'Angka',
  'Angka dasar satu sampai sepuluh.',
  'وَاحِدٌ=satu|اِثْنَانِ=dua|ثَلَاثَةٌ=tiga|أَرْبَعَةٌ=empat|خَمْسَةٌ=lima|سِتَّةٌ=enam|سَبْعَةٌ=tujuh|ثَمَانِيَةٌ=delapan|تِسْعَةٌ=sembilan|عَشَرَةٌ=sepuluh',
  'عِنْدِي قَلَمٌ وَاحِدٌ',
  'Saya punya satu pena.',
  'Tertukar سِتَّة dan تِسْعَة.'
);
A0(
  'ar',
  34,
  'Benda kelas',
  'Nama benda di kelas.',
  'سَبُّورَةٌ=papan tulis|مَكْتَبٌ=meja|كُرْسِيٌّ=kursi|دَفْتَرٌ=buku tulis|فَصْلٌ=kelas',
  'هٰذَا مَكْتَبٌ',
  'Ini meja.',
  'Memakai هذا untuk benda muannats.'
);
