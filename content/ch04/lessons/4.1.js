/* Lesson 4.1 — Bernoulli, binomial, geometric and negative binomial distributions. */
GST.addTopic({
  id: '4.1',
  prereqs: ['3.2', '3.4', '3.5', '1.3'],
  sources: [
    { label: 'Siegrist, <em>Random Services</em>, Bernoulli Trials › Introduction: the Bernoulli trials model and the Bernoulli distribution',
      url: 'https://www.randomservices.org/random/bernoulli/Introduction.html',
      note: 'CC BY 2.0. Adapted: the definition of Bernoulli trials and the moments of one trial.' },
    { label: 'Siegrist, <em>Random Services</em>, Bernoulli Trials › The Binomial Distribution: the PMF (#dst1), unimodality and mode (#dst3), mean and variance (#mom1), PGF (#mom3), transformations and sums (#bin1, #bin2), exercises (#sim1, #fam1)',
      url: 'https://www.randomservices.org/random/bernoulli/Binomial.html',
      note: 'CC BY 2.0. Adapted: the binomial PMF and its derivation, the mode, the sum rule, the multiple-choice and Pepys examples.' },
    { label: 'Siegrist, <em>Random Services</em>, Bernoulli Trials › The Geometric Distribution: PMF (#pdf1, #pdf2), right-tail function (#mem1), memoryless property and its converse (#mem2, #mem3), mean, variance and PGF (#mom1, #var, #mom2, #mom6), exercises (#sim1, #sim4)',
      url: 'https://www.randomservices.org/random/bernoulli/Geometric.html',
      note: 'CC BY 2.0. Adapted: both versions of the geometric distribution, the memoryless property with its proof, the die and roulette examples.' },
    { label: 'Siegrist, <em>Random Services</em>, Bernoulli Trials › The Negative Binomial Distribution: PMF (#pdf1), relation to the binomial (#pdf3), times between successes (#tbs1), PGF, mean and variance (#prp1, #prp2), the version on ℕ (#altpdf1, #altprp2), series of games (#ser1, #ser2)',
      url: 'https://www.randomservices.org/random/bernoulli/NegativeBinomial.html',
      note: 'CC BY 2.0. Adapted: the negative binomial PMF, its decomposition into geometric waiting times, the best-of-seven series example.' },
    { label: 'Penn State STAT 414, Lesson 10 The Binomial Distribution (Def. 10.1 the binomial PMF, Def. 10.2 the conditions for a binomial count, §10.5 the mean and variance); Lesson 9, Example 9.1 (the binomial MGF); Lesson 25, Example 25.1 (sums of independent binomials by MGFs)',
      url: 'https://online.stat.psu.edu/stat414/Lesson10.html',
      note: 'CC BY-NC 4.0. Second source for the binomial PMF, mean, variance, MGF and the sum rule.' },
    { label: 'Penn State STAT 414, Lesson 11 Geometric and Negative Binomial Distributions (Def. 11.1, §11.2 the geometric PMF, CDF, mean and variance; Def. 11.2, §11.5 the negative binomial PMF, MGF, mean and variance)',
      url: 'https://online.stat.psu.edu/stat414/Lesson11.html',
      note: 'CC BY-NC 4.0. Second source for the geometric and negative binomial distributions.' },
    { label: 'Grinstead and Snell, <em>Introduction to Probability</em>, §5.1 Important Distributions: Binomial Distribution (p. 184), Geometric Distribution and Example 5.1 (pp. 184–186), Negative Binomial Distribution (pp. 186–187)',
      url: 'https://math.dartmouth.edu/~prob/prob/prob.pdf',
      note: 'GNU FDL. Second source for the geometric tail P(T > k) = q^k and the negative binomial PMF.' },
    { label: 'Krishna Jagannathan, EE5110 Probability Foundations for Electrical Engineers (IIT Madras; NPTEL course 108106083), lecture notes: Lecture 6 Discrete Probability Spaces, §6.1.1 Examples 1–4; Lecture 8 The Infinite Coin Toss Model; Lecture 11 Random Variables: Types and CDF, Definitions 11.1–11.2, §11.1 examples 2, 4 and 5, Exercise 4; Lecture 20, the geometric mean (example 1 after (20.3)); Lecture 22, Example 1 (the Bernoulli variance); Lecture 24, Example 2 (the geometric PGF)',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated; rewritten. Source for the box on where these distributions live, and a further source for the Bernoulli, binomial, geometric and negative binomial PMFs, the geometric mean and PGF, and the duality between the binomial and negative binomial.' },
    { label: 'MIT OpenCourseWare 6.436J Fundamentals of Probability (Fall 2018), Lecture 2 notes, §2 Coin tosses',
      url: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_lec02/',
      note: 'CC BY-NC-SA 4.0. Second source for the infinite coin-toss model.' }
  ],
  body: String.raw`
<motivation>
<p>A machine makes computer chips, and each chip is defective with probability 0.05, independently of the others. A quality inspector asks three questions. How many defective chips will a box of 20 contain? How many chips must be tested before the first defective one turns up? How many before the third?</p>
<p>All three questions are about the same experiment: a sequence of independent trials, each a success or a failure with the same probability. The first question counts successes in a fixed number of trials; the other two wait for a fixed number of successes. The answers are the binomial, geometric and negative binomial distributions, the subject of this topic.</p>
</motivation>

<h2>Bernoulli trials</h2>

<p>Many experiments repeat one simple action: toss a coin, test a chip, ask a voter. Each repetition has two outcomes, called <em>success</em> and <em>failure</em> whatever they mean in the application. The model assumes the repetitions do not influence each other and that the chance of success never changes.</p>

<defn id="def-bern" title="Bernoulli trials and the Bernoulli distribution">
<p>A random variable $X$ has the <strong>Bernoulli distribution</strong> with parameter $p \in [0, 1]$ if $P(X = 1) = p$ and $P(X = 0) = 1 - p$. We read $X = 1$ as "success".</p>
<p>A sequence $X_1, X_2, \dots$ is a sequence of <strong>Bernoulli trials</strong> with success probability $p$ if the $X_i$ are independent (<tref t="3.5"></tref>: $P(X_1 = x_1, \dots, X_n = x_n) = \prod_i P(X_i = x_i)$ for every $n$) and each has the Bernoulli distribution with parameter $p$.</p>
</defn>

<p>We write $q = 1 - p$ for the failure probability throughout.</p>

<thm id="thm-bern" title="moments of one trial">
<p>If $X$ is Bernoulli with parameter $p$, then $E(X) = p$, $\Var(X) = pq$, the PGF is $G_X(s) = q + ps$ and the MGF is $M_X(t) = q + pe^t$ for all real $s, t$.</p>
</thm>
<proof>
<p>$X$ takes only the values 0 and 1, so $X^2 = X$. Hence $E(X) = 0 \cdot q + 1 \cdot p = p$ and $E(X^2) = p$, so $\Var(X) = p - p^2 = pq$ by <tref t="3.4"></tref>. Also $E(s^X) = q s^0 + p s^1$ and $E(e^{tX}) = q + pe^t$.</p>
</proof>

<h2>The binomial distribution: counting successes</h2>

<p>Fix the number of trials $n$ and count the successes, $Y = X_1 + \cdots + X_n$. One particular sequence with $k$ successes and $n - k$ failures, for example $k$ successes followed by $n - k$ failures, has probability $p^k q^{n-k}$ by independence. Every other sequence with $k$ successes has the same probability, since only the number of each factor matters. There are $\binom{n}{k}$ such sequences: choose which $k$ of the $n$ positions hold the successes.</p>

<defn id="def-binom" title="binomial distribution">
<p>A random variable $Y$ has the <strong>binomial distribution</strong> with parameters $n \in \{1, 2, \dots\}$ and $p \in [0, 1]$, written $Y \sim \text{Bin}(n, p)$, if
$$P(Y = k) = \binom{n}{k} p^k q^{n-k}, \qquad k = 0, 1, \dots, n.$$</p>
</defn>

<thm id="thm-binom" title="the binomial distribution">
<p>Let $X_1, \dots, X_n$ be Bernoulli trials with success probability $p$, and $Y = X_1 + \cdots + X_n$.</p>
<ol>
<li>$Y \sim \text{Bin}(n, p)$, and the probabilities in the definition add up to 1.</li>
<li>$E(Y) = np$ and $\Var(Y) = npq$.</li>
<li>$G_Y(s) = (q + ps)^n$ and $M_Y(t) = (q + pe^t)^n$ for all real $s, t$.</li>
</ol>
</thm>
<proof>
<p>(1) The event $\{Y = k\}$ is the disjoint union, over the $\binom{n}{k}$ choices of positions, of the events "successes exactly at the chosen positions". Each has probability $p^k q^{n-k}$, so additivity gives the PMF. By the binomial theorem, $\sum_{k=0}^n \binom{n}{k} p^k q^{n-k} = (p + q)^n = 1$.</p>
<p>(3) $Y$ is a sum of independent variables, so by the PGF-of-a-sum theorem (<tref t="3.5"></tref>, applied $n - 1$ times) and the previous theorem, $G_Y(s) = (q + ps)^n$. The same argument with MGFs gives $M_Y$. Both are polynomials in $s$ or $e^t$, so they are finite everywhere.</p>
<p>(2) $G_Y'(s) = np(q + ps)^{n-1}$ and $G_Y''(s) = n(n-1)p^2 (q + ps)^{n-2}$, so $G_Y'(1) = np$ and $G_Y''(1) = n(n-1)p^2$. By <tref t="3.5"></tref>, $E(Y) = np$ and
$$\Var(Y) = n(n-1)p^2 + np - n^2p^2 = np - np^2 = npq.$$
(The mean also follows from linearity alone: $E(Y) = \sum_i E(X_i) = np$.)</p>
</proof>

<p>The binomial mean $np$ is what intuition suggests: in 20 chips with defect rate 0.05, one defective chip on average. The variance $npq$ is largest when $p = \tfrac12$, where the outcome of each trial is least predictable.</p>

<figure data-fig="binom-pmf"><figcaption>The binomial PMF. Move $n$ and $p$: the vertical line marks the mean $np$; the mode is the tallest bar.</figcaption></figure>

<thm id="thm-binom-shape" title="mode, symmetry and sums">
<ol>
<li>(Mode.) Let $0 < p < 1$ and write $f(k) = P(Y = k)$. For $1 \le k \le n$, $f(k) > f(k - 1)$ exactly when $k < (n + 1)p$. So $f$ rises and then falls, and its largest value is at $\lfloor (n + 1)p \rfloor$; when $(n + 1)p$ is an integer, $(n + 1)p - 1$ and $(n + 1)p$ are both modes.</li>
<li>(Symmetry.) If $Y \sim \text{Bin}(n, p)$, then $n - Y \sim \text{Bin}(n, q)$.</li>
<li>(Sums.) If $U \sim \text{Bin}(m, p)$ and $V \sim \text{Bin}(n, p)$ are independent, then $U + V \sim \text{Bin}(m + n, p)$.</li>
</ol>
</thm>
<proof>
<p>(1) Divide consecutive probabilities:
$$\frac{f(k)}{f(k-1)} = \frac{\binom{n}{k}}{\binom{n}{k-1}} \cdot \frac{p}{q} = \frac{(n - k + 1)\,p}{k\,q}.$$
This exceeds 1 exactly when $(n - k + 1)p > kq = k - kp$, that is when $k < (n + 1)p$, and equals 1 exactly when $k = (n + 1)p$.</p>
<p>(2) $n - Y$ counts the failures, and failures are Bernoulli trials with probability $q$. Directly: $P(n - Y = k) = P(Y = n - k) = \binom{n}{n-k} p^{n-k} q^k = \binom{n}{k} q^k p^{n-k}$.</p>
<p>(3) By the PGF-of-a-sum theorem, $G_{U+V}(s) = (q + ps)^m (q + ps)^n = (q + ps)^{m+n}$, the PGF of $\text{Bin}(m + n, p)$. A PGF determines the distribution (<tref t="3.5"></tref>).</p>
</proof>

<p>Part (3) needs the <em>same</em> $p$. The sum of a $\text{Bin}(10, 0.2)$ and an independent $\text{Bin}(10, 0.5)$ is not binomial: its PGF $(0.8 + 0.2s)^{10}(0.5 + 0.5s)^{10}$ is not of the form $(q' + p's)^{20}$.</p>

<example id="ex-4.1-modes" level="easy" title="a sum with two modes" check="35/128" origin="Standard calculation">
<p>$U \sim \text{Bin}(3, \frac12)$ and $V \sim \text{Bin}(4, \frac12)$ are independent. Find the distribution of $U + V$, its mode or modes, and $P(U + V = 3)$.</p>
<p><strong>Solution.</strong> The success probability is the same, so by part (3) $U + V \sim \text{Bin}(7, \frac12)$: 3 tosses of a fair coin and then 4 more are 7 tosses.</p>
<p><em>Mode.</em> $(n + 1)p = 8\cdot\frac12 = 4$ is an integer, so there are two modes, 3 and 4. Indeed
$$P(U + V = 3) = \binom73\frac{1}{2^7} = \frac{35}{128} \approx 0.273,$$
and $\binom74 = \binom73$, so $P(U + V = 4)$ is the same.</p>
<p><em>Symmetry.</em> With $p = \frac12$, part (2) says that $7 - (U + V)$ has the same distribution as $U + V$, which is another way to see that 3 and 4 are equally likely.</p>
</example>

<example id="ex-4.1-guess" level="easy" title="guessing on a test" check="16/5" origin="Adapted from Siegrist, The Binomial Distribution, Simple Exercises (#sim1)" origin-url="https://www.randomservices.org/random/bernoulli/Binomial.html#sim1">
<p>A test has 20 multiple-choice questions, each with 5 choices of which one is correct. A student guesses every answer at random. Let $X$ be the number of correct answers. Find the distribution of $X$, its mean and variance, and its most likely value.</p>
<p><strong>Solution.</strong> Each guess is a Bernoulli trial with $p = \tfrac15$, and the guesses are independent, so $X \sim \text{Bin}(20, \tfrac15)$:
$$P(X = k) = \binom{20}{k} \Big(\frac15\Big)^k \Big(\frac45\Big)^{20-k}, \qquad k = 0, 1, \dots, 20.$$
By the theorem, $E(X) = 20 \cdot \tfrac15 = 4$ and $\Var(X) = 20 \cdot \tfrac15 \cdot \tfrac45 = \tfrac{16}{5} = 3.2$. Since $(n + 1)p = \tfrac{21}{5} = 4.2$ is not an integer, the unique mode is $\lfloor 4.2 \rfloor = 4$, with $P(X = 4) \approx 0.218$. Passing with 12 correct answers is hopeless: $P(X \ge 12) \approx 0.0001$.</p>
</example>

<example id="ex-4.1-pepys" level="gate" title="Pepys' problem" check="1 - (5/6)**6" origin="Adapted from Siegrist, The Binomial Distribution, Famous Problems (#fam1)" origin-url="https://www.randomservices.org/random/bernoulli/Binomial.html#fam1">
<p>In 1693 Samuel Pepys asked Isaac Newton which is most likely: at least one six in 6 rolls of a fair die, at least two sixes in 12 rolls, or at least three sixes in 18 rolls.</p>
<p><strong>Solution.</strong> Let $Y_n \sim \text{Bin}(n, \tfrac16)$ be the number of sixes in $n$ rolls. Each event has the "expected" number of sixes, $n/6$, so intuition suggests equal chances. Use complements:
$$P(Y_6 \ge 1) = 1 - \Big(\frac56\Big)^6 \approx 0.6651,$$
$$P(Y_{12} \ge 2) = 1 - \Big(\frac56\Big)^{12} - 12 \cdot \frac16 \Big(\frac56\Big)^{11} \approx 0.6187,$$
$$P(Y_{18} \ge 3) = 1 - \sum_{k=0}^{2} \binom{18}{k} \Big(\frac16\Big)^k \Big(\frac56\Big)^{18-k} \approx 0.5973.$$
The first event is the most likely. As $n$ grows, the distribution of $Y_n$ spreads out around its mean, and the chance of reaching the mean drops towards $\tfrac12$.</p>
</example>

<h2>The geometric distribution: waiting for the first success</h2>

<p>Now keep performing trials until the first success. The first success comes on trial $n$ exactly when the first $n - 1$ trials fail and trial $n$ succeeds; by independence this has probability $q^{n-1} p$.</p>

<defn id="def-geom" title="geometric distribution">
<p>Let $0 < p \le 1$. A random variable $N$ has the <strong>geometric distribution on $\{1, 2, \dots\}$</strong> with parameter $p$ if
$$P(N = n) = q^{n-1} p, \qquad n = 1, 2, 3, \dots$$
This is the distribution of the trial number of the first success. The number of failures before the first success, $M = N - 1$, has the <strong>geometric distribution on $\{0, 1, 2, \dots\}$</strong>: $P(M = m) = q^m p$ for $m = 0, 1, 2, \dots$</p>
</defn>

<p>Both versions are in common use, and GATE papers use both. Always check which one a question means: "number of trials" or "number of failures".</p>

<thm id="thm-geom" title="the geometric distribution">
<p>Let $N$ be geometric on $\{1, 2, \dots\}$ with parameter $p \in (0, 1)$, and $M = N - 1$.</p>
<ol>
<li>The probabilities add up to 1, and $P(N > n) = q^n$ for $n = 0, 1, 2, \dots$</li>
<li>$G_N(s) = \dfrac{ps}{1 - qs}$ for $|s| < 1/q$, and $M_N(t) = \dfrac{pe^t}{1 - qe^t}$ for $t < -\ln q$.</li>
<li>$E(N) = \dfrac1p$ and $\Var(N) = \dfrac{q}{p^2}$.</li>
<li>$E(M) = \dfrac{q}{p}$ and $\Var(M) = \dfrac{q}{p^2}$.</li>
</ol>
</thm>
<proof>
<p>(1) $\{N > n\}$ is the event that the first $n$ trials fail, which has probability $q^n$ by independence. Letting $n \to \infty$, $P(N > n) = q^n \to 0$, so $P(N < \infty) = 1$ by continuity (<tref t="3.1"></tref>), that is, the probabilities add up to 1. Directly: $\sum_{n \ge 1} q^{n-1} p = p/(1 - q) = 1$, a geometric series (<tref t="1.3"></tref>).</p>
<p>(2) $G_N(s) = \sum_{n \ge 1} s^n q^{n-1} p = ps \sum_{j \ge 0} (qs)^j = \dfrac{ps}{1 - qs}$, a geometric series that converges when $|qs| < 1$. Put $s = e^t$ for the MGF; $qe^t < 1$ means $t < -\ln q$.</p>
<p>(3) The radius of convergence $1/q$ exceeds 1. Differentiating, $G_N'(s) = \dfrac{p}{(1 - qs)^2}$ and $G_N''(s) = \dfrac{2pq}{(1 - qs)^3}$, so $G_N'(1) = \dfrac1p$ and $G_N''(1) = \dfrac{2q}{p^2}$. By <tref t="3.5"></tref>,
$$E(N) = \frac1p, \qquad \Var(N) = \frac{2q}{p^2} + \frac1p - \frac{1}{p^2} = \frac{2q + p - 1}{p^2} = \frac{q}{p^2}.$$</p>
<p>(4) $E(M) = E(N) - 1 = \dfrac{1 - p}{p}$, and subtracting a constant does not change the variance (<tref t="3.4"></tref>).</p>
</proof>

<p>The mean $1/p$ is again what intuition suggests: if 5% of chips are defective, we expect to test 20 chips to find one.</p>

<p>The geometric distribution has a striking property. Suppose the first $m$ trials have all failed. The trials are independent, so the past failures should tell us nothing about the future: the wait from now on should look like a fresh start.</p>

<thm id="thm-memoryless" title="the memoryless property">
<ol>
<li>If $N$ is geometric on $\{1, 2, \dots\}$ with parameter $p \in (0, 1)$, then for all $m, n \in \{0, 1, 2, \dots\}$,
$$P(N > m + n \mid N > m) = P(N > n).$$</li>
<li>Conversely, if $T$ takes values in $\{1, 2, \dots\}$, $P(T > 1) > 0$, and $P(T > m + n \mid T > m) = P(T > n)$ for all $m, n \ge 0$, then $T$ is geometric with parameter $p = P(T = 1)$.</li>
</ol>
</thm>
<proof>
<p>(1) Since $\{N > m + n\} \subseteq \{N > m\}$,
$$P(N > m + n \mid N > m) = \frac{P(N > m + n)}{P(N > m)} = \frac{q^{m+n}}{q^m} = q^n = P(N > n).$$</p>
<p>(2) Let $g(n) = P(T > n)$. The hypothesis gives $g(m + n) = g(m)\,g(n)$ whenever $g(m) > 0$. Write $a = g(1) = 1 - P(T = 1)$; by assumption $a > 0$. By induction, $g(n) = g(n - 1)\,g(1) = a^n$ for every $n$: each step uses $g(n-1) = a^{n-1} > 0$. Since $T$ is finite, $g(n) \to 0$, so $a < 1$. Then $P(T = n) = g(n - 1) - g(n) = a^{n-1}(1 - a)$, the geometric PMF with $p = 1 - a = P(T = 1)$.</p>
</proof>

<p>Part (2) says the geometric is the <em>only</em> distribution on $\{1, 2, \dots\}$ without memory. Its continuous counterpart, the exponential distribution, is the subject of <tref t="4.3"></tref>.</p>

<example id="ex-4.1-die" level="easy" title="waiting for an ace" check="625/1296" origin="Adapted from Siegrist, The Geometric Distribution, Simple Exercises (#sim1)" origin-url="https://www.randomservices.org/random/bernoulli/Geometric.html#sim1">
<p>A fair die is thrown until a 1 (an ace) appears. Let $N$ be the number of throws. Find $E(N)$, $\Var(N)$ and the probability that at least 5 throws are needed. Given that the first 3 throws were not aces, what is the probability that at least 5 more throws are needed?</p>
<p><strong>Solution.</strong> $N$ is geometric on $\{1, 2, \dots\}$ with $p = \tfrac16$, $q = \tfrac56$. So $E(N) = 6$ and $\Var(N) = \dfrac{5/6}{1/36} = 30$. "At least 5 throws" means the first 4 throws all fail:
$$P(N \ge 5) = P(N > 4) = \Big(\frac56\Big)^4 = \frac{625}{1296} \approx 0.482.$$
By the memoryless property, after 3 non-aces the number of further throws is again geometric with $p = \tfrac16$, so the second answer is also $\tfrac{625}{1296}$. (Siegrist's answer list prints $525/1296$ for the first part, a misprint: $(5/6)^4 = 625/1296$.)</p>
</example>

<mistake title="mixing up the two geometric distributions">
<p>"The geometric mean is $1/p$" is true only for the number of <em>trials</em>. For the number of <em>failures</em> before the first success, the mean is $q/p$. With a fair coin ($p = \tfrac12$), the first head comes on trial 2 on average, but on average only 1 tail comes before it. The two variances agree, which makes the mistake easy to miss. The cure is to write the PMF down before using any formula: $q^{n-1}p$ on $\{1, 2, \dots\}$, or $q^m p$ on $\{0, 1, \dots\}$.</p>
</mistake>

<remark>
<p>The memoryless property also refutes the "gambler's fallacy". An American roulette wheel shows black with probability $\tfrac{18}{38}$ on each spin. After 10 spins without black, black is not "due": the number of further spins needed is geometric with the same $p = \tfrac{18}{38}$ as at the start (Siegrist, The Geometric Distribution, #sim4).</p>
</remark>

<h2>The negative binomial distribution: waiting for the $r$-th success</h2>

<p>Now wait for the $r$-th success, where $r \ge 1$ is fixed. The $r$-th success comes on trial $n$ exactly when trial $n$ is a success and the first $n - 1$ trials contain exactly $r - 1$ successes. These two events depend on disjoint sets of trials, so they are independent, and the binomial PMF gives the second one.</p>

<defn id="def-negbin" title="negative binomial distribution">
<p>Let $r \in \{1, 2, \dots\}$ and $0 < p \le 1$. A random variable $V$ has the <strong>negative binomial distribution</strong> with parameters $r$ and $p$ if
$$P(V = n) = \binom{n - 1}{r - 1} p^r q^{n-r}, \qquad n = r, r + 1, r + 2, \dots$$
This is the distribution of the trial number of the $r$-th success. The number of failures before the $r$-th success, $W = V - r$, has $P(W = m) = \binom{m + r - 1}{m} p^r q^m$ for $m = 0, 1, 2, \dots$ With $r = 1$ these are the two geometric distributions.</p>
</defn>

<thm id="thm-negbin" title="the negative binomial distribution">
<p>Let $V_r$ be the trial number of the $r$-th success in Bernoulli trials with $p \in (0, 1)$.</p>
<ol>
<li>$V_r$ has the negative binomial PMF above.</li>
<li>$V_r = U_1 + \cdots + U_r$, where $U_1 = V_1$ and $U_j = V_j - V_{j-1}$ are the waiting times between successes; $U_1, \dots, U_r$ are independent and each is geometric on $\{1, 2, \dots\}$ with parameter $p$.</li>
<li>$G_{V_r}(s) = \Big(\dfrac{ps}{1 - qs}\Big)^r$ for $|s| < 1/q$, $E(V_r) = \dfrac{r}{p}$ and $\Var(V_r) = \dfrac{rq}{p^2}$. For $W = V_r - r$: $E(W) = \dfrac{rq}{p}$ and $\Var(W) = \dfrac{rq}{p^2}$.</li>
<li>If $Y_n$ is the number of successes in the first $n$ trials, then $\{V_r \le n\} = \{Y_n \ge r\}$, so $P(V_r \le n) = P(Y_n \ge r)$.</li>
</ol>
</thm>
<proof sketch>
<p>(1) $\{V_r = n\} = \{X_n = 1\} \cap \{Y_{n-1} = r - 1\}$. The two events are determined by different trials, so they are independent, and
$$P(V_r = n) = p \cdot \binom{n-1}{r-1} p^{r-1} q^{n-r}.$$</p>
<p>(2) After each success the trials start afresh: whatever happened up to the $j$-th success, the trials after it are again independent Bernoulli trials with parameter $p$. So the wait $U_{j+1}$ for the next success is geometric and does not depend on $U_1, \dots, U_j$. (A full proof writes $P(U_1 = n_1, \dots, U_r = n_r)$ as the probability of one particular pattern of successes and failures, which is $\prod_j q^{n_j - 1}p$.)</p>
<p>(3) By (2) and the PGF-of-a-sum theorem, $G_{V_r}$ is the $r$-th power of the geometric PGF, and the mean and variance add up over the $r$ independent terms: $r \cdot \frac1p$ and $r \cdot \frac{q}{p^2}$. (For the variance, apply the formula $\Var = G''(1) + G'(1) - G'(1)^2$ to $G_{V_r}$; the algebra gives $rq/p^2$.) Subtracting $r$ changes the mean only.</p>
<p>(4) Both events say that at least $r$ of the first $n$ trials are successes.</p>
</proof>

<p>Part (4) turns any question about waiting times into a question about counts, and back. For example, "the third defective chip appears within the first 50 tests" has the same probability as "at least three of the first 50 chips are defective".</p>

<example id="ex-4.1-series" level="gate" title="a best-of-seven series" check="0.710208" origin="Adapted from Siegrist, The Negative Binomial Distribution, Series of Games (#ser1, #ser2)" origin-url="https://www.randomservices.org/random/bernoulli/NegativeBinomial.html#ser">
<p>Teams $A$ and $B$ play a series of games; the first team to win 4 games wins the series. Team $A$ wins each game with probability $0.6$, independently. Find the probability that $A$ wins the series, in two ways.</p>
<p><strong>Solution.</strong> <em>Waiting for the fourth win.</em> Imagine the games continue for ever. $A$ wins the series exactly when $A$'s fourth win comes no later than game 7, since then $B$ has at most 3 wins at that moment. So with $V_4$ negative binomial with $r = 4$, $p = 0.6$:
$$P(A \text{ wins}) = \sum_{n=4}^{7} \binom{n-1}{3} (0.6)^4 (0.4)^{n-4} = (0.6)^4 \big[1 + 4(0.4) + 10(0.16) + 20(0.064)\big] = 0.1296 \times 5.48 = 0.710208.$$</p>
<p><em>Counting wins in 7 games.</em> By part (4), $P(V_4 \le 7) = P(Y_7 \ge 4)$ with $Y_7 \sim \text{Bin}(7, 0.6)$:
$$\sum_{k=4}^{7} \binom{7}{k} (0.6)^k (0.4)^{7-k} \approx 0.2903 + 0.2613 + 0.1306 + 0.0280 = 0.7102.$$
A team that wins 60% of its games wins a best-of-seven series about 71% of the time: longer series favour the stronger team.</p>
</example>

<example id="ex-4.1-inspector" level="easy" title="the inspector's three questions" check="1-(0.95**50+50*0.05*0.95**49+1225*0.05**2*0.95**48)" origin="Standard calculation; the opening problem of this topic">
<p>Each chip is defective with probability $p = 0.05$, independently. Answer the three questions that opened this topic, and find the probability that the third defective chip turns up within 50 tests.</p>
<p><strong>Solution.</strong> The experiment is the same throughout. What changes is what is fixed and what is random.</p>
<ul>
<li><em>How many defective chips in a box of 20?</em> The number of trials is fixed and the successes are counted: $Y \sim \text{Bin}(20, 0.05)$, with mean $20(0.05) = 1$. For example, $P(Y \le 1) = 0.95^{20} + 20(0.05)(0.95)^{19} \approx 0.736$.</li>
<li><em>How many tests until the first defective chip?</em> One success is wanted and the trials are counted: $N$ is geometric on $\{1, 2, \dots\}$, with mean $\frac{1}{0.05} = 20$. The first 20 are all good with probability $P(N > 20) = 0.95^{20} \approx 0.358$, which is also $P(Y = 0)$.</li>
<li><em>How many until the third?</em> $V_3$ is negative binomial with $r = 3$: mean $\frac{3}{0.05} = 60$ and variance $\frac{3(0.95)}{0.05^2} = 1140$, so the standard deviation is about 34. On average $60 - 3 = 57$ good chips are tested on the way.</li>
</ul>
<p><em>The probability.</em> Turn the wait into a count with part (4): $P(V_3 \le 50) = P(Y_{50} \ge 3)$, where $Y_{50} \sim \text{Bin}(50, 0.05)$. Then
$$\begin{aligned} P(Y_{50} \ge 3) &= 1 - \Big[0.95^{50} + 50(0.05)(0.95)^{49} + \binom{50}{2}(0.05)^2(0.95)^{48}\Big] \\ &\approx 1 - 0.5405 = 0.4595. \end{aligned}$$
Three binomial terms replace a sum of 48 negative binomial ones.</p>
</example>

<example id="ex-4.1-misses" level="easy" title="counting failures instead of trials" check="0.09216" origin="Standard calculation">
<p>A player hits a target with probability $0.6$ on each independent shot, and shoots until the second hit. Let $W$ be the number of misses. Find $P(W = 3)$, $P(W \le 1)$ and $E(W)$.</p>
<p><strong>Solution.</strong> This is the failures version, with $r = 2$, $p = 0.6$, $q = 0.4$: $P(W = m) = \binom{m + 1}{m}p^2q^m = (m + 1)(0.36)(0.4)^m$.</p>
<p>$P(W = 3) = 4(0.36)(0.064) = 0.09216$. The last shot is a hit, and the other hit can be any one of the first 4 shots, which explains the factor 4.</p>
<p>$P(W \le 1) = 0.36 + 2(0.36)(0.4) = 0.648$.</p>
<p><em>The same through trials.</em> With $V = W + 2$ shots in all, $P(V = 5) = \binom41(0.6)^2(0.4)^3$, the same number. The mean is $E(V) = \frac r p = \frac{2}{0.6} = \frac{10}{3}$ shots, so $E(W) = \frac{10}{3} - 2 = \frac43$ misses.</p>
<p>The quickest way to see which version a question means is the smallest possible value: 0 for failures, $r$ for trials.</p>
</example>

<beyond title="where these distributions live">
<p>This box rewrites the topic in the language of measure theory from <tref t="3.1"></tref> and <tref t="3.3"></tref>. Nothing in the exam needs it, but it answers two questions the formulas leave open: what exactly is a PMF, and on what sample space do infinitely many trials happen?</p>
<p><em>A PMF is a measure on a countable set.</em> Let $\Omega$ be countable and take every subset as an event, $\mathcal F = 2^\Omega$. Choose numbers $a_k \ge 0$ with $\sum_{k \in \Omega} a_k = 1$ and put $P(A) = \sum_{k \in A} a_k$ for every $A \subseteq \Omega$. This is a probability measure: countable additivity is just the fact that a series of non-negative terms can be split into sub-series and regrouped without changing its sum. So on a countable space a probability measure is fixed by its values on single points, and every family in this topic is such a measure:</p>
<ul>
<li>the <strong>Bernoulli measure</strong> on $\{0, 1\}$, with $a_1 = p$ and $a_0 = 1 - p$;</li>
<li>the <strong>binomial measure</strong> on $\{0, 1, \dots, n\}$, with $a_k = \binom nk p^k(1 - p)^{n-k}$, which sums to $(p + 1 - p)^n = 1$ by the binomial theorem;</li>
<li>the <strong>geometric measure</strong> on $\{1, 2, \dots\}$, with $a_k = (1 - p)^{k-1}p$, which sums to 1 as a geometric series when $0 < p \le 1$;</li>
<li>the <strong>Poisson measure</strong> on $\{0, 1, 2, \dots\}$ of <tref t="4.2"></tref>, with $a_k = e^{-\lambda}\lambda^k/k!$, which sums to 1 by the exponential series.</li>
</ul>
<p>A random variable $X$ on any probability space is <strong>discrete</strong> if there is a countable set $E$ of real numbers with $P(X \in E) = 1$. Its law is then determined by its PMF: for every Borel set $B$, $P(X \in B) = \sum_{x \in E \cap B} P(X = x)$. The definition asks only that $X$ land in $E$ with probability 1. On an event of probability 0, $X$ may take uncountably many other values, and nothing about its distribution changes.</p>
<p><em>The binomial needs a finite space; the geometric does not.</em> The number of successes in $n$ trials depends only on the first $n$ outcomes, so the finite space $\{0, 1\}^n$ with $P(\{\omega\}) = p^{k}(1 - p)^{n - k}$ ($k$ the number of 1s in $\omega$) carries it. The waiting time $V_1$ for the first success is different. No fixed $n$ is enough to decide it, so its sample space must be $\Omega = \{0, 1\}^\infty$, the set of all infinite 0–1 sequences. That set is uncountable, and the recipe above fails on it: each single sequence has probability 0 (for $0 < p < 1$, it is at most $\max(p, 1-p)^n$ for every $n$), and adding up zeros cannot give the probability of an uncountable event.</p>
<p>The fix is the one used for Lebesgue measure in <tref t="3.1"></tref>. Let $\mathcal F_n$ be the events decided by the first $n$ tosses, and $\mathcal F_0 = \bigcup_n \mathcal F_n$. On $\mathcal F_0$ the probability is computed from finitely many tosses, and the extension theorem carries it over to the σ-algebra generated by $\mathcal F_0$. Jagannathan's Lecture 8 does this for a fair coin, where every string of length $n$ gets probability $2^{-n}$. For a coin with success probability $p$, the outline is the same, with $p^k(1 - p)^{n-k}$ in place of $2^{-n}$. Neither the lecture nor this site proves this case.</p>
<p><em>Waiting times are random variables.</em> To be a random variable, $V_r$ (the trial of the $r$-th success) must make each set $\{V_r \le n\}$ an event. By the duality in the negative binomial theorem, $\{V_r \le n\} = \{Y_n \ge r\}$, and whether $Y_n \ge r$ is decided by the first $n$ tosses. So $\{V_r \le n\} \in \mathcal F_n$, and $V_r$ is measurable.</p>
<p><em>Never waiting forever.</em> The event $\{V_1 = \infty\}$ that no success ever occurs is the intersection of the decreasing events $D_n$ = "the first $n$ trials fail". By continuity of probability from above (<tref t="3.1"></tref>), for $p > 0$,
$$P(V_1 = \infty) = \lim_{n \to \infty} P(D_n) = \lim_{n \to \infty}(1 - p)^n = 0.$$
The event is not empty: the all-failure sequence is a perfectly good outcome. It is a null event, and that is why $\sum_{k \ge 1}(1 - p)^{k-1}p = 1$ even though $V_1$ is not finite for every $\omega$. In the same way $P(V_r \le n) = P(Y_n \ge r) \to 1$ as $n \to \infty$, so $V_r < \infty$ almost surely.</p>
<p>Sources: Jagannathan, EE5110 Lecture 6, §6.1.1, Examples 1–4 (Bernoulli, geometric, Poisson and binomial measures); Lecture 11 (Types and CDF), Definitions 11.1–11.2 and Exercise 4 (the negative binomial as $V_k$ and its duality with the binomial); Lecture 8 (the fair coin on $\{0, 1\}^\infty$). Second source: MIT 6.436J, Lecture 2, §2 (the infinite coin-toss model), as cited in <tref t="3.1"></tref>. Jagannathan writes the Bernoulli PMF with $p_X(0) = p$, letting 0 stand for heads; this site writes success as 1.</p>
</beyond>

<p><strong>Practice from the Jagannathan notes.</strong> The Chapter 3 exercises page has Exercise <a href="#/exercises/3/jx-11-4">L11.4</a> (the negative binomial and its duality with the binomial) and Exercise <a href="#/exercises/3/jx-20-4">L20.4</a> (the length of the first run), each with a worked solution.</p>

<deeper title="negative binomial with a non-integer parameter">
<p>The formula $P(W = m) = \binom{m + r - 1}{m} p^r q^m$ makes sense for any real $r > 0$ if the binomial coefficient is read as $\frac{(m + r - 1)(m + r - 2)\cdots r}{m!}$. These numbers still add up to 1, because $\sum_m \binom{m + r - 1}{m} q^m = (1 - q)^{-r}$ is the binomial series for a negative exponent; this is where the name "negative binomial" comes from. The mean $rq/p$ and variance $rq/p^2$ are unchanged (Siegrist, The Negative Binomial Distribution, #altpdf2, #altprp2). With non-integer $r$ there is no "number of successes" interpretation, but the formula still defines a distribution, and its variance $rq/p^2$ always exceeds its mean $rq/p$.</p>
</deeper>
`
});
