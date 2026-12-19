/* Lesson 3.6 — Quantiles and functions of a random variable. */
GST.addTopic({
  id: '3.6',
  prereqs: ['3.3', '3.4', '1.5', '1.7'],
  sources: [
    { label: 'Siegrist, <em>Random Services</em>, Distributions › Distribution and Quantile Functions: quantiles and the quantile function (#qnt), the key property (#qnt1), special quantiles, examples',
      url: 'https://www.randomservices.org/random/dist/CDF.html#qnt',
      note: 'CC BY 2.0. Adapted: the definitions of quantile and quantile function, their properties and proofs, the discrete and exponential examples.' },
    { label: 'Siegrist, <em>Random Services</em>, Distributions › Transformations of Random Variables: discrete case (#dsc), distribution function method (#cnt1), change of variables formula (#cov1–#cov3), linear transformations (#lin1), simulations (#sim1), the Cauchy light-beam example',
      url: 'https://www.randomservices.org/random/dist/Transformations.html#cov',
      note: 'CC BY 2.0. Adapted: the change of variables theorem and its proof, the random quantile method, the light-beam example.' },
    { label: 'Penn State STAT 414, Lesson 14, §14.3 Finding Percentiles (Def. 14.3)',
      url: 'https://online.stat.psu.edu/stat414/Lesson14.html#finding-percentiles',
      note: 'CC BY-NC 4.0. Second source for percentiles of continuous distributions.' },
    { label: 'Penn State STAT 414, Lesson 22 Functions of One Random Variable (§22.1 Distribution Function Technique, §22.2 Change-of-Variable Technique, Def. 22.1, §22.3 Two-to-One Functions, §22.4 Simulating Observations)',
      url: 'https://online.stat.psu.edu/stat414/Lesson22.html',
      note: 'CC BY-NC 4.0. Second source for the change-of-variable formula and the two-to-one case; source of the example with f(x) = x²/3.' },
    { label: 'Grinstead and Snell, <em>Introduction to Probability</em>, §5.2 Important Densities: Functions of a Random Variable (Theorem 5.1, Corollary 5.1, the case Y = X²) and Simulation (Corollary 5.2)',
      url: 'https://math.dartmouth.edu/~prob/prob/prob.pdf',
      note: 'GNU FDL. Second source for the monotone case, the square of a variable and simulation by the inverse CDF.' },
    { label: 'MIT OpenCourseWare 6.436J (Fall 2018), Lecture 4, §2.2 From a CDF to a probability law (Theorem 4 and the quantile function)',
      url: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_lec04/',
      note: 'CC BY-NC-SA 4.0. Second source for constructing a variable with a given CDF from a uniform one; it uses the upper quantile function.' },
    { label: 'MIT OpenCourseWare 6.436J (Fall 2018), Lecture 4, §1.3 Technical digression: measurable functions (Definition 3, Theorems 1 and 2)',
      url: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_lec04/',
      note: 'CC BY-NC-SA 4.0. Second source for measurable functions and for functions of a random variable being random variables.' },
    { label: 'MIT OpenCourseWare 6.436J (Fall 2018), Lecture 12 Functions of Random Variables: §1 the two-step method, §1.3 Definition 1 (pushforward) and Proposition 1',
      url: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_lec12/',
      note: 'CC BY-NC-SA 4.0. Second source for the law of g(X) as a pushforward and the remark that g(X) need not be continuous when X is.' },
    { label: 'Krishna Jagannathan, EE5110 Probability Foundations for Electrical Engineers (IIT Madras, July–November 2015; NPTEL course 108106083), lecture notes: Lecture 14 Introduction to Transformation of Random Variables (opening section: when f(X) is a random variable); Lecture 16 General Transformations of Random Variables (§16.1); Lecture 11 Random Variables, Theorem 11.12; Lecture 21, Exercise 2',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated: used as a reference and rewritten, not copied. Main source for Borel functions of a random variable, the law of g(X), the construction of a variable with a given CDF on the unit interval, and the integer-part example.' }
  ],
  body: String.raw`
<motivation>
<p>A computer simulation of a lighting system needs bulb lifetimes. Each lifetime should have the exponential density $f(t) = \tfrac12 e^{-t/2}$, $t > 0$ (mean 2 years), but the computer only supplies numbers $U$ spread uniformly over $(0, 1)$. How do we turn $U$ into a lifetime? And what lifetime does half of all bulbs fail to reach?</p>
<p>Both questions are answered by inverting the CDF. The second asks for a <em>quantile</em>; the first asks for the distribution of a <em>function</em> of a random variable.</p>
</motivation>

<h2>Quantiles</h2>

<p>Throughout, $X$ is a random variable with CDF $F$ (<tref t="3.3"></tref>). A quantile of order $p$ should be a point $x$ with "probability $p$ to its left". When $F$ jumps over the level $p$, or stays flat at it, there is no single such point, and the definition allows for this.</p>

<defn id="def-quantile" title="quantile">
<p>Let $0 < p < 1$. A number $x$ is a <strong>quantile of order $p$</strong> of $X$ if
$$P(X < x) \le p \le P(X \le x), \quad\text{that is,}\quad F(x^-) \le p \le F(x).$$
A quantile of order $\tfrac12$ is a <strong>median</strong>; quantiles of order $\tfrac14$ and $\tfrac34$ are the <strong>first</strong> and <strong>third quartiles</strong>. The quantile of order $p$ is also called the $100p$-th <strong>percentile</strong>.</p>
</defn>

<p>If $F$ is continuous, $F(x^-) = F(x)$ and the condition becomes $F(x) = p$. If moreover $F$ is strictly increasing where $0 < F < 1$, there is exactly one quantile of each order: the solution of $F(x) = p$.</p>

<defn id="def-qfn" title="quantile function">
<p>The <strong>quantile function</strong> of $X$ is
$$\xi_p = F^{-1}(p) = \min\{x \in \R : F(x) \ge p\}, \qquad 0 < p < 1.$$</p>
</defn>

<p>The minimum exists. The set $\{x : F(x) \ge p\}$ is not empty, because $F(x) \to 1 > p$ as $x \to \infty$, and it is bounded below, because $F(x) \to 0 < p$ as $x \to -\infty$. Since $F$ is non-decreasing the set is an interval running to $+\infty$, and since $F$ is right-continuous it contains its left end. So it has the form $[a, \infty)$, and $\xi_p = a$. When $F$ is continuous and strictly increasing, $F^{-1}$ is the ordinary inverse function. This site always uses this <em>lower</em> quantile (see the <a href="#/page/notation">notation page</a>).</p>

<thm id="thm-qfn" title="properties of the quantile function">
<p>Let $0 < p < 1$ and $x \in \R$.</p>
<ol>
<li>$F^{-1}(p) \le x$ if and only if $p \le F(x)$.</li>
<li>$F^{-1}(p)$ is a quantile of order $p$, and it is the smallest one.</li>
<li>$F^{-1}$ is non-decreasing and continuous from the left on $(0, 1)$.</li>
<li>$F(F^{-1}(p)) \ge p$, with equality if $F$ is continuous.</li>
</ol>
</thm>
<proof>
<p>(1) If $p \le F(x)$ then $x$ belongs to the set $\{y : F(y) \ge p\} = [F^{-1}(p), \infty)$, so $F^{-1}(p) \le x$. Conversely, if $F^{-1}(p) \le x$ then $x$ lies in that set, so $F(x) \ge p$.</p>
<p>(2) Let $y = F^{-1}(p)$. Then $F(y) \ge p$. For every $x < y$, $F(x) < p$ by (1), so the left limit $F(y^-) \le p$; hence $y$ is a quantile of order $p$. If $x$ is any quantile of order $p$, then $F(x) \ge p$, so $y \le x$ by (1).</p>
<p>(3) If $p \le q$ then $\{x : F(x) \ge q\} \subseteq \{x : F(x) \ge p\}$, so $F^{-1}(p) \le F^{-1}(q)$. For left-continuity, let $p_n \uparrow p$ and $y_n = F^{-1}(p_n)$. The $y_n$ increase and are at most $F^{-1}(p)$, so they converge to some $y^* \le F^{-1}(p)$. For each $n$ and every $m \ge n$, $F(y^*) \ge F(y_m) \ge p_m$; letting $m \to \infty$ gives $F(y^*) \ge p$, so $F^{-1}(p) \le y^*$ by (1). Hence $y_n \to F^{-1}(p)$.</p>
<p>(4) $F(F^{-1}(p)) \ge p$ by the definition of the minimum. If $F$ is continuous, then with $y = F^{-1}(p)$ we have $F(y) = F(y^-) \le p$ by (2), so $F(y) = p$.</p>
</proof>

<example id="ex-3.6-die" level="easy" title="the medians of a die" check="3" origin="Standard calculation from the definition">
<p>Let $X$ be the score of a fair die. Find all medians of $X$, the value $\xi_{1/2}$, and the first quartile.</p>
<p><strong>Solution.</strong> $F(x) = \lfloor x \rfloor / 6$ for $0 \le x < 6$, with $F = 0$ below 1 and $F = 1$ from 6 on. In particular $F(3) = \tfrac12$.</p>
<p><em>Medians.</em> We need $F(x^-) \le \tfrac12 \le F(x)$.</p>
<ul>
<li>At $x = 3$: $F(3^-) = \tfrac26 \le \tfrac12 \le F(3) = \tfrac12$. Yes.</li>
<li>For $3 < x < 4$: $F(x^-) = F(x) = \tfrac12$. Yes.</li>
<li>At $x = 4$: $F(4^-) = \tfrac12 \le \tfrac12 \le F(4) = \tfrac46$. Yes.</li>
<li>For $x < 3$, $F(x) \le \tfrac26 < \tfrac12$; for $x > 4$, $F(x^-) \ge \tfrac46 > \tfrac12$. No.</li>
</ul>
<p>So every point of $[3, 4]$ is a median. The quantile function picks the smallest: $\xi_{1/2} = \min\{x : F(x) \ge \tfrac12\} = 3$.</p>
<p><em>First quartile.</em> $F(x) \ge \tfrac14$ first happens at $x = 2$, where $F(2) = \tfrac26$; and $F(2^-) = \tfrac16 \le \tfrac14$. So $\xi_{1/4} = 2$, and it is the only quartile of that order, because $F$ jumps over $\tfrac14$ at 2 rather than resting on it.</p>
</example>

<example id="ex-3.6-exp" level="easy" title="the median bulb lifetime" check="2*ln(2)" origin="Adapted from Siegrist, Distribution and Quantile Functions, The Exponential Distribution (#exp1)" origin-url="https://www.randomservices.org/random/dist/CDF.html#exp1">
<p>A lifetime $T$ has density $f(t) = \lambda e^{-\lambda t}$ for $t > 0$. Find its quantile function, its median and its quartiles. Evaluate the median for $\lambda = \tfrac12$ (mean 2 years).</p>
<p><strong>Solution.</strong> $F(t) = 1 - e^{-\lambda t}$ for $t \ge 0$, which is continuous and strictly increasing on $(0, \infty)$. So $\xi_p$ solves $1 - e^{-\lambda x} = p$:
$$e^{-\lambda x} = 1 - p, \qquad \xi_p = -\frac{\ln(1 - p)}{\lambda} = \frac{1}{\lambda} \ln \frac{1}{1 - p}.$$
Median: $\xi_{1/2} = \frac{\ln 2}{\lambda}$. Quartiles: $\xi_{1/4} = \frac{1}{\lambda} \ln \frac43$ and $\xi_{3/4} = \frac{1}{\lambda} \ln 4$.</p>
<p>For $\lambda = \tfrac12$ the median is $2 \ln 2 \approx 1.386$ years. Half of all bulbs fail before 1.39 years, although the mean lifetime is 2 years. The long right tail pulls the mean above the median.</p>
</example>

<example id="ex-3.6-mixed" level="gate" title="quantiles when the CDF has jumps and a flat part" check="0.6" origin="Standard calculation">
<p>$X$ has the CDF
$$F(x) = \begin{cases} 0, & x < 0, \\ \frac{1 + x}{4}, & 0 \le x < 1, \\ \frac34, & 1 \le x < 2, \\ 1, & x \ge 2. \end{cases}$$
Find $\xi_p = F^{-1}(p)$ for $p = 0.1,\ 0.4,\ 0.6,\ 0.75$ and $0.9$.</p>
<p><strong>Solution.</strong> <em>List the two sides of each jump:</em> $F$ jumps from 0 to $0.25$ at 0, from $0.5$ to $0.75$ at 1, and from $0.75$ to 1 at 2. Then ask for each $p$ where $F$ first reaches the level $p$.</p>
<ul>
<li>$p = 0.1$ lies inside the jump at 0, so $\xi_{0.1} = 0$.</li>
<li>$p = 0.4$ lies between $0.25$ and $0.5$, where $F$ is continuous. Solve $\frac{1 + x}{4} = 0.4$: $\xi_{0.4} = 0.6$.</li>
<li>$p = 0.6$ lies inside the jump at 1, so $\xi_{0.6} = 1$. The equation $F(x) = 0.6$ has no solution here. Solving $\frac{1 + x}{4} = 0.6$ anyway gives $x = 1.4$, which is outside $[0, 1)$, where that formula holds.</li>
<li>$p = 0.75$ is the level of the flat part. Every point of $[1, 2]$ is a quantile of order $0.75$; the quantile function takes the smallest, $\xi_{0.75} = 1$.</li>
<li>$p = 0.9$ lies inside the jump at 2, so $\xi_{0.9} = 2$.</li>
</ul>
<p>So solve $F(x) = p$ only after checking that the level $p$ is not inside a jump.</p>
</example>

<figure data-fig="quantile-mixed" data-caption="Top: the CDF $F$ of a mixed distribution, with jumps at 1, 2 and 3. Bottom: its quantile function $\xi_p = \min\{x : F(x) \ge p\}$, found by bisection on $F$. Move $p$: where the level $p$ falls inside a jump of $F$, $\xi_p$ is the jump point, so each jump of $F$ becomes a flat stretch of $\xi$. Both curves are non-decreasing; $F$ is continuous from the right and $\xi$ from the left."></figure>

<h2>Functions of a random variable</h2>

<p>Let $Y = g(X)$ for a function $g : \R \to \R$. Since $X$ is a function on $\Omega$, so is $Y$: $Y(\omega) = g(X(\omega))$, first apply $X$, then $g$. Before asking for the distribution of $Y$, we should check that $Y$ is a random variable at all, that is, that $\{Y \le y\}$ is an event for every $y$ (<tref t="3.3"></tref>). This depends on $g$.</p>

<beyond title="Borel functions">
<p>The definition, the theorem and its proof that follow. In exam questions every function $g$ that you meet is allowed.</p>
</beyond>

<defn id="def-borel-fn" title="Borel function">
<p>A function $g : \R \to \R$ is <strong>Borel</strong> (or Borel measurable) if the preimage $g^{-1}(B) = \{x : g(x) \in B\}$ is a Borel set for every Borel set $B$.</p>
</defn>

<thm id="thm-fn-rv" title="functions of a random variable">
<ol>
<li>Continuous functions, monotone functions and indicators of Borel sets are Borel. Sums, products and pointwise limits of Borel functions are Borel.</li>
<li>If $X$ is a random variable and $g$ is Borel, then $Y = g(X)$ is a random variable, and its law is
$$P_Y(B) = P\big(X \in g^{-1}(B)\big) = P_X\big(g^{-1}(B)\big) \qquad \text{for every Borel set } B.$$</li>
</ol>
</thm>
<proof>
<p>(2) For a Borel set $B$, $\{Y \in B\} = \{\omega : g(X(\omega)) \in B\} = \{\omega : X(\omega) \in g^{-1}(B)\}$. The set $g^{-1}(B)$ is Borel, so this is an event (<tref t="3.3"></tref>, the theorem that every Borel question about $X$ is an event). The formula for $P_Y$ is the same equality of events.</p>
<p>(1) By the good-sets argument of <tref t="3.3"></tref>, it is enough to check that $\{x : g(x) \le y\}$ is Borel for every $y$. If $g$ is continuous, its complement $\{x : g(x) > y\}$ is open, hence a countable union of open intervals, hence Borel. If $g$ is non-decreasing, $\{g \le y\}$ is an interval that extends to $-\infty$ (or is empty or all of $\R$), and similarly for non-increasing $g$. For the indicator of a Borel set $A$, $\{\1_A \le y\}$ is $\emptyset$, $A^c$ or $\R$. The statement about sums, products and limits is stated without proof in MIT 6.436J, Lecture 4, Theorems 1 and 2.</p>
</proof>

<p>In practice, every function you will meet is Borel: polynomials, exponentials, logarithms, $|x|$, $\max$, $\min$, the integer part, and anything built from them piece by piece. Non-Borel functions exist, but they have to be constructed with the same tools as the non-measurable sets of <tref t="3.1"></tref>. So the measurability check is quick, and the real content of part (2) is the formula. It says that $g$ carries the probability on the $x$-axis over to the $y$-axis: a set $B$ of $y$-values receives the probability of all the $x$-values that $g$ sends into $B$. The law $P_Y$ is called the <strong>pushforward</strong> of $P_X$ under $g$ (MIT 6.436J, Lecture 12, Definition 1). It depends only on $g$ and the law of $X$, not on the sample space. If only $E(Y)$ is needed, the change-of-space theorem in <tref t="3.4"></tref> gives it from the law of $X$ directly. To find the distribution of $Y$ itself, compute $P(Y \in B) = P_X(g^{-1}(B))$ for suitable sets $B$.</p>

<p><strong>Discrete $X$.</strong> Add the probabilities of all $x$ sent to the same value: $p_Y(y) = \sum_{x : g(x) = y} p_X(x)$. For instance, if $X$ is uniform on $\{-2, -1, 0, 1, 2\}$ and $Y = X^2$, then $P(Y = 0) = \tfrac15$, $P(Y = 1) = P(X = \pm 1) = \tfrac25$ and $P(Y = 4) = \tfrac25$.</p>

<p><strong>The type can change.</strong> A function of a continuous variable need not be continuous. If $g$ takes only countably many values, $g(X)$ is discrete whatever $X$ is. A function that is constant on an interval carrying positive probability creates an atom, as in the capped lifetime $\min(T, 2)$ of <tref t="3.4"></tref>.</p>

<example id="ex-3.6-ceil" level="gate" title="rounding up an exponential time" check="exp(-1)*(1-exp(-1))" origin="Adapted from Siegrist, Transformations of Random Variables, the exercise on the floor and ceiling of an exponential variable (here with rate 1, and the mean added); Exercise 2 of Jagannathan, EE5110 Lecture 21 asks for the mean of the integer part" origin-url="https://www.randomservices.org/random/dist/Transformations.html#exp2">
<p>A call lasts $X$ minutes, where $X$ is exponential with rate 1, and is billed per started minute: the charge is $N = \lceil X \rceil$ units, the smallest integer $\ge X$. Find the distribution of $N$, $P(N = 2)$ and $E(N)$.</p>
<p><strong>Solution.</strong> <em>Is $N$ a random variable?</em> $\lceil x \rceil$ is non-decreasing, hence Borel, so yes.</p>
<p><em>Pushforward.</em> $N = n$ exactly when $n - 1 < X \le n$, for $n = 1, 2, \dots$ ($X > 0$, so $N \ge 1$). Thus
$$P(N = n) = F_X(n) - F_X(n - 1) = e^{-(n-1)} - e^{-n} = \big(1 - e^{-1}\big)\big(e^{-1}\big)^{n-1}.$$
This is the geometric distribution (number of trials to the first success) with success probability $p = 1 - e^{-1} \approx 0.632$. In particular
$$P(N = 2) = e^{-1}\big(1 - e^{-1}\big) \approx 0.2325.$$</p>
<p><em>Mean.</em> From the geometric example of <tref t="3.5"></tref>, $E(N) = 1/p = \dfrac{1}{1 - e^{-1}} = \dfrac{e}{e - 1} \approx 1.582$. Rounding up adds about 0.58 minutes to the mean call length of 1. (Jagannathan's exercise asks for the integer part $\lfloor X \rfloor$ instead; since $P(X \text{ is an integer}) = 0$, $\lfloor X \rfloor = N - 1$ almost surely, so $E\lfloor X \rfloor = \frac{1}{e - 1} \approx 0.582$.)</p>
</example>

<p><strong>Continuous $X$: the CDF method.</strong> Write the event $\{Y \le y\}$ in terms of $X$, compute $F_Y(y)$ from $f_X$, then differentiate. When $g$ is strictly monotone this gives a general formula.</p>

<example id="ex-3.6-abs" level="easy" title="the CDF method, step by step" check="5/6" origin="Standard calculation">
<p>$X$ is uniform on $(-1, 2)$, with density $\frac13$. Find the density of $Y = |X|$, and $P(Y \le \frac32)$.</p>
<p><strong>Solution.</strong> <em>Step 1, the range of $Y$.</em> $|x|$ runs over $[0, 2)$ as $x$ runs over $(-1, 2)$. So $F_Y(y) = 0$ for $y < 0$ and $F_Y(y) = 1$ for $y \ge 2$.</p>
<p><em>Step 2, turn the event into one about $X$.</em> For $0 \le y < 2$, $\{|X| \le y\} = \{-y \le X \le y\}$.</p>
<p><em>Step 3, compute, watching the support.</em> The part of $[-y, y]$ inside $(-1, 2)$ depends on $y$:</p>
<ul>
<li>for $0 \le y < 1$ the whole interval is inside, with length $2y$, so $F_Y(y) = \frac{2y}{3}$;</li>
<li>for $1 \le y < 2$ only $(-1, y]$ is inside, with length $y + 1$, so $F_Y(y) = \frac{y + 1}{3}$.</li>
</ul>
<p>The two formulas agree at $y = 1$, where both give $\frac23$.</p>
<p><em>Step 4, differentiate.</em> $f_Y(y) = \frac23$ on $(0, 1)$ and $f_Y(y) = \frac13$ on $(1, 2)$. The area is $\frac23 + \frac13 = 1$. Values in $(0, 1)$ are reached from two points, $\pm y$, and values in $(1, 2)$ from one, so the density there is half as large.</p>
<p><em>Probability.</em> $P(Y \le \frac32) = F_Y(\frac32) = \frac{5/2}{3} = \frac56$.</p>
</example>

<thm id="thm-cov" title="change of variables for a monotone function">
<p>Suppose $X$ has density $f_X$ with $P(X \in S) = 1$ for an open interval $S$. Let $g$ be continuously differentiable on $S$ with either $g' > 0$ throughout $S$ or $g' < 0$ throughout $S$. Let $T = g(S)$, an open interval, and let $h = g^{-1} : T \to S$ be the inverse function. Then $Y = g(X)$ has density
$$f_Y(y) = f_X\big(h(y)\big)\, \big|h'(y)\big| \quad (y \in T), \qquad f_Y(y) = 0 \quad (y \notin T).$$</p>
</thm>
<proof>
<p>By the inverse function theorem of calculus, $h$ is continuously differentiable on $T$ with $h'(y) = 1/g'(h(y))$, so $h'$ has the same sign as $g'$.</p>
<p><em>Increasing case.</em> For $y \in T$, since $g$ is increasing, $g(X) \le y$ exactly when $X \le h(y)$. So, writing $a = \inf S$ and $c = \inf T$,
$$F_Y(y) = P(X \le h(y)) = \int_a^{h(y)} f_X(x)\,dx = \int_c^{y} f_X(h(u))\,h'(u)\,du,$$
by the substitution $x = h(u)$ (<tref t="1.7"></tref>). Thus $f_X(h(u))\,h'(u) = f_X(h(u))\,|h'(u)|$ is a density of $Y$ on $T$, and $Y \in T$ with probability 1.</p>
<p><em>Decreasing case.</em> Now $g(X) \le y$ exactly when $X \ge h(y)$, and with $b = \sup S$, $c = \inf T$,
$$F_Y(y) = \int_{h(y)}^{b} f_X(x)\,dx = \int_{y}^{c} f_X(h(u))\,h'(u)\,du = \int_c^y f_X(h(u))\,\big(-h'(u)\big)\,du,$$
because as $u$ runs from $y$ down to $c$, $x = h(u)$ runs from $h(y)$ up to $b$. Since $h' < 0$, $-h' = |h'|$.</p>
</proof>

<p>A way to remember it: probability is conserved, so $f_Y(y)\,|dy| = f_X(x)\,|dx|$, and the factor $|dx/dy|$ measures how much $g$ stretches or squeezes a small interval. In the language of pushforwards, the theorem says that $g$ carries the measure with density $f_X$ to the measure with density $f_X(h(y))\,|h'(y)|$ (MIT 6.436J, Lecture 12, §1.3). For a linear map $Y = a + bX$ with $b \ne 0$ the theorem gives
$$f_Y(y) = \frac{1}{|b|}\, f_X\!\left(\frac{y - a}{b}\right).$$</p>

<example id="ex-3.6-linear" level="easy" title="a linear map that reverses direction" check="1-exp(-2)" origin="Standard calculation">
<p>$X$ has density $e^{-x}$ for $x > 0$. Find the density of $Y = 5 - 2X$, and $P(Y > 1)$.</p>
<p><strong>Solution.</strong> <em>The range.</em> $X > 0$ gives $Y < 5$, so the support is $(-\infty, 5)$.</p>
<p><em>The inverse and its derivative.</em> $x = h(y) = \frac{5 - y}{2}$, $h'(y) = -\frac12$, so $|h'(y)| = \frac12$. (In the formula for $a + bX$: $a = 5$, $b = -2$.) Hence
$$f_Y(y) = \tfrac12e^{-(5 - y)/2} \quad (y < 5), \qquad f_Y(y) = 0 \quad (y \ge 5).$$
Without the absolute value the density would come out negative, a sign that something was forgotten. Check: $\int_{-\infty}^5\frac12e^{-(5-y)/2}\,dy = \big[e^{-(5-y)/2}\big]_{-\infty}^5 = 1$.</p>
<p><em>The probability.</em> From the density, $P(Y > 1) = \big[e^{-(5-y)/2}\big]_1^5 = 1 - e^{-2} \approx 0.865$. Directly, $5 - 2X > 1$ means $X < 2$ (dividing by $-2$ turns the inequality round), and $P(X < 2) = 1 - e^{-2}$.</p>
</example>

<example id="ex-3.6-beam" level="gate" title="a beam of light on a wall" check="1/2" origin="Adapted from Siegrist, Transformations of Random Variables, The Cauchy Distribution (light-beam exercise)" origin-url="https://www.randomservices.org/random/dist/Transformations.html#cau3">
<p>A lamp stands 1 unit from a long straight wall. It is pointed at the wall at an angle $\Theta$ to the perpendicular, where $\Theta$ is uniform on $(-\tfrac{\pi}{2}, \tfrac{\pi}{2})$. The beam hits the wall at position $X = \tan \Theta$. Find the density of $X$ and $P(|X| \le 1)$.</p>
<p><strong>Solution.</strong> <em>Set up.</em> $f_\Theta(\theta) = \frac{1}{\pi}$ on $S = (-\tfrac{\pi}{2}, \tfrac{\pi}{2})$. The map $g(\theta) = \tan\theta$ has $g'(\theta) = \sec^2\theta > 0$ on $S$, continuous, and $g(S) = \R$. The inverse is $h(x) = \arctan x$, with $h'(x) = \frac{1}{1 + x^2}$.</p>
<p><em>Apply the theorem.</em>
$$f_X(x) = \frac{1}{\pi} \cdot \frac{1}{1 + x^2}, \qquad x \in \R.$$
This is the <strong>Cauchy density</strong> of <tref t="4.5"></tref>.</p>
<p><em>Probability.</em> $P(|X| \le 1) = \displaystyle\int_{-1}^{1} \frac{dx}{\pi(1 + x^2)} = \frac{1}{\pi}\big[\arctan x\big]_{-1}^{1} = \frac{1}{\pi}\left(\frac{\pi}{4} + \frac{\pi}{4}\right) = \frac12.$
As a check without the density: $|X| \le 1$ exactly when $|\Theta| \le \frac{\pi}{4}$, which has probability $\frac{\pi/2}{\pi} = \frac12$.</p>
<p>The beam position has no mean (<tref t="3.4"></tref>): when $\Theta$ is close to $\pm\frac{\pi}{2}$ the beam lands very far away, often enough that $\int |x| f_X(x)\,dx = \infty$.</p>
</example>

<p>When $g$ is not one-to-one, the CDF method still works: the event $\{Y \le y\}$ may correspond to several intervals of $x$.</p>

<thm id="thm-square" title="the square of a continuous variable">
<p>If $X$ has density $f_X$, then $Y = X^2$ has density
$$f_Y(y) = \frac{f_X(\sqrt{y}) + f_X(-\sqrt{y})}{2\sqrt{y}}, \quad y > 0, \qquad f_Y(y) = 0, \quad y \le 0.$$</p>
</thm>
<proof>
<p>For $y > 0$, $X^2 \le y$ exactly when $-\sqrt{y} \le X \le \sqrt{y}$. Splitting the integral at 0 and replacing $x$ by $-x$ on the negative half,
$$F_Y(y) = \int_{-\sqrt{y}}^{\sqrt{y}} f_X(x)\,dx = \int_0^{\sqrt{y}} \big[f_X(x) + f_X(-x)\big]\,dx = \int_0^y \frac{f_X(\sqrt{u}) + f_X(-\sqrt{u})}{2\sqrt{u}}\,du,$$
using the substitution $x = \sqrt{u}$, $dx = \frac{du}{2\sqrt{u}}$. For $y \le 0$, $F_Y(y) = P(X^2 \le y) \le P(X = 0) = 0$.</p>
</proof>

<p>Each of the two square roots contributes a term: this is the change of variables formula applied separately on $x < 0$ and $x > 0$, then added.</p>

<example id="ex-3.6-square" level="gate" title="a square that is one-to-one only in part" check="(2*sqrt(2)+1)/9" origin="Adapted from Penn State STAT 414, Lesson 22, §22.3 Two-to-One Functions, Example 22.5" origin-url="https://online.stat.psu.edu/stat414/Lesson22.html#two-to-one-functions">
<p>$X$ has density $f_X(x) = \frac{x^2}{3}$ for $-1 < x < 2$. Find the density of $Y = X^2$, and $P(Y \le 2)$.</p>
<p><strong>Solution.</strong> <em>Range.</em> $Y$ takes values in $(0, 4)$. A value $y \in (0, 1)$ comes from two points, $x = \pm\sqrt{y}$, both inside $(-1, 2)$. A value $y \in [1, 4)$ comes only from $x = \sqrt{y}$, since $-\sqrt{y} \le -1$ lies outside the support, where $f_X = 0$.</p>
<p><em>Density.</em> By the theorem,
$$f_Y(y) = \frac{y/3 + y/3}{2\sqrt{y}} = \frac{\sqrt{y}}{3} \quad (0 < y < 1), \qquad f_Y(y) = \frac{y/3 + 0}{2\sqrt{y}} = \frac{\sqrt{y}}{6} \quad (1 < y < 4).$$
Check: $\int_0^1 \frac{\sqrt{y}}{3}\,dy + \int_1^4 \frac{\sqrt{y}}{6}\,dy = \frac{2}{9} + \frac{1}{9}(8 - 1) = \frac29 + \frac79 = 1$.</p>
<p><em>Probability.</em>
$$P(Y \le 2) = \frac29 + \int_1^2 \frac{\sqrt{y}}{6}\,dy = \frac29 + \frac{1}{9}\big(2\sqrt2 - 1\big) = \frac{2\sqrt{2} + 1}{9} \approx 0.4254.$$
Directly: $P(X^2 \le 2) = P(-1 < X \le \sqrt2) = \int_{-1}^{\sqrt2} \frac{x^2}{3}\,dx = \frac{2\sqrt2 + 1}{9}$.</p>
</example>

<mistake title="using one branch of the inverse when g is not one-to-one">
<p>Let $X$ be uniform on $(-1, 1)$, so $f_X = \tfrac12$ there, and let $Y = X^2$. Applying the monotone formula with $h(y) = \sqrt{y}$ alone gives $\frac12 \cdot \frac{1}{2\sqrt{y}} = \frac{1}{4\sqrt{y}}$ on $(0, 1)$, whose integral is $\tfrac12$, not 1: half the probability has gone missing. The square-root branch $-\sqrt{y}$ contributes the other half, and the correct density is $f_Y(y) = \frac{1}{2\sqrt{y}}$. The theorem on monotone functions requires $g$ to be monotone on the whole support; checking that a candidate density integrates to 1 catches this error.</p>
</mistake>

<h2>From a uniform variable to any distribution</h2>

<thm id="thm-pit" title="the quantile transform and the probability integral transform">
<ol>
<li>Let $F$ be any CDF and let $U$ be uniform on $(0, 1)$. Then $X = F^{-1}(U)$ has CDF $F$.</li>
<li>If $X$ has a continuous CDF $F$, then $F(X)$ is uniform on $(0, 1)$.</li>
</ol>
</thm>
<proof>
<p>(1) By part (1) of the theorem on quantile functions, $F^{-1}(U) \le x$ exactly when $U \le F(x)$. So $P(X \le x) = P(U \le F(x)) = F(x)$, since $P(U \le u) = u$ for $0 \le u \le 1$.</p>
<p>(2) Fix $0 < u < 1$ and let $y = F^{-1}(u)$. By the same property, $F(X) \ge u$ exactly when $X \ge y$. Since $F$ is continuous, $P(X = y) = 0$ and $F(y) = u$ (part (4) of that theorem), so
$$P(F(X) \ge u) = P(X \ge y) = 1 - F(y) = 1 - u.$$
Hence $P(F(X) < u) = u$ for every $u \in (0, 1)$. Letting $u$ decrease to a given $v \in [0, 1)$ gives $P(F(X) \le v) = v$, by continuity of probability (<tref t="3.1"></tref>); and $P(F(X) \le 1) = 1$. So $F(X)$ is uniform on $(0, 1)$.</p>
</proof>

<p>Part (1) is the <strong>random quantile method</strong>, a standard way to simulate a distribution: draw $U$, return $F^{-1}(U)$. It works for discrete and mixed distributions too, because it uses only the generalised inverse. Part (2) fails for discrete $X$: $F(X)$ can then take only the values $F(x)$ at the atoms.</p>
<example id="ex-3.6-discrete-sim" level="easy" title="both transforms on a discrete distribution" check="2" origin="Standard calculation">
<p>$X$ takes the values 1, 2, 3 with probabilities $0.2$, $0.5$, $0.3$. (a) Turn the uniform number $u = 0.64$ into a value of $X$. (b) Is $F(X)$ uniform on $(0, 1)$?</p>
<p><strong>Solution.</strong> The CDF steps up to $F(1) = 0.2$, $F(2) = 0.7$, $F(3) = 1$.</p>
<p>(a) $F^{-1}(u)$ is the smallest $x$ with $F(x) \ge u$. For $u = 0.64$: $F(1) = 0.2$ is too small and $F(2) = 0.7$ is enough, so the value is 2. In general
$$F^{-1}(u) = 1 \ (0 < u \le 0.2), \qquad 2 \ (0.2 < u \le 0.7), \qquad 3 \ (0.7 < u < 1).$$
These intervals have lengths $0.2$, $0.5$, $0.3$, which is exactly why the method gives the right probabilities.</p>
<p>(b) No. $F(X)$ takes only the values $0.2$, $0.7$ and $1$. For instance $P(F(X) \le 0.5) = P(X = 1) = 0.2$, not $0.5$. Part (2) of the theorem needs a continuous $F$.</p>
</example>

<example id="ex-3.6-pit" level="easy" title="the probability integral transform at work" check="0.3" origin="Standard calculation">
<p>$X$ has density $2x$ on $(0, 1)$. Show directly that $F(X)$ is uniform, and find $P(X^2 \le 0.3)$ without integrating.</p>
<p><strong>Solution.</strong> $F(x) = x^2$ on $(0, 1)$, so $F(X) = X^2$. For $0 < u < 1$,
$$P(X^2 \le u) = P(X \le \sqrt u) = F(\sqrt u) = (\sqrt u)^2 = u,$$
which is the uniform CDF, as part (2) says. So $P(X^2 \le 0.3) = 0.3$ at once. When a question puts $X$ through its own CDF, the answer is a uniform variable and no integral is needed.</p>
</example>

<beyond title="every CDF belongs to some random variable">
<p>Part (1) of the theorem also proves the converse promised in <tref t="3.3"></tref>: every function $F$ that is non-decreasing, right-continuous, and tends to 0 and 1 at $\mp\infty$ is the CDF of some random variable. Take the sample space $\Omega = (0, 1)$ with the Borel sets and length as the probability (Lebesgue measure, <tref t="3.1"></tref>), and let $U(\omega) = \omega$, which is uniform. The quantile function $F^{-1}$ is non-decreasing, hence Borel, so $X = F^{-1}(U)$ is a random variable on this space, and by part (1) its CDF is $F$. So the unit interval with length is rich enough to carry every distribution on the real line (Jagannathan, Lecture 11, Theorem 11.12; MIT 6.436J, Lecture 4, Theorem 4).</p>
</beyond>

<example id="ex-3.6-sim" level="gate" title="back to the bulbs: simulating lifetimes" check="2*ln(10)" origin="Adapted from Penn State STAT 414, Lesson 22, §22.4 Simulating Observations, Example 22.7, and Siegrist, Transformations, The Exponential Distribution (#exp1)" origin-url="https://online.stat.psu.edu/stat414/Lesson22.html#simulating-observations">
<p>Turn the uniform numbers $u = 0.2$, $0.5$, $0.9$ into lifetimes with density $\tfrac12 e^{-t/2}$, $t > 0$. Then show that $T = -2\ln U$ also has this density.</p>
<p><strong>Solution.</strong> <em>The quantile function.</em> From the median example with $\lambda = \tfrac12$, $F^{-1}(u) = -2\ln(1 - u)$. By part (1) of the theorem, $T = -2\ln(1 - U)$ has the required density. The three lifetimes are
$$-2\ln 0.8 \approx 0.446, \qquad -2\ln 0.5 = 2\ln 2 \approx 1.386, \qquad -2\ln 0.1 = 2\ln 10 \approx 4.605.$$</p>
<p><em>A simpler recipe.</em> $1 - U$ is also uniform on $(0, 1)$: the map $u \mapsto 1 - u$ is decreasing with $|h'| = 1$, so by the change of variables theorem its density is again 1 on $(0, 1)$. Therefore $-2\ln U$ has the same distribution as $-2\ln(1 - U)$. Checking directly with the change of variables theorem, $g(u) = -2\ln u$ maps $(0, 1)$ onto $(0, \infty)$ with $g' < 0$, inverse $h(t) = e^{-t/2}$ and $|h'(t)| = \tfrac12 e^{-t/2}$; so $f_T(t) = 1 \cdot \tfrac12 e^{-t/2}$ for $t > 0$, as required.</p>
</example>

<deeper title="lower and upper quantiles">
<p>Some books define the quantile function as $q(p) = \inf\{x : F(x) > p\}$, with strict inequality. This is the <em>largest</em> quantile of order $p$ rather than the smallest; it is continuous from the right instead of from the left. The two versions differ only for the countably many $p$ at which $F$ has a flat stretch at height exactly $p$; for the die of the example above, $\xi_{1/2} = 3$ while $q(\tfrac12) = 4$. Either version can be used in the random quantile method, because they agree except on a set of $p$ of probability zero for $U$. MIT 6.436J uses $q$; Siegrist and this site use the lower quantile $\xi_p$.</p>
</deeper>
`
});
