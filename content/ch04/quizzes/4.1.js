/* Topic quiz 4.1. */
GST.addQuiz({
  id: 'topic:4.1',
  questions: [
    {
      id: '4.1-q1', type: 'mcq',
      origin: 'Adapted from Penn State STAT 414, Lesson 11, §11.3 Geometric Examples, Example 11.2',
      originUrl: 'https://online.stat.psu.edu/stat414/Lesson11.html',
      stem: String.raw`<p>A market researcher stops people at random on a street until finding one who attended the last home football game. Each person attended with probability 0.2, independently. Let $X$ be the number of people stopped, including the one who attended. What are $E(X)$ and $\Var(X)$?</p>`,
      options: [
        { t: String.raw`$E(X) = 5$, $\Var(X) = 20$`, ok: true,
          why: String.raw`$X$ counts trials up to the first success, so it is geometric on $\{1, 2, \dots\}$: $E(X) = 1/p = 5$ and $\Var(X) = q/p^2 = 0.8/0.04 = 20$.` },
        { t: String.raw`$E(X) = 4$, $\Var(X) = 20$`,
          why: String.raw`$4 = q/p$ is the mean number of <em>failures</em> before the first success. $X$ includes the successful person.` },
        { t: String.raw`$E(X) = 5$, $\Var(X) = 25$`,
          why: String.raw`$25 = 1/p^2$. The variance is $q/p^2$, not $1/p^2$.` },
        { t: String.raw`$E(X) = 5$, $\Var(X) = 4$`,
          why: String.raw`$4$ would be $q/p$. The variance of a geometric variable is $q/p^2$.` }
      ],
      solution: String.raw`<p>The people are independent trials with success probability $p = 0.2$, and $X$ is the trial number of the first success, so $X$ is geometric on $\{1, 2, \dots\}$ (<tref t="4.1"></tref>). Hence
$$E(X) = \frac1p = 5, \qquad \Var(X) = \frac{q}{p^2} = \frac{0.8}{0.04} = 20.$$</p>`
    },
    {
      id: '4.1-q2', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, The Binomial Distribution, Simple Exercises (#sim2)',
      originUrl: 'https://www.randomservices.org/random/bernoulli/Binomial.html#sim2',
      stem: String.raw`<p>A type of missile fails with probability 0.02 on each test, independently. In 50 tests, what is the probability of at least 47 successful tests? Give your answer to three decimal places.</p>`,
      answer: { min: 0.981, max: 0.983 },
      solution: String.raw`<p>Let $Y$ be the number of <em>failures</em> in 50 tests, so $Y \sim \text{Bin}(50, 0.02)$ (<tref t="4.1"></tref>). At least 47 successes means at most 3 failures:
$$P(Y \le 3) = \sum_{k=0}^{3} \binom{50}{k} (0.02)^k (0.98)^{50-k}.$$
The four terms are $0.3642$, $0.3716$, $0.1858$ and $0.0607$, so $P(Y \le 3) \approx 0.9822$.</p>
<p>Counting the rare outcome (failures) rather than the common one keeps the sum short; the symmetry $n - Y \sim \text{Bin}(n, q)$ makes the two counts interchangeable.</p>`
    },
    {
      id: '4.1-q3', type: 'msq',
      origin: 'Adapted from Siegrist, Random Services, The Binomial Distribution (#dst3, #bin2) and The Geometric Distribution (#mem2, #min1)',
      originUrl: 'https://www.randomservices.org/random/bernoulli/Geometric.html#min',
      stem: String.raw`<p>The following statements concern sums, modes and minimums of binomial and geometric variables. Which of them are true?</p>`,
      options: [
        { t: String.raw`If $U \sim \text{Bin}(m, p)$ and $V \sim \text{Bin}(n, p)$ are independent, then $U + V \sim \text{Bin}(m + n, p)$`, ok: true,
          why: String.raw`The PGFs multiply: $(q + ps)^m (q + ps)^n = (q + ps)^{m+n}$, and a PGF determines the distribution.` },
        { t: String.raw`$\text{Bin}(9, \tfrac12)$ has two modes, 4 and 5`, ok: true,
          why: String.raw`$(n + 1)p = 5$ is an integer, so $f(5) = f(4)$ and both are modes. Indeed $\binom94 = \binom95 = 126$.` },
        { t: String.raw`If $X$ and $Y$ are independent and geometric on $\{1, 2, \dots\}$ with parameters $p$ and $r$, then $\min(X, Y)$ is geometric with parameter $p + r$`,
          why: String.raw`$P(\min(X, Y) > n) = (1 - p)^n (1 - r)^n = [1 - (p + r - pr)]^n$, so the parameter is $p + r - pr$, the probability that at least one of two independent trials succeeds.` },
        { t: String.raw`If $N$ is geometric on $\{1, 2, \dots\}$, then $P(N > 5 \mid N > 2) = P(N > 3)$`, ok: true,
          why: String.raw`This is the memoryless property with $m = 2$, $n = 3$: $q^5 / q^2 = q^3$.` }
      ],
      solution: String.raw`<p>(A) is the sum rule and (B) the mode rule of <tref t="4.1"></tref>: the mode is at $\lfloor (n+1)p \rfloor$, with a tie when $(n+1)p$ is an integer. (D) is the memoryless property.</p>
<p>(C) fails because the tails multiply: $\{\min(X, Y) > n\} = \{X > n\} \cap \{Y > n\}$, so $P(\min(X, Y) > n) = [(1 - p)(1 - r)]^n$. The minimum is geometric with parameter $1 - (1 - p)(1 - r) = p + r - pr$, the chance that at least one of the two trials in a round succeeds.</p>`
    },
    {
      id: '4.1-q4', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, The Negative Binomial Distribution, Coins, Dice and Other Gadgets (#coi1)',
      originUrl: 'https://www.randomservices.org/random/bernoulli/NegativeBinomial.html#coi1',
      stem: String.raw`<p>A fair die is thrown until three 1s (aces) have appeared. Let $V$ be the number of throws. Find $P(V \ge 20)$ to three decimal places.</p>`,
      answer: { min: 0.363, max: 0.366 },
      solution: String.raw`<p>$V$ is negative binomial with $r = 3$ and $p = \tfrac16$ (<tref t="4.1"></tref>). Rather than sum the infinite tail, turn it into a question about counts: $V \ge 20$ means the third ace has not come by throw 19, that is, there are at most two aces in the first 19 throws. With $Y_{19} \sim \text{Bin}(19, \tfrac16)$,
$$P(V \ge 20) = P(Y_{19} \le 2) = \Big(\frac56\Big)^{19} + 19 \cdot \frac16 \Big(\frac56\Big)^{18} + \binom{19}{2} \Big(\frac16\Big)^2 \Big(\frac56\Big)^{17}.$$
The terms are $0.0313$, $0.1190$ and $0.2141$, so $P(V \ge 20) \approx 0.3643$.</p>
<p>For comparison, $E(V) = r/p = 18$ and $\Var(V) = rq/p^2 = 90$.</p>`
    },
    {
      id: '4.1-q5', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, The Geometric Distribution, The Alternating Coin-Tossing Game (#act3b)',
      originUrl: 'https://www.randomservices.org/random/bernoulli/Geometric.html#act',
      stem: String.raw`<p>Two players take turns tossing a coin that lands heads with probability $p = 0.4$: player 1 tosses first, then player 2, then player 1, and so on. The first player to toss a head wins. Find the probability that player 1 wins, to three decimal places.</p>`,
      answer: { min: 0.624, max: 0.626 },
      solution: String.raw`<p><em>Geometric view.</em> Let $N$ be the toss number of the first head, geometric on $\{1, 2, \dots\}$ with $p = 0.4$ (<tref t="4.1"></tref>). Player 1 makes the odd-numbered tosses, so
$$P(\text{player 1 wins}) = \sum_{j \ge 0} P(N = 2j + 1) = \sum_{j \ge 0} q^{2j} p = \frac{p}{1 - q^2} = \frac{p}{(1 - q)(1 + q)} = \frac{1}{1 + q} = \frac{1}{2 - p}.$$</p>
<p><em>Memoryless view.</em> Let $w = P(\text{player 1 wins})$. Player 1 wins at once with probability $p$. Otherwise, after one tail, the game starts afresh with the roles swapped, so player 1 then wins with probability $1 - w$. Hence $w = p + q(1 - w)$, giving $w = 1/(1 + q)$ again.</p>
<p>With $p = 0.4$: $w = 1/1.6 = 0.625$. Moving first is an advantage, and the advantage grows with $p$.</p>`
    }
  ]
});
