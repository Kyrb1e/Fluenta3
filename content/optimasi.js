// v105: ulangan adaptif. Kata yang sering salah dan kata pelajaran lama muncul lagi di sesi.
const isiAsli = isiSesi;
isiSesi = (r, n) => {
  const q = isiAsli(r, n);
  if (n < jumlahKenalan(r)) return q;
  const lama = RULES.filter((x) => x[0].slice(0, 2) === r[0].slice(0, 2) && (x === r || S.sesi?.[x[0]] > 0));
  const calon = lama
    .flatMap((x) =>
      x[12].w.map((w) => ({
        x,
        w,
        b: (S.lemah?.[x[0] + '|' + w[0]] || 0) + (x === r ? 0 : 0.5) + Math.random()
      }))
    )
    .filter((c) => c.b >= 1)
    .sort((a, b) => b.b - a.b)
    .slice(0, 3);
  for (const { x, w } of calon)
    q.splice(
      Math.floor(Math.random() * (q.length + 1)),
      0,
      pilih(
        `Ulang: apa arti “${w[0]}”?`,
        w[1],
        x[12].w.map((y) => y[1]),
        { s: w[0], asal: x[0] }
      )
    );
  return q;
};
// Pelajaran yang sesi Kenalannya bertambah (2 menjadi 3): geser posisi sekali agar yang tamat tetap tamat.

S.mig105 = 1;
