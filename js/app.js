/*
 * app.js — router, views and the lesson markup transformer.
 *
 * Lesson bodies (content/chNN/lessons/*.js) are HTML with a few custom tags,
 * turned into typeset blocks here so the look is defined in one place:
 *
 *   <motivation>…</motivation>             opening problem
 *   <defn id="" title="">…</defn>          Definition 3.1.n
 *   <thm id="" title="" kind="Theorem">…   Theorem / Proposition / Corollary / Lemma 3.1.n
 *   <proof>…</proof>, <proof sketch>…      Proof. / Proof sketch (labelled as such)
 *   <example id="" level="easy|gate" title="" origin="">  Example 3.1.n
 *   <mistake title="">…</mistake>          A common mistake
 *   <remark>…</remark>
 *   <deeper title="">…</deeper>            optional, collapsed "Going deeper"
 *   <tref t="3.2"></tref>                  link to a topic by number and title
 *   <figure data-fig="name"></figure>      figure built by content/chNN/figures.js
 */
(function () {
  'use strict';
  var GST = window.GST, U = GST.util, store = GST.store;
  var main = document.getElementById('main');
  var sidebar = document.getElementById('sidebar');
  GST.chapterInfo = GST.chapterInfo || {};

  /* ---------------- lesson transformer ---------------- */

  function topicTitle(id) {
    var m = GST.topicMeta(id);
    return m ? m.title : id;
  }

  function trefHTML(id) {
    var label = '§' + id + ' ' + U.esc(topicTitle(id));
    return GST.isTopicWritten(id)
      ? '<a class="tref" href="#/topic/' + id + '">' + label + '</a>'
      : '<span class="tref tref-unwritten">' + label + ' (not yet written)</span>';
  }

  // Scope labels for material beyond the syllabus, and for exercises, which may be either.
  var SCOPE = {
    beyond: '<span class="scope-tag scope-beyond">Not in the GATE ST syllabus</span>',
    syllabus: '<span class="scope-tag scope-in">In the GATE ST syllabus</span>'
  };

  function transformLesson(topicId, html) {
    var tpl = document.createElement('template');
    tpl.innerHTML = html;
    var root = tpl.content;
    var n = 0;

    function wrap(node, cls, headHTML, tag) {
      var box = document.createElement(tag || 'div');
      box.className = 'env ' + cls;
      if (node.id) box.id = node.id;
      if (headHTML) {
        var h = document.createElement('p');
        h.className = 'env-head';
        h.innerHTML = headHTML;
        box.appendChild(h);
      }
      var body = document.createElement('div');
      body.className = 'env-body';
      while (node.firstChild) body.appendChild(node.firstChild);
      box.appendChild(body);
      node.parentNode.replaceChild(box, node);
      return box;
    }

    var sel = 'motivation,defn,thm,proof,example,mistake,remark,deeper,beyond,exercise,solution,tref';
    Array.prototype.slice.call(root.querySelectorAll(sel)).forEach(function (node) {
      var tag = node.tagName.toLowerCase();
      var t = node.getAttribute('title');
      var tt = t ? ' <span class="env-title">(' + t + ')</span>' : '';
      switch (tag) {
        case 'motivation':
          wrap(node, 'motivation', '<span class="env-label">A problem to start with</span>');
          break;
        case 'defn':
          n++; wrap(node, 'defn', '<span class="env-label">Definition ' + topicId + '.' + n + '</span>' + tt);
          break;
        case 'thm':
          n++; wrap(node, 'thm', '<span class="env-label">' + (node.getAttribute('kind') || 'Theorem') + ' ' +
            topicId + '.' + n + '</span>' + tt);
          break;
        case 'proof':
          var sk = node.hasAttribute('sketch');
          var b = wrap(node, 'proof' + (sk ? ' sketch' : ''),
            '<span class="env-label">' + (sk ? 'Proof sketch' : 'Proof') + '.</span>' +
            (sk ? ' <span class="env-title">This is an outline, not a complete proof.</span>' : ''));
          var qed = document.createElement('p');
          qed.className = 'qed'; qed.setAttribute('aria-label', 'End of proof'); qed.textContent = '∎';
          b.querySelector('.env-body').appendChild(qed);
          break;
        case 'example':
          n++;
          var lvl = node.getAttribute('level');
          var lv = lvl === 'gate' ? 'GATE level' : lvl === 'easy' ? 'warm-up' : '';
          var org = node.getAttribute('origin');
          var orgUrl = node.getAttribute('origin-url');
          var head = '<span class="env-label">Example ' + topicId + '.' + n + '</span>' +
            (lv ? ' <span class="env-level">' + lv + '</span>' : '') + tt;
          var box = wrap(node, 'example' + (lvl ? ' level-' + lvl : ''), head);
          if (org) {
            var o = document.createElement('p');
            o.className = 'env-origin';
            o.innerHTML = 'Origin: ' + (orgUrl ? '<a href="' + U.esc(orgUrl) + '" rel="noopener">' + org + '</a>' : org);
            box.insertBefore(o, box.querySelector('.env-body'));
          }
          break;
        case 'mistake':
          wrap(node, 'mistake', '<span class="env-label">A common mistake</span>' + tt);
          break;
        case 'remark':
          wrap(node, 'remark', '<span class="env-label">Remark.</span>' + tt);
          break;
        case 'deeper':
          var d = document.createElement('details');
          d.className = 'deeper';
          var s = document.createElement('summary');
          s.innerHTML = 'Going deeper (optional)' + (t ? ': ' + t : '');
          d.appendChild(s);
          while (node.firstChild) d.appendChild(node.firstChild);
          node.parentNode.replaceChild(d, node);
          break;
        case 'beyond':
          // material outside the GATE ST syllabus, kept for completeness; not numbered
          wrap(node, 'beyond', SCOPE.beyond + (t ? ' <span class="env-title">' + t + '</span>' : ''));
          break;
        case 'exercise':
          var sc = node.getAttribute('scope');
          var ex = wrap(node, 'exercise', '<span class="env-label">Exercise ' + U.esc(node.getAttribute('n') || '') + '</span>' +
            (SCOPE[sc] ? ' ' + SCOPE[sc] : '') + tt);
          var eo = node.getAttribute('origin');
          if (eo) {
            var op = document.createElement('p');
            op.className = 'env-origin';
            op.textContent = 'From ' + eo;
            ex.insertBefore(op, ex.querySelector('.env-body'));
          }
          break;
        case 'solution':
          var det = document.createElement('details');
          det.className = 'solution';
          var sm = document.createElement('summary');
          sm.textContent = 'Solution';
          det.appendChild(sm);
          var sb = document.createElement('div');
          sb.className = 'solution-body';
          while (node.firstChild) sb.appendChild(node.firstChild);
          det.appendChild(sb);
          node.parentNode.replaceChild(det, node);
          break;
        case 'tref':
          var span = document.createElement('span');
          span.innerHTML = trefHTML(node.getAttribute('t'));
          node.parentNode.replaceChild(span.firstChild, node);
          break;
      }
    });
    return root;
  }

  function buildFigures(root) {
    Array.prototype.slice.call(root.querySelectorAll('figure[data-fig]')).forEach(function (f) {
      var name = f.getAttribute('data-fig');
      var build = GST.figures[name];
      if (!build) { console.error('Missing figure: ' + name); return; }
      f.classList.add('fig');
      var cap = f.getAttribute('data-caption');
      var holder = document.createElement('div');
      holder.className = 'fig-body';
      f.appendChild(holder);
      try { build(holder); } catch (e) { console.error('Figure ' + name + ' failed', e); }
      if (cap) {
        var fc = document.createElement('figcaption');
        fc.innerHTML = cap;
        f.appendChild(fc);
      }
    });
  }

  /* ---------------- sidebar ---------------- */

  function chapterProgress(ch) {
    var done = ch.topics.filter(function (t) { return store.topicComplete(t.id); }).length;
    return { done: done, total: ch.topics.length };
  }

  /* ---------------- "On this page" index for a topic ---------------- */

  // The outline of the topic now on screen: its sections (h2, with h3 under them), the numbered
  // definitions, theorems and examples inside each, the common mistake, then the quiz and sources.
  // Built from the rendered page, so the labels match the numbering and the maths is typeset.
  // It is shown in two places, and CSS shows one: a column at the top right of the page on
  // wide screens, and a closed "On this page" box above the lesson on narrow ones.
  var outline = null;   // { base: '#/topic/3.1', ids: [...] }

  // base: the route of the page ('#/topic/3.1', '#/exercises/3'); opts.sectionsOnly lists only
  // the headings (for the long exercise pages); opts.tail adds the quiz and sources links.
  function buildOutline(base, opts) {
    opts = opts || {};
    var lesson = main.querySelector('.lesson');
    var body = lesson.querySelector('.lesson-body');
    var ids = [], sec = 0, sub = 0, mistakes = 0;
    function link(id, inner, cls) {
      ids.push(id);
      return '<li' + (cls ? ' class="' + cls + '"' : '') + '><a href="' + base + '/' + id + '" data-onpage="' + id + '">' + inner + '</a>';
    }
    // Copy heading HTML without any links in it, since it goes inside a link.
    function unlink(html) {
      var d = document.createElement('div');
      d.innerHTML = html;
      Array.prototype.forEach.call(d.querySelectorAll('a'), function (a) {
        var sp = document.createElement('span');
        while (a.firstChild) sp.appendChild(a.firstChild);
        a.parentNode.replaceChild(sp, a);
      });
      Array.prototype.forEach.call(d.querySelectorAll('[id]'), function (e) { e.removeAttribute('id'); });
      return d.innerHTML;
    }
    var h = '', open = false;   // open: an <ol> of items under the current section is open
    function closeItems() { if (open) { h += '</ol>'; open = false; } }
    function item(id, inner) {
      if (!open) { h += '<ol class="onpage-items">'; open = true; }
      h += link(id, inner) + '</li>';
    }
    var nodes = body.querySelectorAll(opts.sectionsOnly ? 'h2, h3'
      : 'h2, h3, .env.motivation, .env.defn, .env.thm, .env.example, .env.mistake, .env.beyond');
    var inSection = false;
    Array.prototype.forEach.call(nodes, function (el) {
      var tag = el.tagName.toLowerCase();
      if (tag === 'h2' || tag === 'h3') {
        closeItems();
        if (inSection) h += '</li>';
        if (tag === 'h2') { sec++; sub = 0; if (!el.id) el.id = 'sec-' + sec; }
        else { sub++; if (!el.id) el.id = 'sec-' + sec + '-' + sub; }
        h += link(el.id, unlink(el.innerHTML), tag === 'h3' ? 'onpage-sub' : '');
        inSection = true;
        return;
      }
      var label = el.querySelector('.env-label');
      var title = el.querySelector('.env-head .env-title');
      var text = label ? U.esc(label.textContent.replace(/\.$/, '')) : '';
      if (el.classList.contains('motivation')) {
        if (!el.id) el.id = 'start';
        h += link(el.id, text) + '</li>';
        return;
      }
      var t = title ? unlink(title.innerHTML).replace(/^\(/, '').replace(/\)$/, '') : '';
      if (el.classList.contains('beyond')) text = 'Beyond the syllabus:';
      if (!el.id) el.id = el.classList.contains('mistake') ? 'mistake-' + (++mistakes) : 'part-' + ids.length;
      item(el.id, '<span class="onpage-label">' + text + '</span>' + (t ? ' ' + t : ''));
    });
    closeItems();
    if (inSection) h += '</li>';
    if (opts.tail) {
      h += link('tq', 'Topic quiz') + '</li>';
      h += link('src', 'Sources for this topic') + '</li>';
    }
    outline = { base: base, ids: ids };
    var list = '<ol class="onpage-list">' + h + '</ol>';
    var rail = main.querySelector('.onpage-rail');
    rail.innerHTML = '<p class="onpage-head" id="onpage-head">On this page</p>' + list;
    rail.querySelector('ol').setAttribute('aria-labelledby', 'onpage-head');
    var box = document.createElement('details');
    box.className = 'onpage onpage-inline';
    box.innerHTML = '<summary>On this page</summary>' + list;
    lesson.insertBefore(box, body);
    // on a narrow screen, close the box after a jump so the text is not pushed down
    box.addEventListener('click', function (e) { if (e.target.closest('a')) box.open = false; });
  }

  // Mark the part of the page now being read: the last outline target whose top is above
  // a line just under the masthead.
  function markOnpage() {
    if (!outline) return;
    var line = document.querySelector('.masthead').getBoundingClientRect().bottom + 40;
    var cur = null;
    for (var i = 0; i < outline.ids.length; i++) {
      var el = document.getElementById(outline.ids[i]);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= line) cur = outline.ids[i]; else break;
    }
    Array.prototype.forEach.call(main.querySelectorAll('[data-onpage]'), function (a) {
      if (a.getAttribute('data-onpage') === cur) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    // keep the marked entry visible in the right-hand column when the list is taller than the screen
    var rail = main.querySelector('.onpage-rail');
    var a = rail && rail.querySelector('[aria-current="location"]');
    if (a && rail.scrollHeight > rail.clientHeight) {
      var r = rail.getBoundingClientRect(), b = a.getBoundingClientRect();
      if (b.top < r.top + 24) rail.scrollTop -= (r.top + 24 - b.top);
      else if (b.bottom > r.bottom - 24) rail.scrollTop += (b.bottom - r.bottom + 24);
    }
  }
  var onpageTick = false;
  window.addEventListener('scroll', function () {
    if (onpageTick || !outline) return;
    onpageTick = true;
    window.requestAnimationFrame(function () { onpageTick = false; markOnpage(); });
  }, { passive: true });

  function renderSidebar(route) {
    route = route.replace(/^(#\/(?:topic|exercises)\/[^/]+)\/.*$/, '$1');
    var h = '<p class="side-home"><a href="#/">Contents and progress</a></p><ol class="toc">';
    GST.syllabus.forEach(function (ch) {
      var written = GST.isChapterWritten(ch);
      h += '<li class="toc-ch' + (written ? '' : ' unwritten') + '">';
      if (written) {
        var p = chapterProgress(ch);
        h += '<a href="#/chapter/' + ch.n + '"><span class="toc-n">' + ch.n + '</span> ' + U.esc(ch.title) +
          '</a> <span class="toc-meta">' + p.done + '/' + p.total + '</span>';
        h += '<ol class="toc-topics">';
        ch.topics.forEach(function (t) {
          var c = store.topicComplete(t.id);
          h += '<li><a href="#/topic/' + t.id + '"' + (c ? ' class="is-complete"' : '') + '>' +
            '<span class="toc-n">' + t.id + '</span> ' + U.esc(t.short || t.title) +
            (c ? ' <span class="toc-done">done</span>' : '') + '</a></li>';
        });
        h += '<li><a href="#/quiz/chapter/' + ch.n + '"><span class="toc-n"></span> Chapter quiz</a></li>';
        if (GST.exercises[ch.n]) h += '<li><a href="#/exercises/' + ch.n + '"><span class="toc-n"></span> Chapter exercises</a></li>';
        h += '</ol>';
      } else if (GST.isChapterStarted(ch)) {
        var have = ch.topics.filter(function (t) { return GST.topics[t.id]; });
        h += '<a href="#/chapter/' + ch.n + '"><span class="toc-n">' + ch.n + '</span> ' + U.esc(ch.title) +
          '</a> <span class="toc-meta">' + have.length + ' of ' + ch.topics.length + ' topics written</span>';
        h += '<ol class="toc-topics">';
        have.forEach(function (t) {
          var c = store.topicComplete(t.id);
          h += '<li><a href="#/topic/' + t.id + '"' + (c ? ' class="is-complete"' : '') + '>' +
            '<span class="toc-n">' + t.id + '</span> ' + U.esc(t.short || t.title) +
            (c ? ' <span class="toc-done">done</span>' : '') + '</a></li>';
        });
        h += '</ol>';
      } else {
        h += '<span class="toc-off"><span class="toc-n">' + ch.n + '</span> ' + U.esc(ch.title) +
          '</span> <span class="toc-meta">Not yet written</span>';
      }
      h += '</li>';
    });
    h += '</ol><ul class="side-links">' +
      '<li><a href="#/review">Questions to retry</a></li>' +
      '<li><a href="#/progress">Your progress and sync</a></li>' +
      '<li><a href="#/page/notation">Notation and conventions</a></li>' +
      '<li><a href="#/page/sources">Sources and licences</a></li>' +
      '<li><a href="#/page/about">About this course</a></li></ul>';
    sidebar.innerHTML = h;
    // mark the current page
    Array.prototype.slice.call(sidebar.querySelectorAll('a')).forEach(function (a) {
      if (a.getAttribute('href') === route) a.setAttribute('aria-current', 'page');
    });
  }

  /* ---------------- views ---------------- */

  function setTitle(s) { document.title = s + ' · GATE Statistics'; }

  function progressBar(done, total, label) {
    var pct = total ? Math.round(100 * done / total) : 0;
    return '<span class="pbar" role="img" aria-label="' + U.esc(label || '') + ' ' + done + ' of ' + total + '">' +
      '<span class="pbar-fill" style="width:' + pct + '%"></span></span>';
  }

  function viewHome() {
    setTitle('Contents');
    var all = 0, done = 0;
    GST.syllabus.forEach(function (ch) {
      all += ch.topics.length;
      done += chapterProgress(ch).done;
    });
    var last = store.last();
    var order = GST.readingOrder();
    var firstUndone = order.filter(function (id) { return !store.topicComplete(id); })[0];
    var wrongN = Object.keys(store.wrongList()).length;

    var h = '<h1 tabindex="-1">GATE Statistics</h1>' +
      '<p class="lede">A course on the GATE 2027 Statistics (ST) syllabus, written for undergraduates who know ' +
      'school calculus and algebra. Read the chapters in order; each topic ends with a short quiz in the ' +
      'GATE formats, and each chapter ends with a longer one.</p>';

    h += '<section class="home-progress" aria-labelledby="hp"><h2 id="hp">Where you are</h2>';
    if (last) {
      h += '<p><a class="continue" href="' + U.esc(last.route) + '">Continue: ' + U.esc(last.label) + '</a></p>';
    } else if (order.length) {
      h += '<p><a class="continue" href="#/topic/' + order[0] + '">Start: ' + order[0] + ' ' +
        U.esc(topicTitle(order[0])) + '</a></p>';
    }
    if (firstUndone && last) {
      h += '<p class="small">First topic not yet complete: <a href="#/topic/' + firstUndone + '">' +
        firstUndone + ' ' + U.esc(topicTitle(firstUndone)) + '</a></p>';
    }
    h += '<p>Overall: ' + done + ' of ' + all + ' syllabus topics complete. ' + progressBar(done, all, 'Overall') + '</p>';
    h += '<p class="small">A topic is complete when you have marked it as read and scored at least 70% on its quiz.</p>';
    h += '<p>' + (wrongN
      ? '<a href="#/review">' + wrongN + ' question' + (wrongN === 1 ? '' : 's') + ' to retry</a>'
      : 'No questions waiting to be retried.') + '</p>';
    h += '</section>';

    h += '<section aria-labelledby="hc"><h2 id="hc">Contents</h2><ol class="contents">';
    GST.syllabus.forEach(function (ch) {
      var written = GST.isChapterWritten(ch);
      h += '<li class="contents-ch">';
      if (written) {
        var p = chapterProgress(ch);
        var cq = store.quiz('chapter:' + ch.n);
        h += '<h3><a href="#/chapter/' + ch.n + '"><span class="toc-n">' + ch.n + '</span> ' + U.esc(ch.title) + '</a></h3>' +
          '<p class="contents-meta">' + p.done + ' of ' + p.total + ' topics complete ' +
          progressBar(p.done, p.total, 'Chapter ' + ch.n) +
          ' · chapter quiz ' + (cq.best == null ? 'not taken' : 'best ' + U.pct(cq.best)) + '</p>';
      } else if (GST.isChapterStarted(ch)) {
        var have = ch.topics.filter(function (t) { return GST.topics[t.id]; });
        var haveDone = have.filter(function (t) { return store.topicComplete(t.id); }).length;
        h += '<h3><a href="#/chapter/' + ch.n + '"><span class="toc-n">' + ch.n + '</span> ' + U.esc(ch.title) + '</a></h3>' +
          '<p class="contents-meta">Partly written: ' + have.map(function (t) { return t.id; }).join(', ') +
          ' · ' + haveDone + ' of ' + have.length + ' complete ' + progressBar(haveDone, have.length, 'Chapter ' + ch.n) + '</p>';
      } else {
        h += '<h3><span class="toc-n">' + ch.n + '</span> ' + U.esc(ch.title) + '</h3>' +
          '<p class="contents-meta">Not yet written</p>';
      }
      h += '</li>';
    });
    h += '</ol></section>';
    main.innerHTML = h;
  }

  function viewChapter(n) {
    var ch = GST.syllabus.filter(function (c) { return c.n === n; })[0];
    if (!ch) return viewNotFound();
    setTitle('Chapter ' + n + ' ' + ch.title);
    var h = '<p class="crumb"><a href="#/">Contents</a></p>' +
      '<h1 tabindex="-1"><span class="toc-n">Chapter ' + n + '</span> ' + U.esc(ch.title) + '</h1>';
    if (!GST.isChapterWritten(ch) && GST.isChapterStarted(ch)) {
      var pinfo = GST.chapterInfo[n];
      h += '<p class="lede">Partly written. The topics linked below are ready; the rest of the chapter, and its chapter quiz, come later.</p>';
      if (pinfo && pinfo.intro) h += '<div class="prose">' + pinfo.intro + '</div>';
      h += '<h2>Topics</h2><ol class="topic-list">';
      ch.topics.forEach(function (t) {
        if (!GST.topics[t.id]) {
          h += '<li class="topic-unwritten"><span class="toc-n">' + t.id + '</span> ' + U.esc(t.title) +
            ' <span class="topic-state">not yet written</span></li>';
          return;
        }
        var q = store.quiz('topic:' + t.id);
        var state = store.topicComplete(t.id) ? 'complete'
          : (store.isRead(t.id) ? 'read' : 'not read') + ' · quiz ' + (q.best == null ? 'not taken' : 'best ' + U.pct(q.best));
        h += '<li><a href="#/topic/' + t.id + '"><span class="toc-n">' + t.id + '</span> ' + U.esc(t.title) +
          '</a> <span class="topic-state">' + state + '</span></li>';
      });
      main.innerHTML = h + '</ol>';
      GST.renderMath(main);
      return;
    }
    if (!GST.isChapterWritten(ch)) {
      h += '<p class="lede">Not yet written. This chapter will cover these syllabus items:</p><ol class="plain-list">';
      ch.topics.forEach(function (t) { h += '<li>' + t.id + ' ' + U.esc(t.title) + '</li>'; });
      main.innerHTML = h + '</ol>';
      return;
    }
    var info = GST.chapterInfo[n];
    if (info && info.intro) h += '<div class="prose">' + info.intro + '</div>';
    h += '<h2>Topics</h2><ol class="topic-list">';
    ch.topics.forEach(function (t) {
      var q = store.quiz('topic:' + t.id);
      var state = store.topicComplete(t.id) ? 'complete'
        : (store.isRead(t.id) ? 'read' : 'not read') + ' · quiz ' + (q.best == null ? 'not taken' : 'best ' + U.pct(q.best));
      h += '<li><a href="#/topic/' + t.id + '"><span class="toc-n">' + t.id + '</span> ' + U.esc(t.title) +
        '</a> <span class="topic-state">' + state + '</span></li>';
    });
    h += '</ol>';
    var cq = store.quiz('chapter:' + n);
    h += '<h2>Chapter quiz</h2><p>' + GST.quizzes['chapter:' + n].questions.length +
      ' questions covering every topic, none repeated from the topic quizzes. ' +
      '<a href="#/quiz/chapter/' + n + '">Take the chapter quiz</a>' +
      (cq.best == null ? '' : ' (latest ' + U.pct(cq.latest) + ', best ' + U.pct(cq.best) + ')') + '.</p>';
    if (GST.exercises[n]) {
      h += '<h2>Chapter exercises</h2><p>' + GST.exercises[n].summary +
        ' <a href="#/exercises/' + n + '">Open the exercises</a>.</p>';
    }
    main.innerHTML = h;
    GST.renderMath(main);
  }

  // A practice set (as in the Chapter 1 tool topics) is longer and grouped by technique.
  function quizBlurb(quiz) {
    if (!quiz) return '';
    var n = quiz.questions.length;
    var grouped = quiz.questions.some(function (q) { return q.group; });
    return n + ' questions' + (grouped ? ', grouped by technique' : '') + ', from warm-up to ' + (n > 8 ? 'exam' : 'GATE') + ' level.';
  }

  function viewTopic(id, anchor) {
    var t = GST.topics[id], meta = GST.topicMeta(id);
    if (!t || !meta) return viewNotFound();
    var ch = GST.chapterOf(id);
    setTitle(id + ' ' + meta.title);
    store.setLast('#/topic/' + id, id + ' ' + meta.title);

    var h = '<div class="topic-wrap"><article class="lesson">' +
      '<p class="crumb"><a href="#/chapter/' + ch.n + '">Chapter ' + ch.n + ' · ' + U.esc(ch.title) + '</a></p>' +
      '<h1 tabindex="-1"><span class="toc-n">' + id + '</span> ' + U.esc(meta.title) + '</h1>';
    if (t.prereqs && t.prereqs.length) {
      h += '<p class="prereq"><strong>Builds on:</strong> ' + t.prereqs.map(function (p) {
        if (typeof p === 'string' && /^\d+\.\d+$/.test(p)) return trefHTML(p);
        return p; // free text, such as "school algebra"
      }).join('; ') + '.</p>';
    }
    h += '<p class="topic-status" id="topic-status"></p>';
    h += '<div class="prose lesson-body"></div>';
    h += '<section class="read-mark" aria-labelledby="rm"><h2 id="rm" class="visually-hidden">Mark as read</h2>' +
      '<button type="button" class="btn" id="read-btn" aria-pressed="false"></button></section>';
    h += '<section class="topic-quiz" aria-labelledby="tq"><h2 id="tq">Topic quiz</h2>' +
      '<p class="small">' + quizBlurb(GST.quizzes['topic:' + id]) + ' Solutions open after you submit an answer or ask to see one.</p>' +
      '<div id="quiz-holder"></div></section>';
    h += '<section class="sources" aria-labelledby="src"><h2 id="src">Sources for this topic</h2><ul>' +
      (t.sources || []).map(function (s) {
        return '<li><a href="' + U.esc(s.url) + '" rel="noopener">' + s.label + '</a>' +
          (s.note ? '. ' + s.note : '') + '</li>';
      }).join('') + '</ul></section>';

    // previous / next
    var order = GST.readingOrder(), i = order.indexOf(id);
    h += '<nav class="pager" aria-label="Topic navigation">' +
      (i > 0 ? '<a rel="prev" href="#/topic/' + order[i - 1] + '">Previous: ' + order[i - 1] + ' ' + U.esc(topicTitle(order[i - 1])) + '</a>' : '<span></span>') +
      (i < order.length - 1
        ? '<a rel="next" href="#/topic/' + order[i + 1] + '">Next: ' + order[i + 1] + ' ' + U.esc(topicTitle(order[i + 1])) + '</a>'
        : '<a rel="next" href="#/quiz/chapter/' + ch.n + '">Next: Chapter ' + ch.n + ' quiz</a>') +
      '</nav></article><nav class="onpage onpage-rail" aria-label="On this page"></nav></div>';
    main.innerHTML = h;
    main.classList.add('has-onpage');

    var body = main.querySelector('.lesson-body');
    body.appendChild(transformLesson(id, t.body));
    buildFigures(body);
    GST.renderMath(main.querySelector('.lesson'));

    var btn = document.getElementById('read-btn');
    var st = document.getElementById('topic-status');
    function paintStatus() {
      var r = store.isRead(id), q = store.quiz('topic:' + id);
      btn.textContent = r ? 'Marked as read (select to undo)' : 'Mark this topic as read';
      btn.setAttribute('aria-pressed', r ? 'true' : 'false');
      st.textContent = store.topicComplete(id)
        ? 'Complete: read, and quiz best score ' + U.pct(q.best) + '.'
        : 'Read: ' + (r ? 'yes' : 'not yet') + ' · Quiz best: ' + (q.best == null ? 'not taken' : U.pct(q.best)) +
          ' · Complete when read and the quiz score is at least 70%.';
    }
    btn.addEventListener('click', function () { store.setRead(id, !store.isRead(id)); paintStatus(); renderSidebar(location.hash); });
    paintStatus();

    var holder = document.getElementById('quiz-holder');
    if (GST.quizzes['topic:' + id]) {
      GST.quiz.render(holder, 'topic:' + id);
      store.onChange(function () { if (document.body.contains(btn)) paintStatus(); });
    } else {
      holder.innerHTML = '<p>Not yet written.</p>';
    }
    buildOutline('#/topic/' + id, { tail: true });
    markOnpage();
    if (anchor) scrollToId(anchor);
  }

  function viewExercises(n, anchor) {
    var ch = GST.syllabus.filter(function (c) { return c.n === n; })[0];
    var ex = GST.exercises[n];
    if (!ch || !ex) return viewNotFound();
    setTitle('Chapter ' + n + ' exercises');
    var h = '<div class="topic-wrap"><article class="lesson">' +
      '<p class="crumb"><a href="#/chapter/' + n + '">Chapter ' + n + ' · ' + U.esc(ch.title) + '</a></p>' +
      '<h1 tabindex="-1">Chapter ' + n + ' exercises</h1>' +
      '<div class="prose">' + ex.intro + '</div>' +
      '<div class="prose lesson-body"></div>' +
      '<section class="sources" aria-labelledby="src"><h2 id="src">Sources for these exercises</h2><ul>' +
      (ex.sources || []).map(function (s) {
        return '<li><a href="' + U.esc(s.url) + '" rel="noopener">' + s.label + '</a>' + (s.note ? '. ' + s.note : '') + '</li>';
      }).join('') + '</ul></section>' +
      '<nav class="pager" aria-label="Chapter navigation"><a rel="prev" href="#/quiz/chapter/' + n + '">Previous: Chapter ' + n + ' quiz</a>' +
      '<a href="#/chapter/' + n + '">Chapter ' + n + ' contents</a></nav>' +
      '</article><nav class="onpage onpage-rail" aria-label="On this page"></nav></div>';
    main.innerHTML = h;
    main.classList.add('has-onpage');
    var body = main.querySelector('.lesson-body');
    body.appendChild(transformLesson(String(n), ex.body));
    GST.renderMath(main.querySelector('.lesson'));
    buildOutline('#/exercises/' + n, { sectionsOnly: true });
    markOnpage();
    if (anchor) scrollToId(anchor);
  }

  function viewChapterQuiz(n) {
    var ch = GST.syllabus.filter(function (c) { return c.n === n; })[0];
    var quiz = GST.quizzes['chapter:' + n];
    if (!ch || !quiz) return viewNotFound();
    setTitle('Chapter ' + n + ' quiz');
    store.setLast('#/quiz/chapter/' + n, 'Chapter ' + n + ' quiz');
    main.innerHTML = '<p class="crumb"><a href="#/chapter/' + n + '">Chapter ' + n + ' · ' + U.esc(ch.title) + '</a></p>' +
      '<h1 tabindex="-1">Chapter ' + n + ' quiz</h1>' +
      '<p class="small">' + quiz.questions.length + ' questions covering every topic in the chapter. ' +
      'Each question names the topic it tests.</p><div id="quiz-holder"></div>';
    GST.quiz.render(document.getElementById('quiz-holder'), 'chapter:' + n);
  }

  function findQuestion(qid) {
    var ids = Object.keys(GST.quizzes);
    for (var i = 0; i < ids.length; i++) {
      var qs = GST.quizzes[ids[i]].questions;
      for (var j = 0; j < qs.length; j++) if (qs[j].id === qid) return { quizId: ids[i], q: qs[j] };
    }
    return null;
  }

  function quizTitle(quizId) {
    var p = quizId.split(':');
    return p[0] === 'topic' ? 'Topic ' + p[1] + ' quiz' : 'Chapter ' + p[1] + ' quiz';
  }
  function quizHref(quizId, qid) {
    var p = quizId.split(':');
    return (p[0] === 'topic' ? '#/topic/' + p[1] : '#/quiz/chapter/' + p[1]) + (qid ? '/q-' + qid : '');
  }

  function viewReview() {
    setTitle('Questions to retry');
    var w = store.wrongList();
    var items = Object.keys(w).map(function (qid) {
      var f = findQuestion(qid);
      return f ? { q: f.q, quizTitle: quizTitle(f.quizId), href: quizHref(f.quizId, qid), reason: w[qid].reason } : null;
    }).filter(Boolean);
    main.innerHTML = '<h1 tabindex="-1">Questions to retry</h1>' +
      '<p>Every question you answered wrongly, or whose solution you opened before answering. ' +
      'Answer one correctly here and it leaves the list. Practice here does not change your quiz scores; ' +
      'to improve a score, start a new attempt of that quiz.</p>' +
      (items.length ? '' : '<p><strong>The list is empty.</strong></p>') + '<div id="review-holder"></div>';
    if (items.length) GST.quiz.renderPractice(document.getElementById('review-holder'), items);
  }

  function viewProgress() {
    var version = document.querySelector('meta[name="app-version"]');   // hosted copy only
    setTitle('Your progress and sync');
    var rows = '';
    Object.keys(GST.quizzes).sort().forEach(function (qz) {
      var r = store.quiz(qz);
      rows += '<tr><th scope="row"><a href="' + quizHref(qz) + '">' + quizTitle(qz) + '</a></th><td>' +
        (r.latest == null ? '–' : U.pct(r.latest)) + '</td><td>' + (r.best == null ? '–' : U.pct(r.best)) +
        '</td><td>' + (r.attempts || 0) + '</td></tr>';
    });
    main.innerHTML = '<h1 tabindex="-1">Your progress and sync</h1>' +
      '<section id="sync-box" aria-labelledby="sync-h"></section>' +
      '<h2>Progress file</h2><p>Progress is kept on this device' + (store.isPersistent() ? '' :
        ' (<strong>this browser is blocking storage, so it lasts only until the tab is closed</strong>)') +
      '. Export it to keep a copy. Importing a file adds it to the progress already here; to go back to exactly what a file holds, reset first and then import it.</p>' +
      '<p class="actions"><button type="button" class="btn" id="exp">Export progress</button> ' +
      '<label class="btn btn-file">Import progress <input type="file" id="imp" accept="application/json,.json"></label> ' +
      '<button type="button" class="btn btn-danger" id="rst">Reset all progress</button></p>' +
      '<p id="file-msg" role="status" aria-live="polite"></p>' +
      '<h2>Quiz scores</h2><div class="table-wrap"><table class="scores"><thead><tr><th scope="col">Quiz</th>' +
      '<th scope="col">Latest</th><th scope="col">Best</th><th scope="col">Completed attempts</th></tr></thead><tbody>' +
      rows + '</tbody></table></div>' +
      (version ? '<p class="small">App version ' + U.esc(version.content) + '</p>' : '');
    paintSync();
    var msg = document.getElementById('file-msg');
    document.getElementById('exp').addEventListener('click', function () {
      var blob = new Blob([store.exportJSON()], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'gate-st-progress-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      msg.textContent = 'Progress file saved to your downloads.';
    });
    document.getElementById('imp').addEventListener('change', function (e) {
      var f = e.target.files[0];
      if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        try {
          store.importJSON(String(rd.result));
          route();
          document.getElementById('file-msg').textContent = 'Progress imported.';
        } catch (err) {
          msg.textContent = 'Could not import: ' + err.message;
        }
      };
      rd.readAsText(f);
    });
    document.getElementById('rst').addEventListener('click', function () {
      if (window.confirm('Delete all progress ' + (GST.sync.status().state === 'off' ? 'on this device' : 'on this device and on every device it syncs with') +
          ': topics read, quiz answers, scores and the retry list? This cannot be undone unless you have exported a file.')) {
        store.reset();
        route();
        document.getElementById('file-msg').textContent = 'All progress has been reset.';
      }
    });
  }

  /* The sync section of the progress page: a form before connecting, the status afterwards. */
  function syncLine(s) {
    if (s.state === 'syncing') return 'Syncing…';
    if (s.state === 'idle') return 'Synced' + (s.at ? ' ' + new Date(s.at).toLocaleString() : '') + '.';
    return s.message;
  }
  function paintSync(note) {
    var box = document.getElementById('sync-box');
    if (!box) return;
    var s = GST.sync.status();
    if (s.state !== 'off') {
      box.innerHTML = '<h2 id="sync-h">Sync between devices</h2>' +
        '<p id="sync-status" role="status">' + U.esc(syncLine(s)) + '</p>' +
        '<p>This device syncs when you open the course, after you answer a question, and when you come back online.</p>' +
        '<p class="actions"><button type="button" class="btn" id="sync-now">Sync now</button> ' +
        '<button type="button" class="btn btn-quiet" id="sync-off">Disconnect this device</button></p>';
      document.getElementById('sync-now').addEventListener('click', function () { GST.sync.now(); });
      document.getElementById('sync-off').addEventListener('click', function () {
        GST.sync.disconnect();
        paintSync('Disconnected. The token was removed from this device; your progress is still here.');
      });
      return;
    }
    box.innerHTML = '<h2 id="sync-h">Sync between devices</h2>' +
      '<p>Not connected. To keep your phone and laptop in step, paste your GitHub token here once on each device. ' +
      'It stays in this browser and only opens the private repository that holds your progress.</p>' +
      '<form id="sync-form" class="sync-form"><label for="sync-token">GitHub token</label>' +
      '<input id="sync-token" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="github_pat_…" required>' +
      '<button type="submit" class="btn">Connect</button></form>' +
      '<p id="sync-status" role="status">' + U.esc(note || '') + '</p>';
    document.getElementById('sync-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = e.target.querySelector('button'), line = document.getElementById('sync-status');
      btn.disabled = true; line.textContent = 'Connecting…';
      GST.sync.connect(document.getElementById('sync-token').value).catch(function (err) {
        if (document.getElementById('sync-form')) { btn.disabled = false; document.getElementById('sync-status').textContent = err.message; }
        else paintSync(err.message);
      });
    });
  }

  /* Progress arrived from another device. Redraw the page if it shows progress, but never
     while a question holds an answer that has not been submitted. */
  var syncBanner = false;
  function quizState() {
    var m = (location.hash || '').match(/^#\/(topic|quiz\/chapter)\/([\d.]+)/);
    if (!m) return '';
    return JSON.stringify(store.quiz((m[1] === 'topic' ? 'topic:' : 'chapter:') + m[2]).current);
  }
  function refreshFromSync(before) {
    renderSidebar((location.hash || '#/').split('/').slice(0, /^#\/quiz/.test(location.hash) ? 4 : 3).join('/'));
    var page = (location.hash || '#/').replace(/^#\/?/, '').split('/')[0];
    var pending = Array.prototype.some.call(main.querySelectorAll('input:not(:disabled)'), function (i) {
      return i.type === 'text' ? i.value !== '' : i.checked;
    });
    var redraw = !page || page === 'chapter' || page === 'progress' ||
      ((page === 'topic' || page === 'quiz') && before !== quizState());
    if (!redraw || pending) return;
    var y = window.scrollY;
    outline = null;
    routed = false;                        // leave the focus where it is
    route();
    window.scrollTo(0, y);
  }
  store.onMerge(refreshFromSync, quizState);
  GST.sync.onChange(function () {
    var s = GST.sync.status(), box = document.getElementById('sync-box');
    if (box && !!document.getElementById('sync-form') !== (s.state === 'off')) paintSync();
    else if (box && s.state !== 'off') document.getElementById('sync-status').textContent = syncLine(s);
    // An expired token needs the student; being offline does not.
    var b = document.getElementById('storage-banner');
    if (s.state === 'auth') {
      b.innerHTML = U.esc(s.message) + ' <a href="#/progress">Open sync</a>';
      b.hidden = false; syncBanner = true;
    } else if (syncBanner) { b.hidden = true; syncBanner = false; }
  });

  function viewPage(id) {
    var p = GST.pages[id];
    if (!p) return viewNotFound();
    setTitle(p.title);
    main.innerHTML = '<article class="prose page"><h1 tabindex="-1">' + U.esc(p.title) + '</h1>' + p.body + '</article>';
    GST.renderMath(main);
  }

  /* ---------------- search ---------------- */

  var index = null;
  /* Snippets are cut at arbitrary points, so maths in them could not be
     rendered: show prose only, with each formula replaced by an ellipsis. */
  function prose(text) {
    return text.replace(/\$\$[\s\S]*?\$\$/g, ' … ').replace(/\$[^$]*\$/g, '…')
      .replace(/\\\(|\\\)/g, '').replace(/\s+/g, ' ').trim();
  }
  function buildIndex() {
    index = [];
    Object.keys(GST.topics).forEach(function (id) {
      var t = GST.topics[id];
      index.push({ href: '#/topic/' + id, title: id + ' ' + topicTitle(id), text: U.plain(t.body) });
      index[index.length - 1].prose = prose(index[index.length - 1].text);
    });
    Object.keys(GST.exercises).forEach(function (n) {
      index.push({ href: '#/exercises/' + n, title: 'Chapter ' + n + ' exercises', text: U.plain(GST.exercises[n].body) });
      index[index.length - 1].prose = prose(index[index.length - 1].text);
    });
    Object.keys(GST.pages).forEach(function (id) {
      index.push({ href: '#/page/' + id, title: GST.pages[id].title, text: U.plain(GST.pages[id].body) });
      index[index.length - 1].prose = prose(index[index.length - 1].text);
    });
  }

  function viewSearch(q) {
    setTitle('Search');
    if (!index) buildIndex();
    document.getElementById('search-input').value = q;
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    var res = !terms.length ? [] : index.map(function (e) {
      var lt = e.text.toLowerCase(), ltt = e.title.toLowerCase(), score = 0;
      for (var i = 0; i < terms.length; i++) {
        var c = lt.split(terms[i]).length - 1, ct = ltt.split(terms[i]).length - 1;
        if (!c && !ct) return null;
        score += c + 10 * ct;
      }
      var at = Math.max(0, e.prose.toLowerCase().indexOf(terms[0]));
      var from = Math.max(0, at - 80);
      var snip = (from > 0 ? '… ' : '') + e.prose.slice(from, at + 160) + ' …';
      return { e: e, score: score, snip: snip };
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score; });

    var h = '<h1 tabindex="-1">Search</h1><p>' + (terms.length
      ? res.length + ' result' + (res.length === 1 ? '' : 's') + ' for <strong>' + U.esc(q) + '</strong>.'
      : 'Type a word or phrase in the search box.') + '</p><ol class="search-results">';
    res.forEach(function (r) {
      var s = U.esc(r.snip);
      terms.forEach(function (t) {
        s = s.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>');
      });
      h += '<li><a href="' + r.e.href + '">' + U.esc(r.e.title) + '</a><p class="snippet">' + s + '</p></li>';
    });
    main.innerHTML = h + '</ol>';
  }

  function viewNotFound() {
    setTitle('Not found');
    main.innerHTML = '<h1 tabindex="-1">Page not found</h1><p><a href="#/">Go to the contents</a>.</p>';
  }

  /* ---------------- router ---------------- */

  function scrollToId(id) {
    var el = document.getElementById(id);
    if (el) {
      el.scrollIntoView();
      var f = el.querySelector('h3, .env-head') || el;
      if (!f.hasAttribute('tabindex')) f.setAttribute('tabindex', '-1');
      f.focus({ preventScroll: true });
      return true;
    }
    return false;
  }

  function route() {
    var hash = location.hash || '#/';
    var parts = hash.replace(/^#\/?/, '').split('/');
    var m;
    closeMenu();
    // A link within the topic already on screen (from the "On this page" index, or Back and
    // Forward between its parts) only scrolls: re-rendering would reset the page for nothing.
    if ((parts[0] === 'topic' || parts[0] === 'exercises') && outline &&
        outline.base === '#/' + parts[0] + '/' + parts[1] && main.querySelector('.lesson')) {
      if (!(parts[2] && scrollToId(parts[2]))) window.scrollTo(0, 0);
      markOnpage();
      return;
    }
    outline = null;
    main.classList.remove('has-onpage');
    try {
      if (!parts[0]) viewHome();
      else if (parts[0] === 'chapter' && parts[1]) viewChapter(parseInt(parts[1], 10));
      else if (parts[0] === 'topic' && parts[1]) viewTopic(parts[1], parts[2]);
      else if (parts[0] === 'exercises' && parts[1]) viewExercises(parseInt(parts[1], 10), parts[2]);
      else if (parts[0] === 'quiz' && parts[1] === 'chapter') { viewChapterQuiz(parseInt(parts[2], 10)); if (parts[3]) scrollToId(parts[3]); }
      else if (parts[0] === 'review') viewReview();
      else if (parts[0] === 'progress') viewProgress();
      else if (parts[0] === 'page' && parts[1]) viewPage(parts[1]);
      else if ((m = hash.match(/^#\/search\/?(.*)$/))) viewSearch(decodeURIComponent(m[1] || ''));
      else viewNotFound();
    } catch (e) {
      console.error(e);
      main.innerHTML = '<h1 tabindex="-1">Something went wrong</h1><p>This page could not be shown. ' +
        'Please report the address of this page.</p>';
    }
    var base = '#/' + parts.slice(0, parts[0] === 'quiz' ? 3 : 2).join('/');
    renderSidebar(base === '#/' ? '#/' : base);
    var hasAnchor = ((parts[0] === 'topic' || parts[0] === 'exercises') && parts[2]) || (parts[0] === 'quiz' && parts[3]);
    if (!hasAnchor) {
      window.scrollTo(0, 0);
      var h1 = main.querySelector('h1');
      if (h1 && routed) h1.focus({ preventScroll: true });
    }
    routed = true;
  }
  var routed = false;

  /* ---------------- chrome: menu, theme, search, storage notice ---------------- */

  var toggle = document.querySelector('.menu-toggle');
  function closeMenu() {
    document.body.classList.remove('menu-open');
    toggle.setAttribute('aria-expanded', 'false');
  }
  toggle.addEventListener('click', function () {
    var open = !document.body.classList.contains('menu-open');
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { var a = sidebar.querySelector('a'); if (a) a.focus(); }
  });
  // Some phone browsers still scroll the page behind an open menu: ignore swipes outside it.
  document.addEventListener('touchmove', function (e) {
    if (document.body.classList.contains('menu-open') && !sidebar.contains(e.target) && e.cancelable) e.preventDefault();
  }, { passive: false });
  // a tap on the dimmed page beside the open menu closes it
  document.addEventListener('click', function (e) {
    if (document.body.classList.contains('menu-open') && !sidebar.contains(e.target) && !toggle.contains(e.target)) closeMenu();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { closeMenu(); toggle.focus(); }
  });

  var themeBtn = document.getElementById('theme-toggle');
  function paintTheme() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.textContent = dark ? 'Light mode' : 'Dark mode';
    themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
  }
  themeBtn.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    store.setTheme(next);
    paintTheme();
    // figures read colours from CSS, so redraw the current page
    if (main.querySelector('figure.fig')) route();
  });
  paintTheme();

  document.getElementById('search-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var q = document.getElementById('search-input').value.trim();
    location.hash = '#/search/' + encodeURIComponent(q);
  });

  if (!store.isPersistent()) {
    var b = document.getElementById('storage-banner');
    b.innerHTML = 'This browser is blocking storage for this page, so your progress lasts only until you close the tab. ' +
      '<a href="#/progress">Export your progress</a> to keep it.';
    b.hidden = false;
  }

  window.addEventListener('hashchange', route);
  GST.transformLesson = transformLesson; // exposed for tests
  route();
})();

/* Print the optional "Going deeper" sections too: open them for printing only. */
(function () {
  var opened = [];
  window.addEventListener('beforeprint', function () {
    opened = Array.prototype.slice.call(document.querySelectorAll('details.deeper:not([open])'));
    opened.forEach(function (d) { d.open = true; });
  });
  window.addEventListener('afterprint', function () {
    opened.forEach(function (d) { d.open = false; });
    opened = [];
  });
})();
