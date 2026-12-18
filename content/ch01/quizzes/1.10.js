/* Practice set 1.10: double and triple integrals, grouped by technique. */
(function () {
  var OS3 = 'https://openstax.org/books/calculus-volume-3/pages/';
  var S1 = OS3 + '5-1-double-integrals-over-rectangular-regions';
  var S2 = OS3 + '5-2-double-integrals-over-general-regions';
  var S3 = OS3 + '5-3-double-integrals-in-polar-coordinates';
  var S4 = OS3 + '5-4-triple-integrals';
  var S5 = OS3 + '5-5-triple-integrals-in-cylindrical-and-spherical-coordinates';
  var S7 = OS3 + '5-7-change-of-variables-in-multiple-integrals';
  var M7 = 'https://ocw.mit.edu/courses/18-02-multivariable-calculus-fall-2007/resources/lec_week7/';
  var M8 = 'https://ocw.mit.edu/courses/18-02-multivariable-calculus-fall-2007/resources/lec_week8/';
  var P21 = 'https://gate2027.iitm.ac.in/static/doc/download/2021/st_2021.pdf';
  var P22 = 'https://gate2027.iitm.ac.in/static/doc/download/2022/st_2022.pdf';
  var P24 = 'https://gate2027.iitm.ac.in/static/doc/download/2024/ST24S6.pdf';
  var P25 = 'https://gate2027.iitm.ac.in/static/doc/download/2025/ST2025.pdf';
  var P26 = 'https://gate2027.iitm.ac.in/static/doc/download/2026/QPs/ST.pdf';
  var MA23 = 'https://gate2027.iitm.ac.in/static/doc/download/2023/ma_2023.pdf';
  var MA25 = 'https://gate2027.iitm.ac.in/static/doc/download/2025/MA2025.pdf';
  var MA26 = 'https://gate2027.iitm.ac.in/static/doc/download/2026/QPs/MA.pdf';
  var J16 = 'https://jam2025.iitd.ac.in/jam2025/oldqp/MS2016.pdf';
  var J18 = 'https://jam2025.iitd.ac.in/jam2025/oldqp/MS2018.pdf';

  var G1 = 'Rectangles and Fubini';
  var G2 = 'General regions: setting up the limits';
  var G3 = 'Changing the order of integration';
  var G4 = 'Symmetry and areas';
  var G5 = 'Polar coordinates';
  var G6 = 'Change of variables and the Jacobian';
  var G7 = 'Improper double integrals';
  var G8 = 'Probability with double integrals';
  var G9 = 'Triple integrals';
  var G10 = 'Cylindrical and spherical coordinates';

  GST.addQuiz({
    id: 'topic:1.10',
    questions: [
      // ---------------------------------------------------------------- rectangles
      {
        id: '1.10-q1', type: 'nat', group: G1,
        origin: 'From OpenStax, Calculus Volume 3, §5.1, Exercise 13', originUrl: S1,
        stem: String.raw`<p>Evaluate $\displaystyle\int_{-1}^{1}\!\!\int_{-2}^{2}(2x + 3y + 5)\,dx\,dy$.</p>`,
        answer: { min: 39.9, max: 40.1 },
        solution: String.raw`<p>Over the rectangle $[-2, 2] \times [-1, 1]$, the terms $2x$ and $3y$ are odd in one variable over a symmetric interval, so they contribute 0 (<tref t="1.10"></tref>). What is left is $5 \times \text{area} = 5 \times 4 \times 2 = 40$.</p>`
      },
      {
        id: '1.10-q2', type: 'nat', group: G1,
        origin: 'From OpenStax, Calculus Volume 3, §5.1, Exercise 17', originUrl: S1,
        stem: String.raw`<p>Evaluate $\displaystyle\int_{\ln 2}^{\ln 3}\!\!\int_0^1 e^{x + y}\,dy\,dx$, to three decimal places.</p>`,
        answer: { min: 1.717, max: 1.720 },
        solution: String.raw`<p>$e^{x+y} = e^xe^y$ on a rectangle, so the integral factors (<tref t="1.10"></tref>): $\int_{\ln 2}^{\ln 3}e^x\,dx\cdot\int_0^1 e^y\,dy = (3 - 2)(e - 1) = e - 1 \approx 1.718$.</p>`
      },
      {
        id: '1.10-q3', type: 'nat', group: G1,
        origin: 'From OpenStax, Calculus Volume 3, §5.1, Exercise 29', originUrl: S1,
        stem: String.raw`<p>Evaluate $\displaystyle\int_0^1\!\!\int_1^2 xe^{x + 4y}\,dy\,dx$, to one decimal place.</p>`,
        answer: { min: 731.0, max: 732.2 },
        solution: String.raw`<p>Factor (<tref t="1.10"></tref>): $\int_0^1 xe^x\,dx\cdot\int_1^2 e^{4y}\,dy = 1 \cdot \frac{e^8 - e^4}{4} = \frac{e^4(e^4 - 1)}{4} \approx 731.6$, using $\int_0^1 xe^x\,dx = \big[(x - 1)e^x\big]_0^1 = 1$.</p>`
      },
      {
        id: '1.10-q4', type: 'nat', group: G1,
        origin: 'From MIT 18.02 (Fall 2007), Lecture 16, Example 1', originUrl: M7,
        stem: String.raw`<p>Evaluate $\displaystyle\int_0^1\!\!\int_0^1 (1 - x^2 - y^2)\,dy\,dx$, the signed volume between the surface $z = 1 - x^2 - y^2$ and the plane $z = 0$ over the square $0 \le x \le 1$, $0 \le y \le 1$ (parts above the plane count as positive, parts below as negative). Give three decimal places.</p>`,
        answer: { min: 0.332, max: 0.335 },
        solution: String.raw`<p>Inner: $\int_0^1 (1 - x^2 - y^2)\,dy = \frac23 - x^2$. Outer: $\int_0^1\big(\frac23 - x^2\big)\,dx = \frac13$ (<tref t="1.10"></tref>). The surface dips below $z = 0$ near the corner $(1, 1)$, so this is a signed volume.</p>`
      },
      {
        id: '1.10-q5', type: 'mcq', group: G1,
        origin: 'From OpenStax, Calculus Volume 3, §5.1, Exercise 21', originUrl: S1,
        stem: String.raw`<p>$\displaystyle\int_0^\pi\!\!\int_0^{\pi/2}\sin(2x)\cos(3y)\,dx\,dy$ equals</p>`,
        options: [
          { t: String.raw`$0$`, ok: true, why: String.raw`It factors, and $\int_0^\pi\cos 3y\,dy = \frac{\sin 3\pi}{3} = 0$.` },
          { t: String.raw`$\dfrac23$`, why: String.raw`$\int_0^{\pi/2}\sin 2x\,dx = 1$, but the $y$-factor is $\frac{\sin 3\pi}{3} = 0$, not $\frac23$.` },
          { t: String.raw`$1$`, why: String.raw`That is the $x$-factor alone.` },
          { t: String.raw`$-\dfrac23$`, why: String.raw`$\sin 3\pi = 0$, so the $y$-factor vanishes.` }
        ],
        solution: String.raw`<p>On a rectangle a product integrand factors (<tref t="1.10"></tref>): $\int_0^{\pi/2}\sin 2x\,dx = 1$ and $\int_0^\pi\cos 3y\,dy = 0$, so the integral is 0.</p>`
      },
      // ---------------------------------------------------------------- general regions
      {
        id: '1.10-q6', type: 'mcq', group: G2, workedLabel: true,
        origin: 'GATE ST 2024, Q.11', originUrl: P24,
        stem: String.raw`<p>Let $D$ be the region bounded by the line $y = x$ and the parabola $y = 4x - x^2$. Then $\iint_D x\,dx\,dy$ equals</p>`,
        options: [
          { t: String.raw`$\dfrac{27}{4}$`, ok: true, why: String.raw`$\int_0^3 x(3x - x^2)\,dx = 27 - \frac{81}{4} = \frac{27}{4}$.` },
          { t: String.raw`$\dfrac{29}{4}$`, why: String.raw`$\int_0^3 (3x^2 - x^3)\,dx = 27 - \frac{81}{4} = \frac{27}{4}$.` },
          { t: String.raw`$7$`, why: String.raw`$\int_0^3 (3x^2 - x^3)\,dx = \frac{27}{4}$.` },
          { t: String.raw`$6$`, why: String.raw`$\int_0^3 (3x^2 - x^3)\,dx = \frac{27}{4}$.` }
        ],
        solution: String.raw`<p>The curves meet where $x = 4x - x^2$: at $x = 0$ and $x = 3$, with the parabola on top (<tref t="1.10"></tref>; this is the first region in the slicing figure). Vertical slices:
$$\int_0^3\!\!\int_x^{4x - x^2} x\,dy\,dx = \int_0^3 x(3x - x^2)\,dx = 27 - \frac{81}{4} = \frac{27}{4}.$$
Horizontal slices would need a split at $y = 3$.</p>`
      },
      {
        id: '1.10-q7', type: 'nat', group: G2,
        origin: 'From OpenStax, Calculus Volume 3, §5.2, Exercise 79', originUrl: S2,
        stem: String.raw`<p>Evaluate $\iint_D (1 - x)\,dA$, where $D$ is the triangle with vertices $(0, 0)$, $(0, 2)$ and $(2, 2)$. Give three decimal places.</p>`,
        answer: { min: 0.665, max: 0.668 },
        solution: String.raw`<p>The triangle lies between the $y$-axis and the line $y = x$, below $y = 2$: for $0 \le x \le 2$, $y$ runs from $x$ to $2$ (<tref t="1.10"></tref>).
$$\int_0^2 (1 - x)(2 - x)\,dx = \int_0^2 (2 - 3x + x^2)\,dx = 4 - 6 + \frac83 = \frac23.$$</p>`
      },
      {
        id: '1.10-q8', type: 'nat', group: G2,
        origin: 'From OpenStax, Calculus Volume 3, §5.2, Exercise 81', originUrl: S2,
        stem: String.raw`<p>Evaluate $\displaystyle\int_0^1\!\!\int_{2\sqrt x}^{2\sqrt x + 1}(xy + 1)\,dy\,dx$.</p>`,
        answer: { min: 2.04, max: 2.06 },
        solution: String.raw`<p>Inner (<tref t="1.10"></tref>): $\big[\frac{xy^2}{2} + y\big]_{2\sqrt x}^{2\sqrt x + 1} = \frac x2\big(4\sqrt x + 1\big) + 1 = 2x^{3/2} + \frac x2 + 1$. Outer: $\int_0^1\big(2x^{3/2} + \frac x2 + 1\big)\,dx = \frac45 + \frac14 + 1 = \frac{41}{20} = 2.05$.</p>`
      },
      {
        id: '1.10-q9', type: 'nat', group: G2,
        origin: 'From OpenStax, Calculus Volume 3, §5.2, Exercise 89', originUrl: S2,
        stem: String.raw`<p>Let $D$ be the region bounded by $y = x^2$, $y = x + 2$ and $y = -x$. Evaluate $\iint_D x\,dA$, to three decimal places.</p>`,
        answer: { min: 2.332, max: 2.335 },
        solution: String.raw`<p>Find the corners first. The parabola meets $y = -x$ at $(-1, 1)$ (and at the origin) and $y = x + 2$ at $(2, 4)$; the two lines also meet at $(-1, 1)$. The region $y \ge x^2$, $y \ge -x$, $y \le x + 2$ has top edge $y = x + 2$ throughout, and bottom edge $y = -x$ for $-1 \le x \le 0$ and $y = x^2$ for $0 \le x \le 2$. With vertical slices (<tref t="1.10"></tref>):
$$\int_{-1}^0\!\!\int_{-x}^{x+2} x\,dy\,dx + \int_0^2\!\!\int_{x^2}^{x+2} x\,dy\,dx = \int_{-1}^0 x(2x + 2)\,dx + \int_0^2 x(x + 2 - x^2)\,dx = -\frac13 + \frac83 = \frac73.$$
OpenStax splits horizontally at $y = 1$ instead and gets the same $\frac73$.</p>`
      },
      {
        id: '1.10-q10', type: 'nat', group: G2,
        origin: 'From OpenStax, Calculus Volume 3, §5.2, Exercise 93', originUrl: S2,
        stem: String.raw`<p>Let $D$ be the region bounded by $y = 1$, $y = x$, $y = \ln x$ and the $x$-axis. Find the area of $D$, to three decimal places.</p>`,
        answer: { min: 1.216, max: 1.220 },
        solution: String.raw`<p>Horizontal slices run from $x = y$ to $x = e^y$ (<tref t="1.10"></tref>):
$$\int_0^1 (e^y - y)\,dy = e - 1 - \frac12 = e - \frac32 \approx 1.218.$$</p>`
      },
      {
        id: '1.10-q11', type: 'nat', group: G2,
        origin: 'From OpenStax, Calculus Volume 3, §5.2, Exercise 103', originUrl: S2,
        stem: String.raw`<p>Find the volume of the solid in the first octant under the plane $z = 3x + y$ and above the region between $y = x^7$ and $y = x$.</p>`,
        answer: { min: 0.79, max: 0.81 },
        solution: String.raw`<p>In the first quadrant the curves meet at $x = 0$ and $x = 1$, with $x \ge x^7$ in between (<tref t="1.10"></tref>):
$$\int_0^1\!\!\int_{x^7}^{x}(3x + y)\,dy\,dx = \int_0^1\Big(3x^2 + \frac{x^2}{2} - 3x^8 - \frac{x^{14}}{2}\Big)dx = 1 + \frac16 - \frac13 - \frac1{30} = \frac45.$$</p>`
      },
      // ---------------------------------------------------------------- order of integration
      {
        id: '1.10-q12', type: 'nat', group: G3, workedLabel: true,
        origin: 'IIT JAM MS 2018, Q.54', originUrl: J18,
        stem: String.raw`<p>The value of $\displaystyle\int_0^{\pi/2}\Big(\int_0^x e^{\sin y}\sin x\,dy\Big)dx$ equals __________</p>`,
        answer: { min: 1.70, max: 1.80 },
        solution: String.raw`<p>$\int e^{\sin y}\,dy$ has no formula, so reverse the order (<tref t="1.10"></tref>). The region is $0 \le y \le x \le \frac\pi2$; for fixed $y$, $x$ runs from $y$ to $\frac\pi2$:
$$\int_0^{\pi/2} e^{\sin y}\Big(\int_y^{\pi/2}\sin x\,dx\Big)dy = \int_0^{\pi/2}e^{\sin y}\cos y\,dy = \big[e^{\sin y}\big]_0^{\pi/2} = e - 1 \approx 1.718.$$</p>`
      },
      {
        id: '1.10-q13', type: 'nat', group: G3, workedLabel: true,
        origin: 'GATE ST 2025, Q.25', originUrl: P25,
        stem: String.raw`<p>Let $\displaystyle I = \pi^2\int_0^1\!\!\int_0^1 y^2\cos\pi(1 + xy)\,dx\,dy$. The value of $I$ is equal to __________ (answer in integer).</p>`,
        answer: { min: -1, max: -1 },
        solution: String.raw`<p>The inner integral is in $x$, and $y$ is a constant there; this is the easy order (<tref t="1.10"></tref>). For $y > 0$,
$$\int_0^1\cos(\pi + \pi xy)\,dx = \frac{\sin(\pi + \pi y) - \sin\pi}{\pi y} = -\frac{\sin\pi y}{\pi y}.$$
Then $I = \pi^2\int_0^1 y^2\cdot\big(-\frac{\sin\pi y}{\pi y}\big)\,dy = -\pi\int_0^1 y\sin\pi y\,dy = -\pi\cdot\frac1\pi = -1$, using $\int_0^1 y\sin\pi y\,dy = \big[-\frac{y\cos\pi y}{\pi} + \frac{\sin\pi y}{\pi^2}\big]_0^1 = \frac1\pi$. Integrating in $y$ first would be far harder.</p>`
      },
      {
        id: '1.10-q14', type: 'mcq', group: G3, workedLabel: true,
        origin: 'GATE MA 2026, Q.12', originUrl: MA26,
        stem: String.raw`<p>Let $I$ be the integral defined as follows:
$$I = \int_0^1\!\!\int_0^{\sqrt y}dx\,dy + \int_1^2\!\!\int_{\sqrt{y - 1}}^{1}dx\,dy.$$
If the order of the integration is changed, then which one of the following is the correct expression for $I$?</p>`,
        options: [
          { t: String.raw`$\displaystyle\int_0^{1/2}\!\!\int_{-x}^{x}dy\,dx + \int_{1/2}^1\!\!\int_{-x^2}^{-x^2+1}dy\,dx$`, why: String.raw`The region has $y \ge 0$, and these limits include negative $y$; this also has total area $\frac34$, not 1.` },
          { t: String.raw`$\displaystyle\int_0^1\!\!\int_{x^2}^{x^2+1}dy\,dx$`, ok: true, why: String.raw`The two pieces together are the band between $y = x^2$ and $y = x^2 + 1$ for $0 \le x \le 1$.` },
          { t: String.raw`$\displaystyle\int_0^{1/2}\!\!\int_{x^2}^{x^2+1}dy\,dx + \int_{1/2}^1\!\!\int_{\sqrt x}^{\sqrt{x + 1}}dy\,dx$`, why: String.raw`For $\frac12 \le x \le 1$ the region is still bounded by $y = x^2$ and $y = x^2 + 1$; there is no reason to switch curves at $x = \frac12$.` },
          { t: String.raw`$\displaystyle\int_0^1\!\!\int_{x^2}^{x^2-1}dy\,dx$`, why: String.raw`The upper limit is below the lower limit: this equals $-1$.` }
        ],
        solution: String.raw`<p>Draw the pieces (<tref t="1.10"></tref>; this is the last region in the slicing figure). The first is $0 \le x \le \sqrt y$, $0 \le y \le 1$: the region left of $x = \sqrt y$, above $y = x^2$, below $y = 1$. The second is $\sqrt{y - 1} \le x \le 1$, $1 \le y \le 2$: the region right of $x = \sqrt{y - 1}$, that is below $y = x^2 + 1$, and above $y = 1$. Together they form $\{0 \le x \le 1,\ x^2 \le y \le x^2 + 1\}$, so $I = \int_0^1\int_{x^2}^{x^2+1}dy\,dx = 1$.</p>`
      },
      {
        id: '1.10-q15', type: 'mcq', group: G3,
        origin: 'From OpenStax, Calculus Volume 3, §5.2, Exercise 97', originUrl: S2,
        stem: String.raw`<p>Which iterated integral equals $\displaystyle\int_0^1\!\!\int_{x-1}^{1-x}x\,dy\,dx$ with the order reversed?</p>`,
        options: [
          { t: String.raw`$\displaystyle\int_{-1}^0\!\!\int_0^{y+1}x\,dx\,dy + \int_0^1\!\!\int_0^{1-y}x\,dx\,dy$`, ok: true, why: String.raw`The region is the triangle with vertices $(0, -1)$, $(0, 1)$, $(1, 0)$; its right edge is $x = y + 1$ below the axis and $x = 1 - y$ above it.` },
          { t: String.raw`$\displaystyle\int_{-1}^1\!\!\int_0^{1-y}x\,dx\,dy$`, why: String.raw`For $y < 0$ the right edge is $x = 1 + y$, not $1 - y$; this region is too large.` },
          { t: String.raw`$\displaystyle\int_{x-1}^{1-x}\!\!\int_0^1 x\,dx\,dy$`, why: String.raw`Swapping the limits mechanically leaves $x$ in the outer limits, which must be constants.` },
          { t: String.raw`$\displaystyle\int_{-1}^1\!\!\int_0^{1-|y|}x\,dy\,dx$`, why: String.raw`The limits are right, but the differentials are in the wrong order: the inner variable must be $x$.` }
        ],
        solution: String.raw`<p>The limits $x - 1 \le y \le 1 - x$, $0 \le x \le 1$ describe a triangle with vertices $(0, -1)$, $(0, 1)$, $(1, 0)$ (<tref t="1.10"></tref>). With horizontal slices, $x$ runs from 0 to the right edge, which is $x = 1 + y$ for $y \le 0$ and $x = 1 - y$ for $y \ge 0$. Both forms give $\frac13$.</p>`
      },
      {
        id: '1.10-q16', type: 'nat', group: G3, workedLabel: true,
        origin: 'IIT JAM MS 2016, Q.51', originUrl: J16,
        stem: String.raw`<p>Let $m$ be a real number such that $m > 1$. If
$$\int_1^m\!\!\int_0^1\!\!\int_{\sqrt x}^1 e^{y^3}\,dy\,dx\,dz = e - 1,$$
then $m =$ __________</p>`,
        answer: { min: 3.9, max: 4.1 },
        solution: String.raw`<p>The $z$-integral just multiplies by $m - 1$. In the double integral, $\int e^{y^3}dy$ has no formula, so reverse the order (<tref t="1.10"></tref>): $\sqrt x \le y \le 1$, $0 \le x \le 1$ is $0 \le x \le y^2$, $0 \le y \le 1$:
$$\int_0^1\!\!\int_0^{y^2}e^{y^3}\,dx\,dy = \int_0^1 y^2e^{y^3}\,dy = \frac{e - 1}{3}.$$
So $(m - 1)\frac{e - 1}{3} = e - 1$, and $m = 4$.</p>`
      },
      // ---------------------------------------------------------------- symmetry and areas
      {
        id: '1.10-q17', type: 'nat', group: G4, workedLabel: true,
        origin: 'IIT JAM MS 2018, Q.43', originUrl: J18,
        stem: String.raw`<p>Let $S = \{(x, y) \in \mathbb{R}^2 : |x| + |y| \le 1\}$. Then the area of $S$ equals __________</p>`,
        answer: { min: 1.90, max: 2.10 },
        solution: String.raw`<p>$S$ is symmetric about both axes (<tref t="1.10"></tref>). In the first quadrant it is the triangle $x + y \le 1$, of area $\frac12$; four copies give $2$. (It is a square with diagonals of length 2, so its area is $\frac{2 \cdot 2}{2} = 2$.)</p>`
      },
      {
        id: '1.10-q18', type: 'mcq', group: G4, workedLabel: true,
        origin: 'GATE ST 2022, Q.40', originUrl: P22,
        stem: String.raw`<p>If the line $y = \alpha x$, $\alpha \ge \sqrt2$, divides the area of the region
$$R := \{(x, y) \in \mathbb{R}^2 \mid 0 \le x \le \sqrt y,\ 0 \le y \le 2\}$$
into two equal parts, then the value of $\alpha$ is equal to</p>`,
        options: [
          { t: String.raw`$\dfrac{3}{\sqrt2}$`, ok: true, why: String.raw`The part above the line has area $\frac2\alpha$; setting it equal to half of $\frac{4\sqrt2}{3}$ gives $\alpha = \frac{3}{\sqrt2}$.` },
          { t: String.raw`$2\sqrt2$`, why: String.raw`Then the part above the line has area $\frac{2}{2\sqrt2} = \frac{1}{\sqrt2} \approx 0.71$, less than half of $\frac{4\sqrt2}{3} \approx 1.89$.` },
          { t: String.raw`$\sqrt2$`, why: String.raw`The line $y = \sqrt2x$ meets the parabola $y = x^2$ at $(\sqrt2, 2)$, the corner of $R$; the part above it has area $\sqrt2 \approx 1.41$, more than half.` },
          { t: String.raw`$\dfrac{5}{2\sqrt2}$`, why: String.raw`The part above the line has area $\frac{2}{\alpha} = \frac{4\sqrt2}{5} \approx 1.13$, not $\frac{2\sqrt2}{3} \approx 0.94$.` }
        ],
        solution: String.raw`<p>$R$ is the region left of the parabola $x = \sqrt y$ (that is, above $y = x^2$) for $0 \le y \le 2$, with area $\int_0^2\sqrt y\,dy = \frac{4\sqrt2}{3}$ (<tref t="1.10"></tref>). For $\alpha \ge \sqrt2$ the line meets $y = 2$ at $x = \frac2\alpha \le \sqrt2$, and the part of $R$ above the line is the triangle $\{0 \le x \le \frac2\alpha,\ \alpha x \le y \le 2\}$, of area $\int_0^{2/\alpha}(2 - \alpha x)\,dx = \frac2\alpha$. Setting $\frac2\alpha = \frac{2\sqrt2}{3}$ gives $\alpha = \frac{3}{\sqrt2}$.</p>`
      },
      {
        id: '1.10-q19', type: 'nat', group: G4, workedLabel: true,
        origin: 'GATE MA 2026, Q.64', originUrl: MA26,
        stem: String.raw`<p>Let $D = \{(x, y) \in \mathbb{R}^2 : 0 \le x \le 2,\ 0 \le y \le 2\}$ and let $f(t)$ denote the smallest integer greater than or equal to $t$. Then the value of the integral $\iint_D f(x + y)\,dx\,dy$ is __________ (answer in integer).</p>`,
        answer: { min: 10, max: 10 },
        solution: String.raw`<p>$f(x + y) = \lceil x + y\rceil$ is constant on the strips between the lines $x + y = k$ (<tref t="1.10"></tref>). The strip areas in the square are $\frac12$ (for $0 < x + y \le 1$), $\frac32$ (for $1 < x + y \le 2$), $\frac32$ and $\frac12$, by symmetry about the line $x + y = 2$. So the integral is $1\cdot\frac12 + 2\cdot\frac32 + 3\cdot\frac32 + 4\cdot\frac12 = 10$. The lines themselves have area 0.</p>`
      },
      {
        id: '1.10-q20', type: 'mcq', group: G4,
        origin: 'From OpenStax, Calculus Volume 3, §5.2, Exercise 77', originUrl: S2,
        stem: String.raw`<p>Let $D = \{(x, y) : -1 \le y \le 1,\ y^2 - 1 \le x \le \sqrt{1 - y^2}\}$. Then $\iint_D xy\,dA$ equals</p>`,
        options: [
          { t: String.raw`$0$`, ok: true, why: String.raw`$D$ is symmetric about the $x$-axis and $xy$ is odd in $y$.` },
          { t: String.raw`$\dfrac{1}{4}$`, why: String.raw`The parts above and below the $x$-axis cancel exactly.` },
          { t: String.raw`$-\dfrac{1}{4}$`, why: String.raw`The parts above and below the $x$-axis cancel exactly.` },
          { t: String.raw`$\dfrac{\pi}{8}$`, why: String.raw`The parts above and below the $x$-axis cancel exactly.` }
        ],
        solution: String.raw`<p>The limits depend on $y$ only through $y^2$, so $(x, y) \in D \iff (x, -y) \in D$: $D$ is symmetric about the $x$-axis. The integrand changes sign when $y \mapsto -y$, so the integral is 0 (<tref t="1.10"></tref>).</p>`
      },
      // ---------------------------------------------------------------- polar
      {
        id: '1.10-q21', type: 'nat', group: G5, workedLabel: true,
        origin: 'GATE ST 2021, Q.11', originUrl: P21,
        stem: String.raw`<p>Let
$$I = 4\int_{1/\sqrt2}^1\!\!\int_{\sqrt{1 - x^2}}^{x}\frac{1}{\sqrt{x^2 + y^2}}\,dy\,dx.$$
Then the value of $e^{I + \pi}$ equals __________ (round off to 2 decimal places).</p>`,
        answer: { min: 33.50, max: 34.50 },
        solution: String.raw`<p>The region lies outside the unit circle ($y \ge \sqrt{1 - x^2}$), below the line $y = x$ and left of $x = 1$. In polar coordinates (<tref t="1.10"></tref>): $0 \le \theta \le \frac\pi4$, $1 \le r \le \sec\theta$, and $\frac{1}{r}\cdot r\,dr\,d\theta = dr\,d\theta$:
$$I = 4\int_0^{\pi/4}(\sec\theta - 1)\,d\theta = 4\ln(1 + \sqrt2) - \pi.$$
So $e^{I + \pi} = (1 + \sqrt2)^4 = 17 + 12\sqrt2 \approx 33.97$.</p>`
      },
      {
        id: '1.10-q22', type: 'nat', group: G5, workedLabel: true,
        origin: 'GATE MA 2023, Q.30', originUrl: MA23,
        stem: String.raw`<p>If for some $\alpha \in \mathbb{R}$,
$$\int_1^4\!\!\int_{-x}^{x}\frac{1}{x^2 + y^2}\,dy\,dx = \int_{-\pi/4}^{\pi/4}\!\!\int_{\sec\theta}^{\alpha\sec\theta}\frac1r\,dr\,d\theta,$$
then the value of $\alpha$ equals __________</p>`,
        answer: { min: 4, max: 4 },
        solution: String.raw`<p>The region $-x \le y \le x$ is the wedge $-\frac\pi4 \le \theta \le \frac\pi4$, and $1 \le x \le 4$ means $\sec\theta \le r \le 4\sec\theta$ since $x = r\cos\theta$ (<tref t="1.10"></tref>). The integrand $\frac{1}{r^2}$ times $r$ gives $\frac1r$. So $\alpha = 4$.</p>`
      },
      {
        id: '1.10-q23', type: 'nat', group: G5, workedLabel: true,
        origin: 'IIT JAM MS 2016, Q.53', originUrl: J16,
        stem: String.raw`<p>The value of the real number $m$ in the following equation
$$\int_0^1\!\!\int_x^{\sqrt{2 - x^2}}(x^2 + y^2)\,dy\,dx = \int_{m\pi}^{\pi/2}\!\!\int_0^{\sqrt2}r^3\,dr\,d\theta$$
is __________</p>`,
        answer: { min: 0.24, max: 0.26 },
        solution: String.raw`<p>The region lies above $y = x$ and inside the circle $x^2 + y^2 = 2$; since $x \ge 0$ it is the sector $\frac\pi4 \le \theta \le \frac\pi2$, $0 \le r \le \sqrt2$ (<tref t="1.10"></tref>). (The line and the circle meet at $(1, 1)$, which is why $x$ stops at 1.) So $m\pi = \frac\pi4$ and $m = 0.25$.</p>`
      },
      {
        id: '1.10-q24', type: 'nat', group: G5,
        origin: 'From OpenStax, Calculus Volume 3, §5.3, Exercise 149', originUrl: S3,
        stem: String.raw`<p>Evaluate $\displaystyle\int_0^2\!\!\int_{-\sqrt{4 - y^2}}^{\sqrt{4 - y^2}}(x^2 + y^2)^2\,dx\,dy$, to two decimal places.</p>`,
        answer: { min: 33.48, max: 33.54 },
        solution: String.raw`<p>The region is the upper half-disc of radius 2 (<tref t="1.10"></tref>): $\int_0^\pi\!\int_0^2 r^4\cdot r\,dr\,d\theta = \pi\cdot\frac{64}{6} = \frac{32\pi}{3} \approx 33.51$.</p>`
      },
      {
        id: '1.10-q25', type: 'nat', group: G5,
        origin: 'From OpenStax, Calculus Volume 3, §5.3, Exercise 151', originUrl: S3,
        stem: String.raw`<p>Evaluate $\displaystyle\int_0^4\!\!\int_{-\sqrt{16 - x^2}}^{\sqrt{16 - x^2}}\sin(x^2 + y^2)\,dy\,dx$, to three decimal places.</p>`,
        answer: { min: 3.073, max: 3.077 },
        solution: String.raw`<p>The region is the right half-disc of radius 4: $-\frac\pi2 \le \theta \le \frac\pi2$, $0 \le r \le 4$ (<tref t="1.10"></tref>).
$$\int_{-\pi/2}^{\pi/2}\!\!\int_0^4 \sin(r^2)\,r\,dr\,d\theta = \pi\cdot\frac{1 - \cos 16}{2} = \pi\sin^2 8 \approx 3.075.$$</p>`
      },
      {
        id: '1.10-q26', type: 'nat', group: G5,
        origin: 'From OpenStax, Calculus Volume 3, §5.3, Exercise 157', originUrl: S3,
        stem: String.raw`<p>Find the area of the region inside the disc $x^2 + y^2 \le 4$ and to the right of the line $x = 1$, to three decimal places.</p>`,
        answer: { min: 2.454, max: 2.459 },
        solution: String.raw`<p>The line $x = 1$ is $r = \sec\theta$ and meets the circle $r = 2$ where $\cos\theta = \frac12$, at $\theta = \pm\frac\pi3$ (<tref t="1.10"></tref>):
$$\int_{-\pi/3}^{\pi/3}\!\!\int_{\sec\theta}^2 r\,dr\,d\theta = \int_{-\pi/3}^{\pi/3}\Big(2 - \frac{\sec^2\theta}{2}\Big)d\theta = \frac{4\pi}{3} - \sqrt3 \approx 2.457.$$</p>`
      },
      {
        id: '1.10-q27', type: 'nat', group: G5,
        origin: 'From OpenStax, Calculus Volume 3, §5.3, Exercise 167', originUrl: S3,
        stem: String.raw`<p>Find the volume of the solid under the paraboloid $z = x^2 + y^2$, inside the cylinder $x^2 + y^2 = x$ and above the plane $z = 0$. Give four decimal places.</p>`,
        answer: { min: 0.2940, max: 0.2950 },
        solution: String.raw`<p>The circle $x^2 + y^2 = x$ is $r = \cos\theta$, $-\frac\pi2 \le \theta \le \frac\pi2$ (<tref t="1.10"></tref>):
$$\int_{-\pi/2}^{\pi/2}\!\!\int_0^{\cos\theta} r^2\cdot r\,dr\,d\theta = \frac14\int_{-\pi/2}^{\pi/2}\cos^4\theta\,d\theta = \frac14\cdot\frac{3\pi}{8} = \frac{3\pi}{32} \approx 0.2945.$$</p>`
      },
      {
        id: '1.10-q28', type: 'nat', group: G5,
        origin: 'From OpenStax, Calculus Volume 3, §5.3, Exercise 145', originUrl: S3,
        stem: String.raw`<p>Evaluate $\displaystyle\int_2^3\!\!\int_0^x\frac{x}{\sqrt{x^2 + y^2}}\,dy\,dx$, to three decimal places.</p>`,
        answer: { min: 2.201, max: 2.206 },
        solution: String.raw`<p>The region is the wedge $0 \le \theta \le \frac\pi4$ between the lines $x = 2$ and $x = 3$, that is $2\sec\theta \le r \le 3\sec\theta$ (<tref t="1.10"></tref>). The integrand is $\cos\theta$, so
$$\int_0^{\pi/4}\!\!\int_{2\sec\theta}^{3\sec\theta}\cos\theta\,r\,dr\,d\theta = \int_0^{\pi/4}\frac52\sec\theta\,d\theta = \frac52\ln(1 + \sqrt2) \approx 2.203.$$</p>`
      },
      {
        id: '1.10-q29', type: 'nat', group: G5,
        origin: 'From OpenStax, Calculus Volume 3, §5.3, Exercise 153', originUrl: S3,
        stem: String.raw`<p>Find the area of the region bounded by the polar axis and the upper half of the cardioid $r = 1 + \cos\theta$, to three decimal places.</p>`,
        answer: { min: 2.354, max: 2.358 },
        solution: String.raw`<p>The upper half is $0 \le \theta \le \pi$ (<tref t="1.10"></tref>):
$$\int_0^\pi\!\!\int_0^{1 + \cos\theta} r\,dr\,d\theta = \frac12\int_0^\pi (1 + 2\cos\theta + \cos^2\theta)\,d\theta = \frac12\Big(\pi + 0 + \frac\pi2\Big) = \frac{3\pi}{4} \approx 2.356.$$</p>`
      },
      // ---------------------------------------------------------------- change of variables
      {
        id: '1.10-q30', type: 'nat', group: G6,
        origin: 'From OpenStax, Calculus Volume 3, §5.7, Exercise 391', originUrl: S7,
        stem: String.raw`<p>Using the transformation $u = y - x$, $v = y$, evaluate $\iint_R (y^2 - xy)\,dA$, where $R$ is the parallelogram with vertices $(0, 0)$, $(1, 0)$, $(2, 1)$ and $(1, 1)$.</p>`,
        answer: { min: -0.26, max: -0.24 },
        solution: String.raw`<p>The sides are $y = 0$, $y = 1$, $x = y$ and $x = y + 1$, which become $v = 0$, $v = 1$, $u = 0$, $u = -1$. The integrand is $y(y - x) = uv$. From $x = v - u$, $y = v$, the Jacobian is $\det\begin{pmatrix}-1 & 1\\ 0 & 1\end{pmatrix} = -1$, so $dA = du\,dv$ (<tref t="1.10"></tref>):
$$\int_0^1\!\!\int_{-1}^0 uv\,du\,dv = \Big(-\frac12\Big)\Big(\frac12\Big) = -\frac14.$$</p>`
      },
      {
        id: '1.10-q31', type: 'nat', group: G6,
        origin: 'From OpenStax, Calculus Volume 3, §5.7, Exercise 393', originUrl: S7,
        stem: String.raw`<p>Using the transformation $u = y - x$, $v = x + y$, evaluate $\iint_R\sin(x - y)\,dA$, where $R$ is the square bounded by the lines $y = x$, $y = -x + 2$, $y = x + 2$ and $y = -x$. Give three decimal places.</p>`,
        answer: { min: -1.418, max: -1.414 },
        solution: String.raw`<p>The square becomes $0 \le u \le 2$, $0 \le v \le 2$, and $\frac{\partial(u, v)}{\partial(x, y)} = \det\begin{pmatrix}-1 & 1\\ 1 & 1\end{pmatrix} = -2$, so $dA = \frac12du\,dv$ (<tref t="1.10"></tref>). With $\sin(x - y) = -\sin u$:
$$\frac12\int_0^2\!\!\int_0^2(-\sin u)\,du\,dv = -(1 - \cos 2) = \cos 2 - 1 \approx -1.416.$$</p>`
      },
      {
        id: '1.10-q32', type: 'nat', group: G6,
        origin: 'From OpenStax, Calculus Volume 3, §5.7, Exercise 395', originUrl: S7,
        stem: String.raw`<p>Using the transformation $x = u$, $5y = v$, evaluate $\iint_R (x^2 + 25y^2)^2\,dA$, where $R$ is the region bounded by the ellipse $x^2 + 25y^2 = 1$. Give four decimal places.</p>`,
        answer: { min: 0.2090, max: 0.2099 },
        solution: String.raw`<p>The ellipse becomes the unit disc $u^2 + v^2 \le 1$ and $dA = \frac15du\,dv$ (<tref t="1.10"></tref>). Then polar coordinates:
$$\frac15\iint_{u^2 + v^2 \le 1}(u^2 + v^2)^2\,du\,dv = \frac15\cdot 2\pi\int_0^1 r^5\,dr = \frac{\pi}{15} \approx 0.2094.$$</p>`
      },
      {
        id: '1.10-q33', type: 'nat', group: G6,
        origin: 'From OpenStax, Calculus Volume 3, §5.7, Exercise 397', originUrl: S7,
        stem: String.raw`<p>Using the transformation $u = x + y$, $v = x - y$, evaluate $\iint_R (x^3 + 3x^2y + 3xy^2 + y^3)\,dA$, where $R$ is the trapezoid with vertices $(1, 0)$, $(2, 0)$, $(0, 2)$ and $(0, 1)$.</p>`,
        answer: { min: 6.19, max: 6.21 },
        solution: String.raw`<p>The integrand is $(x + y)^3 = u^3$. The trapezoid is bounded by $x + y = 1$, $x + y = 2$, $x = 0$, $y = 0$; since $x = \frac{u + v}{2}$ and $y = \frac{u - v}{2}$, it becomes $1 \le u \le 2$, $-u \le v \le u$. The Jacobian $\frac{\partial(u, v)}{\partial(x, y)} = -2$, so $dA = \frac12du\,dv$ (<tref t="1.10"></tref>):
$$\frac12\int_1^2\!\!\int_{-u}^{u}u^3\,dv\,du = \int_1^2 u^4\,du = \frac{31}{5} = 6.2.$$</p>`
      },
      {
        id: '1.10-q34', type: 'msq', group: G6,
        origin: 'Adapted from OpenStax, Calculus Volume 3, §5.7, Exercises 379, 381, 383 and 387', originUrl: S7,
        stem: String.raw`<p>Which of the following Jacobians are correct?</p>`,
        options: [
          { t: String.raw`$x = \dfrac{u^3}{2},\ y = \dfrac{v}{u^2}$: $\ \dfrac{\partial(x, y)}{\partial(u, v)} = \dfrac32$`, ok: true, why: String.raw`$\det\begin{pmatrix}\frac32u^2 & 0\\ -\frac{2v}{u^3} & \frac{1}{u^2}\end{pmatrix} = \frac32$.` },
          { t: String.raw`$x = ue^v,\ y = e^{-v}$: $\ \dfrac{\partial(x, y)}{\partial(u, v)} = 1$`, why: String.raw`$\det\begin{pmatrix}e^v & ue^v\\ 0 & -e^{-v}\end{pmatrix} = -1$. The <em>absolute value</em> is 1, but the Jacobian is $-1$.` },
          { t: String.raw`$x = v\sin(u^2),\ y = v\cos(u^2)$: $\ \dfrac{\partial(x, y)}{\partial(u, v)} = -2uv$`, why: String.raw`$\det\begin{pmatrix}2uv\cos u^2 & \sin u^2\\ -2uv\sin u^2 & \cos u^2\end{pmatrix} = 2uv(\cos^2 + \sin^2) = 2uv$.` },
          { t: String.raw`$x = u - v,\ y = u + v,\ z = u + v + w$: $\ \dfrac{\partial(x, y, z)}{\partial(u, v, w)} = 2$`, ok: true, why: String.raw`The matrix is lower block-triangular in $w$: $\det\begin{pmatrix}1 & -1\\ 1 & 1\end{pmatrix}\cdot 1 = 2$.` }
        ],
        solution: String.raw`<p>Write the matrix of partial derivatives with rows $(x_u, x_v)$ and $(y_u, y_v)$ and take its determinant (<tref t="1.10"></tref>). OpenStax's answers are $\frac32$, $-1$, $2uv$ and $2$. In an integral only $|J|$ appears, but a question about $J$ itself expects the sign.</p>`
      },
      {
        id: '1.10-q35', type: 'mcq', group: G6,
        origin: 'Adapted from MIT 18.02 (Fall 2007), Lecture 18, Example 2', originUrl: M8,
        stem: String.raw`<p>To evaluate $\iint_D f(x, y)\,dx\,dy$ you substitute $u = 3x - 2y$, $v = x + y$. Which relation between the area elements is correct?</p>`,
        options: [
          { t: String.raw`$dx\,dy = \tfrac15\,du\,dv$`, ok: true, why: String.raw`$\frac{\partial(u, v)}{\partial(x, y)} = 3\cdot 1 - (-2)\cdot 1 = 5$, so $du\,dv = 5\,dx\,dy$.` },
          { t: String.raw`$dx\,dy = 5\,du\,dv$`, why: String.raw`This uses the Jacobian upside down: 5 is $\partial(u, v)/\partial(x, y)$, the factor that converts $dx\,dy$ into $du\,dv$.` },
          { t: String.raw`$dx\,dy = du\,dv$`, why: String.raw`Only a map with determinant $\pm1$ preserves area; this one multiplies areas by 5.` },
          { t: String.raw`$dx\,dy = \tfrac11\,du\,dv$ because $3 - 2 = 1$`, why: String.raw`The determinant is $3\cdot1 - (-2)\cdot1 = 5$; adding the entries of a row means nothing.` }
        ],
        solution: String.raw`<p>The map $(x, y) \mapsto (u, v)$ has matrix $\begin{pmatrix}3 & -2\\ 1 & 1\end{pmatrix}$, with determinant 5: a unit square in the $xy$-plane becomes a parallelogram of area 5 in the $uv$-plane. So $du\,dv = 5\,dx\,dy$ and $dx\,dy = \frac15du\,dv$ (<tref t="1.10"></tref>).</p>`
      },
      {
        id: '1.10-q36', type: 'nat', group: G6,
        origin: 'From OpenStax, Calculus Volume 3, §5.7, Exercise 413', originUrl: S7,
        stem: String.raw`<p>A football has the shape of the spheroid $\dfrac{x^2 + y^2}{a^2} + \dfrac{z^2}{c^2} = 1$. Its length from tip to tip is 11 inches and its circumference at the centre is 22 inches. Find its volume in cubic inches, to two decimal places.</p>`,
        answer: { min: 282.3, max: 282.6 },
        solution: String.raw`<p>Tip to tip is $2c = 11$, so $c = 5.5$; the central circumference is $2\pi a = 22$, so $a = \frac{11}{\pi}$. The map $x = au$, $y = av$, $z = cw$ sends the unit ball to the spheroid with Jacobian $a^2c$ (<tref t="1.10"></tref>), so the volume is $\frac43\pi a^2c = \frac43\pi\cdot\frac{121}{\pi^2}\cdot 5.5 = \frac{2662}{3\pi} \approx 282.45$.</p>`
      },
      // ---------------------------------------------------------------- improper
      {
        id: '1.10-q37', type: 'nat', group: G7, workedLabel: true,
        origin: 'GATE ST 2026, Q.61', originUrl: P26,
        stem: String.raw`<p>Let $D = \{(x, y) \in \mathbb{R}^2 : 0 < x^2 + y^2 \le 1\}$. For $\alpha \ge 0$, consider the integral
$$I_\alpha = \iint_D\frac{1}{(x^2 + y^2)^\alpha}\,dx\,dy.$$
Let $N_0 = \sup\{\alpha \ge 0 : I_\alpha < \infty\}$. Then the value of $N_0$ equals __________ (answer in integer).</p>`,
        answer: { min: 1, max: 1 },
        solution: String.raw`<p>In polar coordinates (<tref t="1.10"></tref>) $I_\alpha = 2\pi\int_0^1 r^{-2\alpha}\cdot r\,dr = 2\pi\int_0^1 r^{1 - 2\alpha}\,dr$, finite exactly when $1 - 2\alpha > -1$, that is $\alpha < 1$. So $N_0 = 1$. (In the plane, $\rho^{-p}$ is integrable near the origin iff $p < 2$; here $p = 2\alpha$.)</p>`
      },
      {
        id: '1.10-q38', type: 'nat', group: G7,
        origin: 'From OpenStax, Calculus Volume 3, §5.2, Example 5.21', originUrl: S2,
        stem: String.raw`<p>Evaluate $\iint_R xye^{-x^2 - y^2}\,dA$, where $R$ is the first quadrant of the plane.</p>`,
        answer: { min: 0.249, max: 0.251 },
        solution: String.raw`<p>The integrand is non-negative on $R$, so any order works, and it factors (<tref t="1.10"></tref>): $\Big(\int_0^\infty xe^{-x^2}\,dx\Big)^2 = \big(\tfrac12\big)^2 = \frac14$.</p>`
      },
      // ---------------------------------------------------------------- probability
      {
        id: '1.10-q39', type: 'nat', group: G8, workedLabel: true,
        origin: 'IIT JAM MS 2016, Q.56', originUrl: J16,
        stem: String.raw`<p>Let $X$ and $Y$ be continuous random variables with the joint probability density function
$$f(x, y) = \begin{cases}\dfrac{cx^2}{y^3}, & 0 < x < 1,\ y > 1,\\ 0, & \text{otherwise},\end{cases}$$
where $c$ is a suitable constant. Then $E(X) =$ __________</p>`,
        answer: { min: 0.74, max: 0.76 },
        solution: String.raw`<p>The support is a (half-infinite) rectangle and $f$ is a product, so everything factors (<tref t="1.10"></tref>). $\int_0^1 x^2\,dx\int_1^\infty y^{-3}\,dy = \frac13\cdot\frac12$, so $c = 6$ and $X$ has density $3x^2$ on $(0, 1)$. Then $E(X) = \int_0^1 3x^3\,dx = \frac34$.</p>`
      },
      {
        id: '1.10-q40', type: 'nat', group: G8, workedLabel: true,
        origin: 'IIT JAM MS 2016, Q.57', originUrl: J16,
        stem: String.raw`<p>Two points are chosen at random on a line segment of length 9 cm. The probability that the distance between these two points is less than 3 cm is __________</p>`,
        answer: { min: 0.5, max: 0.6 },
        solution: String.raw`<p>The pair $(U, V)$ is uniform on the square $[0, 9]^2$, so probability is area divided by 81 (<tref t="1.10"></tref>). The event $|U - V| \ge 3$ is two corner triangles with legs 6, of total area $2\cdot\frac{36}{2} = 36$. So $P(|U - V| < 3) = 1 - \frac{36}{81} = \frac59 \approx 0.556$.</p>`
      },
      {
        id: '1.10-q41', type: 'nat', group: G8, workedLabel: true,
        origin: 'IIT JAM MS 2016, Q.43', originUrl: J16,
        stem: String.raw`<p>Let $X$ and $Y$ be continuous random variables with the joint probability density function
$$f(x, y) = \begin{cases} e^{x + y}, & -\infty < x, y < 0,\\ 0, & \text{otherwise}.\end{cases}$$
Then $P(X < Y) =$ __________</p>`,
        answer: { min: 0.49, max: 0.51 },
        solution: String.raw`<p>$f(x, y) = f(y, x)$ and the support is symmetric about the line $y = x$, so $P(X < Y) = P(Y < X)$, and $P(X = Y) = 0$ (<tref t="1.10"></tref>). Hence $P(X < Y) = \frac12$. Directly: $\int_{-\infty}^0 e^y\int_{-\infty}^y e^x\,dx\,dy = \int_{-\infty}^0 e^{2y}\,dy = \frac12$.</p>`
      },
      {
        id: '1.10-q42', type: 'nat', group: G8, workedLabel: true,
        origin: 'IIT JAM MS 2016, Q.44', originUrl: J16,
        stem: String.raw`<p>Let $X$ and $Y$ be continuous random variables with the joint probability density function
$$f(x, y) = \frac{1}{2\pi}e^{-(x^2 + y^2)/2}, \qquad (x, y) \in \mathbb{R}^2.$$
Then $P(X > 0, Y < 0) =$ __________</p>`,
        answer: { min: 0.24, max: 0.26 },
        solution: String.raw`<p>The density depends only on $r$, so in polar coordinates $\Theta$ is uniform on $[0, 2\pi)$ (<tref t="1.10"></tref>). The event is the fourth quadrant, a quarter of the angles: $P = \frac14$. (Or: $X$ and $Y$ are independent $N(0, 1)$, so $P = \frac12\cdot\frac12$.)</p>`
      },
      {
        id: '1.10-q43', type: 'nat', group: G8,
        origin: 'From OpenStax, Calculus Volume 3, §5.2, Exercise 119', originUrl: S2,
        stem: String.raw`<p>At a drive-thru restaurant, the time $X$ to place an order and the time $Y$ to pay for and pick up the meal are independent, with densities $\frac13e^{-x/3}$ ($x \ge 0$) and $\frac15e^{-y/5}$ ($y \ge 0$), in minutes. Find $P(X + Y \le 6)$, to two decimal places.</p>`,
        answer: { min: 0.44, max: 0.46 },
        solution: String.raw`<p>Integrate the joint density over the triangle $x, y \ge 0$, $x + y \le 6$ (<tref t="1.10"></tref>):
$$\int_0^6\frac13e^{-x/3}\big(1 - e^{-(6 - x)/5}\big)\,dx = 1 - \frac{5e^{-6/5} - 3e^{-2}}{2} = 1 - \frac52e^{-6/5} + \frac32e^{-2} \approx 0.450.$$
OpenStax prints the closed form as $1 + \frac{3}{2e^2} - \frac{5}{e^{6/5}}$, which drops the factor $\frac12$ on the last term (as printed it is negative); its value 0.45 is right.</p>`
      },
      // ---------------------------------------------------------------- triple
      {
        id: '1.10-q44', type: 'nat', group: G9,
        origin: 'From OpenStax, Calculus Volume 3, §5.4, Exercise 181', originUrl: S4,
        stem: String.raw`<p>Evaluate $\iiint_B (2x + 3y^2 + 4z^3)\,dV$, where $B = [0, 1] \times [0, 2] \times [0, 3]$.</p>`,
        answer: { min: 191.9, max: 192.1 },
        solution: String.raw`<p>Integrate each term over the box, multiplying by the lengths of the other two sides (<tref t="1.10"></tref>): $2x \to 1 \cdot 6 = 6$; $3y^2 \to 8 \cdot 3 = 24$; $4z^3 \to 81 \cdot 2 = 162$. Total $192$.</p>`
      },
      {
        id: '1.10-q45', type: 'mcq', group: G9,
        origin: 'From OpenStax, Calculus Volume 3, §5.4, Exercise 183', originUrl: S4,
        stem: String.raw`<p>$\iiint_B (x\cos y + z)\,dV$, where $B = \{0 \le x \le 1,\ 0 \le y \le \pi,\ -1 \le z \le 1\}$, equals</p>`,
        options: [
          { t: String.raw`$0$`, ok: true, why: String.raw`$\int_0^\pi\cos y\,dy = 0$ kills the first term and $\int_{-1}^1 z\,dz = 0$ kills the second.` },
          { t: String.raw`$\pi$`, why: String.raw`Both terms vanish; see (A).` },
          { t: String.raw`$1$`, why: String.raw`Both terms vanish; see (A).` },
          { t: String.raw`$2\pi$`, why: String.raw`Both terms vanish; see (A).` }
        ],
        solution: String.raw`<p>On a box each term factors (<tref t="1.10"></tref>): $\int x\,dx\int_0^\pi\cos y\,dy\int dz = 0$, and $\int_{-1}^1 z\,dz = 0$ by symmetry.</p>`
      },
      {
        id: '1.10-q46', type: 'nat', group: G9,
        origin: 'From OpenStax, Calculus Volume 3, §5.4, Exercise 195', originUrl: S4,
        stem: String.raw`<p>Evaluate $\iiint_E (x + 2yz)\,dV$, where $E = \{0 \le x \le 1,\ 0 \le y \le x,\ 0 \le z \le 5 - x - y\}$. Give three decimal places.</p>`,
        answer: { min: 3.656, max: 3.661 },
        solution: String.raw`<p>Work from the inside out (<tref t="1.10"></tref>). $\int_0^{5-x-y}(x + 2yz)\,dz = x(5 - x - y) + y(5 - x - y)^2$. Then integrate over $0 \le y \le x$ and $0 \le x \le 1$; the result is $\frac{439}{120} \approx 3.658$.</p>`
      },
      {
        id: '1.10-q47', type: 'mcq', group: G9, workedLabel: true,
        origin: 'IIT JAM MS 2016, Q.4', originUrl: J16,
        stem: String.raw`<p>Consider the region $S$ enclosed by the surface $z = y^2$ and the planes $z = 1$, $x = 0$, $x = 1$, $y = -1$ and $y = 1$. The volume of $S$ is</p>`,
        options: [
          { t: String.raw`$\dfrac13$`, why: String.raw`$\frac13$ would be $\int_0^1 y^2\,dy$ alone; the solid lies <em>above</em> the surface, with height $1 - y^2$, over $-1 \le y \le 1$.` },
          { t: String.raw`$\dfrac23$`, why: String.raw`This is the volume <em>under</em> $z = y^2$, between $z = 0$ and the surface; the planes enclose the part between $z = y^2$ and $z = 1$.` },
          { t: String.raw`$1$`, why: String.raw`$\int_{-1}^1 (1 - y^2)\,dy = \frac43$.` },
          { t: String.raw`$\dfrac43$`, ok: true, why: String.raw`$\int_0^1\!\int_{-1}^1 (1 - y^2)\,dy\,dx = \frac43$.` }
        ],
        solution: String.raw`<p>The parabolic cylinder $z = y^2$ and the plane $z = 1$ meet at $y = \pm1$, so $S$ lies between $z = y^2$ (below) and $z = 1$ (above) over the square $0 \le x \le 1$, $-1 \le y \le 1$ (<tref t="1.10"></tref>):
$$\int_0^1\!\!\int_{-1}^1\!\!\int_{y^2}^1 dz\,dy\,dx = \int_{-1}^1(1 - y^2)\,dy = \frac43.$$</p>`
      },
      {
        id: '1.10-q48', type: 'nat', group: G9,
        origin: 'From OpenStax, Calculus Volume 3, §5.4, Exercise 235', originUrl: S4,
        stem: String.raw`<p>The temperature in degrees Celsius at a point $(x, y, z)$ of the solid $E$ bounded by the coordinate planes and $x + y + z = 5$ is $T(x, y, z) = xz + 5z + 10$. Find the average temperature over the solid.</p>`,
        answer: { min: 17.4, max: 17.6 },
        solution: String.raw`<p>$E$ is a tetrahedron of volume $\frac{5^3}{6}$ (<tref t="1.10"></tref>). For the tetrahedron $x, y, z \ge 0$, $x + y + z \le a$, the averages are $\bar z = \frac a4$ and $\overline{xz} = \frac{a^2}{20}$ (both by direct integration, or from the Dirichlet distribution). With $a = 5$: average $T = \frac{25}{20} + 5\cdot\frac54 + 10 = \frac54 + \frac{25}{4} + 10 = \frac{35}{2}$.</p>`
      },
      {
        id: '1.10-q49', type: 'nat', group: G9, workedLabel: true,
        origin: 'GATE MA 2025, Q.30', originUrl: MA25,
        stem: String.raw`<p>The volume of the region bounded by the cylinders $x^2 + y^2 = 4$ and $x^2 + z^2 = 4$ is __________ (rounded off to TWO decimal places).</p>`,
        answer: { min: 42.50, max: 42.70 },
        solution: String.raw`<p>Slice perpendicular to the $x$-axis (<tref t="1.10"></tref>): at a given $x$, $|y| \le \sqrt{4 - x^2}$ and $|z| \le \sqrt{4 - x^2}$, a square of area $4(4 - x^2)$. So
$$V = \int_{-2}^2 4(4 - x^2)\,dx = 4\Big(16 - \frac{16}{3}\Big) = \frac{128}{3} \approx 42.67.$$</p>`
      },
      {
        id: '1.10-q50', type: 'nat', group: G9,
        origin: 'From OpenStax, Calculus Volume 3, §5.2, Exercise 115(c)', originUrl: S2,
        stem: String.raw`<p>In the first octant, find the volume of the solid that lies inside the cylinder $x^2 + y^2 = 4$, above the plane $x + y + z = 2$ and below the plane $z = 2$. Give three decimal places.</p>`,
        answer: { min: 4.947, max: 4.952 },
        solution: String.raw`<p>Over the quarter disc $D$ of radius 2, the solid runs from $z = \max(2 - x - y, 0)$ up to $z = 2$ (<tref t="1.10"></tref>). Its volume is the cylinder part, $2\cdot\pi = 2\pi$, minus the volume under the plane, which is the tetrahedron $x + y + z \le 2$ of volume $\frac{2^3}{6} = \frac43$ (its base triangle lies inside $D$). So $V = 2\pi - \frac43 = \frac{6\pi - 4}{3} \approx 4.950$.</p>`
      },
      // ---------------------------------------------------------------- cylindrical and spherical
      {
        id: '1.10-q51', type: 'nat', group: G10,
        origin: 'From OpenStax, Calculus Volume 3, §5.5, Exercise 259', originUrl: S5,
        stem: String.raw`<p>Find the volume of the solid bounded by the cone $z = \sqrt{x^2 + y^2}$ and the plane $z = 1$, to three decimal places.</p>`,
        answer: { min: 1.046, max: 1.049 },
        solution: String.raw`<p>In cylindrical coordinates the solid is $r \le z \le 1$ over the disc $r \le 1$ (<tref t="1.10"></tref>): $\int_0^{2\pi}\!\int_0^1 (1 - r)\,r\,dr\,d\theta = 2\pi\big(\frac12 - \frac13\big) = \frac\pi3 \approx 1.047$, the volume of a cone with radius 1 and height 1.</p>`
      },
      {
        id: '1.10-q52', type: 'nat', group: G10,
        origin: 'Adapted from OpenStax, Calculus Volume 3, §5.5, Exercise 261', originUrl: S5,
        stem: String.raw`<p>Find the volume of the solid enclosed by the paraboloids $z = x^2 + y^2$ and $z = 1 - x^2 - y^2$, to three decimal places.</p>`,
        answer: { min: 0.784, max: 0.787 },
        solution: String.raw`<p>The paraboloids meet where $r^2 = 1 - r^2$, that is on the circle $r = \frac{1}{\sqrt2}$, at height $z = \frac12$. Inside that circle $1 - r^2 \ge r^2$, so in cylindrical coordinates (<tref t="1.10"></tref>)
$$V = \int_0^{2\pi}\!\!\int_0^{1/\sqrt2}(1 - 2r^2)\,r\,dr\,d\theta = 2\pi\Big(\frac14 - \frac18\Big) = \frac\pi4 \approx 0.785.$$
OpenStax words the region as "inside the cylinder $x^2 + y^2 = 1$ and between the paraboloids", with answer $\frac\pi4$. Read literally, that wording also takes in the ring $\frac{1}{\sqrt2} \le r \le 1$, where the surfaces have crossed over, and adds another $\frac\pi4$. Find where the bounding surfaces meet before you write the $r$-limits.</p>`
      },
      {
        id: '1.10-q53', type: 'nat', group: G10,
        origin: 'From OpenStax, Calculus Volume 3, §5.5, Exercise 271', originUrl: S5,
        stem: String.raw`<p>Evaluate $\iiint_B\sqrt{x^2 + y^2}\,dV$, where $B$ is bounded above by the half-sphere $x^2 + y^2 + z^2 = 9$, $z \ge 0$, and below by the cone $z^2 = x^2 + y^2$. Give two decimal places.</p>`,
        answer: { min: 18.14, max: 18.18 },
        solution: String.raw`<p>In spherical coordinates the solid is $0 \le \rho \le 3$, $0 \le \varphi \le \frac\pi4$, and $\sqrt{x^2 + y^2} = \rho\sin\varphi$ (<tref t="1.10"></tref>):
$$\int_0^{2\pi}\!\!\int_0^{\pi/4}\!\!\int_0^3 \rho\sin\varphi\cdot\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta = 2\pi\cdot\frac{81}{4}\cdot\int_0^{\pi/4}\sin^2\varphi\,d\varphi = 2\pi\cdot\frac{81}{4}\cdot\frac{\pi - 2}{8} = \frac{81\pi(\pi - 2)}{16} \approx 18.16.$$</p>`
      },
      {
        id: '1.10-q54', type: 'nat', group: G10,
        origin: 'From OpenStax, Calculus Volume 3, §5.5, Exercise 281', originUrl: S5,
        stem: String.raw`<p>Find the volume of $E = \{(x, y, z) : x^2 + y^2 + z^2 - 2z \le 0,\ \sqrt{x^2 + y^2} \le z\}$, to three decimal places.</p>`,
        answer: { min: 3.140, max: 3.143 },
        solution: String.raw`<p>The sphere $x^2 + y^2 + (z - 1)^2 = 1$ is $\rho = 2\cos\varphi$, and the cone is $\varphi = \frac\pi4$ (<tref t="1.10"></tref>):
$$\int_0^{2\pi}\!\!\int_0^{\pi/4}\!\!\int_0^{2\cos\varphi}\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta = 2\pi\int_0^{\pi/4}\frac83\cos^3\varphi\sin\varphi\,d\varphi = \frac{16\pi}{3}\cdot\frac14\Big(1 - \frac14\Big) = \pi.$$</p>`
      },
      {
        id: '1.10-q55', type: 'nat', group: G10,
        origin: 'From OpenStax, Calculus Volume 3, §5.5, Exercise 283', originUrl: S5,
        stem: String.raw`<p>Use spherical coordinates to find the volume of the part of the ball $\rho \le 3$ that lies between the cones $\varphi = \frac\pi4$ and $\varphi = \frac\pi3$. Give two decimal places.</p>`,
        answer: { min: 11.69, max: 11.73 },
        solution: String.raw`<p>The limits are constants, so the integral factors (<tref t="1.10"></tref>): $\int_0^{2\pi}d\theta\int_{\pi/4}^{\pi/3}\sin\varphi\,d\varphi\int_0^3\rho^2\,d\rho = 2\pi\Big(\frac{\sqrt2}{2} - \frac12\Big)\cdot 9 = 9\pi(\sqrt2 - 1) \approx 11.71$.</p>`
      },
      {
        id: '1.10-q56', type: 'nat', group: G10,
        origin: 'From OpenStax, Calculus Volume 3, §5.3, Exercise 165', originUrl: S3,
        stem: String.raw`<p>A cylindrical hole of diameter 6 cm is bored through a sphere of radius 5 cm, with the axis of the cylinder through the centre of the sphere. Find the volume of the remaining ring, in cm³, to one decimal place.</p>`,
        answer: { min: 267.9, max: 268.3 },
        solution: String.raw`<p>In cylindrical coordinates the ring is $3 \le r \le 5$, $|z| \le \sqrt{25 - r^2}$ (<tref t="1.10"></tref>):
$$\int_0^{2\pi}\!\!\int_3^5 2\sqrt{25 - r^2}\,r\,dr\,d\theta = 2\pi\cdot\frac23(25 - 9)^{3/2} = \frac{4\pi}{3}\cdot 64 = \frac{256\pi}{3} \approx 268.1.$$
It equals the volume of a ball of radius 4, half the height of the hole: the answer depends only on that height.</p>`
      }
    ]
  });
})();
