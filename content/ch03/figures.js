/*
 * Figures for Chapter 3. Each curve is computed from the formula named in the
 * comment; nothing is drawn by hand. Placed in lessons with <figure data-fig="…">.
 */
(function () {
  'use strict';
  var plot = function () { return GST.plot; };
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }

  /* 3.2 — Posterior after a positive test.
     P(D | T) = a p / (a p + (1 - b)(1 - p)), a = sensitivity, b = specificity, p = prior. */
  GST.addFigure('bayes-posterior', function (host) {
    var a = 0.99, b = 0.95, p0 = 0.01;
    var box = el('div'), controls = el('div', 'controls'), out = el('p', 'readout');
    out.setAttribute('aria-live', 'polite');
    host.appendChild(box); host.appendChild(controls); host.appendChild(out);
    function post(p) { return a * p / (a * p + (1 - b) * (1 - p)); }
    function draw() {
      box.innerHTML = '';
      var P = plot().create(box, {
        x: [0, 1], y: [0, 1], xlabel: 'prior P(D)', ylabel: 'posterior P(D | T)',
        label: 'Posterior probability of disease after a positive test against the prior probability.'
      });
      P.segment(0, 0, 1, 1, { cls: 'c2 thin' });
      P.fn(post, { n: 600 });
      P.vline(p0, { to: post(p0), cls: 'accent' });
      P.point(p0, post(p0), { cls: 'accent' });
      out.textContent = 'Prior ' + p0.toFixed(3) + ', sensitivity ' + a.toFixed(3) + ', specificity ' + b.toFixed(3) +
        ': posterior P(D | T) = ' + post(p0).toFixed(4) + '.';
    }
    plot().slider(controls, { label: 'Sensitivity P(T | D)', min: 0.5, max: 0.999, step: 0.001, value: a,
      format: function (v) { return v.toFixed(3); }, onInput: function (v) { a = v; draw(); } });
    plot().slider(controls, { label: 'Specificity P(T<sup>c</sup> | D<sup>c</sup>)', min: 0.5, max: 0.999, step: 0.001, value: b,
      format: function (v) { return v.toFixed(3); }, onInput: function (v) { b = v; draw(); } });
    plot().slider(controls, { label: 'Prior P(D)', min: 0.001, max: 0.999, step: 0.001, value: p0,
      format: function (v) { return v.toFixed(3); }, onInput: function (v) { p0 = v; draw(); } });
    draw();
  });
})();

(function () {
  'use strict';
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }

  /* 3.3 — CDF of U = min of two fair dice: F(u) = 1 - (6 - floor(u))^2 / 36 for 1 <= u < 7. */
  GST.addFigure('cdf-dice-min', function (host) {
    var P = GST.plot.create(host, {
      x: [-0.5, 7.5], y: [0, 1.05], xticks: [0, 1, 2, 3, 4, 5, 6, 7], yticks: [0, 0.25, 0.5, 0.75, 1],
      xlabel: 'u', ylabel: 'F(u)', height: 260,
      label: 'Step-function CDF of the minimum of two dice, with jumps at 1 to 6.'
    });
    var jumps = [];
    for (var u = 1; u <= 6; u++) jumps.push({ x: u, y: 1 - Math.pow(6 - u, 2) / 36 });
    P.steps(jumps, 0);
  });

  /* 3.3 — Exponential density f(t) = λ e^{-λ t} with the area up to x shaded, and its CDF F(x) = 1 - e^{-λ x}. */
  GST.addFigure('pdf-cdf-area', function (host) {
    var lam = 1, x = 1;
    var top = el('div'), bottom = el('div'), controls = el('div', 'controls'), out = el('p', 'readout');
    out.setAttribute('aria-live', 'polite');
    host.appendChild(top); host.appendChild(bottom); host.appendChild(controls); host.appendChild(out);
    function f(t) { return t < 0 ? 0 : lam * Math.exp(-lam * t); }
    function F(t) { return t < 0 ? 0 : 1 - Math.exp(-lam * t); }
    function draw() {
      top.innerHTML = ''; bottom.innerHTML = '';
      var ymax = Math.max(1.05, lam * 1.05);
      var A = GST.plot.create(top, { x: [-0.5, 5], y: [0, ymax], xlabel: 't', ylabel: 'density f(t)', height: 230,
        label: 'Exponential density with the area from 0 to x shaded.' });
      A.area(f, 0, x);
      A.fn(f, { from: 0, to: 5 });
      A.segment(-0.5, 0, 0, 0);
      A.vline(x, { to: f(x), cls: 'accent' });
      var B = GST.plot.create(bottom, { x: [-0.5, 5], y: [0, 1.05], xlabel: 'x', ylabel: 'CDF F(x)', height: 200,
        yticks: [0, 0.5, 1], label: 'Exponential CDF with the value at x marked.' });
      B.fn(F);
      B.vline(x, { to: F(x), cls: 'accent' });
      B.hline(F(x), { to: x, cls: 'accent' });
      B.point(x, F(x), { cls: 'accent' });
      out.textContent = 'λ = ' + lam.toFixed(2) + ', x = ' + x.toFixed(2) + ': shaded area = F(x) = 1 − e^(−λx) = ' +
        F(x).toFixed(4) + '; density at 0 is f(0) = λ = ' + lam.toFixed(2) + '.';
    }
    GST.plot.slider(controls, { label: 'Rate λ', min: 0.2, max: 3, step: 0.05, value: lam,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { lam = v; draw(); } });
    GST.plot.slider(controls, { label: 'Point x', min: 0, max: 5, step: 0.05, value: x,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { x = v; draw(); } });
    draw();
  });
})();

(function () {
  'use strict';
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }

  /* 3.5 — PMF of the total of n fair dice: the coefficients of G(s)^n, G(s) = (s + ... + s^6)/6,
     computed by repeated polynomial multiplication. Mean and variance are computed from the coefficients. */
  function diceTotalPMF(n) {
    var c = [1];
    for (var k = 0; k < n; k++) {
      var next = new Array(c.length + 6).fill(0);
      for (var i = 0; i < c.length; i++) for (var f = 1; f <= 6; f++) next[i + f] += c[i] / 6;
      c = next;
    }
    return c;
  }
  GST.addFigure('pgf-sum-dice', function (host) {
    var n = 2;
    var box = el('div'), controls = el('div', 'controls'), out = el('p', 'readout');
    out.setAttribute('aria-live', 'polite');
    host.appendChild(box); host.appendChild(controls); host.appendChild(out);
    function draw() {
      box.innerHTML = '';
      var c = diceTotalPMF(n), pts = [], m = 0, m2 = 0, top = 0;
      for (var x = n; x < c.length; x++) {
        pts.push({ x: x, y: c[x] }); m += x * c[x]; m2 += x * x * c[x]; top = Math.max(top, c[x]);
      }
      var step = Math.max(1, Math.ceil(6 * n / 8)), ticks = [];
      for (var tk = 0; tk <= 6 * n; tk += step) ticks.push(tk);
      var P = GST.plot.create(box, {
        x: [0, 6 * n + 1], y: [0, Math.max(0.05, top * 1.15)], xticks: ticks, xlabel: 'total', ylabel: 'probability', height: 250,
        label: 'Probability mass function of the total of ' + n + ' fair dice.'
      });
      P.bars(pts);
      P.vline(m, { to: top * 1.1, cls: 'accent' });
      out.textContent = n + (n === 1 ? ' die' : ' dice') + ': totals ' + n + ' to ' + 6 * n +
        '; mean from the coefficients = ' + m.toFixed(4) + ' (formula 3.5n = ' + (3.5 * n).toFixed(4) +
        '), variance = ' + (m2 - m * m).toFixed(4) + ' (formula 35n/12 = ' + (35 * n / 12).toFixed(4) + ').';
    }
    GST.plot.slider(controls, { label: 'Number of dice n', min: 1, max: 15, step: 1, value: n,
      format: function (v) { return String(v); }, onInput: function (v) { n = Math.round(v); draw(); } });
    draw();
  });
})();

(function () {
  'use strict';
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }

  /* 3.6 — Mixed CDF (Siegrist, Distribution and Quantile Functions, third example):
       F(x) = x/4 on [0,1), 1/3 + (x-1)^2/4 on [1,2), 2/3 + (x-2)^3/4 on [2,3), 1 for x >= 3.
     Quantile function ξ_p = min{x : F(x) >= p}, found by bisection on F. */
  function F(x) {
    if (x < 0) return 0;
    if (x < 1) return x / 4;
    if (x < 2) return 1 / 3 + (x - 1) * (x - 1) / 4;
    if (x < 3) return 2 / 3 + Math.pow(x - 2, 3) / 4;
    return 1;
  }
  function xi(p) {           // smallest x with F(x) >= p; F is right-continuous and non-decreasing
    var lo = -1, hi = 4;     // F(lo) < p <= F(hi)
    for (var k = 0; k < 60; k++) { var mid = (lo + hi) / 2; if (F(mid) >= p) hi = mid; else lo = mid; }
    return hi;
  }
  var jumps = [{ x: 1, from: 1 / 4, to: 1 / 3 }, { x: 2, from: 7 / 12, to: 2 / 3 }, { x: 3, from: 11 / 12, to: 1 }];

  GST.addFigure('quantile-mixed', function (host) {
    var p = 0.3;
    var top = el('div'), bottom = el('div'), controls = el('div', 'controls'), out = el('p', 'readout');
    out.setAttribute('aria-live', 'polite');
    host.appendChild(top); host.appendChild(bottom); host.appendChild(controls); host.appendChild(out);
    function draw() {
      top.innerHTML = ''; bottom.innerHTML = '';
      var A = GST.plot.create(top, { x: [-0.5, 3.5], y: [0, 1.05], xticks: [0, 1, 2, 3], yticks: [0, 0.25, 0.5, 0.75, 1],
        xlabel: 'x', ylabel: 'CDF F(x)', height: 240, label: 'Mixed CDF with jumps at 1, 2 and 3, and the level p.' });
      A.segment(-0.5, 0, 0, 0, { cls: 'curve' });
      A.fn(F, { from: 0, to: 0.9999 }); A.fn(F, { from: 1, to: 1.9999 }); A.fn(F, { from: 2, to: 2.9999 });
      A.segment(3, 1, 3.5, 1, { cls: 'curve' });
      jumps.forEach(function (j) { A.point(j.x, j.from, { open: true, r: 3.5 }); A.point(j.x, j.to, { r: 3.5 }); });
      var q = xi(p);
      A.hline(p, { to: q, cls: 'accent' });
      A.vline(q, { to: p, cls: 'accent' });
      var B = GST.plot.create(bottom, { x: [0, 1], y: [-0.2, 3.2], xticks: [0, 0.25, 0.5, 0.75, 1], yticks: [0, 1, 2, 3],
        xlabel: 'p', ylabel: 'quantile ξ_p', height: 220, label: 'Quantile function of the same distribution.' });
      B.fn(xi, { from: 0.001, to: 0.999, n: 800 });
      B.point(p, q, { cls: 'accent' });
      var where = '';
      jumps.forEach(function (j) {
        if (p > j.from && p <= j.to) where = ' The level falls inside the jump of F at ' + j.x + ' (from ' +
          j.from.toFixed(3) + ' to ' + j.to.toFixed(3) + '), so ξ_p is the jump point.';
      });
      out.textContent = 'p = ' + p.toFixed(3) + ': ξ_p = ' + q.toFixed(4) + ', F(ξ_p) = ' + F(q).toFixed(4) + '.' + where;
    }
    GST.plot.slider(controls, { label: 'Order p', min: 0.01, max: 0.99, step: 0.005, value: p,
      format: function (v) { return v.toFixed(3); }, onInput: function (v) { p = v; draw(); } });
    draw();
  });
})();

(function () {
  'use strict';
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }

  /* 3.7 — P(|X - μ| >= kσ) against Chebyshev's bound min(1, 1/k^2).
       Exponential (rate 1, μ = σ = 1): e^{-(1+k)} + [k < 1](1 - e^{-(1-k)}).
       Uniform(0,1) (μ = 1/2, σ = 1/sqrt 12): max(0, 1 - k/sqrt 3).
       Standard normal: 2(1 - Φ(k)), Φ by Simpson's rule on the density. */
  function Phi(z) {
    var n = 400, h = z / n, s = 0;
    for (var i = 0; i <= n; i++) {
      var w = (i === 0 || i === n) ? 1 : (i % 2 ? 4 : 2);
      s += w * Math.exp(-(i * h) * (i * h) / 2);
    }
    return 0.5 + s * h / 3 / Math.sqrt(2 * Math.PI);
  }
  var DISTS = {
    exponential: { name: 'exponential', tail: function (k) { return Math.exp(-(1 + k)) + (k < 1 ? 1 - Math.exp(-(1 - k)) : 0); } },
    uniform: { name: 'uniform on (0, 1)', tail: function (k) { return Math.max(0, 1 - k / Math.sqrt(3)); } },
    normal: { name: 'normal', tail: function (k) { return 2 * (1 - Phi(k)); } }
  };
  function bound(k) { return Math.min(1, 1 / (k * k)); }

  GST.addFigure('chebyshev-tail', function (host) {
    var k = 2, which = 'exponential';
    var box = el('div'), controls = el('div', 'controls'), out = el('p', 'readout');
    out.setAttribute('aria-live', 'polite');
    var lab = el('label'), sel = el('select');
    lab.textContent = 'Distribution ';
    Object.keys(DISTS).forEach(function (key) {
      var o = el('option'); o.value = key; o.textContent = DISTS[key].name; sel.appendChild(o);
    });
    sel.addEventListener('change', function () { which = sel.value; draw(); });
    lab.appendChild(sel);
    host.appendChild(box); host.appendChild(controls); controls.appendChild(lab); host.appendChild(out);
    function draw() {
      box.innerHTML = '';
      var d = DISTS[which];
      var P = GST.plot.create(box, { x: [0, 4], y: [0, 1.05], xticks: [0, 1, 2, 3, 4], yticks: [0, 0.25, 0.5, 0.75, 1],
        xlabel: 'k', ylabel: 'P(|X − μ| ≥ kσ)', height: 250,
        label: 'True tail probability of the ' + d.name + ' distribution and Chebyshev bound, against k.' });
      P.fn(bound, { from: 0.05, cls: 'c2' });
      P.fn(d.tail, { from: 0, n: 300 });
      P.vline(k, { to: bound(k), cls: 'accent' });
      P.point(k, d.tail(k), { cls: 'accent' });
      out.textContent = d.name.charAt(0).toUpperCase() + d.name.slice(1) + ', k = ' + k.toFixed(2) +
        ': true probability ' + d.tail(k).toFixed(4) + '; Chebyshev bound ' + bound(k).toFixed(4) +
        ' (dashed curve).';
    }
    GST.plot.slider(controls, { label: 'k (standard deviations)', min: 0.5, max: 4, step: 0.05, value: k,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { k = v; draw(); } });
    draw();
  });
})();
