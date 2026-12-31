(async () => {
  try {
    db = await store();
    const d = await new Promise((ok, no) => {
      const q = db.transaction('kv').objectStore('kv').get('state');
      q.onsuccess = () => ok(q.result);
      q.onerror = no;
    });
    if (d) {
      salinPraMigrasi(d);
      S = clean(d);
    }
  } catch (e) {
    mem = true;
  }
  render();
})();

if (location.protocol.startsWith('http') && navigator.serviceWorker)
  navigator.serviceWorker.register('sw.js');
