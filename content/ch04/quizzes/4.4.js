/* Topic quiz 4.4. Questions 2 and 3 are GATE ST questions on the beta and gamma
   distributions (2024 Q.19 and 2023 Q.18); the other three are adapted from Siegrist. */
GST.addQuiz({
  id: 'topic:4.4',
  questions: [
    {
      id: '4.4-q1', type: 'mcq',
      origin: 'Adapted from Siegrist, Random Services, The Gamma Distribution, the gamma function at odd multiples of 1/2 (#gam1, #gam2)',
      originUrl: 'https://www.randomservices.org/random/special/Gamma.html#gam2',
      stem: String.raw`<p>What is $\Gamma\big(\tfrac72\big)$?</p>`,
      options: [
        { t: String.raw`$\dfrac{15\sqrt\pi}{8}$`, ok: true, val: 15 * Math.sqrt(Math.PI) / 8,
          why: String.raw`$\Gamma(\tfrac72) = \tfrac52 \cdot \tfrac32 \cdot \tfrac12 \cdot \Gamma(\tfrac12) = \tfrac{15}{8}\sqrt\pi$.` },
        { t: String.raw`$\dfrac{15\sqrt\pi}{4}$`, val: 15 * Math.sqrt(Math.PI) / 4,
          why: String.raw`This drops the last factor $\tfrac12$: the recursion runs $\tfrac52, \tfrac32, \tfrac12$ before reaching $\Gamma(\tfrac12)$.` },
        { t: String.raw`$\dfrac{3\sqrt\pi}{4}$`, val: 3 * Math.sqrt(Math.PI) / 4,
          why: String.raw`This is $\Gamma(\tfrac52)$, one step short.` },
        { t: String.raw`$6$`, val: 6,
          why: String.raw`$6 = 3! = \Gamma(4)$. The rule $\Gamma(n) = (n-1)!$ holds only for integers.` }
      ],
      solution: String.raw`<p>Apply $\Gamma(\alpha + 1) = \alpha\Gamma(\alpha)$ three times and use $\Gamma(\tfrac12) = \sqrt\pi$ (<tref t="4.4"></tref>):
$$\Gamma\big(\tfrac72\big) = \tfrac52\,\Gamma\big(\tfrac52\big) = \tfrac52 \cdot \tfrac32\,\Gamma\big(\tfrac32\big) = \tfrac52 \cdot \tfrac32 \cdot \tfrac12\,\Gamma\big(\tfrac12\big) = \frac{15}{8}\sqrt\pi \approx 3.323.$$
This agrees with the formula $\Gamma(n + \tfrac12) = \frac{1 \cdot 3 \cdots (2n-1)}{2^n}\sqrt\pi$ with $n = 3$.</p>`
    },
    {
      id: '4.4-q2', type: 'mcq', workedLabel: true,
      origin: 'GATE ST 2024, Q.19',
      originUrl: 'https://gate2027.iitm.ac.in/static/doc/download/2024/ST24S6.pdf',
      stem: String.raw`<p>Let $X$ be a random variable with probability density function
$$f(x) = \begin{cases} \dfrac{\Gamma(\alpha + \beta)}{\Gamma(\alpha)\Gamma(\beta)}\,x^{\alpha - 1}(1 - x)^{\beta - 1} & \text{if } 0 < x < 1,\\ 0 & \text{otherwise,}\end{cases}$$
where $\alpha > 0$, $\beta > 0$. If $E(X) = \frac13$ and $E(X^2) = \frac16$, then $\alpha + 3\beta$ equals</p>`,
      options: [
        { t: String.raw`$7$`, ok: true,
          why: String.raw`$\alpha = 1$ and $\beta = 2$, so $\alpha + 3\beta = 7$.` },
        { t: String.raw`$5$`,
          why: String.raw`This is $\alpha + 2\beta$ with $\alpha = 1$, $\beta = 2$, not $\alpha + 3\beta$.` },
        { t: String.raw`$4$`,
          why: String.raw`This would need, for example, $\alpha = 1$, $\beta = 1$: the uniform distribution, whose mean is $\frac12$, not $\frac13$.` },
        { t: String.raw`$8$`,
          why: String.raw`This would need, for example, $\alpha = 2$, $\beta = 2$, whose mean is $\frac12$, not $\frac13$.` }
      ],
      solution: String.raw`<p>$X \sim \text{Beta}(\alpha, \beta)$, so $E(X) = \frac{\alpha}{\alpha + \beta}$ and $E(X^2) = \frac{\alpha(\alpha + 1)}{(\alpha + \beta)(\alpha + \beta + 1)}$ (<tref t="4.4"></tref>). From $E(X) = \frac13$, $3\alpha = \alpha + \beta$, so $\beta = 2\alpha$ and $\alpha + \beta = 3\alpha$. Then
$$E(X^2) = \frac{\alpha(\alpha + 1)}{3\alpha(3\alpha + 1)} = \frac{\alpha + 1}{3(3\alpha + 1)} = \frac16 \iff 2(\alpha + 1) = 3\alpha + 1 \iff \alpha = 1.$$
So $\alpha = 1$, $\beta = 2$, and $\alpha + 3\beta = 7$. Check: $\text{Beta}(1, 2)$ has density $2(1 - x)$, with $E(X) = \frac13$ and $E(X^2) = \int_0^1 2x^2(1 - x)\,dx = \frac16$.</p>`
    },
    {
      id: '4.4-q3', type: 'mcq', workedLabel: true,
      origin: 'GATE ST 2023, Q.18',
      originUrl: 'https://gate2027.iitm.ac.in/static/doc/download/2023/st_2023.pdf',
      stem: String.raw`<p>Suppose that $X$ has the probability density function
$$f(x) = \begin{cases} \dfrac{\lambda^\alpha}{\Gamma(\alpha)}\,x^{\alpha - 1}e^{-\lambda x} & \text{if } x > 0,\\ 0 & \text{otherwise,}\end{cases}$$
where $\alpha > 0$ and $\lambda > 0$. Which one of the following statements is NOT true?</p>`,
      options: [
        { t: String.raw`$E(X)$ exists for all $\alpha > 0$ and $\lambda > 0$`,
          why: String.raw`True: $E(X) = \alpha/\lambda$ for every $\alpha, \lambda > 0$.` },
        { t: String.raw`Variance of $X$ exists for all $\alpha > 0$ and $\lambda > 0$`,
          why: String.raw`True: $\text{Var}(X) = \alpha/\lambda^2$. A gamma variable has finite moments of every positive order, because $e^{-\lambda x}$ beats every power at infinity.` },
        { t: String.raw`$E\big(\frac1X\big)$ exists for all $\alpha > 0$ and $\lambda > 0$`, ok: true,
          why: String.raw`Not true, so this is the answer: near 0 the integrand $\frac1x f(x)$ behaves like $x^{\alpha - 2}$, which is integrable only when $\alpha > 1$.` },
        { t: String.raw`$E\big(\log_e(1 + X)\big)$ exists for all $\alpha > 0$ and $\lambda > 0$`,
          why: String.raw`True: $0 \le \log(1 + x) \le x$ for $x > 0$, so $E\log(1 + X) \le E(X) < \infty$.` }
      ],
      solution: String.raw`<p>$X \sim \text{Gamma}$ with shape $\alpha$ and rate $\lambda$ (<tref t="4.4"></tref>). For a real power $t$,
$$E(X^t) = \frac{\lambda^\alpha}{\Gamma(\alpha)}\int_0^\infty x^{\alpha + t - 1}e^{-\lambda x}\,dx,$$
which converges at infinity for every $t$ (exponential decay) and at 0 exactly when $\alpha + t > 0$ (the p-test, <tref t="1.7"></tref>). Then $E(X^t) = \frac{\Gamma(\alpha + t)}{\Gamma(\alpha)\lambda^t}$. So every positive moment exists, which settles (A) and (B). For $t = -1$ the condition is $\alpha > 1$, so (C) fails for $\alpha \le 1$: for instance, with $\alpha = 1$ (the exponential), $E(1/X) = \lambda\int_0^\infty \frac{e^{-\lambda x}}{x}\,dx = \infty$. When $\alpha > 1$, $E(1/X) = \frac{\lambda}{\alpha - 1}$. (D) holds because $0 \le \log(1 + X) \le X$. The answer is (C).</p>`
    },
    {
      id: '4.4-q4', type: 'msq',
      origin: 'Adapted from Siegrist, Random Services, The Beta Prime Distribution (#dfn, #mom, and the reciprocal property under Related Distributions)',
      originUrl: 'https://www.randomservices.org/random/special/BetaPrime.html#mom',
      stem: String.raw`<p>Let $U \sim \text{Beta}(a, b)$ and $X = U/(1 - U)$, so that $X$ has the beta distribution of the second kind with parameters $a, b$. Which of the following statements are true?</p>`,
      options: [
        { t: String.raw`$X$ has density $\dfrac{1}{B(a,b)}\dfrac{x^{a-1}}{(1+x)^{a+b}}$ for $x > 0$`, ok: true,
          why: String.raw`Change variables with $u = x/(1+x)$, $du/dx = (1+x)^{-2}$.` },
        { t: String.raw`$E(X) = \dfrac{a}{b - 1}$ when $b > 1$`, ok: true,
          why: String.raw`$E(X) = B(a+1, b-1)/B(a, b) = \frac{\Gamma(a+1)\Gamma(b-1)}{\Gamma(a)\Gamma(b)} = \frac{a}{b-1}$.` },
        { t: String.raw`$E(X)$ is finite for every $a, b > 0$`,
          why: String.raw`$E(X) = \infty$ when $b \le 1$: the integral $\int_0^1 u^{a}(1-u)^{b-2}\,du$ diverges at 1.` },
        { t: String.raw`$1/X$ has the beta distribution of the second kind with parameters $b, a$`, ok: true,
          why: String.raw`$1/X = (1 - U)/U$ and $1 - U \sim \text{Beta}(b, a)$.` }
      ],
      solution: String.raw`<p>All three true statements are parts of the theorem on the beta distribution of the second kind (<tref t="4.4"></tref>). The moment $E(X^t)$ is finite exactly for $-a < t < b$, so the mean needs $b > 1$; with $a = b = 1$, for example, $X$ has density $(1+x)^{-2}$ and infinite mean.</p>`
    },
    {
      id: '4.4-q5', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, The Gamma Distribution, Computational Exercise (second part)',
      originUrl: 'https://www.randomservices.org/random/special/Gamma.html',
      stem: String.raw`<p>Let $Y$ have the gamma distribution with shape 10 and scale 2. Find $P(18 < Y < 25)$, to three decimal places.</p>`,
      answer: { min: 0.385, max: 0.387 },
      solution: String.raw`<p>The shape is an integer, so the Poisson link applies (<tref t="4.4"></tref>): with rate $\lambda = \tfrac12$, $P(Y > t) = P(N_t \le 9)$ where $N_t \sim \text{Poisson}(t/2)$. Hence
$$P(18 < Y < 25) = P(\text{Poisson}(9) \le 9) - P(\text{Poisson}(12.5) \le 9) \approx 0.5874 - 0.2014 = 0.3860.$$
(Siegrist also compares a normal approximation, $0.4095$, which is noticeably off for a shape as small as 10.)</p>`
    }
  ]
});
