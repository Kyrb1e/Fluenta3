// B2 Inggris: lengkapi 4 pelajaran lama, tambah 11 unit.
D(
  'en4',
  'If + past, lalu would + verba dasar.',
  'What would you do if you won?=Kalau menang kamu akan apa?;I would travel.=Saya akan bepergian.;If I were you, I would wait.=Kalau jadi kamu, saya menunggu.;Good idea.=Ide bagus.',
  'would=akan (andai)|imagine=membayangkan|win=menang|afford=mampu membeli|unlikely=kecil kemungkinan|were=andai adalah'
);
D(
  'en10',
  'Kala biasanya mundur satu tingkat.',
  'What did she say?=Dia bilang apa?;She said she was busy.=Katanya dia sibuk.;Did he ask anything?=Apakah dia bertanya?;He asked where you were.=Dia bertanya kamu di mana.',
  'said=berkata|told=memberi tahu|asked=bertanya|promised=berjanji|denied=menyangkal|warned=memperingatkan'
);
D(
  'en11',
  'enjoy + -ing, want + to.',
  'Do you mind waiting?=Keberatan menunggu?;Not at all.=Tidak sama sekali.;What have you decided to do?=Kamu memutuskan apa?;I have decided to stay.=Saya memutuskan tinggal.',
  'avoid=menghindari|decide=memutuskan|mind=keberatan|suggest=menyarankan|manage=berhasil|refuse=menolak'
);
D(
  'en18',
  'who untuk orang, which untuk benda, whose untuk milik.',
  'Who is the man who called?=Siapa pria yang menelepon?;He is the one whose car broke down.=Dia yang mobilnya mogok.;Is this the book that you need?=Ini buku yang kamu perlukan?;Yes, it is.=Ya.',
  'who=yang (orang)|which=yang (benda)|that=yang|whose=yang miliknya|where=tempat di mana|whom=yang (objek orang)'
);

const B2 = (n, unit, info, kata, ex, arti, salah, tip, dialog, soal) =>
  M_('en', n, 'B2', unit, info, kata, ex, arti, salah, tip, dialog, soal);
B2(
  77,
  'Pengandaian lampau',
  'If + had + V3, lalu would have + V3, untuk hal yang tidak terjadi.',
  'regret=menyesal|otherwise=kalau tidak|missed=terlewat|would have=seharusnya akan|realise=menyadari|in time=tepat waktu',
  'If I had left earlier, I would have caught it.',
  'Kalau berangkat lebih awal, saya pasti terkejar.',
  'Mengatakan “If I would have known”.',
  'Klausa if tidak memakai would.',
  'Why didn’t you come?=Kenapa tidak datang?;If I had known, I would have come.=Kalau tahu, saya datang.;Did you miss the flight?=Ketinggalan pesawat?;Yes, I should have left earlier.=Ya, harusnya lebih awal.',
  ['If she ___ studied, she would have passed.', 'had', 'has;would', 'Pengandaian lampau.']
);
B2(
  78,
  'Dugaan',
  'must untuk yakin, might untuk mungkin, can’t untuk mustahil.',
  'must be=pasti|might be=mungkin|can’t be=tidak mungkin|evidence=bukti|apparently=tampaknya|assume=menganggap',
  'He must be at home.',
  'Dia pasti di rumah.',
  'Memakai mustn’t untuk dugaan mustahil.',
  'Lawan must dalam dugaan ialah can’t.',
  'Whose bag is this?=Tas siapa ini?;It might be Sari’s.=Mungkin milik Sari.;Could it be Tom’s?=Mungkinkah milik Tom?;It can’t be, he left yesterday.=Tidak mungkin, dia sudah pergi.',
  ['The lights are on; they ___ be in.', 'must', 'can’t;mustn’t', 'Ada bukti kuat.']
);
B2(
  79,
  'Harapan',
  'wish + past untuk keadaan kini, wish + had untuk penyesalan.',
  'wish=berharap (andai)|if only=seandainya saja|complain=mengeluh|annoying=menjengkelkan|chance=kesempatan|instead=sebagai gantinya',
  'I wish I had more time.',
  'Andai saya punya lebih banyak waktu.',
  'Mengatakan “I wish I have”.',
  'Mundurkan satu kala.',
  'Are you enjoying the job?=Betah di pekerjaan itu?;I wish I had a shorter commute.=Andai perjalanannya lebih pendek.;Did you buy it?=Jadi beli?;No, if only I had saved.=Tidak, andai dulu menabung.',
  ['I wish I ___ swim.', 'could', 'can;will', 'Mundur dari can.']
);
B2(
  80,
  'Selesai kelak',
  'will have + V3 untuk hal yang selesai sebelum waktu tertentu.',
  'by then=menjelang saat itu|deadline=tenggat|complete=menyelesaikan|graduate=lulus kuliah|by 2030=paling lambat 2030|progress=kemajuan',
  'By June, I will have graduated.',
  'Pada bulan Juni saya sudah lulus.',
  'Memakai until, bukan by.',
  'by menandai batas waktu.',
  'Will you be done by five?=Selesai sebelum pukul lima?;I will have finished by then.=Saat itu sudah selesai.;And the report?=Laporannya?;I will have sent it too.=Sudah terkirim juga.',
  ['By noon they will ___ left.', 'have', 'has;had', 'will have + V3.']
);
B2(
  81,
  'Menyuruh',
  'have something done berarti meminta orang lain mengerjakan.',
  'repair=memperbaiki|service=servis|hairdresser=penata rambut|mechanic=montir|deliver=mengantar|arrange=mengatur',
  'I had my bike repaired.',
  'Sepeda saya sudah diperbaikkan.',
  'Mengatakan “I repaired” padahal dikerjakan orang lain.',
  'Urutannya have, benda, V3.',
  'Did you fix it yourself?=Kamu perbaiki sendiri?;No, I had it fixed.=Tidak, saya suruh perbaikkan.;Who did it?=Siapa yang mengerjakan?;I got a mechanic to check it.=Saya minta montir memeriksanya.',
  ['She had her hair ___.', 'cut', 'cutting;to cut', 'have + benda + V3.']
);
B2(
  82,
  'Artikel lanjut',
  'Tanpa artikel untuk makna umum; the untuk yang tertentu atau unik.',
  'in general=secara umum|society=masyarakat|nature=alam|the poor=kaum miskin|the Alps=Pegunungan Alpen|at school=di sekolah',
  'Life is short.',
  'Hidup itu singkat.',
  'Mengatakan “The life is short”.',
  'Nama pegunungan dan sungai memakai the.',
  'Do you like music?=Suka musik?;Yes, but not the music here.=Suka, tetapi bukan yang di sini.;Where is your brother?=Di mana adikmu?;He is at school.=Di sekolah.',
  ['___ Nile is long.', 'The', 'A;An', 'Sungai memakai the.']
);
B2(
  83,
  'Berdebat',
  'Akui dulu, lalu bantah dengan alasan.',
  'argument=argumen|claim=klaim|whereas=sedangkan|admittedly=harus diakui|counter=membantah|convincing=meyakinkan',
  'Admittedly, it costs more.',
  'Harus diakui, biayanya lebih besar.',
  'Menyerang orangnya, bukan argumennya.',
  'Pakai that’s true, but.',
  'Online classes are better.=Kelas daring lebih baik.;That’s true to some extent, but not for labs.=Ada benarnya, tetapi tidak untuk praktikum.;What is your evidence?=Apa buktimu?;Several studies support it.=Beberapa studi mendukungnya.',
  ['That may be true, ___ it is costly.', 'but', 'so;because', 'Membantah halus.']
);
B2(
  84,
  'Surel resmi',
  'Tulis tujuan di awal; hindari singkatan santai.',
  'regarding=perihal|enquire=menanyakan|attached=terlampir|sincerely=hormat saya|appreciate=menghargai|at your earliest convenience=sesegera Anda bisa',
  'I am writing regarding my application.',
  'Saya menulis perihal lamaran saya.',
  'Memakai “Hey” dan “gonna”.',
  'Dear Sir or Madam ditutup Yours faithfully.',
  'Could you confirm the date?=Bisa konfirmasi tanggalnya?;Certainly, it is on Monday.=Tentu, hari Senin.;I look forward to your reply.=Saya menantikan balasan Anda.;Thank you for your enquiry.=Terima kasih atas pertanyaan Anda.',
  ['I look forward to ___ from you.', 'hearing', 'hear;heard', 'to di sini preposisi.']
);
B2(
  85,
  'Media',
  'Bedakan fakta, pendapat, dan sumber.',
  'headline=judul berita|source=sumber|bias=keberpihakan|reliable=tepercaya|broadcast=siaran|coverage=liputan',
  'Check the source first.',
  'Periksa sumbernya dulu.',
  'Mengatakan “a news”.',
  'news selalu tunggal tak terhitung.',
  'Did you see the news?=Lihat beritanya?;Yes, but is it reliable?=Ya, tetapi tepercayakah?;It quotes an official report.=Mengutip laporan resmi.;Then let’s read that.=Kalau begitu baca laporannya.',
  ['The news ___ shocking.', 'is', 'are;were being', 'news tunggal.']
);
B2(
  86,
  'Lingkungan',
  'Sebab dan akibat: lead to, result from.',
  'pollution=pencemaran|waste=sampah|renewable=terbarukan|climate=iklim|reduce=mengurangi|lead to=menyebabkan',
  'Burning waste leads to pollution.',
  'Membakar sampah menyebabkan pencemaran.',
  'Tertukar lead to dan result from.',
  'A lead to B: A penyebabnya.',
  'What can we do?=Apa yang bisa kita lakukan?;We can reduce plastic waste.=Mengurangi sampah plastik.;Is solar energy renewable?=Apakah surya terbarukan?;Yes, it is.=Ya.',
  ['Floods result ___ heavy rain.', 'from', 'to;in of', 'Sumber penyebab.']
);
B2(
  87,
  'Teknologi',
  'Jelaskan fungsi dengan used to + verba atau used for + -ing.',
  'device=perangkat|software=perangkat lunak|update=pembaruan|privacy=privasi|data=data|artificial intelligence=kecerdasan buatan',
  'This app is used for editing.',
  'Aplikasi ini dipakai untuk menyunting.',
  'Mengatakan “softwares”.',
  'software tak terhitung.',
  'Why is it so slow?=Kenapa lambat?;It needs an update.=Perlu pembaruan.;Is my data safe?=Dataku aman?;Check the privacy settings.=Periksa pengaturan privasi.',
  ['It is used for ___ files.', 'sharing', 'share;shared', 'for + -ing.']
);

// B2 Jerman
D(
  'de11',
  'werden lalu Partizip II; pelaku memakai von.',
  'Wann wird das Haus gebaut?=Kapan rumah itu dibangun?;Es wird nächstes Jahr gebaut.=Dibangun tahun depan.;Von wem wurde es entworfen?=Dirancang oleh siapa?;Es wurde von einer Architektin entworfen.=Oleh seorang arsitek perempuan.',
  'wird gebaut=sedang dibangun|wurde gebaut=telah dibangun|von=oleh|entwerfen=merancang|reparieren=memperbaiki|herstellen=memproduksi'
);
D(
  'de17',
  'Akhiran adjektiva ditentukan artikel, gender, dan kasus.',
  'Welchen Mantel nimmst du?=Mantel mana yang kamu ambil?;Ich nehme den roten Mantel.=Saya ambil mantel merah.;Hast du ein neues Handy?=Punya ponsel baru?;Nein, ein altes Handy.=Tidak, ponsel lama.',
  'der rote=yang merah|ein roter=sebuah yang merah|das neue=yang baru|ein neues=sebuah yang baru|die kleine=yang kecil|mit gutem=dengan yang baik'
);
D(
  'de18',
  'Relativpronomen mengikuti gender kata acuan dan kasus di anak kalimat.',
  'Wer ist der Mann, der dort steht?=Siapa pria yang berdiri di sana?;Das ist der Lehrer, den ich kenne.=Itu guru yang saya kenal.;Ist das die Frau, der du hilfst?=Itukah wanita yang kamu bantu?;Ja, genau.=Ya, betul.',
  'der=yang (maskulin)|die=yang (feminin)|das=yang (netral)|den=yang (objek maskulin)|dem=kepada yang|dessen=yang miliknya'
);

const B2de = (n, unit, info, kata, ex, arti, salah, tip, dialog, soal) =>
  M_('de', n, 'B2', unit, info, kata, ex, arti, salah, tip, dialog, soal);
B2de(
  66,
  'Pengandaian',
  'Konjunktiv II: wäre, hätte, würde + infinitif.',
  'wäre=andai adalah|hätte=andai punya|würde=akan (andai)|könnte=bisa saja|an deiner Stelle=kalau jadi kamu|gewinnen=menang',
  'Wenn ich Zeit hätte, käme ich mit.',
  'Kalau ada waktu, saya ikut.',
  'Mengatakan “wenn ich würde haben”.',
  'haben dan sein tidak memakai würde.',
  'Was würdest du tun?=Kamu akan apa?;Ich würde reisen.=Saya akan bepergian.;Wäre das nicht teuer?=Bukankah mahal?;Ich hätte genug Geld.=Uang saya cukup.',
  ['Wenn ich reich ___, kaufte ich es.', 'wäre', 'bin;würde', 'Konjunktiv II dari sein.']
);
B2de(
  67,
  'Lampau sebelum lampau',
  'hatte atau war + Partizip II.',
  'nachdem=sesudah|hatte gegessen=sudah makan (dulu)|war gegangen=sudah pergi (dulu)|zuvor=sebelumnya|bereits=sudah|kaum=baru saja',
  'Nachdem er gegessen hatte, ging er.',
  'Sesudah makan, dia pergi.',
  'Memakai Perfekt sesudah nachdem untuk cerita lampau.',
  'Kejadian lebih dulu memakai Plusquamperfekt.',
  'Warum warst du hungrig?=Kenapa kamu lapar?;Ich hatte nichts gegessen.=Saya belum makan apa-apa.;War der Zug noch da?=Keretanya masih ada?;Nein, er war schon abgefahren.=Tidak, sudah berangkat.',
  ['Er ___ schon gegangen, als ich kam.', 'war', 'hatte;ist', 'gehen memakai sein.']
);
B2de(
  68,
  'Klausa tujuan',
  'damit jika subjek berbeda, um ... zu jika sama.',
  'damit=supaya|um ... zu=untuk|der Zweck=tujuan|sparen=menabung|verstehen=mengerti|erreichen=mencapai',
  'Ich spare, um zu reisen.',
  'Saya menabung untuk bepergian.',
  'Memakai um zu dengan subjek berbeda.',
  'Subjek beda: damit.',
  'Wozu sparst du?=Untuk apa menabung?;Um ein Rad zu kaufen.=Untuk membeli sepeda.;Warum sprichst du langsam?=Kenapa bicara pelan?;Damit du mich verstehst.=Supaya kamu mengerti.',
  ['Ich rufe an, ___ du Bescheid weißt.', 'damit', 'um;zu', 'Subjek berbeda.']
);
B2de(
  69,
  'Klausa pertentangan',
  'obwohl verba di akhir; trotzdem verba di posisi kedua.',
  'obwohl=meskipun|trotzdem=meskipun begitu|dennoch=namun|zwar ... aber=memang ... tetapi|allerdings=hanya saja|der Gegensatz=pertentangan',
  'Es regnet, trotzdem gehe ich.',
  'Hujan, meski begitu saya pergi.',
  'Menaruh verba di akhir sesudah trotzdem.',
  'obwohl membuat anak kalimat.',
  'Gehst du trotz Fieber?=Tetap pergi walau demam?;Ja, obwohl ich müde bin.=Ya, meskipun lelah.;Ist die Wohnung gut?=Apartemennya bagus?;Sie ist zwar klein, aber hell.=Memang kecil, tetapi terang.',
  ['___ er krank ist, arbeitet er.', 'Obwohl', 'Trotzdem;Trotz', 'Verba di akhir.']
);
B2de(
  70,
  'Deklinasi n',
  'Sebagian nomina maskulin mendapat -n atau -en selain di nominatif.',
  'der Student=mahasiswa|den Studenten=mahasiswa (objek)|der Junge=anak laki-laki|den Jungen=anak itu (objek)|der Herr=tuan|den Herrn=tuan (objek)',
  'Ich kenne den Jungen.',
  'Saya kenal anak itu.',
  'Mengatakan “den Student”.',
  'Banyak berlaku untuk orang dan hewan jantan.',
  'Wen fragst du?=Kamu bertanya kepada siapa?;Ich frage den Studenten.=Kepada mahasiswa itu.;Kennst du Herrn Weber?=Kenal Pak Weber?;Ja, ich kenne ihn.=Ya.',
  ['Ich helfe dem ___.', 'Kollegen', 'Kollege;Kolleges', 'n-Deklinasi.']
);
B2de(
  71,
  'Selesai kelak',
  'werden + Partizip II + haben atau sein.',
  'bis dahin=sampai saat itu|fertig sein=sudah selesai|erledigen=menuntaskan|wohl=mungkin|spätestens=paling lambat|die Frist=tenggat',
  'Bis Mai werde ich es geschafft haben.',
  'Pada Mei saya sudah menuntaskannya.',
  'Lupa haben di akhir.',
  'Sering juga menyatakan dugaan.',
  'Bist du bis Freitag fertig?=Selesai sebelum Jumat?;Ich werde alles erledigt haben.=Semua sudah tuntas.;Wo ist Paul?=Di mana Paul?;Er wird wohl gegangen sein.=Mungkin sudah pergi.',
  ['Er wird angekommen ___.', 'sein', 'haben;werden', 'ankommen memakai sein.']
);
B2de(
  72,
  'Pasif keadaan',
  'sein + Partizip II menyatakan hasil.',
  'geöffnet=terbuka|geschlossen=tutup|gedeckt=sudah ditata|erledigt=beres|verboten=dilarang|reserviert=sudah dipesan',
  'Das Fenster ist geöffnet.',
  'Jendelanya terbuka.',
  'Tertukar ist dengan wird.',
  'wird: proses; ist: keadaan.',
  'Ist der Laden offen?=Tokonya buka?;Nein, er ist geschlossen.=Tidak, tutup.;Ist der Tisch frei?=Mejanya kosong?;Er ist leider reserviert.=Sudah dipesan.',
  ['Die Arbeit ___ schon erledigt.', 'ist', 'wird;hat', 'Keadaan memakai sein.']
);
B2de(
  73,
  'Diskusi',
  'Sampaikan pendapat lalu alasan.',
  'die Meinung=pendapat|zustimmen=setuju|widersprechen=membantah|das Argument=argumen|der Vorteil=keuntungan|der Nachteil=kerugian',
  'Meiner Meinung nach stimmt das.',
  'Menurut saya itu benar.',
  'Mengatakan “Ich bin einverstanden mit dir Meinung”.',
  'Ich stimme dir zu.',
  'Was hältst du davon?=Bagaimana menurutmu?;Ich sehe das anders.=Saya melihatnya lain.;Warum?=Kenapa?;Weil die Nachteile überwiegen.=Karena kerugiannya lebih besar.',
  ['Ich stimme dir ___.', 'zu', 'an;mit', 'zustimmen terpisah.']
);
B2de(
  74,
  'Lamaran',
  'Surat lamaran: Sehr geehrte, lalu posisi yang dituju.',
  'die Bewerbung=lamaran|der Lebenslauf=daftar riwayat hidup|das Praktikum=magang|die Kenntnisse=kemampuan|das Vorstellungsgespräch=wawancara|zuverlässig=dapat diandalkan',
  'Ich bewerbe mich um die Stelle.',
  'Saya melamar posisi itu.',
  'Mengatakan “Ich bewerbe für”.',
  'sich bewerben um atau bei.',
  'Warum bewerben Sie sich?=Mengapa Anda melamar?;Die Aufgaben interessieren mich.=Tugasnya menarik bagi saya.;Haben Sie Erfahrung?=Ada pengalaman?;Ich habe ein Praktikum gemacht.=Saya pernah magang.',
  ['Ich bewerbe mich ___ die Stelle.', 'um', 'für;an', 'sich bewerben um.']
);
B2de(
  75,
  'Media',
  'Sebut sumber dengan laut.',
  'die Nachricht=berita|die Zeitung=koran|der Bericht=laporan|die Quelle=sumber|laut=menurut|veröffentlichen=menerbitkan',
  'Laut der Zeitung steigt der Preis.',
  'Menurut koran, harga naik.',
  'Mengatakan “die Information sind”.',
  'Cek die Quelle.',
  'Hast du das gehört?=Sudah dengar?;Ja, es stand in der Zeitung.=Ya, ada di koran.;Ist die Quelle sicher?=Sumbernya pasti?;Es ist ein offizieller Bericht.=Laporan resmi.',
  ['___ dem Bericht ist es wahr.', 'Laut', 'Nach der;Von', 'laut berarti menurut.']
);
B2de(
  76,
  'Lingkungan',
  'Sebab: führen zu.',
  'die Umwelt=lingkungan|der Müll=sampah|trennen=memilah|schützen=melindungi|der Klimawandel=perubahan iklim|führen zu=menyebabkan',
  'Wir trennen den Müll.',
  'Kami memilah sampah.',
  'Mengatakan “die Umwelt schützen vor uns zu”.',
  'führen zu memakai Dativ.',
  'Was tust du für die Umwelt?=Apa yang kamu lakukan untuk lingkungan?;Ich fahre Rad.=Saya bersepeda.;Trennt ihr den Müll?=Kalian memilah sampah?;Ja, immer.=Ya, selalu.',
  ['Abgase führen ___ Problemen.', 'zu', 'an;für', 'führen zu.']
);
B2de(
  77,
  'Teknologi',
  'Fungsi alat: dienen zu atau mit ... kann man.',
  'das Gerät=perangkat|herunterladen=mengunduh|speichern=menyimpan|der Akku=baterai|das Passwort=kata sandi|der Datenschutz=perlindungan data',
  'Speichern Sie die Datei.',
  'Simpan berkasnya.',
  'Mengatakan “downloaden habe”.',
  'Partisipnya heruntergeladen.',
  'Warum geht es nicht?=Kenapa tidak jalan?;Der Akku ist leer.=Baterainya habis.;Hast du die App?=Punya aplikasinya?;Ich habe sie heruntergeladen.=Sudah saya unduh.',
  ['Ich habe die Datei ___.', 'gespeichert', 'speichern;speicherte', 'Partizip II.']
);

// B2 Arab
D(
  'ar5',
  'Inna menashabkan isimnya dan merafa’kan khabarnya.',
  'هَلِ الدَّرْسُ صَعْبٌ؟=Apakah pelajarannya sulit?;إِنَّ الدَّرْسَ سَهْلٌ=Sesungguhnya pelajarannya mudah.;لِمَاذَا تَأَخَّرْتَ؟=Kenapa terlambat?;لِأَنَّ الطَّرِيقَ مُزْدَحِمٌ=Karena jalanan macet.',
  'إِنَّ=sesungguhnya|أَنَّ=bahwa|كَأَنَّ=seakan-akan|لٰكِنَّ=akan tetapi|لَيْتَ=andai|لَعَلَّ=semoga atau barangkali'
);
D(
  'ar11',
  'Hal umumnya nakirah dan manshub, menerangkan keadaan pelaku atau objek.',
  'كَيْفَ جَاءَ الوَلَدُ؟=Bagaimana anak itu datang?;جَاءَ الوَلَدُ مَاشِيًا=Dia datang berjalan kaki.;كَيْفَ رَجَعْتَ؟=Bagaimana kamu pulang?;رَجَعْتُ مُتْعَبًا=Saya pulang dalam keadaan lelah.',
  'مَاشِيًا=sambil berjalan|رَاكِبًا=berkendara|ضَاحِكًا=sambil tertawa|بَاكِيًا=sambil menangis|مُسْرِعًا=dengan cepat|مُتْعَبًا=dalam keadaan lelah'
);
D(
  'ar19',
  'Isim maushul diikuti shilah yang memuat dhamir kembali.',
  'مَنِ الرَّجُلُ الَّذِي جَاءَ؟=Siapa lelaki yang datang itu?;هُوَ المُدِيرُ=Dia kepala sekolah.;أَيْنَ الطَّالِبَةُ الَّتِي نَجَحَتْ؟=Di mana siswi yang lulus itu?;هِيَ فِي الفَصْلِ=Di kelas.',
  'الَّذِي=yang (lk)|الَّتِي=yang (pr)|اللَّذَانِ=yang (dua lk)|اللَّتَانِ=yang (dua pr)|الَّذِينَ=yang (jamak lk)|اللَّاتِي=yang (jamak pr)'
);
D(
  'ar21',
  'Fi’il majhul; maf’ul bih menggantikan fa’il dan menjadi marfu’.',
  'مَاذَا حَدَثَ لِلنَّافِذَةِ؟=Apa yang terjadi pada jendela?;كُسِرَتِ النَّافِذَةُ=Jendelanya dipecahkan.;مَتَى فُتِحَ المَتْجَرُ؟=Kapan toko dibuka?;فُتِحَ صَبَاحًا=Dibuka pagi hari.',
  'كُتِبَ=ditulis|قُرِئَ=dibaca|فُتِحَ=dibuka|كُسِرَ=dipecahkan|سُرِقَ=dicuri|يُقَالُ=dikatakan'
);

const B2ar = (n, unit, info, kata, ex, arti, salah, tip, dialog, soal) =>
  M_('ar', n, 'B2', unit, info, kata, ex, arti, salah, tip, dialog, soal);
B2ar(
  66,
  'Objek mutlak',
  'Masdar manshub dari fi’ilnya untuk menguatkan, menerangkan jenis, atau bilangan.',
  'ضَرْبًا=benar-benar memukul|فَرَحًا=benar-benar gembira|جُلُوسًا=duduk (masdar)|نَوْمًا=tidur (masdar)|مَرَّتَيْنِ=dua kali|تَكْلِيمًا=benar-benar berbicara',
  'فَرِحْتُ فَرَحًا',
  'Saya benar-benar gembira.',
  'Membaca masdarnya marfu’.',
  'Masdar diambil dari lafaz fi’ilnya.',
  'كَيْفَ نِمْتَ؟=Bagaimana tidurmu?;نِمْتُ نَوْمًا عَمِيقًا=Saya tidur nyenyak.;كَمْ مَرَّةً قَرَأْتَ؟=Berapa kali membaca?;قَرَأْتُ قِرَاءَتَيْنِ=Dua kali.',
  ['جَلَسْتُ ___', 'جُلُوسًا', 'جُلُوسٌ;جُلُوسٍ', 'Maf’ul mutlak manshub.']
);
B2ar(
  67,
  'Keterangan sebab',
  'Maf’ul li ajlih: masdar manshub yang menerangkan alasan.',
  'إِكْرَامًا=untuk memuliakan|طَلَبًا=untuk mencari|خَوْفًا=karena takut|رَغْبَةً=karena ingin|اِحْتِرَامًا=karena hormat|حُبًّا=karena cinta',
  'قُمْتُ احْتِرَامًا لِلْأُسْتَاذِ',
  'Saya berdiri karena menghormati guru.',
  'Memakai fi’il sebagai maf’ul li ajlih.',
  'Jawaban untuk pertanyaan لِمَاذَا.',
  'لِمَاذَا سَافَرْتَ؟=Kenapa kamu bepergian?;سَافَرْتُ طَلَبًا لِلْعِلْمِ=Untuk mencari ilmu.;لِمَاذَا سَكَتَّ؟=Kenapa diam?;سَكَتُّ خَوْفًا=Karena takut.',
  ['اِجْتَهَدَ ___ فِي النَّجَاحِ', 'رَغْبَةً', 'رَغْبَةٌ;رَغِبَ', 'Masdar manshub.']
);
B2ar(
  68,
  'Keterangan penyerta',
  'Maf’ul ma’ah: isim manshub sesudah wawu yang berarti bersama.',
  'سِرْتُ=saya berjalan|النِّيلَ=sungai Nil (menyusuri)|الجَبَلَ=gunung|طُلُوعَ=terbit|الشَّاطِئَ=pantai|اِسْتَيْقَظْتُ=saya bangun',
  'سِرْتُ وَالنِّيلَ',
  'Saya berjalan menyusuri sungai Nil.',
  'Menyamakannya dengan wawu ‘athaf.',
  'Wawu ma’iyyah: yang sesudahnya tidak ikut berbuat.',
  'كَيْفَ مَشَيْتَ؟=Bagaimana kamu berjalan?;مَشَيْتُ وَالشَّاطِئَ=Menyusuri pantai.;مَتَى اسْتَيْقَظْتَ؟=Kapan bangun?;اِسْتَيْقَظْتُ وَطُلُوعَ الفَجْرِ=Bersamaan terbit fajar.',
  ['سِرْتُ وَ___', 'الجَبَلَ', 'الجَبَلُ;الجَبَلِ', 'Maf’ul ma’ah manshub.']
);
B2ar(
  69,
  'Keterangan waktu tempat',
  'Maf’ul fih: zharaf zaman dan makan yang manshub.',
  'اليَوْمَ=hari ini|غَدًا=besok|لَيْلًا=malam hari|صَبَاحًا=pagi hari|عِنْدَ=di sisi|وَرَاءَ=di belakang',
  'أُسَافِرُ غَدًا',
  'Saya bepergian besok.',
  'Menyebut zharaf dengan rafa’ saat menjadi keterangan.',
  'Bermakna فِي yang tidak diucapkan.',
  'مَتَى تَدْرُسُ؟=Kapan kamu belajar?;أَدْرُسُ لَيْلًا=Malam hari.;أَيْنَ جَلَسْتَ؟=Di mana duduk?;جَلَسْتُ وَرَاءَ الأُسْتَاذِ=Di belakang guru.',
  ['صُمْتُ ___ الخَمِيسِ', 'يَوْمَ', 'يَوْمُ;يَوْمٍ', 'Zharaf manshub.']
);
B2ar(
  70,
  'Verba berhuruf illat',
  'Fi’il mu’tall mengandung wawu, ya’, atau alif sebagai huruf asal.',
  'وَعَدَ=berjanji|قَالَ=berkata|بَاعَ=menjual|دَعَا=memanggil|رَمَى=melempar|وَقَى=melindungi',
  'قَالَ، يَقُولُ، قُلْ',
  'Berkata, sedang berkata, katakan.',
  'Mengatakan لَمْ يَقُولْ.',
  'Huruf illat di tengah gugur saat jazm.',
  'مَاذَا قُلْتَ؟=Apa yang kamu katakan?;قُلْتُ الحَقَّ=Saya mengatakan yang benar.;هَلْ بِعْتَ البَيْتَ؟=Sudah menjual rumah?;لَمْ أَبِعْهُ=Saya belum menjualnya.',
  ['لَمْ ___ شَيْئًا', 'يَقُلْ', 'يَقُولْ;يَقُولُ', 'Wawu gugur.']
);
B2ar(
  71,
  'Isim tanpa tanwin',
  'Mamnu’ min ash-sharf tidak bertanwin dan jarr dengan fathah.',
  'أَحْمَدُ=Ahmad|إِبْرَاهِيمُ=Ibrahim|فَاطِمَةُ=Fatimah|مَكَّةُ=Makkah|مَسَاجِدُ=masjid-masjid|عُمَرُ=Umar',
  'سَلَّمْتُ عَلَى أَحْمَدَ',
  'Saya memberi salam kepada Ahmad.',
  'Membaca إِلَى مَكَّةِ.',
  'Jika diberi ال atau menjadi mudhaf, jarr dengan kasrah.',
  'إِلَى أَيْنَ؟=Mau ke mana?;إِلَى مَكَّةَ=Ke Makkah.;مَعَ مَنْ؟=Bersama siapa?;مَعَ إِبْرَاهِيمَ=Bersama Ibrahim.',
  ['صَلَّيْتُ فِي ___ كَثِيرَةٍ', 'مَسَاجِدَ', 'مَسَاجِدٍ;مَسَاجِدِ', 'Jarr dengan fathah.']
);
B2ar(
  72,
  'Kalimat syarat',
  'إِنْ menjazmkan dua fi’il: syarat dan jawabnya.',
  'إِنْ=jika|مَنْ=barang siapa|مَهْمَا=apa pun|مَتَى=kapan saja|أَيْنَمَا=di mana pun|إِذَا=apabila',
  'إِنْ تَجْتَهِدْ تَنْجَحْ',
  'Jika kamu rajin, kamu lulus.',
  'Mengatakan إِنْ تَجْتَهِدُ.',
  'إِذَا tidak menjazmkan.',
  'هَلْ سَتَأْتِي؟=Apakah kamu akan datang?;إِنْ تَدْعُنِي آتِ=Jika kamu mengundangku, saya datang.;أَيْنَ تَجْلِسُ؟=Di mana kamu duduk?;أَيْنَمَا تَجْلِسْ أَجْلِسْ=Di mana pun kamu duduk.',
  ['مَنْ يَزْرَعْ ___', 'يَحْصُدْ', 'يَحْصُدُ;يَحْصُدَ', 'Jawab syarat majzum.']
);
B2ar(
  73,
  'Nama waktu tempat',
  'Isim zaman dan makan berpola مَفْعَل atau مَفْعِل.',
  'مَكْتَبٌ=kantor|مَلْعَبٌ=lapangan|مَجْلِسٌ=majelis|مَوْعِدٌ=waktu janji|مَغْرِبٌ=waktu terbenam|مَدْخَلٌ=pintu masuk',
  'المَلْعَبُ وَاسِعٌ',
  'Lapangannya luas.',
  'Membaca مَجْلَسٌ.',
  'Mudhari’ berkasrah ‘ain menghasilkan مَفْعِل.',
  'أَيْنَ تَلْعَبُونَ؟=Di mana kalian bermain?;فِي المَلْعَبِ=Di lapangan.;مَتَى المَوْعِدُ؟=Kapan janjinya?;بَعْدَ المَغْرِبِ=Sesudah Magrib.',
  ['أَعْمَلُ فِي ___', 'المَكْتَبِ', 'الكَاتِبِ;المَكْتُوبِ', 'Tempat menulis.']
);
B2ar(
  74,
  'Nama alat',
  'Isim alat antara lain berpola مِفْعَال، مِفْعَل، مِفْعَلَة.',
  'مِفْتَاحٌ=kunci|مِنْشَارٌ=gergaji|مِبْرَدٌ=kikir|مِكْنَسَةٌ=sapu|مِسْطَرَةٌ=penggaris|مِيزَانٌ=timbangan',
  'فَتَحْتُ البَابَ بِالمِفْتَاحِ',
  'Saya membuka pintu dengan kunci.',
  'Mengira semua nama alat mengikuti pola.',
  'Sebagian alat jamid, seperti سِكِّينٌ.',
  'بِمَ تَكْنُسُ؟=Dengan apa kamu menyapu?;بِالمِكْنَسَةِ=Dengan sapu.;هَلْ عِنْدَكَ مِسْطَرَةٌ؟=Punya penggaris?;نَعَمْ، تَفَضَّلْ=Ya, silakan.',
  ['قَطَعَ النَّجَّارُ الخَشَبَ بِ___', 'المِنْشَارِ', 'المِكْنَسَةِ;المِيزَانِ', 'Alat memotong kayu.']
);
B2ar(
  75,
  'Berita',
  'Berita resmi sering diawali أَعْلَنَ atau أَفَادَ.',
  'خَبَرٌ=berita|صَحِيفَةٌ=surat kabar|مَصْدَرٌ=sumber|أَعْلَنَ=mengumumkan|حُكُومَةٌ=pemerintah|عَاجِلٌ=terkini mendesak',
  'أَعْلَنَتِ الحُكُومَةُ القَرَارَ',
  'Pemerintah mengumumkan keputusan.',
  'Mengatakan أَعْلَنَ الحُكُومَةُ.',
  'Sesuaikan gender fi’il dengan fa’il.',
  'هَلْ سَمِعْتَ الخَبَرَ؟=Sudah dengar beritanya?;نَعَمْ، قَرَأْتُهُ فِي الصَّحِيفَةِ=Ya, di koran.;مَا المَصْدَرُ؟=Apa sumbernya?;مَصْدَرٌ رَسْمِيٌّ=Sumber resmi.',
  ['___ الوَزَارَةُ الخَبَرَ', 'نَشَرَتِ', 'نَشَرَ;نَشَرُوا', 'Fa’il muannats.']
);
B2ar(
  76,
  'Dialog',
  'Buka pendapat dengan فِي رَأْيِي, lalu setuju atau tidak.',
  'رَأْيٌ=pendapat|أُوَافِقُ=saya setuju|أُخَالِفُ=saya tidak setuju|رُبَّمَا=mungkin|طَبْعًا=tentu|عَفْوًا=maaf',
  'أَنَا أُوَافِقُكَ',
  'Saya setuju denganmu.',
  'Mengatakan أَنَا مُوَافِقٌ مَعَكَ.',
  'أُوَافِقُكَ tanpa مَعَ.',
  'مَا رَأْيُكَ؟=Apa pendapatmu?;فِي رَأْيِي هٰذَا مُفِيدٌ=Menurut saya ini bermanfaat.;هَلْ تُوَافِقُنِي؟=Kamu setuju denganku?;طَبْعًا، أُوَافِقُكَ=Tentu.',
  ['فِي ___ هٰذَا صَحِيحٌ', 'رَأْيِي', 'رُبَّمَا;طَبْعًا', 'Menurut pendapatku.']
);

// Dalil B2 Arab: matan disalin otomatis dari naskah OpenITI.
Object.assign(DALIL, {
  ar73: ['', '', '', '', '', ''],
  ar74: ['', '', '', '', '', ''],
  ar75: ['', '', '', '', '', ''],
  ar76: ['', '', '', '', '', ''],
  ar66: [
    'المصدر: هو الاسم المنصوب, الذي يجيء ثالثا في تصريف الفعل، نحو: ضرب يضرب ضربا',
    'Masdar: isim manshub yang berada di urutan ketiga tashrif fi’il.',
    'المفعول المطلق وهو المصدر الفضلة المؤكدة لعامله أو المبين لنوعه أو عدده',
    'Maf’ul muthlaq: masdar tambahan yang menguatkan amilnya atau menjelaskan jenis atau bilangannya.',
    'المصدر اسم ما سوى الزمان من * مدلولي الفعل كأمن من أمن',
    'Masdar adalah nama peristiwa, satu dari dua kandungan fi’il selain waktu.'
  ],
  ar67: [
    'وهو: الاسم المنصوب الذي يذكر بيانا لسبب وقوع الفعل، نحو قولك: "قام زيد إجلالا لعمرو" و"قصدتك ابتغاء معروفك"',
    'Isim manshub yang menjelaskan sebab terjadinya perbuatan.',
    'ويسمى المفعول لأجله والمفعول له وهو الاسم المنصوب الذي يذكر بيانا لسبب وقوع الفعل',
    'Isim manshub penjelas sebab terjadinya perbuatan.',
    'ينصب مفعولا له المصدر إن * أبان تعليلا كحد شكرا ودن',
    'Masdar dinashabkan sebagai maf’ul lah bila menjelaskan alasan.'
  ],
  ar68: [
    'وهو: الاسم المنصوب الذي يذكر لبيان من فعل معه الفعل، نحو قولك: "جاء الأمير والجيش" و"استوى الماء والخشبة"',
    'Isim manshub yang menjelaskan bersama siapa perbuatan dilakukan.',
    'المفعول معه: هو الاسم المنصوب الذي يذكر بعد واو بمعنى مع لبيان من فعل معه الفعل مسبوقا بجملة فيها فعل أو اسم فيه معنى الفعل وحروفه',
    'Isim manshub sesudah wawu bermakna bersama, didahului fi’il atau yang semakna.',
    'ينصب تالي الواو مفعولا معه * في نحو سيري والطريق مسرعه',
    'Kata sesudah wawu dinashabkan sebagai maf’ul ma’ah.'
  ],
  ar69: [
    'ظرف الزمان هو: اسم الزمان المنصوب بتقدير "في"',
    'Zharaf zaman: isim waktu yang manshub dengan makna fi.',
    '',
    '',
    'الظرف وقت أو مكان ضمنا * في باطراد كهنا امكث أزمنا',
    'Zharaf adalah waktu atau tempat yang mengandung makna fi secara tetap.'
  ],
  ar70: [
    'وأما الحذف فيكون علامة للجزم في الفعل المضارع المعتل الآخر',
    'Penghapusan menjadi tanda jazm pada mudhari’ yang berakhiran huruf illat.',
    'إلا المعتل فعلى حذف حرف العلة',
    'Pada fi’il mu’tall, tandanya membuang huruf illat.',
    'وأي فعل آخر منه ألف * أو واو او ياء فمعتلا عرف',
    'Fi’il yang berakhir alif, wawu, atau ya’ dikenal sebagai mu’tall.'
  ],
  ar71: [
    'وأما الفتحة: فتكون علامة للخفض في الاسم الذي لا ينصرف',
    'Fathah menjadi tanda khafadh pada isim yang tidak bertanwin.',
    'الاسم الذي لا ينصرف فيه علتان من علل تسع او واحدة تقوم مقام العلتين',
    'Isim ghairu munsharif memiliki dua dari sembilan sebab, atau satu yang setara dua.',
    'الصرف تنوين أتى مبينا * معنى به يكون الاسم أمكنا',
    'Sharf adalah tanwin yang menunjukkan isim itu lebih kuat keisimannya.'
  ],
  ar72: [
    'والجوازم ثمانية عشر، وهي: لم، لما، ألم، ألما، ولام الأمر والدعاء، و"لا" في النهي والدعاء، وان، وما، ومن، ومهما',
    'Penjazm ada delapan belas, di antaranya lam, in, man, dan mahma.',
    'أو جازم فيجزمه',
    'Atau (didahului) penjazm, maka ia menjazmkannya.',
    'واجزم بإن  ومن وما ومهما * أي متى أيان أين إذ ما',
    'Jazmkan dengan in, man, ma, mahma, dan saudaranya.'
  ]
});
