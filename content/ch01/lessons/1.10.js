/* Lesson 1.10 — Double and triple integrals and their applications (written as a working tool for joint distributions). */
GST.addTopic({
  id: '1.10',
  prereqs: ['1.7'],
  sources: [
    { label: 'OpenStax, <em>Calculus Volume 3</em>, §5.1 Double Integrals over Rectangular Regions (Theorems 5.1–5.2), §5.2 Double Integrals over General Regions (Theorems 5.3–5.7, Examples 5.21–5.22), §5.3 Double Integrals in Polar Coordinates (Theorem 5.8, Examples 5.26 and 5.35), §5.4 Triple Integrals (Theorems 5.9–5.11, Example 5.38), §5.5 Triple Integrals in Cylindrical and Spherical Coordinates (Theorems 5.12–5.13, Example 5.47), §5.7 Change of Variables in Multiple Integrals (Theorems 5.14–5.15, Example 5.71), with their exercises and the answer key',
      url: 'https://openstax.org/books/calculus-volume-3/pages/5-1-double-integrals-over-rectangular-regions',
      note: 'CC BY-NC-SA 4.0. Adapted: the theorems and examples named in the lesson, and most of the practice questions.' },
    { label: 'MIT OpenCourseWare 18.02 Multivariable Calculus (Fall 2007), lecture notes: Lectures 16–17 (double integrals, Examples 1–3, exchanging the order, polar coordinates), Lecture 18 (change of variables, the Jacobian, Examples 1–2), Lecture 25 (triple integrals, cylindrical coordinates, Example 1), Lecture 26 (spherical coordinates)',
      url: 'https://ocw.mit.edu/courses/18-02-multivariable-calculus-fall-2007/pages/lecture-notes/',
      note: 'CC BY-NC-SA 4.0. Second source for Fubini, polar coordinates, the Jacobian and triple integrals; adapted examples.' },
    { label: 'Krishna Jagannathan, EE5110 Probability Foundations for Electrical Engineers (IIT Madras; NPTEL course 108106083), Lecture 16 General Transformations of Random Variables, equation (16.2) and Example 4 (polar coordinates of two independent standard normal variables)',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated; rewritten. Source for the Jacobian formula for joint densities and the Rayleigh example.' },
    { label: 'Past papers with official answer keys: GATE ST 2021, 2022, 2024, 2025, 2026; GATE MA 2023, 2025, 2026 (IIT Madras archive for GATE 2027); IIT JAM Mathematical Statistics (MS) 2016 and 2018',
      url: 'https://gate2027.iitm.ac.in/',
      note: 'Questions quoted with their official keys in the practice set.' }
  ],
  body: String.raw`
<motivation>
<p>A pair of random variables $(X, Y)$ with joint density $f$ assigns to a region $A$ of the plane the probability $P\big((X, Y) \in A\big) = \iint_A f(x, y)\,dA$. Every joint-distribution calculation in Chapter 5 is a double integral of this kind: marginals, $P(X < Y)$, the distribution of $X + Y$, $E(XY)$, the density of a transformed pair. Three variables bring triple integrals.</p>
<p>Almost all the difficulty is in the <em>set-up</em>: drawing the region, choosing the order or the coordinates, and writing the limits. Once the iterated integral is written down correctly, what remains is single-variable work from <tref t="1.7"></tref>. This lesson is built around that set-up, with pictures to make it concrete and with the shortcuts (symmetry, polar and other coordinates, factorisation) that turn long calculations into short ones. The practice set has about fifty-five questions grouped by technique.</p>
</motivation>

<h2>Double integrals and Fubini's theorem</h2>

<p>The double integral $\iint_R f\,dA$ over a rectangle $R = [a, b] \times [c, d]$ is defined like the single integral: cut $R$ into small rectangles of area $\Delta A$, add $f(\text{sample point})\,\Delta A$, and refine. When $f \ge 0$ it is the volume under the surface $z = f(x, y)$; when $f = 1$ it is the area of $R$. Linearity, additivity over non-overlapping pieces and comparison hold as in one variable. Fubini's theorem is what makes the definition computable.</p>

<thm id="thm-fubini" title="Fubini's theorem">
<p>If $f$ is continuous on $R = [a, b] \times [c, d]$, then
$$\iint_R f\,dA = \int_a^b\!\!\int_c^d f(x, y)\,dy\,dx = \int_c^d\!\!\int_a^b f(x, y)\,dx\,dy.$$
More generally, on a region of <strong>Type I</strong>, $D = \{a \le x \le b,\ g_1(x) \le y \le g_2(x)\}$, and on a region of <strong>Type II</strong>, $D = \{c \le y \le d,\ h_1(y) \le x \le h_2(y)\}$ (with $g_1 \le g_2$ continuous on $[a, b]$ and $h_1 \le h_2$ continuous on $[c, d]$),
$$\iint_D f\,dA = \int_a^b\!\!\int_{g_1(x)}^{g_2(x)} f\,dy\,dx \qquad\text{and}\qquad \iint_D f\,dA = \int_c^d\!\!\int_{h_1(y)}^{h_2(y)} f\,dx\,dy.$$
The result also holds for bounded $f$ continuous except on finitely many smooth curves.</p>
</thm>

<p>Read $\int_a^b\int_{g_1(x)}^{g_2(x)} f\,dy\,dx$ from the inside out: hold $x$ fixed, add up $f$ along the vertical slice from $y = g_1(x)$ to $y = g_2(x)$, then add the slices from $x = a$ to $x = b$. The inner limits may depend on the outer variable; the outer limits are always constants.</p>

<remark>
<p><strong>Factorisation.</strong> If $f(x, y) = g(x)h(y)$ and the region is a rectangle, the double integral is the product $\int_a^b g\,dx\cdot\int_c^d h\,dy$. This is why the joint density of independent variables, $f_X(x)f_Y(y)$, makes rectangle probabilities multiply. It fails on a non-rectangular region, because then the inner limits depend on the outer variable.</p>
</remark>

<example id="ex-1.10-split" level="easy" title="split, then factor" check="(exp(1)-1)*(1+sin(1)-cos(1))" origin="From OpenStax, Calculus Volume 3, §5.1, Exercise 23" origin-url="https://openstax.org/books/calculus-volume-3/pages/5-1-double-integrals-over-rectangular-regions">
<p>Evaluate $\displaystyle\int_1^e\!\!\int_1^e\Big[\frac1x\sin(\ln x) + \frac1y\cos(\ln y)\Big]\,dx\,dy$.</p>
<p><strong>Solution.</strong> By linearity, split into two integrals over the square $[1, e]^2$. In each, the integrand depends on one variable only, so the other variable contributes a factor $e - 1$. With $u = \ln x$, $\int_1^e \frac{\sin(\ln x)}{x}\,dx = \int_0^1\sin u\,du = 1 - \cos 1$, and similarly $\int_1^e\frac{\cos(\ln y)}{y}\,dy = \sin 1$. The answer is $(e - 1)(1 - \cos 1 + \sin 1) \approx 2.2358$.</p>
</example>

<h2>Setting up the limits</h2>

<p>The method is always the same.</p>
<ol>
<li><strong>Draw the region.</strong> Find where the boundary curves meet; mark which curve is on top (or on the right) between the crossings.</li>
<li><strong>Choose the slice direction.</strong> Vertical slices ($dy$ inside) need each vertical line to enter the region through one curve and leave through one curve. If the bottom or top curve changes along the way, either split the region or use horizontal slices.</li>
<li><strong>Read the inner limits</strong> off the curves where a typical slice enters and leaves, written as functions of the outer variable.</li>
<li><strong>Read the outer limits</strong> from the first and last slices: constants.</li>
</ol>

<figure data-fig="slices"><figcaption>A region and one slice through it. Choose the region and the slice direction, then move the slice. The readout gives the slice's limits and the iterated integral they lead to. Where the curve that bounds the slice changes, the region must be split for that direction, which is a sign that the other order is easier.</figcaption></figure>

<example id="ex-1.10-typeII" level="gate" title="one order needs two pieces, the other needs one" check="2/3" origin="From OpenStax, Calculus Volume 3, §5.2, Exercise 87" origin-url="https://openstax.org/books/calculus-volume-3/pages/5-2-double-integrals-over-general-regions">
<p>Let $D$ be the region bounded by $y = 1$, $y = x$, $y = \ln x$ and the $x$-axis. Evaluate $\iint_D y\,dA$.</p>
<p><strong>Solution.</strong> Draw it: the line $y = x$ on the left, the curve $y = \ln x$ (that is $x = e^y$) on the right, between $y = 0$ and $y = 1$. With vertical slices the bottom changes at $x = 1$ (from the $x$-axis to $\ln x$) and the top changes at $x = 1$ too (from $y = x$ to $y = 1$), so the region splits into two Type I pieces:
$$\int_0^1\!\!\int_0^x y\,dy\,dx + \int_1^e\!\!\int_{\ln x}^1 y\,dy\,dx.$$
Horizontal slices need no split: each runs from $x = y$ to $x = e^y$, for $0 \le y \le 1$:
$$\int_0^1\!\!\int_y^{e^y} y\,dx\,dy = \int_0^1 (ye^y - y^2)\,dy = 1 - \frac13 = \frac23.$$</p>
</example>

<h2>Changing the order of integration</h2>

<p>When the inner integral has no elementary antiderivative ($e^{x^2}$, $\frac{\sin x}{x}$, $e^{y^3}$, $\frac{e^y}{y}$), or when one order needs a split, reverse the order. Never reverse by swapping the limits mechanically: draw the region described by the given limits, then read it the other way.</p>

<example id="ex-1.10-swap" level="gate" title="an inner integral with no formula" check="exp(1)-2" origin="From MIT 18.02 (Fall 2007), Lecture 16, Example 3" origin-url="https://ocw.mit.edu/courses/18-02-multivariable-calculus-fall-2007/resources/lec_week7/">
<p>Evaluate $\displaystyle\int_0^1\!\!\int_x^{\sqrt x}\frac{e^y}{y}\,dy\,dx$.</p>
<p><strong>Solution.</strong> $\int \frac{e^y}{y}\,dy$ has no formula, so reverse the order. The region is $x \le y \le \sqrt x$, $0 \le x \le 1$: between the line $y = x$ and the curve $x = y^2$. For fixed $y \in [0, 1]$, $x$ runs from $y^2$ (the curve) to $y$ (the line):
$$\int_0^1\!\!\int_{y^2}^{y}\frac{e^y}{y}\,dx\,dy = \int_0^1 \frac{e^y}{y}(y - y^2)\,dy = \int_0^1 (e^y - ye^y)\,dy = e - 2.$$</p>
</example>

<h2>Symmetry</h2>

<thm id="thm-sym2" title="symmetry in a double integral">
<p>Suppose $D$ is symmetric about the $y$-axis, that is $(x, y) \in D \iff (-x, y) \in D$. If $f(-x, y) = -f(x, y)$, then $\iint_D f\,dA = 0$; if $f(-x, y) = f(x, y)$, then $\iint_D f\,dA = 2\iint_{D,\,x \ge 0} f\,dA$. The same holds with the roles of $x$ and $y$ exchanged. If $D$ is symmetric about the line $y = x$, then $\iint_D f(x, y)\,dA = \iint_D f(y, x)\,dA$.</p>
</thm>
<proof>
<p>The map $(x, y) \mapsto (-x, y)$ sends $D$ onto itself and preserves area, so $\iint_D f(x, y)\,dA = \iint_D f(-x, y)\,dA$; for odd $f$ this equals its own negative. The reflection $(x, y) \mapsto (y, x)$ also preserves area, which gives the last statement. (In Fubini terms: each horizontal slice is symmetric, and the single-variable rule of <tref t="1.7"></tref> applies to it.)</p>
</proof>

<p>For probability this is the exchangeability shortcut: if the joint density satisfies $f(x, y) = f(y, x)$ and $P(X = Y) = 0$, then $P(X < Y) = P(Y < X) = \frac12$ without any integration. This holds, for instance, when $X$ and $Y$ are independent with the same continuous distribution.</p>

<h2>Polar coordinates</h2>

<p>Discs, annuli, sectors, and integrands built from $x^2 + y^2$ call for polar coordinates $x = r\cos\theta$, $y = r\sin\theta$. The one fact to remember is the area element.</p>

<thm id="thm-polar" title="double integrals in polar coordinates">
<p>If $D = \{\alpha \le \theta \le \beta,\ h_1(\theta) \le r \le h_2(\theta)\}$ with $h_1, h_2$ continuous, $0 \le h_1 \le h_2$ and $\beta - \alpha \le 2\pi$, and $f$ is continuous on $D$, then
$$\iint_D f(x, y)\,dA = \int_\alpha^\beta\!\!\int_{h_1(\theta)}^{h_2(\theta)} f(r\cos\theta, r\sin\theta)\,r\,dr\,d\theta.$$</p>
</thm>

<figure data-fig="polar-cell"><figcaption>A polar cell between radii $r$ and $r + \Delta r$ and angles $\theta$ and $\theta + \Delta\theta$ is almost a rectangle with sides $\Delta r$ and $r\Delta\theta$, so its area is about $r\,\Delta r\,\Delta\theta$. Cells far from the origin are larger. That is where the factor $r$ comes from.</figcaption></figure>

<p>Common boundary curves in polar form:</p>
<table>
<thead><tr><th>Cartesian</th><th>Polar</th></tr></thead>
<tbody>
<tr><td>circle $x^2 + y^2 = a^2$</td><td>$r = a$</td></tr>
<tr><td>line $y = mx$ (through the origin)</td><td>$\theta = \tan^{-1}m$ for the half with $x > 0$, $\theta = \tan^{-1}m + \pi$ for the half with $x < 0$</td></tr>
<tr><td>vertical line $x = a$</td><td>$r = a\sec\theta$</td></tr>
<tr><td>horizontal line $y = b$</td><td>$r = b\csc\theta$</td></tr>
<tr><td>circle $x^2 + y^2 = 2ax$, $a > 0$ (centre $(a, 0)$, through the origin)</td><td>$r = 2a\cos\theta$, $-\frac\pi2 \le \theta \le \frac\pi2$</td></tr>
<tr><td>circle $x^2 + y^2 = 2by$, $b > 0$ (centre $(0, b)$, through the origin)</td><td>$r = 2b\sin\theta$, $0 \le \theta \le \pi$</td></tr>
</tbody>
</table>

<example id="ex-1.10-polar" level="easy" title="a paraboloid over the unit disc" check="pi/2" origin="From OpenStax, Calculus Volume 3, §5.3, Example 5.26" origin-url="https://openstax.org/books/calculus-volume-3/pages/5-3-double-integrals-in-polar-coordinates">
<p>Evaluate $\iint_R (1 - x^2 - y^2)\,dA$ where $R$ is the unit disc.</p>
<p><strong>Solution.</strong> $\displaystyle\int_0^{2\pi}\!\!\int_0^1 (1 - r^2)\,r\,dr\,d\theta = 2\pi\Big(\frac12 - \frac14\Big) = \frac\pi2$. In Cartesian coordinates the same integral needs a trigonometric substitution (MIT 18.02, Lecture 16, Example 2, starts that calculation for the quarter disc in the first quadrant and stops part-way to save time).</p>
</example>

<thm id="thm-gauss" title="the Gaussian integral">
<p>$\displaystyle\int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt\pi$, and therefore $\displaystyle\int_{-\infty}^\infty e^{-x^2/2}\,dx = \sqrt{2\pi}$.</p>
</thm>
<proof>
<p>Let $I = \int_{-\infty}^\infty e^{-x^2}\,dx$, which converges by comparison with $e^{-|x|}$ for $|x| \ge 1$. The integrand of $I^2 = \int e^{-x^2}dx\int e^{-y^2}dy = \iint_{\mathbb{R}^2} e^{-(x^2 + y^2)}\,dA$ is non-negative, so the improper double integral can be computed over discs of radius $M \to \infty$:
$$I^2 = \lim_{M\to\infty}\int_0^{2\pi}\!\!\int_0^M e^{-r^2}r\,dr\,d\theta = \lim_{M\to\infty} 2\pi\cdot\frac{1 - e^{-M^2}}{2} = \pi.$$
Since $I > 0$, $I = \sqrt\pi$. Substitute $x = u/\sqrt2$ for the second form.</p>
</proof>

<example id="ex-1.10-gauss" level="easy" title="a Gaussian over the plane" check="pi/10" origin="From OpenStax, Calculus Volume 3, §5.3, Example 5.35" origin-url="https://openstax.org/books/calculus-volume-3/pages/5-3-double-integrals-in-polar-coordinates">
<p>Evaluate $\iint_{\mathbb{R}^2} e^{-10(x^2 + y^2)}\,dx\,dy$.</p>
<p><strong>Solution.</strong> $\displaystyle\int_0^{2\pi}\!\!\int_0^\infty e^{-10r^2}r\,dr\,d\theta = 2\pi\cdot\frac{1}{20} = \frac{\pi}{10}$. Or factor: $\big(\int e^{-10x^2}dx\big)^2 = \big(\sqrt{\pi/10}\big)^2$.</p>
</example>

<h2>Change of variables and the Jacobian</h2>

<p>Polar coordinates are one case of a general rule. A transformation $x = x(u, v)$, $y = y(u, v)$ stretches small rectangles in the $uv$-plane into small parallelograms in the $xy$-plane, and the area scale factor is the absolute value of a determinant.</p>

<thm id="thm-jacobian" title="change of variables in a double integral">
<p>Let $T(u, v) = \big(x(u, v), y(u, v)\big)$ map a region $S$ onto $D$, with continuous partial derivatives on $S$, one-to-one on the interior of $S$, and with Jacobian
$$J(u, v) = \frac{\partial(x, y)}{\partial(u, v)} = \det\begin{pmatrix} x_u & x_v \\ y_u & y_v \end{pmatrix}$$
nonzero on the interior of $S$. (On the boundary $T$ may fail to be one-to-one and $J$ may vanish: for polar coordinates, below, $J = r$ is 0 at $r = 0$, and $\theta = 0$ and $\theta = 2\pi$ give the same points.)
Then for continuous $f$,
$$\iint_D f(x, y)\,dx\,dy = \iint_S f\big(x(u, v), y(u, v)\big)\,|J(u, v)|\,du\,dv.$$
The same holds in three variables with the $3 \times 3$ determinant $\frac{\partial(x, y, z)}{\partial(u, v, w)}$.</p>
</thm>

<p>For polar coordinates, $\frac{\partial(x, y)}{\partial(r, \theta)} = \det\begin{pmatrix}\cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta\end{pmatrix} = r$, as the figure suggested.</p>

<p><strong>Which way round.</strong> Often $u$ and $v$ are given as functions of $x$ and $y$, because they are read off the region: a parallelogram bounded by $x - y = 1$, $x - y = 3$, $x + 2y = 0$, $x + 2y = 4$ suggests $u = x - y$, $v = x + 2y$. Then it is easier to compute $\frac{\partial(u, v)}{\partial(x, y)}$ and use
$$\frac{\partial(x, y)}{\partial(u, v)} = \frac{1}{\partial(u, v)/\partial(x, y)}, \qquad dx\,dy = \frac{du\,dv}{|\partial(u, v)/\partial(x, y)|}.$$
For $u = 3x - 2y$, $v = x + y$ (MIT 18.02, Lecture 18), $\frac{\partial(u, v)}{\partial(x, y)} = 3 + 2 = 5$: a unit square in the $xy$-plane becomes a parallelogram of area 5, so $du\,dv = 5\,dx\,dy$ and $dx\,dy = \frac15du\,dv$.</p>

<figure data-fig="jacobian-grid"><figcaption>The linear map $x = au + bv$, $y = cu + dv$ sends the unit square of the $uv$-plane (outlined grid cell) to a parallelogram whose area is $|ad - bc|$. Change the entries to see the area track the determinant, and see the orientation flip when the determinant is negative.</figcaption></figure>

<example id="ex-1.10-ellipse" level="easy" title="the area of an ellipse" check="6*pi" origin="Adapted from MIT 18.02 (Fall 2007), Lecture 18, Example 1" origin-url="https://ocw.mit.edu/courses/18-02-multivariable-calculus-fall-2007/resources/lec_week8/">
<p>Find the area of the ellipse $\frac{x^2}{9} + \frac{y^2}{4} \le 1$.</p>
<p><strong>Solution.</strong> Put $x = 3u$, $y = 2v$. The ellipse becomes the unit disc $u^2 + v^2 \le 1$, and $\frac{\partial(x, y)}{\partial(u, v)} = 3\cdot 2 = 6$. The area is $6 \times \pi = 6\pi$; in general $\pi ab$.</p>
</example>

<example id="ex-1.10-uv" level="gate" title="new variables from the boundaries" check="2/(3*exp(1))" origin="From OpenStax, Calculus Volume 3, §5.7, Example 5.71" origin-url="https://openstax.org/books/calculus-volume-3/pages/5-7-change-of-variables-in-multiple-integrals">
<p>Evaluate $\iint_R (x - y)e^{x^2 - y^2}\,dA$, where $R$ is bounded by the lines $x + y = 1$, $x + y = 3$ and the curves $x^2 - y^2 = -1$, $x^2 - y^2 = 1$.</p>
<p><strong>Solution.</strong> Let $u = x - y$, $v = x + y$. Then $x^2 - y^2 = uv$, so $R$ becomes $1 \le v \le 3$, $-\frac1v \le u \le \frac1v$. Also $\frac{\partial(u, v)}{\partial(x, y)} = \det\begin{pmatrix}1 & -1\\ 1 & 1\end{pmatrix} = 2$, so $dA = \frac12du\,dv$. The integral is
$$\frac12\int_1^3\!\!\int_{-1/v}^{1/v} ue^{uv}\,du\,dv = \frac12\int_1^3 \frac{2}{ev^2}\,dv = \frac1e\Big(1 - \frac13\Big) = \frac{2}{3e} \approx 0.2453,$$
using $\int ue^{uv}\,du = e^{uv}\big(\frac uv - \frac1{v^2}\big)$.</p>
</example>

<p><strong>The probability version.</strong> If $(X, Y)$ has density $f_{X,Y}$ and $(U, V) = g(X, Y)$ with $g$ one-to-one and continuously differentiable with nonzero Jacobian on the support of $(X, Y)$, and inverse $x = x(u, v)$, $y = y(u, v)$, the same rule gives the density of $(U, V)$: $f_{U,V}(u, v) = f_{X,Y}\big(x(u, v), y(u, v)\big)\,\big|\frac{\partial(x, y)}{\partial(u, v)}\big|$ for $(u, v)$ in the image of the support, and $f_{U,V}(u, v) = 0$ elsewhere (Jagannathan, Lecture 16, equation 16.2). Chapter 5 uses this constantly.</p>

<example id="ex-1.10-rayleigh" level="gate" title="the polar coordinates of a normal pair" check="1-exp(-1/2)" origin="Adapted from Jagannathan, EE5110 Lecture 16, Example 4" origin-url="https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm">
<p>Let $X$ and $Y$ be independent $N(0, 1)$ variables, and let $(R, \Theta)$ be the polar coordinates of $(X, Y)$. Find the joint density of $(R, \Theta)$ and $P(R \le 1)$.</p>
<p><strong>Solution.</strong> $f_{X,Y}(x, y) = \frac{1}{2\pi}e^{-(x^2 + y^2)/2}$, and $x = r\cos\theta$, $y = r\sin\theta$ has Jacobian $r$, so
$$f_{R,\Theta}(r, \theta) = \frac{1}{2\pi}e^{-r^2/2}\cdot r, \qquad r > 0,\ 0 \le \theta < 2\pi.$$
It factors as $re^{-r^2/2}$ times $\frac{1}{2\pi}$: $R$ and $\Theta$ are independent, $\Theta$ is uniform and $R$ has the Rayleigh density $re^{-r^2/2}$. Then $P(R \le 1) = \int_0^1 re^{-r^2/2}\,dr = 1 - e^{-1/2} \approx 0.3935$, which is the probability that $(X, Y)$ lands in the unit disc.</p>
</example>

<h2>Improper double integrals</h2>

<p>Densities on unbounded regions, and integrands that blow up at a point, give improper double integrals. For a <strong>non-negative</strong> integrand, the value is the limit over any increasing family of bounded regions that fills the domain (squares, discs, whatever is convenient), the order of integration does not matter, and the integral is either finite or $+\infty$. For integrands that change sign, first check that $\iint |f|\,dA < \infty$; otherwise different orders or different exhausting regions can give different answers. OpenStax states Fubini's theorem for improper integrals (Theorem 5.6) for non-negative functions only, for this reason.</p>

<thm id="thm-p-plane" title="powers of the distance in the plane">
<p>Let $\rho = \sqrt{x^2 + y^2}$. Then $\iint_{0 < \rho \le 1} \rho^{-p}\,dA < \infty$ if and only if $p < 2$, and $\iint_{\rho \ge 1}\rho^{-p}\,dA < \infty$ if and only if $p > 2$. In three dimensions, with $\rho = \sqrt{x^2 + y^2 + z^2}$, the borderline is $p = 3$.</p>
</thm>
<proof>
<p>In polar coordinates $\iint_{\varepsilon < \rho \le 1}\rho^{-p}\,dA = 2\pi\int_\varepsilon^1 r^{1-p}\,dr$, a single-variable p-integral with exponent $p - 1$, finite as $\varepsilon \to 0$ exactly when $p - 1 < 1$ (<tref t="1.7"></tref>). Similarly at infinity. In three dimensions the extra factor $\rho^2$ in $dV = \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$ moves the borderline to 3.</p>
</proof>

<p>The extra factor $r$ makes the plane more forgiving at the origin than the line: $\frac{1}{\sqrt{x^2 + y^2}}$ is integrable near $(0, 0)$, while $\frac{1}{|x|}$ is not integrable near 0.</p>

<h2>Triple integrals</h2>

<thm id="thm-triple" title="triple integrals over boxes and general regions">
<p>If $f$ is continuous on the box $[a, b] \times [c, d] \times [e, g]$, the triple integral equals any of the six iterated integrals. If $E = \{(x, y) \in D,\ u_1(x, y) \le z \le u_2(x, y)\}$, where $D$ is the shadow of $E$ on the $xy$-plane, then
$$\iiint_E f\,dV = \iint_D\Big[\int_{u_1(x, y)}^{u_2(x, y)} f(x, y, z)\,dz\Big]dA,$$
and the outer double integral is set up as before. The volume of $E$ is $\iiint_E 1\,dV$, and the average value of $f$ on $E$ is $\frac{1}{\text{vol}(E)}\iiint_E f\,dV$.</p>
</thm>

<p><strong>The method: shadow, then height.</strong> Find the surfaces below and above (the $z$-limits as functions of $x$ and $y$). Find the shadow $D$, the region over which the solid stands; its boundary is where the top and bottom surfaces meet, or a vertical wall. Then set up the double integral over $D$. A sketch of the shadow is always worth drawing; a sketch of the solid usually is not needed.</p>

<example id="ex-1.10-tetra" level="gate" title="a tetrahedron, with a symmetry shortcut" check="1/12" origin="From OpenStax, Calculus Volume 3, §5.4, Example 5.38" origin-url="https://openstax.org/books/calculus-volume-3/pages/5-4-triple-integrals">
<p>Evaluate $\iiint_E (5x - 3y)\,dV$, where $E$ is the solid tetrahedron bounded by the planes $x = 0$, $y = 0$, $z = 0$ and $x + y + z = 1$.</p>
<p><strong>Solution.</strong> The bottom is $z = 0$, the top is $z = 1 - x - y$, and the shadow is the triangle $x, y \ge 0$, $x + y \le 1$. First
$$\iiint_E x\,dV = \int_0^1\!\!\int_0^{1-x} x(1 - x - y)\,dy\,dx = \int_0^1 \frac{x(1 - x)^2}{2}\,dx = \frac{1}{24}.$$
$E$ is symmetric under swapping $x$ and $y$, so $\iiint_E y\,dV = \frac1{24}$ as well, and the answer is $\frac{5 - 3}{24} = \frac{1}{12}$. (The volume of $E$ is $\frac16$: if $U_1, U_2, U_3$ are independent uniforms on $[0, 1]$, then $P(U_1 + U_2 + U_3 \le 1) = \frac16$.)</p>
</example>

<h2>Cylindrical and spherical coordinates</h2>

<thm id="thm-cyl-sph" title="volume elements">
<ol>
<li>Cylindrical: $x = r\cos\theta$, $y = r\sin\theta$, $z = z$, with $dV = r\,dz\,dr\,d\theta$.</li>
<li>Spherical: $x = \rho\sin\varphi\cos\theta$, $y = \rho\sin\varphi\sin\theta$, $z = \rho\cos\varphi$, with $\rho \ge 0$, $0 \le \varphi \le \pi$ (angle from the positive $z$-axis), $0 \le \theta < 2\pi$, and $dV = \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$.</li>
</ol>
</thm>
<proof>
<p>Both are Jacobians. For cylindrical coordinates the $3 \times 3$ determinant reduces to the polar one, $r$. For spherical coordinates, expanding $\frac{\partial(x, y, z)}{\partial(\rho, \varphi, \theta)}$ along the last row gives $\rho^2\sin\varphi$, which is non-negative because $0 \le \varphi \le \pi$.</p>
</proof>

<p>Use cylindrical coordinates for solids with an axis of symmetry: cylinders, paraboloids $z = x^2 + y^2$, cones $z = \sqrt{x^2 + y^2}$, typically with the $z$-limits innermost. Use spherical coordinates for balls, spherical shells and cones about the $z$-axis: the cone $z = \sqrt{x^2 + y^2}$ is $\varphi = \frac\pi4$, and the sphere $x^2 + y^2 + (z - a)^2 = a^2$ is $\rho = 2a\cos\varphi$.</p>

<example id="ex-1.10-paraboloids" level="easy" title="between two paraboloids" check="4*pi" origin="From MIT 18.02 (Fall 2007), Lecture 25, Example 1" origin-url="https://ocw.mit.edu/courses/18-02-multivariable-calculus-fall-2007/resources/lec_week10/">
<p>Find the volume of the region between the paraboloids $z = x^2 + y^2$ and $z = 4 - x^2 - y^2$.</p>
<p><strong>Solution.</strong> The surfaces meet where $r^2 = 4 - r^2$, that is $r = \sqrt2$; the shadow is the disc $r \le \sqrt2$. In cylindrical coordinates
$$V = \int_0^{2\pi}\!\!\int_0^{\sqrt2}\!\!\int_{r^2}^{4 - r^2} r\,dz\,dr\,d\theta = 2\pi\int_0^{\sqrt2}(4 - 2r^2)\,r\,dr = 2\pi\big[2r^2 - \tfrac12r^4\big]_0^{\sqrt2} = 4\pi.$$</p>
</example>

<example id="ex-1.10-ball" level="easy" title="the volume of a ball" check="4*pi/3" origin="Adapted from OpenStax, Calculus Volume 3, §5.5, Example 5.47 (the upper half of the unit ball)" origin-url="https://openstax.org/books/calculus-volume-3/pages/5-5-triple-integrals-in-cylindrical-and-spherical-coordinates">
<p>Find the volume of the unit ball by spherical coordinates.</p>
<p><strong>Solution.</strong> $\displaystyle\int_0^{2\pi}\!\!\int_0^{\pi}\!\!\int_0^1 \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta = 2\pi\cdot 2\cdot\frac13 = \frac{4\pi}{3}$. The three factors separate because the limits are constants. (OpenStax's example takes $0 \le \varphi \le \frac\pi2$, the upper half, and gets $\frac{2\pi}{3}$.)</p>
</example>

<h2>Probability with double integrals</h2>

<ul>
<li>$P\big((X, Y) \in A\big) = \iint_A f(x, y)\,dA$: draw $A$ intersected with the support of $f$, then set up limits as above.</li>
<li>Independent $X, Y$: $f(x, y) = f_X(x)f_Y(y)$, and rectangle probabilities factor.</li>
<li>$(X, Y)$ uniform on a region $D$: $P\big((X, Y) \in A\big) = \frac{\text{area}(A \cap D)}{\text{area}(D)}$. Geometry often replaces integration, as in the classic "two random points" problems.</li>
<li>$E\,g(X, Y) = \iint g(x, y)f(x, y)\,dA$, and a constant that makes $f$ a density is found from $\iint f = 1$.</li>
<li>$P(X + Y \le t)$: the region below the line $x + y = t$.</li>
</ul>

<example id="ex-1.10-restaurant" level="gate" title="waiting and eating" check="1-(40*exp(-90/40)-15*exp(-6))/25" origin="From OpenStax, Calculus Volume 3, §5.2, Example 5.22" origin-url="https://openstax.org/books/calculus-volume-3/pages/5-2-double-integrals-over-general-regions">
<p>At a restaurant, the wait for a table is exponential with mean 15 minutes, and the meal then takes an exponential time with mean 40 minutes, independent of the wait. Find the probability that a customer spends less than 90 minutes in all.</p>
<p><strong>Solution.</strong> The joint density is $\frac{1}{600}e^{-x/15}e^{-y/40}$ for $x, y \ge 0$. The event is the triangle $x, y \ge 0$, $x + y \le 90$:
$$\int_0^{90}\frac{1}{15}e^{-x/15}\Big(\int_0^{90 - x}\frac{1}{40}e^{-y/40}\,dy\Big)dx = \int_0^{90}\frac{1}{15}e^{-x/15}\big(1 - e^{-(90 - x)/40}\big)\,dx = 1 - \frac{40e^{-9/4} - 15e^{-6}}{25} \approx 0.8328.$$</p>
</example>

<h2>Common slips</h2>

<mistake title="the slips that cost most marks">
<ul>
<li><strong>Forgetting the Jacobian:</strong> $r$ in polar and cylindrical coordinates, $\rho^2\sin\varphi$ in spherical coordinates, $|J|$ in general. Check by computing a known area or volume.</li>
<li><strong>Using the Jacobian upside down.</strong> If you computed $\frac{\partial(u, v)}{\partial(x, y)}$, divide by it.</li>
<li><strong>Outer limits that depend on a variable.</strong> The outermost limits must be numbers.</li>
<li><strong>Reversing the order without drawing the region.</strong> $\int_0^1\int_x^1$ becomes $\int_0^1\int_0^y$, not $\int_x^1\int_0^1$.</li>
<li><strong>Missing a change of boundary.</strong> If the top or bottom curve changes along the slices, split the region.</li>
<li><strong>Angles.</strong> In spherical coordinates $\varphi$ runs from 0 to $\pi$, not $2\pi$. In polar form, a circle through the origin such as $r = 2a\cos\theta$ is traced once by $\theta \in [-\frac\pi2, \frac\pi2]$.</li>
<li><strong>Cancelling divergent pieces</strong> by symmetry in an improper integral: check absolute convergence first.</li>
</ul>
</mistake>
`
});
