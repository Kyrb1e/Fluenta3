// Memeriksa kesesuaian index.html dan sw.js sebelum rilis.
// Jalankan: node tools/cek_rilis.js
const fs = require('fs'), path = require('path');
const akar = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(akar, 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(akar, 'sw.js'), 'utf8');
const skrip = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
const daftar = JSON.parse(sw.match(/const BERKAS=(\[.*?\]);/s)[1]);
const versi = sw.match(/const C='([^']+)'/);
const masalah = [];
if (!versi) masalah.push('konstanta versi cache C tidak ditemukan di sw.js');
skrip.forEach(f => { if (!fs.existsSync(path.join(akar, f))) masalah.push(`skrip di index.html tidak ada: ${f}`); });
skrip.forEach(f => { if (!daftar.includes(f) && f !== 'boot.js') masalah.push(`skrip tidak ada di daftar sw.js: ${f}`); });
daftar.forEach(f => { if (!fs.existsSync(path.join(akar, f))) masalah.push(`berkas di daftar sw.js tidak ada: ${f}`); });
console.log(`Versi cache: ${versi ? versi[1] : '?'}, berkas di sw.js: ${daftar.length}, skrip di index.html: ${skrip.length}`);
console.log(masalah.length ? 'Masalah:' : 'Rilis: tidak ada masalah.');
masalah.forEach(x => console.log('  ' + x));
process.exitCode = masalah.length ? 1 : 0;
