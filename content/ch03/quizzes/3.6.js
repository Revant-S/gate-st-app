/* Topic quiz 3.6. */
GST.addQuiz({
  id: 'topic:3.6',
  questions: [
    {
      id: '3.6-q1', type: 'mcq',
      origin: 'Adapted from Siegrist, Random Services, Distribution and Quantile Functions, Logistic Distribution (#log1)',
      originUrl: 'https://www.randomservices.org/random/dist/CDF.html#log1',
      stem: String.raw`<p>A random variable $X$ has CDF $F(x) = \dfrac{e^x}{1 + e^x}$ for all real $x$. What is its interquartile range $\xi_{3/4} - \xi_{1/4}$?</p>`,
      options: [
        { t: String.raw`$2 \ln 3$`, val: 2 * Math.log(3), ok: true, why: String.raw`$\xi_{3/4} = \ln 3$ and $\xi_{1/4} = -\ln 3$.` },
        { t: String.raw`$\ln 3$`, val: Math.log(3), why: String.raw`This is only $\xi_{3/4} - \xi_{1/2}$, the distance from the median to the third quartile.` },
        { t: String.raw`$\tfrac12$`, val: 0.5, why: String.raw`This is $F(\xi_{3/4}) - F(\xi_{1/4})$, a difference of probabilities, not of quantiles.` },
        { t: String.raw`$e^{3/4} - e^{1/4}$`, val: Math.exp(0.75) - Math.exp(0.25), why: String.raw`This substitutes the orders $\tfrac34$ and $\tfrac14$ into $e^x$ instead of solving $F(x) = p$ for $x$.` }
      ],
      solution: String.raw`<p>$F$ is continuous and strictly increasing, so $\xi_p$ solves $\frac{e^x}{1 + e^x} = p$. Then $e^x = p(1 + e^x)$, so $e^x(1 - p) = p$ and
$$\xi_p = \ln \frac{p}{1 - p}.$$
Hence $\xi_{3/4} = \ln 3$, $\xi_{1/4} = \ln \tfrac13 = -\ln 3$, and the interquartile range is $2\ln 3 \approx 2.197$.</p>`
    },
    {
      id: '3.6-q2', type: 'nat',
      origin: 'From Penn State STAT 414, Lesson 14, §14.3 Finding Percentiles, Example 14.9',
      originUrl: 'https://online.stat.psu.edu/stat414/Lesson14.html#finding-percentiles',
      stem: String.raw`<p>$X$ has density $f(x) = \tfrac12 (x + 1)$ for $-1 < x < 1$. Find the 64th percentile of $X$.</p>`,
      answer: { min: 0.6, max: 0.6 },
      solution: String.raw`<p><em>CDF.</em> For $-1 < x < 1$,
$$F(x) = \int_{-1}^{x} \tfrac12 (t + 1)\,dt = \tfrac14 (x + 1)^2.$$
<em>Solve $F(x) = 0.64$.</em> $(x + 1)^2 = 2.56$, so $x + 1 = \pm 1.6$ and $x = 0.6$ or $x = -2.6$. Only $0.6$ lies in the support $(-1, 1)$, where the formula for $F$ is valid; so $\xi_{0.64} = 0.6$.</p>`
    },
    {
      id: '3.6-q3', type: 'msq',
      origin: 'Adapted from Siegrist, Random Services, Distribution and Quantile Functions, Examples: Distributions of Different Types (first exercise)',
      originUrl: 'https://www.randomservices.org/random/dist/CDF.html#qnt',
      stem: String.raw`<p>$X$ has PMF $P(X = 1) = 0.1$, $P(X = 1.5) = 0.2$, $P(X = 2) = 0.3$, $P(X = 2.5) = 0.3$, $P(X = 3) = 0.1$. With $\xi_p = \min\{x : F(x) \ge p\}$, which statements are true?</p>`,
      options: [
        { t: String.raw`$\xi_{1/2} = 2$`, ok: true,
          why: String.raw`$F(1.5) = 0.3 < 0.5 \le F(2) = 0.6$, so the first $x$ with $F(x) \ge 0.5$ is 2.` },
        { t: String.raw`$2.5$ is a quantile of order $0.6$.`, ok: true,
          why: String.raw`$F(2.5^-) = 0.6 \le 0.6 \le F(2.5) = 0.9$. (So is 2, and every point between: the quantiles of order 0.6 form $[2, 2.5]$.)` },
        { t: String.raw`$\xi_{0.3} = 2$`,
          why: String.raw`$F(1.5) = 0.3 \ge 0.3$ already, so $\xi_{0.3} = 1.5$.` },
        { t: String.raw`$\xi_p = 2$ for every $p$ with $0.3 \le p \le 0.6$.`,
          why: String.raw`It holds for $0.3 < p \le 0.6$, but at the end point $p = 0.3$ we get $\xi_{0.3} = 1.5$. The quantile function is continuous from the left, so its flat stretches are half-open on the left.` }
      ],
      solution: String.raw`<p>The CDF is $F = 0, 0.1, 0.3, 0.6, 0.9, 1$ on $(-\infty, 1)$, $[1, 1.5)$, $[1.5, 2)$, $[2, 2.5)$, $[2.5, 3)$, $[3, \infty)$. The quantile function reads this table sideways:
$$\xi_p = 1 \ (0 < p \le 0.1), \quad 1.5 \ (0.1 < p \le 0.3), \quad 2 \ (0.3 < p \le 0.6), \quad 2.5 \ (0.6 < p \le 0.9), \quad 3 \ (0.9 < p < 1).$$
(A) and (B) are true, (C) and (D) fail at the boundary $p = 0.3$.</p>`
    },
    {
      id: '3.6-q4', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, Transformations of Random Variables, Beta Distributions (#beta1, part c)',
      originUrl: 'https://www.randomservices.org/random/dist/Transformations.html#beta',
      stem: String.raw`<p>$X$ has density $f(x) = 3x^2$ for $0 < x < 1$, and $W = 1/X$. Find the value of the density of $W$ at $w = 2$.</p>`,
      answer: { min: 0.187, max: 0.188 },
      solution: String.raw`<p>$g(x) = 1/x$ is continuously differentiable on $(0, 1)$ with $g'(x) = -1/x^2 < 0$, and maps $(0, 1)$ onto $(1, \infty)$. The inverse is $h(w) = 1/w$, with $|h'(w)| = 1/w^2$. By the change of variables theorem,
$$f_W(w) = 3\left(\frac1w\right)^2 \cdot \frac{1}{w^2} = \frac{3}{w^4}, \qquad w > 1.$$
So $f_W(2) = \frac{3}{16} = 0.1875$.</p>
<p>Check: $\int_1^\infty 3w^{-4}\,dw = \big[-w^{-3}\big]_1^\infty = 1$.</p>`
    },
    {
      id: '3.6-q5', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, Transformations of Random Variables, Uniform Distributions (#uni0, part c), extended to a quantile',
      originUrl: 'https://www.randomservices.org/random/dist/Transformations.html#uni0',
      stem: String.raw`<p>$X$ is uniformly distributed on $[-1, 3]$ and $Y = X^2$. Find the quantile of order $0.9$ of $Y$, correct to two decimal places.</p>`,
      answer: { min: 6.75, max: 6.77 },
      solution: String.raw`<p><em>CDF of $Y$.</em> $f_X = \frac14$ on $[-1, 3]$, and $Y$ takes values in $[0, 9]$.</p>
<ul>
<li>For $0 \le y \le 1$: $P(Y \le y) = P(-\sqrt y \le X \le \sqrt y) = \frac{2\sqrt y}{4} = \frac{\sqrt y}{2}$, so $F_Y(1) = \frac12$.</li>
<li>For $1 \le y \le 9$: $-\sqrt y \le -1$, so $P(Y \le y) = P(-1 \le X \le \sqrt y) = \frac{\sqrt y + 1}{4}$.</li>
</ul>
<p><em>Solve.</em> $F_Y$ is continuous and strictly increasing on $[0, 9]$. Since $0.9 > F_Y(1) = 0.5$, the quantile lies in $(1, 9)$: $\frac{\sqrt y + 1}{4} = 0.9$ gives $\sqrt y = 2.6$ and $y = 6.76$.</p>
<p>The density, from the theorem on $X^2$, is $\frac{1}{4\sqrt y}$ on $(0, 1)$ (two branches) and $\frac{1}{8\sqrt y}$ on $(1, 9)$ (one branch); integrating it gives the same CDF.</p>`
    },
    {
      id: '3.6-q6', type: 'msq',
      origin: 'Adapted from Siegrist, Random Services, Transformations of Random Variables: the exercise on the floor and ceiling of an exponential variable',
      originUrl: 'https://www.randomservices.org/random/dist/Transformations.html#exp2',
      stem: String.raw`<p>$T$ is exponential with rate 2. Let $Y = \lfloor T \rfloor$ ($T$ rounded down) and $Z = \lceil T \rceil$ ($T$ rounded up). Which of the following statements are true?</p>`,
      options: [
        { t: String.raw`$P(Y = n) = e^{-2n}\big(1 - e^{-2}\big)$ for $n = 0, 1, 2, \dots$`, ok: true,
          why: String.raw`$Y = n$ exactly when $n \le T < n + 1$, which has probability $e^{-2n} - e^{-2(n+1)}$.` },
        { t: String.raw`$Z = Y + 1$ with probability 1`, ok: true,
          why: String.raw`Rounding up and rounding down differ by 1 unless $T$ is an integer, and $T$ is an integer with probability 0, since the integers are countable.` },
        { t: String.raw`$Y$ has a probability density function, since $T$ has one`,
          why: String.raw`$Y$ takes only the values $0, 1, 2, \dots$, each with positive probability, so it is discrete. A function of a continuous variable need not be continuous.` },
        { t: String.raw`$P(Z = 1) = e^{-2}$`,
          why: String.raw`$Z = 1$ when $0 < T \le 1$, which has probability $1 - e^{-2} \approx 0.865$. The value $e^{-2}$ is $P(T > 1) = P(Z \ge 2)$.` }
      ],
      solution: String.raw`<p>$\lfloor t \rfloor$ and $\lceil t \rceil$ are increasing functions, hence Borel, so $Y$ and $Z$ are random variables and their laws are pushforwards of the law of $T$ (<tref t="3.6"></tref>).</p>
<p>$P(Y = n) = P(n \le T < n + 1) = e^{-2n}(1 - e^{-2})$: a geometric distribution on $\{0, 1, 2, \dots\}$. Since $T$ is an integer with probability 0, $Z = Y + 1$ almost surely, so $P(Z = n) = e^{-2(n-1)}(1 - e^{-2})$ for $n = 1, 2, \dots$. Rounding turns a continuous variable into a discrete one.</p>`
    },
    {
      id: '3.6-q7', type: 'nat',
      origin: 'Adapted from MIT 6.436J (Fall 2018), Homework 3, Exercise 5 (two variables built from one random number)',
      originUrl: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_hw3/',
      stem: String.raw`<p>Let $U$ be uniform on $(0, 1)$, and let $F_1(t) = 1 - e^{-t}$ and $F_2(t) = 1 - e^{-2t}$ for $t \ge 0$, the exponential CDFs with rates 1 and 2. Build both variables from the same $U$ by the quantile method: $X_1 = F_1^{-1}(U)$ and $X_2 = F_2^{-1}(U)$. Find $P(X_1 - X_2 > 1)$ to three decimal places.</p>`,
      answer: { min: 0.134, max: 0.136 },
      solution: String.raw`<p><em>Invert.</em> Solving $1 - e^{-t} = u$ and $1 - e^{-2t} = u$ gives
$$X_1 = -\ln(1 - U), \qquad X_2 = -\tfrac12 \ln(1 - U).$$
By the quantile theorem (<tref t="3.6"></tref>), $X_1$ has CDF $F_1$ and $X_2$ has CDF $F_2$.</p>
<p><em>Difference.</em> Both use the same $U$, so $X_1 - X_2 = -\tfrac12 \ln(1 - U) = X_2$. Hence
$$P(X_1 - X_2 > 1) = P(X_2 > 1) = e^{-2} \approx 0.1353.$$</p>
<p>The source exercise makes the general point: $F_1(t) < F_2(t)$ for every $t > 0$, and building both variables from one $U$ gives $X_1 \ge X_2$ for <em>every</em> outcome, not just in distribution.</p>`
    }
  ]
});
