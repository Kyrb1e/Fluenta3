// catatan: umum dan per pelajaran
function simpanCatatan(id, v) {
  S.catatan = { ...S.catatan, [id]: v.slice(0, 2000) };
  if (!v.trim()) delete S.catatan[id];
  save();
}
const kotak = (id, label, isian) =>
  `<textarea rows="4" maxlength="2000" aria-label="${label}" placeholder="${isian}" oninput="simpanCatatan('${id}',this.value)">${esc(S.catatan?.[id] || '')}</textarea>`;

V.catatan = () => {
  const a = rules().filter((r) => S.catatan?.[r[0]]);
  return `<h1>Catatan</h1><div class="box"><b>Alasanku belajar ${LANG[S.lang][0]}</b><input style="width:100%" maxlength="120" aria-label="Alasanku belajar" placeholder="Misalnya: ingin paham kitab, ingin kuliah di luar negeri" value="${esc(S.alasan?.[S.lang] || '')}" oninput="S.alasan={...S.alasan,[S.lang]:this.value};save()"></div><div class="box"><b>Catatan bebas</b>${kotak('umum-' + S.lang, 'Catatan bebas', 'Kata baru, pertanyaan, apa saja.')}</div>${a.map((r) => `<div class="box"><button class="item" onclick="go('lesson','${r[0]}')">${r[2]}</button>${tx(S.catatan[r[0]])}</div>`).join('')}`;
};
// sesi ringan, hari istirahat, target yang bisa diringankan
function ringan() {
  const m = susun();
  m.q = m.q.slice(0, 3);
  M = m;
  go('mix');
}
const bisaLibur = () => !menyala() && !(S.libur || []).some((k) => Date.now() - new Date(k) < 7 * 864e5);
function libur() {
  if (!bisaLibur()) return;
  S.libur = [...(S.libur || []), day(Date.now())];
  save();
  render();
}
const aturTarget = (n) => {
  S.target = n;
  save();
  render();
};

MENU[0][1].push(['catatan', 'Catatan']);
IKON.catatan = BENDA.pena;
PANDUAN[1][1] = 'Jawab beberapa soal tiap hari. Targetnya bisa kamu ringankan kalau sedang sibuk.';
