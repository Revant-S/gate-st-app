/* Topic quiz 4.3. */
GST.addQuiz({
  id: 'topic:4.3',
  questions: [
    {
      id: '4.3-q1', type: 'mcq',
      origin: 'Adapted from Penn State STAT 414, Lesson 15, §15.3 Exponential Examples, Example 15.3',
      originUrl: 'https://online.stat.psu.edu/stat414/Lesson15.html',
      stem: String.raw`<p>The number of miles a car battery lasts is exponentially distributed with mean 10,000 miles. The owner, whose battery is already in use, sets out on a 5000-mile trip. What is the probability that the battery lasts the whole trip?</p>`,
      options: [
        { t: String.raw`$e^{-1/2} \approx 0.607$`, ok: true,
          why: String.raw`By the memoryless property the miles already driven do not matter: $P(X > 5000) = e^{-5000/10000}$.` },
        { t: String.raw`$1 - e^{-1/2} \approx 0.393$`,
          why: String.raw`This is the probability that the battery fails <em>during</em> the trip.` },
        { t: String.raw`It cannot be found without the battery's current mileage`,
          why: String.raw`For an exponential lifetime, $P(X > x + 5000 \mid X > x) = P(X > 5000)$ for every $x$, so the mileage is not needed.` },
        { t: String.raw`$e^{-2} \approx 0.135$`,
          why: String.raw`This inverts the ratio: it computes $e^{-10000/5000}$ instead of $e^{-5000/10000}$. (Reading 10,000 as the rate would give $e^{-10000 \cdot 5000}$, essentially 0.)` }
      ],
      solution: String.raw`<p>The lifetime $X$ is exponential with mean $\theta = 10000$, so $P(X > t) = e^{-t/10000}$ (<tref t="4.3"></tref>). By the memoryless property, given that the battery has already lasted $x$ miles, the chance it lasts $5000$ more is
$$P(X > x + 5000 \mid X > x) = P(X > 5000) = e^{-1/2} \approx 0.6065.$$
(Penn State prints this as 0.604; the value of $e^{-1/2}$ is 0.6065.)</p>`
    },
    {
      id: '4.3-q2', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, The Exponential Distribution, Computational Exercises (#exe2)',
      originUrl: 'https://www.randomservices.org/random/poisson/Exponential.html#exe2',
      stem: String.raw`<p>The length of a telephone call, in minutes, is exponentially distributed with rate 0.2 per minute. What is the probability that a call lasts between 2 and 7 minutes? Give your answer to three decimal places.</p>`,
      answer: { min: 0.422, max: 0.426 },
      solution: String.raw`<p>With $P(X > t) = e^{-0.2t}$ (<tref t="4.3"></tref>),
$$P(2 < X < 7) = P(X > 2) - P(X \ge 7) = e^{-0.4} - e^{-1.4} \approx 0.6703 - 0.2466 = 0.4237.$$</p>`
    },
    {
      id: '4.3-q3', type: 'msq',
      origin: 'Adapted from Siegrist, Random Services, The Weibull Distribution (#exp, #frt), The Laplace Distribution (#mea) and The Exponential Distribution (#ord3)',
      originUrl: 'https://www.randomservices.org/random/special/Weibull.html#exp',
      stem: String.raw`<p>The following statements concern the Weibull, Laplace and exponential distributions. Which of them are true?</p>`,
      options: [
        { t: String.raw`If $U \sim \text{Exp}(1)$ and $k > 0$, then $U^{1/k}$ is Weibull with shape $k$ and scale 1`, ok: true,
          why: String.raw`$P(U^{1/k} > t) = P(U > t^k) = e^{-t^k}$, the Weibull survival function.` },
        { t: String.raw`The standard Laplace distribution, with density $\tfrac12 e^{-|x|}$, has variance 1`,
          why: String.raw`$E(U^2) = 2! = 2$ and $E(U) = 0$, so the variance is 2.` },
        { t: String.raw`A Weibull distribution with shape $k > 1$ has an increasing failure rate`, ok: true,
          why: String.raw`The failure rate is $\frac{k}{b^k}t^{k-1}$, increasing when $k - 1 > 0$.` },
        { t: String.raw`If $X \sim \text{Exp}(a)$ and $Y \sim \text{Exp}(b)$ are independent, then $\min\{X, Y\} \sim \text{Exp}(ab)$`,
          why: String.raw`$P(\min > t) = e^{-at}e^{-bt} = e^{-(a+b)t}$: the rates add, so the minimum is $\text{Exp}(a + b)$.` }
      ],
      solution: String.raw`<p>(A) and (C) are parts of the Weibull theorem (<tref t="4.3"></tref>). (B) is false: the standard Laplace variance is 2. (D) is false: the minimum of independent exponentials has rate equal to the <em>sum</em> of the rates.</p>`
    },
    {
      id: '4.3-q4', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, The Exponential Distribution, Computational Exercises (#exe6)',
      originUrl: 'https://www.randomservices.org/random/poisson/Exponential.html#exe6',
      stem: String.raw`<p>The position $X$, in cm, of the first defect on a digital tape is exponentially distributed with mean 100. Find $P(X < 200 \mid X > 150)$, to three decimal places.</p>`,
      answer: { min: 0.392, max: 0.395 },
      solution: String.raw`<p>The rate is $\lambda = 1/100$. By the memoryless property (<tref t="4.3"></tref>),
$$P(X < 200 \mid X > 150) = 1 - P(X > 150 + 50 \mid X > 150) = 1 - P(X > 50) = 1 - e^{-1/2} \approx 0.3935.$$</p>`
    },
    {
      id: '4.3-q5', type: 'msq', workedLabel: true,
      origin: 'GATE ST 2023, Q.53',
      originUrl: 'https://gate2027.iitm.ac.in/static/doc/download/2023/st_2023.pdf',
      stem: String.raw`<p>Let $X$ be a random variable with probability density function
$$f(x) = \begin{cases} e^{-x} & \text{if } x \ge 0, \\ 0 & \text{otherwise.} \end{cases}$$
For $a < b$, if $U(a, b)$ denotes the uniform distribution over the interval $(a, b)$, then which of the following statements is/are true?</p>`,
      options: [
        { t: String.raw`$e^{-X}$ follows $U(-1, 0)$ distribution`,
          why: String.raw`$e^{-X}$ takes values in $(0, 1]$, never negative ones. In fact $e^{-X} \sim U(0, 1)$.` },
        { t: String.raw`$1 - e^{-X}$ follows $U(0, 2)$ distribution`,
          why: String.raw`$1 - e^{-X} = F(X)$ is $U(0, 1)$ by the probability integral transform; it never exceeds 1.` },
        { t: String.raw`$2e^{-X} - 1$ follows $U(-1, 1)$ distribution`, ok: true,
          why: String.raw`$e^{-X} \sim U(0, 1)$, and $2V - 1 \sim U(-1, 1)$ for $V \sim U(0, 1)$.` },
        { t: String.raw`The probability mass function of $Y = [X]$ is $P(Y = k) = (1 - e^{-1})e^{-k}$ for $k = 0, 1, 2, \dots$, where $[x]$ denotes the largest integer not exceeding $x$`, ok: true,
          why: String.raw`$P([X] = k) = P(k \le X < k + 1) = e^{-k} - e^{-(k+1)} = (1 - e^{-1})e^{-k}$, a geometric distribution on $\{0, 1, \dots\}$.` }
      ],
      solution: String.raw`<p><em>The uniform statements.</em> For $0 < v < 1$, $P(e^{-X} \le v) = P(X \ge -\ln v) = e^{\ln v} = v$, so $e^{-X} \sim U(0, 1)$; so is $1 - e^{-X}$. By the location–scale rule for uniforms (<tref t="4.3"></tref>), $2e^{-X} - 1 \sim U(-1, 1)$. So (A) and (B) are false and (C) is true.</p>
<p><em>The floor.</em> $P([X] = k) = P(k \le X < k + 1) = e^{-k}(1 - e^{-1})$: geometric on $\{0, 1, 2, \dots\}$ with success probability $1 - e^{-1}$. This is the link between the exponential and geometric distributions in the lesson, shifted by one: there $\lceil X \rceil$ is geometric on $\{1, 2, \dots\}$, and $[X] = \lceil X \rceil - 1$ with probability 1. So (D) is true. The answer is (C) and (D).</p>`
    }
  ]
});
