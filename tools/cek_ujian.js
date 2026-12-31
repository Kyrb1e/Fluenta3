// Memeriksa struktur semua ujian tiruan (UJIAN_MOCK, termasuk content/ujian_lanjut.js).
// Jalankan: node tools/cek_ujian.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const akar = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(akar, 'content/mock.js'), 'utf8');
const awal = src.indexOf('const UJIAN_MOCK = '), akhir = src.indexOf('\n};\n', awal) + 3;
const ctx = {}; vm.createContext(ctx);
vm.runInContext(src.slice(awal, akhir) + '\n;this.UJIAN_MOCK=UJIAN_MOCK;', ctx);
const lanjut = path.join(akar, 'content/ujian_lanjut.js');
if (fs.existsSync(lanjut)) vm.runInContext(fs.readFileSync(lanjut, 'utf8'), ctx, { filename: 'ujian_lanjut.js' });
const U = ctx.UJIAN_MOCK, masalah = [];
const bagian = x => (Array.isArray(x) ? x : (x ? [x] : []));
function periksa(tag, arr) {
  bagian(arr).forEach((b, bi) => {
    if (!b) return masalah.push(`${tag}[${bi}] kosong (lubang array)`);
    (b.soal || []).forEach((q, qi) => {
      const at = `${tag}[${bi}].soal[${qi}]`;
      if (!q) return masalah.push(`${at} kosong`);
      const tp = q.tipe || 'mc';
      if (tp === 'mc' || tp === 'judul') { if (q.o && !q.o.includes(q.a)) masalah.push(`${at} jawaban tidak ada di opsi: ${q.t}`); }
      if (tp === 'cocok' && q.o && !q.o.includes(q.a)) masalah.push(`${at} cocok: jawaban tidak ada di opsi`);
      if (tp === 'tfng' && !['T', 'F', 'NG'].includes(q.a)) masalah.push(`${at} tfng: jawaban bukan T/F/NG`);
      if (tp === 'isi' && (q.a === undefined || q.a === '')) masalah.push(`${at} isi: jawaban kosong`);
    });
  });
}
for (const l of Object.keys(U)) {
  const base = U[l], per = (base.per) || {};
  const bagianUtama = ['membaca', 'menyimak', 'tulis', 'bicara'];
  for (const m of Object.keys(per)) {
    const gab = { ...base, ...per[m] };
    bagianUtama.forEach(k => periksa(`${l}.${m}.${k}`, gab[k]));
  }
  bagianUtama.forEach(k => { if (base[k]) periksa(`${l}.${k}`, base[k]); });
}
console.log(masalah.length ? `Ditemukan ${masalah.length} masalah:` : 'Struktur ujian tiruan: tidak ada masalah.');
masalah.forEach(x => console.log('  ' + x));
process.exitCode = masalah.length ? 1 : 0;
