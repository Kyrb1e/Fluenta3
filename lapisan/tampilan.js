// Semua lapisan render, berurutan dari dalam ke luar. Urutannya memengaruhi hasil.

// dari content/gambar.js
const renderLama = render;
render = () => {
  renderLama();
  if (view === 'pick') return;
  $('nav').innerHTML =
    '<b>Fluenta</b>' +
    tombol(['pick', 'Bahasa: ' + LANG[S.lang][0]]) +
    MENU.map(
      ([g, a]) =>
        `<h4>${g}</h4>` +
        a
          .filter((x) => x[0] !== 'tasrif' || S.lang === 'ar')
          .map(tombol)
          .join('')
    ).join('') +
    '<h4>Lainnya</h4>' +
    tombol(['set', 'Data']);
};

// dari content/tumbuh.js
const renderPohon = render;
render = () => {
  renderPohon();
  if (view !== 'pick') $('main').innerHTML = atas() + $('main').innerHTML;
};

// dari content/fitur.js
const renderFitur = render;
render = () => {
  for (const l in ASLI) TEXT[l] = ASLI[l];
  if (view === 'listen' || view === 'speak') TEXT[S.lang] = kalimat();
  MENU[1][1] = [
    ['peran', 'Dialog peran'],
    ...(S.lang === 'ar'
      ? [
          ['tulis', 'Tulis huruf'],
          ['eja', 'Mengeja']
        ]
      : []),
    ...latihanDasar
  ];
  renderFitur();
  if (view === 'tulis')
    (document.fonts?.load("200px 'Fluenta Mushaf'", 'ا') || Promise.resolve()).then(siapkan);
};

// dari content/fitur.js
const renderPandu = render;
render = () => {
  renderPandu();
  if (view === 'home' && !S.panduan && !$('pandu')) panduan();
};

// dari content/semangat.js
const renderSemangat = render;
render = () => {
  TARGET = [5, 10, 20].includes(S.target) ? S.target : 10;
  renderSemangat();
};

// dari content/lanjut.js
const renderHuruf = render;
render = () => {
  const i = latihanDasar.findIndex((x) => x[0] === 'huruf');
  if (S.lang === 'en' && i < 0) latihanDasar.push(['huruf', 'Nama huruf']);
  if (S.lang !== 'en' && i >= 0) latihanDasar.splice(i, 1);
  renderHuruf();
};

// dari content/waktu.js
const renderIrab = render;
render = () => {
  const i = latihanDasar.findIndex((x) => x[0] === 'irab');
  if (S.lang === 'ar' && i < 0) latihanDasar.push(['irab', 'Latihan i’rab']);
  if (S.lang !== 'ar' && i >= 0) latihanDasar.splice(i, 1);
  renderIrab();
};

// dari content/lengkap.js
const renderLengkap = render;
render = () => {
  for (const [k, n, bahasa] of [
    ['tata', 'Latihan tata bahasa', ['en', 'de']],
    ['abjad', 'Nama huruf', ['de']],
    ['harakat', 'Latihan harakat', ['ar']]
  ]) {
    const i = latihanDasar.findIndex((x) => x[0] === k),
      mau = bahasa.includes(S.lang);
    if (mau && i < 0) latihanDasar.push([k, n]);
    if (!mau && i >= 0) latihanDasar.splice(i, 1);
  }
  renderLengkap();
};

// dari content/nahwu.js
const renderNahwu = render;
render = () => {
  for (const [k, n] of [
    ['nahwu', 'Nahwu'],
    ['shorof', 'Shorof']
  ]) {
    const i = latihanDasar.findIndex((x) => x[0] === k);
    if (S.lang === 'ar' && i < 0) latihanDasar.push([k, n]);
    if (S.lang !== 'ar' && i >= 0) latihanDasar.splice(i, 1);
  }
  renderNahwu();
};

// dari content/rapi.js
const renderRapi = render;
render = () => {
  renderRapi();
  if (view === 'pick') return;
  const nav = $('nav'),
    peta = {};
  nav.querySelectorAll('button').forEach((b) => {
    const m = (b.getAttribute('onclick') || '').match(/go\('(\w+)'\)/);
    if (m)
      peta[m[1]] = b.outerHTML
        .replace(/>Baca<\/button>/, '>Baca per kata</button>')
        .replace(/>Bacaan<\/button>/, '>Baca dan jawab</button>');
  });
  const ambil = (v) => {
    const h = peta[v] || '';
    delete peta[v];
    return h;
  };
  const atas = ambil('home'),
    ganti = ambil('pick'),
    data = ambil('set');
  const grup = KELOMPOK.map(([k, n, ids]) => ({ k, n, ids, isi: ids.map(ambil).join('') }));
  grup[2].isi += Object.values(peta).join('');
  nav.innerHTML =
    '<b>Fluenta</b>' +
    atas +
    `<button class="judul" onclick="go('path')">Mulai dari sini</button>` +
    grup
      .filter(
        (g) => g.isi && (g.k !== 'arab' || S.lang === 'ar' || BUKA.arab !== undefined || g.ids.includes(view))
      )
      .map((g) => {
        const b = !!BUKA[g.k] || g.ids.includes(view);
        return `<button class="judul" aria-expanded="${b}" onclick="lipat('${g.k}',this)">${g.n}<span>${tandaBuka(b)}</span></button><div class="isi"${b ? '' : ' hidden'}>${g.isi}</div>`;
      })
      .join('') +
    `<div class="kaki">${ganti}${data}</div>`;
};

// dari content/matang.js
const renderMatang = render;
render = () => {
  const a = document.activeElement,
    tanda = a?.getAttribute?.('onclick'),
    teks = a?.textContent;
  renderMatang();
  $('nav')
    .querySelectorAll('button.on')
    .forEach((b) => b.setAttribute('aria-current', 'page'));
  if (view === tampilLama) {
    const b =
      tanda &&
      [...$('main').querySelectorAll('button')].find(
        (x) => x.getAttribute('onclick') === tanda && x.textContent === teks
      );
    b?.focus({ preventScroll: true });
  } else if (tampilLama !== null) {
    const h = $('main').querySelector('h1');
    if (h) {
      h.tabIndex = -1;
      h.focus({ preventScroll: true });
    }
  }
  tampilLama = view;
};
