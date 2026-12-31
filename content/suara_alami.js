// v137: suara natural opsional (Piper di browser). Hanya suara berlisensi terbuka yang dimasukkan.
const SUARA = {
  en: ['en_US-ljspeech-medium', 'LJSpeech (Inggris AS)', 'domain publik'],
  de: ['de_DE-thorsten-medium', 'Thorsten (Jerman)', 'CC0']
};
let muatPiper = () => import('https://cdn.jsdelivr.net/npm/@diffusionstudio/vits-web@1.0.3/+esm');
let paStatus = '',
  paSibuk = false,
  pemutar = null,
  paUrut = 0;
const paCache = new Map();
const paAktif = (l) => {
  try {
    return localStorage.getItem('fluenta-suara-' + l) === '1';
  } catch (e) {
    return false;
  }
};
const sayBrowser = say;
say = async (t, n = 1) => {
  const l = S.lang,
    urut = ++paUrut;
  pemutar?.pause();
  window.speechSynthesis?.cancel();
  if (!SUARA[l] || !paAktif(l)) return sayBrowser(t, n);
  try {
    const k = l + '|' + t;
    let url = paCache.get(k);
    if (!url) {
      const m = await muatPiper();
      url = URL.createObjectURL(await m.predict({ text: t, voiceId: SUARA[l][0] }));
      paCache.set(k, url);
      if (paCache.size > 60) {
        const [x, u] = paCache.entries().next().value;
        URL.revokeObjectURL(u);
        paCache.delete(x);
      }
    }
    if (urut !== paUrut) return;
    let sisa = n;
    pemutar = new Audio(url);
    pemutar.playbackRate = rate;
    pemutar.onended = () => {
      if (--sisa > 0 && urut === paUrut) pemutar.play();
    };
    await pemutar.play();
  } catch (e) {
    if (urut === paUrut) sayBrowser(t, n);
  }
};
function paTulis(s) {
  paStatus = s;
  const el = $('pastatus');
  if (el) el.textContent = s;
}
async function paUnduh(l) {
  if (paSibuk) return;
  paSibuk = true;
  paTulis('Menyiapkan unduhan…');
  try {
    const m = await muatPiper();
    await m.download(
      SUARA[l][0],
      (p) => p.total && paTulis('Mengunduh ' + Math.min(100, Math.round((p.loaded * 100) / p.total)) + '%')
    );
    if (!(await m.stored()).includes(SUARA[l][0])) throw 0;
    localStorage.setItem('fluenta-suara-' + l, '1');
    paStatus = 'Suara siap dipakai.';
  } catch (e) {
    paStatus = 'Unduhan gagal. Periksa internet dan ruang penyimpanan. Browser lama mungkin tidak mendukung.';
  }
  paSibuk = false;
  render();
}
async function paHapus(l) {
  try {
    localStorage.removeItem('fluenta-suara-' + l);
    paCache.clear();
    const m = await muatPiper();
    await m.remove(SUARA[l][0]);
    paStatus = 'Suara dihapus.';
  } catch (e) {
    paStatus = 'File suara belum bisa dihapus. Hapus data situs lewat pengaturan browser.';
  }
  render();
}

function paCoba(l) {
  const lama = S.lang;
  S.lang = l;
  say(l === 'de' ? 'Guten Morgen, wie geht es dir?' : 'Good morning, how are you?');
  S.lang = lama;
}
