// Tombol suara memakai ikon SVG.
const PENGERAS =
  '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" style="vertical-align:-6px" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>';
function ikonSuara() {
  document.querySelectorAll('button[onclick^="say("]').forEach((b) => {
    const t = b.textContent.trim(),
      m = t.match(/^(Dengar|Dengarkan|Putar suara|Putar)( 3×)?$/);
    if (!m) return;
    b.setAttribute('aria-label', t);
    b.title = t;
    b.innerHTML = PENGERAS + (m[2] || '');
  });
}
new MutationObserver(ikonSuara).observe(document.body, { childList: true, subtree: true });
ikonSuara();
