const svg = (d, s = 64) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
// Gambar dipilih lewat arti Indonesia, jadi berlaku untuk semua bahasa
const WARNA = {
  merah: '#e0524f',
  biru: '#4f86e0',
  hijau: '#4fae68',
  kuning: '#f0cf45',
  hitam: '#000',
  putih: '#fff'
};
const ANGKA = 'satu,dua,tiga,empat,lima,enam,tujuh,delapan,sembilan,sepuluh'.split(',');
const BENDA = {
  rumah: '<path d="M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6"/>',
  pintu: '<path d="M6 21V3h12v18M3 21h18"/><circle cx="14.5" cy="12" r="1"/>',
  buku: '<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zm0 0v14"/>',
  pena: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>',
  meja: '<path d="M2 8h20M5 8v12M19 8v12"/>',
  kursi: '<path d="M7 3v18M7 13h11v8M7 3h2"/>',
  kapal: '<path d="M3 15h18l-3 5H6zM12 3v12M12 4l6 8h-6"/>',
  kucing: '<path d="M5 10V3l4 4h6l4-4v7a7 7 0 1 1-14 0zM9 12h0M15 12h0M10 16h4"/>',
  gajah: '<path d="M5 19v-7a7 6 0 0 1 14 0v3c0 3 3 3 3 1M9 19v-4h6v4M15 10h0"/>',
  cahaya:
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  'papan tulis': '<path d="M3 4h18v12H3zM12 16v5M8 21h8M7 9h6"/>',
  domba:
    '<path d="M7 16a4 4 0 0 1-1-8 4 4 0 0 1 6-3 4 4 0 0 1 6 3 4 4 0 0 1-1 8zM8 16v4M15 16v4"/><circle cx="19" cy="12" r="2.5"/>',
  kue: '<path d="M4 20v-8h16v8zM4 15c3 3 5-3 8 0s5-1 8 0M12 12V7M12 4h0"/>'
};
const kunci = (a) => a.replace(/^sebuah /, '').replace(/ \(.*\)$/, '');
function gambar(a, s) {
  const k = kunci(a),
    n = ANGKA.indexOf(k) + 1;
  if (WARNA[k]) return svg(`<circle cx="12" cy="12" r="10" fill="${WARNA[k]}"/>`, s);
  if (n)
    return svg(
      Array.from(
        { length: n },
        (_, i) =>
          `<circle cx="${3 + (i % 4) * 6}" cy="${6 + Math.floor(i / 4) * 6}" r="2" fill="currentColor"/>`
      ).join(''),
      s
    );
  return BENDA[k] ? svg(BENDA[k], s) : '';
}
const jenis = (a) => (WARNA[kunci(a)] ? WARNA : ANGKA.includes(kunci(a)) ? ANGKA : BENDA);
for (const r of RULES.filter((x) => x[12])) {
  r[12].w
    .filter((x) => gambar(x[1]))
    .slice(0, 3)
    .forEach(([k, a], i) => {
      const g = jenis(a),
        semua = g === ANGKA ? ANGKA : Object.keys(g),
        n = semua.indexOf(kunci(a));
      r[8].push([
        `Pilih gambar untuk “${k}”.`,
        kunci(a),
        [1, 2].map((j) => semua[(n + j + i) % semua.length]).join(';'),
        k + ' = ' + a,
        '',
        1
      ]);
    });
}

const IKON = {
  home: '<path d="M3 11l9-8 9 8M5 10v11h14V10"/>',
  path: '<path d="M5 19c8 0 0-14 14-14"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="5" r="2"/>',
  grammar: BENDA.buku,
  vocab: '<path d="M4 5h16M4 12h16M4 19h10"/>',
  build: '<path d="M3 3h8v8H3zM13 13h8v8h-8zM13 3h8v8h-8z"/>',
  read: BENDA.buku,
  listen: '<path d="M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H4zM17 14h3v6h-3z"/>',
  speak: '<path d="M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3"/>',
  play: '<path d="M4 4h16v12H9l-5 4z"/>',
  srs: '<path d="M20 12a8 8 0 1 1-3-6M17 2v5h-5"/>',
  tasrif: BENDA.pena,
  test: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>',
  exam: '<path d="M5 3h14v18H5zM9 12l2 2 4-5"/>',
  tutor: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  pass: '<circle cx="12" cy="9" r="6"/><path d="M9 14l-1 7 4-2 4 2-1-7"/>',
  set: '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
  pick: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c4 5 4 13 0 18M12 3c-4 5-4 13 0 18"/>'
};
const MENU = [
  [
    'Belajar',
    [
      ['home', 'Beranda'],
      ['path', 'Kurikulum'],
      ['grammar', 'Tata bahasa'],
      ['vocab', 'Kosakata']
    ]
  ],
  [
    'Latihan',
    [
      ['build', 'Susun kalimat'],
      ['read', 'Baca'],
      ['listen', 'Dengar'],
      ['speak', 'Bicara'],
      ['play', 'Percakapan'],
      ['srs', 'Review'],
      ['tasrif', 'Lab Arab']
    ]
  ],
  [
    'Kemajuan',
    [
      ['test', 'Tes penempatan'],
      ['exam', 'Ujian'],
      ['tutor', 'Tutor'],
      ['pass', 'Paspor']
    ]
  ]
];
const tombol = ([v, t]) =>
  `<button class="${view === v ? 'on' : ''}" onclick="go('${v}')">${svg(IKON[v], 18)}${t}</button>`;
