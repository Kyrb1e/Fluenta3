// v134 (roadmap v110 tahap 6): status paket materi per bahasa. Materi tetap dimuat sekaligus, karena clean() membuang progres untuk materi yang tidak dimuat.
let paketYakin = '';
function mintaPaket(l) {
  paketYakin = l;
  render();
}
// Cadangan otomatis dibuat lebih dulu agar bisa dipulihkan dari halaman Data.
function resetBahasa(l) {
  simpanCadangan();
  S.log = S.log.filter((x) => !x.r.startsWith(l));
  S.act = S.act.filter((x) => x.l !== l);
  S.asesmen = (S.asesmen || []).filter((x) => x.l !== l);
  for (const k of Object.keys(S.cards)) if (k.split(':')[1].startsWith(l)) delete S.cards[k];
  if (S.rencana) delete S.rencana[l];
  for (const k of Object.keys(S.lab || {})) if (k.startsWith(l)) delete S.lab[k];
  try {
    for (const k of kunciLokal()) if (k.startsWith(AWALAN + l)) localStorage.removeItem(k);
  } catch (e) {}
  AS = null;
  paketYakin = '';
  save();
  render();
}
async function cekOffline() {
  const el = $('offline');
  if (!el) return;
  if (!window.caches || !location.protocol.startsWith('http')) {
    el.textContent = 'Status offline hanya bisa diperiksa bila aplikasi dijalankan lewat server.';
    return;
  }
  const n = (await caches.keys()).filter((k) => /^fluenta-v\d+$/.test(k));
  el.textContent = n.length
    ? 'Paket offline tersimpan (versi ' + n.map((k) => k.slice(8)).join(', ') + ').'
    : 'Paket offline belum tersimpan. Muat ulang saat tersambung internet.';
}
const privasiPaket = V.privasi;
V.privasi = () => {
  setTimeout(cekOffline);
  return (
    privasiPaket() +
    `<div class="box"><b>Paket materi</b><p id="offline">Memeriksa…</p>${Object.keys(LANG)
      .map((l) => {
        const u = RULES.filter((r) => r[0].startsWith(l)).length,
          j = S.log.filter((x) => x.r.startsWith(l)).length;
        return (
          `<p>${LANG[l][0]}: ${u} unit, ${j} jawaban tersimpan.</p>` +
          (paketYakin === l
            ? `<p><b>Hapus jawaban, kartu, asesmen, rencana, dan tulisan bahasa ini?</b></p><div class="row"><button onclick="resetBahasa('${l}')">Ya, hapus</button><button onclick="mintaPaket('')">Batal</button></div>`
            : `<div class="row"><button onclick="mintaPaket('${l}')">Hapus progres ${LANG[l][0]}</button></div>`)
        );
      })
      .join('')}</div>`
  );
};
