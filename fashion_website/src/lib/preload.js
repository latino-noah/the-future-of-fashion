/**
 * Echte voortgang voor de loader: fonts, de eerste beelden en de 3D-chunk.
 * Er zit een harde limiet op zodat een trage CDN de site nooit blokkeert.
 */
export function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = img.onerror = () => resolve();
    img.src = src;
  });
}

export function runPreload(tasks, onProgress, { maxWait = 4200 } = {}) {
  let done = 0;
  const total = tasks.length;
  const tracked = tasks.map((task) =>
    Promise.resolve()
      .then(task)
      .catch(() => {})
      .finally(() => {
        onProgress(++done / total);
      })
  );
  const cap = new Promise((resolve) => setTimeout(resolve, maxWait));
  return Promise.race([Promise.all(tracked), cap]);
}
