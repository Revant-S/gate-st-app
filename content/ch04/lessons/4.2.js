/* Lesson 4.2 — Hypergeometric, discrete uniform and Poisson distributions. */
GST.addTopic({
  id: '4.2',
  prereqs: ['4.1', '3.4', '3.5', '1.3'],
  sources: [
    { label: 'Siegrist, <em>Random Services</em>, Finite Sampling Models › The Hypergeometric Distribution: PMF (#pdf1, #pdf2), indicator variables and moments (#mom1, #mom2, #mom4, #mom5), sampling with replacement (#wth2, #wth3), convergence to the binomial (#bin1), exercises (#exe1, #exe3)',
      url: 'https://www.randomservices.org/random/urn/Hypergeometric.html',
      note: 'CC BY 2.0. Adapted: the hypergeometric PMF, the indicator-variable proof of the mean and variance, the binomial limit, the chips and fish examples.' },
    { label: 'Siegrist, <em>Random Services</em>, Special Distributions › The Discrete Uniform Distribution: conditional distributions (#fin3), mean and variance (#mea), PGF (#pgf), location–scale family (#dfn)',
      url: 'https://www.randomservices.org/random/special/UniformDiscrete.html',
      note: 'CC BY 2.0. Adapted: the definition, mean, variance and PGF of the discrete uniform distribution.' },
    { label: 'Siegrist, <em>Random Services</em>, The Poisson Process › The Poisson Distribution: the counting process (#pdf1), PMF and mode (#pdf3), factorial moments, mean, variance and PGF (#mom1, #mom2, #mom6), sums (#sum1), conditional binomial (#bin2), binomial limit (#bin3), exercises (#exe7)',
      url: 'https://www.randomservices.org/random/poisson/Poisson.html',
      note: 'CC BY 2.0. Adapted: the Poisson PMF and its moments, the mode, sums, the conditional binomial distribution, the limit theorem and the web-server example.' },
    { label: 'Penn State STAT 414, Lesson 7 Discrete Random Variables, §7.4 Hypergeometric Distribution (Def. 7.4); Lesson 8 Mathematical Expectation (the hypergeometric mean; Examples 8.12 and 8.16, the mean and variance of the uniform distribution on {1, …, m})',
      url: 'https://online.stat.psu.edu/stat414/Lesson07.html',
      note: 'CC BY-NC 4.0. Second source for the hypergeometric PMF and mean and for the discrete uniform mean and variance.' },
    { label: 'Penn State STAT 414, Lesson 12 The Poisson Distribution (Def. 12.1; the approximate Poisson process; Example 12.2; §12.3 the MGF, mean and variance; §12.4 Example 12.3, approximating the binomial)',
      url: 'https://online.stat.psu.edu/stat414/Lesson12.html',
      note: 'CC BY-NC 4.0. Adapted: the typo and light-bulb examples. Second source for the Poisson PMF, MGF, mean, variance and the binomial approximation.' },
    { label: 'Grinstead and Snell, <em>Introduction to Probability</em>, §5.1 Important Distributions: Poisson Distribution and Examples 5.3–5.5 (pp. 187–191), Hypergeometric Distribution (p. 193); §6.2, Example 6.17 (pp. 257–258, the variance of one die)',
      url: 'https://math.dartmouth.edu/~prob/prob/prob.pdf',
      note: 'GNU FDL. Adapted: the derivation of the Poisson distribution from short time intervals. Second source for the Poisson limit, the hypergeometric PMF and its binomial limit, and the variance 35/12 of a die.' },
    { label: 'Siegrist, <em>Random Services</em>, The Poisson Process › Splitting: the result that the counts of type-1 and type-0 points are independent Poisson variables, with its proof',
      url: 'https://www.randomservices.org/random/poisson/Splitting.html',
      note: 'CC BY 2.0. Source for the splitting theorem (stated there for a Poisson process at a fixed time).' },
    { label: 'Krishna Jagannathan, EE5110 Probability Foundations for Electrical Engineers (IIT Madras; NPTEL course 108106083), lecture notes: Lecture 6, §6.1.1 Example 3 (the Poisson measure); Lecture 11 Random Variables: Types and CDF, §11.1 examples 3 and 6 (discrete uniform and Poisson PMFs) and Exercise 5 (a faulty Geiger counter); Lecture 15 Sums of Random Variables, Example 15.2; Lecture 22, Example 2 (the Poisson variance); Lecture 24, Example 1 (the Poisson PGF)',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated; rewritten. Source for the convolution proof of the Poisson sum rule and second source for the splitting theorem; a further source for the Poisson PMF, variance and PGF.' }
  ],
  body: String.raw`
<motivation>
<p>A pond holds 1000 fish, of which 100 carry a tag. A biologist nets 20 fish. How many tagged fish should she expect, and how likely is she to catch at least two? Each catch changes what is left in the pond, so the 20 fish are not independent trials, and the binomial distribution of <tref t="4.1"></tref> is not exactly right.</p>
<p>A web server receives on average 2 requests a minute, at unpredictable moments. How likely is a minute with no requests at all? Here there are no "trials" to count, only a rate.</p>
<p>This topic covers the three distributions that answer such questions. The <em>hypergeometric</em> distribution counts successes when sampling without replacement. The <em>discrete uniform</em> distribution makes every value in a finite set equally likely. The <em>Poisson</em> distribution counts rare events in time or space. The hypergeometric and the Poisson are both linked to the binomial distribution by limits, and those links are among the main theorems.</p>
</motivation>

<h2>The hypergeometric distribution: sampling without replacement</h2>

<p>A population of $N$ objects contains $K$ objects of type 1 (say, defective) and $N - K$ of type 2. We draw a sample of $n$ objects at random <em>without replacement</em>: every subset of size $n$ is equally likely. Let $Y$ be the number of type 1 objects in the sample.</p>

<p>Counting gives the PMF. There are $\binom{N}{n}$ equally likely samples. A sample with exactly $k$ type 1 objects is a choice of $k$ objects from the $K$ of type 1 together with a choice of $n - k$ from the $N - K$ of type 2, and there are $\binom{K}{k}\binom{N-K}{n-k}$ such choices.</p>

<defn id="def-hyper" title="hypergeometric distribution">
<p>Let $N \ge 1$, $0 \le K \le N$ and $1 \le n \le N$ be integers. A random variable $Y$ has the <strong>hypergeometric distribution</strong> with parameters $N$, $K$, $n$ if
$$P(Y = k) = \frac{\binom{K}{k}\binom{N-K}{n-k}}{\binom{N}{n}}, \qquad \max\{0,\, n - (N - K)\} \le k \le \min\{n, K\}.$$
The range of $k$ just says that the sample cannot contain more type 1 objects than there are ($k \le K$) or more type 2 objects than there are ($n - k \le N - K$). With the convention $\binom{a}{b} = 0$ for $b > a$, the formula gives 0 outside this range, so we may let $k$ run over $0, 1, \dots, n$.</p>
<p>(Notation varies: Siegrist writes $m, r, n$ for our $N, K, n$; Penn State writes $N, m, n$.)</p>
</defn>

<p>The PMF hides a simpler structure. Draw the sample one object at a time and let $X_i = 1$ if the $i$-th object drawn is of type 1, and $X_i = 0$ otherwise. Then $Y = X_1 + \cdots + X_n$, just as for the binomial; the difference is that the $X_i$ are now dependent. They have one strong symmetry: every ordered sequence of $n$ distinct objects is equally likely, so the $i$-th draw is as likely to be any given object as the first draw is. Hence $P(X_i = 1) = K/N$ for every $i$, and for $i \ne j$ the pair $(X_i, X_j)$ has the same distribution as $(X_1, X_2)$.</p>

<thm id="thm-hyper" title="mean and variance of the hypergeometric distribution">
<p>Let $Y$ be hypergeometric with parameters $N$, $K$, $n$, and write $p = K/N$ for the proportion of type 1 objects. Then
$$E(Y) = np, \qquad \Var(Y) = np(1 - p)\,\frac{N - n}{N - 1} \quad (N \ge 2).$$</p>
</thm>
<proof>
<p><em>Mean.</em> By linearity of expectation (<tref t="3.4"></tref>), $E(Y) = \sum_{i=1}^n P(X_i = 1) = nK/N = np$. Linearity needs no independence.</p>
<p><em>Variance.</em> Since $X_i^2 = X_i$,
$$Y^2 = \sum_{i} X_i + \sum_{i \ne j} X_i X_j.$$
For $i \ne j$, $X_i X_j = 1$ exactly when draws $i$ and $j$ are both type 1. By the symmetry above this has the same probability as "draws 1 and 2 are both type 1", which is $\frac{K}{N} \cdot \frac{K-1}{N-1}$. There are $n(n-1)$ ordered pairs $i \ne j$, so
$$E(Y^2) = np + n(n-1)\,p\,\frac{K-1}{N-1}.$$
Then $\Var(Y) = E(Y^2) - (np)^2 = np\Big[1 + (n-1)\frac{K-1}{N-1} - np\Big]$. Multiply the bracket by $N - 1$ and use $K = pN$:
$$(N - 1) + (n - 1)(K - 1) - np(N - 1) = N - n - K + np = (N - n)(1 - p).$$
Dividing by $N - 1$ gives the formula.</p>
</proof>

<p>Compare with sampling <em>with</em> replacement. Then the draws are Bernoulli trials with success probability $p = K/N$, and $Y \sim \text{Bin}(n, p)$ with the same mean $np$ but variance $np(1-p)$. Sampling without replacement multiplies the variance by the <strong>finite population correction</strong> $\frac{N-n}{N-1}$, which is at most 1. It is 0 when $n = N$: if the whole population is sampled, $Y = K$ is not random at all.</p>

<thm id="thm-hyper-binom" title="the binomial limit of the hypergeometric distribution">
<p>Fix $n$ and $k \in \{0, \dots, n\}$. Let $N \to \infty$ and let $K = K_N$ vary with $N$ so that $K_N / N \to p \in [0, 1]$. Then
$$\frac{\binom{K_N}{k}\binom{N-K_N}{n-k}}{\binom{N}{n}} \;\to\; \binom{n}{k} p^k (1 - p)^{n-k}.$$</p>
</thm>
<proof>
<p>Count ordered samples instead. An ordered sample with type 1 objects in $k$ chosen positions can be made in $K(K-1)\cdots(K-k+1) \cdot (N-K)(N-K-1)\cdots(N-K-n+k+1)$ ways, there are $\binom{n}{k}$ choices of positions, and there are $N(N-1)\cdots(N-n+1)$ ordered samples in all. So
$$P(Y = k) = \binom{n}{k} \,\frac{K}{N}\cdot\frac{K-1}{N-1}\cdots\frac{K-k+1}{N-k+1} \cdot \frac{N-K}{N-k}\cdots\frac{N-K-n+k+1}{N-n+1}.$$
There are $n$ fractions, a fixed number. Each of the first $k$ has the form $\frac{K - j}{N - j}$ with $j < n$ fixed, which tends to $p$; each of the last $n - k$ tends to $1 - p$. The limit of a product of finitely many convergent factors is the product of the limits.</p>
</proof>

<p>In words: when the population is much larger than the sample, removing a few objects hardly changes the proportions, so sampling without replacement behaves like sampling with replacement. This is why a poll of 1000 people from millions is analysed with the binomial distribution.</p>

<example id="ex-4.2-chips" level="easy" title="defective chips" check="1 - (90*89*88*87*86)/(100*99*98*97*96)" origin="Adapted from Siegrist, The Hypergeometric Distribution, Examples and Applications (#exe1)" origin-url="https://www.randomservices.org/random/urn/Hypergeometric.html#exe1">
<p>A batch of 100 chips contains 10 defective chips. Five chips are chosen at random without replacement. Let $Y$ be the number of defective chips chosen. Find $E(Y)$, $\Var(Y)$ and the probability that at least one chosen chip is defective.</p>
<p><strong>Solution.</strong> $Y$ is hypergeometric with $N = 100$, $K = 10$, $n = 5$, so $p = 0.1$ and
$$E(Y) = 5(0.1) = 0.5, \qquad \Var(Y) = 5(0.1)(0.9)\cdot\frac{95}{99} \approx 0.432.$$
No defective chip means all five come from the 90 good ones: $P(Y = 0) = \binom{90}{5}\big/\binom{100}{5}$. Cancelling the factorials,
$$P(Y \ge 1) = 1 - \frac{90 \cdot 89 \cdot 88 \cdot 87 \cdot 86}{100 \cdot 99 \cdot 98 \cdot 97 \cdot 96} \approx 1 - 0.584 = 0.416.$$</p>
</example>

<example id="ex-4.2-fish" level="gate" title="tagged fish, exactly and approximately" check="196/111" origin="Adapted from Siegrist, The Hypergeometric Distribution, Examples and Applications (#exe3)" origin-url="https://www.randomservices.org/random/urn/Hypergeometric.html#exe3">
<p>A pond contains 1000 fish, of which 100 are tagged. Twenty fish are caught. Let $Y$ be the number of tagged fish caught. Find $\Var(Y)$ exactly, then find $P(Y \ge 2)$ exactly and by the binomial approximation.</p>
<p><strong>Solution.</strong> $Y$ is hypergeometric with $N = 1000$, $K = 100$, $n = 20$ and $p = 0.1$. By the theorem,
$$\Var(Y) = 20(0.1)(0.9)\cdot\frac{980}{999} = \frac{196}{111} \approx 1.766,$$
a little below the binomial value $1.8$.</p>
<p>For the probability, use the complement:
$$P(Y \ge 2) = 1 - \frac{\binom{900}{20}}{\binom{1000}{20}} - \frac{\binom{100}{1}\binom{900}{19}}{\binom{1000}{20}} \approx 1 - 0.1190 - 0.2702 = 0.6108.$$
The population is 50 times the sample, so the binomial limit should be close. With $\text{Bin}(20, 0.1)$:
$$1 - (0.9)^{20} - 20(0.1)(0.9)^{19} \approx 1 - 0.1216 - 0.2702 = 0.6083.$$
The approximation is off by $0.0025$.</p>
</example>

<h2>The discrete uniform distribution: all values equally likely</h2>

<p>A fair die, a random digit, a card drawn from a well-shuffled deck: when symmetry says no value is favoured, each of the finitely many values gets the same probability.</p>

<defn id="def-dunif" title="discrete uniform distribution">
<p>Let $S$ be a finite set with $\#S$ elements. A random variable $X$ is <strong>uniformly distributed</strong> on $S$ if $P(X = x) = 1/\#S$ for every $x \in S$. Then $P(X \in A) = \#A / \#S$ for every $A \subseteq S$, and $E[g(X)] = \frac{1}{\#S}\sum_{x \in S} g(x)$ is the plain average of the values of $g$.</p>
<p>The most common case is $S = \{a, a + h, a + 2h, \dots, a + (n-1)h\}$: $n$ equally spaced points starting at $a$ with step $h > 0$. Then $X = a + hZ$, where $Z$ is uniform on $\{0, 1, \dots, n - 1\}$.</p>
</defn>

<thm id="thm-dunif" title="the discrete uniform distribution">
<ol>
<li>If $Z$ is uniform on $\{0, 1, \dots, n-1\}$, then $E(Z) = \dfrac{n-1}{2}$, $\Var(Z) = \dfrac{n^2 - 1}{12}$ and $G_Z(s) = \dfrac{1}{n}\cdot\dfrac{1 - s^n}{1 - s}$ for $s \ne 1$.</li>
<li>If $X = a + hZ$ is uniform on $n$ equally spaced points with step $h$, then $E(X) = a + h\,\dfrac{n-1}{2}$, the midpoint of the first and last points, and $\Var(X) = h^2\,\dfrac{n^2 - 1}{12}$. In particular, for $X$ uniform on $\{1, \dots, n\}$, $E(X) = \frac{n+1}{2}$ and $\Var(X) = \frac{n^2-1}{12}$.</li>
<li>If $X$ is uniform on $S$ and $R \subseteq S$ is nonempty, then the conditional distribution of $X$ given $X \in R$ is uniform on $R$.</li>
</ol>
</thm>
<proof>
<p>(1) Use $\sum_{k=0}^{n-1} k = \frac{n(n-1)}{2}$ and $\sum_{k=0}^{n-1} k^2 = \frac{n(n-1)(2n-1)}{6}$. Then $E(Z) = \frac{n-1}{2}$ and $E(Z^2) = \frac{(n-1)(2n-1)}{6}$, so
$$\Var(Z) = \frac{(n-1)(2n-1)}{6} - \frac{(n-1)^2}{4} = \frac{(n-1)\big[2(2n-1) - 3(n-1)\big]}{12} = \frac{(n-1)(n+1)}{12}.$$
The PGF is the finite geometric sum $\frac1n(1 + s + \cdots + s^{n-1})$.</p>
<p>(2) $E(a + hZ) = a + hE(Z)$ and $\Var(a + hZ) = h^2\Var(Z)$ (<tref t="3.4"></tref>). For $\{1, \dots, n\}$ take $a = h = 1$.</p>
<p>(3) For $A \subseteq R$, $P(X \in A \mid X \in R) = \dfrac{\#A/\#S}{\#R/\#S} = \dfrac{\#A}{\#R}$.</p>
</proof>

<example id="ex-4.2-die" level="easy" title="one roll of a die" check="35/12" origin="Adapted from Grinstead and Snell, §6.2, Example 6.17 (pp. 257–258); Penn State STAT 414, Lesson 8, Examples 8.12 and 8.16" origin-url="https://math.dartmouth.edu/~prob/prob/prob.pdf">
<p>Let $X$ be the number shown by one roll of a fair die. Find $E(X)$ and $\Var(X)$, first from the definition and then from the theorem.</p>
<p><strong>Solution.</strong> From the definition, $E(X) = \frac16(1 + 2 + \cdots + 6) = \frac72$, and the squared deviations $(x - \frac72)^2$ are $\frac{25}{4}, \frac94, \frac14, \frac14, \frac94, \frac{25}{4}$, so
$$\Var(X) = \frac16 \cdot \frac{25 + 9 + 1 + 1 + 9 + 25}{4} = \frac{70}{24} = \frac{35}{12}.$$
From the theorem with $n = 6$: $E(X) = \frac{7}{2}$ and $\Var(X) = \frac{36 - 1}{12} = \frac{35}{12}$. The standard deviation is $\sqrt{35/12} \approx 1.708$.</p>
</example>

<p>Part (3) of the theorem is used constantly: conditioning a uniform variable on an event just throws away the excluded values and keeps the rest equally likely. For example, if $X$ is uniform on $\{1, \dots, 12\}$, then given that $X$ is a multiple of 3, $X$ is uniform on $\{3, 6, 9, 12\}$.</p>

<example id="ex-4.2-steps" level="easy" title="equally spaced values" check="132" origin="Standard calculation">
<p>$X$ is uniform on $\{3, 7, 11, \dots, 39\}$. Find $E(X)$, $\Var(X)$ and $E(X \mid X > 20)$.</p>
<p><strong>Solution.</strong> <em>Count the points first.</em> The step is $h = 4$, and from 3 to 39 there are $\frac{39 - 3}{4} = 9$ steps, so $n = 9 + 1 = 10$ points. Forgetting the $+1$ is the usual slip.</p>
<p><em>Mean and variance.</em> The mean is the midpoint, $\frac{3 + 39}{2} = 21$. The variance is $h^2\frac{n^2 - 1}{12} = 16\cdot\frac{99}{12} = 132$. The starting point 3 plays no part in it.</p>
<p><em>Conditioning.</em> The values above 20 are $23, 27, 31, 35, 39$. Given $X > 20$, $X$ is uniform on these five, so the conditional mean is their midpoint, $\frac{23 + 39}{2} = 31$.</p>
</example>

<h2>The Poisson distribution: counting rare events</h2>

<p>Return to the web server. Requests arrive at an average rate of $\lambda$ per minute. Split one minute into $n$ short intervals of length $1/n$, and suppose that (i) each interval holds at most one request, apart from a negligible chance, (ii) it holds one with probability $p = \lambda/n$, so that the expected count is $np = \lambda$, and (iii) different intervals are independent. Then the count in the minute is approximately $\text{Bin}(n, \lambda/n)$, and the approximation improves as the intervals shrink. Making the intervals shorter, $n \to \infty$, gives the following distribution (Grinstead and Snell, pp. 188–189; Penn State, Lesson 12).</p>

<defn id="def-pois" title="Poisson distribution">
<p>A random variable $X$ with values in $\{0, 1, 2, \dots\}$ has the <strong>Poisson distribution</strong> with parameter $\lambda > 0$, written $X \sim \text{Poisson}(\lambda)$, if
$$P(X = k) = e^{-\lambda}\frac{\lambda^k}{k!}, \qquad k = 0, 1, 2, \dots$$</p>
</defn>

<thm id="thm-pois" title="the Poisson distribution">
<p>Let $X \sim \text{Poisson}(\lambda)$.</p>
<ol>
<li>The probabilities add up to 1.</li>
<li>$E[X(X-1)\cdots(X-k+1)] = \lambda^k$ for $k = 1, 2, \dots$ In particular $E(X) = \lambda$ and $\Var(X) = \lambda$.</li>
<li>$G_X(s) = e^{\lambda(s - 1)}$ and $M_X(t) = e^{\lambda(e^t - 1)}$ for all real $s$, $t$.</li>
<li>(Mode.) $P(X = k) > P(X = k - 1)$ exactly when $k < \lambda$. So if $\lambda$ is not an integer the single mode is $\lfloor \lambda \rfloor$; if $\lambda$ is an integer, $\lambda - 1$ and $\lambda$ are both modes.</li>
</ol>
</thm>
<proof>
<p>(1) $\sum_{k \ge 0} e^{-\lambda}\lambda^k/k! = e^{-\lambda}e^{\lambda} = 1$, by the exponential series (<tref t="1.4"></tref>).</p>
<p>(2) The terms with $j < k$ vanish, and for $j \ge k$, $j(j-1)\cdots(j-k+1)/j! = 1/(j-k)!$. So
$$E[X(X-1)\cdots(X-k+1)] = e^{-\lambda}\sum_{j \ge k}\frac{\lambda^j}{(j-k)!} = e^{-\lambda}\lambda^k\sum_{i \ge 0}\frac{\lambda^i}{i!} = \lambda^k.$$
With $k = 1$, $E(X) = \lambda$. With $k = 2$, $E(X^2) = E[X(X-1)] + E(X) = \lambda^2 + \lambda$, so $\Var(X) = \lambda$.</p>
<p>(3) $E(s^X) = e^{-\lambda}\sum_k (\lambda s)^k/k! = e^{-\lambda}e^{\lambda s}$, and $M_X(t) = G_X(e^t)$.</p>
<p>(4) $\dfrac{P(X = k)}{P(X = k-1)} = \dfrac{\lambda}{k}$, which is greater than 1 exactly when $k < \lambda$ and equals 1 exactly when $k = \lambda$.</p>
</proof>

<p>Mean equal to variance is the signature of the Poisson distribution: a count of 100 has typical fluctuations of about $\sqrt{100} = 10$. The proof of (2) shows why factorial moments are the natural moments here: they come out in one line.</p>

<example id="ex-4.2-typos" level="easy" title="typos on a page" check="4*exp(-3)" origin="Adapted from Penn State STAT 414, Lesson 12, §12.2 Finding Poisson Probabilities, Example 12.2" origin-url="https://online.stat.psu.edu/stat414/Lesson12.html">
<p>The number of typos on a printed page is Poisson with mean 3. Find the probability that a page has at least one typo, and the probability that it has at most one.</p>
<p><strong>Solution.</strong> With $\lambda = 3$,
$$P(X \ge 1) = 1 - P(X = 0) = 1 - e^{-3} \approx 0.9502,$$
$$P(X \le 1) = e^{-3} + 3e^{-3} = 4e^{-3} \approx 0.1991.$$</p>
</example>

<example id="ex-4.2-factorial" level="gate" title="finding λ from a second moment" check="57" origin="Standard calculation">
<p>$X$ is a Poisson variable with $E(X^2) = 12$. Find $\lambda$, $P(X = 0)$ and $E(X^3)$.</p>
<p><strong>Solution.</strong> <em>Find $\lambda$.</em> By part (2), $E[X(X - 1)] = \lambda^2$, so $E(X^2) = \lambda^2 + \lambda$. Then $\lambda^2 + \lambda = 12$ gives $(\lambda - 3)(\lambda + 4) = 0$. Since $\lambda > 0$, $\lambda = 3$, and $P(X = 0) = e^{-3} \approx 0.050$.</p>
<p><em>Third moment.</em> Write $X^3$ in factorial products: $X(X-1)(X-2) = X^3 - 3X^2 + 2X$, so $X^3 = X(X-1)(X-2) + 3X^2 - 2X$. By part (2) again,
$$E(X^3) = \lambda^3 + 3E(X^2) - 2E(X) = 27 + 36 - 6 = 57.$$</p>
<p>The slip to avoid is $\lambda^2 = 12$. The square $\lambda^2$ is $E[X(X-1)]$, not $E(X^2)$.</p>
</example>

<example id="ex-4.2-rate" level="easy" title="the web server, and the length of the period" check="exp(-2)" origin="Standard calculation; the opening problem of this topic">
<p>Requests reach a server at an average rate of 2 per minute, following the Poisson model. Find the probability of (a) no requests in a minute; (b) no requests in 30 seconds; (c) exactly 3 requests in 2 minutes. (d) What is the most likely number in 2 minutes?</p>
<p><strong>Solution.</strong> <em>Find $\lambda$ for the period in question first</em>: rate times length.</p>
<ul>
<li>(a) One minute: $\lambda = 2$, so $P(X = 0) = e^{-2} \approx 0.135$.</li>
<li>(b) Half a minute: $\lambda = 2\cdot\frac12 = 1$, so $P(X = 0) = e^{-1} \approx 0.368$. It is not half of (a), nor twice (a).</li>
<li>(c) Two minutes: $\lambda = 4$, so $P(X = 3) = e^{-4}\frac{4^3}{3!} = \frac{32}{3}e^{-4} \approx 0.195$.</li>
<li>(d) $\lambda = 4$ is an integer, so 3 and 4 are both modes: $P(X = 4) = e^{-4}\frac{4^4}{4!} = \frac{32}{3}e^{-4}$, the same as $P(X = 3)$.</li>
</ul>
</example>

<h3>The Poisson limit of the binomial</h3>

<thm id="thm-pois-limit" title="binomial to Poisson">
<p>Let $p_n \in (0, 1)$ with $np_n \to \lambda \in (0, \infty)$ as $n \to \infty$. Then for each fixed $k \in \{0, 1, 2, \dots\}$,
$$\binom{n}{k} p_n^k (1 - p_n)^{n-k} \;\to\; e^{-\lambda}\frac{\lambda^k}{k!}.$$</p>
</thm>
<proof>
<p>Rewrite the binomial probability as
$$\frac{1}{k!}\,\big[np_n\big]\big[(n-1)p_n\big]\cdots\big[(n-k+1)p_n\big]\,\Big(1 - \frac{np_n}{n}\Big)^{n}\,(1 - p_n)^{-k}.$$
For each fixed $j < k$, $(n - j)p_n = np_n - jp_n \to \lambda$, because $p_n \to 0$. So the $k$ bracketed factors tend to $\lambda^k$, and $(1 - p_n)^{-k} \to 1$. Finally, $\big(1 - \frac{a_n}{n}\big)^n \to e^{-\lambda}$ whenever $a_n \to \lambda$ (take logarithms and use $\ln(1 - x) = -x + O(x^2)$ as $x \to 0$, by Taylor's theorem; see <tref t="1.6"></tref>). Multiplying the limits gives the result.</p>
</proof>

<p>So $\text{Bin}(n, p)$ with $n$ large and $p$ small is close to $\text{Poisson}(np)$. Penn State gives the rule of thumb $n \ge 20$, $p \le 0.05$, or $n \ge 100$, $p \le 0.10$. The approximation needs only the product $np$, which is why it works even when $n$ and $p$ cannot be measured separately (Grinstead and Snell, Example 5.5).</p>

<figure data-fig="pois-binom"><figcaption>$\text{Bin}(n, \lambda/n)$ (solid bars) against $\text{Poisson}(\lambda)$ (open blue circles). Increase $n$ with $\lambda$ fixed and watch the bars move onto the circles; the readout gives the largest gap between the two PMFs.</figcaption></figure>

<example id="ex-4.2-bulbs" level="easy" title="defective bulbs: exact and approximate" check="exp(-5)*(1 + 5 + 25/2 + 125/6)" origin="Adapted from Penn State STAT 414, Lesson 12, §12.4 Approximating the Binomial Distribution, Example 12.3" origin-url="https://online.stat.psu.edu/stat414/Lesson12.html">
<p>Five percent of a company's light bulbs are defective. A sample of 100 bulbs is taken. Approximate the probability that it contains at most three defective bulbs, and compare with the exact binomial value $0.2578$.</p>
<p><strong>Solution.</strong> The count is $\text{Bin}(100, 0.05)$, with $n$ large and $p$ small, so use $\text{Poisson}(\lambda)$ with $\lambda = np = 5$:
$$P(X \le 3) \approx e^{-5}\Big(1 + 5 + \frac{5^2}{2} + \frac{5^3}{6}\Big) = e^{-5} \times 39.33 \approx 0.2650.$$
The error is $0.0072$, small next to the probability itself.</p>
</example>

<h3>Sums and splitting</h3>

<thm id="thm-pois-sum" title="sums of Poisson variables and the conditional binomial">
<p>Let $X \sim \text{Poisson}(\lambda)$ and $Y \sim \text{Poisson}(\mu)$ be independent.</p>
<ol>
<li>$X + Y \sim \text{Poisson}(\lambda + \mu)$.</li>
<li>For each $n \ge 0$, the conditional distribution of $X$ given $X + Y = n$ is $\text{Bin}\big(n, \frac{\lambda}{\lambda + \mu}\big)$.</li>
</ol>
</thm>
<proof>
<p>(1) By independence, $G_{X+Y}(s) = G_X(s)G_Y(s) = e^{(\lambda + \mu)(s-1)}$ (<tref t="3.5"></tref>), the PGF of $\text{Poisson}(\lambda + \mu)$, and a PGF determines the distribution.</p>
<p>(2) For $0 \le k \le n$, using independence and (1),
$$P(X = k \mid X + Y = n) = \frac{P(X = k)\,P(Y = n - k)}{P(X + Y = n)} = \frac{e^{-\lambda}\frac{\lambda^k}{k!}\cdot e^{-\mu}\frac{\mu^{n-k}}{(n-k)!}}{e^{-(\lambda+\mu)}\frac{(\lambda+\mu)^n}{n!}} = \binom{n}{k}\Big(\frac{\lambda}{\lambda+\mu}\Big)^k\Big(\frac{\mu}{\lambda+\mu}\Big)^{n-k}.$$</p>
<p><em>A second proof of (1), without generating functions</em> (Jagannathan, Lecture 15, Example 15.2). The event $X + Y = n$ splits by the value of $X$ into the disjoint events $\{X = k, Y = n - k\}$, $k = 0, \dots, n$. By independence and the binomial theorem,
$$P(X + Y = n) = \sum_{k=0}^{n} e^{-\lambda}\frac{\lambda^k}{k!}\,e^{-\mu}\frac{\mu^{n-k}}{(n-k)!} = \frac{e^{-(\lambda+\mu)}}{n!}\sum_{k=0}^{n}\binom nk \lambda^k\mu^{n-k} = e^{-(\lambda+\mu)}\frac{(\lambda+\mu)^n}{n!}.$$
This sum over $k$ is the discrete <em>convolution</em> of the two PMFs; Chapter 5 uses the same idea for densities.</p>
</proof>

<p>With the model of requests arriving at rate $r$ per minute, the counts in non-overlapping time periods are independent, and the count in a period of length $t$ is $\text{Poisson}(rt)$ (Siegrist, The Poisson Distribution, #pdf1). Part (1) is consistent with this: the counts in two adjacent periods add up to the count in the combined period. Part (2) says that, given the total, each event independently falls in the first period with probability equal to its share of the total length.</p>

<example id="ex-4.2-lines" level="easy" title="two help lines" check="exp(-2.5)" origin="Standard calculation">
<p>Calls come to line 1 at 2 per hour and to line 2 at 3 per hour, independently, each following the Poisson model. (a) Find the probability that neither line gets a call in the next half hour. (b) Exactly 4 calls came in one hour. What is the probability that just one of them was on line 1?</p>
<p><strong>Solution.</strong> (a) In half an hour the two counts are $\text{Poisson}(1)$ and $\text{Poisson}(1.5)$, so by part (1) the total is $\text{Poisson}(2.5)$, and $P(\text{no calls}) = e^{-2.5} \approx 0.0821$. Multiplying $e^{-1}\cdot e^{-1.5}$ gives the same.</p>
<p>(b) By part (2), given 4 calls in all, the number on line 1 is $\text{Bin}\big(4, \frac{2}{2 + 3}\big) = \text{Bin}(4, 0.4)$. So the probability is $4(0.4)(0.6)^3 = 0.3456$.</p>
<p>Before the total is known the count on line 1 can be any number. Once it is known to be 4, each of the four calls is like a coin toss that says "line 1" with probability $0.4$.</p>
</example>

<example id="ex-4.2-server" level="gate" title="where did the requests fall?" check="1 - (0.4**10 + 10*0.6*0.4**9 + 45*0.6**2*0.4**8 + 120*0.6**3*0.4**7)" origin="Adapted from Siegrist, The Poisson Distribution, Examples and Exercises (#exe7)" origin-url="https://www.randomservices.org/random/poisson/Poisson.html#exe7">
<p>Requests to a web server follow the Poisson model. In a 5-minute period, 10 requests arrive. Find the probability that at least 4 of them arrived during the first 3 minutes. Note that the rate is not given.</p>
<p><strong>Solution.</strong> Let $X$ be the count in the first 3 minutes and $Y$ the count in the last 2. They are independent, $X \sim \text{Poisson}(3r)$ and $Y \sim \text{Poisson}(2r)$. By the theorem, given $X + Y = 10$, $X \sim \text{Bin}(10, p)$ with
$$p = \frac{3r}{3r + 2r} = \frac{3}{5} = 0.6.$$
The rate cancels, which is why it was not needed. So
$$P(X \ge 4 \mid X + Y = 10) = 1 - \sum_{k=0}^{3}\binom{10}{k}(0.6)^k(0.4)^{10-k} \approx 1 - 0.0548 = 0.9452.$$</p>
</example>

<p>The theorem combines two independent Poisson counts into one. The next result runs the other way: it splits one Poisson count into two.</p>

<thm id="thm-pois-split" title="splitting (thinning) a Poisson count">
<p>Let $N \sim \text{Poisson}(\lambda)$. Each of the $N$ events is, independently of the others and of $N$, of type 1 with probability $p$ and of type 0 with probability $q = 1 - p$, where $0 < p < 1$. Let $X$ be the number of type-1 events and $Y = N - X$ the number of type-0 events. Then $X \sim \text{Poisson}(\lambda p)$, $Y \sim \text{Poisson}(\lambda q)$, and $X$ and $Y$ are <em>independent</em>.</p>
</thm>
<proof>
<p>Given $N = n$, the count $X$ is $\text{Bin}(n, p)$, because the types are Bernoulli trials (<tref t="4.1"></tref>). For integers $j, k \ge 0$, the event $\{X = j, Y = k\}$ is the event $\{N = j + k, X = j\}$, so
$$P(X = j, Y = k) = e^{-\lambda}\frac{\lambda^{j+k}}{(j+k)!}\binom{j+k}{j}p^j q^k = e^{-\lambda p}\frac{(\lambda p)^j}{j!}\cdot e^{-\lambda q}\frac{(\lambda q)^k}{k!},$$
using $e^{-\lambda} = e^{-\lambda p}e^{-\lambda q}$. The joint PMF is a product of a $\text{Poisson}(\lambda p)$ PMF in $j$ and a $\text{Poisson}(\lambda q)$ PMF in $k$. Summing over $k$ gives the PMF of $X$ and summing over $j$ gives that of $Y$, and the product form is exactly independence.</p>
</proof>

<p>The independence is the surprising part. If $N$ were a fixed number $n$, then $X$ and $Y = n - X$ could hardly be more dependent. A Poisson total is random in just the right way to make the two counts unrelated. Read backwards, it agrees with part (2) of the previous theorem: given $X + Y = n$, the type-1 count is binomial with success probability $\frac{\lambda p}{\lambda p + \lambda q} = p$. The faulty counter of <tref t="3.5"></tref> is an example. If each particle is registered with probability $p$, the registered count is $\text{Poisson}(\lambda p)$ (the example there found this with generating functions). The theorem adds that the missed count is $\text{Poisson}(\lambda q)$ and independent of it. So if the counter shows $k$, the true number of emissions is $k$ plus an independent $\text{Poisson}(\lambda q)$ variable (Jagannathan, Lecture 11, Exercise 5(b)).</p>

<example id="ex-4.2-buyers" level="gate" title="buyers and browsers" check="9" origin="Standard calculation">
<p>The number $N$ of visitors to a shop in an hour is $\text{Poisson}(10)$, and each visitor buys something with probability $0.3$, independently. (a) Find the probability that nobody buys. (b) Find the probability of exactly 2 buyers and 7 non-buyers. (c) Two people bought something. What is the expected number of visitors?</p>
<p><strong>Solution.</strong> Let $X$ be the number of buyers and $Y$ the number of non-buyers. By the theorem $X \sim \text{Poisson}(3)$ and $Y \sim \text{Poisson}(7)$, and they are independent.</p>
<p>(a) $P(X = 0) = e^{-3} \approx 0.0498$.</p>
<p>(b) Multiply, by independence:
$$P(X = 2)\,P(Y = 7) = e^{-3}\frac{3^2}{2!}\cdot e^{-7}\frac{7^7}{7!} \approx 0.2240 \times 0.1490 = 0.0334.$$</p>
<p>(c) $N = X + Y$. Knowing $X = 2$ says nothing about $Y$, so the expected number is $2 + E(Y) = 2 + 7 = 9$.</p>
<p>Two tempting wrong answers to (c) are 10, which ignores the information, and $\frac{2}{0.3} \approx 6.7$, which treats the two buyers as exactly 30% of the visitors.</p>
</example>

<mistake title="equal mean and variance does not make a count Poisson">
<p>Every Poisson variable has $E(X) = \Var(X)$, but the converse is false. Let $X$ take the values 0 and 2 with probability $\tfrac12$ each. Then $E(X) = 1$ and $\Var(X) = E(X^2) - 1 = 2 - 1 = 1$, yet $P(X = 1) = 0$, while a Poisson(1) variable has $P(X = 1) = e^{-1} \approx 0.37$. Equal mean and variance is a reason to <em>consider</em> a Poisson model, not proof of one. The same caution applies to every result of the form "this family has property P": to identify a distribution, match its PMF, PGF or MGF, not one or two moments.</p>
</mistake>

<remark>
<p>A second common slip is to forget the length of the period. If calls arrive at 1 per minute, the count in a 2-minute interval is $\text{Poisson}(2)$, not $\text{Poisson}(1)$. GATE questions often state the rate per unit time and ask about a longer interval.</p>
</remark>

<p><strong>Practice from the Jagannathan notes.</strong> The Chapter 3 exercises page has Exercise <a href="#/exercises/3/jx-6-4">L6.4</a> (odd and prime counts under the Poisson measure), Exercise <a href="#/exercises/3/jx-11-5">L11.5</a> (the faulty Geiger counter, both parts) and Exercise <a href="#/exercises/3/jx-25-1">L25.1</a> (the MGF of a discrete uniform variable), each with a worked solution. For the Poisson law as a measure on the counting numbers, see the box at the end of <tref t="4.1"></tref>.</p>

<deeper title="why the hypergeometric draws are exchangeable">
<p>The proof of the hypergeometric variance used the fact that $(X_i, X_j)$ has the same distribution as $(X_1, X_2)$. Here is why. An ordered sample is a sequence of $n$ distinct objects, and all $N(N-1)\cdots(N-n+1)$ of them are equally likely. For $i \ne j$, any rearrangement of the positions that moves position 1 to position $i$ and position 2 to position $j$ is a one-to-one map of this set of sequences onto itself, so it preserves the uniform distribution, and it carries the event $\{X_1 = a, X_2 = b\}$ onto $\{X_i = a, X_j = b\}$. A sequence of random variables whose joint distribution is unchanged by every permutation of the indices is called <em>exchangeable</em>. Independent identically distributed sequences are exchangeable, but, as here, exchangeable variables need not be independent: $P(X_2 = 1 \mid X_1 = 1) = \frac{K-1}{N-1} \ne \frac{K}{N}$ when $0 < K < N$ (Siegrist, The Hypergeometric Distribution, #mom4).</p>
</deeper>
`
});
