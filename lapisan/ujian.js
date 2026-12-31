// Semua lapisan V.exam, berurutan dari dalam ke luar. Urutannya memengaruhi hasil.

// dari content/tumbuh.js
const ujianLama = V.exam;
V.exam = () => {
  if (E && E.l === S.lang) return ujianLama();
  return `<h1>Ujian level</h1><p>Lulus minimal 80% untuk membuka level berikutnya.</p>${levelAda()
    .map(
      (v) =>
        `<button class="item" ${terbuka(v) ? '' : 'disabled'} onclick="startExam('${v}')">${v}<br><small>${levelLulus(S.lang, v) ? 'Lulus' : terbuka(v) ? 'Siap diuji' : 'Terkunci'}</small></button>`
    )
    .join('')}<div class="row"><button onclick="P=null;go('test')">Ulangi tes penempatan</button></div>`;
};

// dari content/tumbuh.js
const ujianBerjatah = V.exam;
V.exam = () => {
  if (E && E.l === S.lang) {
    if (E.q[E.i]) return ujianBerjatah();
    const p = Math.round((E.n / E.q.length) * 100),
      a = levelAda(),
      lanjut = a[a.indexOf(E.lv) + 1];
    if (p < 80)
      return `<h1>${E.lv}: ${p}%</h1><div style="text-align:center">${pohon(tahap())}<p>Benar ${E.n} dari ${E.q.length}. Kurang sedikit lagi menuju 80%.</p><p>Sisa jatah hari ini: ${sisaUjian()}</p></div><div class="row"><button onclick="E=null;go('mix')">Latihan dulu</button><button onclick="E=null;render()">Kembali</button></div>`;
    const sinar = [...Array(16)]
      .map(
        (_, i) =>
          `<path d="M100 100L90 -10H110Z" fill="${['#ffd23f', '#ff5d73', '#4cc9f0', '#3ddc97'][i % 4]}" opacity=".55" transform="rotate(${i * 22.5} 100 100)"/>`
      )
      .join('');
    return `${pesta()}<div class="menang"><div class="lencana-besar"><svg class="sinar" viewBox="0 0 200 200" aria-hidden="true">${sinar}</svg><svg class="perisai" viewBox="0 0 64 64" role="img" aria-label="Lencana level ${E.lv}">${isiPerisai(S.lang, E.lv, true)}</svg></div><h1>Lulus!</h1><p class="skor">${p}%</p><p>Lencana ${E.lv} ${LANG[S.lang][0]} jadi milikmu.${lanjut ? ` Level ${lanjut} sekarang terbuka.` : ''}</p><button class="utama" onclick="bagikan()">Pamerkan</button><div class="row"><button onclick="E=null;render()">Lanjut</button></div></div>`;
  }
  const s = sisaUjian();
  let h = ujianBerjatah().replace(
    '</p>',
    `</p><div class="box">Jatah ujian hari ini: <b>${s} dari ${JATAH}</b>${s ? '' : '. Datang lagi besok.'}</div>`
  );
  return s ? h : h.replace(/<button class="item" /g, '<button class="item" disabled ');
};

// dari content/perbaikan.js
const lihatUjian = V.exam;
V.exam = () => {
  let h = lihatUjian();
  const q = E && E.l === S.lang && E.q[E.i];
  if (q) {
    h = h.replace('class="box">', 'class="box" style="white-space:pre-line">');
    if (q[4]) h += '<div class="row"><button onclick="say(E.q[E.i][4])">Putar suara</button></div>';
  }
  return h;
};

// dari content/lanjut.js
const ujianPapan = V.exam;
V.exam = () => {
  const h = ujianPapan();
  return S.lang === 'ar' && h.includes('id="ex"') ? h + papan() : h;
};

// dari content/waktu.js
const lihatWaktu = V.exam;
V.exam = () => {
  habis();
  const h = lihatWaktu();
  if (!E?.akhir || E.l !== S.lang) return h;
  return E.q[E.i]
    ? `<div id="waktu" role="timer">Sisa waktu ${jam(sisaWaktu())}</div>` + h
    : (E.habis ? '<p><b>Waktu habis.</b></p>' : '') + h;
};
