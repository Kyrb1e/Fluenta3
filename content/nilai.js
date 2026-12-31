// Nilai latihan tanpa LLM dan tanpa server.
// 1) Terjemahan: jawaban dibandingkan dengan kalimat acuan, toleran terhadap typo kecil dan urutan kata.
// 2) Rubrik: penilaian mandiri tulisan dengan empat kriteria, skor dihitung dari pilihan pengguna.
// 3) Umpan balik: daftar tips pendek yang ditulis manual, dipicu oleh kata yang terlewat dari acuan.
// 4) Bicara offline: transkripsi Whisper kecil di browser. Modul dimuat hanya saat tombol dipakai.
// Catatan: nilai yang tampil adalah perkiraan latihan, bukan penilaian resmi.

let NV = 'tulis',
  NT = 0,
  NB = 0,
  NJ = '',
  NREK = null,
  NSUARA = null;
const NBAHASA = { en: 'english', de: 'german', ar: 'arabic' };

// Jarak Levenshtein antara dua string.
function LEV(a, b) {
  const m = a.length,
    n = b.length;
  if (!m) return n;
  if (!n) return m;
  let p = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const c = [i];
    for (let j = 1; j <= n; j++) {
      c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    p = c;
  }
  return p[n];
}

// Membandingkan jawaban dengan acuan. Batas typo mengikuti panjang acuan.
function periksaJawaban(jawab, acuan) {
  const a = bare(jawab),
    b = bare(acuan);
  if (!a) return { status: 'kosong' };
  if (a === b) return { status: 'tepat' };
  const batas = b.length >= 20 ? 3 : b.length >= 10 ? 2 : 1;
  return LEV(a, b) <= batas ? { status: 'hampir' } : { status: 'salah' };
}

// Selisih kata memakai LCS: kata yang hilang dari jawaban, kata yang berlebih, dan urutan yang berbeda.
function selisihKata(jawab, acuan) {
  const a = bare(jawab).split(' ').filter(Boolean),
    b = bare(acuan).split(' ').filter(Boolean);
  const m = a.length,
    n = b.length;
  const T = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--)
    for (let j = n - 1; j >= 0; j--)
      T[i][j] = a[i] === b[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
  const hilang = [],
    lebih = [];
  let i = 0,
    j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else if (T[i + 1][j] >= T[i][j + 1]) lebih.push(a[i++]);
    else hilang.push(b[j++]);
  }
  while (i < m) lebih.push(a[i++]);
  while (j < n) hilang.push(b[j++]);
  const sama = [...a].sort().join() === [...b].sort().join();
  return { hilang, lebih, urutan: sama && a.join() !== b.join() };
}

// Umpan balik tersimpan. Kunci adalah kata dalam acuan yang sering terlewat, nilainya tips singkat.
// Daftar ini masih kecil dan ditulis manual.
const UMPAN = {
  en: {
    since: '"since" dipakai untuk titik awal waktu (sejak Mei), bukan lamanya.',
    has: 'Present perfect memakai has/have diikuti kata kerja bentuk ketiga.',
    the: 'Artikel "the" dipakai sebelum benda yang sudah jelas bagi pendengar.'
  },
  de: {
    weil: '"weil" membawa kalimat anak, sehingga kata kerja pindah ke akhir.',
    bleiben: 'bleiben berarti tinggal atau tetap. Untuk ich menjadi "bleibe".',
    das: 'Artikel "das" menandai kata benda netral seperti das Wetter.'
  },
  ar: {
    ال: 'Kata benda tertentu biasanya diawali ال.',
    كان: 'كان dipakai di awal kalimat untuk menunjukkan keadaan di masa lalu.'
  }
};

function umpanUntuk(jawab, acuan) {
  const bank = UMPAN[S.lang] || {};
  const a = bare(jawab).split(' '),
    b = bare(acuan).split(' ');
  const cocok = (ws, k) => ws.some((w) => w === k || (S.lang === 'ar' && w.startsWith(k)));
  return Object.entries(bank)
    .filter(([k]) => cocok(b, k) && !cocok(a, k))
    .map(([, t]) => t);
}

// Rubrik tulisan: empat kriteria, setiap kriteria punya empat tingkat (0 sampai 3).
const RUBRIK = [
  ['Isi', 'Menjawab semua bagian tugas tulisan.'],
  ['Kosakata', 'Memakai kata yang tepat dan tidak berulang-ulang.'],
  ['Tata bahasa', 'Susunan kata dan bentuk kata sudah benar.'],
  ['Kelengkapan', 'Jumlah kalimat sesuai permintaan.']
];
const RLEVEL = ['Belum terlihat', 'Sebagian', 'Cukup', 'Baik'];
const WPROMPT = {
  en: 'Tulis tiga kalimat dalam bahasa Inggris tentang rutinitas harianmu.',
  de: 'Tulis tiga kalimat dalam bahasa Jerman tentang kegiatanmu kemarin.',
  ar: 'Tulis tiga kalimat dalam bahasa Arab tentang keluargamu.'
};

function setInfo(h) {
  const e = $('nsf');
  if (e) e.innerHTML = h;
}

// Tampilan terjemahan.
function vTulis() {
  const list = TEXT[S.lang],
    x = list[NT % list.length];
  return (
    `<p><small>Terjemahkan kalimat ini. Pencocokan memaafkan huruf besar, tanda baca, harakat (untuk Arab), dan typo kecil.</small></p>` +
    `<div class="box">${tx(x[1])}</div>` +
    `<div class="row">${list.map((_, i) => `<button class="${NT === i ? 'on' : ''}" onclick="NT=${i};NJ='';render()">Soal ${i + 1}</button>`).join('')}</div>` +
    `<input id="tj" dir="auto" style="width:100%" aria-label="Terjemahan">` +
    `<div class="row"><button onclick="kirimTulis()">Periksa</button></div><div id="tf">${NJ}</div>`
  );
}

function kirimTulis() {
  const v = $('tj').value,
    list = TEXT[S.lang],
    x = list[NT % list.length];
  if (!v.trim()) {
    NJ = '<div class="box">Tulis jawabanmu dulu.</div>';
    render();
    $('tj').value = v;
    return;
  }
  const r = periksaJawaban(v, x[0]);
  const d = selisihKata(v, x[0]);
  const tips = umpanUntuk(v, x[0]);
  const ok = r.status === 'tepat';
  act('write', ok);
  const judul = { tepat: 'Tepat.', hampir: 'Hampir tepat. Periksa ejaan.', salah: 'Belum tepat.' }[r.status];
  let h = `<div class="box"><b>${judul}</b>`;
  if (!ok) {
    h += `<br>Jawaban: ${tx(x[0])}`;
    if (r.status === 'salah' && d.urutan) h += `<br>Kata sudah benar, tetapi urutannya belum.`;
    else if (r.status === 'salah' && d.hilang.length) h += `<br>Kata yang kurang: ${tx(d.hilang.join(' '))}`;
    if (r.status === 'salah' && !d.urutan && d.lebih.length)
      h += `<br>Kata yang berlebih: ${tx(d.lebih.join(' '))}`;
    if (r.status === 'salah') tips.forEach((t) => (h += `<br>${t}`));
  }
  h += '</div>';
  NJ = h;
  render();
  $('tj').value = v;
}

// Tampilan rubrik tulisan.
function vRubrik() {
  return (
    `<p><small>Tulis jawabanmu, lalu nilai sendiri dengan rubrik. Teks tidak disimpan di mana pun.</small></p>` +
    `<div class="box">${WPROMPT[S.lang]}</div>` +
    `<textarea id="wt" dir="auto" rows="5" style="width:100%" aria-label="Tulisan"></textarea>` +
    RUBRIK.map(
      ([n, d], i) =>
        `<div class="box"><b>${n}</b><br><small>${d}</small><div class="row">` +
        RLEVEL.map((l, k) => `<label><input type="radio" name="r${i}" value="${k}"> ${l}</label>`).join(' ') +
        `</div></div>`
    ).join('') +
    `<div class="row"><button onclick="hitungRubrik()">Hitung nilai</button></div><div id="rf"></div>`
  );
}

function hitungRubrik() {
  const pilih = RUBRIK.map((_, i) => {
    const c = document.querySelector(`input[name="r${i}"]:checked`);
    return c ? +c.value : null;
  });
  if (pilih.includes(null)) {
    $('rf').innerHTML = '<div class="box">Pilih satu tingkat untuk setiap kriteria.</div>';
    return;
  }
  const jumlah = pilih.reduce((a, b) => a + b, 0);
  const skor = Math.round((jumlah / (RUBRIK.length * 3)) * 50) / 10;
  act('write', skor >= 3);
  $('rf').innerHTML =
    `<div class="box"><b>Perkiraan nilai: ${skor} dari 5</b><br>` +
    RUBRIK.map(([n], i) => `${n}: ${RLEVEL[pilih[i]]}`).join('<br>') +
    `<br><small>Perkiraan latihan, bukan nilai resmi.</small></div>`;
}

// Tampilan bicara offline.
function vBicara() {
  const list = TEXT[S.lang],
    t = list[NB % list.length][0];
  return (
    `<p><small>Bacakan kalimat ini, lalu rekam. Model Whisper kecil dimuat saat pertama kali dipakai dan disimpan di browser. Rekaman diproses di perangkatmu, tetapi unduhan model membutuhkan internet.</small></p>` +
    `<div class="row">${list.map((_, i) => `<button class="${NB === i ? 'on' : ''}" onclick="NB=${i};render()">Kalimat ${i + 1}</button>`).join('')}</div>` +
    `<div class="box">${tx(t)}</div>` +
    `<div class="row"><button onclick="say(TEXT[S.lang][NB%TEXT[S.lang].length][0])">Contoh</button><button id="nb" onclick="rekamNilai()">Rekam</button></div>` +
    `<p id="nsf"></p>`
  );
}

// Memuat Whisper hanya sekali, saat diperlukan.
async function muatWhisper() {
  if (NSUARA) return NSUARA;
  const m = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.0.0/+esm');
  NSUARA = await m.pipeline('automatic-speech-recognition', 'Xenova/whisper-tiny');
  return NSUARA;
}

async function rekamNilai() {
  if (NREK) {
    NREK.stop();
    return;
  }
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ch = [];
    NREK = new MediaRecorder(st);
    NREK.ondataavailable = (e) => ch.push(e.data);
    NREK.onstop = async () => {
      st.getTracks().forEach((t) => t.stop());
      const blob = new Blob(ch, { type: NREK.mimeType });
      NREK = null;
      render();
      await transkripNilai(blob);
    };
    NREK.start();
    $('nb').textContent = 'Berhenti';
  } catch (e) {
    setInfo('Mikrofon tidak bisa dipakai. Izinkan akses mikrofon.');
  }
}

async function transkripNilai(blob) {
  setInfo('Memuat model dan mengenali suara…');
  let ctx;
  try {
    const buf = await blob.arrayBuffer();
    ctx = new AudioContext({ sampleRate: 16000 });
    const audio = await ctx.decodeAudioData(buf);
    const pcm = audio.getChannelData(0);
    const asr = await muatWhisper();
    const out = await asr(pcm, { language: NBAHASA[S.lang], task: 'transcribe' });
    periksaSuara(out.text || '');
  } catch (e) {
    setInfo('Gagal memproses suara. Periksa koneksi untuk unduhan pertama, lalu coba lagi.');
  } finally {
    if (ctx) ctx.close();
  }
}

// Membandingkan kata yang terdengar dengan kalimat target, sama seperti Cek ucapan di Bicara.
function periksaSuara(h) {
  const t = TEXT[S.lang][NB % TEXT[S.lang].length][0];
  const got = bare(h).split(' ');
  const miss = bare(t)
    .split(' ')
    .filter((w) => w && !got.includes(w));
  act('speak', !miss.length);
  setInfo(
    `Terdengar: ${tx(h)}<br>${miss.length ? 'Kata terlewat: ' + tx(miss.join(' ')) : 'Semua kata cocok.'}`
  );
}

V.nilai = () => {
  const tabs = [
    ['tulis', 'Terjemahan'],
    ['rubrik', 'Rubrik tulisan'],
    ['bicara', 'Bicara offline']
  ];
  const head = `<h1>Nilai latihan</h1><div class="row">${tabs
    .map(([k, l]) => `<button class="${NV === k ? 'on' : ''}" onclick="NV='${k}';render()">${l}</button>`)
    .join('')}</div>`;
  return head + { tulis: vTulis, rubrik: vRubrik, bicara: vBicara }[NV]();
};

// Pendaftaran: menu grup, ikon, dan data act 'write' (filter clean di tumbuh.js tidak mengenalnya).
IKON.nilai = '<path d="M4 4h16v16H4zM8 12l3 3 5-6"/>';
MENU[1][1].splice(4, 0, ['nilai', 'Nilai']);
