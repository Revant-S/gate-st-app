/*
 * Figures for Chapter 4. Each curve or bar is computed from the formula named in
 * the comment; nothing is drawn by hand. Placed in lessons with <figure data-fig="…">.
 */
(function () {
  'use strict';
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }

  /* Binomial PMF, computed by the recursion f(0) = q^n, f(k) = f(k-1) (n-k+1) p / (k q),
     which is the ratio used in the proof of the mode theorem. */
  function binomPMF(n, p) {
    var f = [], q = 1 - p, k;
    if (p === 0) { for (k = 0; k <= n; k++) f.push(k === 0 ? 1 : 0); return f; }
    if (p === 1) { for (k = 0; k <= n; k++) f.push(k === n ? 1 : 0); return f; }
    f.push(Math.pow(q, n));
    for (k = 1; k <= n; k++) f.push(f[k - 1] * (n - k + 1) * p / (k * q));
    return f;
  }
  GST.binomPMF = binomPMF;

  /* 4.1 — Binomial PMF with sliders for n and p; mean np, variance npq, mode floor((n+1)p). */
  GST.addFigure('binom-pmf', function (host) {
    var n = 20, p = 0.2;
    var box = el('div'), controls = el('div', 'controls'), out = el('p', 'readout');
    out.setAttribute('aria-live', 'polite');
    host.appendChild(box); host.appendChild(controls); host.appendChild(out);
    function draw() {
      box.innerHTML = '';
      var f = binomPMF(n, p), pts = [], top = 0, modes = [];
      for (var k = 0; k <= n; k++) { pts.push({ x: k, y: f[k] }); top = Math.max(top, f[k]); }
      for (k = 0; k <= n; k++) if (f[k] >= top * (1 - 1e-9)) modes.push(k);
      var step = Math.max(1, Math.ceil(n / 10)), ticks = [];
      for (var t = 0; t <= n; t += step) ticks.push(t);
      var P = GST.plot.create(box, {
        x: [-0.5, n + 0.5], y: [0, Math.max(0.05, top * 1.15)], xticks: ticks, xlabel: 'number of successes k', ylabel: 'P(Y = k)', height: 250,
        label: 'Binomial probability mass function with n = ' + n + ' and p = ' + p.toFixed(2) + '.'
      });
      P.bars(pts);
      P.vline(n * p, { to: top * 1.1, cls: 'accent' });
      out.textContent = 'Bin(' + n + ', ' + p.toFixed(2) + '): mean np = ' + (n * p).toFixed(3) +
        ', variance npq = ' + (n * p * (1 - p)).toFixed(3) + ', most likely value' + (modes.length > 1 ? 's ' : ' ') + modes.join(' and ') +
        ' ((n+1)p = ' + ((n + 1) * p).toFixed(2) + ').';
    }
    GST.plot.slider(controls, { label: 'Number of trials n', min: 1, max: 60, step: 1, value: n,
      format: function (v) { return String(v); }, onInput: function (v) { n = Math.round(v); draw(); } });
    GST.plot.slider(controls, { label: 'Success probability p', min: 0.01, max: 0.99, step: 0.01, value: p,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { p = v; draw(); } });
    draw();
  });

  /* Poisson PMF by the recursion f(0) = e^{-λ}, f(k) = f(k-1) λ / k (the ratio in the mode theorem). */
  function poisPMF(lam, kmax) {
    var f = [Math.exp(-lam)];
    for (var k = 1; k <= kmax; k++) f.push(f[k - 1] * lam / k);
    return f;
  }
  GST.poisPMF = poisPMF;

  /* 4.2 — Bin(n, λ/n) against Poisson(λ); readout of max_k |b(k) - π(k)|. */
  GST.addFigure('pois-binom', function (host) {
    var lam = 3, n = 10;
    var box = el('div'), controls = el('div', 'controls'), out = el('p', 'readout');
    out.setAttribute('aria-live', 'polite');
    host.appendChild(box); host.appendChild(controls); host.appendChild(out);
    function draw() {
      box.innerHTML = '';
      if (n < lam) n = Math.ceil(lam);
      var kmax = Math.ceil(lam + 5 * Math.sqrt(lam) + 4);
      var b = binomPMF(n, lam / n), pi = poisPMF(lam, kmax), top = 0, gap = 0, at = 0, pts = [];
      for (var k = 0; k <= kmax; k++) {
        var bk = k <= n ? b[k] : 0;
        pts.push({ x: k, y: bk });
        top = Math.max(top, bk, pi[k]);
        if (Math.abs(bk - pi[k]) > gap) { gap = Math.abs(bk - pi[k]); at = k; }
      }
      var step = Math.max(1, Math.ceil(kmax / 10)), ticks = [];
      for (var t = 0; t <= kmax; t += step) ticks.push(t);
      var P = GST.plot.create(box, {
        x: [-0.5, kmax + 0.5], y: [0, Math.max(0.05, top * 1.15)], xticks: ticks, xlabel: 'k', ylabel: 'probability', height: 250,
        label: 'Binomial PMF with n = ' + n + ' and p = λ/n as bars, Poisson PMF with λ = ' + lam.toFixed(1) + ' as open circles.'
      });
      P.bars(pts);
      for (k = 0; k <= kmax; k++) P.point(k, pi[k], { open: true, cls: 'accent', r: 5 });
      out.textContent = 'Bin(' + n + ', ' + (lam / n).toFixed(4) + ') against Poisson(' + lam.toFixed(1) + '): largest gap ' +
        gap.toFixed(4) + ' at k = ' + at + '.';
    }
    GST.plot.slider(controls, { label: 'Mean λ', min: 0.5, max: 10, step: 0.5, value: lam,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { lam = v; draw(); } });
    GST.plot.slider(controls, { label: 'Number of trials n', min: 10, max: 400, step: 10, value: n,
      format: function (v) { return String(v); }, onInput: function (v) { n = Math.round(v); draw(); } });
    draw();
  });

  /* 4.3 — Weibull with scale 1: density k t^{k-1} e^{-t^k} and failure rate k t^{k-1}. */
  GST.addFigure('weibull-shape', function (host) {
    var k = 1.5;
    var box = el('div'), controls = el('div', 'controls'), out = el('p', 'readout');
    out.setAttribute('aria-live', 'polite');
    host.appendChild(box); host.appendChild(controls); host.appendChild(out);
    function draw() {
      box.innerHTML = '';
      var P = GST.plot.create(box, {
        x: [0, 2.5], y: [0, 3], xticks: [0, 0.5, 1, 1.5, 2, 2.5], yticks: [0, 1, 2, 3], xlabel: 't', ylabel: 'f(t), h(t)', height: 250,
        label: 'Weibull density and failure rate with shape k = ' + k.toFixed(2) + ' and scale 1.'
      });
      P.fn(function (t) { return t > 0 ? k * Math.pow(t, k - 1) * Math.exp(-Math.pow(t, k)) : NaN; }, { from: 0.001 });
      P.fn(function (t) { return t > 0 ? k * Math.pow(t, k - 1) : NaN; }, { from: 0.001, cls: 'c2' });
      var trend = k < 1 ? 'decreasing' : (k === 1 ? 'constant' : 'increasing');
      out.textContent = 'Shape k = ' + k.toFixed(2) + ': failure rate h(t) = ' + k.toFixed(2) + ' t^' + (k - 1).toFixed(2) +
        ' is ' + trend + '; median (ln 2)^(1/k) = ' + Math.pow(Math.LN2, 1 / k).toFixed(3) + '.';
    }
    GST.plot.slider(controls, { label: 'Shape k', min: 0.5, max: 4, step: 0.25, value: k,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { k = v; draw(); } });
    draw();
  });

  /* Log-gamma by the Lanczos approximation (g = 7, 9 terms); accurate to about 1e-13 for x > 0. */
  var LANCZOS = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
    -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  function lgamma(x) {
    if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - lgamma(1 - x);
    x -= 1;
    var a = LANCZOS[0], t = x + 7.5;
    for (var i = 1; i < 9; i++) a += LANCZOS[i] / (x + i);
    return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
  }
  GST.lgamma = lgamma;

  /* 4.4 — Gamma(α, 1) density x^{α-1} e^{-x} / Γ(α); vertical line at the mean α. */
  GST.addFigure('gamma-shape', function (host) {
    var al = 2;
    var box = el('div'), controls = el('div', 'controls'), out = el('p', 'readout');
    out.setAttribute('aria-live', 'polite');
    host.appendChild(box); host.appendChild(controls); host.appendChild(out);
    function draw() {
      box.innerHTML = '';
      var lg = lgamma(al);
      var f = function (x) { return x > 0 ? Math.exp((al - 1) * Math.log(x) - x - lg) : NaN; };
      var P = GST.plot.create(box, {
        x: [0, 15], y: [0, 1], xticks: [0, 3, 6, 9, 12, 15], yticks: [0, 0.5, 1], xlabel: 'x', ylabel: 'f(x)', height: 250,
        label: 'Gamma density with shape ' + al.toFixed(1) + ' and scale 1.'
      });
      P.fn(f, { from: 0.001 });
      P.vline(al, { to: Math.min(0.95, f(al) * 1.2 + 0.05), cls: 'accent' });
      out.textContent = 'Gamma(' + al.toFixed(1) + ', 1): mean ' + al.toFixed(1) + ', variance ' + al.toFixed(1) +
        (al > 1 ? ', mode ' + (al - 1).toFixed(1) : ', no interior mode') + '.';
    }
    GST.plot.slider(controls, { label: 'Shape α', min: 0.5, max: 8, step: 0.5, value: al,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { al = v; draw(); } });
    draw();
  });

  /* 4.4 — Beta(a, b) density x^{a-1}(1-x)^{b-1} / B(a, b); vertical line at the mean a/(a+b). */
  GST.addFigure('beta-shape', function (host) {
    var a = 2, b = 5;
    var box = el('div'), controls = el('div', 'controls'), out = el('p', 'readout');
    out.setAttribute('aria-live', 'polite');
    host.appendChild(box); host.appendChild(controls); host.appendChild(out);
    function draw() {
      box.innerHTML = '';
      var lB = lgamma(a) + lgamma(b) - lgamma(a + b);
      var f = function (x) { return x > 0 && x < 1 ? Math.exp((a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x) - lB) : NaN; };
      var top = 0;
      for (var i = 1; i < 200; i++) top = Math.max(top, f(i / 200));
      var P = GST.plot.create(box, {
        x: [0, 1], y: [0, Math.min(6, Math.max(1.2, top * 1.15))], xticks: [0, 0.25, 0.5, 0.75, 1], xlabel: 'x', ylabel: 'f(x)', height: 250,
        label: 'Beta density with parameters a = ' + a.toFixed(1) + ' and b = ' + b.toFixed(1) + '.'
      });
      P.fn(f, { from: 0.0005, to: 0.9995 });
      P.vline(a / (a + b), { to: Math.min(5.5, f(a / (a + b)) * 1.1 + 0.1), cls: 'accent' });
      var m = a + b, v = a * b / (m * m * (m + 1));
      out.textContent = 'Beta(' + a.toFixed(1) + ', ' + b.toFixed(1) + '): mean ' + (a / m).toFixed(3) + ', variance ' + v.toFixed(4) +
        (a > 1 && b > 1 ? ', mode ' + ((a - 1) / (m - 2)).toFixed(3) : '') + '.';
    }
    GST.plot.slider(controls, { label: 'Parameter a', min: 0.5, max: 8, step: 0.5, value: a,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { a = v; draw(); } });
    GST.plot.slider(controls, { label: 'Parameter b', min: 0.5, max: 8, step: 0.5, value: b,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { b = v; draw(); } });
    draw();
  });

  /* Standard normal CDF by the Abramowitz–Stegun 7.1.26 erf approximation (error below 1.5e-7). */
  function Phi(z) {
    var x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x);
    var erf = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return z >= 0 ? 0.5 * (1 + erf) : 0.5 * (1 - erf);
  }
  GST.Phi = Phi;

  /* 4.5 — N(0,1) density φ(x) and Cauchy(0, b) density b / (π (b² + x²)); tail P(|X| > 3) for each. */
  GST.addFigure('normal-cauchy', function (host) {
    var b = 1;
    var box = el('div'), controls = el('div', 'controls'), out = el('p', 'readout');
    out.setAttribute('aria-live', 'polite');
    host.appendChild(box); host.appendChild(controls); host.appendChild(out);
    function draw() {
      box.innerHTML = '';
      var P = GST.plot.create(box, {
        x: [-6, 6], y: [0, 0.65], xticks: [-6, -3, 0, 3, 6], yticks: [0, 0.2, 0.4, 0.6], xlabel: 'x', ylabel: 'density', height: 250,
        label: 'Standard normal density and Cauchy density with scale ' + b.toFixed(2) + '.'
      });
      P.fn(function (x) { return Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI); });
      P.fn(function (x) { return b / (Math.PI * (b * b + x * x)); }, { cls: 'c2' });
      var tn = 2 * (1 - Phi(3)), tc = 1 - 2 * Math.atan(3 / b) / Math.PI;
      out.textContent = 'P(|X| > 3): normal ' + tn.toFixed(4) + ', Cauchy with scale ' + b.toFixed(2) + ' ' + tc.toFixed(4) + '.';
    }
    GST.plot.slider(controls, { label: 'Cauchy scale b', min: 0.5, max: 2, step: 0.05, value: b,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { b = v; draw(); } });
    draw();
  });
})();
