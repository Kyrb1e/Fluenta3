// Pendalaman A1 Inggris. PA1(id,'penjelasan|..','kata=arti|..','kalimat=arti;..','soal~jawaban~pengecoh~alasan|..')
function PA1(id, info, kata, kal, soal) {
  const r = cari(id);
  DALAM_A0[id] = info.split('|');
  tambahKata(id, kata);
  KAL7[id] = [r[6], ...r[12].dialog, ...sp(kal)];
  r[8].push(...soal.split('|').map((x) => x.split('~')));
}
PA1(
  'en1',
  'Bentuk negatif: do not atau does not, lalu verba dasar.|Akhiran -es untuk go, watch, wash; study menjadi studies.',
  'go=pergi|watch=menonton|wash=mencuci|write=menulis|walk=berjalan|help=membantu',
  'He goes to school.=Dia pergi ke sekolah.;She does not watch TV.=Dia tidak menonton TV.;Does he help you?=Apakah dia membantumu?',
  'She ___ to work.~goes~go;going~she memakai goes.|He does not ___ here.~live~lives;living~Sesudah does not pakai verba dasar.|___ your father cook?~Does~Do;Is~your father sama dengan he.'
);
PA1(
  'en7',
  'Pilihan a atau an mengikuti bunyi, bukan huruf: an hour, a university.|Jamak dan benda tak terhitung tidak memakai a atau an.',
  'orange=jeruk|ant=semut|ice cream=es krim|banana=pisang|actor=aktor|nurse=perawat',
  'I want an orange.=Saya mau sebuah jeruk.;She is a nurse.=Dia seorang perawat.;We wait for an hour.=Kami menunggu satu jam.',
  'He is ___ actor.~an~a;some~Bunyi awal vokal.|It is ___ banana.~a~an;some~Bunyi awal konsonan.|She studies at ___ university.~a~an;some~university berbunyi awal you.'
);
PA1(
  'en19',
  'Negatif: am not, is not, are not, lalu verba-ing.|Ejaan: write menjadi writing, run menjadi running.',
  'eating=sedang makan|drinking=sedang minum|walking=sedang berjalan|reading=sedang membaca|working=sedang bekerja|waiting=sedang menunggu',
  'I am not working now.=Saya tidak sedang bekerja.;They are waiting outside.=Mereka sedang menunggu di luar.;Are you eating?=Apakah kamu sedang makan?',
  'She ___ reading.~is~am;are~she memakai is.|We are ___ for you.~waiting~wait;waits~Sesudah are pakai -ing.|He is ___ in the park.~running~runing;run~Huruf n digandakan.'
);
PA1(
  'en42',
  'Negatif: tambahkan not sesudah be.|Tanya: pindahkan be ke depan subjek.',
  'angry=marah|sad=sedih|sick=sakit|thirsty=haus|sleepy=mengantuk|free=senggang',
  'I am not sick.=Saya tidak sakit.;Is he angry?=Apakah dia marah?;We are very thirsty.=Kami sangat haus.',
  'I ___ sleepy.~am~is;are~I memakai am.|___ they free?~Are~Is;Am~they memakai are.|He ___ not sad.~is~are;am~he memakai is.'
);
PA1(
  'en43',
  'Akhiran -s, -x, -ch, -sh ditambah -es.|Konsonan lalu y menjadi -ies; man, child, foot berubah bentuk.',
  'babies=para bayi|watches=jam tangan (jamak)|buses=bus (jamak)|feet=kaki (jamak)|teeth=gigi (jamak)|people=orang-orang',
  'The babies are asleep.=Para bayi sedang tidur.;My feet are cold.=Kakiku dingin.;Three buses are here.=Tiga bus ada di sini.',
  'one baby, two ___~babies~babys;babyes~y menjadi ies.|one foot, two ___~feet~foots;feets~Tidak beraturan.|one watch, two ___~watches~watchs;watchies~Akhiran ch ditambah es.'
);
PA1(
  'en44',
  'Kata milik tidak berubah walau bendanya jamak: my books.|Milik dengan nama memakai apostrof: Sari’s bag.',
  'its=miliknya (benda)|friend=teman|parents=orang tua|wallet=dompet|phone=ponsel|shoes=sepatu',
  'These are my shoes.=Ini sepatuku.;Their parents are kind.=Orang tua mereka baik.;This is Sari’s phone.=Ini ponsel Sari.',
  'We love ___ parents.~our~we;us~we menjadi our.|The cat licks ___ foot.~its~it’s;his her~its menyatakan milik.|This is ___ wallet. (Budi)~Budi’s~Budi;Budis~Pakai apostrof s.'
);
PA1(
  'en45',
  'Be dan can langsung pindah ke depan, tanpa do.|How many untuk jumlah, How old untuk umur, What time untuk jam.',
  'which=yang mana|how many=berapa banyak|how old=umur berapa|whose=milik siapa|how often=seberapa sering|what time=jam berapa',
  'Which bag is yours?=Tas mana punyamu?;How many brothers do you have?=Berapa saudaramu?;Whose key is this?=Kunci siapa ini?',
  'How old ___ your sister?~is~does;do~Umur memakai be.|What time ___ you wake up?~do~are;does~you memakai do.|___ pen is this?~Whose~Who;Where~Menanyakan pemilik.'
);
PA1(
  'en46',
  'Negatif: there is no, atau there are not any.|Tanya: Is there atau Are there.',
  'sofa=sofa|mirror=cermin|clock=jam dinding|shelf=rak|picture=gambar|carpet=karpet',
  'There is a mirror on the wall.=Ada cermin di dinding.;There are no pictures.=Tidak ada gambar.;Are there any chairs?=Apakah ada kursi?',
  'There ___ three shelves.~are~is;am~Jamak.|___ there a sofa?~Is~Are;Do~Satu benda.|There is ___ clock here.~no~not;any~no sebelum nomina.'
);
PA1(
  'en47',
  'in front of di depan; near dekat.|Preposisi diletakkan sebelum benda: under the chair.',
  'in front of=di depan|near=dekat|above=di atas (tak menempel)|wall=dinding|floor=lantai|box=kotak',
  'The shoes are on the floor.=Sepatunya di lantai.;The lamp is above the table.=Lampu di atas meja.;The school is near my house.=Sekolah dekat rumahku.',
  'The keys are ___ the box.~in~on;at~Di dalam.|A car is in front ___ the shop.~of~to;at~in front of.|The bank is ___ A and C.~between~under;in~Di antara dua benda.'
);
PA1(
  'en48',
  'Lewat 15 menit: quarter past. Kurang 15 menit: quarter to.|Gunakan at untuk jam kejadian: at six.',
  'midnight=tengah malam|morning=pagi|afternoon=siang atau sore|evening=petang|early=lebih awal|past=lewat',
  'The class starts at eight.=Kelas mulai pukul delapan.;It is a quarter to five.=Pukul lima kurang seperempat.;I study in the evening.=Saya belajar petang hari.',
  'I get up ___ six.~at~in;on~Jam memakai at.|08.15 is a quarter ___ eight.~past~to;of~Lewat.|We study ___ the morning.~in~at;on~in the morning.'
);
PA1(
  'en49',
  'Kata kekerapan sebelum verba utama: I always get up early.|He dan she: goes, has, studies.',
  'always=selalu|usually=biasanya|sometimes=kadang-kadang|never=tidak pernah|get dressed=berpakaian|do homework=mengerjakan PR',
  'I always eat breakfast.=Saya selalu sarapan.;She usually cooks at night.=Dia biasanya memasak malam hari.;He never sleeps late.=Dia tidak pernah tidur larut.',
  'He ___ breakfast at six.~has~have;having~he memakai has.|I ___ late.~am never~never am;am not never~never sesudah be.|She ___ her homework.~does~do;doing~she memakai does.'
);
PA1(
  'en50',
  'any dipakai di kalimat tanya dan negatif.|Benda tak terhitung dihitung dengan wadah: a glass of water.',
  'chicken=ayam|fish=ikan|vegetables=sayuran|tea=teh|a glass of=segelas|a plate of=sepiring',
  'I want a glass of milk.=Saya mau segelas susu.;We do not have any fish.=Kami tidak punya ikan.;She eats a plate of rice.=Dia makan sepiring nasi.',
  'Is there ___ tea?~any~a;an~Pertanyaan memakai any.|a ___ of water~glass~plate;bread~Wadah air.|I have ___ vegetables.~some~a;an~Kalimat positif.'
);
PA1(
  'en51',
  'Satu benda: How much is it. Banyak: How much are they.|Saat memesan: I would like, lebih sopan daripada I want.',
  'shirt=kemeja|size=ukuran|change=uang kembalian|cash=uang tunai|sell=menjual|pay=membayar',
  'How much are these shoes?=Berapa harga sepatu ini?;Can I pay by card?=Bisa bayar dengan kartu?;Here is your change.=Ini kembaliannya.',
  'How much ___ the shirts?~are~is;am~Jamak.|I would like ___ buy this.~to~for;at~would like to.|Can I pay ___ cash?~in~with a;of~in cash.'
);
PA1(
  'en52',
  'Sebut ruangan dengan the: in the kitchen.|Gunakan there is untuk menjelaskan isi rumah.',
  'window=jendela|stairs=tangga|roof=atap|yard=halaman|fridge=kulkas|stove=kompor',
  'The milk is in the fridge.=Susunya di kulkas.;My house has a small yard.=Rumahku punya halaman kecil.;She is cooking on the stove.=Dia memasak di kompor.',
  'Mother cooks in the ___.~kitchen~bedroom;roof~Tempat memasak.|We sleep in the ___.~bedroom~bathroom;stairs~Tempat tidur.|My house ___ two bathrooms.~has~have;is~house memakai has.'
);
PA1(
  'en53',
  'Negatif: I do not like. He atau she: does not like.|Jawaban singkat: Yes, I do atau No, I do not.',
  'dancing=menari|fishing=memancing|cycling=bersepeda|drawing=menggambar|enjoy=menikmati|prefer=lebih suka',
  'I enjoy cycling.=Saya menikmati bersepeda.;He does not like fishing.=Dia tidak suka memancing.;Do you prefer tea?=Kamu lebih suka teh?',
  'He ___ not like dancing.~does~do;is~he memakai does.|I enjoy ___.~drawing~draw;draws~enjoy diikuti -ing.|Do you like tea? Yes, I ___.~do~am;like~Jawaban singkat.'
);
// A1 Jerman
PA1(
  'de1',
  'der maskulin, die feminin, das netral; semua jamak memakai die.|Artikel tak tentu: ein untuk der dan das, eine untuk die.',
  'der Schlüssel=kunci|die Flasche=botol|das Heft=buku tulis|der Kuli=pulpen|die Uhr=jam|das Bett=tempat tidur',
  'Das ist eine Flasche.=Itu sebuah botol.;Der Schlüssel ist hier.=Kuncinya di sini.;Das Bett ist groß.=Tempat tidurnya besar.',
  '___ Flasche ist leer.~Die~Der;Das~Flasche feminin.|Das ist ___ Heft.~ein~eine;einen~Heft netral.|___ Kuli ist neu.~Der~Die;Das~Kuli maskulin.'
);
PA1(
  'de2',
  'Bila keterangan di depan, subjek pindah sesudah verba.|und dan aber tidak mengubah susunan kalimat.',
  'gestern=kemarin|oft=sering|immer=selalu|manchmal=kadang-kadang|heute Abend=nanti malam|am Morgen=di pagi hari',
  'Am Morgen trinke ich Tee.=Pagi hari saya minum teh.;Ich lerne oft am Abend.=Saya sering belajar malam hari.;Heute Abend kocht er.=Nanti malam dia memasak.',
  'Heute ___ ich Reis.~esse~ich;essen~Verba di posisi kedua.|Morgen ___ er.~kommt~kommen;komme~er berakhiran -t.|Am Abend lese ___.~ich~mich;mir~Subjek sesudah verba.'
);
PA1(
  'de7',
  'sie berarti dia (pr) atau mereka; Sie berarti Anda.|Profesi disebut tanpa artikel: Ich bin Lehrer.',
  'krank=sakit|froh=senang|hungrig=lapar|durstig=haus|fertig=selesai|zu Hause=di rumah',
  'Ich bin hungrig.=Saya lapar.;Sie sind zu Hause.=Mereka di rumah.;Bist du fertig?=Kamu sudah selesai?',
  'Du ___ krank.~bist~bin;ist~du memakai bist.|Wir ___ froh.~sind~seid;ist~wir memakai sind.|Ihr ___ durstig.~seid~sind;bist~ihr memakai seid.'
);
PA1(
  'de20',
  'nicht biasanya di akhir atau sebelum sifat dan tempat.|doch menjawab ya untuk pertanyaan negatif.',
  'kalt=dingin|warm=hangat|groß=besar|klein=kecil|doch=ya (membantah)|noch nicht=belum',
  'Das Wasser ist nicht kalt.=Airnya tidak dingin.;Ich habe keine Zeit.=Saya tidak punya waktu.;Er kommt noch nicht.=Dia belum datang.',
  'Das ist ___ Hund.~kein~nicht;keine~Menyangkal nomina netral atau maskulin.|Ich komme ___.~nicht~kein;keine~Menyangkal verba.|Ich habe ___ Katze.~keine~kein;nicht~Katze feminin.'
);
PA1(
  'de33',
  'Sesudah haben dipakai akusatif: einen, eine, ein.|Lapar dan haus: Ich habe Hunger, Ich habe Durst.',
  'der Hunger=rasa lapar|der Durst=rasa haus|der Termin=janji temu|die Frage=pertanyaan|das Handy=ponsel|der Ausweis=kartu identitas',
  'Ich habe eine Frage.=Saya punya pertanyaan.;Hast du Hunger?=Kamu lapar?;Wir haben einen Termin.=Kami punya janji temu.',
  'Du ___ ein Handy.~hast~habst;hat~du hast.|Ich habe ___ Termin.~einen~ein;eine~der menjadi einen.|Ihr ___ Zeit.~habt~haben;hat~ihr habt.'
);
PA1(
  'de34',
  'Sebagian verba berubah vokal pada du dan er: fahren, er fährt.|Waktu kini juga dipakai untuk rencana: Ich komme morgen.',
  'gehen=pergi|fahren=berkendara|essen=makan|sehen=melihat|schreiben=menulis|fragen=bertanya',
  'Er fährt nach Hause.=Dia pulang berkendara.;Wir gehen heute.=Kami pergi hari ini.;Sie schreibt eine Karte.=Dia menulis kartu.',
  'Er ___ Brot.~isst~esst;essen~e berubah i.|Du ___ das Haus.~siehst~sehst;sieht~e berubah ie.|Wir ___ nach Berlin.~fahren~fährt;fahrt~wir berakhiran -en.'
);
PA1(
  'de35',
  'Tanya ya atau tidak: Kommst du?|Wie viel untuk jumlah atau harga, woher untuk asal.',
  'woher=dari mana|wohin=ke mana|wie viel=berapa|welche=yang mana|wie lange=berapa lama|wem=kepada siapa',
  'Wohin gehst du?=Kamu mau ke mana?;Wie lange bleibst du?=Berapa lama kamu tinggal?;Trinkst du Kaffee?=Kamu minum kopi?',
  '___ kommst du? Aus Bali.~Woher~Wo;Wohin~Asal.|___ fährst du? Nach Bonn.~Wohin~Woher;Wann~Tujuan.|___ du Deutsch?~Lernst~Du lernst;Lernen~Verba di awal.'
);
PA1(
  'de36',
  'Pola jamak: -e, -er, -n, -s, atau umlaut.|Nomina berakhiran -e umumnya ditambah -n.',
  'die Stühle=kursi-kursi|die Häuser=rumah-rumah|die Taschen=tas-tas|die Brüder=para saudara laki-laki|die Frauen=para wanita|die Handys=ponsel-ponsel',
  'Die Häuser sind groß.=Rumah-rumah itu besar.;Ich habe zwei Brüder.=Saya punya dua saudara laki-laki.;Die Taschen sind neu.=Tas-tasnya baru.',
  'eine Lampe, zwei ___~Lampen~Lampes;Lämpe~Tambah -n.|ein Buch, drei ___~Bücher~Buchs;Buchen~Umlaut dan -er.|ein Auto, zwei ___~Autos~Auten;Äuto~Tambah -s.'
);
PA1(
  'de37',
  'ihr juga berarti milik mereka; Ihr berarti milik Anda.|Untuk akusatif maskulin: meinen Bruder.',
  'der Vater=ayah|der Sohn=anak laki-laki|die Tochter=anak perempuan|die Eltern=orang tua|euer=milik kalian|Ihr=milik Anda',
  'Mein Vater ist hier.=Ayahku di sini.;Ich sehe meinen Sohn.=Saya melihat anak lelakiku.;Ihre Tochter ist nett.=Anak perempuannya ramah.',
  'Das ist ___ Vater.~mein~meine;meinen~Vater maskulin, subjek.|Ich frage ___ Bruder.~meinen~mein;meine~Akusatif maskulin.|___ Eltern sind alt.~Meine~Mein;Meinen~Jamak.'
);
PA1(
  'de38',
  'nach berarti lewat, vor berarti kurang.|am untuk hari atau bagian hari, um untuk jam.',
  'nach=lewat|vor=kurang (sebelum)|spät=terlambat|früh=awal|die Nacht=malam|der Abend=petang',
  'Es ist fünf vor acht.=Pukul delapan kurang lima.;Es ist zehn nach neun.=Pukul sembilan lewat sepuluh.;Der Zug kommt spät.=Keretanya terlambat.',
  '7.45 ist Viertel ___ acht.~vor~nach;um~Kurang.|Ich komme ___ Montag.~am~um;im~Hari.|Der Kurs ist ___ zwei Uhr.~um~am;in~Jam.'
);
PA1(
  'de39',
  'Awalan an, auf, ein, fern pindah ke akhir.|Dengan modal, verba utuh di akhir: Ich muss aufstehen.',
  'einkaufen=berbelanja|anrufen=menelepon|fernsehen=menonton TV|anfangen=memulai|aufräumen=beres-beres|abholen=menjemput',
  'Ich rufe dich an.=Saya akan meneleponmu.;Er kauft heute ein.=Dia berbelanja hari ini.;Wir sehen am Abend fern.=Kami menonton TV malam hari.',
  'Ich rufe Mama ___.~an~auf;ein~anrufen.|Sie räumt das Zimmer ___.~auf~an;ab~aufräumen.|Er ___ um acht an.~fängt~anfängt;fangen~Awalan dipisah.'
);
PA1(
  'de40',
  'essen dan trinken berakusatif: Ich esse einen Apfel.|Saat memesan, akhiri dengan bitte.',
  'der Kaffee=kopi|der Tee=teh|das Fleisch=daging|das Gemüse=sayuran|der Saft=jus|die Suppe=sup',
  'Ich nehme die Suppe.=Saya pilih supnya.;Er trinkt gern Saft.=Dia suka minum jus.;Ich esse kein Fleisch.=Saya tidak makan daging.',
  'Ich nehme ___ Kaffee.~einen~ein;eine~Kaffee maskulin.|Er ___ einen Apfel.~isst~esse;essen~er isst.|Wir möchten ___ Suppe.~eine~einen;ein~Suppe feminin.'
);
PA1(
  'de41',
  'Harga: Das macht zusammen ... Euro.|brauchen dan suchen diikuti akusatif.',
  'der Euro=euro|die Kasse=kasir|bezahlen=membayar|suchen=mencari|brauchen=membutuhkan|das Angebot=penawaran',
  'Ich suche eine Hose.=Saya mencari celana.;Wo ist die Kasse?=Di mana kasirnya?;Ich bezahle mit Karte.=Saya bayar dengan kartu.',
  'Was ___ das Buch?~kostet~kosten;koste~Satu benda.|Ich brauche ___ Stift.~einen~ein;eine~Stift maskulin.|Ich bezahle ___ Karte.~mit~bei;von~mit Karte.'
);
PA1(
  'de42',
  'es gibt tetap sama untuk tunggal dan jamak.|Letak: in der Küche, im Garten.',
  'das Sofa=sofa|der Schrank=lemari|der Balkon=balkon|die Miete=sewa|hell=terang|ruhig=tenang',
  'Es gibt zwei Zimmer.=Ada dua kamar.;Das Zimmer ist hell.=Kamarnya terang.;Die Miete ist hoch.=Sewanya tinggi.',
  'Es gibt ___ Küche.~eine~einen;ein~Küche feminin.|Es gibt ___ Schrank.~einen~ein;eine~Schrank maskulin.|Er ist ___ Garten.~im~in die;am~in dem menjadi im.'
);
PA1(
  'de43',
  'lieber berarti lebih suka, am liebsten paling suka.|Olahraga dan alat musik memakai spielen.',
  'malen=melukis|wandern=mendaki|fotografieren=memotret|die Musik=musik|lieber=lebih suka|am liebsten=paling suka',
  'Ich höre gern Musik.=Saya suka mendengar musik.;Er wandert lieber.=Dia lebih suka mendaki.;Am liebsten male ich.=Saya paling suka melukis.',
  'Ich ___ Gitarre.~spiele~mache;spielen~Alat musik.|Sie ___ gern.~malt~malen;male~sie (tunggal) -t.|Du ___ gern Sport.~machst~macht;mache~du -st.'
);
// A1 Arab
PA1(
  'ar1',
  'Mubtada adalah yang dibicarakan, umumnya ma’rifah. Khabar adalah keterangannya.|Khabar mengikuti mubtada dalam gender dan jumlah.|Bahasa Arab tidak memakai kata “adalah” di kalimat ini.',
  'نَظِيفٌ=bersih|وَسِخٌ=kotor|وَاسِعٌ=luas|ضَيِّقٌ=sempit|طَوِيلٌ=panjang|قَصِيرٌ=pendek',
  'البَيْتُ نَظِيفٌ=Rumah itu bersih.;القَلَمُ طَوِيلٌ=Pena itu panjang.;الغُرْفَةُ ضَيِّقَةٌ=Kamar itu sempit.;هَلِ المَسْجِدُ وَاسِعٌ؟=Apakah masjid itu luas?',
  'البَيْتُ ___~جَدِيدٌ~جَدِيدًا;جَدِيدٍ~Khabar marfu’.|___ مَفْتُوحٌ~البَابُ~البَابَ;البَابِ~Mubtada marfu’.|المَدْرَسَةُ ___~كَبِيرَةٌ~كَبِيرٌ;كَبِيرًا~Khabar muannats.'
);
PA1(
  'ar7',
  'Alif lam menjadikan isim tertentu dan menghapus tanwin.|Pada huruf syamsiyah, lam tidak dibaca dan huruf sesudahnya bertasydid.|Pada huruf qamariyah, lam dibaca sukun.',
  'البَابُ=pintu itu|البَيْتُ=rumah itu|النُّورُ=cahaya|الدَّرْسُ=pelajaran|المَاءُ=air itu|التِّينُ=buah tin',
  'النُّورُ جَمِيلٌ=Cahaya itu indah.;الدَّرْسُ سَهْلٌ=Pelajaran itu mudah.;المَاءُ بَارِدٌ=Air itu dingin.;التِّينُ لَذِيذٌ=Buah tin itu enak.',
  'Huruf syamsiyah ada pada ___~الشَّمْسُ~القَمَرُ;البَابُ~Syin termasuk syamsiyah.|Huruf qamariyah ada pada ___~المَاءُ~النُّورُ;الدَّرْسُ~Mim termasuk qamariyah.|Yang benar ialah ___~البَيْتُ~البَيْتٌ;الْبَيْتًٌ~Alif lam tidak bertanwin.'
);
PA1(
  'ar8',
  'Ta marbuthah (ة) menandai kebanyakan muannats.|Sebagian muannats tanpa ta marbuthah: أُمٌّ، شَمْسٌ، يَدٌ.|Sifat, khabar, dan kata tunjuk mengikuti gender.',
  'طَبِيبٌ=dokter (lk)|طَبِيبَةٌ=dokter (pr)|صَدِيقٌ=teman (lk)|صَدِيقَةٌ=teman (pr)|شَمْسٌ=matahari|يَدٌ=tangan',
  'هُوَ طَبِيبٌ مَاهِرٌ=Dia dokter yang mahir.;هِيَ طَبِيبَةٌ مَاهِرَةٌ=Dia dokter (pr) yang mahir.;صَدِيقَتِي هُنَا=Teman perempuanku di sini.;الشَّمْسُ حَارَّةٌ=Matahari panas.',
  'هِيَ ___~صَدِيقَةٌ~صَدِيقٌ;طَبِيبٌ~Muannats.|اليَدُ ___~نَظِيفَةٌ~نَظِيفٌ;نَظِيفًا~يَدٌ muannats.|هُوَ ___~مُعَلِّمٌ~مُعَلِّمَةٌ;طَالِبَةٌ~Mudzakkar.'
);
PA1(
  'ar20',
  'Huruf jar membuat isim sesudahnya majrur, tandanya kasrah pada isim tunggal.|لِ berarti milik atau untuk, بِ berarti dengan. Keduanya menempel.|مِنْ sebelum ال dibaca مِنَ.',
  'المَكْتَبَةُ=perpustakaan|الفَصْلُ=ruang kelas|الشَّارِعُ=jalan|الحَقِيبَةُ=tas itu|لِ=milik atau untuk|بِ=dengan',
  'أَنَا فِي الفَصْلِ=Saya di kelas.;أَذْهَبُ إِلَى المَكْتَبَةِ=Saya pergi ke perpustakaan.;أَكْتُبُ بِالقَلَمِ=Saya menulis dengan pena.;خَرَجَ مِنَ البَيْتِ=Dia keluar dari rumah.',
  'الكِتَابُ فِي ___~الحَقِيبَةِ~الحَقِيبَةُ;الحَقِيبَةَ~Majrur sesudah فِي.|ذَهَبَ ___ السُّوقِ~إِلَى~مَعَ;عَنْ~Menyatakan tujuan.|هٰذَا القَلَمُ ___~لِزَيْدٍ~لِزَيْدٌ;لِزَيْدًا~Majrur sesudah لِ.'
);
PA1(
  'ar35',
  'Dhamir munfashil biasanya menjadi mubtada.|Untuk dua orang: هُمَا dan أَنْتُمَا.|Untuk jamak: هُمْ (lk), هُنَّ (pr), أَنْتُمْ.',
  'هُمْ=mereka (lk)|هُنَّ=mereka (pr)|أَنْتُمْ=kalian (lk)|أَنْتُنَّ=kalian (pr)|هُمَا=mereka berdua|أَنْتُمَا=kalian berdua',
  'نَحْنُ طُلَّابٌ=Kami para siswa.;هُمْ مُعَلِّمُونَ=Mereka para guru.;أَنْتِ طَبِيبَةٌ=Kamu (pr) dokter.;هُمَا صَدِيقَانِ=Mereka berdua berteman.',
  '___ طُلَّابٌ~هُمْ~هِيَ;هُوَ~Khabarnya jamak.|___ مُعَلِّمَاتٌ~هُنَّ~هُمْ;أَنْتَ~Jamak muannats.|أَنَا وَأَخِي: ___ هُنَا~نَحْنُ~هُمْ;أَنْتُمْ~Termasuk pembicara.'
);
PA1(
  'ar36',
  'Kata tunjuk mengikuti gender dan jumlah benda.|Untuk jamak orang: هٰؤُلَاءِ (ini) dan أُولٰئِكَ (itu).|هٰذَا كِتَابٌ berarti “ini buku”; هٰذَا الكِتَابُ berarti “buku ini”.',
  'هٰؤُلَاءِ=ini (jamak)|أُولٰئِكَ=itu (jamak)|سَبُّورَةٌ=papan tulis|مِسْطَرَةٌ=penggaris|جِدَارٌ=dinding|سَقْفٌ=atap',
  'هٰؤُلَاءِ طُلَّابٌ=Mereka ini para siswa.;تِلْكَ سَبُّورَةٌ جَدِيدَةٌ=Itu papan tulis baru.;هٰذَا الجِدَارُ أَبْيَضُ=Dinding ini putih.;أُولٰئِكَ مُعَلِّمُونَ=Mereka itu para guru.',
  '___ مِسْطَرَةٌ~هٰذِهِ~هٰذَا;هٰؤُلَاءِ~Muannats tunggal.|___ رِجَالٌ~هٰؤُلَاءِ~هٰذَا;هٰذِهِ~Jamak orang.|___ سَقْفٌ~ذٰلِكَ~تِلْكَ;أُولٰئِكَ~Mudzakkar tunggal.'
);
PA1(
  'ar37',
  'هَلْ dan أَ menanyakan ya atau tidak.|مَا untuk benda, مَنْ untuk orang.|مَاذَا biasanya diikuti fi’il.',
  'هَلْ=apakah|كَمْ=berapa|مَاذَا=apa (sebelum fi’il)|مِنْ أَيْنَ=dari mana|إِلَى أَيْنَ=ke mana|أَيُّ=yang mana',
  'مَاذَا تَقْرَأُ؟=Kamu membaca apa?;إِلَى أَيْنَ تَذْهَبُ؟=Kamu pergi ke mana?;كَمْ كِتَابًا عِنْدَكَ؟=Kamu punya berapa buku?;لِمَاذَا أَنْتَ هُنَا؟=Mengapa kamu di sini?',
  '___ تَكْتُبُ؟~مَاذَا~مَنْ;أَيْنَ~Menanyakan objek fi’il.|___ أَنْتَ طَالِبٌ؟~هَلْ~مَا;كَمْ~Ya atau tidak.|___ حَالُكَ؟~كَيْفَ~مَتَى;أَيْنَ~Menanyakan keadaan.'
);
PA1(
  'ar38',
  'Zharaf berharakat fathah, isim sesudahnya majrur.|عِنْدَ menyatakan di sisi atau kepunyaan.|بَيْنَ diikuti dua hal yang dihubungkan وَ.',
  'بَيْنَ=di antara|عِنْدَ=di sisi|حَوْلَ=di sekitar|دَاخِلَ=di bagian dalam|خَارِجَ=di luar|وَسَطَ=di tengah',
  'الكُرْسِيُّ أَمَامَ المَكْتَبِ=Kursi di depan meja.;البَيْتُ بَيْنَ المَسْجِدِ وَالسُّوقِ=Rumah di antara masjid dan pasar.;الأَوْلَادُ خَارِجَ البَيْتِ=Anak-anak di luar rumah.;عِنْدِي سُؤَالٌ=Saya punya pertanyaan.',
  'القَلَمُ فَوْقَ ___~الكِتَابِ~الكِتَابُ;الكِتَابَ~Mudhaf ilaih majrur.|القِطُّ ___ الغُرْفَةِ~دَاخِلَ~دَاخِلُ;دَاخِلِ~Zharaf manshub.|الحَدِيقَةُ خَلْفَ ___~البَيْتِ~البَيْتُ;البَيْتَ~Majrur.'
);
PA1(
  'ar39',
  'Nakirah berarti sebuah atau seorang.|Sifat mengikuti maushufnya dalam ketentuan: قَلَمٌ جَدِيدٌ, القَلَمُ الجَدِيدُ.|القَلَمُ جَدِيدٌ adalah kalimat: pena itu baru.',
  'بَابٌ=sebuah pintu|مَكْتَبٌ=sebuah meja|وَرَقَةٌ=selembar kertas|صُورَةٌ=sebuah gambar|سَيَّارَةٌ=sebuah mobil|دَرَّاجَةٌ=sebuah sepeda',
  'هٰذِهِ سَيَّارَةٌ جَدِيدَةٌ=Ini mobil baru.;السَّيَّارَةُ الجَدِيدَةُ هُنَا=Mobil yang baru di sini.;الصُّورَةُ جَمِيلَةٌ=Gambar itu indah.;رَأَيْتُ دَرَّاجَةً=Saya melihat sebuah sepeda.',
  'القَلَمُ ___ (pena yang baru)~الجَدِيدُ~جَدِيدٌ;جَدِيدًا~Sifat mengikuti ال.|هٰذَا بَابٌ ___~كَبِيرٌ~الكَبِيرُ;كَبِيرَةٌ~Sifat nakirah.|Bentuk nakirah ialah ___~وَرَقَةٌ~الوَرَقَةُ;الصُّورَةُ~Tanpa ال.'
);
PA1(
  'ar40',
  'Milik: ـِي (ku), ـكَ (mu lk), ـكِ (mu pr), ـهُ (nya lk), ـهَا (nya pr).|أَبٌ dan أَخٌ menjadi أَبُوكَ, أَخُوكَ saat bersambung.|لِي berarti saya punya.',
  'جَدٌّ=kakek|عَمٌّ=paman dari ayah|خَالَةٌ=bibi dari ibu|زَوْجٌ=suami|زَوْجَةٌ=istri|أُسْرَةٌ=keluarga',
  'هٰذِهِ أُسْرَتِي=Ini keluargaku.;أَبُوهُ طَبِيبٌ=Ayahnya dokter.;أُمُّهَا فِي المَطْبَخِ=Ibunya (pr) di dapur.;لِي أُخْتٌ صَغِيرَةٌ=Saya punya adik perempuan.',
  'اِسْمُ أُمِّ ___ (nya, lk)~هِ~هَا;ي~Pemilik laki-laki.|هٰذَا أَخِي، ___ زَيْدٌ~اِسْمُهُ~اِسْمُهَا;اِسْمِي~Merujuk saudara laki-laki.|أَيْنَ ___ يَا مَرْيَمُ؟~أَبُوكِ~أَبُوكَ;أَبُوهُ~Lawan bicara perempuan.'
);
PA1(
  'ar41',
  'Untuk mengatakan ada: فِي البَيْتِ غُرْفَةٌ.|Bila khabar berupa jar majrur dan mubtada nakirah, khabar didahulukan.|Sifat mengikuti gender benda.',
  'بَابُ البَيْتِ=pintu rumah|أَرِيكَةٌ=sofa|خِزَانَةٌ=lemari|مِرْآةٌ=cermin|ثَلَّاجَةٌ=kulkas|سُلَّمٌ=tangga',
  'فِي المَطْبَخِ ثَلَّاجَةٌ=Di dapur ada kulkas.;فِي الغُرْفَةِ سَرِيرٌ وَخِزَانَةٌ=Di kamar ada ranjang dan lemari.;المِرْآةُ فِي الحَمَّامِ=Cermin ada di kamar mandi.;أَجْلِسُ عَلَى الأَرِيكَةِ=Saya duduk di sofa.',
  'فِي البَيْتِ ___~حَدِيقَةٌ~حَدِيقَةً;حَدِيقَةٍ~Mubtada muakhkhar marfu’.|أَنَامُ عَلَى ___~السَّرِيرِ~السَّرِيرُ;السَّرِيرَ~Majrur.|الثَّلَّاجَةُ ___~جَدِيدَةٌ~جَدِيدٌ;جَدِيدًا~Muannats.'
);
PA1(
  'ar42',
  'أَنَا آكُلُ، أَنْتَ تَأْكُلُ، هُوَ يَأْكُلُ.|Objek (maf’ul bih) berharakat fathah.|هَلْ تُرِيدِينَ dipakai untuk lawan bicara perempuan.',
  'لَحْمٌ=daging|سَمَكٌ=ikan|فَاكِهَةٌ=buah|عَصِيرٌ=jus|شَايٌ=teh|قَهْوَةٌ=kopi',
  'آكُلُ السَّمَكَ=Saya makan ikan.;تَشْرَبُ أُمِّي الشَّايَ=Ibuku minum teh.;أُرِيدُ عَصِيرًا بَارِدًا=Saya mau jus dingin.;لَا أَشْرَبُ القَهْوَةَ=Saya tidak minum kopi.',
  'يَأْكُلُ الوَلَدُ ___~الفَاكِهَةَ~الفَاكِهَةُ;الفَاكِهَةِ~Maf’ul bih manshub.|أُرِيدُ ___~لَحْمًا~لَحْمٌ;لَحْمٍ~Objek nakirah.|هِيَ ___ المَاءَ~تَشْرَبُ~يَشْرَبُ;أَشْرَبُ~Pelaku dia perempuan.'
);
PA1(
  'ar43',
  'بِكَمْ menanyakan harga.|أَعْطِنِي berarti berilah saya.|مِنْ فَضْلِكَ berarti tolong.',
  'قَمِيصٌ=kemeja|حِذَاءٌ=sepatu|بَائِعٌ=penjual|أَعْطِنِي=berilah saya|مِنْ فَضْلِكَ=tolong|أَشْتَرِي=saya membeli',
  'أَشْتَرِي حِذَاءً جَدِيدًا=Saya membeli sepatu baru.;أَعْطِنِي خُبْزًا مِنْ فَضْلِكَ=Tolong beri saya roti.;البَائِعُ فِي الدُّكَّانِ=Penjual ada di toko.;هٰذَا القَمِيصُ رَخِيصٌ=Kemeja ini murah.',
  '___ هٰذَا الحِذَاءُ؟~بِكَمْ~أَيْنَ;مَنْ~Menanyakan harga.|أَشْتَرِي ___~قَمِيصًا~قَمِيصٌ;قَمِيصٍ~Objek manshub.|الحِذَاءُ ___~غَالٍ~غَالِيَةٌ;غَالِيًا~Mudzakkar, khabar.'
);
PA1(
  'ar44',
  'Pukul satu disebut السَّاعَةُ الوَاحِدَةُ.|Setengah: وَالنِّصْفُ. Seperempat: وَالرُّبْعُ.|Kurang seperempat: إِلَّا رُبْعًا.',
  'الأَحَدُ=Ahad|الاِثْنَيْنِ=Senin|اليَوْمَ=hari ini|غَدًا=besok|أَمْسِ=kemarin|النِّصْفُ=setengah',
  'السَّاعَةُ الثَّانِيَةُ وَالنِّصْفُ=Pukul setengah tiga.;أَدْرُسُ يَوْمَ الأَحَدِ=Saya belajar hari Ahad.;اليَوْمَ يَوْمُ الاِثْنَيْنِ=Hari ini hari Senin.;أَنَامُ فِي اللَّيْلِ=Saya tidur malam hari.',
  'السَّاعَةُ ___ (5.00)~الخَامِسَةُ~خَمْسَةٌ;الخَامِسُ~Bilangan tingkat muannats.|السَّاعَةُ السَّادِسَةُ وَ___ (6.15)~الرُّبْعُ~النِّصْفُ;الثُّلُثُ~Seperempat.|سَافَرَ ___~أَمْسِ~غَدًا;بَعْدَ~Fi’il lampau.'
);
PA1(
  'ar45',
  'Warna mudzakkar berpola أَفْعَلُ, muannats berpola فَعْلَاءُ.|Kedua pola tidak bertanwin.|Warna sebagai sifat mengikuti benda: القَلَمُ الأَحْمَرُ.',
  'لَوْنٌ=warna|حَمْرَاءُ=merah (pr)|زَرْقَاءُ=biru (pr)|خَضْرَاءُ=hijau (pr)|بَيْضَاءُ=putih (pr)|صَفْرَاءُ=kuning (pr)',
  'السَّمَاءُ زَرْقَاءُ=Langit biru.;الشَّجَرَةُ خَضْرَاءُ=Pohon itu hijau.;عِنْدِي قَمِيصٌ أَبْيَضُ=Saya punya kemeja putih.;الوَرْدَةُ الحَمْرَاءُ جَمِيلَةٌ=Mawar merah itu indah.',
  'السَّيَّارَةُ ___~بَيْضَاءُ~أَبْيَضُ;بَيْضَاءٌ~Muannats tanpa tanwin.|البَابُ ___~أَزْرَقُ~زَرْقَاءُ;أَزْرَقٌ~Mudzakkar tanpa tanwin.|الوَرَقَةُ ___~صَفْرَاءُ~أَصْفَرُ;أَخْضَرُ~Muannats.'
);
