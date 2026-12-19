/* Lesson 4.3 — Continuous uniform, exponential, double exponential (Laplace) and Weibull distributions. */
GST.addTopic({
  id: '4.3',
  prereqs: ['4.1', '4.2', '3.4', '3.5', '3.6'],
  sources: [
    { label: 'Siegrist, <em>Random Services</em>, Special Distributions › The Uniform Distribution on an Interval: standard uniform moments and MGF (#mom, #mea, #mgf), location–scale family (#dfn, #pdf2), the general mean, variance and MGF',
      url: 'https://www.randomservices.org/random/special/UniformContinuous.html',
      note: 'CC BY 2.0. Adapted: the definition, moments and MGF of the uniform distribution on an interval.' },
    { label: 'Siegrist, <em>Random Services</em>, The Poisson Process › The Exponential Distribution: memoryless property (#mem) and its converse (#dst1), density (#dst2), quantiles (#dst5), constant failure rate (#frt1), moments and MGF (#mom1, #mom2, #mom3), scaling (#sca1), relation to the geometric (#geo1), minimums and orderings (#ord1, #ord3, #ord7, #ord8), exercises (#exe5, #exe7)',
      url: 'https://www.randomservices.org/random/poisson/Exponential.html',
      note: 'CC BY 2.0. Adapted: the exponential distribution and its properties, the fuse example.' },
    { label: 'Siegrist, <em>Random Services</em>, Special Distributions › The Laplace Distribution: PDF and CDF (#pdf, #cdf, #pdf2, #cdf2), quantiles (#qnt, #qnt2), MGF and moments (#mgf, #mom, #mea), location–scale family (#dfn)',
      url: 'https://www.randomservices.org/random/special/Laplace.html',
      note: 'CC BY 2.0. Adapted: the Laplace distribution, its moments and quartiles.' },
    { label: 'Siegrist, <em>Random Services</em>, Special Distributions › The Weibull Distribution: CDF, PDF, quantiles (#cdf, #pdf, #qnt), failure rate (#frt), moments (#mom, #mea), relation to the exponential (#exp), scale family (#dfn, #cdf2, #pdf2), Computational Exercises',
      url: 'https://www.randomservices.org/random/special/Weibull.html',
      note: 'CC BY 2.0. Adapted: the Weibull distribution, its moments and failure rate, the device-lifetime example.' },
    { label: 'Penn State STAT 414, Lesson 14 Continuous Random Variables, §14.6–14.7 Uniform Distributions (Def. 14.8, Def. 14.9, the mean, variance and MGF); Lesson 15, §15.1–15.3 Exponential Distributions (Def. 15.1, the MGF, mean and variance, Examples 15.2 and 15.3); Lesson 23, Example 23.1 (the double exponential as a difference of exponentials)',
      url: 'https://online.stat.psu.edu/stat414/Lesson15.html',
      note: 'CC BY-NC 4.0. Adapted: the bouncer example. Second source for the uniform and exponential distributions and for the Laplace density.' },
    { label: 'Grinstead and Snell, <em>Introduction to Probability</em>, §5.2 Important Densities: Continuous Uniform Density, Exponential and Gamma Densities (pp. 205–207); Example 2.16 (pp. 65–66); §6.3, Examples 6.20, 6.22, 6.25 and 6.26 (pp. 268–273)',
      url: 'https://math.dartmouth.edu/~prob/prob/prob.pdf',
      note: 'GNU FDL. Adapted: the meeting example. Second source for the uniform and exponential densities, the memoryless property and the exponential mean and variance.' },
    { label: 'MIT OpenCourseWare, 1.010 Uncertainty in Engineering (Fall 2008), Brief Notes #5, Functions of Random Variables and Vectors, Examples of Monotonic Transformations (p. 5)',
      url: 'https://ocw.mit.edu/courses/1-010-uncertainty-in-engineering-fall-2008/resources/notes_05/',
      note: 'CC BY-NC-SA 4.0. Second source for the Weibull distribution as a power of an exponential variable.' },
    { label: 'Krishna Jagannathan, EE5110 Probability Foundations for Electrical Engineers (IIT Madras; NPTEL course 108106083), lecture notes: Lecture 7, Theorem 7.1 and §7.4; Lecture 11 Random Variables: Types and CDF, Definitions 11.3, 11.4 and 11.6, Theorem 11.5, §11.2.2 examples 1–2 (uniform and exponential, the memoryless property), Exercises 6 and 8; Lecture 14, Examples 1 and 2 (the minimum and maximum of two independent uniform points; the minimum of independent exponentials); Lecture 16, Example 3; Lecture 21, Example 1; Lecture 22, Examples 4 and 5; Lecture 25, Example 25.2; Lecture 26, Example 1',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated; rewritten. Source for the box on Lebesgue measure and the characteristic function of the exponential; a further source for the uniform and exponential moments, MGF, memoryless property and minimums.' },
    { label: 'MIT OpenCourseWare 6.436J Fundamentals of Probability (Fall 2018), Lecture 2 notes, §3 Lebesgue measure on [0,1] and ℝ',
      url: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_lec02/',
      note: 'CC BY-NC-SA 4.0. Second source for Lebesgue measure as the uniform distribution.' }
  ],
  body: String.raw`
<motivation>
<p>Topic <tref t="4.2"></tref> counted events. This topic measures: where a random point falls in an interval, how long we wait for the next event, how far a measurement lands from its target, how long a machine part lasts. Each question leads to a density.</p>
<p>The four families here are linked. The exponential distribution is the continuous cousin of the geometric distribution and shares its lack of memory. Folding two exponential densities back to back gives the Laplace distribution. Raising an exponential variable to a power gives the Weibull distribution, which can describe parts that wear out, or parts that fail early, as well as parts that do neither. And every one of them can be simulated from a uniform variable.</p>
</motivation>

<h2>The uniform distribution on an interval</h2>

<p>"Choose a number at random between $a$ and $b$" means that intervals of equal length inside $[a, b]$ are equally likely to contain the number. That forces a constant density.</p>

<defn id="def-unif" title="uniform distribution on an interval">
<p>Let $a < b$. A random variable $X$ has the <strong>uniform distribution</strong> on $[a, b]$, written $X \sim U(a, b)$, if it has density
$$f(x) = \frac{1}{b - a} \quad \text{for } a \le x \le b, \qquad f(x) = 0 \text{ otherwise}.$$
Its CDF is $F(x) = \dfrac{x - a}{b - a}$ for $a \le x \le b$, with $F = 0$ to the left of $a$ and $F = 1$ to the right of $b$. The case $U(0, 1)$ is the <strong>standard uniform</strong> distribution. (Whether the endpoints are included makes no difference, since single points have probability 0.)</p>
</defn>

<thm id="thm-unif" title="the uniform distribution">
<p>Let $X \sim U(a, b)$.</p>
<ol>
<li>$P(X \in [c, d]) = \dfrac{d - c}{b - a}$ for $a \le c \le d \le b$, and more generally $E[h(X)] = \dfrac{1}{b - a}\displaystyle\int_a^b h(x)\,dx$ for integrable $h$.</li>
<li>$E(X) = \dfrac{a + b}{2}$ and $\Var(X) = \dfrac{(b - a)^2}{12}$.</li>
<li>$M_X(t) = \dfrac{e^{tb} - e^{ta}}{t(b - a)}$ for $t \ne 0$, and $M_X(0) = 1$.</li>
<li>If $c \in \mathbb{R}$ and $d > 0$, then $c + dX \sim U(c + da,\, c + db)$. In particular $X = a + (b - a)U$ with $U \sim U(0, 1)$.</li>
</ol>
</thm>
<proof>
<p>(1) is the change of variables formula for expectation (<tref t="3.4"></tref>) with the constant density. For (2), take $h(x) = x$ and $h(x) = x^2$:
$$E(X) = \frac{b^2 - a^2}{2(b - a)} = \frac{a + b}{2}, \qquad E(X^2) = \frac{b^3 - a^3}{3(b - a)} = \frac{a^2 + ab + b^2}{3},$$
so $\Var(X) = \dfrac{4(a^2 + ab + b^2) - 3(a + b)^2}{12} = \dfrac{(b - a)^2}{12}$. For (3), take $h(x) = e^{tx}$. For (4), $P(c + dX \le y) = F\big(\frac{y - c}{d}\big)$ is linear in $y$ between $c + da$ and $c + db$.</p>
</proof>

<example id="ex-4.3-unif" level="easy" title="lengths, and a condition" check="124/3" origin="Standard calculation">
<p>$X \sim U(2, 10)$. Find $E(X)$, $\Var(X)$, $E(X^2)$, $P(X > 7)$ and $P(X > 7 \mid X > 4)$.</p>
<p><strong>Solution.</strong> $b - a = 8$. So $E(X) = \frac{2 + 10}{2} = 6$, $\Var(X) = \frac{8^2}{12} = \frac{16}{3}$, and $E(X^2) = \Var(X) + [E(X)]^2 = \frac{16}{3} + 36 = \frac{124}{3}$.</p>
<p>Probabilities are ratios of lengths: $P(X > 7) = \frac{10 - 7}{8} = \frac38$. With the condition,
$$P(X > 7 \mid X > 4) = \frac{P(X > 7)}{P(X > 4)} = \frac{3/8}{6/8} = \frac12.$$
Given $X > 4$, $X$ is uniform on $(4, 10)$, and 7 is the middle of that interval.</p>
<p>If $X$ were a waiting time, then having waited until 4 the chance of waiting at least 3 more is $\frac12$. At the start, at time 0, the chance of waiting at least 3 was $P(X > 3) = \frac78$. A uniform wait remembers how long it has run; the exponential wait below does not.</p>
</example>

<p>The uniform distribution is the raw material of simulation. By the probability integral transform (<tref t="3.6"></tref>), if $U \sim U(0, 1)$ and $F$ is any CDF with quantile function $F^{-1}$, then $F^{-1}(U)$ has CDF $F$. Every distribution in this topic has an explicit quantile function, so each can be simulated from a single uniform number.</p>

<example id="ex-4.3-meet" level="gate" title="waiting for each other" check="1/3" origin="Adapted from Grinstead and Snell, Example 2.16 (pp. 65–66) and Example 6.22 (pp. 269–270); the same density 2(1 − z) appears in Jagannathan, EE5110 Lecture 14, Example 1, for the minimum of two uniform points" origin-url="https://math.dartmouth.edu/~prob/prob/prob.pdf">
<p>Two people agree to meet between 5:00 and 6:00. Each arrives at a time uniformly distributed over the hour, independently of the other. Let $Z$ be the time, in hours, that the first to arrive waits for the second. Find the CDF of $Z$ and $E(Z)$.</p>
<p><strong>Solution.</strong> Let $X, Y \sim U(0, 1)$ be the arrival times after 5:00, so $Z = |X - Y|$. Independence makes the pair $(X, Y)$ uniform on the unit square: the probability of a region is its area. For $0 \le z \le 1$, the event $Z > z$ is the union of the two corner triangles $\{y > x + z\}$ and $\{x > y + z\}$, each with legs $1 - z$. So
$$P(Z > z) = 2 \cdot \tfrac12 (1 - z)^2 = (1 - z)^2, \qquad F_Z(z) = 1 - (1 - z)^2,$$
and the density is $f_Z(z) = 2(1 - z)$ on $[0, 1]$. By the tail formula $E(Z) = \int_0^\infty P(Z > z)\,dz$ (<tref t="3.4"></tref>),
$$E(Z) = \int_0^1 (1 - z)^2\,dz = \frac13.$$
On average the first person waits 20 minutes, not 30: the waiting time is more often short than long.</p>
</example>

<beyond title="the uniform distribution is Lebesgue measure">
<p>Topic <tref t="3.1"></tref> built Lebesgue measure $\lambda$, the measure that gives every interval its length. The uniform distribution is nothing more than that measure, rescaled to total mass 1. If $X \sim U(a, b)$, then for every Borel set $B$,
$$P(X \in B) = \frac{\lambda(B \cap [a, b])}{b - a}.$$
For an interval $B = [c, d] \subseteq [a, b]$ this is the formula $\frac{d - c}{b - a}$ of the theorem above. The point is that the same rule gives a probability to every Borel set, however complicated, and several facts follow at once:</p>
<ul>
<li><em>Countable sets are never hit.</em> A single point has length 0, so a countable set, being a countable union of points, has measure 0. In particular $P(X \text{ is rational}) = 0$. Rational values are possible, but together they carry no probability.</li>
<li><em>Some uncountable sets are never hit either.</em> The Cantor set of <tref t="3.1"></tref> is uncountable and has length 0, so a uniform variable on $[0, 1]$ lands in it with probability 0.</li>
<li><em>The uniform law is continuous in the measure-theoretic sense</em> (<tref t="3.3"></tref>): every Borel set $N$ with $\lambda(N) = 0$ has $P(X \in N) = 0$. Its law is <strong>absolutely continuous</strong> with respect to $\lambda$. The density $f = \frac{1}{b-a}$ on $[a, b]$ is the function the Radon–Nikodym theorem promises, with $P(X \in B) = \int_B f\,d\lambda$.</li>
<li><em>A density is unique only up to a null set.</em> Changing $f$ at the two endpoints, or at every rational point, changes no integral $\int_B f\,d\lambda$, so it gives another density of the same law. This is the precise reason, promised in the definition above, that whether the endpoints are included makes no difference.</li>
<li><em>Not every set gets a probability.</em> By the impossibility theorem of <tref t="3.1"></tref>, no probability defined on <em>all</em> subsets of $[0, 1)$ can give every interval its length and be unchanged by sliding sets around the circle. So "a number chosen uniformly at random" assigns probabilities to Borel sets only. For the non-measurable set constructed there, $P(X \in A)$ is simply not defined.</li>
<li><em>One space carries every distribution.</em> The random variable $U(\omega) = \omega$ on the space $\big((0, 1), \mathcal B, \lambda\big)$ is standard uniform. By the probability integral transform, $F^{-1}(U)$ has CDF $F$ for every CDF $F$ (<tref t="3.6"></tref>). So every distribution in this chapter is the law of some random variable on this one probability space.</li>
</ul>
<p>Sources: Jagannathan, EE5110 Lecture 7, Theorem 7.1 and §7.4 (the Lebesgue or uniform measure; the rationals have measure 0); Lecture 11 (Types and CDF), Definitions 11.3–11.4, Theorem 11.5 and example 1 of §11.2.2 ("a scaled Lebesgue measure on a closed interval"; the density is unique up to a set of measure 0); Lecture 16, Example 3 and the remark after it (generating any continuous variable from a uniform one). Second source: MIT 6.436J, Lecture 2, §3, as cited in <tref t="3.1"></tref>.</p>
</beyond>

<h2>The exponential distribution: waiting without memory</h2>

<p>Events arrive at rate $\lambda$ per unit time, as in the Poisson model of <tref t="4.2"></tref>. Let $T$ be the time of the first event. "No event by time $t$" means "the count in $[0, t]$ is 0", and that count is $\text{Poisson}(\lambda t)$. So
$$P(T > t) = e^{-\lambda t}, \qquad t \ge 0.$$
This is the exponential distribution (Penn State, Lesson 15, §15.1).</p>

<defn id="def-exp" title="exponential distribution">
<p>A random variable $T$ has the <strong>exponential distribution</strong> with <strong>rate</strong> $\lambda > 0$, written $T \sim \text{Exp}(\lambda)$, if it has density
$$f(t) = \lambda e^{-\lambda t} \quad \text{for } t \ge 0, \qquad f(t) = 0 \text{ for } t < 0.$$
Equivalently, $F(t) = 1 - e^{-\lambda t}$ and $P(T > t) = e^{-\lambda t}$ for $t \ge 0$. Many books, Penn State's among them, use the <strong>mean</strong> $\theta = 1/\lambda$ instead, writing the density as $\frac{1}{\theta}e^{-t/\theta}$.</p>
</defn>

<thm id="thm-exp" title="the exponential distribution">
<p>Let $T \sim \text{Exp}(\lambda)$.</p>
<ol>
<li>$E(T^n) = \dfrac{n!}{\lambda^n}$ for $n = 0, 1, 2, \dots$ In particular $E(T) = \dfrac{1}{\lambda}$ and $\Var(T) = \dfrac{1}{\lambda^2}$.</li>
<li>$M_T(t) = \dfrac{\lambda}{\lambda - t}$ for $t < \lambda$; $M_T(t) = \infty$ for $t \ge \lambda$.</li>
<li>The quantile function is $F^{-1}(p) = -\dfrac{\ln(1 - p)}{\lambda}$; the median is $\dfrac{\ln 2}{\lambda}$.</li>
<li>If $c > 0$, then $cT \sim \text{Exp}(\lambda / c)$.</li>
</ol>
</thm>
<proof>
<p>(1) Integration by parts gives $E(T^n) = \int_0^\infty t^n \lambda e^{-\lambda t}\,dt = \frac{n}{\lambda}\int_0^\infty t^{n-1}\lambda e^{-\lambda t}\,dt = \frac{n}{\lambda}E(T^{n-1})$, since the boundary term $t^n e^{-\lambda t}$ vanishes at 0 and at $\infty$. With $E(T^0) = 1$, induction gives $n!/\lambda^n$. Then $\Var(T) = \frac{2}{\lambda^2} - \frac{1}{\lambda^2}$.</p>
<p>(2) $\int_0^\infty e^{tx}\lambda e^{-\lambda x}\,dx = \lambda\int_0^\infty e^{-(\lambda - t)x}\,dx$, which is $\frac{\lambda}{\lambda - t}$ when $\lambda - t > 0$ and diverges otherwise.</p>
<p>(3) Solve $1 - e^{-\lambda x} = p$ for $x$. (4) $P(cT > s) = P(T > s/c) = e^{-(\lambda/c)s}$.</p>
</proof>

<p><strong>The characteristic function.</strong> The MGF is infinite for $t \ge \lambda$, but the characteristic function exists for every real $t$ (<tref t="3.5"></tref>):
$$\varphi_T(t) = E\big(e^{itT}\big) = \int_0^\infty \lambda e^{-(\lambda - it)x}\,dx = \frac{\lambda}{\lambda - it}.$$
Jagannathan (Lecture 26, Example 1) obtains this "by pretending that $\lambda - it$ is a real number" and warns that the safe general method is contour integration. Here the shortcut is fully justified. For any complex constant $c$, the derivative of $e^{-cx}$ is $-c\,e^{-cx}$; apply the real rule to the real and imaginary parts, $e^{-\lambda x}\cos tx$ and $e^{-\lambda x}\sin tx$. So $-\frac{1}{c}e^{-cx}$ is an antiderivative, and with $c = \lambda - it$ its modulus $e^{-\lambda x}/|c|$ tends to 0 as $x \to \infty$. What fails for the Cauchy density in <tref t="4.5"></tref> is the existence of such an elementary antiderivative, not the rule itself.</p>

<thm id="thm-exp-memory" title="the memoryless property">
<p>Let $T \sim \text{Exp}(\lambda)$. For all $s, t \ge 0$,
$$P(T > s + t \mid T > s) = P(T > t).$$
Conversely, let $T \ge 0$ be a random variable with $P(T > t) > 0$ for every $t \ge 0$. If $T$ has the memoryless property, then $T$ has an exponential distribution.</p>
</thm>
<proof sketch>
<p><em>Exponential is memoryless.</em> $\dfrac{P(T > s + t)}{P(T > s)} = \dfrac{e^{-\lambda(s+t)}}{e^{-\lambda s}} = e^{-\lambda t}$.</p>
<p><em>Converse.</em> Write $G(t) = P(T > t)$. Memorylessness says $G(s + t) = G(s)G(t)$. By induction $G(m/n) = G(1/n)^m$ and $G(1) = G(1/n)^n$, so $G(q) = G(1)^q$ for every positive rational $q$. Here $0 < G(1) < 1$: it is positive by assumption, and if $G(1) = 1$ then $G(k) = 1$ for every integer $k$, so $T$ would exceed every number. Write $G(1) = e^{-\lambda}$ with $\lambda > 0$. A survival function is decreasing, so for real $t$ and rationals $q_1 \le t \le q_2$ we have $e^{-\lambda q_2} \le G(t) \le e^{-\lambda q_1}$; letting $q_1, q_2 \to t$ gives $G(t) = e^{-\lambda t}$. (Siegrist, The Exponential Distribution, #dst1, gives the full argument.)</p>
</proof>

<p>The geometric distribution of <tref t="4.1"></tref> is the only memoryless distribution on $\{1, 2, \dots\}$; the exponential is the only one on $[0, \infty)$. The two are close relatives: if $T \sim \text{Exp}(\lambda)$, then $\lceil T \rceil$ is geometric on $\{1, 2, \dots\}$ with $p = 1 - e^{-\lambda}$, because $P(\lceil T \rceil > n) = P(T > n) = (e^{-\lambda})^n$ (Siegrist, #geo1).</p>

<p>The memoryless property has a second form. The <strong>failure rate</strong> (or hazard rate) of a lifetime $T$ with density $f$ and CDF $F$ is
$$h(t) = \frac{f(t)}{1 - F(t)},$$
so that $h(t)\,\Delta t \approx P(t < T \le t + \Delta t \mid T > t)$: the chance that a unit that has survived to time $t$ fails in the next short interval. For $T \sim \text{Exp}(\lambda)$, $h(t) = \lambda e^{-\lambda t}/e^{-\lambda t} = \lambda$ is constant. Conversely, $h = -\frac{d}{dt}\ln[1 - F(t)]$, so a constant failure rate $\lambda$ forces $1 - F(t) = e^{-\lambda t}$ (Siegrist, #frt1). An exponential lifetime does not age.</p>

<thm id="thm-exp-min" title="minimums of independent exponentials">
<p>Let $T_1, \dots, T_n$ be independent with $T_i \sim \text{Exp}(\lambda_i)$, and let $\Lambda = \lambda_1 + \cdots + \lambda_n$.</p>
<ol>
<li>$\min\{T_1, \dots, T_n\} \sim \text{Exp}(\Lambda)$.</li>
<li>$P(T_i < T_j \text{ for all } j \ne i) = \dfrac{\lambda_i}{\Lambda}$. In particular $P(T_1 < T_2) = \dfrac{\lambda_1}{\lambda_1 + \lambda_2}$.</li>
<li>$P(T_1 < T_2 < \cdots < T_n) = \dfrac{\lambda_1}{\lambda_1 + \cdots + \lambda_n} \cdot \dfrac{\lambda_2}{\lambda_2 + \cdots + \lambda_n} \cdots \dfrac{\lambda_{n-1}}{\lambda_{n-1} + \lambda_n}$.</li>
</ol>
</thm>
<proof sketch>
<p>(1) The minimum exceeds $t$ exactly when every $T_i$ does, so by independence $P(\min > t) = \prod_i e^{-\lambda_i t} = e^{-\Lambda t}$.</p>
<p>(2) For two variables, condition on $T_1$: $P(T_1 < T_2) = \int_0^\infty \lambda_1 e^{-\lambda_1 s}\,e^{-\lambda_2 s}\,ds = \frac{\lambda_1}{\lambda_1 + \lambda_2}$. For $n$ variables, $T_i$ is smallest exactly when $T_i < \min_{j \ne i} T_j$; the minimum on the right is independent of $T_i$ and is $\text{Exp}(\Lambda - \lambda_i)$ by (1), so the two-variable case gives $\lambda_i/\Lambda$.</p>
<p>(3) Given that $T_1$ is smallest, the memoryless property restarts the remaining clocks with the same rates, and (2) applies again to $T_2, \dots, T_n$. (Siegrist, #ord8, proves this carefully; it uses the joint distributions of Chapter 5.)</p>
</proof>

<p>In words: independent exponential clocks race, the first one rings at the total rate, and each clock wins with probability proportional to its rate.</p>

<example id="ex-4.3-race" level="gate" title="two machines" check="3/5" origin="Standard calculation">
<p>Machines $A$ and $B$ run independently. Their lifetimes are exponential with means 10 hours and 15 hours. Find (a) the probability that $A$ fails first; (b) the distribution and mean of the time to the first failure; (c) the probability that both are still running after 6 hours; (d) the mean time until both have failed.</p>
<p><strong>Solution.</strong> <em>Change means into rates</em>, because the theorem adds rates: $\lambda_A = \frac1{10}$, $\lambda_B = \frac1{15}$, and $\lambda_A + \lambda_B = \frac{3 + 2}{30} = \frac16$.</p>
<ul>
<li>(a) $P(T_A < T_B) = \frac{1/10}{1/6} = \frac35$. The machine with the shorter mean life is the more likely to fail first.</li>
<li>(b) $\min(T_A, T_B) \sim \text{Exp}(\frac16)$, with mean 6 hours. This is shorter than either mean, since either machine can be the one that fails.</li>
<li>(c) $P(\min > 6) = e^{-6/6} = e^{-1} \approx 0.368$.</li>
<li>(d) The smaller and the larger of two numbers add up to both of them, so $\max(T_A, T_B) = T_A + T_B - \min(T_A, T_B)$. By linearity the mean is $10 + 15 - 6 = 19$ hours.</li>
</ul>
<p>The maximum is <em>not</em> exponential. Its CDF is the product $(1 - e^{-t/10})(1 - e^{-t/15})$.</p>
</example>

<example id="ex-4.3-order" level="gate" title="the order in which three machines fail" check="1/15" origin="Standard calculation">
<p>Machines 1, 2 and 3 have independent exponential lifetimes with rates 1, 2 and 3. Find the probability that they fail in the order 1, 2, 3, and the probability that machine 1 is the last to fail.</p>
<p><strong>Solution.</strong> Use part (3): at each stage, divide the rate of the machine that must fail next by the total rate of the machines still running.
$$P(T_1 < T_2 < T_3) = \frac{1}{1 + 2 + 3}\cdot\frac{2}{2 + 3} = \frac16\cdot\frac25 = \frac1{15}.$$
When only one machine is left its factor is 1.</p>
<p><em>Machine 1 last.</em> The first two failures are 2 then 3, or 3 then 2:
$$P(T_2 < T_3 < T_1) + P(T_3 < T_2 < T_1) = \frac26\cdot\frac34 + \frac36\cdot\frac23 = \frac14 + \frac13 = \frac7{12}.$$</p>
<p>With equal rates all six orders would have probability $\frac16$. Here machine 1 has the smallest rate, so it tends to last longest, and orders that start with it are unlikely.</p>
</example>

<example id="ex-4.3-bouncer" level="easy" title="waiting at the door" check="exp(-1.5)" origin="Adapted from Penn State STAT 414, Lesson 15, §15.3 Exponential Examples, Example 15.2" origin-url="https://online.stat.psu.edu/stat414/Lesson15.html">
<p>Students arrive at a restaurant according to a Poisson process at a mean rate of 30 per hour. What is the probability that the doorman waits more than 3 minutes for the next student?</p>
<p><strong>Solution.</strong> Work in minutes: the rate is $\lambda = \frac{30}{60} = \frac12$ per minute, so the waiting time $W$ is $\text{Exp}(\frac12)$, with mean $\theta = 2$ minutes. Then
$$P(W > 3) = e^{-3/2} \approx 0.2231.$$
By the memoryless property, the answer is the same whether the last student came in just now or 10 minutes ago.</p>
</example>

<example id="ex-4.3-fuse" level="gate" title="a fuse with a known tail" check="-10/ln(0.8)" origin="Adapted from Siegrist, The Exponential Distribution, Computational Exercises (#exe5)" origin-url="https://www.randomservices.org/random/poisson/Exponential.html#exe5">
<p>The lifetime $X$ of a fuse, in units of 100 hours, is exponentially distributed with $P(X > 10) = 0.8$. Find the rate, the mean and standard deviation, the median and the interquartile range.</p>
<p><strong>Solution.</strong> $e^{-10\lambda} = 0.8$ gives $\lambda = -\frac{\ln 0.8}{10} \approx 0.02231$. Then
$$E(X) = \frac{1}{\lambda} = -\frac{10}{\ln 0.8} \approx 44.81, \qquad \text{sd}(X) = \frac{1}{\lambda} \approx 44.81.$$
By the quantile formula, the quartiles are $\frac{\ln(4/3)}{\lambda} \approx 12.89$, $\frac{\ln 2}{\lambda} \approx 31.06$ (the median) and $\frac{\ln 4}{\lambda} \approx 62.13$, so the interquartile range is $\frac{\ln 3}{\lambda} \approx 49.23$. The median is well below the mean: the long right tail pulls the mean up.</p>
</example>

<mistake title="rate or mean?">
<p>"$X$ is exponential with parameter 2" can mean rate 2 (mean $\frac12$) or mean 2 (rate $\frac12$), and the answers differ: $P(X > 1)$ is $e^{-2} \approx 0.135$ in the first reading and $e^{-1/2} \approx 0.607$ in the second. Before computing, write the density down. A density $\lambda e^{-\lambda x}$ has mean $1/\lambda$ and variance $1/\lambda^2$; a density $\frac{1}{\theta}e^{-x/\theta}$ has mean $\theta$ and variance $\theta^2$. GATE questions usually give the density, or a moment from which the rate must be found.</p>
</mistake>

<h2>The double exponential (Laplace) distribution</h2>

<p>Put an exponential density and its mirror image back to back, each with half the mass. The result is symmetric like the normal distribution, but with a sharp peak at the centre and tails that decay like $e^{-|x|}$ rather than $e^{-x^2/2}$, so large deviations are much more likely.</p>

<defn id="def-laplace" title="Laplace (double exponential) distribution">
<p>Let $a \in \mathbb{R}$ and $b > 0$. A random variable $X$ has the <strong>Laplace</strong> or <strong>double exponential distribution</strong> with location $a$ and scale $b$ if it has density
$$f(x) = \frac{1}{2b}\exp\Big(-\frac{|x - a|}{b}\Big), \qquad x \in \mathbb{R}.$$
With $a = 0$, $b = 1$ this is the standard Laplace density $\frac12 e^{-|x|}$, and $X = a + bU$ with $U$ standard Laplace.</p>
</defn>

<thm id="thm-laplace" title="the Laplace distribution">
<p>Let $U$ have the standard Laplace distribution and $X = a + bU$.</p>
<ol>
<li>$F_U(u) = \frac12 e^{u}$ for $u \le 0$ and $F_U(u) = 1 - \frac12 e^{-u}$ for $u \ge 0$. The quartiles of $U$ are $-\ln 2$, $0$, $\ln 2$.</li>
<li>$E(U^n) = 0$ for odd $n$ and $E(U^n) = n!$ for even $n$. Hence $E(X) = a$ and $\Var(X) = 2b^2$.</li>
<li>$M_U(t) = \dfrac{1}{1 - t^2}$ for $|t| < 1$, and $M_X(t) = \dfrac{e^{at}}{1 - b^2t^2}$ for $|t| < 1/b$.</li>
<li>$|U| \sim \text{Exp}(1)$. If $T_1, T_2$ are independent $\text{Exp}(1)$, then $T_1 - T_2$ has the standard Laplace distribution.</li>
</ol>
</thm>
<proof>
<p>(1) Integrate $\frac12 e^{u}$ from $-\infty$; for $u \ge 0$ add $\int_0^u \frac12 e^{-s}\,ds$ to $\frac12$. Solving $F_U(u) = \frac14$ and $\frac34$ gives $\mp\ln 2$.</p>
<p>(2) The density is even, so odd moments vanish (they are finite because $|u|^n e^{-|u|}$ is integrable). For even $n$, $E(U^n) = 2\int_0^\infty u^n \frac12 e^{-u}\,du = n!$ by the exponential moments with $\lambda = 1$. So $\Var(U) = 2$, and $E(X) = a$, $\Var(X) = 2b^2$.</p>
<p>(3) Split the integral at 0: $\frac12\int_{-\infty}^0 e^{(1+t)u}\,du + \frac12\int_0^\infty e^{-(1-t)u}\,du = \frac{1}{2(1+t)} + \frac{1}{2(1-t)} = \frac{1}{1-t^2}$, finite exactly when $|t| < 1$. Then $M_X(t) = e^{at}M_U(bt)$.</p>
<p>(4) $P(|U| > s) = 2\int_s^\infty \frac12 e^{-u}\,du = e^{-s}$. For the difference, the MGFs multiply: $M_{T_1 - T_2}(t) = M_{T_1}(t)M_{T_2}(-t) = \frac{1}{1-t}\cdot\frac{1}{1+t} = \frac{1}{1-t^2}$ for $|t| < 1$, and an MGF finite near 0 determines the distribution (<tref t="3.5"></tref>). Penn State (Lesson 23, Example 23.1) derives the same density by a change of variables.</p>
</proof>

<example id="ex-4.3-laplace-tail" level="easy" title="tail, variance and distance from the centre" check="exp(-2)/2" origin="Standard calculation">
<p>$X$ has the Laplace density $\frac14e^{-|x - 1|/2}$. Find $E(X)$, $\Var(X)$, $P(X > 5)$ and $P(|X - 1| < 2)$.</p>
<p><strong>Solution.</strong> <em>Match the density first</em>: $\frac{1}{2b} = \frac14$ and $\frac{|x - a|}{b} = \frac{|x - 1|}{2}$, so $a = 1$ and $b = 2$.</p>
<p>Then $E(X) = 1$ and $\Var(X) = 2b^2 = 8$. The variance is neither $b^2 = 4$ nor $2b = 4$.</p>
<p>With $U = \frac{X - 1}{2}$ standard Laplace, $P(X > 5) = P(U > 2) = \frac12e^{-2} \approx 0.0677$. The factor $\frac12$ is there because only half the mass lies to the right of the centre.</p>
<p>For the distance from the centre both sides count, and $|U| \sim \text{Exp}(1)$ by part (4): $P(|X - 1| < 2) = P(|U| < 1) = 1 - e^{-1} \approx 0.632$.</p>
</example>

<example id="ex-4.3-laplace" level="easy" title="quartiles of a Laplace variable" check="2*ln(2)" origin="Adapted from Siegrist, The Laplace Distribution, quantile functions (#qnt, #qnt2)" origin-url="https://www.randomservices.org/random/special/Laplace.html#qnt2">
<p>Find the quartiles and the interquartile range of the Laplace distribution with location $a$ and scale $b$. Compare the interquartile range with the standard deviation.</p>
<p><strong>Solution.</strong> The quantile function of $X = a + bU$ is $a + b\,F_U^{-1}(p)$, so the quartiles are $a - b\ln 2$, $a$, $a + b\ln 2$, and the interquartile range is $2b\ln 2 \approx 1.386\,b$. The standard deviation is $\sqrt{2}\,b \approx 1.414\,b$. For $b = 1$ the interquartile range is $2\ln 2$.</p>
</example>

<h2>The Weibull distribution: lifetimes that age</h2>

<p>An exponential lifetime has a constant failure rate. Real parts often wear out, so their failure rate rises with age; others suffer "infant mortality", with a failure rate that falls. The Weibull family covers all three cases with one extra parameter. It uses the <strong>gamma function</strong> $\Gamma(s) = \int_0^\infty x^{s-1}e^{-x}\,dx$ for $s > 0$, which satisfies $\Gamma(n + 1) = n!$ for integers $n \ge 0$; topic <tref t="4.4"></tref> studies it in detail.</p>

<defn id="def-weibull" title="Weibull distribution">
<p>Let $k > 0$ (the <strong>shape</strong>) and $b > 0$ (the <strong>scale</strong>). A random variable $X \ge 0$ has the <strong>Weibull distribution</strong> with shape $k$ and scale $b$ if
$$F(t) = 1 - \exp\Big[-\Big(\frac{t}{b}\Big)^k\Big], \quad t \ge 0, \qquad\text{equivalently}\qquad f(t) = \frac{k}{b^k}\,t^{k-1}\exp\Big[-\Big(\frac{t}{b}\Big)^k\Big], \quad t > 0.$$
With $k = 1$ it is $\text{Exp}(1/b)$.</p>
</defn>

<thm id="thm-weibull" title="the Weibull distribution">
<p>Let $X$ be Weibull with shape $k$ and scale $b$.</p>
<ol>
<li>$(X/b)^k \sim \text{Exp}(1)$. Conversely, if $U \sim \text{Exp}(1)$, then $bU^{1/k}$ is Weibull with shape $k$ and scale $b$.</li>
<li>$E(X^n) = b^n\,\Gamma\big(1 + \frac{n}{k}\big)$ for $n \ge 0$. So $E(X) = b\,\Gamma\big(1 + \frac1k\big)$ and $\Var(X) = b^2\big[\Gamma\big(1 + \frac2k\big) - \Gamma\big(1 + \frac1k\big)^2\big]$.</li>
<li>The failure rate is $h(t) = \dfrac{k}{b^k}\,t^{k-1}$: decreasing if $k < 1$, constant if $k = 1$, increasing if $k > 1$.</li>
<li>The quantile function is $F^{-1}(p) = b\,[-\ln(1 - p)]^{1/k}$; the median is $b(\ln 2)^{1/k}$.</li>
</ol>
</thm>
<proof>
<p>(1) For $s \ge 0$, $P\big((X/b)^k > s\big) = P(X > bs^{1/k}) = e^{-s}$. Reversing the steps gives the converse.</p>
<p>(2) By (1), $X = bU^{1/k}$ with $U \sim \text{Exp}(1)$, so $E(X^n) = b^n\int_0^\infty u^{n/k}e^{-u}\,du = b^n\Gamma\big(1 + \frac nk\big)$.</p>
<p>(3) $h(t) = f(t)/[1 - F(t)]$, and the exponential factors cancel. The power $t^{k-1}$ decreases, stays constant or increases as $k - 1$ is negative, zero or positive.</p>
<p>(4) Solve $F(x) = p$.</p>
</proof>

<example id="ex-4.3-rootexp" level="easy" title="the square root of an exponential time" check="3*sqrt(pi)/2" origin="Standard calculation">
<p>$U \sim \text{Exp}(1)$ and $X = 3\sqrt U$. Name the distribution of $X$ and find $P(X > 3)$, the median, the mean and the failure rate.</p>
<p><strong>Solution.</strong> $X = bU^{1/k}$ with $b = 3$ and $\frac1k = \frac12$, so by part (1) $X$ is Weibull with shape $k = 2$ and scale $b = 3$. Directly: $P(X > t) = P(U > t^2/9) = e^{-t^2/9}$.</p>
<ul>
<li>$P(X > 3) = e^{-1} \approx 0.368$. For every Weibull variable, whatever its shape, the chance of exceeding the scale $b$ is $e^{-1}$.</li>
<li>The median solves $e^{-t^2/9} = \frac12$, so $t = 3\sqrt{\ln 2} \approx 2.498$.</li>
<li>$E(X) = 3\,\Gamma\big(1 + \frac12\big) = 3\cdot\frac12\Gamma\big(\frac12\big) = \frac{3\sqrt\pi}{2} \approx 2.659$, using $\Gamma(s + 1) = s\,\Gamma(s)$ and $\Gamma(\frac12) = \sqrt\pi$ from <tref t="4.4"></tref>.</li>
<li>$h(t) = \frac{2}{9}t$: the failure rate grows in proportion to age, so this part wears out.</li>
</ul>
<p>The scale 3 is not the mean. For a Weibull variable $E(X) = b\,\Gamma(1 + \frac1k)$ equals $b$ only when $k = 1$.</p>
</example>

<figure data-fig="weibull-shape"><figcaption>The Weibull density (solid) and failure rate (dashed) with scale $b = 1$. Move the shape $k$ through 1 and watch the failure rate change from falling to constant to rising.</figcaption></figure>

<example id="ex-4.3-device" level="gate" title="the life of a device" check="exp(-(1.5)**1.2)" origin="Adapted from Siegrist, The Weibull Distribution, Computational Exercises" origin-url="https://www.randomservices.org/random/special/Weibull.html">
<p>The lifetime $T$ of a device, in hours, is Weibull with shape $k = 1.2$ and scale $b = 1000$. Find the probability that it lasts at least 1500 hours, its mean and standard deviation, and its failure rate.</p>
<p><strong>Solution.</strong> $P(T > 1500) = \exp\big[-(1.5)^{1.2}\big] \approx e^{-1.6266} \approx 0.1966$. By the theorem,
$$E(T) = 1000\,\Gamma\Big(1 + \frac{1}{1.2}\Big) \approx 940.7,$$
$$\text{sd}(T) = 1000\sqrt{\Gamma\Big(1 + \frac{2}{1.2}\Big) - \Gamma\Big(1 + \frac{1}{1.2}\Big)^2} \approx 787.2,$$
where the gamma values ($\Gamma(1.8333) \approx 0.9407$, $\Gamma(2.6667) \approx 1.5046$) come from a table or software. The failure rate is
$$h(t) = \frac{1.2}{1000^{1.2}}\,t^{0.2} \approx 0.000301\,t^{0.2},$$
which rises slowly: the device ages, though gently, since $k$ is only a little above 1.</p>
</example>

<p><strong>Practice from the Jagannathan notes.</strong> The Chapter 3 exercises page has Exercises <a href="#/exercises/3/jx-11-6">L11.6</a> (waiting for a bus), <a href="#/exercises/3/jx-11-8">L11.8</a> (a continuous memoryless variable must be exponential), <a href="#/exercises/3/jx-14-1">L14.1</a> and <a href="#/exercises/3/jx-14-2">L14.2</a> (minimums of exponentials), <a href="#/exercises/3/jx-21-2">L21.2</a> (the integer part of an exponential) and <a href="#/exercises/3/jx-25-1">L25.1</a> (the MGF of a uniform variable), each with a worked solution.</p>

<deeper title="the exponential distribution as a limit of geometric ones">
<p>Divide time into slots of length $1/n$ and let a success happen in each slot with probability $p_n$, independently, where $np_n \to \lambda$. If $U_n$ is the slot of the first success, then $U_n/n$ is the time of the first success, and
$$P(U_n/n > t) = (1 - p_n)^{\lfloor nt \rfloor} \to e^{-\lambda t}.$$
So the geometric waiting time, measured in real time, converges to the exponential, just as the binomial count converges to the Poisson in <tref t="4.2"></tref> (Siegrist, The Exponential Distribution, #geo7). The limit $(1 - p_n)^{\lfloor nt\rfloor} \to e^{-\lambda t}$ is proved like the one in the binomial-to-Poisson theorem.</p>
</deeper>
`
});
