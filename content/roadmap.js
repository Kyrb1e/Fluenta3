// Per level: unit dipisah ';'. Akhiran #n = terhubung ke pelajaran n.
const ROAD = {
  en: [
    'The alphabet=Alfabet#14;Greetings=Salam#13;This and these=Ini#15;Numbers=Angka;Colours=Warna;Family=Keluarga;Days and months=Hari dan bulan;Classroom language=Bahasa kelas;Basic sounds=Bunyi dasar;Countries=Negara',
    'To be=Kata kerja be;A and an=Artikel#7;Plurals=Jamak;Possessives=Kepemilikan;Present simple=Kebiasaan#1;Questions=Kalimat tanya;There is, there are=Ada;Prepositions of place=Preposisi tempat;Present continuous=Sedang berlangsung#19;Telling the time=Jam;Daily routine=Rutinitas;Food and drink=Makanan;Shopping=Belanja;My home=Rumah;Likes and dislikes=Suka dan tidak',
    'Past simple=Lampau#2;Past continuous=Sedang di masa lalu;Future plans=Rencana#20;Modal verbs=Modal#8;Comparatives=Perbandingan#16;Countable nouns=Nomina terhitung;Quantifiers=Penunjuk jumlah;Adverbs of frequency=Kekerapan;Imperatives=Perintah;Directions=Arah;Transport=Transportasi;Health=Kesehatan;Weather=Cuaca;Hobbies=Hobi;Short messages=Pesan singkat',
    'Present perfect=Sudah atau pernah#3;Present perfect continuous=Masih berlangsung;Past perfect=Lampau sebelum lampau;First conditional=Syarat nyata#17;Passive voice=Kalimat pasif#9;Used to=Dulu biasa;Phrasal verbs=Verba frasa;Question tags=Tanya penegas;Linking words=Kata penghubung;Giving opinions=Berpendapat;Telling stories=Bercerita;Work=Pekerjaan;Travel=Perjalanan;Education=Pendidikan;Informal emails=Surel santai',
    'Second conditional=Pengandaian#4;Third conditional=Pengandaian lampau;Reported speech=Ujaran tidak langsung#10;Gerunds and infinitives=Pola verba#11;Relative clauses=Anak kalimat relatif#18;Modals of deduction=Dugaan;Wish and if only=Harapan;Future perfect=Selesai kelak;Causative=Menyuruh;Articles in depth=Artikel lanjut;Debating=Berdebat;Formal emails=Surel resmi;Media and news=Media;Environment=Lingkungan;Technology=Teknologi',
    'Mixed conditionals=Syarat campuran#22;Inversion=Inversi#5;Substitution=Substitusi#12;Ellipsis=Pelesapan;Participle clauses=Klausa partisip;Nominalisation=Pembendaan;Collocations=Kolokasi;Idioms=Idiom;Discourse markers=Penanda wacana;Presentations=Presentasi;Negotiating=Negosiasi;Argumentative essays=Esai argumen;Report writing=Menulis laporan;Lectures=Menyimak kuliah;Critical reading=Membaca kritis',
    'Cleft sentences=Penekanan#6;Subjunctive=Subjungtif#23;Hedging=Melunakkan klaim#24;Register=Ragam bahasa;Rhetoric=Retorika;Irony=Ironi;Humour=Humor;Implied meaning=Makna tersirat;Accents=Aksen;World Englishes=Ragam dunia;Literature=Sastra;Legal English=Bahasa hukum;Editing=Menyunting;Synthesising sources=Sintesis sumber;Translation=Terjemahan'
  ],
  de: [
    'Alphabet und Umlaute=Alfabet#14;Begrüßung=Salam#13;Zahlen 1 bis 20=Angka#15;Zahlen bis 100=Angka sampai 100;Farben=Warna;Familie=Keluarga;Tage und Monate=Hari dan bulan;Im Kurs=Di kelas;Aussprache=Pelafalan;Länder=Negara',
    'Artikel und Genus=Gender#1;Das Verb sein=Verba sein#7;Das Verb haben=Verba haben;Präsens=Waktu kini;Verbzweitstellung=Aturan V2#2;Fragen=Kalimat tanya;Negation=Negasi#20;Plural=Jamak;Possessivartikel=Kepemilikan;Uhrzeit=Jam;Tagesablauf=Rutinitas;Essen und Trinken=Makanan;Einkaufen=Belanja;Wohnen=Tempat tinggal;Hobbys=Hobi',
    'Akkusativ=Kasus objek#3;Dativ=Kasus penerima#4;Modalverben=Modal#8;Trennbare Verben=Verba terpisah#9;Perfekt=Lampau#19;Imperativ=Perintah;Präpositionen=Preposisi;Komparativ=Perbandingan;Superlativ=Paling;Personalpronomen=Kata ganti;Wegbeschreibung=Arah;Verkehr=Transportasi;Gesundheit=Kesehatan;Wetter=Cuaca;Termine=Janji temu',
    'Nebensätze=Anak kalimat#5;Wechselpräpositionen=Preposisi dua kasus#10;Genitiv=Kepemilikan#16;Präteritum=Lampau tulis;Reflexive Verben=Verba refleksif;Verben mit Präpositionen=Verba berpreposisi;Infinitiv mit zu=Infinitif zu;Futur I=Masa depan;Temporalsätze=Klausa waktu;Indirekte Fragen=Tanya tidak langsung;Arbeit=Pekerjaan;Reisen=Perjalanan;Bildung=Pendidikan;Erzählen=Bercerita;E-Mails=Surel',
    'Passiv=Kalimat pasif#11;Adjektivdeklination=Akhiran adjektiva#17;Relativsätze=Klausa relatif#18;Konjunktiv II=Pengandaian;Plusquamperfekt=Lampau sebelum lampau;Finalsätze=Klausa tujuan;Konzessivsätze=Klausa pertentangan;N-Deklination=Deklinasi n;Futur II=Selesai kelak;Zustandspassiv=Pasif keadaan;Diskussion=Diskusi;Bewerbung=Lamaran;Medien=Media;Umwelt=Lingkungan;Technik=Teknologi',
    'Konjunktiv I=Ujaran tidak langsung#6;Partizipialattribut=Atribut partisip#22;Doppelkonnektoren=Konektor berpasangan#23;Passiversatz=Pengganti pasif;Subjektive Modalverben=Modal dugaan;Kollokationen=Kolokasi;Redewendungen=Idiom;Textkohärenz=Keterpaduan;Präsentation=Presentasi;Verhandlung=Negosiasi;Erörterung=Esai argumen;Bericht=Laporan;Vorlesungen=Kuliah;Grafiken beschreiben=Membahas grafik;Kritisches Lesen=Membaca kritis',
    'Nominalstil=Gaya nomina#12;Funktionsverbgefüge=Verba fungsi#24;Modalpartikeln=Partikel#25;Register=Ragam bahasa;Rhetorik=Retorika;Ironie=Ironi;Humor=Humor;Implizite Bedeutung=Makna tersirat;Dialekte=Dialek;Österreich und Schweiz=Ragam Austria Swiss;Literatur=Sastra;Rechtssprache=Bahasa hukum;Redigieren=Menyunting;Quellensynthese=Sintesis sumber;Übersetzung=Terjemahan'
  ],
  ar: [
    'الحروف الهجائية=Huruf hijaiyah#13;الحركات=Harakat#14;السكون والتشديد=Sukun dan tasydid#15;المد=Bacaan panjang;التنوين=Tanwin;اتصال الحروف=Sambung huruf;التحية=Salam;التعارف=Perkenalan;الأعداد=Angka;أدوات الفصل=Benda kelas',
    'الجملة الاسمية=Kalimat nominal#1;أل التعريف=Alif lam#7;المذكر والمؤنث=Gender#8;حروف الجر=Huruf jar#20;الضمائر=Kata ganti;اسم الإشارة=Kata tunjuk;الاستفهام=Kata tanya;الظرف=Keterangan;النكرة والمعرفة=Tak tentu dan tentu;الأسرة=Keluarga;البيت=Rumah;الطعام=Makanan;التسوق=Belanja;الوقت=Waktu;الألوان=Warna',
    'الجملة الفعلية=Kalimat verbal#2;المثنى والجمع=Dual dan jamak#9;العطف=Penyambungan#23;الفعل الماضي=Verba lampau;الفعل المضارع=Verba kini;فعل الأمر=Perintah;جمع التكسير=Jamak tak beraturan;العدد والمعدود=Bilangan;النفي=Negasi;المفعول به=Objek;اليوم=Keseharian;الاتجاهات=Arah;السفر=Perjalanan;الصحة=Kesehatan;الطقس=Cuaca',
    'الإضافة=Idhafah#3;كان وأخواتها=Kana#4;النعت=Sifat#10;اسم الفاعل=Pelaku#16;اسم المفعول=Yang dikenai#17;المصدر=Masdar#18;النواصب والجوازم=Nashab dan jazm#22;الفعل المزيد=Verba tambahan;الأسماء الخمسة=Lima isim;الأفعال الخمسة=Lima fi’il;الميزان الصرفي=Timbangan sharaf;العمل=Pekerjaan;التعليم=Pendidikan;القصة=Cerita;الرسالة=Surat',
    'إن وأخواتها=Inna#5;الحال=Keterangan keadaan#11;الاسم الموصول=Isim maushul#19;نائب الفاعل=Pengganti pelaku#21;المفعول المطلق=Objek mutlak;المفعول لأجله=Keterangan sebab;المفعول معه=Keterangan penyerta;المفعول فيه=Keterangan waktu tempat;الفعل المعتل=Verba berhuruf illat;الممنوع من الصرف=Isim tanpa tanwin;الشرط=Kalimat syarat;اسم الزمان والمكان=Nama waktu tempat;اسم الآلة=Nama alat;الأخبار=Berita;الحوار=Dialog',
    'التشبيه=Perumpamaan#6;التمييز=Tamyiz#24;الاستثناء=Pengecualian#25;البدل=Pengganti;لا النافية للجنس=Peniadaan jenis;اسم التفضيل=Perbandingan;التعجب=Kekaguman;ظن وأخواتها=Zhanna;أفعال المقاربة=Hampir dan mulai;الاشتغال=Isytighal;التنازع=Rebutan amil;نعم وبئس=Pujian dan celaan;المقال=Artikel;الخطابة=Pidato;المناظرة=Debat',
    'الاستعارة=Metafora#12;المنادى=Seruan#26;التوكيد=Penegasan#27;الكناية=Sindiran halus;المجاز المرسل=Majaz mursal;علم المعاني=Ilmu makna;الخبر والإنشاء=Berita dan tuturan;القصر=Pembatasan;الجناس=Kemiripan bunyi;الطباق=Pertentangan;السجع=Rima prosa;الإعلال والإبدال=Perubahan huruf;العروض=Ilmu syair;قراءة التراث=Membaca kitab;الترجمة=Terjemahan'
  ]
};
const GOAL = {
  en: [
    'Sounds and greetings',
    'About me',
    'Daily life',
    'Stories and reasons',
    'Opinions',
    'Academic English',
    'Nuance'
  ],
  de: [
    'Laute und Grüße',
    'Über mich',
    'Alltag',
    'Erzählen',
    'Meinungen',
    'Wissenschaftssprache',
    'Feinheiten'
  ],
  ar: ['الأصوات والتحية', 'عن نفسي', 'الحياة اليومية', 'السرد', 'الرأي', 'اللغة الأكاديمية', 'البلاغة']
};
const units = (l, i) =>
  ROAD[l][i].split(';').map((x) => {
    const [a, n] = x.split('#'),
      [t, arti] = a.split('=');
    return {
      t,
      arti,
      id: n ? l + n : RULES.find((r) => r[0].startsWith(l) && r[11] === arti && r[1] === CEFR[i][0])?.[0]
    };
  });
const ikon = (s) =>
  `<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" style="vertical-align:-5px;margin-right:8px">${s === 'Dikuasai' ? '<circle cx="11" cy="11" r="10" fill="currentColor"/><path d="M6 11l4 4 6-8" fill="none" stroke="#1c1f2b" stroke-width="2.5"/>' : `<circle cx="11" cy="11" r="9" fill="none" stroke="currentColor" stroke-width="2" ${s ? '' : 'stroke-dasharray="3 3"'}/>${s && s !== 'Belum dipelajari' ? '<circle cx="11" cy="11" r="4" fill="currentColor"/>' : ''}`}</svg>`;
let lvOpen = 0;
V.path = () => {
  const l = S.lang,
    all = CEFR.flatMap((_, i) => units(l, i));
  return `<h1>Roadmap ${LANG[l][0]}: A0 sampai C2</h1><p>${all.length} unit, ${all.filter((u) => u.id).length} sudah punya pelajaran.</p><div class="row">${CEFR.map(([v], i) => `<button class="${lvOpen === i ? 'on' : ''}" onclick="lvOpen=${i};render()">${v}</button>`).join('')}</div><h3 style="text-align:center">${CEFR[lvOpen][0]} · ${tx(GOAL[l][lvOpen])}<br><small>${CEFR[lvOpen][1]}</small></h3>${units(
    l,
    lvOpen
  )
    .map((u, i) => {
      const s = u.id && stat(u.id);
      return `<button class="item" style="width:80%;margin-left:${[0, 10, 20, 10][i % 4]}%" ${u.id ? `onclick="go('lesson','${u.id}')"` : 'disabled'}>${ikon(s)}${i + 1}. ${tx(u.t)}<br><small>${u.arti} · ${u.id ? s : 'Materi menyusul'}</small></button>`;
    })
    .join(
      ''
    )}<div class="row"><button onclick="E=null;startExam('${CEFR[lvOpen][0]}');go('exam')">Ujian tata bahasa ${CEFR[lvOpen][0]}</button></div>`;
};
