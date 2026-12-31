// v120: versi skema data belajar. Skema 1 = data tanpa field "skema".
const SKEMA = 2;

// Salin data mentah sebelum dinaikkan ke skema baru.
const salinPraMigrasi = (d) => {
  if (d && (d.skema || 1) < SKEMA) db.transaction('kv', 'readwrite').objectStore('kv').put(d, 'pra_migrasi');
};
