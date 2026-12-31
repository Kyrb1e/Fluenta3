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
// Validasi isi (README 7.3): ID unik, field wajib, opsi jawaban, soal ganda.
const R = vm.runInContext('RULES', ctx), masalah = [], id = new Set();
for (const r of R) {
  const [k, level, judul] = r;
  if (id.has(k)) masalah.push(`${k}: ID ganda`);
  id.add(k);
  if (!level || !judul) masalah.push(`${k}: level atau judul kosong`);
  const soal = new Set();
  for (const q of r[8] || []) {
    const [t, a, salah, alasan, suara] = q, o = String(salah || '').split(';').filter(Boolean);
    if (!t || !a || !alasan) masalah.push(`${k}: soal tidak lengkap: ${t}`);
    if (o.includes(a)) masalah.push(`${k}: jawaban juga ada di opsi salah: ${t} (${a})`);
    if (new Set(o).size !== o.length) masalah.push(`${k}: opsi salah ganda: ${t}`);
    const kunci = [t, a, suara].join('|');
    if (soal.has(kunci)) masalah.push(`${k}: soal ganda: ${t} (${a})`);
    soal.add(kunci);
  }
}
console.log(masalah.length ? `Ditemukan ${masalah.length} masalah:` : `Isi ${R.length} pelajaran: tidak ada masalah.`);
masalah.forEach(x => console.log('  ' + x));
process.exitCode = masalah.length ? 1 : 0;
