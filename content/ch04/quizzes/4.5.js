/* Topic quiz 4.5. */
GST.addQuiz({
  id: 'topic:4.5',
  questions: [
    {
      id: '4.5-q1', type: 'mcq',
      origin: 'Adapted from Siegrist, Random Services, The Normal Distribution, Computational Exercises (the volume of beer in a bottle)',
      originUrl: 'https://www.randomservices.org/random/special/Normal.html',
      stem: String.raw`<p>The volume of beer in a bottle is normally distributed with mean 0.5 litre and standard deviation 0.01 litre. What is the probability that a bottle contains at least 0.48 litre?</p>`,
      options: [
        { t: String.raw`$0.9772$`, ok: true,
          why: String.raw`$P(X \ge 0.48) = P(Z \ge -2) = \Phi(2) \approx 0.9772$.` },
        { t: String.raw`$0.0228$`,
          why: String.raw`This is $P(X < 0.48)$, the complement.` },
        { t: String.raw`$0.9545$`,
          why: String.raw`This is $P(|Z| \le 2)$, a two-sided probability. Only the lower tail is excluded here.` },
        { t: String.raw`$0.8413$`,
          why: String.raw`This is $\Phi(1)$, which treats $0.02$ as the standard deviation; the $z$-value is $(0.48 - 0.5)/0.01 = -2$.` }
      ],
      solution: String.raw`<p>Standardise (<tref t="4.5"></tref>): $z = \frac{0.48 - 0.5}{0.01} = -2$, so
$$P(X \ge 0.48) = 1 - \Phi(-2) = \Phi(2) \approx 0.9772.$$</p>`
    },
    {
      id: '4.5-q2', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, The Normal Distribution, Computational Exercises (the weight of five peaches)',
      originUrl: 'https://www.randomservices.org/random/special/Normal.html',
      stem: String.raw`<p>The weight of a peach is normally distributed with mean 8 ounces and standard deviation 1 ounce, independently from peach to peach. What is the probability that 5 peaches together weigh more than 45 ounces? Give your answer to three decimal places.</p>`,
      answer: { min: 0.012, max: 0.014 },
      solution: String.raw`<p>The total $T$ of 5 independent $N(8, 1)$ weights is $N(40, 5)$ by the linear-combination rule (<tref t="4.5"></tref>): the variances add, so $\text{sd}(T) = \sqrt5 \approx 2.236$, not $5$. Then
$$P(T > 45) = 1 - \Phi\Big(\frac{5}{\sqrt5}\Big) = 1 - \Phi(2.236) \approx 0.0127.$$</p>`
    },
    {
      id: '4.5-q3', type: 'msq',
      origin: 'Adapted from Siegrist, Random Services, The Cauchy Distribution (#mom, #nor, #rcp, #stb)',
      originUrl: 'https://www.randomservices.org/random/special/Cauchy.html#stb',
      stem: String.raw`<p>Let $X, X_1, X_2, \dots$ be independent standard Cauchy variables, and let $Z, W$ be independent $N(0, 1)$ variables. Which of the following statements are true?</p>`,
      options: [
        { t: String.raw`$1/X$ is standard Cauchy`, ok: true,
          why: String.raw`The change of variables $y = 1/x$ maps the density $\frac{1}{\pi(1+x^2)}$ to $\frac{1}{\pi(1+y^2)}$.` },
        { t: String.raw`$E(X) = 0$, because the density is symmetric about 0`,
          why: String.raw`$E(X^+) = E(X^-) = \infty$, so $E(X)$ does not exist. Symmetry gives a mean of 0 only when the mean exists.` },
        { t: String.raw`$\frac{1}{n}(X_1 + \cdots + X_n)$ is standard Cauchy for every $n$`, ok: true,
          why: String.raw`Its characteristic function is $\big(e^{-|t|/n}\big)^n = e^{-|t|}$.` },
        { t: String.raw`$Z/W$ is standard Cauchy`, ok: true,
          why: String.raw`This is Siegrist's ratio-of-normals result; the proof uses the joint density of $(Z, W)$.` }
      ],
      solution: String.raw`<p>(A), (C) and (D) are parts of the Cauchy theorem (<tref t="4.5"></tref>). (B) is the common mistake of that topic: the integral $\int x\,g(x)\,dx$ does not converge absolutely, so the Cauchy distribution has no mean at all.</p>`
    },
    {
      id: '4.5-q4', type: 'nat',
      origin: 'Adapted from Penn State STAT 414, Lesson 16, §16.3 Using Normal Probabilities to Find X, Example 16.4',
      originUrl: 'https://online.stat.psu.edu/stat414/Lesson16.html',
      stem: String.raw`<p>Midterm grades are normally distributed with mean 70 and standard deviation 10. The instructor gives an A to the top 15% of the class. What is the lowest grade that earns an A? Give your answer to one decimal place.</p>`,
      answer: { min: 80.2, max: 80.5 },
      solution: String.raw`<p>The cutoff $x$ satisfies $P(X > x) = 0.15$, so it is the 0.85-quantile: $x = 70 + 10\,\Phi^{-1}(0.85)$ (<tref t="4.5"></tref>). From a table, $\Phi^{-1}(0.85) \approx 1.04$ (more precisely $1.0364$), so $x \approx 80.4$.</p>`
    },
    {
      id: '4.5-q5', type: 'mcq', workedLabel: true,
      origin: 'GATE ST 2026, Q.16',
      originUrl: 'https://gate2027.iitm.ac.in/static/doc/download/2026/QPs/ST.pdf',
      stem: String.raw`<p>Let $X$ and $Y$ be independent and identically distributed normal random variables. If
$$P(X + 2Y \le 3) = P(2X - Y \ge 4),$$
then $E(X)$ is</p>`,
      options: [
        { t: String.raw`$\tfrac73$`, val: 7 / 3,
          why: String.raw`With $\mu = \tfrac73$, $3 - 3\mu = -4$ but $\mu - 4 = -\tfrac53$, so the two standardised values, and hence the two probabilities, differ.` },
        { t: String.raw`$\tfrac74$`, ok: true, val: 7 / 4,
          why: String.raw`Both combinations have variance $5\sigma^2$, and equating $\frac{3 - 3\mu}{\sqrt5\sigma}$ with $\frac{\mu - 4}{\sqrt5\sigma}$ gives $\mu = \tfrac74$.` },
        { t: String.raw`$\tfrac37$`, val: 3 / 7,
          why: String.raw`With $\mu = \tfrac37$, $3 - 3\mu = \tfrac{12}{7}$ but $\mu - 4 = -\tfrac{25}{7}$: the probabilities differ.` },
        { t: String.raw`$\tfrac47$`, val: 4 / 7,
          why: String.raw`With $\mu = \tfrac47$, $3 - 3\mu = \tfrac97$ but $\mu - 4 = -\tfrac{24}{7}$: the probabilities differ.` }
      ],
      solution: String.raw`<p>Let $X, Y \sim N(\mu, \sigma^2)$. By the linear-combination rule (<tref t="4.5"></tref>),
$$X + 2Y \sim N(3\mu, 5\sigma^2), \qquad 2X - Y \sim N(\mu, 5\sigma^2).$$
So $P(X + 2Y \le 3) = \Phi\Big(\dfrac{3 - 3\mu}{\sqrt5\,\sigma}\Big)$ and $P(2X - Y \ge 4) = 1 - \Phi\Big(\dfrac{4 - \mu}{\sqrt5\,\sigma}\Big) = \Phi\Big(\dfrac{\mu - 4}{\sqrt5\,\sigma}\Big)$. $\Phi$ is strictly increasing, so the arguments are equal: $3 - 3\mu = \mu - 4$, giving $\mu = \tfrac74$. The common variance $5\sigma^2$ is what makes $\sigma$ cancel.</p>`
    }
  ]
});
