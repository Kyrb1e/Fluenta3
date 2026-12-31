// v126 (roadmap v109 tahap 1): Personal Trainer. Rencana harian, saran beralasan, dan perkiraan progres.
// S.rencana[bahasa] = {menit, hari, harian:{tgl, menit, tugas:[[jenis,id]]}}. Field baru, data lama tetap sah.
const HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const TERAMPIL = {
  read: ['membaca', "go('read')"],
  listen: ['menyimak', "go('listen')"],
  speak: ['bicara', "go('speak')"],
  write: ['menulis', "lab.tab='tulis';go('lab')"]
};

const rencana = () => ((S.rencana ||= {})[S.lang] ||= { menit: 20, hari: [1, 2, 3, 4, 5] });
const hariIni = (a) => a.filter((x) => day(x.t) === day(Date.now()));
function susunTugas(menit) {
  const t = [];
  let sisa = menit;
  const tambah = (j, id, m) => {
    if (!t.length || m <= sisa) {
      t.push([j, id]);
      sisa -= m;
    }
  };
  const n = due().length;
  if (n) tambah('ulang', '', Math.min(10, Math.ceil(n / 2)));
  const lemah = rules()
    .map((r) => ({ r, b: bukti(r[0]) }))
    .filter((x) => x.b && x.b.skor < 60)
    .sort((a, b) => a.b.skor - b.b.skor)[0];
  if (lemah) tambah('lemah', lemah.r[0], 8);
  const baru = rules().find((r) => open(r) && stat(r[0]) === 'Belum dipelajari');
  if (baru) tambah('baru', baru[0], 10);
  const kini = Date.now(),
    jml = (k) => S.act.filter((x) => x.l === S.lang && x.k === k && kini - x.t < 7 * 864e5).length;
  tambah('terampil', Object.keys(TERAMPIL).sort((a, b) => jml(a) - jml(b))[0], 5);
  return t;
}
function tugasHariIni() {
  const p = rencana();
  if (p.harian?.tgl !== day(Date.now()) || p.harian.menit !== p.menit) {
    p.harian = { tgl: day(Date.now()), menit: p.menit, tugas: susunTugas(p.menit) };
    save();
  }
  return p.harian.tugas;
}
function butir([j, id]) {
  if (j === 'ulang') {
    const n = due().length;
    return {
      judul: 'Review kartu',
      alasan: n ? n + ' kartu jatuh tempo.' : 'Tidak ada kartu jatuh tempo.',
      aksi: "go('srs')",
      beres: !n
    };
  }
  if (j === 'terampil')
    return {
      judul: 'Latihan ' + TERAMPIL[id][0],
      alasan: 'Paling jarang dilatih dalam 7 hari terakhir saat rencana dibuat.',
      aksi: TERAMPIL[id][1],
      beres: hariIni(S.act).some((x) => x.l === S.lang && x.k === id)
    };
  const r = RULES.find((x) => x[0] === id);
  return (
    r && {
      judul: (j === 'lemah' ? 'Perkuat: ' : 'Unit baru: ') + tx(r[2]) + ' (' + r[1] + ')',
      alasan: j === 'lemah' ? 'Skor bukti unit ini di bawah 60.' : 'Unit berikutnya yang sudah terbuka.',
      aksi: `go('lesson','${id}')`,
      beres: hariIni(S.log).filter((x) => x.r === id).length >= 4
    }
  );
}
// Perkiraan hanya ditampilkan bila datanya cukup: riwayat 14 hari dan 3 unit baru dalam 28 hari.
function perkiraan() {
  const a = S.log.filter((x) => x.r.startsWith(S.lang));
  const unit = rules().find((r) => stat(r[0]) !== 'Dikuasai' && stat(r[0]) !== 'Berlatih');
  if (!unit) return 'Semua unit sudah pernah dilatih dengan baik.';
  const lv = unit[1],
    sisa = rules().filter((r) => r[1] === lv && !['Berlatih', 'Dikuasai'].includes(stat(r[0]))).length,
    kini = Date.now(),
    awal = {};
  for (const x of a) awal[x.r] = Math.min(awal[x.r] ?? x.t, x.t);
  const umur = a.length ? (kini - Math.min(...Object.values(awal))) / 864e5 : 0,
    baru = Object.keys(awal).filter(
      (id) => kini - awal[id] < 28 * 864e5 && ['Berlatih', 'Dikuasai'].includes(stat(id))
    ).length;
  const teks = `Level ${lv}: ${sisa} unit belum mencapai status Berlatih.`;
  if (umur < 14 || baru < 3)
    return teks + ' Data belum cukup untuk memperkirakan waktu (perlu riwayat 14 hari dan 3 unit baru).';
  const minggu = Math.ceil(sisa / (baru / (Math.min(28, umur) / 7)));
  return `${teks} Dengan laju belakangan ini, kira-kira ${minggu} minggu lagi. Ini perkiraan kasar.`;
}
function aturRencana(k, v) {
  const p = rencana();
  if (k === 'menit') p.menit = v;
  else p.hari = p.hari.includes(v) ? p.hari.filter((h) => h !== v) : [...p.hari, v];
  save();
  render();
}
IKON.rencana = '<path d="M5 6h14v14H5zM5 10h14M9 3v5M15 3v5M9 15l2 2 4-4"/>';
MENU[2][1].push(['rencana', 'Rencana belajar']);
KELOMPOK.find((k) => k[0] === 'maju')[2].unshift('rencana');
V.rencana = () => {
  const p = rencana(),
    libur = !p.hari.includes(new Date().getDay()),
    tugas = tugasHariIni().map(butir).filter(Boolean);
  const senin = new Date();
  senin.setHours(0, 0, 0, 0);
  senin.setDate(senin.getDate() - ((senin.getDay() + 6) % 7));
  const aktif = new Set(
    [...S.log.filter((x) => x.r.startsWith(S.lang)), ...S.act.filter((x) => x.l === S.lang)]
      .filter((x) => x.t >= senin)
      .map((x) => day(x.t))
  ).size;
  return (
    `<h1>Rencana belajar</h1><div class="box"><b>Waktu per hari</b><div class="row">${[10, 20, 30].map((m) => `<button class="${p.menit === m ? 'on' : ''}" aria-pressed="${p.menit === m}" onclick="aturRencana('menit',${m})">${m} menit</button>`).join('')}</div><b>Hari belajar</b><div class="row">${[1, 2, 3, 4, 5, 6, 0].map((h) => `<button class="${p.hari.includes(h) ? 'on' : ''}" aria-pressed="${p.hari.includes(h)}" onclick="aturRencana('hari',${h})">${HARI[h]}</button>`).join('')}</div><small>Minggu ini aktif ${aktif} hari dari target ${p.hari.length}.</small></div>` +
    `<h2>Hari ini</h2>${libur ? '<p><small>Hari ini di luar jadwal. Kerjakan bila mau.</small></p>' : ''}` +
    tugas
      .map(
        (b) =>
          `<div class="box"><b>${b.judul}</b><br><small>${b.alasan}</small><div class="row">${b.beres ? '<span>Selesai</span>' : `<button onclick="${b.aksi}">Mulai</button>`}</div></div>`
      )
      .join('') +
    `<h2>Perkiraan progres</h2><p>${perkiraan()}</p>`
  );
};
