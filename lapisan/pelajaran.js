// Semua lapisan V.lesson, berurutan dari dalam ke luar. Urutannya memengaruhi hasil.

// dari app.js
const oldLesson = V.lesson;
V.lesson = () => oldLesson() + dalil(cur);

// dari app.js
const prevLesson = V.lesson;
V.lesson = () => {
  let h = prevLesson();
  if (!cur[9] || !open(cur)) return h;
  return h.replace(
    '<p><b>Kesalahan umum:</b>',
    () =>
      `<div class="box"><b>Pola</b><br>${tx(cur[9])}<hr><b>Contoh lain</b><br>${tx(cur[10][0])}<br><small>${cur[10][1]}</small></div><p><b>Kesalahan umum:</b>`
  );
};

// dari content/dalam.js
const lessonA = V.lesson;
V.lesson = () => {
  let h = lessonA();
  const d = cur[12];
  if (!d || !open(cur)) return h;
  const i = RULES.indexOf(cur),
    q = cur[8][qi];
  const btn = (j, k) => `<button onclick="say(RULES[${i}][12].${k}[${j}][0])">Dengar</button>`;
  const isi = `<div class="box"><b>Tujuan</b><br>Mengenali, mengucapkan, dan menulis ${d.w.length} kata, lalu memakainya dalam percakapan singkat.</div><h3>1. Kosakata</h3><div class="scroll"><table>${d.w.map((x, j) => `<tr><td>${tx(x[0])}</td><td>${x[1]}</td><td>${btn(j, 'w')}</td></tr>`).join('')}</table></div><h3>2. Dialog</h3>${d.dialog.map((x, j) => `<div class="box">${tx(x[0])}<br><small>${x[1]}</small><br>${btn(j, 'dialog')}</div>`).join('')}<div class="box"><b>Tips</b><br>${tx(d.tip)}</div>`;
  h = h.replace('<p><b>Kesalahan umum:</b>', () => isi + '<p><b>Kesalahan umum:</b>');
  if (q && q[4])
    h = h.replace(
      '<div id="fb">',
      `<div class="row"><button onclick="say(cur[8][qi][4])">Putar suara</button></div><div id="fb">`
    );
  return h;
};

// dari content/gambar.js
const lessonB = V.lesson;
V.lesson = () => {
  let h = lessonB();
  const q = cur[8][qi];
  if (q && q[5])
    [q[1], ...q[2].split(';')].forEach(
      (x) => (h = h.replace(`>${tx(x)}</button>`, () => ` aria-label="Pilihan gambar">${gambar(x)}</button>`))
    );
  return h.replace(/<td>([^<]*)<\/td><td><button/g, (m, a) => `<td>${gambar(a, 32)} ${a}</td><td><button`);
};

// dari content/semangat.js
const pelajaranCatatan = V.lesson;
V.lesson = () =>
  pelajaranCatatan() +
  `<div class="box"><b>Catatanku</b>${kotak(cur[0], 'Catatan pelajaran', 'Tulis dengan bahasamu sendiri. Tersimpan otomatis.')}</div>`;

// dari content/a0en.js
const lessonDalam = V.lesson;
V.lesson = () => {
  const h = lessonDalam(),
    t = DALAM_A0[cur[0]];
  return t && open(cur)
    ? h.replace(
        '<h3>1. Kosakata</h3>',
        (m) =>
          `<div class="box"><b>Penjelasan lengkap</b><ul>${t.map((x) => `<li>${tx(x)}</li>`).join('')}</ul></div>` +
          m
      )
    : h;
};

// dari content/sesi.js
const lessonSesi = V.lesson;
V.lesson = () => {
  const r = cur;
  if (!['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(r[1]) || !r[12] || !open(r)) return lessonSesi();
  const nama = namaSesi(r[0]),
    sudah = Math.min(S.sesi?.[r[0]] || 0, nama.length),
    aktif = N && N.id === r[0] ? N : null,
    x = aktif?.q[0];
  const h = `<small>${r[1]} · ${sudah} dari ${nama.length} sesi selesai${x ? ' · ' + nama[aktif.n] : ''}</small><h1>${tx(r[2])}</h1>`;
  if (!aktif)
    return (
      h +
      nama
        .map(
          (s, i) =>
            `<button class="item" ${i > sudah ? 'disabled' : `onclick="mulaiSesi(${i})"`}>${i + 1}. ${s}<br><small>${i < sudah ? 'Selesai' : i > sudah ? 'Terkunci' : 'Mulai'}</small></button>`
        )
        .join('') +
      catatan(r)
    );
  if (!x)
    return (
      h +
      `<div class="box"><b>Sesi ${aktif.n + 1} selesai.</b><br>${aktif.salah} kali salah.</div><button onclick="N=null;render()">Daftar sesi</button>`
    );
  return (
    h +
    `<progress max="${aktif.total}" value="${aktif.selesai}" style="width:100%"></progress>${soalHTML(x)}<div class="kendali keluar"><button onclick="N=null;render()">Keluar dari sesi</button></div>`
  );
};

// dari content/a1.js
const lessonA1 = V.lesson;
V.lesson = () => {
  let h = lessonA1();
  const id = cur[0];
  if (
    !['A1', 'A2', 'B1', 'B2'].includes(cur[1]) ||
    (id.startsWith('ar') && +id.slice(2) >= 66 && DALIL[id]) ||
    !id.startsWith('ar') ||
    !open(cur)
  )
    return h;
  const k = KITAB[DALIL_A1[id]];
  const isi = k
    ? kutip('Jurumiyah', k[2]) + kutip('Mutammimah', k[3]) + kutip('Alfiyah', k[4].join('  •  '))
    : `<p>${id === 'ar8' ? 'Muannats tidak punya bab khusus di Jurumiyah.' : ['Keluarga', 'Rumah', 'Makanan', 'Belanja', 'Waktu', 'Warna', 'Keseharian', 'Arah', 'Perjalanan', 'Kesehatan', 'Cuaca', 'Pekerjaan', 'Pendidikan', 'Cerita', 'Surat', 'Berita', 'Dialog'].includes(cur[11]) ? 'Unit kosakata, tanpa dalil khusus.' : 'Dalil untuk topik ini belum disertakan.'}</p>`;
  return h + `<details class="box"><summary>Dalil</summary>${isi}</details>`;
};

// dari content/pendalaman.js
const lessonDalami = V.lesson;
V.lesson = () => {
  const h = lessonDalami(),
    d = DALAMI[cur[0]];
  if (!d || !open(cur)) return h;
  return h.replace(
    '<p><b>Kesalahan umum:</b>',
    () =>
      `<div class="box"><b>Pendalaman</b>${d[0].map((x) => `<p>${tx(x)}</p>`).join('')}<hr>${d[1].map(([a, b]) => `<p>${tx(a)}<br><small>${b}</small></p>`).join('')}<hr><p>Keliru: <s>${tx(d[2])}</s><br>Tepat: <b>${tx(d[3])}</b></p></div><p><b>Kesalahan umum:</b>`
  );
};
