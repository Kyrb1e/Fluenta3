// v108: A2 Jerman & Arab sampai ambang pendalaman. Arab perlu ditinjau ahli nahwu.
function A2y(id, k, s, q) {
  const r = cari(id);
  tambahKata(id, k);
  KAL7[id] = [...(KAL7[id] || [r[6], ...r[12].dialog]), ...s.split(';').map((x) => x.split('='))];
  r[8].push(...q.split('|').map((x) => x.split('~')));
}
A2y(
  'de9',
  'aufstehen=bangun|abholen=menjemput|anziehen=memakai baju|aufräumen=membereskan|mitmachen=ikut serta|zuhören=menyimak',
  'Ich stehe früh auf.=Saya bangun pagi.;Er holt mich ab.=Dia menjemput saya.;Wir räumen das Zimmer auf.=Kami membereskan kamar.;Hörst du zu?=Kamu menyimak?',
  'Ich stehe um sechs ___.~auf~an;ab~aufstehen.|Er ruft mich ___.~an~auf;zu~anrufen.|Wir kaufen heute ___.~ein~an;aus~einkaufen.|Mach die Tür ___.~zu~ein;mit~zumachen.|Ich will früh ___.~aufstehen~stehe auf;aufgestanden~Modal + infinitif.'
);
A2y(
  'de19',
  'gelesen=membaca (lampau)|geschrieben=menulis (lampau)|gespielt=bermain (lampau)|geblieben=tinggal (lampau)|besucht=mengunjungi (lampau)|gesprochen=berbicara (lampau)',
  'Ich habe ein Buch gelesen.=Saya sudah membaca buku.;Sie ist zu Hause geblieben.=Dia tinggal di rumah.;Wir haben Fußball gespielt.=Kami bermain bola.;Hast du ihn besucht?=Kamu sudah mengunjunginya?',
  'Ich ___ Brot gekauft.~habe~bin;ist~kaufen memakai haben.|Er ___ nach Bonn gefahren.~ist~hat;habe~Perpindahan memakai sein.|Wir haben viel ___.~gelernt~lernen;lernt~Partizip II.|Sie hat einen Brief ___.~geschrieben~schreibt;schreiben~Partizip II.|___ du gut geschlafen?~Hast~Bist;Hat~schlafen memakai haben.'
);
A2y(
  'de44',
  'komm mit=ikutlah|pass auf=hati-hati|sprich=bicaralah|schreib=tulislah|bleib=tetaplah|fang an=mulailah',
  'Komm bitte her.=Tolong ke sini.;Lesen Sie den Text.=Bacalah teksnya.;Seid leise.=Tenanglah.;Sprich langsam.=Bicaralah pelan.',
  '___ bitte hier. (du)~Warte~Wartet;Warten~Bentuk du.|___ Sie Platz.~Nehmen~Nimm;Nehmt~Sie memakai infinitif.|___ ruhig, Kinder.~Seid~Sei;Sind~Bentuk ihr.|___ das Buch. (du)~Lies~Lese;Lest~e menjadi ie.'
);
A2y(
  'de45',
  'seit gestern=sejak kemarin|zum=ke (zu dem)|beim=di tempat (bei dem)|vom=dari (von dem)|ab=mulai|gegenüber=di seberang',
  'Ich fahre mit dem Bus.=Saya naik bus.;Das ist für dich.=Ini untukmu.;Er wohnt bei seinen Eltern.=Dia tinggal bersama orang tuanya.;Wir gehen durch den Park.=Kami berjalan melewati taman.',
  'Ich gehe ___ Arzt.~zum~für;ohne~zu + dem.|Kaffee ___ Milch, bitte.~ohne~seit;nach~Tanpa.|mit ___ Zug~dem~den;der~mit + Dativ.|für ___ Vater~den~dem;der~für + Akkusativ.'
);
A2y(
  'de46',
  'länger=lebih panjang|kürzer=lebih pendek|wärmer=lebih hangat|lieber=lebih suka|höher=lebih tinggi|näher=lebih dekat',
  'Anna ist größer als ich.=Anna lebih tinggi daripada saya.;Der Bus ist billiger.=Bus lebih murah.;Ich trinke lieber Tee.=Saya lebih suka teh.;Er ist so alt wie du.=Dia seumur denganmu.',
  'Er ist älter ___ ich.~als~wie;so~Perbandingan lebih.|Sie ist so groß ___ du.~wie~als;von~Perbandingan setara.|gut → ___~besser~guter;gutter~Tidak beraturan.|alt → ___~älter~alter;altsten~Umlaut + er.'
);
A2y(
  'de47',
  'am höchsten=paling tinggi|am nächsten=paling dekat|am wärmsten=paling hangat|am kürzesten=paling pendek|der größte=yang terbesar|am wenigsten=paling sedikit',
  'Er läuft am schnellsten.=Dia berlari paling cepat.;Das ist der höchste Berg.=Itu gunung tertinggi.;Ich mag Reis am liebsten.=Saya paling suka nasi.;Im Juli ist es am wärmsten.=Juli paling hangat.',
  'gut → am ___~besten~gutsten;besser~Tidak beraturan.|viel → am ___~meisten~vielsten;mehr~Tidak beraturan.|Er ist am ___.~kleinsten~kleiner;kleinste~am + -sten.|Sie ist die ___ Schülerin.~beste~besten;besser~Sebelum nomina feminin.'
);
A2y(
  'de48',
  'mir=kepada saya|dir=kepadamu|ihm=kepadanya (lk)|ihr=kepadanya (pr)|wen=siapa (objek)|niemanden=tak seorang pun',
  'Ich sehe dich.=Saya melihatmu.;Er kennt mich.=Dia mengenal saya.;Wir besuchen ihn.=Kami mengunjunginya.;Das Geschenk ist für euch.=Hadiah ini untuk kalian.',
  'Ich rufe ___ an. (dia lk)~ihn~er;ihm~Akkusativ.|Liebst du ___? (saya)~mich~ich;mir~Akkusativ.|ohne ___ (kamu)~dich~du;dir~ohne + Akkusativ.|für ___ (kami)~uns~wir;unser~Akkusativ.'
);
A2y(
  'de49',
  'der Weg=jalan/rute|die Straße=jalan raya|der Platz=alun-alun|die Kirche=gereja|weit=jauh|zurück=kembali',
  'Wie komme ich zum Bahnhof?=Bagaimana ke stasiun?;Gehen Sie geradeaus.=Jalan lurus.;Die Bank ist neben der Post.=Bank di sebelah kantor pos.;Ist es weit?=Apakah jauh?',
  'Biegen Sie links ___.~ab~an;auf~abbiegen.|Gehen Sie über ___ Brücke.~die~der;das~Arah: Akkusativ.|Er steht neben ___ Bank.~der~die;das~Lokasi: Dativ.|___ komme ich zur Post?~Wie~Wer;Was~Menanyakan cara.'
);
A2y(
  'de50',
  'der Fahrplan=jadwal|abfliegen=lepas landas|die Ankunft=kedatangan|die Abfahrt=keberangkatan|der Koffer=koper|der Flughafen=bandara',
  'Der Zug hat Verspätung.=Kereta terlambat.;Ich steige in Köln um.=Saya pindah kereta di Köln.;Wann ist die Abfahrt?=Kapan berangkat?;Mein Koffer ist schwer.=Koper saya berat.',
  'Ich fahre ___ dem Zug.~mit~bei;auf~Moda transportasi.|Er geht ___ Fuß.~zu~mit;bei~zu Fuß.|Wir steigen in den Bus ___.~ein~aus;um~Naik.|Der Zug ___ pünktlich.~kommt~komme;kommen~Er.'
);
A2y(
  'de51',
  'krank=sakit|gesund=sehat|das Ohr=telinga|der Zahn=gigi|das Bein=kaki|müde=lelah',
  'Mein Kopf tut weh.=Kepala saya sakit.;Ich habe Fieber.=Saya demam.;Du sollst viel trinken.=Kamu harus banyak minum.;Er ist wieder gesund.=Dia sudah sehat.',
  'Mein Rücken ___ weh.~tut~tun;macht~Tunggal.|Meine Beine ___ weh.~tun~tut;tust~Jamak.|Ich habe ___ Husten.~einen~ein;eine~Maskulin, Akkusativ.|Sie ist ___ und bleibt im Bett.~krank~gesund;pünktlich~Sakit.'
);
A2y(
  'de52',
  'das Wetter=cuaca|regnen=turun hujan|scheinen=bersinar|der Himmel=langit|der Sommer=musim panas|der Winter=musim dingin',
  'Wie ist das Wetter?=Bagaimana cuacanya?;Es regnet heute.=Hari ini hujan.;Die Sonne scheint.=Matahari bersinar.;Im Winter schneit es.=Di musim dingin turun salju.',
  '___ regnet.~Es~Er;Das Wetter ist~Cuaca memakai es.|___ Sommer ist es heiß.~Im~Am;Um~Musim: im.|Die Sonne ___.~scheint~scheinen;scheinst~Tunggal.|Es ist ___.~sonnig~die Sonne;regnet~Kata sifat.'
);
A2y(
  'de53',
  'die Uhrzeit=waktu jam|der Kalender=kalender|heute Abend=malam ini|übermorgen=lusa|gern=dengan senang hati|die Besprechung=rapat',
  'Hast du am Freitag Zeit?=Kamu ada waktu Jumat?;Ich habe einen Termin.=Saya ada janji.;Können wir den Termin verschieben?=Bisa jadwalnya ditunda?;Das passt mir gut.=Itu cocok bagi saya.',
  '___ Montag habe ich Zeit.~Am~Im;Um~Hari: am.|Wir treffen uns ___ drei Uhr.~um~am;im~Jam: um.|Ich muss leider ___.~absagen~sage ab;abgesagt~Modal + infinitif.|Sag mir ___.~Bescheid~Termin;Zeit ab~Bescheid sagen.'
);
A2y(
  'ar23',
  'إِنَّ=sesungguhnya|حَتَّى=hingga|عِنْدَمَا=ketika|قَبْلَ=sebelum|بَعْدَ=sesudah|إِذَا=jika',
  'قَرَأْتُ وَكَتَبْتُ=Saya membaca dan menulis.;أَشَايٌ أَمْ قَهْوَةٌ؟=Teh atau kopi?;دَخَلَ ثُمَّ جَلَسَ=Dia masuk lalu duduk.;هُوَ صَغِيرٌ لٰكِنْ قَوِيٌّ=Dia kecil tetapi kuat.',
  'خُبْزٌ ___ لَبَنٌ~وَ~لٰكِنْ;بَلْ~Dan.|أَنْتَ طَالِبٌ ___ مُعَلِّمٌ؟~أَمْ~ثُمَّ;بَلْ~Pilihan dalam pertanyaan.|أَكَلَ ___ نَامَ~ثُمَّ~أَمْ;لِأَنَّ~Kemudian.|نِمْتُ ___ أَنَّنِي تَعِبْتُ~لِ~وَ;أَوْ~Karena.|مَا جَاءَ زَيْدٌ ___ عَمْرٌو~بَلْ~أَمْ;ثُمَّ~Melainkan.'
);
A2y(
  'ar46',
  'ذَهَبَ=telah pergi|جَلَسَ=telah duduk|خَرَجَ=telah keluar|دَخَلَ=telah masuk|رَجَعَ=telah kembali|لَعِبَ=telah bermain',
  'ذَهَبْتُ إِلَى السُّوقِ=Saya pergi ke pasar.;جَلَسَ الوَلَدُ=Anak itu duduk.;خَرَجَتْ مَرْيَمُ=Maryam keluar.;رَجَعْنَا مَسَاءً=Kami kembali sore.',
  'أَنَا ___ الدَّرْسَ~كَتَبْتُ~كَتَبَ;كَتَبْتَ~Saya: ـتُ.|هِيَ ___~ذَهَبَتْ~ذَهَبَ;ذَهَبُوا~Muannats: ـتْ.|هُمْ ___~خَرَجُوا~خَرَجَ;خَرَجْنَا~Jamak: ـوا.|نَحْنُ ___~جَلَسْنَا~جَلَسْتُ;جَلَسُوا~Kami: ـنَا.'
);
A2y(
  'ar47',
  'يَجْلِسُ=sedang duduk|يَنَامُ=tidur|يَخْرُجُ=keluar|يَسْمَعُ=mendengar|يَفْتَحُ=membuka|يَرْجِعُ=kembali',
  'أَنَا أَسْمَعُ الأَذَانَ=Saya mendengar azan.;هُوَ يَفْتَحُ البَابَ=Dia membuka pintu.;هِيَ تَنَامُ مُبَكِّرًا=Dia tidur awal.;نَحْنُ نَرْجِعُ غَدًا=Kami kembali besok.',
  'أَنَا ___~أَقْرَأُ~يَقْرَأُ;نَقْرَأُ~Awalan أ.|نَحْنُ ___~نَكْتُبُ~أَكْتُبُ;يَكْتُبُ~Awalan ن.|هِيَ ___~تَذْهَبُ~يَذْهَبُ;أَذْهَبُ~Awalan ت.|هُمْ ___~يَلْعَبُونَ~يَلْعَبُ;تَلْعَبِينَ~Jamak: ـونَ.'
);
A2y(
  'ar48',
  'اُدْخُلْ=masuklah|اُخْرُجْ=keluarlah|اِشْرَبْ=minumlah|كُلْ=makanlah|نَمْ=tidurlah|اِرْجِعْ=kembalilah',
  'اُدْخُلْ مِنْ هُنَا=Masuklah dari sini.;اِشْرَبِي المَاءَ=Minumlah air itu (pr).;كُلُوا الخُبْزَ=Makanlah roti itu (jamak).;اِرْجِعْ بِسُرْعَةٍ=Kembalilah cepat.',
  'يَا زَيْدُ، ___~اِجْلِسْ~اِجْلِسِي;اِجْلِسُوا~Lelaki tunggal.|يَا مَرْيَمُ، ___~اِقْرَئِي~اِقْرَأْ;اِقْرَؤُوا~Perempuan: ـي.|يَا أَوْلَادُ، ___~اُكْتُبُوا~اُكْتُبْ;اُكْتُبِي~Jamak: ـوا.|مِنْ «يَفْتَحُ»: ___~اِفْتَحْ~فَتَحَ;يَفْتَحْ~Fiil amar.'
);
A2y(
  'ar49',
  'أَسْوَاقٌ=pasar-pasar|أَشْجَارٌ=pohon-pohon|أَنْهَارٌ=sungai-sungai|قُلُوبٌ=hati (jamak)|مُعَلِّمُونَ=para guru|طَالِبَاتٌ=para siswi',
  'هٰذِهِ كُتُبٌ جَدِيدَةٌ=Ini buku-buku baru.;الرِّجَالُ فِي المَسْجِدِ=Para lelaki di masjid.;المُعَلِّمُونَ حَاضِرُونَ=Para guru hadir.;الطَّالِبَاتُ نَشِيطَاتٌ=Para siswi rajin.',
  'جَمْعُ «قَلَمٌ»: ___~أَقْلَامٌ~قُلُومٌ;قَلَمُونَ~Jamak taksir.|جَمْعُ «بَيْتٌ»: ___~بُيُوتٌ~أَبْيَاتٌ;بَيْتُونَ~Rumah.|جَمْعُ «مُعَلِّمَةٌ»: ___~مُعَلِّمَاتٌ~مُعَلِّمُونَ;مَعَالِمُ~Muannats salim.|البُيُوتُ ___~كَبِيرَةٌ~كَبِيرٌ;كَبِيرُونَ~Jamak tak berakal: muannats tunggal.'
);
A2y(
  'ar50',
  'صِفْرٌ=nol|عِشْرُونَ=dua puluh|مِائَةٌ=seratus|أَلْفٌ=seribu|كَمْ=berapa|نِصْفٌ=setengah',
  'عِنْدِي ثَلَاثَةُ أَقْلَامٍ=Saya punya tiga pena.;فِي البَيْتِ خَمْسُ غُرَفٍ=Di rumah ada lima kamar.;كَمْ كِتَابًا عِنْدَكَ؟=Berapa bukumu?;عِنْدِي كِتَابَانِ=Saya punya dua buku.',
  '___ كُتُبٍ~ثَلَاثَةُ~ثَلَاثُ;ثَلَاثٌ~Kitab mudzakkar: pakai ة.|___ غُرَفٍ~أَرْبَعُ~أَرْبَعَةُ;أَرْبَعَةٌ~Ghurfah muannats: tanpa ة.|كَمْ ___ عِنْدَكَ؟~قَلَمًا~أَقْلَامٍ;قَلَمٍ~Sesudah كم: mufrad manshub.|خَمْسَةُ ___~أَوْلَادٍ~وَلَدٌ;أَوْلَادٌ~Jamak majrur.'
);
A2y(
  'ar51',
  'لَمْ يَذْهَبْ=tidak pergi|لَنْ يَعُودَ=tidak akan kembali|لَا أَعْرِفُ=saya tidak tahu|مَا فَهِمْتُ=saya tidak paham|لَسْنَا=kami bukan|قَطُّ=sama sekali',
  'لَا أَشْرَبُ القَهْوَةَ=Saya tidak minum kopi.;مَا ذَهَبْتُ أَمْسِ=Saya tidak pergi kemarin.;لَيْسَ البَيْتُ بَعِيدًا=Rumah itu tidak jauh.;لَنْ أَنْسَى=Saya tidak akan lupa.',
  '___ يَكْتُبْ~لَمْ~لَنْ;لَيْسَ~Majzum sesudah لم.|___ يَكْتُبَ~لَنْ~لَمْ;مَا~Manshub sesudah لن.|لَيْسَ الدَّرْسُ ___~صَعْبًا~صَعْبٌ;صَعْبٍ~Khabar laisa manshub.|هِيَ ___ مَرِيضَةً~لَيْسَتْ~لَيْسَ;لَسْتُ~Muannats.'
);
A2y(
  'ar52',
  'يَأْخُذُ=mengambil|يَرْسُمُ=menggambar|صُورَةً=sebuah gambar|هَدِيَّةً=sebuah hadiah|ثَوْبًا=sehelai baju|طَعَامًا=makanan',
  'أَكَلَ الوَلَدُ تُفَّاحَةً=Anak itu makan apel.;أَكْتُبُ رِسَالَةً=Saya menulis surat.;تَطْبُخُ أُمِّي طَعَامًا=Ibu memasak makanan.;يَرْسُمُ أَخِي صُورَةً=Adik saya menggambar.',
  'قَرَأْتُ ___~كِتَابًا~كِتَابٌ;كِتَابٍ~Maf’ul manshub.|شَرِبَ ___ القَهْوَةَ~الرَّجُلُ~الرَّجُلَ;الرَّجُلِ~Fail marfu.|يَحْمِلُ الوَلَدُ ___~الحَقِيبَةَ~الحَقِيبَةُ;الحَقِيبَةِ~Maf’ul manshub.|يُرْسِلُ أَبِي ___~هَدِيَّةً~هَدِيَّةٌ;هَدِيَّةٍ~Manshub.'
);
A2y(
  'ar53',
  'صَبَاحًا=pada pagi|مَسَاءً=pada sore|لَيْلًا=pada malam|أَتَنَاوَلُ=saya menyantap|أَتَمَرَّنُ=saya berlatih|أَسْتَرِيحُ=saya beristirahat',
  'أَسْتَيْقِظُ صَبَاحًا=Saya bangun pagi.;أُصَلِّي ثُمَّ أُفْطِرُ=Saya salat lalu sarapan.;أَرْجِعُ مَسَاءً=Saya pulang sore.;أَنَامُ لَيْلًا=Saya tidur malam.',
  '___ قَبْلَ الصَّلَاةِ~أَتَوَضَّأُ~أَنَامُ;أُفْطِرُ~Wudu sebelum salat.|أَنَامُ ___~لَيْلًا~لَيْلٌ;لَيْلٍ~Zharaf manshub.|أَنَا ___ كُلَّ يَوْمٍ~أَدْرُسُ~يَدْرُسُ;تَدْرُسُ~Saya.|___ بَعْدَ العَمَلِ~أَسْتَرِيحُ~أَسْتَيْقِظُ;أُفْطِرُ~Istirahat.'
);
A2y(
  'ar54',
  'خَلْفَكَ=di belakangmu|دَوَّارٌ=bundaran|جِسْرٌ=jembatan|إِشَارَةٌ=rambu|زَاوِيَةٌ=sudut|أَيْنَ=di mana',
  'أَيْنَ المَحَطَّةُ؟=Di mana stasiun?;اِمْشِ مُسْتَقِيمًا=Jalanlah lurus.;اِنْعَطِفْ إِلَى اليَمِينِ=Beloklah ke kanan.;المُسْتَشْفَى قَرِيبٌ=Rumah sakit dekat.',
  '___ المَسْجِدُ؟~أَيْنَ~كَمْ;مَنْ~Tempat.|إِلَى ___~اليَسَارِ~اليَسَارُ;اليَسَارَ~Majrur.|عَكْسُ «قَرِيبٌ»: ___~بَعِيدٌ~جَانِبٌ;شَارِعٌ~Lawan kata.|عَكْسُ «أَمَامَ»: ___~خَلْفَ~يَمِينَ;قُرْبَ~Lawan kata.'
);
A2y(
  'ar55',
  'حَقِيبَةٌ=tas/koper|مَوْعِدٌ=jadwal|وُصُولٌ=kedatangan|مُغَادَرَةٌ=keberangkatan|سَفِينَةٌ=kapal|سَيَّارَةُ أُجْرَةٍ=taksi',
  'أُسَافِرُ غَدًا=Saya bepergian besok.;حَجَزْتُ تَذْكِرَةً=Saya memesan tiket.;الفُنْدُقُ قَرِيبٌ مِنَ المَطَارِ=Hotel dekat bandara.;مَتَى مَوْعِدُ الوُصُولِ؟=Kapan jadwal tiba?',
  'أُسَافِرُ ___ الطَّائِرَةِ~بِ~فِي;مِنْ~Sarana: بِـ.|حَجَزْتُ ___~غُرْفَةً~غُرْفَةٌ;غُرْفَةٍ~Maf’ul manshub.|تَقِفُ الطَّائِرَةُ فِي ___~المَطَارِ~الفُنْدُقِ;الحَقِيبَةِ~Bandara.|___ مَوْعِدُ المُغَادَرَةِ؟~مَتَى~أَيْنَ;كَمْ~Waktu.'
);
A2y(
  'ar56',
  'زُكَامٌ=pilek|تَعْبَانُ=lelah|صِحَّةٌ=kesehatan|سِنٌّ=gigi|ظَهْرٌ=punggung|عِيَادَةٌ=klinik',
  'أَنَا مَرِيضٌ=Saya sakit.;رَأْسِي يُؤْلِمُنِي=Kepala saya sakit.;اِشْرَبِ الدَّوَاءَ=Minumlah obatnya.;ذَهَبْتُ إِلَى العِيَادَةِ=Saya ke klinik.',
  'عِنْدِي ___~صُدَاعٌ~صُدَاعًا;صُدَاعٍ~Mubtada marfu.|ذَهَبْتُ إِلَى ___~الطَّبِيبِ~الطَّبِيبُ;الطَّبِيبَ~Majrur.|بَطْنِي ___~يُؤْلِمُنِي~تُؤْلِمُنِي;أُؤْلِمُ~Bathn mudzakkar.|نَشْتَرِي الدَّوَاءَ مِنَ ___~الصَّيْدَلِيَّةِ~المَطَارِ;المَحَطَّةِ~Apotek.'
);
A2y(
  'ar57',
  'رَبِيعٌ=musim semi|خَرِيفٌ=musim gugur|ثَلْجٌ=salju|سَمَاءٌ=langit|شَمْسٌ=matahari|دَرَجَةٌ=derajat',
  'كَيْفَ الجَوُّ اليَوْمَ؟=Bagaimana cuaca hari ini?;الجَوُّ حَارٌّ=Cuacanya panas.;السَّمَاءُ غَائِمَةٌ=Langit berawan.;يَنْزِلُ المَطَرُ=Hujan turun.',
  'الجَوُّ ___~بَارِدٌ~بَارِدَةٌ;بَارِدًا~Khabar mudzakkar.|الشَّمْسُ ___~حَارَّةٌ~حَارٌّ;حَارًّا~Syams muannats.|كَانَ الجَوُّ ___~مُعْتَدِلًا~مُعْتَدِلٌ;مُعْتَدِلٍ~Khabar kana.|يَنْزِلُ الثَّلْجُ فِي ___~الشِّتَاءِ~الشِّتَاءُ;الشِّتَاءَ~Majrur.'
);
