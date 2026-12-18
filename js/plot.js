/*
 * plot.js — a small SVG plotting helper for lesson figures.
 *
 * Every curve is sampled from the formula passed in; nothing is drawn by hand.
 * Figures are registered in content/chNN/figures.js with GST.addFigure and
 * placed in a lesson with <figure data-fig="name"></figure>.
 */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';

  function svgEl(tag, attrs) {
    var e = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    return e;
  }

  function fmt(v) {
    if (Math.abs(v) < 1e-12) return '0';
    var s = (Math.round(v * 1000) / 1000).toString();
    return s.replace('-', '−');
  }

  function niceTicks(lo, hi, count) {
    var span = hi - lo, raw = span / (count || 5);
    var mag = Math.pow(10, Math.floor(Math.log10(raw)));
    var step = [1, 2, 2.5, 5, 10].map(function (m) { return m * mag; })
      .filter(function (s) { return s >= raw; })[0] || raw;
    var out = [], t = Math.ceil(lo / step) * step;
    for (; t <= hi + 1e-9; t += step) out.push(Math.round(t / step) * step);
    return out;
  }

  /*
   * create(container, opts) -> plot
   * opts: { x:[xmin,xmax], y:[ymin,ymax], width, height, xlabel, ylabel,
   *         xticks:[..] , yticks:[..], label: accessible description }
   */
  function create(container, o) {
    // Draw at the container's own width (within limits) so that text in the
    // figure stays a readable size on phones instead of being scaled down.
    var W0 = o.width || 560, H0 = o.height || 300;
    var cw = container.clientWidth || W0;
    var W = Math.max(300, Math.min(W0, cw));
    var H = Math.max(220, Math.round(H0 * W / W0));
    var m = { l: 46, r: 14, t: 28, b: 40 };
    var pw = W - m.l - m.r, ph = H - m.t - m.b;
    var x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1];

    var svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'plot', role: 'img' });
    var title = svgEl('title', {});
    title.textContent = o.label || '';
    svg.appendChild(title);

    function X(v) { return m.l + (v - x0) / (x1 - x0) * pw; }
    function Y(v) { return m.t + (1 - (v - y0) / (y1 - y0)) * ph; }

    var gAxes = svgEl('g', { class: 'axes' });
    var gData = svgEl('g', { class: 'data' });
    svg.appendChild(gAxes);
    svg.appendChild(gData);

    // clip so curves never spill outside the plotting area
    var clipId = 'clip' + Math.random().toString(36).slice(2, 9);
    var defs = svgEl('defs', {});
    var cp = svgEl('clipPath', { id: clipId });
    cp.appendChild(svgEl('rect', { x: m.l, y: m.t - 2, width: pw, height: ph + 4 }));
    defs.appendChild(cp);
    svg.insertBefore(defs, gAxes);
    gData.setAttribute('clip-path', 'url(#' + clipId + ')');

    function drawAxes() {
      gAxes.innerHTML = '';
      var ax = y0 <= 0 && y1 >= 0 ? Y(0) : Y(y0);
      var ay = x0 <= 0 && x1 >= 0 ? X(0) : X(x0);
      gAxes.appendChild(svgEl('line', { x1: m.l, x2: m.l + pw, y1: ax, y2: ax, class: 'axis' }));
      gAxes.appendChild(svgEl('line', { x1: ay, x2: ay, y1: m.t, y2: m.t + ph, class: 'axis' }));
      (o.xticks || niceTicks(x0, x1, 6)).forEach(function (t) {
        gAxes.appendChild(svgEl('line', { x1: X(t), x2: X(t), y1: ax, y2: ax + 4, class: 'tick' }));
        var tx = svgEl('text', { x: X(t), y: ax + 16, class: 'tick-label', 'text-anchor': 'middle' });
        tx.textContent = fmt(t);
        gAxes.appendChild(tx);
      });
      (o.yticks || niceTicks(y0, y1, 4)).forEach(function (t) {
        if (Math.abs(t) < 1e-12 && x0 <= 0 && x1 >= 0) return;
        gAxes.appendChild(svgEl('line', { x1: ay - 4, x2: ay, y1: Y(t), y2: Y(t), class: 'tick' }));
        var tx = svgEl('text', { x: ay - 7, y: Y(t) + 4, class: 'tick-label', 'text-anchor': 'end' });
        tx.textContent = fmt(t);
        gAxes.appendChild(tx);
      });
      if (o.xlabel) {
        var xl = svgEl('text', { x: m.l + pw, y: H - 6, class: 'axis-label', 'text-anchor': 'end' });
        xl.textContent = o.xlabel; gAxes.appendChild(xl);
      }
      if (o.ylabel) {
        var yl = svgEl('text', { x: ay + 6, y: m.t - 12, class: 'axis-label', 'text-anchor': 'start' });
        yl.textContent = o.ylabel; gAxes.appendChild(yl);
      }
    }
    drawAxes();
    container.appendChild(svg);

    var P = {
      svg: svg, X: X, Y: Y,
      clear: function () { gData.innerHTML = ''; },

      /* Graph of f on [a,b], broken wherever f is not finite. */
      fn: function (f, opt) {
        opt = opt || {};
        var a = opt.from != null ? opt.from : x0, b = opt.to != null ? opt.to : x1;
        var n = opt.n || 400, d = '', pen = false;
        for (var i = 0; i <= n; i++) {
          var x = a + (b - a) * i / n, y = f(x);
          if (!isFinite(y)) { pen = false; continue; }
          var yy = Math.max(Math.min(y, y1 + (y1 - y0)), y0 - (y1 - y0));
          d += (pen ? 'L' : 'M') + X(x).toFixed(2) + ' ' + Y(yy).toFixed(2);
          pen = true;
        }
        var p = svgEl('path', { d: d, class: 'curve ' + (opt.cls || '') });
        gData.appendChild(p);
        return p;
      },

      /* Shaded region between f and the x-axis on [a,b]. */
      area: function (f, a, b, opt) {
        opt = opt || {};
        var n = opt.n || 200, d = 'M' + X(a) + ' ' + Y(0);
        for (var i = 0; i <= n; i++) {
          var x = a + (b - a) * i / n, y = f(x);
          if (!isFinite(y)) y = 0;
          d += 'L' + X(x).toFixed(2) + ' ' + Y(Math.min(y, y1)).toFixed(2);
        }
        d += 'L' + X(b) + ' ' + Y(0) + 'Z';
        var p = svgEl('path', { d: d, class: 'area ' + (opt.cls || '') });
        gData.insertBefore(p, gData.firstChild);
        return p;
      },

      /*
       * Right-continuous step function, as for a discrete CDF.
       * jumps: sorted [{x, y}] where y is the value from x onwards.
       * start: value to the left of the first jump.
       */
      steps: function (jumps, start, opt) {
        opt = opt || {};
        var cls = 'curve ' + (opt.cls || ''), prevY = start, prevX = x0;
        jumps.forEach(function (j) {
          gData.appendChild(svgEl('line', { x1: X(prevX), x2: X(j.x), y1: Y(prevY), y2: Y(prevY), class: cls }));
          gData.appendChild(svgEl('circle', { cx: X(j.x), cy: Y(prevY), r: 3.5, class: 'dot-open' }));
          gData.appendChild(svgEl('circle', { cx: X(j.x), cy: Y(j.y), r: 3.5, class: 'dot-closed ' + (opt.cls || '') }));
          prevX = j.x; prevY = j.y;
        });
        gData.appendChild(svgEl('line', { x1: X(prevX), x2: X(x1), y1: Y(prevY), y2: Y(prevY), class: cls }));
      },

      /* Vertical bars, as for a PMF. */
      bars: function (pts, opt) {
        opt = opt || {};
        pts.forEach(function (p) {
          gData.appendChild(svgEl('line', { x1: X(p.x), x2: X(p.x), y1: Y(0), y2: Y(p.y), class: 'bar ' + (opt.cls || '') }));
          gData.appendChild(svgEl('circle', { cx: X(p.x), cy: Y(p.y), r: 3, class: 'dot-closed ' + (opt.cls || '') }));
        });
      },

      /* Filled polygon through pts = [[x, y], ...], as for a region of integration. */
      polygon: function (pts, opt) {
        opt = opt || {};
        var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + X(p[0]).toFixed(2) + ' ' + Y(p[1]).toFixed(2); }).join('') + 'Z';
        var p = svgEl('path', { d: d, class: 'area ' + (opt.cls || '') });
        gData.insertBefore(p, gData.firstChild);
        return p;
      },

      /* Open path through pts = [[x, y], ...]. */
      polyline: function (pts, opt) {
        opt = opt || {};
        var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + X(p[0]).toFixed(2) + ' ' + Y(p[1]).toFixed(2); }).join('');
        return gData.appendChild(svgEl('path', { d: d, class: 'curve ' + (opt.cls || '') }));
      },

      /* Parametric curve t -> (fx(t), fy(t)) for t in [t0, t1]. */
      curve: function (fx, fy, t0, t1, opt) {
        opt = opt || {};
        var n = opt.n || 300, pts = [];
        for (var i = 0; i <= n; i++) { var t = t0 + (t1 - t0) * i / n; pts.push([fx(t), fy(t)]); }
        return P.polyline(pts, opt);
      },

      vline: function (x, opt) {
        opt = opt || {};
        return gData.appendChild(svgEl('line', {
          x1: X(x), x2: X(x), y1: Y(opt.from != null ? opt.from : y0), y2: Y(opt.to != null ? opt.to : y1),
          class: 'guide ' + (opt.cls || '')
        }));
      },
      hline: function (y, opt) {
        opt = opt || {};
        return gData.appendChild(svgEl('line', {
          x1: X(opt.from != null ? opt.from : x0), x2: X(opt.to != null ? opt.to : x1), y1: Y(y), y2: Y(y),
          class: 'guide ' + (opt.cls || '')
        }));
      },
      segment: function (xa, ya, xb, yb, opt) {
        return gData.appendChild(svgEl('line', {
          x1: X(xa), y1: Y(ya), x2: X(xb), y2: Y(yb), class: 'curve ' + ((opt && opt.cls) || '')
        }));
      },
      point: function (x, y, opt) {
        opt = opt || {};
        return gData.appendChild(svgEl('circle', {
          cx: X(x), cy: Y(y), r: opt.r || 4, class: (opt.open ? 'dot-open ' : 'dot-closed ') + (opt.cls || '')
        }));
      },
      text: function (x, y, s, opt) {
        opt = opt || {};
        var t = svgEl('text', {
          x: X(x) + (opt.dx || 0), y: Y(y) + (opt.dy || 0),
          class: 'fig-text ' + (opt.cls || ''), 'text-anchor': opt.anchor || 'start'
        });
        t.textContent = s;
        gAxes.appendChild(t);
        return t;
      }
    };
    return P;
  }

  /* A labelled range control with a live readout. */
  function slider(container, o) {
    var id = 'sl' + Math.random().toString(36).slice(2, 9);
    var wrap = document.createElement('div');
    wrap.className = 'control';
    var lab = document.createElement('label');
    lab.setAttribute('for', id);
    lab.innerHTML = o.label;
    var inp = document.createElement('input');
    inp.type = 'range'; inp.id = id;
    inp.min = o.min; inp.max = o.max; inp.step = o.step; inp.value = o.value;
    var out = document.createElement('output');
    out.setAttribute('for', id);
    function show() { out.textContent = (o.format || String)(parseFloat(inp.value)); }
    inp.addEventListener('input', function () { show(); o.onInput(parseFloat(inp.value)); });
    show();
    wrap.appendChild(lab); wrap.appendChild(inp); wrap.appendChild(out);
    container.appendChild(wrap);
    return inp;
  }

  window.GST.plot = { create: create, slider: slider, fmt: fmt };
})();
