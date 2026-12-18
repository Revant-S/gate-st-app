/* Chapter 4 quiz: 37 questions, every topic covered, no repeats from the topic quizzes.
   Some questions apply results proved in the lessons (for example q7, q8, q18, q19). Fifteen are GATE ST questions (2021-2026); their answers match the
   official keys (see verification/log.md). Questions 1-15 are ordered roughly from easy
   to GATE level. Questions 16-20 and 23 are adapted from Jagannathan's EE5110 notes, and
   question 20 is marked scope: 'beyond' (outside the GATE ST syllabus). Questions 21-28
   are GATE questions and one Jagannathan exercise, again roughly from easy to hard.
   Questions 29-37 are adapted from the exercises on Module 4 of the NPTEL course
   111105035 (IIT Kharagpur); their answers match the course's official hints, two of
   which contain misprints that the solutions point out. */
(function () {
  var JAG = 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm';
  var P21 = 'https://gate2027.iitm.ac.in/static/doc/download/2021/st_2021.pdf';
  var P22 = 'https://gate2027.iitm.ac.in/static/doc/download/2022/st_2022.pdf';
  var P23 = 'https://gate2027.iitm.ac.in/static/doc/download/2023/st_2023.pdf';
  var P24 = 'https://gate2027.iitm.ac.in/static/doc/download/2024/ST24S6.pdf';
  var P25 = 'https://gate2027.iitm.ac.in/static/doc/download/2025/ST2025.pdf';
  var P26 = 'https://gate2027.iitm.ac.in/static/doc/download/2026/QPs/ST.pdf';
  var NPT = 'https://archive.nptel.ac.in/content/storage2/courses/111105035/Assignment_and_Solutions_Module%204.pdf';
  var NPO = 'Adapted from NPTEL course 111105035, Advanced Engineering Mathematics (IIT Kharagpur), Exercises on Module 4: Probability and Statistics, ';

  GST.addQuiz({
    id: 'chapter:4',
    questions: [
      {
        id: 'ch4-q1', type: 'mcq', topic: '4.1',
        origin: 'Adapted from Siegrist, Random Services, The Binomial Distribution, Famous Problems (#fam4)',
        originUrl: 'https://www.randomservices.org/random/bernoulli/Binomial.html#fam4',
        stem: String.raw`<p>Which is more likely: at least one 6 in 4 throws of a fair die (event $A$), or at least one double 6 in 24 throws of a pair of fair dice (event $B$)?</p>`,
        options: [
          { t: String.raw`$A$: $P(A) \approx 0.518$ and $P(B) \approx 0.491$`, ok: true,
            why: String.raw`$P(A) = 1 - (5/6)^4 \approx 0.5177$ and $P(B) = 1 - (35/36)^{24} \approx 0.4914$.` },
          { t: String.raw`$B$: $P(B) \approx 0.518$ and $P(A) \approx 0.491$`,
            why: String.raw`The two values are swapped. Compute each as one minus the probability of no success.` },
          { t: String.raw`They are equally likely, since $4 \times \tfrac16 = 24 \times \tfrac1{36} = \tfrac23$`,
            why: String.raw`$np$ is the <em>expected number</em> of successes, not the probability of at least one. The probability is $1 - (1 - p)^n$, which is not linear in $n$.` },
          { t: String.raw`$A$, with $P(A) = \tfrac23$`,
            why: String.raw`$\tfrac23$ is the expected number of 6s, $4 \times \tfrac16$, not a probability of at least one.` }
        ],
        solution: String.raw`<p>The number of 6s in 4 throws is $\text{Bin}(4, \tfrac16)$ and the number of double 6s in 24 throws of two dice is $\text{Bin}(24, \tfrac1{36})$ (<tref t="4.1"></tref>). Using complements,
$$P(A) = 1 - \Big(\frac56\Big)^4 \approx 0.5177, \qquad P(B) = 1 - \Big(\frac{35}{36}\Big)^{24} \approx 0.4914.$$
So $A$ is more likely, although both have the same expected number of successes $\tfrac23$.</p>`
      },
      {
        id: 'ch4-q2', type: 'nat', topic: '4.1',
        origin: 'Adapted from Siegrist, Random Services, The Geometric Distribution, Simple Exercises (#sim3)',
        originUrl: 'https://www.randomservices.org/random/bernoulli/Geometric.html#sim3',
        stem: String.raw`<p>A student blindly guesses on a 10-question multiple-choice test, each question with 5 choices of which one is correct, and gets exactly one question right. What is the probability that the correct answer was one of the first 4 questions? Give your answer to two decimal places.</p>`,
        answer: { min: 0.39, max: 0.41 },
        solution: String.raw`<p>The guesses are Bernoulli trials with $p = \tfrac15$ (<tref t="4.1"></tref>). Every sequence with exactly one success has probability $p\,q^9$, whatever the position of the success, so given exactly one success its position is uniform on $\{1, \dots, 10\}$ (<tref t="4.2"></tref>). Hence the probability is $\tfrac{4}{10} = 0.4$; the value of $p$ does not matter.</p>`
      },
      {
        id: 'ch4-q3', type: 'nat', topic: '4.2',
        origin: 'Adapted from Siegrist, Random Services, The Hypergeometric Distribution, Cards (#car2)',
        originUrl: 'https://www.randomservices.org/random/urn/Hypergeometric.html#car2',
        stem: String.raw`<p>A bridge hand is 13 cards dealt at random, without replacement, from a standard deck of 52. Let $V$ be the number of cards in the hand of denomination 10 or higher (10, J, Q, K or A, so 20 such cards in the deck). Find $\Var(V)$, to three decimal places.</p>`,
        answer: { min: 2.34, max: 2.36 },
        solution: String.raw`<p>$V$ is hypergeometric with population $N = 52$, $K = 20$ marked cards and sample size $n = 13$ (<tref t="4.2"></tref>). With $p = K/N = \tfrac{5}{13}$,
$$\Var(V) = n\,p\,(1 - p)\,\frac{N - n}{N - 1} = 13 \cdot \frac{5}{13} \cdot \frac{8}{13} \cdot \frac{39}{51} = \frac{40}{17} \approx 2.353.$$
Forgetting the finite-population factor $\frac{N-n}{N-1} = \frac{39}{51}$ gives the binomial value $\frac{40}{13} \approx 3.077$, which is too large: sampling without replacement makes the count less variable. The mean is $np = 5$ either way.</p>`
      },
      {
        id: 'ch4-q4', type: 'mcq', topic: '4.2', workedLabel: true,
        origin: 'GATE ST 2025, Q.14', originUrl: P25,
        stem: String.raw`<p>Let $X$ be a random variable having the Poisson distribution with mean $\log_e 2$. Then $E\big(e^{(\log_e 3)X}\big)$ equals</p>`,
        options: [
          { t: String.raw`1`, val: 1,
            why: String.raw`This is $E(e^{0 \cdot X})$; the exponent here is $(\ln 3)X$, not 0.` },
          { t: String.raw`2`, val: 2,
            why: String.raw`This is $e^{\lambda}$, which would need $s = 2$ in $e^{\lambda(s-1)}$; here $s = 3$.` },
          { t: String.raw`3`, val: 3,
            why: String.raw`This is $e^{\ln 3}$, as if $X$ were always 1.` },
          { t: String.raw`4`, ok: true, val: 4,
            why: String.raw`$E(3^X) = e^{\lambda(3 - 1)} = e^{2\ln 2} = 4$.` }
        ],
        solution: String.raw`<p>$e^{(\ln 3)X} = 3^X$, so the question asks for the PGF of $X$ at $s = 3$. For $X \sim \text{Poisson}(\lambda)$, $G_X(s) = e^{\lambda(s - 1)}$ for every real $s$ (<tref t="4.2"></tref>). With $\lambda = \ln 2$:
$$E(3^X) = e^{2\ln 2} = 4.$$</p>`
      },
      {
        id: 'ch4-q5', type: 'nat', topic: '4.4',
        origin: 'Adapted from Siegrist, Random Services, The Beta Distribution, distribution functions in special cases (#cdf, the arcsine case a = b = 1/2)',
        originUrl: 'https://www.randomservices.org/random/special/Beta.html#cdf',
        stem: String.raw`<p>Let $X$ have the beta distribution with parameters $a = b = \tfrac12$, whose CDF is $F(x) = \frac{2}{\pi}\arcsin\sqrt{x}$ on $[0, 1]$. Find $P\big(X \le \tfrac14\big)$, to three decimal places.</p>`,
        answer: { min: 0.332, max: 0.335 },
        solution: String.raw`<p>$F(\tfrac14) = \frac2\pi\arcsin\tfrac12 = \frac2\pi\cdot\frac\pi6 = \frac13 \approx 0.333$. Although the mean is $\tfrac12$ (<tref t="4.4"></tref>: $a/(a + b)$), the density $\frac{1}{\pi\sqrt{x(1-x)}}$ is U-shaped, so a third of the mass sits in the first quarter of the interval and another third in the last quarter.</p>`
      },
      {
        id: 'ch4-q6', type: 'mcq', topic: '4.2', workedLabel: true,
        origin: 'GATE ST 2024, Q.41', originUrl: P24,
        stem: String.raw`<p>Let $X$ be a random variable having discrete uniform distribution on $\{1, 3, 5, 7, \dots, 99\}$. Then $E(X \mid X \text{ is not a multiple of } 15)$ equals</p>`,
        options: [
          { t: String.raw`$\tfrac{2365}{47}$`, ok: true, val: 2365 / 47,
            why: String.raw`Given the event, $X$ is uniform on the 47 remaining values, whose sum is $2500 - 135 = 2365$.` },
          { t: String.raw`$\tfrac{2365}{50}$`, val: 2365 / 50,
            why: String.raw`This divides by all 50 values. Conditioning leaves only 47 equally likely values.` },
          { t: String.raw`$50$`, val: 50,
            why: String.raw`This is the unconditional mean $E(X) = \tfrac{1 + 99}{2}$.` },
          { t: String.raw`$47$`, val: 47,
            why: String.raw`47 is the number of remaining values, not their mean.` }
        ],
        solution: String.raw`<p>The odd multiples of 15 up to 99 are 15, 45 and 75. Given that $X$ is not one of them, $X$ is uniform on the remaining $50 - 3 = 47$ values (<tref t="4.2"></tref>, conditional uniform rule). The 50 odd numbers sum to $50^2 = 2500$, so the remaining ones sum to $2500 - 135 = 2365$, and
$$E(X \mid X \text{ not a multiple of } 15) = \frac{2365}{47}.$$</p>`
      },
      {
        id: 'ch4-q7', type: 'mcq', topic: '4.3',
        origin: 'Adapted from Siegrist, Random Services, The Exponential Distribution, Computational Exercises (#exe7)',
        originUrl: 'https://www.randomservices.org/random/poisson/Exponential.html#exe7',
        stem: String.raw`<p>Let $X$, $Y$, $Z$ be independent and exponentially distributed with rates $a$, $b$, $c$. What is $P(X < Y < Z)$?</p>`,
        options: [
          { t: String.raw`$\dfrac{a}{a + b + c}\cdot\dfrac{b}{b + c}$`, ok: true,
            why: String.raw`$X$ wins the three-way race with probability $\frac{a}{a+b+c}$; then, by the memoryless property, $Y$ beats $Z$ with probability $\frac{b}{b+c}$.` },
          { t: String.raw`$\dfrac{a}{a + b + c}\cdot\dfrac{b}{a + b + c}$`,
            why: String.raw`After $X$ rings, only $Y$ and $Z$ are still racing, so the second factor uses $b + c$.` },
          { t: String.raw`$\dfrac{a}{a + b}\cdot\dfrac{b}{b + c}$`,
            why: String.raw`$P(X < Y)\,P(Y < Z)$ treats the two comparisons as independent and ignores $Z$ in the first; it is not the probability of the ordering.` },
          { t: String.raw`$\dfrac16$`,
            why: String.raw`All six orderings are equally likely only when $a = b = c$.` }
        ],
        solution: String.raw`<p>By the theorem on minimums of independent exponentials (<tref t="4.3"></tref>), $X$ is the smallest with probability $\frac{a}{a+b+c}$. Given that, the memoryless property restarts $Y$ and $Z$ with their original rates, so $Y < Z$ with probability $\frac{b}{b+c}$. Hence $P(X < Y < Z) = \frac{a}{a+b+c}\cdot\frac{b}{b+c}$.</p>`
      },
      {
        id: 'ch4-q8', type: 'msq', topic: '4.4',
        origin: 'Adapted from MIT OpenCourseWare 9.07 (Fall 2016), Lecture 5, Example 5.6',
        originUrl: 'https://ocw.mit.edu/courses/9-07-statistics-for-brain-and-cognitive-science-fall-2016/465d9b59c4a6e31593abac4c5dcd63ca_MIT9_07F16_lec5.pdf',
        stem: String.raw`<p>Let $X$ and $Y$ be independent, with $X$ gamma with shape $\alpha$ and rate $\lambda$, and $Y$ gamma with shape $\beta$ and the same rate $\lambda$. Let $U = X + Y$ and $V = X/(X + Y)$. Which of the following statements are true?</p>`,
        options: [
          { t: String.raw`$U$ is gamma with shape $\alpha + \beta$ and rate $\lambda$`, ok: true,
            why: String.raw`Gamma variables with a common rate add their shapes: the MGFs multiply.` },
          { t: String.raw`$V$ has the beta distribution with parameters $\alpha$ and $\beta$`, ok: true,
            why: String.raw`The joint density of $(U, V)$ is a gamma density in $u$ times a $\text{Beta}(\alpha, \beta)$ density in $v$.` },
          { t: String.raw`$U$ and $V$ are independent`, ok: true,
            why: String.raw`The joint density factorises into a function of $u$ times a function of $v$.` },
          { t: String.raw`$E(V) = \dfrac{\beta}{\alpha + \beta}$`,
            why: String.raw`$E(V) = \frac{\alpha}{\alpha + \beta}$, the beta mean $a/(a+b)$ with $a = \alpha$.` }
        ],
        solution: String.raw`<p>MIT 9.07 changes variables to $x = uv$, $y = u(1 - v)$ (Jacobian $u$) and finds
$$f_{U,V}(u, v) = \frac{\lambda^{\alpha+\beta}}{\Gamma(\alpha+\beta)}u^{\alpha+\beta-1}e^{-\lambda u}\cdot\frac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}v^{\alpha-1}(1-v)^{\beta-1},$$
a gamma density times a beta density. So (A), (B) and (C) hold (<tref t="4.4"></tref>), and $E(V) = \frac{\alpha}{\alpha+\beta}$, so (D) is false.</p>`
      },
      {
        id: 'ch4-q9', type: 'nat', topic: '4.1',
        origin: 'Adapted from Siegrist, Random Services, The Negative Binomial Distribution, Coins, Dice and Other Gadgets (#coi3)',
        originUrl: 'https://www.randomservices.org/random/bernoulli/NegativeBinomial.html#coi3',
        stem: String.raw`<p>A type of missile fails with probability 0.02 on each launch, independently. Let $N$ be the launch number of the fourth failure. Find $P(N \le 200)$, to three decimal places.</p>`,
        answer: { min: 0.567, max: 0.570 },
        solution: String.raw`<p>$N$ is negative binomial with $r = 4$ and $p = 0.02$, so $E(N) = r/p = 200$ (<tref t="4.1"></tref>). The fourth failure comes by launch 200 exactly when there are at least 4 failures in the first 200 launches, so with $Y \sim \text{Bin}(200, 0.02)$,
$$P(N \le 200) = P(Y \ge 4) = 1 - \sum_{k=0}^{3}\binom{200}{k}(0.02)^k(0.98)^{200-k} \approx 1 - 0.4315 = 0.5685.$$
(The Poisson approximation with $\lambda = 4$ gives $0.5665$.)</p>`
      },
      {
        id: 'ch4-q10', type: 'mcq', topic: '4.5', workedLabel: true,
        origin: 'GATE ST 2023, Q.15', originUrl: P23,
        stem: String.raw`<p>Let $\Phi(\cdot)$ denote the cumulative distribution function of a standard normal random variable. If the random variable $X$ has the cumulative distribution function
$$F(x) = \begin{cases} \Phi(x) & \text{if } x < -1, \\ \Phi(x + 1) & \text{if } x \ge -1, \end{cases}$$
then which one of the following statements is true?</p>`,
        options: [
          { t: String.raw`$P(X \le -1) = \tfrac12$`, ok: true,
            why: String.raw`$P(X \le -1) = F(-1) = \Phi(0) = \tfrac12$.` },
          { t: String.raw`$P(X = -1) = \tfrac12$`,
            why: String.raw`The jump at $-1$ is $F(-1) - F(-1^-) = \Phi(0) - \Phi(-1) \approx 0.341$.` },
          { t: String.raw`$P(X < -1) = \tfrac12$`,
            why: String.raw`$P(X < -1) = F(-1^-) = \Phi(-1) \approx 0.159$.` },
          { t: String.raw`$P(X \le 0) = \tfrac12$`,
            why: String.raw`$P(X \le 0) = F(0) = \Phi(1) \approx 0.841$.` }
        ],
        solution: String.raw`<p>Read probabilities off the CDF (<tref t="3.3"></tref>) using the symmetry $\Phi(0) = \tfrac12$ (<tref t="4.5"></tref>): $P(X \le -1) = F(-1) = \Phi(0) = \tfrac12$. The left limit at $-1$ is $\Phi(-1) \approx 0.1587$, so $P(X < -1) \approx 0.159$ and $X$ has an atom of size $\Phi(0) - \Phi(-1) \approx 0.341$ at $-1$. Finally $F(0) = \Phi(1) \approx 0.841$. Only (A) is true.</p>`
      },
      {
        id: 'ch4-q11', type: 'nat', topic: '4.2', workedLabel: true,
        origin: 'GATE ST 2022, Q.28', originUrl: P22,
        stem: String.raw`<p>At a telephone exchange, telephone calls arrive independently at an average rate of 1 call per minute, and the number of telephone calls follows a Poisson distribution. Five time intervals, each of duration 2 minutes, are chosen at random. Let $p$ denote the probability that in each of the five time intervals at most 1 call arrives at the telephone exchange. Then $e^{10}p$ (in integer) is equal to _______</p>`,
        answer: { min: 243, max: 243 },
        solution: String.raw`<p>The count in a 2-minute interval is $\text{Poisson}(2)$, not $\text{Poisson}(1)$ (<tref t="4.2"></tref>). So
$$P(\text{at most 1 call}) = e^{-2}(1 + 2) = 3e^{-2}.$$
The stem does not say so, but the key assumes the five intervals do not overlap; then their counts are independent (counts in disjoint intervals of a Poisson process are independent), so $p = (3e^{-2})^5 = 243\,e^{-10}$ and $e^{10}p = 243$.</p>`
      },
      {
        id: 'ch4-q12', type: 'mcq', topic: '4.2', workedLabel: true,
        origin: 'GATE ST 2023, Q.17', originUrl: P23,
        stem: String.raw`<p>Let $X$ be a random variable having Poisson distribution with mean $\lambda > 0$. Then $E\Big(\dfrac{1}{X + 1} \,\Big|\, X > 0\Big)$ equals</p>`,
        options: [
          { t: String.raw`$\dfrac{1 - e^{-\lambda} - \lambda e^{-\lambda}}{\lambda(1 - e^{-\lambda})}$`, ok: true,
            why: String.raw`$E\big[\frac{1}{X+1}; X > 0\big] = \frac{1 - e^{-\lambda}}{\lambda} - e^{-\lambda}$; divide by $P(X > 0) = 1 - e^{-\lambda}$.` },
          { t: String.raw`$\dfrac{1 - e^{-\lambda}}{\lambda}$`,
            why: String.raw`This is the unconditional $E\big(\frac{1}{X+1}\big)$; it ignores the condition $X > 0$.` },
          { t: String.raw`$\dfrac{1 - e^{-\lambda} - \lambda e^{-\lambda}}{\lambda}$`,
            why: String.raw`This is $E\big[\frac{1}{X+1}; X > 0\big]$, the numerator; it still has to be divided by $P(X > 0)$.` },
          { t: String.raw`$\dfrac{1 - e^{-\lambda}}{\lambda + 1}$`,
            why: String.raw`The series $\sum_k \frac{e^{-\lambda}\lambda^k}{(k+1)!}$ is $\frac{1 - e^{-\lambda}}{\lambda}$, with $\lambda$, not $\lambda + 1$, in the denominator; and the condition $X > 0$ has not been used.` }
        ],
        solution: String.raw`<p><em>Unconditional.</em> $E\big(\frac{1}{X+1}\big) = \sum_{k\ge0}\frac{e^{-\lambda}\lambda^k}{(k+1)!} = \frac{e^{-\lambda}}{\lambda}\sum_{j\ge1}\frac{\lambda^j}{j!} = \frac{1 - e^{-\lambda}}{\lambda}$ (<tref t="4.2"></tref>).</p>
<p><em>Remove $k = 0$.</em> The $k = 0$ term is $e^{-\lambda}$, so $E\big[\frac{1}{X+1}\mathbf 1\{X > 0\}\big] = \frac{1 - e^{-\lambda}}{\lambda} - e^{-\lambda} = \frac{1 - e^{-\lambda} - \lambda e^{-\lambda}}{\lambda}$.</p>
<p><em>Condition.</em> Divide by $P(X > 0) = 1 - e^{-\lambda}$ (<tref t="3.4"></tref>) to get (A).</p>`
      },
      {
        id: 'ch4-q13', type: 'nat', topic: '4.3', workedLabel: true,
        origin: 'GATE ST 2022, Q.25', originUrl: P22,
        stem: String.raw`<p>Let $X$ and $Y$ be two independent exponential random variables with $E(X^2) = \tfrac12$ and $E(Y^2) = \tfrac29$. Then $P(X < 2Y)$ (rounded off to two decimal places) is equal to ______</p>`,
        answer: { min: 0.55, max: 0.59 },
        solution: String.raw`<p><em>Find the rates.</em> For $\text{Exp}(\lambda)$, $E(T^2) = 2/\lambda^2$ (<tref t="4.3"></tref>). So $2/\lambda^2 = \tfrac12$ gives $\lambda = 2$ for $X$, and $2/\mu^2 = \tfrac29$ gives $\mu = 3$ for $Y$.</p>
<p><em>Rescale.</em> $2Y \sim \text{Exp}(3/2)$ by the scaling rule. Then, by the race between independent exponentials,
$$P(X < 2Y) = \frac{2}{2 + 3/2} = \frac47 \approx 0.57.$$</p>`
      },
      {
        id: 'ch4-q14', type: 'nat', topic: '4.5', workedLabel: true,
        origin: 'GATE ST 2022, Q.27', originUrl: P22,
        stem: String.raw`<p>Let $X_i$, $i = 1, 2, \dots, n$, be i.i.d. random variables from a normal distribution with mean 1 and variance 4. Let $S_n = X_1^2 + X_2^2 + \cdots + X_n^2$. If $\Var(S_n)$ denotes the variance of $S_n$, then the value of
$$\lim_{n\to\infty}\left(\frac{\Var(S_n)}{n} - \Big(\frac{E(S_n)}{n}\Big)^2\right)$$
(in integer) is equal to _______</p>`,
        answer: { min: 23, max: 23 },
        solution: String.raw`<p>By independence $\Var(S_n) = n\Var(X_1^2)$ and $E(S_n) = nE(X_1^2)$, so the expression is $\Var(X_1^2) - \big(E(X_1^2)\big)^2$ for every $n$.</p>
<p>Write $X_1 = 1 + 2Z$ with $Z \sim N(0, 1)$ (<tref t="4.5"></tref>). Using $E(Z) = E(Z^3) = 0$, $E(Z^2) = 1$, $E(Z^4) = 3$:
$$E(X_1^2) = 1 + 4 = 5, \qquad X_1^2 = 1 + 4Z + 4Z^2,$$
$$E(X_1^4) = E\big[(1 + 4Z + 4Z^2)^2\big] = 1 + 16 + 16 \cdot 3 + 2 \cdot 4 \cdot 1 = 73.$$
So $\Var(X_1^2) = 73 - 25 = 48$ and the limit is $48 - 25 = 23$.</p>`
      },
      {
        id: 'ch4-q15', type: 'nat', topic: '4.3', workedLabel: true,
        origin: 'GATE ST 2026, Q.63', originUrl: P26,
        stem: String.raw`<p>Let $U_1, U_2, U_3$ be three independent exponential random variables such that $U_k$ has the probability density function
$$f_k(x) = \begin{cases} k\,e^{-kx} & \text{if } x > 0, \\ 0 & \text{otherwise,} \end{cases} \qquad k = 1, 2, 3.$$
Let $X = \min\{U_1, U_3\}$ and $Y = \min\{U_2, U_3\}$. Then $P(X = Y)$ equals ______________ (rounded off to two decimal places).</p>`,
        answer: { min: 0.47, max: 0.53 },
        solution: String.raw`<p>The $U_k$ are continuous and independent, so ties among them have probability 0. If $U_3$ is the smallest of the three, then $X = Y = U_3$. Otherwise the smallest is $U_1$ or $U_2$; say $U_1$. Then $X = U_1 < \min\{U_2, U_3\} = Y$, so $X \ne Y$; the case $U_2$ is the same. Hence $\{X = Y\} = \{U_3 \text{ is the smallest}\}$, up to a null event, and by the race between independent exponentials (<tref t="4.3"></tref>)
$$P(X = Y) = \frac{3}{1 + 2 + 3} = \frac12 = 0.50.$$</p>`
      },
      {
        id: 'ch4-q16', type: 'msq', topic: '4.3',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 11 (Types and CDF), Definition 11.6 and Exercise 8 (the memoryless property)',
        originUrl: JAG,
        stem: String.raw`<p>A random variable $X \ge 0$ is <em>memoryless</em> if $P(X > s + t \mid X > s) = P(X > t)$ whenever $P(X > s) > 0$. In which of the following cases does $X$ have this property? (In option (D), $s$ and $t$ range over the non-negative integers only.)</p>`,
        options: [
          { t: String.raw`$X$ has density $2e^{-2x}$ for $x > 0$`, ok: true,
            why: String.raw`An exponential variable: $P(X > s + t)/P(X > s) = e^{-2(s+t)}/e^{-2s} = e^{-2t} = P(X > t)$.` },
          { t: String.raw`$X$ is uniform on $[0, 1]$`,
            why: String.raw`With $s = t = \tfrac12$: $P(X > 1 \mid X > \tfrac12) = 0$, but $P(X > \tfrac12) = \tfrac12$. A uniform lifetime "knows" it is close to the end.` },
          { t: String.raw`$X$ is Weibull with shape 2 and scale 1, so $P(X > x) = e^{-x^2}$`,
            why: String.raw`$P(X > s + t)/P(X > s) = e^{-(2st + t^2)}$, which is smaller than $e^{-t^2}$ when $s, t > 0$. Its failure rate $2x$ rises, so it ages.` },
          { t: String.raw`$X$ is geometric on $\{1, 2, \dots\}$ with $P(X = k) = (1 - p)^{k-1}p$, $0 < p < 1$`, ok: true,
            why: String.raw`$P(X > n) = (1 - p)^n$, so for integers $s, t \ge 0$ the ratio is $(1-p)^{s+t}/(1-p)^s = (1 - p)^t$.` }
        ],
        solution: String.raw`<p>Memorylessness says the survival function $G(x) = P(X > x)$ satisfies $G(s + t) = G(s)G(t)$. The exponential survival function $e^{-\lambda x}$ satisfies this for all real $s, t \ge 0$, and the geometric one $(1 - p)^n$ for all integers (<tref t="4.1"></tref>, <tref t="4.3"></tref>). Jagannathan's Exercise 8 asks to prove that a <em>continuous</em> memoryless variable must be exponential, which rules out every other continuous family, including (B) and (C). The theorem in <tref t="4.3"></tref> proves this, and the failure rate gives a quick test: a memoryless lifetime has a constant failure rate.</p>`
      },
      {
        id: 'ch4-q17', type: 'msq', topic: '4.5',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 21, Examples 3 and 4 (one-sided and two-sided Cauchy variables)',
        originUrl: JAG,
        stem: String.raw`<p>Let $X$ have the standard Cauchy density $\dfrac{1}{\pi(1 + x^2)}$, $x \in \mathbb{R}$. Which of the following statements are true?</p>`,
        options: [
          { t: String.raw`$E|X| = +\infty$`, ok: true,
            why: String.raw`$E|X| = \int_0^\infty \frac{2x}{\pi(1 + x^2)}\,dx = \frac1\pi\big[\ln(1 + x^2)\big]_0^\infty = \infty$. For a non-negative variable, $+\infty$ is a legitimate value of the expectation.` },
          { t: String.raw`Since the Cauchy density is symmetric about 0, $E(X) = 0$`,
            why: String.raw`Symmetry gives $E(X) = 0$ only when $E(X)$ exists. Here $E(X^+) = E(X^-) = \infty$, and $\infty - \infty$ has no value.` },
          { t: String.raw`$E\big(\tfrac{X}{1 + X^2}\big) = 0$`, ok: true,
            why: String.raw`$\big|\frac{x}{1 + x^2}\big| \le \frac12$, so the expectation exists, and the integrand $\frac{x}{1+x^2}\cdot\frac{1}{\pi(1 + x^2)}$ is odd, so it equals 0.` },
          { t: String.raw`$E(X \mid X > 0)$ is finite`,
            why: String.raw`Given $X > 0$, the density is $\frac{2}{\pi(1 + x^2)}$ on $(0, \infty)$: the one-sided Cauchy density, whose mean is $+\infty$ by the computation in (A).` }
        ],
        solution: String.raw`<p>Split $X = X^+ - X^-$ (<tref t="3.4"></tref>). By symmetry $E(X^+) = E(X^-) = \frac12 E|X|$, and
$$E|X| = \int_{-\infty}^{\infty}\frac{|x|}{\pi(1 + x^2)}\,dx = 2\int_0^\infty \frac{x}{\pi(1 + x^2)}\,dx = \infty.$$
So $E(X)$ is undefined: it is not 0, and it is not $\pm\infty$ either (<tref t="4.5"></tref>). Bounded functions of $X$ always have expectations, and since $X$ is symmetric about 0, an odd bounded function of $X$ has expectation 0, which is (C). Conditioning on $X > 0$ gives the one-sided Cauchy variable, which has a well-defined but infinite mean.</p>`
      },
      {
        id: 'ch4-q18', type: 'mcq', topic: '4.5',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 25, Example 25.4 and the remark after it (an MGF finite only at 0)',
        originUrl: JAG,
        stem: String.raw`<p>Let $X$ be standard Cauchy and let $Y = 2X$, a Cauchy variable with scale 2. Write $M_X(t) = E(e^{tX})$ and $M_Y(t) = E(e^{tY})$, allowing the value $+\infty$. Which statement is correct?</p>`,
        options: [
          { t: String.raw`$M_X = M_Y$, so $X$ and $Y$ have the same distribution`,
            why: String.raw`The MGFs are equal, but $P(|X| > 1) = \frac12$ while $P(|Y| > 1) = P(|X| > \frac12) = 1 - \frac2\pi\arctan\frac12 \approx 0.70$. The distributions differ.` },
          { t: String.raw`$M_X = M_Y$, yet the distributions differ; this does not contradict the uniqueness theorem for MGFs`, ok: true,
            why: String.raw`Both MGFs equal 1 at $t = 0$ and $+\infty$ elsewhere. Uniqueness needs the MGF finite on an open interval around 0, which fails here.` },
          { t: String.raw`$M_X \ne M_Y$, because $M_Y(t) = M_X(2t)$ and multiplying $t$ by 2 changes the function`,
            why: String.raw`$M_Y(t) = M_X(2t)$ is true, but $M_X$ is $+\infty$ at every $t \ne 0$, so $M_X(2t) = M_X(t)$ for every $t$.` },
          { t: String.raw`$M_X(t) = e^{-|t|}$ and $M_Y(t) = e^{-2|t|}$`,
            why: String.raw`These are the characteristic functions $E(e^{itX})$ and $E(e^{itY})$, not the MGFs. The characteristic functions do tell the two distributions apart.` }
        ],
        solution: String.raw`<p>For $t > 0$, $e^{tx}/(1 + x^2) \to \infty$ as $x \to \infty$, so $\int e^{tx}\frac{dx}{\pi(1+x^2)} = \infty$; for $t < 0$ the same happens as $x \to -\infty$. So $M_X(t) = \infty$ for every $t \ne 0$, and $M_X(0) = 1$ (Jagannathan, Example 25.4). Since $M_Y(t) = M_X(2t)$, $M_Y$ is the same function. The two distributions differ, for example in their quartiles $\pm 1$ and $\pm 2$. The uniqueness theorem (<tref t="3.5"></tref>) applies only when the MGF is finite on some interval $(-h, h)$, so there is no contradiction. The characteristic functions $e^{-|t|}$ and $e^{-2|t|}$ exist everywhere and do differ (<tref t="4.5"></tref>).</p>`
      },
      {
        id: 'ch4-q19', type: 'mcq', topic: '4.3',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 26, Example 1 and property 2 of §26.1.1 (characteristic functions of an exponential and of a sum)',
        originUrl: JAG,
        stem: String.raw`<p>Let $T_1$ and $T_2$ be independent, each with density $e^{-x}$ for $x > 0$. What is the characteristic function $\varphi(t) = E\big(e^{it(T_1 - T_2)}\big)$ of $T_1 - T_2$?</p>`,
        options: [
          { t: String.raw`$\dfrac{1}{1 + t^2}$`, ok: true,
            why: String.raw`$\varphi_{T_1}(t)\,\varphi_{T_2}(-t) = \frac{1}{1 - it}\cdot\frac{1}{1 + it} = \frac{1}{1 + t^2}$.` },
          { t: String.raw`$\dfrac{1}{1 - t^2}$`,
            why: String.raw`This is the MGF $E(e^{t(T_1 - T_2)})$, valid for $|t| < 1$. The characteristic function replaces $t$ by $it$.` },
          { t: String.raw`$e^{-|t|}$`,
            why: String.raw`This is the characteristic function of the standard Cauchy distribution, not of the Laplace distribution.` },
          { t: String.raw`$\dfrac{1}{(1 - it)^2}$`,
            why: String.raw`This is the characteristic function of $T_1 + T_2$, which is $\text{Gamma}(2, 1)$. For the difference, the second factor is $\varphi_{T_2}(-t)$.` }
        ],
        solution: String.raw`<p>For $T \sim \text{Exp}(1)$, $\varphi_T(t) = \int_0^\infty e^{-(1 - it)x}\,dx = \frac{1}{1 - it}$ (<tref t="4.3"></tref>). By independence the characteristic function of a sum is the product, and $-T_2$ has characteristic function $\varphi_{T_2}(-t) = \frac{1}{1 + it}$ (<tref t="3.5"></tref>). So
$$\varphi(t) = \frac{1}{1 - it}\cdot\frac{1}{1 + it} = \frac{1}{1 + t^2},$$
the characteristic function of the standard Laplace distribution, as it must be: $T_1 - T_2$ is standard Laplace (<tref t="4.3"></tref>).</p>`
      },
      {
        id: 'ch4-q20', type: 'msq', topic: '4.3', scope: 'beyond',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 7 (Theorem 7.1 and §7.4) and Lecture 11 (Types and CDF), Definitions 11.4 and 11.7',
        originUrl: JAG,
        stem: String.raw`<p>Let $U$ be uniform on $(0, 1)$. Which of the following statements are true?</p>`,
        options: [
          { t: String.raw`$P(U \text{ is rational}) = 0$`, ok: true,
            why: String.raw`The rationals in $(0, 1)$ form a countable set, and each point has Lebesgue measure 0.` },
          { t: String.raw`$P(U \in C) = 0$, where $C$ is the Cantor set`, ok: true,
            why: String.raw`$C$ is uncountable but has length 0, and the law of $U$ is Lebesgue measure on $(0, 1)$.` },
          { t: String.raw`Any random variable $X$ with $P(X = x) = 0$ for every real $x$ has a density`,
            why: String.raw`The Cantor distribution has no atoms but puts probability 1 on the Cantor set, a set of length 0; a density would give that set probability 0. It is singular, not continuous.` },
          { t: String.raw`$P(U \in A)$ is defined for every subset $A$ of $(0, 1)$`,
            why: String.raw`No probability on all subsets of $(0, 1)$ gives every interval its length and is unchanged by translation (mod 1). The law of $U$ is defined on the Borel sets, and some subsets are not Borel.` }
        ],
        solution: String.raw`<p>The law of $U$ is Lebesgue measure restricted to $(0, 1)$ (<tref t="4.3"></tref>). Every countable set has measure 0, and so do some uncountable sets such as the Cantor set (<tref t="3.1"></tref>). That gives (A) and (B). Having no atoms is weaker than having a density: the Cantor distribution of <tref t="3.3"></tref> has neither atoms nor a density, so (C) fails. (D) fails because the law of $U$ is defined only on the Borel sets, not on every subset of $(0, 1)$; the impossibility theorem of <tref t="3.1"></tref> explains why: no probability on all subsets of $(0, 1)$ can be translation-invariant the way length is.</p>`
      },
      {
        id: 'ch4-q21', type: 'mcq', topic: '4.2', workedLabel: true,
        origin: 'GATE ST 2021, Q.31', originUrl: P21,
        stem: String.raw`<p>Let $X$ be a random variable having Poisson distribution such that $E(X^2) = 110$. Then which one of the following statements is NOT true?</p>`,
        options: [
          { t: String.raw`$E(X^n) = 10\,E\big[(X + 1)^{n-1}\big]$, for all $n = 1, 2, 3, \dots$`,
            why: String.raw`True: with $\lambda = 10$, $E(X^n) = \sum_{k \ge 1}k^{n}e^{-\lambda}\frac{\lambda^k}{k!} = \lambda\sum_{k \ge 1}k^{n-1}e^{-\lambda}\frac{\lambda^{k-1}}{(k-1)!} = \lambda E\big[(X + 1)^{n-1}\big]$.` },
          { t: String.raw`$P(X \text{ is even}) = \frac14\big(1 + e^{-20}\big)$`, ok: true,
            why: String.raw`Not true: $P(X \text{ is even}) = e^{-10}\cosh 10 = \frac12\big(1 + e^{-20}\big)$, twice the stated value.` },
          { t: String.raw`$P(X = k) < P(X = k + 1)$, for $k = 0, 1, \dots, 8$`,
            why: String.raw`True: $P(X = k + 1)/P(X = k) = \frac{10}{k + 1} > 1$ for $k \le 8$.` },
          { t: String.raw`$P(X = k) > P(X = k + 1)$, for $k = 10, 11, \dots$`,
            why: String.raw`True: $\frac{10}{k + 1} < 1$ for $k \ge 10$.` }
        ],
        solution: String.raw`<p>For $X \sim \text{Poisson}(\lambda)$, $E(X^2) = \Var(X) + [E(X)]^2 = \lambda + \lambda^2$ (<tref t="4.2"></tref>). So $\lambda^2 + \lambda - 110 = 0$, and since $\lambda > 0$, $\lambda = 10$.</p>
<p>(A) Shift the index in the series, as shown under the option. (B) Add the Poisson probabilities at even $k$ using $e^{\lambda} + e^{-\lambda} = 2\sum_{k \text{ even}}\lambda^k/k!$:
$$P(X \text{ even}) = e^{-\lambda}\cdot\frac{e^{\lambda} + e^{-\lambda}}{2} = \frac{1 + e^{-2\lambda}}{2} = \frac{1 + e^{-20}}{2}.$$
(C), (D) The ratio $P(X = k+1)/P(X = k) = \lambda/(k + 1)$ is the mode rule of <tref t="4.2"></tref>: the probabilities rise up to $k = 9$, are equal at $k = 9, 10$, and then fall. So (B) is the statement that is not true.</p>`
      },
      {
        id: 'ch4-q22', type: 'mcq', topic: '4.2', workedLabel: true,
        origin: 'GATE ST 2025, Q.41', originUrl: P25,
        stem: String.raw`<p>Let $X$ and $Y$ be discrete random variables with joint probability mass function
$$p_{X,Y}(m, n) = \frac{\lambda^n e^{-\lambda}}{2^n\,m!\,(n - m)!}, \qquad m = 0, \dots, n, \ \text{ and } n = 0, 1, 2, \dots,$$
where $\lambda$ is a fixed positive real number. Then which one of the following options is correct?</p>`,
        options: [
          { t: String.raw`The marginal distribution of $X$ is Poisson with mean $\lambda$`,
            why: String.raw`$X$ is the type-1 count when each of $Y \sim \text{Poisson}(\lambda)$ events is type 1 with probability $\frac12$, so $X \sim \text{Poisson}(\lambda/2)$.` },
          { t: String.raw`The marginal distribution of $Y$ is Poisson with mean $2\lambda$`,
            why: String.raw`Summing over $m$ gives $P(Y = n) = e^{-\lambda}\lambda^n/n!$: mean $\lambda$, not $2\lambda$.` },
          { t: String.raw`The conditional distribution of $X$ given $Y = 3$ is $\text{Bin}\big(3, \frac12\big)$`, ok: true,
            why: String.raw`$P(X = m \mid Y = n) = \binom nm 2^{-n}$, the $\text{Bin}(n, \frac12)$ PMF.` },
          { t: String.raw`$E(Y \mid X = 2) = \dfrac{\lambda}{2}$`,
            why: String.raw`$Y = X + (Y - X)$ with $Y - X \sim \text{Poisson}(\lambda/2)$ independent of $X$, so $E(Y \mid X = 2) = 2 + \frac\lambda2$.` }
        ],
        solution: String.raw`<p>Write the PMF as
$$p_{X,Y}(m, n) = e^{-\lambda}\frac{\lambda^n}{n!}\cdot\binom{n}{m}\Big(\frac12\Big)^m\Big(\frac12\Big)^{n-m}.$$
Summing over $m = 0, \dots, n$ removes the binomial factor, so $Y \sim \text{Poisson}(\lambda)$, and given $Y = n$, $X \sim \text{Bin}(n, \frac12)$. This is exactly the splitting set-up of <tref t="4.2"></tref>: $Y$ events, each of type 1 with probability $\frac12$. By the splitting theorem, $X \sim \text{Poisson}(\lambda/2)$ and $Y - X \sim \text{Poisson}(\lambda/2)$, and the two are independent. Hence (A) and (B) fail, (C) holds, and $E(Y \mid X = 2) = 2 + E(Y - X) = 2 + \frac\lambda2$, so (D) fails.</p>`
      },
      {
        id: 'ch4-q23', type: 'nat', topic: '4.4',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 15, Example 15.3 (the sum of two independent exponentials with different rates)',
        originUrl: JAG,
        stem: String.raw`<p>Let $X_1$ and $X_2$ be independent, $X_1 \sim \text{Exp}(1)$ and $X_2 \sim \text{Exp}(2)$ (rates 1 and 2). Find $P(X_1 + X_2 > 1)$, to three decimal places.</p>`,
        answer: { min: 0.599, max: 0.602 },
        solution: String.raw`<p>The rates differ, so the sum is not gamma (<tref t="4.4"></tref>). Condition on $X_1$. If $X_1 = x > 1$ the event holds; if $x \le 1$ it needs $X_2 > 1 - x$, which has probability $e^{-2(1 - x)}$. So
$$P(X_1 + X_2 > 1) = e^{-1} + \int_0^1 e^{-x}e^{-2(1 - x)}\,dx = e^{-1} + e^{-2}\big(e - 1\big) = 2e^{-1} - e^{-2} \approx 0.601.$$
The convolution density $\frac{\mu_1\mu_2}{\mu_2 - \mu_1}\big(e^{-\mu_1 z} - e^{-\mu_2 z}\big) = 2\big(e^{-z} - e^{-2z}\big)$ from Jagannathan's Example 15.3 gives the same: $\int_1^\infty 2(e^{-z} - e^{-2z})\,dz = 2e^{-1} - e^{-2}$.</p>`
      },
      {
        id: 'ch4-q24', type: 'mcq', topic: '4.5', workedLabel: true,
        origin: 'GATE ST 2021, Q.32', originUrl: P21,
        stem: String.raw`<p>Let $X$ be a random variable having uniform distribution on $\big[-\frac\pi2, \frac\pi2\big]$. Then which one of the following statements is NOT true?</p>`,
        options: [
          { t: String.raw`$Y = \cot X$ follows standard Cauchy distribution`,
            why: String.raw`True: $\cot X = 1/\tan X$ (defined except on the null event $X = 0$), and the reciprocal of a standard Cauchy variable is standard Cauchy.` },
          { t: String.raw`$Y = \tan X$ follows standard Cauchy distribution`,
            why: String.raw`True: $P(\tan X \le y) = P(X \le \arctan y) = \frac12 + \frac1\pi\arctan y$, the standard Cauchy CDF.` },
          { t: String.raw`$Y = -\log_e\big(\frac12 + \frac X\pi\big)$ has moment generating function $M(t) = \frac{1}{1 - t}$, $t < 1$`,
            why: String.raw`True: $V = \frac12 + \frac X\pi$ is uniform on $[0, 1]$, so $-\ln V \sim \text{Exp}(1)$, whose MGF is $\frac{1}{1-t}$ for $t < 1$.` },
          { t: String.raw`$Y = -2\log_e\big(\frac12 + \frac X\pi\big)$ follows central chi-square distribution with one degree of freedom`, ok: true,
            why: String.raw`Not true: $-2\ln V$ is exponential with mean 2, which is $\text{Gamma}(1, 2)$, the chi-square distribution with <em>two</em> degrees of freedom.` }
        ],
        solution: String.raw`<p>Let $V = \frac12 + \frac X\pi$, which is uniform on $[0, 1]$ (<tref t="4.3"></tref>). For $y > 0$, $P(-\ln V > y) = P(V < e^{-y}) = e^{-y}$, so $-\ln V \sim \text{Exp}(1)$ with MGF $\frac{1}{1-t}$ for $t < 1$, which is (C). Then $-2\ln V$ has $P(-2\ln V > y) = e^{-y/2}$: exponential with mean 2, that is $\text{Gamma}(1, 2)$, the chi-square distribution with $2 \cdot 1 = 2$ degrees of freedom (<tref t="4.4"></tref>). One degree of freedom would be $\text{Gamma}(\frac12, 2)$, so (D) is the false statement.</p>
<p>For (B), $\tan$ is increasing on $(-\frac\pi2, \frac\pi2)$, so $P(\tan X \le y) = \frac{\arctan y + \pi/2}{\pi}$, the standard Cauchy CDF (<tref t="4.5"></tref>; this is the beam experiment). For (A), $1/Y$ is standard Cauchy when $Y$ is (<tref t="4.5"></tref>).</p>`
      },
      {
        id: 'ch4-q25', type: 'nat', topic: '4.2', workedLabel: true,
        origin: 'GATE ST 2021, Q.48', originUrl: P21,
        stem: String.raw`<p>Let $\{X_n\}_{n \ge 1}$ be a sequence of independent and identically distributed random variables each having uniform distribution on $[0, 3]$. Let $Y$ be a random variable, independent of $\{X_n\}_{n \ge 1}$, having probability mass function
$$P(Y = k) = \begin{cases} \dfrac{1}{(e - 1)\,k!}, & k = 1, 2, \dots, \\ 0, & \text{otherwise.} \end{cases}$$
Then $P\big(\max\{X_1, X_2, \dots, X_Y\} \le 1\big)$ equals ______ (round off to 2 decimal places).</p>`,
        answer: { min: 0.20, max: 0.26 },
        solution: String.raw`<p>Condition on $Y$. Given $Y = k$, the maximum is at most 1 exactly when each of $X_1, \dots, X_k$ is, and these are independent with $P(X_i \le 1) = \frac13$ (<tref t="4.3"></tref>). Since $Y$ is independent of the $X_i$,
$$P\big(\max\{X_1, \dots, X_Y\} \le 1\big) = \sum_{k \ge 1}P(Y = k)\Big(\frac13\Big)^k = E\Big[\Big(\frac13\Big)^Y\Big] = G_Y\big(\tfrac13\big).$$
$Y$ is a Poisson(1) variable conditioned to be positive, and its PGF is $G_Y(s) = \frac{1}{e - 1}\sum_{k \ge 1}\frac{s^k}{k!} = \frac{e^s - 1}{e - 1}$ (<tref t="4.2"></tref>). So the answer is
$$\frac{e^{1/3} - 1}{e - 1} \approx \frac{0.39561}{1.71828} \approx 0.23.$$</p>`
      },
      {
        id: 'ch4-q26', type: 'nat', topic: '4.3', workedLabel: true,
        origin: 'GATE ST 2021, Q.47', originUrl: P21,
        stem: String.raw`<p>Let $X$ be a random variable having the moment generating function
$$M(t) = \frac{e^t - 1}{t(1 - t)}, \qquad t < 1.$$
Then $P(X > 1)$ equals ______ (round off to 2 decimal places).</p>`,
        answer: { min: 0.60, max: 0.66 },
        solution: String.raw`<p>(At $t = 0$ the formula is read as its limit, 1.) Factor the MGF:
$$M(t) = \frac{e^t - 1}{t}\cdot\frac{1}{1 - t}.$$
The first factor is the MGF of $U \sim U(0, 1)$ and the second that of $E \sim \text{Exp}(1)$ (<tref t="4.3"></tref>). If $U$ and $E$ are independent, $U + E$ has MGF equal to the product (<tref t="3.5"></tref>). The product is finite on $(-1, 1)$, an interval around 0, so it determines the distribution, and $X$ has the distribution of $U + E$.</p>
<p>Condition on $U = u \in [0, 1]$: $U + E > 1$ exactly when $E > 1 - u$, which has probability $e^{-(1-u)}$. So
$$P(X > 1) = \int_0^1 e^{-(1 - u)}\,du = 1 - e^{-1} \approx 0.63.$$</p>`
      },
      {
        id: 'ch4-q27', type: 'msq', topic: '4.3', workedLabel: true,
        origin: 'GATE ST 2026, Q.53', originUrl: P26,
        stem: String.raw`<p>Let $\{X_n\}_{n \ge 1}$ be a sequence of random variables having the following probability mass function
$$P(X_n = x) = \frac{1}{5n}\Big(1 - \frac{1}{5n}\Big)^x, \qquad x = 0, 1, 2, \dots;\ n \in \mathbb{N}.$$
Define $Z_n = \dfrac{X_n}{n}$, $n \in \mathbb{N}$, and let $V$ be a random variable. If $Z_n \xrightarrow{d} V$ as $n \to \infty$, then which of the following statements is/are correct?</p>`,
        options: [
          { t: String.raw`$V$ has normal distribution with mean 5 and variance 25`,
            why: String.raw`$V \ge 0$, and its survival function is $e^{-z/5}$: exponential, not normal.` },
          { t: String.raw`$V$ has chi-square distribution with 5 degrees of freedom`,
            why: String.raw`Chi-square with 5 degrees of freedom is $\text{Gamma}(\frac52, 2)$. It also has mean 5, but its density vanishes at 0, while the limit's density $\frac15 e^{-z/5}$ does not.` },
          { t: String.raw`$V$ has exponential distribution with mean 5`, ok: true,
            why: String.raw`$P(Z_n > z) \to e^{-z/5}$ for every $z \ge 0$.` },
          { t: String.raw`$e^{-V/5}$ has uniform distribution over $(0, 1)$`, ok: true,
            why: String.raw`$e^{-V/5} = 1 - F_V(V)$, and $F_V(V)$ is uniform for a continuous $F_V$ (probability integral transform); so is one minus a uniform.` }
        ],
        solution: String.raw`<p>$X_n$ is geometric on $\{0, 1, 2, \dots\}$ (failures before the first success) with $p_n = \frac{1}{5n}$, so $P(X_n \ge m) = (1 - p_n)^m$ (<tref t="4.1"></tref>). "$Z_n \to V$ in distribution" means that the CDFs converge at every point where the limit CDF is continuous (<tref t="6.1"></tref>). For $z > 0$,
$$P(Z_n > z) = P(X_n \ge \lfloor nz \rfloor + 1) = \Big(1 - \frac{1}{5n}\Big)^{\lfloor nz \rfloor + 1} \to e^{-z/5},$$
because $(\lfloor nz \rfloor + 1)\cdot\frac{1}{5n} \to \frac z5$ and $(1 - p)^{1/p} \to e^{-1}$ as $p \to 0$. This is the geometric-to-exponential limit of <tref t="4.3"></tref>. So $V \sim \text{Exp}$ with mean 5, which is (C). Then $P(e^{-V/5} \le u) = P(V \ge -5\ln u) = e^{\ln u} = u$ for $0 < u < 1$, which is (D).</p>`
      },
      {
        id: 'ch4-q28', type: 'nat', topic: '4.3', workedLabel: true,
        origin: 'GATE ST 2021, Q.50', originUrl: P21,
        stem: String.raw`<p>Consider an amusement park where visitors are arriving according to a Poisson process with rate 1. Upon arrival, a visitor spends a random amount of time in the park and then departs. The time spent by the visitors are independent of one another, as well as of the arrival process, and have common probability density function
$$f(x) = \begin{cases} e^{-x}, & x > 0, \\ 0, & \text{otherwise.} \end{cases}$$
If at a given time point, there are 10 visitors in the park and $p$ is the probability that there will be exactly two more arrivals before the next departure, then $\dfrac1p$ equals ______</p>`,
        answer: { min: 143, max: 143 },
        solution: String.raw`<p>At the given time, each of the 10 visitors has an $\text{Exp}(1)$ remaining stay, by the memoryless property, independently of the rest. The time to the next arrival is also $\text{Exp}(1)$: gaps in a Poisson process are exponential (<tref t="4.3"></tref>). These are 11 independent exponential clocks. By the race theorem for exponentials (<tref t="4.3"></tref>), the next event is an arrival with probability $\frac{1}{1 + 10} = \frac{1}{11}$.</p>
<p>After an arrival, memorylessness restarts every clock, now with 11 visitors. The next event is again an arrival with probability $\frac{1}{12}$. Then, with 12 visitors, the next event must be a departure, with probability $\frac{12}{13}$. Multiplying,
$$p = \frac{1}{11}\cdot\frac{1}{12}\cdot\frac{12}{13} = \frac{1}{143}, \qquad \frac1p = 143.$$</p>`
      },
      {
        id: 'ch4-q29', type: 'nat', topic: '4.1',
        origin: NPO + 'Exercise 6', originUrl: NPT,
        stem: String.raw`<p>A random variable $X$ has moment generating function
$$M_X(t) = \Big(\frac{2e^t}{3 - e^t}\Big)^4, \qquad t < \ln 3.$$
Find $P(5 \le X \le 7)$, to three decimal places.</p>`,
        answer: { min: 0.627, max: 0.631 },
        solution: String.raw`<p>Divide the top and bottom by 3: $M_X(t) = \Big(\dfrac{\frac23 e^t}{1 - \frac13 e^t}\Big)^4$. The negative binomial theorem of <tref t="4.1"></tref> gives the PGF of $V_r$, the trial number of the $r$-th success, as $\big(\frac{ps}{1 - qs}\big)^r$, so its MGF is $G_{V_r}(e^t) = \big(\frac{pe^t}{1 - qe^t}\big)^r$. With $r = 4$, $p = \frac23$, $q = \frac13$ this is $M_X$. An MGF that is finite near 0 determines the distribution (<tref t="3.5"></tref>), so $P(X = k) = \binom{k - 1}{3}\big(\frac23\big)^4\big(\frac13\big)^{k - 4}$ for $k = 4, 5, \dots$ Then
$$P(5 \le X \le 7) = \tfrac{16}{81}\Big(4\cdot\tfrac13 + 10\cdot\tfrac19 + 20\cdot\tfrac1{27}\Big) = \tfrac{576 + 480 + 320}{2187} = \tfrac{1376}{2187} \approx 0.629.$$
Also $E(X) = r/p = 6$.</p>`
      },
      {
        id: 'ch4-q30', type: 'nat', topic: '4.1',
        origin: NPO + 'Exercise 8', originUrl: NPT,
        stem: String.raw`<p>In a quiz, questions are put to a contestant one at a time until the first question they answer wrongly. Each question is answered correctly with probability $p$, independently of the others. Let $N$ be the number of questions put to the contestant, counting the one answered wrongly. If $P(N \text{ is odd}) = 0.9$, find $p$, to three decimal places.</p>`,
        answer: { min: 0.110, max: 0.112 },
        solution: String.raw`<p>Call a wrong answer a "success", with probability $q = 1 - p$. Then $N$ is the trial number of the first success, geometric on $\{1, 2, \dots\}$: $P(N = n) = p^{n-1}q$ (<tref t="4.1"></tref>). Summing over odd $n = 2k + 1$,
$$P(N \text{ odd}) = q\sum_{k \ge 0} p^{2k} = \frac{q}{1 - p^2} = \frac{1}{1 + p}.$$
So $\frac{1}{1 + p} = 0.9$, and $p = \frac19 \approx 0.111$. The original exercise asks when the contestant "will quit after answering an odd number of questions"; the course's hint reads this as $N$ odd, as here. Counting only the correct answers, $N - 1$, would give $P(N - 1 \text{ odd}) = \frac{p}{1 + p} \le \frac12$, which can never be 0.9.</p>`
      },
      {
        id: 'ch4-q31', type: 'nat', topic: '4.1',
        origin: NPO + 'Exercise 9', originUrl: NPT,
        stem: String.raw`<p>Each missile fired at a target hits it with probability 0.75, independently of the others, and three hits destroy the target. What is the smallest number of missiles that must be fired so that the probability that the target is destroyed is at least 0.95?</p>`,
        answer: { min: 6, max: 6 },
        solution: String.raw`<p>If $n$ missiles are fired, the number of hits is $Y_n \sim \text{Bin}(n, 0.75)$ (<tref t="4.1"></tref>), and we need $P(Y_n \le 2) \le 0.05$. With $q = \frac14$,
$$P(Y_n \le 2) = q^n + n\cdot\tfrac34 q^{n-1} + \tbinom n2\big(\tfrac34\big)^2 q^{n-2}.$$
For $n = 5$ this is $\frac{1 + 15 + 90}{1024} = \frac{106}{1024} \approx 0.104$, too large. For $n = 6$ it is $\frac{1 + 18 + 135}{4096} = \frac{154}{4096} \approx 0.038$. The answer is 6. In the language of the negative binomial, this is the smallest $n$ with $P(V_3 \le n) = P(Y_n \ge 3) \ge 0.95$.</p>`
      },
      {
        id: 'ch4-q32', type: 'nat', topic: '4.2',
        origin: NPO + 'Exercise 7', originUrl: NPT,
        stem: String.raw`<p>At a traffic junction, the number of accidents in the 12-hour day shift (9 a.m. to 9 p.m.) is Poisson with three times the mean of the number in the 12-hour night shift (9 p.m. to 9 a.m.). A shift is chosen at random, day or night with probability $\frac12$ each, and no accident is recorded in it. Given this, the shift is three times as likely to be the night shift as the day shift. Find the mean number of accidents in a full 24-hour period, to two decimal places.</p>`,
        answer: { min: 2.18, max: 2.21 },
        solution: String.raw`<p>Let the night mean be $\lambda$, so the day mean is $3\lambda$. With equal prior probabilities, Bayes' theorem (<tref t="3.2"></tref>) gives
$$\frac{P(\text{night} \mid 0 \text{ accidents})}{P(\text{day} \mid 0 \text{ accidents})} = \frac{e^{-\lambda}\cdot\frac12}{e^{-3\lambda}\cdot\frac12} = e^{2\lambda}.$$
Setting $e^{2\lambda} = 3$ gives $\lambda = \frac12\ln 3$. The mean over 24 hours is $\lambda + 3\lambda = 4\lambda = 2\ln 3 \approx 2.20$. (Means add because a sum of independent Poisson counts is Poisson, <tref t="4.2"></tref>; and expectation is linear in any case.)</p>`
      },
      {
        id: 'ch4-q33', type: 'nat', topic: '4.2',
        origin: NPO + 'Exercise 14', originUrl: NPT,
        stem: String.raw`<p>Five percent of the items a company produces are defective, independently. Items are sold in boxes of 100, with a guarantee that a box contains at most 2 defective items. Using the Poisson approximation to the binomial distribution, find the probability that a box fails to meet the guarantee, to three decimal places.</p>`,
        answer: { min: 0.873, max: 0.878 },
        solution: String.raw`<p>The number of defectives is $X \sim \text{Bin}(100, 0.05)$, approximated by $\text{Poisson}(\lambda)$ with $\lambda = np = 5$ (<tref t="4.2"></tref>). The box fails if $X \ge 3$:
$$P(X \ge 3) \approx 1 - e^{-5}\Big(1 + 5 + \frac{25}{2}\Big) = 1 - \frac{37}{2}e^{-5} \approx 0.875.$$
The exact binomial value is about 0.882; $p = 0.05$ is small but not tiny, so the approximation is off in the second decimal. (The course's hint writes $P(X > 3)$ but computes $1 - P(X \le 2)$, which is the event asked for.)</p>`
      },
      {
        id: 'ch4-q34', type: 'nat', topic: '4.3',
        origin: NPO + 'Exercise 10', originUrl: NPT,
        stem: String.raw`<p>A parallel system works as long as at least one of its three components works. The components fail independently, and the lifetime of component $i$, in hours, is exponential with mean $3^i$, for $i = 1, 2, 3$. Given that the system is still working at 27 hours, find the probability that only component 3 is working then, to three decimal places.</p>`,
        answer: { min: 0.872, max: 0.878 },
        solution: String.raw`<p>An exponential lifetime with mean $\theta$ survives past $x$ with probability $e^{-x/\theta}$ (<tref t="4.3"></tref>). At $x = 27$ the three components survive with probabilities $e^{-9}$, $e^{-3}$ and $e^{-1}$. By independence,
$$P(\text{system works}) = 1 - (1 - e^{-9})(1 - e^{-3})(1 - e^{-1}) \approx 0.3994,$$
$$P(\text{only 3 works}) = (1 - e^{-9})(1 - e^{-3})\,e^{-1} \approx 0.3495.$$
The second event is contained in the first, so the conditional probability is $0.3495/0.3994 \approx 0.875$.</p>`
      },
      {
        id: 'ch4-q35', type: 'nat', topic: '4.4',
        origin: NPO + 'Exercise 11', originUrl: NPT,
        stem: String.raw`<p>The time to failure, in years, of an electronic tube follows a gamma distribution. For tubes made at plant I the mean is 2 and the variance 4; for tubes made at plant II the mean is 4 and the variance 8. Plant II makes four times as many tubes as plant I, and the tubes are mixed before they are supplied. Find the probability that a tube chosen at random works for at least 6 years, to three decimal places.</p>`,
        answer: { min: 0.168, max: 0.171 },
        solution: String.raw`<p>$\text{Gamma}(\alpha, \theta)$ has mean $\alpha\theta$ and variance $\alpha\theta^2$ (<tref t="4.4"></tref>), so $\theta = \text{variance}/\text{mean}$ and $\alpha = \text{mean}/\theta$. Plant I: $\theta = 2$, $\alpha = 1$, the exponential with mean 2, so $P(X \ge 6 \mid \text{I}) = e^{-3}$. Plant II: $\theta = 2$, $\alpha = 2$. For an integer shape, $P(X > x)$ is the probability that a Poisson count with mean $x/\theta$ is below $\alpha$, so $P(X \ge 6 \mid \text{II}) = e^{-3}(1 + 3) = 4e^{-3}$. By the law of total probability with $P(\text{I}) = \frac15$ and $P(\text{II}) = \frac45$,
$$P(X \ge 6) = \tfrac15 e^{-3} + \tfrac45\cdot 4e^{-3} = \tfrac{17}{5}e^{-3} \approx 0.169.$$
(The course's hint prints $\frac{17}{3}e^{-3}$; its decimal value, 0.1693, is that of $\frac{17}{5}e^{-3}$.)</p>`
      },
      {
        id: 'ch4-q36', type: 'msq', topic: '4.5',
        origin: NPO + 'Exercise 12', originUrl: NPT,
        stem: String.raw`<p>The length of a door handle made in a factory, in cm, is normal with mean 6.0 and standard deviation 0.2. A handle is defective if its length differs from 6.0 by more than 0.3 cm. Which of the following statements is/are correct?</p>`,
        options: [
          { t: String.raw`About 13.4% of the handles are defective.`, ok: true,
            why: String.raw`$P(|X - 6| > 0.3) = 2\Phi(-1.5) \approx 2(0.0668) = 0.134$.` },
          { t: String.raw`About 6.7% of the handles are defective.`,
            why: String.raw`That is one tail only, $\Phi(-1.5)$; handles that are too short are defective too.` },
          { t: String.raw`To bring the defectives down to 5%, the standard deviation must be reduced to about 0.153.`, ok: true,
            why: String.raw`$2\Phi(-0.3/\sigma) = 0.05$ gives $0.3/\sigma = 1.96$.` },
          { t: String.raw`To bring the defectives down to 5%, the standard deviation must be reduced to about 0.182.`,
            why: String.raw`This uses $z = 1.645$, the one-sided 5% point; the defect region has two tails, of 2.5% each.` }
        ],
        solution: String.raw`<p>Standardise (<tref t="4.5"></tref>): $Z = (X - 6)/\sigma$. With $\sigma = 0.2$, the proportion defective is $P(|Z| > 1.5) = 2\Phi(-1.5) \approx 0.134$, which is (A). For 5% defective we need $2\Phi(-0.3/\sigma) = 0.05$, that is $\Phi(-0.3/\sigma) = 0.025$, so $0.3/\sigma = 1.96$ and $\sigma = 0.3/1.96 \approx 0.153$, which is (C).</p>`
      },
      {
        id: 'ch4-q37', type: 'nat', topic: '4.5',
        origin: NPO + 'Exercise 13', originUrl: NPT,
        stem: String.raw`<p>The marks (out of 100) of the students in a class are normally distributed. Grade A is given for more than 80 marks, grade B for 60 to 80, grade C for 40 to 60 and grade F for below 40. If 10% of the students get A and 15% get F, what percentage of the students get B? Give the answer to one decimal place.</p>`,
        answer: { min: 34.9, max: 35.4 },
        solution: String.raw`<p>Let the marks be $N(\mu, \sigma^2)$ (<tref t="4.5"></tref>). The upper 10% point of $Z$ is $1.2816$ and the lower 15% point is $-1.0364$, so
$$\mu + 1.2816\,\sigma = 80, \qquad \mu - 1.0364\,\sigma = 40.$$
Subtracting, $\sigma = 40/2.3180 \approx 17.26$ and then $\mu \approx 57.89$. So
$$P(60 \le X \le 80) = 0.90 - \Phi\Big(\frac{60 - 57.89}{17.26}\Big) = 0.90 - \Phi(0.1226) \approx 0.90 - 0.5488 = 0.3512,$$
about 35.1%. The course's hint rounds to $z = 1.28$ and $\Phi(0.12) = 0.5478$ and gets 35.22%; both values are inside the accepted range.</p>`
      }
    ]
  });
})();
