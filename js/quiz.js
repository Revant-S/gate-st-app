/*
 * quiz.js — renders and marks quizzes in the three GATE formats.
 *
 *   MCQ  one correct option              -> response: option index
 *   MSQ  one or more correct, all needed  -> response: sorted array of indices
 *   NAT  typed number within [min, max]   -> response: the typed string
 *
 * Question objects come from content/chNN/quizzes/*.js; see the README there.
 */
(function () {
  'use strict';
  var GST = window.GST, U = GST.util, store = GST.store;
  var LETTERS = 'ABCDEFGH';

  /* ---------- marking (pure; also used by the test page) ---------- */

  function parseNumber(s) {
    if (typeof s !== 'string') return NaN;
    var t = s.trim().replace(/−/g, '-');
    if (!/^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/.test(t)) return NaN;
    return parseFloat(t);
  }

  function correctSet(q) {
    var out = [];
    q.options.forEach(function (o, i) { if (o.ok) out.push(i); });
    return out;
  }

  function mark(q, response) {
    if (q.type === 'mcq') {
      return typeof response === 'number' && !!q.options[response] && q.options[response].ok === true;
    }
    if (q.type === 'msq') {
      if (!Array.isArray(response) || !response.length) return false;
      var want = correctSet(q), got = response.slice().sort(function (a, b) { return a - b; });
      return want.length === got.length && want.every(function (v, i) { return v === got[i]; });
    }
    if (q.type === 'nat') {
      var v = parseNumber(response);
      if (isNaN(v)) return false;
      var eps = 1e-9 * Math.max(1, Math.abs(q.answer.min), Math.abs(q.answer.max));
      return v >= q.answer.min - eps && v <= q.answer.max + eps;
    }
    return false;
  }

  /* ---------- rendering ---------- */

  function typeLabel(q) {
    return {
      mcq: 'MCQ: exactly one option is correct',
      msq: 'MSQ: one or more options are correct; all must be chosen',
      nat: 'NAT: type a number'
    }[q.type];
  }

  function originHTML(q) {
    var s = U.esc(q.origin);
    if (q.originUrl) s = '<a href="' + U.esc(q.originUrl) + '" rel="noopener">' + s + '</a>';
    var m = q.topic && GST.topicMeta(q.topic);
    var tests = m
      ? '<p class="q-origin">Tests: <a href="#/topic/' + U.esc(q.topic) + '">§' + U.esc(q.topic) +
        ' ' + U.esc(m.title) + '</a></p>'
      : '';
    return '<p class="q-origin">Origin: ' + s + '</p>' + tests +
      (q.note ? '<p class="q-note"><strong>Convention note.</strong> ' + q.note + '</p>' : '');
  }

  function answerText(q) {
    if (q.type === 'nat') {
      var a = q.answer;
      return a.min === a.max ? fmtNum(a.min) : fmtNum(a.min) + ' to ' + fmtNum(a.max);
    }
    return correctSet(q).map(function (i) { return '(' + LETTERS[i] + ')'; }).join(', ');
  }
  function fmtNum(v) { return String(v).replace('-', '−'); }

  function solutionHTML(q) {
    var label = q.workedLabel ? 'Worked solution' : 'Solution';
    var h = '<details class="solution"><summary>' + label + '</summary><div class="solution-body">';
    if (q.workedLabel) {
      h += '<p class="worked-note">The official key gives only the final answer. ' +
        'The working below is ours; its answer agrees with the key.</p>';
    }
    h += q.solution;
    if (q.type === 'mcq' || q.type === 'msq') {
      h += '<h4>Each option</h4><ul class="option-reasons">';
      q.options.forEach(function (o, i) {
        h += '<li><strong>(' + LETTERS[i] + ') ' + (o.ok ? 'Correct.' : 'Incorrect.') + '</strong> ' + o.why + '</li>';
      });
      h += '</ul>';
    } else {
      h += '<p class="accepted"><strong>Accepted range:</strong> ' + answerText(q) +
        (q.answer.note ? ' (' + q.answer.note + ')' : '') + '</p>';
    }
    return h + '</div></details>';
  }

  /*
   * One question. ctx = { quizId | null, qids, number, onChange, practice:bool }
   */
  function renderQuestion(q, ctx) {
    var sec = U.el('section', { class: 'question', id: 'q-' + q.id, 'aria-labelledby': 'qh-' + q.id });
    var head = '<h3 id="qh-' + q.id + '" class="q-head">Question ' + ctx.number +
      (q.scope === 'beyond' ? ' <span class="scope-tag scope-beyond">Not in the GATE ST syllabus</span>' : '') +
      ' <span class="q-type">' + typeLabel(q) + '</span></h3>' + originHTML(q);
    sec.innerHTML = head + '<div class="q-stem">' + q.stem + '</div>';

    var form = U.el('form', { class: 'q-form', novalidate: 'novalidate' });
    var inputs = [];
    if (q.type === 'mcq' || q.type === 'msq') {
      var fs = U.el('fieldset', { class: 'q-options' });
      fs.appendChild(U.el('legend', { class: 'visually-hidden', text: 'Options for question ' + ctx.number }));
      q.options.forEach(function (o, i) {
        var id = 'q-' + q.id + '-o' + i;
        var lab = U.el('label', { class: 'q-option', for: id });
        var inp = U.el('input', { type: q.type === 'mcq' ? 'radio' : 'checkbox', id: id, name: 'q-' + q.id, value: String(i) });
        lab.appendChild(inp);
        lab.appendChild(U.el('span', { class: 'q-letter' }, '(' + LETTERS[i] + ')'));
        lab.appendChild(U.el('span', { class: 'q-option-text' }, o.t));
        fs.appendChild(lab);
        inputs.push(inp);
      });
      form.appendChild(fs);
    } else {
      var nid = 'q-' + q.id + '-nat';
      var wrap = U.el('p', { class: 'q-nat' });
      wrap.appendChild(U.el('label', { for: nid, text: 'Your answer' }));
      var ni = U.el('input', { type: 'text', id: nid, inputmode: 'decimal', autocomplete: 'off', spellcheck: 'false' });
      wrap.appendChild(ni);
      form.appendChild(wrap);
      inputs.push(ni);
    }

    var actions = U.el('p', { class: 'q-actions' });
    var submit = U.el('button', { type: 'submit', class: 'btn' }, 'Submit answer');
    var show = U.el('button', { type: 'button', class: 'btn btn-quiet' }, 'Show solution');
    actions.appendChild(submit); actions.appendChild(show);
    form.appendChild(actions);
    sec.appendChild(form);

    var fb = U.el('p', { class: 'q-feedback', role: 'status', 'aria-live': 'polite', tabindex: '-1' });
    sec.appendChild(fb);
    var solHolder = U.el('div', { class: 'q-solution' });
    sec.appendChild(solHolder);

    function readResponse() {
      if (q.type === 'mcq') {
        var c = inputs.filter(function (x) { return x.checked; })[0];
        return c ? parseInt(c.value, 10) : null;
      }
      if (q.type === 'msq') {
        var arr = inputs.filter(function (x) { return x.checked; }).map(function (x) { return parseInt(x.value, 10); });
        return arr.length ? arr : null;
      }
      return inputs[0].value;
    }

    function lock() {
      inputs.forEach(function (x) { x.disabled = true; });
      submit.disabled = true; show.disabled = true;
    }

    function showSolution(open) {
      if (solHolder.firstChild) return;
      solHolder.innerHTML = solutionHTML(q);
      var d = solHolder.querySelector('details');
      if (open) d.open = true;
      GST.renderMath(solHolder);
    }

    function markOptions() {
      if (q.type === 'nat') return;
      q.options.forEach(function (o, i) {
        var lab = inputs[i].parentNode;
        if (o.ok) lab.classList.add('is-key');
      });
    }

    function paint(rec) {
      // rec: { response, correct, revealed }
      if (rec.revealed) {
        fb.className = 'q-feedback is-revealed';
        fb.textContent = 'Solution shown before answering: this question scores zero in this attempt. ' +
          'Correct answer: ' + answerText(q) + '.';
      } else if (rec.correct) {
        fb.className = 'q-feedback is-right';
        fb.textContent = 'Correct. Answer: ' + answerText(q) + '.';
      } else {
        fb.className = 'q-feedback is-wrong';
        fb.textContent = 'Not correct. ' + (q.type === 'nat' ? 'Accepted range: ' : 'Correct answer: ') +
          answerText(q) + '.';
      }
      if (rec.response != null) {
        if (q.type === 'mcq') inputs[rec.response] && (inputs[rec.response].checked = true);
        else if (q.type === 'msq') rec.response.forEach(function (i) { inputs[i] && (inputs[i].checked = true); });
        else inputs[0].value = rec.response;
      }
      markOptions();
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var r = readResponse();
      if (r == null || (q.type === 'nat' && r.trim() === '')) {
        fb.className = 'q-feedback is-hint';
        fb.textContent = q.type === 'nat' ? 'Type a number first.' : 'Choose an option first.';
        return;
      }
      if (q.type === 'nat' && isNaN(parseNumber(r))) {
        fb.className = 'q-feedback is-hint';
        fb.textContent = 'Type a plain decimal number, such as 0.25 or -3.5.';
        return;
      }
      var ok = mark(q, r);
      if (ctx.practice) store.practise(q.id, ok);
      else store.record(ctx.quizId, q.id, r, ok, ctx.qids);
      lock();
      paint({ response: r, correct: ok, revealed: false });
      if (ctx.practice && ok) fb.textContent += ' Removed from your retry list.';
      showSolution(false);
      fb.focus();
      ctx.onChange && ctx.onChange();
    });

    show.addEventListener('click', function () {
      if (!ctx.practice) store.reveal(ctx.quizId, q.id, ctx.qids);
      lock();
      paint({ response: null, correct: false, revealed: true });
      if (ctx.practice) fb.textContent = 'Correct answer: ' + answerText(q) + '. It stays on your retry list.';
      showSolution(true);
      fb.focus();
      ctx.onChange && ctx.onChange();
    });

    // restore a saved answer from the current attempt
    if (!ctx.practice) {
      var saved = store.answerOf(ctx.quizId, q.id);
      if (saved) { lock(); paint(saved); showSolution(false); }
    }
    return sec;
  }

  function statusText(quizId, quiz) {
    var r = store.quiz(quizId);
    var qids = quiz.questions.map(function (q) { return q.id; });
    var answered = qids.filter(function (k) { return r.current[k]; }).length;
    var parts = ['Answered ' + answered + ' of ' + qids.length + ' in this attempt'];
    if (r.latest != null) parts.push('latest score ' + U.pct(r.latest));
    if (r.best != null) parts.push('best score ' + U.pct(r.best));
    return parts.join(' · ');
  }

  /* A whole quiz. */
  function render(container, quizId) {
    var quiz = GST.quizzes[quizId];
    var qids = quiz.questions.map(function (q) { return q.id; });
    container.innerHTML = '';
    var bar = U.el('div', { class: 'quiz-status' });
    var status = U.el('p', { class: 'quiz-status-text', 'aria-live': 'polite' });
    var again = U.el('button', { type: 'button', class: 'btn btn-quiet' }, 'Start a new attempt');
    bar.appendChild(status); bar.appendChild(again);
    container.appendChild(bar);
    if (quiz.intro) container.appendChild(U.el('div', { class: 'quiz-intro' }, quiz.intro));

    function refresh() { status.textContent = statusText(quizId, quiz); }
    again.addEventListener('click', function () {
      var r = store.quiz(quizId);
      var some = Object.keys(r.current).length > 0;
      if (some && !window.confirm('Clear your answers in this quiz and start again? Your best and latest scores are kept.')) return;
      store.newAttempt(quizId);
      render(container, quizId);
      var first = container.querySelector('.question input');
      if (first) first.focus();
    });

    // Optional groups: a question with a `group` different from the one before starts a
    // new group, which gets a heading and an entry in a jump list at the top of the quiz.
    var groups = [];
    quiz.questions.forEach(function (q, i) {
      if (q.group && (i === 0 || quiz.questions[i - 1].group !== q.group)) {
        groups.push({ name: q.group, first: i, id: 'qg-' + (groups.length + 1) });
      }
    });
    groups.forEach(function (g, k) {
      var next = groups[k + 1];
      g.last = next ? next.first - 1 : quiz.questions.length - 1;
    });
    if (groups.length) {
      var base = (location.hash || '').replace(/^(#\/(?:topic\/[^/]+|exercises\/[^/]+|quiz\/chapter\/\d+)).*$/, '$1');
      var nav = U.el('nav', { class: 'quiz-groups', 'aria-label': 'Question groups' });
      nav.innerHTML = '<p class="quiz-groups-title">Jump to a group</p><ol>' + groups.map(function (g) {
        return '<li><a href="' + U.esc(base + '/' + g.id) + '">' + U.esc(g.name) + '</a> <span class="quiz-groups-n">' +
          (g.first === g.last ? 'question ' + (g.first + 1) : 'questions ' + (g.first + 1) + '–' + (g.last + 1)) + '</span></li>';
      }).join('') + '</ol>';
      container.appendChild(nav);
    }

    quiz.questions.forEach(function (q, i) {
      var g = groups.filter(function (x) { return x.first === i; })[0];
      if (g) container.appendChild(U.el('h3', { class: 'quiz-group', id: g.id }, U.esc(g.name)));
      container.appendChild(renderQuestion(q, {
        quizId: quizId, qids: qids, number: i + 1, onChange: refresh
      }));
    });
    refresh();
    GST.renderMath(container);
  }

  /* Questions from the retry list, for practice. */
  function renderPractice(container, items) {
    container.innerHTML = '';
    items.forEach(function (it, i) {
      var sec = renderQuestion(it.q, { practice: true, number: i + 1 });
      var from = U.el('p', { class: 'q-from' },
        'From <a href="' + it.href + '">' + U.esc(it.quizTitle) + '</a>' +
        (it.reason === 'revealed' ? ' · solution was viewed before answering' : ''));
      sec.insertBefore(from, sec.children[1]);
      container.appendChild(sec);
    });
    GST.renderMath(container);
  }

  GST.quiz = { render: render, renderPractice: renderPractice, mark: mark, parseNumber: parseNumber };
})();
