/* Topic quiz 3.5. */
GST.addQuiz({
  id: 'topic:3.5',
  questions: [
    {
      id: '3.5-q1', type: 'mcq',
      origin: 'Adapted from Penn State STAT 414, Lesson 9, §9.3 Finding Distributions, Example 9.4',
      originUrl: 'https://online.stat.psu.edu/stat414/Lesson09.html#finding-distributions',
      stem: String.raw`<p>A random variable $X$ has moment generating function
$$M_X(t) = \tfrac{1}{10} e^{t} + \tfrac{2}{10} e^{2t} + \tfrac{3}{10} e^{3t} + \tfrac{4}{10} e^{4t}, \qquad t \in \R.$$
What is $P(X \ge 3)$?</p>`,
      options: [
        { t: '0.7', val: 0.7, ok: true, why: String.raw`$P(X = 3) + P(X = 4) = 0.3 + 0.4$.` },
        { t: '0.3', val: 0.3, why: String.raw`This is $P(X = 3)$ alone; "$\ge 3$" also includes $X = 4$.` },
        { t: '0.4', val: 0.4, why: String.raw`This is $P(X = 4) = P(X > 3)$; it leaves out $X = 3$.` },
        { t: '0.9', val: 0.9, why: String.raw`This is $P(X \ge 2)$.` }
      ],
      solution: String.raw`<p>A discrete variable with $P(X = x_i) = p_i$ has MGF $\sum_i p_i e^{t x_i}$. The given function has exactly this form with values $1, 2, 3, 4$ and probabilities $0.1, 0.2, 0.3, 0.4$, which are non-negative and add to 1. By uniqueness of the MGF (it is finite for all $t$), this <em>is</em> the distribution of $X$. Hence $P(X \ge 3) = 0.3 + 0.4 = 0.7$.</p>`
    },
    {
      id: '3.5-q2', type: 'nat',
      origin: 'From Penn State STAT 414, Lesson 9, §9.4 Moment Generating Functions (worked MGF and Additional Practice Problems)',
      originUrl: 'https://online.stat.psu.edu/stat414/Lesson09.html#moment-generating-functions',
      stem: String.raw`<p>A random variable $Y$ has moment generating function
$$M_Y(t) = \frac{e^t}{4 - 3e^t}, \qquad t < -\ln(0.75).$$
Find $\Var(Y)$.</p>`,
      answer: { min: 12, max: 12 },
      solution: String.raw`<p><em>Differentiate.</em> Write $M(t) = e^t (4 - 3e^t)^{-1}$. By the product and chain rules,
$$M'(t) = e^t (4 - 3e^t)^{-1} + 3e^{2t} (4 - 3e^t)^{-2}.$$
At $t = 0$, $4 - 3e^0 = 1$, so $E(Y) = M'(0) = 1 + 3 = 4$.</p>
<p>Differentiating again,
$$M''(t) = e^t (4 - 3e^t)^{-1} + 3e^{2t}(4 - 3e^t)^{-2} + 6e^{2t}(4 - 3e^t)^{-2} + 18 e^{3t} (4 - 3e^t)^{-3},$$
so $E(Y^2) = M''(0) = 1 + 3 + 6 + 18 = 28$.</p>
<p><em>Variance.</em> $\Var(Y) = 28 - 4^2 = 12$.</p>
<p><em>Second way.</em> Dividing top and bottom by 4, $M_Y(t) = \dfrac{\tfrac14 e^t}{1 - \tfrac34 e^t} = G(e^t)$ with $G(s) = \dfrac{ps}{1 - (1-p)s}$ and $p = \tfrac14$: the PGF of the number of trials to the first success. By uniqueness $Y$ has that distribution, and $\Var(Y) = (1 - p)/p^2 = \tfrac{3/4}{1/16} = 12$.</p>`
    },
    {
      id: '3.5-q3', type: 'nat',
      origin: 'From Siegrist, Random Services, Generating Functions, Examples and Applications: Dice (third exercise)',
      originUrl: 'https://www.randomservices.org/random/expect/Generating.html#Examples',
      stem: String.raw`<p>A random variable $Y$ has probability generating function
$$G_Y(s) = \left(\tfrac{2}{5} s + \tfrac{3}{10} s^2 + \tfrac{1}{5} s^3 + \tfrac{1}{10} s^4\right)^5, \qquad s \in \R.$$
Find $\Var(Y)$.</p>`,
      answer: { min: 5, max: 5 },
      solution: String.raw`<p>Let $H(s) = \tfrac{2}{5} s + \tfrac{3}{10} s^2 + \tfrac{1}{5} s^3 + \tfrac{1}{10} s^4$, so $G = H^5$ and $H(1) = 1$. Then
$$H'(1) = \tfrac25 + \tfrac{6}{10} + \tfrac35 + \tfrac{4}{10} = 2, \qquad H''(1) = \tfrac{6}{10} + \tfrac{6}{5} + \tfrac{12}{10} = 3.$$
<em>Derivatives of $G$.</em> $G' = 5H^4 H'$ and $G'' = 20 H^3 (H')^2 + 5 H^4 H''$. At $s = 1$:
$$G'(1) = 5 \cdot 2 = 10, \qquad G''(1) = 20 \cdot 4 + 5 \cdot 3 = 95.$$
<em>Variance.</em> $\Var(Y) = G''(1) + G'(1) - [G'(1)]^2 = 95 + 10 - 100 = 5$.</p>
<p><em>Interpretation.</em> $H$ is the PGF of one throw of a four-sided die with $P(1) = 0.4$, $P(2) = 0.3$, $P(3) = 0.2$, $P(4) = 0.1$, so $Y$ is the total of five independent throws. One throw has mean $H'(1) = 2$ and variance $H''(1) + H'(1) - H'(1)^2 = 3 + 2 - 4 = 1$, and five throws give variance 5, in agreement.</p>`
    },
    {
      id: '3.5-q4', type: 'msq',
      origin: 'Adapted from Siegrist, Random Services, Generating Functions: basic theory (#pgf6, #mgf6, the inversion theorem) and The Pareto Distribution (#par)',
      originUrl: 'https://www.randomservices.org/random/expect/Generating.html#mgf',
      stem: String.raw`<p>Which of the following statements are true? Here $M_X$ denotes the moment generating function of $X$ and $G_N$ the probability generating function of a variable $N$ with values in $\{0, 1, 2, \dots\}$.</p>`,
      options: [
        { t: String.raw`If $M_X(t) = M_Y(t) < \infty$ for all $t \in (-h, h)$, for some $h > 0$, then $X$ and $Y$ have the same distribution.`, ok: true,
          why: String.raw`This is the uniqueness theorem for MGFs.` },
        { t: String.raw`If $E(X)$ is finite, then $M_X(t)$ is finite for all $t$ in some interval $(-h, h)$ with $h > 0$.`,
          why: String.raw`False. The Pareto density $f(x) = 2/x^3$ on $[1, \infty)$ has $E(X) = 2$, but $E(X^2) = \infty$, and an MGF finite near 0 would make every moment finite. Directly, $\int_1^\infty e^{tx}\, 2x^{-3}\, dx = \infty$ for every $t > 0$.` },
        { t: String.raw`If $G_N$ has radius of convergence greater than 1, then $\Var(N) = G_N''(1) - [G_N'(1)]^2$.`,
          why: String.raw`False: $G_N''(1) = E[N(N-1)]$, so the correct formula is $G_N''(1) + G_N'(1) - [G_N'(1)]^2$. For a fair die the given formula yields $\tfrac{35}{3} - \tfrac{49}{4} = -\tfrac{7}{12} < 0$.` },
        { t: String.raw`$M_{3 - 2X}(t) = e^{3t} M_X(-2t)$ for every real $t$.`, ok: true,
          why: String.raw`$e^{t(3 - 2X)} = e^{3t} e^{(-2t)X}$; take expectations.` }
      ],
      solution: String.raw`<p>(A) is uniqueness: an MGF finite on an open interval around 0 determines the distribution. (B) fails because an MGF finite near 0 forces all moments to be finite; a variable with a finite mean and an infinite second moment is a counterexample. (C) confuses the factorial moment $E[N(N-1)]$ with $E(N^2)$. (D) is the rule $M_{a + bX}(t) = e^{at} M_X(bt)$ with $a = 3$, $b = -2$.</p>`
    },
    {
      id: '3.5-q5', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, Generating Functions, The Poisson Distribution (#poi1) and the even-value formula (#pgf4)',
      originUrl: 'https://www.randomservices.org/random/expect/Generating.html#poi',
      stem: String.raw`<p>A random variable $N$ has PMF $P(N = n) = e^{-2} \dfrac{2^n}{n!}$ for $n = 0, 1, 2, \dots$ Find the probability that $N$ is even, rounded to three decimal places.</p>`,
      answer: { min: 0.509, max: 0.510 },
      solution: String.raw`<p><em>The PGF.</em> By the exponential series, for every real $s$,
$$G_N(s) = \sum_{n=0}^{\infty} e^{-2} \frac{2^n}{n!} s^n = e^{-2} e^{2s} = e^{2(s - 1)}.$$</p>
<p><em>Pick out the even terms.</em> Adding the series at $s = 1$ and $s = -1$ (both converge absolutely), the odd terms cancel:
$$G_N(1) + G_N(-1) = \sum_n p(n)\,[1 + (-1)^n] = 2 \sum_{k} p(2k) = 2\,P(N \text{ even}).$$
So
$$P(N \text{ even}) = \frac{1 + G_N(-1)}{2} = \frac{1 + e^{-4}}{2} = \frac{1 + 0.018316}{2} = 0.509158 \approx 0.509.$$</p>
<p>Summing $e^{-2}(1 + \tfrac{4}{2!} + \tfrac{16}{4!} + \cdots)$ directly gives $e^{-2}\cosh 2$, the same number.</p>`
    },
    {
      id: '3.5-q6', type: 'msq',
      origin: 'Adapted from Siegrist, Random Services, Generating Functions: the Cauchy distribution (moment generating and characteristic functions)',
      originUrl: 'https://www.randomservices.org/random/expect/Generating.html#cau',
      stem: String.raw`<p>$X$ has the standard Cauchy density $f(x) = \dfrac{1}{\pi(1 + x^2)}$, $x \in \R$, and its characteristic function is $\varphi_X(t) = e^{-|t|}$. Which of the following statements are true?</p>`,
      options: [
        { t: String.raw`The moment generating function $M_X(t) = E\big(e^{tX}\big)$ is infinite for every $t \ne 0$`, ok: true,
          why: String.raw`For $t > 0$, $e^{tx}$ grows faster than $\pi(1 + x^2)$, so $\int_0^\infty \frac{e^{tx}}{\pi(1 + x^2)}\,dx = \infty$; for $t < 0$ the same happens on $(-\infty, 0)$.` },
        { t: String.raw`$\varphi_X$ is not differentiable at $t = 0$`, ok: true,
          why: String.raw`$e^{-|t|}$ has slope $-1$ to the right of 0 and $+1$ to the left. This fits the theorem: if $E|X|$ were finite, $\varphi_X$ would be differentiable at 0 with $\varphi_X'(0) = i\,E(X)$.` },
        { t: String.raw`Since $\varphi_X(t)$ is finite for every $t$, $E(X)$ exists`,
          why: String.raw`Every random variable has a characteristic function, because $|e^{itX}| = 1$. Here $\int_0^\infty x f(x)\,dx = \infty$ and $\int_{-\infty}^0 x f(x)\,dx = -\infty$, so $E(X)$ does not exist.` },
        { t: String.raw`If $X$ and $Y$ are independent standard Cauchy variables, then $\tfrac12(X + Y)$ is again standard Cauchy`, ok: true,
          why: String.raw`$\varphi_{(X+Y)/2}(t) = \varphi_X(t/2)\,\varphi_Y(t/2) = e^{-|t|/2}\, e^{-|t|/2} = e^{-|t|}$, and the characteristic function determines the distribution.` }
      ],
      solution: String.raw`<p>The Cauchy distribution has no mean, so its moment generating function is infinite away from 0 and gives no information. The characteristic function always exists (<tref t="3.5"></tref>), and here it is $e^{-|t|}$.</p>
<p>The corner of $e^{-|t|}$ at 0 is consistent with the moments part of the theorem: a finite $E|X|$ would make $\varphi_X$ differentiable at 0.</p>
<p>For the average, use the scaling rule $\varphi_{bX}(t) = \varphi_X(bt)$ with $b = \tfrac12$ and the product rule for independent sums, then uniqueness. Averaging two Cauchy variables does not reduce the spread at all, which is one reason the law of large numbers needs a finite mean.</p>`
    },
    {
      id: '3.5-q7', type: 'nat',
      origin: 'Adapted from Jagannathan, EE5110 Lecture 26, Example 1 (the characteristic function of an exponential variable) and Theorem 26.4 (moments from the characteristic function)',
      originUrl: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      stem: String.raw`<p>$X$ is exponential with rate 2, with density $f(x) = 2e^{-2x}$ for $x > 0$. Find its characteristic function $\varphi_X(t) = E\big(e^{itX}\big)$ and use it to find $\Var(X)$.</p>`,
      answer: { min: 0.25, max: 0.25 },
      solution: String.raw`<p><em>The characteristic function.</em>
$$\varphi_X(t) = \int_0^\infty 2e^{-2x} e^{itx}\,dx = \int_0^\infty 2e^{-(2 - it)x}\,dx = \frac{2}{2 - it},$$
since $|e^{-(2 - it)x}| = e^{-2x} \to 0$ as $x \to \infty$.</p>
<p><em>Moments.</em> All moments of $X$ are finite, so $\varphi_X^{(n)}(0) = i^n E(X^n)$ (<tref t="3.5"></tref>). Differentiating,
$$\varphi_X'(t) = \frac{2i}{(2 - it)^2}, \qquad \varphi_X''(t) = \frac{-4}{(2 - it)^3}.$$
So $\varphi_X'(0) = \tfrac{i}{2}$, giving $E(X) = \tfrac12$, and $\varphi_X''(0) = -\tfrac12 = i^2 E(X^2)$, giving $E(X^2) = \tfrac12$.</p>
<p>Hence $\Var(X) = \tfrac12 - \tfrac14 = 0.25$, which matches $1/\lambda^2$ for rate $\lambda = 2$.</p>`
    }
  ]
});
