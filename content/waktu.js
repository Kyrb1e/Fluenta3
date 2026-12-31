// Latihan i'rab (harakat akhir) dan timer ujian A0
const SOAL_IRAB = [
  ['هٰذَا ___', 'كِتَابٌ', 'كِتَابًا;كِتَابٍ', 'Khabar mubtada: marfu’.'],
  ['___ كَبِيرٌ', 'البَيْتُ', 'البَيْتَ;البَيْتِ', 'Mubtada: marfu’.'],
  ['البَابُ ___', 'صَغِيرٌ', 'صَغِيرًا;صَغِيرٍ', 'Khabar: marfu’.'],
  ['فِي ___', 'الفَصْلِ', 'الفَصْلُ;الفَصْلَ', 'Majrur karena huruf jar فِي.'],
  ['الكِتَابُ عَلَى ___', 'المَكْتَبِ', 'المَكْتَبُ;المَكْتَبَ', 'Majrur karena عَلَى.'],
  ['خَرَجَ مِنَ ___', 'البَيْتِ', 'البَيْتُ;البَيْتَ', 'Majrur karena مِنْ.'],
  ['ذَهَبَ إِلَى ___', 'السُّوقِ', 'السُّوقُ;السُّوقَ', 'Majrur karena إِلَى.'],
  ['الحَقِيبَةُ تَحْتَ ___', 'الكُرْسِيِّ', 'الكُرْسِيُّ;الكُرْسِيَّ', 'Mudhaf ilaih: majrur.'],
  ['هٰذَا حَرْفُ ___', 'الجِيمِ', 'الجِيمُ;الجِيمَ', 'Mudhaf ilaih: majrur.'],
  ['أَكَلَ الوَلَدُ ___', 'الخُبْزَ', 'الخُبْزُ;الخُبْزِ', 'Maf’ul bih: manshub.'],
  ['شَرِبَ ___ المَاءَ', 'الوَلَدُ', 'الوَلَدَ;الوَلَدِ', 'Fa’il: marfu’.'],
  ['فَتَحَ أَحْمَدُ ___', 'البَابَ', 'البَابُ;البَابِ', 'Maf’ul bih: manshub.'],
  ['أَنَا لَسْتُ ___', 'مُعَلِّمًا', 'مُعَلِّمٌ;مُعَلِّمٍ', 'Khabar لَيْسَ: manshub.'],
  ['الخُبْزُ لَيْسَ ___', 'بَارِدًا', 'بَارِدٌ;بَارِدٍ', 'Khabar لَيْسَ: manshub.'],
  ['هٰذِهِ سَاعَةٌ ___', 'كَبِيرَةٌ', 'كَبِيرَةً;كَبِيرَةٍ', 'Na’at mengikuti i’rab man’ut.'],
  ['عِنْدِي ثَلَاثَةُ ___', 'أَقْلَامٍ', 'أَقْلَامٌ;أَقْلَامًا', 'Mudhaf ilaih: majrur.']
].map((q) => ['Pilih harakat akhir yang benar:\n' + q[0], ...q.slice(1)]);
cari('ar34')[8].push(...SOAL_IRAB);
// ujian Arab: 10 dari 35 soal tata bahasa diganti soal i'rab
const ujianIrab = soalUjian;
soalUjian = () => {
  const q = ujianIrab();
  if (S.lang !== 'ar') return q;
  const tata = new Set(
    RULES.filter((r) => r[0].startsWith('ar') && r[1] === 'A0')
      .flatMap(tangan)
      .map((x) => x[0])
  );
  const tanpa = q.filter((x) => !x[0].startsWith('Pilih harakat'));
  let buang = Math.max(0, 10 - (q.length - tanpa.length));
  const sisa = tanpa.filter((x) => !(buang && !x[4] && tata.has(x[0]) && buang--));
  return kocok([...sisa, ...kocok(SOAL_IRAB).slice(0, 100 - sisa.length)]);
};
let ii = 0,
  iPesan = '',
  iOpsi = null;
function pilihIrab(k) {
  const q = SOAL_IRAB[ii];
  iPesan = (iOpsi[k] === q[1] ? 'Benar. ' : 'Belum tepat. Jawaban: ' + q[1] + '. ') + q[3];
  render();
}
function lanjutIrab() {
  ii = (ii + 1) % SOAL_IRAB.length;
  iPesan = '';
  iOpsi = null;
  render();
}
V.irab = () => {
  const q = SOAL_IRAB[ii];
  iOpsi ||= kocok([q[1], ...q[2].split(';')]);
  return `<h1>Latihan i’rab</h1><p>Soal ${ii + 1} dari ${SOAL_IRAB.length}</p><div class="box" style="white-space:pre-line">${tx(q[0])}</div><div class="row">${iOpsi.map((o, k) => `<button onclick="pilihIrab(${k})">${tx(o)}</button>`).join('')}</div><p>${tx(iPesan)}</p><button onclick="lanjutIrab()">Lanjut</button>`;
};
IKON.irab = BENDA.pena;

// timer ujian A0: 60 menit, soal yang belum dijawab dihitung salah
const MENIT = 60,
  sisaWaktu = () => Math.max(0, Math.ceil((E.akhir - Date.now()) / 1000)),
  jam = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
const mulaiWaktu = startExam;
startExam = (v) => {
  const l = E;
  mulaiWaktu(v);
  if (v === 'A0' && E && E !== l) {
    E.akhir = Date.now() + MENIT * 6e4;
    render();
  }
};
function habis() {
  if (!E?.akhir || E.i >= E.q.length || sisaWaktu()) return false;
  E.i = E.q.length;
  E.habis = true;
  S.act.push({ k: 'exam', l: E.l, lv: E.lv, ok: E.n / E.q.length >= 0.8, t: Date.now() });
  save();
  return true;
}
const jawabWaktu = exam;
exam = (v) => {
  if (habis()) return render();
  jawabWaktu(v);
};

setInterval(() => {
  if (!E?.akhir) return;
  if (habis()) return render();
  const e = $('waktu');
  if (e) e.textContent = 'Sisa waktu ' + jam(sisaWaktu());
}, 1000);
// titik kosong di kalimat Arab ikut arah kanan ke kiri
const kosong = (s) =>
  s
    .split('\n')
    .map((b) => (/[\u0621-\u064A]/.test(b) && !/[A-Za-z]/.test(b) ? b.replace('___', 'ـــــ') : b))
    .join('\n');
for (const q of [
  ...SOAL_IRAB,
  ...RULES.filter((r) => r[0].startsWith('ar') && r[1] === 'A0').flatMap((r) => r[8])
])
  q[0] = kosong(q[0]);
const soalRtl = soalHTML;
soalHTML = (x) => soalRtl(x.t && S.lang === 'ar' ? Object.assign(x, { t: kosong(x.t) }) : x);
