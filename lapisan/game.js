// v142: gamifikasi jawaban dan suara piano (disintesis, tanpa berkas audio).
const GM = { ac: null, combo: 0, siap: false };
const gmBaca = (k) => { try { return +localStorage.getItem('fluenta-' + k) || 0; } catch (e) { return 0; } };
const gmTulis = (k, v) => { try { localStorage.setItem('fluenta-' + k, v); } catch (e) {} };
// Satu not piano: beberapa harmonik, serangan cepat, nada atas lebih cepat padam.
function gmNot(f, t, keras) {
  [1, 0.3, 0.08].forEach((a, i) => {
    const o = GM.ac.createOscillator(), g = GM.ac.createGain(), lama = 0.9 / (i + 1);
    o.frequency.value = f * (i + 1) * (1 + i * i * 0.0004);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(a * keras, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + lama);
    o.connect(g).connect(GM.ac.destination);
    o.start(t);
    o.stop(t + lama);
  });
}
function gmBunyi(jenis) {
  if (!GM.ac || gmBaca('bisu')) return;
  const t = GM.ac.currentTime + 0.02, naik = 2 ** (Math.min(Math.max(GM.combo - 1, 0), 3) / 12);
  // Register tengah saja (330-660 Hz): tidak bass, tidak melengking.
  const nada = {
    benar: [329.63, 392, 493.88].map((f) => f * naik),
    salah: [392, 349.23],
    hampir: [392, 392],
    bonus: [329.63, 392, 440, 523.25, 440, 523.25]
  }[jenis];
  const gembira = jenis === 'benar' || jenis === 'bonus';
  nada.forEach((f, i) => gmNot(f, t + i * (gembira ? 0.1 : 0.18), gembira ? 0.17 : 0.13));
}
function gmHasil(jenis) {
  const poinLama = gmBaca('poin');
  let tambah = 0;
  if (jenis === 'benar') tambah = 10 + Math.min(GM.combo++, 5) * 2;
  else if (jenis === 'salah') GM.combo = 0;
  gmTulis('poin', poinLama + tambah);
  const bonus = jenis === 'benar' && (GM.combo % 5 === 0 || Math.floor((poinLama + tambah) / 100) > Math.floor(poinLama / 100));
  gmBunyi(bonus ? 'bonus' : jenis);
  document.querySelector('.gm')?.remove();
  const el = document.createElement('div');
  el.className = 'gm ' + jenis;
  el.setAttribute('role', 'status');
  const judul = jenis === 'benar' ? (bonus ? 'Bonus! ' : '') + '+' + tambah + ' poin' : jenis === 'hampir' ? 'Sedikit lagi!' : 'Coba lagi, kamu bisa';
  el.innerHTML = `<b>${judul}</b><small>${GM.combo > 1 ? GM.combo + ' beruntun. ' : ''}Total ${poinLama + tambah}</small>` +
    (jenis === 'benar' ? Array.from({ length: 14 }, (_, i) => `<i style="--a:${i * 26}deg;--w:${(i * 67) % 360}"></i>`).join('') : '');
  document.body.append(el);
  if (jenis === 'salah') {
    const m = $('main');
    m.classList.remove('gm-goyang');
    void m.offsetWidth;
    m.classList.add('gm-goyang');
  }
  setTimeout(() => el.remove(), 1800);
}
// Hanya bereaksi sekali per aksi pengguna, agar gambar ulang halaman tidak memicu dua kali.
const gmAksi = (e) => {
  if (e.type === 'keydown' && e.key !== 'Enter') return;
  GM.siap = true;
  try {
    GM.ac ||= new (window.AudioContext || window.webkitAudioContext)();
    GM.ac.resume();
  } catch (x) {}
};
document.addEventListener('click', gmAksi, true);
document.addEventListener('keydown', gmAksi, true);
new MutationObserver((daftar) => {
  if (!GM.siap) return;
  for (const m of daftar) {
    const akar = m.target.nodeType === 1 ? m.target : m.target.parentElement;
    if (!akar || akar.closest('.gm')) continue;
    for (const el of [akar, ...akar.querySelectorAll('b,p,.box')]) {
      if (el.closest('button') || el.id === 'main') continue;
      const c = el.textContent.trim().match(/^(Benar|Tepat|Hampir tepat|Belum tepat|Belum sama|Belum pas)(?=[.!,( ]|$)/);
      if (!c) continue;
      GM.siap = false;
      return gmHasil(c[1] === 'Benar' || c[1] === 'Tepat' ? 'benar' : c[1] === 'Hampir tepat' ? 'hampir' : 'salah');
    }
  }
}).observe($('main'), { childList: true, subtree: true, characterData: true });
document.addEventListener('change', (e) => {
  const c = e.target.type === 'checkbox' && e.target.closest('.c1-rubrik');
  if (c && ![...c.querySelectorAll('input')].some((x) => !x.checked)) gmBunyi('bonus');
});
// Sakelar suara di halaman pelajaran.
const gmPelajaran = V.lesson;
V.lesson = () => gmPelajaran() +
  `<div class="row"><button onclick="gmTulis('bisu',gmBaca('bisu')?0:1);render()">Suara jawaban: ${gmBaca('bisu') ? 'mati' : 'nyala'}</button></div>`;
