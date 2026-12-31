// Soal tata bahasa tambahan untuk unit C2.
for (const [id, a] of Object.entries({
  ar89: [
    '«كَثِيرُ الرَّمَادِ» كِنَايَةٌ عَنِ ___',
    'الكَرَمِ',
    'الكَرَمُ;الكَرَمَ',
    'Majrur sesudah عن.',
    'فُلَانَةُ طَوِيلَةُ ___',
    'اليَدِ',
    'اليَدُ;اليَدَ',
    'Mudhaf ilaih majrur.'
  ],
  ar90: [
    '«رَعَيْنَا الغَيْثَ»: عَلَاقَتُهُ ___',
    'السَّبَبِيَّةُ',
    'السَّبَبِيَّةَ;السَّبَبِيَّةِ',
    'Khabar marfu’.',
    'أَمْطَرَتِ السَّمَاءُ ___',
    'نَبَاتًا',
    'نَبَاتٌ;نَبَاتٍ',
    'Maf’ul bih manshub.'
  ],
  ar91: [
    'إِنَّ لِكُلِّ مَقَامٍ ___',
    'مَقَالًا',
    'مَقَالٌ;مَقَالٍ',
    'Isim inna yang diakhirkan.',
    'يُرَاعِي البَلِيغُ حَالَ ___',
    'المُخَاطَبِ',
    'المُخَاطَبُ;المُخَاطَبَ',
    'Mudhaf ilaih.'
  ],
  ar92: [
    'لَا ___ عَنِ الدَّرْسِ',
    'تَغِبْ',
    'تَغِيبُ;تَغِيبَ',
    'La nahi menjazmkan.',
    'لَيْتَ الشَّبَابَ ___',
    'عَائِدٌ',
    'عَائِدًا;عَائِدٍ',
    'Khabar laita marfu’.'
  ],
  ar93: [
    'إِنَّمَا المُؤْمِنُونَ ___',
    'إِخْوَةٌ',
    'إِخْوَةً;إِخْوَةٍ',
    'Khabar marfu’.',
    'مَا قَرَأْتُ إِلَّا ___',
    'كِتَابًا',
    'كِتَابٌ;كِتَابٍ',
    'Maf’ul bih.'
  ],
  ar94: [
    'فِي الكَلَامِ جِنَاسٌ ___',
    'تَامٌّ',
    'تَامًّا;تَامٍّ',
    'Na’at marfu’.',
    'لِلْجِنَاسِ ___',
    'نَوْعَانِ',
    'نَوْعَيْنِ;نَوْعٌ',
    'Mubtada mutsanna.'
  ],
  ar95: [
    'فِي الآيَةِ طِبَاقٌ بَيْنَ اللَّيْلِ وَ___',
    'النَّهَارِ',
    'النَّهَارُ;النَّهَارَ',
    'Ma’thuf majrur.',
    'لَا يَسْتَوِي الحَيُّ وَ___',
    'المَيِّتُ',
    'المَيِّتَ;المَيِّتِ',
    'Ma’thuf marfu’.'
  ],
  ar96: [
    'إِنَّ السَّجْعَ ___',
    'جَمِيلٌ',
    'جَمِيلًا;جَمِيلٍ',
    'Khabar inna marfu’.',
    'كَتَبَ الأَدِيبُ نَثْرًا ___',
    'مَسْجُوعًا',
    'مَسْجُوعٌ;مَسْجُوعٍ',
    'Na’at manshub.'
  ],
  ar97: [
    'مُضَارِعُ «دَعَا» ___',
    'يَدْعُو',
    'يَدْعِي;يَدْعَا',
    'Asalnya wawu.',
    'لَمْ ___ خَالِدٌ شَيْئًا',
    'يَبِعْ',
    'يَبِيعُ;يَبِيعَ',
    'Majzum, ya’ gugur.'
  ],
  ar98: [
    'كَانَ الشَّاعِرُ ___',
    'مَاهِرًا',
    'مَاهِرٌ;مَاهِرٍ',
    'Khabar kana.',
    'قَرَأْتُ بَيْتَيْنِ مِنَ ___',
    'الشِّعْرِ',
    'الشِّعْرُ;الشِّعْرَ',
    'Majrur.'
  ],
  ar99: [
    'شَرَحَ العَالِمُ ___',
    'المَتْنَ',
    'المَتْنُ;المَتْنِ',
    'Maf’ul bih.',
    '___ المَتْنُ (majhul)',
    'شُرِحَ',
    'شَرَحَ;يَشْرَحُ',
    'Fi’il majhul.'
  ],
  ar100: [
    'تَرْجَمْتُ النَّصَّ ___ العَرَبِيَّةِ',
    'إِلَى',
    'عَلَى;فِي',
    'Arah bahasa.',
    'المُتَرْجِمُونَ ___',
    'مَاهِرُونَ',
    'مَاهِرِينَ;مَاهِرَانِ',
    'Jamak marfu’.'
  ],
  en100: [
    'Please ___ us of any change.',
    'inform',
    'say;tell to',
    'inform someone of.',
    'I would be grateful if you ___ reply.',
    'could',
    'can to;will to',
    'Permintaan resmi.'
  ],
  en101: [
    'Never before ___ we faced this.',
    'have',
    'we;did',
    'Inversi.',
    'Not only is it cheap, ___ it is safe.',
    'but',
    'and so;or',
    'not only ... but.'
  ],
  en102: [
    'It is ironic that the fire station ___ down.',
    'burned',
    'burning;to burn',
    'Perlu verba lampau.',
    '___ a lovely day for a flat tyre.',
    'What',
    'How;Such',
    'What a + nomina.'
  ],
  en103: [
    'He is used to ___ teased.',
    'being',
    'be;been',
    'used to + -ing.',
    'It was so funny that I couldn’t help ___.',
    'laughing',
    'to laugh;laugh',
    'can’t help + -ing.'
  ],
  en104: [
    'She hinted that we ___ leave.',
    'should',
    'to;must to',
    'Saran tersirat.',
    'I was wondering if you ___ help.',
    'could',
    'can to;will to',
    'Permintaan halus.'
  ],
  en105: [
    'I am not used to ___ that accent.',
    'hearing',
    'hear;heard',
    'used to + -ing.',
    'The more I listen, ___ I understand.',
    'the more',
    'more;the most',
    'the ... the.'
  ],
  en106: [
    'English ___ spoken worldwide.',
    'is',
    'are;has',
    'Pasif.',
    'Spelling differs ___ country to country.',
    'from',
    'of;at',
    'from ... to.'
  ],
  en107: [
    'The poem, ___ was written in haste, is famous.',
    'which',
    'that;what',
    'Relatif tak membatasi.',
    'She writes as if she ___ there.',
    'had been',
    'has been;would be',
    'Pengandaian lampau.'
  ],
  en108: [
    'The tenant shall not ___ the flat.',
    'sublet',
    'sublets;to sublet',
    'Verba dasar.',
    '___ the contract be breached, we may sue.',
    'Should',
    'If;Would',
    'Inversi syarat.'
  ],
  en109: [
    'The report needs ___.',
    'editing',
    'edit;to editing',
    'need + -ing.',
    'Neither of the drafts ___ ready.',
    'is',
    'are being;have',
    'Neither of memakai tunggal formal.'
  ],
  en110: [
    '___ to Lee, costs have risen.',
    'According',
    'Accordance;Accord',
    'according to.',
    'The data ___ that he is right.',
    'suggest',
    'suggests to;suggesting',
    'Verba utama jamak.'
  ],
  en111: [
    'The book has been translated ___ ten languages.',
    'into',
    'to be;at',
    'translate into.',
    'Lost ___ translation.',
    'in',
    'on;at',
    'Ungkapan tetap.'
  ],
  de90: [
    'Ich freue mich ___ Ihre Antwort.',
    'auf',
    'an;für',
    'sich freuen auf.',
    'Würden Sie mir bitte ___?',
    'helfen',
    'geholfen;zu helfen',
    'würde + infinitif.'
  ],
  de91: [
    'Nicht Geld, ___ Zeit zählt.',
    'sondern',
    'aber;oder',
    'Koreksi sesudah nicht.',
    'Je lauter er spricht, desto weniger ___ man ihm.',
    'glaubt',
    'glauben;geglaubt',
    'man + tunggal.'
  ],
  de92: [
    'Er tut, als ___ er nichts.',
    'wüsste',
    'weiß es;gewusst',
    'als + Konjunktiv II.',
    'Das hast du ja toll ___.',
    'gemacht',
    'machen;macht',
    'Perfekt.'
  ],
  de93: [
    'Über den Witz haben alle ___.',
    'gelacht',
    'lachen;lachten',
    'Perfekt.',
    'Er erzählt einen Witz, ___ niemand versteht.',
    'den',
    'der;dem',
    'Akusatif relatif.'
  ],
  de94: [
    'Könntest du vielleicht das Fenster ___?',
    'schließen',
    'geschlossen;schließt',
    'Modal + infinitif.',
    'Sie deutet an, ___ sie gehen will.',
    'dass',
    'das;ob nicht',
    'dass memulai anak kalimat.'
  ],
  de95: [
    'Er spricht ___ Dialekt.',
    'im',
    'am;auf dem',
    'in + dem.',
    'Sie versteht ihn, obwohl er Dialekt ___.',
    'spricht',
    'sprechen;gesprochen',
    'Verba di akhir.'
  ],
  de96: [
    'In ___ Schweiz spricht man vier Sprachen.',
    'der',
    'die;dem',
    'in + Dativ feminin.',
    'Ich fahre ___ Österreich.',
    'nach',
    'in die;zu dem',
    'Negara tanpa artikel.'
  ],
  de97: [
    'Der Roman wurde 1901 ___.',
    'veröffentlicht',
    'veröffentlichen;veröffentlichte',
    'Pasif.',
    'die Werke ___ Dichters',
    'des',
    'dem;den',
    'Genitif.'
  ],
  de98: [
    'Der Vertrag ist schriftlich zu ___.',
    'kündigen',
    'gekündigt;kündigt',
    'zu + infinitif.',
    'innerhalb ___ Monats',
    'eines',
    'einem;einen',
    'innerhalb + Genitif.'
  ],
  de99: [
    'Der Text muss noch geprüft ___.',
    'werden',
    'wird;worden',
    'Pasif dengan modal.',
    'Ich lasse den Brief ___.',
    'korrigieren',
    'korrigiert;zu korrigieren',
    'lassen + infinitif.'
  ],
  de100: [
    '___ der Studie steigt die Zahl.',
    'Laut',
    'Nach an;Zufolge',
    'laut di depan.',
    'Beide Autoren kommen ___ demselben Ergebnis.',
    'zu',
    'an;bei',
    'kommen zu.'
  ],
  de101: [
    'Das Buch wurde ___ dem Englischen übersetzt.',
    'aus',
    'von in;ab',
    'aus dem Englischen.',
    'Der Satz lässt sich kaum ___.',
    'übersetzen',
    'übersetzt;zu übersetzen',
    'sich lassen + infinitif.'
  ]
})) {
  const r = RULES.find((x) => x[0] === id);
  r[8].splice(1, 0, a.slice(0, 4), a.slice(4));
}
// Prasyarat: unit sebelumnya dalam urutan roadmap. Prasyarat yang sudah ditulis tidak diubah.
for (const l of Object.keys(ROAD)) {
  const u = CEFR.flatMap((_, i) => units(l, i))
    .map((x) => x.id)
    .filter(Boolean);
  const rantai = (a, b) => {
    for (const lihat = new Set(); a && !lihat.has(a); a = RULES.find((r) => r[0] === a)?.[3]) {
      if (a === b) return true;
      lihat.add(a);
    }
    return false;
  };
  const semua = [...u, ...RULES.map((r) => r[0]).filter((i) => i.startsWith(l) && !u.includes(i))];
  semua.forEach((id, n) => {
    const r = RULES.find((x) => x[0] === id);
    if (n && !r[3]) {
      const p = semua
        .slice(0, n)
        .reverse()
        .find((q) => !rantai(q, id));
      if (p) r[3] = p;
    }
  });
}
