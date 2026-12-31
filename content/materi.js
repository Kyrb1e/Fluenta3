// M(bahasa,nomor,level,unit,penjelasan,kata,contoh,arti,salah,tips,dialog,[soal,jawaban,pengecoh,alasan])
function M_(l, n, lv, unit, info, kata, ex, arti, salah, tip, dialog, soal) {
  A0(l, n, unit, info, kata, ex, arti, salah);
  const r = RULES.at(-1);
  r[1] = lv;
  r[4] = 'DASAR_' + lv;
  D(l + n, tip, dialog);
  r[8].unshift(soal);
}
M_(
  'en',
  40,
  'A0',
  'Bunyi dasar',
  'Satu huruf bisa punya beberapa bunyi. Bedakan vokal pendek dan panjang.',
  'ship=kapal|sheep=domba|sit=duduk|seat=kursi|full=penuh|food=makanan',
  'The sheep is on the ship.',
  'Domba itu ada di kapal.',
  'Menyamakan bunyi ship dan sheep.',
  'Tarik bibir lebih lebar untuk bunyi panjang ee.',
  'Is it a ship?=Apakah itu kapal?;No, it is a sheep.=Bukan, itu domba.',
  ['Mana yang bunyinya panjang?', 'sheep', 'ship;sit', 'ee dibaca panjang.']
);
M_(
  'en',
  41,
  'A0',
  'Negara',
  'Nama negara dan kebangsaan diawali huruf besar.',
  'Indonesia=Indonesia|Japan=Jepang|England=Inggris (negeri)|Germany=Jerman|country=negara|city=kota',
  'I am from Indonesia.',
  'Saya dari Indonesia.',
  'Menulis “indonesia” dengan huruf kecil.',
  'Gunakan from untuk asal.',
  'Where are you from?=Kamu dari mana?;I am from Indonesia.=Saya dari Indonesia.',
  ['I am ___ Japan.', 'from', 'in;of', 'Asal memakai from.']
);
M_(
  'en',
  42,
  'A1',
  'Kata kerja be',
  'I am, you/we/they are, he/she/it is.',
  'happy=senang|tired=lelah|busy=sibuk|ready=siap|hungry=lapar|late=terlambat',
  'She is busy.',
  'Dia sibuk.',
  '“She busy” tanpa is.',
  'Kata sifat butuh am, is, atau are.',
  'Are you ready?=Kamu siap?;Yes, I am.=Ya.',
  ['They ___ hungry.', 'are', 'is;am', 'they memakai are.']
);
M_(
  'en',
  43,
  'A1',
  'Jamak',
  'Umumnya tambah -s. Sebagian tidak beraturan.',
  'books=buku-buku|boxes=kotak-kotak|children=anak-anak|men=para pria|women=para wanita|cities=kota-kota',
  'I have two boxes.',
  'Saya punya dua kotak.',
  'Menulis “childs”.',
  'Akhiran -x ditambah -es.',
  'How many books?=Berapa buku?;Three books.=Tiga buku.',
  ['Bentuk jamak “child” ialah ___.', 'children', 'childs;childes', 'Jamak tidak beraturan.']
);
M_(
  'en',
  44,
  'A1',
  'Kepemilikan',
  'my, your, his, her, our, their diletakkan sebelum benda.',
  'my=milikku|your=milikmu|his=miliknya (pria)|her=miliknya (wanita)|our=milik kami|their=milik mereka',
  'Her name is Sari.',
  'Namanya Sari.',
  'Tertukar his dan her.',
  'his untuk pria, her untuk wanita.',
  'Is this your pen?=Ini penamu?;No, it is his pen.=Bukan, itu pena dia.',
  ['Budi loves ___ mother.', 'his', 'her;their', 'Pemiliknya pria.']
);
M_(
  'en',
  45,
  'A1',
  'Kalimat tanya',
  'Kata tanya diikuti kata bantu lalu subjek.',
  'what=apa|where=di mana|when=kapan|who=siapa|why=mengapa|how=bagaimana',
  'Where do you live?',
  'Di mana kamu tinggal?',
  '“Where you live?” tanpa do.',
  'he dan she memakai does.',
  'When do you study?=Kapan kamu belajar?;I study at night.=Saya belajar malam hari.',
  ['___ does she work?', 'Where', 'Who;What are', 'Menanyakan tempat.']
);
M_(
  'en',
  46,
  'A1',
  'Ada',
  'there is untuk satu, there are untuk banyak.',
  'table=meja|chair=kursi|window=jendela|door=pintu|bed=tempat tidur|lamp=lampu',
  'There are two chairs.',
  'Ada dua kursi.',
  '“There is two chairs”.',
  'Cocokkan dengan jumlah benda.',
  'Is there a lamp?=Ada lampu?;Yes, there is.=Ya, ada.',
  ['There ___ a door.', 'is', 'are;am', 'Satu benda.']
);
M_(
  'en',
  47,
  'A1',
  'Preposisi tempat',
  'in di dalam, on di atas, under di bawah, next to di samping.',
  'in=di dalam|on=di atas|under=di bawah|next to=di samping|behind=di belakang|between=di antara',
  'The cat is under the table.',
  'Kucing ada di bawah meja.',
  'Memakai in untuk permukaan.',
  'on berarti menempel di permukaan.',
  'Where is my bag?=Di mana tasku?;It is on the chair.=Di atas kursi.',
  ['The book is ___ the table.', 'on', 'in;at', 'Di permukaan meja.']
);
M_(
  'en',
  48,
  'A1',
  'Jam',
  'o’clock untuk jam tepat, half past untuk lewat 30 menit.',
  'time=waktu|hour=jam|minute=menit|half=setengah|quarter=seperempat|noon=tengah hari',
  'It is half past seven.',
  'Sekarang pukul 07.30.',
  'Mengira half past seven berarti 06.30.',
  'past berarti lewat.',
  'What time is it?=Jam berapa?;It is nine o’clock.=Pukul sembilan.',
  ['07.30 dibaca half past ___.', 'seven', 'eight;six', '30 menit lewat dari tujuh.']
);
M_(
  'en',
  49,
  'A1',
  'Rutinitas',
  'Kebiasaan memakai present simple.',
  'wake up=bangun|take a shower=mandi|eat breakfast=sarapan|go to work=berangkat kerja|cook=memasak|sleep=tidur',
  'I wake up at five.',
  'Saya bangun pukul lima.',
  'Lupa -s pada he atau she.',
  'Tambah -s untuk orang ketiga tunggal.',
  'When do you sleep?=Kapan kamu tidur?;I sleep at ten.=Saya tidur pukul sepuluh.',
  ['He ___ up early.', 'wakes', 'wake;waking', 'he memakai -s.']
);
M_(
  'en',
  50,
  'A1',
  'Makanan',
  'Benda tak terhitung memakai some, bukan a.',
  'rice=nasi|bread=roti|egg=telur|water=air|milk=susu|fruit=buah',
  'I want some water.',
  'Saya mau air.',
  'Mengatakan “a rice”.',
  'Air dan nasi tak terhitung.',
  'Do you like rice?=Kamu suka nasi?;Yes, very much.=Ya, sangat suka.',
  ['I eat ___ egg.', 'an', 'a;some', 'Bunyi awal vokal.']
);
M_(
  'en',
  51,
  'A1',
  'Belanja',
  'Tanya harga dengan How much.',
  'price=harga|money=uang|cheap=murah|expensive=mahal|buy=membeli|shop=toko',
  'How much is this?',
  'Berapa harganya?',
  'Memakai How many untuk harga.',
  'How much untuk harga, How many untuk jumlah.',
  'How much is it?=Berapa harganya?;It is five dollars.=Lima dolar.',
  ['How ___ is the bag?', 'much', 'many;old', 'Menanyakan harga.']
);
M_(
  'en',
  52,
  'A1',
  'Rumah',
  'Sebut ruangan dan isinya.',
  'house=rumah|kitchen=dapur|bedroom=kamar tidur|bathroom=kamar mandi|garden=kebun|living room=ruang tamu',
  'The kitchen is small.',
  'Dapurnya kecil.',
  'Mengatakan “in home”.',
  'Katakan at home.',
  'Where is your father?=Di mana ayahmu?;He is in the garden.=Di kebun.',
  ['I am ___ home.', 'at', 'in;on', 'Ungkapan tetap at home.']
);
M_(
  'en',
  53,
  'A1',
  'Suka dan tidak',
  'like diikuti benda atau verba-ing.',
  'like=suka|love=sangat suka|hate=benci|swimming=berenang|reading=membaca|singing=bernyanyi',
  'I like reading.',
  'Saya suka membaca.',
  '“I like read”.',
  'Setelah like pakai verba-ing.',
  'Do you like swimming?=Kamu suka berenang?;No, I do not.=Tidak.',
  ['She likes ___.', 'singing', 'sing;sings', 'like + verba-ing.']
);
M_(
  'de',
  40,
  'A0',
  'Pelafalan',
  'ei dibaca ai, ie dibaca i panjang, w dibaca v.',
  'nein=tidak|Bier=bir|Wein=anggur (minuman)|vier=empat|zwei=dua|wie=bagaimana',
  'Wie geht’s?',
  'Apa kabar?',
  'Tertukar ei dan ie.',
  'Huruf kedua menentukan bunyinya.',
  'Wie bitte?=Maaf, bagaimana?;Nein, danke.=Tidak, terima kasih.',
  ['Bunyi ei dibaca ___.', 'ai', 'i;e', 'Contohnya nein.']
);
M_(
  'de',
  41,
  'A0',
  'Negara',
  'Asal dinyatakan dengan aus.',
  'Deutschland=Jerman|Indonesien=Indonesia|Japan=Jepang|Österreich=Austria|Land=negara|Stadt=kota',
  'Ich komme aus Indonesien.',
  'Saya berasal dari Indonesia.',
  'Memakai von untuk asal negara.',
  'Woher menanyakan asal.',
  'Woher kommst du?=Kamu dari mana?;Ich komme aus Japan.=Saya dari Jepang.',
  ['Ich komme ___ Indonesien.', 'aus', 'in;von', 'Asal memakai aus.']
);
