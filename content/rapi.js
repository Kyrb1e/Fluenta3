// Sidebar ringkas: menu dikelompokkan dan tiap kelompok bisa dibuka-tutup.
const KELOMPOK = [
  ['belajar', 'Belajar', ['mix', 'path', 'grammar', 'vocab', 'catatan']],
  ['mampu', 'Empat keterampilan', ['read', 'baca', 'listen', 'speak', 'play', 'peran']],
  ['latih', 'Latihan', ['build', 'srs', 'tata', 'huruf', 'abjad']],
  ['arab', 'Khusus Arab', ['nahwu', 'shorof', 'irab', 'harakat', 'tasrif', 'tulis', 'eja']],
  ['maju', 'Kemajuan', ['profil', 'lemah', 'test', 'exam', 'tutor', 'pass']]
];
let BUKA = { belajar: true };
try {
  BUKA = JSON.parse(localStorage.getItem('fluenta-menu')) || BUKA;
} catch (e) {}
const tandaBuka = (b) =>
  `<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8${b ? '' : 'M6 2v8'}" stroke="currentColor" stroke-width="2"/></svg>`;
function lipat(k, el) {
  const isi = el.nextElementSibling,
    b = isi.hidden;
  isi.hidden = !b;
  BUKA[k] = b;
  el.setAttribute('aria-expanded', b);
  el.querySelector('span').innerHTML = tandaBuka(b);
  try {
    localStorage.setItem('fluenta-menu', JSON.stringify(BUKA));
  } catch (e) {}
}
