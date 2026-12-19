/* Lesson 3.4 — Expectation, variance, moments. */
GST.addTopic({
  id: '3.4',
  prereqs: ['3.3', '1.3', '1.7'],
  sources: [
    { label: 'Siegrist, <em>Random Services</em>, Expected Value › Definitions and Basic Properties: definitions, change of variables theorem (#cov), linearity (#lin), positivity and monotonicity, dice examples, urn game',
      url: 'https://www.randomservices.org/random/expect/Properties.html',
      note: 'CC BY 2.0. Adapted: the definitions, the change-of-variables and linearity results, the dice and urn examples.' },
    { label: 'Siegrist, <em>Random Services</em>, Expected Value › Additional Properties: expected value from the right-tail distribution function (#rdf1, #rdf3)',
      url: 'https://www.randomservices.org/random/expect/Properties2.html#rdf',
      note: 'CC BY 2.0. Adapted: the tail-sum formulas.' },
    { label: 'Siegrist, <em>Random Services</em>, Expected Value › Variance: computational formula (#cmp), linear transformations (#lcs), standard scores (#std)',
      url: 'https://www.randomservices.org/random/expect/Variance.html',
      note: 'CC BY 2.0. Adapted: the properties of variance.' },
    { label: 'Grinstead and Snell, <em>Introduction to Probability</em>, §6.1 Definition 6.1 (p. 226), Theorems 6.1–6.2; §6.2 Definition 6.3, Theorems 6.6–6.7; §6.3 Definition 6.4',
      url: 'https://math.dartmouth.edu/~prob/prob/prob.pdf',
      note: 'GNU FDL. Second source: existence requires absolute convergence; expectation of a function; linearity; variance formulas.' },
    { label: 'MIT OpenCourseWare 6.436J (Fall 2018), Lecture 5, §5.2 Definition 3 (expectation) and §5.3 Properties of the expectation (tail formula, Propositions 3 and 4)',
      url: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_lec05/',
      note: 'CC BY-NC-SA 4.0. Second source for the tail formula, linearity and the variance rules.' },
    { label: 'MIT OpenCourseWare 6.436J (Fall 2018), Lecture 6, §1 Comments on expected values',
      url: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_lec06/',
      note: 'CC BY-NC-SA 4.0. Source of the argument that a finite higher moment gives finite lower ones.' },
    { label: 'Penn State STAT 414, Lesson 8 Mathematical Expectation (§8.1 A Definition, §8.2 Properties of Expectation, §8.4 Variance of X)',
      url: 'https://online.stat.psu.edu/stat414/Lesson08.html#a-definition',
      note: 'CC BY-NC 4.0. Second source for the definitions.' },
    { label: 'Krishna Jagannathan, EE5110 Probability Foundations for Electrical Engineers (IIT Madras, July–November 2015; NPTEL course 108106083), lecture notes: Lecture 17 Integration and Expectation (§17.2, Definitions 17.2, 17.4, 17.5, Examples 1–3); Lecture 18 Properties of Abstract Integrals ([PAI 1]–[PAI 8]); Lecture 19 Monotone Convergence Theorem (Theorem 19.1, Example 19.2, §19.2–19.3)',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated: used as a reference and rewritten, not copied. Main source for expectation as an abstract integral, the staircase approximation and the monotone convergence theorem.' },
    { label: 'Jagannathan, EE5110 notes, Lecture 20 Expectation of Discrete RVs, Expectation over Different Spaces (§20.1, Theorem 20.4); Lecture 21 Expectation of CRVs, Fatou’s Lemma and DCT (Theorem 21.1, Lemma 21.3, Theorem 21.4, Corollary 21.5)',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated; rewritten. Main source for the discrete and density formulas as special cases, Fatou’s lemma and the dominated convergence theorem; the two-sided discrete example with no mean.' },
    { label: 'Jagannathan, EE5110 notes, Lecture 22 Variance and Covariance (§22.1, Definition 22.1, Lemma 22.2: Var(X) = 0 if and only if X is constant almost surely, and the identity Var(X) = E(X²) − (E X)²)',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated; rewritten. Third source for the variance properties; its proof that zero variance forces a constant uses the same almost-everywhere theorem as the site. The covariance part of the lecture belongs to topic 5.3.' },
    { label: 'MIT OpenCourseWare 6.436J (Fall 2018), Lecture 7 Abstract Integration: §2 properties 1–10, §3 the limitations of the Riemann integral, §4, §5 Definition 2, §5.2 proof of the monotone convergence theorem, §5.3 the approximating simple functions, §5.4 linearity, §6',
      url: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_lec07/',
      note: 'CC BY-NC-SA 4.0. Second source for the construction of the integral, its properties and the monotone convergence theorem.' },
    { label: 'MIT OpenCourseWare 6.436J (Fall 2018), Lecture 8: §2.2 Theorem 1 (integrating on different spaces), §2.3 Theorem 2 (densities), §3 Theorem 3 and Corollary 1 (Fatou), §4 Theorem 4 (dominated convergence) and the bounded convergence remark, Corollary 2',
      url: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_lec08/',
      note: 'CC BY-NC-SA 4.0. Second source for expectations on different spaces, Fatou’s lemma and the dominated convergence theorem.' }
  ],
  body: String.raw`
<motivation>
<p>A stall at a fair offers this game: you throw two dice and receive, in rupees, the larger of the two scores. What is a fair price to play? If you played many times, what would you receive on average per game?</p>
<p>The answer is a single number that summarises a whole distribution: the long-run average, or <em>expected value</em>. Once we have it, a second number, the <em>variance</em>, measures how far the results typically stray from that average.</p>
</motivation>

<h2>Expected value</h2>
<p>If a random variable takes value $x$ with probability $p(x)$, then over many repetitions the value $x$ turns up in about a fraction $p(x)$ of them, so the average of the results is about $\sum_x x\,p(x)$. For a density the sum becomes an integral.</p>

<defn id="def-mean" title="expected value">
<p>If $X$ is discrete with PMF $p$ on $S$, and $\sum_{x \in S} |x|\, p(x) < \infty$, the <strong>expected value</strong> (or <strong>mean</strong>) of $X$ is
$$E(X) = \sum_{x \in S} x\, p(x).$$
If $X$ is continuous with PDF $f$, and $\int_{-\infty}^{\infty} |x| f(x)\,dx < \infty$, then
$$E(X) = \int_{-\infty}^{\infty} x f(x)\,dx.$$
If the absolute sum or integral is infinite we say that $E(X)$ <strong>does not exist</strong> (as a finite number). For a variable with $X \ge 0$ we then write $E(X) = \infty$.</p>
</defn>

<p>Why insist on <em>absolute</em> convergence? Because the value of a conditionally convergent series depends on the order of its terms (<tref t="1.3"></tref>), and the values of $X$ come in no natural order. With absolute convergence any order gives the same answer.</p>

<p>We often write $\mu$ or $\mu_X$ for $E(X)$. It is the balance point of the distribution: put mass $p(x)$ at each $x$ on a weightless rod, and the rod balances at $\mu$.</p>
<p>These two formulas are the ones used in calculations. They do not cover every random variable: a mixed or singular distribution (<tref t="3.3"></tref>) has neither a PMF nor a PDF. The section "Expectation as an integral" below gives one definition that works for all random variables and shows that it agrees with both formulas.</p>

<thm id="thm-lotus" title="expected value of a function of X">
<p>Let $g$ be a real function. If $X$ is discrete with PMF $p$, then $E[g(X)] = \sum_{x} g(x)\,p(x)$, provided $\sum_x |g(x)|\,p(x) < \infty$. If $X$ is continuous with PDF $f$, then $E[g(X)] = \int g(x) f(x)\,dx$, provided $\int |g(x)| f(x)\,dx < \infty$.</p>
</thm>
<proof>
<p>Discrete case. $Y = g(X)$ is discrete, with $P(Y = y) = \sum_{x : g(x) = y} p(x)$. Group the terms of $\sum_x g(x) p(x)$ according to the value $y = g(x)$, which is allowed because the series converges absolutely:
$$\sum_x g(x) p(x) = \sum_y \sum_{x : g(x) = y} y\, p(x) = \sum_y y\, P(Y = y) = E(Y).$$
The continuous case is proved in the section "Expectation as an integral" below.</p>
</proof>

<p>This theorem saves a lot of work: to find $E(X^2)$ we do not need the distribution of $X^2$, only that of $X$.</p>

<example id="ex-3.4-lotus" level="easy" title="three expectations from one density" check="2" origin="Standard calculation">
<p>$X$ has density $f(x) = 2x$ on $(0, 1)$. Find $E(X)$, $E(X^2)$ and $E(1/X)$.</p>
<p><strong>Solution.</strong> In each case multiply the function by the density of $X$ and integrate over $(0, 1)$, where the density is positive. No new distribution is needed.
$$E(X) = \int_0^1 x\cdot 2x\,dx = \frac23, \qquad E(X^2) = \int_0^1 x^2\cdot 2x\,dx = \frac12,$$
$$E\Big(\frac1X\Big) = \int_0^1\frac1x\cdot 2x\,dx = 2.$$</p>
<p>Notice what is <em>not</em> true: $E(X^2) = \frac12$ is not $\big(\frac23\big)^2 = \frac49$, and $E(1/X) = 2$ is not $1\big/\frac23 = \frac32$. Apply $g$ inside the integral, never to the answer.</p>
<p>The proviso in the theorem matters too. $E(1/X^2)$ would be $\int_0^1 \frac{2}{x}\,dx = \infty$, so $1/X^2$ has no finite mean, although $X$ is bounded.</p>
</example>

<thm id="thm-lin" title="linearity and order">
<p>Suppose $E(X)$ and $E(Y)$ exist, $X$ and $Y$ being defined on the same sample space, and let $a, b$ be constants. Then</p>
<ol>
<li>$E(aX + b) = a\,E(X) + b$;</li>
<li>$E(X + Y) = E(X) + E(Y)$, whether or not $X$ and $Y$ are independent;</li>
<li>if $X \ge 0$ then $E(X) \ge 0$; if $X \le Y$ then $E(X) \le E(Y)$;</li>
<li>for an event $A$, the indicator $\1_A$ (equal to 1 on $A$ and 0 off it) has $E(\1_A) = P(A)$.</li>
</ol>
</thm>
<proof sketch>
<p>We prove this for discrete $X$ and $Y$; the general case is sketched in the section "Expectation as an integral" below. We may take $\Omega$ to be countable. If it is not, use as outcomes the countably many pairs $(x, y)$ of values of $X$ and $Y$, each with probability $P(X = x, Y = y)$; the distributions of $X$, $Y$ and $X + Y$ stay the same. Grouping outcomes by the value of $X$ shows that $E(X) = \sum_{\omega \in \Omega} X(\omega)\,P(\{\omega\})$. In this form, (1) and (2) follow by splitting the sum: $\sum_\omega [X(\omega) + Y(\omega)] P(\{\omega\}) = \sum_\omega X(\omega) P(\{\omega\}) + \sum_\omega Y(\omega) P(\{\omega\})$, which is legitimate because both series converge absolutely. For (3), every term $X(\omega) P(\{\omega\})$ is $\ge 0$; apply this to $Y - X$. For (4), $E(\1_A) = 1 \cdot P(A) + 0 \cdot P(A^c)$.</p>
</proof>

<p>Linearity is the most useful fact about expectation. Combined with indicators, it computes means of complicated counts without finding their distributions: if $N$ counts how many of the events $A_1, \dots, A_n$ occur, then $N = \1_{A_1} + \dots + \1_{A_n}$ and $E(N) = P(A_1) + \dots + P(A_n)$.</p>

<example id="ex-3.4-matches" level="easy" title="the average number of matches" check="1" origin="Standard calculation; the setting is the matching problem of topic 3.1">
<p>In the matching problem of <tref t="3.1"></tref>, $n$ letters go into $n$ addressed envelopes at random. Find the expected number $N$ of letters in their correct envelopes.</p>
<p><strong>Solution.</strong> <em>Write the count as a sum of indicators.</em> Let $A_i$ be "letter $i$ is in its own envelope". Then $N = \1_{A_1} + \cdots + \1_{A_n}$: each correct letter adds 1 and each wrong one adds 0.</p>
<p><em>Find one probability.</em> Letter $i$ is equally likely to be in any of the $n$ envelopes, so $P(A_i) = \frac1n$.</p>
<p><em>Add.</em> $E(N) = n\cdot\frac1n = 1$, for every $n$: one match on average, with 4 letters or with 4000.</p>
<p>The events $A_i$ are not independent (if $n - 1$ letters are right, the last must be too). Linearity does not care. Finding $E(N)$ from the distribution of $N$ would need the probability of exactly $k$ matches for every $k$, a much longer calculation.</p>
</example>

<example id="ex-3.4-boxes" level="gate" title="the average number of empty boxes" check="5*(4/5)**10" origin="Standard calculation">
<p>Ten balls are thrown independently into 5 boxes, each ball equally likely to land in any box. Find the expected number of empty boxes, and the expected number of boxes that get exactly one ball.</p>
<p><strong>Solution.</strong> <em>Empty boxes.</em> Use one indicator per <em>box</em>, not per ball, because boxes are what we count. Box $i$ is empty when all ten balls miss it, which has probability $\big(\frac45\big)^{10}$. So
$$E(\text{empty}) = 5\Big(\frac45\Big)^{10} \approx 0.537.$$</p>
<p><em>Exactly one ball.</em> For box $i$, choose which of the ten balls lands in it (10 ways); that ball hits with probability $\frac15$ and the other nine miss. So
$$E(\text{exactly one}) = 5\cdot 10\cdot\frac15\Big(\frac45\Big)^9 = 10\Big(\frac45\Big)^9 \approx 1.342.$$</p>
<p>The recipe in both parts: decide what is being counted, find the probability for one of them, and multiply by how many there are.</p>
</example>

<p>For variables that cannot be negative, there is a second formula that is often quicker.</p>

<thm id="thm-tail" title="tail formulas">
<p>If $N$ takes values in $\{0, 1, 2, \dots\}$, then $E(N) = \sum_{k=1}^{\infty} P(N \ge k)$. If $X \ge 0$, then $E(X) = \int_0^\infty P(X > x)\,dx$. Both hold with the value $\infty$ allowed.</p>
</thm>
<proof>
<p>For the discrete case write $N = \sum_{k=1}^{\infty} \1_{\{N \ge k\}}$: if $N = n$, exactly the first $n$ indicators equal 1. Take expectations, exchanging expectation and the infinite sum. This is allowed because all the terms are non-negative: it is the term-by-term rule that follows from the monotone convergence theorem, proved later in this lesson. The continuous version is the same with $X = \int_0^\infty \1_{\{X > x\}}\,dx$, the exchange of expectation and integral being justified by the same non-negativity.</p>
</proof>

<example id="ex-3.4-die" level="easy" title="one fair die" check="35/12" origin="Standard calculation; compare Siegrist, Expected Value, Dice exercises" origin-url="https://www.randomservices.org/random/expect/Properties.html">
<p>Let $X$ be the score of a fair die. Find $E(X)$, $E(X^2)$ and $\Var(X)$ (variance is defined below; here $\Var(X) = E(X^2) - [E(X)]^2$).</p>
<p><strong>Solution.</strong> $p(x) = \tfrac16$ for $x = 1, \dots, 6$.
$$E(X) = \frac{1 + 2 + \cdots + 6}{6} = \frac{21}{6} = \frac72, \qquad E(X^2) = \frac{1 + 4 + 9 + 16 + 25 + 36}{6} = \frac{91}{6}.$$
By the rule for $E[g(X)]$ we did not need the distribution of $X^2$. Then
$$\Var(X) = \frac{91}{6} - \frac{49}{4} = \frac{182 - 147}{12} = \frac{35}{12} \approx 2.917.$$
Note that $E(X^2) = \frac{91}{6} \approx 15.17$ is not $[E(X)]^2 = 12.25$.</p>
</example>

<example id="ex-3.4-max" level="gate" title="the fair price of the dice game" check="161/36" origin="Adapted from Siegrist, Expected Value, Dice exercise (maximum score)" origin-url="https://www.randomservices.org/random/expect/Properties.html">
<p>Two fair dice are thrown and $V$ is the larger score. Find $E(V)$, the fair price of the game in the opening problem.</p>
<p><strong>Solution.</strong> <em>Tail probabilities.</em> $V \le j$ exactly when both dice are at most $j$, so by independence $P(V \le j) = (j/6)^2$ and
$$P(V \ge k) = 1 - P(V \le k - 1) = 1 - \frac{(k-1)^2}{36}, \qquad k = 1, \dots, 6,$$
while $P(V \ge k) = 0$ for $k \ge 7$.</p>
<p><em>Tail formula.</em>
$$E(V) = \sum_{k=1}^{6} \left(1 - \frac{(k-1)^2}{36}\right) = 6 - \frac{0 + 1 + 4 + 9 + 16 + 25}{36} = 6 - \frac{55}{36} = \frac{161}{36} \approx 4.47.$$</p>
<p><em>Check with the PMF.</em> $P(V = v) = \frac{v^2 - (v-1)^2}{36} = \frac{2v - 1}{36}$, so $E(V) = \frac{1}{36}\sum_{v=1}^6 v(2v - 1) = \frac{1}{36}(2 \cdot 91 - 21) = \frac{161}{36}$.</p>
<p>A fair price is about Rs 4.47. One die alone has mean 3.5; taking the larger of two pushes the mean up by almost a full point.</p>
</example>

<h2>When the mean does not exist</h2>
<p>In the urn game of <tref t="3.3"></tref>, $P(X = x) = \frac{1}{x(x+1)}$ for $x = 1, 2, \dots$. Then
$$E(X) = \sum_{x=1}^\infty x \cdot \frac{1}{x(x+1)} = \sum_{x=1}^\infty \frac{1}{x+1} = \infty,$$
the harmonic series (<tref t="1.3"></tref>). Every play of the game ends, yet the average length of play over many games grows without bound. For a variable taking both signs things can be worse: the Cauchy distribution of <tref t="4.5"></tref> has $\int |x| f(x)\,dx = \infty$ and no mean at all, not even an infinite one. A discrete example does the same: if $P(X = k) = \frac{3}{\pi^2 k^2}$ for $k = \pm 1, \pm 2, \dots$ (the probabilities add to 1 because $\sum_{k \ge 1} 1/k^2 = \pi^2/6$), then the positive values alone contribute $\sum_{k \ge 1} k \cdot \frac{3}{\pi^2 k^2} = \infty$, and the negative values contribute $-\infty$. The sum $\infty - \infty$ has no meaning, so $E(X)$ does not exist, although the distribution is symmetric about 0.</p>

<h2>Expectation as an integral</h2>
<beyond title="expectation through measure theory">
<p>The definitions, theorems and proofs of this section. The last two examples, on mixed distributions, are at exam level and need only the method "a sum over the jumps plus an integral over the rest".</p>
</beyond>
<p>So far, expectation has two definitions, a sum for discrete variables and an integral for continuous ones, and nothing for the rest. Measure theory gives a single definition. It works directly on the probability space $(\Omega, \F, P)$ and does not need a PMF or a PDF.</p>
<p>The idea is to slice the <em>values</em> of $X$, not the sample space. The Riemann integral from calculus cuts the $x$-axis into small intervals and adds up "height × width". That needs the domain to be a line. A sample space has no order and no lengths, only probabilities of events. So we cut the range of $X$ into levels instead and ask, for each level, how much probability sits there: "value × probability of that value". For a variable taking finitely many values this is just the familiar weighted average. Everything else is approximated by such variables.</p>

<defn id="def-simple" title="simple random variable and its expectation">
<p>A random variable is <strong>simple</strong> if it takes only finitely many values. A simple $Q \ge 0$ with distinct values $a_1, \dots, a_k$ can be written $Q = \sum_{i=1}^k a_i \1_{A_i}$, where $A_i = \{Q = a_i\}$; these events are disjoint and fill $\Omega$. Its expectation is</p>
$$E(Q) = \sum_{i=1}^{k} a_i\, P(A_i).$$
</defn>

<p>This is the discrete formula, nothing new. The next step handles any non-negative variable by approximating it from below with simple ones.</p>

<defn id="def-E-nonneg" title="expectation of a non-negative random variable">
<p>For a random variable $X \ge 0$,</p>
$$E(X) = \sup\{\, E(Q) : Q \text{ simple},\ 0 \le Q \le X \,\}.$$
<p>The supremum (least upper bound) may be $+\infty$.</p>
</defn>

<p>In words: look at every simple variable that never exceeds $X$, and take the largest expectation they can reach. A simple variable below $X$ is like a staircase fitted under a curve, and $E(X)$ is the best the staircases can do. The definition gives monotonicity at once: if $0 \le X \le Y$, every staircase under $X$ is also under $Y$, so $E(X) \le E(Y)$.</p>
<p>A supremum over all staircases is hard to compute. A single, explicit sequence of staircases does the job. For $n = 1, 2, \dots$ cap $X$ at $n$ and round it down to the grid of spacing $2^{-n}$:</p>
$$X_n = \min\!\Big(n,\ \frac{\lfloor 2^n X \rfloor}{2^n}\Big).$$
<p>Each $X_n$ is simple, with at most $n 2^n + 1$ values. Going from $n$ to $n + 1$ halves the grid spacing (the old grid points stay on the new grid) and raises the cap, so $X_1 \le X_2 \le \cdots$. Once $n > X(\omega)$, the cap no longer acts and $X(\omega) - X_n(\omega) < 2^{-n}$. So $X_n(\omega)$ increases to $X(\omega)$ for every outcome $\omega$. The monotone convergence theorem below shows that $E(X_n)$ increases to $E(X)$.</p>

<example id="ex-3.4-stair" level="easy" title="staircases under a uniform variable" check="7/16" origin="Adapted from Jagannathan, EE5110 Lecture 19, §19.3 (integration using simple functions), and MIT 6.436J Lecture 7, §5.3" origin-url="https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_lec07/">
<p>Let $U$ be uniform on $(0, 1)$. Find $E(U_3)$ for the staircase $U_3 = \min(3, \lfloor 8U \rfloor / 8)$, then $E(U_n)$ for every $n$, and compare with $E(U) = \tfrac12$.</p>
<p><strong>Solution.</strong> Since $U < 1 \le n$, the cap never acts and $U_n = \lfloor 2^n U \rfloor / 2^n$. For $n = 3$: $U_3 = i/8$ exactly when $i/8 \le U < (i+1)/8$, an interval of length $\tfrac18$, for $i = 0, 1, \dots, 7$. So</p>
$$E(U_3) = \sum_{i=0}^{7} \frac{i}{8} \cdot \frac18 = \frac{0 + 1 + \cdots + 7}{64} = \frac{28}{64} = \frac{7}{16}.$$
<p>In general $U_n$ takes the values $i/2^n$, $i = 0, \dots, 2^n - 1$, each with probability $2^{-n}$, so</p>
$$E(U_n) = \frac{1}{4^n} \sum_{i=0}^{2^n - 1} i = \frac{(2^n - 1)\, 2^n}{2 \cdot 4^n} = \frac12 - \frac{1}{2^{n+1}}.$$
<p>The values $\tfrac14, \tfrac38, \tfrac{7}{16}, \dots$ increase to $\tfrac12 = E(U)$, as the monotone convergence theorem promises. Each staircase falls short by half a step on average.</p>
</example>

<p>The last step allows negative values. Split $X$ into its positive and negative parts,</p>
$$X^+ = \max(X, 0), \qquad X^- = \max(-X, 0),$$
<p>so that $X = X^+ - X^-$ and $|X| = X^+ + X^-$. For example, if $X = -3$ then $X^+ = 0$ and $X^- = 3$.</p>
<p>Both parts are non-negative, so they already have expectations.</p>

<defn id="def-E-general" title="expectation of a general random variable">
<p>$E(X) = E(X^+) - E(X^-)$, provided at least one of the two is finite. If both are $+\infty$, $E(X)$ is undefined. $X$ is <strong>integrable</strong> if both are finite, that is, if $E|X| < \infty$. The usual notation is $E(X) = \int_\Omega X\, dP$, read "the integral of $X$ with respect to $P$".</p>
</defn>

<example id="ex-3.4-parts" level="easy" title="positive and negative parts" check="1/4" origin="Standard calculation">
<p>$X$ takes the values $-3$, $1$, $2$ with probabilities $\frac14$, $\frac12$, $\frac14$. Find $E(X^+)$, $E(X^-)$, $E(X)$ and $E|X|$.</p>
<p><strong>Solution.</strong> $X^+$ keeps the positive values and turns the rest into 0: it takes the values 0, 1, 2. $X^-$ is 3 when $X = -3$ and 0 otherwise. So
$$E(X^+) = 1\cdot\tfrac12 + 2\cdot\tfrac14 = 1, \qquad E(X^-) = 3\cdot\tfrac14 = \tfrac34,$$
$$E(X) = 1 - \tfrac34 = \tfrac14, \qquad E|X| = E(X^+) + E(X^-) = \tfrac74.$$
The ordinary formula agrees: $-3\cdot\frac14 + 1\cdot\frac12 + 2\cdot\frac14 = \frac14$. Both parts are finite, so $X$ is integrable.</p>
</example>

<p>This is the general rule behind every "does not exist" above: the Cauchy and the $\frac{3}{\pi^2 k^2}$ examples have $E(X^+) = E(X^-) = \infty$.</p>

<thm id="thm-mct" title="monotone convergence theorem">
<p>Let $X_1, X_2, \dots$ be random variables with $0 \le X_1 \le X_2 \le \cdots$, and suppose $X_n(\omega) \to X(\omega)$ for every $\omega$ (or for every $\omega$ outside an event of probability 0). Then $E(X_n) \to E(X)$, where the value $+\infty$ is allowed.</p>
</thm>
<proof>
<p>The limit $X$ is a random variable, since a pointwise limit of random variables is one (MIT 6.436J Lecture 4, Theorem 2). By monotonicity, $E(X_1) \le E(X_2) \le \cdots \le E(X)$, so $L = \lim_n E(X_n)$ exists and $L \le E(X)$. For the reverse, by the definition of $E(X)$ it is enough to show that $L \ge E(Q)$ for every simple $Q = \sum_i a_i \1_{A_i}$ with $0 \le Q \le X$.</p>
<p>Fix such a $Q$ and a number $c$ with $0 < c < 1$. Let $B_n = \{X_n \ge cQ\}$. These events increase with $n$, because the $X_n$ do. They increase to $\Omega$: at an $\omega$ with $Q(\omega) = 0$, every $B_n$ contains $\omega$; if $Q(\omega) > 0$, then $X(\omega) \ge Q(\omega) > cQ(\omega)$, and since $X_n(\omega) \to X(\omega)$, eventually $X_n(\omega) \ge cQ(\omega)$. Now $X_n \ge cQ\,\1_{B_n}$, and the right side is simple, so</p>
$$E(X_n) \ge c \sum_i a_i\, P(A_i \cap B_n) \;\longrightarrow\; c \sum_i a_i\, P(A_i) = c\,E(Q),$$
<p>using continuity of probability (<tref t="3.1"></tref>) for each of the finitely many $i$. Hence $L \ge c\,E(Q)$. Let $c \uparrow 1$ to get $L \ge E(Q)$. (If the convergence fails on an event of probability 0, change all the variables to 0 there; by the theorem on almost sure equality below this changes no expectation.)</p>
</proof>

<p>The theorem says that for <em>increasing, non-negative</em> sequences, "limit of the expectations" equals "expectation of the limit". Two consequences are used constantly.</p>
<ul>
<li><strong>Computing.</strong> Applied to the staircases $X_n$, it gives $E(X) = \lim_n E(X_n)$, a limit of ordinary finite sums.</li>
<li><strong>Term by term.</strong> If $Z_1, Z_2, \dots \ge 0$, apply it to the partial sums $Z_1 + \cdots + Z_n$, which increase: $E\big(\sum_{k=1}^\infty Z_k\big) = \sum_{k=1}^\infty E(Z_k)$. This justifies the tail formula above.</li>
</ul>

<p><strong>Linearity, in general.</strong> For simple variables $E(X + Y) = E(X) + E(Y)$ follows from finite additivity: on each event $\{X = a_i\} \cap \{Y = b_j\}$ the sum equals $a_i + b_j$. For $X, Y \ge 0$, the staircases satisfy $X_n + Y_n \uparrow X + Y$, so the monotone convergence theorem carries linearity over to the limit. For integrable $X$ and $Y$, apply this to the positive and negative parts. This completes the proof of linearity for every random variable.</p>

<thm id="thm-as" title="sets of probability zero do not matter">
<ol>
<li>If $X = Y$ almost surely (<tref t="3.1"></tref>) and $E(X)$ exists, then $E(Y)$ exists and $E(Y) = E(X)$.</li>
<li>If $X \ge 0$ and $E(X) = 0$, then $P(X = 0) = 1$.</li>
</ol>
</thm>
<proof>
<p>(2) For each $k$, let $B_k = \{X > 1/k\}$. Then $X \ge \frac1k \1_{B_k}$, so $0 = E(X) \ge \frac1k P(B_k)$, giving $P(B_k) = 0$. The events $B_k$ increase to $\{X > 0\}$, so by continuity $P(X > 0) = \lim_k P(B_k) = 0$.</p>
<p>(1) Let $N = \{X \ne Y\}$, with $P(N) = 0$. A simple $Q$ with $0 \le Q \le X^+ \1_N$ is zero off $N$, so $E(Q) \le (\max Q)\, P(N) = 0$; hence $E(X^+ \1_N) = 0$, and likewise for $X^-$, $Y^+$, $Y^-$. By linearity for non-negative variables, $E(X^+) = E(X^+ \1_{N^c}) + E(X^+ \1_N) = E(X^+ \1_{N^c})$, and similarly for the other parts. Off $N$ the two variables are equal, so $X^\pm \1_{N^c} = Y^\pm \1_{N^c}$, and the expectations of the parts of $X$ and $Y$ agree.</p>
</proof>

<p>So expectation ignores what happens on an event of probability 0. This is one place where the new definition beats the Riemann integral, as the next example shows.</p>

<beyond title="the Dirichlet function">
<p>The <strong>Dirichlet function</strong> on $[0, 1]$ is $D(x) = 1$ if $x$ is rational and $D(x) = 0$ if $x$ is irrational. In symbols, $D = \1_A$ with $A = \Q \cap [0, 1]$.</p>
<p><em>It has no Riemann integral.</em> Cut $[0, 1]$ into any finite number of small intervals. Every one of them, however short, contains rational points, where $D = 1$, and irrational points, where $D = 0$. So every upper sum equals 1 and every lower sum equals 0. The upper and lower integrals are 1 and 0, they never meet, and $D$ is not Riemann integrable.</p>
<p><em>The new integral handles it at once.</em> The set $A$ is countable, so it is a countable union of single points. Each point is a Borel set of length 0 (<tref t="3.1"></tref>), so $A$ is Borel and, by countable additivity, has Lebesgue measure $\lambda(A) = 0$. Then $D$ is a simple function taking the value 1 on $A$ and 0 on its complement, and by the definition of the integral of a simple function,
$$\int_{[0,1]} D \, d\lambda = 1 \cdot \lambda(A) + 0 \cdot \lambda\big([0,1] \setminus A\big) = 0.$$
The same answer comes from the theorem just above: $D = 0$ except on a set of measure 0, and functions that agree outside such a set have the same integral.</p>
<p><em>In probability language.</em> Let $U$ be uniform on $(0, 1)$ and $Y = D(U)$, so $Y = 1$ when $U$ is rational. Then $Y = 0$ almost surely and $E(Y) = 0$, even though the Riemann integral $\int_0^1 D(x)\,dx$, which a calculus course would use for this expectation, does not exist.</p>
<p>Sources: Jagannathan, EE5110 Lecture 17, Example 3, and Lecture 18 (functions equal almost everywhere have equal integrals); MIT 6.436J, Lecture 7, §3 The limitations of the Riemann integral (the same example, with the uniform distribution), and Lecture 2 (the rationals in $(0, 1]$ are a Borel set).</p>
</beyond>

<p>The new definition agrees with the old formulas. It also lets us compute an expectation on whichever space is most convenient.</p>

<thm id="thm-E-spaces" title="the working formulas are special cases">
<p>Let $X$ be a random variable with law $P_X$ (<tref t="3.3"></tref>) and let $g : \R \to \R$ be a Borel function, such as any continuous or piecewise continuous function.</p>
<ol>
<li><strong>Change of space.</strong> $E[g(X)] = \int_\R g\, dP_X$: the expectation can be computed on $\Omega$ with $P$ or on the real line with $P_X$. One side exists exactly when the other does.</li>
<li><strong>Discrete.</strong> If $X$ is discrete with PMF $p$, then $E[g(X)] = \sum_x g(x)\, p(x)$, whenever $g \ge 0$ or the sum converges absolutely.</li>
<li><strong>Density.</strong> If $X$ has PDF $f$, then $E[g(X)] = \int_{-\infty}^\infty g(x) f(x)\,dx$, whenever $g \ge 0$ or $\int |g| f < \infty$.</li>
</ol>
</thm>
<proof sketch>
<p>All three follow the <strong>standard three-step method</strong> of measure theory: prove the result for indicators and simple functions, pass to non-negative functions by the monotone convergence theorem, then handle general functions through positive and negative parts.</p>
<p>(1) If $g$ is simple with values $y_1, \dots, y_k$, both sides equal $\sum_i y_i\, P(g(X) = y_i)$, by the definition of $P_X$. If $g \ge 0$, its staircases $g_n$ increase to $g$, so $g_n(X)$ increases to $g(X)$; apply the monotone convergence theorem on both sides. For general $g$ use $g^+$ and $g^-$.</p>
<p>(2) For $g \ge 0$ and values $a_1, a_2, \dots$ of $X$, the variables $\sum_{i \le n} g(a_i) \1_{\{X = a_i\}}$ are simple and increase to $g(X)$. By the monotone convergence theorem $E[g(X)] = \lim_n \sum_{i \le n} g(a_i) P(X = a_i) = \sum_i g(a_i)\, p(a_i)$. Then use positive and negative parts.</p>
<p>(3) Here $\int_B f$ is the integral built in the same way with length (Lebesgue measure, <tref t="3.1"></tref>) in place of $P$; for a piecewise continuous $f$ on an interval it equals the Riemann integral. For $g = \1_B$ with $B$ Borel, the claim is $P(X \in B) = \int_B f$. Both sides are probability measures in $B$ (the right side by the term-by-term rule), and they agree on the rays $(-\infty, x]$, so they agree on all Borel sets because the CDF determines the law (<tref t="3.3"></tref>). Linearity extends this to simple $g$, the monotone convergence theorem to $g \ge 0$ (the products $g_n f$ increase to $g f$), and positive and negative parts finish.</p>
</proof>

<p>So the two working formulas at the start of the lesson are theorems, not separate definitions, and for any other kind of distribution, $\int g\, dP_X$ is the answer. In practice, a mixed distribution is handled by splitting it into its parts.</p>

<example id="ex-3.4-mixed" level="gate" title="a capped lifetime" check="1 - exp(-2)" origin="Adapted from MIT 6.436J (Fall 2018), Homework 5, Exercise 3 (the tail formula for a non-negative variable), applied to a capped exponential lifetime; the split into an atom and a density follows Siegrist, Expected Value, Definitions (mixed distributions)" origin-url="https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_hw5/">
<p>A component's lifetime $T$, in years, is exponential with rate 1. A warranty covers it until it fails or for 2 years, whichever comes first, so the covered time is $X = \min(T, 2)$. Find $E(X)$.</p>
<p><strong>Solution.</strong> <em>The type of $X$.</em> $P(X = 2) = P(T \ge 2) = e^{-2} > 0$, so $X$ has an atom at 2. Below 2 it has density $e^{-x}$. So $X$ is mixed: it has neither a PMF nor a PDF, and neither working formula applies directly.</p>
<p><em>Method 1: tail formula.</em> $X \ge 0$ and $P(X > x) = e^{-x}$ for $0 \le x < 2$, while $P(X > x) = 0$ for $x \ge 2$. The tail formula holds for every non-negative random variable, so</p>
$$E(X) = \int_0^2 e^{-x}\,dx = 1 - e^{-2} \approx 0.8647.$$
<p><em>Method 2: split by the event.</em> By linearity $E(X) = E(T \1_{\{T < 2\}}) + 2\,P(T \ge 2)$. The first term is a function of $T$, so by part 3 of the theorem,</p>
$$\int_0^2 t\, e^{-t}\,dt = \Big[-t e^{-t} - e^{-t}\Big]_0^2 = 1 - 3e^{-2}.$$
<p>Adding $2e^{-2}$ gives $1 - e^{-2}$ again. Note that $E(X) = 1 - e^{-2} < E(T) = 1$, as it must be, since $X \le T$.</p>
</example>

<example id="ex-3.4-cdfmean" level="gate" title="the mean from a CDF with jumps" check="7/8" origin="Standard calculation">
<p>$X$ has the CDF used in <tref t="3.3"></tref>:
$$F(x) = \begin{cases} 0, & x < 0, \\ \frac{1 + x}{4}, & 0 \le x < 1, \\ \frac34, & 1 \le x < 2, \\ 1, & x \ge 2. \end{cases}$$
Find $E(X)$ and $E(X^2)$.</p>
<p><strong>Solution.</strong> <em>The jumps.</em> The size of each jump is $P(X = x) = F(x) - F(x^-)$:
$$P(X = 0) = \tfrac14, \qquad P(X = 1) = \tfrac34 - \tfrac12 = \tfrac14, \qquad P(X = 2) = 1 - \tfrac34 = \tfrac14.$$</p>
<p><em>Between the jumps.</em> Differentiate: $F'(x) = \frac14$ on $(0, 1)$, and $F'(x) = 0$ everywhere else except at the jump points, which are already counted. The total is $3\cdot\frac14 + \int_0^1\frac14\,dx = 1$, so nothing has been missed.</p>
<p><em>Add a sum over the jumps and an integral over the rest.</em>
$$E(X) = 0\cdot\tfrac14 + 1\cdot\tfrac14 + 2\cdot\tfrac14 + \int_0^1 x\cdot\tfrac14\,dx = \tfrac34 + \tfrac18 = \tfrac78,$$
$$E(X^2) = 0 + 1\cdot\tfrac14 + 4\cdot\tfrac14 + \int_0^1 x^2\cdot\tfrac14\,dx = \tfrac54 + \tfrac1{12} = \tfrac43.$$</p>
<p><em>Check with the tail formula.</em> Since $X \ge 0$, $E(X) = \int_0^\infty \big(1 - F(x)\big)\,dx = \int_0^1\frac{3 - x}{4}\,dx + \int_1^2\frac14\,dx = \frac58 + \frac14 = \frac78$.</p>
<p>Two common slips: integrating $xF'(x)$ alone gives $\frac18$ and loses the jumps, while adding up the jumps alone gives $\frac34$ and loses the density.</p>
</example>

<h2>Limits and expectations</h2>
<beyond title="limits inside an expectation">
<p>This whole section: Fatou's lemma, dominated convergence and their examples.</p>
</beyond>
<p>Many arguments need "the expectation of a limit is the limit of the expectations": differentiating a generating function inside the expectation (<tref t="3.5"></tref>), or summing a series term by term. The monotone convergence theorem gives this for increasing non-negative sequences. Without some such condition it can fail.</p>
<p>Let $U$ be uniform on $(0, 1)$ and $X_n = n\,\1_{\{U < 1/n\}}$. For each outcome, $U > 0$, so as soon as $n > 1/U$ we have $X_n = 0$: thus $X_n \to 0$ for every outcome. But $E(X_n) = n \cdot \frac1n = 1$ for every $n$. The limit of the expectations is 1, while the expectation of the limit is 0. The variable concentrates its whole mean on a smaller and smaller event, and in the limit the mass "escapes". For non-negative variables, expectations can only lose mass in the limit, never gain it, as the next result shows.</p>

<thm id="thm-fatou" title="Fatou's lemma">
<p>If $X_n \ge 0$ for all $n$, then</p>
$$E\big(\liminf_{n\to\infty} X_n\big) \le \liminf_{n\to\infty} E(X_n).$$
</thm>
<proof>
<p>Recall that $\liminf_n a_n = \lim_n \inf_{k \ge n} a_k$, the smallest limit that any subsequence has ($+\infty$ is allowed). Let $Y_n = \inf_{k \ge n} X_k$. Then $0 \le Y_1 \le Y_2 \le \cdots$ and $Y_n \to \liminf X_n$. Since $Y_n \le X_k$ for each $k \ge n$, monotonicity gives $E(Y_n) \le \inf_{k \ge n} E(X_k)$. Let $n \to \infty$ and use the monotone convergence theorem on the left.</p>
</proof>

<p>In the example, $\liminf X_n = 0$ and $\liminf E(X_n) = 1$: the inequality is strict. What would prevent the escape is a single integrable variable sitting above all the $X_n$.</p>

<thm id="thm-dct" title="dominated convergence theorem">
<p>Suppose $X_n \to X$ almost surely, and there is a random variable $Y$ with $E(Y) < \infty$ and $|X_n| \le Y$ for every $n$. Then $X$ is integrable and $E(X_n) \to E(X)$. In particular (<strong>bounded convergence</strong>), this holds if $|X_n| \le c$ for a constant $c$.</p>
</thm>
<proof>
<p>By the theorem on sets of probability zero, we may assume $X_n(\omega) \to X(\omega)$ for every $\omega$. Then $|X| \le Y$, so $X$ is integrable. Apply Fatou's lemma to the non-negative variables $Y + X_n$: their liminf is $Y + X$, so $E(Y) + E(X) \le E(Y) + \liminf E(X_n)$. Apply it to $Y - X_n \ge 0$: $E(Y) - E(X) \le E(Y) - \limsup E(X_n)$. Cancel the finite $E(Y)$:</p>
$$\limsup_n E(X_n) \le E(X) \le \liminf_n E(X_n),$$
<p>so the limit of $E(X_n)$ exists and equals $E(X)$. A constant $c$ is integrable for a probability measure, which gives the bounded case.</p>
</proof>

<p>In the example no integrable $Y$ can dominate: any $Y \ge X_n$ for all $n$ satisfies $Y \ge \sup_n X_n \ge \frac1U - 1$, and $E(1/U) = \int_0^1 \frac{du}{u} = \infty$.</p>

<example id="ex-3.4-bct" level="gate" title="a limit inside the expectation" check="2/3" origin="Adapted from Siegrist, Expected Value as an Integral, the Pareto exercise (the moments of 1/X), with the limit found by bounded convergence" origin-url="https://www.randomservices.org/random/expect/Integral.html">
<p>$X$ has the Pareto distribution with shape parameter 2, that is, density $f(x) = 2/x^3$ for $x \ge 1$. Find $E(1/X)$, then $E(X^{-n})$ for every $n \ge 1$, and find $\displaystyle\lim_{n\to\infty} E(X^{-n})$ in two ways.</p>
<p><strong>Solution.</strong> <em>Directly.</em> $E(X^{-n}) = \int_1^\infty x^{-n} \cdot 2x^{-3}\,dx = \Big[-\frac{2\,x^{-(n+2)}}{n + 2}\Big]_1^\infty = \frac{2}{n + 2}$. So $E(1/X) = \frac23$, and $E(X^{-n}) \to 0$.</p>
<p><em>By bounded convergence.</em> Let $X_n = X^{-n}$. Since $X \ge 1$, $0 < X_n \le 1$: the constant 1 bounds every $X_n$. If $X > 1$, then $X^{-n} \to 0$; only on $\{X = 1\}$ does $X_n$ stay at 1, and $P(X = 1) = 0$. So $X_n \to 0$ almost surely, and the dominated convergence theorem with the bound 1 gives
$$\lim_{n\to\infty} E(X_n) = E(0) = 0,$$
without computing any $E(X_n)$.</p>
<p>Here both routes are easy. The theorem earns its keep when the integrals $E(X_n)$ have no closed form, but the pointwise limit and a bound are easy to see.</p>
</example>

<mistake title="moving a limit inside an expectation without a bound">
<p>"$X_n \to X$, so $E(X_n) \to E(X)$" is false in general: $X_n = n \1_{\{U < 1/n\}}$ above tends to 0 while every $E(X_n) = 1$. Before exchanging a limit and an expectation, check one of two conditions: the sequence is non-negative and increasing (monotone convergence), or it is bounded by one integrable variable (dominated convergence).</p>
</mistake>

<h2>Variance and standard deviation</h2>
<p>Two distributions can share a mean and differ wildly in spread. To measure spread we average the squared distance from the mean. We square, rather than take absolute values, because squares lead to simple algebra.</p>

<defn id="def-var" title="variance, standard deviation">
<p>If $E(X^2) < \infty$, let $\mu = E(X)$. The <strong>variance</strong> of $X$ is $\Var(X) = E[(X - \mu)^2]$, and the <strong>standard deviation</strong> is $\sd(X) = \sqrt{\Var(X)}$, often written $\sigma$. The standard deviation is in the same units as $X$.</p>
</defn>

<thm id="thm-var" title="properties of variance">
<p>Suppose $E(X^2) < \infty$, $\mu = E(X)$, and $a, b$ are constants. Then</p>
<ol>
<li>$\Var(X) = E(X^2) - \mu^2$;</li>
<li>$\Var(aX + b) = a^2 \Var(X)$ and $\sd(aX + b) = |a|\,\sd(X)$;</li>
<li>$\Var(X) \ge 0$, with equality if and only if $P(X = c) = 1$ for some constant $c$;</li>
<li>if $\sigma > 0$, the <strong>standard score</strong> $Z = (X - \mu)/\sigma$ has $E(Z) = 0$ and $\Var(Z) = 1$.</li>
</ol>
</thm>
<proof>
<p>(1) Expand and use linearity: $E[X^2 - 2\mu X + \mu^2] = E(X^2) - 2\mu \cdot \mu + \mu^2 = E(X^2) - \mu^2$.</p>
<p>(2) $E(aX + b) = a\mu + b$, so $(aX + b) - E(aX + b) = a(X - \mu)$ and $\Var(aX + b) = E[a^2 (X - \mu)^2] = a^2 \Var(X)$. Take square roots for the standard deviation.</p>
<p>(3) $(X - \mu)^2 \ge 0$, so its mean is $\ge 0$. If $\Var(X) = 0$, the non-negative variable $(X - \mu)^2$ has mean 0, so by the theorem on sets of probability zero it equals 0 almost surely, that is $P(X = \mu) = 1$. Conversely, if $P(X = c) = 1$ then $\mu = c$ and $(X - \mu)^2 = 0$ almost surely, so $\Var(X) = 0$.</p>
<p>(4) Apply (2) with $a = 1/\sigma$, $b = -\mu/\sigma$.</p>
</proof>

<p>Adding a constant shifts a distribution without changing its spread; multiplying by $a$ stretches the spread by $|a|$. Variance is <em>not</em> linear: $\Var(2X) = 4\Var(X)$, not $2\Var(X)$.</p>

<example id="ex-3.4-scale" level="easy" title="changing units" check="81" origin="Standard calculation">
<p>The temperature $X$ at noon, in °C, has mean 20 and standard deviation 5. Find the mean, standard deviation and variance of the temperature in °F, $Y = 1.8X + 32$. Also find $E(X^2)$.</p>
<p><strong>Solution.</strong> <em>Mean.</em> Both the factor and the shift act: $E(Y) = 1.8(20) + 32 = 68$.</p>
<p><em>Spread.</em> The shift 32 drops out, and the factor enters the standard deviation once and the variance squared:
$$\sd(Y) = 1.8(5) = 9, \qquad \Var(Y) = 1.8^2(25) = 81.$$</p>
<p><em>The second moment.</em> Turn part (1) round: $E(X^2) = \Var(X) + [E(X)]^2 = 25 + 400 = 425$. Questions often give a mean and a variance and ask for a second moment, so this direction is worth practising.</p>
<p>With a negative factor, such as $W = 10 - 2X$, the standard deviation is $|-2|\cdot 5 = 10$ and $\Var(W) = 4\cdot 25 = 100$. The minus sign disappears when it is squared: a variance is never negative.</p>
</example>

<example id="ex-3.4-exp" level="gate" title="mean and variance of an exponential lifetime" check="1/4" origin="Adapted from Siegrist, Expected Value, The Exponential Distribution (#exp1), with the tail formula of Additional Properties (#rdf2)" origin-url="https://www.randomservices.org/random/expect/Properties.html#exp1">
<p>A lifetime $T$ has density $f(t) = \lambda e^{-\lambda t}$ for $t > 0$, with $\lambda > 0$. Find $E(T)$ and $\Var(T)$, and evaluate $\Var(T)$ when $\lambda = 2$.</p>
<p><strong>Solution.</strong> $P(T > t) = \int_t^\infty \lambda e^{-\lambda s}\,ds = e^{-\lambda t}$ for $t \ge 0$. By the tail formula,
$$E(T) = \int_0^\infty e^{-\lambda t}\,dt = \frac{1}{\lambda}.$$
For the second moment, integrate by parts with $u = t^2$, $dv = \lambda e^{-\lambda t}dt$, so $v = -e^{-\lambda t}$:
$$E(T^2) = \int_0^\infty t^2 \lambda e^{-\lambda t}\,dt = \Big[-t^2 e^{-\lambda t}\Big]_0^\infty + \int_0^\infty 2t\, e^{-\lambda t}\,dt = 0 + \frac{2}{\lambda}\int_0^\infty t\,\lambda e^{-\lambda t}\,dt = \frac{2}{\lambda} \cdot \frac{1}{\lambda} = \frac{2}{\lambda^2}.$$
(The boundary term vanishes because $t^2 e^{-\lambda t} \to 0$ as $t \to \infty$.) Hence
$$\Var(T) = \frac{2}{\lambda^2} - \frac{1}{\lambda^2} = \frac{1}{\lambda^2}, \qquad \sd(T) = \frac1\lambda = E(T).$$
With $\lambda = 2$: $\Var(T) = \tfrac14$.</p>
</example>

<h2>Moments</h2>
<defn id="def-moments" title="moments">
<p>For a positive integer $r$ with $E(|X|^r) < \infty$, the <strong>$r$-th (raw) moment</strong> is $\mu_r' = E(X^r)$ and the <strong>$r$-th central moment</strong> is $\mu_r = E[(X - \mu)^r]$. Thus $\mu_1' = \mu$, $\mu_1 = 0$ and $\mu_2 = \Var(X)$. The standardised third and fourth central moments, $\mu_3/\sigma^3$ (<strong>skewness</strong>) and $\mu_4/\sigma^4$ (<strong>kurtosis</strong>), describe asymmetry and the weight of the tails.</p>
</defn>

<thm id="thm-mom-exist" title="higher moments control lower ones">
<p>If $E(|X|^r) < \infty$ and $0 < s < r$, then $E(|X|^s) < \infty$.</p>
</thm>
<proof>
<p>For every real $x$, $|x|^s \le 1 + |x|^r$: if $|x| \le 1$ then $|x|^s \le 1$, and if $|x| > 1$ then $|x|^s \le |x|^r$. Take expectations and use monotonicity: $E|X|^s \le 1 + E|X|^r < \infty$.</p>
</proof>

<example id="ex-3.4-which" level="easy" title="which moments exist?" check="3/4" origin="Standard calculation">
<p>$X$ has density $f(x) = \frac{3}{x^4}$ for $x \ge 1$. For which $r > 0$ is $E(X^r)$ finite? Find $E(X)$ and $\Var(X)$.</p>
<p><strong>Solution.</strong> $E(X^r) = \int_1^\infty x^r\cdot\frac{3}{x^4}\,dx = 3\int_1^\infty\frac{dx}{x^{4-r}}$. By the p-test (<tref t="1.7"></tref>) this is finite exactly when $4 - r > 1$, that is $r < 3$, and then it equals $\frac{3}{3 - r}$.</p>
<p>So $E(X) = \frac32$ and $E(X^2) = 3$, giving $\Var(X) = 3 - \frac94 = \frac34$. The third moment is infinite, and so is every higher one. This is the pattern the theorem describes: the finite moments are the ones below some cut-off.</p>
</example>

<p>Central moments are polynomials in the raw moments; expand $(X - \mu)^r$ with the binomial theorem and use linearity. For example,
$$\mu_3 = E(X^3) - 3\mu E(X^2) + 2\mu^3.$$
In <tref t="3.5"></tref> we meet a function that produces all the moments at once.</p>

<example id="ex-3.4-skew" level="gate" title="skewness and kurtosis of an exponential variable" check="9" origin="Standard calculation">
<p>$T$ has density $e^{-t}$ for $t > 0$. Find its skewness and kurtosis.</p>
<p><strong>Solution.</strong> <em>Raw moments.</em> $E(T^n) = \int_0^\infty t^ne^{-t}\,dt = n!$ (a gamma integral, <tref t="1.7"></tref>), so the first four are $1, 2, 6, 24$. Hence $\mu = 1$ and $\sigma^2 = 2 - 1 = 1$.</p>
<p><em>Central moments.</em> From the formula above, $\mu_3 = 6 - 3(1)(2) + 2(1)^3 = 2$. For the fourth, expand $(T - 1)^4 = T^4 - 4T^3 + 6T^2 - 4T + 1$ and take expectations:
$$\mu_4 = 24 - 4(6) + 6(2) - 4(1) + 1 = 9.$$</p>
<p><em>Standardise.</em> With $\sigma = 1$, the skewness is $2$ and the kurtosis is $9$.</p>
<p>The skewness is positive because the long tail is on the right; a symmetric distribution with a finite third moment has skewness 0. Both numbers are unchanged by a change of units, so every exponential distribution, whatever its rate, has skewness 2 and kurtosis 9.</p>
</example>

<mistake title="taking the expectation inside a function">
<p>"$E(X^2) = [E(X)]^2$" and "$E(1/X) = 1/E(X)$" are false in general. For the fair die, $E(X^2) = \tfrac{91}{6}$ but $[E(X)]^2 = \tfrac{49}{4}$; the gap is exactly $\Var(X) = \tfrac{35}{12} > 0$. And $E(1/X) = \tfrac16(1 + \tfrac12 + \cdots + \tfrac16) = \tfrac{49}{120} \approx 0.408$, while $1/E(X) = \tfrac27 \approx 0.286$. Only for linear functions does $E[g(X)] = g(E X)$ hold in general. Jensen's inequality (<tref t="3.7"></tref>) tells you which way the inequality goes for convex functions.</p>
</mistake>
`
});
