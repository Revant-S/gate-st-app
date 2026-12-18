/*
 * Hosted copy only (added by tools/build-site.js): keep the whole course on the device, and
 * keep it up to date. The app looks for a new version when it is opened and whenever it is
 * brought back to the front. Once one is saved, the page reloads: at once if it was only
 * just opened, otherwise the next time the app is left, so that reading is not interrupted.
 */
(function () {
  'use strict';
  if (!('serviceWorker' in navigator)) return;
  var sw = navigator.serviceWorker, reg = null;
  var updating = !!sw.controller;          // false on the very first visit: nothing to replace
  var waiting = false, opened = Date.now();

  function unsent() {                      // an answer typed or chosen but not submitted
    return Array.prototype.some.call(document.querySelectorAll('main input:not(:disabled)'), function (i) {
      return i.type === 'radio' || i.type === 'checkbox' ? i.checked : i.type !== 'range' && i.value !== '';
    });
  }
  function reload() { if (waiting && !unsent()) { waiting = false; location.reload(); } }

  sw.addEventListener('controllerchange', function () {
    if (!updating) { updating = true; return; }
    waiting = true;
    if (document.visibilityState === 'hidden' || Date.now() - opened < 15000) reload();
  });
  document.addEventListener('visibilitychange', function () {
    if (waiting) reload();
    else if (document.visibilityState === 'visible' && reg) { opened = Date.now(); reg.update().catch(function () {}); }
  });
  window.addEventListener('load', function () {
    sw.register('sw.js', { updateViaCache: 'none' }).then(function (r) { reg = r; return r.update(); })
      .catch(function (e) { console.warn('Offline copy not updated.', e); });
  });
  // Ask the browser not to clear the saved progress when space runs low.
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
})();
