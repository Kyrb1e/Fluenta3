// Pendalaman materi: aturan rinci, contoh, dan perbandingan salah dengan benar.
const DALAMI = {
  en4: [
    [
      'Untuk keadaan sekarang atau nanti yang tidak nyata atau kecil kemungkinannya.',
      'Past di sini bukan waktu lampau, melainkan tanda jarak dari kenyataan.',
      'would menyatakan hasil pasti, could kemampuan, might kemungkinan.'
    ],
    [
      ['If I had a car, I could drive you.', 'Kalau punya mobil, saya bisa mengantarmu.'],
      ['If it rained, we might stay in.', 'Kalau hujan, mungkin kami di rumah.'],
      ['What would you do in my place?', 'Apa yang kamu lakukan di posisiku?']
    ],
    'If I would have time, I’d help.',
    'If I had time, I’d help.'
  ],
  en10: [
    [
      'Kala mundur: am jadi was, will jadi would, past jadi past perfect.',
      'Kata ganti dan keterangan ikut berubah: tomorrow jadi the next day.',
      'Pertanyaan tidak langsung memakai urutan subjek lalu verba; ya atau tidak memakai if.'
    ],
    [
      ['He said he would call the next day.', 'Katanya dia akan menelepon esok harinya.'],
      ['She asked if I was free.', 'Dia bertanya apakah saya senggang.'],
      ['They told us to wait.', 'Mereka menyuruh kami menunggu.']
    ],
    'She asked where did I live.',
    'She asked where I lived.'
  ],
  en11: [
    [
      'Sesudah preposisi selalu -ing: good at swimming.',
      'enjoy, avoid, suggest diikuti -ing; want, decide, refuse diikuti to.',
      'stop smoking berarti berhenti merokok; stop to smoke berhenti untuk merokok.'
    ],
    [
      ['I remember locking the door.', 'Saya ingat sudah mengunci pintu.'],
      ['Remember to lock the door.', 'Ingat untuk mengunci pintu.'],
      ['I look forward to seeing you.', 'Saya menantikan bertemu Anda.']
    ],
    'I suggest to go now.',
    'I suggest going now.'
  ],
  en18: [
    [
      'Klausa pembatas menentukan yang mana; tanpa koma dan boleh memakai that.',
      'Klausa tambahan diapit koma; tidak boleh memakai that.',
      'Kata ganti relatif boleh dihilangkan bila menjadi objek.'
    ],
    [
      ['The film we saw was long.', 'Film yang kami tonton panjang.'],
      ['My brother, who lives in Bali, is a chef.', 'Kakakku, yang tinggal di Bali, koki.'],
      ['That is the house where I grew up.', 'Itu rumah tempat saya dibesarkan.']
    ],
    'The man which called is here.',
    'The man who called is here.'
  ],
  en77: [
    [
      'Membayangkan masa lalu yang berbeda; kenyataannya sebaliknya.',
      'would have bisa diganti could have (mampu) atau might have (mungkin).',
      'Ragam resmi: Had I known, tanpa if.'
    ],
    [
      ['Had I known, I would have called.', 'Andai tahu, saya sudah menelepon.'],
      ['We could have won if we had practised.', 'Kita bisa menang kalau dulu berlatih.'],
      ['If it hadn’t rained, we might have gone.', 'Kalau tidak hujan, mungkin kami pergi.']
    ],
    'If I would have seen it, I would tell you.',
    'If I had seen it, I would have told you.'
  ],
  en78: [
    [
      'Untuk sekarang: must, might, can’t + verba dasar.',
      'Untuk masa lalu: must have, might have, can’t have + V3.',
      'Untuk yang sedang berlangsung: must be + -ing.'
    ],
    [
      ['She must have forgotten.', 'Dia pasti lupa.'],
      ['They might be waiting outside.', 'Mungkin mereka menunggu di luar.'],
      ['He can’t have finished already.', 'Tidak mungkin dia sudah selesai.']
    ],
    'He must forgot his key.',
    'He must have forgotten his key.'
  ],
  en79: [
    [
      'wish + past: ingin keadaan sekarang berbeda.',
      'wish + had + V3: menyesali masa lalu.',
      'wish + would: kesal pada kebiasaan orang lain, bukan diri sendiri.'
    ],
    [
      ['I wish I knew the answer.', 'Andai saya tahu jawabannya.'],
      ['I wish I had saved more.', 'Andai dulu saya lebih banyak menabung.'],
      ['I wish you would listen.', 'Coba kamu mau mendengarkan.']
    ],
    'I wish I would be taller.',
    'I wish I were taller.'
  ],
  en80: [
    [
      'Butuh titik waktu di masa depan, sering dengan by.',
      'Sesudah by the time pakai present, bukan will.',
      'will be + -ing untuk kegiatan yang sedang berlangsung nanti.'
    ],
    [
      ['By June I will have graduated.', 'Sebelum Juni berakhir saya sudah lulus.'],
      ['By the time you arrive, we will have eaten.', 'Saat kamu tiba, kami sudah makan.'],
      ['This time tomorrow I will be flying.', 'Besok jam segini saya sedang terbang.']
    ],
    'By the time you will come, I will leave.',
    'By the time you come, I will have left.'
  ],
  en81: [
    [
      'have + benda + V3: orang lain mengerjakannya untuk kita.',
      'get + benda + V3 sama artinya, lebih santai.',
      'have + orang + verba dasar; get + orang + to + verba.'
    ],
    [
      ['I had my hair cut.', 'Saya potong rambut (di tukang).'],
      ['She had the mechanic check the brakes.', 'Dia menyuruh montir memeriksa rem.'],
      ['We got him to sign it.', 'Kami berhasil membujuknya menandatangani.']
    ],
    'I cut my hair at the salon yesterday.',
    'I had my hair cut at the salon yesterday.'
  ],
  en82: [
    [
      'Benda tunggal yang bisa dihitung wajib punya penentu.',
      'a saat pertama disebut, the saat sudah dikenal.',
      'Sungai dan laut memakai the; kebanyakan negara dan kota tidak.'
    ],
    [
      ['I saw a dog. The dog was hungry.', 'Saya melihat anjing. Anjing itu lapar.'],
      ['Life is short.', 'Hidup itu singkat.'],
      ['The Nile flows through Egypt.', 'Sungai Nil mengalir melalui Mesir.']
    ],
    'The life is beautiful.',
    'Life is beautiful.'
  ],
  en83: [
    [
      'Susunan: akui, bantah, beri alasan atau bukti.',
      'Lunakkan dengan I see your point, but atau That may be true, although.',
      'Serang gagasannya, bukan orangnya.'
    ],
    [
      ['I see your point, but the cost is high.', 'Saya paham, tetapi biayanya tinggi.'],
      ['That may be true; however, it is rare.', 'Mungkin benar, tetapi jarang.'],
      ['What evidence is there?', 'Apa buktinya?']
    ],
    'I am not agree.',
    'I don’t agree.'
  ],
  en84: [
    [
      'Sapaan Dear Ms Sari; bila nama tidak diketahui, Dear Sir or Madam.',
      'Paragraf pertama menyebut tujuan, terakhir menyebut tindakan yang diharapkan.',
      'Penutup: Yours sincerely bila menyebut nama, Yours faithfully bila tidak.'
    ],
    [
      ['I am writing to apply for the post.', 'Saya menulis untuk melamar posisi itu.'],
      ['Please find attached my CV.', 'Terlampir CV saya.'],
      ['I look forward to hearing from you.', 'Saya menunggu kabar Anda.']
    ],
    'I look forward to hear from you.',
    'I look forward to hearing from you.'
  ],
  en85: [
    [
      'Fakta bisa diperiksa; pendapat adalah penilaian.',
      'allegedly dan reportedly menandai hal yang belum dipastikan.',
      'Judul berita sering menghilangkan article dan be.'
    ],
    [
      ['According to police, the road is closed.', 'Menurut polisi, jalan ditutup.'],
      ['The man allegedly took the money.', 'Pria itu diduga mengambil uangnya.'],
      ['Prices are reported to be rising.', 'Harga dikabarkan naik.']
    ],
    'According to me, it is fake.',
    'In my opinion, it is fake.'
  ],
  en86: [
    [
      'A leads to B: A sebab, B akibat.',
      'B results from A: arah sebaliknya.',
      'because of diikuti nomina; because diikuti klausa.'
    ],
    [
      ['Deforestation leads to flooding.', 'Penggundulan hutan menyebabkan banjir.'],
      ['The damage resulted from the storm.', 'Kerusakan akibat badai.'],
      ['Fish died because the river was polluted.', 'Ikan mati karena sungai tercemar.']
    ],
    'It happened because of it rained.',
    'It happened because it rained.'
  ],
  en87: [
    [
      'used to + verba: tujuan alat (pasif be used).',
      'used for + -ing: fungsi umum.',
      'be used to + -ing berarti terbiasa; used to + verba berarti dulu biasa.'
    ],
    [
      ['This sensor is used to measure heat.', 'Sensor ini dipakai untuk mengukur panas.'],
      ['I am used to working online.', 'Saya terbiasa bekerja daring.'],
      ['I used to write letters.', 'Dulu saya biasa menulis surat.']
    ],
    'It is used for measure heat.',
    'It is used for measuring heat.'
  ]
};
Object.assign(DALAMI, {
  ar5: [
    [
      'إِنَّ dan saudaranya masuk pada mubtada dan khabar: mubtada jadi manshub sebagai isimnya, khabar tetap marfu’.',
      'أَنَّ menyambung di tengah kalimat; إِنَّ dipakai di awal kalimat dan sesudah قَالَ.',
      'Jika khabarnya jar majrur dan isimnya nakirah, khabar didahulukan.'
    ],
    [
      ['إِنَّ الطَّالِبَيْنِ مُجْتَهِدَانِ', 'Sungguh kedua siswa itu rajin.'],
      ['قَالَ إِنِّي مَرِيضٌ', 'Dia berkata bahwa dia sakit.'],
      ['إِنَّ فِي البَيْتِ رَجُلًا', 'Sungguh di rumah ada seorang lelaki.']
    ],
    'إِنَّ المُعَلِّمُونَ حَاضِرِينَ',
    'إِنَّ المُعَلِّمِينَ حَاضِرُونَ'
  ],
  ar11: [
    [
      'Hal menjawab pertanyaan كَيْفَ.',
      'Shahibul hal (yang diterangkan) umumnya ma’rifah.',
      'Hal bisa berupa kata, kalimat (sering dengan وَ), atau jar majrur.'
    ],
    [
      ['عَادَ الجُنُودُ مُنْتَصِرِينَ', 'Para tentara pulang dengan menang.'],
      ['دَخَلْتُ وَالإِمَامُ يَخْطُبُ', 'Saya masuk saat imam berkhutbah.'],
      ['رَأَيْتُ الهِلَالَ بَيْنَ السَّحَابِ', 'Saya melihat hilal di antara awan.']
    ],
    'جَاءَتِ البِنْتُ ضَاحِكًا',
    'جَاءَتِ البِنْتُ ضَاحِكَةً'
  ],
  ar19: [
    [
      'Maushul selalu butuh shilah, yaitu kalimat atau jar majrur sesudahnya.',
      'Dhamir dalam shilah (‘a’id) cocok dengan maushulnya.',
      'Sesudah isim nakirah tidak dipakai الَّذِي; langsung kalimat sifat.'
    ],
    [
      ['هٰذَا الكِتَابُ الَّذِي قَرَأْتُهُ', 'Ini buku yang saya baca.'],
      ['فَازَ مَنِ اجْتَهَدَ', 'Beruntung orang yang bersungguh-sungguh.'],
      ['رَأَيْتُ رَجُلًا يَبْكِي', 'Saya melihat lelaki yang menangis.']
    ],
    'رَأَيْتُ رَجُلًا الَّذِي يَبْكِي',
    'رَأَيْتُ رَجُلًا يَبْكِي'
  ],
  ar21: [
    [
      'Majhul madhi: huruf pertama didhammah, sebelum akhir dikasrah.',
      'Majhul mudhari’: huruf pertama didhammah, sebelum akhir difathah.',
      'Fi’il menyesuaikan gender na’ib al-fa’il.'
    ],
    [
      ['يُكْتَبُ الدَّرْسُ', 'Pelajaran ditulis.'],
      ['سُرِقَتِ السَّيَّارَةُ', 'Mobil itu dicuri.'],
      ['أُعْطِيَ الفَقِيرُ دِرْهَمًا', 'Orang fakir diberi satu dirham.']
    ],
    'كُتِبَ الرِّسَالَةُ',
    'كُتِبَتِ الرِّسَالَةُ'
  ],
  ar66: [
    [
      'Penguat: ضَرَبْتُ ضَرْبًا.',
      'Penjelas jenis: masdar diberi sifat atau mudhaf ilaih.',
      'Penjelas bilangan: ضَرْبَةً, ضَرْبَتَيْنِ, ضَرَبَاتٍ.'
    ],
    [
      ['سَارَ سَيْرَ العُقَلَاءِ', 'Dia berjalan seperti orang berakal.'],
      ['فَرِحْتُ فَرَحًا شَدِيدًا', 'Saya sangat gembira.'],
      ['سَجَدْتُ سَجْدَتَيْنِ', 'Saya sujud dua kali.']
    ],
    'ضَرَبْتُهُ ضَرْبٌ شَدِيدٌ',
    'ضَرَبْتُهُ ضَرْبًا شَدِيدًا'
  ],
  ar67: [
    [
      'Berupa masdar yang menjelaskan alasan.',
      'Waktu dan pelakunya sama dengan fi’ilnya.',
      'Bila syarat tidak terpenuhi, pakai huruf lam.'
    ],
    [
      ['وَقَفَ الطُّلَّابُ إِجْلَالًا لَهُ', 'Para siswa berdiri menghormatinya.'],
      ['تَصَدَّقْتُ ابْتِغَاءَ الأَجْرِ', 'Saya bersedekah mengharap pahala.'],
      ['جِئْتُ لِلْمَاءِ', 'Saya datang untuk air.']
    ],
    'جِئْتُ المَاءَ (maksudnya: demi air)',
    'جِئْتُ لِلْمَاءِ'
  ],
  ar68: [
    [
      'Wawunya bermakna bersama.',
      'Harus didahului kalimat yang memuat fi’il atau yang semakna.',
      'Jika keduanya sama-sama berbuat, boleh ‘athaf.'
    ],
    [
      ['سَارَ الرَّجُلُ وَالجَبَلَ', 'Lelaki itu berjalan menyusuri gunung.'],
      ['جَاءَ الأَمِيرُ وَالجَيْشَ', 'Pemimpin datang bersama pasukan.'],
      ['تَخَاصَمَ زَيْدٌ وَعَمْرٌو', 'Zaid dan Amr bertengkar (‘athaf).']
    ],
    'تَخَاصَمَ زَيْدٌ وَعَمْرًا',
    'تَخَاصَمَ زَيْدٌ وَعَمْرٌو'
  ],
  ar69: [
    [
      'Zharaf mengandung makna فِي tanpa menyebutnya.',
      'Bila فِي disebut, kata itu menjadi majrur.',
      'Nama tempat yang dinashabkan umumnya yang tidak tertentu, seperti arah.'
    ],
    [
      ['سَافَرْتُ يَوْمَ الجُمُعَةِ', 'Saya pergi hari Jumat.'],
      ['جَلَسْتُ أَمَامَ البَيْتِ', 'Saya duduk di depan rumah.'],
      ['صَلَّيْتُ فِي المَسْجِدِ', 'Saya salat di masjid.']
    ],
    'صَلَّيْتُ المَسْجِدَ',
    'صَلَّيْتُ فِي المَسْجِدِ'
  ],
  ar70: [
    [
      'Mitsal: huruf illat di awal; ajwaf: di tengah; naqish: di akhir.',
      'Pada mitsal wawi, wawu sering gugur di mudhari’: وَعَدَ، يَعِدُ.',
      'Pada naqish majzum, huruf illatnya dibuang.'
    ],
    [
      ['يَعِدُ', 'dia berjanji'],
      ['قُلْتُ', 'saya berkata'],
      ['لَمْ يَدْعُ', 'dia tidak memanggil']
    ],
    'لَمْ يَرْمِي',
    'لَمْ يَرْمِ'
  ],
  ar71: [
    [
      'Sebabnya antara lain nama asing, nama muannats, pola fi’il, dan shighah muntahal jumu’.',
      'Jarr ditandai fathah, bukan kasrah.',
      'Dengan ال atau idhafah, kembali berkasrah.'
    ],
    [
      ['مَرَرْتُ بِإِبْرَاهِيمَ', 'Saya melewati Ibrahim.'],
      ['فِي مَصَابِيحَ', 'pada lampu-lampu'],
      ['فِي المَسَاجِدِ', 'di masjid-masjid']
    ],
    'ذَهَبْتُ إِلَى المَسَاجِدَ',
    'ذَهَبْتُ إِلَى المَسَاجِدِ'
  ],
  ar72: [
    [
      'إِنْ، مَنْ، مَا، مَهْمَا، مَتَى، أَيْنَ menjazmkan dua fi’il.',
      'Jawab yang berupa jumlah ismiyah atau perintah diberi فَ.',
      'لَوْ dan إِذَا tidak menjazmkan.'
    ],
    [
      ['مَنْ يَعْمَلْ يَنْجَحْ', 'Siapa bekerja akan berhasil.'],
      ['إِنْ تَزُرْنِي فَأَنْتَ مُكَرَّمٌ', 'Jika mengunjungiku, kamu dimuliakan.'],
      ['لَوِ اجْتَهَدَ لَنَجَحَ', 'Andai rajin, tentu lulus.']
    ],
    'إِنْ سَأَلَكَ فَقِيرٌ أَعْطِهِ',
    'إِنْ سَأَلَكَ فَقِيرٌ فَأَعْطِهِ'
  ],
  ar73: [
    [
      'Dari fi’il tiga huruf: مَفْعَلٌ bila mudhari’nya berdhammah atau berfathah ‘ain.',
      'مَفْعِلٌ bila mudhari’nya berkasrah ‘ain atau fi’ilnya mitsal wawi.',
      'Sebagian bentuk menyimpang dari kaidah, seperti مَسْجِدٌ.'
    ],
    [
      ['مَكْتَبٌ', 'tempat menulis'],
      ['مَنْزِلٌ', 'tempat singgah'],
      ['مَوْقِفٌ', 'tempat berhenti']
    ],
    'مَجْلَسٌ',
    'مَجْلِسٌ'
  ],
  ar74: [
    [
      'Pola umum: مِفْعَلٌ، مِفْعَالٌ، مِفْعَلَةٌ.',
      'Huruf mim di awalnya berkasrah.',
      'Ada alat yang namanya tidak diambil dari fi’il.'
    ],
    [
      ['مِقَصٌّ', 'gunting'],
      ['مِصْبَاحٌ', 'lampu'],
      ['قَلَمٌ', 'pena']
    ],
    'مَفْتَاحٌ',
    'مِفْتَاحٌ'
  ],
  ar75: [
    [
      'Berita sering memakai jumlah fi’liyah: fi’il dulu.',
      'Fi’il di depan fa’il tetap tunggal.',
      'Sumber disebut dengan وَفْقًا لِـ.'
    ],
    [
      ['أَعْلَنَ الوُزَرَاءُ القَرَارَ', 'Para menteri mengumumkan keputusan.'],
      ['وَفْقًا لِلْمَصْدَرِ', 'menurut sumber'],
      ['صَرَّحَ المُتَحَدِّثُ', 'juru bicara menyatakan']
    ],
    'أَعْلَنُوا الوُزَرَاءُ',
    'أَعْلَنَ الوُزَرَاءُ'
  ],
  ar76: [
    [
      'Minta pendapat: مَا رَأْيُكَ؟',
      'Setuju: أُوَافِقُكَ; tidak setuju dengan halus: مَعَ احْتِرَامِي.',
      'Beri alasan dengan لِأَنَّ diikuti isim manshub.'
    ],
    [
      ['مَعَ احْتِرَامِي، لَا أُوَافِقُ', 'Dengan hormat, saya tidak setuju.'],
      ['أَظُنُّ أَنَّ الأَمْرَ سَهْلٌ', 'Saya kira urusannya mudah.'],
      ['لِأَنَّ الوَقْتَ ضَيِّقٌ', 'karena waktunya sempit']
    ],
    'لِأَنَّ الوَقْتُ ضَيِّقٌ',
    'لِأَنَّ الوَقْتَ ضَيِّقٌ'
  ]
});
