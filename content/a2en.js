// v107: A2 Inggris sampai ambang pendalaman. A2x(id, kata, contoh, soal).
function A2x(id, kata, kal, soal) {
  const r = cari(id),
    d = r[12];
  tambahKata(id, kata);
  KAL7[id] = [...(KAL7[id] || [r[6], ...d.dialog]), ...kal.split(';').map((x) => x.split('='))];
  r[8].push(...soal.split('|').map((x) => x.split('~')));
}
A2x(
  'en20',
  'weekend=akhir pekan|holiday=liburan|visit=mengunjungi|travel=bepergian|decide=memutuskan|hope=berharap',
  'I am going to study tonight.=Saya akan belajar malam ini.;She is going to buy a bike.=Dia akan membeli sepeda.;We are not going to stay long.=Kami tidak akan tinggal lama.;I think it will be fine.=Saya rasa akan baik-baik saja.',
  'I am going ___ cook.~to~for;at~Polanya going to + verba dasar.|She ___ going to travel.~is~are;am~She memakai is.|I think it ___ rain.~will~is;does~Prediksi berdasarkan pendapat memakai will.|They are going to ___ us.~visit~visits;visiting~Setelah to, verba dasar.|The phone is ringing. I ___ answer it.~will~am going;do~Keputusan spontan memakai will.'
);
A2x(
  'en54',
  'sleep=tidur|call=menelepon|watch=menonton|outside=di luar|last night=tadi malam|accident=kecelakaan',
  'They were playing at five.=Mereka sedang bermain pukul lima.;I was not listening.=Saya tidak sedang mendengarkan.;Were you working last night?=Apakah kamu sedang bekerja tadi malam?;He fell while he was running.=Dia jatuh saat sedang berlari.',
  'We ___ eating.~were~was;are~We memakai were pada masa lampau.|I ___ reading at nine last night.~was~were;am~I memakai was.|___ she sleeping?~Was~Were;Did~She memakai was.|The bell rang while we ___ talking.~were~was;are~We memakai were.'
);
A2x(
  'en55',
  'water=air|rice=nasi|bread=roti|egg=telur|a glass of=segelas|a slice of=seiris',
  'I bought two chairs.=Saya membeli dua kursi.;The information is useful.=Informasi itu berguna.;Can I have a glass of water?=Boleh minta segelas air?;We need some rice.=Kami perlu beras.',
  'Choose the uncountable noun: ___~money~coin;chair~Money tidak bisa dihitung langsung.|The furniture ___ new.~is~are;were being~Benda tak terhitung memakai verba tunggal.|I have two ___.~apples~apple;advices~Apple bisa dihitung.|She gave me a piece of ___.~advice~advices;an advice~Advice tidak dijamakkan.'
);
A2x(
  'en56',
  'how many=berapa banyak (terhitung)|how much=berapa banyak (tak terhitung)|time=waktu|people=orang-orang|salt=garam|only=hanya',
  'How many books do you have?=Berapa buku yang kamu punya?;I do not have much time.=Saya tidak punya banyak waktu.;There are a few people here.=Ada beberapa orang di sini.;Add a little salt.=Tambahkan sedikit garam.',
  'How ___ chairs are there?~many~much;little~Chairs terhitung.|We have only a ___ milk.~little~few;many~Milk tak terhitung.|I have a ___ friends here.~few~little;much~Friends terhitung.|There is too ___ sugar.~much~many;few~Sugar tak terhitung.'
);
A2x(
  'en57',
  'morning=pagi|weekday=hari kerja|late=terlambat|exercise=berolahraga|once=sekali|month=bulan',
  'I usually wake up at five.=Saya biasanya bangun pukul lima.;He never drinks coffee.=Dia tidak pernah minum kopi.;We sometimes eat out.=Kami kadang makan di luar.;How often do you exercise?=Seberapa sering kamu berolahraga?',
  'I ___ walk to school.~often~often am;am often~Kata frekuensi sebelum verba utama.|They are ___ busy.~usually~usual;use~Sesudah be dipakai usually.|How ___ do you swim?~often~many;long time~Menanyakan frekuensi.|She goes there ___ a week.~twice~two;second~Dua kali = twice.'
);
A2x(
  'en58',
  'please=tolong|enter=masuk|write=menulis|repeat=mengulangi|forget=lupa|shout=berteriak',
  'Please sit down.=Silakan duduk.;Do not be late.=Jangan terlambat.;Write your name here.=Tulis namamu di sini.;Let us wait outside.=Ayo tunggu di luar.',
  '___ your book, please.~Open~Opens;Opening~Perintah memakai verba dasar.|Do not ___.~shout~shouting;shouts~Setelah do not, verba dasar.|___ quiet, please.~Be~Are;Is~Kata sifat memakai be.|___ forget your bag.~Do not~Not;No~Larangan memakai do not.'
);
A2x(
  'en59',
  'map=peta|street=jalan|near=dekat|behind=di belakang|between=di antara|station=stasiun',
  'Go straight ahead.=Jalan lurus terus.;The bank is next to the school.=Bank itu di sebelah sekolah.;Where is the station?=Di mana stasiunnya?;It is between the park and the shop.=Letaknya di antara taman dan toko.',
  'Go ___ this street.~along~on to be;at~Menyusuri jalan memakai along.|The shop is next ___ the bank.~to~of;with~Polanya next to.|It is ___ the park and the school.~between~among;middle~Di antara dua tempat.|___ right at the bridge.~Turn~Turns;Turning~Perintah memakai verba dasar.'
);
A2x(
  'en60',
  'car=mobil|taxi=taksi|bicycle=sepeda|driver=sopir|seat=tempat duduk|on foot=berjalan kaki',
  'She goes to school on foot.=Dia ke sekolah dengan berjalan kaki.;The train leaves at seven.=Kereta berangkat pukul tujuh.;Where do I get off?=Di mana saya turun?;The flight is delayed.=Penerbangannya tertunda.',
  'I travel ___ train.~by~on;with~Moda transportasi memakai by.|He comes ___ foot.~on~by;with~Ungkapannya on foot.|We get ___ the bus here.~on~in to;at~Naik bus = get on.|The plane ___ at six.~leaves~leave;leaving~The plane = it.'
);
A2x(
  'en61',
  'toothache=sakit gigi|flu=flu|tired=lelah|nurse=perawat|water=air|better=lebih baik',
  'I feel tired today.=Saya merasa lelah hari ini.;You should see a doctor.=Kamu sebaiknya ke dokter.;My leg hurts.=Kaki saya sakit.;I hope you feel better.=Semoga lekas membaik.',
  'I have ___ cough.~a~an;some of~Ungkapannya a cough.|You should ___.~rest~to rest;resting~Setelah should, verba dasar.|My head ___.~hurts~hurt;hurting~My head = it.|She ___ a fever.~has~have;is~She memakai has.'
);
A2x(
  'en62',
  'weather=cuaca|sky=langit|sun=matahari|snow=salju|warm=hangat|cool=sejuk',
  'What is the weather like?=Bagaimana cuacanya?;It was cloudy yesterday.=Kemarin berawan.;It will be hot tomorrow.=Besok akan panas.;Take an umbrella with you.=Bawalah payung.',
  '___ is sunny today.~It~There;He~Cuaca memakai it.|What is the weather ___?~like~as;how~Ungkapannya what ... like.|It ___ cold yesterday.~was~is;were~Lampau, it memakai was.|It is ___ now.~raining~rain;rains~Setelah is, verba-ing.'
);
A2x(
  'en63',
  'music=musik|painting=melukis|camping=berkemah|hobby=hobi|weekend=akhir pekan|join=bergabung',
  'My hobby is gardening.=Hobi saya berkebun.;He is good at chess.=Dia pandai bermain catur.;Are you interested in music?=Apakah kamu tertarik pada musik?;We like camping on weekends.=Kami suka berkemah di akhir pekan.',
  'I enjoy ___.~swimming~swim;to swim~Setelah enjoy dipakai verba-ing.|She is good ___ drawing.~at~in to;for~Polanya good at.|He is interested ___ photography.~in~at;on~Polanya interested in.|What do you do in your free ___?~time~times of;hour~Ungkapannya free time.'
);
A2x(
  'en64',
  'wait=menunggu|later=nanti|busy=sibuk|answer=menjawab|invitation=undangan|bring=membawa',
  'Can we meet tomorrow?=Bisakah kita bertemu besok?;I will reply later.=Saya akan membalas nanti.;Thanks for your message.=Terima kasih atas pesanmu.;Sorry, I cannot come.=Maaf, saya tidak bisa datang.',
  'Sorry ___ the late reply.~for~of;to~Polanya sorry for.|See you ___ Monday.~on~in;at~Nama hari memakai on.|Can you call ___ tonight?~me~I;my~Objek memakai me.|Thanks for ___ me.~inviting~invite;to invite~Setelah for dipakai verba-ing.'
);
