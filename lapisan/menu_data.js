// Semua lapisan V.set, berurutan dari dalam ke luar. Urutannya memengaruhi hasil.

// dari content/pasang.js
const setPasang = V.set;
V.set = () =>
  setPasang() +
  '<h2>Pasang aplikasi</h2>' +
  (matchMedia('(display-mode: standalone)').matches
    ? '<p>Fluenta sudah berjalan sebagai aplikasi.</p>'
    : tawaran
      ? '<div class="row"><button onclick="pasang()">Pasang Fluenta</button></div>'
      : location.protocol === 'file:'
        ? '<p>Pemasangan butuh server (http atau https), bukan membuka berkas langsung.</p>'
        : '<p>Buka menu browser, lalu pilih Instal aplikasi atau Tambahkan ke layar utama.</p>');

// dari content/aman.js
const setAsli = V.set;
V.set = () =>
  setAsli() +
  (mem
    ? ''
    : '<p>Cadangan otomatis dibuat setiap kali data diimpor.</p><div class="row"><button onclick="pulihkan()">Pulihkan cadangan terakhir</button></div>');

// dari content/suara_alami.js
const setSuara = V.set;
V.set = () =>
  setSuara() +
  '<h2>Suara natural</h2><p><small>Opsional, sekitar 60 MB per bahasa. Suara dibuat di perangkatmu. Bila gagal, dipakai suara browser. Arab masih memakai suara browser.</small></p>' +
  (location.protocol.startsWith('http')
    ? Object.entries(SUARA)
        .map(
          ([l, v]) =>
            `<div class="box"><b>${v[1]}</b><div class="row">${paAktif(l) ? `<button onclick="paHapus('${l}')">Hapus suara</button><button onclick="paCoba('${l}')">Coba dengar</button>` : `<button onclick="paUnduh('${l}')">Unduh suara natural</button>`}</div></div>`
        )
        .join('')
    : '<p>Perlu dijalankan lewat server (http atau https).</p>') +
  `<p id="pastatus" role="status">${esc(paStatus)}</p><details><summary>Kredit dan lisensi</summary><p>Mesin suara: Piper (rhasspy/piper). Pustaka browser: vits-web oleh Diffusion Studio (MIT). Fonemisasi: espeak-ng (GPL-3.0). Menjalankan model: ONNX Runtime Web (MIT).</p><p>Suara Inggris: dataset LJ Speech, domain publik. Suara Jerman: dataset Thorsten Voice, CC0.</p><p>Huruf Arab: Amiri (OFL). Pemeriksaan tulisan daring: <a href="https://languagetool.org" target="_blank" rel="noopener">LanguageTool</a>.</p></details>`;
