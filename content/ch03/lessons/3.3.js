/* Lesson 3.3 — Random variables, CDF, PMF, PDF. */
GST.addTopic({
  id: '3.3',
  prereqs: ['3.1', '3.2', '1.7'],
  sources: [
    { label: 'Siegrist, <em>Random Services</em>, Distributions › Distribution and Quantile Functions: basic properties (#prp1, #prp2), relation to density functions (#disc, #cont), distributions of different types',
      url: 'https://www.randomservices.org/random/dist/CDF.html#cdf',
      note: 'CC BY 2.0. Adapted: the properties of distribution functions and their proofs.' },
    { label: 'Siegrist, <em>Random Services</em>, Distributions › Discrete Distributions (urn game, #urn) and Continuous Distributions (exponential lifetime, #exp)',
      url: 'https://www.randomservices.org/random/dist/Discrete.html#urn',
      note: 'CC BY 2.0. Adapted: the urn-game example.' },
    { label: 'Siegrist, <em>Random Services</em>, Probability Spaces › Probability Measures, Dice exercise (minimum of two dice, #dice2)',
      url: 'https://www.randomservices.org/random/prob/Probability.html#dice2',
      note: 'CC BY 2.0. Adapted: the warm-up example.' },
    { label: 'MIT OpenCourseWare 6.436J (Fall 2018), Lecture 4 Random Variables: §1 Definition 1, Exercise 1, Definition 2 and Proposition 1 (the law is a probability measure), Theorem 1; §2 Theorem 3 (properties of CDFs), Theorem 4 and Corollary 1 (CDFs and laws correspond); §4 Definition 6; Appendix B (the Cantor set and a singular measure)',
      url: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_lec04/',
      note: 'CC BY-NC-SA 4.0. Second source for the CDF properties and for every measure-theoretic result in this lesson.' },
    { label: 'Krishna Jagannathan, EE5110 Probability Foundations for Electrical Engineers (IIT Madras, July–November 2015; NPTEL course 108106083), lecture notes: Lecture 11 Random Variables (Definitions 11.1–11.3, Theorem 11.4, Lemma 11.7, Theorems 11.10–11.12)',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated: used as a reference and rewritten, not copied. Main source for random variables as measurable functions and for the law of a random variable.' },
    { label: 'Jagannathan, EE5110 notes, Lecture 11 Random Variables: Types and CDF (Definitions 11.1, 11.3, 11.4 and 11.7, Theorem 11.5, §11.3 Singular random variable, the Cantor distribution)',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated; rewritten. Main source for the three types of distribution and the singular example.' },
    { label: 'Grinstead and Snell, <em>Introduction to Probability</em>, §2.2 Continuous Density Functions, Definitions 2.1–2.2 and Theorem 2.1',
      url: 'https://math.dartmouth.edu/~prob/prob/prob.pdf',
      note: 'GNU FDL. Second source for the density–CDF relation.' },
    { label: 'Penn State STAT 414, Lesson 7 Discrete Random Variables (§7.2 PMFs, §7.3 the CDF) and Lesson 14 Continuous Random Variables (§14.1 PDFs, §14.2 CDFs)',
      url: 'https://online.stat.psu.edu/stat414/Lesson14.html#probability-density-functions',
      note: 'CC BY-NC 4.0. Second source for the PMF and PDF definitions.' }
  ],
  body: String.raw`
<motivation>
<p>A light bulb is switched on and we wait for it to fail. Let $T$ be its lifetime in thousands of hours. What is $P(T = 2)$, the probability that it fails at <em>exactly</em> 2000 hours, not a microsecond earlier or later? Any sensible model gives 0, and the same holds for every single value of $T$. Yet questions like "does it last at least 2000 hours?" plainly have non-zero answers.</p>
<p>For the number of heads in ten tosses, by contrast, listing $P(N = k)$ for $k = 0, \dots, 10$ tells us everything. We need one description of a random quantity that works in both situations, and in mixtures of the two. That description is the <em>cumulative distribution function</em>.</p>
</motivation>

<h2>Random variables</h2>
<p>A random variable is a number determined by the outcome of an experiment: the sum of two dice, the lifetime of a bulb, the number of defective items in a sample. The name is misleading. A random variable is not random and not a variable: it is a fixed <em>function</em> on the sample space. All the randomness sits in which outcome $\omega$ occurs; once $\omega$ is known, $X(\omega)$ is a definite number.</p>
<p>We will want to ask for probabilities such as $P(X \le 3)$. That is the probability of the set $\{\omega : X(\omega) \le 3\}$, and in <tref t="3.1"></tref> only events have probabilities. So the definition must require these sets to be events.</p>

<defn id="def-rv" title="random variable">
<p>Let $(\Omega, \F, P)$ be a probability space. A <strong>random variable</strong> is a function $X : \Omega \to \R$ such that</p>
$$\{X \le x\} = \{\omega \in \Omega : X(\omega) \le x\} \in \F \quad\text{for every real } x.$$
<p>A function with this property is also called <strong>$\F$-measurable</strong>.</p>
</defn>

<p>For two dice, $\Omega$ is the set of 36 ordered pairs, $\F$ is all subsets, and the minimum score $U(\omega_1, \omega_2) = \min(\omega_1, \omega_2)$ is a random variable. The event $\{U = 2\}$ is the set of pairs whose smaller entry is 2. When $\F$ is the power set, as on every countable sample space, <em>every</em> function is a random variable, because every set is an event. Capital letters denote random variables, and the matching small letters denote the values they take.</p>
<beyond title="which functions are measurable">
<p>From here up to the definition of the law of $X$. In exam questions every function of the outcome is a random variable, so there is nothing to check.</p>
</beyond>

<p>The condition has real content only when $\F$ is smaller. Recall that a σ-algebra describes information. Then "$X$ is $\F$-measurable" says: <em>the information in $\F$ is enough to determine $X$</em>, in the sense that every question "is $X \le x$?" can be answered from it.</p>

<example id="ex-3.3-meas" level="easy" title="which functions are random variables?" check="2" origin="Adapted from Jagannathan, EE5110 Lecture 11 (indicator random variables) and MIT 6.436J Lecture 4, Example 2" origin-url="https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_lec04/">
<p>A die is rolled, $\Omega = \{1, \dots, 6\}$, but we only record whether the score is even, so $\F = \{\emptyset, E, E^c, \Omega\}$ with $E = \{2, 4, 6\}$. Which of the following functions are random variables on $(\Omega, \F)$? (a) the score $X(\omega) = \omega$; (b) $Y = 1$ if the score is even and $0$ if odd; (c) $Z = 10 - 3Y$; (d) $W = 1$ if the score is at least 4 and $0$ otherwise. How many of the four are random variables?</p>
<p><strong>Solution.</strong> A function is a random variable here exactly when each set $\{\cdot \le x\}$ is one of $\emptyset, E, E^c, \Omega$.</p>
<ul>
<li>(a) $\{X \le 1\} = \{1\}$, which is not in $\F$. Not a random variable: knowing only "even or odd" does not tell you the score.</li>
<li>(b) $\{Y \le x\}$ is $\emptyset$ for $x < 0$, $E^c$ for $0 \le x < 1$, and $\Omega$ for $x \ge 1$. All are in $\F$, so $Y$ is a random variable. (It is the <strong>indicator</strong> of $E$, written $\1_E$.)</li>
<li>(c) $Z$ is 7 on $E$ and 10 on $E^c$, so $\{Z \le x\}$ is $\emptyset$, $E$ or $\Omega$. A random variable: it is a function of $Y$, and $Y$ is known.</li>
<li>(d) $\{W \le 0\} = \{1, 2, 3\}$, not in $\F$. Not a random variable.</li>
</ul>
<p>So 2 of the 4 are random variables, (b) and (c). The pattern: $\F$ splits $\Omega$ into the two pieces $E$ and $E^c$, and a function is $\F$-measurable exactly when it is constant on each piece.</p>
</example>

<p>The definition only mentions the sets $\{X \le x\}$, but much more follows.</p>

<thm id="thm-rv-borel" title="every Borel question about X is an event">
<p>If $X$ is a random variable, then $\{X \in B\} = \{\omega : X(\omega) \in B\}$ is an event for every Borel set $B \subseteq \R$. In particular $\{X = a\}$, $\{a < X < b\}$, $\{X \text{ is rational}\}$ and so on are events.</p>
</thm>
<proof>
<p>Use the "good sets" method: collect all the sets that behave well and show that the collection is a σ-algebra. Let $\mathcal L$ be the collection of all sets $B \subseteq \R$ for which $\{X \in B\} \in \F$.</p>
<p><em>$\mathcal L$ is a σ-algebra.</em> Taking preimages respects the set operations: $\{X \in \R\} = \Omega$, $\{X \in B^c\} = \{X \in B\}^c$, and $\{X \in \bigcup_i B_i\} = \bigcup_i \{X \in B_i\}$, because $X(\omega)$ lies in a union exactly when it lies in one of the sets. Since $\F$ is closed under complements and countable unions, so is $\mathcal L$, and $\R \in \mathcal L$.</p>
<p><em>$\mathcal L$ contains the rays.</em> By the definition of a random variable, every ray $(-\infty, x]$ is in $\mathcal L$.</p>
<p><em>Conclusion.</em> The rays generate the Borel σ-algebra $\B(\R)$ (<tref t="3.1"></tref>), and $\B(\R)$ is the <em>smallest</em> σ-algebra containing them. $\mathcal L$ is a σ-algebra containing them, so $\B(\R) \subseteq \mathcal L$.</p>
</proof>

<p>So the probability $P(X \in B)$ makes sense for every Borel set $B$. This lets us move the whole probability model from $\Omega$ to the real line.</p>

<defn id="def-law" title="law (distribution) of a random variable">
<p>The <strong>law</strong> or <strong>distribution</strong> of a random variable $X$ is the function $P_X$ on the Borel sets defined by</p>
$$P_X(B) = P(X \in B) = P\big(\{\omega : X(\omega) \in B\}\big), \qquad B \in \B(\R).$$
</defn>

<thm id="thm-law" title="the law is a probability measure">
<p>$P_X$ is a probability measure on $(\R, \B(\R))$.</p>
</thm>
<proof>
<p>$P_X(B) \ge 0$ because it is a probability. $P_X(\R) = P(\Omega) = 1$. If $B_1, B_2, \dots$ are disjoint Borel sets, the events $\{X \in B_i\}$ are disjoint (no $\omega$ can have $X(\omega)$ in two disjoint sets) and their union is $\{X \in \bigcup_i B_i\}$. Countable additivity of $P$ gives $P_X(\bigcup_i B_i) = \sum_i P(X \in B_i) = \sum_i P_X(B_i)$.</p>
</proof>

<example id="ex-3.3-law" level="easy" title="the law of a small count" check="3/4" origin="Standard calculation">
<p>A fair coin is tossed twice and $X$ is the number of heads. Find $P_X(\{1\})$, $P_X\big((-\infty, \tfrac12]\big)$, $P_X\big([1, 5]\big)$ and $P_X\big((0, 1)\big)$.</p>
<p><strong>Solution.</strong> $X$ sends the outcome $TT$ to 0, $HT$ and $TH$ to 1, and $HH$ to 2. So the real line receives mass $\frac14$ at 0, $\frac12$ at 1 and $\frac14$ at 2, and nothing anywhere else. To find $P_X(B)$, add the masses that lie in $B$:</p>
<ul>
<li>$P_X(\{1\}) = \frac12$;</li>
<li>$P_X\big((-\infty, \frac12]\big) = \frac14$, since only the mass at 0 lies in this ray;</li>
<li>$P_X\big([1, 5]\big) = \frac12 + \frac14 = \frac34$;</li>
<li>$P_X\big((0, 1)\big) = 0$: the interval is not empty, but it contains no mass.</li>
</ul>
<p>A different experiment can have the same law: the number of even scores in two rolls of a fair die puts the same masses at 0, 1 and 2.</p>
</example>

<p>Picture it this way: $X$ carries the probability on $\Omega$ over to the real line, and each Borel set $B$ receives the probability of the outcomes that $X$ sends into it. From now on, for questions about $X$ alone we can forget $\Omega$ and work on the real line with $P_X$. This is why most problems in the syllabus never mention a sample space: "let $X$ be exponential with rate 2" specifies a law, and any probability space carrying such an $X$ will do.</p>

<h2>The cumulative distribution function</h2>
<defn id="def-cdf" title="cumulative distribution function">
<p>The <strong>cumulative distribution function</strong> (CDF) of a random variable $X$ is
$$F_X(x) = P(X \le x), \qquad x \in \R.$$</p>
</defn>

<p>We write $F(x^-) = \lim_{t \uparrow x} F(t)$ for the limit from the left. Every CDF has the same four properties.</p>

<thm id="thm-cdf-props" title="properties of a CDF">
<p>Let $F$ be the CDF of a random variable $X$. Then</p>
<ol>
<li>$F$ is non-decreasing: if $x \le y$ then $F(x) \le F(y)$;</li>
<li>$F$ is right-continuous: $\lim_{t \downarrow x} F(t) = F(x)$ for every $x$;</li>
<li>$\lim_{x \to -\infty} F(x) = 0$ and $\lim_{x \to \infty} F(x) = 1$;</li>
<li>$F$ has a left limit at every $x$, and $F(x^-) = P(X < x)$.</li>
</ol>
<p>Conversely, every function $F : \R \to [0,1]$ with properties 1–3 is the CDF of some random variable.</p>
</thm>
<proof>
<p>(1) If $x \le y$ then $\{X \le x\} \subseteq \{X \le y\}$; apply monotonicity (<tref t="3.1"></tref>).</p>
<p>(2) Let $x_n \downarrow x$. The events $\{X \le x_n\}$ decrease and their intersection is $\{X \le x\}$, because $X \le x_n$ for every $n$ exactly when $X \le x$. By continuity of probability for decreasing events, $F(x_n) \to F(x)$. Since $F$ is monotone, convergence along every decreasing sequence gives the one-sided limit.</p>
<p>(3) As $x_n \downarrow -\infty$, the events $\{X \le x_n\}$ decrease to $\emptyset$, so $F(x_n) \to 0$. As $x_n \uparrow \infty$, they increase to $\Omega$, so $F(x_n) \to 1$.</p>
<p>(4) Let $x_n \uparrow x$ with $x_n < x$. The events $\{X \le x_n\}$ increase and their union is $\{X < x\}$, so $F(x_n) \to P(X < x)$ by continuity for increasing events.</p>
<p>The converse is proved in <tref t="3.6"></tref>: if $U$ is uniform on $(0,1)$, the quantile function of $F$ applied to $U$ is a random variable whose CDF is $F$.</p>
</proof>

<example id="ex-3.3-iscdf" level="easy" title="is it a CDF?" check="2" origin="Standard calculation">
<p>Which of these functions are CDFs?
(a) $F(x) = \dfrac{1}{1 + e^{-x}}$; (b) $F(x) = \dfrac{x^2}{1 + x^2}$; (c) $F(x) = 0$ for $x < 1$, $F(x) = \frac12$ for $1 \le x \le 2$, and $F(x) = 1$ for $x > 2$; (d) $F(x) = 0$ for $x < 0$, $F(x) = \frac x2$ for $0 \le x < 1$, and $F(x) = 1$ for $x \ge 1$.</p>
<p><strong>Solution.</strong> Test properties 1–3: non-decreasing, right-continuous, limits 0 and 1.</p>
<ul>
<li>(a) <strong>Yes.</strong> $e^{-x}$ decreases, so $F$ increases; $F$ is continuous; $F \to 0$ as $x \to -\infty$ because $e^{-x} \to \infty$, and $F \to 1$ as $x \to \infty$.</li>
<li>(b) <strong>No.</strong> As $x \to -\infty$, $F(x) \to 1$, not 0. It also decreases on $(-\infty, 0)$.</li>
<li>(c) <strong>No.</strong> At 2 the limit from the right is 1 but $F(2) = \frac12$, so $F$ is not right-continuous. Moving the value at one point repairs it: with $F(2) = 1$ it is the CDF of a variable that is 1 or 2 with probability $\frac12$ each.</li>
<li>(d) <strong>Yes.</strong> It rises from 0 to $\frac12$ and jumps to 1 at $x = 1$, where $F(1) = 1$ is the upper value, as right-continuity requires. A jump is allowed; taking the lower value at a jump is not.</li>
</ul>
<p>Two of the four are CDFs.</p>
</example>

<p>A CDF need not be continuous from the left. The difference between $F(x)$ and $F(x^-)$ is exactly the probability that $X$ equals $x$, and every interval probability can be read off $F$:</p>

<thm id="thm-intervals" title="probabilities from the CDF">
<p>For real numbers $a < b$,</p>
$$\begin{aligned}
P(X = a) &= F(a) - F(a^-), & P(a < X \le b) &= F(b) - F(a),\\
P(a \le X \le b) &= F(b) - F(a^-), & P(a < X < b) &= F(b^-) - F(a),\\
P(X > a) &= 1 - F(a), & P(a \le X < b) &= F(b^-) - F(a^-).
\end{aligned}$$
</thm>
<proof>
<p>Each set on the left is a difference of two nested events of the form $\{X \le c\}$ or $\{X < c\}$. For example $\{a < X \le b\} = \{X \le b\} \setminus \{X \le a\}$ with $\{X \le a\} \subseteq \{X \le b\}$, so by the difference rule its probability is $F(b) - F(a)$. Likewise $\{X = a\} = \{X \le a\} \setminus \{X < a\}$ gives $F(a) - F(a^-)$ by property 4. The others are the same.</p>
</proof>

<example id="ex-3.3-jumps" level="gate" title="reading every probability off a CDF with jumps" check="1/4" origin="Standard calculation">
<p>$X$ has CDF
$$F(x) = \begin{cases} 0, & x < 0, \\ \frac{1 + x}{4}, & 0 \le x < 1, \\ \frac34, & 1 \le x < 2, \\ 1, & x \ge 2. \end{cases}$$
Find $P(X = 0)$, $P(X = 1)$, $P(X = \frac12)$, $P(0 < X < 1)$, $P(0 \le X \le 1)$ and $P(1 \le X < 2)$.</p>
<p><strong>Solution.</strong> <em>First list the left limits</em> at the points where the formula changes: $F(0^-) = 0$, $F(1^-) = \frac{1 + 1}{4} = \frac12$, $F(2^-) = \frac34$.</p>
<ul>
<li>$P(X = 0) = F(0) - F(0^-) = \frac14 - 0 = \frac14$.</li>
<li>$P(X = 1) = F(1) - F(1^-) = \frac34 - \frac12 = \frac14$.</li>
<li>$P(X = \frac12) = 0$, because $F$ is continuous at $\frac12$.</li>
<li>$P(0 < X < 1) = F(1^-) - F(0) = \frac12 - \frac14 = \frac14$.</li>
<li>$P(0 \le X \le 1) = F(1) - F(0^-) = \frac34 - 0 = \frac34$.</li>
<li>$P(1 \le X < 2) = F(2^-) - F(1^-) = \frac34 - \frac12 = \frac14$.</li>
</ul>
<p>The rule behind all of them: an endpoint that is <em>included</em> on the left uses $F(a^-)$, and an endpoint that is <em>excluded</em> on the right uses $F(b^-)$. Using $F(b) - F(a)$ for everything would give $P(0 \le X \le 1) = \frac12$, which misses the mass at 0.</p>
<p>Check: $P(X = 0) + P(0 < X < 1) + P(X = 1) + P(X = 2) = \frac14 + \frac14 + \frac14 + \frac14 = 1$.</p>
</example>

<p>The CDF records only the probabilities of the rays $(-\infty, x]$, while the law $P_X$ gives a probability to every Borel set. Remarkably, nothing is lost.</p>

<thm id="thm-cdf-law" title="the CDF determines the law">
<p>If two random variables have the same CDF, they have the same law: $P(X \in B) = P(Y \in B)$ for every Borel set $B$. Combined with the converse part of the properties theorem, this gives a one-to-one correspondence between functions $F$ with properties 1–3 and probability measures on $(\R, \B(\R))$.</p>
</thm>
<proof sketch>
<p><span class="scope-tag scope-beyond">Not in the GATE ST syllabus</span> This is true of the proof only; the theorem itself is used all the time.</p>
<p>The two laws agree on every ray $(-\infty, x]$. The rays have a special feature: the intersection of two rays is again a ray, $(-\infty, x] \cap (-\infty, y] = (-\infty, \min(x,y)]$. A collection closed under intersections in this way is called a <strong>π-system</strong>. A uniqueness theorem of measure theory (Dynkin's π–λ theorem) says that two probability measures that agree on a π-system also agree on the σ-algebra it generates. The rays generate $\B(\R)$, so the laws agree on every Borel set. The intersection property matters: two measures can agree on a collection that is not closed under intersections and still differ on the σ-algebra it generates.</p>
</proof>

<p>This is why the CDF is the standard way to specify a distribution: it is a single function of one real variable, yet it determines every probability about $X$.</p>

<h2>Discrete random variables</h2>
<defn id="def-pmf" title="discrete random variable, PMF">
<p>$X$ is <strong>discrete</strong> if it takes values in a finite or countable set $S$ with $P(X \in S) = 1$. Its <strong>probability mass function</strong> (PMF) is $p_X(x) = P(X = x)$. A function $p$ is a PMF on $S$ exactly when $p(x) \ge 0$ for each $x \in S$ and $\sum_{x \in S} p(x) = 1$. Then for any set $B$, $P(X \in B) = \sum_{x \in B \cap S} p(x)$.</p>
</defn>

<p>The CDF of a discrete random variable is $F(x) = \sum_{t \in S,\, t \le x} p(t)$: a step function that is flat between the values in $S$ and jumps by $p(t)$ at each $t \in S$. Some books, Siegrist's among them, call the PMF a "probability density function with respect to counting measure"; it is the same object.</p>

<example id="ex-3.3-min" level="easy" title="the smaller of two dice" check="0.75" origin="Adapted from Siegrist, Probability Measures, Dice exercise" origin-url="https://www.randomservices.org/random/prob/Probability.html#dice2">
<p>Two fair dice are thrown and $U$ is the smaller of the two scores. Find the PMF and CDF of $U$, and $P(U \le 3)$.</p>
<p><strong>Solution.</strong> It is easiest to find $P(U > u)$ first: the minimum exceeds $u$ exactly when both dice exceed $u$, and the dice are independent, so $P(U > u) = \left(\frac{6-u}{6}\right)^2$ for $u = 0, 1, \dots, 6$. Hence for $u \in \{1, \dots, 6\}$
$$F(u) = 1 - \frac{(6-u)^2}{36}, \qquad p(u) = P(U > u-1) - P(U > u) = \frac{(7-u)^2 - (6-u)^2}{36} = \frac{13 - 2u}{36}.$$
So $p(1), \dots, p(6) = \tfrac{11}{36}, \tfrac{9}{36}, \tfrac{7}{36}, \tfrac{5}{36}, \tfrac{3}{36}, \tfrac{1}{36}$, which add to $\tfrac{36}{36}$. Between integers $F$ is constant. Finally $P(U \le 3) = F(3) = 1 - \tfrac{9}{36} = \tfrac34$.</p>
</example>

<figure data-fig="cdf-dice-min" data-caption="The CDF of the minimum of two dice, computed from $F(u) = 1 - (6 - \lfloor u \rfloor)^2/36$ for $0 \le u < 7$, with $F = 0$ below 0 and $F = 1$ from 7 on. Filled dots show the value at each jump (right-continuity); open dots show the left limits. The height of each jump is $p(u)$."></figure>

<h2>Continuous random variables</h2>
<p>For a continuous quantity we spread probability along the line with a density, much as mass is spread along a rod: the density at a point is not itself a probability, but integrating it over an interval gives one.</p>

<defn id="def-pdf" title="continuous random variable, PDF">
<p>$X$ is <strong>(absolutely) continuous</strong> if there is a function $f_X \ge 0$, its <strong>probability density function</strong> (PDF), such that
$$F_X(x) = \int_{-\infty}^{x} f_X(t)\,dt \quad \text{for every } x \in \R.$$
A function $f$ is a PDF exactly when $f(x) \ge 0$ for all $x$ and $\int_{-\infty}^{\infty} f(x)\,dx = 1$.</p>
</defn>

<beyond title="densities and sets of length zero">
<p>A density can be checked against null sets. If $X$ has a density and $N$ is a Borel set of length 0 (Lebesgue measure 0, <tref t="3.1"></tref>), then $P(X \in N) = \int_N f = 0$. So a continuous random variable puts no probability on any set of length zero: not on single points, not on the rational numbers, not on the Cantor set. In measure language, $P_X$ is <strong>absolutely continuous</strong> with respect to Lebesgue measure. The converse also holds (the Radon–Nikodym theorem, stated here without proof): if $P_X(N) = 0$ for every Borel set $N$ of length 0, then $X$ has a density. So "has a PDF" and "gives zero probability to every set of length zero" mean the same thing. It is <em>not</em> enough for $X$ to take uncountably many values, as the next section shows.</p>
</beyond>

<thm id="thm-pdf" title="working with a density">
<p>If $X$ has PDF $f$ and CDF $F$, then</p>
<ol>
<li>$F$ is continuous, so $P(X = a) = 0$ for every $a$, and therefore $P(a < X < b) = P(a \le X \le b) = \int_a^b f(x)\,dx$;</li>
<li>at every point $x$ where $f$ is continuous, $F'(x) = f(x)$.</li>
</ol>
</thm>
<proof sketch>
<p>(1) $F(x) = \int_{-\infty}^x f$ is continuous in $x$ because the integral over a short interval $[x, x+h]$ tends to 0 as $h \to 0$ (here we use that $f$ is integrable; <tref t="1.7"></tref>). By the formula for point probabilities above, $P(X = a) = F(a) - F(a^-) = 0$, so including or excluding endpoints changes nothing, and $P(a < X \le b) = F(b) - F(a) = \int_a^b f$.</p>
<p>(2) This is the fundamental theorem of calculus applied to $F(x) = \int_{-\infty}^x f(t)\,dt$.</p>
</proof>

<p>So the PDF is the slope of the CDF, and the CDF is the area under the PDF. Use the sliders to see both at once.</p>

<figure data-fig="pdf-cdf-area" data-caption="Top: the exponential density $f(t) = \lambda e^{-\lambda t}$, $t > 0$, with the area up to $x$ shaded. Bottom: its CDF $F(x) = 1 - e^{-\lambda x}$. The shaded area always equals the height of the CDF at $x$. Increasing $\lambda$ makes the density taller than 1 near zero, yet the total area stays 1."></figure>

<example id="ex-3.3-density" level="easy" title="constant, CDF, probability, and back" check="11/32" origin="Standard calculation">
<p>$X$ has density $f(x) = c\,x(2 - x)$ for $0 < x < 2$, and 0 elsewhere. Find $c$, the CDF, and $P(\frac12 < X < 1)$. Then recover $f$ from $F$.</p>
<p><strong>Solution.</strong> <em>The constant.</em> $f \ge 0$ on $(0, 2)$ when $c > 0$, and the total area must be 1:
$$1 = c\int_0^2 (2x - x^2)\,dx = c\Big(4 - \frac83\Big) = \frac{4c}{3}, \qquad\text{so}\qquad c = \frac34.$$</p>
<p><em>The CDF.</em> For $0 \le x \le 2$, collect the area up to $x$:
$$F(x) = \int_0^x \frac34(2t - t^2)\,dt = \frac{3x^2 - x^3}{4}.$$
Do not forget the other two pieces: $F(x) = 0$ for $x < 0$ and $F(x) = 1$ for $x > 2$. The pieces join up, since $F(0) = 0$ and $F(2) = \frac{12 - 8}{4} = 1$.</p>
<p><em>The probability.</em> $F(1) = \frac12$ and $F(\frac12) = \frac{3/4 - 1/8}{4} = \frac{5}{32}$, so $P(\frac12 < X < 1) = \frac12 - \frac{5}{32} = \frac{11}{32}$. Whether the endpoints are included does not matter here.</p>
<p><em>Back again.</em> $F'(x) = \frac{6x - 3x^2}{4} = \frac34x(2 - x)$ on $(0, 2)$, which is $f$.</p>
</example>

<example id="ex-3.3-urn" level="gate" title="an urn game with a heavy tail" check="0.25" origin="Adapted from Siegrist, Discrete Distributions, urn game" origin-url="https://www.randomservices.org/random/dist/Discrete.html#urn">
<p>An urn starts with one red and one green ball. At each stage a ball is drawn at random. If it is green the game ends. If it is red, it is put back together with one more red ball, and play continues. Let $X$ be the number of draws. Find the PMF and CDF of $X$, check that the PMF sums to 1, and find $P(X > 3)$.</p>
<p><strong>Solution.</strong> <em>PMF by the multiplication rule.</em> Before draw $k$ the urn holds $k$ red balls and one green ball, $k + 1$ in all. The game lasts exactly $x$ draws if draws $1, \dots, x-1$ are red and draw $x$ is green:
$$P(X = x) = \frac{1}{2}\cdot\frac{2}{3}\cdots\frac{x-1}{x}\cdot\frac{1}{x+1} = \frac{1}{x}\cdot\frac{1}{x+1} = \frac{1}{x(x+1)}, \qquad x = 1, 2, \dots$$
(the product of the red-draw factors telescopes to $\tfrac1x$).</p>
<p><em>It sums to 1.</em> By partial fractions, $\frac{1}{x(x+1)} = \frac1x - \frac1{x+1}$, so $\sum_{x=1}^{n} p(x) = 1 - \frac{1}{n+1} \to 1$.</p>
<p><em>CDF.</em> The same telescoping gives $F(n) = 1 - \frac{1}{n+1}$ for $n = 1, 2, \dots$, constant between integers, and $F(x) = 0$ for $x < 1$.</p>
<p><em>Tail.</em> $P(X > 3) = 1 - F(3) = \frac14$. Directly: the game lasts more than 3 draws exactly when the first three draws are red, with probability $\frac12 \cdot \frac23 \cdot \frac34 = \frac14$.</p>
<p>In general $P(X > n) = \frac{1}{n+1}$: the tail decays slowly. We return to this distribution in <tref t="3.4"></tref>, where it turns out to have an infinite mean.</p>
</example>

<h2>Neither discrete nor continuous</h2>
<p>A CDF can have jumps <em>and</em> rise continuously in between. For example, a claim on an insurance policy might be exactly 0 with probability $0.7$ (no accident), and otherwise follow a continuous distribution. Then $F$ jumps by $0.7$ at 0 and rises smoothly afterwards; $X$ is neither discrete nor continuous. Such distributions are called <strong>mixed</strong>. A point $x$ with $P(X = x) > 0$ is called an <strong>atom</strong> of $X$; here 0 is an atom. (In <tref t="3.1"></tref> the same word was used for the smallest pieces of a σ-algebra.) The interval formulas above still apply, so with a mixed distribution always ask whether an endpoint carries probability.</p>
<example id="ex-3.3-claim" level="easy" title="the insurance claim, with numbers" check="0.3*(1-exp(-1))" origin="Standard calculation">
<p>A claim $X$ (in thousands of rupees) is 0 with probability $0.7$. With probability $0.3$ there is an accident, and then the claim has density $\frac{1}{10}e^{-x/10}$ for $x > 0$. Find the CDF of $X$, $P(X \le 10)$ and $P(0 < X \le 10)$.</p>
<p><strong>Solution.</strong> Split by whether there is an accident (total probability, <tref t="3.2"></tref>). For $x \ge 0$, a claim without an accident is certainly at most $x$, and one with an accident is at most $x$ with probability $1 - e^{-x/10}$:
$$F(x) = 0.7 + 0.3\big(1 - e^{-x/10}\big) = 1 - 0.3e^{-x/10} \ \ (x \ge 0), \quad F(x) = 0 \ \ (x < 0).$$
$F$ jumps from 0 to $0.7$ at $x = 0$ and then rises smoothly to 1.</p>
<p>So $P(X \le 10) = 1 - 0.3e^{-1} \approx 0.890$, while
$$P(0 < X \le 10) = F(10) - F(0) = 0.3(1 - e^{-1}) \approx 0.190.$$
The two differ by the $0.7$ sitting at 0. There is no density that gives this $F$, because a density would give the point 0 probability 0.</p>
</example>

<beyond title="singular distributions">
<p>From here to the end of the remark on the three building blocks. One fact is worth keeping: a continuous CDF does not by itself mean that there is a density.</p>
</beyond>

<p>There is a third, stranger pure type. A discrete law sits on a countable set. A continuous law gives zero probability to every set of length zero. Could a law give zero probability to every single point and yet sit entirely on a set of length zero? It can.</p>

<defn id="def-singular" title="singular distribution">
<p>A random variable $X$ (or its law) is <strong>singular</strong> if $P(X = x) = 0$ for every real $x$, and there is a Borel set $N$ of Lebesgue measure 0 with $P(X \in N) = 1$.</p>
</defn>

<p>Such an $N$ must be uncountable: a countable set of points, each of probability 0, has probability 0. A singular $X$ has a continuous CDF (no jumps, since points have probability 0), yet no density (a density would give the set $N$ probability $\int_N f = 0$, not 1). So "the CDF is continuous" and "there is a PDF" are different statements.</p>
<p><strong>The Cantor distribution.</strong> Toss a fair coin infinitely often. Write digit $d_i = 2$ if toss $i$ is a head and $d_i = 0$ if it is a tail, and form the number written in base 3 as $X = 0.d_1 d_2 d_3 \ldots$, that is, $X = \sum_{i \ge 1} d_i / 3^i$. Its base-3 digits are never 1, so $X$ lies in the Cantor set of <tref t="3.1"></tref>, which has length 0. Each particular sequence of tosses has probability 0, so $P(X = x) = 0$ for every $x$. Hence $X$ is singular. Its CDF, the <strong>Cantor function</strong>, climbs from 0 to 1 continuously, yet is flat on every interval removed in building the Cantor set: on $(\tfrac13, \tfrac23)$, $(\tfrac19, \tfrac29)$, $(\tfrac79, \tfrac89)$, and so on. These flat pieces have total length 1.</p>

<example id="ex-3.3-cantor" level="gate" title="a value of the Cantor function" check="1/3" origin="Adapted from Jagannathan, EE5110 Lecture 11 (Types and CDF), §11.3, and MIT 6.436J Lecture 4, Appendix B" origin-url="https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_lec04/">
<p>Let $X$ have the Cantor distribution just described, with CDF $F$. Find $F(\tfrac13)$, $F(\tfrac23)$ and $F(\tfrac14)$.</p>
<p><strong>Solution.</strong> <em>The first digit.</em> If the first toss is a tail, $d_1 = 0$ and $X \le 0.0222\ldots_3 = \tfrac13$. If it is a head, $d_1 = 2$ and $X \ge 0.2000\ldots_3 = \tfrac23$. So $X$ never lies in $(\tfrac13, \tfrac23)$, and since $P(X = \tfrac13) = 0$,</p>
$$F(\tfrac13) = P(d_1 = 0) = \tfrac12, \qquad F(\tfrac23) = F(\tfrac13) + P(\tfrac13 < X \le \tfrac23) = \tfrac12 + 0 = \tfrac12.$$
<p><em>Self-similarity.</em> Remove the first digit: $X' = 0.d_2 d_3 \ldots$ (base 3) is built from tosses $2, 3, \dots$ in the same way, so it has the same distribution as $X$, and it is independent of toss 1. Also $X = \frac{d_1 + X'}{3}$.</p>
<p><em>Set up two equations.</em> Let $a = F(\tfrac14)$ and $b = F(\tfrac34)$.</p>
<ul>
<li>$X \le \tfrac14$ requires $d_1 = 0$ (otherwise $X \ge \tfrac23$), and then $X = X'/3 \le \tfrac14$ means $X' \le \tfrac34$. So $a = \tfrac12\, b$.</li>
<li>$X \le \tfrac34$ happens if $d_1 = 0$ (then $X \le \tfrac13$ automatically), or if $d_1 = 2$ and $X = \frac{2 + X'}{3} \le \tfrac34$, that is $X' \le \tfrac14$. So $b = \tfrac12 + \tfrac12\, a$.</li>
</ul>
<p><em>Solve.</em> Substituting the first into the second, $b = \tfrac12 + \tfrac14 b$, so $b = \tfrac23$ and $a = \tfrac13$. Hence $F(\tfrac14) = \tfrac13$.</p>
<p>Check with base 3: $\tfrac14 = 0.020202\ldots_3$. Replacing each digit 2 by 1 and reading the result in base 2 gives $0.010101\ldots_2 = \tfrac13$. This is the general rule for points of the Cantor set: the Cantor function turns the base-3 digits 0, 2 into the base-2 digits 0, 1.</p>
</example>

<remark>
<p>Discrete, continuous and singular are the only building blocks. A theorem of measure theory (the Lebesgue decomposition theorem) says that every CDF can be written as $F = \alpha F_d + \beta F_c + \gamma F_s$, with $\alpha, \beta, \gamma \ge 0$ adding to 1, where $F_d$ is discrete, $F_c$ has a density and $F_s$ is singular. The three parts $\alpha F_d$, $\beta F_c$ and $\gamma F_s$ are unique. The insurance claim above has $\alpha = 0.7$, $\beta = 0.3$, $\gamma = 0$. Singular parts never appear in GATE problems; they are here so that "continuous CDF" and "has a PDF" are not confused.</p>
</remark>

<mistake title="treating a density value as a probability">
<p>"$f(0.1) = 2.5$, so the probability is $2.5$." A density can exceed 1. For $X$ uniform on $[0, \tfrac12]$, $f(x) = 2$ on that interval. Only areas under $f$ are probabilities; for a small $h > 0$, $P(x < X \le x + h) \approx f(x)\,h$, which is small.</p>
<p>A related slip: for a discrete or mixed variable, $P(X < a)$ and $P(X \le a)$ can differ. In the dice example, $P(U < 3) = F(2) = \tfrac{20}{36}$ but $P(U \le 3) = \tfrac{27}{36}$. Only for a continuous $X$ can the two be used interchangeably.</p>
</mistake>
`
});
