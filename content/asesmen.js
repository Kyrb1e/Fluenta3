// v127 (roadmap v109 tahap 2): latihan personal dan Milestone Assessment. Soal diambil dari soal pelajaran yang sudah ada.
// S.asesmen = [{l, lv, benar, total, t}]. Field baru, data lama tetap sah.
let AS = null;

const applyAs = apply;
apply = (m) => {
  if (m) {
    const ada = new Set((S.asesmen || []).map((x) => x.t + x.l));
    S.asesmen = (S.asesmen || []).concat((pending.asesmen || []).filter((x) => !ada.has(x.t + x.l)));
  }
  applyAs(m);
};
const acakAs = (a) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const butirSoal = (r, i) => {
  const q = r[8][i];
  return { r: r[0], i, o: q[2] ? acakAs([q[1].split('|')[0], ...q[2].split(';')]) : null };
};
// Personal: soal yang terakhir dijawab salah lebih dulu, lalu soal dari unit dengan skor bukti terendah.
function soalPersonal() {
  const akhir = {};
  for (const x of S.log) if (x.j?.[0] === 't') akhir[x.r + ':' + x.j.slice(1)] = x.ok;
  const salah = [],
    lain = [];
  rules()
    .map((r) => ({ r, b: bukti(r[0]) }))
    .filter((x) => x.b && x.b.skor < 100)
    .sort((a, b) => a.b.skor - b.b.skor)
    .slice(0, 5)
    .forEach(({ r }) =>
      acakAs(r[8].map((_, i) => i)).forEach((i) =>
        (akhir[r[0] + ':' + i] === false ? salah : lain).push([r, i])
      )
    );
  return [...salah, ...lain].slice(0, 10).map(([r, i]) => butirSoal(r, i));
}
// Asesmen: maksimal 20 unit per level, satu soal per unit.
let soalLevel = (lv) =>
  acakAs(rules().filter((r) => r[1] === lv))
    .slice(0, 20)
    .map((r) => butirSoal(r, Math.floor(Math.random() * r[8].length)));
function mulaiAs(lv) {
  const q = lv ? soalLevel(lv) : soalPersonal();
  if (!q.length) return;
  AS = { l: S.lang, lv, q, n: 0, benar: 0, hasil: null, salah: new Set() };
  render();
}
function jawabAs(v) {
  if (AS.hasil || !v.trim()) return;
  const x = AS.q[AS.n],
    q = x.baru || RULES.find((a) => a[0] === x.r)[8][x.i];
  const rapi = (s) => (!q[2] && !/[\u064B-\u0652]/.test(v) ? bare(s) : norm(s)),
    ok = q[1].split('|').some((a) => rapi(a) === rapi(v));
  if (!x.baru) S.log.push({ r: x.r, ok, t: Date.now(), m: q[2] ? 'pilih' : 'ketik', j: 't' + x.i });
  if (ok) AS.benar++;
  else if (!x.baru) {
    AS.salah.add(x.r);
    addCard('r:' + x.r + ':' + x.i).due = 0;
  }
  AS.hasil = { ok, q };
  save();
  render();
}
function lanjutAs() {
  AS.n++;
  AS.hasil = null;
  if (AS.n === AS.q.length && AS.lv) {
    (S.asesmen ||= []).push({ l: AS.l, lv: AS.lv, benar: AS.benar, total: AS.q.length, t: Date.now() });
    save();
  }
  render();
}
function sesiAs() {
  const judul = AS.lv ? 'Asesmen ' + AS.lv : 'Latihan personal';
  if (AS.n >= AS.q.length) {
    const p = Math.round((AS.benar / AS.q.length) * 100);
    return `<h1>${judul}</h1><div class="box"><b>${AS.benar} dari ${AS.q.length} benar (${p}%)</b>${AS.lv ? `<br>${p >= 80 ? 'Ambang latihan 80% tercapai.' : 'Belum mencapai ambang latihan 80%.'}<br><small>Ini ukuran internal Fluenta, bukan sertifikat CEFR.</small>` : ''}</div>${[...AS.salah].map((id) => `<div class="box">${tx(RULES.find((r) => r[0] === id)[2])}<div class="row"><button onclick="go('lesson','${id}')">Pelajari lagi</button></div></div>`).join('')}<button onclick="AS=null;render()">Selesai</button>`;
  }
  const x = AS.q[AS.n],
    q = x.baru || RULES.find((r) => r[0] === x.r)[8][x.i],
    h = AS.hasil;
  return (
    `<h1>${judul}</h1><p>Soal ${AS.n + 1} dari ${AS.q.length}</p><div class="box">${tx(q[0])}</div>` +
    suaraSoal(q[4]) +
    (h
      ? `<div class="box"><b>${h.ok ? 'Benar.' : 'Belum tepat.'}</b><br>${h.ok ? '' : 'Jawaban: ' + tx(q[1].split('|')[0]) + '<br>'}${esc(q[3])}</div><button onclick="lanjutAs()">Berikutnya</button>`
      : x.o
        ? `<div class="row">${x.o.map((o) => `<button data-a="${esc(o)}" onclick="jawabAs(this.dataset.a)">${tx(o)}</button>`).join('')}</div>`
        : `<input id="as" dir="auto" style="width:100%" aria-label="Jawaban"><div class="row"><button onclick="jawabAs($('as').value)">Jawab</button></div>`) +
    `<div class="row"><button onclick="AS=null;render()">Batalkan</button></div>`
  );
}
IKON.asesmen = '<path d="M7 4h10v5a5 5 0 0 1-10 0zM12 14v6M8 20h8"/>';
MENU[2][1].push(['asesmen', 'Asesmen']);
KELOMPOK.find((k) => k[0] === 'maju')[2].splice(1, 0, 'asesmen');
V.asesmen = () => {
  if (AS && AS.l === S.lang) return sesiAs();
  const lv = [...new Set(rules().map((r) => r[1]))],
    ada = soalPersonal().length;
  return (
    `<h1>Asesmen</h1><div class="box"><b>Latihan personal</b><br><small>Sampai 10 soal dari unit dengan skor bukti terendah.</small><div class="row">${ada ? '<button onclick="mulaiAs()">Mulai</button>' : '<small>Kerjakan satu pelajaran dulu.</small>'}</div></div><h2>Milestone per level</h2>` +
    lv
      .map((l) => {
        const a = (S.asesmen || []).filter((x) => x.l === S.lang && x.lv === l),
          t = a.at(-1);
        return `<div class="box"><b>${l}</b><br><small>${t ? `Terakhir ${t.benar} dari ${t.total}, ${a.length} kali dikerjakan.` : 'Belum dikerjakan.'}</small><div class="row"><button onclick="mulaiAs('${l}')">Mulai asesmen</button></div></div>`;
      })
      .join('')
  );
};
