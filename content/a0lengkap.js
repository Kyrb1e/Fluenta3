// v119: 27 pelajaran A0 sampai ambang pendalaman. Jerman & Arab perlu ditinjau penutur ahli.
// A0y(id, kata, contoh, soal, penjelasan): bagian kosong dilewati. Isi ditambah di akhir.
function A0y(id, k, s, q, p) {
  const r = cari(id);
  if (k) tambahKata(id, k);
  if (s) KAL7[id] = [...(KAL7[id] || [r[6], ...r[12].dialog]), ...s.split(';').map((x) => x.split('='))];
  if (q) r[8].push(...q.split('|').map((x) => x.split('~')));
  if (p) DALAM_A0[id].push(p);
}

// Inggris
A0y(
  'en13',
  '',
  '',
  'Selamat siang (pukul 3 sore) ialah ___.~Good afternoon~Good night;Good morning~Sapaan siang dan sore.|Sebelum tidur, kamu bilang ___.~Good night~Good evening;Good afternoon~Good night untuk berpisah.'
);
A0y(
  'en15',
  '',
  'Are those your glasses?=Apakah itu kacamatamu?',
  '___ is my wallet. (dekat)~This~These;Those~Satu benda, dekat.|___ are umbrellas over there.~Those~This;That~Banyak benda, jauh.'
);
A0y('en26', '', '', 'The snow is ___.~white~black;whites~Warna tidak diberi -s.');
A0y(
  'en27',
  '',
  '',
  'My mother’s sister is my ___.~aunt~uncle;cousin~Aunt = bibi.|My uncle’s child is my ___.~cousin~brother;son~Cousin = sepupu.|This is Rina. ___ husband is Tom.~Her~His;He~Milik perempuan: her.'
);
A0y(
  'en28',
  '',
  '',
  'We study ___ Monday.~on~in;at~Hari memakai on.|The holiday is ___ July.~in~on;at~Bulan memakai in.|The day before Friday is ___.~Thursday~Saturday;Tuesday~Urutan hari.|Today is Sunday. Tomorrow is ___.~Monday~Saturday;Friday~Sesudah Sunday.'
);
A0y(
  'en29',
  '',
  'Can you repeat the question?=Bisakah kamu mengulang pertanyaannya?;I do not understand this word.=Saya tidak paham kata ini.',
  'Please ___ up.~stand~sit;look~Stand up = berdiri.|Can you ___ me, please?~help~helps;helping~Sesudah can: verba dasar.|___ at the board.~Look~See to;Watching~Look at.'
);
A0y('en31', '', 'My friend is from France.=Teman saya dari Prancis.', '');

// Jerman
A0y(
  'de13',
  'die Nacht=malam',
  '',
  'Sebelum tidur, kamu bilang ___.~Gute Nacht~Guten Tag;Guten Morgen~Perpisahan malam hari.|Wie ___ es dir?~geht~gehst;gehen~Subjeknya es.|Das ist ___ Freund.~mein~meine;meinen~Der Freund: mein.'
);
A0y(
  'de14',
  'das Mädchen=anak perempuan',
  'Das Mädchen öffnet die Tür.=Anak perempuan itu membuka pintu.',
  'Huruf pertama nomina ditulis ___.~besar~kecil;miring~Semua nomina berhuruf besar.|“hijau” ialah ___.~grün~grun;gruhn~Memakai ü.|“lima” ialah ___.~fünf~funf;fönf~Memakai ü.|Huruf ö termasuk ___.~umlaut~konsonan;angka~Vokal bertitik dua.|Das Mädchen ___ schön.~ist~bist;sind~Orang ketiga tunggal.'
);
A0y('de15', '', '', '11 ditulis ___.~elf~einzehn;elfzehn~Bentuk khusus.');
A0y(
  'de26',
  'die Million=juta|zusammen=seluruhnya',
  'Mein Vater ist fünfzig.=Ayah saya berumur lima puluh.;Das Buch kostet zwölf Euro.=Buku itu harganya dua belas euro.;Zusammen sind das neunzig Euro.=Seluruhnya sembilan puluh euro.',
  '70 ialah ___.~siebzig~siebenzig;siebzehn~Tanpa en.|60 ialah ___.~sechzig~sechszig;sechzehn~Tanpa s.|100 ialah ___.~hundert~tausend;zehn~Hundert = seratus.|21 ialah ___.~einundzwanzig~zwanzigeins;zwölf~Satuan dulu.|Das ___ zehn Euro.~kostet~kosten;kostest~Subjek das.',
  'Harga ditanyakan dengan Was kostet das? dan dijawab Das kostet … Euro.'
);
A0y(
  'de27',
  'die Farbe=warna',
  'Welche Farbe hat das Auto?=Mobil itu warna apa?',
  'Welche ___ magst du?~Farbe~Farben ist;farbig~Die Farbe = warna.|“Merah muda” di sini ialah ___.~hellrot~dunkelrot;rothell~hell di depan warna.',
  'Menanyakan warna: Welche Farbe hat …?'
);
A0y(
  'de28',
  'die Geschwister=saudara kandung',
  '',
  'Das ist ___ Mutter.~meine~mein;meinen~Feminin: meine.|Das ist ___ Kind.~mein~meine;meinen~Netral: mein.|Hast du ___ Schwester?~eine~einen;ein~Feminin: eine.|Der Vater meines Vaters ist mein ___.~Opa~Onkel;Cousin~Kakek.|Meine Eltern ___ in Bonn.~wohnen~wohnt;wohne~Subjek jamak.',
  'Sesudah haben, maskulin memakai einen atau meinen: Ich habe einen Bruder.'
);
A0y(
  'de29',
  '',
  'Wann ist dein Geburtstag?=Kapan ulang tahunmu?',
  '___ Freitag habe ich Zeit.~Am~Im;Um~Hari: am.|___ August ist es heiß.~Im~Am;Um~Bulan: im.|Sesudah März ialah ___.~April~Mai;Februar~Urutan bulan.|Sebelum Sonntag ialah ___.~Samstag~Montag;Freitag~Urutan hari.|Heute ___ Donnerstag.~ist~bist;sind~Subjek heute + hari.',
  'Menanyakan waktu: Wann? Contoh: Wann ist der Kurs?'
);
A0y(
  'de30',
  'der Stuhl=kursi|der Tisch=meja',
  'Der Stift liegt auf dem Tisch.=Pena ada di atas meja.',
  '___ Sie das Buch.~Öffnen~Öffnet;Öffnest~Bentuk Sie.|___ Sie gut zu.~Hören~Hör;Hörst~Bentuk Sie.|Wir ___ eine Pause.~machen~macht;mache~Subjek wir.|“sekali lagi” ialah ___.~noch einmal~langsam;sofort~Untuk minta ulang.|Ich habe ___ Frage.~eine~ein;einen~Die Frage.',
  'Minta diulang: Noch einmal, bitte.'
);
A0y(
  'de31',
  '',
  'Nein, ich wohne nicht in Wien.=Tidak, saya tidak tinggal di Wina.;Er trinkt nie Bier.=Dia tidak pernah minum bir.;Wie heißt du?=Siapa namamu?;Ich habe zwei Häuser.=Saya punya dua rumah.;Der Sport macht Spaß.=Olahraga itu menyenangkan.',
  ''
);
A0y(
  'de32',
  '',
  'Ich lebe in der Schweiz.=Saya tinggal di Swiss.;Kommst du aus Japan?=Apakah kamu dari Jepang?',
  '',
  'Menyebut kota atau negara tempat tinggal memakai in: Ich lebe in Jakarta.'
);

// Arab
A0y(
  'ar13',
  '',
  '',
  'الحَرْفُ الأَوَّلُ هُوَ ___~أَلِفٌ~بَاءٌ;يَاءٌ~Urutan pertama.|الحَرْفُ الأَخِيرُ هُوَ ___~يَاءٌ~وَاوٌ;هَاءٌ~Urutan terakhir.|Huruf bertitik satu di bawah ialah ___.~ب~ت;ن~Ba.|Huruf bertitik dua di atas ialah ___.~ت~ث;ي~Ta.|Huruf bertitik satu di atas ialah ___.~ن~ب;ي~Nun.|Huruf sesudah جِيم ialah ___.~حَاء~خَاء;دَال~Urutan hijaiyah.'
);
A0y(
  'ar14',
  'كَ=ka|كِ=ki|كُ=ku',
  'اِقْرَأْ: بَ بِ بُ=Bacalah: ba bi bu.;اِقْرَأْ: تَ تِ تُ=Bacalah: ta ti tu.;اِقْرَأْ: سَ سِ سُ=Bacalah: sa si su.;اِقْرَأْ: مَ مِ مُ=Bacalah: ma mi mu.;اِقْرَأْ: كَ كِ كُ=Bacalah: ka ki ku.',
  'دَ dibaca ___.~da~di;du~Fathah: a.|سِ dibaca ___.~si~sa;su~Kasrah: i.|تُ dibaca ___.~tu~ta;ti~Dhammah: u.|Harakat bunyi a ialah ___.~fathah~kasrah;dhammah~Fathah.|Bunyi “ki” ditulis ___.~كِ~كَ;كُ~Kasrah di bawah.|Harakat di atas berbentuk wawu kecil ialah ___.~dhammah~fathah;kasrah~Dhammah.',
  'Satu huruf yang sama berbunyi berbeda sesuai harakatnya.'
);
A0y(
  'ar15',
  'سِنٌّ=gigi|مَدَّ=memanjangkan|شَدَّ=mengencangkan',
  '',
  'مِنْ diakhiri huruf ber___~sukun~tasydid;tanwin~Nun mati.|أُمٌّ memiliki tasydid pada ___~م~أ;ر~Mim ganda.|«قُلْ» artinya ___.~katakanlah~duduklah;makanlah~Perintah.|«كَمْ» artinya ___.~berapa~siapa;di mana~Menanyakan jumlah.|«قِطٌّ» artinya ___.~kucing~anjing;burung~Hewan.|«عَمٌّ» artinya ___.~paman~kakek;ayah~Saudara ayah.',
  'Huruf bertasydid tidak ditulis dua kali; cukup satu huruf dengan tanda di atasnya.'
);
A0y(
  'ar28',
  'قَمِيصٌ=kemeja|سَرِيرٌ=ranjang|طَبِيبٌ=dokter|عُصْفُورٌ=burung pipit',
  'القَمِيصُ جَدِيدٌ=Kemeja itu baru.;السَّرِيرُ كَبِيرٌ=Ranjang itu besar.;هٰذَا طَبِيبٌ=Ini seorang dokter.;العُصْفُورُ صَغِيرٌ=Burung pipit itu kecil.',
  'Pemanjang bunyi a ialah ___.~ا~و;ي~Alif.|«كَبِيرٌ» lawannya ___~صَغِيرٌ~طَوِيلٌ;جَمِيلٌ~Besar dan kecil.|«طَبِيبٌ» artinya ___.~dokter~guru;pedagang~Profesi.|Huruf pemanjang pada «نُورٌ» ialah ___.~و~ن;ر~Bunyi u panjang.',
  'Huruf pemanjang (mad) dibaca dua ketukan, misalnya بَابٌ, نُورٌ, فِيلٌ.'
);
A0y(
  'ar29',
  'بَابٌ=pintu|حَلِيبٌ=susu|تَمْرٌ=kurma|جَدِيدٌ=baru|بَارِدٌ=dingin',
  'هٰذَا حَلِيبٌ بَارِدٌ=Ini susu dingin.;عِنْدِي تَمْرٌ=Saya punya kurma.;هٰذَا بَابٌ جَدِيدٌ=Ini pintu baru.',
  'Bunyi tanwin dhammah ialah ___.~un~an;in~Dhammah ganda.|Bunyi tanwin fathah ialah ___.~an~un;in~Fathah ganda.|هٰذَا ___~وَلَدٌ~وَلَدٍ;وَلَدًا~Khabar marfu.|Kata ber-«ال» tidak memakai ___.~tanwin~harakat;huruf~Alif lam dan tanwin tidak bertemu.',
  'Tanwin terdengar seperti nun mati di akhir kata, tetapi tidak ditulis dengan huruf nun.'
);
A0y(
  'ar30',
  'سَمِعَ=mendengar|فَهِمَ=memahami|لَعِبَ=bermain|جَمَعَ=mengumpulkan|حَمَلَ=membawa',
  'سَمِعَ أَحْمَدُ الخَبَرَ=Ahmad mendengar kabar itu.;فَهِمَ الطَّالِبُ الدَّرْسَ=Siswa itu paham pelajaran.;حَمَلَ الوَلَدُ الكِتَابَ=Anak itu membawa buku.',
  'Huruf ك + ت + ب disambung menjadi ___~كتب~كـ ـت ـب;ك تب~Semua dapat menyambung.|Huruf yang tidak menyambung ke kiri ialah ___.~د~ب;س~Dal.|Bentuk awal ba ialah ___.~بـ~ـب;ـبـ~Di awal kata.|Bentuk akhir ba ialah ___.~ـب~بـ;ـبـ~Di akhir kata.|«سَمِعَ» artinya ___.~mendengar~melihat;berbicara~Indra pendengaran.|«لَعِبَ» artinya ___.~bermain~tidur;makan~Kegiatan.|«فَهِمَ» artinya ___.~memahami~lupa;bertanya~Mengerti.',
  ''
);
A0y(
  'ar31',
  'تَفَضَّلْ=silakan|إِلَى اللِّقَاءِ=sampai jumpa|كَيْفَ حَالُكَ=apa kabarmu|الحَمْدُ لِلّٰهِ=segala puji bagi Allah',
  'كَيْفَ حَالُكَ يَا صَدِيقِي؟=Apa kabarmu, temanku?;الحَمْدُ لِلّٰهِ، أَنَا بِخَيْرٍ=Alhamdulillah, saya baik.;تَفَضَّلْ، إِلَى اللِّقَاءِ=Silakan, sampai jumpa.',
  'Jawaban صَبَاحُ الخَيْرِ ialah ___~صَبَاحُ النُّورِ~مَسَاءُ النُّورِ;مَعَ السَّلَامَةِ~Salam pagi.|«مِنْ فَضْلِكَ» artinya ___.~tolong~terima kasih;maaf~Permintaan sopan.|Saat bersalah, kamu berkata ___~أَنَا آسِفٌ~عَفْوًا;أَهْلًا~Meminta maaf.|«كَيْفَ حَالُكِ» ditujukan kepada ___.~perempuan~laki-laki;banyak orang~Kasrah pada kaf.|«نَعَمْ» lawannya ___~لَا~أَهْلًا;شُكْرًا~Ya dan tidak.|Saat berpisah, kamu berkata ___~إِلَى اللِّقَاءِ~أَهْلًا;مَرْحَبًا~Perpisahan.|Jawaban «كَيْفَ حَالُكَ» ialah ___~بِخَيْرٍ~عَفْوًا;نَعَمْ~Menyatakan kabar.',
  'Sesudah menjawab kabar, orang biasa menambahkan الحَمْدُ لِلّٰهِ.'
);
A0y(
  'ar32',
  'مُهَنْدِسٌ=insinyur|جَامِعَةٌ=universitas|قَرْيَةٌ=desa|جَدِيدٌ=baru',
  'أَنَا طَالِبٌ فِي الجَامِعَةِ=Saya mahasiswa di universitas.;هُوَ مُهَنْدِسٌ مِنْ قَرْيَةٍ=Dia insinyur dari desa.',
  '«هِيَ» artinya ___.~dia (pr)~dia (lk);kamu~Kata ganti.|«مُهَنْدِسٌ» artinya ___.~insinyur~dokter;guru~Profesi.|مَا ___؟ (kepada lelaki)~اسْمُكَ~اسْمُكِ;اسْمِي~Lelaki: ka.|أَنَا ___ إِنْدُونِيسِيَا~مِنْ~فِي مِنْ;إِنَّ~Asal: min.|هِيَ ___~مُعَلِّمَةٌ~مُعَلِّمٌ;مُعَلِّمُونَ~Muannats.|أَنْتَ لِلْمُذَكَّرِ، وَأَنْتِ ___~لِلْمُؤَنَّثِ~لِلْمُذَكَّرِ;لِلْجَمْعِ~Anti untuk perempuan.|«قَرْيَةٌ» artinya ___.~desa~kota;negara~Tempat.',
  'Kata untuk perempuan umumnya ditambah ta marbuthah: طَالِبٌ menjadi طَالِبَةٌ.'
);
A0y(
  'ar33',
  '',
  '',
  'ـــــ كُتُبٍ~ثَلَاثَةُ~ثَلَاثُ;ثَلَاثٌ~Kitab mudzakkar.|«عِشْرُونَ» artinya ___.~dua puluh~dua belas;dua ratus~Puluhan.|«مِائَةٌ» artinya ___.~seratus~seribu;sepuluh~Ratusan.',
  'Angka 1 dan 2 mengikuti gender bendanya: قَلَمٌ وَاحِدٌ, بِنْتٌ وَاحِدَةٌ.'
);
A0y(
  'ar34',
  'مِمْحَاةٌ=penghapus|خِزَانَةٌ=lemari|مِصْبَاحٌ=lampu|مِرْوَحَةٌ=kipas angin',
  'المِصْبَاحُ فَوْقَ المَكْتَبِ=Lampu di atas meja.;الكِتَابُ فِي الخِزَانَةِ=Buku ada di lemari.',
  '',
  'Benda dekat ditunjuk dengan هٰذَا atau هٰذِهِ; benda jauh dengan ذٰلِكَ atau تِلْكَ.'
);
