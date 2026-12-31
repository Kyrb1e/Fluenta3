// v124 (roadmap v107 tahap 3): Grammar Graph 2.0 (peta konsep) dan Placement multidimensi.
// Gugus dibentuk dari judul materi, hubungan antar-gugus ditulis manual. Keduanya perlu ditinjau ahli.
const GUGUS = {
  en: [
    ['Waktu verba', /present|past|masa|lampau|dulu|kelak|kata kerja be|sedang|berlangsung/i, [1]],
    ['Pengandaian dan modal', /conditional|modal|subjunctive|pengandaian|dugaan|harapan|hedging/i, [0]],
    ['Nomina dan penentu', /artikel|jamak|kepemilikan|this|terhitung|jumlah|pembendaan/i, [3]],
    [
      'Struktur kalimat',
      /inversi|cleft|passive|reported|gerund|relative|substitusi|pelesapan|partisip|penghubung|tanya|menyuruh/i,
      [0, 2]
    ]
  ],
  de: [
    ['Kasus dan artikel', /\bartikel|akkusativ|dativ|genitiv|wechsel|deklinasi|preposisi|kata ganti/i, [2]],
    [
      'Verba dan waktu',
      /verba|perfekt|lampau|waktu kini|masa depan|kelak|modalverb|perintah|infinitif/i,
      [2, 3]
    ],
    ['Urutan kata dan klausa', /v2|nebensatz|klausa|relativsatz|konektor|tanya/i, [0, 1]],
    ['Pasif dan konjungtif', /pas+iv|pasif|konjunktiv|pengandaian|nominal|partizip|funktions/i, [1]]
  ],
  ar: [
    ['Jumlah dan marfu’', /jumlah|kana|inna|na’ibul|zhanna|hampir|jenis/i, [1, 2, 3]],
    ['Manshubat', /^hal$|tamyiz|istitsna|munada|objek|keterangan (sebab|penyerta|waktu)/i, [0]],
    ['Majrur dan tawabi’', /idhafah|huruf jar|na’at|athaf|taukid|pengganti/i, [0]],
    ['Sharaf dan verba', /isim fa|isim maf|masdar|verba|sharaf|nawashib|lima|nama|perintah/i, [0]],
    ['Balaghah', /balaghah|majaz|makna|tuturan|pembatasan|bunyi|pertentangan|rima|sindiran/i, []]
  ]
};
const statusUnit = (b) => (!b ? 'Belum dicoba' : b.skor < 50 ? 'Lemah' : b.skor < 80 ? 'Berlatih' : 'Kuat'),
  WARNA_PETA = { Lemah: '#e08a8a', Berlatih: '#e0c37a', Kuat: '#8fcf9a', 'Belum dicoba': '#454b66' };
V.peta = () => {
  const g = GUGUS[S.lang].map(([n, re, kait]) => {
    const u = rules()
        .filter((r) => re.test(r[2]))
        .map((r) => ({ r, b: bukti(r[0]) })),
      c = u.filter((x) => x.b);
    return { n, u, kait, rata: c.length ? c.reduce((s, x) => s + x.b.skor, 0) / c.length : null };
  });
  return (
    '<h1>Peta konsep</h1><p><small>Pengelompokan otomatis dari judul materi. Ketuk unit untuk membukanya.</small></p>' +
    g
      .map(
        (x) =>
          `<div class="box"><b>${x.n}</b><br><small>${x.rata === null ? 'Belum ada bukti.' : 'Rata-rata skor bukti ' + Math.round(x.rata) + '.'}${x.kait.length ? ' Terkait: ' + x.kait.map((i) => g[i].n).join(', ') + '.' : ''}${x.rata !== null && x.rata < 60 && x.kait.length ? ' Gugus ini lemah, periksa juga gugus terkait.' : ''}</small><div class="row">${x.u.map(({ r, b }) => `<button style="border-color:${WARNA_PETA[statusUnit(b)]}" onclick="go('lesson','${r[0]}')">${r[1]} ${tx(r[2])}<br><small>${statusUnit(b)}</small></button>`).join('')}</div></div>`
      )
      .join('')
  );
};
// Placement: tiap aspek naik level sendiri. Lulus level bila benar 2 dari 3.
const LV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
  ASPEK = { tata: 'Tata bahasa', kata: 'Kosakata', baca: 'Membaca', simak: 'Menyimak' };
let TP = null;
function soalTempat(a, lv) {
  const rs = rules().filter((r) => r[1] === lv && r[12]);
  if (a === 'tata')
    return kocok(rs.flatMap((r) => r[8].filter((q) => q[2])))
      .slice(0, 3)
      .map((q) => pilih(q[0], q[1].split('|')[0], q[2].split(';'), { s: q[4] }));
  const bank = rs.flatMap((r) => (a === 'kata' ? r[12].w : KAL7[r[0]] || r[12].dialog)),
    arti = bank.map((x) => x[1]);
  return kocok(bank)
    .slice(0, 3)
    .map((x) =>
      pilih(
        a === 'kata' ? `Apa arti “${x[0]}”?` : a === 'baca' ? x[0] : 'Dengarkan, lalu pilih artinya.',
        x[1],
        arti,
        a === 'simak' ? { s: x[0] } : {}
      )
    );
}
function mulaiTempat() {
  const aktif = Object.keys(ASPEK).filter((a) => a !== 'simak' || window.speechSynthesis);
  TP = { l: S.lang, i: 0, aktif, hasil: {}, benar: {}, q: [] };
  levelTempat();
}
function levelTempat() {
  TP.benar = {};
  TP.q = TP.aktif.flatMap((a) => soalTempat(a, LV[TP.i]).map((q) => ({ ...q, asp: a })));
  lanjutTempat();
}
function lanjutTempat() {
  if (!TP.q.length) {
    TP.aktif = TP.aktif.filter((a) => {
      const lulus = (TP.benar[a] || 0) >= 2;
      if (lulus) TP.hasil[a] = LV[TP.i];
      return lulus;
    });
    if (TP.aktif.length && ++TP.i < LV.length) return levelTempat();
    TP.selesai = true;
    try {
      localStorage.setItem('fluenta-tempat-' + TP.l, JSON.stringify(TP.hasil));
    } catch (e) {}
  }
  render();
  const q = TP.q[0];
  if (q?.s) say(q.s);
}
function jawabTempat(i) {
  const q = TP.q.shift();
  if (q.o[i] === q.a) TP.benar[q.asp] = (TP.benar[q.asp] || 0) + 1;
  lanjutTempat();
}
const hasilTempat = (h) =>
  `<div class="box">${Object.entries(ASPEK)
    .map(([k, n]) => `${n}: <b>${h[k] || 'belum lulus A1'}</b>`)
    .join('<br>')}</div>`;
V.tempat = () => {
  if (TP && TP.l !== S.lang) TP = null;
  if (!TP) {
    let h;
    try {
      h = JSON.parse(localStorage.getItem('fluenta-tempat-' + S.lang));
    } catch (e) {}
    return (
      '<h1>Tes penempatan</h1><p>Empat aspek diukur terpisah: tata bahasa, kosakata, membaca, dan menyimak. Menulis dan bicara belum diukur.</p>' +
      (h ? '<h2>Hasil terakhir</h2>' + hasilTempat(h) : '') +
      '<button onclick="mulaiTempat()">Mulai tes</button>'
    );
  }
  if (TP.selesai)
    return (
      '<h1>Hasil penempatan</h1>' +
      hasilTempat(TP.hasil) +
      '<p><small>Perkiraan latihan dari sedikit soal, bukan sertifikat level. Level terkunci tidak dibuka otomatis.</small></p><button onclick="TP=null;go(\'path\')">Buka kurikulum</button>'
    );
  const q = TP.q[0];
  return `<h1>Tes ${LV[TP.i]}</h1><p><small>${ASPEK[q.asp]}</small></p><div class="box">${tx(q.t)}${q.s ? '<div class="row"><button onclick="say(TP.q[0].s)">Putar lagi</button></div>' : ''}</div><div class="row">${q.o.map((o, i) => `<button onclick="jawabTempat(${i})">${tx(o)}</button>`).join('')}<button onclick="jawabTempat(-1)">Tidak tahu</button></div>`;
};
IKON.peta =
  '<circle cx="6" cy="6" r="3"/><circle cx="18" cy="9" r="3"/><circle cx="9" cy="18" r="3"/><path d="M9 7l6 1M7 9l1 6M16 12l-5 4"/>';
IKON.tempat = '<path d="M12 3v18M5 4h13l-3 4 3 4H5"/>';
MENU[2][1].push(['peta', 'Peta konsep'], ['tempat', 'Tes penempatan']);
KELOMPOK.find((k) => k[0] === 'maju')[2].splice(2, 0, 'peta', 'tempat');
