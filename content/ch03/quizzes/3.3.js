/* Topic quiz 3.3. */
GST.addQuiz({
  id: 'topic:3.3',
  questions: [
    {
      id: '3.3-q1', type: 'mcq',
      origin: 'Adapted from Siegrist, Random Services, Discrete Distributions, Examples: Simple Discrete Distributions (first exercise)',
      originUrl: 'https://www.randomservices.org/random/dist/Discrete.html',
      stem: String.raw`<p>A random variable $N$ takes values in $\{1, 2, \dots, 9\}$ with $P(N = n) = c\, n(10 - n)$. What is $c$?</p>`,
      options: [
        { t: String.raw`$\tfrac{1}{165}$`, val: 1/165, ok: true,
          why: String.raw`$\sum_{n=1}^9 n(10-n) = 10 \cdot 45 - 285 = 165$, and the probabilities must add to 1.` },
        { t: String.raw`$\tfrac{1}{45}$`, val: 1/45,
          why: String.raw`$45 = \sum n$. This normalises $n$, not $n(10 - n)$.` },
        { t: String.raw`$\tfrac{1}{285}$`, val: 1/285,
          why: String.raw`$285 = \sum n^2$, only one of the two pieces of $\sum n(10 - n) = 10\sum n - \sum n^2$.` },
        { t: String.raw`$\tfrac19$`, val: 1/9,
          why: String.raw`This would make every value equally likely, but $n(10-n)$ is not constant.` }
      ],
      solution: String.raw`<p>A PMF must sum to 1, so $c \sum_{n=1}^{9} n(10 - n) = 1$. Using $\sum_{n=1}^9 n = 45$ and $\sum_{n=1}^9 n^2 = \frac{9 \cdot 10 \cdot 19}{6} = 285$,
$$\sum_{n=1}^{9} n(10-n) = 10 \cdot 45 - 285 = 165, \qquad c = \frac{1}{165}.$$
Also $c > 0$ makes every probability non-negative, as required.</p>`
    },
    {
      id: '3.3-q2', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, Continuous Distributions, Examples: Beta Distributions',
      originUrl: 'https://www.randomservices.org/random/dist/Continuous.html#bet2',
      stem: String.raw`<p>A random proportion $X$ has density $f(x) = 12x^2(1 - x)$ for $0 \le x \le 1$ (and $0$ elsewhere). Find $P\!\left(\tfrac14 \le X \le \tfrac34\right)$, rounded to four decimal places.</p>`,
      answer: { min: 0.6874, max: 0.6876 },
      solution: String.raw`<p>An antiderivative of $12x^2 - 12x^3$ is $4x^3 - 3x^4$. So the CDF on $[0,1]$ is $F(x) = 4x^3 - 3x^4$ (check: $F(0) = 0$, $F(1) = 1$).</p>
$$P\!\left(\tfrac14 \le X \le \tfrac34\right) = F\!\left(\tfrac34\right) - F\!\left(\tfrac14\right) = \left(4\cdot\tfrac{27}{64} - 3\cdot\tfrac{81}{256}\right) - \left(4\cdot\tfrac{1}{64} - 3\cdot\tfrac{1}{256}\right) = \tfrac{189}{256} - \tfrac{13}{256} = \tfrac{176}{256} = \tfrac{11}{16}.$$
<p>So the answer is $0.6875$. Endpoints do not matter because $X$ is continuous.</p>`
    },
    {
      id: '3.3-q3', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, Distribution and Quantile Functions, Examples: Distributions of Different Types (first exercise)',
      originUrl: 'https://www.randomservices.org/random/dist/CDF.html',
      stem: String.raw`<p>A random variable $X$ has CDF
$$F(x) = \begin{cases} 0, & x < 1\\ 0.1, & 1 \le x < 1.5\\ 0.3, & 1.5 \le x < 2\\ 0.6, & 2 \le x < 2.5\\ 0.9, & 2.5 \le x < 3\\ 1, & x \ge 3. \end{cases}$$
Find $P(2 \le X < 3)$.</p>`,
      answer: { min: 0.6, max: 0.6 },
      solution: String.raw`<p>$F$ is a step function, so $X$ is discrete with jumps at $1, 1.5, 2, 2.5, 3$. Using $P(a \le X < b) = F(b^-) - F(a^-)$:
$$F(3^-) = 0.9, \qquad F(2^-) = 0.3, \qquad P(2 \le X < 3) = 0.9 - 0.3 = 0.6.$$
Check with the PMF: the jumps give $P(X = 2) = 0.6 - 0.3 = 0.3$ and $P(X = 2.5) = 0.9 - 0.6 = 0.3$. The values $2$ and $2.5$ are the only ones in $[2, 3)$, so the probability is $0.3 + 0.3 = 0.6$.</p>
<p>The common error is $F(3) - F(2) = 1 - 0.6 = 0.4$, which is $P(2 < X \le 3)$: it drops the mass at 2 and wrongly includes the mass at 3.</p>`
    },
    {
      id: '3.3-q4', type: 'msq',
      origin: 'Adapted from Siegrist, Random Services, Distribution and Quantile Functions: Basic Properties and the exercises in "Distributions of Different Types"',
      originUrl: 'https://www.randomservices.org/random/dist/CDF.html#prp1',
      stem: String.raw`<p>Which of the following functions are cumulative distribution functions of some random variable?</p>`,
      options: [
        { t: String.raw`$F(x) = 0$ for $x < 0$, and $F(x) = \dfrac{x}{x + 1}$ for $x \ge 0$`, ok: true,
          why: String.raw`Non-decreasing (derivative $1/(x+1)^2 > 0$), continuous (so right-continuous), $F \to 0$ at $-\infty$ and $x/(x+1) \to 1$ as $x \to \infty$.` },
        { t: String.raw`$F(x) = 0$ for $x < 0$, and $F(x) = 1 - \tfrac12 e^{-x}$ for $x \ge 0$`, ok: true,
          why: String.raw`It jumps from 0 to $\tfrac12$ at $x = 0$, taking the upper value there, so it is right-continuous. It is increasing and tends to 1. This is a mixed distribution with $P(X = 0) = \tfrac12$.` },
        { t: String.raw`$F(x) = 0$ for $x \le 0$, and $F(x) = 1$ for $x > 0$`,
          why: String.raw`Not right-continuous at 0: $F(0) = 0$ but $\lim_{t \downarrow 0} F(t) = 1$. The CDF of the constant 0 is 0 for $x < 0$ and 1 for $x \ge 0$.` },
        { t: String.raw`$F(x) = 0$ for $x < 0$, $F(x) = x(2 - x)$ for $0 \le x < 2$, and $F(x) = 1$ for $x \ge 2$`,
          why: String.raw`Not non-decreasing: $x(2-x)$ rises to 1 at $x = 1$ and then falls, e.g. $F(1.5) = 0.75 < F(1) = 1$.` }
      ],
      solution: String.raw`<p>A function is a CDF exactly when it is non-decreasing, right-continuous, and tends to 0 at $-\infty$ and to 1 at $+\infty$. Check each property for each function: (A) and (B) pass all three; (C) fails right-continuity at 0; (D) fails monotonicity on $(1, 2)$.</p>`
    },
    {
      id: '3.3-q5', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, Distribution and Quantile Functions, Examples: Distributions of Different Types (third exercise)',
      originUrl: 'https://www.randomservices.org/random/dist/CDF.html',
      stem: String.raw`<p>A random variable $X$ has CDF
$$F(x) = \begin{cases} 0, & x < 0\\ \tfrac14 x, & 0 \le x < 1\\ \tfrac13 + \tfrac14 (x-1)^2, & 1 \le x < 2\\ \tfrac23 + \tfrac14 (x-2)^3, & 2 \le x < 3\\ 1, & x \ge 3. \end{cases}$$
Find $P(1 \le X \le 2)$, rounded to three decimal places.</p>`,
      answer: { min: 0.416, max: 0.417 },
      solution: String.raw`<p><em>Locate the jumps.</em> At $x = 1$: $F(1^-) = \tfrac14$ and $F(1) = \tfrac13$, a jump of $\tfrac1{12}$. At $x = 2$: $F(2^-) = \tfrac13 + \tfrac14 = \tfrac7{12}$ and $F(2) = \tfrac23$, a jump of $\tfrac1{12}$. At $x = 3$: $F(3^-) = \tfrac23 + \tfrac14 = \tfrac{11}{12}$ and $F(3) = 1$. So $X$ is mixed, with point masses $\tfrac1{12}$ at 1, 2 and 3.</p>
<p><em>Use the right formula.</em> Both endpoints are included, so
$$P(1 \le X \le 2) = F(2) - F(1^-) = \tfrac23 - \tfrac14 = \tfrac5{12} \approx 0.417.$$</p>
<p><em>Check.</em> Mass at 1, plus the continuous part on $(1,2)$, plus the mass at 2: $\tfrac1{12} + \tfrac14 + \tfrac1{12} = \tfrac5{12}$. Using $F(2) - F(1) = \tfrac13$ would miss the point mass at 1.</p>`
    },
    {
      id: '3.3-q6', type: 'msq', scope: 'beyond',
      origin: 'Adapted from MIT 6.436J (Fall 2018), Homework 3, Exercise 1, and Lecture 4, Theorem 1',
      originUrl: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_hw3/',
      stem: String.raw`<p>$X_1, X_2, \dots$ are random variables on a probability space $(\Omega, \F, P)$: for every $n$ and every real $c$, the set $\{X_n \le c\}$ is in $\F$. Which of the following are also random variables on $(\Omega, \F, P)$?</p>`,
      options: [
        { t: String.raw`$\max(X_1, X_2)$`, ok: true,
          why: String.raw`$\{\max(X_1, X_2) \le c\} = \{X_1 \le c\} \cap \{X_2 \le c\}$, an intersection of two events.` },
        { t: String.raw`$\sup_n X_n$, assuming it is finite for every $\omega$`, ok: true,
          why: String.raw`$\{\sup_n X_n \le c\} = \bigcap_n \{X_n \le c\}$, a countable intersection of events, which is an event because $\F$ is a σ-algebra.` },
        { t: String.raw`The indicator $\1_A$ of an arbitrary subset $A \subseteq \Omega$`,
          why: String.raw`$\{\1_A \le 0\} = A^c$ must be an event. If $A \notin \F$, for example a set of the kind in the Vitali construction under Lebesgue measure on $[0,1]$, then $\1_A$ is not a random variable.` },
        { t: String.raw`$X_1 + X_2$`, ok: true,
          why: String.raw`$\{X_1 + X_2 < c\} = \bigcup_{q \in \Q} \big(\{X_1 < q\} \cap \{X_2 < c - q\}\big)$, since a rational $q$ fits between $X_1$ and $c - X_2$ whenever the sum is below $c$. Then $\{X_1 + X_2 \le c\} = \bigcap_m \{X_1 + X_2 < c + \tfrac1m\}$.` }
      ],
      solution: String.raw`<p>A function $X: \Omega \to \R$ is a random variable when $\{X \le c\} \in \F$ for every real $c$ (<tref t="3.3"></tref>). So each option comes down to writing $\{\cdot \le c\}$ with countably many set operations applied to events built from the $X_n$; a σ-algebra is closed under exactly these operations.</p>
<ul><li>The maximum: an intersection of two events.</li>
<li>The supremum: a countable intersection. Countability is the point: this is why a σ-algebra must be closed under countable, not just finite, operations.</li>
<li>The sum: a countable union over the rationals, then a countable intersection.</li>
<li>The indicator: $\{\1_A \le c\}$ is $\emptyset$, $A^c$ or $\Omega$, so $\1_A$ is a random variable exactly when $A \in \F$.</li></ul>`
    },
    {
      id: '3.3-q7', type: 'msq',
      origin: 'Adapted from Siegrist, Random Services, Distribution Functions: the exercise on a mixed distribution function (Examples, after the quantile function)',
      originUrl: 'https://www.randomservices.org/random/dist/CDF.html#qnt',
      stem: String.raw`<p>$X$ has distribution function
$$F(x) = \begin{cases} 0, & x < 0 \\ \tfrac14 x, & 0 \le x < 1 \\ \tfrac13 + \tfrac14 (x - 1)^2, & 1 \le x < 2 \\ \tfrac23 + \tfrac14 (x - 2)^3, & 2 \le x < 3 \\ 1, & x \ge 3. \end{cases}$$
Which of the following statements are true?</p>`,
      options: [
        { t: String.raw`$P(X = 1) = \tfrac1{12}$`, ok: true,
          why: String.raw`$P(X = 1) = F(1) - F(1^-) = \tfrac13 - \tfrac14 = \tfrac1{12}$.` },
        { t: String.raw`$X$ has a probability density function`,
          why: String.raw`$F$ jumps at 1, 2 and 3, so $X$ has atoms there. A variable with a density gives probability 0 to every single point.` },
        { t: String.raw`The atoms of $X$ carry total probability $\tfrac14$`, ok: true,
          why: String.raw`The jumps are $\tfrac13 - \tfrac14$ at 1, $\tfrac23 - \big(\tfrac13 + \tfrac14\big)$ at 2 and $1 - \big(\tfrac23 + \tfrac14\big)$ at 3, each equal to $\tfrac1{12}$; the total is $\tfrac14$.` },
        { t: String.raw`$P(X = 1.5) > 0$`,
          why: String.raw`$F$ is continuous at 1.5, so $P(X = 1.5) = F(1.5) - F(1.5^-) = 0$.` }
      ],
      solution: String.raw`<p>For every distribution function, $P(X = x) = F(x) - F(x^-)$, the size of the jump at $x$ (<tref t="3.3"></tref>). This $F$ is continuous except at 1, 2 and 3, where it jumps by $\tfrac1{12}$ each.</p>
<p>So $X$ is <strong>mixed</strong>. Its discrete part puts $\tfrac1{12}$ on each of 1, 2, 3, total $\tfrac14$. Its continuous part has total probability $\tfrac34$ and partial density $\tfrac14$ on $(0, 1)$, $\tfrac12(x - 1)$ on $(1, 2)$ and $\tfrac34(x - 2)^2$ on $(2, 3)$; each piece integrates to $\tfrac14$. Neither a PMF nor a PDF alone describes $X$.</p>`
    }
  ]
});
