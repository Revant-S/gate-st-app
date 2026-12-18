/*
 * sync.js — keeps progress the same on every device, through one file in a private
 * GitHub repository (progress.json in REPO below). Off until the student connects a device.
 *
 * Each sync reads the file, merges it with the progress on this device (see store.js) and
 * writes the result back if it differs. GitHub refuses a write based on an old copy, in
 * which case the new copy is read and merged first, so no device overwrites another.
 *
 * The access token is typed in by the student and kept in this browser only, apart from
 * the progress record: it is never exported, never synced and never part of the site.
 */
(function () {
  'use strict';
  var REPO = 'Revant-S/gate-st-progress';
  var API = 'https://api.github.com/repos/' + REPO;
  var FILE = API + '/contents/progress.json';
  var KEY = 'gst-sync-v1';
  var WAIT = 4000;                          // after a change, let a few more arrive first

  var store = window.GST.store;
  var cfg = read();                         // { token, joined, at } or null
  var state = cfg ? 'idle' : 'off';         // off, idle, syncing, offline, error, auth
  var message = '';
  var timer = null, running = null, again = false, listeners = [];

  function read() {
    try {
      var c = JSON.parse(window.localStorage.getItem(KEY));
      return c && typeof c.token === 'string' ? c : null;
    } catch (e) { return null; }
  }
  function write() {
    try {
      if (cfg) window.localStorage.setItem(KEY, JSON.stringify(cfg));
      else window.localStorage.removeItem(KEY);
    } catch (e) { /* kept for this tab only */ }
  }
  function set(s, m) {
    state = s; message = m || '';
    listeners.forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  }
  function problem(kind, text) { var e = new Error(text); e.kind = kind; return e; }

  function encode(text) {
    var bytes = new TextEncoder().encode(text), s = '';
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return window.btoa(s);
  }
  function decode(b64) {
    var s = window.atob(b64.replace(/\s/g, ''));
    var bytes = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function call(token, url, opts) {
    opts = opts || {};
    var stop = window.AbortController ? new AbortController() : null;
    var t = stop && setTimeout(function () { stop.abort(); }, 20000);
    return window.fetch(url, {
      method: opts.method || 'GET',
      body: opts.body,
      cache: 'no-store',
      signal: stop ? stop.signal : undefined,
      headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token }
    }).then(function (r) {
      return r.text().then(function (text) {
        var j = null;
        try { j = JSON.parse(text); } catch (e) { /* not JSON */ }
        return { status: r.status, body: j };
      });
    }, function () {
      throw problem('offline', 'Not connected to the internet. Progress is saved here and will sync later.');
    }).then(function (r) { clearTimeout(t); return r; }, function (e) { clearTimeout(t); throw e; });
  }

  function refuse(r) {
    if (r.status === 401) return problem('auth', 'GitHub no longer accepts the token: it has expired or was deleted. Connect again with a new one.');
    if (r.status === 403 || r.status === 429) return problem('error', 'GitHub refused the request: the token may lack write access to ' + REPO + ', or there were too many requests.');
    if (r.status === 404) return problem('auth', 'The token cannot open ' + REPO + '. Check that it was given access to that repository.');
    return problem('error', 'GitHub answered with error ' + r.status + '. It will be tried again.');
  }

  /* One read, merge and write. `tries` counts writes refused because the copy was old. */
  function cycle(c, tries) {
    return call(c.token, FILE).then(function (r) {
      var sha = null, remote = null;
      if (r.status === 200) {
        if (!r.body || typeof r.body.content !== 'string') throw problem('error', 'The synced file could not be read.');
        sha = r.body.sha;
        // A damaged file must stop the sync here, not be overwritten.
        try { remote = JSON.parse(decode(r.body.content)); store.sameAs(remote); }
        catch (e) { throw problem('error', 'The synced file is damaged, so it was left alone. An earlier version is in the history of ' + REPO + '.'); }
      } else if (r.status !== 404) throw refuse(r);
      else if (c.joined) {
        // Missing file, or a token that lost its access? Both are 404.
        return call(c.token, API).then(function (x) { if (x.status !== 200) throw refuse(x); return put(); });
      }
      return put();

      function put() {
        if (cfg !== c) return;                       // disconnected meanwhile
        if (remote) store.mergeIn(remote, !c.joined);
        if (remote && store.sameAs(remote)) return;
        var body = { message: 'Progress', content: encode(store.exportJSON()) };
        if (sha) body.sha = sha;
        return call(c.token, FILE, { method: 'PUT', body: JSON.stringify(body) }).then(function (w) {
          if (w.status === 200 || w.status === 201) return;
          if ((w.status === 409 || w.status === 422) && tries < 4) return cycle(c, tries + 1);
          throw refuse(w);
        });
      }
    });
  }

  function run() {
    if (!cfg) return Promise.resolve();
    if (running) { again = true; return running; }
    clearTimeout(timer); timer = null;
    var c = cfg;
    set('syncing');
    running = cycle(c, 0).then(function () {
      if (cfg !== c) return;
      c.joined = true; c.at = new Date().toISOString();
      write(); set('idle');
    }, function (e) {
      if (cfg !== c) return;
      if (!e.kind) console.warn(e);
      set(e.kind || 'error', e.kind ? e.message : 'The sync failed. It will be tried again.');
    }).then(function () {
      running = null;
      if (again) { again = false; later(); }
    });
    return running;
  }
  function later() {
    if (!cfg || state === 'auth') return;
    clearTimeout(timer);
    timer = setTimeout(run, WAIT);
  }
  function soon() { if (cfg && state !== 'auth') run(); }

  store.onChange(function () { if (running) again = true; else later(); });
  window.addEventListener('online', soon);
  // Coming back to the app: fetch what the other device did. Leaving it: send what is waiting.
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' || timer) soon();
  });

  window.GST.sync = {
    REPO: REPO,
    onChange: function (f) { listeners.push(f); },
    status: function () { return { state: state, message: message, at: cfg ? cfg.at || null : null }; },
    now: run,

    /* Check the token and the repository, then sync for the first time. */
    connect: function (token) {
      token = String(token || '').trim();
      if (!/^github_pat_\w+$/.test(token)) {
        return Promise.reject(new Error('That is not a fine-grained token. It starts with github_pat_. Other kinds are not accepted, because they can open all your repositories.'));
      }
      return call(token, API).then(function (r) {
        if (r.status !== 200) throw r.status === 401 ? new Error('GitHub does not recognise this token. Copy it again.') : refuse(r);
        if (!r.body || r.body.private !== true) throw new Error(REPO + ' is not private, so progress will not be sent there.');
        cfg = { token: token, joined: false, at: null };
        write();
        return run();
      }).then(function () {
        if (state !== 'idle') {
          var m = message;
          if (state === 'error' || state === 'auth') { cfg = null; write(); set('off'); }
          throw new Error(m || 'The first sync did not finish.');
        }
      });
    },
    disconnect: function () {
      cfg = null; clearTimeout(timer); timer = null;
      write(); set('off');
    }
  };

  window.addEventListener('load', soon);     // when the quizzes and views are ready
})();
