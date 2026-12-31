// v122 (roadmap v107 tahap 1): bukti penguasaan, jenis kesalahan, dan halaman Kelemahan.
IKON.lemah = '<path d="M4 20h16M7 20v-5M12 20V6M17 20v-9"/>';
MENU[2][1].push(['lemah', 'Kelemahan']);
// Field log baru, semuanya opsional: m ('pilih'|'ketik'), j (penanda soal), e (jenis salah). Log lama tetap sah.
const PREP = {
  en: 'in on at to for of from with by since',
  de: 'in an auf zu mit von für bei nach aus seit um im am zum zur',
  ar: 'في من الى إلى على عن مع ب ل'
};
const jarak = (a, b) => {
  let p = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const n = [i];
    for (let j = 1; j <= b.length; j++)
      n[j] = Math.min(n[j - 1] + 1, p[j] + 1, p[j - 1] + (a[i - 1] !== b[j - 1]));
    p = n;
  }
  return p[b.length];
};
function jenisSalah(v, a, l) {
  const x = bare(v).split(' '),
    y = bare(a).split(' '),
    pr = PREP[l].split(' ');
  if (x.length > 1 && [...x].sort().join(' ') === [...y].sort().join(' ')) return 'Urutan kata';
  const beda = [...x.filter((w) => !y.includes(w)), ...y.filter((w) => !x.includes(w))];
  if (beda.length && beda.every((w) => pr.includes(w))) return 'Preposisi';
  if (x.length === y.length && y.join(' ').length > 3 && jarak(x.join(' '), y.join(' ')) === 1)
    return 'Ejaan atau bentuk kata';
  return '';
}
function tandai(n, m, j, v, a) {
  if (S.log.length === n) return;
  const g = S.log[S.log.length - 1];
  g.m = m;
  g.j = j;
  if (!g.ok && m === 'ketik') {
    const e = jenisSalah(v, a, g.r.slice(0, 2));
    if (e) g.e = e;
  }
  save();
}
// Bukti: dua soal pilihan berbeda, satu jawaban ketik, dan benar lagi di hari lain.
function bukti(id, log = S.log) {
  const a = log.filter((x) => x.r === id);
  if (!a.length) return null;
  const b = a.filter((x) => x.ok),
    akhir = a.slice(-8);
  const d = {
    pilih: new Set(b.filter((x) => x.m === 'pilih').map((x) => x.j)).size > 1,
    ketik: b.some((x) => x.m === 'ketik'),
    jeda: b.some((x) => day(x.t) !== day(a[0].t))
  };
  const akurasi = akhir.filter((x) => x.ok).length / akhir.length;
  return {
    n: a.length,
    akurasi,
    ...d,
    skor: Math.round(akurasi * 40 + 20 * (d.pilih + d.ketik + d.jeda)),
    salah: akhir.filter((x) => !x.ok).length
  };
}
V.lemah = () => {
  const data = rules()
    .map((r) => ({ r, b: bukti(r[0]) }))
    .filter((x) => x.b);
  if (!data.length)
    return '<h1>Kelemahan</h1><p>Belum ada jawaban untuk dinilai. Kerjakan satu pelajaran dulu.</p><button onclick="go(\'path\')">Buka kurikulum</button>';
  const urut = data
    .filter((x) => x.b.skor < 100)
    .sort((a, b) => a.b.skor - b.b.skor)
    .slice(0, 5);
  const pola = {};
  for (const g of S.log.slice(-200))
    if (!g.ok && g.r.startsWith(S.lang)) {
      const k = g.e || RULES.find((r) => r[0] === g.r)?.[2];
      if (k) pola[k] = (pola[k] || 0) + 1;
    }
  const ulang = Object.entries(pola)
    .filter((x) => x[1] > 1)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  return (
    '<h1>Kelemahan</h1><p><small>Skor latihan dari jawabanmu sendiri, bukan penilaian level resmi.</small></p>' +
    urut
      .map(({ r, b }) => {
        const p = RULES.find((x) => x[0] === r[3]),
          pb = p && bukti(p[0]),
          kurang = [
            !b.pilih && 'dua soal pilihan berbeda',
            !b.ketik && 'jawaban ketik',
            !b.jeda && 'benar lagi di hari lain'
          ].filter(Boolean);
        return `<div class="box"><b>${tx(r[2])}</b> (${r[1]})<br><progress max="100" value="${b.skor}" aria-label="Skor bukti"></progress> ${b.skor} dari 100<br><small>${b.salah} salah dari ${Math.min(8, b.n)} jawaban terakhir.${kurang.length ? ' Belum ada: ' + kurang.join(', ') + '.' : ''}</small>${pb && pb.skor < 60 ? `<br><small>Unit sebelumnya juga lemah: ${tx(p[2])}</small>` : ''}<div class="row"><button onclick="go('lesson','${r[0]}')">Latih unit ini</button></div></div>`;
      })
      .join('') +
    (ulang.length
      ? '<h2>Kesalahan berulang</h2><ul>' +
        ulang.map(([k, n]) => `<li>${esc(k)}: ${n} kali</li>`).join('') +
        '</ul>'
      : '')
  );
};
