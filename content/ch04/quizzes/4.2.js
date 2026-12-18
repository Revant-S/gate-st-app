/* Topic quiz 4.2. */
GST.addQuiz({
  id: 'topic:4.2',
  questions: [
    {
      id: '4.2-q1', type: 'mcq',
      origin: 'Adapted from Siegrist, Random Services, The Hypergeometric Distribution, Examples and Applications (#exe2)',
      originUrl: 'https://www.randomservices.org/random/urn/Hypergeometric.html#exe2',
      stem: String.raw`<p>A club has 50 members: 20 men and 30 women. A committee of 10 members is chosen at random. Let $W$ be the number of women on the committee. What are $E(W)$ and $\Var(W)$, to three decimal places?</p>`,
      options: [
        { t: String.raw`$E(W) = 6$, $\Var(W) = 1.959$`, ok: true,
          why: String.raw`$W$ is hypergeometric with $N = 50$, $K = 30$, $n = 10$: $E(W) = 10 \cdot \tfrac35 = 6$ and $\Var(W) = 10 \cdot \tfrac35 \cdot \tfrac25 \cdot \tfrac{40}{49} \approx 1.959$.` },
        { t: String.raw`$E(W) = 6$, $\Var(W) = 2.400$`,
          why: String.raw`$2.4 = 10 \cdot 0.6 \cdot 0.4$ is the binomial variance. The committee is chosen without replacement, so the variance carries the factor $\tfrac{N-n}{N-1} = \tfrac{40}{49}$.` },
        { t: String.raw`$E(W) = 4$, $\Var(W) = 1.959$`,
          why: String.raw`$4$ is the expected number of <em>men</em>. The variance is right, since $10 - W$ (the men) has the same variance as $W$.` },
        { t: String.raw`$E(W) = 6$, $\Var(W) = 1.920$`,
          why: String.raw`$1.92 = 2.4 \cdot \tfrac{40}{50}$ uses the factor $\tfrac{N-n}{N}$. The correction is $\tfrac{N-n}{N-1}$.` }
      ],
      solution: String.raw`<p>Every committee of 10 is equally likely, so $W$ is hypergeometric with population $N = 50$, $K = 30$ women and sample size $n = 10$ (<tref t="4.2"></tref>). With $p = K/N = 0.6$,
$$E(W) = np = 6, \qquad \Var(W) = np(1-p)\,\frac{N-n}{N-1} = 2.4 \cdot \frac{40}{49} = \frac{96}{49} \approx 1.959.$$</p>`
    },
    {
      id: '4.2-q2', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, The Poisson Distribution, Examples and Exercises (#exe1)',
      originUrl: 'https://www.randomservices.org/random/poisson/Poisson.html#exe1',
      stem: String.raw`<p>Requests to a web server follow the Poisson model with rate 5 per minute. What is the probability of at least 8 requests in a 2-minute period? Give your answer to three decimal places.</p>`,
      answer: { min: 0.779, max: 0.781 },
      solution: String.raw`<p>The count $N$ in 2 minutes is Poisson with mean $5 \times 2 = 10$ (<tref t="4.2"></tref>). So
$$P(N \ge 8) = 1 - \sum_{k=0}^{7} e^{-10}\frac{10^k}{k!} \approx 1 - 0.2202 = 0.7798.$$
Using the rate per minute, $\lambda = 5$, would give the wrong interval length.</p>`
    },
    {
      id: '4.2-q3', type: 'msq',
      origin: 'Adapted from Siegrist, Random Services, The Poisson Distribution (#sum1, #bin2) and The Discrete Uniform Distribution (#fin3)',
      originUrl: 'https://www.randomservices.org/random/poisson/Poisson.html#sum1',
      stem: String.raw`<p>Let $M \sim \text{Poisson}(a)$ and $N \sim \text{Poisson}(b)$ be independent, with $a > b > 0$, and let $X$ be uniform on $\{1, 2, \dots, 10\}$. Which of the following statements are true?</p>`,
      options: [
        { t: String.raw`$M + N \sim \text{Poisson}(a + b)$`, ok: true,
          why: String.raw`The PGFs multiply: $e^{a(s-1)}e^{b(s-1)} = e^{(a+b)(s-1)}$.` },
        { t: String.raw`$M - N \sim \text{Poisson}(a - b)$`,
          why: String.raw`$M - N$ is negative with positive probability, for example $P(M = 0, N = 1) = e^{-a}\,be^{-b} > 0$, and a Poisson variable is never negative. Also $\Var(M - N) = a + b \ne a - b$.` },
        { t: String.raw`Given $M + N = n$, the conditional distribution of $M$ is $\text{Bin}\big(n, \frac{a}{a+b}\big)$`, ok: true,
          why: String.raw`This is the conditional binomial theorem: divide $P(M = k)P(N = n-k)$ by $P(M + N = n)$.` },
        { t: String.raw`Given $X \le 4$, $X$ is uniform on $\{1, 2, 3, 4\}$`, ok: true,
          why: String.raw`For $x \le 4$, $P(X = x \mid X \le 4) = \tfrac{1/10}{4/10} = \tfrac14$.` }
      ],
      solution: String.raw`<p>(A) and (C) are the two parts of the theorem on sums of independent Poisson variables: the sum is Poisson, and given the sum, each term is binomial (<tref t="4.2"></tref>). (B) fails because a difference can be negative. (D) is the rule that conditioning a uniform variable on a subset gives the uniform distribution on that subset.</p>`
    },
    {
      id: '4.2-q4', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, The Poisson Distribution, Examples and Exercises (#exe10)',
      originUrl: 'https://www.randomservices.org/random/poisson/Poisson.html#exe10',
      stem: String.raw`<p>Let $Y \sim \text{Bin}(30, 0.1)$. Use the Poisson approximation to find $P(Y \le 4)$, to three decimal places.</p>`,
      answer: { min: 0.814, max: 0.817 },
      solution: String.raw`<p>The binomial-to-Poisson theorem (<tref t="4.2"></tref>) approximates $\text{Bin}(n, p)$ by $\text{Poisson}(np)$, here $\text{Poisson}(3)$:
$$P(Y \le 4) \approx e^{-3}\Big(1 + 3 + \frac{9}{2} + \frac{27}{6} + \frac{81}{24}\Big) = 16.375\,e^{-3} \approx 0.8153.$$
The exact binomial value is $0.8245$. With $p = 0.1$ and $n = 30$ we are outside Penn State's rule of thumb ($n \ge 100$ for $p = 0.1$), and the error, about $0.009$, shows it.</p>`
    },
    {
      id: '4.2-q5', type: 'nat', workedLabel: true,
      origin: 'GATE ST 2024, Q.31',
      originUrl: 'https://gate2027.iitm.ac.in/static/doc/download/2024/ST24S6.pdf',
      stem: String.raw`<p>Let $X$ be a random variable having Poisson distribution with mean $\lambda > 0$ such that $P(X = 4) = 2P(X = 5)$. If $p_k = P(X = k)$, $k = 0, 1, 2, \dots$, and $p_\alpha = \max_k p_k$, then $\alpha$ equals __________ (in integer).</p>`,
      answer: { min: 2, max: 2 },
      solution: String.raw`<p><em>Find $\lambda$.</em> $\dfrac{P(X = 5)}{P(X = 4)} = \dfrac{\lambda}{5}$, and the condition says this ratio is $\tfrac12$. So $\lambda = 2.5$.</p>
<p><em>Find the mode.</em> By the mode part of the Poisson theorem (<tref t="4.2"></tref>), $p_k > p_{k-1}$ exactly when $k < \lambda = 2.5$. So the probabilities rise up to $k = 2$ and fall after it, and since $2.5$ is not an integer the mode is $\lfloor 2.5 \rfloor = 2$. Numerically, $p_1 \approx 0.205$, $p_2 \approx 0.257$, $p_3 \approx 0.214$.</p>`
    }
  ]
});
