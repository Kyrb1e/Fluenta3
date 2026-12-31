// Kosakata dan kalimat unit Angka
const KAL7 = {};
function T(id, kata, kal) {
  X(id, DALAM_A0[id], kata, '', []);
  const d = RULES.find((x) => x[0] === id)[12];
  d.dialog = d.dialog.filter((x) => x[0]);
  KAL7[id] = kal.split(';').map((x) => x.split('='));
}
T(
  'en25',
  'six=enam|seven=tujuh|eight=delapan|nine=sembilan|fourteen=empat belas|sixteen=enam belas',
  'I have two brothers.=Saya punya dua saudara laki-laki.;She is fifteen years old.=Dia berumur lima belas tahun.;There are thirty students.=Ada tiga puluh siswa.;I need four chairs.=Saya butuh empat kursi.;My house number is twelve.=Nomor rumahku dua belas.;He has one hundred books.=Dia punya seratus buku.;We have five classes today.=Kami punya lima kelas hari ini.;The bus number is forty.=Nomor busnya empat puluh.'
);
T(
  'de15',
  'zehn=sepuluh|zwölf=dua belas|dreizehn=tiga belas|vierzehn=empat belas|fünfzehn=lima belas|achtzehn=delapan belas|neunzehn=sembilan belas|zwanzig=dua puluh',
  'Ich habe zwei Brüder.=Saya punya dua saudara laki-laki.;Sie ist fünfzehn Jahre alt.=Dia berumur lima belas tahun.;Ich brauche vier Stühle.=Saya butuh empat kursi.;Meine Hausnummer ist zwölf.=Nomor rumah saya dua belas.;Wir haben drei Kinder.=Kami punya tiga anak.;Er hat sieben Bücher.=Dia punya tujuh buku.;Der Kurs hat zwanzig Studenten.=Kursus itu punya dua puluh mahasiswa.;Ich bin achtzehn.=Saya berumur delapan belas.'
);
T(
  'ar33',
  'أَحَدَ عَشَرَ=sebelas|اِثْنَا عَشَرَ=dua belas|عِشْرُونَ=dua puluh|مِائَةٌ=seratus|رَقْمٌ=nomor|عَدَدٌ=bilangan',
  'هٰذَا قَلَمٌ وَاحِدٌ=Ini satu pena.;عِنْدِي ثَلَاثَةُ أَقْلَامٍ=Saya punya tiga pena.;فِي الفَصْلِ خَمْسَةُ طُلَّابٍ=Di kelas ada lima siswa.;عِنْدِي أَرْبَعَةُ دَفَاتِرَ=Saya punya empat buku tulis.;هُنَا سِتُّ بَنَاتٍ=Di sini ada enam anak perempuan.;فِي البَيْتِ سَبْعَةُ كَرَاسِيَّ=Di rumah ada tujuh kursi.;عِنْدِي عَشَرَةُ كُتُبٍ=Saya punya sepuluh buku.;عُمْرِي عِشْرُونَ سَنَةً=Umur saya dua puluh tahun.'
);
// Kosakata tambahan A0
const K = (id, s) => {
  X(id, DALAM_A0[id], s, '', []);
  const d = RULES.find((x) => x[0] === id)[12];
  d.dialog = d.dialog.filter((x) => x[0]);
};
K(
  'en14',
  'alphabet=abjad|pencil=pensil|paper=kertas|dictionary=kamus|line=baris|number=angka|example=contoh|language=bahasa'
);
K(
  'en13',
  'friend=teman|teacher=guru|student=siswa|mister=tuan|yes=ya|no=tidak|excuse me=permisi|happy=senang'
);
K(
  'en15',
  'table=meja|chair=kursi|clock=jam dinding|door=pintu|window=jendela|wallet=dompet|glasses=kacamata|umbrella=payung'
);
K(
  'en25',
  'seventeen=tujuh belas|eighteen=delapan belas|nineteen=sembilan belas|sixty=enam puluh|seventy=tujuh puluh|eighty=delapan puluh|ninety=sembilan puluh|zero=nol'
);
K('en26', 'gold=emas|silver=perak|sky=langit|leaf=daun|flower=bunga|snow=salju|shirt=kemeja|shoes=sepatu');
K(
  'en27',
  'uncle=paman|aunt=bibi|cousin=sepupu|baby=bayi|family=keluarga|boy=anak lelaki kecil|girl=anak gadis|friend=teman'
);
K(
  'en28',
  'February=Februari|March=Maret|April=April|June=Juni|July=Juli|August=Agustus|year=tahun|birthday=ulang tahun'
);
K(
  'en29',
  'say=mengucapkan|look=lihat|sit down=duduk|stand up=berdiri|homework=pekerjaan rumah|board=papan tulis|lesson=pelajaran|test=ujian'
);
K('en30', 'pin=peniti|pen=pena|bed=tempat tidur|bad=buruk|fan=kipas|van=mobil van|rice=nasi|lice=kutu');
K(
  'en31',
  'China=Cina|India=India|France=Prancis|Australia=Australia|Malaysia=Malaysia|country=negara|city=kota|live=tinggal'
);
K(
  'de14',
  'der Name=nama|das Wort=kata|die Frage=pertanyaan|der Satz=kalimat|die Sprache=bahasa|der Stift=pulpen|das Papier=kertas'
);
K(
  'de13',
  'ja=ya|der Freund=teman|die Lehrerin=ibu guru|der Herr=tuan|die Frau=nyonya|froh=senang|bis bald=sampai nanti'
);
K(
  'de15',
  'elf=sebelas|zehn=sepuluh|zwölf=dua belas|die Zahl=angka|die Nummer=nomor|zählen=menghitung|viel=banyak'
);
K(
  'de26',
  'siebzig=tujuh puluh|achtzig=delapan puluh|neunzig=sembilan puluh|das Jahr=tahun|der Euro=euro|der Preis=harga|alt=tua (umur)'
);
K(
  'de27',
  'rosa=merah muda|lila=ungu|orange=jingga|der Himmel=langit|die Blume=bunga|das Hemd=kemeja|der Schuh=sepatu'
);
K(
  'de28',
  'der Onkel=paman|die Tante=bibi|das Baby=bayi|die Familie=keluarga|der Mann=suami|die Ehefrau=istri|der Cousin=sepupu'
);
K(
  'de29',
  'Dienstag=Selasa|Februar=Februari|März=Maret|April=April|Juni=Juni|die Woche=pekan|der Monat=bulan'
);
K(
  'de30',
  'die Tafel=papan tulis|das Heft=buku tulis|die Aufgabe=tugas|antworten=menjawab|sprechen=berbicara|der Kurs=kursus|die Pause=istirahat'
);
K('de31', 'heute=hari ini|drei=tiga|spielen=bermain|die Maus=tikus|das Haus=rumah|der Baum=pohon|ich=saya');
K(
  'de32',
  'China=Cina|Indien=India|Frankreich=Prancis|Australien=Australia|Malaysia=Malaysia|leben=hidup|die Heimat=kampung halaman'
);
K('ar13', 'شِينٌ=syin|صَادٌ=shad|ضَادٌ=dhad|طَاءٌ=tha|عَيْنٌ=ain|فَاءٌ=fa|قَافٌ=qaf');
K('ar14', 'سَ=sa|سِ=si|سُ=su|مَ=ma|مِ=mi|مُ=mu');
K('ar15', 'كُلٌّ=semua|حَقٌّ=benar|عَمٌّ=paman|قِطٌّ=kucing|خَدٌّ=pipi|ظِلٌّ=bayangan');
K('ar28', 'كِتَابٌ=buku|جَمِيلٌ=indah|رَسُولٌ=utusan|مَالٌ=harta|عِيدٌ=hari raya|حُوتٌ=ikan paus');
K('ar29', 'مَاءٌ=air|خُبْزٌ=roti|قَمَرٌ=bulan|شَمْسٌ=matahari|نَجْمٌ=bintang|جَبَلٌ=gunung');
K('ar30', 'أَكَلَ=makan|شَرِبَ=minum|فَتَحَ=membuka|خَرَجَ=keluar|دَخَلَ=masuk|ذَهَبَ=pergi');
K('ar31', 'أَهْلًا=halo|مَرْحَبًا=selamat datang|نَعَمْ=ya|لَا=tidak|مِنْ فَضْلِكَ=tolong|آسِفٌ=maaf');
K('ar32', 'طَالِبٌ=siswa|مُعَلِّمٌ=guru|صَدِيقٌ=teman|اِسْمٌ=nama|بَلَدٌ=negeri|مَدِينَةٌ=kota');
K(
  'ar33',
  'ثَلَاثَةَ عَشَرَ=tiga belas|ثَلَاثُونَ=tiga puluh|أَرْبَعُونَ=empat puluh|خَمْسُونَ=lima puluh|أَلْفٌ=seribu|نِصْفٌ=setengah'
);
K('ar34', 'قَلَمٌ=pena|كِتَابٌ=buku|وَرَقَةٌ=kertas|مِسْطَرَةٌ=penggaris|سَاعَةٌ=jam|مُعَلِّمٌ=guru');
