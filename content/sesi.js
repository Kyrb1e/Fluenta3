// Sesi A0: 12 langkah per sesi (batas 8 sampai 16). Soal salah diulang sampai benar.
let N = null;

const TARGET_SESI = 12,
  kocok = (a) => [...a].sort(() => Math.random() - 0.5);
const lain = (semua, benar) => kocok([...new Set(semua)].filter((x) => x !== benar)).slice(0, 3);
const pilih = (t, a, semua, x = {}) => ({ t, a, o: kocok([a, ...lain(semua, a)]), ...x });
const acakSatu = (a) => a[Math.floor(Math.random() * a.length)],
  polos = (s) => s.replace(/[.,!?؟،]/g, ''),
  pecah = (s) => s.split(' ');
const jumlahKenalan = (r) => Math.ceil(r[12].w.length / 6);
const namaSesi = (id) => {
  const n = jumlahKenalan(RULES.find((r) => r[0] === id));
  return [
    ...Array.from({ length: n }, (_, i) => 'Kenalan ' + (i + 1)),
    'Menyimak',
    'Mencocokkan',
    'Susun kalimat',
    'Bicara',
    'Ulangan'
  ];
};

// Semua jenis latihan. g = kata yang sedang dilatih.
function pembuat(r, g) {
  const d = r[12],
    w = d.w,
    K = w.map((x) => x[0]),
    A = w.map((x) => x[1]),
    latin = S.lang !== 'ar';
  const kal = (KAL7[r[0]] || [r[6], ...d.dialog]).filter((x) => pecah(x[0]).length > 1),
    KK = kal.map((x) => x[0]),
    KA = kal.map((x) => x[1]),
    semua = KK.flatMap(pecah).map(polos);
  const W = () => acakSatu(g),
    C = () => acakSatu(kal),
    unik = (k) =>
      kocok(g)
        .filter((x, i, a) => a.findIndex((y) => y[1] === x[1]) === i)
        .slice(0, k);
  const huruf = (min) => acakSatu(g.filter((x) => latin && new RegExp(`^\\p{L}{${min},9}$`, 'u').test(x[0])));
  const ubin = (a, bank, x) => {
    const p = pecah(a);
    return {
      a,
      ubin: kocok([
        ...p,
        ...lain(
          bank.flatMap(pecah).filter((k) => !p.includes(k)),
          ''
        ).slice(0, 2)
      ]),
      susun: 1,
      ...x
    };
  };
  const pasang = (u, x = {}) =>
    u.length < 3
      ? null
      : {
          t: 'Pasangkan dengan artinya.',
          cocok: u,
          kanan: kocok(u.map((y) => y[1])),
          beres: [],
          a: '',
          ...x
        };
  const rumpang = () => {
    const x = C(),
      p = pecah(x[0]),
      i = Math.floor(Math.random() * p.length);
    return { x, a: polos(p[i]), t: p.map((v, j) => (j === i ? '___' : v)).join(' ') };
  };
  const tebak = (x, y, ya, extra) => ({ a: ya ? 'Benar' : 'Salah', o: ['Benar', 'Salah'], ...extra });
  return {
    arti: () => {
      const x = W();
      return pilih(`Apa arti “${x[0]}”?`, x[1], A, { s: x[0] });
    },
    kata: () => {
      const x = W();
      return pilih(`Pilih kata untuk “${x[1]}”.`, x[0], K);
    },
    dengarArti: () => {
      const x = W();
      return pilih('Dengarkan, lalu pilih artinya.', x[1], A, { s: x[0], auto: 1 });
    },
    dengarKata: () => {
      const x = W();
      return pilih('Kata mana yang kamu dengar?', x[0], K, { s: x[0], auto: 1 });
    },
    benarSalah: () => {
      const x = W(),
        ya = Math.random() < 0.5;
      return tebak(x, 0, ya, { t: `“${x[0]}” berarti “${ya ? x[1] : lain(A, x[1])[0]}”.`, s: x[0] });
    },
    dengarBS: () => {
      const x = W(),
        ya = Math.random() < 0.5;
      return tebak(x, 0, ya, {
        t: `Dengarkan. Artinya “${ya ? x[1] : lain(A, x[1])[0]}”?`,
        s: x[0],
        auto: 1
      });
    },
    cocok: () => pasang(unik(4)),
    cocokSuara: () => pasang(unik(4), { t: 'Pasangkan suara dengan artinya.', suara: 1 }),
    cocokKalimat: () => pasang(kocok(kal).slice(0, 3)),
    pasanganSalah: () => {
      const u = unik(4);
      if (u.length < 3) return null;
      const a = u[0][0] + ' = ' + lain(A, u[0][1])[0];
      return {
        t: 'Pasangan mana yang salah?',
        a,
        o: kocok([a, ...u.slice(1).map((x) => x[0] + ' = ' + x[1])])
      };
    },
    takDisebut: () => {
      const u = unik(4);
      return u.length < 4
        ? null
        : {
            t: 'Kata mana yang tidak disebut?',
            a: u[3][0],
            o: kocok(u.map((x) => x[0])),
            s: u
              .slice(0, 3)
              .map((x) => x[0])
              .join('. '),
            auto: 1
          };
    },
    eja: () => {
      const x = huruf(3);
      return (
        x && {
          t: `Susun huruf untuk “${x[1]}”.`,
          a: x[0],
          ubin: kocok([...x[0]]),
          s: x[0],
          susun: 1,
          huruf: 1
        }
      );
    },
    hurufHilang: () => {
      const x = huruf(4);
      if (!x) return null;
      const i = 1 + Math.floor(Math.random() * (x[0].length - 1));
      return pilih(`${x[0].slice(0, i)}_${x[0].slice(i + 1)}`, x[0][i], [...'aeiourstnlhdm'], {
        sub: 'Huruf yang hilang: ' + x[1]
      });
    },
    ketik: () => {
      if (!latin) return null;
      const x = W();
      return { t: 'Ketik yang kamu dengar.', a: x[0], alt: [x[0]], s: x[0], auto: 1 };
    },
    tulis: () => {
      if (!latin) return null;
      const x = W();
      return { t: `Ketik kata untuk “${x[1]}”.`, a: x[0], alt: [x[0]] };
    },
    susun: () => {
      const x = C();
      return ubin(x[0], KK, { t: 'Susun: ' + x[1], s: x[0] });
    },
    terjemah: () => {
      const x = C();
      return ubin(x[1], KA, { t: 'Terjemahkan: ' + x[0], s: x[0], putar: 1 });
    },
    dengarSusun: () => {
      const x = C();
      return ubin(x[0], KK, { t: 'Susun yang kamu dengar.', s: x[0], putar: 1, auto: 1 });
    },
    artiKalimat: () => {
      const x = C();
      return pilih(x[0], x[1], KA, { sub: 'Apa artinya?', s: x[0] });
    },
    pilihKalimat: () => {
      const x = C();
      return pilih(`Kalimat untuk “${x[1]}”`, x[0], KK);
    },
    urutan: () => {
      const x = C(),
        p = pecah(x[0]);
      if (p.length < 3) return null;
      const o = new Set([x[0]]);
      for (let i = 0; i < 20 && o.size < 3; i++) o.add(kocok(p).join(' '));
      return { t: 'Susunan mana yang benar?', sub: x[1], a: x[0], o: kocok([...o]) };
    },
    lengkapi: () => {
      const { x, a, t } = rumpang();
      return pilih(t, a, semua, { sub: x[1] });
    },
    dengarLengkapi: () => {
      const { x, a, t } = rumpang();
      return pilih(t, a, semua, { sub: 'Dengarkan, lalu lengkapi.', s: x[0], auto: 1 });
    },
    ketikRumpang: () => {
      if (!latin) return null;
      const { x, a, t } = rumpang();
      return { t, sub: 'Ketik kata yang hilang: ' + x[1], a, alt: [a], s: x[0], auto: 1 };
    },
    kataSalah: () => {
      const x = C(),
        p = pecah(x[0]),
        i = Math.floor(Math.random() * p.length),
        c = semua.filter((y) => !p.some((z) => norm(z) === norm(y)));
      if (!c.length) return null;
      const a = acakSatu(c),
        baru = p.map((v, j) => (j === i ? a : v));
      return {
        t: baru.join(' '),
        sub: 'Ketuk kata yang salah. Arti seharusnya: ' + x[1],
        a,
        o: [...new Set(baru)]
      };
    },
    balas: () => {
      const p = [];
      for (let i = 0; i + 1 < d.dialog.length; i += 2) p.push([d.dialog[i], d.dialog[i + 1]]);
      if (!p.length) return null;
      const [x, y] = acakSatu(p);
      return pilih(x[0], y[0], p.map((z) => z[1][0]).concat(KK), { sub: 'Pilih balasannya.', s: x[0] });
    },
    ucapKata: () => {
      const x = W();
      return { t: 'Ucapkan:', a: x[0], s: x[0], bicara: 1 };
    },
    ucapKalimat: () => {
      const x = C();
      return { t: 'Ucapkan:', a: x[0], s: x[0], bicara: 1 };
    },
    pelajaran: () => {
      const q = acakSatu(r[8]),
        a = q[1].split('|')[0];
      return { t: q[0], a, alt: q[1].split('|'), o: q[2] ? kocok([a, ...q[2].split(';')]) : null, s: q[4] };
    }
  };
}

const CAMPUR = {
  kenalan: 'benarSalah cocok eja terjemah dengarKata hurufHilang cocokSuara kata pasanganSalah ketik',
  Menyimak: 'dengarArti dengarSusun dengarKata cocokSuara dengarBS ketik dengarLengkapi takDisebut',
  Mencocokkan: 'cocok benarSalah cocokKalimat pasanganSalah cocokSuara arti hurufHilang eja',
  'Susun kalimat': 'susun lengkapi terjemah urutan kataSalah balas artiKalimat pilihKalimat',
  Bicara: 'ucapKata ucapKalimat dengarKata ucapKalimat ucapKata artiKalimat',
  Ulangan:
    'tulis susun cocok dengarSusun pelajaran kataSalah eja ketikRumpang pasanganSalah balas terjemah takDisebut'
};

// Isi sampai 12 dengan bergiliran antarjenis, tanpa soal kembar atau jenis sama berurutan
function campur(buat, daftar, jumlah, awal) {
  const q = [],
    ada = new Set(awal.map((x) => x.t + x.a));
  let urut = kocok(daftar);
  for (let i = 0; q.length < jumlah && i < 300; i++) {
    const x = buat[urut[i % urut.length]]();
    if (!x) continue;
    const k = x.t + x.a + (x.s || '') + (x.cocok ? x.cocok.join() : '');
    if (ada.has(k)) continue;
    ada.add(k);
    q.push(x);
  }
  return q;
}
function isiSesi(r, n) {
  const w = r[12].w,
    k = jumlahKenalan(r);
  if (n < k) {
    const h = Math.ceil(w.length / k),
      g = w.slice(n * h, (n + 1) * h),
      buat = pembuat(r, g);
    const awal = g.flatMap((x) => [
      { kenal: x },
      pilih(
        `Apa arti “${x[0]}”?`,
        x[1],
        w.map((y) => y[1]),
        { s: x[0] }
      )
    ]);
    return [...awal, ...campur(buat, pecah(CAMPUR.kenalan), Math.max(0, TARGET_SESI - awal.length), awal)];
  }
  const nama = namaSesi(r[0])[n];
  return campur(pembuat(r, w), pecah(CAMPUR[nama]), TARGET_SESI, []);
}

function suara() {
  const x = N?.q[0];
  if (x?.auto) say(x.s);
}
function mulaiSesi(n) {
  const q = isiSesi(cur, n);
  N = { id: cur[0], n, q, total: q.length, selesai: 0, salah: 0, combo: 0, isi: [] };
  render();
  suara();
}
// Satu pintu untuk hasil tiap soal sesi.
function catat(ok) {
  const x = N.q[0],
    r = cari(x.asal || N.id),
    kata = (w) => w[0] === x.s || w[0] === x.a,
    i = r?.[12] ? r[12].w.findIndex(kata) : -1,
    sebelum = S.log.length,
    ketikan = $('in')?.value || '';
  // Kata yang salah masuk antrean review.
  if (!ok && i >= 0) {
    const c = addCard('k:' + r[0] + ':' + i);
    if (c.n) {
      c.lupa = (c.lupa || 0) + 1;
      c.lama ||= c.iv;
      c.rep = 0;
      c.iv = 0;
    }
    c.due = Date.now() + 6e5;
  }
  // Bobot kata lemah untuk ulangan adaptif.
  if (i >= 0) {
    S.lemah ||= {};
    const k = r[0] + '|' + r[12].w[i][0],
      n = Math.max(0, Math.min(4, (S.lemah[k] || 0) + (ok ? -1 : 2)));
    n ? (S.lemah[k] = n) : delete S.lemah[k];
  }
  N.fb = { ok };
  N.pesan = '';
  N.combo = ok ? N.combo + 1 : 0;
  if (!ok) N.salah++;
  S.log.push({ r: cur[0], ok, t: Date.now() });
  save();
  if (!x.bicara)
    tandai(sebelum, x.o || x.susun || x.cocok ? 'pilih' : 'ketik', x.t + (x.a || ''), ketikan, x.a || '');
}
function cek(v) {
  const x = N.q[0];
  if (N.fb || !String(v).trim()) return;
  const b = (s) => norm(s).replace(/[\u064B-\u0652]/g, '');
  catat(x.o || x.susun ? norm(v) === norm(x.a) : x.alt.some((a) => b(a) === b(v)));
  render();
}
function tutup() {
  N.pesan = '';
  N.fb = null;
  N.isi = [];
  N.kiri = null;
  if (!N.q.length) {
    S.sesi ||= {};
    S.sesi[N.id] = Math.max(S.sesi[N.id] || 0, N.n + 1);
    save();
  }
  render();
  suara();
}
function lanjut() {
  const x = N.q.shift();
  if (x.kenal || N.fb?.ok) N.selesai++;
  else N.q.push(x);
  tutup();
}
function lewati() {
  N.q.shift();
  N.selesai++;
  tutup();
}
function ubin(i, buang) {
  if (N.fb) return;
  if (buang) N.isi.splice(i, 1);
  else N.isi.push(i);
  render();
}
function pasang(sisi, i) {
  const x = N.q[0];
  if (N.fb) return;
  if (sisi === 0) {
    N.kiri = i;
    N.pesan = '';
    if (x.suara) say(x.cocok[i][0]);
    return render();
  }
  if (N.kiri == null) return;
  if (x.cocok[N.kiri][1] === x.kanan[i]) {
    x.beres.push(N.kiri);
    if (x.beres.length === x.cocok.length) catat(true);
  } else {
    N.pesan = 'Belum pas, coba pasangan lain.';
    N.salah++;
  }
  N.kiri = null;
  render();
}
const DIGIT = {
  en: '1 one,2 two,3 three,4 four,5 five,6 six,7 seven,8 eight,9 nine,10 ten,11 eleven,12 twelve,13 thirteen,14 fourteen,15 fifteen,16 sixteen,20 twenty,30 thirty,40 forty,50 fifty,100 one hundred',
  de: '1 eins,2 zwei,3 drei,4 vier,5 fünf,6 sechs,7 sieben,8 acht,9 neun,10 zehn,11 elf,12 zwölf,13 dreizehn,14 vierzehn,15 fünfzehn,16 sechzehn,17 siebzehn,18 achtzehn,19 neunzehn,20 zwanzig'
};
const rata = (s) => {
  const m = Object.fromEntries(
    (DIGIT[S.lang] || '').split(',').map((x) => [x.split(' ')[0], x.slice(x.indexOf(' ') + 1)])
  );
  return norm(String(s).replace(/\d+/g, (d) => m[d] || d)).replace(/[\u064B-\u0652\u0670-]/g, '');
};
function rekam() {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) {
    N.pesan = 'Browser ini tidak mendukung pengenalan suara. Tekan Lewati.';
    return render();
  }
  const s = new R(),
    x = N.q[0];
  s.lang = LANG[S.lang][1];
  s.onresult = (e) => {
    if (N?.q[0] !== x || N.fb) return;
    const t = e.results[0][0].transcript;
    if (rata(t) === rata(x.a)) catat(true);
    else N.pesan = 'Terdengar: ' + t + '. Coba lagi.';
    render();
  };
  s.onerror = () => {
    if (N) {
      N.pesan = 'Suara tidak tertangkap. Periksa izin mikrofon.';
      render();
    }
  };
  N.pesan = 'Mendengarkan…';
  render();
  s.start();
}

function catatan(r) {
  const d = r[12];
  return `<details class="box"><summary>Catatan: penjelasan, kosakata, dialog</summary><p>${tx(r[5])}</p><ul>${(DALAM_A0[r[0]] || []).map((x) => `<li>${tx(x)}</li>`).join('')}</ul><div class="scroll"><table>${d.w.map((x) => `<tr><td>${tx(x[0])}</td><td>${esc(x[1])}</td></tr>`).join('')}</table></div>${d.dialog.map((x) => `<p>${tx(x[0])}<br><small>${esc(x[1])}</small></p>`).join('')}<p><b>Tips:</b> ${tx(d.tip)}</p><p><b>Kesalahan umum:</b> ${tx(r[7])}</p></details>${kotak(r[0], 'Catatan pelajaran', 'Tulis dengan bahasamu sendiri. Tersimpan otomatis.')}`;
}
function soalHTML(x) {
  const mati = N.fb ? 'disabled' : '';
  if (x.kenal)
    return `<div class="box">Kata baru<h2>${tx(x.kenal[0])}</h2>${esc(x.kenal[1])}<br><button onclick="say(N.q[0].kenal[0])">Dengar</button></div><button onclick="lanjut()">Lanjut</button>`;
  let b =
    `<p class="tanya">${tx(x.t)}</p>${x.sub ? `<p><small>${esc(x.sub)}</small></p>` : ''}` +
    (x.s && !x.bicara && (!x.susun || x.putar) ? '<button onclick="say(N.q[0].s)">Putar suara</button>' : '');
  if (x.cocok) {
    const off = (i) => (x.beres.includes(i) ? 'disabled style="opacity:.35"' : '');
    b += `<div class="opsi" style="display:flex;gap:10px"><div style="flex:1">${x.cocok.map((k, i) => `<button class="item" ${off(i)} ${N.kiri === i ? 'style="outline:2px solid #ffd98a"' : ''} onclick="pasang(0,${i})">${x.suara ? 'Suara ' + (i + 1) : tx(k[0])}</button>`).join('')}</div><div style="flex:1">${x.kanan.map((a, i) => `<button class="item" ${off(x.cocok.findIndex((k) => k[1] === a))} onclick="pasang(1,${i})">${esc(a)}</button>`).join('')}</div></div>`;
  } else if (x.bicara)
    b += `<div class="opsi"><h2>${tx(x.a)}</h2><button onclick="say(N.q[0].a)">Contoh suara</button> <button ${mati} onclick="rekam()">Mulai bicara</button></div>`;
  else if (x.susun)
    b += `<div class="opsi"><div class="box" dir="auto">${N.isi.map((j, i) => `<button ${mati} onclick="ubin(${i},1)">${tx(x.ubin[j])}</button>`).join(' ') || 'Ketuk sesuai urutan.'}</div><div class="row" dir="auto">${x.ubin.map((k, j) => (N.isi.includes(j) ? '' : `<button ${mati} onclick="ubin(${j})">${tx(k)}</button>`)).join('')}</div></div><div class="kendali"><button ${mati} onclick="cek(N.isi.map(j=>N.q[0].ubin[j]).join(N.q[0].huruf?'':' '))">Periksa</button></div>`;
  else if (x.o)
    b += `<div class="opsi">${x.o.map((o, i) => `<button class="item" ${mati} onclick="cek(N.q[0].o[${i}])">${tx(o)}</button>`).join('')}</div>`;
  else
    b += `<div class="opsi"><input id="in" dir="auto" aria-label="Jawaban" ${mati} onkeydown="if(event.key==='Enter')cek(this.value)"><button ${mati} onclick="cek($('in').value)">Periksa</button></div>`;
  b += `<p>${esc(N.pesan || '')}</p>`;
  if (N.fb)
    b += `<div class="box"><b>${N.fb.ok ? (N.combo > 2 ? 'Benar, ' + N.combo + ' beruntun.' : 'Benar.') : 'Belum tepat.'}</b>${N.fb.ok ? '' : '<br>Jawaban: ' + tx(x.a) + '<br>Soal ini akan muncul lagi.'}</div><button onclick="lanjut()">Lanjut</button>`;
  else if (x.bicara) b += '<div class="kendali"><button onclick="lewati()">Lewati</button></div>';
  return b;
}
