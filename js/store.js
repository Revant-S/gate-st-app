/*
 * store.js — progress saved on this device, with no login.
 *
 * Uses localStorage when the browser allows it. If storage is blocked
 * (private mode, file:// restrictions, disabled cookies), everything still
 * works in memory for the current tab, and the page says so; the student can
 * export a progress file and import it later.
 *
 * Shape of the saved record (version 1):
 * {
 *   version: 1,
 *   read:    { '3.1': '2026-12-15T…' },                 // topics marked as read
 *   quizzes: { 'topic:3.1': {
 *                current:  { qid: { response, correct, revealed, at } },
 *                latest:   0.8 | null,                    // last completed attempt
 *                best:     1.0 | null,                    // best completed attempt
 *                attempts: 2 } },
 *   wrong:   { qid: { quiz: 'topic:3.1', reason: 'wrong'|'revealed', at } },
 *   last:    { route: '#/topic/3.2', label: '3.2 Conditional probability', at },
 *   updated: '…'
 * }
 *
 * Added for syncing between devices (all optional, so older files still load):
 *   epoch                     time of the last reset. A device that has not seen the reset
 *                             yet keeps only what it recorded after it.
 *   readOff, wrongOff         { id: time } for topics un-marked and questions that left the
 *                             retry list, so that a removal also reaches the other device.
 *   quizzes[q].attemptAt      when the current attempt began
 *   quizzes[q].runs           { attemptAt | 'first': { at, score } }, completed attempts
 *   quizzes[q].base           attempts completed before runs were recorded
 *   quizzes[q].latestAt       when `latest` was set
 */
(function () {
  'use strict';
  var KEY = 'gst-progress-v1';
  var THEME_KEY = 'gst-theme';
  var PASS = 0.7;

  var persistent = false;
  var data = blank();

  function blank() {
    return { version: 1, epoch: null, read: {}, readOff: {}, quizzes: {}, wrong: {}, wrongOff: {}, last: null, updated: null };
  }

  function now() { return new Date().toISOString(); }
  /* The time now, but always after `prev`: the clocks of two devices can differ, and the
     newest change on this device must still count as the newest. */
  function nowAfter(prev) {
    var t = now();
    return prev && t <= prev ? new Date(Date.parse(prev) + 1).toISOString() : t;
  }

  function storageWorks() {
    try {
      var k = '__gst_probe__';
      window.localStorage.setItem(k, '1');
      window.localStorage.removeItem(k);
      return true;
    } catch (e) { return false; }
  }

  function isTime(t) { return typeof t === 'string' && /^\d{4}-\d\d-\d\dT[\d:.]+Z$/.test(t); }
  function isScore(x) { return typeof x === 'number' && x >= 0 && x <= 1; }
  function isObj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  function okKey(k) { return k !== '__proto__' && k !== 'constructor' && k !== 'prototype'; }
  function pick(obj, f) {
    var out = {};
    if (isObj(obj)) Object.keys(obj).forEach(function (k) {
      var v = okKey(k) ? f(obj[k]) : undefined;
      if (v !== undefined) out[k] = v;
    });
    return out;
  }
  function time(t) { return isTime(t) ? t : undefined; }

  /* Keep only the parts of a file (or of the synced copy) that have the expected shape. */
  function sanitize(obj) {
    var d = blank();
    if (!isObj(obj) || obj.version !== 1) {
      throw new Error('This file is not a progress file from this course (version 1).');
    }
    d.epoch = time(obj.epoch) || null;
    d.read = pick(obj.read, time);
    d.readOff = pick(obj.readOff, time);
    d.wrongOff = pick(obj.wrongOff, time);
    d.wrong = pick(obj.wrong, function (w) {
      if (!isObj(w) || !isTime(w.at)) return undefined;
      return { quiz: String(w.quiz || ''), reason: w.reason === 'revealed' ? 'revealed' : 'wrong', at: w.at };
    });
    d.quizzes = pick(obj.quizzes, function (q) {
      if (!isObj(q)) return undefined;
      var r = {
        current: pick(q.current, function (c) {
          if (!isObj(c) || !isTime(c.at)) return undefined;
          return { response: c.response === undefined ? null : c.response, correct: !!c.correct, revealed: !!c.revealed, at: c.at };
        }),
        latest: isScore(q.latest) ? q.latest : null,
        best: isScore(q.best) ? q.best : null,
        attempts: q.attempts > 0 ? Math.floor(q.attempts) : 0
      };
      if (isTime(q.attemptAt)) r.attemptAt = q.attemptAt;
      if (isTime(q.latestAt)) r.latestAt = q.latestAt;
      // records from before runs were kept: count their attempts as the base
      r.base = isObj(q.runs) ? (q.base > 0 ? Math.floor(q.base) : 0) : r.attempts;
      r.runs = pick(q.runs, function (x) {
        return isObj(x) && isTime(x.at) && isScore(x.score) ? { at: x.at, score: x.score } : undefined;
      });
      return r;
    });
    if (isObj(obj.last) && typeof obj.last.route === 'string' && obj.last.route.indexOf('#/') === 0) {
      d.last = { route: obj.last.route, label: String(obj.last.label || '') };
      if (isTime(obj.last.at)) d.last.at = obj.last.at;
    }
    d.updated = time(obj.updated) || null;
    return d;
  }

  /* ---------------- merging two records ---------------- */

  function later(a, b) { return (a || '') >= (b || '') ? a || null : b || null; }
  function keysOf() {
    var seen = {};
    Array.prototype.forEach.call(arguments, function (o) { Object.keys(o || {}).forEach(function (k) { seen[k] = 1; }); });
    return Object.keys(seen);
  }
  /* Same content, whatever order the keys are in; `updated` does not count. */
  function canon(d) {
    return JSON.stringify(d, function (k, v) {
      if (k === 'updated') return undefined;
      if (!isObj(v)) return v;
      var o = {};
      Object.keys(v).sort().forEach(function (x) { o[x] = v[x]; });
      return o;
    });
  }
  /* A fixed choice between equals, so that both devices settle on the same one. */
  function pickTie(a, b) { return canon(a) <= canon(b) ? a : b; }

  function runsOf(q) { return q.runs || {}; }
  function baseOf(q) { return q.runs ? q.base || 0 : q.attempts || 0; }

  /* The part of a record made after time t: what survives a reset at t made on another device. */
  function after(d, t) {
    var o = blank();
    var newer = function (x) { return x > t ? x : undefined; };
    var newerAt = function (x) { return x.at > t ? x : undefined; };
    o.read = pick(d.read, newer); o.readOff = pick(d.readOff, newer);
    o.wrong = pick(d.wrong, newerAt); o.wrongOff = pick(d.wrongOff, newer);
    o.quizzes = pick(d.quizzes, function (q) {
      var r = { current: pick(q.current, newerAt), latest: null, best: null, attempts: 0, runs: pick(q.runs, newerAt), base: 0 };
      if (q.attemptAt > t) r.attemptAt = q.attemptAt;
      Object.keys(r.runs).forEach(function (k) {
        var x = r.runs[k];
        r.attempts++;
        r.best = r.best == null ? x.score : Math.max(r.best, x.score);
        if (!r.latestAt || x.at > r.latestAt) { r.latestAt = x.at; r.latest = x.score; }
      });
      return r.attempts || r.attemptAt || Object.keys(r.current).length ? r : undefined;
    });
    if (d.last && d.last.at > t) o.last = d.last;
    return o;
  }

  function mergeQuiz(a, b, qids) {
    if (!a || !b) return a || b;
    var r = { current: {}, latest: null, best: null, attempts: 0 };
    var ta = a.attemptAt || '', tb = b.attemptAt || '';
    if (later(ta, tb)) r.attemptAt = later(ta, tb);
    if (ta !== tb) r.current = (ta > tb ? a : b).current;
    else keysOf(a.current, b.current).forEach(function (k) {
      // answered on both devices in the same attempt: the first answer stands
      var x = a.current[k], y = b.current[k];
      r.current[k] = !x || !y ? x || y : x.at !== y.at ? (x.at < y.at ? x : y) : pickTie(x, y);
    });
    r.runs = {};
    keysOf(a.runs, b.runs).forEach(function (k) {
      var x = runsOf(a)[k], y = runsOf(b)[k];
      r.runs[k] = !x || !y ? x || y : x.at !== y.at ? (x.at < y.at ? x : y) : pickTie(x, y);
    });
    r.base = Math.max(baseOf(a), baseOf(b));
    r.attempts = r.base + Object.keys(r.runs).length;
    r.best = a.best == null ? b.best : b.best == null ? a.best : Math.max(a.best, b.best);
    var la = a.latest == null ? null : a, lb = b.latest == null ? null : b;
    var w = !la || !lb ? la || lb : (la.latestAt || '') !== (lb.latestAt || '')
      ? ((la.latestAt || '') > (lb.latestAt || '') ? la : lb) : (la.latest >= lb.latest ? la : lb);
    if (w) { r.latest = w.latest; if (w.latestAt) r.latestAt = w.latestAt; }
    // Half answered here and half there: the attempt is now complete.
    if (ta === tb && covers(r, qids) && !covers(a, qids) && !covers(b, qids)) {
      finishIfComplete(r, qids, Object.keys(r.current).map(function (k) { return r.current[k].at; }).sort().pop());
    }
    return r;
  }
  function covers(r, qids) { return !!qids && !!qids.length && qids.every(function (k) { return !!r.current[k]; }); }
  function qidsOf(quizId) {
    var q = window.GST.quizzes && window.GST.quizzes[quizId];
    return q ? q.questions.map(function (x) { return x.id; }) : null;
  }

  /* Combine two records. Neither is changed. `joinAll` ignores resets: used for an imported
     file and for a device joining the sync, where nothing should be dropped. */
  function merge(a, b, joinAll) {
    var d = blank(), ea = a.epoch || '', eb = b.epoch || '';
    if (ea !== eb && !joinAll) { if (ea < eb) a = after(a, eb); else b = after(b, ea); }
    d.epoch = later(ea, eb);
    keysOf(a.read, b.read, a.readOff, b.readOff).forEach(function (k) {
      var on = later(a.read[k], b.read[k]) || '', off = later(a.readOff[k], b.readOff[k]) || '';
      if (on >= off) d.read[k] = on; else d.readOff[k] = off;
    });
    keysOf(a.wrong, b.wrong, a.wrongOff, b.wrongOff).forEach(function (k) {
      var x = a.wrong[k], y = b.wrong[k];
      var on = !x || !y ? x || y : x.at !== y.at ? (x.at > y.at ? x : y) : pickTie(x, y);
      var off = later(a.wrongOff[k], b.wrongOff[k]) || '';
      if (on && on.at >= off) d.wrong[k] = on; else d.wrongOff[k] = off;
    });
    keysOf(a.quizzes, b.quizzes).forEach(function (k) {
      d.quizzes[k] = mergeQuiz(a.quizzes[k], b.quizzes[k], qidsOf(k));
    });
    var la = a.last, lb = b.last;
    d.last = !la || !lb ? la || lb : (la.at || '') !== (lb.at || '') ? ((la.at || '') > (lb.at || '') ? la : lb) : pickTie(la, lb);
    d.updated = later(a.updated, b.updated);
    return JSON.parse(JSON.stringify(d));
  }

  function load() {
    persistent = storageWorks();
    if (!persistent) return;
    try {
      var raw = window.localStorage.getItem(KEY);
      if (raw) data = sanitize(JSON.parse(raw));
    } catch (e) {
      console.warn('Saved progress could not be read; starting fresh.', e);
      data = blank();
    }
  }

  var listeners = [], onMerge = null;
  function save() {
    data.updated = now();
    if (persistent) {
      try { window.localStorage.setItem(KEY, JSON.stringify(data)); }
      catch (e) { persistent = false; }
    }
    listeners.forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  }

  function quizRec(quizId) {
    if (!data.quizzes[quizId]) data.quizzes[quizId] = { current: {}, latest: null, best: null, attempts: 0 };
    return data.quizzes[quizId];
  }

  function onList(qid, quizId, reason) {
    data.wrong[qid] = { quiz: quizId, reason: reason, at: nowAfter(data.wrongOff[qid]) };
    delete data.wrongOff[qid];
  }
  function offList(qid) {
    data.wrongOff[qid] = nowAfter(data.wrong[qid] && data.wrong[qid].at);
    delete data.wrong[qid];
  }

  load();

  // Another tab saved progress: take it in, so that neither tab overwrites the other.
  window.addEventListener('storage', function (e) {
    if (e.key !== KEY || !e.newValue) return;
    try { S.mergeIn(JSON.parse(e.newValue)); } catch (err) { console.warn(err); }
  });

  var S = (window.GST.store = {
    PASS: PASS,
    isPersistent: function () { return persistent; },
    onChange: function (f) { listeners.push(f); },
    /* f(before) runs when progress arrives from another device or tab; before = snap(). */
    onMerge: function (f, snap) { onMerge = { f: f, snap: snap }; },

    /* reading */
    isRead: function (topicId) { return !!data.read[topicId]; },
    setRead: function (topicId, yes) {
      if (yes) { data.read[topicId] = nowAfter(data.readOff[topicId]); delete data.readOff[topicId]; }
      else { data.readOff[topicId] = nowAfter(data.read[topicId]); delete data.read[topicId]; }
      save();
    },

    /* quizzes */
    quiz: function (quizId) {
      return data.quizzes[quizId] || { current: {}, latest: null, best: null, attempts: 0 };
    },
    answerOf: function (quizId, qid) {
      var q = data.quizzes[quizId];
      return q ? q.current[qid] || null : null;
    },

    /* Record a submitted answer. `qids` lists the question ids in the
       quiz. When every question has an answer or a revealed solution, the
       attempt is complete and its score becomes the latest score. */
    record: function (quizId, qid, response, correct, qids) {
      var r = quizRec(quizId);
      r.current[qid] = { response: response, correct: !!correct, revealed: false, at: now() };
      if (correct) offList(qid);
      else onList(qid, quizId, 'wrong');
      finishIfComplete(r, qids);
      save();
    },

    /* Revealing a solution before answering scores that question as zero. */
    reveal: function (quizId, qid, qids) {
      var r = quizRec(quizId);
      if (r.current[qid]) return;
      r.current[qid] = { response: null, correct: false, revealed: true, at: now() };
      onList(qid, quizId, 'revealed');
      finishIfComplete(r, qids);
      save();
    },

    newAttempt: function (quizId) {
      var r = quizRec(quizId);
      r.current = {};
      r.attemptAt = nowAfter(r.attemptAt);
      save();
    },

    /* Practice from the retry list: updates only the retry list. */
    practise: function (qid, correct) {
      if (correct) offList(qid);
      save();
    },

    wrongList: function () { return data.wrong; },

    /* completion */
    topicComplete: function (topicId) {
      var q = data.quizzes['topic:' + topicId];
      return !!data.read[topicId] && !!q && q.best != null && q.best >= PASS - 1e-9;
    },

    /* position */
    setLast: function (route, label) {
      if (data.last && data.last.route === route) return;
      data.last = { route: route, label: label, at: nowAfter(data.last && data.last.at) };
      save();
    },
    last: function () { return data.last; },

    /* files */
    exportJSON: function () { return JSON.stringify(data, null, 2); },
    importJSON: function (text) {
      var obj = JSON.parse(text);           // throws on malformed text
      data = merge(data, sanitize(obj), true);
      save();
    },
    reset: function () { var t = nowAfter(data.epoch); data = blank(); data.epoch = t; save(); },

    /* syncing (js/sync.js). Both take a parsed record and throw if it is not one. */
    mergeIn: function (obj, joinAll) {
      var d = merge(data, sanitize(obj), joinAll);
      if (canon(d) === canon(data)) return false;
      var before = onMerge ? onMerge.snap() : null;
      data = d;
      save();
      if (onMerge) { try { onMerge.f(before); } catch (e) { console.error(e); } }
      return true;
    },
    sameAs: function (obj) { return canon(sanitize(obj)) === canon(data); },
    _merge: function (a, b, joinAll) { return merge(sanitize(a), sanitize(b), joinAll); }, // exposed for tests
    _canon: canon,


    /* theme (kept apart from progress so a reset leaves it alone) */
    getTheme: function () {
      try { return window.localStorage.getItem(THEME_KEY); } catch (e) { return null; }
    },
    setTheme: function (t) {
      try { window.localStorage.setItem(THEME_KEY, t); } catch (e) { /* in memory only */ }
    }
  });

  /* `qids` is the list of question ids in the quiz as it stands now, so a
     stale answer to a question that was later removed never counts. */
  function finishIfComplete(r, qids, at) {
    if (!covers(r, qids)) return;
    if (!r.runs) { r.runs = {}; r.base = r.attempts || 0; }
    var key = r.attemptAt || 'first';
    if (r.runs[key]) return;             // this attempt has been counted
    var right = qids.filter(function (k) { return r.current[k].correct; }).length;
    var score = right / qids.length;
    r.runs[key] = { at: at || nowAfter(r.latestAt), score: score };
    if (!r.latestAt || r.runs[key].at >= r.latestAt) { r.latest = score; r.latestAt = r.runs[key].at; }
    r.best = r.best == null ? score : Math.max(r.best, score);
    r.attempts = r.base + Object.keys(r.runs).length;
  }

  S._finish = finishIfComplete; // exposed for tests
})();
