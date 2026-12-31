// v136: pemeriksaan tata bahasa daring lewat API publik LanguageTool. Teks hanya dikirim saat tombol ditekan.
const LT_KODE = { en: 'en-US', de: 'de-DE', ar: 'ar' };
let ltSibuk = false;
async function periksaLT() {
  const el = $('lthasil'),
    teks = $('lt').value;
  if (!el || ltSibuk || !teks.trim()) return;
  if (new Blob([teks]).size > 20000) {
    el.textContent = 'Teks terlalu panjang (batas 20 KB).';
    return;
  }
  ltSibuk = true;
  el.textContent = 'Memeriksa…';
  const stop = new AbortController(),
    waktu = setTimeout(() => stop.abort(), 15000);
  try {
    const r = await fetch('https://api.languagetool.org/v2/check', {
      method: 'POST',
      body: new URLSearchParams({ text: teks, language: LT_KODE[S.lang] }),
      signal: stop.signal
    });
    if (!r.ok) throw r.status;
    const { matches } = await r.json();
    el.innerHTML = matches.length
      ? `<p>${matches.length} temuan. Periksa lagi sebelum mengubah, karena pemeriksa bisa keliru.</p>` +
        matches
          .map(
            (m) =>
              `<div class="box"><b>${tx(teks.slice(m.offset, m.offset + m.length))}</b><br>${tx(m.message)}${
                m.replacements.length
                  ? '<br>Saran: ' +
                    tx(
                      m.replacements
                        .slice(0, 3)
                        .map((x) => x.value)
                        .join(', ')
                    )
                  : ''
              }</div>`
          )
          .join('')
      : '<p>Tidak ada temuan. Ini belum berarti kalimatnya pasti benar.</p>';
  } catch (e) {
    el.textContent =
      e === 429
        ? 'Terlalu banyak permintaan. Tunggu satu menit.'
        : 'Pemeriksaan gagal. Periksa sambungan internet, lalu coba lagi.';
  } finally {
    clearTimeout(waktu);
    ltSibuk = false;
  }
}
const labLT = V.lab;
V.lab = () =>
  labLT() +
  (lab.tab === 'tulis'
    ? '<div class="box"><b>Periksa tata bahasa (daring)</b><p><small>Menekan tombol mengirim tulisanmu ke server <a href="https://languagetool.org" target="_blank" rel="noopener">LanguageTool</a>. Jangan tulis data pribadi.</small></p><div class="row"><button onclick="periksaLT()">Periksa tulisan</button></div><div id="lthasil"></div></div>'
    : '');
