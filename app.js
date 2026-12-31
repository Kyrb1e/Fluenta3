const LANG = { en: ['Inggris', 'en-US'], de: ['Jerman', 'de-DE'], ar: ['Arab', 'ar-SA'] };
// [id, level, judul, prasyarat, errorTag, penjelasan, [contoh, arti], kesalahanUmum, [[soal, jawaban(|alternatif), opsiSalah(;) atau '', alasan]]]
const RULES = [];
const VOCAB = {
  en: 'improve=meningkatkan|although=meskipun|evidence=bukti|rarely=jarang|achieve=mencapai|borrow=meminjam',
  de: 'der Apfel=apel|die Zeitung=koran|das Buch=buku|lernen=belajar|müde=lelah|die Prüfung=ujian',
  ar: 'كِتَابٌ=buku|بَيْتٌ=rumah|طَالِبٌ=siswa|عِلْمٌ=ilmu|قَلَمٌ=pena|جَدِيدٌ=baru'
};
let S = { app: 'fluenta', v: 1, lang: 'en', log: [], cards: {} },
  view = 'pick',
  cur,
  qi = 0,
  mem = false,
  db;
const $ = (id) => document.getElementById(id),
  esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const arab = (m) => `<span class="ar" dir="rtl" lang="ar">${m}</span>`;
const tx = (s) => {
  if (!/[\u0600-\u06FF]/.test(s)) return esc(s);
  return /[A-Za-z]/.test(s) ? esc(s).replace(/[\u0600-\u06FF]+(?: +[\u0600-\u06FF]+)*/g, arab) : arab(esc(s));
};
const rules = () => RULES.filter((r) => r[0].startsWith(S.lang)).sort((a, b) => a[1].localeCompare(b[1])),
  day = (t) => new Date(t).toDateString();
function store() {
  return new Promise((ok, no) => {
    const q = indexedDB.open('fluenta', 1);
    q.onupgradeneeded = () => q.result.createObjectStore('kv');
    q.onsuccess = () => ok(q.result);
    q.onerror = no;
  });
}
function save() {
  if (mem) return;
  try {
    const t = db.transaction('kv', 'readwrite');
    t.objectStore('kv').put(S, 'state');
    t.onabort = fail;
  } catch (e) {
    fail();
  }
}
function fail() {
  mem = true;
  render();
}
function stat(id) {
  const a = S.log.filter((x) => x.r === id);
  if (!a.length) return 'Belum dipelajari';
  const l = a.slice(-4),
    p = l.filter((x) => x.ok).length / l.length;
  if (l.length === 4 && p === 1 && new Set(l.map((x) => day(x.t))).size > 1) return 'Dikuasai';
  return p < 0.6 ? 'Lemah' : 'Berlatih';
}
const open = (r) =>
  !r[3] ||
  ['Berlatih', 'Dikuasai'].includes(stat(r[3])) ||
  S.log.some((x) => x.r === r[0]) ||
  levelLulus(r[0].slice(0, 2), r[1]);
const next = () =>
  rules().find((r) => open(r) && stat(r[0]) === 'Lemah') ||
  rules().find((r) => open(r) && stat(r[0]) !== 'Dikuasai');
function card(k) {
  const [t, a, i] = k.split(':');
  if (t === 'v') {
    const w = VOCAB[a]?.split('|')[i];
    return w && { l: a, f: w.split('=')[0], b: w.split('=')[1] };
  }
  const r = RULES.find((x) => x[0] === a),
    q = r && r[8][i];
  return q && { l: a.slice(0, 2), f: q[0], s: q[4], b: q[1].split('|')[0] + ' — ' + q[3] };
}
// Tombol putar untuk soal yang punya audio (q[4]).
const suaraSoal = (s) =>
  s ? `<div class="row"><button data-s="${esc(s)}" onclick="say(this.dataset.s)">Putar suara</button></div>` : '';
const addCard = (k) => (S.cards[k] ||= { due: 0, iv: 0, ef: 2.5, rep: 0, n: 0, ok: 0 });
const due = () => Object.keys(S.cards).filter((k) => card(k)?.l === S.lang && S.cards[k].due <= Date.now());
function grade(k, g) {
  const c = S.cards[k];
  c.n++;
  if (g < 3) {
    c.rep = 0;
    c.iv = 0;
    c.due = Date.now() + 6e5;
  } else {
    c.ok++;
    c.iv =
      c.rep === 0 ? 1 : c.rep === 1 ? 6 : Math.round(c.iv * (g === 3 ? 1.2 : g === 5 ? c.ef * 1.3 : c.ef));
    c.rep++;
    c.due = Date.now() + c.iv * 864e5;
  }
  c.ef = Math.max(1.3, c.ef + 0.1 - (5 - g) * (0.08 + (5 - g) * 0.02));
  save();
  render();
}
let say = (t, n = 1) => {
  if (!window.speechSynthesis) return alert('Browser ini tidak mendukung suara.');
  speechSynthesis.cancel();
  for (let i = 0; i < n; i++) {
    const u = new SpeechSynthesisUtterance(t);
    u.lang = LANG[S.lang][1];
    u.rate = rate;
    speechSynthesis.speak(u);
  }
};
const norm = (s) =>
  s
    .normalize('NFC')
    .toLowerCase()
    .replace(/[.,!?؟،]/g, '')
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
function go(v, id) {
  view = v;
  if (id) {
    cur = RULES.find((r) => r[0] === id);
    qi = 0;
  }
  render();
  scrollTo(0, 0);
}
function answer(val) {
  const q = cur[8][qi],
    bare = (x) => (!q[2] && !/[\u064B-\u0652]/.test(val) ? norm(x).replace(/[\u064B-\u0652]/g, '') : norm(x)),
    ok = q[1].split('|').some((a) => bare(a) === bare(val));
  if (!val.trim()) return;
  const sebelum = S.log.length;
  S.log.push({ r: cur[0], ok, t: Date.now() });
  if (!ok) {
    const c = addCard('r:' + cur[0] + ':' + qi);
    c.due = 0;
  }
  save();
  $('fb').innerHTML =
    `<div class="box"><b>${ok ? 'Benar.' : 'Belum tepat (' + cur[4] + ').'}</b><br>${ok ? '' : 'Jawaban: ' + tx(q[1].split('|')[0]) + '<br>'}${esc(q[3])}${ok ? '' : '<br><small>Kartu review sudah dijadwalkan.</small>'}</div><button onclick="qi++;render()">${qi < cur[8].length - 1 ? 'Soal berikutnya' : 'Selesai'}</button>`;
  document.querySelectorAll('[data-a],#in,#chk').forEach((e) => (e.disabled = true));
  tandai(sebelum, q[2] ? 'pilih' : 'ketik', 't' + qi, val, q[1].split('|')[0]);
}
function streak() {
  const d = new Set([...S.log, ...(S.act || [])].map((x) => day(x.t)));
  let n = 0,
    t = Date.now();
  if (!d.has(day(t))) t -= 864e5;
  while (d.has(day(t))) {
    n++;
    t -= 864e5;
  }
  return n;
}
function bars(w) {
  const st = Math.max(1, Math.ceil(Math.max(...w.map((x) => x[1])) / 4)),
    top = st * 4,
    H = 160;
  return `<div style="display:flex;gap:8px;margin-top:14px" role="img" aria-label="Jawaban per hari: ${w.map((x) => x[0] + ' ' + x[1]).join(', ')}"><div style="position:relative;width:28px;height:${H}px">${[0, 1, 2, 3, 4].map((i) => `<small style="position:absolute;right:0;bottom:${(i * H) / 4 - 10}px">${i * st}</small>`).join('')}</div><div style="flex:1"><div style="display:flex;gap:8px;align-items:flex-end;height:${H}px;border-left:2px solid #8a90a8;border-bottom:2px solid #8a90a8;padding:0 6px;background:repeating-linear-gradient(to top,transparent 0 ${H / 4 - 1}px,#454b66 ${H / 4 - 1}px ${H / 4}px)">${w.map((x) => `<div title="${x[1]}" style="flex:1;height:${(x[1] / top) * H}px;background:var(--c);border-radius:6px 6px 0 0"></div>`).join('')}</div><div style="display:flex;gap:8px;padding:0 6px;text-align:center">${w.map((x) => `<small style="flex:1">${x[0]}</small>`).join('')}</div></div></div>`;
}
const V = {
  pick() {
    return (
      '<h1>Mau belajar bahasa apa hari ini?</h1>' +
      [
        ['en', 'Hello!', '#9bbcdc'],
        ['de', 'Hallo!', '#dcb596'],
        ['ar', 'مرحبًا', '#9ecbb4']
      ]
        .map(([k, g, c]) => {
          const r = RULES.filter((x) => x[0].startsWith(k));
          return `<button class="lang" style="--a:${c}" onclick="choose('${k}')">${tx(g)} · ${LANG[k][0]}<br><small>${r.filter((x) => stat(x[0]) === 'Dikuasai').length} dari ${r.length} aturan dikuasai${S.lang === k && S.log.length ? ' · terakhir dipilih' : ''}</small></button>`;
        })
        .join('')
    );
  },
  home() {
    const n = next(),
      rs = rules(),
      a = S.log.filter((x) => x.r.startsWith(S.lang)),
      week = [...Array(7)].map((_, i) => {
        const d = Date.now() - (6 - i) * 864e5;
        return [
          new Date(d).toLocaleDateString('id', { weekday: 'short' }),
          a.filter((x) => day(x.t) === day(d)).length
        ];
      });
    return `<h1>Pahami strukturnya, lalu gunakan.</h1><div class="box">${n ? `Lanjutkan: <b>${n[2]}</b> (${n[1]})<div class="row"><button onclick="go('lesson','${n[0]}')">Buka pelajaran</button></div>` : 'Semua materi bahasa ini sudah dikuasai.'}</div>
<p>${due().length} kartu jatuh tempo. ${rs.filter((r) => stat(r[0]) === 'Dikuasai').length} dari ${rs.length} aturan dikuasai. ${a.length ? 'Akurasi ' + Math.round((a.filter((x) => x.ok).length / a.length) * 100) + '% dari ' + a.length + ' jawaban.' : 'Belum ada jawaban tercatat.'}</p>
<div style="display:flex;align-items:center;justify-content:center;gap:12px"><svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true"><path d="M33 4c3 12-5 16-10 23-3 4-5 8-4 13-4-2-6-6-6-10-5 6-7 11-7 16 0 10 10 16 26 16s24-8 24-19C56 26 41 18 33 4z" fill="${streak() ? '#e8a06a' : '#646a80'}"/><path d="M32 33c1 7-10 11-10 19 0 6 4 9 10 9s11-4 11-10c0-8-8-10-11-18z" fill="${streak() ? '#ffd98a' : '#8a90a8'}"/></svg><span style="font-size:22px">Streak ${streak()} hari</span></div><h3>Jawaban 7 hari terakhir</h3>${bars(week)}`;
  },
  grammar() {
    return (
      '<h1>Peta tata bahasa</h1>' +
      rules()
        .map(
          (r) =>
            `<button class="item" style="margin-left:${r[3] ? 16 : 0}px;width:${r[3] ? 'calc(100% - 16px)' : '100%'}" onclick="go('lesson','${r[0]}')">${r[1]} · ${r[2]}<br><small>${stat(r[0])}${r[3] ? ' · prasyarat: ' + RULES.find((x) => x[0] === r[3])[2] + (open(r) ? '' : ' (terkunci)') : ''}</small></button>`
        )
        .join('')
    );
  },
  lesson() {
    const r = cur;
    if (!open(r))
      return `<h1>${r[2]}</h1><p>Terkunci. Latih dulu prasyaratnya.</p><button onclick="go('lesson','${r[3]}')">Buka prasyarat</button>`;
    const q = r[8][qi];
    let h = `<small>${r[1]} · ${stat(r[0])}</small><h1>${r[2]}</h1><p>${r[5]}</p><div class="box">${tx(r[6][0])}<br><small>${r[6][1]}</small><br><button onclick="say(RULES.find(x=>x[0]==='${r[0]}')[6][0])">Dengarkan</button></div><p><b>Kesalahan umum:</b> ${r[7]}</p>`;
    if (!q)
      return (
        h +
        `<p>Latihan selesai. Status: ${stat(r[0])}. “Dikuasai” butuh 4 jawaban benar berturut-turut pada minimal dua hari berbeda.</p><button onclick="qi=0;render()">Ulangi latihan</button> <button onclick="go('grammar')">Kembali ke peta</button>`
      );
    const o = q[2] ? [q[1], ...q[2].split(';')].sort(() => Math.random() - 0.5) : null;
    return (
      h +
      `<h3>Latihan ${qi + 1} dari ${r[8].length}</h3><p>${tx(q[0])}</p><div class="row">${o ? o.map((x) => `<button data-a="${esc(x)}" onclick="answer(this.dataset.a)">${tx(x)}</button>`).join('') : `<input id="in" dir="auto" aria-label="Jawaban" onkeydown="if(event.key==='Enter')answer(this.value)"><button id="chk" onclick="answer($('in').value)">Periksa</button>`}</div><div id="fb"></div>`
    );
  },
  srs() {
    const d = due(),
      k = d[0],
      c = k && card(k),
      all = Object.keys(S.cards).filter((x) => card(x)?.l === S.lang),
      n = all.reduce((s, x) => s + S.cards[x].n, 0);
    return `<h1>Review berjarak</h1><p>${all.length} kartu, ${d.length} jatuh tempo, ${all.filter((x) => S.cards[x].iv >= 21).length} matang. ${n ? 'Retensi ' + Math.round((all.reduce((s, x) => s + S.cards[x].ok, 0) / n) * 100) + '%.' : ''}</p>${
      c
        ? `<div class="box">${tx(c.f)}${suaraSoal(c.s)}<div id="bk" hidden><hr>${tx(c.b)}<div class="row">${[
            ['Lupa', 1],
            ['Sulit', 3],
            ['Baik', 4],
            ['Mudah', 5]
          ]
            .map((g) => `<button onclick="grade('${k}',${g[1]})">${g[0]}</button>`)
            .join(
              ''
            )}</div></div><div class="row"><button onclick="$('bk').hidden=false">Tampilkan jawaban</button></div></div>`
        : '<p>Tidak ada kartu jatuh tempo.</p>'
    }<button onclick="VOCAB[S.lang].split('|').forEach((_,i)=>addCard('v:'+S.lang+':'+i));save();render()">Tambahkan deck kosakata</button>`;
  },
  tasrif() {
    return `<h1>Tasrif fi’il tsulatsi</h1><p>Hanya untuk akar shahih salim. Fi’il mu’tal, mahmuz, mudha’af, serta akar berakhiran ت atau ن belum didukung.</p><div class="row"><input id="rt" dir="rtl" value="نصر" maxlength="3" aria-label="Akar tiga huruf"><select id="bab" aria-label="Bab"><option value="&#x64E;&#x64F;">فَعَلَ يَفْعُلُ</option><option value="&#x64E;&#x650;">فَعَلَ يَفْعِلُ</option><option value="&#x64E;&#x64E;">فَعَلَ يَفْعَلُ</option><option value="&#x650;&#x64E;">فَعِلَ يَفْعَلُ</option></select><button onclick="tasrif()">Tasrifkan</button></div><p><small>Pastikan bab sesuai kamus; mesin tidak mengetahui bab suatu akar.</small></p><div id="tr" class="scroll"></div>`;
  },
  set() {
    return `<h1>Data belajar</h1><p>${mem ? 'Penyimpanan tidak tersedia: progres hilang saat halaman ditutup. Ekspor sebelum keluar.' : 'Progres tersimpan di browser ini (IndexedDB).'}</p><div class="row"><button onclick="backup()">Ekspor JSON</button><label>Impor: <input type="file" accept=".json" onchange="load(this.files[0])"></label></div><div id="pv"></div>`;
  }
};
function tasrif() {
  const r = $('rt').value.trim();
  if (!/^[بتثجحخدذرزسشصضطظعغفقكلمنهو]{3}$/.test(r) || /و/.test(r) || r[1] === r[2] || /[تن]$/.test(r)) {
    $('tr').textContent = 'Akar ini di luar cakupan.';
    return;
  }
  const [f, a, l] = r,
    [p, m] = $('bab').value,
    F = 'َ',
    s = 'ْ',
    past = f + F + a + p + l,
    pre = (x) => x + F + f + s + a + m + l;
  const rows = [
    ['هو', past + F, pre('ي') + 'ُ'],
    ['هي', past + F + 'تْ', pre('ت') + 'ُ'],
    ['هما (مذ)', past + F + 'ا', pre('ي') + F + 'انِ'],
    ['هم', past + 'ُوا', pre('ي') + 'ُونَ'],
    ['أنتَ', past + s + 'تَ', pre('ت') + 'ُ'],
    ['أنتِ', past + s + 'تِ', pre('ت') + 'ِينَ'],
    ['أنا', past + s + 'تُ', pre('أ') + 'ُ'],
    ['نحن', past + s + 'نَا', pre('ن') + 'ُ']
  ];
  const amr = (m === '\u064F' ? 'اُ' : 'اِ') + f + s + a + m + l + s;
  $('tr').innerHTML =
    `<table class="ar" dir="rtl"><tr><th>الضمير</th><th>الماضي</th><th>المضارع</th></tr>${rows.map((x) => `<tr>${x.map((y) => `<td>${y}</td>`).join('')}</tr>`).join('')}</table><p>Amr (أنتَ): ${tx(amr)} · Isim fa’il: ${tx(f + F + 'ا' + a + 'ِ' + l + 'ٌ')} · Isim maf’ul (hanya untuk fi’il muta’addi): ${tx('مَ' + f + s + a + 'ُو' + l + 'ٌ')}</p>`;
}
function backup() {
  const u = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })),
    a = document.createElement('a');
  a.href = u;
  a.download = 'fluenta-backup.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 1e3);
}
// Memvalidasi data tersimpan atau impor. Melempar 0 bila tidak sah atau berasal dari skema yang lebih baru.
function clean(d) {
  if ((d?.skema || 1) > SKEMA) throw 0;
  // Migrasi sesi lama ke sesiV 3.
  let x = d;
  if (x?.sesiV !== 3) {
    x = pindahSesi(x);
    const n = x?.sesi?.ar33;
    if (n > K33) x = { ...x, sesi: { ...x.sesi, ar33: n + jumlahKenalan(cari('ar33')) - K33 } };
  }
  x = pindah(pindahSesi(x && { ...x, sesiV: 2 }));
  if (x?.app !== 'fluenta' || x.v !== 1 || !Array.isArray(x.log) || typeof x.cards !== 'object' || !x.cards)
    throw 0;

  const obj = (v) => (typeof v === 'object' && v ? v : {}),
    teks = (v) => (Array.isArray(v) ? v.filter((i) => typeof i === 'string') : []),
    daftar = (v) => (Array.isArray(v) ? v : []),
    sah = (a) => LANG[a.l] && typeof a.ok === 'boolean' && Number.isFinite(a.t);

  const cards = {};
  for (const [k, c] of Object.entries(x.cards))
    if (card(k) && ['due', 'iv', 'ef', 'rep', 'n', 'ok'].every((f) => Number.isFinite(c?.[f]))) cards[k] = c;

  const act = [
    ...daftar(x.act).filter(
      (a) => ['read', 'listen', 'speak', 'talk', 'exam', 'build', 'mix'].includes(a?.k) && sah(a)
    ),
    ...daftar(d.act).filter(
      (a) =>
        a?.k === 'mock' &&
        sah(a) &&
        Number.isFinite(a.p) &&
        UJIAN_MOCK[a.l]?.brand.some((m) => m[0] === a.brand)
    ),
    ...daftar(d.act).filter((a) => a?.k === 'write' && sah(a))
  ];

  const rencana = {};
  for (const l in LANG) {
    const p = d.rencana?.[l];
    if (p && [10, 20, 30].includes(p.menit) && Array.isArray(p.hari))
      rencana[l] = { menit: p.menit, hari: p.hari.filter((h) => h >= 0 && h < 7) };
  }

  const sesi = { ...obj(x.sesi) };
  if (!d.mig105)
    for (const id of 'en1 en7 en19 en42 en43 en44 en45 en46 en47 en48 en49 en50 en51 en52 en53 de1 de2 de7 de20 de33 de34 de35 de36 de37 de38 de39 de40 de41 de42 de43 ar1'.split(
      ' '
    ))
      if (sesi[id] >= 3 && sesi[id] < 8) sesi[id]++;

  return {
    app: 'fluenta',
    v: 1,
    skema: SKEMA,
    sesiV: 3,
    mig105: 1,
    lang: LANG[x.lang] ? x.lang : 'en',
    cards,
    log: x.log.filter(
      (a) => RULES.some((r) => r[0] === a?.r) && typeof a.ok === 'boolean' && Number.isFinite(a.t)
    ),
    act,
    name: typeof x.name === 'string' ? x.name.slice(0, 24) : '',
    tes: obj(x.tes),
    ujian: typeof x.ujian?.d === 'string' && typeof x.ujian.n === 'object' && x.ujian.n ? x.ujian : null,
    panen: teks(x.panen),
    beli: daftar(x.beli).filter((k) => TEMA[k]),
    tema: TEMA[x.tema] ? x.tema : 'malam',
    tulis: obj(x.tulis),
    panduan: !!x.panduan,
    catatan: obj(x.catatan),
    alasan: obj(x.alasan),
    libur: teks(x.libur),
    target: x.target,
    sesi,
    lemah: obj(d.lemah),
    rencana,
    asesmen: daftar(d.asesmen).filter(
      (a) => LANG[a?.l] && typeof a.lv === 'string' && [a.benar, a.total, a.t].every(Number.isFinite)
    ),
    lab: Object.fromEntries(
      Object.entries(d.lab || {}).filter(([k, v]) => RULES.some((r) => r[0] === k) && typeof v === 'string')
    )
  };
}

let pending;
async function load(f) {
  try {
    pending = clean(JSON.parse(await f.text()));
    $('pv').innerHTML =
      `<div class="box">Isi: ${pending.log.length} jawaban, ${Object.keys(pending.cards).length} kartu.<div class="row"><button onclick="apply(1)">Gabungkan</button><button onclick="apply(0)">Ganti data sekarang</button><button onclick="render()">Batal</button></div></div>`;
  } catch (e) {
    $('pv').textContent = 'File bukan backup Fluenta yang valid. Data tidak diubah.';
  }
}
function apply(merge) {
  if (merge) {
    const seen = new Set(S.log.map((x) => x.t + x.r));
    S.log = S.log.concat(pending.log.filter((x) => !seen.has(x.t + x.r))).sort((a, b) => a.t - b.t);
    S.cards = { ...pending.cards, ...S.cards };
  } else S = pending;
  save();
  render();
}
// Ganti bahasa: bersihkan sesi yang berjalan; pada kunjungan pertama ke suatu bahasa, buka halaman 'tawar'.
function choose(k) {
  const baru = !S.tes?.[k] && !S.log.some((x) => x.r.startsWith(k));
  TI = null;
  M = null;
  pi = 0;
  chat = [];
  E = null;
  S.lang = k;
  si = 0;
  url = null;
  P = null;
  save();
  go('home');
  if (baru) {
    S.tes = { ...S.tes, [k]: true };
    save();
    go('tawar');
  }
}
function menu(v) {
  const b = document.body.dataset;
  b.o = v ?? (b.o === '1' ? '0' : '1');
}
if (document.addEventListener) {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') menu('0');
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#nav,#mb')) menu('0');
  });
}
function render() {
  document.body.dataset.v = view;
  document.body.dataset.o = '0';
  document.body.dataset.l = S.lang;
  const items = [
    ['home', 'Beranda'],
    ['path', 'Kurikulum'],
    ['grammar', 'Tata bahasa'],
    ['vocab', 'Kosakata'],
    ['build', 'Susun'],
    ['test', 'Tes'],
    ['read', 'Baca'],
    ['listen', 'Dengar'],
    ['speak', 'Bicara'],
    ['nilai', 'Nilai'],
    ['srs', 'Review'],
    ['play', 'Percakapan'],
    ['exam', 'Ujian'],
    ['tutor', 'Tutor'],
    ['pass', 'Paspor'],
    ...(S.lang === 'ar' ? [['tasrif', 'Lab Arab']] : []),
    ['set', 'Data']
  ];
  $('nav').innerHTML =
    '<b>Fluenta</b>' +
    (view === 'pick'
      ? ''
      : `<button onclick="go('pick')">Ganti bahasa (${LANG[S.lang][0]})</button>` +
        items
          .map((i) => `<button class="${view === i[0] ? 'on' : ''}" onclick="go('${i[0]}')">${i[1]}</button>`)
          .join(''));
  $('main').innerHTML = V[view]();
}

// Bacaan orisinal Fluenta: [kalimat, arti, glos tiap kata]
const TEXT = {
  en: [
    [
      'The library opens early.',
      'Perpustakaan buka pagi.',
      'penanda tentu|perpustakaan|buka (lemma open, V-s)|awal, pagi'
    ],
    [
      'Rina has studied there since May.',
      'Rina belajar di sana sejak Mei.',
      'nama|auxiliary have|belajar (past participle study)|di sana|sejak|Mei'
    ]
  ],
  de: [
    [
      'Heute lerne ich im Park.',
      'Hari ini saya belajar di taman.',
      'hari ini|belajar (lernen, ich)|saya|di (in + dem, Dativ)|taman (der Park)'
    ],
    [
      'Ich bleibe lange, weil das Wetter schön ist.',
      'Saya lama di sana karena cuacanya indah.',
      'saya|tinggal (bleiben)|lama|karena|artikel netral|cuaca (das Wetter)|indah|adalah (sein), di akhir'
    ]
  ],
  ar: [
    [
      'قَرَأَ الطَّالِبُ الكِتَابَ',
      'Siswa itu membaca buku.',
      'fi’il madhi, akar ق ر أ|fa’il marfu’, akar ط ل ب|maf’ul bih manshub, akar ك ت ب'
    ],
    [
      'إِنَّ العِلْمَ نُورٌ',
      'Sesungguhnya ilmu itu cahaya.',
      'huruf taukid|isim inna manshub, akar ع ل م|khabar inna marfu’, akar ن و ر'
    ]
  ]
};
const oldCard = card;
card = (k) => {
  const [t, l, i, j] = k.split(':');
  if (t !== 'w') return oldCard(k);
  const x = TEXT[l]?.[i],
    w = x?.[0].split(' ')[j];
  return w && { l, f: w.replace(/[.,]/g, ''), b: x[2].split('|')[j] };
};
S.act = [];
const act = (k, ok) => {
  S.act.push({ k, l: S.lang, ok, t: Date.now() });
  save();
};
const bare = (s) => norm(s).replace(/[\u064B-\u0652]/g, '');
let si = 0,
  P,
  rec,
  url;
const line = () => TEXT[S.lang][si % TEXT[S.lang].length];
const pick = () =>
  `<div class="row">${TEXT[S.lang].map((_, i) => `<button class="${si === i ? 'on' : ''}" onclick="si=${i};url=null;render()">Kalimat ${i + 1}</button>`).join('')}</div>`;
V.read = () =>
  `<h1>Bacaan</h1><p><small>Teks orisinal Fluenta. Ketuk kata untuk artinya.</small></p>` +
  TEXT[S.lang]
    .map(
      (x, i) =>
        `<div class="box"><div class="row" dir="${S.lang === 'ar' ? 'rtl' : 'ltr'}">${x[0]
          .split(' ')
          .map((w, j) => `<button onclick="gloss(${i},${j})">${tx(w)}</button>`)
          .join('')}</div><details><summary>Terjemahan</summary>${x[1]}</details></div>`
    )
    .join('') +
  '<div id="gl"></div><button onclick="act(\'read\',true);this.textContent=\'Tercatat\';this.disabled=true">Selesai membaca</button>';
function gloss(i, j) {
  const k = `w:${S.lang}:${i}:${j}`,
    c = card(k);
  $('gl').innerHTML =
    `<div class="box">${tx(c.f)}: ${esc(c.b)}<br><button onclick="addCard('${k}');save();this.textContent='Tersimpan'">Simpan ke review</button></div>`;
  $('gl').scrollIntoView({ block: 'nearest' });
}
V.listen = () =>
  `<h1>Dikte</h1>${pick()}<div class="row"><select aria-label="Kecepatan" onchange="rate=+this.value">${[0.75, 1, 1.25].map((v) => `<option ${v === rate ? 'selected' : ''} value="${v}">${v}x</option>`).join('')}</select><button onclick="say(line()[0])">Putar</button><button onclick="say(line()[0],3)">Putar 3×</button></div><input id="d" dir="auto" style="width:100%" aria-label="Tulis yang terdengar"><div class="row"><button onclick="dict()">Periksa</button></div><div id="df"></div>`;
function dict() {
  const v = $('d').value;
  if (!v.trim()) return;
  const ok = bare(v) === bare(line()[0]);
  act('listen', ok);
  $('df').innerHTML = `<div class="box">${ok ? 'Tepat!' : 'Belum tepat.'}<br>${tx(line()[0])}</div>`;
}
V.speak = () =>
  `<h1>Bicara</h1>${pick()}<div class="box">${tx(line()[0])}</div><div class="row"><button onclick="say(line()[0])">Contoh</button><button id="rb" onclick="record()">Rekam</button><button onclick="recog()">Cek ucapan</button></div>${url ? `<button onclick="play()"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="currentColor"/></svg> Putar rekaman</button>` : ''}<p id="sf"></p><p><small>Rekaman tidak disimpan. Cek ucapan memakai layanan browser, yang bisa butuh internet dan mengirim suara ke server pembuat browser. Ini hanya mencocokkan kata, bukan menilai pelafalan.</small></p>`;
async function record() {
  if (rec) {
    rec.stop();
    return;
  }
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true }),
      ch = [];
    rec = new MediaRecorder(st);
    rec.ondataavailable = (e) => ch.push(e.data);
    rec.onstop = () => {
      st.getTracks().forEach((t) => t.stop());
      if (url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(new Blob(ch, { type: rec.mimeType }));
      rec = null;
      render();
    };
    rec.start();
    $('rb').textContent = 'Berhenti';
  } catch (e) {
    $('sf').textContent = 'Mikrofon tidak bisa dipakai. Izinkan akses mikrofon.';
  }
}
function recog() {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) {
    $('sf').textContent = 'Browser ini tidak mendukung. Pakai Rekam lalu bandingkan sendiri.';
    return;
  }
  const r = new R();
  r.lang = LANG[S.lang][1];
  r.onresult = (e) => {
    const h = e.results[0][0].transcript,
      got = bare(h).split(' '),
      miss = bare(line()[0])
        .split(' ')
        .filter((w) => !got.includes(w));
    act('speak', !miss.length);
    $('sf').innerHTML =
      `Terdengar: ${tx(h)}<br>${miss.length ? 'Kata terlewat: ' + tx(miss.join(' ')) : 'Semua kata cocok.'}`;
  };
  r.onerror = () => ($('sf').textContent = 'Pengenalan suara gagal. Coba lagi.');
  r.start();
  $('sf').textContent = 'Mendengarkan…';
}
V.test = () => {
  if (!P || P.l !== S.lang) {
    const v = VOCAB[S.lang].split('|').map((x) => x.split('='));
    P = {
      l: S.lang,
      i: 0,
      res: [],
      q: [
        ...rules()
          .filter((r, i, a) => a.findIndex((x) => x[1] === r[1]) === i)
          .map((r) => ({ r, f: r[8][0][0], a: r[8][0][1].split('|')[0], o: r[8][0][2].split(';') })),
        ...[0, 1, 2].map((i) => ({ f: v[i][0], a: v[i][1], o: [v[i + 3][1], v[(i + 4) % 6][1]] }))
      ]
    };
  }
  const q = P.q[P.i];
  if (!q) {
    const g = P.q.map((x, i) => [x, P.res[i]]),
      gr = g.filter((x) => x[0].r),
      miss = gr.find((x) => !x[1]),
      voc = g.filter((x) => !x[0].r && x[1]).length;
    return `<h1>Hasil</h1><div class="box">${gr.map((x) => `${x[0].r[1]} ${x[0].r[2]}: ${x[1] ? 'benar' : 'perlu latihan'}`).join('<br>')}<br>Kosakata: ${voc}/3</div><p>Saran: mulai dari <b>${(miss ? miss[0] : gr.at(-1)[0]).r[2]}</b>. Ini perkiraan singkat, bukan sertifikat CEFR.</p><button onclick="go('lesson','${(miss ? miss[0] : gr.at(-1)[0]).r[0]}')">Mulai</button> <button onclick="P=null;render()">Ulangi</button>`;
  }
  return `<h1>Tes penempatan</h1><p>Soal ${P.i + 1} dari ${P.q.length}</p><div class="box">${tx(q.f)}</div><div class="row">${
    q.o[0]
      ? [q.a, ...q.o]
          .sort(() => Math.random() - 0.5)
          .map((x) => `<button data-a="${esc(x)}" onclick="place(this.dataset.a)">${tx(x)}</button>`)
          .join('')
      : `<input id="p" dir="auto" aria-label="Jawaban"><button onclick="place($('p').value)">Jawab</button>`
  }</div><div class="row"><button onclick="place('')">Tidak tahu</button></div>`;
};
function place(v) {
  const q = P.q[P.i];
  P.res[P.i] = q.o[0] ? v === q.a : bare(v) === bare(q.a);
  P.i++;
  render();
}
V.tutor = () => {
  const w = rules()
    .map((r) => [r, S.log.filter((x) => x.r === r[0] && !x.ok).length])
    .filter((x) => x[1] && stat(x[0][0]) !== 'Dikuasai')
    .sort((a, b) => b[1] - a[1]);
  return (
    '<h1>Tutor</h1>' +
    (w.length
      ? w
          .slice(0, 3)
          .map(
            ([r, n]) =>
              `<div class="box"><b>${r[2]}</b> (${n} kali salah, ${r[4]})<br>${r[5]}<br>${tx(r[6][0])}<br><small>Hati-hati: ${r[7]}</small><div class="row"><button onclick="go('lesson','${r[0]}')">Latihan ulang</button></div></div>`
          )
          .join('')
      : '<p>Belum ada kesalahan yang perlu dibahas. Kerjakan latihan dulu.</p>')
  );
};
V.pass = () => {
  const n = (k) => S.act.filter((x) => x.l === S.lang && x.k === k && x.ok).length,
    f = (c) => (c >= 3 ? 'Terbukti' : c ? 'Berjalan' : 'Belum mulai');
  return `<h1>Paspor</h1><div class="scroll"><table><tr><th>Kompetensi</th><th>Status</th></tr>${rules()
    .map((r) => `<tr><td>${r[1]} ${r[2]}</td><td>${stat(r[0])}</td></tr>`)
    .join('')}${[
    ['Membaca', 'read'],
    ['Menyimak', 'listen'],
    ['Bicara', 'speak'],
    ['Percakapan', 'talk'],
    ['Menyusun kalimat', 'build'],
    ['Ujian level lulus', 'exam'],
    ['Menulis dan terjemahan', 'write']
  ]
    .map((x) => `<tr><td>${x[0]}</td><td>${f(n(x[1]))} (${n(x[1])})</td></tr>`)
    .join('')}</table></div>`;
};
const IRAB = [
  ['ذَهَبَ الوَلَدُ', 'ذَهَبَ: fi’il madhi, mabni fathah|الوَلَدُ: fa’il marfu’, dhammah'],
  ['البَيْتُ كَبِيرٌ', 'البَيْتُ: mubtada’ marfu’, dhammah|كَبِيرٌ: khabar marfu’, dhammah'],
  [
    'كَانَ الجَوُّ جَمِيلًا',
    'كَانَ: fi’il madhi naqish|الجَوُّ: isim kana marfu’|جَمِيلًا: khabar kana manshub, fathah'
  ],
  [
    'كِتَابُ الطَّالِبِ جَدِيدٌ',
    'كِتَابُ: mubtada’ marfu’, mudhaf|الطَّالِبِ: mudhaf ilaih majrur, kasrah|جَدِيدٌ: khabar marfu’'
  ]
];
const oldT = V.tasrif;
V.tasrif = () =>
  oldT() +
  `<h1>Analisis i’rab</h1><p><small>Hanya kalimat yang tersedia di daftar.</small></p>${IRAB.map((x) => `<details class="box"><summary>${tx(x[0])}</summary>${x[1].split('|').map(tx).join('<br>')}</details>`).join('')}`;

const oldApply = apply;
apply = (m) => {
  if (m) {
    const seen = new Set(S.act.map((x) => x.t + x.k));
    S.act = S.act.concat(pending.act.filter((x) => !seen.has(x.t + x.k)));
  }
  oldApply(m);
};

// Percakapan peran: [ucapan lawan bicara, kata kunci, petunjuk]
const PLAY = {
  en: [
    ['Hi! What would you like to eat?', 'like|have|want', 'I would like …'],
    ['Anything to drink?', 'water|tea|coffee|juice|no', 'tea, water, no …'],
    ['Cash or card?', 'cash|card', 'Card, please.']
  ],
  de: [
    ['Guten Tag! Was möchten Sie essen?', 'möchte|hätte|nehme', 'Ich möchte …'],
    ['Und zu trinken?', 'wasser|tee|kaffee|saft|nichts', 'Wasser, Tee …'],
    ['Zahlen Sie bar oder mit Karte?', 'bar|karte', 'Mit Karte, bitte.']
  ],
  ar: [
    ['مَاذَا تُرِيدُ؟', 'اريد', 'أُرِيدُ …'],
    ['وَمَاذَا تَشْرَبُ؟', 'ماء|شاي|قهوة|عصير', 'شَاي، مَاء …'],
    ['كَيْفَ تَدْفَعُ؟', 'نقدا|بالبطاقة', 'نَقْدًا']
  ]
};
var rate = 1;
let pi = 0,
  chat = [],
  E = null;
V.play = () => {
  const q = SC[sc][1][S.lang][pi];
  return `<h1>Percakapan</h1><div class="row">${SC.map((x, i) => `<button class="${sc === i ? 'on' : ''}" onclick="sc=${i};pi=0;chat=[];render()">${x[0]}</button>`).join('')}</div>${chat.map((c) => `<div class="box">${tx(c)}</div>`).join('')}${q ? `<div class="box"><b>${tx(q[0])}</b><br><small>Petunjuk: ${tx(q[2])}</small></div><input id="pl" dir="auto" style="width:100%" aria-label="Balasan" onkeydown="if(event.key==='Enter')reply()"><div class="row"><button onclick="reply()">Kirim</button></div><p id="pm"></p>` : '<p>Selesai.</p>'}<button onclick="pi=0;chat=[];render()">Mulai lagi</button><p><small>Balasan hanya dicek lewat kata kunci, bukan tata bahasanya.</small></p>`;
};
const plain = (x) =>
  bare(x)
    .replace(/[أإآ]/g, 'ا')
    .replace(/\u064B/g, '');
function reply() {
  const q = SC[sc][1][S.lang][pi],
    v = $('pl').value,
    w = plain(v).split(' ');
  if (!q[1].split('|').some((k) => w.includes(plain(k)))) {
    $('pm').textContent = 'Belum dipahami. Coba ikuti petunjuk.';
    return;
  }
  chat.push(q[0], 'Anda: ' + v);
  if (++pi === 3) act('talk', true);
  render();
}
V.exam = () => {
  if (!E || E.l !== S.lang) {
    return (
      '<h1>Ujian level</h1><p>Hanya menguji tata bahasa. Lulus minimal 80%.</p><div class="row">' +
      [...new Set(rules().map((r) => r[1]))]
        .map((v) => `<button onclick="startExam('${v}')">${v}</button>`)
        .join('') +
      '</div>'
    );
  }
  const q = E.q[E.i];
  if (!q) {
    const p = Math.round((E.n / E.q.length) * 100);
    return `<h1>${E.lv}: ${p}%</h1><p>${p >= 80 ? 'Lulus.' : 'Belum lulus.'} Benar ${E.n} dari ${E.q.length}.</p><button onclick="E=null;render()">Kembali</button>`;
  }
  return `<h1>Ujian ${E.lv}</h1><p>Soal ${E.i + 1}/${E.q.length}</p><div class="box">${tx(q[0])}</div><div class="row">${
    q[2]
      ? [q[1], ...q[2].split(';')]
          .sort(() => Math.random() - 0.5)
          .map((x) => `<button data-a="${esc(x)}" onclick="exam(this.dataset.a)">${tx(x)}</button>`)
          .join('')
      : `<input id="ex" dir="auto" aria-label="Jawaban"><button onclick="exam($('ex').value)">Jawab</button>`
  }</div>`;
};
function startExam(lv) {
  E = {
    l: S.lang,
    lv,
    i: 0,
    n: 0,
    q: rules()
      .filter((r) => r[1] === lv)
      .flatMap((r) => r[8].slice(0, 3))
  };
  render();
}
function exam(v) {
  const q = E.q[E.i];
  if (q[1].split('|').some((a) => (q[2] ? a === v : bare(a) === bare(v)))) E.n++;
  if (++E.i === E.q.length) {
    S.act.push({ k: 'exam', l: S.lang, lv: E.lv, ok: E.n / E.q.length >= 0.8, t: Date.now() });
    save();
  }
  render();
}

TEXT.en.push(
  ['I drink tea every morning.', 'Saya minum teh setiap pagi.', 'saya|minum|teh|setiap|pagi'],
  [
    'My friend lives near the mosque.',
    'Teman saya tinggal dekat masjid.',
    'milik saya|teman|tinggal (live)|dekat|penanda tentu|masjid'
  ]
);
TEXT.de.push(
  [
    'Ich trinke jeden Morgen Tee.',
    'Saya minum teh setiap pagi.',
    'saya|minum (trinken)|setiap (Akkusativ)|pagi (der Morgen)|teh (der Tee)'
  ],
  [
    'Mein Freund wohnt in der Stadt.',
    'Teman saya tinggal di kota.',
    'milik saya|teman (der Freund)|tinggal (wohnen)|di|artikel Dativ feminin|kota (die Stadt)'
  ]
);
TEXT.ar.push(
  [
    'ذَهَبَ الوَلَدُ إِلَى المَسْجِدِ',
    'Anak itu pergi ke masjid.',
    'fi’il madhi|fa’il marfu’|huruf jar|isim majrur'
  ],
  [
    'بَيْتُ الطَّالِبِ قَرِيبٌ',
    'Rumah siswa itu dekat.',
    'mubtada’ marfu’, mudhaf|mudhaf ilaih majrur|khabar marfu’'
  ]
);
const SC = [
  ['Memesan makanan', PLAY],
  [
    'Perkenalan',
    {
      en: [
        ['What is your name?', "name|am|i'm", 'My name is …'],
        ['Where are you from?', 'from|indonesia', 'I am from …'],
        ['What do you do?', 'student|work|teacher', 'I am a student.']
      ],
      de: [
        ['Wie heißen Sie?', 'heiße|bin|name', 'Ich heiße …'],
        ['Woher kommen Sie?', 'aus|indonesien', 'Ich komme aus …'],
        ['Was machen Sie?', 'student|studentin|arbeite|lehrer', 'Ich bin Student.']
      ],
      ar: [
        ['مَا اسْمُكَ؟', 'اسمي|انا', 'اِسْمِي …'],
        ['مِنْ أَيْنَ أَنْتَ؟', 'من', 'أَنَا مِنْ …'],
        ['مَا عَمَلُكَ؟', 'طالب|طالبة|مدرس|موظف', 'أَنَا طَالِبٌ']
      ]
    }
  ],
  [
    'Menanyakan arah',
    {
      en: [
        ['Where do you want to go?', 'station|library|mosque', 'The station, please.'],
        ['Walk or bus?', 'walk|bus', 'I will walk.'],
        ['Turn left after the bank. OK?', 'thank|thanks|ok', 'OK, thank you.']
      ],
      de: [
        ['Wohin möchten Sie?', 'bahnhof|bibliothek|moschee', 'Zum Bahnhof.'],
        ['Zu Fuß oder mit dem Bus?', 'fuß|bus', 'Zu Fuß.'],
        ['Nach der Bank links. Alles klar?', 'danke|ja|klar', 'Ja, danke.']
      ],
      ar: [
        ['إِلَى أَيْنَ تَذْهَبُ؟', 'المحطة|المكتبة|المسجد', 'إِلَى المَسْجِدِ'],
        ['مَاشِيًا أَمْ بِالحَافِلَةِ؟', 'ماشيا|بالحافلة', 'مَاشِيًا'],
        ['اِتَّجِهْ يَسَارًا. هَلْ فَهِمْتَ؟', 'نعم|شكرا', 'نَعَمْ، شُكْرًا']
      ]
    }
  ]
];
let sc = 0;
// Dalil: [Jurumiyah, arti, Mutammimah, arti, Alfiyah (dua syathr dipisah *), arti]. Kosong = tidak dikutip.
const DALIL = {
  ar1: [
    'المُبْتَدَأُ: هُوَ الِاسْمُ المَرْفُوعُ العَارِي عَنِ العَوَامِلِ اللَّفْظِيَّةِ',
    'Mubtada’ ialah isim marfu’ yang bebas dari amil lafzhi.',
    'المبتدأ هو: الاسم المرفوع العاري عن العوامل اللفظية وهو قسمان: ظاهر ومضمر',
    'Mubtada’ ada dua: isim zhahir dan dhamir.',
    'وَرَفَعُوا مُبْتَدَأً بِالِابْتِدَا * كَذَاكَ رَفْعُ خَبَرٍ بِالْمُبْتَدَا',
    'Mubtada’ dirafa’kan oleh ibtida’, khabar dirafa’kan oleh mubtada’.'
  ],
  ar2: [
    'الفَاعِلُ هُوَ: الِاسْمُ المَرْفُوعُ المَذْكُورُ قَبْلَهُ فِعْلُهُ',
    'Fa’il ialah isim marfu’ yang didahului fi’ilnya.',
    'هو الاسم المرفوع قبله فعل',
    'Fa’il: isim marfu’ yang sebelumnya ada fi’il.',
    'الفَاعِلُ الَّذِي كَمَرْفُوعَيْ أَتَى * زَيْدٌ مُنِيرًا وَجْهُهُ نِعْمَ الفَتَى',
    'Fa’il seperti dua isim marfu’ dalam contoh bait ini.'
  ],
  ar3: [
    'وَأَمَّا المَخْفُوضُ بِالإِضَافَةِ فَنَحْوُ قَوْلِكَ: غُلَامُ زَيْدٍ',
    'Yang majrur karena idhafah, contohnya “pelayan Zaid”.',
    'ويجب تجريد المضاف من التنوين كما في غلام زيد',
    'Mudhaf wajib dilepas dari tanwin.',
    'نُونًا تَلِي الإِعْرَابَ أَوْ تَنْوِينَا * مِمَّا تُضِيفُ احْذِفْ كَطُورِ سِينَا',
    'Buang nun setelah tanda i’rab atau tanwin dari mudhaf.'
  ],
  ar4: [
    'فَأَمَّا كَانَ وَأَخَوَاتُهَا فَإِنَّهَا تَرْفَعُ الِاسْمَ وَتَنْصِبُ الخَبَرَ',
    'Kana merafa’kan isim dan menashabkan khabar.',
    'فأما كان وأخواتها فإنها ترفع المبتدأ تشبيهاً بالفاعل ويسمى اسمها',
    'Kana merafa’kan mubtada’ (menjadi isimnya) menyerupai fa’il.',
    'تَرْفَعُ كَانَ المُبْتَدَا اسْمًا وَالخَبَرْ * تَنْصِبُهُ كَكَانَ سَيِّدًا عُمَرْ',
    'Kana merafa’kan isim dan menashabkan khabar.'
  ],
  ar5: [
    'وَأَمَّا إِنَّ وَأَخَوَاتُهَا فَإِنَّهَا تَنْصِبُ الِاسْمَ وَتَرْفَعُ الخَبَرَ',
    'Inna menashabkan isim dan merafa’kan khabar.',
    'وأما إن وأخواتها فتنصب المبتدأ ويسمى اسمها وترفع الخبر ويسمى خبرها',
    'Inna menashabkan isimnya dan merafa’kan khabarnya.',
    'لِإِنَّ أَنَّ لَيْتَ لَكِنَّ لَعَلّْ * كَأَنَّ عَكْسُ مَا لِكَانَ مِنْ عَمَلْ',
    'Inna dan saudaranya beramal kebalikan dari kana.'
  ],
  ar7: [
    'فَالِاسْمُ يُعْرَفُ بِالخَفْضِ وَالتَّنْوِينِ وَدُخُولِ الأَلِفِ وَاللَّامِ',
    'Isim dikenali dari khafadh, tanwin, dan alif lam.',
    'وأما المعرف بالأداة فهو المعرف بالألف واللام',
    'Yang ma’rifat dengan perangkat ialah yang ber-alif lam.',
    'أَلْ حَرْفُ تَعْرِيفٍ أَوِ اللَّامُ فَقَطْ * فَنَمَطٌ عَرَّفْتَ قُلْ فِيهِ النَّمَطْ',
    'Al, atau lam saja, adalah huruf ta’rif.'
  ],
  ar8: [
    '',
    '',
    'أما التأنيث فهو على ثلاثة أقسام تأنيث بالألف، وتأنيث بالتاء، وتأنيث بالمعنى',
    'Ta’nits ada tiga: dengan alif, ta, atau makna.',
    'عَلَامَةُ التَّأْنِيثِ تَاءٌ أَوْ أَلِفْ * وَفِي أَسَامٍ قَدَّرُوا التَّا كَالكَتِفْ',
    'Tanda muannats ialah ta atau alif; pada sebagian isim, ta’-nya dikira-kirakan.'
  ],
  ar9: [
    'وَأَمَّا الأَلِفُ فَتَكُونُ عَلَامَةً لِلرَّفْعِ فِي تَثْنِيَةِ الأَسْمَاءِ خَاصَّةً',
    'Alif menjadi tanda rafa’ khusus pada mutsanna.',
    'فأما المثنى: فيرفع بالألف وينصب ويجر بالياء المفتوح ما قبلها',
    'Mutsanna rafa’ dengan alif, nashab dan jar dengan ya.',
    'بِالأَلِفِ ارْفَعِ المُثَنَّى وَكِلَا * إِذَا بِمُضْمَرٍ مُضَافًا وُصِلَا',
    'Rafa’kan mutsanna dengan alif, juga kila bila bersambung dhamir.'
  ],
  ar10: [
    'النَّعْتُ تَابِعٌ لِلْمَنْعُوتِ فِي رَفْعِهِ وَنَصْبِهِ وَخَفْضِهِ، وَتَعْرِيفِهِ وَتَنْكِيرِهِ',
    'Na’at mengikuti man’ut dalam i’rab dan kedefinitan.',
    'والنعت يتبع المنعوت في رفعه ونصبه وخفضه وفي تعريفه وتنكيره',
    'Na’at mengikuti man’ut dalam i’rab dan kedefinitan.',
    'فَالنَّعْتُ تَابِعٌ مُتِمٌّ مَا سَبَقْ * بِوَسْمِهِ أَوْ وَسْمِ مَا بِهِ اعْتَلَقْ',
    'Na’at menyempurnakan kata sebelumnya lewat sifatnya atau sifat yang terkait.'
  ],
  ar11: [
    'الحَالُ هُوَ: الِاسْمُ المَنْصُوبُ المُفَسِّرُ لِمَا انْبَهَمَ مِنَ الهَيْئَاتِ',
    'Hal: isim manshub yang menjelaskan keadaan yang samar.',
    'الحال هو الاسم المنصوب المفسر لما انبهم من الهيئات إما من الفاعل',
    'Hal menjelaskan keadaan fa’il (atau maf’ul).',
    'الحَالُ وَصْفٌ فَضْلَةٌ مُنْتَصِبُ * مُفْهِمُ فِي حَالِ كَفَرْدًا أَذْهَبُ',
    'Hal ialah sifat tambahan yang manshub dan bermakna “dalam keadaan”.'
  ]
};
Object.assign(DALIL, {
  ar16: [
    '',
    '',
    'اسم الفاعل كضارب ومُكرم؛ فإن كان بأل عمل مطلقا',
    'Isim fa’il yang ber-al beramal tanpa syarat.',
    'كَفِعْلِهِ اسْمُ فَاعِلٍ فِي العَمَلِ * إِنْ كَانَ عَنْ مُضِيِّهِ بِمَعْزِلِ',
    'Isim fa’il beramal seperti fi’ilnya bila tidak bermakna lampau.'
  ],
  ar17: [
    '',
    '',
    'ويعمل عمل الفعل المبني للمفعول وشرط عمله كاسم الفاعل',
    'Isim maf’ul beramal seperti fi’il majhul, syaratnya seperti isim fa’il.',
    'وَكُلُّ مَا قُرِّرَ لِاسْمِ فَاعِلِ * يُعْطَى اسْمَ مَفْعُولٍ بِلَا تَفَاضُلِ',
    'Semua ketentuan isim fa’il berlaku bagi isim maf’ul.'
  ],
  ar18: [
    'المَصْدَرُ هُوَ: الِاسْمُ المَنْصُوبُ الَّذِي يَجِيءُ ثَالِثًا فِي تَصْرِيفِ الفِعْلِ',
    'Masdar: isim manshub yang muncul ketiga dalam tashrif.',
    'الأول: المصدر بشرط أن يحل محله فعل مع أن أو مع ما',
    'Masdar beramal bila bisa diganti fi’il dengan an atau ma.',
    'بِفِعْلِهِ المَصْدَرَ أَلْحِقْ فِي العَمَلْ * مُضَافًا أَوْ مُجَرَّدًا أَوْ مَعَ أَلْ',
    'Masdar beramal seperti fi’ilnya, baik mudhaf, tanpa al, maupun ber-al.'
  ],
  ar19: [
    '',
    '',
    'الاسم الموصول هو ما افتقر إلى صلة وعائد',
    'Isim maushul memerlukan shilah dan ‘a’id.',
    'مَوْصُولُ الِاسْمَاءِ الَّذِي الأُنْثَى الَّتِي * وَالْيَا إِذَا مَا ثُنِّيَا لَا تُثْبِتِ',
    'Isim maushul: alladzi, muannatsnya allati; ya dibuang saat mutsanna.'
  ]
});
function dalil(r) {
  if (!r || !r[0].startsWith('ar')) return '';
  const d = DALIL[r[0]];
  if (!d && +r[0].slice(2) >= 20 && r[4] !== 'DASAR_A0')
    return '<div class="box"><b>Dalil</b><br>Kutipan kitab untuk topik ini belum ditambahkan.</div>';
  if (!d)
    return '<div class="box"><b>Dalil</b><br>Topik ini tidak saya kutipkan dari Jurumiyah, Mutammimah, atau Alfiyah karena bukan pokok bahasan nahwu di ketiga kitab tersebut.</div>';
  return (
    '<h3>Dalil dari tiga kitab</h3>' +
    [
      ['Jurumiyah (Ibnu Ajurrum)', 0],
      ['Mutammimah (al-Haththab)', 2],
      ['Alfiyah (Ibnu Malik)', 4]
    ]
      .map(
        ([n, i]) =>
          `<div class="box"><b>${n}</b>${
            d[i]
              ? d[i]
                  .split(' * ')
                  .map((x) => `<div style="text-align:center">${tx(x)}</div>`)
                  .join('') + `<small>Makna: ${d[i + 1]}</small>`
              : '<small>Tidak ada bab khusus yang dikutip.</small>'
          }</div>`
      )
      .join('') +
    '<p><small>Cocokkan dengan kitab cetak atau guru. Sumber naskah tercantum di README.md; sebagian bait Alfiyah ditulis dari hafalan model.</small></p>'
  );
}

//EXTRA-END
