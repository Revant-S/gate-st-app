/* Lesson 1.7 — Riemann integration and improper integrals (written as a working tool for the probability chapters). */
GST.addTopic({
  id: '1.7',
  prereqs: [],
  sources: [
    { label: 'OpenStax, <em>Calculus Volume 2</em>, §1.2 The Definite Integral (definition by Riemann sums, Theorem 1.1 on continuous functions, the properties of the definite integral), §1.3 The Fundamental Theorem of Calculus (Theorems 1.3–1.5), §1.4 (Rule: Integrals of Even and Odd Functions), §1.5 Substitution, §3.1 Integration by Parts, §3.2 Trigonometric Integrals, §3.3 Trigonometric Substitution, §3.4 Partial Fractions, §3.7 Improper Integrals (the definitions and Theorem 3.7, the comparison theorem), with their exercises and the answer key',
      url: 'https://openstax.org/books/calculus-volume-2/pages/1-2-the-definite-integral',
      note: 'CC BY-NC-SA 4.0. Adapted: the definitions, theorems and examples named in the lesson, and most of the practice questions.' },
    { label: 'OpenStax, <em>Calculus Volume 1</em>, §6.1 Areas between Curves, §6.2 Determining Volumes by Slicing, §6.3 Volumes of Revolution: Cylindrical Shells, with their exercises and the answer key',
      url: 'https://openstax.org/books/calculus-volume-1/pages/6-1-areas-between-curves',
      note: 'CC BY-NC-SA 4.0. Adapted: the area, disc and shell formulas and two examples.' },
    { label: 'MIT OpenCourseWare 18.01 Single Variable Calculus (Fall 2006), lecture notes: Lecture 18 (definite integrals, Example 1), Lectures 19–20 (the two fundamental theorems), Lecture 26 (trigonometric integrals), Lecture 28 (trigonometric substitution), Lecture 30 (integration by parts and reduction formulas, Examples 3–4), Lecture 35 (improper integrals, Examples 1–10, comparison and limit comparison)',
      url: 'https://ocw.mit.edu/courses/18-01-single-variable-calculus-fall-2006/pages/lecture-notes/',
      note: 'CC BY-NC-SA 4.0. Second source for the fundamental theorems, the techniques and the convergence tests; adapted examples.' },
    { label: 'Krishna Jagannathan, EE5110 Probability Foundations for Electrical Engineers (IIT Madras; NPTEL course 108106083), Lecture 17 Integration and Expectation, §17.1 (lower and upper Riemann sums, Definition 17.1), §17.2.1 and Example 3 (the Dirichlet function)',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated; rewritten. Source for the definition by lower and upper sums and for the box on the Riemann and Lebesgue integrals.' },
    { label: 'Past papers with official answer keys: GATE ST 2023–2026, GATE MA 2026 (IIT Madras archive for GATE 2027); IIT JAM Mathematical Statistics (MS) 2016, 2018 and 2026',
      url: 'https://gate2027.iitm.ac.in/',
      note: 'Questions quoted with their official keys in the practice set.' }
  ],
  body: String.raw`
<motivation>
<p>Almost every number in probability is an integral: $P(a < X \le b) = \int_a^b f(x)\,dx$, $E\,g(X) = \int g(x)f(x)\,dx$, the constant that makes a function a density, a CDF, a moment generating function. This topic is the single-variable part of that toolkit, written for use rather than for its own sake. It covers what the integral is and which functions have one, the theorems that turn integrals into numbers, the techniques for computing them, the shortcuts that replace a page of algebra with one line, and improper integrals. Improper integrals get the most space because densities usually live on infinite ranges.</p>
<p>The practice set at the end is long, about forty questions grouped by technique, and comes from GATE ST, GATE MA and IIT JAM papers and from OpenStax and MIT exercises. Fluency comes from doing many of them. Before each one, ask which of the shortcuts applies.</p>
</motivation>

<h2>The Riemann integral</h2>

<p>Cut $[a, b]$ into $n$ pieces $a = x_0 < x_1 < \dots < x_n = b$ of widths $\Delta x_i = x_i - x_{i-1}$. On each piece, the smallest and largest values of $f$ give rectangles below and above the graph.</p>

<defn id="def-riemann" title="Riemann integral">
<p>Let $f$ be bounded on $[a, b]$. For a partition as above, the <strong>lower</strong> and <strong>upper sums</strong> are
$$L = \sum_{i=1}^n \Big(\inf_{[x_{i-1}, x_i]} f\Big)\Delta x_i, \qquad U = \sum_{i=1}^n \Big(\sup_{[x_{i-1}, x_i]} f\Big)\Delta x_i.$$
Refining a partition (adding points to it) can only raise $L$ and lower $U$, and every lower sum is at most every upper sum. As the widest piece shrinks to 0, $L$ and $U$ tend to the lower and upper integrals. (Moving to a finer partition that is not a refinement, such as from 2 equal pieces to 3, can lower $L$: the figure below shows it.) If the two are equal, $f$ is <strong>Riemann integrable</strong> on $[a, b]$ and the common value is $\int_a^b f(x)\,dx$.</p>
<p>When $f$ is integrable, any choice of sample points $x_i^* \in [x_{i-1}, x_i]$ gives a <strong>Riemann sum</strong> $\sum f(x_i^*)\Delta x_i$ squeezed between $L$ and $U$, so every Riemann sum tends to the integral.</p>
</defn>

<figure data-fig="riemann-sums"><figcaption>Lower, upper and midpoint sums for $f(x) = 1 + x\sin(2x) + x^2/4$ on $[0, 3]$. As $n$ grows, the lower and upper sums close in on the same number, which is what Riemann integrability means.</figcaption></figure>

<thm id="thm-integrable" title="which functions are integrable">
<ol>
<li>A function continuous on $[a, b]$ is integrable on $[a, b]$.</li>
<li>A bounded function on $[a, b]$ that is continuous except at finitely many jump discontinuities is integrable. Changing $f$ at finitely many points does not change the integral.</li>
<li>An unbounded function is not Riemann integrable: some piece of every partition has $\sup |f| = \infty$ (that is, $\sup f = \infty$ or $\inf f = -\infty$), so an upper or a lower sum is infinite. Integrals of unbounded functions, like those over infinite intervals, are defined separately, as improper integrals (below).</li>
</ol>
</thm>

<p>In practice, the definition is used in one direction only: to recognise a limit of sums as an integral. With equal widths $\Delta x = (b - a)/n$ and right endpoints $x_i = a + i\Delta x$,
$$\lim_{n\to\infty}\sum_{i=1}^n f\big(a + i\tfrac{b - a}{n}\big)\frac{b - a}{n} = \int_a^b f(x)\,dx.$$
The tell-tale pattern is a factor $\frac1n$ in front and $\frac in$ inside: that is $\int_0^1 f(x)\,dx$.</p>

<example id="ex-1.7-riemann" level="easy" title="a limit of sums" check="1/3" origin="Adapted from MIT 18.01 (Fall 2006), Lecture 18, Example 1" origin-url="https://ocw.mit.edu/courses/18-01-single-variable-calculus-fall-2006/resources/lec18/">
<p>Find $\displaystyle\lim_{n\to\infty}\frac{1^2 + 2^2 + \dots + n^2}{n^3}$.</p>
<p><strong>Solution.</strong> Rewrite it as $\frac1n\sum_{i=1}^n \big(\frac in\big)^2$, a right-endpoint sum for $f(x) = x^2$ on $[0, 1]$. The limit is $\int_0^1 x^2\,dx = \frac13$. (The long way uses $\sum i^2 = \frac{n(n+1)(2n+1)}{6}$, which gives $\frac{(n+1)(2n+1)}{6n^2} \to \frac13$.)</p>
</example>

<beyond title="where the Riemann integral stops">
<p>The Riemann integral cuts the <em>horizontal</em> axis into pieces. Jagannathan's Lecture 17 contrasts it with the Lebesgue integral, which cuts the <em>vertical</em> axis: it groups the points where $f$ takes nearly the same value, however scattered they are, and weighs each group by its measure. The Dirichlet function, 1 on the rationals in $[0, 1]$ and 0 on the irrationals, shows the difference. Every piece of every partition contains both kinds of point, so every lower sum is 0 and every upper sum is 1, and there is no Riemann integral. For the Lebesgue integral it is a simple function, $\1_{\Q \cap [0,1]}$, whose integral is $\lambda(\Q \cap [0, 1]) = 0$. Every Riemann integrable function on an interval is Lebesgue integrable with the same integral, so nothing computed in this topic changes. Topic <tref t="3.4"></tref> builds expectation on the Lebesgue integral and works through this example.</p>
</beyond>

<h2>Properties and the mean value theorem</h2>

<thm id="thm-int-props" title="properties of the definite integral">
<p>Let $f$ and $g$ be integrable on an interval containing $a$, $b$ and $c$.</p>
<ol>
<li>Linearity: $\int_a^b (\alpha f + \beta g) = \alpha\int_a^b f + \beta\int_a^b g$.</li>
<li>Additivity: $\int_a^b f = \int_a^c f + \int_c^b f$, with the conventions $\int_a^a f = 0$ and $\int_b^a f = -\int_a^b f$.</li>
<li>Comparison: if $f \le g$ on $[a, b]$ with $a < b$, then $\int_a^b f \le \int_a^b g$. In particular, if $m \le f \le M$ then $m(b - a) \le \int_a^b f \le M(b - a)$, and $\big|\int_a^b f\big| \le \int_a^b |f|$.</li>
</ol>
</thm>

<thm id="thm-mvt-int" title="mean value theorem for integrals">
<p>If $f$ is continuous on $[a, b]$, there is a $c \in [a, b]$ with
$$f(c) = \frac{1}{b - a}\int_a^b f(x)\,dx.$$
The right side is the <strong>average value</strong> of $f$ on $[a, b]$.</p>
</thm>
<proof>
<p>Let $m$ and $M$ be the minimum and maximum of $f$ on $[a, b]$, which exist because $f$ is continuous. By comparison the average lies in $[m, M]$, and by the intermediate value theorem $f$ takes every value between $m$ and $M$.</p>
</proof>

<p>Two consequences are used constantly. First, the average of a continuous $f$ over a shrinking interval tends to the value at the point: $\frac1h\int_x^{x+h} f(t)\,dt = f(c_h) \to f(x)$ as $h \to 0$. Second, bounds: a continuous function on a closed interval is bounded, say $|f| \le M$, so $\big|\int_a^b f(x)\,dx\big| \le M(b - a)$.</p>

<h2>The fundamental theorem and moving limits</h2>

<thm id="thm-ftc" title="fundamental theorem of calculus">
<p>Let $f$ be integrable on $[a, b]$ and $F(x) = \int_a^x f(t)\,dt$.</p>
<ol>
<li>$F$ is continuous on $[a, b]$, and $F'(x_0) = f(x_0)$ at every point $x_0$ where $f$ is continuous. In particular, if $f$ is continuous, $F$ is an antiderivative of $f$.</li>
<li>If $f$ is continuous and $G' = f$ on $[a, b]$, then $\int_a^b f(x)\,dx = G(b) - G(a)$.</li>
</ol>
</thm>
<proof>
<p>(1) If $|f| \le K$, then $|F(x + h) - F(x)| = \big|\int_x^{x+h} f\big| \le K|h|$, so $F$ is continuous. If $f$ is continuous at $x_0$, then for small $h$ the values of $f$ on $[x_0, x_0 + h]$ lie within $\varepsilon$ of $f(x_0)$, so $\big|\frac{F(x_0 + h) - F(x_0)}{h} - f(x_0)\big| \le \varepsilon$. (2) $G - F$ has derivative 0, so it is constant, and $G(b) - G(a) = F(b) - F(a) = \int_a^b f$.</p>
</proof>

<p>Part 1 is the reason a CDF $F(x) = \int_{-\infty}^x f$ has derivative $f$ wherever the density is continuous (<tref t="3.4"></tref>). At a jump of $f$, $F$ is still continuous but has a corner.</p>

<thm id="thm-leibniz" title="differentiating an integral with variable limits">
<p>If $f$ is continuous and $u$, $v$ are differentiable, then
$$\frac{d}{dx}\int_{u(x)}^{v(x)} f(t)\,dt = f\big(v(x)\big)\,v'(x) - f\big(u(x)\big)\,u'(x).$$</p>
</thm>
<proof>
<p>With $F$ an antiderivative of $f$, the integral is $F(v(x)) - F(u(x))$; apply the chain rule.</p>
</proof>

<example id="ex-1.7-moving" level="gate" title="both limits move" check="sqrt(ln(2)/3)" origin="Standard calculation">
<p>For $x \ge 0$ let $F(x) = \displaystyle\int_x^{2x} e^{-t^2}\,dt$. Find $F'(x)$, the point where $F$ is largest, and $\displaystyle\lim_{x \downarrow 0}\frac{F(x)}{x}$.</p>
<p><strong>Solution.</strong> $e^{-t^2}$ has no elementary antiderivative, but none is needed.</p>
<p><em>One term for each limit.</em> Put each limit in place of $t$ and multiply by the derivative of that limit. The upper limit is $v = 2x$ with $v' = 2$, and the lower is $u = x$ with $u' = 1$:
$$F'(x) = e^{-(2x)^2}\cdot 2 - e^{-x^2}\cdot 1 = 2e^{-4x^2} - e^{-x^2}.$$</p>
<p><em>The largest value.</em> $F'(x) = 0$ when $2e^{-4x^2} = e^{-x^2}$, that is $e^{3x^2} = 2$, so $x = \sqrt{\frac{\ln 2}{3}} \approx 0.481$. Before this point $e^{3x^2} < 2$ and $F' > 0$; after it $F' < 0$. So $F$ is largest there.</p>
<p><em>The limit.</em> $F(0) = 0$, because the two limits coincide. So $\frac{F(x)}{x} = \frac{F(x) - F(0)}{x} \to F'(0) = 2 - 1 = 1$.</p>
<p>Two common slips: forgetting the factor 2 gives $F'(0) = 0$, and forgetting the lower limit gives $F'(x) = 2e^{-4x^2}$, which is never 0.</p>
</example>

<remark>
<p>If the variable $x$ also appears inside the integrand, take it outside first. For example, $\int_0^x (x - t)e^t\,dt = x\int_0^x e^t\,dt - \int_0^x te^t\,dt$, and now each piece has $x$ only in a limit (JAM MS 2016 in the practice set uses exactly this).</p>
</remark>

<mistake title="the chain-rule factor and the hidden absolute value">
<p>$\frac{d}{dx}\int_1^{x^2} f(t)\,dt$ is $f(x^2)\cdot 2x$, not $f(x^2)$ and not $f(x)$. And simplify with care: $\sqrt{t}$ at $t = x^2$ is $|x|$, and $\sqrt{1 - \cos^2 x} = |\sin x|$. OpenStax's answer to its Exercise 157, $\frac{2x|x|}{1 + x^2}$, keeps the absolute value; dropping it gives the wrong sign for $x < 0$.</p>
</mistake>

<example id="ex-1.7-hump" level="easy" title="area under one hump" check="2" origin="From MIT 18.01 (Fall 2006), Lecture 19, Example 2" origin-url="https://ocw.mit.edu/courses/18-01-single-variable-calculus-fall-2006/resources/lec19/">
<p>Find the area under one hump of $y = \sin x$.</p>
<p><strong>Solution.</strong> One hump runs from 0 to $\pi$, and $-\cos x$ is an antiderivative: $\int_0^\pi \sin x\,dx = -\cos\pi + \cos 0 = 2$.</p>
</example>

<example id="ex-1.7-avg" level="easy" title="the average of a derivative" check="-1/2" origin="From OpenStax, Calculus Volume 2, §1.3, Exercise 147" origin-url="https://openstax.org/books/calculus-volume-2/pages/1-3-the-fundamental-theorem-of-calculus">
<p>Let $F(x) = \int_1^x (1 - t)\,dt$. Find $F'(2)$ and the average value of $F'$ over $[1, 2]$.</p>
<p><strong>Solution.</strong> By the fundamental theorem $F'(x) = 1 - x$, so $F'(2) = -1$. The average of $F'$ over $[1, 2]$ is $\frac{F(2) - F(1)}{2 - 1} = F(2) = \int_1^2 (1 - t)\,dt = -\frac12$. Both are read off without finding $F$ in closed form.</p>
</example>

<h2>A toolkit for computing integrals</h2>

<thm id="thm-subst" title="substitution">
<p>If $u = g(x)$ has a continuous derivative on $[a, b]$ and $f$ is continuous on the range of $g$, then
$$\int_a^b f\big(g(x)\big)\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du.$$</p>
</thm>

<thm id="thm-parts" title="integration by parts">
<p>If $u$ and $v$ have continuous derivatives on $[a, b]$, then $\displaystyle\int_a^b u\,dv = \big[uv\big]_a^b - \int_a^b v\,du$.</p>
</thm>

<p>Substitution is the chain rule read backwards; parts is the product rule read backwards. Change the limits along with the variable, and the substitution is finished without returning to $x$. The table lists what to try first.</p>

<table>
<thead><tr><th>Integrand</th><th>First move</th></tr></thead>
<tbody>
<tr><td>a function of $g(x)$ times $g'(x)$</td><td>$u = g(x)$</td></tr>
<tr><td>polynomial $\times$ $e^{ax}$, $\sin ax$ or $\cos ax$</td><td>parts with $u$ = the polynomial, repeated (or the gamma shortcut below)</td></tr>
<tr><td>$\ln x$ or an inverse trigonometric function, times a polynomial</td><td>parts with $u = \ln x$ (or $u = \tan^{-1}x$)</td></tr>
<tr><td>$e^{ax}\sin bx$</td><td>parts twice; the original integral reappears, solve for it</td></tr>
<tr><td>$\sin^m x\cos^n x$ with $m$ or $n$ odd</td><td>peel off one factor of the odd power; $u$ = the other function</td></tr>
<tr><td>$\sin^m x\cos^n x$, both even</td><td>$\sin^2 x = \frac{1 - \cos 2x}{2}$, $\cos^2 x = \frac{1 + \cos 2x}{2}$; on $[0, \frac\pi2]$ use the beta shortcut</td></tr>
<tr><td>$\sin mx\cos nx$ and similar products</td><td>product-to-sum: $\sin A\cos B = \frac12[\sin(A + B) + \sin(A - B)]$</td></tr>
<tr><td>$\sqrt{a^2 - x^2}$, $\sqrt{a^2 + x^2}$, $\sqrt{x^2 - a^2}$</td><td>$x = a\sin\theta$, $a\tan\theta$, $a\sec\theta$</td></tr>
<tr><td>polynomial $\div$ polynomial</td><td>divide if improper, then partial fractions; cover-up for the linear factors</td></tr>
</tbody>
</table>

<example id="ex-1.7-sub" level="easy" title="substitution with the limits changed" check="2*(sqrt(2)-1)/3" origin="From OpenStax, Calculus Volume 2, §1.5, Exercise 295" origin-url="https://openstax.org/books/calculus-volume-2/pages/1-5-substitution">
<p>Evaluate $\displaystyle\int_0^1 \frac{t^2}{\sqrt{1 + t^3}}\,dt$.</p>
<p><strong>Solution.</strong> Let $u = 1 + t^3$, $du = 3t^2\,dt$; $t = 0, 1$ give $u = 1, 2$. The integral is $\frac13\int_1^2 u^{-1/2}\,du = \frac23\big[\sqrt u\big]_1^2 = \frac23(\sqrt2 - 1) \approx 0.2761$.</p>
</example>

<example id="ex-1.7-redn" level="gate" title="a reduction formula" check="6-2*exp(1)" origin="Adapted from MIT 18.01 (Fall 2006), Lecture 30, Example 3" origin-url="https://ocw.mit.edu/courses/18-01-single-variable-calculus-fall-2006/resources/lec30/">
<p>Let $I_n = \int_1^e (\ln x)^n\,dx$. Find a recursion for $I_n$ and evaluate $I_3$.</p>
<p><strong>Solution.</strong> Parts with $u = (\ln x)^n$, $dv = dx$: $du = n(\ln x)^{n-1}\frac{dx}{x}$, $v = x$, so
$$I_n = \big[x(\ln x)^n\big]_1^e - n\int_1^e (\ln x)^{n-1}\,dx = e - nI_{n-1}.$$
Start from $I_0 = e - 1$: $I_1 = e - (e - 1) = 1$, $I_2 = e - 2$, $I_3 = e - 3(e - 2) = 6 - 2e \approx 0.5634$.</p>
</example>

<example id="ex-1.7-trig" level="easy" title="an odd power of sine" check="2/15" origin="Adapted from MIT 18.01 (Fall 2006), Lecture 26, Example 1" origin-url="https://ocw.mit.edu/courses/18-01-single-variable-calculus-fall-2006/resources/lec26/">
<p>Evaluate $\displaystyle\int_0^{\pi/2}\sin^3 x\cos^2 x\,dx$.</p>
<p><strong>Solution.</strong> The power of sine is odd. Keep one $\sin x$ for $du$ and write the rest as $\sin^2 x = 1 - \cos^2 x$. With $u = \cos x$, $du = -\sin x\,dx$, and limits $1 \to 0$:
$$\int_0^1 (1 - u^2)u^2\,du = \frac13 - \frac15 = \frac{2}{15}.$$
The beta shortcut below gives the same number in one line.</p>
</example>

<example id="ex-1.7-pf" level="easy" title="divide, then split" check="5/2+4*ln(4/3)" origin="Adapted from OpenStax, Calculus Volume 2, §3.4, Exercise 209" origin-url="https://openstax.org/books/calculus-volume-2/pages/3-4-partial-fractions">
<p>Evaluate $\displaystyle\int_1^2 \frac{x^3 + 6x^2 + 3x + 6}{x^3 + 2x^2}\,dx$.</p>
<p><strong>Solution.</strong> The degrees are equal, so divide first: the quotient is $1$ with remainder $4x^2 + 3x + 6$. Then
$$\frac{4x^2 + 3x + 6}{x^2(x + 2)} = \frac{A}{x} + \frac{B}{x^2} + \frac{C}{x + 2}.$$
Cover-up at $x = 0$ gives $B = 6/2 = 3$; at $x = -2$ gives $C = (16 - 6 + 6)/4 = 4$; comparing the $x^2$ terms, $A + C = 4$, so $A = 0$. The antiderivative is $x - \frac3x + 4\ln(x + 2)$, and
$$\Big[x - \tfrac3x + 4\ln(x + 2)\Big]_1^2 = \big(2 - \tfrac32 + 4\ln 4\big) - \big(1 - 3 + 4\ln 3\big) = \tfrac52 + 4\ln\tfrac43 \approx 3.6507.$$</p>
</example>

<example id="ex-1.7-trigsub" level="gate" title="three square roots, three substitutions" check="pi/3-sqrt(3)/2" origin="Standard calculation">
<p>Evaluate
$$\text{(a)}\int_0^1\frac{x^2}{\sqrt{4 - x^2}}\,dx \qquad \text{(b)}\int_0^2\frac{dx}{(x^2 + 4)^{3/2}} \qquad \text{(c)}\int_2^4\frac{\sqrt{x^2 - 4}}{x}\,dx.$$</p>
<p><strong>Solution.</strong> Here $a = 2$ each time. Each substitution is chosen so that an identity turns the expression under the root into a perfect square.</p>
<p>(a) <em>$4 - x^2$: use $x = 2\sin\theta$</em>, because $4 - 4\sin^2\theta = 4\cos^2\theta$. Then $dx = 2\cos\theta\,d\theta$. The limits $x = 0, 1$ become $\sin\theta = 0, \frac12$, so $\theta = 0, \frac\pi6$. On this range $\cos\theta > 0$, so the root is $2\cos\theta$, and it cancels with $dx$:
$$\begin{aligned} \int_0^{\pi/6}\frac{4\sin^2\theta}{2\cos\theta}\,2\cos\theta\,d\theta &= \int_0^{\pi/6}2(1 - \cos 2\theta)\,d\theta \\ &= \Big[2\theta - \sin 2\theta\Big]_0^{\pi/6} = \frac\pi3 - \frac{\sqrt3}{2} \approx 0.181. \end{aligned}$$</p>
<p>(b) <em>$x^2 + 4$: use $x = 2\tan\theta$</em>, because $4\tan^2\theta + 4 = 4\sec^2\theta$. Then $dx = 2\sec^2\theta\,d\theta$, the limits become $0, \frac\pi4$, and $(4\sec^2\theta)^{3/2} = 8\sec^3\theta$ because $\sec\theta > 0$ on this range:
$$\int_0^{\pi/4}\frac{2\sec^2\theta}{8\sec^3\theta}\,d\theta = \frac14\int_0^{\pi/4}\cos\theta\,d\theta = \frac14\cdot\frac{1}{\sqrt2} = \frac{\sqrt2}{8} \approx 0.177.$$</p>
<p>(c) <em>$x^2 - 4$: use $x = 2\sec\theta$</em>, because $4\sec^2\theta - 4 = 4\tan^2\theta$. Then $dx = 2\sec\theta\tan\theta\,d\theta$. The limits $x = 2, 4$ become $\cos\theta = 1, \frac12$, so $\theta = 0, \frac\pi3$, where $\tan\theta \ge 0$ and the root is $2\tan\theta$:
$$\begin{aligned} \int_0^{\pi/3}\frac{2\tan\theta}{2\sec\theta}\,2\sec\theta\tan\theta\,d\theta &= 2\int_0^{\pi/3}(\sec^2\theta - 1)\,d\theta \\ &= 2\Big[\tan\theta - \theta\Big]_0^{\pi/3} = 2\sqrt3 - \frac{2\pi}{3} \approx 1.370. \end{aligned}$$</p>
<p>Look for an ordinary substitution first. With $x$ in place of $x^2$ on top, (a) would need only $u = 4 - x^2$.</p>
</example>

<h2>Shortcuts that replace a long calculation</h2>

<p>Most exam integrals are designed to collapse. Before computing, look for one of these.</p>

<thm id="thm-even-odd" title="symmetric intervals">
<p>If $f$ is continuous on $[-a, a]$: when $f$ is even, $\int_{-a}^a f = 2\int_0^a f$; when $f$ is odd, $\int_{-a}^a f = 0$. More generally, if $f$ is continuous on $[a, b]$, the substitution $x \mapsto a + b - x$ gives
$$\int_a^b f(x)\,dx = \int_a^b f(a + b - x)\,dx.$$</p>
</thm>
<proof>
<p>Substitute $x = -u$ in $\int_{-a}^0 f$, which becomes $\int_0^a f(-u)\,du$; add $\int_0^a f$. For the reflection, substitute $u = a + b - x$, which swaps the limits and flips the sign of $dx$.</p>
</proof>

<p>The reflection is useful when $f(x) + f(a + b - x)$ is simpler than $f$: adding the two forms gives $2I = \int_a^b [f(x) + f(a + b - x)]\,dx$. It also shows $\int_0^{\pi/2}\sin^n x\,dx = \int_0^{\pi/2}\cos^n x\,dx$.</p>

<example id="ex-1.7-reflect" level="gate" title="add the integral to its reflection" check="1/3" origin="Standard calculation">
<p>Evaluate
$$\text{(a)}\int_0^2\frac{x^2}{x^2 + (2 - x)^2}\,dx \qquad \text{(b)}\int_0^\pi x\sin^2 x\,dx \qquad \text{(c)}\int_{-1}^1\frac{x^2}{1 + e^x}\,dx.$$</p>
<p><strong>Solution.</strong> The steps are the same each time: call the integral $I$, replace $x$ by $a + b - x$ everywhere in the integrand, and add the two forms of $I$.</p>
<p>(a) $a + b = 2$, so $x$ becomes $2 - x$, and $2 - x$ becomes $x$. The denominator does not change, so
$$2I = \int_0^2\frac{x^2 + (2 - x)^2}{x^2 + (2 - x)^2}\,dx = \int_0^2 1\,dx = 2, \qquad I = 1.$$</p>
<p>(b) $a + b = \pi$, and $\sin(\pi - x) = \sin x$. So $I = \int_0^\pi(\pi - x)\sin^2 x\,dx$, and adding removes the factor $x$:
$$2I = \pi\int_0^\pi\sin^2 x\,dx = \pi\cdot\frac\pi2, \qquad I = \frac{\pi^2}{4} \approx 2.467.$$</p>
<p>(c) $a + b = 0$, so $x$ becomes $-x$, and $x^2$ does not change. The two fractions that multiply it add up to 1:
$$\frac{1}{1 + e^x} + \frac{1}{1 + e^{-x}} = \frac{1}{1 + e^x} + \frac{e^x}{e^x + 1} = 1.$$
So $2I = \int_{-1}^1 x^2\,dx = \frac23$ and $I = \frac13$.</p>
<p>Signs that this is worth trying: $x$ and $a + b - x$ appear together in a denominator that the reflection leaves alone, as in (a); a factor $x$ multiplies something that the reflection leaves alone, as in (b); or an even function is divided by $1 + e^x$ on a symmetric interval, as in (c). These are hints, not guarantees, so check that the sum really is simpler. With $x^3$ in place of $x^2$ in (c) it is not, because $x^3$ changes sign under the reflection.</p>
</example>

<thm id="thm-recognise" title="integrals to recognise on sight">
<p>For $\alpha, \lambda, a, b, \sigma > 0$ and real $\mu$ (gamma and beta functions as in <tref t="4.4"></tref>):</p>
<ol>
<li>Gamma: $\displaystyle\int_0^\infty x^{\alpha - 1}e^{-\lambda x}\,dx = \frac{\Gamma(\alpha)}{\lambda^\alpha}$; for a whole number $n$, $\displaystyle\int_0^\infty x^n e^{-\lambda x}\,dx = \frac{n!}{\lambda^{n+1}}$.</li>
<li>Beta: $\displaystyle\int_0^1 x^{a - 1}(1 - x)^{b - 1}\,dx = B(a, b) = \frac{\Gamma(a)\Gamma(b)}{\Gamma(a + b)}$.</li>
<li>Trigonometric beta: $\displaystyle\int_0^{\pi/2}\sin^{p}\theta\cos^{q}\theta\,d\theta = \frac12 B\Big(\frac{p + 1}{2}, \frac{q + 1}{2}\Big)$ for $p, q > -1$.</li>
<li>Gaussian: $\displaystyle\int_{-\infty}^\infty e^{-(x - \mu)^2/(2\sigma^2)}\,dx = \sigma\sqrt{2\pi}$, and $\displaystyle\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt\pi}{2}$.</li>
</ol>
</thm>
<proof>
<p>(1) Substitute $u = \lambda x$ in the definition of $\Gamma(\alpha)$. (2) is the beta function and its relation to gamma (<tref t="4.4"></tref>). (3) Substitute $x = \sin^2\theta$, $dx = 2\sin\theta\cos\theta\,d\theta$, in (2) with $a = \frac{p+1}{2}$, $b = \frac{q+1}{2}$. (4) is the normal density integrating to 1 (<tref t="4.5"></tref>; topic <tref t="1.10"></tref> proves it with polar coordinates); the second form is the case $\mu = 0$, $\sigma^2 = \frac12$, halved by symmetry.</p>
</proof>

<p>With these, $\int_0^{\pi/2}\sin^3 x\cos^2 x\,dx = \frac12 B(2, \frac32) = \frac12\cdot\frac{\Gamma(2)\Gamma(\frac32)}{\Gamma(\frac72)} = \frac12\cdot\frac{\frac{\sqrt\pi}{2}}{\frac{15\sqrt\pi}{8}} = \frac{2}{15}$, and $\int_0^1 x(1 - x)^{99}\,dx = B(2, 100) = \frac{1!\,99!}{101!} = \frac{1}{10100}$. A further shortcut: when the integrand is a known density up to a constant, the integral is that constant. For instance $x^3e^{-2x}$ is the gamma density with shape 4 and rate 2 (scale $\frac12$), $\frac{2^4}{\Gamma(4)}x^3e^{-2x}$, times $\Gamma(4)/2^4$, so $\int_0^\infty x^3e^{-2x}\,dx = \frac{6}{16} = \frac38$.</p>

<example id="ex-1.7-gamma" level="gate" title="a gamma integral in disguise" check="1" origin="Adapted from MIT 18.01 (Fall 2006), Lecture 35, Examples 3 and 10" origin-url="https://ocw.mit.edu/courses/18-01-single-variable-calculus-fall-2006/resources/lec35/">
<p>Evaluate $\displaystyle\int_0^\infty x^5e^{-x^2}\,dx$.</p>
<p><strong>Solution.</strong> Let $u = x^2$, $du = 2x\,dx$, so $x^5\,dx = \frac12 u^2\,du$. The integral is $\frac12\int_0^\infty u^2e^{-u}\,du = \frac12\Gamma(3) = \frac12\cdot 2! = 1$. Integrating by parts twice reaches the same answer much more slowly.</p>
</example>

<h2>Improper integrals</h2>

<p>The Riemann integral needs a bounded function on a closed, bounded interval. Densities break both rules: the exponential density lives on $[0, \infty)$, and the $\text{Gamma}(\frac12, 1)$ density is unbounded at 0. An improper integral is a limit of proper ones.</p>

<defn id="def-improper" title="improper integrals">
<ol>
<li>Infinite interval: $\int_a^\infty f = \lim_{M\to\infty}\int_a^M f$, if the limit exists and is finite; similarly $\int_{-\infty}^b f$.</li>
<li>Unbounded integrand: if $f$ is continuous on $(a, b]$ and unbounded near $a$, $\int_a^b f = \lim_{\varepsilon \downarrow 0}\int_{a+\varepsilon}^b f$; similarly at $b$.</li>
<li>Several trouble points: split the interval so that each piece has one trouble point at one end. The integral <strong>converges</strong> only if <em>every</em> piece converges, and then it is the sum. Otherwise it <strong>diverges</strong>.</li>
</ol>
</defn>

<mistake title="two tails, two separate limits">
<p>$\int_{-\infty}^\infty x\,dx$ diverges, even though $\int_{-M}^M x\,dx = 0$ for every $M$: each tail must converge on its own. The symmetric limit is a different thing, called the principal value, and expectations never use it. This is why the Cauchy distribution has no mean (<tref t="4.5"></tref>). The other trap is a trouble point inside the interval. $\int_{-2}^2 \frac{dx}{(1 + x)^2}$ is <em>not</em> $\big[-\frac{1}{1 + x}\big]_{-2}^2 = -\frac43$, which is negative for a positive integrand; the integrand blows up at $x = -1$ and the integral diverges. Before using an antiderivative, check that the integrand is continuous on the whole closed interval.</p>
</mistake>

<example id="ex-1.7-cauchy" level="easy" title="both tails converge" check="pi" origin="Adapted from MIT 18.01 (Fall 2006), Lecture 35, Example 2" origin-url="https://ocw.mit.edu/courses/18-01-single-variable-calculus-fall-2006/resources/lec35/">
<p>Evaluate $\displaystyle\int_{-\infty}^\infty \frac{dx}{1 + x^2}$.</p>
<p><strong>Solution.</strong> Split at 0. $\int_0^M \frac{dx}{1 + x^2} = \tan^{-1}M \to \frac\pi2$, and by symmetry the left tail also gives $\frac\pi2$. Both converge, so the integral is $\pi$, which is why $\frac{1}{\pi(1 + x^2)}$ is a density.</p>
</example>

<p>Most of the time the question is only <em>whether</em> an improper integral converges, and the answer comes from comparing with powers.</p>

<thm id="thm-p-test" title="the p-integrals">
<ol>
<li>$\displaystyle\int_1^\infty \frac{dx}{x^p}$ converges if and only if $p > 1$, and then equals $\frac{1}{p - 1}$.</li>
<li>$\displaystyle\int_0^1 \frac{dx}{x^p}$ converges if and only if $p < 1$, and then equals $\frac{1}{1 - p}$.</li>
</ol>
<p>So $\int_0^\infty x^{-p}\,dx$ diverges for every $p$: the two ends need opposite conditions.</p>
</thm>
<proof>
<p>For $p \ne 1$, $\int_1^M x^{-p}\,dx = \frac{M^{1-p} - 1}{1 - p}$, which tends to $\frac{1}{p-1}$ if $p > 1$ and to $\infty$ if $p < 1$; for $p = 1$ it is $\ln M \to \infty$. Part 2 is the same computation with $\varepsilon \downarrow 0$ in place of $M \to \infty$.</p>
</proof>

<figure data-fig="p-integrals"><figcaption>The curve $y = x^{-p}$. The shaded area over $[1, M]$ settles down as $M$ grows when $p > 1$; the area over $[\varepsilon, 1]$ settles down as $\varepsilon$ shrinks when $p < 1$. Move $p$ across 1 to see one area stop and the other start growing without bound.</figcaption></figure>

<thm id="thm-comparison" title="comparison tests">
<p>Let $f$ and $g$ be continuous on $[a, \infty)$.</p>
<ol>
<li>If $0 \le f \le g$ and $\int_a^\infty g$ converges, then $\int_a^\infty f$ converges. If $\int_a^\infty f$ diverges, so does $\int_a^\infty g$.</li>
<li>If $f, g > 0$ and $f(x)/g(x) \to L$ with $0 < L < \infty$ as $x \to \infty$, then $\int_a^\infty f$ and $\int_a^\infty g$ both converge or both diverge.</li>
<li>If $\int_a^\infty |f|$ converges, then $\int_a^\infty f$ converges (absolute convergence).</li>
</ol>
<p>The same statements hold at a finite trouble point.</p>
</thm>
<proof>
<p>(1) $M \mapsto \int_a^M f$ is increasing and bounded by $\int_a^\infty g$, so it has a finite limit. (2) For large $x$, $\frac L2 g \le f \le 2Lg$; apply (1) both ways. (3) $0 \le f + |f| \le 2|f|$, so $\int (f + |f|)$ converges by (1), and $f = (f + |f|) - |f|$.</p>
</proof>

<p><strong>The working method.</strong> List the trouble points: $\pm\infty$ and any place where $f$ blows up. Near each, find the power that $f$ behaves like, and apply the p-test. If $f$ behaves exactly like a power (their ratio has a finite, non-zero limit), the p-test decides both ways. Otherwise compare: for convergence at infinity, decay at least as fast as $1/x^p$ for some $p > 1$ is enough; at a finite point $c$, growth no faster than $1/|x - c|^p$ for some $p < 1$ is enough. These conditions are sufficient, not necessary, because logarithms can fall between the powers. Both $\frac{1}{x\ln x}$ and $\frac{1}{x(\ln x)^2}$ decay faster than $\frac1x$ but more slowly than $\frac{1}{x^p}$ for every $p > 1$. The first diverges, $\int_2^\infty \frac{dx}{x\ln x} = \big[\ln\ln x\big]_2^\infty = \infty$, and the second converges, $\int_2^\infty \frac{dx}{x(\ln x)^2} = \big[-\frac{1}{\ln x}\big]_2^\infty = \frac{1}{\ln 2}$. Exponential decay beats every power, and $\ln x$ is slower than every power: $\int_0^1 \ln x\,dx$ and $\int_0^1 \frac{\ln x}{\sqrt x}\,dx$ converge.</p>

<p>The next four examples carry the method out, one kind of trouble at a time. In each, the main question is "which power of $x$ (or of the distance to the trouble point) does $f$ behave like?"</p>

<example id="ex-1.7-inf" level="easy" title="trouble at infinity: keep the strongest terms" check="2" origin="Standard calculation">
<p>Which of these converge?
$$\text{(a)}\int_1^\infty \frac{3x + 2}{x^3 + 5x}\,dx \qquad \text{(b)}\int_1^\infty \frac{x + 1}{\sqrt{x^4 + 1}}\,dx$$
$$\text{(c)}\int_2^\infty \frac{dx}{\sqrt x\,\ln x} \qquad \text{(d)}\int_1^\infty x^5e^{-x}\,dx$$</p>
<p><strong>Solution.</strong> Each integrand is continuous and positive on its interval, so $\infty$ is the only trouble point.</p>
<ul>
<li>(a) For large $x$ the top is about $3x$ and the bottom about $x^3$, so $f$ behaves like $3/x^2$. To confirm, divide by $\frac{1}{x^2}$: $\frac{x^2(3x + 2)}{x^3 + 5x} = \frac{3 + 2/x}{1 + 5/x^2} \to 3$, which is finite and not 0. By part (2) of the comparison tests the integral does what $\int_1^\infty \frac{dx}{x^2}$ does ($p = 2 > 1$): it <strong>converges</strong>.</li>
<li>(b) The top is about $x$ and the bottom about $x^2$, so $f$ behaves like $1/x$. Dividing by $\frac1x$ gives $\frac{x(x + 1)}{\sqrt{x^4 + 1}} \to 1$. Here $p = 1$, so the integral <strong>diverges</strong>.</li>
<li>(c) The logarithm helps, but not enough. For $x > 1$, $0 < \ln x < \sqrt x$ (the largest value of $\frac{\ln x}{\sqrt x}$ is $\frac2e < 1$, at $x = e^2$). So $\frac{1}{\sqrt x\,\ln x} > \frac{1}{\sqrt x\cdot\sqrt x} = \frac1x$, and the integral <strong>diverges</strong> by part (1).</li>
<li>(d) Exponential decay beats every power. Since $x^7e^{-x} \to 0$, it stays below some constant $C$ on $[1, \infty)$, so $x^5e^{-x} = \frac{x^7e^{-x}}{x^2} \le \frac{C}{x^2}$. The integral <strong>converges</strong>.</li>
</ul>
<p>Two of the four converge, (a) and (d).</p>
</example>

<example id="ex-1.7-finite" level="easy" title="trouble at a finite point" check="-9/4" origin="Standard calculation">
<p>Which of these converge? Find the value of (d).
$$\text{(a)}\int_0^1 \frac{\sin x}{x^{3/2}}\,dx \qquad \text{(b)}\int_0^1 \frac{dx}{e^x - 1}$$
$$\text{(c)}\int_0^1 \frac{dx}{\sqrt{x(1 - x)}} \qquad \text{(d)}\int_0^1 \frac{\ln x}{\sqrt[3]{x}}\,dx$$</p>
<p><strong>Solution.</strong> Now small powers are the good ones: $\int_0^1 x^{-p}\,dx$ converges exactly when $p < 1$.</p>
<ul>
<li>(a) Near 0, $\sin x \approx x$, so $f$ behaves like $\frac{x}{x^{3/2}} = \frac{1}{x^{1/2}}$. Here $p = \frac12 < 1$: it <strong>converges</strong>. Reading off $\frac{1}{x^{3/2}}$ and forgetting that the top also goes to 0 would give the wrong answer.</li>
<li>(b) Near 0, $e^x - 1 \approx x$, so $f$ behaves like $\frac1x$. Here $p = 1$: it <strong>diverges</strong>.</li>
<li>(c) There are two trouble points, so split at $\frac12$. Near 0, $1 - x \approx 1$ and $f$ behaves like $x^{-1/2}$. Near 1, $x \approx 1$ and $f$ behaves like $(1 - x)^{-1/2}$, where $1 - x$ is the distance to the trouble point. Both have $p = \frac12 < 1$, so both pieces, and hence the integral, <strong>converge</strong>.</li>
<li>(d) Here $f \le 0$, so work with $|f|$. The logarithm is slower than any power: $x^{1/6}|\ln x| \to 0$ as $x \downarrow 0$, so it is at most some constant $C$ on $(0, 1]$, and $|f| = \frac{x^{1/6}|\ln x|}{x^{1/2}} \le \frac{C}{x^{1/2}}$. With $p = \frac12 < 1$ it <strong>converges</strong>. For the value, integrate by parts:
$$\begin{aligned} \int_0^1 x^{-1/3}\ln x\,dx &= \Big[\frac32x^{2/3}\ln x\Big]_0^1 - \int_0^1 \frac32x^{2/3}\cdot\frac1x\,dx \\ &= 0 - \frac32\int_0^1 x^{-1/3}\,dx = -\frac32\cdot\frac32 = -\frac94. \end{aligned}$$
The bracket is 0 at $x = 1$, and it tends to 0 as $x \downarrow 0$, because any positive power of $x$ beats the logarithm.</li>
</ul>
</example>

<example id="ex-1.7-ends" level="gate" title="trouble at both ends: which exponents work?" check="pi" origin="Standard calculation">
<p>For which real $a$ does $\displaystyle\int_0^\infty \frac{x^{a - 1}}{1 + x}\,dx$ converge? Evaluate it for $a = \frac12$.</p>
<p><strong>Solution.</strong> <em>List the trouble points.</em> The integrand can blow up at 0 (when $a < 1$), and the interval is infinite. Split at 1 and treat the ends separately.</p>
<p><em>Near 0.</em> $1 + x \approx 1$, so $f$ behaves like $x^{a-1} = \frac{1}{x^{1-a}}$. This needs $1 - a < 1$, that is $a > 0$.</p>
<p><em>Near $\infty$.</em> $1 + x \approx x$, so $f$ behaves like $x^{a-2} = \frac{1}{x^{2-a}}$. This needs $2 - a > 1$, that is $a < 1$.</p>
<p><em>Combine.</em> Both pieces must converge, so the condition is $0 < a < 1$.</p>
<p><em>The value at $a = \frac12$.</em> Substitute $x = u^2$, $dx = 2u\,du$:
$$\int_0^\infty \frac{dx}{\sqrt x\,(1 + x)} = \int_0^\infty \frac{2u\,du}{u(1 + u^2)} = 2\int_0^\infty \frac{du}{1 + u^2} = 2\cdot\frac\pi2 = \pi.$$</p>
</example>

<example id="ex-1.7-sign" level="easy" title="an integrand that changes sign" check="1" origin="Standard calculation">
<p>Show that $\displaystyle\int_1^\infty \frac{\sin x}{x^2}\,dx$ converges and find a bound for its size. What about $\displaystyle\int_1^\infty \frac{2 + \cos x}{x}\,dx$?</p>
<p><strong>Solution.</strong> Parts (1) and (2) of the comparison tests need positive functions, so for the first integral take absolute values: $\Big|\frac{\sin x}{x^2}\Big| \le \frac{1}{x^2}$, and $\int_1^\infty \frac{dx}{x^2} = 1$. So $\int_1^\infty \Big|\frac{\sin x}{x^2}\Big|\,dx$ converges by part (1), the integral itself converges by part (3), and its absolute value is at most 1.</p>
<p>In the second, the numerator never falls below $2 - 1 = 1$, so the integrand is at least $\frac1x$, and the integral diverges by part (1).</p>
<p><em>A limit of the method.</em> Part (3) goes one way only. If $\int |f|$ diverges, $\int f$ may still converge: $\int_1^\infty \frac{\sin x}{x}\,dx$ does, although $\int_1^\infty \frac{|\sin x|}{x}\,dx = \infty$. Integrating by parts shows the convergence, $\int_1^M \frac{\sin x}{x}\,dx = \cos 1 - \frac{\cos M}{M} - \int_1^M \frac{\cos x}{x^2}\,dx$, because the last integral converges absolutely.</p>
</example>

<example id="ex-1.7-compare" level="gate" title="split, then compare" check="2" origin="Adapted from MIT 18.01 (Fall 2006), Lecture 35, Example 7" origin-url="https://ocw.mit.edu/courses/18-01-single-variable-calculus-fall-2006/resources/lec35/">
<p>Show that $\displaystyle\int_0^\infty \frac{dx}{\sqrt{x^3 + 1}}$ converges, and bound the part from 1 to $\infty$.</p>
<p><strong>Solution.</strong> The integrand is continuous on $[0, \infty)$, so the only trouble is at $\infty$. Comparing with $x^{-3/2}$ on all of $(0, \infty)$ fails, because $x^{-3/2}$ is not integrable near 0. So split at 1: $\int_0^1$ is a proper integral of a continuous function, and on $[1, \infty)$,
$$\frac{1}{\sqrt{x^3 + 1}} \le \frac{1}{x^{3/2}}, \qquad \int_1^\infty x^{-3/2}\,dx = \frac{1}{3/2 - 1} = 2.$$
So the tail is at most 2 and the integral converges. (Numerically the tail is about 1.89, comfortably below the bound.)</p>
</example>

<h2>Areas and volumes</h2>

<p>An integral adds up thin slices. The same idea gives areas and volumes, and in topic <tref t="1.10"></tref> it becomes the double integral.</p>
<ul>
<li>Area between $y = f(x)$ on top and $y = g(x)$ below, for $a \le x \le b$: $\int_a^b [f(x) - g(x)]\,dx$. If the region is bounded on the right and left by curves in $y$, slice horizontally: $\int_c^d [\text{right}(y) - \text{left}(y)]\,dy$. Find the crossing points first.</li>
<li>Revolve the region under $y = f(x) \ge 0$, $a \le x \le b$, about the $x$-axis. Disc slices give the volume $\pi\int_a^b f(x)^2\,dx$; for a region between two curves, subtract the inner disc (washers).</li>
<li>Revolve the same region about the $y$-axis ($0 \le a < b$). Cylindrical shells give $2\pi\int_a^b x\,f(x)\,dx$: radius $x$, height $f(x)$, thickness $dx$.</li>
</ul>

<example id="ex-1.7-area" level="easy" title="area between two parabolas" check="343/24" origin="From OpenStax, Calculus Volume 1, §6.1, Exercise 53" origin-url="https://openstax.org/books/calculus-volume-1/pages/6-1-areas-between-curves">
<p>Find the area of the region between $y = x^2 + 2x + 1$ and $y = -x^2 - 3x + 4$.</p>
<p><strong>Solution.</strong> The curves meet where $2x^2 + 5x - 3 = 0$, that is $x = -3$ and $x = \frac12$, and between them the second curve is on top. The area is
$$\int_{-3}^{1/2}\big(-2x^2 - 5x + 3\big)\,dx = \frac{343}{24} \approx 14.29.$$
Shortcut: for a quadratic $q(x) = c(x - r_1)(x - r_2)$, $\int_{r_1}^{r_2}|q| = \frac{|c|(r_2 - r_1)^3}{6}$; here $\frac{2\cdot(7/2)^3}{6} = \frac{343}{24}$.</p>
</example>

<example id="ex-1.7-washers" level="easy" title="discs, washers, and a second axis" check="2*pi/15" origin="Standard calculation">
<p>(a) The region under $y = \frac x2$, $0 \le x \le 4$, is revolved about the $x$-axis. Find the volume. (b) The region between $y = x$ and $y = x^2$ is revolved about the $x$-axis. Find the volume. (c) Find the volume if the region in (b) is revolved about the $y$-axis instead.</p>
<p><strong>Solution.</strong> (a) <em>Discs.</em> The slice at $x$ is a full disc of radius $\frac x2$:
$$V = \pi\int_0^4\Big(\frac x2\Big)^2\,dx = \frac\pi4\cdot\frac{64}{3} = \frac{16\pi}{3}.$$
The solid is a cone of height 4 and base radius 2, and $\frac13\pi(2)^2(4)$ is the same number.</p>
<p>(b) <em>Washers.</em> The curves meet at $x = 0$ and $x = 1$, with $y = x$ on top between them. The slice at $x$ is a disc of radius $x$ with a hole of radius $x^2$. Subtract the <em>areas</em>:
$$V = \pi\int_0^1\big(x^2 - x^4\big)\,dx = \pi\Big(\frac13 - \frac15\Big) = \frac{2\pi}{15}.$$
Squaring the difference of the radii instead, $\pi\int_0^1(x - x^2)^2\,dx = \frac{\pi}{30}$, is wrong: it is the volume of a different solid, one with no hole.</p>
<p>(c) <em>Slices are perpendicular to the axis</em>, so now they are horizontal. At height $y$ the region runs from $x = y$ to $x = \sqrt y$:
$$V = \pi\int_0^1\big((\sqrt y)^2 - y^2\big)\,dy = \pi\Big(\frac12 - \frac13\Big) = \frac\pi6.$$
Shells give the same: $2\pi\int_0^1 x(x - x^2)\,dx = 2\pi\big(\frac13 - \frac14\big) = \frac\pi6$.</p>
</example>

<example id="ex-1.7-shells" level="easy" title="shells about the y-axis" check="3*pi/10" origin="From OpenStax, Calculus Volume 1, §6.3, Exercise 145" origin-url="https://openstax.org/books/calculus-volume-1/pages/6-3-volumes-of-revolution-cylindrical-shells">
<p>The region between $y = \sqrt x$ and $y = x^2$ is revolved about the $y$-axis. Find the volume.</p>
<p><strong>Solution.</strong> The curves meet at $x = 0$ and $x = 1$, and $\sqrt x \ge x^2$ in between. Shells: $V = 2\pi\int_0^1 x(\sqrt x - x^2)\,dx = 2\pi\big(\frac25 - \frac14\big) = \frac{3\pi}{10}$.</p>
</example>

<h2>Common slips</h2>

<mistake title="a short checklist before you start">
<ul>
<li>Is the integrand continuous on the whole closed interval? If not, the integral is improper, and an antiderivative evaluated at the ends may give nonsense.</li>
<li>Did you change the limits along with the variable?</li>
<li>Is $\sqrt{g^2}$ really $g$, or $|g|$?</li>
<li>Is the interval symmetric, and is the integrand odd or even, or does $x \mapsto a + b - x$ simplify it?</li>
<li>Is this a gamma, beta or Gaussian integral, or a density up to a constant?</li>
<li>For an area, did you find where the curves cross, and which one is on top in each piece?</li>
</ul>
</mistake>
`
});
