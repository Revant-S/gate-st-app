/* Topic quiz 3.4. */
GST.addQuiz({
  id: 'topic:3.4',
  questions: [
    {
      id: '3.4-q1', type: 'mcq',
      origin: 'Adapted from Siegrist, Random Services, Variance, Examples: Exercises on Basic Properties (first exercise)',
      originUrl: 'https://www.randomservices.org/random/expect/Variance.html',
      stem: String.raw`<p>A random variable $X$ has $E(X) = 5$ and $\Var(X) = 4$. What is $\Var(3X - 2)$?</p>`,
      options: [
        { t: '36', val: 36, ok: true, why: String.raw`$\Var(3X - 2) = 3^2 \Var(X) = 9 \cdot 4 = 36$.` },
        { t: '34', val: 34, why: String.raw`This subtracts the constant: $9 \cdot 4 - 2$. Adding or subtracting a constant does not change the variance.` },
        { t: '12', val: 12, why: String.raw`This multiplies by 3 instead of $3^2$: variance scales with the square of the factor.` },
        { t: '10', val: 10, why: String.raw`This treats variance as linear: $3 \cdot 4 - 2$. Variance is not linear.` }
      ],
      solution: String.raw`<p>For constants $a, b$, $\Var(aX + b) = a^2 \Var(X)$, because $(aX + b) - E(aX + b) = a(X - \mu)$, and squaring gives $a^2 (X - \mu)^2$. With $a = 3$: $\Var(3X - 2) = 9 \times 4 = 36$. The mean $E(X) = 5$ is not needed.</p>`
    },
    {
      id: '3.4-q2', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, Variance, Examples: Exercises on Basic Properties (factorial moment exercise)',
      originUrl: 'https://www.randomservices.org/random/expect/Variance.html',
      stem: String.raw`<p>A random variable $X$ has $E(X) = 2$ and $E[X(X - 1)] = 8$. Find $\Var(X)$.</p>`,
      answer: { min: 6, max: 6 },
      solution: String.raw`<p>By linearity, $E[X(X-1)] = E(X^2) - E(X)$, so $E(X^2) = 8 + 2 = 10$. Then $\Var(X) = E(X^2) - [E(X)]^2 = 10 - 4 = 6$.</p>
<p>The quantity $E[X(X-1)]$ is a <em>factorial moment</em>. For counts it is often easier to compute than $E(X^2)$, as we will see with generating functions in topic 3.5.</p>`
    },
    {
      id: '3.4-q3', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, Expected Value, Examples: Additional Exercises (exercise with f(n) = n²(5 − n)/50)',
      originUrl: 'https://www.randomservices.org/random/expect/Properties.html',
      stem: String.raw`<p>A random variable $N$ has PMF $P(N = n) = \dfrac{n^2 (5 - n)}{50}$ for $n = 1, 2, 3, 4$. Find $E(1/N)$. Give a decimal.</p>`,
      answer: { min: 0.4, max: 0.4 },
      solution: String.raw`<p>The probabilities are $P(N = 1) = \tfrac{4}{50}$, $P(N = 2) = \tfrac{12}{50}$, $P(N = 3) = \tfrac{18}{50}$, $P(N = 4) = \tfrac{16}{50}$ (they add to 1). By the rule for $E[g(N)]$ with $g(n) = 1/n$,
$$E(1/N) = \frac{1}{50}\left(\frac{4}{1} + \frac{12}{2} + \frac{18}{3} + \frac{16}{4}\right) = \frac{4 + 6 + 6 + 4}{50} = \frac{20}{50} = 0.4.$$
Note that $E(N) = \tfrac{1}{50}(4 + 24 + 54 + 64) = \tfrac{146}{50} = \tfrac{73}{25}$, and $1/E(N) = \tfrac{25}{73} \approx 0.342 \ne 0.4$.</p>`
    },
    {
      id: '3.4-q4', type: 'msq',
      origin: 'Adapted from Siegrist, Random Services, Expected Value: Definitions and Basic Properties (urn game, Additional Exercises) and Variance (the nonnegative property)',
      originUrl: 'https://www.randomservices.org/random/expect/Properties.html',
      stem: String.raw`<p>Which of the following statements are true?</p>`,
      options: [
        { t: String.raw`If $P(X = x) = \dfrac{1}{x(x+1)}$ for $x = 1, 2, \dots$, then $E(X) = \infty$.`, ok: true,
          why: String.raw`$\sum_x x \cdot \frac{1}{x(x+1)} = \sum_x \frac{1}{x+1}$, a tail of the harmonic series, which diverges.` },
        { t: String.raw`If $E(X^2) < \infty$, then $E(|X|) < \infty$.`, ok: true,
          why: String.raw`$|x| \le 1 + x^2$ for every real $x$, so $E|X| \le 1 + E(X^2)$.` },
        { t: String.raw`For every random variable $X > 0$ with finite mean, $E(1/X) = 1/E(X)$.`,
          why: String.raw`False in general. For $N$ with PMF $n^2(5-n)/50$ on $\{1,2,3,4\}$, $E(1/N) = 0.4$ but $1/E(N) = 25/73$. (Jensen's inequality, topic 3.7, shows $E(1/X) \ge 1/E(X)$ always.)` },
        { t: String.raw`If $\Var(X) = 0$, then $P(X = c) = 1$ for some constant $c$.`, ok: true,
          why: String.raw`$(X - \mu)^2 \ge 0$ has mean 0 only if $X = \mu$ with probability 1. The variance of a non-constant variable is positive.` }
      ],
      solution: String.raw`<p>(A) is the urn game of topic 3.3, whose mean is infinite. (B) follows from the inequality $|x| \le 1 + x^2$; more generally a finite higher moment implies finite lower ones. (C) is the mistake of moving $E$ inside a non-linear function; question 3 of this quiz is a counterexample. (D) is one of the basic properties of variance.</p>`
    },
    {
      id: '3.4-q5', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, Expected Value, Examples: Additional Exercises (duck hunter exercise)',
      originUrl: 'https://www.randomservices.org/random/expect/Properties.html',
      stem: String.raw`<p>Five hunters, each a perfect shot, see a flock of 10 ducks. Each hunter independently picks one of the 10 ducks at random and shoots it. Find the expected number of ducks killed, rounded to two decimal places.</p>`,
      answer: { min: 4.09, max: 4.10 },
      solution: String.raw`<p><em>Indicators.</em> Number the ducks $1, \dots, 10$ and let $I_k = 1$ if duck $k$ is killed and 0 otherwise. The number killed is $N = I_1 + \cdots + I_{10}$.</p>
<p><em>One indicator.</em> Duck $k$ survives only if every hunter picks another duck. Each hunter misses duck $k$ with probability $\tfrac{9}{10}$, independently, so
$$E(I_k) = P(\text{duck } k \text{ killed}) = 1 - \left(\tfrac{9}{10}\right)^5 = 1 - 0.59049 = 0.40951.$$</p>
<p><em>Linearity.</em> The $I_k$ are <em>not</em> independent (if many ducks die, fewer bullets were "wasted" on the same duck), but linearity does not need independence:
$$E(N) = 10 \times 0.40951 = 4.0951 \approx 4.10.$$</p>
<p>Finding the full distribution of $N$ would be much harder; the indicator method avoids it.</p>`
    },
    {
      id: '3.4-q6', type: 'nat',
      origin: 'Adapted from MIT 6.436J (Fall 2018), Homework 5, Exercise 3 (the tail formula for the mean of a non-negative variable)',
      originUrl: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_hw5/',
      stem: String.raw`<p>A taxi ride lasts $X$ hours, where $X$ is exponential with rate 1, but every ride is charged for at least one hour: the charged time is $Y = \max(X, 1)$. Find $E(Y)$ to three decimal places.</p>`,
      answer: { min: 1.367, max: 1.369 },
      solution: String.raw`<p><em>The type of $Y$.</em> $P(Y = 1) = P(X \le 1) = 1 - e^{-1} \approx 0.632$: an atom at 1. Above 1, $Y = X$ has density $e^{-y}$. So $Y$ is mixed, and neither the PMF nor the PDF formula applies directly.</p>
<p><em>Tail formula</em> (valid for every non-negative random variable, <tref t="3.4"></tref>). $P(Y > y) = 1$ for $0 \le y < 1$, and $P(Y > y) = e^{-y}$ for $y \ge 1$. So
$$E(Y) = \int_0^1 1\,dy + \int_1^\infty e^{-y}\,dy = 1 + e^{-1} \approx 1.3679.$$</p>
<p><em>Check by splitting.</em> $E(Y) = 1 \cdot P(X \le 1) + \int_1^\infty x e^{-x}\,dx = (1 - e^{-1}) + 2e^{-1} = 1 + e^{-1}$.</p>`
    },
    {
      id: '3.4-q7', type: 'msq', scope: 'beyond',
      origin: 'Adapted from Jagannathan, EE5110 Lecture 19, Example 19.2, and MIT 6.436J (Fall 2018), Homework 5, Exercise 2 (limits and expectations need not commute)',
      originUrl: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_hw5/',
      stem: String.raw`<p>Let $U$ be uniform on $(0, 1)$. For which of the following sequences is $\lim_{n\to\infty} E(X_n) = E\big(\lim_{n\to\infty} X_n\big)$?</p>`,
      options: [
        { t: String.raw`$X_n = n\, \1_{\{U < 1/n\}}$`,
          why: String.raw`$X_n \to 0$ for every outcome, but $E(X_n) = 1$ for every $n$. No integrable variable dominates the sequence.` },
        { t: String.raw`$X_n = U^n$`, ok: true,
          why: String.raw`$0 \le U^n \le 1$ and $U^n \to 0$; by bounded convergence $E(U^n) = \frac{1}{n+1} \to 0$.` },
        { t: String.raw`$X_n = -\dfrac{1}{U}\, \1_{\{U < 1/n\}}$`,
          why: String.raw`For each outcome, $X_n$ increases from $-1/U$ to 0 (it is 0 once $n \ge 1/U$), so $X_n \uparrow 0$. But $E(X_n) = -\int_0^{1/n} \frac{du}{u} = -\infty$ for every $n$. Monotone convergence needs $X_n \ge 0$.` },
        { t: String.raw`$X_n = \min\big(n, 1/\sqrt{U}\big)$`, ok: true,
          why: String.raw`$X_n \ge 0$ increases to $1/\sqrt U$, so by monotone convergence $E(X_n) \to E(1/\sqrt U) = \int_0^1 u^{-1/2}\,du = 2$.` }
      ],
      solution: String.raw`<p>Two theorems allow the exchange (<tref t="3.4"></tref>): monotone convergence, for non-negative increasing sequences, and dominated convergence, when one integrable variable bounds every $|X_n|$ (bounded convergence when the bound is a constant).</p>
<ul><li>$U^n$: bounded by 1, so the exchange is allowed; both sides are 0.</li>
<li>$\min(n, 1/\sqrt U)$: increasing and non-negative, so it is allowed; both sides are 2.</li>
<li>$n\,\1_{\{U < 1/n\}}$: the pointwise limit is 0 but every mean is 1. The mass concentrates near 0 and escapes in the limit; this is Example 19.2 of the source.</li>
<li>$-\frac1U\,\1_{\{U < 1/n\}}$: the sequence increases, but it is not non-negative, and every mean is $-\infty$ while the limit is 0. Increasing alone is not enough, which is the point of the MIT exercise.</li></ul>`
    }
  ]
});
