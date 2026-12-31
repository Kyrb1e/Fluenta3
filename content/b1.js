// B1 Inggris: lengkapi 3 pelajaran lama, tambah 12 unit.
D(
  'en3',
  'have atau has lalu verba bentuk ketiga.',
  'Have you ever been to Bali?=Pernah ke Bali?;Yes, I have been there twice.=Ya, dua kali.;Has she finished?=Sudahkah dia selesai?;Not yet.=Belum.',
  'ever=pernah|never=belum pernah|already=sudah|yet=belum|just=baru saja|since=sejak'
);
D(
  'en17',
  'If + present, lalu will + verba dasar.',
  'What will you do if it rains?=Kalau hujan kamu akan apa?;If it rains, I will stay home.=Kalau hujan, saya di rumah.;Will you call me?=Kamu akan meneleponku?;I will if I have time.=Ya, kalau sempat.',
  'if=jika|unless=kecuali jika|will=akan|happen=terjadi|chance=peluang|result=hasil'
);
D(
  'en9',
  'be lalu verba bentuk ketiga.',
  'Where was this made?=Ini dibuat di mana?;It was made in Jepara.=Dibuat di Jepara.;Is English spoken here?=Apakah di sini dipakai bahasa Inggris?;Yes, it is.=Ya.',
  'made=dibuat|built=dibangun|sold=dijual|spoken=diucapkan|written=ditulis|produced=diproduksi'
);

const B1 = (n, unit, info, kata, ex, arti, salah, tip, dialog, soal) =>
  M_('en', n, 'B1', unit, info, kata, ex, arti, salah, tip, dialog, soal);
B1(
  65,
  'Masih berlangsung',
  'have been + verba-ing untuk kegiatan sejak dulu sampai sekarang.',
  'for=selama|since=sejak|lately=akhir-akhir ini|all day=sepanjang hari|recently=baru-baru ini|how long=berapa lama',
  'I have been waiting for an hour.',
  'Saya sudah menunggu satu jam.',
  'Mengatakan “I am waiting since morning”.',
  'for untuk lama waktu, since untuk titik awal.',
  'How long have you been studying?=Sudah berapa lama kamu belajar?;I have been studying for two hours.=Sudah dua jam.;Why are you tired?=Kenapa kamu lelah?;I have been running.=Saya habis berlari.',
  ['She has been working ___ Monday.', 'since', 'for;from', 'Titik awal memakai since.']
);
B1(
  66,
  'Lampau sebelum lampau',
  'had + verba bentuk ketiga untuk kejadian yang lebih dulu.',
  'before=sebelum|after=sesudah|by the time=pada saat|earlier=sebelumnya|already left=sudah pergi|until then=sampai saat itu',
  'The train had left before I arrived.',
  'Kereta sudah berangkat sebelum saya tiba.',
  'Memakai had untuk satu kejadian tunggal.',
  'Kejadian pertama memakai had.',
  'Why were you late?=Kenapa kamu terlambat?;I had missed the bus.=Saya tertinggal bus.;Had you eaten?=Sudah makan waktu itu?;No, I had not.=Belum.',
  ['When we arrived, the film ___ started.', 'had', 'has;have', 'Lebih dulu dari arrived.']
);
B1(
  67,
  'Dulu biasa',
  'used to + verba dasar untuk kebiasaan yang sudah berhenti.',
  'used to=dulu biasa|childhood=masa kecil|anymore=lagi|in those days=pada masa itu|habit=kebiasaan|quit=berhenti',
  'I used to play marbles.',
  'Dulu saya biasa bermain kelereng.',
  'Mengatakan “I use to”.',
  'Sesudah didn’t tulis use to.',
  'Did you use to live here?=Dulu kamu tinggal di sini?;Yes, I used to.=Ya, dulu.;Do you still play chess?=Masih main catur?;Not anymore.=Tidak lagi.',
  ['He didn’t ___ to smoke.', 'use', 'used;using', 'Sesudah didn’t bentuk dasar.']
);
B1(
  68,
  'Verba frasa',
  'Verba ditambah partikel membentuk arti baru.',
  'give up=menyerah|look after=merawat|turn off=mematikan|find out=mengetahui|run out of=kehabisan|put off=menunda',
  'Please turn off the light.',
  'Tolong matikan lampu.',
  'Menerjemahkan kata per kata.',
  'Kata ganti di tengah: turn it off.',
  'Why did you stop?=Kenapa berhenti?;We ran out of fuel.=Kami kehabisan bahan bakar.;Who looks after your cat?=Siapa merawat kucingmu?;My sister does.=Adikku.',
  ['Don’t ___ up.', 'give', 'put;look', 'give up berarti menyerah.']
);
B1(
  69,
  'Tanya penegas',
  'Kalimat positif diikuti tanya negatif, dan sebaliknya.',
  'isn’t it=bukan|aren’t you=bukankah kamu|don’t you=bukankah kamu (rutin)|did they=apakah mereka|right=benar|agree=setuju',
  'You are a student, aren’t you?',
  'Kamu mahasiswa, bukan?',
  'Memakai “isn’t it” untuk semua kalimat.',
  'Ulangi kata bantu dari kalimat utama.',
  'It is hot, isn’t it?=Panas, ya?;Yes, it is.=Ya.;You didn’t lock the door, did you?=Kamu tidak mengunci pintu, kan?;I did.=Saya kunci.',
  ['She can swim, ___ she?', 'can’t', 'isn’t;doesn’t', 'Ulangi can.']
);
B1(
  70,
  'Kata penghubung',
  'because, so, although, however menghubungkan gagasan.',
  'because=karena|so=jadi|although=meskipun|however=namun|in addition=selain itu|therefore=oleh sebab itu',
  'Although it was late, we continued.',
  'Meskipun sudah larut, kami lanjut.',
  'Memakai although dan but sekaligus.',
  'however berdiri di awal kalimat baru.',
  'Why did you go?=Kenapa kamu pergi?;Because I was bored.=Karena saya bosan.;Was it expensive?=Apakah mahal?;Yes, however it was good.=Ya, namun bagus.',
  ['I was tired, ___ I slept.', 'so', 'because;although', 'Menyatakan akibat.']
);
B1(
  71,
  'Berpendapat',
  'Awali pendapat dengan I think atau In my opinion.',
  'opinion=pendapat|believe=meyakini|agree=setuju|disagree=tidak setuju|reason=alasan|point=pokok pikiran',
  'In my opinion, it is useful.',
  'Menurut saya, itu berguna.',
  'Mengatakan “I am agree”.',
  'agree adalah verba: I agree.',
  'What do you think?=Bagaimana menurutmu?;I think it is a good idea.=Menurutku ide bagus.;Do you agree?=Kamu setuju?;I see your point, but I disagree.=Saya paham, tetapi tidak setuju.',
  ['I ___ with you.', 'agree', 'am agree;agreeing', 'agree adalah verba.']
);
B1(
  72,
  'Bercerita',
  'Susun cerita dengan first, then, suddenly, finally.',
  'first=pertama|then=lalu|suddenly=tiba-tiba|meanwhile=sementara itu|finally=akhirnya|in the end=pada akhirnya',
  'Suddenly, the lights went out.',
  'Tiba-tiba lampu padam.',
  'Mencampur waktu kini dan lampau.',
  'Latar memakai past continuous.',
  'What happened next?=Lalu apa yang terjadi?;Then we heard a noise.=Lalu kami mendengar suara.;How did it end?=Bagaimana akhirnya?;In the end, it was only a cat.=Ternyata hanya kucing.',
  ['We ___ a noise suddenly.', 'heard', 'hear;have hear', 'Cerita lampau.']
);
B1(
  73,
  'Pekerjaan',
  'Sebut tugas dengan responsible for + verba-ing.',
  'job=pekerjaan|salary=gaji|colleague=rekan kerja|deadline=tenggat|interview=wawancara|apply=melamar',
  'I am responsible for planning.',
  'Saya bertanggung jawab atas perencanaan.',
  'Mengatakan “a work”.',
  'job terhitung, work tidak.',
  'What do you do?=Apa pekerjaanmu?;I work as a designer.=Saya desainer.;Why are you busy?=Kenapa sibuk?;I have a deadline.=Ada tenggat.',
  ['I want to ___ for the job.', 'apply', 'applicate;appeal', 'apply for berarti melamar.']
);
B1(
  74,
  'Perjalanan',
  'Bedakan travel, trip, dan journey.',
  'trip=perjalanan singkat|journey=perjalanan (proses)|luggage=bagasi|book=memesan|delay=penundaan|abroad=luar negeri',
  'We booked a room online.',
  'Kami memesan kamar daring.',
  'Mengatakan “go to abroad”.',
  'go abroad tanpa to.',
  'Have you booked the hotel?=Sudah pesan hotel?;Yes, last week.=Sudah, minggu lalu.;Is there a delay?=Ada penundaan?;Yes, about an hour.=Ya, sekitar sejam.',
  ['She wants to go ___.', 'abroad', 'to abroad;the abroad', 'Tanpa preposisi.']
);
B1(
  75,
  'Pendidikan',
  'take an exam berarti ikut ujian, pass berarti lulus.',
  'exam=ujian|pass=lulus|fail=gagal|lecture=kuliah|assignment=tugas|scholarship=beasiswa',
  'I passed the exam.',
  'Saya lulus ujian.',
  'Mengartikan take an exam sebagai lulus.',
  'fail adalah lawan pass.',
  'Did you pass?=Kamu lulus?;Yes, I did.=Ya.;What are you working on?=Sedang mengerjakan apa?;An assignment for tomorrow.=Tugas untuk besok.',
  ['I will ___ an exam tomorrow.', 'take', 'do pass;make', 'take an exam.']
);
B1(
  76,
  'Surel santai',
  'Salam Hi, isi singkat, penutup Best atau Cheers.',
  'attach=melampirkan|forward=meneruskan|invite=mengundang|let me know=kabari saya|by the way=omong-omong|cheers=salam',
  'Let me know if you can come.',
  'Kabari saya kalau bisa datang.',
  'Memakai “Dear Sir” untuk teman.',
  'Sesuaikan salam dengan keakraban.',
  'Did you get my email?=Sudah terima surelku?;Yes, thanks for the invite.=Sudah, terima kasih undangannya.;Can you send the photo?=Bisa kirim fotonya?;Sure, I have attached it.=Tentu, sudah saya lampirkan.',
  ['I have ___ the file.', 'attached', 'attach;attaching', 'have + verba ketiga.']
);

// B1 Jerman
D(
  'de5',
  'Dalam anak kalimat, verba berada di akhir.',
  'Warum lernst du Deutsch?=Kenapa kamu belajar bahasa Jerman?;Weil ich in Bonn studieren will.=Karena saya ingin kuliah di Bonn.;Weißt du, dass er krank ist?=Tahukah kamu dia sakit?;Nein, das wusste ich nicht.=Tidak, saya tidak tahu.',
  'weil=karena|dass=bahwa|wenn=jika|obwohl=meskipun|damit=supaya|ob=apakah'
);
D(
  'de10',
  'Gerak ke arah memakai Akkusativ, posisi diam memakai Dativ.',
  'Wohin stellst du die Vase?=Vasnya kamu taruh ke mana?;Ich stelle sie auf den Tisch.=Saya taruh ke atas meja.;Wo ist die Katze?=Di mana kucingnya?;Sie liegt unter dem Bett.=Di bawah ranjang.',
  'an=pada|auf=di atas|unter=di bawah|über=di atas (tidak menempel)|neben=di samping|zwischen=di antara'
);
D(
  'de16',
  'der dan das menjadi des, die menjadi der.',
  'Wessen Auto ist das?=Mobil siapa itu?;Das ist das Auto meines Onkels.=Itu mobil paman saya.;Trotz des Regens?=Meskipun hujan?;Ja, trotz des Regens.=Ya, meski hujan.',
  'wessen=milik siapa|trotz=meskipun ada|während=selama|wegen=karena|des Mannes=milik pria itu|der Frau=milik wanita itu'
);

const B1de = (n, unit, info, kata, ex, arti, salah, tip, dialog, soal) =>
  M_('de', n, 'B1', unit, info, kata, ex, arti, salah, tip, dialog, soal);
B1de(
  54,
  'Lampau tulis',
  'Präteritum dipakai dalam tulisan; sein, haben, dan modal juga dalam lisan.',
  'war=adalah (lampau)|hatte=punya (lampau)|ging=pergi (lampau)|kam=datang (lampau)|konnte=bisa (lampau)|sagte=berkata',
  'Er ging nach Hause.',
  'Dia pulang.',
  'Mengatakan “er gehte”.',
  'Verba kuat mengubah vokal.',
  'Wo warst du gestern?=Kemarin kamu di mana?;Ich war zu Hause.=Saya di rumah.;Warum kamst du nicht?=Kenapa tidak datang?;Ich hatte keine Zeit.=Saya tidak punya waktu.',
  ['Ich ___ gestern krank.', 'war', 'bin;wäre', 'Lampau dari sein.']
);
B1de(
  55,
  'Verba refleksif',
  'Verba dengan mich, dich, sich, uns, euch.',
  'sich freuen=gembira|sich waschen=membasuh diri|sich setzen=duduk|sich erinnern=ingat|sich beeilen=bergegas|sich ausruhen=beristirahat',
  'Ich freue mich.',
  'Saya gembira.',
  'Menghilangkan mich.',
  'Untuk er, sie, es dipakai sich.',
  'Erinnerst du dich an mich?=Kamu ingat saya?;Ja, ich erinnere mich.=Ya, saya ingat.;Beeil dich!=Cepat!;Ich komme schon.=Saya datang.',
  ['Er setzt ___.', 'sich', 'ihn;mich', 'er memakai sich.']
);
B1de(
  56,
  'Verba berpreposisi',
  'Verba tertentu berpasangan tetap dengan preposisi.',
  'warten auf=menunggu|denken an=memikirkan|sprechen über=membicarakan|träumen von=memimpikan|sich interessieren für=tertarik pada|teilnehmen an=mengikuti',
  'Ich warte auf den Bus.',
  'Saya menunggu bus.',
  'Mengatakan “warten für”.',
  'Hafalkan verba bersama preposisinya.',
  'Worauf wartest du?=Kamu menunggu apa?;Ich warte auf die Post.=Saya menunggu kiriman.;Woran denkst du?=Kamu memikirkan apa?;Ich denke an die Prüfung.=Saya memikirkan ujian.',
  ['Ich denke ___ dich.', 'an', 'auf;über', 'denken an.']
);
B1de(
  57,
  'Infinitif zu',
  'Sesudah versuchen atau vergessen: zu + infinitif di akhir.',
  'versuchen=mencoba|vergessen=lupa|hoffen=berharap|anfangen=mulai|aufhören=berhenti|um zu=untuk',
  'Ich versuche, früh zu schlafen.',
  'Saya mencoba tidur lebih awal.',
  'Memakai zu sesudah modal.',
  'Verba terpisah: anzurufen.',
  'Was hast du vergessen?=Kamu lupa apa?;Ich habe vergessen, dich anzurufen.=Saya lupa meneleponmu.;Wozu lernst du?=Untuk apa belajar?;Um die Prüfung zu bestehen.=Untuk lulus ujian.',
  ['Er hofft, bald ___ kommen.', 'zu', 'um;an', 'zu + infinitif.']
);
B1de(
  58,
  'Masa depan',
  'werden lalu infinitif di akhir.',
  'ich werde=saya akan|du wirst=kamu akan|er wird=dia akan|wir werden=kami akan|bald=segera|nächstes Jahr=tahun depan',
  'Ich werde Arzt.',
  'Saya akan menjadi dokter.',
  'Mengatakan “ich will” untuk ramalan.',
  'will berarti ingin.',
  'Was wirst du nächstes Jahr machen?=Tahun depan akan apa?;Ich werde in Wien arbeiten.=Saya akan bekerja di Wina.;Wird es regnen?=Akan hujan?;Es wird wohl regnen.=Mungkin hujan.',
  ['Du ___ das schaffen.', 'wirst', 'werde;wird', 'du wirst.']
);
B1de(
  59,
  'Klausa waktu',
  'als untuk satu kejadian lampau, wenn untuk berulang atau kini.',
  'als=ketika (sekali)|wenn=setiap kali|während=sementara|bevor=sebelum|nachdem=sesudah|seitdem=sejak itu',
  'Als ich klein war, spielte ich viel.',
  'Waktu kecil saya banyak bermain.',
  'Memakai wenn untuk satu kejadian lampau.',
  'Induk kalimat mulai dengan verba.',
  'Wann liest du?=Kapan kamu membaca?;Bevor ich schlafe.=Sebelum tidur.;Wann kam er?=Kapan dia datang?;Als wir beim Essen waren.=Ketika kami makan.',
  ['___ ich sechs war, zog ich um.', 'Als', 'Wenn;Wann', 'Satu kejadian lampau.']
);
B1de(
  60,
  'Tanya tidak langsung',
  'Kata tanya atau ob, lalu verba di akhir.',
  'wissen=tahu|fragen=bertanya|erklären=menjelaskan|sagen=mengatakan|ob=apakah|wann=kapan',
  'Ich weiß nicht, wo er ist.',
  'Saya tidak tahu dia di mana.',
  'Menaruh verba di posisi kedua.',
  'Tanya ya/tidak memakai ob.',
  'Weißt du, wann der Zug kommt?=Tahu kapan keretanya datang?;Nein, frag am Schalter.=Tidak, tanya di loket.;Kannst du mir sagen, ob er da ist?=Apakah dia ada?;Ja, er ist da.=Ya, ada.',
  ['Sag mir, wo du ___.', 'wohnst', 'wohne;wohnen du', 'Verba di akhir.']
);
B1de(
  61,
  'Pekerjaan',
  'Profesi disebut tanpa artikel.',
  'die Stelle=lowongan|das Gehalt=gaji|der Kollege=rekan kerja|die Besprechung=rapat|sich bewerben=melamar|die Erfahrung=pengalaman',
  'Ich bin Lehrer.',
  'Saya guru.',
  'Mengatakan “ich bin ein Lehrer”.',
  'als + profesi: Ich arbeite als Koch.',
  'Was machst du beruflich?=Apa pekerjaanmu?;Ich arbeite als Ingenieur.=Saya insinyur.;Hast du Erfahrung?=Punya pengalaman?;Ja, drei Jahre.=Ya, tiga tahun.',
  ['Sie arbeitet ___ Ärztin.', 'als', 'wie;für', 'als + profesi.']
);
B1de(
  62,
  'Perjalanan',
  'nach untuk kota dan negara tanpa artikel, in die untuk negara berartikel die.',
  'die Reise=perjalanan|das Gepäck=bagasi|buchen=memesan|der Flug=penerbangan|die Unterkunft=penginapan|das Ausland=luar negeri',
  'Wir fliegen in die Schweiz.',
  'Kami terbang ke Swiss.',
  'Mengatakan “nach die Schweiz”.',
  'nach Japan, tetapi in die Schweiz.',
  'Wohin reist ihr?=Kalian ke mana?;Wir reisen nach Italien.=Ke Italia.;Habt ihr schon gebucht?=Sudah pesan?;Ja, den Flug und das Hotel.=Sudah, tiket dan hotel.',
  ['Ich fahre ___ Berlin.', 'nach', 'in die;zu', 'Kota memakai nach.']
);
B1de(
  63,
  'Pendidikan',
  'eine Prüfung bestehen berarti lulus ujian.',
  'die Prüfung=ujian|bestehen=lulus|durchfallen=gagal|das Studium=masa kuliah|die Vorlesung=kuliah|das Stipendium=beasiswa',
  'Ich habe die Prüfung bestanden.',
  'Saya lulus ujian.',
  'Mengatakan “die Prüfung gepasst”.',
  'Ujian: eine Prüfung schreiben.',
  'Was studierst du?=Kamu kuliah apa?;Ich studiere Physik.=Fisika.;Hast du bestanden?=Lulus?;Ja, zum Glück.=Ya, syukurlah.',
  ['Er ist leider ___.', 'durchgefallen', 'durchfallen;bestanden gehabt', 'Partisip dengan sein.']
);
B1de(
  64,
  'Bercerita',
  'zuerst, dann, plötzlich, schließlich mengurutkan cerita.',
  'zuerst=mula-mula|danach=sesudah itu|plötzlich=tiba-tiba|schließlich=akhirnya|damals=waktu itu|eines Tages=suatu hari',
  'Plötzlich ging das Licht aus.',
  'Tiba-tiba lampu padam.',
  'Menaruh subjek sesudah plötzlich sebelum verba.',
  'Verba tetap di posisi kedua.',
  'Was ist dann passiert?=Lalu apa yang terjadi?;Dann klopfte jemand.=Lalu ada yang mengetuk.;Und am Ende?=Akhirnya?;Schließlich war es nur der Nachbar.=Ternyata tetangga.',
  ['Dann ___ er nach Hause.', 'ging', 'er ging;gehen', 'Verba posisi kedua.']
);
B1de(
  65,
  'Surel',
  'Resmi: Sehr geehrte; santai: Liebe atau Hallo.',
  'der Betreff=subjek surel|der Anhang=lampiran|schicken=mengirim|antworten=membalas|die Einladung=undangan|Viele Grüße=salam',
  'Im Anhang finden Sie das Foto.',
  'Foto terlampir.',
  'Menulis “Liebe” untuk orang tak dikenal.',
  'Penutup santai: Viele Grüße.',
  'Hast du meine E-Mail bekommen?=Sudah terima surelku?;Ja, danke für die Einladung.=Sudah, terima kasih undangannya.;Kommst du?=Kamu datang?;Ich antworte dir morgen.=Saya jawab besok.',
  ['Ich schicke ___ das Bild.', 'dir', 'dich;du', 'Penerima: Dativ.']
);

// B1 Arab
D(
  'ar3',
  'Mudhaf tanpa ال dan tanwin; mudhaf ilaih majrur.',
  'كِتَابُ مَنْ هٰذَا؟=Buku siapa ini?;هٰذَا كِتَابُ الطَّالِبِ=Ini buku siswa itu.;أَيْنَ بَابُ المَسْجِدِ؟=Di mana pintu masjid?;هُوَ هُنَاكَ=Di sana.',
  'مِفْتَاحُ البَيْتِ=kunci rumah|بَابُ المَسْجِدِ=pintu masjid|اِسْمُ الوَلَدِ=nama anak|مُدِيرُ المَدْرَسَةِ=kepala sekolah|غُرْفَةُ النَّوْمِ=kamar tidur|يَوْمُ الجُمُعَةِ=hari Jumat'
);
D(
  'ar4',
  'Kana merafa’kan isimnya dan menashabkan khabarnya.',
  'كَيْفَ كَانَ الاِمْتِحَانُ؟=Bagaimana ujiannya?;كَانَ الاِمْتِحَانُ سَهْلًا=Ujiannya mudah.;هَلْ أَصْبَحَ الجَوُّ بَارِدًا؟=Apakah cuaca menjadi dingin?;نَعَمْ، أَصْبَحَ بَارِدًا=Ya, menjadi dingin.',
  'كَانَ=adalah (lampau)|أَصْبَحَ=menjadi (pagi)|أَمْسَى=menjadi (sore)|صَارَ=menjadi|لَيْسَ=bukan|مَا زَالَ=masih'
);
D(
  'ar10',
  'Na’at mengikuti i’rab, gender, jumlah, dan ketentuan man’ut.',
  'أَيَّ قَلَمٍ تُرِيدُ؟=Pena mana yang kamu mau?;أُرِيدُ القَلَمَ الأَحْمَرَ=Saya mau pena merah.;مَنْ هٰذَا؟=Siapa ini?;هٰذَا رَجُلٌ كَرِيمٌ=Ini lelaki dermawan.',
  'كَرِيمٌ=dermawan|طَوِيلٌ=tinggi|قَصِيرٌ=pendek|مُجْتَهِدٌ=rajin|جَمِيلٌ=indah|نَافِعٌ=bermanfaat'
);
D(
  'ar16',
  'Isim fa’il tsulatsi berpola فَاعِلٌ.',
  'مَنِ الكَاتِبُ؟=Siapa penulisnya?;الكَاتِبُ أَخِي=Penulisnya saudaraku.;هَلْ أَنْتَ صَائِمٌ؟=Kamu berpuasa?;نَعَمْ، أَنَا صَائِمٌ=Ya.',
  'كَاتِبٌ=penulis|قَارِئٌ=pembaca|صَائِمٌ=orang berpuasa|سَائِقٌ=sopir|حَارِسٌ=penjaga|زَارِعٌ=penanam'
);
D(
  'ar17',
  'Isim maf’ul tsulatsi berpola مَفْعُولٌ.',
  'هَلِ البَابُ مَفْتُوحٌ؟=Apakah pintunya terbuka?;لَا، هُوَ مُغْلَقٌ=Tidak, tertutup.;أَيْنَ الرِّسَالَةُ المَكْتُوبَةُ؟=Di mana surat yang ditulis itu?;هِيَ عَلَى المَكْتَبِ=Di atas meja.',
  'مَكْتُوبٌ=ditulis|مَقْرُوءٌ=dibaca|مَعْرُوفٌ=dikenal|مَشْهُورٌ=terkenal|مَكْسُورٌ=pecah|مَمْنُوعٌ=dilarang'
);
D(
  'ar18',
  'Masdar tsulatsi banyak yang harus dihafal.',
  'مَاذَا تُحِبُّ؟=Kamu suka apa?;أُحِبُّ القِرَاءَةَ=Saya suka membaca.;وَمَاذَا يُحِبُّ أَخُوكَ؟=Saudaramu suka apa?;يُحِبُّ السِّبَاحَةَ=Dia suka berenang.',
  'قِرَاءَةٌ=membaca|كِتَابَةٌ=menulis|سِبَاحَةٌ=berenang|دُخُولٌ=masuk|خُرُوجٌ=keluar|فَهْمٌ=pemahaman'
);
D(
  'ar22',
  'أَنْ dan لَنْ menashabkan; لَمْ menjazmkan.',
  'مَاذَا تُرِيدُ أَنْ تَفْعَلَ؟=Kamu ingin melakukan apa?;أُرِيدُ أَنْ أَنَامَ=Saya ingin tidur.;هَلْ كَتَبْتَ؟=Sudah menulis?;لَمْ أَكْتُبْ بَعْدُ=Saya belum menulis.',
  'أَنْ=untuk (sebelum verba)|لَنْ=tidak akan|كَيْ=agar|لَمْ=belum|لَمَّا=belum juga|لَا تَفْعَلْ=jangan lakukan'
);

const B1ar = (n, unit, info, kata, ex, arti, salah, tip, dialog, soal) =>
  M_('ar', n, 'B1', unit, info, kata, ex, arti, salah, tip, dialog, soal);
B1ar(
  58,
  'Verba tambahan',
  'Fi’il mazid mendapat huruf tambahan yang mengubah makna.',
  'عَلَّمَ=mengajar|تَعَلَّمَ=belajar|أَخْرَجَ=mengeluarkan|اِسْتَخْرَجَ=menggali keluar|شَاهَدَ=menyaksikan|اِجْتَمَعَ=berkumpul',
  'تَعَلَّمْتُ العَرَبِيَّةَ',
  'Saya telah belajar bahasa Arab.',
  'Tertukar عَلَّمَ dan تَعَلَّمَ.',
  'Cari tiga huruf asalnya.',
  'مَنْ عَلَّمَكَ؟=Siapa yang mengajarimu?;عَلَّمَنِي أَبِي=Ayahku.;أَيْنَ اجْتَمَعْتُمْ؟=Di mana kalian berkumpul?;اِجْتَمَعْنَا فِي المَسْجِدِ=Di masjid.',
  ['الأُسْتَاذُ ___ الطُّلَّابَ', 'عَلَّمَ', 'تَعَلَّمَ;عَلِمَ', 'Mengajar orang lain.']
);
B1ar(
  59,
  'Lima isim',
  'أَبٌ، أَخٌ، حَمٌ، فُو، ذُو: rafa’ dengan wawu, nashab alif, jarr ya’.',
  'أَبُوكَ=ayahmu (rafa’)|أَبَاكَ=ayahmu (nashab)|أَبِيكَ=ayahmu (jarr)|أَخُوكَ=saudaramu|ذُو مَالٍ=berharta|فُوكَ=mulutmu',
  'جَاءَ أَبُوكَ',
  'Ayahmu datang.',
  'Mengatakan رَأَيْتُ أَبُوكَ.',
  'Syaratnya mudhaf kepada selain ya’ mutakallim.',
  'هَلْ رَأَيْتَ أَخَاكَ؟=Sudah melihat saudaramu?;نَعَمْ، رَأَيْتُ أَخِي=Ya.;أَيْنَ أَبُوكَ؟=Di mana ayahmu?;أَبِي فِي العَمَلِ=Ayahku di tempat kerja.',
  ['سَلَّمْتُ عَلَى ___', 'أَبِيكَ', 'أَبُوكَ;أَبَاكَ', 'Sesudah huruf jar pakai ya’.']
);
B1ar(
  60,
  'Lima fi’il',
  'Rafa’ dengan tetapnya nun, nashab dan jazm dengan membuangnya.',
  'يَفْعَلَانِ=mereka berdua melakukan|تَفْعَلَانِ=kalian berdua melakukan|يَفْعَلُونَ=mereka melakukan|تَفْعَلُونَ=kalian melakukan|تَفْعَلِينَ=kamu (pr) melakukan|لَنْ يَفْعَلُوا=mereka tidak akan melakukan',
  'هُمْ يَكْتُبُونَ',
  'Mereka menulis.',
  'Mengatakan لَمْ يَكْتُبُونَ.',
  'Nun hilang sesudah لَمْ dan لَنْ.',
  'مَاذَا تَفْعَلُونَ؟=Kalian sedang apa?;نَقْرَأُ القُرْآنَ=Kami membaca Al-Qur’an.;هَلْ ذَهَبَ الأَوْلَادُ؟=Apakah anak-anak sudah pergi?;لَمْ يَذْهَبُوا=Belum.',
  ['الطَّالِبَانِ ___', 'يَدْرُسَانِ', 'يَدْرُسُونَ;يَدْرُسُ', 'Subjek dua orang.']
);
B1ar(
  61,
  'Timbangan sharaf',
  'Huruf ف ع ل mewakili tiga huruf asal.',
  'فَعَلَ=pola madhi|يَفْعُلُ=pola mudhari’|فَاعِلٌ=pola pelaku|مَفْعُولٌ=pola yang dikenai|مَفْعَلٌ=pola tempat|مِفْعَالٌ=pola alat',
  'وَزْنُ كَتَبَ فَعَلَ',
  'Timbangan kataba ialah fa’ala.',
  'Menghitung huruf tambahan sebagai asal.',
  'Huruf tambahan ditulis apa adanya di timbangan.',
  'مَا وَزْنُ مَكْتُوبٍ؟=Apa wazan maktub?;وَزْنُهُ مَفْعُولٌ=Wazannya maf’ul.;وَمَا أَصْلُهُ؟=Apa asalnya?;الكَافُ وَالتَّاءُ وَالبَاءُ=Kaf, ta, dan ba.',
  ['وَزْنُ عَالِمٍ ___', 'فَاعِلٌ', 'مَفْعُولٌ;فَعِيلٌ', 'Ada alif sesudah huruf pertama.']
);
B1ar(
  62,
  'Pekerjaan',
  'Profesi banyak memakai pola fa’’aal.',
  'مُهَنْدِسٌ=insinyur|خَبَّازٌ=tukang roti|نَجَّارٌ=tukang kayu|فَلَّاحٌ=petani|تَاجِرٌ=pedagang|رَاتِبٌ=gaji',
  'أَعْمَلُ مُهَنْدِسًا',
  'Saya bekerja sebagai insinyur.',
  'Mengatakan أَعْمَلُ مُهَنْدِسٌ.',
  'Profesi sesudah أَعْمَلُ manshub.',
  'مَا مِهْنَتُكَ؟=Apa profesimu?;أَنَا تَاجِرٌ=Saya pedagang.;أَيْنَ يَعْمَلُ النَّجَّارُ؟=Di mana tukang kayu bekerja?;يَعْمَلُ فِي الوَرْشَةِ=Di bengkel.',
  ['يَزْرَعُ ___ الأُرْزَ', 'الفَلَّاحُ', 'الخَبَّازُ;التَّاجِرُ', 'Petani menanam.']
);
B1ar(
  63,
  'Pendidikan',
  'نَجَحَ فِي berarti lulus.',
  'جَامِعَةٌ=universitas|اِمْتِحَانٌ=ujian|نَجَحَ=lulus|رَسَبَ=gagal|مُحَاضَرَةٌ=kuliah|وَاجِبٌ=tugas',
  'نَجَحْتُ فِي الاِمْتِحَانِ',
  'Saya lulus ujian.',
  'Menghilangkan فِي.',
  'رَسَبَ lawan نَجَحَ.',
  'أَيْنَ تَدْرُسُ؟=Kamu belajar di mana?;أَدْرُسُ فِي الجَامِعَةِ=Di universitas.;هَلْ كَتَبْتَ الوَاجِبَ؟=Sudah mengerjakan tugas?;نَعَمْ، كَتَبْتُهُ=Ya, sudah.',
  ['ضِدُّ نَجَحَ ___', 'رَسَبَ', 'دَرَسَ;فَهِمَ', 'Lawan lulus.']
);
B1ar(
  64,
  'Cerita',
  'Urutkan cerita dengan فِي البِدَايَةِ، ثُمَّ، فَجْأَةً، أَخِيرًا.',
  'قِصَّةٌ=cerita|ذَاتَ يَوْمٍ=suatu hari|فَجْأَةً=tiba-tiba|أَخِيرًا=akhirnya|حَدَثَ=terjadi|بَطَلٌ=tokoh pahlawan',
  'ذَاتَ يَوْمٍ خَرَجْتُ',
  'Suatu hari saya keluar.',
  'Mencampur madhi dan mudhari’ tanpa alasan.',
  'Cerita lampau memakai fi’il madhi.',
  'مَاذَا حَدَثَ؟=Apa yang terjadi?;فَجْأَةً سَمِعْتُ صَوْتًا=Tiba-tiba saya mendengar suara.;ثُمَّ مَاذَا؟=Lalu?;أَخِيرًا رَأَيْتُ قِطًّا=Akhirnya saya melihat kucing.',
  ['___ رَجَعَ إِلَى بَيْتِهِ', 'أَخِيرًا', 'غَدًا;سَوْفَ', 'Menutup cerita lampau.']
);
B1ar(
  65,
  'Surat',
  'Dibuka dengan salam, ditutup dengan وَالسَّلَامُ.',
  'رِسَالَةٌ=surat|عَزِيزِي=yang tersayang|تَحِيَّةٌ=salam|أَرْسَلَ=mengirim|اِسْتَلَمَ=menerima|عُنْوَانٌ=alamat',
  'أَرْسَلْتُ رِسَالَةً',
  'Saya telah mengirim surat.',
  'Memakai عَزِيزِي untuk perempuan.',
  'Untuk perempuan: عَزِيزَتِي.',
  'هَلِ اسْتَلَمْتَ رِسَالَتِي؟=Sudah terima suratku?;نَعَمْ، شُكْرًا لَكَ=Ya, terima kasih.;مَا عُنْوَانُكَ؟=Apa alamatmu?;سَأَكْتُبُهُ لَكَ=Akan saya tuliskan.',
  ['___ فَاطِمَةُ', 'عَزِيزَتِي', 'عَزِيزِي;أَعِزَّائِي', 'Ditujukan kepada perempuan.']
);
