/* Hosted copy only (added by tools/build-site.js): keep the whole course on the device. */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').catch(function (e) { console.warn('Offline copy not available.', e); });
  });
  // Ask the browser not to clear the saved progress when space runs low.
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
}
