// Memeriksa standar pendalaman (README) untuk semua pelajaran di RULES.
// Jalankan: node tools/cek_materi.js   (dari folder akar aplikasi)
const fs = require('fs'), vm = require('vm'), path = require('path');
const akar = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(akar, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
const ctx = vm.createContext({ window: {}, console, localStorage: { getItem: () => null, setItem() {} },
  document: { getElementById: () => ({ innerHTML: '', addEventListener() {}, style: {}, classList: { add() {}, remove() {} } }),
    createElement: () => ({ style: {}, classList: { add() {}, remove() {} }, addEventListener() {} }),
    querySelectorAll: () => [], addEventListener() {}, body: {} },
  navigator: {}, setTimeout() {}, setInterval() {}, addEventListener() {}, location: { search: '', hash: '' },
  fetch() {}, matchMedia: () => ({ matches: false }) });
ctx.self = ctx; ctx.window = ctx;
for (const f of files) {
  if (!fs.existsSync(path.join(akar, f)) || f === 'boot.js' || f === 'content/suara.js') continue;
  try { vm.runInContext(fs.readFileSync(path.join(akar, f), 'utf8'), ctx, { filename: f }); } catch (e) { /* dilaporkan di bawah */ }
}
const R = vm.runInContext('RULES', ctx), K = vm.runInContext('KAL7', ctx), DA = vm.runInContext('DALAM_A0', ctx);
const gagal = [];
for (const r of R) {
  const id = r[0];
  const dasar = ((r[12] && r[12].dialog) || []).filter(x => x && x[0]).length; // dialog bawaan
  const tambahan = Math.max(0, ((K[id] || []).length) - 1 - dasar);            // contoh tambahan (PA1/plus)
  const penjelasan = (DA[id] || []).length;
  const kosakata = ((r[12] && r[12].w) || []).length;
  const soal = (r[8] || []).length;
  if (tambahan < 8 || penjelasan < 3 || kosakata < 18 || soal < 17)
    gagal.push(`${id}: contoh tambahan=${tambahan} penjelasan=${penjelasan} kosakata=${kosakata} soal=${soal}`);
}
console.log(`Pelajaran: ${R.length}, memenuhi standar: ${R.length - gagal.length}, belum: ${gagal.length}`);
gagal.forEach(x => console.log('  ' + x));
process.exitCode = gagal.length ? 1 : 0;
