// v123 (roadmap v107 tahap 2): Adaptive SRS 2.0. Dimuat sebelum boot.js agar kartu 'k:' tidak terbuang saat data dibaca.
// Kartu 'k:idMateri:nomor' = kata yang salah di sesi. Field kartu baru (opsional): lupa, lama (jeda sebelum lupa).
const cardSrs = card;
card = (k) => {
  const [t, id, i] = k.split(':');
  if (t !== 'k') return cardSrs(k);
  const w = RULES.find((r) => r[0] === id)?.[12]?.w[i];
  return w && { l: id.slice(0, 2), f: w[0], b: w[1] };
};
// Jeda berikutnya (hari). g: 3 sulit, 4 baik, 5 mudah.
function jeda(c, g, kini) {
  const telat = c.iv ? Math.max(0, (kini - c.due) / 864e5) : 0;
  if (!c.rep) return c.lama ? Math.max(1, Math.round(c.lama * 0.2)) : g === 5 ? 3 : 1;
  if (c.rep === 1 && c.iv < 6 && !c.lama) return g === 3 ? 3 : 6;
  const dasar = c.iv + telat * (g === 3 ? 0 : 0.5),
    kali = g === 3 ? 1.2 : g === 5 ? c.ef * 1.3 : c.ef;
  const sering = Math.max(0.6, 1 / (1 + 0.15 * (c.lupa || 0))),
    retensi = c.n >= 4 && c.ok / c.n < 0.6 ? 0.8 : 1;
  return Math.min(365, Math.max(c.iv + 1, Math.round(dasar * kali * sering * retensi)));
}
let bantu = false,
  soalSrs = null;
grade = (k, g) => {
  const c = S.cards[k],
    kini = Date.now();
  if (bantu && g > 3) g = 3;
  if (g < 3) {
    if (c.iv) c.lama = c.iv;
    c.lupa = (c.lupa || 0) + 1;
    c.rep = 0;
    c.iv = 0;
    c.due = kini + 6e5;
  } else {
    c.iv = jeda(c, g, kini);
    c.ok++;
    c.rep++;
    c.due = kini + c.iv * 864e5;
    if (c.rep > 1) delete c.lama;
  }
  c.n++;
  c.ef = Math.max(1.3, Math.min(3, c.ef + 0.1 - (5 - g) * (0.08 + (5 - g) * 0.02)));
  bantu = false;
  soalSrs = null;
  save();
  render();
};
// Variasi konteks: kartu tata bahasa yang sudah dua kali benar memakai soal lain dari unit yang sama.
function tampil(k) {
  const [t, id, i] = k.split(':'),
    c = S.cards[k],
    r = t === 'r' && RULES.find((x) => x[0] === id);
  if (!r || c.rep < 2) return card(k);
  const q = r[8][(+i + c.rep - 1) % r[8].length];
  return { f: q[0], s: q[4], b: q[1].split('|')[0] + ' — ' + q[3] };
}
function petunjuk() {
  bantu = true;
  const j = soalSrs.b.split(' — ')[0];
  $('pt').textContent = 'Huruf awal: ' + [...j].slice(0, j.startsWith('ال') ? 3 : 1).join('');
}
V.srs = () => {
  const semua = Object.keys(S.cards).filter((k) => card(k)?.l === S.lang),
    d = due().sort((a, b) => S.cards[a].due - S.cards[b].due),
    k = d[0];
  const n = semua.reduce((s, x) => s + S.cards[x].n, 0),
    ok = semua.reduce((s, x) => s + S.cards[x].ok, 0);
  if (k && soalSrs?.k !== k) {
    bantu = false;
    soalSrs = { k, ...tampil(k) };
  }
  return (
    `<h1>Review berjarak</h1><p>${semua.length} kartu, ${d.length} jatuh tempo, ${semua.filter((x) => S.cards[x].iv >= 21).length} matang.${n ? ' Retensi ' + Math.round((ok / n) * 100) + '%.' : ''}</p>` +
    (k
      ? `<div class="box">${tx(soalSrs.f)}${suaraSoal(soalSrs.s)}<p id="pt"></p><div id="bk" hidden><hr>${tx(soalSrs.b)}<div class="row">${[
          ['Lupa', 1],
          ['Sulit', 3],
          ['Baik', 4],
          ['Mudah', 5]
        ]
          .map((g) => `<button onclick="grade('${k}',${g[1]})">${g[0]}</button>`)
          .join(
            ''
          )}</div></div><div class="row"><button onclick="petunjuk()">Petunjuk</button><button onclick="$('bk').hidden=false">Tampilkan jawaban</button></div></div><p><small>Kalau memakai petunjuk, nilai paling tinggi dihitung Sulit.</small></p>`
      : '<p>Tidak ada kartu jatuh tempo.</p>') +
    `<button onclick="VOCAB[S.lang].split('|').forEach((_,i)=>addCard('v:'+S.lang+':'+i));save();render()">Tambahkan deck kosakata</button>`
  );
};
// Kata yang salah di sesi langsung masuk antrean review.
