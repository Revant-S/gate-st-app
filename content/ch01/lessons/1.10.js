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
The result also holds for bounded $f$ continuous except on finitely many smooth curves, provided the iterated integrals exist.</p>
</thm>

<p>Read $\int_a^b\int_{g_1(x)}^{g_2(x)} f\,dy\,dx$ from the inside out: hold $x$ fixed, add up $f$ along the vertical slice from $y = g_1(x)$ to $y = g_2(x)$, then add the slices from $x = a$ to $x = b$. The inner limits may depend on the outer variable; the outer limits are always constants.</p>

<example id="ex-1.10-rect" level="easy" title="the same rectangle, both ways" check="4" origin="Standard calculation">
<p>Evaluate $\iint_R (x + 2y)\,dA$ over $R = [0, 2] \times [0, 1]$, in both orders.</p>
<p><strong>Solution.</strong> <em>$y$ inside.</em> Hold $x$ fixed, treating it as a constant, and integrate in $y$:
$$\int_0^1 (x + 2y)\,dy = \big[xy + y^2\big]_{y=0}^{y=1} = x + 1,\ \ \text{then}\ \ \int_0^2 (x + 1)\,dx = 2 + 2 = 4.$$</p>
<p><em>$x$ inside.</em> Now hold $y$ fixed:
$$\int_0^2 (x + 2y)\,dx = \Big[\frac{x^2}{2} + 2xy\Big]_{x=0}^{x=2} = 2 + 4y,$$
$$\text{then}\quad \int_0^1 (2 + 4y)\,dy = 2 + 2 = 4.$$</p>
<p>The inner results, $x + 1$ and $2 + 4y$, are different functions: they are the areas of slices cut in different directions. The totals agree, as Fubini's theorem says. After the inner integral the inner variable must be gone; if it is still there, something went wrong.</p>
</example>

<remark>
<p><strong>Factorisation.</strong> If $f(x, y) = g(x)h(y)$ and the region is a rectangle, the double integral is the product $\int_a^b g\,dx\cdot\int_c^d h\,dy$. This is why the joint density of independent variables, $f_X(x)f_Y(y)$, makes rectangle probabilities multiply. It fails on a non-rectangular region, because then the inner limits depend on the outer variable.</p>
</remark>

<example id="ex-1.10-factor" level="easy" title="factorisation, and where it fails" check="1/8" origin="Standard calculation">
<p>Integrate $f(x, y) = xy$ over (a) the square $[0, 1]^2$; (b) the triangle $0 \le y \le x \le 1$.</p>
<p><strong>Solution.</strong> (a) The region is a rectangle and $f$ is a function of $x$ times a function of $y$, so
$$\iint xy\,dA = \int_0^1 x\,dx\cdot\int_0^1 y\,dy = \frac12\cdot\frac12 = \frac14.$$</p>
<p>(b) In the triangle $y$ runs only up to $x$, so the inner integral depends on $x$ and the two cannot be separated:
$$\int_0^1\!\!\int_0^x xy\,dy\,dx = \int_0^1 x\cdot\frac{x^2}{2}\,dx = \frac18.$$
Multiplying $\int_0^1 x\,dx$ by $\int_0^1 y\,dy$ here would give $\frac14$, the answer for the whole square. Before factoring, check the region, not just the integrand.</p>
</example>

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

<example id="ex-1.10-limits" level="easy" title="the four steps, in both directions" check="4/3" origin="Standard calculation">
<p>Let $D$ be the region between the parabola $y = x^2$ and the line $y = 2x$. Evaluate $\iint_D x\,dA$ with vertical slices, then with horizontal slices.</p>
<p><strong>Solution.</strong> <em>Step 1, draw.</em> The curves meet where $x^2 = 2x$, at $x = 0$ and $x = 2$, that is at $(0, 0)$ and $(2, 4)$. Between them the line is on top: at $x = 1$ the line is at height 2 and the parabola at height 1.</p>
<p><em>Vertical slices.</em> Step 2: every vertical line enters through the parabola and leaves through the line. Step 3: $y$ runs from $x^2$ to $2x$. Step 4: the first slice is at $x = 0$, the last at $x = 2$. So
$$\int_0^2\!\!\int_{x^2}^{2x} x\,dy\,dx = \int_0^2 x(2x - x^2)\,dx = \frac{16}{3} - 4 = \frac43.$$</p>
<p><em>Horizontal slices.</em> Solve each boundary for $x$: the line is $x = \frac y2$, the parabola is $x = \sqrt y$. At height $y = 1$ these are $\frac12$ and 1, so a slice enters through the <em>line</em> (left) and leaves through the <em>parabola</em> (right). The lowest slice is at $y = 0$, the highest at $y = 4$:
$$\int_0^4\!\!\int_{y/2}^{\sqrt y} x\,dx\,dy = \int_0^4 \frac12\Big(y - \frac{y^2}{4}\Big)\,dy = \frac12\Big(8 - \frac{16}{3}\Big) = \frac43.$$</p>
<p>Both the inner and the outer limits changed. The outer limits went from $[0, 2]$ to $[0, 4]$, because they now describe heights, not horizontal positions.</p>
</example>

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

<example id="ex-1.10-sym" level="easy" title="most of the integrand disappears" check="13*pi/4" origin="Standard calculation">
<p>Evaluate $\iint_D (3 + 5x - 2xy^2 + x^2)\,dA$ over the unit disc $D$.</p>
<p><strong>Solution.</strong> Take the terms one at a time. The disc is symmetric about the $y$-axis, about the $x$-axis and about the line $y = x$.</p>
<ul>
<li>$3$: a constant times the area, $3\pi$.</li>
<li>$5x$: changing $x$ to $-x$ changes the sign, so the integral is 0.</li>
<li>$-2xy^2$: changing $x$ to $-x$ changes the sign again, so 0. (The factor $y^2$ does not matter. One odd variable is enough.)</li>
<li>$x^2$: even, so nothing cancels. But swapping $x$ and $y$ gives $\iint_D x^2\,dA = \iint_D y^2\,dA$, so each is half of $\iint_D (x^2 + y^2)\,dA$. With $r^2$ for $x^2 + y^2$ and $r\,dr\,d\theta$ for $dA$ (polar coordinates, next section), that is $\int_0^{2\pi}\!\int_0^1 r^2\cdot r\,dr\,d\theta = \frac\pi2$. So $\iint_D x^2\,dA = \frac\pi4$.</li>
</ul>
<p>The total is $3\pi + \frac\pi4 = \frac{13\pi}{4}$. The symmetry has to belong to the <em>region</em> as well as the integrand: over the right half of the disc, $\iint 5x\,dA$ is not 0.</p>
</example>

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

<example id="ex-1.10-circle" level="gate" title="a circle through the origin" check="32/9" origin="Standard calculation">
<p>Evaluate $\iint_D \sqrt{x^2 + y^2}\,dA$, where $D$ is the disc $x^2 + y^2 \le 2x$.</p>
<p><strong>Solution.</strong> <em>The region.</em> Completing the square, $(x - 1)^2 + y^2 \le 1$: centre $(1, 0)$, radius 1, passing through the origin.</p>
<p><em>The boundary in polar form.</em> Put $x^2 + y^2 = r^2$ and $x = r\cos\theta$: $r^2 = 2r\cos\theta$, so $r = 2\cos\theta$.</p>
<p><em>The limits.</em> The origin is on the circle. A ray from it at angle $\theta$ passes through the disc and leaves it at $r = 2\cos\theta$, so $r$ runs from 0 to $2\cos\theta$. The disc lies to the right of the $y$-axis, so $\theta$ runs from $-\frac\pi2$ to $\frac\pi2$, where $\cos\theta \ge 0$.</p>
<p><em>Integrate.</em> The integrand is $r$ and the area element brings a second $r$:
$$\int_{-\pi/2}^{\pi/2}\!\int_0^{2\cos\theta} r\cdot r\,dr\,d\theta = \int_{-\pi/2}^{\pi/2}\frac{8\cos^3\theta}{3}\,d\theta = \frac83\cdot\frac43 = \frac{32}{9},$$
using $\int_{-\pi/2}^{\pi/2}\cos^3\theta\,d\theta = \int_{-1}^1 (1 - u^2)\,du = \frac43$ with $u = \sin\theta$.</p>
<p>Taking $r$ from 0 to 2 for every $\theta$ would describe a half-disc of radius 2, not $D$. When the origin is not the centre, the $r$-limit depends on $\theta$.</p>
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

<example id="ex-1.10-para" level="easy" title="the parallelogram, carried through" check="8*ln(3)/3" origin="Standard calculation">
<p>Let $R$ be the parallelogram bounded by $x - y = 1$, $x - y = 3$, $x + 2y = 0$ and $x + 2y = 4$. Find its area and $\iint_R \frac{x + 2y}{x - y}\,dA$.</p>
<p><strong>Solution.</strong> <em>New variables.</em> Put $u = x - y$ and $v = x + 2y$. The four sides become $u = 1$, $u = 3$, $v = 0$, $v = 4$, so $R$ turns into the rectangle $1 \le u \le 3$, $0 \le v \le 4$.</p>
<p><em>The Jacobian.</em> $\frac{\partial(u, v)}{\partial(x, y)} = \det\begin{pmatrix}1 & -1\\ 1 & 2\end{pmatrix} = 2 + 1 = 3$, so $dx\,dy = \frac13\,du\,dv$.</p>
<p><em>Check it the long way once.</em> Solving for $x$ and $y$ gives $x = \frac{2u + v}{3}$, $y = \frac{v - u}{3}$, and $\frac{\partial(x, y)}{\partial(u, v)} = \frac23\cdot\frac13 - \frac13\cdot\big(-\frac13\big) = \frac13$. It is the reciprocal of 3, as promised.</p>
<p><em>Integrate.</em> The area is $\frac13\cdot 2\cdot 4 = \frac83$, and on a rectangle the integrand factors:
$$\iint_R \frac{x + 2y}{x - y}\,dA = \frac13\int_1^3\frac{du}{u}\int_0^4 v\,dv = \frac13\cdot\ln 3\cdot 8 = \frac{8\ln 3}{3} \approx 2.930.$$
In the original variables the region would need two pieces with vertical slices (split at $x = 2$) and three with horizontal ones.</p>
</example>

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

<example id="ex-1.10-sumshare" level="gate" title="finding the new support" check="1-2*exp(-1)" origin="Standard calculation">
<p>$X$ and $Y$ are independent, each with density $e^{-x}$ for $x > 0$. Find the joint density of (a) $U = X + Y$ and $V = \frac{X}{X + Y}$; (b) $U = X + Y$ and $W = X$. Then find $P(X + Y \le 1)$.</p>
<p><strong>Solution.</strong> The joint density of $(X, Y)$ is $e^{-(x + y)}$ on the quadrant $x > 0$, $y > 0$. In each part: invert, find the Jacobian, then translate <em>each condition on $x$ and $y$</em> into the new variables.</p>
<p>(a) <em>Invert.</em> $x = uv$ and $y = u - uv = u(1 - v)$. <em>Jacobian.</em> $\frac{\partial(x, y)}{\partial(u, v)} = \det\begin{pmatrix} v & u \\ 1 - v & -u\end{pmatrix} = -uv - u(1 - v) = -u$, with absolute value $u$. <em>Support.</em> $x > 0$ and $y > 0$ become $uv > 0$ and $u(1 - v) > 0$. Since $u = x + y > 0$, these say $0 < v < 1$. So
$$f_{U,V}(u, v) = u\,e^{-u}, \qquad u > 0,\ 0 < v < 1.$$
There are no $v$'s in the formula and the support is a rectangle, so $U$ and $V$ are independent, and $V$ is uniform on $(0, 1)$.</p>
<p>(b) <em>Invert.</em> $x = w$, $y = u - w$. <em>Jacobian.</em> $\det\begin{pmatrix} 0 & 1 \\ 1 & -1\end{pmatrix} = -1$, with absolute value 1. <em>Support.</em> $x > 0$ becomes $w > 0$ and $y > 0$ becomes $w < u$:
$$f_{U,W}(u, w) = e^{-u}, \qquad 0 < w < u.$$
There are no $w$'s in this formula either, but the support is a wedge, not a rectangle. So $U$ and $W$ are <em>not</em> independent: $W$ can never exceed $U$. Writing the density without its support would hide this.</p>
<p><em>The probability.</em> Integrating $w$ out of (b) from 0 to $u$, or $v$ out of (a), gives the same density $u\,e^{-u}$ for $U$. Hence
$$P(X + Y \le 1) = \int_0^1 ue^{-u}\,du = \big[-(u + 1)e^{-u}\big]_0^1 = 1 - 2e^{-1} \approx 0.264.$$</p>
</example>

<h2>Improper double integrals</h2>

<p>Densities on unbounded regions, and integrands that blow up at a point, give improper double integrals. For a <strong>non-negative</strong> integrand, the value is the limit over any increasing family of bounded regions that fills the domain (squares, discs, whatever is convenient), the order of integration does not matter, and the integral is either finite or $+\infty$. For integrands that change sign, first check that $\iint |f|\,dA < \infty$; otherwise different orders or different exhausting regions can give different answers. OpenStax states Fubini's theorem for improper integrals (Theorem 5.6) for non-negative functions only, for this reason.</p>

<example id="ex-1.10-infinite" level="easy" title="a non-negative integrand on an unbounded region" check="1/3" origin="Standard calculation">
<p>$X$ and $Y$ are independent with densities $e^{-x}$ ($x > 0$) and $2e^{-2y}$ ($y > 0$). Find $P(X < Y)$, in both orders.</p>
<p><strong>Solution.</strong> The joint density is $2e^{-x - 2y}$ on the first quadrant, and the region is the infinite wedge $0 < x < y$ above the line $y = x$. The integrand is positive, so either order is safe.</p>
<p><em>$y$ inside.</em> For fixed $x > 0$, $y$ runs from $x$ to $\infty$:
$$\int_0^\infty e^{-x}\Big(\int_x^\infty 2e^{-2y}\,dy\Big)dx = \int_0^\infty e^{-x}e^{-2x}\,dx = \frac13.$$</p>
<p><em>$x$ inside.</em> For fixed $y > 0$, $x$ runs from 0 to $y$:
$$\int_0^\infty 2e^{-2y}\Big(\int_0^y e^{-x}\,dx\Big)dy = \int_0^\infty 2e^{-2y}(1 - e^{-y})\,dy = 1 - \frac23 = \frac13.$$</p>
<p>The limits are read off the region exactly as before; an end at $\infty$ is an ordinary improper integral from <tref t="1.7"></tref>.</p>
</example>

<example id="ex-1.10-order" level="gate" title="when the order changes the answer" check="pi/4" origin="Standard calculation">
<p>Let $f(x, y) = \dfrac{x^2 - y^2}{(x^2 + y^2)^2}$ on the unit square. Compute $\int_0^1\!\int_0^1 f\,dy\,dx$ and $\int_0^1\!\int_0^1 f\,dx\,dy$.</p>
<p><strong>Solution.</strong> By the quotient rule $\frac{\partial}{\partial y}\Big(\frac{y}{x^2 + y^2}\Big) = \frac{x^2 - y^2}{(x^2 + y^2)^2}$. So for $x > 0$,
$$\int_0^1 f\,dy = \Big[\frac{y}{x^2 + y^2}\Big]_{y=0}^{y=1} = \frac{1}{1 + x^2}, \qquad \int_0^1\frac{dx}{1 + x^2} = \frac\pi4.$$
Swapping the names of $x$ and $y$ changes the sign of $f$, so the other order gives $-\frac\pi4$.</p>
<p><em>Why Fubini's theorem does not apply.</em> $f$ is unbounded near $(0, 0)$ and changes sign. Test $|f|$ in polar coordinates: $|f| = \frac{|\cos 2\theta|}{r^2}$, and with the area element $r\,dr\,d\theta$ the $r$-integral near 0 is $\int_0 \frac{dr}{r} = \infty$. So $\iint |f|\,dA = \infty$. This is the situation the warning above is about: the positive and the negative part are both infinite, and the order decides how they cancel.</p>
</example>

<thm id="thm-p-plane" title="powers of the distance in the plane">
<p>Let $\rho = \sqrt{x^2 + y^2}$. Then $\iint_{0 < \rho \le 1} \rho^{-p}\,dA < \infty$ if and only if $p < 2$, and $\iint_{\rho \ge 1}\rho^{-p}\,dA < \infty$ if and only if $p > 2$. In three dimensions, with $\rho = \sqrt{x^2 + y^2 + z^2}$, the borderline is $p = 3$.</p>
</thm>
<proof>
<p>In polar coordinates $\iint_{\varepsilon < \rho \le 1}\rho^{-p}\,dA = 2\pi\int_\varepsilon^1 r^{1-p}\,dr$, a single-variable p-integral with exponent $p - 1$, finite as $\varepsilon \to 0$ exactly when $p - 1 < 1$ (<tref t="1.7"></tref>). Similarly at infinity. In three dimensions the extra factor $\rho^2$ in $dV = \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$ moves the borderline to 3.</p>
</proof>

<p>The extra factor $r$ makes the plane more forgiving at the origin than the line: $\frac{1}{\sqrt{x^2 + y^2}}$ is integrable near $(0, 0)$, while $\frac{1}{|x|}$ is not integrable near 0.</p>

<example id="ex-1.10-pplane" level="gate" title="using the plane test" check="pi" origin="Standard calculation">
<p>For which $p$ does $\displaystyle\iint_{\mathbb{R}^2}\frac{dA}{(1 + x^2 + y^2)^p}$ converge? Find the value, and the constant $c$ for which $\dfrac{c}{(1 + x^2 + y^2)^2}$ is a joint density.</p>
<p><strong>Solution.</strong> <em>Trouble points.</em> The integrand is bounded near the origin, so only infinity matters. Far out, $1 + x^2 + y^2 \approx \rho^2$, so the integrand behaves like $\rho^{-2p}$. By the theorem this converges exactly when $2p > 2$, that is $p > 1$. (Comparing sizes is allowed here: in polar coordinates it is the comparison test of <tref t=1.7></tref> for the $r$-integral.)</p>
<p><em>Value.</em> For $p > 1$, with $w = 1 + r^2$,
$$\int_0^{2\pi}\!\!\int_0^\infty \frac{r\,dr\,d\theta}{(1 + r^2)^p} = 2\pi\cdot\frac12\int_1^\infty w^{-p}\,dw = \frac{\pi}{p - 1}.$$</p>
<p><em>The density.</em> With $p = 2$ the integral is $\pi$, so $c = \frac1\pi$.</p>
<p>Compare with one variable. $\int_{-\infty}^\infty \frac{dx}{1 + x^2} = \pi$ converges, but $\iint \frac{dA}{1 + x^2 + y^2}$, the case $p = 1$, diverges. There is more room far out in the plane than on the line, so the integrand has to decay faster.</p>
</example>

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

<example id="ex-1.10-cone" level="gate" title="a cone with a spherical top" check="5*pi/4" origin="Standard calculation">
<p>Find the volume of the solid above the cone $z = \sqrt{\frac{x^2 + y^2}{3}}$ and inside the sphere $x^2 + y^2 + (z - 1)^2 = 1$.</p>
<p><strong>Solution.</strong> <em>The surfaces in spherical form.</em> On the cone, $\rho\cos\varphi = \frac{\rho\sin\varphi}{\sqrt3}$, so $\tan\varphi = \sqrt3$ and $\varphi = \frac\pi3$; "above the cone" means closer to the $z$-axis, $0 \le \varphi \le \frac\pi3$. Expanding the sphere gives $x^2 + y^2 + z^2 = 2z$, that is $\rho^2 = 2\rho\cos\varphi$, so $\rho = 2\cos\varphi$.</p>
<p><em>The limits.</em> A ray from the origin leaves the solid at the sphere, so $\rho$ runs from 0 to $2\cos\varphi$, and $\theta$ goes all the way round:
$$\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^{\pi/3}\!\!\int_0^{2\cos\varphi}\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta = 2\pi\int_0^{\pi/3}\frac{8\cos^3\varphi}{3}\sin\varphi\,d\varphi \\ &= \frac{16\pi}{3}\Big[-\frac{\cos^4\varphi}{4}\Big]_0^{\pi/3} = \frac{16\pi}{3}\cdot\frac{15}{64} = \frac{5\pi}{4}. \end{aligned}$$</p>
<p><em>A quick sense check.</em> The whole ball has volume $\frac{4\pi}{3}$, a little more than $\frac{5\pi}{4}$. That is right: the cone is wide, so only a thin part of the ball, near the bottom, is cut away.</p>
</example>

<h2>Probability with double integrals</h2>

<ul>
<li>$P\big((X, Y) \in A\big) = \iint_A f(x, y)\,dA$: draw $A$ intersected with the support of $f$, then set up limits as above.</li>
<li>Independent $X, Y$: $f(x, y) = f_X(x)f_Y(y)$, and rectangle probabilities factor.</li>
<li>$(X, Y)$ uniform on a region $D$: $P\big((X, Y) \in A\big) = \frac{\text{area}(A \cap D)}{\text{area}(D)}$. Geometry often replaces integration, as in the classic "two random points" problems.</li>
<li>$E\,g(X, Y) = \iint g(x, y)f(x, y)\,dA$, and a constant that makes $f$ a density is found from $\iint f = 1$.</li>
<li>$P(X + Y \le t)$: the region below the line $x + y = t$.</li>
</ul>

<example id="ex-1.10-density" level="easy" title="constant, probability, mean" check="1/4" origin="Standard calculation">
<p>$(X, Y)$ has joint density $f(x, y) = cx$ for $0 < x < y < 1$, and 0 elsewhere. Find $c$, $P(X + Y \le 1)$ and $E(Y)$.</p>
<p><strong>Solution.</strong> <em>The support</em> is the triangle above the line $y = x$, with corners $(0, 0)$, $(0, 1)$, $(1, 1)$.</p>
<p><em>The constant.</em> $1 = \int_0^1\!\int_0^y cx\,dx\,dy = c\int_0^1\frac{y^2}{2}\,dy = \frac c6$, so $c = 6$.</p>
<p><em>The probability.</em> Intersect the support with $x + y \le 1$. For a given $x$, $y$ must be above $x$ and below $1 - x$, which is possible only for $x \le \frac12$:
$$P(X + Y \le 1) = \int_0^{1/2}\!\!\int_x^{1-x} 6x\,dy\,dx = \int_0^{1/2} 6x(1 - 2x)\,dx = \frac34 - \frac12 = \frac14.$$</p>
<p><em>The mean.</em> $E(Y) = \int_0^1\!\int_0^y y\cdot 6x\,dx\,dy = \int_0^1 3y^3\,dy = \frac34$.</p>
<p>The same three moves, support, intersection, limits, answer almost every question about a joint density.</p>
</example>

<example id="ex-1.10-areas" level="easy" title="uniform on a square: areas" check="(1+ln(2))/2" origin="Standard calculation">
<p>$(X, Y)$ is uniform on the unit square. Find $P(X + Y \le \frac12)$ and $P(XY \le \frac12)$.</p>
<p><strong>Solution.</strong> The square has area 1, so each probability is the area of the event.</p>
<p>The first event is a triangle with legs $\frac12$ and $\frac12$: area $\frac12\cdot\frac12\cdot\frac12 = \frac18$. No integral is needed.</p>
<p>The second has a curved boundary, $y = \frac{1}{2x}$. For $x \le \frac12$ that curve is at or above the top of the square, so the whole vertical slice counts; for $x > \frac12$ the slice stops at $\frac{1}{2x}$. The boundary changes at $x = \frac12$, so split there:
$$P\big(XY \le \tfrac12\big) = \frac12 + \int_{1/2}^1\frac{dx}{2x} = \frac12 + \frac{\ln 2}{2} \approx 0.847.$$</p>
</example>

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
