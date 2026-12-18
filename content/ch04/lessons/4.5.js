/* Lesson 4.5 — Normal and Cauchy distributions. */
GST.addTopic({
  id: '4.5',
  prereqs: ['4.3', '4.4', '3.4', '3.5', '3.6'],
  sources: [
    { label: 'Siegrist, <em>Random Services</em>, Special Distributions › The Normal Distribution: standard normal PDF and its properties (#pdf1, #pdf2), CDF symmetry (#cdf1), moments (#mom1, #mom2, #mom3), MGF and characteristic function (#mgf1), the general normal (#gen, #pdf3, #cdf2, #mgf2), linear transformations and sums (#rel1, #rel2), Computational Exercises',
      url: 'https://www.randomservices.org/random/special/Normal.html',
      note: 'CC BY 2.0. Adapted: the standard and general normal distributions, their moments and MGF, closure under linear maps and sums, the rod-and-hole example.' },
    { label: 'Siegrist, <em>Random Services</em>, Special Distributions › The Cauchy Distribution: PDF, CDF, quantiles (#pdf, #cdf, #qnt), the mean does not exist (#mom), characteristic function (#chf), ratio of normals (#nor), reciprocal (#rcp), location–scale family (#dfn, #cdf2, #qnt2, #chf2), stability under sums (#stb)',
      url: 'https://www.randomservices.org/random/special/Cauchy.html',
      note: 'CC BY 2.0. Adapted: the Cauchy distribution and its properties, the tail and averaging examples.' },
    { label: 'Penn State STAT 414, Lesson 16 Normal Distributions (Def. 16.1; Examples 16.1–16.4; §16.4 the PDF is valid, the MGF, mean and variance; §16.5 Z² is chi-square with 1 degree of freedom)',
      url: 'https://online.stat.psu.edu/stat414/Lesson16.html',
      note: 'CC BY-NC 4.0. Adapted: the IQ example. Second source for the normal density, the standardisation theorem and the normal MGF.' },
    { label: 'Grinstead and Snell, <em>Introduction to Probability</em>, §5.2 Normal Density (pp. 212–213), Cauchy Density and Example 5.11 (pp. 218–219); §6.3, Examples 6.27 and 6.28 (pp. 273–274); §10.3 Cauchy Density (pp. 400–401)',
      url: 'https://math.dartmouth.edu/~prob/prob/prob.pdf',
      note: 'GNU FDL. Second source for the normal density, the mean and variance of the normal, the Cauchy density, the nonexistence of its mean and the Cauchy average.' },
    { label: 'Krishna Jagannathan, EE5110 Probability Foundations for Electrical Engineers (IIT Madras; NPTEL course 108106083), lecture notes: Lecture 11 Random Variables: Types and CDF, §11.2.2 examples 3 and 4 (Gaussian and Cauchy; the name Erf for the standard normal CDF; heavy tails); Lecture 16, Example 1 (Z² is chi-square); Lecture 20, the examples after (20.3) (a discrete variable with undefined mean); Lecture 21, Examples 2–4 (normal moments; one-sided and two-sided Cauchy); Lecture 22, Example 6 (normal variance); Lecture 25, Examples 25.3 and 25.4 and Remark 2; Lecture 26, Examples 2 and 3 and Theorem 26.3 (inversion)',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated; rewritten. Source for the notes on infinite and undefined means, the MGF finite only at 0, the duality proof and the contour-integral box; a further source for the normal moments, MGF and characteristic function.' }
  ],
  body: String.raw`
<motivation>
<p>Measure the same length many times and the readings scatter around the true value: most close to it, a few far away, the errors roughly symmetric. Add up many small independent effects, as the binomial count adds up Bernoulli trials, and the histogram takes the same bell shape. That shape is the normal distribution. The central limit theorem (<tref t="6.5"></tref>) will explain why it appears so often; this topic studies the distribution itself.</p>
<p>The Cauchy distribution looks similar at a glance: symmetric, bell-shaped, centred at 0. But its tails are so heavy that it has no mean, and averaging Cauchy observations does not reduce their spread at all. It is the standard warning that a symmetric bell is not automatically well behaved.</p>
</motivation>

<h2>The standard normal distribution</h2>

<defn id="def-stdnormal" title="standard normal distribution">
<p>A random variable $Z$ has the <strong>standard normal distribution</strong>, written $Z \sim N(0, 1)$, if it has density
$$\phi(z) = \frac{1}{\sqrt{2\pi}}\,e^{-z^2/2}, \qquad z \in \mathbb{R}.$$
Its CDF is written $\Phi(z) = \int_{-\infty}^z \phi(u)\,du$. There is no formula for $\Phi$ in elementary functions, so its values come from tables or software.</p>
<p>(Jagannathan's notes call $\Phi$ the "error function" and write it $\text{Erf}(x)$. Most books and software reserve $\operatorname{erf}$ for a different function, $\operatorname{erf}(x) = 2\Phi(x\sqrt2) - 1$. Check which one a formula means before using it.)</p>
</defn>

<thm id="thm-stdnormal" title="the standard normal distribution">
<ol>
<li>$\int_{-\infty}^\infty e^{-z^2/2}\,dz = \sqrt{2\pi}$, so $\phi$ is a density.</li>
<li>$\phi$ is symmetric about 0, increases on $(-\infty, 0]$ and decreases on $[0, \infty)$, and has inflection points at $\pm 1$. Hence $\Phi(-z) = 1 - \Phi(z)$ and $\Phi(0) = \tfrac12$.</li>
<li>$E(Z^{2n+1}) = 0$ and $E(Z^{2n}) = 1 \cdot 3 \cdot 5 \cdots (2n - 1) = \dfrac{(2n)!}{2^n\,n!}$ for $n = 0, 1, 2, \dots$ In particular $E(Z) = 0$, $\Var(Z) = 1$ and $E(Z^4) = 3$.</li>
<li>$M_Z(t) = e^{t^2/2}$ for every real $t$, and the characteristic function is $e^{-t^2/2}$.</li>
</ol>
</thm>
<proof>
<p>(1) Let $I = \int_{-\infty}^\infty e^{-z^2/2}\,dz$. Then $I^2 = \iint e^{-(x^2 + y^2)/2}\,dx\,dy$ over the plane. In polar coordinates, $dx\,dy = r\,dr\,d\theta$, so
$$I^2 = \int_0^{2\pi}\int_0^\infty e^{-r^2/2}\,r\,dr\,d\theta = 2\pi\big[-e^{-r^2/2}\big]_0^\infty = 2\pi,$$
and $I = \sqrt{2\pi}$ because $I > 0$. (Penn State, Lesson 16, §16.4, gives the same argument in detail.)</p>
<p>(2) $\phi'(z) = -z\phi(z)$ and $\phi''(z) = (z^2 - 1)\phi(z)$. For the CDF, substitute $u \mapsto -u$: $\Phi(-z) = \int_z^\infty \phi(u)\,du = 1 - \Phi(z)$.</p>
<p>(3) All moments are finite, since $|z|^n e^{-z^2/2}$ is integrable. Odd moments vanish by symmetry. For the even ones, integrate by parts using $\phi' = -z\phi$:
$$E(Z^{n+1}) = \int z^n \cdot z\phi(z)\,dz = \big[-z^n\phi(z)\big]_{-\infty}^\infty + n\int z^{n-1}\phi(z)\,dz = n\,E(Z^{n-1}).$$
Starting from $E(Z^0) = 1$ this gives $E(Z^2) = 1$, $E(Z^4) = 3$, and in general $E(Z^{2n}) = (2n-1)(2n-3)\cdots 1$.</p>
<p>(4) Complete the square: $tz - \frac{z^2}{2} = \frac{t^2}{2} - \frac{(z - t)^2}{2}$, so $E(e^{tZ}) = e^{t^2/2}\int \phi(z - t)\,dz = e^{t^2/2}$. Replacing $t$ by $it$ is justified because the MGF is finite everywhere (<tref t="3.5"></tref>).</p>
</proof>

<h2>The general normal distribution</h2>

<defn id="def-normal" title="normal distribution">
<p>Let $\mu \in \mathbb{R}$ and $\sigma > 0$. A random variable $X$ has the <strong>normal distribution</strong> with mean $\mu$ and variance $\sigma^2$, written $X \sim N(\mu, \sigma^2)$, if $X = \mu + \sigma Z$ with $Z \sim N(0, 1)$; equivalently, if $X$ has density
$$f(x) = \frac{1}{\sigma\sqrt{2\pi}}\exp\Big[-\frac12\Big(\frac{x - \mu}{\sigma}\Big)^2\Big], \qquad x \in \mathbb{R}.$$
The second parameter is the <em>variance</em>: $N(100, 16^2)$ has standard deviation 16.</p>
</defn>

<thm id="thm-normal" title="the normal distribution">
<p>Let $X \sim N(\mu, \sigma^2)$.</p>
<ol>
<li>(Standardisation.) $\dfrac{X - \mu}{\sigma} \sim N(0, 1)$, so $P(X \le x) = \Phi\Big(\dfrac{x - \mu}{\sigma}\Big)$ and the $p$-quantile of $X$ is $\mu + \sigma\Phi^{-1}(p)$.</li>
<li>$E(X) = \mu$, $\Var(X) = \sigma^2$, $E[(X - \mu)^{2n}] = \sigma^{2n}\cdot 1 \cdot 3 \cdots (2n-1)$, and $M_X(t) = \exp\big(\mu t + \tfrac12\sigma^2t^2\big)$.</li>
<li>If $a \in \mathbb{R}$ and $b \ne 0$, then $a + bX \sim N(a + b\mu,\, b^2\sigma^2)$.</li>
<li>If $X_1, \dots, X_n$ are independent with $X_i \sim N(\mu_i, \sigma_i^2)$ and $c_1, \dots, c_n$ are constants, not all 0, then
$$c_1X_1 + \cdots + c_nX_n \sim N\Big(\sum_i c_i\mu_i,\ \sum_i c_i^2\sigma_i^2\Big).$$</li>
<li>$Z^2$ has the chi-square distribution with 1 degree of freedom, that is, $\text{Gamma}(\tfrac12, 2)$ (<tref t="4.4"></tref>).</li>
</ol>
</thm>
<proof>
<p>(1) and (2): $X = \mu + \sigma Z$, so $P(X \le x) = P(Z \le (x - \mu)/\sigma)$, $E(X) = \mu$, $\Var(X) = \sigma^2$, $(X - \mu)^{2n} = \sigma^{2n}Z^{2n}$, and $M_X(t) = e^{\mu t}M_Z(\sigma t)$.</p>
<p>(3) $M_{a + bX}(t) = e^{at}M_X(bt) = \exp\big((a + b\mu)t + \tfrac12 b^2\sigma^2 t^2\big)$, the MGF of $N(a + b\mu, b^2\sigma^2)$; an MGF finite everywhere determines the distribution (<tref t="3.5"></tref>).</p>
<p>(4) By independence the MGFs multiply: $\prod_i \exp\big(c_i\mu_i t + \tfrac12 c_i^2\sigma_i^2 t^2\big) = \exp\big(t\sum_i c_i\mu_i + \tfrac12 t^2\sum_i c_i^2\sigma_i^2\big)$.</p>
<p>(5) For $y > 0$, $P(Z^2 \le y) = 2\Phi(\sqrt y) - 1$; differentiating gives the density $\frac{1}{\sqrt{y}}\phi(\sqrt y) = \frac{1}{\sqrt{2\pi}}y^{-1/2}e^{-y/2}$, which is the $\text{Gamma}(\tfrac12, 2)$ density because $\Gamma(\tfrac12) = \sqrt\pi$.</p>
</proof>

<p>Part (4) is the most used fact about normal variables: <em>sums and differences of independent normals are normal</em>, and the mean and variance follow from the usual rules. Note the squares $c_i^2$: a difference $X_1 - X_2$ has variance $\sigma_1^2 + \sigma_2^2$, not $\sigma_1^2 - \sigma_2^2$.</p>

<figure data-fig="normal-cauchy"><figcaption>The $N(0, 1)$ density (solid) and the Cauchy density with location 0 and scale $b$ (dashed). With $b = 1$ the Cauchy density is lower at the centre but much higher in the tails; the readout compares $P(|X| > 3)$.</figcaption></figure>

<example id="ex-4.5-iq" level="easy" title="IQ scores" check="1 - Phi(2.5)" origin="Adapted from Penn State STAT 414, Lesson 16, §16.2 Finding Normal Probabilities, Examples 16.2 and 16.3" origin-url="https://online.stat.psu.edu/stat414/Lesson16.html">
<p>IQ scores are $N(100, 16^2)$. Find the probability that a randomly chosen person has an IQ below 90, above 140, and between 92 and 114.</p>
<p><strong>Solution.</strong> Standardise with $z = (x - 100)/16$:
$$P(X < 90) = \Phi(-0.625) = 1 - \Phi(0.625) \approx 0.2660,$$
$$P(X > 140) = 1 - \Phi(2.5) \approx 0.0062,$$
$$P(92 < X < 114) = \Phi(0.875) - \Phi(-0.5) \approx 0.8092 - 0.3085 = 0.5007.$$
Penn State rounds the $z$-values to two decimals ($-0.63$ and $0.88$) before using a table, and gets $0.2643$ and $0.5021$; the differences come from that rounding.</p>
</example>

<example id="ex-4.5-rod" level="gate" title="a rod and a hole" check="Phi(-0.01/sqrt(0.000013))" origin="Adapted from Siegrist, The Normal Distribution, Computational Exercises (the rod and hole)" origin-url="https://www.randomservices.org/random/special/Normal.html">
<p>The radius $X$ of a rod is $N(1, 0.002^2)$ cm and the radius $Y$ of the hole it must fit into is $N(1.01, 0.003^2)$ cm, independently. Find the probability that the rod is too big for the hole.</p>
<p><strong>Solution.</strong> The rod is too big when $D = Y - X < 0$. By part (4) with $c = (1, -1)$,
$$D \sim N\big(1.01 - 1,\ 0.003^2 + 0.002^2\big) = N(0.01,\ 0.000013),$$
so $\text{sd}(D) = \sqrt{0.000013} \approx 0.003606$ and
$$P(D < 0) = \Phi\Big(\frac{0 - 0.01}{0.003606}\Big) = \Phi(-2.774) \approx 0.0028.$$
Subtracting the variances instead would give $\text{sd}(D) = \sqrt{0.000005} \approx 0.00224$ and $P(D < 0) = \Phi(-4.47) \approx 0.000004$, about 700 times too small.</p>
</example>

<h2>The Cauchy distribution</h2>

<p>Shine a light from a point one unit away from a long wall, at an angle chosen uniformly between $-\pi/2$ and $\pi/2$. The point where the beam hits the wall has the density $\frac{1}{\pi(1 + x^2)}$ (Grinstead and Snell, Example 5.11; the beam example of <tref t="3.6"></tref> is the same experiment).</p>

<defn id="def-cauchy" title="Cauchy distribution">
<p>A random variable $X$ has the <strong>standard Cauchy distribution</strong> if it has density
$$g(x) = \frac{1}{\pi(1 + x^2)}, \qquad x \in \mathbb{R}.$$
For $a \in \mathbb{R}$ and $b > 0$, $a + bX$ has the <strong>Cauchy distribution</strong> with location $a$ and scale $b$, with density $\dfrac{b}{\pi\big(b^2 + (x - a)^2\big)}$.</p>
</defn>

<thm id="thm-cauchy" title="the Cauchy distribution">
<p>Let $X$ be standard Cauchy.</p>
<ol>
<li>$P(X \le x) = \dfrac12 + \dfrac{1}{\pi}\arctan x$. The quartiles are $-1$, $0$, $1$; for location $a$ and scale $b$ they are $a - b$, $a$, $a + b$.</li>
<li>$E(X)$ does not exist, even as $+\infty$ or $-\infty$: $E(X^+) = E(X^-) = \infty$. So $X$ has no variance and no MGF (other than at $t = 0$).</li>
<li>The characteristic function is $e^{-|t|}$; for location $a$ and scale $b$ it is $e^{iat - b|t|}$.</li>
<li>If $X_1, \dots, X_n$ are independent with the Cauchy distribution (location $a$, scale $b$), then their average $\bar X_n = \frac1n(X_1 + \cdots + X_n)$ has the same Cauchy distribution.</li>
<li>$1/X$ is standard Cauchy. If $Z, W$ are independent $N(0, 1)$, then $Z/W$ is standard Cauchy.</li>
</ol>
</thm>
<proof sketch>
<p>(1) $\int_{-\infty}^x \frac{du}{\pi(1 + u^2)} = \frac1\pi\big[\arctan u\big]_{-\infty}^x = \frac1\pi\arctan x + \frac12$. Solving $F(x) = \frac14, \frac34$ gives $\tan(\mp\frac\pi4) = \mp 1$.</p>
<p>(2) $E(X^+) = \int_0^\infty \frac{x\,dx}{\pi(1 + x^2)} = \frac{1}{2\pi}\big[\ln(1 + x^2)\big]_0^\infty = \infty$, and $E(X^-) = \infty$ by symmetry. An expectation is defined only when at least one of $E(X^+)$, $E(X^-)$ is finite (<tref t="3.4"></tref>).</p>
<p>(3) The integral $\int e^{itx}\frac{dx}{\pi(1 + x^2)}$ is computed by contour integration (Siegrist, #chf, gives the details; the case $b = 1$ was used in <tref t="3.5"></tref>). The general case follows from $E\big(e^{it(a + bX)}\big) = e^{iat}E\big(e^{i(bt)X}\big)$.</p>
<p>(4) By independence the characteristic function of $X_1 + \cdots + X_n$ is $e^{inat - nb|t|}$, so that of $\bar X_n$ is $e^{ina(t/n) - nb|t/n|} = e^{iat - b|t|}$, and a characteristic function determines the distribution (<tref t="3.5"></tref>).</p>
<p>(5) The map $x \mapsto 1/x$ carries the density $\frac{1}{\pi(1+x^2)}$ to $\frac{1}{y^2}\cdot\frac{1}{\pi(1 + 1/y^2)} = \frac{1}{\pi(1 + y^2)}$. The ratio of normals needs the joint distribution of $(Z, W)$; Siegrist (#nor) proves it, and Chapter 5 returns to it.</p>
</proof>

<p><strong>Infinite mean or no mean?</strong> Part (2) is sharper than "the mean is infinite". Compare the <em>one-sided</em> (half-)Cauchy variable $|X|$, with density $\frac{2}{\pi(1 + x^2)}$ for $x \ge 0$. It is non-negative, so its expectation is always defined, and it equals
$$E|X| = \int_0^\infty \frac{2x\,dx}{\pi(1 + x^2)} = \frac1\pi\Big[\ln(1 + x^2)\Big]_0^\infty = +\infty.$$
That is a legitimate value: $|X|$ has mean $+\infty$. For $X$ itself, $E(X) = E(X^+) - E(X^-)$ would be $\infty - \infty$, which has no value, so $E(X)$ is <em>undefined</em> (Jagannathan, Lecture 21, Examples 3 and 4). The same thing happens for discrete variables. If $P(X = k) = \frac{3}{\pi^2 k^2}$ for $k = \pm1, \pm2, \dots$, then $E(X^+) = E(X^-) = \frac{3}{\pi^2}\sum_{k \ge 1}\frac1k = \infty$, and $E(X)$ is undefined too (Lecture 20).</p>

<p><strong>An MGF that says nothing.</strong> The Cauchy MGF is finite only at $t = 0$: for $t > 0$ the factor $e^{tx}$ beats the polynomial decay of the density as $x \to \infty$, and for $t < 0$ the same happens as $x \to -\infty$ (Jagannathan, Lecture 25, Example 25.4). The Cauchy distribution with scale 2, and the discrete variable just above, have the same property. So three different distributions have the same "MGF", equal to 1 at 0 and $+\infty$ everywhere else. This does not contradict the uniqueness theorem of <tref t="3.5"></tref>, which needs the MGF to be finite on an open interval around 0. Jagannathan's notes pose this as an exercise in the remark after Example 25.4. The characteristic function has no such gap: it exists for every distribution, and it does tell these three apart.</p>

<p><strong>A second proof of (3), without contour integrals.</strong> Jagannathan (Lecture 26, after Example 2) suggests a "Fourier duality trick". Start from the standard Laplace density $g(x) = \frac12 e^{-|x|}$ of <tref t="4.3"></tref>. Its characteristic function is a real integral, because the density is even and the sine part cancels. Integrating by parts twice,
$$\varphi_g(t) = \int_{-\infty}^\infty \tfrac12 e^{-|x|}\cos(tx)\,dx = \int_0^\infty e^{-x}\cos(tx)\,dx = \frac{1}{1 + t^2}.$$
This is integrable over the real line, so the Fourier inversion formula (Jagannathan, Lecture 26, Theorem 26.3) recovers the density from it:
$$\tfrac12 e^{-|x|} = \frac{1}{2\pi}\int_{-\infty}^\infty e^{-itx}\,\frac{1}{1 + t^2}\,dt.$$
The theorem gives this at every $x \ne 0$, where $g$ is differentiable. Both sides are continuous in $x$, so it holds at $x = 0$ as well. Multiply by 2 and rename the variables ($x$ becomes $t$, and $t$ becomes $-x$):
$$e^{-|t|} = \int_{-\infty}^\infty e^{itx}\,\frac{1}{\pi(1 + x^2)}\,dx = \varphi_X(t).$$
The two distributions swap roles: twice the Laplace density is the Cauchy characteristic function, and $\pi$ times the Cauchy density is the Laplace characteristic function.</p>

<beyond title="the Cauchy characteristic function by contour integration">
<p>This is the direct computation that Jagannathan (Lecture 26, Example 2) and Siegrist (#chf) point to. It uses the residue theorem of complex analysis, which is not part of the syllabus.</p>
<p>Fix $t > 0$ and let $h(z) = \dfrac{e^{itz}}{\pi(1 + z^2)}$ for complex $z$. It has simple poles at $z = \pm i$. For $R > 1$, integrate $h$ around the closed path made of the segment $[-R, R]$ and the upper half-circle $C_R$ of radius $R$. Only the pole $z = i$ lies inside, and since $1 + z^2 = (z - i)(z + i)$, its residue is $\dfrac{e^{it \cdot i}}{\pi \cdot 2i} = \dfrac{e^{-t}}{2\pi i}$. The residue theorem gives
$$\int_{-R}^{R} h(x)\,dx + \int_{C_R} h(z)\,dz = 2\pi i \cdot \frac{e^{-t}}{2\pi i} = e^{-t}.$$
On $C_R$, write $z = x + iy$ with $y \ge 0$. Then $|e^{itz}| = e^{-ty} \le 1$ (this is where $t > 0$ is used) and $|1 + z^2| \ge R^2 - 1$. So
$$\Big|\int_{C_R} h(z)\,dz\Big| \le \pi R \cdot \frac{1}{\pi(R^2 - 1)} \to 0 \quad (R \to \infty),$$
and $\varphi_X(t) = \int_{-\infty}^\infty h(x)\,dx = e^{-t}$. For $t < 0$, close the path in the lower half-plane instead, where $|e^{itz}| \le 1$ again. The path now runs clockwise around the pole $z = -i$, which gives $e^{t}$. At $t = 0$ the value is 1. Together, $\varphi_X(t) = e^{-|t|}$.</p>
<p>Treating $i$ as a real number does not work here, unlike for the exponential in <tref t="4.3"></tref>: the function $\frac{e^{itx}}{\pi(1 + x^2)}$ has no elementary antiderivative, and the answer $e^{-|t|}$ is not even differentiable at 0. That kink is the characteristic-function view of the missing mean. A finite mean would make $\varphi_X$ differentiable at 0, with $\varphi_X'(0) = iE(X)$ (<tref t="3.5"></tref>).</p>
</beyond>

<example id="ex-4.5-tail" level="easy" title="how heavy is the Cauchy tail?" check="1/2 - atan(3)/pi" origin="Adapted from Siegrist, The Cauchy Distribution, distribution and quantile functions (#cdf, #qnt)" origin-url="https://www.randomservices.org/random/special/Cauchy.html#cdf">
<p>Let $X$ be standard Cauchy and $Z \sim N(0, 1)$. Both have median 0 and are symmetric. Compare $P(X > 3)$ with $P(Z > 3)$, and compare the interquartile ranges.</p>
<p><strong>Solution.</strong> From the CDF,
$$P(X > 3) = \frac12 - \frac{1}{\pi}\arctan 3 \approx 0.5 - 0.3976 = 0.1024,$$
while $P(Z > 3) = 1 - \Phi(3) \approx 0.00135$: the Cauchy variable exceeds 3 about 76 times as often. Yet the Cauchy interquartile range is $1 - (-1) = 2$, only a little wider than the normal one, $2\Phi^{-1}(0.75) \approx 1.349$. The difference between the two distributions lies almost entirely in the tails.</p>
</example>

<example id="ex-4.5-average" level="gate" title="averaging does not help" check="1/2" origin="Adapted from Siegrist, The Cauchy Distribution, stability (#stb); Grinstead and Snell, §10.3 Cauchy Density (pp. 400–401)" origin-url="https://www.randomservices.org/random/special/Cauchy.html#stb">
<p>A measuring device returns the true value plus an error that is standard Cauchy. Readings are independent. Find $P(|\bar X_n - \text{true value}| > 1)$ for the average of $n$ readings, and compare with errors that are $N(0, 1)$.</p>
<p><strong>Solution.</strong> By part (4), the average error $\bar X_n$ is standard Cauchy for every $n$. So
$$P(|\bar X_n| > 1) = 2\Big(\frac12 - \frac1\pi\arctan 1\Big) = 2\Big(\frac12 - \frac14\Big) = \frac12,$$
whether $n = 1$ or $n = 1000$. With $N(0, 1)$ errors, $\bar X_n \sim N(0, 1/n)$ by the normal theorem, so $P(|\bar X_n| > 1) = 2\big(1 - \Phi(\sqrt n)\big)$, which is $0.317$ for $n = 1$ and below $10^{-6}$ for $n = 25$. The law of large numbers (<tref t="6.4"></tref>) needs a finite mean, and the Cauchy distribution has none.</p>
</example>

<p><strong>Practice from the Jagannathan notes.</strong> The Chapter 3 exercises page has Exercise <a href="#/exercises/3/jx-26-1">L26.1</a> (the square of a normal variable, through its characteristic function), with a worked solution.</p>

<mistake title="a symmetric density need not have mean 0">
<p>Symmetry gives $E(X) = 0$ only if $E(X)$ exists. For the standard Cauchy density, $\int_{-R}^{R}\frac{x\,dx}{\pi(1 + x^2)} = 0$ for every $R$, which tempts one to say the mean is 0. But $\int_{-R}^{2R}\frac{x\,dx}{\pi(1 + x^2)} = \frac{1}{2\pi}\ln\frac{1 + 4R^2}{1 + R^2} \to \frac{\ln 4}{2\pi}$, a different limit. An improper integral whose value depends on how the limits go to infinity does not exist. Check $E|X| < \infty$ first; only then use symmetry.</p>
</mistake>

`
});
