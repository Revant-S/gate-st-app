/*
 * Figures for Chapter 1 (the integration topics). Every shape is computed from the
 * formula named in the comment. Placed in lessons with <figure data-fig="…">.
 */
(function () {
  'use strict';
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }
  function fx(v, d) { return GST.plot.fmt(+v.toFixed(d == null ? 4 : d)); }

  /* 1.7 — Lower and upper Riemann sums for f(x) = 1 + x sin 2x + x²/4 on [0, 3].
     The infimum and supremum on each piece are exact: f is smooth, so they are attained at an
     endpoint of the piece or at a critical point inside it. The critical points (roots of
     f'(x) = sin 2x + 2x cos 2x + x/2) are found once, by bisection on a fine grid. Exact integral:
     3 + [−x cos 2x / 2 + sin 2x / 4] from 0 to 3 + 27/12. */
  GST.addFigure('riemann-sums', function (host) {
    var a = 0, b = 3, n = 6;
    function f(x) { return 1 + x * Math.sin(2 * x) + x * x / 4; }
    var exact = 3 + (-3 * Math.cos(6) / 2 + Math.sin(6) / 4) + 27 / 12;
    function df(x) { return Math.sin(2 * x) + 2 * x * Math.cos(2 * x) + x / 2; }
    var crit = [];
    (function () {
      var N = 3000, h = (b - a) / N;
      for (var j = 0; j < N; j++) {
        var u = a + j * h, w = u + h;
        if (df(u) === 0) { crit.push(u); continue; }
        if (df(u) * df(w) < 0) {
          for (var it = 0; it < 60; it++) { var m = (u + w) / 2; if (df(u) * df(m) <= 0) w = m; else u = m; }
          crit.push((u + w) / 2);
        }
      }
    })();
    var box = el('div'), controls = el('div', 'controls'), out = el('p', 'readout');
    out.setAttribute('aria-live', 'polite');
    host.appendChild(box); host.appendChild(controls); host.appendChild(out);
    function draw() {
      box.innerHTML = '';
      var P = GST.plot.create(box, {
        x: [a, b], y: [0, 6], xlabel: 'x', ylabel: 'f(x)', height: 280,
        label: 'Lower sum (solid) and upper sum (outlined) with ' + n + ' equal pieces for f(x) = 1 + x sin 2x + x²/4 on [0, 3].'
      });
      var dx = (b - a) / n, L = 0, U = 0, M = 0;
      for (var i = 0; i < n; i++) {
        var x0 = a + i * dx, x1 = x0 + dx, lo = Infinity, hi = -Infinity;
        var cand = [x0, x1].concat(crit.filter(function (c) { return c > x0 && c < x1; }));
        cand.forEach(function (c) { var v = f(c); lo = Math.min(lo, v); hi = Math.max(hi, v); });
        L += lo * dx; U += hi * dx; M += f(x0 + dx / 2) * dx;
        P.polygon([[x0, 0], [x0, hi], [x1, hi], [x1, 0]], { cls: 'c2' });
        P.polygon([[x0, 0], [x0, lo], [x1, lo], [x1, 0]]);
      }
      P.fn(f);
      out.textContent = 'n = ' + n + ': lower sum ' + fx(L) + ', midpoint sum ' + fx(M) + ', upper sum ' + fx(U) +
        '; the integral is ' + fx(exact) + '. The gap U − L is ' + fx(U - L) + '.';
    }
    GST.plot.slider(controls, { label: 'pieces n', min: 1, max: 60, step: 1, value: n, onInput: function (v) { n = v; draw(); } });
    draw();
  });

  /* 1.7 — The p-integrals. Areas under x^(−p) over [ε, 1] and [1, M], from the antiderivative
     x^(1−p)/(1−p) (ln x when p = 1). The plot shows x in (0, 6]; the readout uses the actual cut-offs. */
  GST.addFigure('p-integrals', function (host) {
    var p = 0.5, M = 20;
    function area(lo, hi) { return Math.abs(p - 1) < 1e-9 ? Math.log(hi / lo) : (Math.pow(hi, 1 - p) - Math.pow(lo, 1 - p)) / (1 - p); }
    var box = el('div'), controls = el('div', 'controls'), out = el('p', 'readout');
    out.setAttribute('aria-live', 'polite');
    host.appendChild(box); host.appendChild(controls); host.appendChild(out);
    function draw() {
      box.innerHTML = '';
      var eps = 1 / M;
      var P = GST.plot.create(box, {
        x: [0, 6], y: [0, 4], xlabel: 'x', ylabel: 'y = x^(−p)', height: 270,
        label: 'The curve y = x to the power minus ' + p.toFixed(2) + ', with the areas over [' + eps.toFixed(3) + ', 1] and [1, ' + M + '] shaded.'
      });
      function g(x) { return Math.pow(x, -p); }
      P.area(g, eps, 1, { cls: 'c2' });
      P.area(g, 1, Math.min(M, 6));
      P.fn(g, { from: 0.005 });
      P.vline(1);
      var near = area(eps, 1), far = area(1, M);
      var lim0 = p < 1 ? fx(1 / (1 - p), 3) : '∞', limInf = p > 1 ? fx(1 / (p - 1), 3) : '∞';
      out.textContent = 'p = ' + p.toFixed(2) + ': area over [1/' + M + ', 1] = ' + fx(near, 3) + ' (limit ' + lim0 + ' as the cut-off shrinks); ' +
        'area over [1, ' + M + '] = ' + fx(far, 3) + ' (limit ' + limInf + ' as M grows).';
    }
    GST.plot.slider(controls, { label: 'power p', min: 0.2, max: 2.5, step: 0.05, value: p, format: function (v) { return v.toFixed(2); }, onInput: function (v) { p = v; draw(); } });
    GST.plot.slider(controls, { label: 'cut-offs M and 1/M', min: 2, max: 1000, step: 1, value: M, onInput: function (v) { M = v; draw(); } });
    draw();
  });

  /* 1.10 — Slicing a region. Each region lists its boundary curves; a vertical slice at x
     runs between v(x) = [bottom, top], a horizontal slice at y between h(y) = [left, right].
     The labels say which curve bounds the slice, so a change of label marks a needed split. */
  var REGIONS = {
    gate24: {
      name: 'between y = x and y = 4x − x² (GATE ST 2024 Q.11)',
      x: [-0.3, 3.6], y: [-0.3, 4.4], xs: [0, 3], ys: [0, 4],
      boundary: function () {
        var pts = [], i;
        for (i = 0; i <= 60; i++) { var t = 3 * i / 60; pts.push([t, 4 * t - t * t]); }
        for (i = 60; i >= 0; i--) { var s = 3 * i / 60; pts.push([s, s]); }
        return pts;
      },
      v: function (x) { return [x, 4 * x - x * x, 'y = x', 'y = 4x − x²']; },
      h: function (y) {
        var l = 2 - Math.sqrt(4 - y);
        return y <= 3 ? [l, y, 'x = 2 − √(4 − y)', 'x = y'] : [l, 2 + Math.sqrt(4 - y), 'x = 2 − √(4 − y)', 'x = 2 + √(4 − y)'];
      },
      vText: '∫₀³ ∫ₓ^(4x − x²) … dy dx: one piece.',
      hText: 'Two pieces: the right edge is the line for 0 ≤ y ≤ 3 and the parabola for 3 ≤ y ≤ 4.'
    },
    mit: {
      name: 'between y = x and y = √x (MIT 18.02, Lecture 16, Example 3)',
      x: [-0.1, 1.15], y: [-0.1, 1.15], xs: [0, 1], ys: [0, 1],
      boundary: function () {
        var pts = [], i;
        for (i = 0; i <= 60; i++) { var t = i / 60; pts.push([t, Math.sqrt(t)]); }
        for (i = 60; i >= 0; i--) { var s = i / 60; pts.push([s, s]); }
        return pts;
      },
      v: function (x) { return [x, Math.sqrt(x), 'y = x', 'y = √x']; },
      h: function (y) { return [y * y, y, 'x = y²', 'x = y']; },
      vText: '∫₀¹ ∫ₓ^√x … dy dx.',
      hText: '∫₀¹ ∫_(y²)^y … dx dy: also one piece, and the one to use when the integrand is a function of y such as eʸ/y.'
    },
    ln: {
      name: 'bounded by y = 1, y = x, y = ln x and the x-axis (OpenStax 5.2, Ex. 87)',
      x: [-0.2, 3], y: [-0.15, 1.3], xs: [0, Math.E], ys: [0, 1],
      boundary: function () {
        var pts = [[0, 0]], i;
        for (i = 0; i <= 40; i++) { var t = 1 + (Math.E - 1) * i / 40; pts.push([t, Math.log(t)]); }
        pts.push([Math.E, 1]); pts.push([1, 1]);
        return pts;
      },
      v: function (x) { return x <= 1 ? [0, x, 'y = 0', 'y = x'] : [Math.log(x), 1, 'y = ln x', 'y = 1']; },
      h: function (y) { return [y, Math.exp(y), 'x = y', 'x = eʸ']; },
      vText: 'Two pieces: for 0 ≤ x ≤ 1 the slice runs from y = 0 to y = x; for 1 ≤ x ≤ e from y = ln x to y = 1.',
      hText: '∫₀¹ ∫_y^(eʸ) … dx dy: one piece.'
    },
    ma26: {
      name: 'x² ≤ y ≤ x² + 1, 0 ≤ x ≤ 1 (GATE MA 2026 Q.12)',
      x: [-0.15, 1.3], y: [-0.15, 2.3], xs: [0, 1], ys: [0, 2],
      boundary: function () {
        var pts = [], i;
        for (i = 0; i <= 40; i++) { var t = i / 40; pts.push([t, t * t]); }
        for (i = 40; i >= 0; i--) { var s = i / 40; pts.push([s, s * s + 1]); }
        return pts;
      },
      v: function (x) { return [x * x, x * x + 1, 'y = x²', 'y = x² + 1']; },
      h: function (y) { return y <= 1 ? [0, Math.sqrt(y), 'x = 0', 'x = √y'] : [Math.sqrt(y - 1), 1, 'x = √(y − 1)', 'x = 1']; },
      vText: '∫₀¹ ∫_(x²)^(x² + 1) … dy dx: one piece.',
      hText: 'Two pieces, split at y = 1: this is how the integral was given in the question.'
    }
  };

  GST.addFigure('slices', function (host) {
    var which = 'gate24', dir = 'v', t = 0.4;
    var box = el('div'), controls = el('div', 'controls'), out = el('p', 'readout');
    out.setAttribute('aria-live', 'polite');
    function select(label, opts, onChange) {
      var lab = el('label'), sel = el('select');
      lab.textContent = label + ' ';
      opts.forEach(function (o) { var e = el('option'); e.value = o[0]; e.textContent = o[1]; sel.appendChild(e); });
      sel.addEventListener('change', function () { onChange(sel.value); draw(); });
      lab.appendChild(sel); controls.appendChild(lab);
    }
    host.appendChild(box); host.appendChild(controls); host.appendChild(out);
    select('Region', Object.keys(REGIONS).map(function (k) { return [k, REGIONS[k].name]; }), function (v) { which = v; });
    select('Slices', [['v', 'vertical (dy inside)'], ['h', 'horizontal (dx inside)']], function (v) { dir = v; });
    function draw() {
      box.innerHTML = '';
      var R = REGIONS[which];
      var P = GST.plot.create(box, { x: R.x, y: R.y, xlabel: 'x', ylabel: 'y', height: 320,
        label: 'The region ' + R.name + ' with one ' + (dir === 'v' ? 'vertical' : 'horizontal') + ' slice.' });
      P.polygon(R.boundary());
      P.polyline(R.boundary().concat([R.boundary()[0]]), { cls: 'thin' });
      var s, lim, msg;
      if (dir === 'v') {
        s = R.xs[0] + (R.xs[1] - R.xs[0]) * t; lim = R.v(s);
        P.segment(s, lim[0], s, lim[1], { cls: 'accent' });
        msg = 'Vertical slice at x = ' + s.toFixed(2) + ': from ' + lim[2] + ' (y = ' + lim[0].toFixed(2) + ') up to ' + lim[3] + ' (y = ' + lim[1].toFixed(2) + '). ' + R.vText;
      } else {
        s = R.ys[0] + (R.ys[1] - R.ys[0]) * t; lim = R.h(s);
        P.segment(lim[0], s, lim[1], s, { cls: 'accent' });
        msg = 'Horizontal slice at y = ' + s.toFixed(2) + ': from ' + lim[2] + ' (x = ' + lim[0].toFixed(2) + ') across to ' + lim[3] + ' (x = ' + lim[1].toFixed(2) + '). ' + R.hText;
      }
      out.textContent = msg;
    }
    GST.plot.slider(controls, { label: 'slice position', min: 0.01, max: 0.99, step: 0.01, value: t,
      format: function (v) { return Math.round(v * 100) + '%'; }, onInput: function (v) { t = v; draw(); } });
    draw();
  });

  /* 1.10 — A polar cell r ≤ ρ ≤ r + Δr, θ ≤ φ ≤ θ + Δθ. Exact area (r + Δr/2)·Δr·Δθ,
     against the approximation r·Δr·Δθ. */
  GST.addFigure('polar-cell', function (host) {
    var r = 1.5, dr = 0.3, dth = 0.35, th = 0.6;
    var box = el('div'), controls = el('div', 'controls'), out = el('p', 'readout');
    out.setAttribute('aria-live', 'polite');
    host.appendChild(box); host.appendChild(controls); host.appendChild(out);
    function draw() {
      box.innerHTML = '';
      var P = GST.plot.create(box, { x: [-0.2, 3.2], y: [-0.2, 3.2], xlabel: 'x', ylabel: 'y', width: 420, height: 420,
        label: 'Polar grid with one cell at radius ' + r.toFixed(2) + ' highlighted.' });
      for (var k = 1; k <= 3; k++) P.curve(function (a) { return k * Math.cos(a); }, function (a) { return k * Math.sin(a); }, 0, Math.PI / 2, { cls: 'thin c2' });
      for (var j = 0; j <= 6; j++) { var a = j * Math.PI / 12; P.segment(0, 0, 3.1 * Math.cos(a), 3.1 * Math.sin(a), { cls: 'thin c2' }); }
      var pts = [], i;
      for (i = 0; i <= 20; i++) { var u = th + dth * i / 20; pts.push([r * Math.cos(u), r * Math.sin(u)]); }
      for (i = 20; i >= 0; i--) { var w = th + dth * i / 20; pts.push([(r + dr) * Math.cos(w), (r + dr) * Math.sin(w)]); }
      P.polygon(pts);
      P.polyline(pts.concat([pts[0]]), { cls: 'accent' });
      var exact = (r + dr / 2) * dr * dth, approx = r * dr * dth;
      out.textContent = 'Cell at r = ' + r.toFixed(2) + ' with Δr = ' + dr.toFixed(2) + ', Δθ = ' + dth.toFixed(2) +
        ': area ' + exact.toFixed(4) + '; r·Δr·Δθ = ' + approx.toFixed(4) + '. The error relative to r·Δr·Δθ is Δr/(2r) = ' + (dr / (2 * r)).toFixed(3) + ', which vanishes as the cell shrinks.';
    }
    GST.plot.slider(controls, { label: 'radius r', min: 0.2, max: 2.6, step: 0.05, value: r, format: function (v) { return v.toFixed(2); }, onInput: function (v) { r = v; draw(); } });
    GST.plot.slider(controls, { label: 'Δr', min: 0.02, max: 0.5, step: 0.01, value: dr, format: function (v) { return v.toFixed(2); }, onInput: function (v) { dr = v; draw(); } });
    GST.plot.slider(controls, { label: 'Δθ (radians)', min: 0.02, max: 0.6, step: 0.01, value: dth, format: function (v) { return v.toFixed(2); }, onInput: function (v) { dth = v; draw(); } });
    draw();
  });

  /* 1.10 — The linear map (u, v) ↦ (au + bv, cu + dv): images of the uv grid lines and of the unit square,
     whose area is |ad − bc|. */
  GST.addFigure('jacobian-grid', function (host) {
    var a = 2, b = 0.5, c = 0.5, d = 1.5;
    var box = el('div'), controls = el('div', 'controls'), out = el('p', 'readout');
    out.setAttribute('aria-live', 'polite');
    host.appendChild(box); host.appendChild(controls); host.appendChild(out);
    function T(u, v) { return [a * u + b * v, c * u + d * v]; }
    function draw() {
      box.innerHTML = '';
      var P = GST.plot.create(box, { x: [-4, 4], y: [-4, 4], xlabel: 'x', ylabel: 'y', width: 420, height: 420,
        label: 'Image of the uv grid under x = ' + a + 'u + ' + b + 'v, y = ' + c + 'u + ' + d + 'v.' });
      for (var k = -3; k <= 3; k++) {
        var p0 = T(k, -4), p1 = T(k, 4), q0 = T(-4, k), q1 = T(4, k);
        P.segment(p0[0], p0[1], p1[0], p1[1], { cls: 'thin c2' });
        P.segment(q0[0], q0[1], q1[0], q1[1], { cls: 'thin c2' });
      }
      var sq = [T(0, 0), T(1, 0), T(1, 1), T(0, 1)];
      P.polygon(sq);
      P.polyline(sq.concat([sq[0]]), { cls: 'accent' });
      var det = a * d - b * c;
      if (Math.abs(det) < 1e-9) {
        var onto = (a === 0 && b === 0 && c === 0 && d === 0) ? 'a single point' : 'a line';
        out.textContent = 'J = ad − bc = 0. The unit square collapses to area 0: the map sends the whole plane onto ' + onto + ', and the change of variables fails.';
      } else {
        out.textContent = 'J = ad − bc = ' + det.toFixed(2) + '. The unit square maps to a parallelogram of area |J| = ' + Math.abs(det).toFixed(2) +
          (det < 0 ? ' (orientation reversed).' : '.');
      }
    }
    [['a', 'a', 2], ['b', 'b', 0.5], ['c', 'c', 0.5], ['d', 'd', 1.5]].forEach(function (s) {
      GST.plot.slider(controls, { label: s[1], min: -2, max: 2, step: 0.1, value: s[2], format: function (v) { return v.toFixed(1); },
        onInput: function (v) { if (s[0] === 'a') a = v; else if (s[0] === 'b') b = v; else if (s[0] === 'c') c = v; else d = v; draw(); } });
    });
    draw();
  });
})();
