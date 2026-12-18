/* Topic quiz 3.7. */
GST.addQuiz({
  id: 'topic:3.7',
  questions: [
    {
      id: '3.7-q1', type: 'mcq',
      origin: 'Adapted from Grinstead and Snell, Introduction to Probability, §8.1, Exercise 1',
      originUrl: 'https://math.dartmouth.edu/~prob/prob/prob.pdf',
      stem: String.raw`<p>A fair coin is tossed 100 times. The number of heads $S$ has mean 50 and standard deviation 5. What upper bound does Chebyshev's inequality give for $P(|S - 50| \ge 15)$?</p>`,
      options: [
        { t: String.raw`$\tfrac19$`, val: 1 / 9, ok: true, why: String.raw`$15 = 3\sigma$, and $1/k^2 = 1/9$.` },
        { t: String.raw`$\tfrac13$`, val: 1 / 3, why: String.raw`This uses $1/k$ instead of $1/k^2$.` },
        { t: String.raw`$\tfrac89$`, val: 8 / 9, why: String.raw`This is the Chebyshev lower bound for the complementary event $|S - 50| < 15$.` },
        { t: String.raw`$\tfrac{1}{18}$`, val: 1 / 18, why: String.raw`This halves the bound, as if it applied to one tail only. Chebyshev's inequality bounds both tails together and gives no such halving in general.` }
      ],
      solution: String.raw`<p>With $\sigma = 5$, a deviation of 15 is $k = 3$ standard deviations. Chebyshev's inequality gives
$$P(|S - 50| \ge 15) = P(|S - \mu| \ge 3\sigma) \le \frac{1}{3^2} = \frac19 \approx 0.111.$$
(The exact binomial probability is far smaller, about 0.0035; the bound uses only the mean and variance.)</p>`
    },
    {
      id: '3.7-q2', type: 'nat',
      origin: 'From Grinstead and Snell, Introduction to Probability, §8.1, Exercise 5',
      originUrl: 'https://math.dartmouth.edu/~prob/prob/prob.pdf',
      stem: String.raw`<p>A random variable $X$ has $E(X) = 0$ and $\Var(X) = 1$; nothing else is known. What is the smallest integer $k$ for which Chebyshev's inequality guarantees $P(|X| \ge k) \le 0.01$?</p>`,
      answer: { min: 10, max: 10 },
      solution: String.raw`<p>Chebyshev's inequality gives $P(|X| \ge k) \le \frac{1}{k^2}$. We need $\frac{1}{k^2} \le 0.01$, that is $k^2 \ge 100$, so $k \ge 10$. For $k = 9$ the bound is $\frac{1}{81} \approx 0.0123 > 0.01$, so it does not guarantee the requirement. The smallest integer is $k = 10$.</p>
<p>No better $k$ can be guaranteed from the mean and variance alone: for the three-point distribution with $P(X = \pm 9) = \frac{1}{162}$ and $P(X = 0) = \frac{80}{81}$, the variance is 1 and $P(|X| \ge 9) = \frac{1}{81} > 0.01$.</p>`
    },
    {
      id: '3.7-q3', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, Variance, Examples: The Exponential Distribution (true value and Chebyshev bound at k standard deviations)',
      originUrl: 'https://www.randomservices.org/random/expect/Variance.html#chb',
      stem: String.raw`<p>$X$ has density $f(x) = r e^{-rx}$ for $x > 0$, where $r > 0$. Find the exact value of $P\big(|X - \mu| \ge 2\sigma\big)$, where $\mu$ and $\sigma$ are the mean and standard deviation of $X$. Give three decimal places.</p>`,
      answer: { min: 0.049, max: 0.051 },
      solution: String.raw`<p><em>Mean and standard deviation</em> (<tref t="3.4"></tref>): $\mu = \sigma = \frac1r$.</p>
<p><em>The event.</em> $|X - \tfrac1r| \ge \tfrac2r$ means $X \ge \tfrac3r$ or $X \le -\tfrac1r$. The second is impossible since $X > 0$. So
$$P(|X - \mu| \ge 2\sigma) = P\left(X \ge \tfrac3r\right) = e^{-r \cdot 3/r} = e^{-3} \approx 0.0498.$$
The answer does not depend on $r$. Chebyshev's bound is $\frac14$, five times larger.</p>`
    },
    {
      id: '3.7-q4', type: 'msq',
      origin: 'Adapted from Siegrist, Random Services, Additional Properties: Jensen\'s inequality (#jen1) and the examples on the Pareto distribution and the arithmetic and geometric means',
      originUrl: 'https://www.randomservices.org/random/expect/Properties2.html#jen',
      stem: String.raw`<p>Which of the following hold for every random variable $X$ satisfying the stated condition, provided all the expectations involved are finite?</p>`,
      options: [
        { t: String.raw`$E(X^2) \ge [E(X)]^2$`, ok: true,
          why: String.raw`Jensen with the convex $g(x) = x^2$; equivalently $\Var(X) \ge 0$.` },
        { t: String.raw`If $X > 0$, then $E(\ln X) \ge \ln E(X)$.`,
          why: String.raw`$\ln$ is concave, so the inequality goes the other way: $E(\ln X) \le \ln E(X)$. For $X$ equal to $1$ or $e^2$ with probability $\tfrac12$ each, $E(\ln X) = 1$ but $\ln E(X) = \ln\frac{1 + e^2}{2} \approx 1.43$.` },
        { t: String.raw`$E(e^{X}) \ge e^{E(X)}$`, ok: true,
          why: String.raw`Jensen with the convex $g(x) = e^x$.` },
        { t: String.raw`If $X > 0$, then $E(\sqrt{X}) \le \sqrt{E(X)}$.`, ok: true,
          why: String.raw`$\sqrt{x}$ is concave on $(0, \infty)$ ($g'' = -\tfrac14 x^{-3/2} < 0$), so Jensen's inequality is reversed.` }
      ],
      solution: String.raw`<p>Jensen's inequality: $E[g(X)] \ge g(E X)$ for convex $g$, and $\le$ for concave $g$. Here $x^2$ and $e^x$ are convex ($g'' > 0$), while $\ln x$ and $\sqrt x$ are concave on $(0, \infty)$ ($g'' < 0$). So (A), (C) and (D) hold, and (B) has the inequality reversed.</p>`
    },
    {
      id: '3.7-q5', type: 'msq',
      origin: 'Adapted from Grinstead and Snell, Introduction to Probability, §8.1, Exercises 9 and 10',
      originUrl: 'https://math.dartmouth.edu/~prob/prob/prob.pdf',
      stem: String.raw`<p>$X$ takes values in $\{0, 1, 2, \dots\}$ with $E(X) = 1$ and $\Var(X) = 1$; nothing else is known. Which of the following are guaranteed?</p>`,
      options: [
        { t: String.raw`$P(X \ge 11) \le 0.01$`, ok: true,
          why: String.raw`$X \ge 11$ implies $|X - 1| \ge 10$, and Chebyshev gives $P(|X - 1| \ge 10) \le \frac{1}{100}$.` },
        { t: String.raw`$P(X \ge 11) \le \tfrac{1}{11}$`, ok: true,
          why: String.raw`Markov's inequality: $P(X \ge 11) \le E(X)/11$. (Weaker than (A), but true.)` },
        { t: String.raw`$P(X \ge 3) \le \tfrac14$`, ok: true,
          why: String.raw`$X \ge 3$ implies $|X - 1| \ge 2$, and Chebyshev gives $P(|X - 1| \ge 2) \le \frac14$.` },
        { t: String.raw`$P(X \ge 2) \le \tfrac14$`,
          why: String.raw`Not guaranteed. If $X$ is 0 or 2 with probability $\tfrac12$ each, then $E(X) = 1$, $\Var(X) = 1$ and $P(X \ge 2) = \tfrac12$. Chebyshev with $k = 1$ gives only the useless bound 1.` }
      ],
      solution: String.raw`<p>Turn each one-sided event into a two-sided deviation from the mean 1, then apply Chebyshev's inequality $P(|X - 1| \ge t) \le 1/t^2$:</p>
<ul>
<li>$\{X \ge 11\} \subseteq \{|X - 1| \ge 10\}$, bound $\frac{1}{100}$.</li>
<li>$\{X \ge 3\} \subseteq \{|X - 1| \ge 2\}$, bound $\frac14$.</li>
<li>$\{X \ge 2\} \subseteq \{|X - 1| \ge 1\}$, bound $1$: no information.</li>
</ul>
<p>Markov's inequality also applies, since $X \ge 0$: $P(X \ge 11) \le \frac{1}{11}$. For (D) the two-point distribution on $\{0, 2\}$ is a counterexample.</p>`
    },
    {
      id: '3.7-q6', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, Generating Functions, The Poisson Distribution (the exercise on Chernoff bounds for the Poisson distribution)',
      originUrl: 'https://www.randomservices.org/random/expect/Generating.html#poi',
      stem: String.raw`<p>$N$ has the Poisson distribution with mean 2, so its MGF is $M_N(s) = \exp\big(2(e^s - 1)\big)$. Find the best Chernoff bound $\inf_{s > 0} e^{-6s} M_N(s)$ for $P(N \ge 6)$, to three decimal places.</p>`,
      answer: { min: 0.074, max: 0.076 },
      solution: String.raw`<p><em>Optimise.</em> Minimise the logarithm $h(s) = -6s + 2(e^s - 1)$. Then $h'(s) = -6 + 2e^s = 0$ gives $e^s = 3$, that is $s = \ln 3 > 0$, and $h'' = 2e^s > 0$, so this is the minimum.</p>
<p><em>Evaluate.</em> $h(\ln 3) = -6 \ln 3 + 2(3 - 1) = 4 - 6\ln 3$, so the bound is
$$e^{4}\, 3^{-6} = \frac{e^4}{729} \approx 0.0749.$$</p>
<p>The exact value is $P(N \ge 6) \approx 0.0166$. Markov's inequality gives only $\frac{2}{6} \approx 0.333$ and Chebyshev's gives $P(|N - 2| \ge 4) \le \frac{2}{16} = 0.125$ (<tref t="3.7"></tref>).</p>`
    }
  ]
});
