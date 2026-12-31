// A2 Inggris: lengkapi 4 pelajaran lama, tambah 11 unit. Id baru selalu di akhir.
D(
  'en2',
  'Waktu lampau yang selesai: verba bentuk kedua.',
  'What did you do yesterday?=Kemarin kamu melakukan apa?;I visited my uncle.=Saya mengunjungi paman.;Did you stay there?=Kamu menginap di sana?;No, I went home.=Tidak, saya pulang.',
  'yesterday=kemarin|last week=minggu lalu|visited=mengunjungi|went=pergi|saw=melihat|bought=membeli'
);
D(
  'en20',
  'be going to untuk rencana, will untuk keputusan spontan.',
  'What are you going to do?=Kamu akan melakukan apa?;I am going to study.=Saya akan belajar.;The phone is ringing.=Teleponnya berbunyi.;I will answer it.=Biar saya angkat.',
  'tomorrow=besok|next week=minggu depan|tonight=nanti malam|plan=rencana|later=nanti|soon=segera'
);
D(
  'en8',
  'Sesudah modal, verba tetap bentuk dasar.',
  'Can you swim?=Kamu bisa berenang?;Yes, I can.=Ya, bisa.;Should I call her?=Perlukah saya meneleponnya?;Yes, you should.=Ya, sebaiknya.',
  'can=bisa|could=dapat (lampau atau sopan)|must=harus|should=sebaiknya|may=boleh|might=mungkin'
);
D(
  'en16',
  'Kata pendek ditambah -er, kata panjang memakai more.',
  'Is the bus faster?=Apakah bus lebih cepat?;No, the train is faster.=Tidak, kereta lebih cepat.;Which one is cheaper?=Mana yang lebih murah?;The bus is cheaper.=Bus lebih murah.',
  'faster=lebih cepat|cheaper=lebih murah|bigger=lebih besar|better=lebih baik|worse=lebih buruk|more expensive=lebih mahal'
);

const A2en = (n, unit, info, kata, ex, arti, salah, tip, dialog, soal) =>
  M_('en', n, 'A2', unit, info, kata, ex, arti, salah, tip, dialog, soal);
A2en(
  54,
  'Sedang di masa lalu',
  'was atau were lalu verba-ing: kegiatan yang sedang berlangsung di masa lalu.',
  'was=sedang (tunggal, lampau)|were=sedang (jamak, lampau)|while=sementara|when=ketika|suddenly=tiba-tiba|waiting=menunggu',
  'I was cooking when she called.',
  'Saya sedang memasak ketika dia menelepon.',
  'Mengatakan “They was playing”.',
  'Kejadian pendek memakai past simple.',
  'What were you doing at eight?=Pukul delapan kamu sedang apa?;I was reading.=Saya sedang membaca.;Was it raining?=Apakah waktu itu hujan?;Yes, it was.=Ya.',
  ['They ___ sleeping.', 'were', 'was;are', 'they memakai were.']
);
A2en(
  55,
  'Nomina terhitung',
  'Nomina terhitung punya jamak, tak terhitung tidak.',
  'apple=apel|sugar=gula|money=uang|chair=kursi|information=informasi|advice=nasihat',
  'I need some advice.',
  'Saya perlu nasihat.',
  'Mengatakan “an advice” atau “informations”.',
  'Untuk satuan pakai a piece of.',
  'Do you have any apples?=Ada apel?;Yes, we have some.=Ya, ada.;Is there any sugar?=Ada gula?;Only a little.=Hanya sedikit.',
  ['Can you give me some ___?', 'information', 'informations;an information', 'Tak terhitung tidak jamak.']
);
A2en(
  56,
  'Penunjuk jumlah',
  'many dan a few untuk terhitung, much dan a little untuk tak terhitung.',
  'many=banyak (terhitung)|much=banyak (tak terhitung)|a few=beberapa|a little=sedikit|a lot of=banyak sekali|enough=cukup',
  'How much water do you drink?',
  'Berapa banyak air yang kamu minum?',
  'Mengatakan “many money”.',
  'a lot of bisa untuk keduanya.',
  'How many students are there?=Ada berapa siswa?;There are a few.=Ada beberapa.;Do we have enough time?=Waktu kita cukup?;Yes, we have a lot of time.=Ya, banyak.',
  ['We have only a ___ milk.', 'little', 'few;many', 'milk tak terhitung.']
);
A2en(
  57,
  'Kekerapan',
  'Kata kekerapan diletakkan sebelum verba utama, sesudah be.',
  'always=selalu|usually=biasanya|often=sering|sometimes=kadang-kadang|rarely=jarang|never=tidak pernah',
  'She is always early.',
  'Dia selalu datang awal.',
  'Mengatakan “I go often”.',
  'never sudah negatif, jangan tambah not.',
  'How often do you exercise?=Seberapa sering kamu berolahraga?;I usually run on Sunday.=Biasanya saya lari hari Minggu.;Are you ever late?=Pernah terlambat?;I am never late.=Tidak pernah.',
  ['He ___ coffee.', 'never drinks', 'drinks never;never drink', 'Sebelum verba, dengan -s.']
);
A2en(
  58,
  'Perintah',
  'Pakai verba dasar; larangan diawali Do not.',
  'open=buka|close=tutup|sit down=duduk|stand up=berdiri|wait=tunggu|be careful=hati-hati',
  'Do not touch that.',
  'Jangan sentuh itu.',
  'Mengatakan “No touch”.',
  'Tambahkan please agar sopan.',
  'Please close the door.=Tolong tutup pintunya.;Sure, no problem.=Baik.;Be careful, the floor is wet.=Hati-hati, lantainya basah.;Thank you for telling me.=Terima kasih sudah memberi tahu.',
  ['___ run in the hall.', 'Do not', 'Not;No', 'Larangan memakai Do not.']
);
A2en(
  59,
  'Arah',
  'Petunjuk arah memakai perintah.',
  'left=kiri|right=kanan|straight=lurus|corner=sudut jalan|traffic light=lampu lalu lintas|across from=di seberang',
  'Turn left at the corner.',
  'Belok kiri di sudut jalan.',
  'Mengatakan “Turn to left”.',
  'Go straight berarti terus lurus.',
  'Excuse me, where is the bank?=Permisi, di mana banknya?;Go straight and turn right.=Lurus lalu belok kanan.;Is it far?=Apakah jauh?;No, it is across from the park.=Tidak, di seberang taman.',
  ['Go ___ for two blocks.', 'straight', 'strait;straightly', 'straight berarti lurus.']
);
A2en(
  60,
  'Transportasi',
  'by untuk jenis kendaraan, on foot untuk jalan kaki.',
  'bus=bus|train=kereta|ticket=tiket|station=stasiun|arrive=tiba|leave=berangkat',
  'I go to work by bus.',
  'Saya berangkat kerja naik bus.',
  'Mengatakan “by foot” atau “by a bus”.',
  'Sesudah by tidak pakai artikel.',
  'What time does the train leave?=Kereta berangkat pukul berapa?;It leaves at nine.=Pukul sembilan.;A ticket to Solo, please.=Satu tiket ke Solo.;Here you are.=Ini tiketnya.',
  ['I walk; I go ___ foot.', 'on', 'by;with', 'Ungkapan tetap on foot.']
);
A2en(
  61,
  'Kesehatan',
  'I have diikuti keluhan; should untuk saran.',
  'headache=sakit kepala|fever=demam|cough=batuk|medicine=obat|doctor=dokter|rest=istirahat',
  'I have a headache.',
  'Saya sakit kepala.',
  'Mengatakan “I am fever”.',
  'Pakai have, bukan am.',
  'What is the matter?=Ada keluhan apa?;I have a fever.=Saya demam.;You should see a doctor.=Sebaiknya ke dokter.;All right, I will.=Baik.',
  ['She ___ a cough.', 'has', 'is;have', 'she memakai has.']
);
A2en(
  62,
  'Cuaca',
  'Cuaca memakai subjek it.',
  'sunny=cerah|rainy=hujan|cloudy=berawan|windy=berangin|hot=panas|cold=dingin',
  'It is raining.',
  'Sedang hujan.',
  'Mengatakan “Is raining”.',
  'Subjek it wajib ada.',
  'What is the weather like?=Bagaimana cuacanya?;It is cloudy.=Berawan.;Will it rain?=Akan hujan?;I think so.=Sepertinya.',
  ['___ is very hot today.', 'It', 'There;Is', 'Cuaca memakai it.']
);
A2en(
  63,
  'Hobi',
  'enjoy diikuti verba-ing.',
  'drawing=menggambar|fishing=memancing|cycling=bersepeda|gardening=berkebun|enjoy=menikmati|free time=waktu luang',
  'I enjoy drawing.',
  'Saya menikmati menggambar.',
  'Mengatakan “I enjoy to draw”.',
  'Sesudah enjoy selalu -ing.',
  'What do you do in your free time?=Apa kegiatanmu saat luang?;I enjoy cycling.=Saya suka bersepeda.;Do you like fishing?=Suka memancing?;Not really.=Tidak begitu.',
  ['We enjoy ___.', 'gardening', 'to garden;garden', 'enjoy diikuti -ing.']
);
A2en(
  64,
  'Pesan singkat',
  'Pesan singkat: salam, isi, penutup.',
  'message=pesan|reply=membalas|meet=bertemu|sorry=maaf|see you=sampai jumpa|running late=agak terlambat',
  'Sorry, I am running late.',
  'Maaf, saya agak terlambat.',
  'Menulis pesan tanpa menyebut waktu atau tempat.',
  'Sebutkan kapan dan di mana.',
  'Can we meet at five?=Bisa bertemu pukul lima?;Sorry, can we meet at six?=Maaf, bisa pukul enam?;OK, see you at the library.=Baik, sampai jumpa di perpustakaan.;See you.=Sampai jumpa.',
  ['Sorry, I am ___ late.', 'running', 'run;ran', 'Sedang berlangsung: -ing.']
);

// A2 Jerman
D(
  'de3',
  'Hanya der yang berubah menjadi den; ein menjadi einen.',
  'Was suchst du?=Kamu mencari apa?;Ich suche den Schlüssel.=Saya mencari kuncinya.;Brauchst du einen Stift?=Kamu perlu pena?;Ja, ich brauche einen Stift.=Ya, saya perlu pena.',
  'den Schlüssel=kunci (objek)|einen Stift=sebuah pena (objek)|suchen=mencari|brauchen=membutuhkan|sehen=melihat|nehmen=mengambil'
);
D(
  'de4',
  'Dativ: der dan das menjadi dem, die menjadi der.',
  'Wem hilfst du?=Kamu membantu siapa?;Ich helfe meiner Mutter.=Saya membantu ibuku.;Gehört das Buch dir?=Apakah buku itu milikmu?;Ja, es gehört mir.=Ya, itu milikku.',
  'mir=kepadaku|dir=kepadamu|ihm=kepadanya (pria)|helfen=membantu|geben=memberi|gehören=milik'
);
D(
  'de8',
  'Verba kedua diletakkan di akhir kalimat.',
  'Kannst du schwimmen?=Kamu bisa berenang?;Ja, ich kann gut schwimmen.=Ya, saya bisa berenang dengan baik.;Musst du heute arbeiten?=Kamu harus bekerja hari ini?;Nein, ich darf zu Hause bleiben.=Tidak, saya boleh di rumah.',
  'können=bisa|müssen=harus|dürfen=boleh|wollen=ingin|sollen=sebaiknya|mögen=menyukai'
);
D(
  'de9',
  'Awalan verba terpisah pindah ke akhir kalimat.',
  'Wann rufst du an?=Kapan kamu menelepon?;Ich rufe am Abend an.=Saya menelepon malam hari.;Kommst du mit?=Kamu ikut?;Ja, ich komme mit.=Ya, saya ikut.',
  'anrufen=menelepon|mitkommen=ikut|einkaufen=berbelanja|fernsehen=menonton televisi|zumachen=menutup|abfahren=berangkat'
);
D(
  'de19',
  'haben atau sein di posisi kedua, partisip di akhir.',
  'Was hast du gestern gemacht?=Kemarin kamu melakukan apa?;Ich habe Deutsch gelernt.=Saya sudah belajar bahasa Jerman.;Bist du nach Hause gegangen?=Kamu sudah pulang?;Ja, ich bin früh gegangen.=Ya, saya pulang awal.',
  'gestern=kemarin|gemacht=dilakukan|gelernt=dipelajari|gegangen=pergi (lampau)|gekauft=dibeli|gesehen=dilihat'
);

const A2de = (n, unit, info, kata, ex, arti, salah, tip, dialog, soal) =>
  M_('de', n, 'A2', unit, info, kata, ex, arti, salah, tip, dialog, soal);
A2de(
  44,
  'Perintah',
  'du: verba tanpa -st. ihr: sama seperti bentuk kini. Sie: verba lalu Sie.',
  'komm=datanglah|warte=tunggulah|lies=bacalah|nimm=ambillah|seid=jadilah (jamak)|bitte=tolong',
  'Warte bitte hier.',
  'Tolong tunggu di sini.',
  'Mengatakan “Du komm!”.',
  'Kata du dihilangkan.',
  'Mach bitte das Fenster zu.=Tolong tutup jendelanya.;Ja, sofort.=Ya, segera.;Nehmen Sie Platz.=Silakan duduk.;Danke schön.=Terima kasih.',
  ['___ bitte den Text.', 'Lies', 'Lest du;Lesen', 'Kepada du: lies.']
);
A2de(
  45,
  'Preposisi',
  'mit, nach, aus, zu, von, bei memakai Dativ; für, ohne, um memakai Akkusativ.',
  'mit=dengan|ohne=tanpa|für=untuk|nach=ke (kota) atau setelah|bei=di tempat|aus=dari',
  'Ich fahre mit dem Bus.',
  'Saya naik bus.',
  'Mengatakan “mit den Bus”.',
  'Hafalkan preposisi per kasus.',
  'Für wen ist das?=Ini untuk siapa?;Das ist für meinen Vater.=Ini untuk ayahku.;Kommst du mit mir?=Kamu ikut denganku?;Nein, ich bleibe bei Anna.=Tidak, saya tetap di tempat Anna.',
  ['Kaffee ___ Zucker, bitte.', 'ohne', 'mit dem;bei', 'Tanpa gula: ohne.']
);
A2de(
  46,
  'Perbandingan',
  'Tambah -er lalu als untuk membandingkan.',
  'größer=lebih besar|kleiner=lebih kecil|schneller=lebih cepat|billiger=lebih murah|besser=lebih baik|als=daripada',
  'Berlin ist größer als Bonn.',
  'Berlin lebih besar daripada Bonn.',
  'Mengatakan “mehr groß”.',
  'Jangan pakai mehr untuk -er.',
  'Ist der Zug schneller?=Apakah kereta lebih cepat?;Ja, schneller als der Bus.=Ya, lebih cepat daripada bus.;Ist er auch billiger?=Lebih murah juga?;Nein, er ist teurer.=Tidak, lebih mahal.',
  ['Tom ist älter ___ ich.', 'als', 'wie;dann', 'Perbandingan memakai als.']
);
A2de(
  47,
  'Paling',
  'am lalu akhiran -sten, atau der, die, das dengan -ste.',
  'am größten=paling besar|am kleinsten=paling kecil|am schnellsten=paling cepat|am besten=paling baik|am liebsten=paling suka|am meisten=paling banyak',
  'Er läuft am schnellsten.',
  'Dia berlari paling cepat.',
  'Mengatakan “am schnellste”.',
  'Sesudah am akhirannya -en.',
  'Was trinkst du am liebsten?=Kamu paling suka minum apa?;Am liebsten trinke ich Tee.=Saya paling suka teh.;Wer singt am besten?=Siapa yang menyanyi paling baik?;Maria singt am besten.=Maria paling baik.',
  ['Das ist der ___ Berg.', 'höchste', 'hohe;am höchsten', 'Sesudah artikel: -ste.']
);
A2de(
  48,
  'Kata ganti',
  'Akkusativ: mich, dich, ihn, sie, es, uns, euch.',
  'mich=aku (objek)|dich=kamu (objek)|ihn=dia pria (objek)|uns=kami (objek)|euch=kalian (objek)|ihnen=kepada mereka',
  'Ich sehe ihn.',
  'Saya melihatnya.',
  'Mengatakan “Ich sehe er”.',
  'Objek der berganti menjadi ihn.',
  'Liebst du mich?=Kamu sayang padaku?;Ja, ich liebe dich.=Ya, saya sayang padamu.;Kennst du Paul?=Kamu kenal Paul?;Ja, ich kenne ihn.=Ya, saya mengenalnya.',
  ['Der Film ist gut. Ich mag ___.', 'ihn', 'er;ihm', 'Film bergender der.']
);
A2de(
  49,
  'Arah',
  'Petunjuk arah dengan bentuk Sie.',
  'links=kiri|rechts=kanan|geradeaus=lurus|die Ecke=sudut|die Ampel=lampu lalu lintas|gegenüber=di seberang',
  'Gehen Sie geradeaus.',
  'Jalan lurus.',
  'Tertukar antara links dan rechts.',
  'an der Ampel berarti di lampu lalu lintas.',
  'Wo ist der Bahnhof?=Di mana stasiunnya?;Gehen Sie links.=Belok kiri.;Ist es weit?=Apakah jauh?;Nein, nur fünf Minuten.=Tidak, hanya lima menit.',
  ['Gehen Sie an der Ampel ___.', 'rechts', 'recht;richtig', 'rechts berarti kanan.']
);
A2de(
  50,
  'Transportasi',
  'Kendaraan memakai mit dan Dativ.',
  'der Zug=kereta|die Fahrkarte=tiket|der Bahnsteig=peron|umsteigen=pindah kendaraan|die Verspätung=keterlambatan|zu Fuß=jalan kaki',
  'Der Zug hat Verspätung.',
  'Keretanya terlambat.',
  'Mengatakan “mit Fuß”.',
  'Jalan kaki: zu Fuß.',
  'Wann fährt der Zug ab?=Kapan keretanya berangkat?;Um zehn Uhr.=Pukul sepuluh.;Muss ich umsteigen?=Apakah saya harus pindah kereta?;Ja, in Köln.=Ya, di Köln.',
  ['Ich gehe zu ___.', 'Fuß', 'Füße;Fuss gehen', 'Ungkapan tetap zu Fuß.']
);
A2de(
  51,
  'Kesehatan',
  'Keluhan: Ich habe ... atau ... tut weh.',
  'der Kopf=kepala|der Bauch=perut|das Fieber=demam|der Husten=batuk|der Arzt=dokter|wehtun=terasa sakit',
  'Mein Kopf tut weh.',
  'Kepalaku sakit.',
  'Mengatakan “Ich bin Fieber”.',
  'Demam memakai haben.',
  'Was fehlt Ihnen?=Apa keluhan Anda?;Ich habe Fieber.=Saya demam.;Bleiben Sie im Bett.=Tetaplah di tempat tidur.;Gut, mache ich.=Baik.',
  ['Die Füße ___ weh.', 'tun', 'tut;tue', 'Subjek jamak: tun.']
);
A2de(
  52,
  'Cuaca',
  'Cuaca memakai es.',
  'sonnig=cerah|der Regen=hujan|der Wind=angin|warm=hangat|kalt=dingin|schneien=turun salju',
  'Es regnet heute.',
  'Hari ini hujan.',
  'Menghilangkan es.',
  'Es wajib ada.',
  'Wie ist das Wetter?=Bagaimana cuacanya?;Es ist kalt.=Dingin.;Schneit es?=Apakah turun salju?;Nein, es regnet.=Tidak, hujan.',
  ['___ ist sehr warm.', 'Es', 'Er;Das Wetter es', 'Cuaca memakai es.']
);
A2de(
  53,
  'Janji temu',
  'Sepakati hari dengan am dan jam dengan um.',
  'der Termin=janji temu|treffen=bertemu|verschieben=menunda|absagen=membatalkan|frei=luang|passen=cocok',
  'Passt dir Freitag?',
  'Apakah Jumat cocok bagimu?',
  'Mengatakan “im Freitag”.',
  'Hari memakai am.',
  'Hast du am Montag Zeit?=Hari Senin ada waktu?;Nein, da arbeite ich.=Tidak, saya bekerja.;Und am Dienstag?=Kalau Selasa?;Ja, das passt gut.=Ya, cocok.',
  ['Wir treffen uns ___ drei Uhr.', 'um', 'am;im', 'Jam memakai um.']
);

// A2 Arab
D(
  'ar2',
  'Jumlah fi’liyyah diawali fi’il, lalu fa’il yang marfu’.',
  'مَنْ جَاءَ؟=Siapa yang datang?;جَاءَ الأُسْتَاذُ=Pak guru datang.;مَاذَا فَعَلَ الوَلَدُ؟=Apa yang dilakukan anak itu?;نَامَ الوَلَدُ=Anak itu tidur.',
  'جَاءَ=datang|ذَهَبَ=pergi|جَلَسَ=duduk|قَامَ=berdiri|نَامَ=tidur|رَجَعَ=pulang'
);
D(
  'ar9',
  'Mutsanna: -ani. Jamak mudzakkar salim: -una.',
  'كَمْ مُعَلِّمًا هُنَا؟=Ada berapa guru di sini?;هُنَا مُعَلِّمَانِ=Ada dua guru.;هَلْ هُمْ مُسْلِمُونَ؟=Apakah mereka muslim?;نَعَمْ، هُمْ مُسْلِمُونَ=Ya, mereka muslim.',
  'كِتَابَانِ=dua buku|طَالِبَانِ=dua siswa|مُعَلِّمُونَ=guru-guru (lk)|مُعَلِّمَاتٌ=guru-guru (pr)|مُسْلِمُونَ=kaum muslim|طَالِبَاتٌ=siswi-siswi'
);
D(
  'ar23',
  'Kata sesudah huruf ‘athaf mengikuti i’rab kata sebelumnya.',
  'مَنْ فِي الفَصْلِ؟=Siapa di kelas?;زَيْدٌ وَعَمْرٌو=Zaid dan Amr.;أَشَايًا تُرِيدُ أَمْ قَهْوَةً؟=Kamu mau teh atau kopi?;أُرِيدُ قَهْوَةً=Saya mau kopi.',
  'وَ=dan|فَ=lalu|ثُمَّ=kemudian|أَوْ=atau|أَمْ=ataukah|لٰكِنْ=tetapi'
);

const A2ar = (n, unit, info, kata, ex, arti, salah, tip, dialog, soal) =>
  M_('ar', n, 'A2', unit, info, kata, ex, arti, salah, tip, dialog, soal);
A2ar(
  46,
  'Verba lampau',
  'Fi’il madhi berubah akhirannya sesuai pelaku: كَتَبَ، كَتَبَتْ، كَتَبْتُ.',
  'كَتَبَ=dia menulis|قَرَأَ=dia membaca|أَكَلَ=dia makan|شَرِبَ=dia minum|فَتَحَ=dia membuka|سَمِعَ=dia mendengar',
  'كَتَبْتُ الدَّرْسَ',
  'Saya telah menulis pelajaran.',
  'Mengatakan هِيَ كَتَبَ.',
  'Untuk perempuan tambahkan تْ.',
  'مَاذَا قَرَأْتَ؟=Apa yang kamu baca?;قَرَأْتُ كِتَابًا=Saya membaca buku.;هَلْ أَكَلْتَ؟=Sudah makan?;نَعَمْ، أَكَلْتُ=Ya, sudah.',
  ['فَاطِمَةُ ___ البَابَ', 'فَتَحَتْ', 'فَتَحَ;فَتَحْتُ', 'Pelakunya perempuan.']
);
A2ar(
  47,
  'Verba kini',
  'Fi’il mudhari’ diawali أ، ن، ي، atau ت.',
  'يَكْتُبُ=dia (lk) menulis|تَكْتُبُ=dia (pr) menulis|أَكْتُبُ=saya menulis|نَكْتُبُ=kami menulis|يَذْهَبُ=dia pergi|يَعْمَلُ=dia bekerja',
  'أَنَا أَدْرُسُ العَرَبِيَّةَ',
  'Saya belajar bahasa Arab.',
  'Mengatakan أَنَا يَدْرُسُ.',
  'Awalan أ untuk saya.',
  'أَيْنَ تَعْمَلُ؟=Kamu bekerja di mana?;أَعْمَلُ فِي المَدْرَسَةِ=Saya bekerja di sekolah.;مَاذَا يَفْعَلُ أَخُوكَ؟=Apa yang dilakukan saudaramu?;يَقْرَأُ الجَرِيدَةَ=Dia membaca koran.',
  ['نَحْنُ ___ إِلَى المَسْجِدِ', 'نَذْهَبُ', 'يَذْهَبُ;أَذْهَبُ', 'Awalan ن untuk kami.']
);
A2ar(
  48,
  'Perintah',
  'Fi’il amr ditujukan kepada lawan bicara.',
  'اُكْتُبْ=tulislah|اِقْرَأْ=bacalah|اِجْلِسْ=duduklah|اِفْتَحْ=bukalah|اِسْمَعْ=dengarlah|قُمْ=berdirilah',
  'اِفْتَحِ الكِتَابَ',
  'Bukalah buku.',
  'Memakai اُكْتُبْ kepada perempuan.',
  'Untuk perempuan tambah ي: اُكْتُبِي.',
  'اِجْلِسْ هُنَا=Duduklah di sini.;شُكْرًا=Terima kasih.;اِقْرَأِ الدَّرْسَ=Bacalah pelajaran.;حَاضِرٌ=Baik.',
  ['يَا مَرْيَمُ، ___', 'اِجْلِسِي', 'اِجْلِسْ;اِجْلِسُوا', 'Ditujukan kepada perempuan.']
);
A2ar(
  49,
  'Jamak tak beraturan',
  'Jamak taksir mengubah bentuk kata dan dihafal per kata.',
  'كُتُبٌ=buku-buku|أَقْلَامٌ=pena-pena|بُيُوتٌ=rumah-rumah|أَبْوَابٌ=pintu-pintu|رِجَالٌ=para lelaki|أَوْلَادٌ=anak-anak',
  'هٰذِهِ كُتُبٌ',
  'Ini buku-buku.',
  'Mengatakan كِتَابُونَ.',
  'Jamak benda tak berakal diperlakukan muannats tunggal.',
  'أَيْنَ الأَقْلَامُ؟=Di mana pena-penanya?;هِيَ فِي الحَقِيبَةِ=Ada di tas.;هَلِ البُيُوتُ كَبِيرَةٌ؟=Apakah rumah-rumahnya besar?;لَا، هِيَ صَغِيرَةٌ=Tidak, kecil.',
  ['جَمْعُ بَابٍ ___', 'أَبْوَابٌ', 'بَابُونَ;بَابَاتٌ', 'Pola af’aal.']
);
A2ar(
  50,
  'Bilangan',
  'Bilangan 3 sampai 10 berlawanan gender dengan bendanya; bendanya jamak dan majrur.',
  'ثَلَاثَةٌ=tiga|أَرْبَعَةٌ=empat|خَمْسَةٌ=lima|سِتَّةٌ=enam|سَبْعَةٌ=tujuh|عَشَرَةٌ=sepuluh',
  'عِنْدِي ثَلَاثَةُ كُتُبٍ',
  'Saya punya tiga buku.',
  'Mengatakan ثَلَاثُ كُتُبٍ.',
  'Lihat gender bentuk tunggalnya.',
  'كَمْ أَخًا لَكَ؟=Kamu punya berapa saudara?;لِي ثَلَاثَةُ إِخْوَةٍ=Saya punya tiga saudara.;وَكَمْ أُخْتًا؟=Berapa saudari?;لِي خَمْسُ أَخَوَاتٍ=Saya punya lima saudari.',
  ['___ طَالِبَاتٍ', 'أَرْبَعُ', 'أَرْبَعَةُ;أَرْبَعُونَ', 'Tunggalnya muannats.']
);
A2ar(
  51,
  'Negasi',
  'مَا untuk lampau, لَا untuk kini, لَنْ untuk akan datang, لَيْسَ untuk kalimat nominal.',
  'لَا=tidak|مَا=tidak (lampau)|لَمْ=belum atau tidak|لَنْ=tidak akan|لَيْسَ=bukan|أَبَدًا=sama sekali',
  'لَا أَشْرَبُ القَهْوَةَ',
  'Saya tidak minum kopi.',
  'Mengatakan لَمْ ذَهَبَ.',
  'Sesudah لَمْ pakai mudhari’ majzum.',
  'هَلْ ذَهَبْتَ؟=Apakah kamu pergi?;لَا، مَا ذَهَبْتُ=Tidak, saya tidak pergi.;هَلْ أَنْتَ مَرِيضٌ؟=Kamu sakit?;لَا، لَسْتُ مَرِيضًا=Tidak, saya tidak sakit.',
  ['لَمْ ___ الوَلَدُ', 'يَنَمْ', 'نَامَ;يَنَامُ', 'Majzum sesudah لَمْ.']
);
A2ar(
  52,
  'Objek',
  'Maf’ul bih dikenai pekerjaan dan manshub.',
  'تُفَّاحَةً=sebuah apel|رِسَالَةً=sepucuk surat|قَهْوَةً=kopi|دَرْسًا=pelajaran|يَشْتَرِي=dia membeli|يَغْسِلُ=dia mencuci',
  'أَكَلَ زَيْدٌ تُفَّاحَةً',
  'Zaid makan apel.',
  'Membaca تُفَّاحَةٌ.',
  'Objek berharakat fathah.',
  'مَاذَا تَكْتُبُ؟=Kamu menulis apa?;أَكْتُبُ رِسَالَةً=Saya menulis surat.;مَاذَا يَشْتَرِي أَبُوكَ؟=Ayahmu membeli apa?;يَشْتَرِي خُبْزًا=Dia membeli roti.',
  ['يَغْسِلُ الوَلَدُ ___', 'القَمِيصَ', 'القَمِيصُ;القَمِيصِ', 'Objek manshub.']
);
A2ar(
  53,
  'Keseharian',
  'Kegiatan harian memakai fi’il mudhari’.',
  'أَسْتَيْقِظُ=saya bangun|أُصَلِّي=saya salat|أَغْتَسِلُ=saya mandi|أُفْطِرُ=saya sarapan|أَدْرُسُ=saya belajar|أَنَامُ=saya tidur',
  'أَسْتَيْقِظُ مُبَكِّرًا',
  'Saya bangun pagi-pagi.',
  'Lupa awalan أ untuk diri sendiri.',
  'ثُمَّ menyambung urutan kegiatan.',
  'مَتَى تَسْتَيْقِظُ؟=Kapan kamu bangun?;أَسْتَيْقِظُ فِي الفَجْرِ=Saya bangun waktu fajar.;ثُمَّ مَاذَا؟=Lalu apa?;ثُمَّ أُصَلِّي=Lalu saya salat.',
  ['أُفْطِرُ فِي ___', 'الصَّبَاحِ', 'اللَّيْلِ;المَسَاءِ', 'Sarapan di pagi hari.']
);
A2ar(
  54,
  'Arah',
  'Petunjuk arah memakai fi’il amr.',
  'يَمِينٌ=kanan|يَسَارٌ=kiri|أَمَامَكَ=di depanmu|قَرِيبٌ=dekat|بَعِيدٌ=jauh|شَارِعٌ=jalan',
  'اِذْهَبْ إِلَى اليَمِينِ',
  'Pergilah ke kanan.',
  'Tertukar يَمِينٌ dan يَسَارٌ.',
  'عَلَى اليَسَارِ berarti di sebelah kiri.',
  'أَيْنَ المُسْتَشْفَى؟=Di mana rumah sakitnya?;هُوَ عَلَى اليَسَارِ=Di sebelah kiri.;هَلْ هُوَ بَعِيدٌ؟=Apakah jauh?;لَا، هُوَ قَرِيبٌ=Tidak, dekat.',
  ['ضِدُّ قَرِيبٍ ___', 'بَعِيدٌ', 'يَمِينٌ;شَارِعٌ', 'Lawan dekat ialah jauh.']
);
A2ar(
  55,
  'Perjalanan',
  'Kendaraan disebut dengan بِ.',
  'سَفَرٌ=perjalanan|مَطَارٌ=bandara|طَائِرَةٌ=pesawat|قِطَارٌ=kereta|تَذْكِرَةٌ=tiket|فُنْدُقٌ=hotel',
  'أُسَافِرُ بِالقِطَارِ',
  'Saya bepergian naik kereta.',
  'Mengatakan فِي القِطَارِ untuk arti naik.',
  'بِ menyatakan alat.',
  'إِلَى أَيْنَ تُسَافِرُ؟=Kamu bepergian ke mana?;أُسَافِرُ إِلَى جَاكَرْتَا=Saya ke Jakarta.;بِمَ تُسَافِرُ؟=Naik apa?;بِالطَّائِرَةِ=Naik pesawat.',
  ['الطَّائِرَةُ فِي ___', 'المَطَارِ', 'الفُنْدُقِ;التَّذْكِرَةِ', 'Pesawat ada di bandara.']
);
A2ar(
  56,
  'Kesehatan',
  'Keluhan: أَشْعُرُ بِ atau عِنْدِي.',
  'مَرِيضٌ=sakit|طَبِيبٌ=dokter|دَوَاءٌ=obat|صُدَاعٌ=sakit kepala|حُمَّى=demam|سُعَالٌ=batuk',
  'عِنْدِي صُدَاعٌ',
  'Saya sakit kepala.',
  'Mengatakan أَنَا صُدَاعٌ.',
  'Pakai عِنْدِي untuk keluhan.',
  'مَاذَا بِكَ؟=Kamu kenapa?;أَشْعُرُ بِالحُمَّى=Saya merasa demam.;خُذْ هٰذَا الدَّوَاءَ=Minumlah obat ini.;شُكْرًا يَا دُكْتُورُ=Terima kasih, Dok.',
  ['يَعْمَلُ ___ فِي المُسْتَشْفَى', 'الطَّبِيبُ', 'الدَّوَاءُ;السُّعَالُ', 'Orang yang bekerja.']
);
A2ar(
  57,
  'Cuaca',
  'Cuaca memakai kalimat nominal dengan الجَوُّ.',
  'الجَوُّ=cuaca|حَارٌّ=panas|بَارِدٌ=dingin|مُمْطِرٌ=hujan|غَائِمٌ=berawan|رِيحٌ=angin',
  'الجَوُّ حَارٌّ اليَوْمَ',
  'Cuaca panas hari ini.',
  'Mengatakan الجَوُّ حَارَّةٌ.',
  'الجَوُّ mudzakkar.',
  'كَيْفَ الجَوُّ؟=Bagaimana cuacanya?;الجَوُّ مُمْطِرٌ=Hujan.;هَلْ هُوَ بَارِدٌ؟=Apakah dingin?;نَعَمْ، قَلِيلًا=Ya, sedikit.',
  ['الثَّلْجُ ___', 'بَارِدٌ', 'حَارٌّ;غَائِمٌ', 'Salju dingin.']
);
