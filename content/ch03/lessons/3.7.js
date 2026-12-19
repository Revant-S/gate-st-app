/* Lesson 3.7 — Markov, Chebyshev and Jensen inequalities. */
GST.addTopic({
  id: '3.7',
  prereqs: ['3.4', '3.5', '1.6'],
  sources: [
    { label: 'Siegrist, <em>Random Services</em>, Expected Value › Additional Properties: Markov\'s inequality (#mar), Jensen\'s inequality (#jen), examples (exponential, geometric, Pareto, arithmetic and geometric means)',
      url: 'https://www.randomservices.org/random/expect/Properties2.html#mar',
      note: 'CC BY 2.0. Adapted: Markov\'s inequality and its corollary, the supporting-line proof of Jensen\'s inequality, the exponential and Pareto examples, the AM–GM inequality.' },
    { label: 'Siegrist, <em>Random Services</em>, Expected Value › Variance: Chebyshev\'s inequality (#chb), the geometric and exponential exercises, the case of equality (#chb3)',
      url: 'https://www.randomservices.org/random/expect/Variance.html#chb',
      note: 'CC BY 2.0. Adapted: both forms of Chebyshev\'s inequality, the geometric example, the distribution for which equality holds.' },
    { label: 'Siegrist, <em>Random Services</em>, Generating Functions: Chernoff bounds (#mgf9)',
      url: 'https://www.randomservices.org/random/expect/Generating.html#mgf',
      note: 'CC BY 2.0. Second source for the Chernoff bound.' },
    { label: 'Grinstead and Snell, <em>Introduction to Probability</em>, §8.1 Theorem 8.1 (Chebyshev Inequality, discrete) and §8.2 Theorem 8.3 (continuous); §8.1 Exercises 1, 5, 9, 10',
      url: 'https://math.dartmouth.edu/~prob/prob/prob.pdf',
      note: 'GNU FDL. Second source for Chebyshev\'s inequality; source of several quiz questions.' },
    { label: 'MIT OpenCourseWare 6.436J (Fall 2018), Lecture 17, §1 Useful inequalities (Markov and Chebyshev inequalities with proofs)',
      url: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_lec17/',
      note: 'CC BY-NC-SA 4.0. Second source for Markov\'s and Chebyshev\'s inequalities.' },
    { label: 'Krishna Jagannathan, EE5110 Probability Foundations for Electrical Engineers (IIT Madras, July–November 2015; NPTEL course 108106083), lecture notes: Lecture 27 Concentration Inequalities (§27.1 Markov, §27.2 Chebyshev, §27.3 Chernoff bound)',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated: used as a reference and rewritten, not copied. Main source for the Chernoff bound and its optimisation over the parameter.' }
  ],
  body: String.raw`
<motivation>
<p>A machine fills bags of flour. The manufacturer knows only that the filled weight has mean 500 g and standard deviation 5 g; nothing is known about the shape of the distribution. What fraction of bags can be guaranteed to weigh between 490 g and 510 g?</p>
<p>Exact probabilities need the distribution. This topic gives <em>bounds</em> that need only a mean, or a mean and a variance. They are often crude, but they hold for every distribution, and that makes them the main tools for proving limit theorems in <tref t="6.4"></tref>.</p>
</motivation>

<h2>Markov's inequality</h2>

<p>If a non-negative variable has a small mean, it cannot often be large: if the average income in a town is Rs 20,000, at most half the people can earn Rs 40,000 or more, since otherwise those people alone would push the average above 20,000.</p>

<thm id="thm-markov" title="Markov's inequality">
<p>Let $X \ge 0$ with probability 1. Then for every $a > 0$,
$$P(X \ge a) \le \frac{E(X)}{a}.$$</p>
</thm>
<proof>
<p>Let $\1_{\{X \ge a\}}$ be the indicator of the event $\{X \ge a\}$. Then $a\,\1_{\{X \ge a\}} \le X$: if $X \ge a$ the left side is $a \le X$, and otherwise it is $0 \le X$. Taking expectations and using monotonicity and $E(\1_A) = P(A)$ (<tref t="3.4"></tref>) gives $a\,P(X \ge a) \le E(X)$.</p>
</proof>

<p>The proof uses only two properties of expectation that hold for the general definition of <tref t="3.4"></tref>: monotonicity and $E(\1_A) = P(A)$. So Markov's inequality, and everything derived from it below, holds for every non-negative random variable, whether discrete, continuous, mixed or singular. If $E(X) = \infty$ it says nothing, but it remains true.</p>

<p>Equality holds when $X$ takes only the values $0$ and $a$, since then $a\,\1_{\{X \ge a\}} = X$. So the bound cannot be improved without more information about $X$. Applying it to $|X|^k$, which is non-negative, gives for $k > 0$ and $a > 0$
$$P(|X| \ge a) = P\big(|X|^k \ge a^k\big) \le \frac{E\big(|X|^k\big)}{a^k}.$$</p>

<p>A useful consequence: if $Y \ge 0$ and $E(Y) = 0$, then $P(Y = 0) = 1$. Indeed $P(Y \ge \tfrac1n) \le n\,E(Y) = 0$ for every $n$, and the events $\{Y \ge \tfrac1n\}$ increase to $\{Y > 0\}$, so $P(Y > 0) = 0$ by continuity of probability (<tref t="3.1"></tref>). This is the argument behind the theorem on sets of probability zero in <tref t="3.4"></tref>.</p>

<example id="ex-3.7-markov" level="easy" title="how crude is Markov's bound?" check="exp(-3)" origin="Adapted from Siegrist, Additional Properties, Examples: The Exponential Distribution (compare both sides of Markov's inequality)" origin-url="https://www.randomservices.org/random/expect/Properties2.html#mar3">
<p>A bulb's lifetime $T$ has density $\tfrac12 e^{-t/2}$, $t > 0$, so $E(T) = 2$ years (<tref t="3.4"></tref>). Bound $P(T \ge 6)$ by Markov's inequality and compare with the exact value.</p>
<p><strong>Solution.</strong> <em>Bound.</em> $T \ge 0$, so $P(T \ge 6) \le \frac{E(T)}{6} = \frac{2}{6} = \frac13$.</p>
<p><em>Exact.</em> $P(T \ge 6) = \int_6^\infty \tfrac12 e^{-t/2}\,dt = e^{-3} \approx 0.0498$.</p>
<p>The bound is correct but nearly seven times too large. Markov uses only the mean, so it must also cover distributions far more spread out than this one.</p>
</example>

<example id="ex-3.7-power" level="gate" title="choosing the power" check="2/9" origin="Standard calculation">
<p>For the bulb of the previous example, $E(T^k) = 2^k\,k!$ (the moments of an exponential variable with rate $\frac12$, <tref t="3.5"></tref>). Bound $P(T \ge 6)$ using $k = 1, 2, 3, 4$. Which power is best?</p>
<p><strong>Solution.</strong> The bound is $\frac{E(T^k)}{6^k} = \frac{2^k\,k!}{6^k} = \frac{k!}{3^k}$:
$$k = 1:\ \tfrac13 \approx 0.333, \qquad k = 2:\ \tfrac29 \approx 0.222,$$
$$k = 3:\ \tfrac{6}{27} = \tfrac29, \qquad k = 4:\ \tfrac{24}{81} \approx 0.296.$$
The best are $k = 2$ and $k = 3$, both $\frac29$; the exact value is $e^{-3} \approx 0.050$.</p>
<p>Each step from $k - 1$ to $k$ multiplies the bound by $\frac k3$, so it improves while $k < 3$ and gets worse after that. A higher moment uses more information about the tail, but the moments themselves grow quickly. So the best power is neither the smallest nor the largest.</p>
</example>

<h2>Chebyshev's inequality</h2>

<p>Markov's inequality applied to the squared distance from the mean brings in the variance.</p>

<thm id="thm-cheb" title="Chebyshev's inequality">
<p>Let $X$ have finite variance $\sigma^2$, with $\mu = E(X)$. Then for every $t > 0$,
$$P\big(|X - \mu| \ge t\big) \le \frac{\sigma^2}{t^2}.$$
Equivalently, if $\sigma > 0$, for every $k > 0$,
$$P\big(|X - \mu| \ge k\sigma\big) \le \frac{1}{k^2}, \qquad P\big(|X - \mu| < k\sigma\big) \ge 1 - \frac{1}{k^2}.$$</p>
</thm>
<proof>
<p>$(X - \mu)^2 \ge 0$, and $|X - \mu| \ge t$ exactly when $(X - \mu)^2 \ge t^2$. By Markov's inequality,
$$P\big(|X - \mu| \ge t\big) = P\big((X - \mu)^2 \ge t^2\big) \le \frac{E\big[(X - \mu)^2\big]}{t^2} = \frac{\sigma^2}{t^2}.$$
Put $t = k\sigma$ for the second form, and take complements for the third.</p>
</proof>

<p>The bound says nothing when $k \le 1$, since every probability is at most 1. For $k = 2$ and $k = 3$: at least $75\%$ of any distribution lies within 2 standard deviations of the mean, and at least $88.9\%$ within 3.</p>

<p>Equality is possible. Fix $t > 0$ and $0 < p \le \tfrac12$, and let $P(X = t) = P(X = -t) = p$, $P(X = 0) = 1 - 2p$. Then $\mu = 0$, $\sigma^2 = 2pt^2$, and $P(|X| \ge t) = 2p = \sigma^2/t^2$.</p>

<example id="ex-3.7-bags" level="easy" title="back to the flour bags" check="3/4" origin="Standard application of Chebyshev's inequality">
<p>Solve the opening problem.</p>
<p><strong>Solution.</strong> $\mu = 500$, $\sigma = 5$. The interval $490 < X < 510$ is $|X - 500| < 10 = 2\sigma$. By Chebyshev's inequality with $k = 2$,
$$P(490 < X < 510) = P(|X - 500| < 2\sigma) \ge 1 - \frac{1}{4} = \frac34.$$
At least 75% of bags are guaranteed to weigh strictly between 490 g and 510 g. No better guarantee is possible from the mean and standard deviation alone. If the weights were known to be normal (<tref t="4.5"></tref>), the fraction would be about 95%.</p>
</example>

<example id="ex-3.7-geom" level="gate" title="Chebyshev's bound against the truth" check="1/16" origin="From Siegrist, Variance, Examples: The Geometric Distribution (exercise with p = 3/4)" origin-url="https://www.randomservices.org/random/expect/Variance.html#chb">
<p>$N$ is the number of trials up to and including the first success, each trial succeeding with probability $p = \tfrac34$, so $P(N = n) = \tfrac34 \left(\tfrac14\right)^{n-1}$ for $n = 1, 2, \dots$ Find $P(|N - \mu| \ge 2\sigma)$ exactly, and the Chebyshev bound.</p>
<p><strong>Solution.</strong> <em>Mean and standard deviation</em> (from <tref t="3.5"></tref>): $\mu = \frac1p = \frac43$ and $\sigma^2 = \frac{1 - p}{p^2} = \frac{1/4}{9/16} = \frac49$, so $\sigma = \frac23$ and $2\sigma = \frac43$.</p>
<p><em>The event.</em> $|N - \tfrac43| \ge \tfrac43$ means $N \ge \tfrac83$ or $N \le 0$. Since $N \ge 1$ is an integer, this is $N \ge 3$: the first two trials both fail.
$$P(N \ge 3) = \left(\tfrac14\right)^2 = \frac{1}{16} = 0.0625.$$</p>
<p><em>Bound.</em> Chebyshev gives $P(|N - \mu| \ge 2\sigma) \le \frac14$, four times the true value.</p>
</example>

<example id="ex-3.7-sample" level="gate" title="how many tosses are enough?" check="1000" origin="Standard calculation">
<p>A fair coin is tossed $n$ times and $\hat p$ is the fraction of heads. How large must $n$ be for Chebyshev's inequality to guarantee $P\big(|\hat p - \tfrac12| \ge 0.05\big) \le 0.1$?</p>
<p><strong>Solution.</strong> <em>Mean and variance.</em> The number of heads $Y$ has PGF $G(s) = \big(\frac{1 + s}{2}\big)^n$ (<tref t="3.5"></tref>). Its derivatives give $E(Y) = G^{\prime}(1) = \frac n2$ and $\Var(Y) = G^{\prime\prime}(1) + \frac n2 - \frac{n^2}{4} = \frac{n(n-1)}{4} + \frac n2 - \frac{n^2}{4} = \frac n4$. So $\hat p = \frac Yn$ has mean $\frac12$ and variance $\frac{1}{n^2}\cdot\frac n4 = \frac{1}{4n}$. The factor $\frac1n$ is squared.</p>
<p><em>Chebyshev with $t = 0.05$.</em>
$$P\big(|\hat p - \tfrac12| \ge 0.05\big) \le \frac{1/(4n)}{0.05^2} = \frac{100}{n}.$$</p>
<p><em>Solve.</em> $\frac{100}{n} \le 0.1$ gives $n \ge 1000$.</p>
<p>This is a guarantee, not the smallest $n$ that works. Chebyshev's inequality is crude: the exact binomial probability is below $0.1$ for every $n \ge 281$.</p>
</example>

<figure data-fig="chebyshev-tail" data-caption="The true probability $P(|X - \mu| \ge k\sigma)$ for three distributions, computed from their CDFs, against Chebyshev's bound $\min(1, 1/k^2)$. The bound lies above every curve, as it must, but for these familiar distributions it is far from tight."></figure>

<h2>Chernoff bounds</h2>

<p>Markov's inequality gets stronger when applied to a function of $X$ that grows fast. Chebyshev used $(X - \mu)^2$; with a finite variance its bound falls like $1/t^2$. If the MGF is finite we can use $e^{sX}$, which grows faster than any power, and the bound falls exponentially.</p>

<thm id="thm-chernoff" title="Chernoff bound">
<p>Let $X$ be a random variable with MGF $M_X(s) = E(e^{sX})$ (<tref t="3.5"></tref>). Then for every real $a$ and every $s > 0$,
$$P(X \ge a) \le e^{-sa}\, M_X(s), \qquad\text{and so}\qquad P(X \ge a) \le \inf_{s > 0}\, e^{-sa}\, M_X(s).$$</p>
</thm>
<proof>
<p>Fix $s > 0$. The function $x \mapsto e^{sx}$ is increasing, so $X \ge a$ exactly when $e^{sX} \ge e^{sa}$. The variable $e^{sX}$ is positive, so Markov's inequality gives
$$P(X \ge a) = P\big(e^{sX} \ge e^{sa}\big) \le \frac{E(e^{sX})}{e^{sa}} = e^{-sa} M_X(s).$$
If $M_X(s) = \infty$ the bound is true but useless. Since it holds for every $s > 0$, it holds for the infimum.</p>
</proof>

<p>The free parameter $s$ is the point of the theorem: each $s$ gives a valid bound, and we choose the best one, usually by setting the derivative of $-sa + \ln M_X(s)$ to zero. For a standard normal $Z$ and $a > 0$, $M_Z(s) = e^{s^2/2}$ (<tref t="3.5"></tref>), so $e^{-sa + s^2/2}$ is smallest at $s = a$, giving $P(Z \ge a) \le e^{-a^2/2}$. Chebyshev's bound for the same tail is $1/a^2$. A bound for the lower tail $P(X \le a)$ comes in the same way from $s < 0$. Chernoff bounds matter most for sums of independent variables, where the MGF is a product.</p>

<example id="ex-3.7-chernoff" level="gate" title="a sum of exponential times" check="exp(10*ln(2) - 10)" origin="Adapted from MIT 6.436J (Fall 2018), Homework 9, Exercise 5 (the Chernoff bound for a sum of exponential variables), with n = 10 and a = 2" origin-url="https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_hw9/">
<p>$X_1, \dots, X_{10}$ are independent, each exponential with rate 1, and $S = X_1 + \cdots + X_{10}$, so $E(S) = 10$ and $\Var(S) = 10$. Bound $P(S \ge 20)$ by Chebyshev's inequality and by the best Chernoff bound, and compare with the exact value $P(S \ge 20) \approx 0.0050$.</p>
<p><strong>Solution.</strong> <em>Chebyshev.</em> $S \ge 20$ implies $|S - 10| \ge 10$, so $P(S \ge 20) \le \dfrac{10}{10^2} = 0.1$.</p>
<p><em>The MGF.</em> Each $X_i$ has $M(s) = \dfrac{1}{1 - s}$ for $s < 1$. By the product rule for independent sums (<tref t="3.5"></tref>), $M_S(s) = (1 - s)^{-10}$ for $s < 1$.</p>
<p><em>Optimise.</em> For $0 < s < 1$ the bound is $e^{-20 s}(1 - s)^{-10}$. Its logarithm, $h(s) = -20 s - 10 \ln(1 - s)$, has derivative $h'(s) = -20 + \dfrac{10}{1 - s}$, which is zero at $1 - s = \tfrac12$, that is $s = \tfrac12$. The derivative is negative before $\tfrac12$ and positive after it, so this is the minimum. There
$$P(S \ge 20) \le e^{-10} \Big(\frac{1}{1/2}\Big)^{10} = \Big(\frac{2}{e}\Big)^{10} \approx 0.0465.$$</p>
<p><em>Compare.</em> Chebyshev gives 0.1 and Chernoff 0.0465, against the truth 0.0050. The difference grows with the number of terms: with 100 terms and $P(S \ge 200)$, Chebyshev gives $\frac{100}{100^2} = 0.01$, while the same calculation gives the Chernoff bound $(2/e)^{100} \approx 4.7 \times 10^{-14}$; the exact value is about $1.8 \times 10^{-15}$. In general the method gives $P(S_n \ge na) \le \big(a e^{1 - a}\big)^n$ for $a > 1$, which is the answer to the source exercise.</p>
</example>

<example id="ex-3.7-lower" level="gate" title="a lower tail: few heads in 20 tosses" check="(2**20)/(3**15)" origin="Standard calculation">
<p>$S$ is the number of heads in 20 independent tosses of a fair coin. Find the best Chernoff bound for $P(S \le 5)$.</p>
<p><strong>Solution.</strong> <em>Use a negative $s$.</em> For $s < 0$ the function $e^{sx}$ is decreasing, so $S \le 5$ exactly when $e^{sS} \ge e^{5s}$. Markov's inequality then gives
$$P(S \le 5) \le \frac{E(e^{sS})}{e^{5s}} = e^{-5s}M_S(s) \qquad\text{for every } s < 0.$$
The formula is the same as for an upper tail. Only the sign of $s$ has changed.</p>
<p><em>The MGF.</em> One toss has MGF $\frac{1 + e^s}{2}$, so $M_S(s) = \Big(\frac{1 + e^s}{2}\Big)^{20}$.</p>
<p><em>Optimise.</em> The logarithm of the bound is $h(s) = -5s + 20\ln\frac{1 + e^s}{2}$. Its derivative is $-5 + \frac{20e^s}{1 + e^s}$, which is increasing in $s$ and zero when $4e^s = 1 + e^s$, that is $e^s = \frac13$. So $s = -\ln 3$, which is negative as required, and it gives the minimum. Substituting $e^{-5s} = 3^5$ and $\frac{1 + e^s}{2} = \frac23$,
$$P(S \le 5) \le 3^5\Big(\frac23\Big)^{20} = \frac{2^{20}}{3^{15}} \approx 0.073.$$</p>
<p><em>Compare.</em> The exact probability is about $0.021$. For Chebyshev, $E(S) = 10$ and $\Var(S) = \frac{20}{4} = 5$. Since $S \le 5$ implies $|S - 10| \ge 5$, it gives $P(S \le 5) \le \frac{5}{25} = 0.2$.</p>
<p>The sign of the solution is a useful check: for a lower tail below the mean the best $s$ is negative, and for an upper tail above the mean it is positive.</p>
</example>

<h2>Jensen's inequality</h2>

<p>In <tref t="3.4"></tref> we saw that $E(X^2) \ne [E(X)]^2$ and $E(1/X) \ne 1/E(X)$ in general. Jensen's inequality says which way the difference goes for a large class of functions.</p>

<defn id="def-convex" title="convex and concave functions">
<p>A function $g$ on an interval $I$ is <strong>convex</strong> if for all $x, y \in I$ and $0 \le \lambda \le 1$,
$$g\big(\lambda x + (1 - \lambda) y\big) \le \lambda\, g(x) + (1 - \lambda)\, g(y):$$
every chord of the graph lies on or above the graph. It is <strong>concave</strong> if $-g$ is convex.</p>
</defn>

<p>For twice-differentiable functions there is a simple test (<tref t="1.6"></tref>): if $g'' \ge 0$ on an open interval $I$, then $g$ is convex there, and every tangent line lies below the graph. Indeed, for $x, t \in I$, Taylor's theorem with the Lagrange remainder gives a point $c$ between $t$ and $x$ with
$$g(x) = g(t) + g'(t)(x - t) + \tfrac12 g''(c)(x - t)^2 \ge g(t) + g'(t)(x - t).$$
Examples: $x^2$, $e^x$, $|x|$ on $\R$ (the last is not differentiable at 0, but its chords lie above its graph); $1/x$ and $-\ln x$ on $(0, \infty)$. Concave: $\ln x$ and $\sqrt{x}$ on $(0, \infty)$.</p>

<thm id="thm-jensen" title="Jensen's inequality">
<p>Let $I$ be an open interval, $g$ twice differentiable on $I$ with $g'' \ge 0$, and $X$ a random variable with $P(X \in I) = 1$, $E|X| < \infty$ and $E|g(X)| < \infty$. Then
$$E\big[g(X)\big] \ge g\big(E(X)\big).$$
If $g'' > 0$ on $I$, equality holds only if $P(X = E(X)) = 1$. For concave $g$ ($g'' \le 0$) the inequality is reversed.</p>
</thm>
<proof>
<p><em>$E(X)$ lies in $I$.</em> Say $I = (a, b)$ with $a$ finite (if $a = -\infty$ there is nothing to check on that side). Then $X - a > 0$ with probability 1, so $E(X) - a \ge 0$. If $E(X - a)$ were 0, the consequence of Markov's inequality above would give $P(X - a = 0) = 1$, which is impossible. So $E(X) > a$; similarly $E(X) < b$.</p>
<p><em>Tangent line.</em> Let $t = E(X) \in I$. By the tangent-line inequality, $g(X) \ge g(t) + g'(t)(X - t)$ with probability 1. Take expectations, using linearity and $E(X - t) = 0$:
$$E\big[g(X)\big] \ge g(t) + g'(t) \cdot 0 = g\big(E(X)\big).$$</p>
<p><em>Equality.</em> Let $Y = g(X) - g(t) - g'(t)(X - t) \ge 0$. If $E[g(X)] = g(t)$ then $E(Y) = 0$, so $Y = 0$ with probability 1. By Taylor's theorem $Y = \tfrac12 g''(c)(X - t)^2$ with $g''(c) > 0$, so $X = t$ with probability 1.</p>
<p><em>Concave case.</em> Apply the result to $-g$.</p>
</proof>

<p>Some consequences, each for any $X$ for which the expectations are finite:</p>
<ul>
<li>$g(x) = x^2$: $E(X^2) \ge [E(X)]^2$, which is $\Var(X) \ge 0$ again.</li>
<li>$g(x) = e^{x}$: $E(e^{X}) \ge e^{E(X)}$; so $M_X(t) \ge e^{t\,E(X)}$ for every $t$ (<tref t="3.5"></tref>).</li>
<li>$g(x) = 1/x$ on $(0, \infty)$: if $X > 0$, $E(1/X) \ge 1/E(X)$.</li>
<li>$g(x) = \ln x$ (concave): if $X > 0$, $E(\ln X) \le \ln E(X)$. Taking $X$ uniform on positive numbers $x_1, \dots, x_n$ and exponentiating gives the <strong>arithmetic–geometric mean inequality</strong> $(x_1 x_2 \cdots x_n)^{1/n} \le \frac{1}{n}(x_1 + \cdots + x_n)$.</li>
</ul>

<example id="ex-3.7-which" level="easy" title="which way does it go? four functions" check="5/8" origin="Standard calculation">
<p>$X$ is 1 or 4 with probability $\frac12$ each, so $E(X) = 2.5$. For $g(x) = x^2$, $\frac1x$, $\sqrt x$ and $\ln x$, predict the direction of Jensen's inequality from $g''$, then check it.</p>
<p><strong>Solution.</strong></p>
<div class="table-wrap"><table>
<thead><tr><th scope="col">$g(x)$</th><th scope="col">$g''(x)$ on $(0, \infty)$</th><th scope="col">shape</th><th scope="col">$E[g(X)]$</th><th scope="col">$g(E X)$</th></tr></thead>
<tbody>
<tr><td>$x^2$</td><td>$2 > 0$</td><td>convex</td><td>$\frac{1 + 16}{2} = 8.5$</td><td>$6.25$</td></tr>
<tr><td>$\frac1x$</td><td>$\frac{2}{x^3} > 0$</td><td>convex</td><td>$\frac{1 + 1/4}{2} = \frac58 = 0.625$</td><td>$0.4$</td></tr>
<tr><td>$\sqrt x$</td><td>$-\frac14x^{-3/2} < 0$</td><td>concave</td><td>$\frac{1 + 2}{2} = 1.5$</td><td>$\sqrt{2.5} \approx 1.581$</td></tr>
<tr><td>$\ln x$</td><td>$-\frac{1}{x^2} < 0$</td><td>concave</td><td>$\frac{0 + \ln 4}{2} = \ln 2 \approx 0.693$</td><td>$\ln 2.5 \approx 0.916$</td></tr>
</tbody></table></div>
<p>For the two convex functions the average of $g$ is the larger, for the two concave ones the smaller. In a picture: $E[g(X)]$ is the height at $x = 2.5$ of the chord joining $(1, g(1))$ and $(4, g(4))$, and $g(E X)$ is the height of the curve there.</p>
</example>

<example id="ex-3.7-pareto" level="gate" title="Jensen's inequality for a heavy tail" check="3/4" origin="Adapted from Siegrist, Additional Properties, Examples: The Pareto Distribution" origin-url="https://www.randomservices.org/random/expect/Properties2.html#jen">
<p>$X$ has density $f(x) = 3x^{-4}$ for $x \ge 1$. Compute $E(X)$, $E(1/X)$ and $1/E(X)$, and check Jensen's inequality.</p>
<p><strong>Solution.</strong> <em>Mean.</em> $E(X) = \int_1^\infty x \cdot 3x^{-4}\,dx = 3\int_1^\infty x^{-3}\,dx = 3 \cdot \frac12 = \frac32$, so $1/E(X) = \frac23$.</p>
<p><em>Mean of $1/X$.</em> By the rule for $E[g(X)]$, $E(1/X) = \int_1^\infty x^{-1} \cdot 3x^{-4}\,dx = 3\int_1^\infty x^{-5}\,dx = \frac34$.</p>
<p><em>Check.</em> $g(x) = 1/x$ has $g''(x) = 2/x^3 > 0$ on $(0, \infty)$, so Jensen predicts $E(1/X) \ge 1/E(X)$: indeed $\frac34 > \frac23$. The inequality is strict because $X$ is not constant.</p>
</example>

<mistake title="Jensen's inequality the wrong way round">
<p>The direction depends on the shape of $g$. "$E(\sqrt{X}) \ge \sqrt{E(X)}$" is false: $\sqrt{x}$ is concave, so the inequality goes the other way. For $X$ equal to 0 or 4 with probability $\tfrac12$ each, $E(\sqrt X) = \tfrac12(0 + 2) = 1$ while $\sqrt{E(X)} = \sqrt2 \approx 1.414$. A quick test: try a two-point distribution, or recall the case $g(x) = x^2$, where the answer $E(X^2) \ge [E(X)]^2$ is known.</p>
</mistake>

<deeper title="general convex functions">
<p>Jensen's inequality holds for every convex $g$ on an open interval, differentiable or not. The reason is that a convex function has at least one <em>supporting line</em> at each point $t$: a line $y = \alpha + \beta x$ with $\alpha + \beta t = g(t)$ and $\alpha + \beta x \le g(x)$ for all $x$ in the interval. Using this line in place of the tangent line, the proof is the same.</p>
</deeper>
`
});
