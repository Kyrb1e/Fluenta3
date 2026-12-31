// v133 (roadmap v110 tahap 5): pemasangan PWA dari halaman Data.
let tawaran = null;
addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  tawaran = e;
  if (view === 'set') render();
});
addEventListener('appinstalled', () => {
  tawaran = null;
  if (view === 'set') render();
});
async function pasang() {
  const t = tawaran;
  if (!t) return;
  tawaran = null;
  t.prompt();
  await t.userChoice;
  render();
}
