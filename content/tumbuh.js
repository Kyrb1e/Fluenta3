// Pohon apel, latihan campur, dan profil
const TAHAP = [
  [0, 'Benih'],
  [1, 'Kecambah'],
  [3, 'Tunas'],
  [7, 'Tanaman kecil'],
  [14, 'Pohon muda'],
  [21, 'Pohon rindang'],
  [30, 'Pohon berbunga'],
  [45, 'Pohon apel kokoh']
];
const hariAktif = () => new Set([...S.log, ...S.act].map((x) => day(x.t))).size;
const tahap = () => TAHAP.filter((x) => hariAktif() >= x[0]).length - 1;
const menyala = () => [...S.log, ...S.act].some((x) => day(x.t) === day(Date.now()));
function pohon(n, attr) {
  const P = (d, f) => `<path d="${d}" fill="${f}"/>`,
    C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const L = (d, w, f) =>
    `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`;
  const daun = (x, y, a, k = 1) =>
    `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${P('M0 0C8-17 30-17 40 0C30 17 8 17 0 0Z', '#4f9e54')}${P('M0 0C8-17 30-17 40 0Z', '#78c36b')}${L('M3 0H30', 1.5, '#c4e8a8')}</g>`;
  // tajuk tiga lapis: bayangan, badan, sorot
  const tajuk = (a) =>
    a.map((p) => C(p[0], p[1] + 5, p[2], '#2f7a45')).join('') +
    a.map((p) => C(p[0], p[1], p[2] - 2, '#479c55')).join('') +
    a.map((p) => C(p[0] - p[2] * 0.22, p[1] - p[2] * 0.25, p[2] * 0.55, '#64b862')).join('');
  const apel = ([x, y]) =>
    P(`M${x} ${y - 5}c6-5 13 1 10 9c-2 7-6 9-10 6c-4 3-8 1-10-6c-3-8 4-14 10-9Z`, '#d9433f') +
    L(`M${x} ${y - 4}q0-5 3-7`, 2, '#6e4428') +
    C(x - 4, y, 2.2, '#f7a7a0');
  const bunga = ([x, y]) =>
    [0, 72, 144, 216, 288]
      .map((a) =>
        C(x + 4.5 * Math.cos((a * Math.PI) / 180), y + 4.5 * Math.sin((a * Math.PI) / 180), 3.6, '#fbdbe6')
      )
      .join('') + C(x, y, 2.6, '#f0bd3f');
  const batang = (w) =>
    P(
      `M${100 - w} 182Q${100 - w * 0.45} 160 ${100 - w * 0.45} 108H${100 + w * 0.45}Q${100 + w * 0.45} 160 ${100 + w} 182Q100 ${174} ${100 - w} 182Z`,
      '#8a5a38'
    ) + L(`M${100 + w * 0.2} 115q3 30 1 58`, w * 0.18, '#6e4428');
  const dahan = (k, w) =>
    L(
      `M100 ${142}Q${100 - k * 0.5} 130 ${100 - k} 100M100 130Q${100 + k * 0.5} 118 ${100 + k} 92`,
      w,
      '#8a5a38'
    );
  const RIMBUN = [
    [54, 94, 30],
    [146, 92, 30],
    [72, 60, 32],
    [128, 58, 32],
    [100, 44, 34],
    [100, 88, 40]
  ];
  const g = [
    () =>
      P('M100 134C126 146 130 178 100 182C70 178 74 146 100 134Z', '#a86d40') +
      P('M100 134C126 146 130 178 100 182C112 166 112 148 100 134Z', '#8c5732') +
      L('M86 154q-3 10 4 18', 4, '#d9a878'),
    () =>
      P('M100 152C122 158 124 182 100 182C76 182 78 158 100 152Z', '#a86d40') +
      L('M100 154C98 132 112 126 108 112', 6, '#8cc56f') +
      daun(108, 113, -55, 0.55),
    () =>
      L('M100 182C97 160 103 146 100 120', 7, '#5f9e4c') +
      daun(100, 122, -28, 1.15) +
      daun(100, 122, -152, 1.15),
    () =>
      L('M100 182C94 140 106 112 100 66', 8, '#5f9e4c') +
      daun(99, 152, -18, 1.1) +
      daun(99, 136, -162, 1.1) +
      daun(101, 112, -32, 1.1) +
      daun(101, 96, -148) +
      daun(100, 70, -62, 0.9) +
      daun(100, 70, -118, 0.9),
    () =>
      batang(10) +
      dahan(24, 6) +
      tajuk([
        [74, 98, 23],
        [128, 90, 24],
        [100, 68, 32]
      ]),
    () =>
      batang(15) +
      dahan(34, 9) +
      tajuk([
        [62, 96, 28],
        [138, 94, 28],
        [78, 66, 30],
        [124, 62, 30],
        [100, 88, 36]
      ]),
    () =>
      batang(19) +
      dahan(40, 11) +
      tajuk(RIMBUN) +
      [
        [56, 88],
        [80, 56],
        [112, 36],
        [144, 82],
        [108, 74],
        [76, 104],
        [130, 108],
        [134, 52]
      ]
        .map(bunga)
        .join(''),
    () =>
      batang(27) +
      dahan(46, 14) +
      tajuk([[40, 104, 24], [160, 102, 24], ...RIMBUN]) +
      [
        [46, 96],
        [74, 62],
        [118, 36],
        [152, 90],
        [104, 72],
        [76, 106],
        [130, 108],
        [138, 55],
        [100, 108]
      ]
        .map(apel)
        .join('')
  ];
  let isi = g[n]();
  if (!menyala())
    isi = isi.replace(/#[0-9a-f]{6}/gi, (h) => {
      const v = parseInt(h.slice(1), 16),
        y = Math.round(0.3 * (v >> 16) + 0.59 * ((v >> 8) & 255) + 0.11 * (v & 255));
      return '#' + y.toString(16).padStart(2, '0').repeat(3);
    });
  return `<svg ${attr || 'width="220" height="220"'} viewBox="0 0 200 190" role="img" aria-label="${TAHAP[n][1]}${menyala() ? '' : ' (streak belum menyala)'}">${isi}</svg>`;
}

const acak = (a) =>
  a
    .map((x) => [Math.random(), x])
    .sort((x, y) => x[0] - y[0])
    .map((x) => x[1]);
let M = null;
const tujuan = () =>
  rules().find((r) => open(r) && ['Belum dipelajari', 'Lemah'].includes(stat(r[0]))) || next() || rules()[0];
function susun() {
  const baru = tujuan(),
    sudah = rules().filter((r) => S.log.some((x) => x.r === r[0]));
  const pel = [...new Set([baru, ...sudah])],
    kata = pel.flatMap((r) => (r[12] ? r[12].w : []));
  const awal = (baru[12] ? baru[12].w : [])
    .map((w, j) => ({ t: 'intro', w: w[0], a: w[1], k: `k:${S.lang}:${baru[0]}:${j}` }))
    .filter((x) => !S.cards[x.k])
    .slice(0, 4);
  const soal = (r) =>
    r[8].map((q, i) => ({ t: 'q', r, i, o: q[2] ? acak([q[1], ...q[2].split(';')]) : null }));
  const tata = [
    ...acak(soal(baru)).slice(0, 4),
    ...acak(sudah.filter((r) => r !== baru).flatMap(soal)).slice(0, 3)
  ];
  const semua = [...new Set(kata.map((w) => w[1]))];
  const dengar = acak(awal.length ? awal : kata.map((w) => ({ w: w[0], a: w[1] })))
    .slice(0, 3)
    .map((x) => ({
      t: 'dengar',
      w: x.w,
      a: x.a,
      o: acak([x.a, ...acak(semua.filter((m) => m !== x.a)).slice(0, 2)])
    }));
  const kartu = due()
    .slice(0, 4)
    .map((k) => ({ t: 'kartu', k }));
  return {
    l: S.lang,
    i: 0,
    n: 0,
    d: 0,
    judul: baru[2],
    id: baru[0],
    q: [...awal, ...acak([...tata, ...dengar, ...kartu])]
  };
}
const maju = () => {
  M.i++;
  render();
};
function nilai(v) {
  const x = M.q[M.i];
  if (x.done || !v.trim()) return;
  x.done = 1;
  let ok, benar;
  if (x.t === 'q') {
    const q = x.r[8][x.i];
    benar = q[1].split('|')[0];
    ok = q[1].split('|').some((a) => (x.o ? a === v : bare(a) === bare(v)));
    S.log.push({ r: x.r[0], ok, t: Date.now() });
    if (!ok) addCard('r:' + x.r[0] + ':' + x.i).due = 0;
    save();
  } else {
    benar = x.a;
    ok = v === x.a;
    act('mix', ok);
  }
  M.d++;
  if (ok) M.n++;
  $('mf').innerHTML =
    `<div class="box"><b>${ok ? 'Benar.' : 'Belum tepat.'}</b> ${ok ? '' : 'Jawaban: ' + tx(benar)}${x.t === 'q' ? '<br>' + esc(x.r[8][x.i][3]) : '<br>' + tx(x.w) + ' = ' + esc(x.a)}</div><button onclick="maju()">Lanjut</button>`;
  document.querySelectorAll('[data-a],#mi,#mc').forEach((e) => (e.disabled = true));
}
V.mix = () => {
  if (!M || M.l !== S.lang) M = susun();
  while (M.q[M.i]?.done) M.i++;
  const x = M.q[M.i];
  if (!x)
    return `<h1>Sesi selesai</h1><div style="text-align:center">${pohon(tahap())}</div><p style="text-align:center">${M.d ? `Benar ${M.n} dari ${M.d}.` : 'Sesi tercatat.'}</p><div class="row"><button onclick="M=null;render()">Sesi baru</button><button onclick="M=null;go('profil')">Lihat profil</button></div>`;
  const opsi = (o) =>
      `<div class="row">${o.map((v) => `<button data-a="${esc(v)}" onclick="nilai(this.dataset.a)">${tx(v)}</button>`).join('')}</div>`,
    suara = (w) => `<button data-w="${esc(w)}" onclick="say(this.dataset.w)">Dengarkan</button>`;
  let h = `<h1>Latihan campur</h1><progress max="${M.q.length}" value="${M.i}" style="width:100%" aria-label="Kemajuan sesi"></progress>`;
  if (x.t === 'intro')
    h += `<p>Kata baru dari pelajaran ${esc(M.judul)}</p><div class="box" style="text-align:center;font-size:26px">${tx(x.w)}<br><small>${esc(x.a)}</small><br>${suara(x.w)}</div><div class="row"><button onclick="paham()">Sudah paham</button></div>`;
  else if (x.t === 'dengar')
    h += `<p>Dengarkan, lalu pilih artinya.</p><div class="row">${suara(x.w)}</div>${opsi(x.o)}`;
  else if (x.t === 'kartu') {
    const c = card(x.k);
    h += `<p>Ulangan: ingat artinya.</p><div class="box">${tx(c.f)}${suaraSoal(c.s)}<div id="bk" hidden><hr>${tx(c.b)}<div class="row">${[
      ['Lupa', 1],
      ['Baik', 4]
    ]
      .map((g) => `<button onclick="M.i++;grade('${x.k}',${g[1]})">${g[0]}</button>`)
      .join(
        ''
      )}</div></div><div class="row"><button onclick="$('bk').hidden=false">Tampilkan jawaban</button></div></div>`;
  } else {
    const q = x.r[8][x.i];
    h +=
      `<p>${tx(q[0])}</p>` +
      suaraSoal(q[4]) +
      (x.o
        ? opsi(x.o)
        : `<div class="row"><input id="mi" dir="auto" aria-label="Jawaban" onkeydown="if(event.key==='Enter')nilai(this.value)"><button id="mc" onclick="nilai($('mi').value)">Periksa</button></div>`);
  }
  return (
    h +
    `<div id="mf"></div><p><small>Belum paham? <button onclick="go('lesson','${M.id}')">Baca pelajarannya</button></small></p>`
  );
};

let TARGET = 10;
const semuaAksi = () => [...S.log, ...S.act];
const hitungHari = (t) => semuaAksi().filter((x) => day(x.t) === day(t)).length;
const api = (z, on) =>
  `<svg width="${z}" height="${z}" viewBox="0 0 32 32" aria-hidden="true"><path d="M14 30l1-12h2l1 12z" fill="${on ? '#a06a42' : '#70758a'}"/><circle cx="10" cy="14" r="8" fill="${on ? '#479c55' : '#646a80'}"/><circle cx="22" cy="14" r="8" fill="${on ? '#479c55' : '#646a80'}"/><circle cx="16" cy="9" r="8" fill="${on ? '#64b862' : '#7a8096'}"/><circle cx="11" cy="15" r="2.4" fill="${on ? '#e0524f' : '#a5aabc'}"/><circle cx="20" cy="10" r="2.4" fill="${on ? '#e0524f' : '#a5aabc'}"/><circle cx="23" cy="17" r="2.4" fill="${on ? '#e0524f' : '#a5aabc'}"/></svg>`;
function rekor() {
  const d = [...new Set(semuaAksi().map((x) => new Date(x.t).setHours(12, 0, 0, 0)))].sort((a, b) => a - b);
  let top = 0,
    n = 0;
  d.forEach((t, i) => {
    n = i && Math.round((t - d[i - 1]) / 864e5) === 1 ? n + 1 : 1;
    top = Math.max(top, n);
  });
  return top;
}
const benar = () => semuaAksi().filter((x) => x.ok).length;
const jumlah = (k) => S.act.filter((x) => x.k === k && x.ok).length;
function lencana() {
  const acc = S.log.length >= 30 ? Math.round((S.log.filter((x) => x.ok).length / S.log.length) * 100) : 0,
    n = semuaAksi().length,
    mulai = Object.keys(LANG).filter((l) => S.log.some((x) => x.r.startsWith(l))).length;
  return [
    ['Langkah pertama', n, 1, '#4fae68', 'tunas'],
    ['Streak 3 hari', rekor(), 3, '#479c55', 'pohon'],
    ['Streak 7 hari', rekor(), 7, '#d9433f', 'apel'],
    ['Streak 30 hari', rekor(), 30, '#9b59c6', 'mahkota'],
    ['50 benar', benar(), 50, '#4f86e0', 'centang'],
    ['250 benar', benar(), 250, '#2f9ea8', 'bintang'],
    ['Akurasi 80%', acc, 80, '#d99a1e', 'sasaran'],
    ['Aturan dikuasai', RULES.filter((r) => stat(r[0]) === 'Dikuasai').length, 1, '#d96a92', 'buku'],
    ['Telinga tajam', jumlah('listen'), 10, '#6a75d9', 'dengar'],
    ['Berani bicara', jumlah('speak'), 5, '#e07b39', 'mikrofon'],
    ['Teman ngobrol', jumlah('talk'), 3, '#3f9c86', 'balon'],
    ['Kolektor kata', Object.keys(S.cards).length, 30, '#8a6fd1', 'kartu'],
    ['Tiga bahasa', mulai, 3, '#3b7fbf', 'dunia']
  ];
}
const GAMBAR = {
  tunas: '<path d="M32 46V30M32 32c0-8-6-12-14-11 0 8 6 12 14 11M32 28c0-8 6-12 14-11 0 8-6 12-14 11"/>',
  pohon: '<path d="M32 48V32M22 48h20"/><circle cx="32" cy="24" r="11"/>',
  apel: '<path d="M32 25c10-7 18 2 14 12-3 9-8 12-14 8-6 4-11 1-14-8-4-10 4-19 14-12zM32 25q0-7 6-9"/>',
  mahkota: '<path d="M17 43l-2-23 10 10 7-14 7 14 10-10-2 23z"/>',
  centang: '<path d="M17 33l10 10 20-21"/>',
  bintang: '<path d="M32 15l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"/>',
  sasaran: '<circle cx="32" cy="32" r="16"/><circle cx="32" cy="32" r="8"/><circle cx="32" cy="32" r="1"/>',
  buku: '<path d="M32 22q-8-6-17-3v24q9-3 17 3 8-6 17-3V19q-9-3-17 3zv24"/>',
  dengar: '<path d="M18 40v-8a14 14 0 0 1 28 0v8M18 35h6v11h-6zM40 35h6v11h-6z"/>',
  mikrofon: '<rect x="26" y="14" width="12" height="23" rx="6"/><path d="M19 30a13 13 0 0 0 26 0M32 43v7"/>',
  balon: '<path d="M16 18h32v23H32l-10 8v-8h-6z"/>',
  kartu: '<path d="M22 24h24v24H22zM18 40V16h22"/>',
  dunia: '<circle cx="32" cy="32" r="16"/><path d="M16 32h32M32 16q14 16 0 32-14-16 0-32"/>'
};
const BENTUK = [
  'M32 3L57 17V47L32 61L7 47V17Z',
  'M32 3a29 29 0 1 0 .1 0Z',
  'M32 4L60 32 32 60 4 32Z',
  'M8 8H56V36Q52 54 32 61Q12 54 8 36Z'
];
// medali: pita, pinggiran bergerigi (perunggu, perak, emas), piringan warna, ikon
const PINGGIR = [
  ['#e8a56a', '#9c5a2b'],
  ['#e6edf5', '#8b97a8'],
  ['#ffdc5c', '#b07d0c']
];
const TINGKAT = ['Streak 30 hari', '250 benar', 'Aturan dikuasai', 'Tiga bahasa'],
  PERAK = ['Streak 7 hari', 'Akurasi 80%', 'Kolektor kata', 'Telinga tajam', 'Berani bicara'];
const gerigi = (r1, r2) =>
  'M' +
  [...Array(36)]
    .map((_, i) => {
      const a = (i * Math.PI) / 18,
        r = i % 2 ? r2 : r1;
      return (32 + r * Math.cos(a)).toFixed(1) + ' ' + (29 + r * Math.sin(a)).toFixed(1);
    })
    .join('L') +
  'Z';
const lambang = (l) => {
  const ok = l[1] >= l[2],
    [m, t] = ok ? PINGGIR[TINGKAT.includes(l[0]) ? 2 : PERAK.includes(l[0]) ? 1 : 0] : ['#4a5068', '#363b50'],
    w = ok ? l[3] : '#2b3042';
  return `<path d="M17 38L9 61l9-3 6 6 8-22ZM47 38l8 23-9-3-6 6-8-22Z" fill="${ok ? l[3] : '#41475e'}"/><path d="${gerigi(29, 26)}" fill="${t}"/><circle cx="32" cy="29" r="24.500" fill="${m}"/><circle cx="32" cy="29" r="20" fill="${w}" stroke="${t}" stroke-width="1.500"/><path d="M14 25a19 19 0 0 1 36 0q-18-7-36 0Z" fill="#fff" opacity="${ok ? 0.22 : 0.05}"/><g transform="translate(32 29) scale(.72) translate(-32 -32)" fill="none" stroke="${ok ? '#fff' : '#737a94'}" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round">${GAMBAR[l[4]]}</g>`;
};
const bintang = (x, y, f) =>
  `<path transform="translate(${x} ${y})" d="M0-4.500L1.300-1.400 4.500-1.200 2 1 2.800 4.200 0 2.400-2.800 4.200-2 1-4.500-1.200-1.300-1.400Z" fill="${f}"/>`;
// perisai level: jumlah bintang A=1, B=2, C=3
const isiPerisai = (l, v, ok) => {
  const n = 'ABC'.indexOf(v[0]) + 1,
    emas = ok ? '#ffdc5c' : '#4a5068',
    w = ok ? WLV[v] : '#2b3042';
  return `<path d="M32 2L58 10V34Q55 54 32 63Q9 54 6 34V10Z" fill="${ok ? '#b07d0c' : '#363b50'}"/><path d="M32 5L55 12V34Q52 51 32 59.500Q12 51 9 34V12Z" fill="${emas}"/><path d="M32 9L51 15V34Q49 48 32 55Q15 48 13 34V15Z" fill="${w}"/><path d="M32 9L51 15V26Q32 19 13 26V15Z" fill="#fff" opacity="${ok ? 0.2 : 0.05}"/><g fill="${ok ? '#fff' : '#737a94'}" text-anchor="middle" font-weight="900" font-family="Trebuchet MS,sans-serif"><text x="32" y="36" font-size="19">${v}</text></g>${[...Array(n)].map((_, i) => bintang(32 + (i - (n - 1) / 2) * 11, 19, emas)).join('')}<path d="M10 40H54L50 45.500 54 51H10L14 45.500Z" fill="${ok ? '#d9433f' : '#41475e'}"/><text x="32" y="49" font-size="8.500" font-weight="900" text-anchor="middle" fill="${ok ? '#fff' : '#8a90a8'}">${LANG[l][0].toUpperCase()}</text>`;
};
const medali = (l, i) =>
  `<div class="medali"><svg width="60" height="60" viewBox="0 0 64 64" aria-hidden="true">${lambang(l, i)}</svg><b>${l[0]}</b><small>${l[1] >= l[2] ? 'Diraih' : Math.min(l[1], l[2]) + ' dari ' + l[2]}</small></div>`;
const WLV = {
  A0: '#4fae68',
  A1: '#2f9ea8',
  A2: '#4f86e0',
  B1: '#6a5fd1',
  B2: '#9b59c6',
  C1: '#d9433f',
  C2: '#d99a1e'
};
const levelLulus = (l, v) => S.act.some((x) => x.k === 'exam' && x.l === l && x.lv === v && x.ok);
const perisai = (l, v) => {
  const ok = levelLulus(l, v);
  return `<div class="medali"><svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">${isiPerisai(l, v, ok)}</svg><b>${v} ${LANG[l][0]}</b><small>${ok ? 'Lulus ujian' : 'Belum ujian'}</small></div>`;
};
const rakLevel = () =>
  Object.keys(LANG)
    .sort((a, b) => (b === S.lang) - (a === S.lang))
    .map(
      (l) =>
        `<details ${l === S.lang ? 'open' : ''}><summary>Level ${LANG[l][0]}</summary><div class="rak">${[
          ...new Set(RULES.filter((r) => r[0].startsWith(l)).map((r) => r[1]))
        ]
          .sort()
          .map((v) => perisai(l, v))
          .join('')}</div></details>`
    )
    .join('');
const batangMaju = (v, maks, label) =>
  `<div class="maju" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="${maks}" aria-valuenow="${Math.min(v, maks)}"><i style="width:${Math.min(100, (v / maks) * 100)}%"></i></div>`;
const minggu = () =>
  `<div class="minggu">${[...Array(7)]
    .map((_, i) => {
      const t = Date.now() - (6 - i) * 864e5,
        on = hitungHari(t);
      return `<div><small>${new Date(t).toLocaleDateString('id', { weekday: 'short' })}</small><span class="${on ? 'on' : ''}${i === 6 ? ' kini' : ''}">${on ? api(22, 1) : ''}</span></div>`;
    })
    .join('')}</div>`;
function atas() {
  return `<div class="atas"><span title="Streak">${pohon(tahap(), 'width="34" height="32"')}<b style="color:${menyala() ? '#8fe39a' : '#8a90a8'}">${streak()}</b></span><span title="Jawaban benar"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="11" r="7" fill="#d9433f"/><path d="M10 5q0-3 3-4" stroke="#6fbf73" stroke-width="2" fill="none"/></svg><b>${benar()}</b></span><span title="Target harian">Hari ini <b>${Math.min(hitungHari(Date.now()), TARGET)}/${TARGET}</b></span></div>`;
}

V.home = () => {
  const n = tahap(),
    h = hariAktif(),
    r = tujuan(),
    s = TAHAP[n + 1],
    baru = !S.log.some((x) => x.r.startsWith(S.lang)),
    ini = hitungHari(Date.now());
  const jalur = rules().filter((x) => x[1] === r[1]),
    at = jalur.indexOf(r),
    dekat = jalur.slice(Math.max(0, at - 1), Math.max(0, at - 1) + 4);
  return `<div class="hero">${pohon(n, 'width="240" height="228"')}<h1>${baru ? 'Tanam benih pertamamu' : TAHAP[n][1]}</h1>${s ? batangMaju(h - TAHAP[n][0], s[0] - TAHAP[n][0], 'Menuju fase berikutnya') + `<small>${s[0] - h} hari belajar lagi sampai pohonmu berubah. Jadi apa, ya?</small>` : '<small>Pohonmu sudah kokoh. Rawat terus.</small>'}<button class="utama" onclick="M=null;go('mix')">${baru ? 'Mulai dari nol' : ini ? 'Lanjut latihan' : 'Nyalakan streak hari ini'}</button></div>
<div class="box"><b>Target harian</b> ${ini >= TARGET ? 'tercapai' : `kurang ${TARGET - ini} jawaban`}${batangMaju(ini, TARGET, 'Target harian')}${minggu()}</div>
<div class="box"><b>Jalur ${r[1]}</b><small> ${jalur.filter((x) => stat(x[0]) !== 'Belum dipelajari').length} dari ${jalur.length} sudah dimulai</small>${dekat.map((x) => `<button class="simpul ${x === r ? 'kini' : stat(x[0]) !== 'Belum dipelajari' ? 'sudah' : ''}" onclick="go('lesson','${x[0]}')"><i></i><span>${x[2]}<br><small>${x === r ? 'Sedang dipelajari' : open(x) ? stat(x[0]) : 'Terkunci'}</small></span></button>`).join('')}</div>`;
};

function kartuProfil() {
  const n = tahap(),
    on = menyala(),
    L = lencana(),
    raih = L.filter((x) => x[1] >= x[2]),
    akurasi = S.log.length ? Math.round((S.log.filter((x) => x.ok).length / S.log.length) * 100) : 0;
  const T = (x, y, z, t, f = '#fff', extra = '') =>
    `<text x="${x}" y="${y}" font-size="${z}" font-weight="900" fill="${f}" text-anchor="middle" ${extra}>${t}</text>`;
  const bintang = [
    [30, 40],
    [62, 120],
    [318, 60],
    [334, 170],
    [24, 230],
    [300, 250],
    [96, 30],
    [262, 26],
    [44, 300],
    [322, 318]
  ]
    .map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${i % 3 ? 1.5 : 2.5}" fill="#fff" opacity=".7"/>`)
    .join('');
  const stat3 = [
    [hariAktif(), 'hari belajar'],
    [benar(), 'jawaban benar'],
    [akurasi + '%', 'akurasi']
  ]
    .map(
      (x, i) =>
        `<rect x="${20 + i * 109}" y="466" width="102" height="68" rx="16" fill="#fff" opacity=".1"/>` +
        T(71 + i * 109, 501, 26, x[0]) +
        T(71 + i * 109, 521, 11, x[1], '#cfe8d8')
    )
    .join('');
  const lv = Object.keys(LANG).flatMap((l) =>
      Object.keys(WLV)
        .filter((v) => levelLulus(l, v))
        .map((v) => l.toUpperCase() + ' ' + v)
    ),
    pilih = [...raih, ...L.filter((x) => x[1] < x[2])].slice(0, 8),
    med =
      pilih
        .map(
          (l, i) => `<g transform="translate(${22 + i * 40} 552) scale(.56)">${lambang(l, L.indexOf(l))}</g>`
        )
        .join('') + (lv.length ? T(180, 546, 11, 'Lulus level: ' + lv.join(', '), '#ffe27a') : '');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="640" viewBox="0 0 360 640" font-family="Trebuchet MS,sans-serif" style="max-width:100%;height:auto"><defs><linearGradient id="langit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14213d"/><stop offset=".55" stop-color="#1f5c5a"/><stop offset="1" stop-color="#12261f"/></linearGradient><radialGradient id="sinar"><stop offset="0" stop-color="#fff6c2" stop-opacity=".55"/><stop offset="1" stop-color="#fff6c2" stop-opacity="0"/></radialGradient></defs><rect width="360" height="640" rx="28" fill="url(#langit)"/>${bintang}${T(180, 46, 26, esc(S.name || 'Pelajar Fluenta'))}${T(180, 68, 13, 'sedang menumbuhkan bahasa ' + LANG[S.lang][0], '#bfe6cf')}<circle cx="180" cy="208" r="150" fill="url(#sinar)"/>${pohon(n, 'x="45" y="84" width="270" height="256"')}<rect x="106" y="338" width="148" height="28" rx="14" fill="#8fe39a"/>${T(180, 357, 14, TAHAP[n][1], '#10261a')}${T(180, 426, 62, streak(), on ? '#ffe27a' : '#aab0c8')}${T(180, 450, 14, 'hari beruntun')}${stat3}${med}${T(180, 608, 12, raih.length + ' dari ' + L.length + ' lencana', '#cfe8d8')}${T(180, 628, 12, 'Bisakah pohonmu menyusul? Fluenta', '#8fe39a')}</svg>`;
}
function gambarKartu() {
  return new Promise((ok, no) => {
    const u = URL.createObjectURL(new Blob([kartuProfil()], { type: 'image/svg+xml' })),
      im = new Image();
    im.onload = () => {
      const c = document.createElement('canvas');
      c.width = 1080;
      c.height = 1920;
      c.getContext('2d').drawImage(im, 0, 0, 1080, 1920);
      URL.revokeObjectURL(u);
      c.toBlob(ok, 'image/png');
    };
    im.onerror = no;
    im.src = u;
  });
}
async function simpanGambar() {
  const u = URL.createObjectURL(await gambarKartu()),
    a = document.createElement('a');
  a.href = u;
  a.download = 'fluenta-profil.png';
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 1e3);
}
async function bagikan() {
  const f = new File([await gambarKartu()], 'fluenta-profil.png', { type: 'image/png' });
  if (navigator.canShare?.({ files: [f] })) {
    try {
      await navigator.share({ files: [f], text: 'Pohon belajarku di Fluenta' });
    } catch (e) {
      if (e.name !== 'AbortError') simpanGambar();
    }
  } else simpanGambar();
}
V.profil = () => {
  const salah = rules()
    .map((r) => [r, S.log.filter((x) => x.r === r[0] && !x.ok).length])
    .filter((x) => x[1] && stat(x[0][0]) !== 'Dikuasai')
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);
  const skill = [
    ['Membaca', 'read'],
    ['Menyimak', 'listen'],
    ['Bicara', 'speak'],
    ['Percakapan', 'talk'],
    ['Menyusun kalimat', 'build'],
    ['Latihan campur', 'mix'],
    ['Ujian lulus', 'exam']
  ];
  return `<h1>Profil</h1><div class="row"><input value="${esc(S.name || '')}" maxlength="24" placeholder="Tulis namamu" aria-label="Nama" onchange="S.name=this.value.trim();save();render()"></div><div style="text-align:center">${kartuProfil()}</div><div class="row"><button class="utama" onclick="bagikan()">Bagikan</button><button onclick="simpanGambar()">Simpan gambar</button></div>${(() => {
    const L = lencana(),
      n = tahap(),
      w = [...Array(7)].map((_, i) => {
        const t = Date.now() - (6 - i) * 864e5;
        return [new Date(t).toLocaleDateString('id', { weekday: 'short' }), hitungHari(t)];
      });
    return `<div class="box"><b>Perjalanan pohon</b><div class="fase">${TAHAP.map((t, i) => (i > n ? `<div class="rahasia"><span>?</span><small>Rahasia</small></div>` : `<div class="${i === n ? 'kini' : ''}">${pohon(i, 'width="70" height="66"')}<small>${t[1]}</small></div>`)).join('')}</div></div><div class="box"><b>Latihan 7 hari terakhir</b><br><small>Rekor streak ${rekor()} hari</small>${bars(w)}</div><div class="box"><b>Lencana</b> <small>${L.filter((x) => x[1] >= x[2]).length} dari ${L.length}</small><div class="rak">${L.map(medali).join('')}</div></div><div class="box"><b>Lencana level</b><br><small>Lulus ujian level (minimal 80%) untuk membukanya</small>${rakLevel()}</div>`;
  })()}${salah.length ? '<h3>Perlu diulang</h3>' + salah.map((x) => `<button class="item" onclick="go('lesson','${x[0][0]}')">${x[0][2]}<br><small>${x[1]} kali salah</small></button>`).join('') : ''}<details class="box"><summary>Rincian kemampuan</summary><table>${skill.map((x) => `<tr><td>${x[0]}</td><td>${S.act.filter((a) => a.l === S.lang && a.k === x[1] && a.ok).length} berhasil</td></tr>`).join('')}${rules()
    .filter((r) => stat(r[0]) !== 'Belum dipelajari')
    .map((r) => `<tr><td>${r[1]} ${r[2]}</td><td>${stat(r[0])}</td></tr>`)
    .join('')}</table></details>`;
};

IKON.mix = '<path d="M4 7h4l8 10h4M4 17h4l8-10h4"/>';
IKON.profil = IKON.tutor;
MENU[0][1].splice(1, 0, ['mix', 'Latihan campur']);
MENU[1][0] = 'Latihan terpisah';
MENU[2][1] = [
  ['profil', 'Profil'],
  ['test', 'Tes penempatan'],
  ['exam', 'Ujian']
];

const nilaiKartu = grade;
grade = (k, g) => {
  S.act.push({ k: 'mix', l: S.lang, ok: g > 1, t: Date.now() });
  nilaiKartu(k, g);
};

// kata dari pelajaran otomatis menjadi kartu review, pertama jatuh tempo besok
const kartuLama = card;
card = (k) => {
  const [t, l, id, j] = k.split(':');
  if (t !== 'k') return kartuLama(k);
  const w = RULES.find((r) => r[0] === id)?.[12]?.w[j];
  return w && { l, f: w[0], b: w[1] };
};
function paham() {
  const k = M.q[M.i].k;
  if (!S.cards[k]) {
    addCard(k).due = Date.now() + 864e5;
    save();
  }
  maju();
}
// ujian bertingkat
const levelAda = () => [...new Set(rules().map((r) => r[1]))].sort();
const terbuka = (v) => {
  const a = levelAda(),
    i = a.indexOf(v);
  return i < 1 || levelLulus(S.lang, a[i - 1]) || levelLulus(S.lang, v);
};
const mulaiLama = startExam;
startExam = (v) => {
  if (terbuka(v)) mulaiLama(v);
};

// tes penempatan ditawarkan sekali per bahasa
V.tawar = () =>
  `<h1>Pernah belajar bahasa ${LANG[S.lang][0]}?</h1><div style="text-align:center">${pohon(tahap())}</div><button class="utama" onclick="go('home')">Belum, mulai dari nol</button><div class="row"><button onclick="P=null;go('test')">Sudah, ikut tes penempatan</button></div>`;

MENU[2][1] = MENU[2][1].filter((x) => x[0] !== 'test');

// jatah ujian harian per bahasa, terpakai saat ujian dimulai
const JATAH = 3;
const sisaUjian = () => JATAH - (S.ujian?.d === day(Date.now()) ? S.ujian.n[S.lang] || 0 : 0);
const mulaiBerjatah = startExam;
startExam = (v) => {
  if (!terbuka(v) || sisaUjian() < 1) return;
  if (S.ujian?.d !== day(Date.now())) S.ujian = { d: day(Date.now()), n: {} };
  S.ujian.n[S.lang] = (S.ujian.n[S.lang] || 0) + 1;
  save();
  mulaiBerjatah(v);
};

function pesta() {
  const w = ['#ff5d73', '#ffd23f', '#3ddc97', '#4cc9f0', '#b388ff', '#ff9f1c'];
  return `<div class="konfeti" aria-hidden="true">${[...Array(60)].map((_, i) => `<i style="left:${(i * 37) % 100}%;background:${w[i % 6]};animation-delay:${(i % 12) * 0.12}s;animation-duration:${2.2 + (i % 5) * 0.35}s"></i>`).join('')}</div>`;
}
