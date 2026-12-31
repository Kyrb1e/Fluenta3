// v131 (roadmap v110 tahap 3): Penyimpanan dan privasi. Ukuran dihitung dari data di perangkat ini.
let hapusYakin = '';
const kunciLokal = () => {
  try {
    return Object.keys(localStorage).filter((k) => k.startsWith('fluenta-'));
  } catch (e) {
    return [];
  }
};
const kb = (n) =>
  n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(1) + ' KB' : (n / 1048576).toFixed(1) + ' MB';
const ukur = (v) => (v === undefined ? 0 : new Blob([typeof v === 'string' ? v : JSON.stringify(v)]).size);
const simpanan = (k) =>
  new Promise((ok) => {
    if (!db) return ok();
    const q = db.transaction('kv').objectStore('kv').get(k);
    q.onsuccess = () => ok(q.result);
    q.onerror = () => ok();
  });
const namaModel = async () =>
  window.caches ? (await caches.keys()).filter((k) => k.startsWith('transformers')) : [];
async function isiUkuran() {
  const [c, p, m] = await Promise.all([
    simpanan('cadangan'),
    simpanan('pra_migrasi'),
    namaModel().catch(() => [])
  ]);
  let total = '';
  try {
    const e = await navigator.storage.estimate();
    total = `<br>Perkiraan browser untuk seluruh situs ini: ${kb(e.usage)}`;
  } catch (e) {}
  const el = $('ukuran');
  if (el)
    el.innerHTML = `Progres belajar: ${kb(ukur(S))} (${S.log.length} jawaban)<br>Cadangan otomatis: ${kb(ukur(c) + ukur(p))}<br>Tulisan dan pengaturan tampilan: ${kb(kunciLokal().reduce((s, k) => s + ukur(localStorage.getItem(k)), 0))}<br>Model suara offline: ${m.length ? 'tersimpan' : 'tidak ada'}${total}`;
}
function mintaHapus(j) {
  hapusYakin = j;
  render();
}
async function hapusData(j) {
  try {
    if (j === 'model') {
      for (const l of Object.keys(SUARA)) if (paAktif(l)) await paHapus(l);
      for (const k of await namaModel()) await caches.delete(k);
    } else {
      for (const l of Object.keys(SUARA)) if (paAktif(l)) await paHapus(l);
      mem = true;
      await new Promise((ok, no) => {
        const t = db.transaction('kv', 'readwrite');
        t.objectStore('kv').clear();
        t.oncomplete = ok;
        t.onerror = t.onabort = no;
      });
      for (const k of kunciLokal()) localStorage.removeItem(k);
      location.reload();
      return;
    }
    hapusYakin = '';
    render();
  } catch (e) {
    $('ph').textContent = 'Gagal menghapus. Hapus data situs lewat pengaturan browser.';
  }
}
const tombolHapus = (j, n) =>
  hapusYakin === j
    ? `<p><b>Yakin? Tindakan ini tidak bisa dibatalkan.</b></p><div class="row"><button onclick="hapusData('${j}')">Ya, hapus</button><button onclick="mintaHapus('')">Batal</button></div>`
    : `<div class="row"><button onclick="mintaHapus('${j}')">${n}</button></div>`;
IKON.privasi = '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>';
MENU[2][1].push(['privasi', 'Penyimpanan dan privasi']);
KELOMPOK.find((k) => k[0] === 'maju')[2].push('privasi');
V.privasi = () => {
  setTimeout(isiUkuran);
  return `<h1>Penyimpanan dan privasi</h1><div class="box"><b>Di perangkat ini</b><p id="ukuran">Menghitung…</p></div>
<div class="box"><b>Kapan data keluar dari perangkat</b><p>Fluenta tidak punya akun dan tidak mengirim progres ke server Fluenta.</p><p>Tombol Periksa tulisan di Laboratorium mengirim teks tulisanmu ke server LanguageTool.</p><p>Cek ucapan memakai layanan pengenal suara browser, yang bisa mengirim suara ke pembuat browser.</p><p>Bicara offline mengunduh pustaka dari jsDelivr dan model dari Hugging Face saat pertama dipakai.</p><p>Suara natural (opsional) mengunduh pustaka dari jsDelivr dan cdnjs serta model dari Hugging Face.</p><p>Suara bacaan memakai mesin suara perangkat atau browser; sebagian suara bisa diproses secara daring.</p></div>
<div class="box"><b>Kelola data</b><p><small>Ekspor dulu bila ingin menyimpan salinan.</small></p><div class="row"><button onclick="backup()">Ekspor JSON</button></div>${tombolHapus('model', 'Hapus model suara')}${tombolHapus('semua', 'Hapus semua data belajar')}<p id="ph"></p></div>`;
};
