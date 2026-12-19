/* Lesson 3.5 — Moment and probability generating functions, characteristic functions. */
GST.addTopic({
  id: '3.5',
  prereqs: ['3.4', '1.4', '1.6'],
  sources: [
    { label: 'Siegrist, <em>Random Services</em>, Expected Value › Generating Functions: the probability generating function (#pgf), the moment generating function (#mgf), the characteristic function (#chf)',
      url: 'https://www.randomservices.org/random/expect/Generating.html#pgf',
      note: 'CC BY 2.0. Adapted: the definitions and properties of both generating functions, the inversion and moment formulas, sums of independent variables, linear transformations.' },
    { label: 'Siegrist, <em>Random Services</em>, Generating Functions › Examples and Applications: Dice, Bernoulli Trials (#btr), The Normal Distribution (#nor), The Pareto Distribution (#par), Counterexample (#cex)',
      url: 'https://www.randomservices.org/random/expect/Generating.html#Examples',
      note: 'CC BY 2.0. Adapted: the two-dice example, the geometric and normal examples, and the examples of distributions without a finite MGF.' },
    { label: 'Grinstead and Snell, <em>Introduction to Probability</em>, §10.1 Generating Functions for Discrete Distributions (moment generating function, Theorem 10.1, ordinary generating function, properties); §10.3 Continuous Densities, Theorems 10.3–10.4',
      url: 'https://math.dartmouth.edu/~prob/prob/prob.pdf',
      note: 'GNU FDL. Second source: moments from derivatives, the ordinary generating function and its derivatives at 1, uniqueness, sums of independent variables.' },
    { label: 'Penn State STAT 414, Lesson 9 Moment Generating Functions (§9.1 Def. 9.1; §9.2 Finding Moments; §9.3 Finding Distributions)',
      url: 'https://online.stat.psu.edu/stat414/Lesson09.html',
      note: 'CC BY-NC 4.0. Second source: the requirement that the MGF be finite on an interval around 0, the moment formulas and the uniqueness property.' },
    { label: 'Krishna Jagannathan, EE5110 Probability Foundations for Electrical Engineers (IIT Madras, July–November 2015; NPTEL course 108106083), lecture notes: Lecture 25 Moment Generating Function (Definition 25.1, Examples 25.2–25.4, Theorem 25.5, Theorem 25.6 and Lemma 25.7, properties 3–4)',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated: used as a reference and rewritten, not copied. Source of the region of convergence, the uniqueness statement and the dominated-convergence argument for differentiating inside the expectation.' },
    { label: 'Jagannathan, EE5110 notes, Lecture 26 Characteristic Functions (definition, Examples 1–3, §26.1.1 elementary properties, Theorem 26.1 parts 1–2, Theorem 26.3, Theorem 26.4)',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated; rewritten. Main source for the characteristic function: existence, the bound and continuity (by bounded convergence), uniqueness, moments, the Cauchy example.' },
    { label: 'Jagannathan, EE5110 notes, Lecture 24 Probability Generating Functions (Definition 24.1, §24.1.1 convergence, including integer variables taking negative values; §24.1.2 properties 1–5, property 5 the random sum)',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated; rewritten. Main source for the PGF of a random sum and for PGFs of variables that can be negative.' },
    { label: 'Siegrist, <em>Random Services</em>, Expected Value › Conditional Expected Value, Examples and Applications: Random Sums of Random Variables (the mean E(Y_N) = E(N)μ and the moment generating function H ∘ G of a random sum)',
      url: 'https://www.randomservices.org/random/expect/Conditional.html',
      note: 'CC BY 2.0. Second source for the random-sum theorem (stated there for the MGF).' },
    { label: 'MIT OpenCourseWare 6.436J (Fall 2018), Lecture 13 Transforms: §1.1 Definition 1, §1.2 the domain of the MGF, §1.3 Theorem 1 (inversion), §1.4 moment generating properties and Exercise 3',
      url: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_lec13/',
      note: 'CC BY-NC-SA 4.0. Second source for the domain of the MGF, the uniqueness theorem and the justification of differentiating under the expectation.' }
  ],
  body: String.raw`
<motivation>
<p>Two fair six-sided dice are thrown. The first has faces numbered $0, 1, 2, 3, 4, 5$; the second has faces $0, 6, 12, 18, 24, 30$. What is the distribution of the total?</p>
<p>We could list all 36 pairs. But for the total of ten throws of a die there would be $6^{10}$ outcomes, and listing stops being an option. This topic packs a whole distribution into a single function, so that adding independent variables becomes multiplying functions and finding moments becomes differentiating.</p>
</motivation>

<h2>The probability generating function</h2>

<p>Let $N$ take values in $\{0, 1, 2, \dots\}$ with PMF $p(n) = P(N = n)$. The numbers $p(0), p(1), p(2), \dots$ form a sequence, and a standard way to store a sequence is as the coefficients of a power series (<tref t="1.4"></tref>).</p>

<defn id="def-pgf" title="probability generating function">
<p>The <strong>probability generating function</strong> (PGF) of $N$ is
$$G_N(s) = E\left(s^N\right) = \sum_{n=0}^{\infty} p(n)\, s^n,$$
for every real $s$ at which the series converges absolutely.</p>
</defn>

<p>The two forms agree by the rule for $E[g(N)]$ from <tref t="3.4"></tref>, with $g(n) = s^n$. Because $\sum_n p(n) = 1$, the series converges absolutely at least for $|s| \le 1$, so its radius of convergence $r$ satisfies $r \ge 1$; and $G_N(1) = 1$. If $N$ takes only finitely many values, $G_N$ is a polynomial and $r = \infty$.</p>

<p>The value $G_N(s)$ at a particular $s$ usually has no meaning of its own. What matters is the function as a whole: the next theorem recovers the PMF and the moments from it.</p>

<thm id="thm-pgf" title="what the PGF determines">
<p>Let $N$ take values in $\{0, 1, 2, \dots\}$, with PGF $G = G_N$ of radius of convergence $r$.</p>
<ol>
<li>$p(k) = \dfrac{G^{(k)}(0)}{k!}$ for $k = 0, 1, 2, \dots$ In particular, two such variables with the same PGF on $(-1, 1)$ have the same distribution.</li>
<li>If $r > 1$, then for $k = 1, 2, \dots$,
$$G^{(k)}(1) = E\big[N(N-1)\cdots(N-k+1)\big],$$
the <strong>factorial moment</strong> of order $k$; all moments of $N$ are finite.</li>
<li>If $r > 1$, then $E(N) = G'(1)$ and $\Var(N) = G''(1) + G'(1) - [G'(1)]^2$.</li>
</ol>
</thm>
<proof>
<p>A power series can be differentiated term by term inside its interval of convergence (<tref t="1.4"></tref>), so for $|s| < r$,
$$G^{(k)}(s) = \sum_{n=k}^{\infty} n(n-1)\cdots(n-k+1)\, p(n)\, s^{n-k}.$$
(1) At $s = 0$ every term vanishes except $n = k$, which gives $k!\,p(k)$.</p>
<p>(2) If $r > 1$ then $s = 1$ lies inside the interval of convergence, and the series at $s = 1$ is $\sum_n n(n-1)\cdots(n-k+1)\,p(n)$, which is the factorial moment by the rule for $E[g(N)]$. It is finite for every $k$; since $n^k$ is a combination of the products $n(n-1)\cdots(n-j+1)$ with $j \le k$, every $E(N^k)$ is finite too.</p>
<p>(3) $k = 1$ gives $E(N) = G'(1)$. With $k = 2$, $E(N^2) = E[N(N-1)] + E(N) = G''(1) + G'(1)$, and $\Var(N) = E(N^2) - [E(N)]^2$.</p>
</proof>

<example id="ex-3.5-read" level="easy" title="from the PGF back to the probabilities" check="1/16" origin="Standard calculation">
<p>$N$ has PGF $G(s) = \dfrac{1}{2 - s}$. Find $P(N = 3)$, $E(N)$ and $\Var(N)$.</p>
<p><strong>Solution.</strong> <em>Is it a PGF?</em> $G(1) = 1$, as it must be. That alone is not enough: the coefficients must also be non-negative, and the expansion below shows that they are.</p>
<p><em>The probabilities are the coefficients.</em> Expand as a geometric series, for $|s| < 2$:
$$G(s) = \frac12\cdot\frac{1}{1 - s/2} = \frac12\sum_{n=0}^\infty\frac{s^n}{2^n} = \sum_{n=0}^\infty\frac{s^n}{2^{n+1}}.$$
The coefficient of $s^n$ is $P(N = n) = \frac{1}{2^{n+1}}$, so $P(N = 3) = \frac1{16}$. Expanding is usually quicker than differentiating three times and dividing by $3!$, but that gives the same: $G'''(s) = \frac{6}{(2 - s)^4}$ and $\frac{G'''(0)}{3!} = \frac{1}{16}$.</p>
<p><em>The moments are derivatives at 1.</em> The radius of convergence is $2 > 1$, so part (3) applies. $G'(s) = \frac{1}{(2 - s)^2}$ and $G''(s) = \frac{2}{(2 - s)^3}$, so $E(N) = G'(1) = 1$ and $\Var(N) = 2 + 1 - 1 = 2$.</p>
<p>Evaluate at 0 for probabilities and at 1 for moments.</p>
</example>

<example id="ex-3.5-die" level="easy" title="the fair die again" check="35/12" origin="Standard calculation; the same die as in topic 3.4, redone with the PGF">
<p>Let $X$ be the score of a fair die. Find $G_X$ and use it to find $E(X)$ and $\Var(X)$.</p>
<p><strong>Solution.</strong> $G_X(s) = \frac16(s + s^2 + s^3 + s^4 + s^5 + s^6)$, a polynomial, so $r = \infty$. Differentiate:
$$G_X'(s) = \tfrac16(1 + 2s + 3s^2 + 4s^3 + 5s^4 + 6s^5), \qquad G_X''(s) = \tfrac16(2 + 6s + 12s^2 + 20s^3 + 30s^4).$$
At $s = 1$: $G_X'(1) = \frac{21}{6} = \frac72$ and $G_X''(1) = \frac{70}{6} = \frac{35}{3}$. So $E(X) = \frac72$, and
$$\Var(X) = \frac{35}{3} + \frac72 - \frac{49}{4} = \frac{140 + 42 - 147}{12} = \frac{35}{12},$$
the value found directly in <tref t="3.4"></tref>.</p>
</example>

<p>For a die, the PGF is no shortcut. It pays off when the PMF has an infinite support and a closed-form PGF, as in the next example.</p>

<example id="ex-3.5-geom" level="gate" title="mean and variance of the number of trials" check="6" origin="Adapted from Siegrist, Generating Functions, Bernoulli Trials (geometric distribution exercise)" origin-url="https://www.randomservices.org/random/expect/Generating.html#btr">
<p>Independent trials, each a success with probability $p \in (0, 1)$, are run until the first success. Let $N$ be the number of trials, so $P(N = n) = p(1 - p)^{n-1}$ for $n = 1, 2, \dots$ (the site's convention for the geometric distribution; see <tref t="4.1"></tref>). Find $G_N$, $E(N)$ and $\Var(N)$, and evaluate $\Var(N)$ for $p = \tfrac13$.</p>
<p><strong>Solution.</strong> Write $q = 1 - p$. <em>The PGF.</em> By the geometric series, for $|qs| < 1$,
$$G_N(s) = \sum_{n=1}^{\infty} p\, q^{n-1} s^n = ps \sum_{n=1}^{\infty} (qs)^{n-1} = \frac{ps}{1 - qs}.$$
The radius of convergence is $r = 1/q > 1$, so the theorem applies.</p>
<p><em>Derivatives.</em> By the quotient rule, $G_N'(s) = \dfrac{p(1 - qs) + ps\,q}{(1 - qs)^2} = \dfrac{p}{(1 - qs)^2}$, and then $G_N''(s) = \dfrac{2pq}{(1 - qs)^3}$. At $s = 1$, using $1 - q = p$:
$$G_N'(1) = \frac{p}{p^2} = \frac1p, \qquad G_N''(1) = \frac{2pq}{p^3} = \frac{2q}{p^2}.$$</p>
<p><em>Mean and variance.</em>
$$E(N) = \frac1p, \qquad \Var(N) = \frac{2q}{p^2} + \frac1p - \frac1{p^2} = \frac{2q + p - 1}{p^2} = \frac{q}{p^2} = \frac{1 - p}{p^2}.$$
For $p = \tfrac13$: $E(N) = 3$ and $\Var(N) = \dfrac{2/3}{1/9} = 6$.</p>
</example>

<h2>Sums of independent variables</h2>

<p>Two discrete random variables $X$ and $Y$ on the same sample space are <strong>independent</strong> if $P(X = x, Y = y) = P(X = x)\,P(Y = y)$ for all $x$ and $y$; that is, every event $\{X = x\}$ is independent of every event $\{Y = y\}$ in the sense of <tref t="3.2"></tref>. Independence of random variables in general is treated in <tref t="5.3"></tref>.</p>

<thm id="thm-pgf-sum" title="PGF of a sum">
<p>If $X$ and $Y$ are independent and take values in $\{0, 1, 2, \dots\}$, then $G_{X+Y}(s) = G_X(s)\, G_Y(s)$ for $|s| \le 1$.</p>
</thm>
<proof>
<p>For $|s| \le 1$ both series converge absolutely, so their product may be expanded and summed in any order:
$$G_X(s)\,G_Y(s) = \sum_x \sum_y s^{x+y}\, P(X = x)\, P(Y = y) = \sum_x \sum_y s^{x+y}\, P(X = x, Y = y) = E\left(s^{X+Y}\right),$$
the second step by independence and the third by the rule for $E[g(X, Y)]$, whose proof is the same as in <tref t="3.4"></tref>.</p>
</proof>

<p>Multiplying the two polynomials collects, for each $n$, all the pairs with $x + y = n$, which is exactly the sum $P(X + Y = n) = \sum_x P(X = x)P(Y = n - x)$. The PGF does this bookkeeping for us. By induction, the total of $n$ independent throws of the same die has PGF $G_X(s)^n$.</p>

<figure data-fig="pgf-sum-dice" data-caption="The PMF of the total of $n$ independent throws of a fair die, computed as the coefficients of $G(s)^n$ with $G(s) = \tfrac16(s + \cdots + s^6)$. The mean $\tfrac72 n$ and variance $\tfrac{35}{12} n$ in the readout are computed from these coefficients. As $n$ grows the shape approaches a bell curve, a first look at the central limit theorem of topic 6.5."></figure>

<example id="ex-3.5-dice" level="easy" title="back to the two dice" check="1/36" origin="Adapted from Siegrist, Generating Functions, Examples and Applications: Dice (second exercise)" origin-url="https://www.randomservices.org/random/expect/Generating.html#Examples">
<p>Solve the opening problem: find the distribution of the total $T = X + Y$, where $X$ is uniform on $\{0, 1, \dots, 5\}$ and $Y$ is uniform on $\{0, 6, \dots, 30\}$, independently. In particular find $P(T = 17)$.</p>
<p><strong>Solution.</strong> By the finite geometric sum $1 + u + \cdots + u^{m-1} = \frac{1 - u^m}{1 - u}$ (for $u \ne 1$, and here $|u| < 1$),
$$G_X(s) = \frac16 \sum_{k=0}^{5} s^k = \frac16 \cdot \frac{1 - s^6}{1 - s}, \qquad G_Y(s) = \frac16 \sum_{j=0}^{5} s^{6j} = \frac16 \cdot \frac{1 - s^{36}}{1 - s^6}, \qquad |s| < 1.$$
By the theorem, for $|s| < 1$, the factor $1 - s^6$ cancels:
$$G_T(s) = \frac1{36} \cdot \frac{1 - s^{36}}{1 - s} = \frac1{36} \sum_{n=0}^{35} s^n.$$
Both sides are polynomials that agree for $|s| < 1$, so they are the same polynomial. By part (1) of the PGF theorem, $P(T = n) = \frac1{36}$ for $n = 0, 1, \dots, 35$: the total is uniform on $\{0, \dots, 35\}$, and $P(T = 17) = \frac1{36}$.</p>
<p>Directly: each $n$ in $\{0, \dots, 35\}$ is $6j + k$ for exactly one pair $(j, k)$, the quotient and remainder on division by 6. The PGF found this without our having to spot it.</p>
</example>

<h3 id="random-sums">Sums of a random number of terms</h3>

<p>A shop has $N$ customers in a day, and customer $i$ buys $X_i$ items. The total sold, $Y = X_1 + \dots + X_N$, adds up a <em>random</em> number of random terms, so the product rule above does not apply directly. The PGF still handles it: you substitute one PGF into the other.</p>

<thm id="thm-pgf-random-sum" title="PGF of a random sum">
<p>Let $X_1, X_2, \dots$ be independent and identically distributed with values in $\{0, 1, 2, \dots\}$ and common PGF $G_X$. Let $N$ take values in $\{0, 1, 2, \dots\}$, have PGF $G_N$, and be independent of the sequence $X_1, X_2, \dots$. Put $Y = X_1 + \dots + X_N$, with $Y = 0$ when $N = 0$. Then</p>
<ol>
<li>$G_Y(s) = G_N\big(G_X(s)\big)$ for $|s| \le 1$;</li>
<li>if $E(N)$ and $E(X_1)$ are finite, then $E(Y) = E(N)\,E(X_1)$.</li>
</ol>
</thm>
<proof>
<p>Write $S_n = X_1 + \dots + X_n$ (with $S_0 = 0$), so that $Y = S_n$ on the event $\{N = n\}$. The event $\{S_n = k\}$ depends only on $X_1, \dots, X_n$, which are independent of $N$. Splitting by the value of $N$,
$$P(Y = k) = \sum_{n \ge 0} P(N = n,\ S_n = k) = \sum_{n \ge 0} P(N = n)\,P(S_n = k).$$
(1) For $|s| \le 1$, multiply by $s^k$ and add over $k$. The double sum converges absolutely, since $\sum_n \sum_k |s|^k P(N = n)P(S_n = k) \le \sum_n P(N = n) = 1$, so the order of summation may be swapped. By the product rule for sums of independent variables, $\sum_k s^k P(S_n = k) = G_X(s)^n$, so
$$G_Y(s) = \sum_{n \ge 0} P(N = n)\,G_X(s)^n = G_N\big(G_X(s)\big).$$
The right side makes sense because $|G_X(s)| \le 1$.</p>
<p>(2) In the same way, with all terms non-negative so the order may again be swapped,
$$\begin{aligned} E(Y) = \sum_k k\,P(Y = k) &= \sum_{n \ge 0} P(N = n) \sum_k k\,P(S_n = k) \\ &= \sum_{n\ge0} P(N = n)\, n\,E(X_1) = E(N)\,E(X_1), \end{aligned}$$
using $E(S_n) = n\,E(X_1)$ by linearity (<tref t="3.4"></tref>).</p>
</proof>

<p>Siegrist states the same result for moment generating functions: if $X_i$ has MGF $M_X$, the MGF of $Y$ is $G_N(M_X(t))$. Putting $s = e^t$ turns one form into the other. Jagannathan's notes prove it by conditioning on $N$, using the conditional expectations of <tref t="5.2"></tref>. The proof above does the same conditioning by hand, splitting into the events $\{N = n\}$.</p>

<example id="ex-3.5-dicecoins" level="gate" title="as many tosses as the die says" check="665/2187" origin="Standard calculation">
<p>A fair die is rolled, and then a coin that lands heads with probability $\frac13$ is tossed as many times as the die shows. Let $Y$ be the number of heads. Find $E(Y)$ and $P(Y = 0)$.</p>
<p><strong>Solution.</strong> $Y = X_1 + \cdots + X_N$, where $N$ is the score and $X_i$ is 1 for a head on toss $i$ and 0 for a tail. The ingredients are
$$G_N(s) = \frac{s + s^2 + \cdots + s^6}{6}, \qquad G_X(s) = \frac23 + \frac13s = \frac{2 + s}{3}.$$</p>
<p><em>Mean.</em> $E(Y) = E(N)E(X_1) = \frac72\cdot\frac13 = \frac76$.</p>
<p><em>Substitute one PGF into the other.</em> $G_Y(s) = G_N\big(\frac{2 + s}{3}\big)$. The order matters: the PGF of the <em>number of terms</em> goes outside. Then
$$\begin{aligned} P(Y = 0) = G_Y(0) = G_N\big(\tfrac23\big) &= \frac16\Big[\frac23 + \Big(\frac23\Big)^2 + \cdots + \Big(\frac23\Big)^6\Big] \\ &= \frac16\cdot 2\Big[1 - \Big(\frac23\Big)^6\Big] = \frac{665}{2187} \approx 0.304. \end{aligned}$$</p>
<p><em>Check by total probability.</em> If the die shows $n$, all $n$ tosses are tails with probability $\big(\frac23\big)^n$, and averaging over the six scores gives the same sum.</p>
</example>

<example id="ex-3.5-thin" level="easy" title="a faulty counter, with PGFs" check="exp(-1.2)" origin="Adapted from Jagannathan, EE5110 Lecture 11 (Random Variables: Types and CDF), Exercise 5 (a faulty Geiger counter), solved here with the random-sum theorem of Lecture 24" origin-url="https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm">
<p>A source emits $N \sim$ Poisson(4) particles in an hour. A counter registers each one independently with probability $0.3$. Find the distribution of the number $Y$ registered, and $P(Y = 0)$.</p>
<p><strong>Solution.</strong> $Y = X_1 + \dots + X_N$, where $X_i = 1$ if particle $i$ is registered and $0$ otherwise, so $G_X(s) = 0.7 + 0.3s$. The PGF of $N$ is
$$G_N(s) = \sum_{n=0}^\infty e^{-4}\frac{4^n}{n!}s^n = e^{-4}e^{4s} = e^{4(s - 1)}.$$
By the theorem,
$$G_Y(s) = G_N(0.7 + 0.3s) = e^{4(0.7 + 0.3s - 1)} = e^{1.2(s - 1)},$$
which is the PGF of Poisson(1.2). A PGF determines the distribution, so $Y \sim$ Poisson(1.2) and $P(Y = 0) = G_Y(0) = e^{-1.2} \approx 0.301$. In general, keeping each point of a Poisson($\lambda$) count with probability $p$ leaves a Poisson($\lambda p$) count.</p>
</example>

<remark>
<p><em>Variables that can be negative.</em> For an integer-valued $X$ that can also take negative values, the same definition $G_X(z) = E(z^X) = \sum_{i} z^i P(X = i)$ still works. Now the sum runs over all integers, and it contains negative powers of $z$. It always converges absolutely on the circle $|z| = 1$, and in general on a ring $\alpha < |z| < \beta$ with $\alpha \le 1 \le \beta$. For example, if $B \sim$ Bin(4, 1/3) and $X = B - 1$, then $G_X(z) = z^{-1}G_B(z) = \frac{(\frac13 z + \frac23)^4}{z}$. The coefficient of $z^{-1}$ is $P(X = -1) = (\frac23)^4 = \frac{16}{81}$ (Jagannathan, EE5110 Lecture 24, §24.1.1 and Exercise 1).</p>
</remark>

<h2>The moment generating function</h2>

<p>The PGF needs values in $\{0, 1, 2, \dots\}$. For a general random variable we put $s = e^t$, so that $s^X$ becomes $e^{tX}$.</p>

<defn id="def-mgf" title="moment generating function">
<p>The <strong>moment generating function</strong> (MGF) of a random variable $X$ is
$$M_X(t) = E\left(e^{tX}\right) = \sum_x e^{tx}\, p(x) \quad\text{or}\quad \int_{-\infty}^{\infty} e^{tx} f(x)\,dx.$$
Since $e^{tX} > 0$, $M_X(t)$ is always defined, as a positive number or $+\infty$, and $M_X(0) = 1$. We say that $X$ <strong>has an MGF</strong> if there is $h > 0$ with $M_X(t) < \infty$ for all $t \in (-h, h)$.</p>
</defn>

<p>If $N$ takes values in $\{0, 1, 2, \dots\}$, then $M_N(t) = E[(e^t)^N] = G_N(e^t)$; for example the die has $M_X(t) = \frac16(e^t + e^{2t} + \cdots + e^{6t})$.</p>

<thm id="thm-mgf-moments" title="moments from the MGF">
<p>Suppose $M_X(t) < \infty$ for all $t \in (-h, h)$, where $h > 0$. Then</p>
<ol>
<li>$E(|X|^n) < \infty$ for every $n = 1, 2, \dots$;</li>
<li>$M_X(t) = \displaystyle\sum_{n=0}^{\infty} \frac{E(X^n)}{n!}\, t^n$ for $|t| < h$;</li>
<li>$M_X^{(n)}(0) = E(X^n)$; in particular $E(X) = M_X'(0)$ and $\Var(X) = M_X''(0) - [M_X'(0)]^2$.</li>
</ol>
</thm>
<proof>
<p>(1) Fix $0 < u < h$. Since $e^{u|x|} \le e^{ux} + e^{-ux}$, we get $E(e^{u|X|}) \le M_X(u) + M_X(-u) < \infty$. One term of the exponential series gives $\frac{(u|x|)^n}{n!} \le e^{u|x|}$, so $E|X|^n \le \frac{n!}{u^n} E(e^{u|X|}) < \infty$.</p>
<p>(2) Fix $t$ with $|t| < h$ and let $S_N = \sum_{n=0}^{N} \frac{(tX)^n}{n!}$, the partial sums of the exponential series, so $S_N \to e^{tX}$ for every outcome. Each $|S_N| \le \sum_{n} \frac{|tX|^n}{n!} = e^{|t||X|}$, and $E(e^{|t||X|}) \le M_X(|t|) + M_X(-|t|) < \infty$ as in (1). So the $S_N$ are dominated by one integrable variable, and the dominated convergence theorem (<tref t="3.4"></tref>) gives $E(S_N) \to E(e^{tX}) = M_X(t)$. By linearity and (1), $E(S_N) = \sum_{n=0}^{N} \frac{E(X^n)}{n!}\, t^n$.</p>
<p>(3) By (2), $M_X$ is a power series on $(-h, h)$. The coefficient of $t^n$ in a power series is its $n$-th derivative at 0 divided by $n!$ (<tref t="1.4"></tref>), so $M_X^{(n)}(0)/n! = E(X^n)/n!$. The variance formula is $\Var(X) = E(X^2) - [E(X)]^2$.</p>
</proof>

<beyond title="a second route to the mean, by dominated convergence">
<p>Jagannathan's notes and MIT 6.436J take a second route to $M_X'(0) = E(X)$: differentiate inside the expectation. The derivative at 0 is the limit of $E\big[\frac{e^{\delta X} - 1}{\delta}\big]$ as $\delta \to 0$, and $\frac{e^{\delta X} - 1}{\delta} \to X$ for every outcome. Fix $0 < u < h$ as in the proof above, so that $E(e^{u|X|}) < \infty$. By the mean value theorem $|e^{y} - 1| \le |y|\,e^{|y|}$, so for $0 < |\delta| \le u/2$ the quotient is at most $|X|\,e^{u|X|/2}$, which is at most $\frac{2}{u} e^{u|X|}$ and so integrable. Dominated convergence lets the limit pass inside: $M_X'(0) = E(X)$. Exchanging a limit and an expectation is the whole difficulty, and the dominated convergence theorem is the tool for it.</p>
</beyond>

<p>So the moments are the Taylor coefficients of the MGF, up to the factor $n!$. That gives two ways to read them off: differentiate at 0, or expand $M_X(t)$ as a series and match coefficients. The second is often quicker.</p>

<example id="ex-3.5-mgf-read" level="easy" title="an MGF that shows its PMF" check="5/6" origin="Standard calculation">
<p>$X$ has MGF $M_X(t) = \frac16e^{-t} + \frac13 + \frac12e^{2t}$. Find the distribution of $X$, and $E(X)$ and $\Var(X)$ in two ways.</p>
<p><strong>Solution.</strong> <em>Read it.</em> For a discrete variable $M_X(t) = \sum_x p(x)e^{tx}$: each exponent shows a value, and the number in front is its probability. The constant $\frac13$ is $\frac13e^{0t}$. So the PMF
$$P(X = -1) = \tfrac16, \qquad P(X = 0) = \tfrac13, \qquad P(X = 2) = \tfrac12$$
has this MGF. By the uniqueness property in the next theorem, no other distribution does.</p>
<p><em>Moments by differentiating.</em> $M_X'(t) = -\frac16e^{-t} + e^{2t}$ and $M_X''(t) = \frac16e^{-t} + 2e^{2t}$. At $t = 0$: $E(X) = \frac56$, $E(X^2) = \frac{13}{6}$, so $\Var(X) = \frac{13}{6} - \frac{25}{36} = \frac{53}{36}$.</p>
<p><em>Moments from the PMF.</em> $E(X) = -\frac16 + 0 + 1 = \frac56$ and $E(X^2) = \frac16 + 0 + 2 = \frac{13}{6}$, the same.</p>
</example>

<example id="ex-3.5-normal" level="gate" title="the moments of a standard normal variable" check="3" origin="Adapted from Siegrist, Generating Functions, The Normal Distribution (#nor1)" origin-url="https://www.randomservices.org/random/expect/Generating.html#nor">
<p>$Z$ has density $\phi(z) = \frac{1}{\sqrt{2\pi}} e^{-z^2/2}$ for all real $z$ (the standard normal density of <tref t="4.5"></tref>, where it is shown that $\int \phi = 1$). Find $M_Z(t)$, and from it $E(Z^3)$ and $E(Z^4)$.</p>
<p><strong>Solution.</strong> <em>Complete the square.</em> $tz - \frac{z^2}{2} = \frac{t^2}{2} - \frac{(z - t)^2}{2}$, so
$$M_Z(t) = \int_{-\infty}^{\infty} e^{tz} \frac{e^{-z^2/2}}{\sqrt{2\pi}}\,dz = e^{t^2/2} \int_{-\infty}^{\infty} \frac{1}{\sqrt{2\pi}} e^{-(z - t)^2/2}\,dz = e^{t^2/2},$$
since the last integrand is $\phi$ shifted by $t$, which still has total area 1. This is finite for every $t$.</p>
<p><em>Expand.</em> Using $e^u = \sum_k u^k/k!$ with $u = t^2/2$:
$$M_Z(t) = \sum_{k=0}^{\infty} \frac{t^{2k}}{2^k\, k!} = 1 + \frac{t^2}{2} + \frac{t^4}{8} + \cdots$$
<em>Match coefficients</em> with $\sum_n E(Z^n)\,t^n/n!$. Only even powers appear, so $E(Z^n) = 0$ for odd $n$; in particular $E(Z^3) = 0$. For $n = 4$: $\frac{E(Z^4)}{4!} = \frac18$, so $E(Z^4) = \frac{24}{8} = 3$. (Also $\frac{E(Z^2)}{2!} = \frac12$ gives $E(Z^2) = 1$.)</p>
<p>Differentiating $e^{t^2/2}$ four times would give the same answer with much more work.</p>
</example>

<thm id="thm-mgf-props" title="transformations, sums, uniqueness">
<ol>
<li>For constants $a, b$: $M_{a + bX}(t) = e^{at}\, M_X(bt)$.</li>
<li>If $X$ and $Y$ are independent, then $M_{X+Y}(t) = M_X(t)\, M_Y(t)$ for every $t$.</li>
<li>(Uniqueness.) If $M_X(t) = M_Y(t) < \infty$ for all $t$ in some interval $(-h, h)$ with $h > 0$, then $X$ and $Y$ have the same distribution.</li>
</ol>
</thm>
<proof>
<p>(1) $e^{t(a + bX)} = e^{at} e^{(bt)X}$; take expectations, using linearity to move the constant $e^{at}$ outside.</p>
<p>(2) For discrete $X$ and $Y$, the computation in the proof of the PGF-of-a-sum theorem works with $e^{tx}$ in place of $s^x$; since all terms are positive, rearranging the double sum is allowed even when it is infinite. The general case uses $E(UV) = E(U)E(V)$ for independent $U, V$, proved in <tref t="5.3"></tref>.</p>
<p>(3) Both Jagannathan (Lecture 25, Theorem 25.5) and MIT 6.436J (Lecture 13, Theorem 1) state this without proof. We prove only the case of values in $\{0, 1, 2, \dots\}$. There $M_X(t) = G_X(e^t)$, so $G_X(s) = G_Y(s)$ for $s$ in the interval $(e^{-h}, e^{h})$ around 1. Two power series that agree on an interval of positive length have the same coefficients (they are analytic functions; <tref t="1.4"></tref>), so $p_X = p_Y$. The general case needs the inversion theory of Laplace or Fourier transforms, which we do not cover.</p>
</proof>

<example id="ex-3.5-mgf-exp" level="gate" title="finding a distribution by recognising its MGF" check="3/4" origin="Standard calculation">
<p>$X$ has density $\lambda e^{-\lambda x}$, $x > 0$. (a) Find $M_X(t)$ and where it is finite. (b) Read off $E(X^n)$, and evaluate $E(X^3)$ for $\lambda = 2$. (c) Find the distribution of $Y = 3X$.</p>
<p><strong>Solution.</strong> (a) Combine the exponents:
$$M_X(t) = \int_0^\infty e^{tx}\lambda e^{-\lambda x}\,dx = \lambda\int_0^\infty e^{-(\lambda - t)x}\,dx = \frac{\lambda}{\lambda - t} \qquad\text{for } t < \lambda.$$
For $t \ge \lambda$ the exponent no longer decays and the integral is $+\infty$. Always state the range: the formula $\frac{\lambda}{\lambda - t}$ would give a negative "expectation" for $t > \lambda$.</p>
<p>(b) Expand rather than differentiate. For $|t| < \lambda$,
$$\frac{\lambda}{\lambda - t} = \frac{1}{1 - t/\lambda} = \sum_{n=0}^\infty\frac{t^n}{\lambda^n}.$$
The coefficient of $t^n$ is $\frac{E(X^n)}{n!}$, so $E(X^n) = \frac{n!}{\lambda^n}$. For $\lambda = 2$, $E(X^3) = \frac68 = \frac34$.</p>
<p>(c) By part (1) with $a = 0$, $b = 3$: $M_Y(t) = M_X(3t) = \frac{\lambda}{\lambda - 3t} = \frac{\lambda/3}{\lambda/3 - t}$ for $t < \frac\lambda3$. This is the formula in (a) with $\lambda/3$ in place of $\lambda$. By uniqueness, $Y$ has density $\frac\lambda3e^{-\lambda y/3}$, $y > 0$: again exponential, with three times the mean.</p>
</example>

<example id="ex-3.5-mgf-sum" level="gate" title="shifting, scaling and adding" check="5" origin="Standard calculation">
<p>$Z_1$ and $Z_2$ are independent standard normal variables and $W = 3 + Z_1 - 2Z_2$. Find the MGF of $W$. Use it to find $\Var(W)$ and $P(W > 3)$.</p>
<p><strong>Solution.</strong> <em>One factor for each piece.</em> From the normal example above, $M_Z(t) = e^{t^2/2}$. By part (1) with $a = 0$, $b = -2$, the MGF of $-2Z_2$ is $M_Z(-2t) = e^{(-2t)^2/2} = e^{2t^2}$. By part (2) the MGF of the independent sum $Z_1 + (-2Z_2)$ is the product, and by part (1) the shift 3 contributes $e^{3t}$:
$$M_W(t) = e^{3t}\cdot e^{t^2/2}\cdot e^{2t^2} = e^{3t + 5t^2/2} \qquad\text{for all } t.$$</p>
<p><em>Recognise it.</em> By part (1) again, $3 + \sqrt5\,Z$ with $Z$ standard normal has MGF $e^{3t}e^{(\sqrt5t)^2/2} = e^{3t + 5t^2/2}$, the same function. By uniqueness $W$ has the same distribution as $3 + \sqrt5\,Z$.</p>
<p><em>Read off.</em> $E(W) = 3$ and $\Var(W) = 5\Var(Z) = 5$. Also $P(W > 3) = P(Z > 0) = \frac12$, by the symmetry of the normal density.</p>
<p>The 5 is $1^2 + (-2)^2$. The minus sign disappears because it is squared, so $3 + Z_1 + 2Z_2$ has the same distribution as $W$.</p>
</example>

<p>Uniqueness is how MGFs identify distributions: compute the MGF of a new variable, recognise it as the MGF of a known family, and conclude that the variable belongs to that family. In <tref t="4.5"></tref> this shows that a sum of independent normal variables is normal; in <tref t="4.4"></tref> that a sum of independent exponential variables with the same rate has a gamma distribution.</p>

<remark>
<p>Taking logarithms gives a quicker route to the variance. Let $K(t) = \ln M_X(t)$. Then $K' = M_X'/M_X$ and $K'' = \big(M_X'' M_X - (M_X')^2\big)/M_X^2$. Since $M_X(0) = 1$,
$$K'(0) = E(X), \qquad K''(0) = M_X''(0) - [M_X'(0)]^2 = \Var(X).$$
For example, $K(t) = \ln e^{t^2/2} = t^2/2$ for the standard normal, so $\Var(Z) = K''(0) = 1$ at once.</p>
</remark>

<h2>The characteristic function</h2>
<p><em>A note on scope.</em> The 2027 syllabus names moment and probability generating functions but not characteristic functions. GATE ST 2022 Q.49 nevertheless asked about one (it is in the chapter quiz), so this site treats them as part of the syllabus.</p>
<p>The MGF has one weakness: $e^{tX}$ can be huge, so $E(e^{tX})$ can be infinite. For the Cauchy distribution it is infinite for every $t \ne 0$ (Jagannathan, Lecture 25, Example 25.4). The cure is to put an imaginary number in the exponent. The values of $e^{i\theta}$ never grow, so the expectation always exists.</p>
<p><strong>What we need about complex numbers.</strong> With $i = \sqrt{-1}$ and real $\theta$, Euler's formula is $e^{i\theta} = \cos\theta + i \sin\theta$. This is a point on the unit circle, so $|e^{i\theta}| = \sqrt{\cos^2\theta + \sin^2\theta} = 1$, and $e^{i\alpha} e^{i\beta} = e^{i(\alpha + \beta)}$. For a complex-valued random variable $W = U + iV$ with bounded real and imaginary parts we define $E(W) = E(U) + i E(V)$. Linearity carries over.</p>

<defn id="def-chf" title="characteristic function">
<p>The <strong>characteristic function</strong> of a random variable $X$ is
$$\varphi_X(t) = E\left(e^{itX}\right) = E[\cos(tX)] + i\,E[\sin(tX)], \qquad t \in \R.$$
If $X$ has PDF $f$, $\varphi_X(t) = \int_{-\infty}^\infty e^{itx} f(x)\,dx$, the Fourier transform of $f$ (with this sign convention).</p>
</defn>

<thm id="thm-chf" title="properties of the characteristic function">
<ol>
<li>$\varphi_X(t)$ exists for every random variable and every real $t$; $\varphi_X(0) = 1$ and $|\varphi_X(t)| \le 1$.</li>
<li>$\varphi_X$ is continuous.</li>
<li>For constants $a, b$: $\varphi_{a + bX}(t) = e^{iat}\, \varphi_X(bt)$.</li>
<li>If $X$ and $Y$ are independent, $\varphi_{X+Y}(t) = \varphi_X(t)\, \varphi_Y(t)$.</li>
<li>(Uniqueness.) If $\varphi_X(t) = \varphi_Y(t)$ for all real $t$, then $X$ and $Y$ have the same distribution.</li>
<li>If $E|X|^n < \infty$, then $\varphi_X^{(n)}(0) = i^n E(X^n)$.</li>
<li>If $M_X(t) < \infty$ on an interval $(-h, h)$, then $\varphi_X(t) = M_X(it)$ there, in the sense of the power series of part 2 of the MGF moment theorem.</li>
</ol>
</thm>
<proof sketch>
<p>(1) $\cos(tX)$ and $\sin(tX)$ lie in $[-1, 1]$, so their expectations exist; at $t = 0$ they are 1 and 0. For the bound, write the complex number $\varphi_X(t)$ in polar form as $|\varphi_X(t)|\,e^{i\theta}$. Then
$$|\varphi_X(t)| = e^{-i\theta} \varphi_X(t) = E\big(e^{i(tX - \theta)}\big) = E[\cos(tX - \theta)] + i\,E[\sin(tX - \theta)].$$
The left side is real, so the imaginary part is 0, and $|\varphi_X(t)| = E[\cos(tX - \theta)] \le 1$. The same rotation shows $|E(W)| \le E|W|$ for any bounded complex $W$.</p>
<p>(2) $|\varphi_X(t + h) - \varphi_X(t)| = |E[e^{itX}(e^{ihX} - 1)]| \le E|e^{ihX} - 1|$. As $h \to 0$, $|e^{ihX} - 1| \to 0$ for every outcome, and it never exceeds 2. By bounded convergence (<tref t="3.4"></tref>) the right side tends to 0.</p>
<p>(3) $e^{it(a + bX)} = e^{iat} e^{i(bt)X}$; take expectations.</p>
<p>(4) $e^{it(X+Y)} = e^{itX} e^{itY}$. Expanding into cosines and sines, each of the four real products, such as $\cos(tX)\sin(tY)$, has expectation equal to the product of expectations by independence (<tref t="5.3"></tref>); reassembling gives $\varphi_X(t)\varphi_Y(t)$.</p>
<p>(5)–(7) are stated without proof. Uniqueness comes from an inversion formula that recovers the CDF from $\varphi_X$ (Fourier inversion: Jagannathan, Lecture 26, Theorem 26.3; Siegrist, Generating Functions). Part (6) is Jagannathan's Theorem 26.4 and is in Siegrist; it comes from differentiating inside the expectation, justified by dominated convergence as for the MGF. Part (7) replaces $t$ by $it$ in the power series of the MGF.</p>
</proof>

<p>So the characteristic function has every useful property of the MGF (sums become products, it determines the distribution, it gives moments) and none of the existence problems. The price is complex arithmetic. When the MGF exists, part (7) gives $\varphi_X$ at once: the standard normal has $\varphi_Z(t) = M_Z(it) = e^{(it)^2/2} = e^{-t^2/2}$ (Jagannathan, Lecture 26, Example 3). The Cauchy distribution, which has no MGF, has $\varphi_X(t) = e^{-|t|}$ (Jagannathan, Lecture 26, Example 2, by contour integration; we state it without proof). Note the corner at $t = 0$: $\varphi_X$ is not differentiable there, matching the fact that $E|X| = \infty$.</p>

<beyond title="Bochner's theorem: which functions are characteristic functions?">
<p>Parts 1 and 2 of the theorem above say that every characteristic function has $\varphi(0) = 1$ and is continuous. A third property is less obvious. Call a function $\varphi : \R \to \mathbb{C}$ <strong>non-negative definite</strong> if, for every $n$, all real numbers $t_1, \dots, t_n$ and all complex numbers $z_1, \dots, z_n$,
$$\sum_{j=1}^{n} \sum_{k=1}^{n} z_j\, \overline{z_k}\; \varphi(t_j - t_k) \;\ge\; 0,$$
where $\overline{z}$ is the complex conjugate. (The condition says the double sum is real and not negative.) With $n = 1$ it says $\varphi(0) \ge 0$; with $n = 2$ it forces $\varphi(-t) = \overline{\varphi(t)}$ and $|\varphi(t)| \le \varphi(0)$.</p>
<p><strong>Bochner's theorem.</strong> A function $\varphi : \R \to \mathbb{C}$ is the characteristic function of some random variable if and only if (a) $\varphi(0) = 1$, (b) $\varphi$ is continuous, and (c) $\varphi$ is non-negative definite. (Jagannathan, EE5110 Lecture 26, Theorems 26.1 and 26.2; the notes state the converse without proof.)</p>
<p><em>Proof that every characteristic function has (a), (b), (c).</em> Parts (a) and (b) are parts 1 and 2 of the theorem above. For (c), let $W = \sum_j z_j e^{i t_j X}$, a bounded complex random variable. Then
$$|W|^2 = W\,\overline{W} = \sum_{j}\sum_{k} z_j \overline{z_k}\, e^{i (t_j - t_k) X},$$
and taking expectations term by term gives $\sum_j \sum_k z_j \overline{z_k}\,\varphi(t_j - t_k) = E|W|^2 \ge 0$. (The notes reach the same conclusion through an inequality that drops the cross terms $j \ne k$; that step is not valid in general, but the identity above avoids it.)</p>
<p><em>Sketch of the converse.</em> This is an outline, not a complete proof.</p>
<ol>
<li><em>When $\int |\varphi| < \infty$.</em> Define $f(x) = \frac{1}{2\pi}\int_{-\infty}^{\infty} e^{-itx}\varphi(t)\,dt$. For $T > 0$, a change of variables gives
$$\frac1T \int_0^T\!\!\int_0^T \varphi(s - u)\, e^{-i(s-u)x}\, ds\, du = \int_{-T}^{T} \Big(1 - \frac{|v|}{T}\Big) \varphi(v)\, e^{-ivx}\, dv.$$
The left side is a limit of the double sums in (c), with $z_j = e^{-i t_j x}\,\Delta/\sqrt{T}$ for a fine grid $t_j$ of spacing $\Delta$, so it is $\ge 0$. As $T \to \infty$ the right side tends to $2\pi f(x)$ by dominated convergence, so $f \ge 0$. Fourier inversion then shows that $f$ integrates to $\varphi(0) = 1$ and has characteristic function $\varphi$: it is a density.</li>
<li><em>In general.</em> For $\varepsilon > 0$ let $\varphi_\varepsilon(t) = \varphi(t)\,e^{-\varepsilon t^2/2}$. It satisfies (a)–(c), because $e^{-\varepsilon t^2/2}$ is the characteristic function of a normal variable and the product of two non-negative definite functions is non-negative definite (the Schur product theorem for matrices). It is integrable, since $|\varphi| \le 1$. By step 1 it is the characteristic function of some $X_\varepsilon$. As $\varepsilon \to 0$, $\varphi_\varepsilon \to \varphi$ at every $t$ and $\varphi$ is continuous at 0, so by Lévy's continuity theorem (<tref t="6.1"></tref>) $\varphi$ is the characteristic function of the limit in distribution of $X_\varepsilon$.</li>
</ol>
<p>Why it matters: to show that a proposed function is a characteristic function, you need not find the distribution; checking (a)–(c) is enough. In practice (c) is hard to check by hand, which is why the theorem is mostly used in theory. For example, $\varphi(t) = \cos t$ is non-negative definite, because it is the characteristic function of $X = \pm 1$ with probability $\frac12$ each.</p>
</beyond>

<example id="ex-3.5-chf-coin" level="easy" title="a random sign, and the sum of two" check="1/2" origin="Standard calculation">
<p>$X$ and $Y$ are independent, each equal to $1$ or $-1$ with probability $\frac12$. Find $\varphi_X$, check $E(X)$ and $E(X^2)$ from it, and find the distribution of $X + Y$.</p>
<p><strong>Solution.</strong> <em>The characteristic function.</em> $\varphi_X(t) = \frac12e^{it} + \frac12e^{-it}$. By Euler's formula the sines cancel, leaving $\varphi_X(t) = \cos t$.</p>
<p><em>Moments, part (6).</em> $\varphi_X'(0) = -\sin 0 = 0 = i\,E(X)$, so $E(X) = 0$. And $\varphi_X''(0) = -\cos 0 = -1 = i^2E(X^2) = -E(X^2)$, so $E(X^2) = 1$. Each differentiation brings out a factor $i$, which must be divided out.</p>
<p><em>The sum.</em> By part (4), $\varphi_{X+Y}(t) = \cos^2 t$. To read a distribution off it, write it in exponentials again:
$$\cos^2 t = \Big(\frac{e^{it} + e^{-it}}{2}\Big)^2 = \frac14e^{2it} + \frac12 + \frac14e^{-2it}.$$
This is the characteristic function of the PMF $P(2) = \frac14$, $P(0) = \frac12$, $P(-2) = \frac14$. By uniqueness that is the distribution of $X + Y$, so $P(X + Y = 0) = \frac12$, as counting the four sign patterns confirms.</p>
</example>

<example id="ex-3.5-chf-unif" level="easy" title="characteristic function of a uniform variable" check="2/pi" origin="Adapted from Siegrist, Generating Functions, Uniform Distributions (the moment generating function of a uniform variable), done here for the characteristic function" origin-url="https://www.randomservices.org/random/expect/Generating.html#uni">
<p>$X$ is uniform on $(-1, 1)$. Find $\varphi_X(t)$ and evaluate it at $t = \pi/2$.</p>
<p><strong>Solution.</strong> The density is $\frac12$ on $(-1, 1)$. <em>Imaginary part.</em> $\sin(tx)$ is an odd function of $x$ and the density is even, so $E[\sin(tX)] = \frac12 \int_{-1}^{1} \sin(tx)\,dx = 0$. <em>Real part.</em> For $t \ne 0$,
$$E[\cos(tX)] = \frac12 \int_{-1}^{1} \cos(tx)\,dx = \frac12 \Big[\frac{\sin(tx)}{t}\Big]_{-1}^{1} = \frac{\sin t}{t}.$$
So $\varphi_X(t) = \dfrac{\sin t}{t}$ for $t \ne 0$, and $\varphi_X(0) = 1$. At $t = \pi/2$: $\varphi_X(\pi/2) = \dfrac{1}{\pi/2} = \dfrac{2}{\pi} \approx 0.637$.</p>
<p>Two checks: $|\sin t / t| \le 1$, as part (1) requires, and $\sin t / t \to 1$ as $t \to 0$, as continuity requires. The function is real because the distribution is symmetric about 0: for any $X$ with the same distribution as $-X$ the sine part cancels.</p>
</example>

<example id="ex-3.5-chf-sum" level="gate" title="the sum of two uniform variables" check="3/4" origin="Adapted from Siegrist, Transformations of Random Variables, the exercise computing the convolution of two standard uniform densities (the triangular density), shifted to (−1, 1) and done here with characteristic functions" origin-url="https://www.randomservices.org/random/dist/Transformations.html#irh">
<p>$X$ and $Y$ are independent, each uniform on $(-1, 1)$, and $S = X + Y$. Show that $S$ has the triangular density $g(x) = \frac{2 - |x|}{4}$ on $(-2, 2)$, and find $P(|S| \le 1)$.</p>
<p><strong>Solution.</strong> <em>Characteristic function of $S$.</em> By the product rule and the previous example, $\varphi_S(t) = \left(\frac{\sin t}{t}\right)^2$.</p>
<p><em>Characteristic function of $g$.</em> $g$ is even, so the sine part vanishes and, for $t \ne 0$,
$$\int_{-2}^{2} \cos(tx)\, \frac{2 - |x|}{4}\,dx = \frac12 \int_0^2 (2 - x)\cos(tx)\,dx = \frac12 \cdot \frac{1 - \cos 2t}{t^2} = \frac{\sin^2 t}{t^2},$$
integrating by parts once and using $1 - \cos 2t = 2\sin^2 t$.</p>
<p><em>Uniqueness.</em> The two characteristic functions agree for every $t$, so $S$ has density $g$. Then
$$P(|S| \le 1) = 1 - 2\int_1^2 \frac{2 - x}{4}\,dx = 1 - 2 \cdot \frac18 = \frac34.$$</p>
<p>The same answer comes from geometry: $(X, Y)$ is uniform on a square of area 4, and $|x + y| \le 1$ cuts off two corner triangles of area $\frac12$ each, leaving $3/4$ of the square. The characteristic function found the whole density without any picture.</p>
</example>

<mistake title="confusing the second derivative with the second moment">
<p>For the PGF, $G''(1)$ is $E[N(N-1)]$, not $E(N^2)$. For the MGF, $M''(0)$ is $E(X^2)$, not $\Var(X)$. Using the wrong one can give an impossible answer. For the fair die, $G''(1) - [G'(1)]^2 = \frac{35}{3} - \frac{49}{4} = -\frac{7}{12}$, a negative "variance"; the missing term $+G'(1) = \frac72$ restores the correct $\frac{35}{12}$.</p>
</mistake>

<deeper title="when the MGF does not exist">
<p>Not every random variable has an MGF. If $M_X$ is finite near 0, all moments are finite, so any variable with an infinite moment has no MGF. The Pareto density $f(x) = 2/x^3$ on $[1, \infty)$ has $E(X) = 2$ but $E(X^2) = \infty$, and $M_X(t) = \infty$ for every $t > 0$. The Cauchy density $\frac{1}{\pi(1 + x^2)}$ of <tref t="4.5"></tref> has no mean, and $M_X(t) = \infty$ for every $t \ne 0$.</p>
<p>Finite moments of all orders are still not enough. If $Z$ is standard normal, $X = e^Z$ (the lognormal distribution) has $E(X^n) = M_Z(n) = e^{n^2/2}$ for every $n$, yet $M_X(t) = \infty$ for all $t > 0$. Moreover there is a different density with exactly the same moments, so moments alone do not always determine a distribution. Uniqueness for MGFs works because the MGF is finite on an interval, which is a stronger condition.</p>
<p>The characteristic function of the previous section avoids all of this. It exists for every random variable, and it determines the distribution.</p>
</deeper>
`
});
