// v125 (roadmap v108 tahap 1): Laboratorium bahasa. Semua kalimat diambil dari materi unit yang dipilih.
const LAB_TAB = { baca: 'Baca', susun: 'Kalimat', dengar: 'Dengar', tulis: 'Tulis', bicara: 'Bicara' };
let lab = { tab: 'baca', id: '', i: 0, mode: 'bantu', url: null, rec: null, pakai: [] };
const labUnit = () => rules().find((r) => r[0] === lab.id) || rules().find((r) => r[12]);
const labBank = () => {
  const r = labUnit();
  return [...r[12].dialog, ...(KAL7[r[0]] || [])].filter((x) => x[0].includes(' '));
};
const labKal = () => {
  const b = labBank();
  return b[lab.i % b.length];
};
const labKata = (w) => w.replace(/[.,!?؟،«»"]/g, '');
function labSet(o) {
  if (lab.rec) lab.rec.stop();
  if (lab.url) URL.revokeObjectURL(lab.url);
  Object.assign(lab, { url: null, pakai: [] }, o);
  render();
}
function labArti(j) {
  const w = labKata(labKal()[0].split(' ')[j]),
    x = labUnit()[12].w.find((x) => bare(x[0]).split(' ').includes(bare(w)));
  $('lh').textContent = w + ': ' + (x ? x[0] + ' = ' + x[1] : 'tidak ada di daftar kata unit ini');
}
function labPilih(j) {
  lab.pakai.push(j);
  render();
}
function labCekSusun() {
  const t = labKal()[0],
    ok = bare(lab.pakai.map((j) => t.split(' ')[j]).join(' ')) === bare(t);
  act('build', ok);
  $('lh').innerHTML = ok ? 'Benar.' : 'Belum sama. Kalimat acuan: ' + tx(t);
}
function labDikte() {
  const t = labKal()[0],
    v = $('li').value;
  if (!v.trim()) return;
  const a = bare(v).split(' '),
    kurang = bare(t)
      .split(' ')
      .filter((w) => {
        const n = a.indexOf(w);
        if (n < 0) return true;
        a.splice(n, 1);
        return false;
      });
  const ok = bare(v) === bare(t);
  act('listen', ok);
  $('lh').innerHTML =
    (ok
      ? 'Tepat.'
      : kurang.length
        ? 'Kata yang belum tepat: ' + tx(kurang.join(', '))
        : 'Semua kata ada, tetapi urutan atau jumlahnya berbeda.') +
    '<br>' +
    tx(t) +
    '<br>' +
    esc(labKal()[1]);
}
const labKunci = () => 'fluenta-tulis-' + labUnit()[0];
function labTulis() {
  const v = $('lt').value;
  try {
    localStorage.setItem(labKunci(), v);
  } catch (e) {}
  const w = labUnit()[12].w.slice(0, 5),
    ada = w.filter((x) => bare(v).includes(bare(x[0])));
  act('write', ada.length >= 3);
  $('lh').innerHTML =
    `Kata sasaran terpakai: ${ada.length} dari ${w.length}. Tata bahasa dan makna tidak diperiksa otomatis; bandingkan sendiri dengan contoh di tab Baca.`;
}
async function labRekam() {
  if (lab.rec) {
    lab.rec.stop();
    return;
  }
  try {
    const s = await navigator.mediaDevices.getUserMedia({ audio: true }),
      m = new MediaRecorder(s),
      isi = [];
    m.ondataavailable = (e) => isi.push(e.data);
    m.onstop = () => {
      s.getTracks().forEach((t) => t.stop());
      lab.rec = null;
      lab.url = URL.createObjectURL(new Blob(isi, { type: m.mimeType }));
      if (view === 'lab') render();
    };
    m.start();
    lab.rec = m;
    render();
  } catch (e) {
    $('lh').textContent = 'Mikrofon tidak bisa dipakai. Izinkan akses mikrofon di browser.';
  }
}
V.lab = () => {
  if (!labUnit()?.[0].startsWith(S.lang)) lab.id = '';
  const r = labUnit(),
    t = labKal(),
    dir = S.lang === 'ar' ? 'rtl' : 'ltr',
    kata = t[0].split(' ');
  const putar = '<button onclick="say(labKal()[0])">Putar</button>',
    lanjut = '<button onclick="labSet({i:lab.i+1})">Kalimat berikutnya</button>';
  const isi = {
    baca: () =>
      `<div class="row">${[
        ['pandu', 'Terpandu'],
        ['bantu', 'Dibantu'],
        ['imersi', 'Tanpa bantuan']
      ]
        .map(
          ([k, n]) =>
            `<button class="${lab.mode === k ? 'on' : ''}" onclick="labSet({mode:'${k}'})">${n}</button>`
        )
        .join(
          ''
        )}</div><div class="box"><div class="row" dir="${dir}">${kata.map((w, j) => (lab.mode === 'imersi' ? `<span>${tx(w)}</span>` : `<button onclick="labArti(${j})">${tx(w)}</button>`)).join(' ')}</div>${lab.mode === 'pandu' ? `<p>${esc(t[1])}</p>` : lab.mode === 'bantu' ? `<details><summary>Terjemahan</summary>${esc(t[1])}</details>` : ''}<div class="row">${putar}${lanjut}</div></div>`,
    susun: () => {
      const acak = kata.map((w, j) => j).sort((a, b) => kata[a].localeCompare(kata[b]));
      return `<div class="box"><p>${esc(t[1])}</p><p dir="${dir}">${lab.pakai.map((j) => tx(kata[j])).join(' ') || 'Ketuk kata sesuai urutan.'}</p><div class="row" dir="${dir}">${acak.map((j) => `<button ${lab.pakai.includes(j) ? 'disabled' : ''} onclick="labPilih(${j})">${tx(kata[j])}</button>`).join('')}</div><div class="row"><button onclick="labCekSusun()">Periksa</button><button onclick="labSet({})">Ulangi</button>${lanjut}</div></div>`;
    },
    dengar: () =>
      `<div class="box"><p>Dengarkan, lalu ketik kalimatnya.</p><div class="row">${putar}</div><input id="li" dir="${dir}" aria-label="Ketik kalimat"><div class="row"><button onclick="labDikte()">Periksa</button>${lanjut}</div></div>`,
    tulis: () => {
      let d = '';
      try {
        d = localStorage.getItem(labKunci()) || '';
      } catch (e) {}
      return `<div class="box"><p>Tulis kalimatmu sendiri tentang dirimu. Pakai minimal 3 kata ini: ${r[12].w
        .slice(0, 5)
        .map((x) => tx(x[0]))
        .join(
          ', '
        )}.</p><textarea id="lt" rows="5" dir="${dir}" style="width:100%;font:inherit" aria-label="Tulisanmu">${esc(d)}</textarea><div class="row"><button onclick="labTulis()">Simpan dan periksa kata</button></div></div>`;
    },
    bicara: () =>
      `<div class="box"><p>${tx(t[0])}</p><small>${esc(t[1])}</small><div class="row">${putar}<button onclick="labRekam()">${lab.rec ? 'Berhenti' : 'Rekam'}</button>${lanjut}</div>${lab.url ? `<audio controls src="${lab.url}"></audio><p>Bandingkan dengan suara contoh. Bagaimana hasilmu?</p><div class="row"><button onclick="act('speak',false);labSet({})">Ulangi lagi</button><button onclick="act('speak',true);labSet({i:lab.i+1})">Sudah mirip</button></div>` : ''}</div>`
  };
  return `<h1>Laboratorium</h1><select aria-label="Pilih unit" onchange="labSet({id:this.value,i:0})">${rules()
    .filter((x) => x[12])
    .map((x) => `<option value="${x[0]}" ${x === r ? 'selected' : ''}>${x[1]} ${esc(x[2])}</option>`)
    .join('')}</select><div class="row">${Object.entries(LAB_TAB)
    .map(
      ([k, n]) => `<button class="${lab.tab === k ? 'on' : ''}" onclick="labSet({tab:'${k}'})">${n}</button>`
    )
    .join('')}</div>${isi[lab.tab]()}<p id="lh" aria-live="polite"></p>`;
};
IKON.lab = '<path d="M9 3h6M10 3v6L5 20h14L14 9V3"/>';
MENU[1][1].push(['lab', 'Laboratorium']);
KELOMPOK.find((k) => k[0] === 'latih')[2].unshift('lab');
