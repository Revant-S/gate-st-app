/* Practice set 1.7: single-variable integrals, grouped by technique. */
(function () {
  var OS2 = 'https://openstax.org/books/calculus-volume-2/pages/';
  var OS1 = 'https://openstax.org/books/calculus-volume-1/pages/';
  var MIT = 'https://ocw.mit.edu/courses/18-01-single-variable-calculus-fall-2006/resources/';
  var JAG = 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm';
  var P23 = 'https://gate2027.iitm.ac.in/static/doc/download/2023/st_2023.pdf';
  var P24 = 'https://gate2027.iitm.ac.in/static/doc/download/2024/ST24S6.pdf';
  var P25 = 'https://gate2027.iitm.ac.in/static/doc/download/2025/ST2025.pdf';
  var P26 = 'https://gate2027.iitm.ac.in/static/doc/download/2026/QPs/ST.pdf';
  var MA26 = 'https://gate2027.iitm.ac.in/static/doc/download/2026/QPs/MA.pdf';
  var J16 = 'https://jam2025.iitd.ac.in/jam2025/oldqp/MS2016.pdf';
  var J18 = 'https://jam2025.iitd.ac.in/jam2025/oldqp/MS2018.pdf';
  var J26 = 'https://jam2026.iitb.ac.in/files/MS_QP.pdf';

  var G1 = 'Riemann sums and integrability';
  var G2 = 'Bounds, averages and limits';
  var G3 = 'Differentiating an integral';
  var G4 = 'Substitution';
  var G5 = 'Integration by parts';
  var G6 = 'Trigonometric integrals and partial fractions';
  var G7 = 'Symmetry';
  var G8 = 'Gamma and beta integrals';
  var G9 = 'Improper integrals: evaluate or diverge';
  var G10 = 'Convergence tests';
  var G11 = 'Areas and volumes';

  GST.addQuiz({
    id: 'topic:1.7',
    questions: [
      // ---------------------------------------------------------------- Riemann sums
      {
        id: '1.7-q1', type: 'nat', group: G1,
        origin: 'Adapted from OpenStax, Calculus Volume 2, §1.2, Exercise 69', originUrl: OS2 + '1-2-the-definite-integral',
        stem: String.raw`<p>Find $\displaystyle\lim_{n\to\infty} \frac1n\sum_{i=1}^n \Big(1 + \frac in\Big)\ln\Big(\big(1 + \tfrac in\big)^2\Big)$, to three decimal places.</p>`,
        answer: { min: 1.270, max: 1.275 },
        solution: String.raw`<p>With $\Delta x = \frac1n$ and $x_i = 1 + \frac in$, this is a right-endpoint sum for $f(x) = x\ln(x^2) = 2x\ln x$ on $[1, 2]$ (<tref t="1.7"></tref>). Integrate by parts with $u = \ln x$, $dv = 2x\,dx$:
$$\int_1^2 2x\ln x\,dx = \big[x^2\ln x\big]_1^2 - \int_1^2 x\,dx = 4\ln 2 - \tfrac32 \approx 1.2726.$$</p>`
      },
      {
        id: '1.7-q2', type: 'mcq', group: G1,
        origin: 'Adapted from OpenStax, Calculus Volume 2, §1.2, Exercise 63', originUrl: OS2 + '1-2-the-definite-integral',
        stem: String.raw`<p>Partition $[0, 1]$ into $n$ equal pieces of width $\Delta x$ and pick any $x_i^*$ in the $i$-th piece. Then $\displaystyle\lim_{n\to\infty}\sum_{i=1}^n \cos^2(2\pi x_i^*)\,\Delta x$ equals</p>`,
        options: [
          { t: String.raw`$\tfrac12$`, ok: true, why: String.raw`It is $\int_0^1 \cos^2(2\pi x)\,dx = \int_0^1 \frac{1 + \cos 4\pi x}{2}\,dx = \frac12$, since $\cos 4\pi x$ integrates to 0 over two full periods.` },
          { t: String.raw`$1$`, why: String.raw`That would be the integral of $\cos^2 + \sin^2$. On its own, $\cos^2$ averages $\frac12$ over whole periods.` },
          { t: String.raw`$0$`, why: String.raw`$\cos^2$ is never negative and is positive almost everywhere, so its integral is positive.` },
          { t: String.raw`It depends on the choice of the points $x_i^*$`, why: String.raw`$\cos^2(2\pi x)$ is continuous, hence integrable, and then every choice of sample points gives the same limit.` }
        ],
        solution: String.raw`<p>The sum is a Riemann sum for the continuous function $\cos^2(2\pi x)$ on $[0, 1]$, so it tends to $\int_0^1\cos^2(2\pi x)\,dx$ whatever the sample points (<tref t="1.7"></tref>). With $\cos^2\theta = \frac{1 + \cos 2\theta}{2}$, the integral is $\frac12$.</p>`
      },
      {
        id: '1.7-q3', type: 'msq', group: G1,
        origin: 'Adapted from Jagannathan, EE5110 Lecture 17, §17.1 and Example 3; OpenStax, Calculus Volume 2, §1.2 (Theorem 1.1 and the remark after it) and §3.7',
        originUrl: JAG,
        stem: String.raw`<p>Which of the following functions are Riemann integrable on $[0, 1]$?</p>`,
        options: [
          { t: String.raw`$D(x) = 1$ if $x$ is rational, $D(x) = 0$ if $x$ is irrational`, why: String.raw`Every piece of every partition contains rationals and irrationals, so every upper sum is 1 and every lower sum is 0 (Jagannathan, Example 3).` },
          { t: String.raw`$f(x) = 0$ for $x < \frac12$ and $f(x) = 1$ for $x \ge \frac12$`, ok: true, why: String.raw`A bounded function with one jump discontinuity is integrable; its integral is $\frac12$.` },
          { t: String.raw`$f(x) = 1/\sqrt{x}$ for $0 < x \le 1$, with $f(0) = 0$`, why: String.raw`It is unbounded, so the piece next to 0 has an infinite supremum. The <em>improper</em> integral exists and equals 2, but that is a limit of Riemann integrals, not a Riemann integral.` },
          { t: String.raw`$f(x) = e^{-x^2}$`, ok: true, why: String.raw`Continuous on a closed interval, hence integrable, even though it has no elementary antiderivative.` }
        ],
        solution: String.raw`<p>Continuous functions, and bounded functions with finitely many jumps, are integrable; unbounded functions are not (<tref t="1.7"></tref>). The Dirichlet function is bounded but has lower integral 0 and upper integral 1. Having no formula for an antiderivative, as with $e^{-x^2}$, has nothing to do with integrability.</p>`
      },
      {
        id: '1.7-q4', type: 'nat', group: G1,
        origin: 'From OpenStax, Calculus Volume 2, §1.3, Exercise 195', originUrl: OS2 + '1-3-the-fundamental-theorem-of-calculus',
        stem: String.raw`<p>Evaluate $\displaystyle\int_{-2}^4 |t^2 - 2t - 3|\,dt$, to two decimal places.</p>`,
        answer: { min: 15.32, max: 15.35 },
        solution: String.raw`<p>$t^2 - 2t - 3 = (t + 1)(t - 3)$ is negative between its roots $-1$ and $3$. With $G(t) = \frac{t^3}{3} - t^2 - 3t$, split there:
$$\int_{-2}^{-1}(\cdot) - \int_{-1}^{3}(\cdot) + \int_3^4(\cdot) = \tfrac73 + \tfrac{32}{3} + \tfrac73 = \tfrac{46}{3} \approx 15.33.$$
Shortcut for the middle piece: $\int_{r_1}^{r_2}|(t - r_1)(t - r_2)|\,dt = \frac{(r_2 - r_1)^3}{6} = \frac{64}{6}$.</p>`
      },
      // ---------------------------------------------------------------- bounds, averages, limits
      {
        id: '1.7-q5', type: 'msq', group: G2, workedLabel: true,
        origin: 'GATE ST 2024, Q.47', originUrl: P24,
        stem: String.raw`<p>If $f : [-2, 2] \to \mathbb{R}$ is a continuous function, then which of the following statements is/are true?</p>`,
        options: [
          { t: String.raw`$F : [0, 2] \to \mathbb{R}$ defined by $F(x) = \int_0^x f(t)\,dt$ is differentiable on $(0, 2)$`, ok: true, why: String.raw`Fundamental theorem: $F' = f$ wherever $f$ is continuous, which is everywhere here.` },
          { t: String.raw`For any $x_1, x_2, \dots, x_{10} \in [-2, 2]$ there exists a point $x_0 \in [-2, 2]$ such that $f(x_0) = \frac{1}{10}\big(f(x_1) + f(x_2) + \dots + f(x_{10})\big)$`, ok: true, why: String.raw`The average of the ten values lies between the minimum and the maximum of $f$, and $f$ takes every value in between (intermediate value theorem).` },
          { t: String.raw`$f$ is bounded on $[-2, 2]$`, ok: true, why: String.raw`A continuous function on a closed bounded interval is bounded (and attains its bounds).` },
          { t: String.raw`If $f$ is differentiable at $0$ and $f(0) = 0$, then $\lim_{x\to 0}\frac1x\big(f(x) + f(\frac x2) + \dots + f(\frac{x}{10})\big) = 10\,f'(0)$, where $f'(0)$ is the derivative of $f$ at $0$`, why: String.raw`$\frac{f(x/k)}{x} = \frac1k\cdot\frac{f(x/k)}{x/k} \to \frac{f'(0)}{k}$, so the limit is $\big(1 + \frac12 + \dots + \frac1{10}\big)f'(0) \approx 2.93\,f'(0)$, which is not $10f'(0)$ unless $f'(0) = 0$; $f(x) = x$ is a counterexample.` }
        ],
        solution: String.raw`<p>(A) is the fundamental theorem (<tref t="1.7"></tref>). (B) and (C) are the intermediate value theorem and the boundedness of continuous functions on closed intervals, the same facts behind the mean value theorem for integrals. (D) fails: each term contributes $f'(0)/k$, giving the harmonic sum $H_{10} \approx 2.929$ times $f'(0)$. Key: A, B, C.</p>`
      },
      {
        id: '1.7-q6', type: 'nat', group: G2, workedLabel: true,
        origin: 'GATE ST 2026, Q.24', originUrl: P26,
        stem: String.raw`<p>The value of $\displaystyle\lim_{n\to\infty} n\int_{1 - \frac{1}{2n}}^{1 + \frac{1}{2n}} e^{t^2 - 1}\,dt$ equals __________ (answer in integer).</p>`,
        answer: { min: 1, max: 1 },
        solution: String.raw`<p>The interval has length $\frac1n$, so $n\int$ is the <em>average</em> of $e^{t^2 - 1}$ over an interval shrinking to $\{1\}$. By the mean value theorem for integrals (<tref t="1.7"></tref>) it equals $e^{c_n^2 - 1}$ for some $c_n$ in the interval, and $c_n \to 1$, so the limit is $e^{0} = 1$. No integration is needed, which is fortunate since $e^{t^2}$ has no elementary antiderivative.</p>`
      },
      {
        id: '1.7-q7', type: 'nat', group: G2, workedLabel: true,
        origin: 'GATE MA 2026, Q.31', originUrl: MA26,
        stem: String.raw`<p>Let $\displaystyle\alpha = \lim_{n\to\infty}\int_0^1 \frac{n^2 + (\sin e^x)^n}{7n^2 + x^8}\,dx$. The value of $14\alpha$ is equal to __________ (answer in integer).</p>`,
        answer: { min: 2, max: 2 },
        solution: String.raw`<p>Bound the integrand uniformly in $x \in [0, 1]$. Since $|\sin e^x| \le 1$ and $0 \le x^8 \le 1$,
$$\frac{n^2 - 1}{7n^2 + 1} \le \frac{n^2 + (\sin e^x)^n}{7n^2 + x^8} \le \frac{n^2 + 1}{7n^2}.$$
Integrate over an interval of length 1 (comparison, <tref t="1.7"></tref>): the integral is squeezed between two numbers that both tend to $\frac17$. So $\alpha = \frac17$ and $14\alpha = 2$.</p>`
      },
      // ---------------------------------------------------------------- differentiating integrals
      {
        id: '1.7-q8', type: 'mcq', group: G3,
        origin: 'From OpenStax, Calculus Volume 2, §1.3, Exercise 155', originUrl: OS2 + '1-3-the-fundamental-theorem-of-calculus',
        stem: String.raw`<p>$\displaystyle\frac{d}{dx}\int_{\cos x}^{1}\sqrt{1 - t^2}\,dt$ equals</p>`,
        options: [
          { t: String.raw`$|\sin x|\sin x$`, ok: true, why: String.raw`$-\sqrt{1 - \cos^2 x}\cdot(-\sin x) = |\sin x|\sin x$.` },
          { t: String.raw`$\sin^2 x$`, why: String.raw`This drops the absolute value: $\sqrt{1 - \cos^2 x} = |\sin x|$, and for $\pi < x < 2\pi$ the answer is negative.` },
          { t: String.raw`$-|\sin x|\sin x$`, why: String.raw`The variable is in the <em>lower</em> limit, which contributes $-f(\cos x)\cdot(\cos x)' = +|\sin x|\sin x$: two minus signs.` },
          { t: String.raw`$\sqrt{1 - x^2}$`, why: String.raw`This forgets that the limit is $\cos x$, not $x$, and that it is the lower limit.` }
        ],
        solution: String.raw`<p>By the rule for variable limits (<tref t="1.7"></tref>), with the variable in the lower limit $u(x) = \cos x$:
$$\frac{d}{dx}\int_{\cos x}^1 \sqrt{1 - t^2}\,dt = -\sqrt{1 - \cos^2 x}\,\cdot(-\sin x) = |\sin x|\sin x.$$</p>`
      },
      {
        id: '1.7-q9', type: 'nat', group: G3,
        origin: 'Adapted from OpenStax, Calculus Volume 2, §1.3, Exercise 157', originUrl: OS2 + '1-3-the-fundamental-theorem-of-calculus',
        stem: String.raw`<p>Let $F(x) = \displaystyle\int_1^{x^2}\frac{\sqrt t}{1 + t}\,dt$. Find $F'(-2)$.</p>`,
        answer: { min: -1.61, max: -1.59 },
        solution: String.raw`<p>$F'(x) = \frac{\sqrt{x^2}}{1 + x^2}\cdot 2x = \frac{2x|x|}{1 + x^2}$ (<tref t="1.7"></tref>). At $x = -2$: $\frac{2(-2)(2)}{5} = -\frac85 = -1.6$. Writing $\sqrt{x^2} = x$ gives $+1.6$, the wrong sign.</p>`
      },
      {
        id: '1.7-q10', type: 'nat', group: G3,
        origin: 'Adapted from OpenStax, Calculus Volume 2, §1.3, Exercise 159', originUrl: OS2 + '1-3-the-fundamental-theorem-of-calculus',
        stem: String.raw`<p>Let $G(x) = \displaystyle\int_1^{e^x}\ln(u^2)\,du$. Find $G'(1)$, to two decimal places.</p>`,
        answer: { min: 5.42, max: 5.45 },
        solution: String.raw`<p>$G'(x) = \ln\big((e^x)^2\big)\cdot e^x = 2xe^x$, so $G'(1) = 2e \approx 5.4366$ (<tref t="1.7"></tref>).</p>`
      },
      {
        id: '1.7-q11', type: 'mcq', group: G3, workedLabel: true,
        origin: 'IIT JAM MS 2016, Q.29', originUrl: J16,
        stem: String.raw`<p>Let $g : [0, 2] \to \mathbb{R}$ be defined by
$$g(x) = \int_0^x (x - t)e^t\,dt.$$
The area between the curve $y = g''(x)$ and the $x$-axis over the interval $[0, 2]$ is</p>`,
        options: [
          { t: String.raw`$e^2 - 1$`, ok: true, why: String.raw`$g'' = e^x$, and $\int_0^2 e^x\,dx = e^2 - 1$.` },
          { t: String.raw`$2(e^2 - 1)$`, why: String.raw`This would follow from $g'' = 2e^x$; differentiating $x\int_0^x e^t\,dt$ correctly gives $g'' = e^x$.` },
          { t: String.raw`$4(e^2 - 1)$`, why: String.raw`An extra factor appears only if the product rule is mishandled.` },
          { t: String.raw`$8(e^2 - 1)$`, why: String.raw`An extra factor appears only if the product rule is mishandled.` }
        ],
        solution: String.raw`<p>Take $x$ out of the integral first (<tref t="1.7"></tref>): $g(x) = x\int_0^x e^t\,dt - \int_0^x te^t\,dt$. Then
$$g'(x) = \int_0^x e^t\,dt + xe^x - xe^x = e^x - 1, \qquad g''(x) = e^x.$$
Since $e^x > 0$, the area is $\int_0^2 e^x\,dx = e^2 - 1$. (Directly: $g(x) = e^x - 1 - x$.)</p>`
      },
      {
        id: '1.7-q12', type: 'mcq', group: G3, workedLabel: true,
        origin: 'IIT JAM MS 2018, Q.15', originUrl: J18,
        stem: String.raw`<p>Let $f : [0, 3] \to \mathbb{R}$ be defined by
$$f(x) = \begin{cases} 0, & 0 \le x < 1, \\ e^{x^2} - e, & 1 \le x < 2, \\ e^{x^2} + 1, & 2 \le x \le 3. \end{cases}$$
Now, define $F : [0, 3] \to \mathbb{R}$ by $F(0) = 0$ and $F(x) = \int_0^x f(t)\,dt$ for $0 < x \le 3$. Then</p>`,
        options: [
          { t: String.raw`$F$ is differentiable at $x = 1$ and $F'(1) = 0$`, ok: true, why: String.raw`At $x = 1$ both pieces give 0 ($e^{1} - e = 0$), so $f$ is continuous there and $F'(1) = f(1) = 0$.` },
          { t: String.raw`$F$ is differentiable at $x = 2$ and $F'(2) = 0$`, why: String.raw`$f$ jumps at 2, from $e^4 - e$ to $e^4 + 1$; the one-sided derivatives of $F$ are these two values, so $F$ has a corner.` },
          { t: String.raw`$F$ is not differentiable at $x = 1$`, why: String.raw`$f$ is continuous at 1, so $F$ is differentiable there.` },
          { t: String.raw`$F$ is differentiable at $x = 2$ and $F'(2) = 1$`, why: String.raw`$F$ is not differentiable at 2: the left and right derivatives are $e^4 - e$ and $e^4 + 1$.` }
        ],
        solution: String.raw`<p>$F'(x_0) = f(x_0)$ wherever $f$ is continuous; at a jump of $f$, $F$ has one-sided derivatives equal to the one-sided limits of $f$ (<tref t="1.7"></tref>). At $x = 1$ the formulas agree: $0 = e^{1} - e$. At $x = 2$ they do not: $e^4 - e \ne e^4 + 1$. So only (A) holds.</p>`
      },
      {
        id: '1.7-q13', type: 'mcq', group: G3, workedLabel: true,
        origin: 'GATE ST 2025, Q.11', originUrl: P25,
        stem: String.raw`<p>Let $f : [0, \infty) \to [0, \infty)$ be a differentiable function with $f(x) > 0$ for all $x > 0$, and $f(0) = 0$. Further, $f$ satisfies
$$\big(f(x)\big)^2 = \int_0^x \Big(\big(f(t)\big)^2 + f(t)\Big)\,dt, \qquad x > 0.$$
Then which one of the following options is correct?</p>`,
        options: [
          { t: String.raw`$0 < f(2) \le 1$`, why: String.raw`$f(2) = e - 1 \approx 1.718$.` },
          { t: String.raw`$1 < f(2) \le 2$`, ok: true, why: String.raw`$f(x) = e^{x/2} - 1$, so $f(2) = e - 1 \approx 1.718$.` },
          { t: String.raw`$2 < f(2) \le 3$`, why: String.raw`$f(2) = e - 1 < 2$.` },
          { t: String.raw`$3 < f(2) \le 4$`, why: String.raw`$f(2) = e - 1 < 2$.` }
        ],
        solution: String.raw`<p>Differentiate both sides (<tref t="1.7"></tref>): $2ff' = f^2 + f$. For $x > 0$, $f > 0$, so divide by $f$: $f' = \frac{f + 1}{2}$. Then $(f + 1)' = \frac12(f + 1)$, so $f + 1 = Ce^{x/2}$, and $f(0) = 0$ gives $C = 1$. Hence $f(x) = e^{x/2} - 1$ and $f(2) = e - 1 \approx 1.718$.</p>`
      },
      {
        id: '1.7-q14', type: 'mcq', group: G3, workedLabel: true,
        origin: 'GATE ST 2026, Q.11', originUrl: P26,
        stem: String.raw`<p>Consider the polynomial $p(t) = t(t - 1)(t - 2)$ and define
$$F(x) = \int_{1/2}^x \frac{1}{p(t)}\,dt, \qquad x \in \big[\tfrac12, 1\big).$$
Which of the following statements is correct?</p>`,
        options: [
          { t: String.raw`$F$ is strictly decreasing`, why: String.raw`$F' = 1/p > 0$ on $[\frac12, 1)$.` },
          { t: String.raw`$F$ is strictly increasing`, ok: true, why: String.raw`For $\frac12 \le t < 1$: $t > 0$, $t - 1 < 0$, $t - 2 < 0$, so $p(t) > 0$ and $F'(x) = 1/p(x) > 0$.` },
          { t: String.raw`$\lim_{x\to 1}F(x)$ exists`, why: String.raw`Near $t = 1$, $p(t) \approx -(t - 1) = 1 - t$, so $1/p$ behaves like $1/(1 - t)$, which is not integrable up to 1: $F(x) \to \infty$.` },
          { t: String.raw`$F'\big(\frac34\big) = 1$`, why: String.raw`$p\big(\frac34\big) = \frac34\cdot\big(-\frac14\big)\cdot\big(-\frac54\big) = \frac{15}{64}$, so $F'\big(\frac34\big) = \frac{64}{15}$.` }
        ],
        solution: String.raw`<p>$1/p$ is continuous on $[\frac12, 1)$, so $F'(x) = 1/p(x)$ there (<tref t="1.7"></tref>), and the sign of $p$ settles (A) and (B). Near $t = 1$ the integrand behaves like $\frac{1}{1 - t}$, a p-integral with $p = 1$ at a finite point, so $F$ grows without bound and (C) fails.</p>`
      },
      // ---------------------------------------------------------------- substitution
      {
        id: '1.7-q15', type: 'nat', group: G4,
        origin: 'From OpenStax, Calculus Volume 2, §1.5, Exercise 297', originUrl: OS2 + '1-5-substitution',
        stem: String.raw`<p>Evaluate $\displaystyle\int_0^{\pi/4}\frac{\sin\theta}{\cos^4\theta}\,d\theta$, to three decimal places.</p>`,
        answer: { min: 0.608, max: 0.611 },
        solution: String.raw`<p>Let $u = \cos\theta$, $du = -\sin\theta\,d\theta$; the limits become $1$ and $\frac{1}{\sqrt2}$ (<tref t="1.7"></tref>):
$$\int_{1/\sqrt2}^1 u^{-4}\,du = \Big[-\frac{1}{3u^3}\Big]_{1/\sqrt2}^1 = \frac{2\sqrt2 - 1}{3} \approx 0.6095.$$</p>`
      },
      {
        id: '1.7-q16', type: 'mcq', group: G4,
        origin: 'Adapted from OpenStax, Calculus Volume 2, §1.5, Exercise 271', originUrl: OS2 + '1-5-substitution',
        stem: String.raw`<p>$\displaystyle\int_0^1 x(1 - x)^{99}\,dx$ equals</p>`,
        options: [
          { t: String.raw`$\dfrac{1}{10100}$`, ok: true, why: String.raw`$\frac{1}{100} - \frac{1}{101} = \frac{1}{100\cdot 101}$; or $B(2, 100) = \frac{1!\,99!}{101!}$.` },
          { t: String.raw`$\dfrac{1}{100}$`, why: String.raw`That is $\int_0^1 (1 - x)^{99}\,dx$; the factor $x$ is missing.` },
          { t: String.raw`$\dfrac{1}{9900}$`, why: String.raw`This is $\frac{1}{99\cdot 100}$; the exponents after substitution are 100 and 101.` },
          { t: String.raw`$\dfrac{1}{101}$`, why: String.raw`Only one of the two terms after substitution.` }
        ],
        solution: String.raw`<p>Substitute $u = 1 - x$, so $x = 1 - u$ and the limits swap (<tref t="1.7"></tref>):
$$\int_0^1 (1 - u)u^{99}\,du = \frac{1}{100} - \frac{1}{101} = \frac{1}{10100}.$$
It is also the beta integral $B(2, 100) = \frac{\Gamma(2)\Gamma(100)}{\Gamma(102)} = \frac{1}{101\cdot 100}$.</p>`
      },
      {
        id: '1.7-q17', type: 'mcq', group: G4,
        origin: 'Adapted from OpenStax, Calculus Volume 2, §1.5, Exercise 305', originUrl: OS2 + '1-5-substitution',
        stem: String.raw`<p>A student evaluates $\displaystyle\int_0^2 \frac{x}{1 - x^2}\,dx$ with $u = 1 - x^2$ and obtains $-\frac12\int_1^{-3}\frac{du}{u} = -\frac12\ln 3$. Which statement is correct?</p>`,
        options: [
          { t: String.raw`The answer is wrong: the integrand is not continuous on $[0, 2]$, and the integral diverges`, ok: true, why: String.raw`At $x = 1$ the integrand behaves like $\frac{1}{2(1 - x)}$, a p-integral with $p = 1$, which diverges.` },
          { t: String.raw`The answer is right`, why: String.raw`The substitution theorem needs $f$ continuous on the range of $u$, which here passes through $u = 0$ where $1/u$ blows up.` },
          { t: String.raw`The answer should be $+\frac12\ln 3$`, why: String.raw`No finite value is correct: the integral diverges at $x = 1$.` },
          { t: String.raw`The answer should be $0$, by symmetry about $x = 1$`, why: String.raw`Each side of $x = 1$ diverges on its own, and a divergent piece cannot be cancelled.` }
        ],
        solution: String.raw`<p>The substitution rule requires the integrand to be continuous on the whole interval (<tref t="1.7"></tref>). Here it blows up at $x = 1$. Splitting there, $\int_0^1 \frac{x}{1 - x^2}\,dx = \lim_{b \uparrow 1}\big[-\frac12\ln(1 - x^2)\big]_0^b = \infty$, so the integral diverges. OpenStax's answer: "No, because the integrand is discontinuous at $x = 1$."</p>`
      },
      // ---------------------------------------------------------------- parts
      {
        id: '1.7-q18', type: 'nat', group: G5,
        origin: 'From OpenStax, Calculus Volume 2, §3.1, Exercise 39', originUrl: OS2 + '3-1-integration-by-parts',
        stem: String.raw`<p>Evaluate $\displaystyle\int_0^1 xe^{-2x}\,dx$, to four decimal places.</p>`,
        answer: { min: 0.1480, max: 0.1490 },
        solution: String.raw`<p>Parts with $u = x$, $dv = e^{-2x}dx$, $v = -\frac12e^{-2x}$ (<tref t="1.7"></tref>):
$$\Big[-\tfrac x2e^{-2x}\Big]_0^1 + \tfrac12\int_0^1 e^{-2x}\,dx = -\tfrac12e^{-2} + \tfrac14(1 - e^{-2}) = \tfrac14 - \tfrac{3}{4e^2} \approx 0.1485.$$</p>`
      },
      {
        id: '1.7-q19', type: 'nat', group: G5,
        origin: 'From OpenStax, Calculus Volume 2, §3.1, Exercise 45', originUrl: OS2 + '3-1-integration-by-parts',
        stem: String.raw`<p>Evaluate $\displaystyle\int_0^{\pi/2} x^2\sin x\,dx$, to three decimal places.</p>`,
        answer: { min: 1.140, max: 1.143 },
        solution: String.raw`<p>Parts twice, or the tabular scheme: differentiate $x^2 \to 2x \to 2 \to 0$, integrate $\sin x \to -\cos x \to -\sin x \to \cos x$, alternate signs (<tref t="1.7"></tref>):
$$\Big[-x^2\cos x + 2x\sin x + 2\cos x\Big]_0^{\pi/2} = (0 + \pi + 0) - (0 + 0 + 2) = \pi - 2 \approx 1.1416.$$</p>`
      },
      {
        id: '1.7-q20', type: 'nat', group: G5,
        origin: 'From OpenStax, Calculus Volume 2, §3.1, Exercise 41', originUrl: OS2 + '3-1-integration-by-parts',
        stem: String.raw`<p>Evaluate $\displaystyle\int_1^e \ln(x^2)\,dx$.</p>`,
        answer: { min: 1.99, max: 2.01 },
        solution: String.raw`<p>$\ln(x^2) = 2\ln x$ for $x > 0$, and parts with $u = \ln x$, $dv = dx$ gives $\int\ln x\,dx = x\ln x - x$ (<tref t="1.7"></tref>). So the integral is $2\big[x\ln x - x\big]_1^e = 2\big(0 - (-1)\big) = 2$.</p>`
      },
      {
        id: '1.7-q21', type: 'nat', group: G5,
        origin: 'Adapted from OpenStax, Calculus Volume 2, §3.1, Exercise 19', originUrl: OS2 + '3-1-integration-by-parts',
        stem: String.raw`<p>Evaluate $\displaystyle\int_0^\pi e^x\sin x\,dx$, to two decimal places.</p>`,
        answer: { min: 12.05, max: 12.09 },
        solution: String.raw`<p>Parts twice brings the integral back (<tref t="1.7"></tref>). With $I = \int e^x\sin x\,dx$: $I = -e^x\cos x + \int e^x\cos x\,dx = -e^x\cos x + e^x\sin x - I$, so $I = \frac12e^x(\sin x - \cos x)$. Then
$$\int_0^\pi e^x\sin x\,dx = \tfrac12\big[e^\pi(0 + 1) - (0 - 1)\big] = \frac{e^\pi + 1}{2} \approx 12.07.$$</p>`
      },
      // ---------------------------------------------------------------- trig and partial fractions
      {
        id: '1.7-q22', type: 'mcq', group: G6,
        origin: 'From OpenStax, Calculus Volume 2, §3.2, Exercise 105', originUrl: OS2 + '3-2-trigonometric-integrals',
        stem: String.raw`<p>$\displaystyle\int_0^\pi \cos(99x)\sin(101x)\,dx$ equals</p>`,
        options: [
          { t: String.raw`$0$`, ok: true, why: String.raw`Product to sum gives $\frac12[\sin 200x + \sin 2x]$, and each integrates to 0 over $[0, \pi]$.` },
          { t: String.raw`$\dfrac{\pi}{2}$`, why: String.raw`$\frac\pi2$ is $\int_0^\pi \sin^2 nx\,dx$, which needs equal frequencies in a product of two sines.` },
          { t: String.raw`$\dfrac{1}{100}$`, why: String.raw`$\int_0^\pi \sin(2kx)\,dx = \frac{1 - \cos 2k\pi}{2k} = 0$ for every whole number $k$.` },
          { t: String.raw`$\dfrac{1}{200}$`, why: String.raw`$\int_0^\pi \sin 200x\,dx = \frac{1 - \cos 200\pi}{200} = 0$, since $\cos 200\pi = 1$; no term survives.` }
        ],
        solution: String.raw`<p>$\cos A\sin B = \frac12[\sin(A + B) - \sin(A - B)]$ with $A = 99x$, $B = 101x$ gives $\frac12[\sin 200x + \sin 2x]$ (<tref t="1.7"></tref>). Over $[0, \pi]$, $\sin 2kx$ completes $k$ full periods, so each term integrates to 0.</p>`
      },
      {
        id: '1.7-q23', type: 'nat', group: G6,
        origin: 'From OpenStax, Calculus Volume 2, §3.2, Exercise 111', originUrl: OS2 + '3-2-trigonometric-integrals',
        stem: String.raw`<p>Evaluate $\displaystyle\int_0^{\pi/2}\sqrt{1 - \cos 2x}\,dx$, to three decimal places.</p>`,
        answer: { min: 1.413, max: 1.416 },
        solution: String.raw`<p>$1 - \cos 2x = 2\sin^2 x$, so the integrand is $\sqrt2\,|\sin x| = \sqrt2\sin x$ on $[0, \frac\pi2]$ (<tref t="1.7"></tref>). The integral is $\sqrt2\big[-\cos x\big]_0^{\pi/2} = \sqrt2 \approx 1.414$. On $[0, \pi]$ the absolute value would matter.</p>`
      },
      {
        id: '1.7-q24', type: 'nat', group: G6,
        origin: 'From OpenStax, Calculus Volume 2, §3.3, Exercise 165', originUrl: OS2 + '3-3-trigonometric-substitution',
        stem: String.raw`<p>Evaluate $\displaystyle\int_{-3}^3\sqrt{9 - x^2}\,dx$, to two decimal places. (No calculation is needed.)</p>`,
        answer: { min: 14.12, max: 14.15 },
        solution: String.raw`<p>The graph of $y = \sqrt{9 - x^2}$ is the upper half of the circle of radius 3, so the integral is the area of a half-disc, $\frac12\pi\cdot 3^2 = \frac{9\pi}{2} \approx 14.137$. The substitution $x = 3\sin\theta$ gives the same: $9\int_{-\pi/2}^{\pi/2}\cos^2\theta\,d\theta = \frac{9\pi}{2}$ (<tref t="1.7"></tref>).</p>`
      },
      {
        id: '1.7-q25', type: 'nat', group: G6,
        origin: 'Adapted from OpenStax, Calculus Volume 2, §3.4, Exercise 197', originUrl: OS2 + '3-4-partial-fractions',
        stem: String.raw`<p>Evaluate $\displaystyle\int_3^4\frac{3x}{x^2 + 2x - 8}\,dx$, to three decimal places.</p>`,
        answer: { min: 0.958, max: 0.962 },
        solution: String.raw`<p>$x^2 + 2x - 8 = (x - 2)(x + 4)$. Cover-up: $\frac{3x}{(x - 2)(x + 4)} = \frac{A}{x - 2} + \frac{B}{x + 4}$ with $A = \frac{6}{6} = 1$ and $B = \frac{-12}{-6} = 2$ (<tref t="1.7"></tref>). So
$$\Big[\ln|x - 2| + 2\ln|x + 4|\Big]_3^4 = \ln 2 + 2\ln\tfrac87 \approx 0.6931 + 0.2671 = 0.9602.$$</p>`
      },
      {
        id: '1.7-q26', type: 'nat', group: G6,
        origin: 'Adapted from OpenStax, Calculus Volume 2, §3.4, Exercise 203', originUrl: OS2 + '3-4-partial-fractions',
        stem: String.raw`<p>Evaluate $\displaystyle\int_1^2\frac{2 - x}{x^2 + x}\,dx$, to three decimal places.</p>`,
        answer: { min: 0.168, max: 0.172 },
        solution: String.raw`<p>$\frac{2 - x}{x(x + 1)} = \frac{2}{x} - \frac{3}{x + 1}$ by cover-up (at $x = 0$: $2$; at $x = -1$: $\frac{3}{-1}$) (<tref t="1.7"></tref>). So
$$\Big[2\ln x - 3\ln(x + 1)\Big]_1^2 = 2\ln 2 - 3\ln 3 + 3\ln 2 = 5\ln 2 - 3\ln 3 \approx 0.1699.$$</p>`
      },
      // ---------------------------------------------------------------- symmetry
      {
        id: '1.7-q27', type: 'mcq', group: G7,
        origin: 'From OpenStax, Calculus Volume 2, §3.2, Exercise 115', originUrl: OS2 + '3-2-trigonometric-integrals',
        stem: String.raw`<p>The average value of $f(x) = \sin^2 x\cos^3 x$ over $[-\pi, \pi]$ is</p>`,
        options: [
          { t: String.raw`$0$`, ok: true, why: String.raw`Under $x \mapsto \pi - x$, $\sin^2$ is unchanged and $\cos^3$ changes sign, so the integral over $[0, \pi]$ is 0; $f$ is even, so the integral over $[-\pi, \pi]$ is twice that.` },
          { t: String.raw`$\dfrac{4}{15\pi}$`, why: String.raw`This is the average over $[0, \frac\pi2]$ only, where $\cos x \ge 0$: $\frac{2/15}{\pi/2}$. On $[\frac\pi2, \pi]$ the integrand is negative and cancels that part exactly.` },
          { t: String.raw`$\dfrac{1}{8}$`, why: String.raw`$\frac18$ is the average of $\sin^2 x\cos^2 x$, a different function; the odd power of cosine changes the answer.` },
          { t: String.raw`It cannot be found without computing an antiderivative`, why: String.raw`Symmetry settles it in one line.` }
        ],
        solution: String.raw`<p>$f$ is even, so the average over $[-\pi, \pi]$ is the average over $[0, \pi]$. The reflection $x \mapsto \pi - x$ (<tref t="1.7"></tref>) sends $f$ to $\sin^2 x\,(-\cos x)^3 = -f(x)$, so $\int_0^\pi f = -\int_0^\pi f = 0$. (Or: $u = \sin x$ gives $\int (u^2 - u^4)\,du$ between equal limits.)</p>`
      },
      {
        id: '1.7-q28', type: 'msq', group: G7,
        origin: 'Adapted from OpenStax, Calculus Volume 2, §3.7, Exercises 367 and 383, and §1.4 (Rule: Integrals of Even and Odd Functions)',
        originUrl: OS2 + '3-7-improper-integrals',
        stem: String.raw`<p>Each integrand below is an odd function. Which of the integrals equal 0?</p>`,
        options: [
          { t: String.raw`$\displaystyle\int_{-\infty}^\infty \frac{x}{(x^2 + 1)^2}\,dx$`, ok: true, why: String.raw`Each tail converges ($\int_0^\infty = \frac12$), so the integral is $\frac12 - \frac12 = 0$.` },
          { t: String.raw`$\displaystyle\int_{-\infty}^\infty \frac{x}{x^2 + 1}\,dx$`, why: String.raw`$\int_0^M \frac{x}{x^2 + 1}\,dx = \frac12\ln(1 + M^2) \to \infty$: the integral diverges, so it is not 0.` },
          { t: String.raw`$\displaystyle\int_{-1}^1 \frac{dx}{x^3}$`, why: String.raw`$\int_0^1 x^{-3}\,dx$ diverges ($p = 3 \ge 1$ at 0), so the integral diverges.` },
          { t: String.raw`$\displaystyle\int_{-2}^2 x^3\cos x\,dx$`, ok: true, why: String.raw`A proper integral of a continuous odd function over a symmetric interval is 0.` }
        ],
        solution: String.raw`<p>The odd-function rule needs the integral to exist (<tref t="1.7"></tref>). For an improper integral, check that each tail, or each side of a singular point, converges on its own; only then does symmetry give 0. (A) converges because the integrand decays like $x^{-3}$; (B) decays like $x^{-1}$ and diverges; (C) blows up like $x^{-3}$ at 0 and diverges.</p>`
      },
      // ---------------------------------------------------------------- gamma and beta
      {
        id: '1.7-q29', type: 'nat', group: G8, workedLabel: true,
        origin: 'IIT JAM MS 2018, Q.44', originUrl: J18,
        stem: String.raw`<p>Let
$$J = \frac1\pi\int_0^1 t^{-1/2}(1 - t)^{3/2}\,dt.$$
Then the value of $J$ equals __________</p>`,
        answer: { min: 0.35, max: 0.40 },
        solution: String.raw`<p>It is a beta integral with $a = \frac12$, $b = \frac52$ (<tref t="1.7"></tref>, <tref t="4.4"></tref>):
$$J = \frac1\pi B\big(\tfrac12, \tfrac52\big) = \frac1\pi\cdot\frac{\Gamma(\frac12)\Gamma(\frac52)}{\Gamma(3)} = \frac1\pi\cdot\frac{\sqrt\pi\cdot\frac34\sqrt\pi}{2} = \frac38 = 0.375.$$</p>`
      },
      {
        id: '1.7-q30', type: 'nat', group: G8,
        origin: 'Adapted from MIT 18.01 (Fall 2006), Lecture 35, Example 10', originUrl: MIT + 'lec35/',
        stem: String.raw`<p>Evaluate $\displaystyle\int_0^\infty x^4e^{-2x}\,dx$.</p>`,
        answer: { min: 0.749, max: 0.751 },
        solution: String.raw`<p>Gamma shortcut (<tref t="1.7"></tref>): $\int_0^\infty x^ne^{-\lambda x}\,dx = \frac{n!}{\lambda^{n+1}}$, so the integral is $\frac{4!}{2^5} = \frac{24}{32} = 0.75$. Four rounds of integration by parts give the same number.</p>`
      },
      {
        id: '1.7-q31', type: 'nat', group: G8,
        origin: 'Adapted from MIT 18.01 (Fall 2006), Lecture 35, Example 3', originUrl: MIT + 'lec35/',
        stem: String.raw`<p>Given $\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt\pi}{2}$, evaluate $\displaystyle\int_0^\infty x^2e^{-x^2}\,dx$, to three decimal places.</p>`,
        answer: { min: 0.442, max: 0.445 },
        solution: String.raw`<p>Parts with $u = x$, $dv = xe^{-x^2}dx$, $v = -\frac12e^{-x^2}$: the boundary term vanishes and the integral is $\frac12\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt\pi}{4} \approx 0.4431$. Or substitute $u = x^2$: $\frac12\int_0^\infty u^{1/2}e^{-u}\,du = \frac12\Gamma(\frac32) = \frac{\sqrt\pi}{4}$ (<tref t="1.7"></tref>).</p>`
      },
      {
        id: '1.7-q32', type: 'mcq', group: G8,
        origin: 'Adapted from MIT 18.01 (Fall 2006), Lecture 26, Example 3', originUrl: MIT + 'lec26/',
        stem: String.raw`<p>$\displaystyle\int_0^{\pi/2}\sin^2 x\cos^2 x\,dx$ equals</p>`,
        options: [
          { t: String.raw`$\dfrac{\pi}{16}$`, ok: true, why: String.raw`$\sin^2 x\cos^2 x = \frac14\sin^2 2x$, whose average is $\frac18$; times the length $\frac\pi2$.` },
          { t: String.raw`$\dfrac{\pi}{8}$`, why: String.raw`This uses $\sin^2 x\cos^2 x = \frac12\sin^2 2x$; the factor is $\frac14$, since $\sin x\cos x = \frac12\sin 2x$.` },
          { t: String.raw`$\dfrac{\pi}{32}$`, why: String.raw`This halves the correct answer, perhaps by averaging $\sin^2 2x$ as $\frac14$ instead of $\frac12$.` },
          { t: String.raw`$\dfrac{3\pi}{16}$`, why: String.raw`$\frac{3\pi}{16}$ is $\int_0^{\pi/2}\sin^4 x\,dx$, a different integral.` }
        ],
        solution: String.raw`<p>MIT's shortcut: $\sin x\cos x = \frac12\sin 2x$, so the integrand is $\frac14\sin^2 2x = \frac18(1 - \cos 4x)$, and the integral is $\frac18\cdot\frac\pi2 = \frac\pi{16}$. Beta shortcut (<tref t="1.7"></tref>): $\frac12B\big(\frac32, \frac32\big) = \frac12\cdot\frac{\Gamma(\frac32)^2}{\Gamma(3)} = \frac12\cdot\frac{\pi/4}{2} = \frac{\pi}{16}$.</p>`
      },
      // ---------------------------------------------------------------- improper: evaluate or diverge
      {
        id: '1.7-q33', type: 'nat', group: G9,
        origin: 'From OpenStax, Calculus Volume 2, §3.7, Exercise 351', originUrl: OS2 + '3-7-improper-integrals',
        stem: String.raw`<p>Evaluate $\displaystyle\int_1^\infty xe^{-x}\,dx$, to three decimal places.</p>`,
        answer: { min: 0.734, max: 0.737 },
        solution: String.raw`<p>An antiderivative is $-(x + 1)e^{-x}$, and $(M + 1)e^{-M} \to 0$ (<tref t="1.7"></tref>). So the integral is $0 + 2e^{-1} = \frac2e \approx 0.7358$. In probability terms: if $X \sim \text{Exp}(1)$, this is $E(X;\,X > 1)$.</p>`
      },
      {
        id: '1.7-q34', type: 'nat', group: G9,
        origin: 'From OpenStax, Calculus Volume 2, §3.7, Exercise 357', originUrl: OS2 + '3-7-improper-integrals',
        stem: String.raw`<p>Evaluate $\displaystyle\int_0^1\frac{\ln x}{\sqrt x}\,dx$.</p>`,
        answer: { min: -4.01, max: -3.99 },
        solution: String.raw`<p>The integrand is unbounded at 0, so take $\int_\varepsilon^1$ (<tref t="1.7"></tref>). Parts with $u = \ln x$, $dv = x^{-1/2}dx$, $v = 2\sqrt x$:
$$\int_\varepsilon^1 \frac{\ln x}{\sqrt x}\,dx = \big[2\sqrt x\ln x\big]_\varepsilon^1 - \int_\varepsilon^1 \frac{2}{\sqrt x}\,dx = -2\sqrt\varepsilon\ln\varepsilon - 4(1 - \sqrt\varepsilon) \to -4,$$
since $\sqrt\varepsilon\ln\varepsilon \to 0$.</p>`
      },
      {
        id: '1.7-q35', type: 'nat', group: G9,
        origin: 'From OpenStax, Calculus Volume 2, §3.7, Exercise 393', originUrl: OS2 + '3-7-improper-integrals',
        stem: String.raw`<p>Evaluate $\displaystyle\int_2^\infty\frac{dx}{(x^2 - 1)^{3/2}}$, to three decimal places.</p>`,
        answer: { min: 0.153, max: 0.156 },
        solution: String.raw`<p>With $x = \sec\theta$, $dx = \sec\theta\tan\theta\,d\theta$ and $(x^2 - 1)^{3/2} = \tan^3\theta$, the integrand becomes $\frac{\sec\theta}{\tan^2\theta} = \frac{\cos\theta}{\sin^2\theta}$, with antiderivative $-\frac{1}{\sin\theta} = -\frac{x}{\sqrt{x^2 - 1}}$ (<tref t="1.7"></tref>). As $x \to \infty$ this tends to $-1$, and at $x = 2$ it is $-\frac{2}{\sqrt3}$. So the integral is $-1 + \frac{2}{\sqrt3} \approx 0.1547$.</p>`
      },
      {
        id: '1.7-q36', type: 'mcq', group: G9,
        origin: 'From OpenStax, Calculus Volume 2, §3.7, Exercise 361', originUrl: OS2 + '3-7-improper-integrals',
        stem: String.raw`<p>$\displaystyle\int_{-2}^2\frac{dx}{(1 + x)^2}$</p>`,
        options: [
          { t: String.raw`diverges`, ok: true, why: String.raw`The integrand blows up at $x = -1$ like $(x + 1)^{-2}$, a p-integral with $p = 2 \ge 1$ at a finite point.` },
          { t: String.raw`equals $-\dfrac43$`, why: String.raw`This is $\big[-\frac{1}{1 + x}\big]_{-2}^{2}$, an antiderivative used across a point where the integrand is not defined. A positive integrand cannot have a negative integral.` },
          { t: String.raw`equals $\dfrac43$`, why: String.raw`There is no finite value; flipping the sign of the illegal computation does not repair it.` },
          { t: String.raw`equals $\dfrac23$`, why: String.raw`There is no finite value: the piece from $-1$ to $2$ alone is infinite.` }
        ],
        solution: String.raw`<p>Split at the trouble point $x = -1$ (<tref t="1.7"></tref>): $\int_{-1}^2 \frac{dx}{(1 + x)^2} = \lim_{\varepsilon\downarrow 0}\Big[\frac{1}{\varepsilon} - \frac13\Big] = \infty$. One divergent piece is enough: the integral diverges.</p>`
      },
      {
        id: '1.7-q37', type: 'mcq', group: G9,
        origin: 'Adapted from OpenStax, Calculus Volume 2, §1.5, Exercise 315', originUrl: OS2 + '1-5-substitution',
        stem: String.raw`<p>Let $a > 0$ and $g(t) = \dfrac{t}{(1 - t^2)^a}$ for $0 \le t < 1$. For which $a$ does $\displaystyle\lim_{x\to 1^-}\int_0^x g(t)\,dt$ exist as a finite number, and what is it?</p>`,
        options: [
          { t: String.raw`For $0 < a < 1$; the limit is $\dfrac{1}{2(1 - a)}$`, ok: true, why: String.raw`With $u = 1 - t^2$ the integral is $\frac12\int_{1-x^2}^1 u^{-a}\,du$, a p-integral at 0 that converges exactly when $a < 1$, to $\frac{1}{2(1 - a)}$.` },
          { t: String.raw`For every $a > 0$; the limit is $\dfrac{1}{2(1 - a)}$`, why: String.raw`For $a \ge 1$ the integral of $u^{-a}$ near 0 diverges, and for $a > 1$ the formula would even be negative.` },
          { t: String.raw`For $0 < a < 1$; the limit is $\dfrac{1}{1 - a}$`, why: String.raw`The factor $\frac12$ from $du = -2t\,dt$ is missing.` },
          { t: String.raw`For $a > 1$; the limit is $\dfrac{1}{2(a - 1)}$`, why: String.raw`That is the condition for convergence at <em>infinity</em>; here the trouble is at a finite point ($u = 0$), where the condition is reversed.` }
        ],
        solution: String.raw`<p>Substitute $u = 1 - t^2$, $du = -2t\,dt$ (<tref t="1.7"></tref>):
$$\int_0^x g(t)\,dt = \frac12\int_{1 - x^2}^1 u^{-a}\,du = \frac{1 - (1 - x^2)^{1-a}}{2(1 - a)} \quad (a \ne 1).$$
As $x \to 1$, $(1 - x^2)^{1-a} \to 0$ when $a < 1$ and $\to \infty$ when $a > 1$; for $a = 1$ the integral is $-\frac12\ln(1 - x^2) \to \infty$.</p>`
      },
      {
        id: '1.7-q38', type: 'nat', group: G9,
        origin: 'From OpenStax, Calculus Volume 2, §3.7, Exercises 406–407', originUrl: OS2 + '3-7-improper-integrals',
        stem: String.raw`<p>Let $f(x) = 7e^{-7x}$ for $x \ge 0$ and $f(x) = 0$ for $x < 0$. Then $\int_{-\infty}^\infty f(x)\,dx = 1$, so $f$ is a probability density. If a random variable $X$ has density $f$, find $P(0 \le X \le 0.3)$, to four decimal places.</p>`,
        answer: { min: 0.8770, max: 0.8780 },
        solution: String.raw`<p>$\int_0^\infty 7e^{-7x}\,dx = \big[-e^{-7x}\big]_0^\infty = 1$ (<tref t="1.7"></tref>), and
$$P(0 \le X \le 0.3) = \int_0^{0.3}7e^{-7x}\,dx = 1 - e^{-2.1} \approx 0.8775.$$
This is the exponential distribution with rate 7 (<tref t="4.3"></tref>).</p>`
      },
      // ---------------------------------------------------------------- convergence tests
      {
        id: '1.7-q39', type: 'msq', group: G10,
        origin: 'Adapted from OpenStax, Calculus Volume 2, §3.7, Exercises 353, 373, 375 and 379', originUrl: OS2 + '3-7-improper-integrals',
        stem: String.raw`<p>Which of the following improper integrals converge?</p>`,
        options: [
          { t: String.raw`$\displaystyle\int_1^\infty \frac{dx}{\sqrt{x^3 + 1}}$`, ok: true, why: String.raw`$\frac{1}{\sqrt{x^3 + 1}} \le x^{-3/2}$, and $\int_1^\infty x^{-3/2}\,dx = 2$.` },
          { t: String.raw`$\displaystyle\int_1^\infty \frac{dx}{\sqrt x + 1}$`, why: String.raw`For $x \ge 1$, $\sqrt x + 1 \le 2\sqrt x$, so the integrand is at least $\frac{1}{2\sqrt x}$, whose integral diverges ($p = \frac12$).` },
          { t: String.raw`$\displaystyle\int_0^1 \frac{dx}{x^\pi}$`, why: String.raw`At 0 a p-integral needs $p < 1$; here $p = \pi$.` },
          { t: String.raw`$\displaystyle\int_{-1}^1 \frac{dx}{\sqrt{1 - x^2}}$`, ok: true, why: String.raw`Near $x = \pm1$ the integrand behaves like $\frac{1}{\sqrt2}|1 \mp x|^{-1/2}$, with $p = \frac12 < 1$; the value is $[\sin^{-1}x]_{-1}^1 = \pi$.` }
        ],
        solution: String.raw`<p>Locate the trouble points and compare with powers (<tref t="1.7"></tref>). At infinity, decay like $x^{-3/2}$ converges and $x^{-1/2}$ diverges. At a finite point, growth like $|x - c|^{-1/2}$ converges and $x^{-\pi}$ diverges. In (D) there are two trouble points; each end converges.</p>`
      },
      {
        id: '1.7-q40', type: 'msq', group: G10,
        origin: 'Adapted from MIT 18.01 (Fall 2006), Lecture 35, Examples 4–9', originUrl: MIT + 'lec35/',
        stem: String.raw`<p>Which of the following integrals over $(0, \infty)$ converge?</p>`,
        options: [
          { t: String.raw`$\displaystyle\int_0^\infty e^{-x^3}\,dx$`, ok: true, why: String.raw`For $x \ge 1$, $e^{-x^3} \le e^{-x}$, and $\int_1^\infty e^{-x}\,dx$ is finite; $[0, 1]$ is a proper integral.` },
          { t: String.raw`$\displaystyle\int_0^\infty \frac{x + 10}{x^2 + 1}\,dx$`, why: String.raw`The ratio of the integrand to $\frac1x$ tends to 1, and $\int_1^\infty \frac{dx}{x}$ diverges; by limit comparison so does this.` },
          { t: String.raw`$\displaystyle\int_0^\infty \frac{dx}{\sqrt{x^3 + 1}}$`, ok: true, why: String.raw`Split at 1: $[0, 1]$ is proper, and on $[1, \infty)$ the integrand is at most $x^{-3/2}$.` },
          { t: String.raw`$\displaystyle\int_0^\infty \frac{dx}{x^p}$ for some $p > 0$`, why: String.raw`At infinity it needs $p > 1$ and at 0 it needs $p < 1$; no $p$ does both.` }
        ],
        solution: String.raw`<p>These are MIT's examples (<tref t="1.7"></tref>). (A) compares with an exponential, (B) uses limit comparison with $\frac1x$, (C) needs a split at 1 because $x^{-3/2}$ is not integrable near 0, and (D) is the p-test at both ends.</p>`
      },
      // ---------------------------------------------------------------- areas and volumes
      {
        id: '1.7-q41', type: 'mcq', group: G11, workedLabel: true,
        origin: 'GATE ST 2023, Q.11', originUrl: P23,
        stem: String.raw`<p>The area of the region bounded by the parabola $x = -y^2$ and the line $y = x + 2$ equals</p>`,
        options: [
          { t: String.raw`$\dfrac32$`, why: String.raw`The curves meet at $y = -2$ and $y = 1$, an interval of length 3, so the area is $\frac{3^3}{6} = \frac92$.` },
          { t: String.raw`$\dfrac72$`, why: String.raw`The curves meet at $y = -2$ and $y = 1$, an interval of length 3, so the area is $\frac{3^3}{6} = \frac92$.` },
          { t: String.raw`$\dfrac92$`, ok: true, why: String.raw`$\int_{-2}^1 \big(-y^2 - (y - 2)\big)\,dy = \frac92$.` },
          { t: String.raw`$9$`, why: String.raw`This is twice the area, as if the formula were $\frac{(r_2 - r_1)^3}{3}$.` }
        ],
        solution: String.raw`<p>Slice horizontally (<tref t="1.7"></tref>). The parabola is $x = -y^2$ and the line is $x = y - 2$; they meet where $-y^2 = y - 2$, at $y = -2$ and $y = 1$. Between them the parabola is to the right. The area is
$$\int_{-2}^1\big(-y^2 - y + 2\big)\,dy = \frac{(1 - (-2))^3}{6} = \frac92.$$</p>`
      },
      {
        id: '1.7-q42', type: 'nat', group: G11, workedLabel: true,
        origin: 'IIT JAM MS 2026, Q.51', originUrl: J26,
        stem: String.raw`<p>The area of the region in the first quadrant that is bounded by the parabola $y^2 = 36x$, the line $y = 3x - 9$ and the $x$-axis equals __________ (in integer).</p>`,
        answer: { min: 54, max: 54 },
        solution: String.raw`<p>Slice horizontally: the parabola is $x = \frac{y^2}{36}$ (on the left) and the line is $x = \frac{y + 9}{3}$ (on the right) (<tref t="1.7"></tref>). They meet where $y^2 = 12y + 108$, so $y = 18$ in the first quadrant. The area is
$$\int_0^{18}\Big(\frac{y + 9}{3} - \frac{y^2}{36}\Big)\,dy = 54 + 54 - 54 = 54.$$
Slicing vertically needs two pieces, because the lower boundary changes from the $x$-axis to the line at $x = 3$.</p>`
      },
      {
        id: '1.7-q43', type: 'mcq', group: G11, workedLabel: true,
        origin: 'IIT JAM MS 2016, Q.3', originUrl: J16,
        stem: String.raw`<p>Let $m > 1$. The volume of the solid generated by revolving the region between the $y$-axis and the curve $xy = 4$, $1 \le y \le m$, about the $y$-axis is $15\pi$. The value of $m$ is</p>`,
        options: [
          { t: String.raw`$14$`, why: String.raw`$16\pi\big(1 - \frac1{14}\big) \ne 15\pi$.` },
          { t: String.raw`$15$`, why: String.raw`$16\pi\big(1 - \frac1{15}\big) \ne 15\pi$.` },
          { t: String.raw`$16$`, ok: true, why: String.raw`$16\pi\big(1 - \frac1m\big) = 15\pi$ gives $m = 16$.` },
          { t: String.raw`$17$`, why: String.raw`$16\pi\big(1 - \frac1{17}\big) \ne 15\pi$.` }
        ],
        solution: String.raw`<p>Revolving about the $y$-axis, slice horizontally: the disc at height $y$ has radius $x = \frac4y$ (<tref t="1.7"></tref>). The volume is
$$\pi\int_1^m \frac{16}{y^2}\,dy = 16\pi\Big(1 - \frac1m\Big) = 15\pi \quad\Rightarrow\quad m = 16.$$</p>`
      },
      {
        id: '1.7-q44', type: 'mcq', group: G11, workedLabel: true,
        origin: 'IIT JAM MS 2026, Q.15', originUrl: J26,
        stem: String.raw`<p>The bounded region enclosed by the curve $y = x^2 + 2$ and the line $y = 4x - 1$ is revolved about the $x$-axis to generate a solid. The volume of the generated solid equals</p>`,
        options: [
          { t: String.raw`$\dfrac{88}{5}\pi$`, ok: true, why: String.raw`Washers: $\pi\int_1^3\big[(4x - 1)^2 - (x^2 + 2)^2\big]\,dx = \frac{88\pi}{5}$.` },
          { t: String.raw`$\dfrac{84}{5}\pi$`, why: String.raw`The washer integral is $\frac{88\pi}{5}$.` },
          { t: String.raw`$\dfrac{82}{5}\pi$`, why: String.raw`The washer integral is $\frac{88\pi}{5}$.` },
          { t: String.raw`$\dfrac{92}{5}\pi$`, why: String.raw`The washer integral is $\frac{88\pi}{5}$.` }
        ],
        solution: String.raw`<p>The curves meet where $x^2 - 4x + 3 = 0$, at $x = 1$ and $x = 3$, and the line is on top between them (<tref t="1.7"></tref>). Washers have outer radius $4x - 1$ and inner radius $x^2 + 2$:
$$\pi\int_1^3\big[(4x - 1)^2 - (x^2 + 2)^2\big]\,dx = \pi\int_1^3\big(-x^4 + 12x^2 - 8x - 3\big)\,dx = \frac{88\pi}{5}.$$
Squaring the difference of the radii, $(4x - 1 - x^2 - 2)^2$, is the classic slip: washers subtract areas, not radii.</p>`
      }
    ]
  });
})();
