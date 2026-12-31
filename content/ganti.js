// v121: isi soal ganda diganti di posisi yang sama (kartu review memakai urutan soal).
const GANTI = {
  en1: 'My sister ___ coffee every morning.~drinks~drink;drinking~Orang ketiga: -s.',
  en3: 'She has lived here ___ three years.~for~since;from~for untuk lama waktu.|Have you ___ finished?~already~yesterday;ago~already dengan present perfect.',
  en4: 'If she had a car, she ___ drive to work.~would~will;is~would pada akibat.',
  en17: 'If it rains, we ___ at home.~will stay~stayed;would have stayed~will pada akibat.',
  de10: 'Die Lampe hängt über ___ Tisch.~dem~den;der~Lokasi: Dativ.',
  de13: 'Guten ___! (sapaan malam)~Abend~Morgen;Tag~Sapaan petang.|Mir ___ es gut.~geht~gehe;gehst~Subjeknya es.',
  ar9: 'جَاءَ ___ (dua siswa)~الطَّالِبَانِ~الطَّالِبَيْنِ;الطُّلَّابَ~Mutsanna marfu: alif.',
  ar22: 'لَمْ ___ الوَلَدُ~يَخْرُجْ~يَخْرُجُ;يَخْرُجَ~Sesudah لم: majzum.',
  en30: 'Which word has a long vowel?~sheep~ship;sit~ee dibaca panjang.|Which word rhymes with “ship”?~lip~leap;sheep~Vokal pendek.|Which word begins like “think”?~three~tree;free~Bunyi th.|Which word ends like “sing”?~ring~rin;sink~Bunyi ng.|Which letter is silent in “knee”?~k~n;e~kn dibaca n.|Which word starts with the same sound as “shoe”?~sure~sue;chew~Bunyi sh.',
  en31: 'People from China are ___.~Chinese~China;Chinish~Kebangsaan.',
  de31: 'sch dibaca ___.~sy~sk;s~Seperti sy.|v pada “vier” dibaca ___.~f~v;w~v Jerman umumnya f.|w pada “Wein” dibaca ___.~v~u;w Inggris~w Jerman seperti v.|z pada “zwei” dibaca ___.~ts~z;s~z dibaca ts.|ie pada “Bier” dibaca ___.~i panjang~ai;e~ie = i panjang.',
  de32: 'Die Hauptstadt von Deutschland ist ___.~Berlin~Wien;Bern~Ibu kota.|Die Hauptstadt von Österreich ist ___.~Wien~Berlin;Bern~Ibu kota.|Tokio liegt in ___.~Japan~China;Indien~Letak kota.|Kairo liegt in ___.~Ägypten~der Türkei;Indien~Letak kota.',
  ar44: 'السَّاعَةُ ___ (pukul lima)~الخَامِسَةُ~الخَمْسَةُ;الخَامِسُ~Bilangan urutan muannats.',
  en55: 'The information ___ useful.~is~are;were~Tak terhitung: tunggal.',
  en56: 'There are only a ___ chairs.~few~little;much~few untuk benda terhitung.',
  en58: '___ your hands before eating.~Wash~Washes;Washing~Perintah: verba dasar.',
  en62: 'It is ___ heavily today.~raining~rain;rains~is + -ing.',
  de49: 'Gehen Sie immer ___.~geradeaus~gerade aus dem;gerade an~Jalan lurus.',
  de52: 'Heute ___ es stark.~schneit~schneien;schneist~Subjek es.|___ Winter ist es kalt.~Im~Am;Um~Musim: im.',
  de53: 'Der Termin ist ___ Freitag.~am~im;um~Hari: am.|Können wir den Termin ___?~verschieben~verschiebt;verschoben~Modal + infinitif.',
  ar50: 'سَبْعَةُ ___~أَيَّامٍ~يَوْمٌ;أَيَّامٌ~Jamak majrur.',
  en69: 'You are a student, ___ you?~aren’t~don’t;isn’t~Tag memakai be.',
  en71: 'In my ___, it is too expensive.~opinion~opine;think~In my opinion.',
  en75: 'She wants to ___ a degree in biology.~get~make;do to~Get a degree.',
  en76: 'Hope you are doing ___.~well~good to;nicely to~Salam santai.|Talk to you ___.~soon~early;fastly~Penutup santai.',
  de56: 'Wir warten ___ den Bus.~auf~an;für~warten auf.|Er träumt ___ einer Reise.~von~an;auf~träumen von.',
  de58: 'Wir ___ morgen ankommen.~werden~wird;werdet~werden untuk wir.',
  de59: '___ ich Kind war, spielte ich oft.~Als~Wenn;Wann~Satu masa lampau: als.',
  de61: 'Sie arbeitet ___ einer Bank.~bei~als;an~Tempat kerja: bei.',
  de65: 'Mit freundlichen ___~Grüßen~Grüße;Gruß~Penutup surel.',
  ar59: 'رَأَيْتُ ___ (saudaramu)~أَخَاكَ~أَخُوكَ;أَخِيكَ~Lima isim: nashab dengan alif.',
  ar65: 'مَعَ خَالِصِ ___~التَّحِيَّةِ~التَّحِيَّةُ;التَّحِيَّةَ~Mudhaf ilaih majrur.|إِلَى صَدِيقِي ___~العَزِيزِ~العَزِيزُ;العَزِيزَ~Na’at mengikuti majrur.',
  en79: 'I wish I ___ more free time.~had~have;will have~Harapan kini: lampau.',
  en84: 'Please do not hesitate ___ us.~to contact~contacting;contact~hesitate to.',
  en86: 'We should cut down ___ plastic.~on~of;at~cut down on.',
  de74: 'Ich bewerbe mich ___ diese Stelle.~um~an;über~sich bewerben um.',
  en91: 'She ___ a mistake in the report.~made~did;took~Make a mistake.',
  de81: 'Ich drücke dir die ___.~Daumen~Finger;Hände~Semoga berhasil.',
  de83: 'Ich beginne ___ einem Überblick.~mit~von;an~beginnen mit.',
  de85: 'Ein ___ dafür ist der Preis.~Argument~These gegen;Fazit~Alasan pendukung.',
  ar77: 'أَكَلْتُ الرَّغِيفَ ___~نِصْفَهُ~نِصْفُهُ;نِصْفِهِ~Badal sebagian mengikuti manshub.'
};
for (const [id, isi] of Object.entries(GANTI)) {
  const soal = RULES.find((r) => r[0] === id)[8],
    baru = isi.split('|').map((x) => x.split('~')),
    ada = new Set();
  soal.forEach((q, i) => {
    const k = [q[0], q[1], q[4]].join('|');
    if (ada.has(k) && baru.length) soal[i] = baru.shift();
    else ada.add(k);
  });
}
