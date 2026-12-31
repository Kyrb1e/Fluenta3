// 1. variasi: kalimat contoh dan dialog ikut ke Dikte, Bicara, dan Latihan campur
const ASLI = { ...TEXT };
const dipelajari = () => rules().filter((r) => r[1] === 'A0' || S.log.some((x) => x.r === r[0]));
const kalimat = () => {
  const m = new Map();
  [...ASLI[S.lang], ...dipelajari().flatMap((r) => [r[6], r[10], ...(r[12] ? r[12].dialog : [])])].forEach(
    (x) => x && x[0] && m.set(x[0], x)
  );
  return [...m.values()];
};
['listen', 'speak'].forEach((v) => {
  const lama = V[v];
  V[v] = () => {
    const n = TEXT[S.lang].length;
    return lama().replace(
      /<div class="row"><button class="[^"]*" onclick="si=0;.*?<\/div>/,
      `<div class="row"><span>Kalimat ${(si % n) + 1} dari ${n}</span><button onclick="si=(si+1+Math.floor(Math.random()*${n - 1}))%${n};url=null;render()">Kalimat lain</button></div>`
    );
  };
});
const susunLama = susun;
susun = () => {
  const m = susunLama(),
    p = [...VOCAB[S.lang].split('|').map((x) => x.split('=')), ...kalimat()],
    arti = [...new Set(p.map((x) => x[1]))];
  acak(p)
    .slice(0, 2)
    .forEach((x) =>
      m.q.push({
        t: 'dengar',
        w: x[0],
        a: x[1],
        o: acak([x[1], ...acak(arti.filter((a) => a !== x[1])).slice(0, 2)])
      })
    );
  return m;
};
// 2. dialog peran: baris genap lawan bicara, baris ganjil giliranmu
let R = null;
const adaDialog = () => rules().filter((r) => r[12]?.dialog.length > 1);
function mulaiPeran(id) {
  const r = RULES.find((x) => x[0] === id);
  R = { l: S.lang, r, i: 1, pesan: '', o: null };
  render();
  say(r[12].dialog[0][0]);
}
function balas(v) {
  const d = R.r[12].dialog;
  if (v !== d[R.i][0]) {
    R.pesan = 'Kurang pas. Perhatikan artinya, lalu coba lagi.';
    return render();
  }
  R.i += 2;
  R.pesan = '';
  R.o = null;
  if (R.i >= d.length) act('talk', true);
  render();
  if (d[R.i - 1]) say(d[R.i - 1][0]);
}
V.peran = () => {
  if (!R || R.l !== S.lang)
    return (
      '<h1>Dialog peran</h1><p>Dengar lawan bicara, lalu pilih balasanmu.</p>' +
      adaDialog()
        .map((r) => `<button class="item" onclick="mulaiPeran('${r[0]}')">${r[2]}</button>`)
        .join('')
    );
  const d = R.r[12].dialog,
    selesai = R.i >= d.length;
  if (!selesai && !R.o) {
    const lain = adaDialog()
      .flatMap((r) => r[12].dialog.map((x) => x[0]))
      .filter((x) => x !== d[R.i][0]);
    R.o = acak([d[R.i][0], ...acak(lain).slice(0, 2)]);
  }
  return (
    `<h1>${R.r[2]}</h1>` +
    d
      .slice(0, selesai ? d.length : R.i)
      .map(
        (x, i) =>
          `<div class="box gelembung ${i % 2 ? 'saya' : ''}">${tx(x[0])}<br><small>${x[1]}</small></div>`
      )
      .join('') +
    (selesai
      ? '<p><b>Dialog selesai.</b></p>'
      : `<p>Balas dengan arti: <b>${d[R.i][1]}</b></p>${R.o.map((x) => `<button class="item" data-a="${esc(x)}" onclick="balas(this.dataset.a)">${tx(x)}</button>`).join('')}<p>${R.pesan}</p>`) +
    '<button onclick="R=null;render()">Pilih dialog lain</button>'
  );
};
// 3. siram: 1 cadangan tiap 7 hari belajar (maksimal 2), terpakai otomatis saat bolos
function siraman() {
  const d = new Set(semuaAksi().map((x) => day(x.t)));
  let n = 0,
    c = 0,
    h = 0;
  if (!d.size) return { n, c };
  const t = new Date(Math.min(...semuaAksi().map((x) => x.t)));
  t.setHours(12, 0, 0, 0);
  for (const ini = day(Date.now()); ; t.setDate(t.getDate() + 1)) {
    const k = day(t);
    if (d.has(k)) {
      n++;
      if (++h % 7 === 0) c = Math.min(2, c + 1);
    } else if (k !== ini && !S.libur?.includes(k)) {
      if (c && n) c--;
      else n = 0;
    }
    if (k === ini || t > Date.now()) break;
  }
  return { n, c };
}
streak = () => siraman().n;
// 4. panen: 1 apel per hari setelah target tercapai, ditukar latar kartu
const TEMA = {
  malam: ['Malam', 0, ['#14213d', '#1f5c5a', '#12261f']],
  fajar: ['Fajar', 3, ['#3b1f5c', '#c2556b', '#3a1c28']],
  sakura: ['Sakura', 7, ['#5c2147', '#b85c8e', '#2d1426']],
  emas: ['Emas', 15, ['#3d2a05', '#a87b14', '#241a04']]
};
const saldo = () => (S.panen?.length || 0) - (S.beli || []).reduce((a, k) => a + TEMA[k][1], 0);
const bisaPanen = () => hitungHari(Date.now()) >= TARGET && !(S.panen || []).includes(day(Date.now()));
function panen() {
  if (!bisaPanen()) return;
  S.panen = [...(S.panen || []), day(Date.now())];
  save();
  render();
}
function pakai(k) {
  const punya = k === 'malam' || (S.beli || []).includes(k);
  if (!punya) {
    if (saldo() < TEMA[k][1]) return;
    S.beli = [...(S.beli || []), k];
  }
  S.tema = k;
  save();
  render();
}
const kartuDasar = kartuProfil;
kartuProfil = () => {
  let h = kartuDasar();
  const w = TEMA[S.tema || 'malam'][2];
  TEMA.malam[2].forEach((c, i) => (h = h.replace(`stop-color="${c}"`, `stop-color="${w[i]}"`)));
  return h;
};
// 5. ulangi kesalahan: memakai kartu yang dibuat saat jawaban salah
const kartuSalah = () =>
  Object.keys(S.cards).filter((k) => k.startsWith('r:' + S.lang) && card(k) && S.cards[k].rep === 0);
function ulangSalah() {
  const q = acak(kartuSalah())
    .slice(0, 10)
    .map((k) => {
      const [, id, i] = k.split(':'),
        r = RULES.find((x) => x[0] === id),
        s = r[8][i];
      return { t: 'q', r, i: +i, k, o: s[2] ? acak([s[1], ...s[2].split(';')]) : null };
    });
  if (!q.length) return;
  M = { l: S.lang, i: 0, n: 0, d: 0, judul: q[0].r[2], id: q[0].r[0], q };
  go('mix');
}
const nilaiDasar = nilai;
nilai = (v) => {
  const x = M.q[M.i],
    n = M.n;
  nilaiDasar(v);
  if (x.k && x.t === 'q' && M.n > n) {
    Object.assign(S.cards[x.k], { rep: 1, iv: 1, due: Date.now() + 864e5 });
    save();
  }
};
// 6. menulis huruf: tiga tingkat, urungkan, penilaian bertoleransi termasuk titik
const HURUF = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي',
  CARA = [
    ['Jiplak', '#565d7c'],
    ['Samar', '#343a50'],
    ['Hafalan', null]
  ];
let hi = 0,
  cara = 0,
  pos = 0,
  coretan = [],
  inti,
  lebar;
// ا د ذ ر ز و tidak menyambung ke huruf sesudahnya, jadi hanya punya bentuk tunggal dan akhir
const BENTUKH = ['Tunggal', 'Awal', 'Tengah', 'Akhir'];
const punya = (i, p) => p === 0 || p === 3 || !'ادذرزو'.includes(HURUF[i]);
const rupa = (i, p) => (p === 2 || p === 3 ? 'ـ' : '') + HURUF[i] + (p === 1 || p === 2 ? 'ـ' : '');
const kunciT = (i) => (pos ? i + '-' + pos : i);
const huruf = (x, w, tebal) => {
  x.font = "170px 'Fluenta Mushaf',serif";
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillStyle = x.strokeStyle = w;
  x.lineJoin = 'round';
  if (tebal) {
    x.lineWidth = tebal;
    x.strokeText(rupa(hi, pos), 150, 140);
  }
  x.fillText(rupa(hi, pos), 150, 140);
};
const garis = (x, tebal, w) => {
  x.lineWidth = tebal;
  x.strokeStyle = w;
  x.lineCap = x.lineJoin = 'round';
  for (const c of coretan) {
    x.beginPath();
    x.moveTo(...c[0]);
    for (const p of c) x.lineTo(p[0] + 0.1, p[1]);
    x.stroke();
  }
};
const topeng = (gambar) => {
  const c = document.createElement('canvas');
  c.width = c.height = 300;
  const x = c.getContext('2d');
  gambar(x);
  const d = x.getImageData(0, 0, 300, 300).data;
  return Uint8Array.from({ length: 9e4 }, (_, i) => d[i * 4 + 3] > 100);
};
function lukis() {
  const c = $('kanvas');
  if (!c) return;
  const g = c.getContext('2d');
  g.setTransform(2, 0, 0, 2, 0, 0);
  g.clearRect(0, 0, 300, 300);
  g.setLineDash([6, 8]);
  g.lineWidth = 1;
  g.strokeStyle = '#454b66';
  g.beginPath();
  g.moveTo(0, 190);
  g.lineTo(300, 190);
  g.stroke();
  g.setLineDash([]);
  if (CARA[cara][1]) huruf(g, CARA[cara][1]);
  garis(g, 15, '#8fe39a');
}
function siapkan() {
  const c = $('kanvas');
  if (!c) return;
  inti = topeng((x) => huruf(x, '#000'));
  lebar = topeng((x) => huruf(x, '#000', 26));
  coretan = [];
  lukis();
  let turun = 0;
  const titik = (e) => {
    const b = c.getBoundingClientRect();
    return [((e.clientX - b.left) * 300) / b.width, ((e.clientY - b.top) * 300) / b.height];
  };
  c.onpointerdown = (e) => {
    turun = 1;
    c.setPointerCapture(e.pointerId);
    coretan.push([titik(e)]);
    lukis();
  };
  c.onpointermove = (e) => {
    if (turun) {
      coretan.at(-1).push(titik(e));
      lukis();
    }
  };
  c.onpointerup = c.onpointercancel = () => (turun = 0);
}
const urung = () => {
    coretan.pop();
    lukis();
  },
  hapus = () => {
    coretan = [];
    lukis();
    $('ht').textContent = '';
  };
// bagian terpisah huruf (badan dan titik)
function bagian(m) {
  const lihat = new Uint8Array(9e4),
    hasil = [];
  for (let i = 0; i < 9e4; i++) {
    if (!m[i] || lihat[i]) continue;
    const b = [i];
    lihat[i] = 1;
    for (let k = 0; k < b.length; k++)
      for (const d of [-1, 1, -300, 300]) {
        const j = b[k] + d;
        if (m[j] && !lihat[j]) {
          lihat[j] = 1;
          b.push(j);
        }
      }
    if (b.length > 20) hasil.push(b);
  }
  return hasil;
}
function cekTulis() {
  if (!coretan.length) return;
  const tebal = topeng((x) => garis(x, 30, '#000')),
    tipis = topeng((x) => garis(x, 15, '#000'));
  const porsi = (b) => b.filter((i) => tebal[i]).length / b.length,
    bag = bagian(inti),
    total = bag.flat(),
    isi = porsi(total),
    lengkap = bag.every((b) => porsi(b) >= 0.5);
  let n = 0,
    dalam = 0;
  tipis.forEach((v, i) => {
    if (v) {
      n++;
      if (lebar[i]) dalam++;
    }
  });
  const rapi = dalam / n,
    nilaiH = Math.min(isi, rapi),
    bintangH = !lengkap || nilaiH < 0.6 ? 0 : nilaiH >= 0.9 ? 3 : nilaiH >= 0.75 ? 2 : 1;
  act('mix', bintangH > 0);
  if (bintangH) {
    S.tulis = { ...S.tulis, [kunciT(hi)]: Math.max(S.tulis?.[kunciT(hi)] || 0, bintangH) };
    save();
  }
  $('ht').innerHTML = bintangH
    ? `<svg width="120" height="36" viewBox="-20 -6 40 12" role="img" aria-label="${bintangH} dari 3 bintang">${[0, 1, 2].map((i) => bintang((i - 1) * 12, 0, i < bintangH ? '#ffdc5c' : '#454b66')).join('')}</svg><br>Bagus!`
    : !lengkap
      ? 'Ada bagian atau titik yang terlewat.'
      : isi < 0.6
        ? 'Ikuti seluruh bentuk hurufnya.'
        : 'Coretan terlalu keluar dari bentuk.';
  const t = $('p' + hi);
  if (t && bintangH) t.classList.add('lulus');
}
const ganti = (i) => {
  hi = (i + HURUF.length) % HURUF.length;
  if (!punya(hi, pos)) pos = 0;
  render();
};
V.tulis = () =>
  `<h1>Tulis huruf</h1><div class="row">${CARA.map((c, i) => `<button class="${cara === i ? 'on' : ''}" onclick="cara=${i};render()">${c[0]}</button>`).join('')}</div><div class="row" dir="rtl">${BENTUKH.map((n, p) => `<button class="${pos === p ? 'on' : ''}" ${punya(hi, p) ? '' : 'disabled'} onclick="pos=${p};render()">${cara === 2 ? '' : `<span class="ar">${rupa(hi, p)}</span><br>`}${n}</button>`).join('')}</div>${punya(hi, 1) ? '' : '<p style="text-align:center"><small>Huruf ini tidak menyambung ke huruf sesudahnya.</small></p>'}<div style="text-align:center"><canvas id="kanvas" width="600" height="600" aria-label="Bidang menulis huruf ${HURUF[hi]}"></canvas></div><div id="ht" aria-live="polite" style="text-align:center;min-height:40px">${cara === 2 ? 'Dengarkan, lalu tulis dari ingatan.' : ''}</div><div class="row"><button class="on" onclick="cekTulis()">Periksa</button><button onclick="urung()">Urungkan</button><button onclick="hapus()">Hapus</button><button onclick="say('${HURUF[hi]}')">Dengarkan</button></div><div class="row"><button onclick="ganti(hi-1)">Sebelumnya</button><button onclick="ganti(hi+1)">Berikutnya</button></div>${cara === 2 ? '' : `<div class="abjad" dir="rtl">${[...HURUF].map((h, i) => `<button id="p${i}" class="${S.tulis?.[kunciT(i)] ? 'lulus' : ''} ${i === hi ? 'kini' : ''}" onclick="ganti(${i})">${h}</button>`).join('')}</div>`}<p style="text-align:center"><small>${Object.keys(S.tulis || {}).length} dari 100 bentuk sudah bisa</small></p>`;
// 7. rekap mingguan
function rekap() {
  const a = semuaAksi().filter((x) => x.t > Date.now() - 7 * 864e5),
    h = new Set(a.map((x) => day(x.t))).size;
  const T = (y, z, t, f = '#fff') =>
    `<text x="180" y="${y}" font-size="${z}" font-weight="900" fill="${f}" text-anchor="middle">${t}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360" viewBox="0 0 360 360" font-family="Trebuchet MS,sans-serif" style="max-width:100%;height:auto"><rect width="360" height="360" rx="28" fill="${TEMA[S.tema || 'malam'][2][1]}"/>${T(46, 22, 'Minggu ini ' + esc(S.name || 'aku'))}${pohon(tahap(), 'x="105" y="56" width="150" height="142"')}${T(252, 54, a.filter((x) => x.ok).length, '#ffe27a')}${T(274, 14, 'jawaban benar')}${T(312, 18, h + ' dari 7 hari belajar ' + LANG[S.lang][0])}${T(340, 12, 'Fluenta', '#8fe39a')}</svg>`;
}
function bagiRekap() {
  const u = URL.createObjectURL(new Blob([rekap()], { type: 'image/svg+xml' })),
    im = new Image();
  im.onload = () => {
    const c = document.createElement('canvas');
    c.width = c.height = 1080;
    c.getContext('2d').drawImage(im, 0, 0, 1080, 1080);
    URL.revokeObjectURL(u);
    c.toBlob(async (b) => {
      const f = new File([b], 'fluenta-minggu.png', { type: 'image/png' });
      if (navigator.canShare?.({ files: [f] })) {
        try {
          return await navigator.share({ files: [f] });
        } catch (e) {
          if (e.name === 'AbortError') return;
        }
      }
      const a = document.createElement('a'),
        v = URL.createObjectURL(b);
      a.href = v;
      a.download = f.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(v), 1e3);
    });
  };
  im.src = u;
}
// pasang ke beranda, profil, menu

const profilDasar = V.profil;
V.profil = () =>
  profilDasar() +
  `<div class="box"><b>Latar kartu</b> <small>Apelmu: ${saldo()}</small><div class="row">${Object.entries(
    TEMA
  )
    .map(([k, [n, h]]) => {
      const punya = !h || (S.beli || []).includes(k);
      return `<button class="${(S.tema || 'malam') === k ? 'on' : ''}" ${punya || saldo() >= h ? '' : 'disabled'} onclick="pakai('${k}')">${n}${punya ? '' : ', ' + h + ' apel'}</button>`;
    })
    .join(
      ''
    )}</div></div><div class="box" style="text-align:center"><b>Rekap mingguan</b><br>${rekap()}<div class="row"><button onclick="bagiRekap()">Bagikan rekap</button></div></div>`;
IKON.peran = IKON.play;
IKON.tulis = BENDA.pena;
const latihanDasar = MENU[1][1];

// panduan pertama kali, tampil sekali
const PANDUAN = [
  [
    'Ini pohonmu',
    'Pohon tumbuh setiap hari kamu belajar. Kalau hari ini belum latihan, warnanya abu-abu.',
    () => pohon(tahap(), 'width="170" height="162"')
  ],
  [
    'Target harian',
    'Kumpulkan 10 jawaban sehari. Cukup tekan Latihan campur, urutannya sudah disiapkan.',
    () =>
      `<svg width="140" height="140" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="#454b66" stroke-width="10"/><circle cx="50" cy="50" r="40" fill="none" stroke="#8fe39a" stroke-width="10" stroke-dasharray="251" stroke-linecap="round" transform="rotate(-90 50 50)"/><path d="M33 51l12 12 23-25" fill="none" stroke="#8fe39a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  ],
  [
    'Panen apel',
    'Setelah target tercapai, panen 1 apel. Tukarkan dengan latar kartu profil.',
    () =>
      `<svg width="140" height="140" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 20c12-8 24 4 18 20-4 12-10 18-18 14-8 4-14-2-18-14-6-16 6-28 18-20z" fill="#d9433f"/><path d="M32 20q0-9 8-12" stroke="#8a5a38" stroke-width="3" fill="none"/><path d="M33 13c-4-9-13-8-16-5 3 7 11 9 16 5z" fill="#6fbf73"/><circle cx="22" cy="30" r="4" fill="#f7a7a0"/></svg>`
  ]
];
function panduan(i = 0) {
  let d = $('pandu');
  if (!d) {
    d = document.createElement('dialog');
    d.id = 'pandu';
    document.body.appendChild(d);
    d.onclose = () => {
      d.remove();
      S.panduan = true;
      save();
    };
    d.showModal && d.showModal();
  }
  if (i >= PANDUAN.length) return d.close();
  const [j, t, g] = PANDUAN[i];
  d.innerHTML = `${g()}<h1>${j}</h1><p>${t}</p><p><small>Langkah ${i + 1} dari ${PANDUAN.length}</small></p><button class="utama" onclick="panduan(${i + 1})">${i < 2 ? 'Lanjut' : 'Mulai belajar'}</button><button onclick="$('pandu').close()">Lewati</button>`;
}
// mengeja: merangkai huruf menjadi kata Arab
const kataEja = () =>
  RULES.filter((r) => r[0].startsWith('ar') && r[12])
    .flatMap((r) => r[12].w)
    .filter(([w]) => !/\s/.test(w) && [...gundul(w)].length > 1 && [...gundul(w)].length < 8);
const gundul = (w) => w.replace(/[\u064B-\u0652\u0670\u0640]/g, '');
let J = null,
  ji = 0;
function soalEja() {
  const l = kataEja(),
    [w, a] = l[ji % l.length],
    h = [...gundul(w)],
    lain = acak([...HURUF].filter((x) => !h.includes(x))).slice(0, 2);
  J = { w, a, h, isi: [], ubin: acak([...h, ...lain]), salah: false };
}
function ketuk(i) {
  const x = J.ubin[i];
  if (x !== J.h[J.isi.length]) {
    J.salah = true;
    return render();
  }
  J.isi.push(i);
  J.salah = false;
  if (J.isi.length === J.h.length) {
    act('mix', true);
    say(J.w);
  }
  render();
}
const posisiHuruf = (h) =>
  h.map((x, i) => {
    const sambung = (c) => !'اأإآدذرزوؤةىء'.includes(c),
      kiri = i > 0 && x !== 'ء' && sambung(h[i - 1]),
      kanan = i < h.length - 1 && sambung(x) && h[i + 1] !== 'ء';
    return [
      (kiri ? 'ـ' : '') + x + (kanan ? 'ـ' : ''),
      kiri && kanan ? 'Tengah' : kanan ? 'Awal' : kiri ? 'Akhir' : 'Tunggal'
    ];
  });
V.eja = () => {
  if (!J) soalEja();
  const jadi = J.isi.length === J.h.length,
    tulisan = J.isi.map((i) => J.ubin[i]).join('');
  return `<h1>Mengeja</h1><p style="text-align:center">Rangkai huruf untuk kata berarti <b>${esc(J.a)}</b></p><div class="row"><button onclick="say(J.w)">Dengarkan</button></div><div class="box rangkai" aria-live="polite">${jadi ? tx(J.w) : tulisan ? tx(tulisan + (posisiHuruf(J.h)[J.isi.length - 1][0].endsWith('ـ') ? 'ـ' : '')) : '&nbsp;'}</div>${
    jadi
      ? `<p style="text-align:center">Tepat! Bentuk tiap huruf:</p><div class="row" dir="rtl">${posisiHuruf(
          J.h
        )
          .map(([b, n]) => `<div class="box" style="text-align:center">${tx(b)}<br><small>${n}</small></div>`)
          .join(
            ''
          )}</div><div class="row"><button class="on" onclick="ji++;soalEja();render()">Kata berikutnya</button></div>`
      : `<div class="row" dir="rtl">${J.ubin.map((x, i) => `<button class="ubin" ${J.isi.includes(i) ? 'disabled' : ''} onclick="ketuk(${i})">${x}</button>`).join('')}</div><p style="text-align:center">${J.salah ? 'Bukan huruf itu. Dengarkan lagi.' : 'Mulai dari huruf paling kanan.'}</p>`
  }`;
};
IKON.eja = BENDA.buku;
