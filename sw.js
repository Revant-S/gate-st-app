/*
 * Service worker of the hosted copy. tools/build-site.js fills in VERSION and FILES.
 * The whole course is saved when the app is first opened, then always read from that copy,
 * so it works offline. A new version is fetched in the background; app/pwa.js then shows it.
 * Requests to other sites (the progress sync) are not touched.
 */
var VERSION = 'bad337d25e49';
var FILES = ["./","app/icons/apple-touch-icon.png","app/icons/icon-192.png","app/icons/icon-512.png","app/icons/maskable-512.png","app/pwa.js","content/ch01/chapter.js","content/ch01/figures.js","content/ch01/lessons/1.10.js","content/ch01/lessons/1.7.js","content/ch01/quizzes/1.10.js","content/ch01/quizzes/1.7.js","content/ch03/chapter.js","content/ch03/exercises.js","content/ch03/figures.js","content/ch03/lessons/3.1.js","content/ch03/lessons/3.2.js","content/ch03/lessons/3.3.js","content/ch03/lessons/3.4.js","content/ch03/lessons/3.5.js","content/ch03/lessons/3.6.js","content/ch03/lessons/3.7.js","content/ch03/quizzes/3.1.js","content/ch03/quizzes/3.2.js","content/ch03/quizzes/3.3.js","content/ch03/quizzes/3.4.js","content/ch03/quizzes/3.5.js","content/ch03/quizzes/3.6.js","content/ch03/quizzes/3.7.js","content/ch03/quizzes/chapter.js","content/ch04/chapter.js","content/ch04/figures.js","content/ch04/lessons/4.1.js","content/ch04/lessons/4.2.js","content/ch04/lessons/4.3.js","content/ch04/lessons/4.4.js","content/ch04/lessons/4.5.js","content/ch04/quizzes/4.1.js","content/ch04/quizzes/4.2.js","content/ch04/quizzes/4.3.js","content/ch04/quizzes/4.4.js","content/ch04/quizzes/4.5.js","content/ch04/quizzes/chapter.js","content/pages/about.js","content/pages/notation.js","content/pages/sources.js","content/syllabus.js","css/print.css","css/style.css","js/app.js","js/core.js","js/plot.js","js/quiz.js","js/store.js","js/sync.js","manifest.webmanifest","vendor/fonts/fonts.css","vendor/fonts/source-sans-3-greek-wght-normal.woff2","vendor/fonts/source-sans-3-latin-ext-wght-normal.woff2","vendor/fonts/source-sans-3-latin-wght-normal.woff2","vendor/fonts/source-serif-4-greek-opsz-italic.woff2","vendor/fonts/source-serif-4-greek-opsz-normal.woff2","vendor/fonts/source-serif-4-latin-ext-opsz-normal.woff2","vendor/fonts/source-serif-4-latin-opsz-italic.woff2","vendor/fonts/source-serif-4-latin-opsz-normal.woff2","vendor/katex/contrib/auto-render.min.js","vendor/katex/fonts/KaTeX_AMS-Regular.woff2","vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2","vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2","vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2","vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2","vendor/katex/fonts/KaTeX_Main-Bold.woff2","vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2","vendor/katex/fonts/KaTeX_Main-Italic.woff2","vendor/katex/fonts/KaTeX_Main-Regular.woff2","vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2","vendor/katex/fonts/KaTeX_Math-Italic.woff2","vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2","vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2","vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2","vendor/katex/fonts/KaTeX_Script-Regular.woff2","vendor/katex/fonts/KaTeX_Size1-Regular.woff2","vendor/katex/fonts/KaTeX_Size2-Regular.woff2","vendor/katex/fonts/KaTeX_Size3-Regular.woff2","vendor/katex/fonts/KaTeX_Size4-Regular.woff2","vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2","vendor/katex/katex.min.css","vendor/katex/katex.min.js"];
var PREFIX = 'gate-st-';
var NAME = PREFIX + VERSION;

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(NAME).then(function (c) {
    return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'reload' }); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  var refresh = false;
  e.waitUntil(caches.keys().then(function (names) {
    // the first two releases could not refresh their own page (see app/pwa.js), so do it here
    refresh = names.some(function (n) { return n === PREFIX + '3811abe0f958' || n === PREFIX + '6711b3f67141'; });
    return Promise.all(names.filter(function (n) { return n.indexOf(PREFIX) === 0 && n !== NAME; })
      .map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }).then(function () {
    return refresh ? self.clients.matchAll({ type: 'window' }) : [];
  }).then(function (pages) {
    pages.forEach(function (c) { c.navigate(c.url).catch(function () {}); });   // not awaited: the page waits for us
  }));
});

self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin ||
      url.href.indexOf(self.registration.scope) !== 0) return;
  e.respondWith(caches.open(NAME).then(function (c) {
    return c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true });
  }).then(function (hit) { return hit || fetch(e.request); }));
});
