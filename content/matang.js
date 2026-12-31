// v129 (roadmap v110 tahap 1): tulisan Laboratorium ikut cadangan, dan perbaikan aksesibilitas.
const AWALAN = 'fluenta-tulis-';
function kumpulTulisan() {
  const o = { ...S.lab };
  try {
    for (const r of RULES) {
      const v = localStorage.getItem(AWALAN + r[0]);
      if (v !== null) o[r[0]] = v;
    }
  } catch (e) {}
  return o;
}

const backupLab = backup;
backup = () => {
  S.lab = kumpulTulisan();
  backupLab();
};
// Gabungkan: tulisan yang sudah ada di perangkat dipertahankan. Ganti data: isi cadangan menimpa.
const applyLab = apply;
apply = (m) => {
  S.lab = kumpulTulisan();
  const masuk = pending?.lab || {},
    hasil = m ? { ...masuk, ...S.lab } : masuk;
  applyLab(m);
  S.lab = hasil;
  try {
    for (const [k, v] of Object.entries(hasil)) localStorage.setItem(AWALAN + k, v);
  } catch (e) {}
  save();
};
// Fokus papan ketik tetap di tombol yang sama setelah layar digambar ulang; pindah halaman memfokuskan judul.
let tampilLama = null;

const menuMatang = menu;
menu = (v) => {
  menuMatang(v);
  $('mb').setAttribute('aria-expanded', document.body.dataset.o === '1');
};
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.dataset.o === '1') {
    menu('0');
    $('mb').focus();
  }
  if (e.key === 'Enter' && ['as', 'tfi'].includes(e.target.id))
    e.target
      .closest('.box, main')
      .querySelector('button[onclick^="jawabAs"],button[onclick="tfUbah()"]')
      ?.click();
});
