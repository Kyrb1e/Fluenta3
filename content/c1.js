// C1 Inggris: lengkapi 3 pelajaran lama, tambah 12 unit.
D(
  'en22',
  'Pengandaian lampau dengan akibat masa kini: had + V3, would + verba.',
  'If you had slept, would you be tired?=Kalau tadi tidur, apa kamu lelah?;No, I would feel fine now.=Tidak, saya akan segar sekarang.;Why are you still here?=Kenapa masih di sini?;If I were organised, I would have left.=Kalau saya teratur, saya sudah pergi.',
  'mixed=campuran|consequence=akibat|past cause=sebab lampau|present result=akibat kini|hypothetical=pengandaian|had it not been=andai bukan karena'
);
D(
  'en5',
  'Sesudah keterangan negatif di depan, kata bantu mendahului subjek.',
  'Have you seen this before?=Pernah melihat ini?;Never have I seen such a thing.=Belum pernah saya melihat yang begini.;When did it start?=Kapan mulai?;No sooner had we sat than it began.=Baru saja kami duduk, sudah mulai.',
  'never=belum pernah|rarely=jarang sekali|seldom=jarang|no sooner=baru saja|not only=tidak hanya|under no circumstances=dalam keadaan apa pun tidak'
);
D(
  'en12',
  'so, neither, do, one menggantikan kata yang sudah disebut.',
  'I love this song.=Saya suka lagu ini.;So do I.=Saya juga.;Is it going to rain?=Akan hujan?;I hope not.=Semoga tidak.',
  'so do I=saya juga|neither do I=saya juga tidak|I hope so=semoga begitu|I hope not=semoga tidak|the one=yang itu|do so=melakukannya'
);

const C1 = (n, unit, info, kata, ex, arti, salah, tip, dialog, soal) =>
  M_('en', n, 'C1', unit, info, kata, ex, arti, salah, tip, dialog, soal);
C1(
  88,
  'Pelesapan',
  'Kata yang sudah jelas dari konteks boleh dihilangkan.',
  'omit=menghilangkan|redundant=berlebihan|context=konteks|implied=tersirat|clause=klausa|concise=ringkas',
  'She can play, but he can’t.',
  'Dia bisa bermain, tetapi pria itu tidak.',
  'Menghilangkan kata bantu yang masih diperlukan.',
  'Sisakan kata bantunya.',
  'Did you call him?=Sudah meneleponnya?;I meant to.=Niatnya begitu.;Coming tonight?=Datang nanti malam?;Might do.=Mungkin.',
  ['I didn’t go, though I wanted ___.', 'to', 'it;so to', 'to mewakili “to go”.']
);
C1(
  89,
  'Klausa partisip',
  'Partisip memadatkan klausa bila subjeknya sama.',
  'having finished=setelah selesai|given=mengingat|facing=menghadapi|based on=berdasarkan|following=menyusul|regarding=mengenai',
  'Having finished, she left.',
  'Setelah selesai, dia pergi.',
  'Subjek menggantung: “Walking home, the rain fell”.',
  'Subjek partisip harus sama dengan subjek utama.',
  'How did you find out?=Bagaimana kamu tahu?;Checking the log, I saw the error.=Saat memeriksa log, saya melihat galatnya.;And then?=Lalu?;Having fixed it, I reran the test.=Setelah memperbaiki, saya uji lagi.',
  ['___ by the news, he sat down.', 'Shocked', 'Shocking;Shock', 'Makna pasif memakai V3.']
);
C1(
  90,
  'Pembendaan',
  'Verba atau sifat diubah menjadi nomina agar ragam tulis lebih padat.',
  'decision=keputusan|growth=pertumbuhan|analysis=analisis|failure=kegagalan|improvement=peningkatan|availability=ketersediaan',
  'The decision caused delay.',
  'Keputusan itu menyebabkan penundaan.',
  'Membendakan semua hal sampai kaku.',
  'Gunakan seperlunya.',
  'Why was it late?=Kenapa terlambat?;The failure of the pump delayed us.=Rusaknya pompa menunda kami.;Any progress?=Ada kemajuan?;There has been a marked improvement.=Ada peningkatan nyata.',
  ['The rapid ___ of the city surprised us.', 'growth', 'grow;grown', 'Perlu nomina.']
);
C1(
  91,
  'Kolokasi',
  'Pasangan kata yang lazim dipakai bersama.',
  'make a decision=memutuskan|do research=meneliti|heavy rain=hujan lebat|strong evidence=bukti kuat|raise a question=mengajukan pertanyaan|take responsibility=bertanggung jawab',
  'We did extensive research.',
  'Kami meneliti secara luas.',
  'Mengatakan “make research”.',
  'Hafalkan pasangannya, bukan kata tunggal.',
  'Is the proof convincing?=Buktinya meyakinkan?;There is strong evidence.=Ada bukti kuat.;Who will take responsibility?=Siapa bertanggung jawab?;I will.=Saya.',
  ['They ___ a serious mistake.', 'made', 'did;took', 'make a mistake.']
);
C1(
  92,
  'Idiom',
  'Makna idiom tidak bisa ditebak per kata.',
  'break the ice=mencairkan suasana|on the fence=masih ragu|a piece of cake=sangat mudah|hit the books=belajar keras|under the weather=kurang sehat|call it a day=menyudahi kerja',
  'Let’s call it a day.',
  'Kita sudahi hari ini.',
  'Mengubah kata dalam idiom.',
  'Pakai secukupnya, hindari di esai resmi.',
  'How was the test?=Ujiannya bagaimana?;A piece of cake.=Gampang sekali.;Are you joining?=Kamu ikut?;I am still on the fence.=Masih ragu.',
  ['I feel a bit under the ___.', 'weather', 'climate;cloud', 'Ungkapan tetap.']
);
C1(
  93,
  'Penanda wacana',
  'Penanda menunjukkan arah argumen.',
  'moreover=lebih lagi|nevertheless=meskipun demikian|consequently=akibatnya|namely=yakni|conversely=sebaliknya|that said=walau begitu',
  'The cost is high; nevertheless, it works.',
  'Biayanya tinggi, meski demikian berhasil.',
  'Memakai on the other hand tanpa pertentangan.',
  'Satu penanda per gagasan cukup.',
  'So you oppose it?=Jadi kamu menolak?;Not entirely, but I have doubts.=Tidak sepenuhnya, tetapi saya ragu.;Such as?=Misalnya?;Two things, namely cost and time.=Dua hal, yakni biaya dan waktu.',
  ['Sales fell; ___, staff were cut.', 'consequently', 'namely;conversely', 'Menyatakan akibat.']
);
C1(
  94,
  'Presentasi',
  'Beri peta: pembuka, pokok, ringkasan.',
  'outline=garis besar|overview=gambaran umum|move on to=beralih ke|highlight=menyoroti|to sum up=ringkasnya|audience=pendengar',
  'Let me move on to the results.',
  'Saya beralih ke hasil.',
  'Membaca slide kata per kata.',
  'Katakan ke mana Anda akan pergi.',
  'Could you clarify that graph?=Bisa jelaskan grafiknya?;Certainly, it shows yearly demand.=Tentu, permintaan tahunan.;Any final remarks?=Ada penutup?;To sum up, demand is rising.=Ringkasnya, permintaan naik.',
  ['I’d like to ___ three key points.', 'highlight', 'highlight about;tell', 'Tanpa preposisi.']
);
C1(
  95,
  'Negosiasi',
  'Tawarkan syarat dengan if dan as long as.',
  'offer=tawaran|compromise=jalan tengah|terms=syarat|concede=mengalah|provided that=asalkan|deal=kesepakatan',
  'We could agree, provided that you pay early.',
  'Kami setuju asalkan Anda membayar awal.',
  'Menolak tanpa menawarkan pilihan lain.',
  'Ubah “no” menjadi “if”.',
  'Can you lower the price?=Bisa turunkan harga?;If you order more, we could.=Kalau pesan lebih banyak, bisa.;Would ten percent work?=Sepuluh persen cocok?;Then we have a deal.=Sepakat.',
  ['We’ll accept, as ___ as delivery is free.', 'long', 'far;much', 'as long as berarti asalkan.']
);
C1(
  96,
  'Esai argumen',
  'Tesis, alasan berbukti, sanggahan, simpulan.',
  'thesis=tesis|support=mendukung|counterargument=argumen tandingan|rebuttal=sanggahan|coherent=runtut|conclude=menyimpulkan',
  'This essay argues that access matters.',
  'Esai ini berpendapat bahwa akses penting.',
  'Memunculkan gagasan baru di simpulan.',
  'Satu paragraf satu gagasan.',
  'Is my thesis clear?=Tesisku jelas?;Narrow it to one claim.=Persempit jadi satu klaim.;Do I need the other side?=Perlu pihak lawan?;Yes, then rebut it.=Ya, lalu sanggah.',
  ['Critics argue otherwise; ___, the data disagree.', 'however', 'because;so', 'Menyanggah.']
);
C1(
  97,
  'Menulis laporan',
  'Laporan: tujuan, metode, temuan, rekomendasi.',
  'findings=temuan|method=metode|recommendation=rekomendasi|summary=ringkasan|survey=survei|indicate=menunjukkan',
  'The findings indicate a clear trend.',
  'Temuan menunjukkan tren jelas.',
  'Menulis opini sebagai temuan.',
  'Pisahkan temuan dari rekomendasi.',
  'What did the survey show?=Apa hasil surveinya?;Most users prefer mobile.=Mayoritas memilih ponsel.;What do you recommend?=Apa saranmu?;It is recommended that we redesign it.=Disarankan didesain ulang.',
  ['It is recommended that he ___ early.', 'arrive', 'arrives;arrived', 'Subjungtif sesudah recommend.']
);
C1(
  98,
  'Menyimak kuliah',
  'Tangkap isyarat: the key point, in other words.',
  'key point=pokok utama|in other words=dengan kata lain|digression=penyimpangan topik|note=catatan|define=mendefinisikan|recap=mengulas',
  'In other words, mass is conserved.',
  'Dengan kata lain, massa kekal.',
  'Mencatat semua kata.',
  'Catat pokok dan contoh saja.',
  'Did you get the key point?=Tangkap pokoknya?;Yes, energy is conserved.=Ya, energi kekal.;And the story about Newton?=Cerita Newton tadi?;Just a digression.=Hanya selingan.',
  ['To ___, we covered two laws.', 'recap', 'recapitulation;recapping', 'to + verba dasar.']
);
C1(
  99,
  'Membaca kritis',
  'Tanyakan klaim, bukti, asumsi, dan bias.',
  'claim=klaim|assumption=asumsi|valid=sahih|sample=sampel|correlation=korelasi|causation=sebab-akibat',
  'Correlation is not causation.',
  'Korelasi bukan sebab-akibat.',
  'Menerima angka tanpa melihat sampel.',
  'Cari asumsi yang tidak diucapkan.',
  'Is the study convincing?=Studinya meyakinkan?;The sample is rather small.=Sampelnya agak kecil.;So it is wrong?=Jadi salah?;Not necessarily, just unproven.=Belum tentu, hanya belum terbukti.',
  ['The argument rests on a false ___.', 'assumption', 'assume;assuming', 'Perlu nomina.']
);

// C1 Jerman
D(
  'de6',
  'Konjunktiv I melaporkan ucapan tanpa menjaminnya benar.',
  'Was sagt der Minister?=Apa kata menteri?;Er sagt, die Lage sei stabil.=Katanya keadaan stabil.;Und die Kosten?=Biayanya?;Man habe sie geprüft.=Katanya sudah diperiksa.',
  'sei=katanya adalah|habe=katanya punya|werde=katanya akan|könne=katanya bisa|angeblich=konon|berichten=melaporkan'
);
D(
  'de22',
  'Partisip diletakkan sebelum nomina dan mendapat akhiran adjektiva.',
  'Wer ist der wartende Mann?=Siapa pria yang menunggu itu?;Ein neu angestellter Kollege.=Rekan yang baru diterima.;Welche Daten meinst du?=Data yang mana?;Die gestern geprüften Daten.=Data yang diperiksa kemarin.',
  'wartend=yang menunggu|steigend=yang naik|geprüft=yang sudah diperiksa|angestellt=yang dipekerjakan|folgend=berikut|bestehend=yang ada'
);
D(
  'de23',
  'Konektor berpasangan menghubungkan dua unsur sejajar.',
  'Kommst du oder Anna?=Kamu atau Anna yang datang?;Sowohl ich als auch Anna.=Baik saya maupun Anna.;Ist er reich?=Apakah dia kaya?;Er ist weder reich noch arm.=Tidak kaya, tidak miskin.',
  'sowohl ... als auch=baik ... maupun|weder ... noch=tidak ... juga tidak|entweder ... oder=atau ... atau|nicht nur ... sondern auch=bukan hanya ... tetapi juga|je ... desto=makin ... makin|einerseits ... andererseits=di satu sisi ... di sisi lain'
);

const C1de = (n, unit, info, kata, ex, arti, salah, tip, dialog, soal) =>
  M_('de', n, 'C1', unit, info, kata, ex, arti, salah, tip, dialog, soal);
C1de(
  78,
  'Pengganti pasif',
  'sich lassen, sein + zu, dan akhiran -bar menggantikan pasif.',
  'lösbar=dapat diselesaikan|machbar=dapat dilakukan|lesbar=terbaca|sich lassen=dapat di-|ist zu prüfen=harus diperiksa|erhältlich=tersedia',
  'Das Problem lässt sich lösen.',
  'Masalah itu dapat diselesaikan.',
  'Menambah werden sesudah sich lassen.',
  'sein + zu berarti harus atau dapat.',
  'Ist das machbar?=Bisa dikerjakan?;Ja, es lässt sich machen.=Ya, bisa.;Was ist noch zu tun?=Apa lagi?;Der Text ist zu prüfen.=Teksnya harus diperiksa.',
  ['Die Schrift ist kaum ___.', 'lesbar', 'lesen;gelesen werden', '-bar berarti dapat.']
);
C1de(
  79,
  'Modal dugaan',
  'müssen, dürfte, könnte, sollen, wollen menyatakan dugaan atau kabar.',
  'dürfte=agaknya|mag=boleh jadi|soll=konon|will=mengaku|muss wohl=tentu|kann nicht=mustahil',
  'Er soll sehr reich sein.',
  'Konon dia sangat kaya.',
  'Mengartikan soll selalu sebagai harus.',
  'er will ... haben berarti dia mengaku.',
  'Wo ist sie?=Di mana dia?;Sie dürfte im Büro sein.=Agaknya di kantor.;Hat er das gesehen?=Dia melihatnya?;Er will alles gesehen haben.=Dia mengaku melihat semuanya.',
  ['Das Licht brennt, er ___ da sein.', 'muss', 'darf;will', 'Dugaan kuat.']
);
C1de(
  80,
  'Kolokasi',
  'Nomina berpasangan tetap dengan verba.',
  'eine Entscheidung treffen=mengambil keputusan|Kritik üben=mengkritik|eine Frage stellen=bertanya|Verantwortung tragen=memikul tanggung jawab|Rücksicht nehmen=bertenggang rasa|Maßnahmen ergreifen=mengambil tindakan',
  'Wir treffen eine Entscheidung.',
  'Kami mengambil keputusan.',
  'Mengatakan “eine Entscheidung machen”.',
  'Hafalkan nomina bersama verbanya.',
  'Darf ich eine Frage stellen?=Boleh bertanya?;Natürlich, gern.=Tentu.;Wer trägt die Verantwortung?=Siapa yang bertanggung jawab?;Die Leitung trägt sie.=Pimpinan.',
  ['Die Stadt ___ Maßnahmen.', 'ergreift', 'macht;nimmt', 'Pasangan tetap.']
);
C1de(
  81,
  'Idiom',
  'Makna idiom bersifat kiasan.',
  'Daumen drücken=mendoakan berhasil|ins Schwarze treffen=tepat sasaran|die Nase voll haben=muak|um den heißen Brei reden=berbelit-belit|Schwein haben=beruntung|blau machen=membolos',
  'Ich drücke dir die Daumen.',
  'Semoga kamu berhasil.',
  'Menerjemahkan harfiah.',
  'Hindari di tulisan resmi.',
  'Morgen ist meine Prüfung.=Besok saya ujian.;Ich drücke die Daumen!=Semoga sukses!;Er redet nur drumherum.=Dia hanya berputar-putar.;Ja, um den heißen Brei.=Ya, berbelit-belit.',
  ['Du hast aber ___ gehabt!', 'Schwein', 'Hund;Katze', 'Schwein haben: beruntung.']
);
C1de(
  82,
  'Keterpaduan',
  'Kata rujukan dan penghubung mengikat teks.',
  'außerdem=selain itu|jedoch=namun|folglich=akibatnya|dabei=dalam hal itu|demnach=dengan demikian|hingegen=sebaliknya',
  'Die Kosten sinken, jedoch langsam.',
  'Biaya turun, namun pelan.',
  'Mengulang nomina yang sama terus.',
  'Pakai dies, dabei, damit.',
  'Passt der Absatz?=Paragrafnya sudah pas?;Der Übergang fehlt.=Peralihannya kurang.;Was schlägst du vor?=Saranmu?;Beginne mit außerdem.=Mulai dengan außerdem.',
  ['Er ist fleißig, sie ___ faul.', 'hingegen', 'folglich;außerdem', 'Menyatakan kontras.']
);
C1de(
  83,
  'Presentasi',
  'Umumkan susunan, lalu ringkas.',
  'die Gliederung=susunan|der Überblick=gambaran umum|die Folie=salindia|zusammenfassen=meringkas|hervorheben=menonjolkan|das Publikum=pendengar',
  'Ich komme zum nächsten Punkt.',
  'Saya ke poin berikutnya.',
  'Membaca seluruh isi salindia.',
  'Sebut struktur di awal.',
  'Womit beginnen Sie?=Anda mulai dengan apa?;Mit einem kurzen Überblick.=Gambaran singkat.;Gibt es Fragen?=Ada pertanyaan?;Ja, zur dritten Folie.=Ya, soal salindia ketiga.',
  ['Ich fasse kurz ___.', 'zusammen', 'auf;an', 'zusammenfassen terpisah.']
);
C1de(
  84,
  'Negosiasi',
  'Tawar dengan Konjunktiv II agar halus.',
  'das Angebot=tawaran|der Kompromiss=jalan tengah|die Bedingung=syarat|entgegenkommen=memberi kelonggaran|vorausgesetzt=asalkan|sich einigen=bersepakat',
  'Wir könnten uns einigen.',
  'Kita bisa bersepakat.',
  'Memakai “Ich will” berulang.',
  'Könnten Sie terdengar sopan.',
  'Wäre ein Rabatt möglich?=Mungkinkah ada diskon?;Bei größerer Menge schon.=Jika jumlahnya besar, bisa.;Zehn Prozent?=Sepuluh persen?;Damit wäre ich einverstanden.=Saya setuju.',
  ['Wir ___ uns auf einen Preis.', 'einigen', 'einig;vereinen', 'sich einigen auf.']
);
C1de(
  85,
  'Esai argumen',
  'Erörterung: pengantar, pro, kontra, simpulan.',
  'die These=tesis|der Beleg=bukti|das Gegenargument=argumen tandingan|abwägen=menimbang|das Fazit=simpulan|einleiten=membuka',
  'Dagegen spricht der Preis.',
  'Yang menentangnya adalah harga.',
  'Memasukkan gagasan baru di Fazit.',
  'Tiap argumen diberi Beleg.',
  'Wie ist der Aufbau?=Susunannya?;Erst die These, dann Belege.=Tesis dulu, lalu bukti.;Und am Schluss?=Di akhir?;Ein klares Fazit.=Simpulan yang jelas.',
  ['Man muss beide Seiten ___.', 'abwägen', 'abwiegen lassen;wagen', 'Menimbang argumen.']
);
C1de(
  86,
  'Laporan',
  'Bericht ditulis netral, sering dalam pasif.',
  'der Zweck=tujuan|das Ergebnis=hasil|die Umfrage=survei|die Empfehlung=rekomendasi|sachlich=objektif|durchführen=melaksanakan',
  'Die Umfrage wurde im Mai durchgeführt.',
  'Survei dilaksanakan pada Mei.',
  'Menulis opini pribadi sebagai hasil.',
  'Tetap sachlich.',
  'Was ergab die Umfrage?=Apa hasil survei?;Die Mehrheit ist zufrieden.=Mayoritas puas.;Was empfehlen Sie?=Rekomendasi Anda?;Längere Öffnungszeiten.=Jam buka lebih panjang.',
  ['Der Test wurde ___.', 'durchgeführt', 'durchführen;geführt durch', 'Pasif: Partizip II.']
);
C1de(
  87,
  'Kuliah',
  'Tangkap isyarat dosen.',
  'die Kernaussage=pernyataan inti|mit anderen Worten=dengan kata lain|der Exkurs=selingan|mitschreiben=mencatat|der Begriff=istilah|wiederholen=mengulang',
  'Kommen wir zum Kern.',
  'Kita ke intinya.',
  'Mencatat semua kalimat.',
  'Catat istilah dan contoh.',
  'Hast du mitgeschrieben?=Kamu mencatat?;Nur die Kernaussage.=Hanya intinya.;War das wichtig?=Itu penting?;Nein, nur ein Exkurs.=Tidak, hanya selingan.',
  ['Das war nur ein kurzer ___.', 'Exkurs', 'Ausflug nach;Kern', 'Selingan.']
);
C1de(
  88,
  'Membahas grafik',
  'Sebut judul, sumber, lalu kecenderungan.',
  'das Diagramm=diagram|der Anteil=porsi|steigen=naik|sinken=turun|gleich bleiben=tetap|um zehn Prozent=sebesar sepuluh persen',
  'Der Anteil stieg um fünf Prozent.',
  'Porsinya naik lima persen.',
  'Tertukar um dan auf.',
  'um: selisih. auf: nilai akhir.',
  'Was zeigt das Diagramm?=Diagram ini menunjukkan apa?;Die Entwicklung der Preise.=Perkembangan harga.;Und der Trend?=Trennya?;Sie sinken seit 2020.=Turun sejak 2020.',
  ['Der Wert stieg von 10 ___ 15 Prozent.', 'auf', 'um;bei', 'auf: nilai akhir.']
);
C1de(
  89,
  'Membaca kritis',
  'Periksa klaim, bukti, asumsi.',
  'die Behauptung=klaim|die Annahme=asumsi|belegen=membuktikan|die Stichprobe=sampel|der Zusammenhang=hubungan|einseitig=berat sebelah',
  'Ein Zusammenhang ist keine Ursache.',
  'Hubungan bukan sebab.',
  'Percaya angka tanpa sumber.',
  'Cari asumsi tersembunyi.',
  'Ist der Artikel überzeugend?=Artikelnya meyakinkan?;Er wirkt etwas einseitig.=Agak berat sebelah.;Warum?=Kenapa?;Die Stichprobe ist sehr klein.=Sampelnya kecil sekali.',
  ['Das muss man erst ___.', 'belegen', 'Beleg;belegt', 'Infinitif sesudah modal.']
);

// C1 Arab: lengkapi 3 pelajaran lama, tambah 12 unit.
D(
  'ar6',
  'Cari empat unsur: مُشَبَّه, أَدَاة, مُشَبَّه بِه, dan وَجْه الشَّبَه.',
  'كَيْفَ هُوَ؟=Bagaimana dia?;هُوَ كَالأَسَدِ فِي الشَّجَاعَةِ=Dia seperti singa dalam keberanian.;وَوَجْهُهَا؟=Bagaimana wajahnya?;وَجْهُهَا كَالقَمَرِ=Wajahnya bagai bulan.',
  'أَسَدٌ=singa|قَمَرٌ=bulan|بَحْرٌ=laut|شَجَاعَةٌ=keberanian|نُورٌ=cahaya|مِثْلُ=seperti'
);
D(
  'ar24',
  'Tamyiz selalu nakirah dan menjawab “dalam hal apa?”.',
  'كَمْ كِتَابًا قَرَأْتَ؟=Berapa buku yang kamu baca?;قَرَأْتُ عِشْرِينَ كِتَابًا=Saya membaca dua puluh buku.;كَيْفَ زَيْدٌ الآنَ؟=Bagaimana Zaid sekarang?;طَابَ زَيْدٌ نَفْسًا=Zaid sudah senang hatinya.',
  'عِشْرُونَ=dua puluh|رِطْلٌ=satu rathl|عَسَلٌ=madu|أَرْضٌ=tanah|أَكْثَرُ=lebih banyak|نَفْسًا=dalam hal hati'
);
D(
  'ar25',
  'Periksa dulu: kalimatnya lengkap atau tidak, positif atau negatif.',
  'هَلْ حَضَرَ الطُّلَّابُ؟=Apakah para siswa hadir?;حَضَرُوا إِلَّا خَالِدًا=Hadir, kecuali Khalid.;هَلْ غَابَ غَيْرُهُ؟=Ada lagi yang absen?;مَا غَابَ إِلَّا هُوَ=Hanya dia yang absen.',
  'إِلَّا=kecuali|غَابَ=absen|حَضَرَ=hadir|جَمِيعٌ=semua|قَوْمٌ=kaum|سِوَى=selain'
);

const C1ar = (n, unit, info, kata, ex, arti, salah, tip, dialog, soal) =>
  M_('ar', n, 'C1', unit, info, kata, ex, arti, salah, tip, dialog, soal);
C1ar(
  77,
  'Pengganti',
  'Badal dimaksud langsung oleh hukum tanpa perantara, dan mengikuti i’rab kata yang digantikan.',
  'أَخُوكَ=saudaramu|رَغِيفٌ=roti bundar|ثُلُثَهُ=sepertiganya|نِصْفَهُ=separuhnya|خَلِيفَةٌ=khalifah|عِلْمُهُ=ilmunya',
  'أَكَلْتُ الرَّغِيفَ نِصْفَهُ',
  'Saya memakan roti itu separuhnya.',
  'Lupa dhamir pada badal sebagian.',
  'Badal sebagian dan badal isytimal memuat dhamir.',
  'مَنْ حَضَرَ؟=Siapa yang hadir?;حَضَرَ أَخُوكَ خَالِدٌ=Saudaramu, Khalid, hadir.;هَلْ قَرَأْتَ الكِتَابَ؟=Sudah membaca bukunya?;قَرَأْتُ الكِتَابَ نِصْفَهُ=Saya membaca separuhnya.',
  ['أَعْجَبَنِي زَيْدٌ ___', 'عِلْمُهُ', 'عِلْمَهُ;عِلْمِهِ', 'Badal isytimal mengikuti rafa’.']
);
C1ar(
  78,
  'Peniadaan jenis',
  'لَا meniadakan seluruh jenis. Isim nakirah tunggal dibina atas fathah, khabarnya marfu’.',
  'شَكَّ=keraguan|بَأْسَ=masalah|مَفَرَّ=jalan lari|مَانِعَ=halangan|دَاعِيَ=alasan|حَرَجَ=keberatan atau dosa',
  'لَا شَكَّ فِي ذٰلِكَ',
  'Tidak ada keraguan tentang itu.',
  'Memberi tanwin: لَا رَجُلًا فِي الدَّارِ.',
  'Jika isimnya ma’rifah atau terpisah, لَا tidak beramal dan diulang.',
  'هَلْ أَجْلِسُ هُنَا؟=Boleh saya duduk di sini?;لَا مَانِعَ، تَفَضَّلْ=Silakan, tidak ada halangan.;آسِفٌ عَلَى التَّأْخِيرِ=Maaf terlambat.;لَا بَأْسَ=Tidak apa-apa.',
  ['لَا ___ فِي الدَّارِ', 'رَجُلَ', 'رَجُلًا;رَجُلِ', 'Nakirah tunggal dibina atas fathah.']
);
C1ar(
  79,
  'Perbandingan',
  'Isim tafdhil berpola أَفْعَل. Bila diikuti مِنْ, bentuknya tetap tunggal mudzakkar.',
  'أَكْبَرُ=lebih besar|أَصْغَرُ=lebih kecil|أَفْضَلُ=lebih utama|أَسْرَعُ=lebih cepat|أَسْهَلُ=lebih mudah|أَجْمَلُ=lebih indah',
  'زَيْدٌ أَكْبَرُ مِنْ عَمْرٍو',
  'Zaid lebih tua daripada Amr.',
  'Mengatakan هِيَ كُبْرَى مِنْ أُخْتِهَا.',
  'Bersama مِنْ, pakai أَفْعَل juga untuk perempuan.',
  'أَيُّ الطَّرِيقَيْنِ أَسْرَعُ؟=Jalan mana yang lebih cepat?;هٰذَا أَسْرَعُ مِنْ ذَاكَ=Yang ini lebih cepat.;وَأَيُّهُمَا أَسْهَلُ؟=Mana yang lebih mudah?;الثَّانِي أَسْهَلُ=Yang kedua lebih mudah.',
  ['فَاطِمَةُ ___ مِنْ هِنْدٍ', 'أَكْبَرُ', 'كُبْرَى;كَبِيرَةٌ', 'Bersama مِنْ tetap أَفْعَل.']
);
C1ar(
  80,
  'Kekaguman',
  'مَا أَفْعَلَ diikuti isim manshub. Bentuk lain: أَفْعِلْ بِهِ.',
  'مَا أَحْسَنَ=alangkah baiknya|مَا أَجْمَلَ=alangkah indahnya|مَا أَوْسَعَ=alangkah luasnya|مَا أَشَدَّ=alangkah dahsyatnya|مَا أَطْيَبَ=alangkah lezatnya|مَا أَكْرَمَ=alangkah mulianya',
  'مَا أَجْمَلَ السَّمَاءَ',
  'Alangkah indahnya langit!',
  'Mengatakan مَا أَجْمَلُ السَّمَاءِ untuk kagum.',
  'Yang dikagumi dibaca manshub.',
  'اُنْظُرْ إِلَى البَحْرِ=Lihat laut itu.;مَا أَوْسَعَ البَحْرَ!=Alangkah luasnya laut!;ذُقْ هٰذَا الطَّعَامَ=Cicipi makanan ini.;مَا أَطْيَبَهُ!=Alangkah lezatnya!',
  ['مَا أَحْسَنَ ___', 'الخُلُقَ', 'الخُلُقُ;الخُلُقِ', 'Manshub sebagai maf’ul bih.']
);
C1ar(
  81,
  'Zhanna',
  'ظَنَّ dan saudaranya menashabkan mubtada dan khabar sebagai dua maf’ul.',
  'ظَنَّ=menyangka|حَسِبَ=mengira|خَالَ=membayangkan|زَعَمَ=mengklaim|وَجَدَ=mendapati|اِتَّخَذَ=menjadikan',
  'ظَنَنْتُ الجَوَّ بَارِدًا',
  'Saya menyangka cuacanya dingin.',
  'Merafa’kan maf’ul kedua.',
  'Kedua maf’ulnya berasal dari mubtada dan khabar.',
  'كَيْفَ وَجَدْتَ الِاخْتِبَارَ؟=Bagaimana ujiannya menurutmu?;وَجَدْتُهُ سَهْلًا=Saya mendapatinya mudah.;أَيْنَ خَالِدٌ؟=Di mana Khalid?;ظَنَنْتُهُ مَعَكَ=Saya kira dia bersamamu.',
  ['حَسِبْتُ الأَمْرَ ___', 'سَهْلًا', 'سَهْلٌ;سَهْلٍ', 'Maf’ul kedua manshub.']
);
C1ar(
  82,
  'Hampir dan mulai',
  'كَادَ dan saudaranya beramal seperti kana, dengan khabar berupa fi’il mudhari’.',
  'كَادَ=hampir|عَسَى=mudah-mudahan|أَوْشَكَ=tidak lama lagi|شَرَعَ=mulai|يَبْكِي=menangis|تُمْطِرُ=turun hujan',
  'كَادَ الوَلَدُ يَبْكِي',
  'Anak itu hampir menangis.',
  'Memakai isim sebagai khabar: كَادَ الوَلَدُ بَاكِيًا.',
  'Sesudah fi’il bermakna mulai, jangan pakai أَنْ.',
  'هَلِ انْتَهَيْتَ؟=Sudah selesai?;كِدْتُ أَنْتَهِي=Saya hampir selesai.;مَتَى يَأْتِي الفَرَجُ؟=Kapan datang jalan keluar?;عَسَى أَنْ يَكُونَ قَرِيبًا=Mudah-mudahan dekat.',
  ['شَرَعَ الطَّالِبُ ___', 'يَكْتُبُ', 'أَنْ يَكْتُبَ;كِتَابَةً', 'Fi’il permulaan tanpa أَنْ.']
);
C1ar(
  83,
  'Isytighal',
  'Isim didahulukan, fi’il sesudahnya sibuk dengan dhamirnya. Isim itu dibaca rafa’ atau nashab sesuai keadaan.',
  'قَرَأْتُهُ=saya membacanya|أَكْرَمْتُهُ=saya memuliakannya|فَهِمْتُهَا=saya memahaminya|كَتَبْتُهَا=saya menulisnya|زُرْتُهُ=saya mengunjunginya|اِحْفَظْهُ=hafalkanlah',
  'الدَّرْسَ احْفَظْهُ',
  'Pelajaran itu, hafalkanlah.',
  'Merafa’kan isim sesudah إِنْ syarat.',
  'Sebelum perintah, nashab lebih dipilih.',
  'مَاذَا أَفْعَلُ بِالدَّرْسِ؟=Pelajaran ini saya apakan?;الدَّرْسَ احْفَظْهُ=Hafalkanlah.;وَأَيْنَ الرِّسَالَةُ؟=Di mana suratnya?;الرِّسَالَةُ كَتَبْتُهَا وَأَرْسَلْتُهَا=Suratnya sudah saya tulis dan kirim.',
  ['إِنْ ___ رَأَيْتَهُ فَأَكْرِمْهُ', 'زَيْدًا', 'زَيْدٌ;زَيْدٍ', 'Sesudah إِنْ wajib nashab.']
);
C1ar(
  84,
  'Rebutan amil',
  'Dua amil menuntut satu ma’mul. Hanya satu yang beramal padanya.',
  'قَامَ=berdiri|قَعَدَ=duduk|دَخَلَ=masuk|سَلَّمَ=memberi salam|أَكْرَمَ=memuliakan|اِسْتَقْبَلَ=menyambut',
  'قَامَ وَقَعَدَ زَيْدٌ',
  'Zaid berdiri dan duduk.',
  'Menulis قَامَ وَقَعَدَ أَخَوَاكَ tanpa dhamir.',
  'Amil yang diabaikan diberi dhamir bila butuh fa’il.',
  'مَنْ دَخَلَ وَسَلَّمَ؟=Siapa masuk dan memberi salam?;دَخَلَ وَسَلَّمَ المُدِيرُ=Kepala sekolah.;وَمَنِ اسْتَقْبَلَهُ؟=Siapa menyambutnya?;اِسْتَقْبَلَهُ وَأَكْرَمَهُ أَبِي=Ayah menyambut dan memuliakannya.',
  ['قَامَ وَ___ أَخَوَاكَ', 'قَعَدَا', 'قَعَدَ;قَعَدُوا', 'Yang pertama beramal, yang kedua diberi dhamir.']
);
C1ar(
  85,
  'Pujian dan celaan',
  'نِعْمَ memuji dan بِئْسَ mencela; diikuti fa’il lalu yang dikhususkan.',
  'نِعْمَ=sebaik-baik|بِئْسَ=seburuk-buruk|حَبَّذَا=alangkah senangnya|صَاحِبٌ=teman|خُلُقٌ=akhlak|كَذِبٌ=dusta',
  'نِعْمَ الرَّجُلُ زَيْدٌ',
  'Zaid sebaik-baik lelaki.',
  'Mengatakan نِعْمَ رَجُلٌ زَيْدٌ.',
  'Fa’ilnya ber-ال, mudhaf kepada yang ber-ال, atau dhamir yang dijelaskan tamyiz.',
  'مَا رَأْيُكَ فِي أَحْمَدَ؟=Pendapatmu tentang Ahmad?;نِعْمَ الصَّاحِبُ أَحْمَدُ=Ahmad sebaik-baik teman.;وَالكَذِبُ؟=Kalau dusta?;بِئْسَ الخُلُقُ الكَذِبُ=Dusta seburuk-buruk akhlak.',
  ['نِعْمَ ___ الصِّدْقُ', 'الخُلُقُ', 'الخُلُقَ;خُلُقٌ', 'Fa’il ber-ال dan marfu’.']
);
C1ar(
  86,
  'Artikel',
  'Artikel: judul, pendahuluan, paragraf berbukti, penutup.',
  'عُنْوَانٌ=judul|مُقَدِّمَةٌ=pendahuluan|فِقْرَةٌ=paragraf|فِكْرَةٌ=gagasan|دَلِيلٌ=bukti|خَاتِمَةٌ=penutup',
  'تَتَنَاوَلُ المَقَالَةُ أَهَمِّيَّةَ القِرَاءَةِ',
  'Artikel itu membahas pentingnya membaca.',
  'Menumpuk banyak gagasan dalam satu paragraf.',
  'Satu paragraf satu gagasan.',
  'مَا عُنْوَانُ مَقَالِكَ؟=Apa judul artikelmu?;أَهَمِّيَّةُ القِرَاءَةِ=Pentingnya membaca.;كَيْفَ تَبْدَأُ؟=Bagaimana kamu memulai?;أَبْدَأُ بِمُقَدِّمَةٍ قَصِيرَةٍ=Dengan pendahuluan singkat.',
  ['يَنْتَهِي المَقَالُ بِ___', 'خَاتِمَةٍ', 'مُقَدِّمَةٍ;عُنْوَانٍ', 'Bagian akhir artikel.']
);
C1ar(
  87,
  'Pidato',
  'Pidato: sapa hadirin, sebut tema, uraikan, lalu ringkas.',
  'خُطْبَةٌ=pidato|أَيُّهَا=wahai|حُضُورٌ=hadirin|كِرَامٌ=yang mulia|مَوْضُوعٌ=tema|خِتَامًا=sebagai penutup',
  'أَيُّهَا الحُضُورُ الكِرَامُ',
  'Para hadirin yang mulia.',
  'Membaca teks tanpa jeda.',
  'Tandai penutup dengan خِتَامًا.',
  'بِمَ تَبْدَأُ خُطْبَتَكَ؟=Dengan apa kamu membuka pidato?;أَبْدَأُ بِالحَمْدِ وَالتَّحِيَّةِ=Dengan pujian dan salam.;وَمَا مَوْضُوعُهَا؟=Apa temanya?;مَوْضُوعُهَا العِلْمُ=Temanya ilmu.',
  ['أَيُّهَا الحُضُورُ ___', 'الكِرَامُ', 'الكِرَامَ;الكِرَامِ', 'Na’at mengikuti rafa’.']
);
C1ar(
  88,
  'Debat',
  'Nyatakan sikap, beri argumen, lalu tanggapi keberatan.',
  'حُجَّةٌ=argumen|اِعْتِرَاضٌ=keberatan|أُعَارِضُ=saya menentang|أُؤَيِّدُ=saya mendukung|مَعَ ذٰلِكَ=meskipun demikian|خُلَاصَةٌ=kesimpulan',
  'أُؤَيِّدُ هٰذَا الرَّأْيَ',
  'Saya mendukung pendapat ini.',
  'Menyerang orangnya, bukan argumennya.',
  'Akui keberatan dulu, lalu jawab dengan مَعَ ذٰلِكَ.',
  'هَلْ تُؤَيِّدُ الفِكْرَةَ؟=Kamu mendukung gagasan itu?;لَا، أُعَارِضُهَا=Tidak, saya menentangnya.;وَمَا حُجَّتُكَ؟=Apa argumenmu?;التَّكْلِفَةُ عَالِيَةٌ=Biayanya tinggi.',
  ['هٰذِهِ ___ قَوِيَّةٌ', 'حُجَّةٌ', 'حُجَّةً;حُجَّةٍ', 'Marfu’ sesudah isim isyarah.']
);
// Dalil: matan disalin otomatis dari naskah OpenITI (lihat README.md).
Object.assign(DALIL, {
  ar77: [
    'إذا أبدل اسم من اسم أو فعل من فعل تبعه في جميع إعرابه',
    'Bila isim menggantikan isim, atau fi’il menggantikan fi’il, ia mengikuti seluruh i’rabnya.',
    'هو التابع المقصود بالحكم بلا واسطة',
    'Badal: pengikut yang dimaksud oleh hukum tanpa perantara.',
    'التابع المقصود بالحكم بلا * واسطة هو المسمى بدلا',
    'Pengikut yang dimaksud oleh hukum tanpa perantara disebut badal.'
  ],
  ar78: [
    'اعلم أن "لا" تنصب النكرات بغير تنوين إذا باشرت النكرة ولم تتكرر "لا"',
    'La menashabkan isim nakirah tanpa tanwin bila langsung bersambung dan tidak diulang.',
    'وأما لا التي لنفي الجنس فهي التي يراد بها نفي جميع الجنس على سبيل التنصيص وتعمل عمل إن فتنصب الاسم وترفع الخبر بشرط أن يكون اسمها وخبرها نكرتين',
    'La peniada jenis beramal seperti inna, dengan syarat isim dan khabarnya nakirah.',
    'عمل إن اجعل للا في نكره * مفردة جاءتك أو مكررة',
    'Beri La amal Inna pada isim nakirah, tunggal maupun berulang.'
  ],
  ar79: [
    '',
    '',
    'اسم التفضيل نحو: أكرم وأفضل ولا ينصب المفعول به اتفاقا',
    'Isim tafdhil, seperti akram dan afdhal, disepakati tidak menashabkan maf’ul bih.',
    'صغ من مصوغ منه للتعجب * أفعل للتفضيل وأب اللذ أبي',
    'Bentuk af’al tafdhil dari kata yang bisa dibentuk untuk ta’ajjub, dan tolak yang ditolak di sana.'
  ],
  ar80: [
    '',
    '',
    'له صيغتان: إحداهما ما افعل زيدا نحو: ما أحسن زيدا وما أفضله وما أعمله',
    'Ta’ajjub punya dua bentuk; yang pertama ma af’ala, contohnya “alangkah baiknya Zaid”.',
    'بأفعل انطق بعد ما تعجبا * أو جيء بأفعل مجرور بباء',
    'Ucapkan af’ala sesudah ma untuk kagum, atau af’il dengan majrur ba’.'
  ],
  ar81: [
    'وأما ظننت وأخواتها فإنها تنصب المبتدأ والخبر على أنهما مفعولان لها',
    'Zhanna dan saudaranya menashabkan mubtada dan khabar sebagai dua maf’ul.',
    'وأما ظن وأخواتها فإنها تدخل بعد استيفاء فاعلها على المبتدأ والخبر فتنصبهما على أنهما مفعولان لها',
    'Sesudah mengambil fa’il, keduanya (mubtada dan khabar) dinashabkan sebagai dua maf’ul.',
    'انصب بفعل القلب جزأي ابتدا * أعني رأى خال علمت وجدا * ظن حسبت وزعمت مع عد * حجا درى وجعل الذ كاعتقد',
    'Nashabkan dua bagian jumlah ismiyah dengan fi’il hati: ra’a, khala, ‘alima, wajada, zhanna, dan lainnya.'
  ],
  ar82: [
    '',
    '',
    'وأما أفعال المقاربة فهي ثلاثة أقسام: ما وضع للدلالة على قرب الخبر وهو كاد وكرب؛ وما وضع على رجاء الخبر وهو عسى وحرى واخلولق',
    'Af’al muqarabah ada tiga: yang menunjukkan dekat (kada, karaba), harapan (‘asa, hara, ikhlaulaqa), dan permulaan.',
    'ككان كاد وعسى لكن ندر * غير مضارع لهذين خبر',
    'Kada dan ‘asa seperti kana, tetapi khabarnya jarang bukan fi’il mudhari’.'
  ],
  ar83: [
    '',
    '',
    'باب الاشتغال وحقيقته أن يتقدم اسم ويتأخر عنه فعل أو وصف مشتغل بالعمل في ضمير الاسم السابق أو في ملابسه عن العمل في الاسم السابق',
    'Isim didahulukan, sedangkan fi’il atau sifat sesudahnya sibuk beramal pada dhamirnya.',
    'إن مضمر إسم سابق فعلا شغل * عنه بنصب لفظه أو المحل * فالسابق انصبه بفعل أضمرا * حتما موافق لما قد أظهرا',
    'Bila dhamir isim terdahulu menyibukkan fi’il, nashabkan isim itu dengan fi’il tersembunyi yang sesuai.'
  ],
  ar84: [
    '',
    '',
    'ولا خلاف في جواز إعمال أي العاملين من العوامل شئت وإنما الخلاف في الأولى فاختار البصريون إعمال الثاني لقربه، واختار الكوفيون إعمال الأول لسبقه',
    'Boleh mengamalkan salah satu; Bashrah memilih yang kedua karena dekat, Kufah yang pertama karena lebih dulu.',
    'إن عاملان اقتضيا في اسم عمل * قبل فللواحد منهما العمل * والثاني أولى عند أهل البصره * واختار عكسا غيرهم ذا أسره',
    'Bila dua amil menuntut satu isim, hanya satu yang beramal; Bashrah memilih yang kedua.'
  ],
  ar85: [
    '',
    '',
    'ومنه نعم وبئس وليس وعسى على الأصح',
    'Menurut pendapat yang lebih sahih, ni’ma dan bi’sa termasuk fi’il madhi.',
    'فعلان غير متصرفين * نعم وبئس رافعان اسمين * مقارني أل أو مضافين لما * قارنهما كنعم عقبى الكرما',
    'Ni’ma dan bi’sa fi’il tak bertashrif yang merafa’kan isim ber-al atau mudhaf kepadanya.'
  ],
  ar86: ['', '', '', '', '', ''],
  ar87: ['', '', '', '', '', ''],
  ar88: ['', '', '', '', '', '']
});
// Soal tata bahasa tambahan untuk unit C1.
for (const [id, a] of Object.entries({
  en88: [
    '“Are you coming?” “I’d love ___.”',
    'to',
    'it;so',
    'to menggantikan klausa.',
    'She has finished, but I ___.',
    'haven’t',
    'don’t;am not',
    'Kata bantu mengikuti have.'
  ],
  en89: [
    '___ tired, she went to bed.',
    'Feeling',
    'Felt;To feeling',
    'Partisip aktif.',
    '___ in 1900, the house needs repairs.',
    'Built',
    'Building;Build',
    'Partisip pasif.'
  ],
  en90: [
    'They ___ the decision yesterday.',
    'announced',
    'announcement;announcing',
    'Perlu verba.',
    'The ___ of the bridge took a year.',
    'construction',
    'construct;constructing',
    'Perlu nomina.'
  ],
  en91: [
    'Please ___ attention.',
    'pay',
    'make;do',
    'pay attention.',
    'She ___ her homework.',
    'did',
    'made;took',
    'do homework.'
  ],
  en92: [
    'The exam was a piece of ___.',
    'cake',
    'bread;pie',
    'Ungkapan tetap.',
    'He told a joke to break the ___.',
    'ice',
    'glass;wall',
    'break the ice.'
  ],
  en93: [
    '___ it was late, we continued.',
    'Although',
    'Despite;However',
    'Diikuti klausa.',
    '___ the rain, we went out.',
    'Despite',
    'Although;Even',
    'Diikuti nomina.'
  ],
  en94: [
    'Let’s move on ___ the next slide.',
    'to',
    'at;for',
    'move on to.',
    'As you can ___ from this chart, sales rose.',
    'see',
    'seeing;seen',
    'Modal + verba dasar.'
  ],
  en95: [
    'If you pay today, we ___ deliver tomorrow.',
    'can',
    'could have;had',
    'Syarat nyata.',
    'We would agree if you ___ the price.',
    'lowered',
    'lower will;lowering',
    'Pengandaian kini.'
  ],
  en96: [
    'Not only is it costly, ___ it is slow.',
    'but',
    'and so;or',
    'not only ... but.',
    'There is little ___ for this claim.',
    'evidence',
    'evidences;an evidence',
    'Tak terhitung.'
  ],
  en97: [
    'The report ___ that sales fell.',
    'shows',
    'show;showing',
    'Subjek tunggal.',
    'The data were ___ in May.',
    'collected',
    'collect;collecting',
    'Pasif.'
  ],
  en98: [
    'The lecturer asked us ___ notes.',
    'to take',
    'take;taking to',
    'ask someone to.',
    'What he means ___ that energy is conserved.',
    'is',
    'are;be',
    'Klausa sebagai subjek tunggal.'
  ],
  en99: [
    'The author fails ___ his sources.',
    'to cite',
    'citing;cite',
    'fail to.',
    'Had the sample been larger, the result ___ clearer.',
    'would have been',
    'will be;is',
    'Inversi pengandaian lampau.'
  ],
  de78: [
    'Das Fenster lässt sich nicht ___.',
    'öffnen',
    'geöffnet;zu öffnen',
    'sich lassen + infinitif.',
    'Die Regeln sind zu ___.',
    'beachten',
    'beachtet;beachte',
    'sein + zu + infinitif.'
  ],
  de79: [
    'Er will Arzt ___.',
    'sein',
    'ist;gewesen sein zu',
    'Modal + infinitif.',
    'Sie muss den Zug verpasst ___.',
    'haben',
    'sein;werden',
    'verpassen memakai haben.'
  ],
  de80: [
    'Sie ___ eine Frage.',
    'stellt',
    'macht;gibt',
    'eine Frage stellen.',
    'Wir müssen Rücksicht ___.',
    'nehmen',
    'machen;geben',
    'Rücksicht nehmen.'
  ],
  de81: [
    'Ich habe die Nase ___.',
    'voll',
    'satt;viel',
    'die Nase voll haben.',
    'Er redet um den heißen ___ herum.',
    'Brei',
    'Reis;Topf',
    'Ungkapan tetap.'
  ],
  de82: [
    'Es regnet, ___ bleiben wir hier.',
    'deshalb',
    'weil;denn',
    'Verba di posisi kedua.',
    'Er kommt nicht, ___ er krank ist.',
    'weil',
    'deshalb;denn',
    'Verba di akhir.'
  ],
  de83: [
    'Zuerst möchte ich die Gliederung ___.',
    'vorstellen',
    'vorgestellt;stelle vor',
    'möchte + infinitif.',
    'Ich komme ___ Schluss.',
    'zum',
    'zur;im',
    'der Schluss.'
  ],
  de84: [
    'Wenn Sie mehr bestellen, ___ wir den Preis senken.',
    'könnten',
    'könnte;gekonnt',
    'Subjek wir.',
    'Ich wäre ___ einverstanden.',
    'damit',
    'darüber;dafür an',
    'mit etwas einverstanden.'
  ],
  de85: [
    'Einerseits ist es gut, ___ ist es teuer.',
    'andererseits',
    'aber wenn;sondern',
    'einerseits ... andererseits.',
    'Dafür ___ viele Gründe.',
    'sprechen',
    'spricht;gesprochen',
    'Subjek jamak.'
  ],
  de86: [
    'Die Daten wurden ___.',
    'ausgewertet',
    'auswerten;wertet aus',
    'Pasif.',
    'Es wird ___, früher zu beginnen.',
    'empfohlen',
    'empfehlen;empfahl',
    'Pasif: Partizip II.'
  ],
  de87: [
    'Können Sie den Begriff ___?',
    'erklären',
    'erklärt;zu erklären',
    'Modal + infinitif.',
    'Er sagte, ___ wir mitschreiben sollen.',
    'dass',
    'das;den',
    'Klausa isi.'
  ],
  de88: [
    'Die Zahl ist ___ 20 Prozent gesunken.',
    'um',
    'an;im',
    'um: selisih.',
    'Der Anteil liegt ___ 30 Prozent.',
    'bei',
    'um;aus',
    'liegen bei.'
  ],
  de89: [
    'Die Studie ___ auf wenigen Daten.',
    'beruht',
    'beruhen;beruhte sich',
    'Subjek tunggal.',
    'Das hängt ___ der Stichprobe ab.',
    'von',
    'an;auf',
    'abhängen von.'
  ],
  ar77: [
    'جَاءَ الخَلِيفَةُ ___',
    'عُمَرُ',
    'عُمَرَ;عُمَرٍ',
    'Badal marfu’.',
    'رَأَيْتُ أَخَاكَ ___',
    'خَالِدًا',
    'خَالِدٌ;خَالِدٍ',
    'Badal manshub.'
  ],
  ar78: [
    'لَا ___ فِي البَيْتِ',
    'أَحَدَ',
    'أَحَدًا;أَحَدٍ',
    'Dibina atas fathah.',
    'لَا فِي الدَّارِ رَجُلٌ وَلَا ___',
    'امْرَأَةٌ',
    'امْرَأَةَ;امْرَأَةً',
    'La tidak beramal.'
  ],
  ar79: [
    'العِلْمُ ___ مِنَ المَالِ',
    'أَنْفَعُ',
    'أَنْفَعَ;أَنْفَعِ',
    'Khabar marfu’.',
    'هُوَ أَحْسَنُ مِنْكَ ___',
    'خُلُقًا',
    'خُلُقٌ;خُلُقٍ',
    'Tamyiz manshub.'
  ],
  ar80: [
    'مَا أَطْوَلَ ___',
    'اللَّيْلَ',
    'اللَّيْلُ;اللَّيْلِ',
    'Manshub.',
    'أَكْرِمْ ___!',
    'بِزَيْدٍ',
    'زَيْدًا;زَيْدٌ',
    'Shighah af’il bihi.'
  ],
  ar81: [
    'ظَنَنْتُ ___ قَائِمًا',
    'زَيْدًا',
    'زَيْدٌ;زَيْدٍ',
    'Maf’ul pertama.',
    'عَلِمْتُ العِلْمَ ___',
    'نَافِعًا',
    'نَافِعٌ;نَافِعٍ',
    'Maf’ul kedua.'
  ],
  ar82: [
    'كَادَ المَطَرُ ___',
    'يَنْزِلُ',
    'نُزُولًا;نَازِلٌ',
    'Khabar fi’il mudhari’.',
    'عَسَى اللهُ أَنْ ___ عَلَيْنَا',
    'يَتُوبَ',
    'يَتُوبُ;تَابَ',
    'Manshub sesudah an.'
  ],
  ar83: [
    'الكِتَابَ ___',
    'قَرَأْتُهُ',
    'قَرَأْتُهَا;قَرَأْتُهُمْ',
    'Dhamir mufrad mudzakkar.',
    'هَلَّا ___ أَكْرَمْتَهُ',
    'زَيْدًا',
    'زَيْدٌ;زَيْدٍ',
    'Sesudah huruf khusus fi’il.'
  ],
  ar84: [
    'جَلَسَ وَقَرَأَ ___',
    'الطَّالِبُ',
    'الطَّالِبَ;الطَّالِبِ',
    'Fa’il marfu’.',
    'قَامَا وَقَعَدَ ___',
    'أَخَوَاكَ',
    'أَخَوَيْكَ;أَخُوكَ',
    'Amil kedua beramal.'
  ],
  ar85: [
    'بِئْسَ ___ الخِيَانَةُ',
    'الصِّفَةُ',
    'الصِّفَةَ;الصِّفَةِ',
    'Fa’il marfu’.',
    'نِعْمَ ___ الصِّدْقُ (tamyiz)',
    'خُلُقًا',
    'خُلُقٌ;خُلُقٍ',
    'Tamyiz manshub.'
  ],
  ar86: [
    'كَتَبْتُ مَقَالًا ___',
    'مُفِيدًا',
    'مُفِيدٌ;مُفِيدٍ',
    'Na’at manshub.',
    'فِي المُقَدِّمَةِ ___',
    'فِكْرَةٌ',
    'فِكْرَةً;فِكْرَةٍ',
    'Mubtada yang diakhirkan.'
  ],
  ar87: [
    '___ الكِرَامُ، اسْمَعُوا',
    'أَيُّهَا الحُضُورُ',
    'أَيَّتُهَا الحُضُورُ;أَيُّهَا الحُضُورَ',
    'Munada dengan ayyuha.',
    'أَلْقَى الخَطِيبُ ___',
    'خُطْبَةً',
    'خُطْبَةٌ;خُطْبَةٍ',
    'Maf’ul bih.'
  ],
  ar88: [
    'إِنَّ الحُجَّةَ ___',
    'قَوِيَّةٌ',
    'قَوِيَّةً;قَوِيَّةٍ',
    'Khabar inna.',
    'لَمْ ___ الخَصْمُ دَلِيلًا',
    'يُقَدِّمْ',
    'يُقَدِّمُ;يُقَدِّمَ',
    'Majzum.'
  ]
})) {
  const r = RULES.find((x) => x[0] === id);
  r[8].splice(1, 0, a.slice(0, 4), a.slice(4));
}
