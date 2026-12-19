/* Lesson 4.4 — Gamma distribution, beta distributions of the first and second kinds. */
GST.addTopic({
  id: '4.4',
  prereqs: ['4.3', '3.4', '3.5', '3.6'],
  sources: [
    { label: 'Siegrist, <em>Random Services</em>, Special Distributions › The Gamma Distribution: the gamma function (#dfn1, #gam1, #gam2, #stir), the standard gamma PDF (#pdf1, #pdf2), moments and MGF (#mom1, #mom2, #mgf), scale family (#dfn4), sums (#rel2), Computational Exercise',
      url: 'https://www.randomservices.org/random/special/Gamma.html',
      note: 'CC BY 2.0. Adapted: the gamma function and distribution, their moments, sums, and the device-lifetime example.' },
    { label: 'Siegrist, <em>Random Services</em>, Special Distributions › The Beta Distribution: the beta function (#bet1, #gam, #fac), the PDF and its shape (#pdf), special CDFs and the quantile exercise (#cdf), moments (#mom, #mea), relation to the gamma distribution (#gam1)',
      url: 'https://www.randomservices.org/random/special/Beta.html',
      note: 'CC BY 2.0. Adapted: the beta function and distribution, its moments, the quartile example.' },
    { label: 'Siegrist, <em>Random Services</em>, Special Distributions › The Beta Prime Distribution: definition from the beta distribution (#dfn), PDF and CDF (#pdf, #cdf), moments (#mom), reciprocals, ratios of gamma variables and the F distribution (Related Distributions)',
      url: 'https://www.randomservices.org/random/special/BetaPrime.html',
      note: 'CC BY 2.0. Adapted: the beta distribution of the second kind and its properties.' },
    { label: 'Penn State STAT 414, Lesson 15, §15.4–15.8 (the gamma distribution as the waiting time for the α-th event; Def. 15.2 the gamma function; Def. 15.3 the gamma distribution, its MGF, mean and variance; Example 15.4; Def. 15.4 the chi-square distribution)',
      url: 'https://online.stat.psu.edu/stat414/Lesson15.html',
      note: 'CC BY-NC 4.0. Adapted: the derivation of the gamma CDF from the Poisson process and the fuel-pump example. Second source for the gamma distribution.' },
    { label: 'Penn State STAT 414, Lesson 23, §23.2 Beta Distribution (the beta density from two independent gamma variables)',
      url: 'https://online.stat.psu.edu/stat414/Lesson23.html',
      note: 'CC BY-NC 4.0. Second source for the beta density and its link with the gamma distribution.' },
    { label: 'MIT OpenCourseWare, 18.440 Probability and Random Variables (Spring 2014), Lecture 21 More Continuous Random Variables (the gamma function, the gamma distribution as a Poisson-process waiting time, the beta distribution, B(a, b) = Γ(a)Γ(b)/Γ(a + b), mean a/(a + b))',
      url: 'https://ocw.mit.edu/courses/18-440-probability-and-random-variables-spring-2014/b99adcc166c4d7cb2a8c09f8f7020f90_MIT18_440S14_Lecture21.pdf',
      note: 'CC BY-NC-SA 4.0. Second source for the gamma function, the gamma and beta distributions and the beta function identity.' },
    { label: 'MIT OpenCourseWare, 9.07 Statistics for Brain and Cognitive Science (Fall 2016), Lecture 5, Example 5.6 (X + Y and X/(X + Y) for independent gamma variables)',
      url: 'https://ocw.mit.edu/courses/9-07-statistics-for-brain-and-cognitive-science-fall-2016/465d9b59c4a6e31593abac4c5dcd63ca_MIT9_07F16_lec5.pdf',
      note: 'CC BY-NC-SA 4.0. Second source for the beta distribution of X/(X + Y).' },
    { label: 'Krishna Jagannathan, EE5110 Probability Foundations for Electrical Engineers (IIT Madras; NPTEL course 108106083), lecture notes: Lecture 15 Sums of Random Variables, Example 15.3 and equation (15.7) (sums of exponentials, the Erlang density), equation (15.8) and Example 15.4 with the radioactive-source application (a geometric sum of exponentials)',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated; rewritten. Source for the theorem on geometric sums of exponentials and the detector example; second source for sums of exponentials with equal and unequal rates.' },
    { label: 'Siegrist, <em>Random Services</em>, Expected Value › Conditional Expected Value, Examples and Applications: Random Sums of Random Variables (the moment generating function H ∘ G of a random sum)',
      url: 'https://www.randomservices.org/random/expect/Conditional.html',
      note: 'CC BY 2.0. Second source for the geometric-sum theorem, through the MGF of a random sum.' }
  ],
  body: String.raw`
<motivation>
<p>The exponential distribution of <tref t="4.3"></tref> is the waiting time for the first event of a Poisson process. How long until the fifth event? A machine has a spare part: how long do the original and the spare last together? Such sums of exponential waiting times have the <em>gamma</em> distribution.</p>
<p>A second question is about proportions. What fraction of a day's rainfall comes before noon? What fraction of a mixture is one ingredient? A quantity confined to $[0, 1]$ needs a flexible family of densities on that interval: the <em>beta distribution of the first kind</em>. Turning a proportion $U$ into odds, $U/(1 - U)$, gives a variable on $(0, \infty)$ with the <em>beta distribution of the second kind</em>. Two special functions, the gamma function and the beta function, supply the normalising constants for all three.</p>
</motivation>

<h2>The gamma function</h2>

<p>The exponential moments $\int_0^\infty x^n e^{-x}\,dx = n!$ (<tref t="4.3"></tref>) make sense when $n$ is not an integer. This defines a function that extends the factorial.</p>

<defn id="def-gammafn" title="gamma function">
<p>For $\alpha > 0$, the <strong>gamma function</strong> is
$$\Gamma(\alpha) = \int_0^\infty x^{\alpha - 1}e^{-x}\,dx.$$
The integral converges for every $\alpha > 0$: near 0 the integrand is at most $x^{\alpha - 1}$, which is integrable on $(0, 1]$ because $\alpha - 1 > -1$, and for large $x$ it is at most $e^{-x/2}$ times a bounded function. It diverges for $\alpha \le 0$.</p>
</defn>

<thm id="thm-gammafn" title="properties of the gamma function">
<ol>
<li>$\Gamma(\alpha + 1) = \alpha\,\Gamma(\alpha)$ for $\alpha > 0$.</li>
<li>$\Gamma(1) = 1$, so $\Gamma(n) = (n - 1)!$ for $n = 1, 2, \dots$</li>
<li>$\Gamma\big(\tfrac12\big) = \sqrt{\pi}$, and for $n = 1, 2, \dots$
$$\Gamma\big(n + \tfrac12\big) = \frac{1 \cdot 3 \cdots (2n - 1)}{2^n}\sqrt{\pi}.$$</li>
</ol>
</thm>
<proof>
<p>(1) Integrate by parts with $u = x^\alpha$, $dv = e^{-x}dx$: $\Gamma(\alpha + 1) = \big[-x^\alpha e^{-x}\big]_0^\infty + \alpha\int_0^\infty x^{\alpha - 1}e^{-x}\,dx = \alpha\Gamma(\alpha)$, since the boundary term vanishes at both ends.</p>
<p>(2) $\Gamma(1) = \int_0^\infty e^{-x}\,dx = 1$; then apply (1) repeatedly.</p>
<p>(3) Substitute $x = z^2/2$, $dx = z\,dz$: $\Gamma\big(\tfrac12\big) = \int_0^\infty \frac{\sqrt2}{z}e^{-z^2/2}z\,dz = \sqrt2\int_0^\infty e^{-z^2/2}\,dz = \sqrt2 \cdot \frac{\sqrt{2\pi}}{2} = \sqrt\pi$, using $\int_{-\infty}^\infty e^{-z^2/2}\,dz = \sqrt{2\pi}$, which is proved in <tref t="4.5"></tref>. Then apply (1) $n$ times: $\Gamma\big(n + \tfrac12\big) = \big(n - \tfrac12\big)\big(n - \tfrac32\big)\cdots\tfrac12\,\Gamma\big(\tfrac12\big)$.</p>
</proof>

<p>For example, $\Gamma\big(\tfrac52\big) = \tfrac32 \cdot \tfrac12\sqrt\pi = \tfrac34\sqrt\pi \approx 1.329$. For large arguments, Stirling's formula $\Gamma(x + 1) \approx (x/e)^x\sqrt{2\pi x}$ gives the size of $\Gamma$ (Siegrist, #stir).</p>

<example id="ex-4.4-gints" level="easy" title="integrals by recognition" check="3/8" origin="Standard calculation">
<p>Evaluate $\displaystyle\int_0^\infty x^3e^{-2x}\,dx$ and $\displaystyle\int_0^\infty \sqrt x\,e^{-3x}\,dx$.</p>
<p><strong>Solution.</strong> Substituting $y = cx$ in $\int_0^\infty x^{\alpha-1}e^{-cx}\,dx$ gives the pattern
$$\int_0^\infty x^{\alpha - 1}e^{-cx}\,dx = \frac{\Gamma(\alpha)}{c^\alpha}, \qquad \alpha, c > 0.$$
Read $\alpha$ as <em>one more</em> than the power of $x$.</p>
<p>First integral: the power is 3, so $\alpha = 4$, and $c = 2$: $\frac{\Gamma(4)}{2^4} = \frac{3!}{16} = \frac38$.</p>
<p>Second integral: the power is $\frac12$, so $\alpha = \frac32$, and $c = 3$. With $\Gamma(\frac32) = \frac12\Gamma(\frac12) = \frac{\sqrt\pi}{2}$,
$$\frac{\Gamma(3/2)}{3^{3/2}} = \frac{\sqrt\pi}{2\cdot 3\sqrt3} = \frac{\sqrt\pi}{6\sqrt3} \approx 0.1706.$$
Integrating the first by parts three times gives the same; for the second, integration by parts never ends.</p>
</example>

<h2>The gamma distribution</h2>

<p>Dividing the integrand in the definition of $\Gamma(\alpha)$ by $\Gamma(\alpha)$ gives a density on $(0, \infty)$. Stretching it by a scale factor gives the whole family.</p>

<defn id="def-gamma" title="gamma distribution">
<p>Let $\alpha > 0$ (the <strong>shape</strong>) and $\theta > 0$ (the <strong>scale</strong>). A random variable $X$ has the <strong>gamma distribution</strong>, written $X \sim \text{Gamma}(\alpha, \theta)$, if it has density
$$f(x) = \frac{1}{\Gamma(\alpha)\,\theta^\alpha}\,x^{\alpha - 1}e^{-x/\theta}, \qquad x > 0.$$
The <strong>rate</strong> $\lambda = 1/\theta$ is often used instead; the density is then $\frac{\lambda^\alpha}{\Gamma(\alpha)}x^{\alpha - 1}e^{-\lambda x}$. With $\alpha = 1$ the gamma distribution is $\text{Exp}(\lambda)$. With $\theta = 2$ and $\alpha = r/2$ it is the <strong>chi-square distribution</strong> with $r$ degrees of freedom, studied in <tref t="5.7"></tref>.</p>
<p>(Siegrist writes $k$ and $b$ for the shape and scale; Penn State writes $\alpha$ and $\theta$; MIT 18.440 uses the shape $\alpha$ and the rate $\lambda$.)</p>
</defn>

<thm id="thm-gamma" title="the gamma distribution">
<p>Let $X \sim \text{Gamma}(\alpha, \theta)$.</p>
<ol>
<li>$E(X^s) = \theta^s\,\dfrac{\Gamma(\alpha + s)}{\Gamma(\alpha)}$ for $s > -\alpha$. In particular $E(X) = \alpha\theta$ and $\Var(X) = \alpha\theta^2$.</li>
<li>$M_X(t) = (1 - \theta t)^{-\alpha}$ for $t < 1/\theta$.</li>
<li>If $X_1 \sim \text{Gamma}(\alpha_1, \theta)$ and $X_2 \sim \text{Gamma}(\alpha_2, \theta)$ are independent, with the <em>same</em> scale, then $X_1 + X_2 \sim \text{Gamma}(\alpha_1 + \alpha_2, \theta)$. So the sum of $n$ independent $\text{Exp}(\lambda)$ variables is $\text{Gamma}(n, 1/\lambda)$.</li>
<li>(Poisson link.) If $\alpha = n$ is a positive integer and $\lambda = 1/\theta$, then for $t > 0$
$$P(X > t) = \sum_{j=0}^{n-1} e^{-\lambda t}\frac{(\lambda t)^j}{j!} = P\big(N \le n - 1\big), \qquad N \sim \text{Poisson}(\lambda t).$$</li>
</ol>
</thm>
<proof>
<p>(1) Substitute $x = \theta y$:
$$E(X^s) = \frac{1}{\Gamma(\alpha)\theta^\alpha}\int_0^\infty x^{s + \alpha - 1}e^{-x/\theta}\,dx = \frac{\theta^s}{\Gamma(\alpha)}\int_0^\infty y^{s + \alpha - 1}e^{-y}\,dy = \theta^s\frac{\Gamma(\alpha + s)}{\Gamma(\alpha)},$$
which is finite exactly when $\alpha + s > 0$. With $s = 1, 2$ and $\Gamma(\alpha + 2) = (\alpha + 1)\alpha\Gamma(\alpha)$: $E(X) = \alpha\theta$, $E(X^2) = \alpha(\alpha + 1)\theta^2$, so $\Var(X) = \alpha\theta^2$.</p>
<p>(2) $E(e^{tX}) = \frac{1}{\Gamma(\alpha)\theta^\alpha}\int_0^\infty x^{\alpha - 1}e^{-x(1/\theta - t)}\,dx$. For $t < 1/\theta$ the substitution $y = x(1/\theta - t)$ turns this into $\frac{1}{\theta^\alpha}(1/\theta - t)^{-\alpha} = (1 - \theta t)^{-\alpha}$; for $t \ge 1/\theta$ the integral diverges.</p>
<p>(3) The MGFs multiply: $(1 - \theta t)^{-\alpha_1}(1 - \theta t)^{-\alpha_2} = (1 - \theta t)^{-(\alpha_1 + \alpha_2)}$, the MGF of $\text{Gamma}(\alpha_1 + \alpha_2, \theta)$, and an MGF finite near 0 determines the distribution (<tref t="3.5"></tref>). $\text{Exp}(\lambda)$ is $\text{Gamma}(1, 1/\lambda)$.</p>
<p>(4) By (3), $X$ has the distribution of the time $T_n$ of the $n$-th event in a Poisson process with rate $\lambda$, a sum of $n$ independent exponential gaps. $T_n > t$ exactly when fewer than $n$ events occur in $[0, t]$, and that count is $\text{Poisson}(\lambda t)$. Penn State (Lesson 15, §15.4) runs this argument the other way: it starts from the Poisson count, finds the CDF of $T_n$, and differentiates to get the gamma density.</p>
</proof>

<example id="ex-4.4-moments" level="gate" title="from two moments to everything else" check="480" origin="Standard calculation">
<p>$X$ has a gamma distribution with mean 6 and variance 12. Find its shape and scale, its density, $E(X^3)$, $E(1/X)$ and the distribution of $X + Y$, where $Y$ is exponential with mean 2, independent of $X$.</p>
<p><strong>Solution.</strong> <em>Parameters.</em> $\alpha\theta = 6$ and $\alpha\theta^2 = 12$. Divide: $\theta = \frac{12}{6} = 2$, and then $\alpha = 3$. The density is $\frac{1}{\Gamma(3)\,2^3}x^2e^{-x/2} = \frac{x^2e^{-x/2}}{16}$ for $x > 0$.</p>
<p><em>Third moment.</em> Part (1) with $s = 3$: $\frac{\Gamma(6)}{\Gamma(3)} = 5\cdot 4\cdot 3 = 60$, so $E(X^3) = 2^3\cdot 60 = 480$.</p>
<p><em>A negative moment.</em> The formula holds for $s > -\alpha = -3$, so $s = -1$ is allowed: $E(1/X) = 2^{-1}\frac{\Gamma(2)}{\Gamma(3)} = \frac12\cdot\frac12 = \frac14$. Compare $1/E(X) = \frac16$.</p>
<p><em>The sum.</em> $Y$ is $\text{Gamma}(1, 2)$, which has the same scale 2, so part (3) applies: the shapes add and $X + Y \sim \text{Gamma}(4, 2)$. If $Y$ had any other mean the sum would not be gamma.</p>
</example>

<p><strong>Same rate, or different rates?</strong> Part (3) needs a common scale. Jagannathan (Lecture 15, Example 15.3) adds two independent exponentials directly, using the convolution formula $f_Z(z) = \int f_{X_1}(x)\,f_{X_2}(z - x)\,dx$ for the density of a sum of independent variables, which <tref t="5.4"></tref> proves. For $X_1 \sim \text{Exp}(\mu_1)$ and $X_2 \sim \text{Exp}(\mu_2)$, the integrand vanishes unless $0 < x < z$, so
$$f_{X_1 + X_2}(z) = \int_0^z \mu_1 e^{-\mu_1 x}\,\mu_2 e^{-\mu_2(z - x)}\,dx = \begin{cases} \dfrac{\mu_1\mu_2}{\mu_2 - \mu_1}\big(e^{-\mu_1 z} - e^{-\mu_2 z}\big), & \mu_1 \ne \mu_2, \\[2mm] \mu^2 z\,e^{-\mu z}, & \mu_1 = \mu_2 = \mu. \end{cases}$$
With equal rates this is $\text{Gamma}(2, 1/\mu)$, as part (3) says, and repeating the convolution gives the density $\frac{\mu^n z^{n-1}e^{-\mu z}}{(n-1)!}$ of a sum of $n$ independent $\text{Exp}(\mu)$ variables, which Jagannathan calls the <strong>Erlang</strong>$(n, \mu)$ density. It is the gamma density with integer shape. With unequal rates the sum is not gamma at all.</p>

<example id="ex-4.4-unequal" level="easy" title="two stages with different rates" check="(3*exp(-1)-exp(-3))/2" origin="Standard calculation">
<p>A repair has two independent stages, with exponential times of rates 1 and 3 per hour. Find the density of the total time $Z$ and $P(Z > 1)$.</p>
<p><strong>Solution.</strong> The rates differ, so use the first line of the formula with $\mu_1 = 1$, $\mu_2 = 3$:
$$f_Z(z) = \frac{1\cdot 3}{3 - 1}\big(e^{-z} - e^{-3z}\big) = \frac32\big(e^{-z} - e^{-3z}\big), \qquad z > 0.$$
Check: $\int_0^\infty f_Z = \frac32\big(1 - \frac13\big) = 1$. Integrating from 1 to $\infty$,
$$P(Z > 1) = \frac32\Big(e^{-1} - \frac{e^{-3}}{3}\Big) = \frac{3e^{-1} - e^{-3}}{2} \approx 0.527.$$
The mean is $1 + \frac13 = \frac43$ hours, by linearity.</p>
<p>At $z = 0$ the density is 0, although each stage on its own has its largest density there: a short total needs <em>both</em> stages to be short.</p>
</example>

<figure data-fig="gamma-shape"><figcaption>The $\text{Gamma}(\alpha, 1)$ density. For $\alpha < 1$ it is unbounded at 0, for $\alpha = 1$ it is exponential, for $\alpha > 1$ it rises to a peak at $\alpha - 1$ and becomes more symmetric as $\alpha$ grows. The vertical line marks the mean $\alpha$.</figcaption></figure>

<example id="ex-4.4-device" level="easy" title="a device lifetime" check="13*exp(-3)" origin="Adapted from Siegrist, The Gamma Distribution, Computational Exercise" origin-url="https://www.randomservices.org/random/special/Gamma.html">
<p>The lifetime $X$ of a device, in hours, is gamma with shape $\alpha = 4$ and scale $\theta = 100$. Find the probability that it lasts more than 300 hours, and its mean and standard deviation.</p>
<p><strong>Solution.</strong> The shape is an integer, so use the Poisson link with $\lambda t = 300/100 = 3$:
$$P(X > 300) = e^{-3}\Big(1 + 3 + \frac{9}{2} + \frac{27}{6}\Big) = 13e^{-3} \approx 0.6472.$$
The mean is $\alpha\theta = 400$ hours and the standard deviation is $\sqrt{\alpha}\,\theta = 200$ hours.</p>
</example>

<example id="ex-4.4-pumps" level="gate" title="a pump and its spare" check="1 - 1.5*exp(-0.5)" origin="Adapted from Penn State STAT 414, Lesson 15, §15.7 A Gamma Example, Example 15.4" origin-url="https://online.stat.psu.edu/stat414/Lesson15.html">
<p>A spacecraft has two fuel pumps: one active, one in reserve that switches on when the first fails. A mission needs fuel pumped for 50 hours. Pump failures follow a Poisson process with one failure per 100 hours on average. What is the probability that the system does not last the 50 hours?</p>
<p><strong>Solution.</strong> The system fails at the second failure, so its lifetime $Y$ is the sum of two independent $\text{Exp}(1/100)$ lifetimes, which is $\text{Gamma}(2, 100)$ with density $\frac{1}{100^2}\,y\,e^{-y/100}$. By the Poisson link with $\lambda t = 50/100 = \tfrac12$,
$$P(Y < 50) = 1 - P(Y > 50) = 1 - e^{-1/2}\Big(1 + \frac12\Big) \approx 1 - 0.9098 = 0.0902.$$
Penn State reaches the same number by integrating the density by parts. With one pump only, the failure probability would be $1 - e^{-1/2} \approx 0.393$; the spare cuts it by more than three quarters, to about 23% of that.</p>
</example>

<mistake title="shape-scale or shape-rate?">
<p>"$X \sim \text{Gamma}(2, 3)$" means mean $2 \times 3 = 6$ if 3 is the scale, and mean $2/3$ if 3 is the rate. Many textbooks use the scale (Penn State, Siegrist); many GATE questions write the density with a rate $\lambda$, as $\frac{\lambda^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\lambda x}$. Read the density, not the label, and check: the exponent of $e$ is $-x/\text{scale} = -\text{rate}\cdot x$. A second slip is adding gamma variables with <em>different</em> scales: $\text{Exp}(1) + \text{Exp}(2)$ is not gamma, since its MGF $\frac{1}{1-t}\cdot\frac{2}{2-t}$ is not of the form $(1 - \theta t)^{-\alpha}$.</p>
</mistake>

<h3>A random number of exponential waits</h3>

<p>Part (3) adds a <em>fixed</em> number of exponential times. Suppose instead that the number of terms is random and geometric. The answer is again exponential, and the proof shows how the Poisson link in part (4) earns its keep.</p>

<thm id="thm-geom-sum-exp" title="a geometric sum of exponentials">
<p>Let $X_1, X_2, \dots$ be independent $\text{Exp}(\mu)$ variables, and let $N$ be geometric on $\{1, 2, \dots\}$ with parameter $p \in (0, 1]$, so $P(N = k) = p(1-p)^{k-1}$, independent of the $X_i$. Then
$$S = X_1 + X_2 + \cdots + X_N \sim \text{Exp}(p\mu).$$</p>
</thm>
<proof>
<p><em>First proof, through the CDF</em> (Jagannathan, Lecture 15, Example 15.4). Write $S_k = X_1 + \cdots + X_k$ and $q = 1 - p$. Splitting by the value of $N$, and using that $N$ is independent of $S_k$, gives $P(S \le x) = \sum_{k \ge 1}P(N = k)\,P(S_k \le x)$, the same step as in the random-sum theorem of <tref t="3.5"></tref>. By part (4) of the theorem above, $P(S_k \le x) = 1 - \sum_{n=0}^{k-1}e^{-\mu x}\frac{(\mu x)^n}{n!}$ for $x \ge 0$. So
$$P(S \le x) = 1 - e^{-\mu x}\sum_{k \ge 1}pq^{k-1}\sum_{n=0}^{k-1}\frac{(\mu x)^n}{n!}.$$
Every term is non-negative, so the order of summation may be swapped. For fixed $n$ the index $k$ runs over $k \ge n + 1$, and $\sum_{k \ge n+1}pq^{k-1} = q^n$. Hence
$$P(S \le x) = 1 - e^{-\mu x}\sum_{n \ge 0}\frac{(q\mu x)^n}{n!} = 1 - e^{-\mu x}e^{q\mu x} = 1 - e^{-p\mu x}.$$</p>
<p><em>Second proof, through MGFs.</em> The random-sum theorem holds for MGFs as well as PGFs: $M_S(t) = G_N\big(M_X(t)\big)$ wherever the right side is finite (Siegrist, Conditional Expected Value, Random Sums; the proof is the one in <tref t="3.5"></tref>). Here $G_N(s) = \frac{ps}{1 - qs}$ for $|s| < 1/q$ and $M_X(t) = \frac{\mu}{\mu - t}$ for $t < \mu$. For $t < p\mu$ we have $q M_X(t) < 1$, and
$$M_S(t) = \frac{p\mu/(\mu - t)}{1 - q\mu/(\mu - t)} = \frac{p\mu}{\mu - t - q\mu} = \frac{p\mu}{p\mu - t},$$
the MGF of $\text{Exp}(p\mu)$. An MGF finite near 0 determines the distribution.</p>
</proof>

<p>As a check, $E(S) = E(N)E(X_1) = \frac1p\cdot\frac1\mu$, the mean of $\text{Exp}(p\mu)$. The result is the continuous partner of the splitting theorem in <tref t="4.2"></tref>. Thinning a Poisson stream of events, by keeping each one independently with probability $p$, leaves a Poisson stream at rate $p\mu$, and the gaps in such a stream are exponential.</p>

<example id="ex-4.4-detector" level="gate" title="a detector that misses particles" check="exp(-1)" origin="Adapted from Jagannathan, EE5110 Lecture 15, the radioactive-source application after Example 15.4" origin-url="https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm">
<p>A radioactive source emits particles with independent $\text{Exp}(\lambda)$ gaps between emissions, where $\lambda = 10$ per minute. A detector registers each emission with probability $p = 0.3$, independently of everything else. Find the distribution of the time between two successive detections, its mean, and the probability that it exceeds 20 seconds.</p>
<p><strong>Solution.</strong> Start at a detection. The next detection is the first registered emission among the following ones, so the number $N$ of emissions up to and including it is geometric with parameter $p$, independent of the gaps. The time to it is $S = X_1 + \cdots + X_N$ with $X_i \sim \text{Exp}(10)$. By the theorem, $S \sim \text{Exp}(p\lambda) = \text{Exp}(3)$ per minute. Its mean is $\frac13$ minute, 20 seconds, and
$$P\Big(S > \tfrac13\Big) = e^{-3 \cdot \frac13} = e^{-1} \approx 0.3679.$$
A common wrong answer is $\text{Gamma}$ with shape $\frac{1}{p}$: the expected number of terms is $\frac1p$, but replacing a random number of terms by its mean does not give the right distribution.</p>
</example>

<h2>The beta function and the beta distribution of the first kind</h2>

<defn id="def-betafn" title="beta function">
<p>For $a, b > 0$, the <strong>beta function</strong> is
$$B(a, b) = \int_0^1 u^{a - 1}(1 - u)^{b - 1}\,du.$$
It is finite because the integrand behaves like $u^{a-1}$ near 0 and like $(1 - u)^{b-1}$ near 1, and both exponents exceed $-1$. The substitution $u \mapsto 1 - u$ shows $B(a, b) = B(b, a)$.</p>
</defn>

<thm id="thm-betafn" title="the beta function and the gamma function">
<p>For $a, b > 0$, $\;B(a, b) = \dfrac{\Gamma(a)\Gamma(b)}{\Gamma(a + b)}$. In particular $B(j, k) = \dfrac{(j-1)!\,(k-1)!}{(j + k - 1)!}$ for positive integers $j, k$.</p>
</thm>
<proof sketch>
<p>Write $\Gamma(a)\Gamma(b) = \int_0^\infty\int_0^\infty x^{a-1}y^{b-1}e^{-(x+y)}\,dx\,dy$ and change variables to $s = x + y$, $u = x/(x + y)$, so $x = su$, $y = s(1 - u)$, with Jacobian $s$. The double integral factorises:
$$\Gamma(a)\Gamma(b) = \int_0^\infty s^{a+b-1}e^{-s}\,ds\int_0^1 u^{a-1}(1-u)^{b-1}\,du = \Gamma(a + b)\,B(a, b).$$
The rule for changing variables in a double integral, with the Jacobian, is in <tref t="1.10"></tref>; Siegrist (The Beta Distribution, #gam) gives the details.</p>
</proof>

<example id="ex-4.4-bints" level="easy" title="beta integrals" check="1/280" origin="Standard calculation">
<p>Evaluate $\displaystyle\int_0^1 x^4(1 - x)^3\,dx$ and $\displaystyle\int_0^1\sqrt{\frac{x}{1 - x}}\,dx$.</p>
<p><strong>Solution.</strong> Each parameter is one more than the power. First: $a = 5$, $b = 4$, so
$$B(5, 4) = \frac{4!\,3!}{8!} = \frac{24\cdot 6}{40320} = \frac{1}{280}.$$
Expanding $(1 - x)^3$ and integrating four terms gives the same, with more room for mistakes.</p>
<p>Second: $x^{1/2}(1 - x)^{-1/2}$ has $a = \frac32$ and $b = \frac12$. The integrand is unbounded at 1, but $b > 0$, so the integral converges:
$$B\big(\tfrac32, \tfrac12\big) = \frac{\Gamma(\frac32)\,\Gamma(\frac12)}{\Gamma(2)} = \frac{\frac{\sqrt\pi}{2}\cdot\sqrt\pi}{1} = \frac\pi2.$$</p>
</example>

<defn id="def-beta" title="beta distribution of the first kind">
<p>Let $a, b > 0$. A random variable $X$ has the <strong>beta distribution</strong> (of the first kind), written $X \sim \text{Beta}(a, b)$, if it has density
$$f(x) = \frac{1}{B(a, b)}\,x^{a-1}(1 - x)^{b-1}, \qquad 0 < x < 1.$$
$\text{Beta}(1, 1)$ is the uniform distribution $U(0, 1)$.</p>
</defn>

<thm id="thm-beta" title="the beta distribution">
<p>Let $X \sim \text{Beta}(a, b)$.</p>
<ol>
<li>$E(X^k) = \dfrac{B(a + k, b)}{B(a, b)}$ for $k \ge 0$; for integers $k$ this is
$$E(X^k) = \frac{a(a+1)\cdots(a+k-1)}{(a+b)(a+b+1)\cdots(a+b+k-1)}.$$</li>
<li>$E(X) = \dfrac{a}{a + b}$ and $\Var(X) = \dfrac{ab}{(a + b)^2(a + b + 1)}$.</li>
<li>$1 - X \sim \text{Beta}(b, a)$.</li>
<li>If $a > 1$ and $b > 1$, the density rises and then falls, with mode $\dfrac{a - 1}{a + b - 2}$.</li>
<li>$\text{Beta}(a, 1)$ has CDF $x^a$ and $\text{Beta}(1, b)$ has CDF $1 - (1 - x)^b$ on $[0, 1]$.</li>
</ol>
</thm>
<proof>
<p>(1) $E(X^k) = \frac{1}{B(a,b)}\int_0^1 x^{a+k-1}(1-x)^{b-1}\,dx = \frac{B(a+k,b)}{B(a,b)}$. By the previous theorem this is $\frac{\Gamma(a+k)}{\Gamma(a)}\cdot\frac{\Gamma(a+b)}{\Gamma(a+b+k)}$, and $\Gamma(a+k)/\Gamma(a) = a(a+1)\cdots(a+k-1)$ by repeated use of $\Gamma(\alpha+1) = \alpha\Gamma(\alpha)$.</p>
<p>(2) $E(X) = \frac{a}{a+b}$ and $E(X^2) = \frac{a(a+1)}{(a+b)(a+b+1)}$. Then
$$\Var(X) = \frac{a(a+1)(a+b) - a^2(a+b+1)}{(a+b)^2(a+b+1)} = \frac{ab}{(a+b)^2(a+b+1)}.$$</p>
<p>(3) The density of $1 - X$ at $y$ is $f(1 - y) = \frac{1}{B(a,b)}(1-y)^{a-1}y^{b-1}$, and $B(a, b) = B(b, a)$.</p>
<p>(4) $f'(x)$ is a positive multiple of $x^{a-2}(1-x)^{b-2}\big[(a - 1) - (a + b - 2)x\big]$, which changes sign from $+$ to $-$ at $\frac{a-1}{a+b-2}$.</p>
<p>(5) For $b = 1$: $B(a, 1) = 1/a$ and $\int_0^x a u^{a-1}\,du = x^a$. The case $a = 1$ follows from (3).</p>
</proof>

<example id="ex-4.4-beta42" level="easy" title="one beta density, start to finish" check="13/16" origin="Standard calculation">
<p>The fraction $X$ of a day's calls that come before noon has density $c\,x^3(1 - x)$ on $(0, 1)$. Find $c$, the mean, variance and mode, and $P(X > \frac12)$.</p>
<p><strong>Solution.</strong> The powers are 3 and 1, so $X \sim \text{Beta}(4, 2)$ and $c = \frac{1}{B(4, 2)} = \frac{5!}{3!\,1!} = 20$.</p>
<p>From the theorem,
$$E(X) = \frac46 = \frac23, \qquad \Var(X) = \frac{4\cdot 2}{6^2\cdot 7} = \frac{2}{63}, \qquad \text{mode} = \frac{4 - 1}{4 + 2 - 2} = \frac34.$$</p>
<p>With integer parameters the CDF is a polynomial: $F(x) = \int_0^x 20(u^3 - u^4)\,du = 5x^4 - 4x^5$. So
$$P(X > \tfrac12) = 1 - \Big(\frac5{16} - \frac18\Big) = \frac{13}{16} = 0.8125.$$</p>
</example>

<figure data-fig="beta-shape"><figcaption>The $\text{Beta}(a, b)$ density. Equal parameters give a density symmetric about $\tfrac12$; $a < b$ pushes mass towards 0. Parameters below 1 make the density unbounded at an endpoint. The vertical line marks the mean $a/(a + b)$.</figcaption></figure>

<example id="ex-4.4-quartiles" level="easy" title="quartiles of a beta distribution" check="1 - 2**(-1/3)" origin="Adapted from Siegrist, The Beta Distribution, the quantile exercise after #cdf (case a = 1, b = 3)" origin-url="https://www.randomservices.org/random/special/Beta.html#cdf">
<p>Let $X \sim \text{Beta}(1, 3)$. Find the median, the quartiles and the interquartile range, and compare the median with the mean.</p>
<p><strong>Solution.</strong> By part (5), $F(x) = 1 - (1 - x)^3$, so the quantile function is $F^{-1}(p) = 1 - (1 - p)^{1/3}$. Hence
$$q_1 = 1 - (3/4)^{1/3} \approx 0.0914, \qquad \text{median} = 1 - 2^{-1/3} \approx 0.2063, \qquad q_3 = 1 - (1/4)^{1/3} \approx 0.3700,$$
and the interquartile range is about $0.2786$. The mean is $\frac{1}{1 + 3} = 0.25$, above the median, as expected for a density that decreases from 0.</p>
</example>

<thm id="thm-gamma-beta" title="beta from two gamma variables">
<p>Let $X \sim \text{Gamma}(a, \theta)$ and $Y \sim \text{Gamma}(b, \theta)$ be independent, with the same scale. Then
$$\frac{X}{X + Y} \sim \text{Beta}(a, b), \qquad \frac{X}{Y} \sim \text{Beta}_2(a, b) \text{ (defined below)},$$
and $X/(X + Y)$ is independent of $X + Y$.</p>
</thm>
<proof sketch>
<p>This is the change of variables in the proof sketch of the beta-function identity, applied to the joint density of $(X, Y)$: the joint density of $(S, U) = (X + Y, X/(X + Y))$ factorises into a $\text{Gamma}(a + b, \theta)$ density in $s$ times a $\text{Beta}(a, b)$ density in $u$. Factorisation gives both the distribution of $U$ and independence (MIT 9.07, Lecture 5, Example 5.6; Penn State, Lesson 23, §23.2). Then $X/Y = U/(1 - U)$. Chapter 5 gives the full argument.</p>
</proof>

<example id="ex-4.4-share" level="gate" title="a share of the total time" check="3/4" origin="Standard calculation">
<p>A job has three independent stages, each exponential with the same mean. Find the probability that the first two stages together take more than half of the total time.</p>
<p><strong>Solution.</strong> Let $\theta$ be the common mean, $X$ the time of the first two stages and $Y$ that of the third. Then $X \sim \text{Gamma}(2, \theta)$ and $Y \sim \text{Gamma}(1, \theta)$ are independent with the same scale.</p>
<p>By the theorem the share $U = \frac{X}{X + Y}$ is $\text{Beta}(2, 1)$, with CDF $u^2$. So
$$P\big(U > \tfrac12\big) = 1 - \frac14 = \frac34.$$</p>
<p>The unknown mean $\theta$ has disappeared: a ratio of times does not depend on the unit. The expected share is $\frac{2}{2 + 1} = \frac23$, as symmetry among the three stages suggests.</p>
</example>

<p>Another use of the theorem: if $T_1$ and $T_2$ are the times to the first and second events of a Poisson process, the fraction $T_1/T_2$ of the waiting time spent before the first event is $\text{Beta}(1, 1)$, that is, uniform on $(0, 1)$: the first event is equally likely to fall anywhere before the second.</p>

<h2>The beta distribution of the second kind</h2>

<p>A proportion $U$ in $(0, 1)$ can be turned into the odds $U/(1 - U)$, which take every value in $(0, \infty)$. The odds of a beta proportion give the second family.</p>

<defn id="def-beta2" title="beta distribution of the second kind">
<p>Let $a, b > 0$. A random variable $X > 0$ has the <strong>beta distribution of the second kind</strong> (also called the <strong>beta prime</strong> or inverted beta distribution), written $X \sim \text{Beta}_2(a, b)$, if it has density
$$f(x) = \frac{1}{B(a, b)}\,\frac{x^{a-1}}{(1 + x)^{a+b}}, \qquad x > 0.$$</p>
</defn>

<thm id="thm-beta2" title="the beta distribution of the second kind">
<p>Let $a, b > 0$.</p>
<ol>
<li>If $U \sim \text{Beta}(a, b)$, then $X = \dfrac{U}{1 - U} \sim \text{Beta}_2(a, b)$; conversely, if $X \sim \text{Beta}_2(a, b)$, then $\dfrac{X}{1 + X} \sim \text{Beta}(a, b)$. In parts (2)–(4), $X \sim \text{Beta}_2(a, b)$.</li>
<li>$E(X^t) = \dfrac{B(a + t, b - t)}{B(a, b)}$ for $-a < t < b$, and $E(X^t) = \infty$ for $t \ge b$. So $E(X) = \dfrac{a}{b - 1}$ if $b > 1$, and $\Var(X) = \dfrac{a(a + b - 1)}{(b - 1)^2(b - 2)}$ if $b > 2$.</li>
<li>$1/X \sim \text{Beta}_2(b, a)$.</li>
<li>$\dfrac{b}{a}X$ has the $F$ distribution with $2a$ and $2b$ degrees of freedom, which is studied in <tref t="5.7"></tref>.</li>
</ol>
</thm>
<proof>
<p>(1) The map $u \mapsto x = u/(1 - u)$ is increasing from $(0, 1)$ onto $(0, \infty)$, with inverse $u = x/(1 + x)$ and $du/dx = (1 + x)^{-2}$. By the change of variables formula (<tref t="3.6"></tref>), the density of $X$ is
$$\frac{1}{B(a,b)}\Big(\frac{x}{1+x}\Big)^{a-1}\Big(\frac{1}{1+x}\Big)^{b-1}\frac{1}{(1+x)^2} = \frac{1}{B(a,b)}\,\frac{x^{a-1}}{(1+x)^{a+b}}.$$</p>
<p>(2) With $X = U/(1 - U)$, $E(X^t) = \frac{1}{B(a,b)}\int_0^1 u^{a+t-1}(1-u)^{b-t-1}\,du$, which is $B(a+t, b-t)/B(a,b)$ when both exponents exceed $-1$, that is $-a < t < b$, and diverges otherwise. With $t = 1$, $\frac{\Gamma(a+1)\Gamma(b-1)}{\Gamma(a)\Gamma(b)} = \frac{a}{b-1}$; with $t = 2$, $E(X^2) = \frac{a(a+1)}{(b-1)(b-2)}$, and subtracting $E(X)^2$ gives the variance.</p>
<p>(3) $1/X = (1 - U)/U$ and $1 - U \sim \text{Beta}(b, a)$.</p>
<p>(4) This is a scale change of the density in (1) compared with the $F$ density; see Siegrist, The Beta Prime Distribution, Related Distributions.</p>
</proof>

<example id="ex-4.4-odds" level="gate" title="moments from the first kind" check="5/9" origin="Standard calculation">
<p>$X$ has density $\dfrac{20x}{(1 + x)^6}$ for $x > 0$. Name its distribution and find $E(X)$, $\Var(X)$ and $P(X \le 1)$.</p>
<p><strong>Solution.</strong> <em>Match.</em> The power of $x$ is $a - 1 = 1$, so $a = 2$; the power in the denominator is $a + b = 6$, so $b = 4$. The constant agrees: $\frac{1}{B(2, 4)} = \frac{5!}{1!\,3!} = 20$. So $X \sim \text{Beta}_2(2, 4)$.</p>
<p><em>Moments.</em> $b = 4 > 2$, so both formulas apply:
$$E(X) = \frac{2}{4 - 1} = \frac23, \qquad \Var(X) = \frac{2(2 + 4 - 1)}{(4 - 1)^2(4 - 2)} = \frac{10}{18} = \frac59.$$
Moments exist only below order $b = 4$; the fourth is infinite.</p>
<p><em>Probability.</em> Go back to the first kind: $X \le 1$ exactly when $U = \frac{X}{1 + X} \le \frac12$, with $U \sim \text{Beta}(2, 4)$, so
$$P(X \le 1) = \int_0^{1/2} 20u(1 - u)^3\,du = \frac{13}{16} \approx 0.813.$$
(With $v = 1 - u$ this is $20\int_{1/2}^1(v^3 - v^4)\,dv = 20\big(\frac{15}{64} - \frac{31}{160}\big)$.)</p>
</example>

<example id="ex-4.4-ratio" level="gate" title="the ratio of two exponential times" check="1" origin="Adapted from Siegrist, The Beta Prime Distribution (#dfn, #cdf, #mom: the standard case a = b = 1, and the ratio of independent standard gamma variables)" origin-url="https://www.randomservices.org/random/special/BetaPrime.html#dfn">
<p>Let $Y$ and $Z$ be independent $\text{Exp}(1)$ variables and $X = Y/Z$. Find the distribution of $X$, its CDF and its median, and decide whether $E(X)$ is finite.</p>
<p><strong>Solution.</strong> $\text{Exp}(1) = \text{Gamma}(1, 1)$, so by the gamma–beta theorem $X \sim \text{Beta}_2(1, 1)$, with density $\frac{1}{B(1,1)}\frac{1}{(1+x)^2} = \frac{1}{(1+x)^2}$ since $B(1, 1) = 1$. Its CDF is
$$F(x) = \int_0^x \frac{du}{(1+u)^2} = 1 - \frac{1}{1+x} = \frac{x}{1+x}, \qquad x > 0,$$
so the median solves $\frac{x}{1+x} = \frac12$: it is $1$. This also follows from symmetry, since $1/X = Z/Y$ has the same distribution as $X$ by part (3). But $E(X) = \infty$: part (2) needs $b > 1$, and directly $\int_0^\infty \frac{x}{(1+x)^2}\,dx$ diverges like $\int^\infty \frac{dx}{x}$. A ratio of two well-behaved waiting times can have an infinite mean.</p>
</example>

<deeper title="why the beta family fits proportions so well">
<p>The two parameters of $\text{Beta}(a, b)$ act like counts. By part (2) of the beta theorem, the mean is $a/(a+b)$, and the variance $\frac{ab}{(a+b)^2(a+b+1)}$ shrinks like $1/(a+b)$ as $a + b$ grows with $a/(a+b)$ fixed. In Bayesian statistics this is made precise: if an unknown success probability has a $\text{Beta}(a, b)$ prior and $k$ successes are seen in $n$ Bernoulli trials, the posterior is $\text{Beta}(a + k, b + n - k)$ (Siegrist, The Beta Distribution; MIT 18.440, Lecture 21).</p>
</deeper>
`
});
