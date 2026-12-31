// A1: lengkapi pelajaran lama (D) dan tambah unit Jerman baru (M_). Id baru selalu di akhir.
D(
  'en7',
  'a sebelum bunyi konsonan, an sebelum bunyi vokal.',
  'Do you have a pen?=Kamu punya pena?;No, but I have an eraser.=Tidak, tapi saya punya penghapus.;Is he a doctor?=Apakah dia dokter?;No, he is an engineer.=Bukan, dia insinyur.',
  'apple=apel|umbrella=payung|hour=jam|egg=telur|university=universitas|engineer=insinyur'
);
D(
  'en1',
  'He, she, it: verba ditambah -s.',
  'What does your mother do?=Apa pekerjaan ibumu?;She teaches English.=Dia mengajar bahasa Inggris.;Do you work here?=Kamu bekerja di sini?;Yes, I work here.=Ya, saya bekerja di sini.',
  'work=bekerja|study=belajar|live=tinggal|teach=mengajar|play=bermain|read=membaca'
);
D(
  'en19',
  'Pakai am, is, atau are lalu verba-ing.',
  'What are you doing?=Kamu sedang apa?;I am cooking rice.=Saya sedang memasak nasi.;Is he sleeping?=Apakah dia sedang tidur?;No, he is studying.=Tidak, dia sedang belajar.',
  'cooking=sedang memasak|sleeping=sedang tidur|studying=sedang belajar|running=sedang berlari|writing=sedang menulis|now=sekarang'
);

D(
  'de1',
  'Hafalkan nomina bersama artikelnya: der, die, das.',
  'Was ist das?=Apa itu?;Das ist ein Tisch.=Itu sebuah meja.;Ist die Lampe neu?=Apakah lampunya baru?;Ja, die Lampe ist neu.=Ya, lampunya baru.',
  'der Tisch=meja|die Lampe=lampu|das Buch=buku|der Stuhl=kursi|die Tasche=tas|das Fenster=jendela'
);
D(
  'de7',
  'ich bin, du bist, er ist, wir sind.',
  'Bist du Student?=Apakah kamu mahasiswa?;Ja, ich bin Student.=Ya, saya mahasiswa.;Seid ihr müde?=Apakah kalian lelah?;Nein, wir sind fit.=Tidak, kami segar.',
  'ich bin=saya adalah|du bist=kamu adalah|er ist=dia adalah|wir sind=kami adalah|ihr seid=kalian adalah|müde=lelah'
);
D(
  'de2',
  'Verba selalu di posisi kedua.',
  'Was machst du heute?=Apa yang kamu lakukan hari ini?;Heute lerne ich Deutsch.=Hari ini saya belajar bahasa Jerman.;Und morgen?=Kalau besok?;Morgen spiele ich Fußball.=Besok saya bermain sepak bola.',
  'heute=hari ini|morgen=besok|jetzt=sekarang|dann=lalu|lernen=belajar|spielen=bermain'
);
D(
  'de20',
  'nicht menyangkal verba atau sifat, kein menyangkal nomina.',
  'Hast du ein Auto?=Kamu punya mobil?;Nein, ich habe kein Auto.=Tidak, saya tidak punya mobil.;Ist das teuer?=Apakah itu mahal?;Nein, das ist nicht teuer.=Tidak, itu tidak mahal.',
  'nicht=tidak|kein=tidak ada|keine=tidak ada (die atau jamak)|nein=tidak (jawaban)|nie=tidak pernah|nichts=tidak ada apa-apa'
);

const A1de = (n, unit, info, kata, ex, arti, salah, tip, dialog, soal) =>
  M_('de', n, 'A1', unit, info, kata, ex, arti, salah, tip, dialog, soal);
A1de(
  33,
  'Verba haben',
  'ich habe, du hast, er hat, wir haben, ihr habt, sie haben.',
  'der Bruder=saudara laki-laki|die Schwester=saudara perempuan|der Hund=anjing|die Katze=kucing|das Fahrrad=sepeda|die Zeit=waktu',
  'Ich habe einen Hund.',
  'Saya punya anjing.',
  'Mengatakan “du habst”.',
  'Nomina der berubah menjadi einen sesudah haben.',
  'Hast du Geschwister?=Kamu punya saudara?;Ja, ich habe eine Schwester.=Ya, saya punya saudara perempuan.;Hat sie eine Katze?=Apakah dia punya kucing?;Nein, sie hat einen Hund.=Tidak, dia punya anjing.',
  ['Er ___ ein Fahrrad.', 'hat', 'habe;hast', 'er memakai hat.']
);
A1de(
  34,
  'Waktu kini',
  'Akhiran verba: ich -e, du -st, er -t, wir -en, ihr -t, sie -en.',
  'wohnen=tinggal|arbeiten=bekerja|kommen=datang|machen=melakukan|trinken=minum|hören=mendengar',
  'Ich wohne in Bandung.',
  'Saya tinggal di Bandung.',
  'Menulis “er wohnen”.',
  'Verba berakar -t menambah e: du arbeitest.',
  'Wo wohnst du?=Kamu tinggal di mana?;Ich wohne in Berlin.=Saya tinggal di Berlin.;Arbeitest du auch dort?=Kamu juga bekerja di sana?;Nein, ich arbeite in Potsdam.=Tidak, saya bekerja di Potsdam.',
  ['Du ___ aus Indonesien.', 'kommst', 'komme;kommt', 'du berakhiran -st.']
);
A1de(
  35,
  'Kalimat tanya',
  'W-Frage: kata tanya, verba, subjek. Tanya ya/tidak: verba di awal.',
  'wer=siapa|was=apa|wo=di mana|wann=kapan|warum=mengapa|wie=bagaimana',
  'Wann kommst du?',
  'Kapan kamu datang?',
  'Mengartikan wer sebagai di mana.',
  'wer berarti siapa, wo berarti di mana.',
  'Wer ist die Frau?=Siapa wanita itu?;Das ist Frau Weber.=Itu Bu Weber.;Kommt sie heute?=Apakah dia datang hari ini?;Ja, um drei Uhr.=Ya, pukul tiga.',
  ['___ wohnst du?', 'Wo', 'Wer;Was', 'Menanyakan tempat.']
);
A1de(
  36,
  'Jamak',
  'Artikel jamak selalu die. Bentuk jamak dihafal per kata.',
  'die Bücher=buku-buku|die Kinder=anak-anak|die Tische=meja-meja|die Lampen=lampu-lampu|die Autos=mobil-mobil|die Äpfel=apel-apel',
  'Die Kinder sind hier.',
  'Anak-anak ada di sini.',
  'Menambah -s pada semua nomina.',
  'Catat bentuk jamak bersama artikelnya.',
  'Wie viele Äpfel möchten Sie?=Anda mau berapa apel?;Vier Äpfel, bitte.=Empat apel, tolong.;Sind die Bücher neu?=Apakah buku-bukunya baru?;Nein, sie sind alt.=Tidak, sudah lama.',
  ['ein Kind, zwei ___', 'Kinder', 'Kinds;Kinden', 'Jamak Kind ialah Kinder.']
);
A1de(
  37,
  'Kepemilikan',
  'mein, dein, sein, ihr, unser; tambah -e untuk die dan jamak.',
  'mein=milikku|dein=milikmu|sein=miliknya (pria)|ihr=miliknya (wanita)|unser=milik kami|die Mutter=ibu',
  'Meine Mutter ist Lehrerin.',
  'Ibuku seorang guru.',
  'Mengatakan “mein Mutter”.',
  'Akhiran mengikuti gender benda, bukan pemiliknya.',
  'Ist das dein Heft?=Apakah ini buku tulismu?;Nein, das ist sein Heft.=Bukan, itu punya dia.;Wie heißt deine Mutter?=Siapa nama ibumu?;Meine Mutter heißt Sari.=Nama ibuku Sari.',
  ['Das ist ___ Tasche.', 'meine', 'mein;meinen', 'Tasche bergender die.']
);
A1de(
  38,
  'Jam',
  'halb drei berarti pukul 2.30, yaitu setengah menuju tiga.',
  'die Uhr=jam|die Stunde=durasi satu jam|die Minute=menit|halb=setengah|Viertel=seperempat|der Mittag=tengah hari',
  'Es ist halb drei.',
  'Sekarang setengah tiga.',
  'Membaca halb drei sebagai 3.30.',
  'um dipakai untuk jam kejadian.',
  'Wie spät ist es?=Pukul berapa sekarang?;Es ist Viertel nach acht.=Pukul delapan lewat seperempat.;Wann beginnt der Kurs?=Kapan kursus mulai?;Er beginnt um neun Uhr.=Mulai pukul sembilan.',
  ['Der Film beginnt ___ acht Uhr.', 'um', 'am;im', 'Jam memakai um.']
);
A1de(
  39,
  'Rutinitas',
  'Verba terpisah: awalan pindah ke akhir, misalnya Ich stehe auf.',
  'aufstehen=bangun|duschen=mandi|frühstücken=sarapan|lernen=belajar|kochen=memasak|schlafen=tidur',
  'Ich stehe um sechs Uhr auf.',
  'Saya bangun pukul enam.',
  'Mengatakan “Ich aufstehe”.',
  'Letakkan auf di akhir kalimat.',
  'Wann stehst du auf?=Kapan kamu bangun?;Ich stehe früh auf.=Saya bangun pagi.;Was machst du am Abend?=Apa yang kamu lakukan malam hari?;Ich koche und lerne.=Saya memasak dan belajar.',
  ['Er steht um sieben ___.', 'auf', 'an;ab', 'Verbanya aufstehen.']
);
A1de(
  40,
  'Makanan',
  'möchten dipakai untuk memesan dengan sopan.',
  'das Brot=roti|der Reis=nasi|das Wasser=air|die Milch=susu|das Ei=telur|das Obst=buah',
  'Ich möchte ein Wasser.',
  'Saya mau segelas air.',
  'Memakai “Ich will” saat memesan.',
  'möchten lebih sopan daripada wollen.',
  'Was möchten Sie trinken?=Anda mau minum apa?;Ich möchte einen Tee.=Saya mau teh.;Und zu essen?=Makanannya?;Reis mit Ei, bitte.=Nasi dengan telur, tolong.',
  ['Ich ___ einen Kaffee.', 'möchte', 'möchtest;möchten', 'ich memakai möchte.']
);
A1de(
  41,
  'Belanja',
  'Tanya harga: Was kostet untuk satu, Was kosten untuk banyak.',
  'der Preis=harga|das Geld=uang|billig=murah|teuer=mahal|kaufen=membeli|der Laden=toko',
  'Was kostet das Brot?',
  'Berapa harga rotinya?',
  'Mengatakan “Was kostet die Äpfel”.',
  'Jamak memakai kosten.',
  'Was kostet die Tasche?=Berapa harga tasnya?;Sie kostet zehn Euro.=Harganya sepuluh euro.;Das ist billig.=Itu murah.;Ja, ich kaufe sie.=Ya, saya beli.',
  ['Was ___ die Eier?', 'kosten', 'kostet;koste', 'die Eier jamak.']
);
A1de(
  42,
  'Tempat tinggal',
  'es gibt berarti ada, diikuti akusatif.',
  'das Haus=rumah|die Wohnung=apartemen|die Küche=dapur|das Zimmer=kamar|das Bad=kamar mandi|der Garten=kebun',
  'Es gibt einen Garten.',
  'Ada sebuah kebun.',
  'Mengatakan “es gibt ein Garten”.',
  'der menjadi einen sesudah es gibt.',
  'Wie ist deine Wohnung?=Bagaimana apartemenmu?;Sie ist klein, aber schön.=Kecil tetapi bagus.;Gibt es einen Balkon?=Ada balkon?;Nein, leider nicht.=Sayangnya tidak.',
  ['Es gibt ___ Balkon.', 'einen', 'ein;eine', 'Balkon bergender der.']
);
A1de(
  43,
  'Hobi',
  'gern sesudah verba berarti suka melakukan.',
  'lesen=membaca|schwimmen=berenang|singen=bernyanyi|tanzen=menari|reisen=bepergian|gern=dengan senang hati',
  'Ich lese gern.',
  'Saya suka membaca.',
  'Mengatakan “Ich mag lesen gern”.',
  'Cukup verba ditambah gern.',
  'Was machst du gern?=Kamu suka apa?;Ich schwimme gern.=Saya suka berenang.;Tanzt du auch gern?=Kamu juga suka menari?;Nein, ich singe lieber.=Tidak, saya lebih suka bernyanyi.',
  ['Er ___ gern Bücher.', 'liest', 'lese;lesen', 'lesen berubah menjadi er liest.']
);

D(
  'ar1',
  'Mubtada dan khabar sama-sama marfu’.',
  'كَيْفَ البَيْتُ؟=Bagaimana rumahnya?;البَيْتُ كَبِيرٌ=Rumah itu besar.;هَلِ البَابُ مَفْتُوحٌ؟=Apakah pintunya terbuka?;نَعَمْ، البَابُ مَفْتُوحٌ=Ya, pintunya terbuka.',
  'كَبِيرٌ=besar|صَغِيرٌ=kecil|جَدِيدٌ=baru|قَدِيمٌ=lama|مَفْتُوحٌ=terbuka|مُغْلَقٌ=tertutup'
);
D(
  'ar7',
  'Lam dibaca pada huruf qamariyah dan lebur pada huruf syamsiyah.',
  'أَيْنَ القَمَرُ؟=Di mana bulan?;القَمَرُ فِي السَّمَاءِ=Bulan ada di langit.;هَلِ الشَّمْسُ حَارَّةٌ؟=Apakah matahari panas?;نَعَمْ، الشَّمْسُ حَارَّةٌ=Ya, matahari panas.',
  'القَمَرُ=bulan|الشَّمْسُ=matahari|السَّمَاءُ=langit|النَّجْمُ=bintang|الكِتَابُ=buku itu|الرَّجُلُ=laki-laki itu'
);
D(
  'ar8',
  'Ta marbuthah umumnya menandai muannats.',
  'هَلْ هُوَ طَالِبٌ؟=Apakah dia siswa?;نَعَمْ، هُوَ طَالِبٌ=Ya, dia siswa.;وَمَنْ هِيَ؟=Lalu siapa dia (pr)?;هِيَ طَالِبَةٌ=Dia siswi.',
  'طَالِبٌ=siswa|طَالِبَةٌ=siswi|مُعَلِّمٌ=guru (lk)|مُعَلِّمَةٌ=guru (pr)|وَلَدٌ=anak laki-laki|بِنْتٌ=anak perempuan'
);
D(
  'ar20',
  'Isim sesudah huruf jar menjadi majrur.',
  'أَيْنَ القَلَمُ؟=Di mana penanya?;القَلَمُ عَلَى المَكْتَبِ=Pena ada di atas meja.;مِنْ أَيْنَ أَنْتَ؟=Kamu dari mana?;أَنَا مِنْ إِنْدُونِيسِيَا=Saya dari Indonesia.',
  'مِنْ=dari|إِلَى=ke|فِي=di dalam|عَلَى=di atas|عَنْ=tentang|مَعَ=bersama'
);

const A1ar = (n, unit, info, kata, ex, arti, salah, tip, dialog, soal) =>
  M_('ar', n, 'A1', unit, info, kata, ex, arti, salah, tip, dialog, soal);
A1ar(
  35,
  'Kata ganti',
  'Dhamir munfashil menggantikan nama.',
  'أَنَا=saya|نَحْنُ=kami|أَنْتَ=kamu (lk)|أَنْتِ=kamu (pr)|هُوَ=dia (lk)|هِيَ=dia (pr)',
  'هُوَ مُعَلِّمٌ',
  'Dia seorang guru.',
  'Memakai هُوَ untuk perempuan.',
  'Sesuaikan dhamir dengan gender.',
  'مَنْ أَنْتَ؟=Siapa kamu?;أَنَا زَيْدٌ=Saya Zaid.;وَمَنْ هِيَ؟=Siapa dia?;هِيَ أُخْتِي=Dia saudariku.',
  ['___ طَالِبَةٌ', 'هِيَ', 'هُوَ;أَنْتَ', 'Khabarnya muannats.']
);
A1ar(
  36,
  'Kata tunjuk',
  'هٰذَا dan هٰذِهِ dekat, ذٰلِكَ dan تِلْكَ jauh.',
  'هٰذَا=ini (lk)|هٰذِهِ=ini (pr)|ذٰلِكَ=itu (lk)|تِلْكَ=itu (pr)|هُنَا=di sini|هُنَاكَ=di sana',
  'هٰذِهِ مَدْرَسَةٌ',
  'Ini sebuah sekolah.',
  'Mengatakan هٰذَا مَدْرَسَةٌ.',
  'Lihat gender benda yang ditunjuk.',
  'مَا ذٰلِكَ؟=Apa itu?;ذٰلِكَ مَسْجِدٌ=Itu masjid.;وَمَا تِلْكَ؟=Lalu itu apa?;تِلْكَ مَدْرَسَةٌ=Itu sekolah.',
  ['___ سَيَّارَةٌ', 'هٰذِهِ', 'هٰذَا;ذٰلِكَ', 'سَيَّارَةٌ muannats.']
);
A1ar(
  37,
  'Kata tanya',
  'Kata tanya diletakkan di awal kalimat.',
  'مَا=apa|مَنْ=siapa|أَيْنَ=di mana|مَتَى=kapan|كَيْفَ=bagaimana|لِمَاذَا=mengapa',
  'أَيْنَ المَسْجِدُ؟',
  'Di mana masjidnya?',
  'Tertukar antara مَنْ (siapa) dan مِنْ (dari).',
  'Perhatikan harakat mim.',
  'كَيْفَ حَالُكَ؟=Apa kabarmu?;أَنَا بِخَيْرٍ=Saya baik.;مَتَى الدَّرْسُ؟=Kapan pelajarannya?;الدَّرْسُ غَدًا=Pelajarannya besok.',
  ['___ هٰذَا الرَّجُلُ؟', 'مَنْ', 'مِنْ;مَتَى', 'Menanyakan orang.']
);
A1ar(
  38,
  'Keterangan',
  'Zharaf menunjukkan tempat atau waktu, isim sesudahnya majrur sebagai mudhaf ilaih.',
  'فَوْقَ=di atas|تَحْتَ=di bawah|أَمَامَ=di depan|خَلْفَ=di belakang|قَبْلَ=sebelum|بَعْدَ=sesudah',
  'القِطُّ تَحْتَ الكُرْسِيِّ',
  'Kucing di bawah kursi.',
  'Membaca تَحْتَ الكُرْسِيُّ.',
  'Isim sesudah zharaf berharakat kasrah.',
  'أَيْنَ الحَقِيبَةُ؟=Di mana tasnya?;فَوْقَ المَكْتَبِ=Di atas meja.;مَتَى تَنَامُ؟=Kapan kamu tidur?;بَعْدَ العِشَاءِ=Sesudah Isya.',
  ['الوَلَدُ ___ البَابِ', 'أَمَامَ', 'قَبْلَ;بَعْدَ', 'Menunjukkan tempat.']
);
A1ar(
  39,
  'Tak tentu dan tentu',
  'Nakirah bertanwin dan umum, ma’rifah tertentu, misalnya dengan ال.',
  'رَجُلٌ=seorang laki-laki|اِمْرَأَةٌ=seorang wanita|قَلَمٌ=sebuah pena|دَفْتَرٌ=sebuah buku tulis|مِفْتَاحٌ=sebuah kunci|كُرْسِيٌّ=sebuah kursi',
  'هٰذَا قَلَمٌ، القَلَمُ جَدِيدٌ',
  'Ini sebuah pena, pena itu baru.',
  'Menulis القَلَمٌ.',
  'ال dan tanwin tidak berkumpul.',
  'مَا هٰذَا؟=Apa ini?;هٰذَا مِفْتَاحٌ=Ini sebuah kunci.;أَيْنَ الكُرْسِيُّ؟=Di mana kursinya?;الكُرْسِيُّ هُنَا=Kursinya di sini.',
  ['Bentuk ma’rifah ialah ___', 'الدَّفْتَرُ', 'دَفْتَرٌ;دَفْتَرًا', 'Diawali ال.']
);
A1ar(
  40,
  'Keluarga',
  'Tambahkan ي untuk menyatakan milikku.',
  'أَبٌ=ayah|أُمٌّ=ibu|أَخٌ=saudara|أُخْتٌ=saudari|اِبْنٌ=putra|جَدَّةٌ=nenek',
  'هٰذَا أَبِي',
  'Ini ayahku.',
  'Mengatakan أَبٌ أَنَا.',
  'Milik digabung di akhir kata: أُمِّي.',
  'هَلْ لَكَ أَخٌ؟=Kamu punya saudara?;نَعَمْ، لِي أَخٌ=Ya, saya punya.;أَيْنَ أُمُّكَ؟=Di mana ibumu?;أُمِّي فِي البَيْتِ=Ibuku di rumah.',
  ['هٰذِهِ ___', 'أُخْتِي', 'أَبِي;أَخِي', 'هٰذِهِ untuk muannats.']
);
A1ar(
  41,
  'Rumah',
  'Nama bagian rumah.',
  'غُرْفَةٌ=kamar|مَطْبَخٌ=dapur|حَمَّامٌ=kamar mandi|حَدِيقَةٌ=kebun|سَرِيرٌ=ranjang|نَافِذَةٌ=jendela',
  'المَطْبَخُ نَظِيفٌ',
  'Dapurnya bersih.',
  'Mengatakan الغُرْفَةُ وَاسِعٌ.',
  'Khabar mengikuti gender mubtada.',
  'أَيْنَ أَبُوكَ؟=Di mana ayahmu?;هُوَ فِي الحَدِيقَةِ=Dia di kebun.;هَلِ الغُرْفَةُ وَاسِعَةٌ؟=Apakah kamarnya luas?;لَا، هِيَ ضَيِّقَةٌ=Tidak, sempit.',
  ['أَطْبُخُ فِي ___', 'المَطْبَخِ', 'السَّرِيرِ;النَّافِذَةِ', 'Tempat memasak.']
);
A1ar(
  42,
  'Makanan',
  'أُرِيدُ berarti saya ingin, objeknya manshub.',
  'خُبْزٌ=roti|أُرْزٌ=nasi|مَاءٌ=air|حَلِيبٌ=susu|بَيْضٌ=telur|تَمْرٌ=kurma',
  'أُرِيدُ خُبْزًا',
  'Saya mau roti.',
  'Mengatakan أُرِيدُ خُبْزٌ.',
  'Objek tak tentu berakhir fathatain.',
  'مَاذَا تُرِيدُ؟=Kamu mau apa?;أُرِيدُ مَاءً=Saya mau air.;هَلْ تَأْكُلُ التَّمْرَ؟=Kamu makan kurma?;نَعَمْ، آكُلُهُ=Ya, saya memakannya.',
  ['أَشْرَبُ ___', 'الحَلِيبَ', 'الخُبْزَ;البَيْضَ', 'Susu diminum.']
);
A1ar(
  43,
  'Belanja',
  'Tanya harga dengan بِكَمْ.',
  'سُوقٌ=pasar|دُكَّانٌ=toko|ثَمَنٌ=harga|نُقُودٌ=uang|رَخِيصٌ=murah|غَالٍ=mahal',
  'بِكَمْ هٰذَا؟',
  'Berapa harga ini?',
  'Memakai كَمْ tanpa بِ untuk harga.',
  'بِكَمْ berarti dengan berapa.',
  'بِكَمْ هٰذَا القَمِيصُ؟=Berapa harga kemeja ini?;بِعَشَرَةِ رِيَالَاتٍ=Sepuluh riyal.;هٰذَا غَالٍ=Ini mahal.;لَا، هُوَ رَخِيصٌ=Tidak, ini murah.',
  ['أَشْتَرِي مِنَ ___', 'السُّوقِ', 'الثَّمَنِ;النُّقُودِ', 'Tempat membeli.']
);
A1ar(
  44,
  'Waktu',
  'Jam disebut dengan السَّاعَةُ lalu bilangan tingkat.',
  'سَاعَةٌ=jam|دَقِيقَةٌ=menit|صَبَاحٌ=pagi|مَسَاءٌ=sore|لَيْلٌ=malam|يَوْمٌ=hari',
  'السَّاعَةُ الخَامِسَةُ',
  'Pukul lima.',
  'Mengatakan السَّاعَةُ خَمْسَةٌ.',
  'Gunakan bilangan tingkat muannats.',
  'كَمِ السَّاعَةُ؟=Pukul berapa?;السَّاعَةُ الثَّالِثَةُ=Pukul tiga.;مَتَى تَقْرَأُ؟=Kapan kamu membaca?;أَقْرَأُ فِي المَسَاءِ=Saya membaca sore hari.',
  ['السَّاعَةُ ___', 'الرَّابِعَةُ', 'أَرْبَعَةٌ;الرَّابِعُ', 'السَّاعَةُ muannats.']
);
A1ar(
  45,
  'Warna',
  'Warna mengikuti gender: أَحْمَرُ dan حَمْرَاءُ.',
  'أَحْمَرُ=merah|أَزْرَقُ=biru|أَخْضَرُ=hijau|أَصْفَرُ=kuning|أَبْيَضُ=putih|أَسْوَدُ=hitam',
  'القَلَمُ أَزْرَقُ',
  'Pena itu biru.',
  'Mengatakan السَّيَّارَةُ أَحْمَرُ.',
  'Untuk muannats pakai pola fa’laa.',
  'مَا لَوْنُ الحَقِيبَةِ؟=Apa warna tasnya?;هِيَ سَوْدَاءُ=Hitam.;وَمَا لَوْنُ البَابِ؟=Warna pintunya?;هُوَ أَخْضَرُ=Hijau.',
  ['الوَرْدَةُ ___', 'حَمْرَاءُ', 'أَحْمَرُ;أَزْرَقُ', 'الوَرْدَةُ muannats.']
);

// Dalil: matan diambil dari KITAB (nahwu.js), tidak diketik ulang. Angka = indeks topik.
const DALIL_A1 = { ar1: 3, ar7: 0, ar20: 7, ar35: 3, ar2: 2, ar52: 6, ar3: 7, ar4: 4, ar10: 5 };
