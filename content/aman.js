// v106: gabung backup mencakup semua progres, dan data lama disalin dulu sebelum diubah.
const applyAsli = apply;
const simpanCadangan = () => {
  if (!mem && db)
    db.transaction('kv', 'readwrite')
      .objectStore('kv')
      .put(JSON.parse(JSON.stringify(S)), 'cadangan');
};
apply = (merge) => {
  simpanCadangan();
  if (merge && pending) {
    for (const k of ['sesi', 'lemah']) {
      S[k] = { ...S[k] };
      for (const [i, n] of Object.entries(pending[k] || {})) S[k][i] = Math.max(S[k][i] || 0, n);
    }
    for (const k of ['catatan', 'alasan', 'tulis', 'tes']) S[k] = { ...pending[k], ...S[k] };
    for (const k of ['panen', 'beli', 'libur']) S[k] = [...new Set([...(S[k] || []), ...(pending[k] || [])])];
  }
  applyAsli(merge);
};
function pulihkan() {
  // Halaman bisa sudah berganti saat cadangan selesai dibaca.
  const tampil = () => !!$('pv');
  const q = db.transaction('kv').objectStore('kv').get('cadangan');
  q.onsuccess = () => {
    if (!tampil()) return;
    try {
      pending = clean(q.result);
      $('pv').innerHTML =
        `<div class="box">Cadangan berisi ${pending.log.length} jawaban. Data sekarang akan diganti.<div class="row"><button onclick="apply(0)">Pulihkan</button><button onclick="render()">Batal</button></div></div>`;
    } catch (e) {
      $('pv').textContent = 'Belum ada cadangan.';
    }
  };
}
