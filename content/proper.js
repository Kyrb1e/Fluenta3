// v105: isi pelajaran sampai standar baru. L(id, poin, kata, kalimat, dialog, soal). Isi baru selalu di akhir.
function L(id, poin, kata, kal, dialog, soal) {
  const r = cari(id),
    d = r[12],
    p = (s) => s.split(';').map((x) => x.split('='));
  if (kata) tambahKata(id, kata);
  DALAM_A0[id] = [...(DALAM_A0[id] || []), ...poin.split('|')];
  d.dialog.push(...p(dialog));
  KAL7[id] = [...(KAL7[id] || [r[6], ...d.dialog.slice(0, -2)]), ...p(dialog), ...p(kal)];
  r[8].push(...soal.split('|').map((x) => x.split('~')));
}
L(
  'en1',
  'Verba berakhiran konsonan + y menjadi -ies: study, studies.',
  '',
  'My mother cooks dinner at six.=Ibu saya memasak makan malam pukul enam.;He drives to the office.=Dia menyetir ke kantor.;She drinks tea at night.=Dia minum teh pada malam hari.;My brother cleans his room.=Saudara saya membersihkan kamarnya.;The class starts at eight.=Kelas mulai pukul delapan.',
  'Does your sister study hard?=Apakah saudarimu belajar giat?;Yes, she studies every night.=Ya, dia belajar tiap malam.',
  'He ___ a car to work.~drives~drive;driving~Subjek he: verba + -s.|She ___ hard for the test.~studies~study;studys~Konsonan + y menjadi -ies.|___ your father cook?~Does~Do;Is~Tanya untuk he memakai does.|Negatif: She does not ___ coffee.~drink~drinks;drinking~Setelah does not, verba dasar.|The shop ___ at nine.~opens~open;opening~The shop = it.'
);
L(
  'en7',
  'Ucapan menentukan, bukan huruf: an hour, a university.',
  '',
  'There is an elephant at the zoo.=Ada gajah di kebun binatang.;I need an onion.=Saya butuh sebuah bawang.;They live on an island.=Mereka tinggal di sebuah pulau.;My uncle is a doctor.=Paman saya dokter.;He wears a uniform.=Dia memakai seragam.',
  'Do you have an answer?=Apakah kamu punya jawaban?;No, I have a question.=Tidak, saya punya pertanyaan.',
  'She is ___ doctor.~a~an;the two~Doctor diawali bunyi konsonan.|It is ___ island.~an~a;two~Island diawali bunyi vokal.|He has ___ uniform.~a~an;some~Uniform diawali bunyi “yu”.|I saw ___ elephant.~an~a;two~Elephant diawali bunyi vokal.|We waited ___ hour.~an~a;two~Huruf h pada hour tidak diucapkan.'
);
L(
  'de1',
  'Benda berakhiran -ung umumnya feminin: die Wohnung.',
  '',
  'Der Computer ist neu.=Komputer itu baru.;Die Tür ist offen.=Pintu itu terbuka.;Das Sofa ist groß.=Sofa itu besar.;Der Schrank ist alt.=Lemari itu tua.;Das Glas ist voll.=Gelas itu penuh.',
  'Wo ist die Brille?=Di mana kacamatanya?;Die Brille ist hier.=Kacamatanya di sini.',
  '___ Computer ist neu.~Der~Die;Das~Computer maskulin.|___ Tür ist offen.~Die~Der;Das~Tür feminin.|___ Glas ist voll.~Das~Der;Die~Glas netral.|___ Schrank ist alt.~Der~Die;Das~Schrank maskulin.|___ Brille ist hier.~Die~Der;Das~Brille feminin.'
);
L(
  'de7',
  'Sie (huruf besar) berarti Anda dan memakai sind.',
  '',
  'Er ist nett.=Dia ramah.;Ich bin bereit.=Saya siap.;Wir sind glücklich.=Kami bahagia.;Sie ist traurig.=Dia sedih.;Sie sind sehr nett.=Anda sangat ramah.',
  'Bist du bereit?=Kamu siap?;Ja, ich bin bereit.=Ya, saya siap.',
  'Ich ___ bereit.~bin~bist;ist~Ich memakai bin.|Du ___ glücklich.~bist~bin;seid~Du memakai bist.|Er ___ nett.~ist~bin;sind~Er memakai ist.|Wir ___ traurig.~sind~seid;ist~Wir memakai sind.|Ihr ___ bereit.~seid~sind;bist~Ihr memakai seid.'
);
L(
  'ar1',
  'Khabar mengikuti mubtada dalam jenis: muannats diberi ta marbuthah.',
  'كَبِيرَةٌ=besar (pr)|صَغِيرَةٌ=kecil (pr)|جَدِيدَةٌ=baru (pr)|نَظِيفَةٌ=bersih (pr)|جَمِيلٌ=indah|جَمِيلَةٌ=indah (pr)',
  'السَّيَّارَةُ جَدِيدَةٌ=Mobil itu baru.;الحَدِيقَةُ جَمِيلَةٌ=Taman itu indah.;المَدْرَسَةُ كَبِيرَةٌ=Sekolah itu besar.;الحَقِيبَةُ صَغِيرَةٌ=Tas itu kecil.;الغُرْفَةُ نَظِيفَةٌ=Kamar itu bersih.',
  'هَلِ الكِتَابُ جَمِيلٌ؟=Apakah buku itu indah?;نَعَمْ، الكِتَابُ جَمِيلٌ=Ya, buku itu indah.',
  'السَّيَّارَةُ ___~جَدِيدَةٌ~جَدِيدٌ;جَدِيدًا~Mubtada muannats, khabar muannats.|البَيْتُ ___~جَمِيلٌ~جَمِيلَةٌ;جَمِيلًا~Mubtada mudzakkar, khabar marfu.|___ كَبِيرَةٌ~المَدْرَسَةُ~المَسْجِدُ;البَابُ~Khabar muannats perlu mubtada muannats.|الحَقِيبَةُ ___~صَغِيرَةٌ~صَغِيرٌ;صَغِيرَةً~Khabar marfu dan muannats.|الغُرْفَةُ ___~نَظِيفَةٌ~نَظِيفٌ;نَظِيفَةِ~Khabar marfu dengan dhammah.'
);
