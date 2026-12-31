// Semua lapisan V.home, berurutan dari dalam ke luar. Urutannya memengaruhi hasil.

// dari content/fitur.js
const berandaDasar = V.home;
V.home = () => {
  const s = siraman(),
    k = kartuSalah().length;
  return (
    berandaDasar() +
    `<div class="box"><b>Kebun</b><br>Siraman cadangan: ${s.c} dari 2. Apel: ${saldo()}.<div class="row">${bisaPanen() ? '<button class="on" onclick="panen()">Panen apel hari ini</button>' : '<small>Capai target harian untuk memanen 1 apel.</small>'}</div></div>${k ? `<button class="item" onclick="ulangSalah()">Ulangi kesalahanku<br><small>${k} soal menunggu</small></button>` : ''}`
  );
};

// dari content/semangat.js
const berandaSemangat = V.home;
V.home = () => {
  const lalu = Math.max(0, ...semuaAksi().map((x) => x.t)),
    jeda = lalu
      ? Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(lalu).setHours(0, 0, 0, 0)) / 864e5)
      : 0,
    alasan = S.alasan?.[S.lang],
    istirahat = S.libur?.includes(day(Date.now()));
  const sapa = istirahat
    ? 'Hari ini hari istirahat. Streak-mu aman, sampai besok.'
    : jeda >= 2
      ? `Senang kamu kembali. Pelajaranmu masih tersimpan. Mulai dari 3 soal saja, tidak perlu mengejar ${jeda} hari.`
      : '';
  return (
    (sapa ? `<div class="box sapa">${sapa}</div>` : '') +
    (alasan
      ? `<p style="text-align:center">Kamu belajar karena: <b>${esc(alasan)}</b></p>`
      : `<p style="text-align:center"><button onclick="go('catatan')">Tulis alasanmu belajar</button></p>`) +
    berandaSemangat() +
    `<div class="box"><b>Lagi capek?</b><br><small>Sedikit tetap dihitung. Berhenti sebentar juga boleh.</small><div class="row"><button onclick="ringan()">3 soal saja</button><button ${bisaLibur() ? '' : 'disabled'} onclick="libur()">Istirahat hari ini</button></div><small>Istirahat bisa dipakai sekali dalam 7 hari.</small><div class="row">${[
      [5, 'Santai'],
      [10, 'Biasa'],
      [20, 'Serius']
    ]
      .map(
        ([n, t]) =>
          `<button class="${TARGET === n ? 'on' : ''}" onclick="aturTarget(${n})">${t}, ${n}</button>`
      )
      .join('')}</div></div>`
  );
};
