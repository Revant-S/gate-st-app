/*
 * core.js — the shared namespace, the content registry and small helpers.
 *
 * Content files (content/**) only call the register functions below; they
 * never touch the page. Layout code (js/app.js, js/quiz.js) reads the registry.
 */
(function () {
  'use strict';

  var GST = (window.GST = {
    syllabus: [],        // chapters, set by content/syllabus.js
    topics: {},          // lessons by topic id, e.g. '3.1'
    quizzes: {},         // quizzes by quiz id: 'topic:3.1', 'chapter:3'
    figures: {},         // figure builders by name
    pages: {},           // reference pages: notation, sources, about
    exercises: {},       // end-of-chapter exercise sets by chapter number
    util: {}
  });

  /* ---------- registry ---------- */

  GST.setSyllabus = function (chapters) { GST.syllabus = chapters; };

  GST.addTopic = function (t) {
    if (!t || !t.id) throw new Error('addTopic: missing id');
    GST.topics[t.id] = t;
  };

  GST.addQuiz = function (q) {
    if (!q || !q.id) throw new Error('addQuiz: missing id');
    q.questions.forEach(function (x) { validateQuestion(x, q.id); });
    GST.quizzes[q.id] = q;
  };

  GST.addFigure = function (name, build) { GST.figures[name] = build; };
  GST.addPage = function (p) { GST.pages[p.id] = p; };
  GST.addExercises = function (e) {
    if (!e || !e.chapter || !e.body) throw new Error('addExercises: missing chapter or body');
    GST.exercises[e.chapter] = e;
  };

  function validateQuestion(x, quizId) {
    var where = quizId + ' / ' + x.id;
    if (!x.id || !x.type || !x.stem || !x.origin || !x.solution) {
      throw new Error('Question incomplete: ' + where);
    }
    if (x.type === 'mcq' || x.type === 'msq') {
      var n = x.options.filter(function (o) { return o.ok; }).length;
      if (x.type === 'mcq' && n !== 1) throw new Error('MCQ needs exactly one correct option: ' + where);
      if (x.type === 'msq' && n < 1) throw new Error('MSQ needs at least one correct option: ' + where);
      x.options.forEach(function (o) {
        if (!o.why) throw new Error('Option without explanation: ' + where);
      });
    } else if (x.type === 'nat') {
      var a = x.answer;
      if (!a || typeof a.min !== 'number' || typeof a.max !== 'number' || a.min > a.max) {
        throw new Error('NAT needs answer.min <= answer.max: ' + where);
      }
    } else {
      throw new Error('Unknown question type: ' + where);
    }
  }

  /* ---------- lookups ---------- */

  GST.chapterOf = function (topicId) {
    var n = parseInt(String(topicId).split('.')[0], 10);
    return GST.syllabus.filter(function (c) { return c.n === n; })[0] || null;
  };

  GST.topicMeta = function (topicId) {
    var ch = GST.chapterOf(topicId);
    if (!ch) return null;
    return ch.topics.filter(function (t) { return t.id === topicId; })[0] || null;
  };

  GST.isTopicWritten = function (topicId) { return !!GST.topics[topicId]; };

  /* A chapter counts as written only when every topic, every topic quiz
     and the chapter quiz are present. Anything less shows as "Not yet written". */
  GST.isChapterWritten = function (ch) {
    return ch.topics.every(function (t) {
      return GST.topics[t.id] && GST.quizzes['topic:' + t.id];
    }) && !!GST.quizzes['chapter:' + ch.n];
  };

  /* A chapter is started when at least one of its topics is written. A started chapter
     that is not yet fully written shows only the topics it has. */
  GST.isChapterStarted = function (ch) {
    return ch.topics.some(function (t) { return !!GST.topics[t.id]; });
  };

  /* Topics in reading order: every topic of a written chapter, and the written topics
     of a started one. */
  GST.readingOrder = function () {
    var out = [];
    GST.syllabus.forEach(function (ch) {
      ch.topics.forEach(function (t) { if (GST.topics[t.id]) out.push(t.id); });
    });
    return out;
  };

  /* ---------- helpers ---------- */

  var U = GST.util;

  U.esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  U.el = function (tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'class') e.className = attrs[k];
      else if (k === 'text') e.textContent = attrs[k];
      else e.setAttribute(k, attrs[k]);
    });
    if (html != null) e.innerHTML = html;
    return e;
  };

  U.pct = function (x) { return Math.round(x * 100) + '%'; };

  /* Plain text from lesson HTML, for search. */
  U.plain = function (html) {
    var d = document.createElement('div');
    d.innerHTML = html;
    return (d.textContent || '').replace(/\s+/g, ' ').trim();
  };

  /* ---------- mathematics ---------- */

  /* Site-wide macros. Change notation here, once. */
  GST.katexMacros = {
    '\\Var': '\\operatorname{Var}',
    '\\Cov': '\\operatorname{Cov}',
    '\\sd': '\\operatorname{sd}',
    '\\R': '\\mathbb{R}',
    '\\N': '\\mathbb{N}',
    '\\Z': '\\mathbb{Z}',
    '\\F': '\\mathcal{F}',
    '\\B': '\\mathcal{B}',
    '\\Q': '\\mathbb{Q}',
    '\\1': '\\mathbf{1}',
    '\\dd': '\\,\\mathrm{d}',
    '\\iid': '\\overset{\\text{iid}}{\\sim}'
  };

  GST.renderMath = function (root) {
    if (!window.renderMathInElement) {
      console.error('KaTeX auto-render is not loaded');
      return;
    }
    window.renderMathInElement(root, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      macros: GST.katexMacros,
      throwOnError: false,
      strict: 'ignore',
      errorCallback: function (msg, err) { console.error('KaTeX: ' + msg, err); }
    });
  };
})();
