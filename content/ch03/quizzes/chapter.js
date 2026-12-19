/* Chapter 3 quiz: 33 questions, every topic covered, no repeats from the
   topic quizzes. Twelve are GATE ST questions; their answers match the official
   keys (see verification/log.md). Questions 1-18 are ordered roughly from easy to
   GATE level; questions 19-33 are adapted from Jagannathan's EE5110 notes, and
   those marked scope: 'beyond' are outside the GATE ST syllabus. */
(function () {
  var JAG = 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm';
  var P22 = 'https://gate2027.iitm.ac.in/static/doc/download/2022/st_2022.pdf';
  var P23 = 'https://gate2027.iitm.ac.in/static/doc/download/2023/st_2023.pdf';
  var P24 = 'https://gate2027.iitm.ac.in/static/doc/download/2024/ST24S6.pdf';
  var P25 = 'https://gate2027.iitm.ac.in/static/doc/download/2025/ST2025.pdf';
  var P26 = 'https://gate2027.iitm.ac.in/static/doc/download/2026/QPs/ST.pdf';

  GST.addQuiz({
    id: 'chapter:3',
    questions: [
      {
        id: 'ch3-q1', type: 'nat', topic: '3.3', workedLabel: true,
        origin: 'GATE ST 2025, Q.28', originUrl: P25,
        stem: String.raw`<p>Let $X$ be a random variable with distribution function $F$, such that $\lim_{h \to 0^-} F(3 + h) = \tfrac14$ and $F(3) = \tfrac34$. Then $16\,P(X = 3)$ equals ____ (answer in integer).</p>`,
        answer: { min: 8, max: 8 },
        solution: String.raw`<p>The limit from the left is $F(3^-) = P(X < 3)$, and $F(3) = P(X \le 3)$ (<tref t="3.3"></tref>). Their difference is the size of the jump of $F$ at 3:</p>
$$P(X = 3) = F(3) - F(3^-) = \tfrac34 - \tfrac14 = \tfrac12.$$
<p>So $16\,P(X = 3) = 8$.</p>`
      },
      {
        id: 'ch3-q2', type: 'msq', topic: '3.1',
        origin: 'Adapted from Siegrist, Random Services, Probability Measures, Examples: Urn Models (the two exercises on an urn with 6 red, 5 green and 4 blue balls)',
        originUrl: 'https://www.randomservices.org/random/prob/Probability.html#urn',
        stem: String.raw`<p>An urn contains 15 balls: 6 red, 5 green and 4 blue. Three balls are drawn at random <em>without</em> replacement. Which of the following statements are true?</p>`,
        options: [
          { t: String.raw`$P(\text{all three the same colour}) = \tfrac{34}{455}$`, ok: true,
            why: String.raw`There are $\binom{15}{3} = 455$ equally likely sets of 3 balls, and $\binom63 + \binom53 + \binom43 = 20 + 10 + 4 = 34$ of them are one colour.` },
          { t: String.raw`$P(\text{all three different colours}) = \tfrac{120}{455}$`, ok: true,
            why: String.raw`Choose one red, one green and one blue: $6 \cdot 5 \cdot 4 = 120$ sets.` },
          { t: String.raw`If the balls were drawn <em>with</em> replacement, $P(\text{all three the same colour})$ would still be $\tfrac{34}{455}$`,
            why: String.raw`With replacement the $15^3 = 3375$ ordered draws are equally likely and $6^3 + 5^3 + 4^3 = 405$ are one colour, so the probability is $\tfrac{405}{3375} = 0.12$, larger than $\tfrac{34}{455} \approx 0.075$. Replacing a ball makes a repeat of its colour more likely.` },
          { t: String.raw`$P(\text{at least one blue}) = 3 \cdot \tfrac4{15} = \tfrac45$`,
            why: String.raw`This adds $P(\text{draw } i \text{ is blue}) = \tfrac4{15}$ over the three draws, but those events are not disjoint, so the addition rule does not apply. The complement rule gives $1 - \binom{11}{3}\big/\binom{15}{3} = 1 - \tfrac{165}{455} = \tfrac{290}{455} \approx 0.637$.` }
        ],
        solution: String.raw`<p>Drawing without replacement and ignoring order, the sample space is the set of all 3-element subsets of the 15 balls, and each of the $\binom{15}{3} = \frac{15 \cdot 14 \cdot 13}{6} = 455$ subsets is equally likely. So every probability is a count divided by 455 (<tref t="3.1"></tref>).</p>
<p>All the same colour means all red, all green or all blue. These are disjoint, so the counts add: $20 + 10 + 4 = 34$.</p>
<p>All different means exactly one of each colour: $6 \cdot 5 \cdot 4 = 120$.</p>
<p>For "at least one blue", count the complement: no blue means all three come from the 11 non-blue balls, giving $\binom{11}{3} = 165$ subsets.</p>`
      },
      {
        id: 'ch3-q3', type: 'mcq', topic: '3.2', workedLabel: true,
        origin: 'GATE ST 2024, Q.18', originUrl: P24,
        stem: String.raw`<p>Two fair dice, one red and one blue, are tossed independently once. Let $A$ be the event that the red die shows 5 or 6. Let $B$ be the event that the sum of the outcomes is 7, and $C$ the event that the sum of the outcomes is 8. Then which one of the following statements is true?</p>`,
        options: [
          { t: String.raw`$A$ and $B$ are independent as well as $A$ and $C$ are independent`,
            why: String.raw`$A$ and $C$ are not independent: $P(A \cap C) = \tfrac2{36}$ but $P(A)P(C) = \tfrac13 \cdot \tfrac5{36} = \tfrac5{108}$.` },
          { t: String.raw`$A$ and $B$ are independent, but $A$ and $C$ are not independent`, ok: true,
            why: String.raw`$P(A \cap B) = \tfrac2{36} = \tfrac13 \cdot \tfrac16 = P(A)P(B)$, while $P(A \cap C) = \tfrac6{108} \ne \tfrac5{108} = P(A)P(C)$.` },
          { t: String.raw`$A$ and $C$ are independent, but $A$ and $B$ are not independent`,
            why: String.raw`Both halves are reversed: $A, B$ satisfy the product rule and $A, C$ do not.` },
          { t: String.raw`Neither $A$ and $B$ are independent, nor $A$ and $C$ are independent`,
            why: String.raw`$A$ and $B$ are independent, because $P(A \cap B) = P(A)P(B) = \tfrac1{18}$.` }
        ],
        solution: String.raw`<p>The 36 ordered pairs (red, blue) are equally likely. Check the product rule $P(E \cap F) = P(E)P(F)$ (<tref t="3.2"></tref>).</p>
<p>$P(A) = \tfrac{12}{36} = \tfrac13$. $B = \{(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)\}$, so $P(B) = \tfrac6{36} = \tfrac16$. $C = \{(2,6),(3,5),(4,4),(5,3),(6,2)\}$, so $P(C) = \tfrac5{36}$.</p>
<p>$A \cap B = \{(5,2),(6,1)\}$: $P(A \cap B) = \tfrac2{36} = \tfrac1{18} = \tfrac13 \cdot \tfrac16$. Independent.</p>
<p>$A \cap C = \{(5,3),(6,2)\}$: $P(A \cap C) = \tfrac2{36} = \tfrac6{108}$, but $P(A)P(C) = \tfrac5{108}$. Not independent.</p>
<p>The reason: whatever the red die shows, exactly one blue value makes the sum 7. The sum 8 cannot be reached at all when the red die shows 1, so learning the red score changes the chance of an 8.</p>`
      },
      {
        id: 'ch3-q4', type: 'mcq', topic: '3.5', workedLabel: true,
        origin: 'GATE ST 2024, Q.17', originUrl: P24,
        stem: String.raw`<p>Let $X$ be a random variable taking only two values, 1 and 2. Let $M_X(\cdot)$ be the moment generating function of $X$. If the expectation of $X$ is $\tfrac{10}{7}$, then the fourth derivative of $M_X(\cdot)$ evaluated at 0 equals</p>`,
        options: [
          { t: String.raw`$\tfrac{52}{7}$`, val: 52/7, ok: true,
            why: String.raw`$M_X^{(4)}(0) = E(X^4) = 1 \cdot \tfrac47 + 16 \cdot \tfrac37 = \tfrac{52}{7}$.` },
          { t: String.raw`$\tfrac{67}{7}$`, val: 67/7,
            why: String.raw`This is $1 \cdot \tfrac37 + 16 \cdot \tfrac47$: the two probabilities swapped. With $P(X = 2) = \tfrac47$ the mean would be $\tfrac{11}{7}$, not $\tfrac{10}{7}$.` },
          { t: String.raw`$\tfrac{48}{7}$`, val: 48/7,
            why: String.raw`This is $16 \cdot \tfrac37$ alone: the contribution $1^4 \cdot \tfrac47$ of the value 1 has been dropped.` },
          { t: String.raw`$\tfrac{60}{7}$`, val: 60/7,
            why: String.raw`Since $E(X^4) = 1 + 15\,P(X = 2)$, this value needs $P(X = 2) = \tfrac{53}{105}$, which gives $E(X) = \tfrac{158}{105} \ne \tfrac{10}{7}$.` }
        ],
        solution: String.raw`<p><em>Find the distribution.</em> Let $q = P(X = 2)$, so $P(X = 1) = 1 - q$. Then $E(X) = (1 - q) + 2q = 1 + q = \tfrac{10}{7}$, so $q = \tfrac37$.</p>
<p><em>Moments from the MGF.</em> The MGF $M_X(t) = (1 - q)e^t + q e^{2t}$ is finite for all $t$, and its $k$-th derivative at 0 is $E(X^k)$ (<tref t="3.5"></tref>). Directly: $M_X^{(4)}(t) = (1 - q)e^t + 16 q e^{2t}$, so</p>
$$M_X^{(4)}(0) = E(X^4) = \tfrac47 \cdot 1 + \tfrac37 \cdot 16 = \tfrac{4 + 48}{7} = \tfrac{52}{7}.$$`
      },
      {
        id: 'ch3-q5', type: 'nat', topic: '3.2',
        origin: 'Adapted from Siegrist, Random Services, Conditional Probability, Examples: Reliability (exercise on three assembly lines)',
        originUrl: 'https://www.randomservices.org/random/prob/Conditional.html#exm',
        stem: String.raw`<p>A plant has three assembly lines making memory chips. Line 1 makes 50% of the chips and 4% of its chips are defective; line 2 makes 30% with 5% defective; line 3 makes 20% with 1% defective. A chip chosen at random from the plant's output is defective. Find the probability that it came from line 1, rounded to three decimal places.</p>`,
        answer: { min: 0.540, max: 0.541 },
        solution: String.raw`<p>Let $L_i$ be the event that the chip came from line $i$ and $D$ the event that it is defective. The $L_i$ partition the sample space, with $P(L_1) = 0.5$, $P(L_2) = 0.3$, $P(L_3) = 0.2$, and we know $P(D \mid L_i)$.</p>
<p><em>Total probability</em> (<tref t="3.2"></tref>):</p>
$$P(D) = 0.5 \times 0.04 + 0.3 \times 0.05 + 0.2 \times 0.01 = 0.020 + 0.015 + 0.002 = 0.037.$$
<p><em>Bayes' theorem:</em></p>
$$P(L_1 \mid D) = \frac{P(L_1)\,P(D \mid L_1)}{P(D)} = \frac{0.020}{0.037} = \frac{20}{37} \approx 0.5405.$$
<p>Line 1 makes half the chips but about 54% of the defective ones, because its defect rate is above the plant average of 3.7%.</p>`
      },
      {
        id: 'ch3-q6', type: 'mcq', topic: '3.3', workedLabel: true,
        origin: 'GATE ST 2023, Q.46', originUrl: P23,
        stem: String.raw`<p>Let $X$ be a random variable with cumulative distribution function</p>
$$F(x) = \begin{cases} 0, & x < -1, \\ \tfrac14(x + 1), & -1 \le x < 0, \\ \tfrac14(x + 3), & 0 \le x < 1, \\ 1, & x \ge 1. \end{cases}$$
<p>Which one of the following statements is true?</p>`,
        options: [
          { t: String.raw`$\displaystyle\lim_{n \to \infty} P\!\left(-\tfrac12 + \tfrac1n < X < -\tfrac1n\right) = \tfrac58$`,
            why: String.raw`The intervals increase to $(-\tfrac12, 0)$, which does not contain the atom at 0. The limit is $F(0^-) - F(-\tfrac12) = \tfrac14 - \tfrac18 = \tfrac18$.` },
          { t: String.raw`$\displaystyle\lim_{n \to \infty} P\!\left(-\tfrac12 - \tfrac1n < X < \tfrac1n\right) = \tfrac58$`, ok: true,
            why: String.raw`The intervals decrease to $[-\tfrac12, 0]$, which contains the atom at 0. The limit is $F(0) - F(-\tfrac12^-) = \tfrac34 - \tfrac18 = \tfrac58$.` },
          { t: String.raw`$\displaystyle\lim_{n \to \infty} P\!\left(X = \tfrac1n\right) = \tfrac12$`,
            why: String.raw`$F$ is continuous on $(0, 1)$, so $P(X = \tfrac1n) = 0$ for every $n \ge 2$ and the limit is 0. The mass $\tfrac12$ sits at 0 itself, and $\{X = \tfrac1n\}$ never contains 0.` },
          { t: String.raw`$P(X = 0) = \tfrac13$`,
            why: String.raw`$P(X = 0) = F(0) - F(0^-) = \tfrac34 - \tfrac14 = \tfrac12$.` }
        ],
        solution: String.raw`<p>$F$ is continuous except at 0, where it jumps from $F(0^-) = \tfrac14$ to $F(0) = \tfrac34$. So $X$ has an atom $P(X = 0) = \tfrac12$, and the rest of its mass is spread uniformly with density $\tfrac14$ on $(-1, 0)$ and on $(0, 1)$ (<tref t="3.3"></tref>).</p>
<p>For an open interval, $P(a < X < b) = F(b^-) - F(a)$.</p>
<p>(A): $P(-\tfrac12 + \tfrac1n < X < -\tfrac1n) = F(-\tfrac1n) - F(-\tfrac12 + \tfrac1n) = \tfrac14(1 - \tfrac1n) - \tfrac14(\tfrac12 + \tfrac1n) \to \tfrac14 - \tfrac18 = \tfrac18$.</p>
<p>(B): $P(-\tfrac12 - \tfrac1n < X < \tfrac1n) = F(\tfrac1n^-) - F(-\tfrac12 - \tfrac1n) = \tfrac14(3 + \tfrac1n) - \tfrac14(\tfrac12 - \tfrac1n) \to \tfrac34 - \tfrac18 = \tfrac58$.</p>
<p>The two limits differ by exactly the atom $\tfrac12$: one sequence of intervals shrinks onto a set that contains 0, and the other grows towards a set that does not.</p>`
      },
      {
        id: 'ch3-q7', type: 'mcq', topic: '3.6', workedLabel: true,
        origin: 'GATE ST 2025, Q.39', originUrl: P25,
        stem: String.raw`<p>Let $X$ be a random variable with the distribution function</p>
$$F(x) = \begin{cases} 0, & x < 0, \\ \alpha(1 + 2x^2), & 0 \le x < 1, \\ 1, & x \ge 1, \end{cases}$$
<p>where $\alpha$ is a real constant. If the median of $X$ is $\tfrac1{\sqrt2}$, then the value of $\alpha$ equals</p>`,
        options: [
          { t: String.raw`$\tfrac12$`, val: 1/2,
            why: String.raw`Then $F(1^-) = 3\alpha = \tfrac32 > 1$, so $F$ is not a distribution function. Also $F(0) = \tfrac12$ would put the median at 0.` },
          { t: String.raw`$\tfrac13$`, val: 1/3,
            why: String.raw`Then $F(x) = \tfrac12$ when $1 + 2x^2 = \tfrac32$, that is at $x = \tfrac12$, so the median would be $\tfrac12$, not $\tfrac1{\sqrt2}$.` },
          { t: String.raw`$\tfrac14$`, val: 1/4, ok: true,
            why: String.raw`$F(\tfrac1{\sqrt2}) = \tfrac14(1 + 1) = \tfrac12$, and $F$ is continuous and strictly increasing there, so $\tfrac1{\sqrt2}$ is the median.` },
          { t: String.raw`$\tfrac16$`, val: 1/6,
            why: String.raw`Then $F(1^-) = \tfrac12$ and $F(1) = 1$, so the median would be 1.` }
        ],
        solution: String.raw`<p>A median $m$ satisfies $F(m^-) \le \tfrac12 \le F(m)$ (<tref t="3.6"></tref>). On $(0, 1)$ the function $F$ is continuous and strictly increasing, so a median $m = \tfrac1{\sqrt2}$ in that interval must satisfy $F(m) = \tfrac12$:</p>
$$\alpha\left(1 + 2 \cdot \tfrac12\right) = 2\alpha = \tfrac12 \quad\Longrightarrow\quad \alpha = \tfrac14.$$
<p><em>Check that this $F$ is valid.</em> With $\alpha = \tfrac14$, $F$ is non-decreasing (jumps of $\tfrac14$ at 0 and at 1, since $F(0) = \tfrac14$ and $F(1^-) = \tfrac34$) and right-continuous, with limits 0 and 1. For $\alpha > \tfrac13$, $F(1^-) = 3\alpha > 1$ and $F$ would not be a distribution function.</p>`
      },
      {
        id: 'ch3-q8', type: 'nat', topic: '3.4',
        origin: 'Adapted from Siegrist, Random Services, Expected Value, Examples: Beta Distributions (exercise on curving test grades)',
        originUrl: 'https://www.randomservices.org/random/expect/Properties.html#bet1',
        stem: String.raw`<p>A test score is $100X$, where $X$ has density $f(x) = 12x(1 - x)^2$ for $0 \le x \le 1$. The scores are low, so the teacher curves them to $Z = 100\sqrt{X}$. Find $E(Z)$, to two decimal places.</p>`,
        answer: { min: 60.9, max: 61.0 },
        solution: String.raw`<p>By the change of variables formula (<tref t="3.4"></tref>), $E(Z) = 100\,E(\sqrt X) = 100 \int_0^1 \sqrt{x}\, 12x(1 - x)^2\,dx$; there is no need to find the density of $Z$.</p>
<p>Expand $\sqrt x \cdot x (1 - x)^2 = x^{3/2} - 2x^{5/2} + x^{7/2}$ and integrate term by term:</p>
$$\int_0^1 \left(x^{3/2} - 2x^{5/2} + x^{7/2}\right) dx = \tfrac25 - \tfrac47 + \tfrac29 = \tfrac{126 - 180 + 70}{315} = \tfrac{16}{315}.$$
$$E(Z) = 100 \cdot 12 \cdot \tfrac{16}{315} = \tfrac{19200}{315} = \tfrac{1280}{21} \approx 60.95.$$
<p><em>Check of scale.</em> $E(100X) = 100 \int_0^1 12x^2(1-x)^2\,dx = 100 \cdot \tfrac25 = 40$. A common slip is to compute $100\sqrt{E(X)} = 100\sqrt{0.4} \approx 63.25$; but $E(\sqrt X) \ne \sqrt{E(X)}$, and for the concave square root the first is always the smaller (<tref t="3.7"></tref>).</p>`
      },
      {
        id: 'ch3-q9', type: 'nat', topic: '3.6', workedLabel: true,
        origin: 'GATE ST 2026, Q.30', originUrl: P26,
        stem: String.raw`<p>Let $X$ be a continuous random variable having distribution function $F$. If $Y = -3\ln F(X)$, then $E(Y)$ equals ____ (answer in integer).</p>`,
        answer: { min: 3, max: 3 },
        solution: String.raw`<p><em>Step 1.</em> Since $F$ is continuous, $U = F(X)$ is uniform on $(0, 1)$, by the probability integral transform (<tref t="3.6"></tref>).</p>
<p><em>Step 2.</em> For $y > 0$, $P(-\ln U > y) = P(U < e^{-y}) = e^{-y}$. So $-\ln U$ is exponential with rate 1 and mean 1.</p>
<p><em>Step 3.</em> $E(Y) = 3\,E(-\ln U) = 3$.</p>
<p>Directly: $E(-\ln U) = \int_0^1 (-\ln u)\,du = \big[u - u\ln u\big]_0^1 = 1$.</p>
<p>The answer is the same for every continuous $F$. If $F$ had a jump, $F(X)$ would not be uniform and the argument would fail.</p>`
      },
      {
        id: 'ch3-q10', type: 'nat', topic: '3.1',
        origin: 'Adapted from Siegrist, Random Services, Probability Measures, Examples: Cards (exercise on hands void in a suit)',
        originUrl: 'https://www.randomservices.org/random/prob/Probability.html#card5',
        stem: String.raw`<p>A poker hand of 5 cards is dealt from a standard 52-card deck; all $\binom{52}{5}$ hands are equally likely. A hand is <em>void</em> in a suit if it has no card of that suit. Find the probability that the hand is void in at least one suit, rounded to three decimal places.</p>`,
        answer: { min: 0.736, max: 0.737 },
        solution: String.raw`<p>Let $V_i$ be the event that the hand is void in suit $i$, for $i = 1, 2, 3, 4$. We want $P(V_1 \cup V_2 \cup V_3 \cup V_4)$. The events overlap (a hand can miss two suits), so use inclusion–exclusion (<tref t="3.1"></tref>).</p>
<p>Void in a given set of $j$ suits means all 5 cards come from the other $52 - 13j$ cards. So</p>
$$P(V_i) = \frac{\binom{39}{5}}{\binom{52}{5}}, \quad P(V_i \cap V_k) = \frac{\binom{26}{5}}{\binom{52}{5}}, \quad P(V_i \cap V_k \cap V_l) = \frac{\binom{13}{5}}{\binom{52}{5}},$$
<p>and $P(V_1 \cap V_2 \cap V_3 \cap V_4) = 0$, since a hand cannot be void in every suit. There are $\binom41 = 4$ single suits, $\binom42 = 6$ pairs and $\binom43 = 4$ triples:</p>
$$P\Big(\bigcup_i V_i\Big) = \frac{4 \cdot 575\,757 - 6 \cdot 65\,780 + 4 \cdot 1287}{2\,598\,960} = \frac{1\,913\,496}{2\,598\,960} \approx 0.7363.$$
<p>Just adding the four $P(V_i)$ gives $4 \times 0.2215 \approx 0.886$; that counts a hand void in two suits twice.</p>`
      },
      {
        id: 'ch3-q11', type: 'nat', topic: '3.4', workedLabel: true,
        origin: 'GATE ST 2022, Q.26', originUrl: P22,
        stem: String.raw`<p>Let $X$ be a random variable with the probability mass function $p_X(x) = \left(\tfrac34\right)^{x-1}\left(\tfrac14\right)$, $x = 1, 2, 3, \dots$. Then the value of</p>
$$\sum_{n=0}^{\infty} P(n < X \le n + 3)$$
<p>(rounded off to two decimal places) is equal to ____</p>`,
        answer: { min: 2.30, max: 2.32 },
        note: String.raw`This $X$ counts trials up to and including the first success, with success probability $\tfrac14$: the site's convention for the geometric distribution.`,
        solution: String.raw`<p>Write each term with the right tail $P(X > k)$: $P(n < X \le n + 3) = P(X > n) - P(X > n + 3)$.</p>
<p>Here $P(X > k) = \left(\tfrac34\right)^k$ for $k \ge 0$ (the first $k$ trials all fail). The tails are summable, so the series splits:</p>
$$\sum_{n=0}^\infty P(X > n) - \sum_{n=0}^\infty P(X > n+3) = P(X > 0) + P(X > 1) + P(X > 2).$$
$$= 1 + \tfrac34 + \tfrac9{16} = \tfrac{37}{16} = 2.3125.$$
<p><em>Second route.</em> Swap the order of summation. Each value $x$ is counted once for every $n \ge 0$ with $x - 3 \le n < x$, which is $\min(x, 3)$ values of $n$. So the sum equals $E[\min(X, 3)]$ (<tref t="3.4"></tref>):</p>
$$1 \cdot \tfrac14 + 2 \cdot \tfrac3{16} + 3 \cdot \tfrac9{16} = \tfrac{4 + 6 + 27}{16} = \tfrac{37}{16}.$$
<p>Rounded, 2.31, inside the key's range 2.30 to 2.32.</p>`
      },
      {
        id: 'ch3-q12', type: 'mcq', topic: '3.6', workedLabel: true,
        origin: 'GATE ST 2024, Q.38', originUrl: P24,
        stem: String.raw`<p>Let $X$ be a random variable with probability density function</p>
$$f(x) = \begin{cases} \tfrac38 (x + 1)^2, & -1 < x < 1, \\ 0, & \text{otherwise}. \end{cases}$$
<p>If $Y = 1 - X^2$, then $P\!\left(Y \le \tfrac34\right)$ equals</p>`,
        options: [
          { t: String.raw`$\tfrac{19}{32}$`, val: 19/32, ok: true,
            why: String.raw`$P(X \le -\tfrac12) + P(X \ge \tfrac12) = \tfrac1{64} + \tfrac{37}{64} = \tfrac{38}{64}$.` },
          { t: String.raw`$\tfrac9{16}$`, val: 9/16,
            why: String.raw`$\tfrac9{16} = \tfrac{36}{64}$ is smaller than $P(X \ge \tfrac12) = \tfrac{37}{64}$ alone, yet the event $\{Y \le \tfrac34\}$ contains $\{X \ge \tfrac12\}$. Both branches, $X \ge \tfrac12$ and $X \le -\tfrac12$, must be added.` },
          { t: String.raw`$\tfrac{15}{32}$`, val: 15/32,
            why: String.raw`$\tfrac{15}{32} = \tfrac{30}{64}$ is also below the right tail $\tfrac{37}{64}$, so it is too small for the same reason.` },
          { t: String.raw`$\tfrac58$`, val: 5/8,
            why: String.raw`$\tfrac58 = \tfrac{40}{64}$, which exceeds the true $\tfrac{38}{64}$. The left tail is only $\tfrac1{64}$, because the density is small near $-1$.` }
        ],
        solution: String.raw`<p><em>Translate the event.</em> $Y \le \tfrac34 \iff X^2 \ge \tfrac14 \iff X \le -\tfrac12$ or $X \ge \tfrac12$. The map $x \mapsto 1 - x^2$ is not one-to-one, so both branches count (<tref t="3.6"></tref>).</p>
<p><em>Antiderivative.</em> $\int \tfrac38 (x+1)^2\,dx = \tfrac18 (x+1)^3$.</p>
$$P(X \le -\tfrac12) = \tfrac18\left[(\tfrac12)^3 - 0\right] = \tfrac1{64}, \qquad P(X \ge \tfrac12) = \tfrac18\left[2^3 - (\tfrac32)^3\right] = \tfrac18 \cdot \tfrac{37}{8} = \tfrac{37}{64}.$$
$$P(Y \le \tfrac34) = \tfrac{1 + 37}{64} = \tfrac{38}{64} = \tfrac{19}{32}.$$`
      },
      {
        id: 'ch3-q13', type: 'mcq', topic: '3.5', workedLabel: true,
        origin: 'GATE ST 2026, Q.14', originUrl: P26,
        stem: String.raw`<p>Let $X$ and $Y$ be two independent discrete random variables such that the moment generating functions of $X$ and $X + Y$ are given by</p>
$$M_X(t) = \frac{1 + 2e^{-t} + 3e^{2t}}{6}, \qquad M_{X+Y}(t) = \frac{2 + e^{t} + 3e^{3t}}{6}, \qquad t \in \R,$$
<p>respectively. Then which of the following statements is correct?</p>`,
        options: [
          { t: String.raw`$P(XY = 0) = \tfrac16$`, ok: true,
            why: String.raw`$Y = 1$ with probability 1, so $XY = X$ and $P(XY = 0) = P(X = 0) = \tfrac16$.` },
          { t: String.raw`$P(XY = 2) = \tfrac16$`,
            why: String.raw`$P(XY = 2) = P(X = 2) = \tfrac36 = \tfrac12$. The $\tfrac16$ is the coefficient of $e^{0 \cdot t}$, not of $e^{2t}$.` },
          { t: String.raw`$E(X) = 0$`,
            why: String.raw`$E(X) = M_X'(0) = \tfrac{-2 + 6}{6} = \tfrac23$.` },
          { t: String.raw`$\operatorname{Var}(Y) = 1$`,
            why: String.raw`$Y$ is the constant 1, so $\Var(Y) = 0$.` }
        ],
        solution: String.raw`<p><em>Read off the law of $X$.</em> An MGF of the form $\sum_k p_k e^{kt}$ belongs to the variable with $P(X = k) = p_k$, and an MGF finite near 0 determines the distribution (<tref t="3.5"></tref>). So $P(X = 0) = \tfrac16$, $P(X = -1) = \tfrac26$, $P(X = 2) = \tfrac36$.</p>
<p><em>Find $Y$.</em> By independence, $M_{X+Y}(t) = M_X(t)\,M_Y(t)$. Factor $e^t$ out of $M_{X+Y}$:</p>
$$\frac{2 + e^t + 3e^{3t}}{6} = e^t \cdot \frac{2e^{-t} + 1 + 3e^{2t}}{6} = e^t\,M_X(t).$$
<p>So $M_Y(t) = e^t$ for all $t$, which is the MGF of the constant 1. By uniqueness, $P(Y = 1) = 1$.</p>
<p><em>Check each option.</em> Since $XY = X$: $P(XY = 0) = \tfrac16$ and $P(XY = 2) = \tfrac12$. $E(X) = -1 \cdot \tfrac26 + 2 \cdot \tfrac36 = \tfrac23$. $\Var(Y) = 0$.</p>`
      },
      {
        id: 'ch3-q14', type: 'mcq', topic: '3.7', workedLabel: true,
        origin: 'GATE ST 2026, Q.17', originUrl: P26,
        stem: String.raw`<p>Let $X$ be a random variable with the probability density function</p>
$$f(x) = \begin{cases} 4x^2 e^{-2x}, & x > 0, \\ 0, & \text{otherwise}. \end{cases}$$
<p>If $Y = \ln X$, then which of the following statements is correct?</p>`,
        options: [
          { t: String.raw`$E(Y)$ is not finite`,
            why: String.raw`$E|\ln X| = \int_0^\infty |\ln x|\, 4x^2 e^{-2x}\,dx < \infty$: near 0, $x^2 |\ln x| \to 0$; for large $x$, $\ln x \le x$ and $\int x^3 e^{-2x}\,dx$ is finite.` },
          { t: String.raw`$E(Y) = \ln \tfrac32$`,
            why: String.raw`Equality in Jensen's inequality for the strictly concave $\ln$ would need $X$ to be constant, and $X$ has a density.` },
          { t: String.raw`$E(Y) > \ln \tfrac32$`,
            why: String.raw`This reverses Jensen's inequality. For a concave function the inequality is $E[g(X)] \le g(E X)$.` },
          { t: String.raw`$E(Y) < \ln \tfrac32$`, ok: true,
            why: String.raw`$\ln$ is strictly concave and $X$ is not constant, so $E(\ln X) < \ln E(X) = \ln \tfrac32$.` }
        ],
        solution: String.raw`<p><em>Mean of $X$.</em> Using $\int_0^\infty x^k e^{-2x}\,dx = \frac{k!}{2^{k+1}}$:</p>
$$\int_0^\infty 4x^2 e^{-2x}\,dx = 4 \cdot \tfrac{2}{8} = 1 \text{ (a valid density)}, \qquad E(X) = \int_0^\infty 4x^3 e^{-2x}\,dx = 4 \cdot \tfrac{6}{16} = \tfrac32.$$
<p><em>Jensen.</em> $g(x) = \ln x$ has $g''(x) = -1/x^2 < 0$ on $(0, \infty)$, so $-g$ is strictly convex. Apply Jensen's inequality to $-g$ (<tref t="3.7"></tref>). $E(Y)$ is finite (see option A) and $X$ is not constant, so</p>
$$E(\ln X) < \ln E(X) = \ln \tfrac32 \approx 0.405.$$
<p>For reference, $X$ is gamma with shape 3 and rate 2, and $E(\ln X) \approx 0.230$ by numerical integration. Jensen gives the answer without computing this.</p>`
      },
      {
        id: 'ch3-q15', type: 'nat', topic: '3.7',
        origin: 'Adapted from Grinstead and Snell, Introduction to Probability, §8.1, Exercises 6 and 7',
        originUrl: 'https://math.dartmouth.edu/~prob/prob/prob.pdf',
        stem: String.raw`<p>A coin with unknown probability $p$ of heads is tossed $n$ times. Let $S_n$ be the number of heads; it has mean $np$ and variance $np(1 - p)$. Using Chebyshev's inequality together with $p(1-p) \le \tfrac14$, what is the smallest $n$ that guarantees</p>
$$P\left(\left|\frac{S_n}{n} - p\right| \ge 0.1\right) \le 0.05$$
<p>whatever the value of $p$?</p>`,
        answer: { min: 500, max: 500 },
        solution: String.raw`<p><em>Mean and variance of the proportion.</em> $E(S_n/n) = p$ and $\Var(S_n/n) = \frac{np(1-p)}{n^2} = \frac{p(1-p)}{n}$ (<tref t="3.4"></tref>).</p>
<p><em>Chebyshev</em> with distance $0.1$ (<tref t="3.7"></tref>):</p>
$$P\left(\left|\frac{S_n}{n} - p\right| \ge 0.1\right) \le \frac{p(1-p)}{n\,(0.1)^2} \le \frac{1/4}{0.01\,n} = \frac{25}{n}.$$
<p>The last step uses $p(1 - p) = \tfrac14 - (p - \tfrac12)^2 \le \tfrac14$, which removes the unknown $p$.</p>
<p><em>Solve.</em> $\frac{25}{n} \le 0.05 \iff n \ge 500$. So $n = 500$.</p>
<p>The bound is safe but crude. At $p = \tfrac12$ the exact binomial probability is below $10^{-5}$ for $n = 500$, and already about $0.018$ for $n = 150$.</p>`
      },
      {
        id: 'ch3-q16', type: 'msq', topic: '3.2', workedLabel: true,
        origin: 'GATE ST 2022, Q.45', originUrl: P22,
        stem: String.raw`<p>Suppose $X_1, X_2, \dots, X_n, \dots$ are independent exponential random variables with the mean $\tfrac12$. Let the notation $i.o.$ denote 'infinitely often'. Then which of the following is/are true?</p>`,
        options: [
          { t: String.raw`$P\Big(\big\{X_n > \tfrac{\epsilon}{2} \log_e n\big\}\ i.o.\Big) = 1$ for $0 < \epsilon \le 1$`, ok: true,
            why: String.raw`$P\big(X_n > \tfrac\epsilon2 \ln n\big) = e^{-2 \cdot \frac\epsilon2 \ln n} = n^{-\epsilon}$, and $\sum n^{-\epsilon} = \infty$ for $\epsilon \le 1$. The events are independent, so the second Borel–Cantelli lemma gives probability 1.` },
          { t: String.raw`$P\Big(\big\{X_n < \tfrac{\epsilon}{2} \log_e n\big\}\ i.o.\Big) = 1$ for $0 < \epsilon \le 1$`, ok: true,
            why: String.raw`$P\big(X_n < \tfrac\epsilon2 \ln n\big) = 1 - n^{-\epsilon} \to 1$, so the sum of these probabilities diverges, and the second lemma gives probability 1.` },
          { t: String.raw`$P\Big(\big\{X_n > \tfrac{\epsilon}{2} \log_e n\big\}\ i.o.\Big) = 1$ for $\epsilon > 1$`,
            why: String.raw`For $\epsilon > 1$, $\sum n^{-\epsilon} < \infty$, so by the first Borel–Cantelli lemma the probability is 0, not 1.` },
          { t: String.raw`$P\Big(\big\{X_n < \tfrac{\epsilon}{2} \log_e n\big\}\ i.o.\Big) = 1$ for $\epsilon > 1$`, ok: true,
            why: String.raw`As in (B), $1 - n^{-\epsilon} \to 1$ for every $\epsilon > 0$, so the probabilities sum to $\infty$ and the second lemma applies.` }
        ],
        solution: String.raw`<p><em>Tail probability.</em> Mean $\tfrac12$ means rate 2, so $P(X_n > x) = e^{-2x}$ for $x \ge 0$. With $x = \tfrac\epsilon2 \ln n$,
$$P\Big(X_n > \tfrac\epsilon2 \ln n\Big) = e^{-\epsilon \ln n} = n^{-\epsilon}, \qquad P\Big(X_n < \tfrac\epsilon2 \ln n\Big) = 1 - n^{-\epsilon}.$$</p>
<p><em>Borel–Cantelli.</em> The events concern different $X_n$, so they are independent. If the probabilities have a finite sum, the events happen only finitely often (first lemma, <tref t="3.1"></tref>); if the sum is infinite, they happen infinitely often with probability 1 (second lemma, <tref t="3.2"></tref>).</p>
<ul><li>$\sum_n n^{-\epsilon}$ diverges for $\epsilon \le 1$ and converges for $\epsilon > 1$: (A) is true and (C) is false.</li>
<li>$\sum_n (1 - n^{-\epsilon}) = \infty$ for every $\epsilon > 0$, since the terms tend to 1: (B) and (D) are true.</li></ul>
<p>Answer: (A), (B), (D), as in the official key.</p>`
      },
      {
        id: 'ch3-q17', type: 'msq', topic: '3.5', workedLabel: true,
        origin: 'GATE ST 2022, Q.49', originUrl: P22,
        stem: String.raw`<p>Let $X$ be a random variable such that
$$P\Big(\frac{a}{2\pi} X \in \Z\Big) = 1, \qquad a > 0,$$
where $\Z$ denotes the set of all integers. If $\phi_X(t)$, $t \in \R$, denotes the characteristic function of $X$, then which of the following is/are true?</p>`,
        options: [
          { t: String.raw`$\phi_X(a) = 1$`, ok: true,
            why: String.raw`With probability 1, $aX = 2\pi k$ for an integer $k$, so $e^{iaX} = e^{2\pi i k} = 1$ and $\phi_X(a) = E(e^{iaX}) = 1$.` },
          { t: String.raw`$\phi_X(\cdot)$ is periodic with period $a$`, ok: true,
            why: String.raw`$\phi_X(t + a) = E\big(e^{itX} e^{iaX}\big) = E\big(e^{itX}\big) = \phi_X(t)$, because $e^{iaX} = 1$ almost surely.` },
          { t: String.raw`$|\phi_X(t)| < 1$ for all $t \ne a$`,
            why: String.raw`$\phi_X(0) = 1$ and $0 \ne a$. By periodicity also $\phi_X(2a) = 1$.` },
          { t: String.raw`$\displaystyle\int_0^{2\pi} e^{-itn} \phi_X(t)\,dt = \pi\, P\Big(X = \frac{2\pi n}{a}\Big)$, $n \in \Z$, $i = \sqrt{-1}$`,
            why: String.raw`Take $a = 2\pi$ and $X = 0$. Then $\phi_X \equiv 1$, and for $n = 0$ the left side is $2\pi$ while the right side is $\pi P(X = 0) = \pi$.` }
        ],
        solution: String.raw`<p>The condition says that, almost surely, $X = \frac{2\pi K}{a}$ for some integer-valued random variable $K$. Then $e^{iaX} = e^{2\pi i K} = 1$ almost surely, and since expectation ignores events of probability 0 (<tref t="3.4"></tref>):</p>
<ul><li>$\phi_X(a) = E(e^{iaX}) = 1$, so (A) is true.</li>
<li>$\phi_X(t + a) = E(e^{itX} e^{iaX}) = \phi_X(t)$, so (B) is true.</li>
<li>Every characteristic function has $\phi_X(0) = 1$ (<tref t="3.5"></tref>), so (C) fails at $t = 0$.</li>
<li>For (D), write $\phi_X(t) = \sum_k p_k e^{2\pi i k t/a}$, with $p_k = P(K = k)$. The integral picks out terms through $\int_0^{2\pi} e^{it(2\pi k/a - n)}\,dt$, which is $2\pi$ when $2\pi k / a = n$, not $\pi$. The example $a = 2\pi$, $X = 0$, $n = 0$ gives $2\pi \ne \pi$.</li></ul>
<p>Answer: (A), (B), as in the official key.</p>`
      },
      {
        id: 'ch3-q18', type: 'msq', topic: '3.3',
        origin: 'Adapted from MIT 6.436J (Fall 2018), Homework 3, Exercise 2 (a distribution function is continuous at a point exactly when that point has probability 0)',
        originUrl: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_hw3/',
        stem: String.raw`<p>The following statements concern the distribution function $F$ of a random variable $X$: its jumps, its continuity and its smoothness. Which of them are true?</p>`,
        options: [
          { t: String.raw`If $F$ is continuous at every $x$, then $P(X = x) = 0$ for every $x$`, ok: true,
            why: String.raw`$P(X = x) = F(x) - F(x^-)$, which is 0 wherever $F$ is continuous.` },
          { t: String.raw`If $F$ is continuous at every $x$, then $X$ has a probability density function`,
            why: String.raw`The Cantor distribution has a continuous distribution function but no density: it puts probability 1 on a set of length 0, which any density would give probability 0. (This counterexample is not in the GATE ST syllabus. The fact itself, that a continuous distribution function need not have a density, is worth knowing.)` },
          { t: String.raw`If $T$ is exponential with rate 1, the distribution function of $\min(T, 2)$ jumps by $e^{-2}$ at 2`, ok: true,
            why: String.raw`$P(\min(T, 2) = 2) = P(T \ge 2) = e^{-2}$, and the jump at a point equals its probability.` },
          { t: String.raw`If $P(X = x_0) = 0$, then $F$ is differentiable at $x_0$`,
            why: String.raw`Take $X$ uniform on $(0, 1)$ and $x_0 = 0$. Then $P(X = 0) = 0$, but $F$ has slope 0 to the left of 0 and slope 1 to the right.` }
        ],
        solution: String.raw`<p>By continuity of probability from below, $F(x_0^-) = P(X < x_0)$, so $F(x_0) - F(x_0^-) = P(X = x_0)$ (<tref t="3.3"></tref>). Hence $F$ is continuous at $x_0$ exactly when $P(X = x_0) = 0$: this is the source exercise, and it settles the first statement.</p>
<p>Continuity is much weaker than having a density, and having a density is weaker than differentiability everywhere. The Cantor distribution is continuous with no density, and the uniform distribution function has corners at 0 and 1. A jump, on the other hand, is always an atom: the capped lifetime $\min(T, 2)$ has one at 2, so it is mixed.</p>`
      },
      {
        id: 'ch3-q19', type: 'msq', topic: '3.1', scope: 'beyond',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 4, Exercise 6 (finite, cofinite, countable and co-countable sets)',
        originUrl: JAG,
        stem: String.raw`<p>Let $\Omega$ be an infinite set. Which of the following collections are σ-algebras on $\Omega$?</p>`,
        options: [
          { t: String.raw`All finite subsets of $\Omega$`,
            why: String.raw`A σ-algebra must contain $\Omega$ itself, and $\Omega$ is infinite.` },
          { t: String.raw`All subsets that are finite or have a finite complement`,
            why: String.raw`It is an algebra but not a σ-algebra. Pick distinct points $\omega_1, \omega_2, \dots$: the countable union of the singletons $\{\omega_{2k}\}$ is infinite, and its complement contains all the $\omega_{2k-1}$, so it is infinite too.` },
          { t: String.raw`All subsets that are countable or have a countable complement`, ok: true,
            why: String.raw`It contains $\Omega$ (complement empty), is symmetric under complements, and a countable union is either a countable union of countable sets, hence countable, or contains a set with countable complement, so its own complement is countable.` },
          { t: String.raw`All subsets of $\Omega$`, ok: true,
            why: String.raw`The power set is closed under every set operation.` }
        ],
        solution: String.raw`<p>A σ-algebra must contain $\Omega$ and be closed under complements and countable unions (<tref t="3.1"></tref>).</p>
<ul><li>Finite sets fail the first requirement, since $\Omega$ is infinite.</li>
<li>Finite-or-cofinite sets pass the first two and are closed under <em>finite</em> unions, but a countable union of singletons can be infinite with infinite complement.</li>
<li>Countable-or-co-countable sets pass all three, because a countable union of countable sets is countable.</li>
<li>The power set is the largest σ-algebra.</li></ul>
<p>Answer: (C), (D).</p>`
      },
      {
        id: 'ch3-q20', type: 'msq', topic: '3.1', scope: 'beyond',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 4, Exercise 3, and Lecture 7, Exercises 2 and 3 (operations on σ-algebras and generated σ-algebras)',
        originUrl: JAG,
        stem: String.raw`<p>Let $\Omega$ be a set, and write $\sigma(\mathcal{C})$ for the σ-algebra generated by a collection $\mathcal{C}$ of subsets of $\Omega$. Which statements are true?</p>`,
        options: [
          { t: String.raw`The intersection $\F \cap \mathcal{G}$ of two σ-algebras on $\Omega$ is a σ-algebra`, ok: true,
            why: String.raw`Each requirement holds in both, so it holds in the sets common to both; the same works for any family of σ-algebras.` },
          { t: String.raw`The union $\F \cup \mathcal{G}$ of two σ-algebras on $\Omega$ is a σ-algebra`,
            why: String.raw`On $\Omega = \{1, 2, 3\}$ take $\F = \{\varnothing, \{1\}, \{2,3\}, \Omega\}$ and $\mathcal{G} = \{\varnothing, \{2\}, \{1,3\}, \Omega\}$. The union contains $\{1\}$ and $\{2\}$ but not $\{1, 2\}$.` },
          { t: String.raw`If $\mathcal{C} \subseteq \mathcal{D}$, then $\sigma(\mathcal{C}) \subseteq \sigma(\mathcal{D})$`, ok: true,
            why: String.raw`$\sigma(\mathcal{D})$ is a σ-algebra containing $\mathcal{D}$, hence $\mathcal{C}$, and $\sigma(\mathcal{C})$ is the smallest such σ-algebra.` },
          { t: String.raw`$\sigma(\mathcal{C}) = \mathcal{C}$ for every collection $\mathcal{C}$`,
            why: String.raw`This holds exactly when $\mathcal{C}$ is already a σ-algebra. For $\mathcal{C} = \{\{1\}\}$ on $\{1, 2, 3\}$, $\sigma(\mathcal{C}) = \{\varnothing, \{1\}, \{2, 3\}, \Omega\}$ has four sets.` }
        ],
        solution: String.raw`<p>The key fact is that $\sigma(\mathcal{C})$ is the intersection of all σ-algebras containing $\mathcal{C}$, and an intersection of σ-algebras is a σ-algebra. That gives (A) and (C). Unions of σ-algebras can fail to be closed under unions of their members, which rules out (B), and a collection generates itself only when it is already a σ-algebra, which rules out (D).</p>
<p>Answer: (A), (C).</p>`
      },
      {
        id: 'ch3-q21', type: 'nat', topic: '3.1', scope: 'beyond',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 7, Exercise 7 (the Cantor set has Lebesgue measure 0)',
        originUrl: JAG,
        stem: String.raw`<p>Start with $[0, 1]$. At each step, remove the open middle third of every closed interval that remains. What is the total length removed after <strong>four</strong> steps? Give the answer to two decimal places.</p>`,
        answer: { min: 0.80, max: 0.81 },
        solution: String.raw`<p>After $n$ steps there are $2^n$ intervals, each of length $3^{-n}$, so the remaining length is $(2/3)^n$. After four steps it is $\frac{16}{81}$, and the removed length is
$$1 - \frac{16}{81} = \frac{65}{81} \approx 0.802.$$
Step by step: $\frac13 + \frac29 + \frac4{27} + \frac8{81} = \frac{27 + 18 + 12 + 8}{81} = \frac{65}{81}$. As $n \to \infty$ the remaining length $(2/3)^n \to 0$, and by continuity from above the Cantor set has Lebesgue measure 0 (<tref t="3.1"></tref>).</p>`
      },
      {
        id: 'ch3-q22', type: 'msq', topic: '3.1', scope: 'beyond',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 8, §8.1 (Examples 1 and 2) and Exercise 2(d), (f) (events decided by finitely many tosses)',
        originUrl: JAG,
        stem: String.raw`<p>A coin is tossed infinitely often. Let $\F_0$ be the collection of events whose occurrence can be decided by looking at the first $n$ tosses for some finite $n$ (the number may depend on the event). Which of these events belong to $\F_0$?</p>`,
        options: [
          { t: String.raw`The third toss is heads`, ok: true,
            why: String.raw`It is decided by the first three tosses.` },
          { t: String.raw`Tails appears infinitely many times`,
            why: String.raw`No prefix decides it: any prefix can be continued with all heads (event fails) or all tails (event holds).` },
          { t: String.raw`Exactly two of the first four tosses are heads`, ok: true,
            why: String.raw`It is decided by the first four tosses.` },
          { t: String.raw`Every odd-numbered toss is heads`,
            why: String.raw`If all the odd tosses seen so far are heads, the next odd toss can still be tails, so no prefix decides the event. It is a countable intersection of events in $\F_0$, which shows $\F_0$ is not a σ-algebra.` }
        ],
        solution: String.raw`<p>An event is in $\F_0$ when some fixed number $n$ of tosses settles it for every outcome. (A) and (C) are settled by 3 and 4 tosses. (B) and (D) depend on the whole infinite sequence: for every $n$ there are two sequences agreeing in the first $n$ tosses, one in the event and one not. Both are still events of the σ-algebra $\F = \sigma(\F_0)$, as countable intersections and unions of sets in $\F_0$.</p>
<p>Answer: (A), (C).</p>`
      },
      {
        id: 'ch3-q23', type: 'mcq', topic: '3.1', scope: 'beyond',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 8, Exercise 2(e), (g), (h) (the probability of infinitely many tails)',
        originUrl: JAG,
        stem: String.raw`<p>A fair coin is tossed infinitely often, with the uniform measure on $\F = \sigma(\F_0)$ as in Lecture 8. Let $A$ be the event that tails appears infinitely many times. Then:</p>`,
        options: [
          { t: String.raw`$P(A) = 0$`,
            why: String.raw`It is the complement $A^c$ that has probability 0.` },
          { t: String.raw`$P(A) = \tfrac12$`,
            why: String.raw`There is no symmetry between "infinitely many tails" and its complement "finitely many tails"; the second is a countable set.` },
          { t: String.raw`$P(A) = 1$`, ok: true,
            why: String.raw`$A^c$, "only finitely many tails", is countable, and every single sequence has probability 0.` },
          { t: String.raw`$P(A)$ is undefined, because $A$ is not in $\F_0$`,
            why: String.raw`$A = \bigcap_n \bigcup_{i \ge n} \{\text{toss } i \text{ is tails}\}$ is built from sets in $\F_0$ by countable operations, so it is in $\F$ and has a probability.` }
        ],
        solution: String.raw`<p><em>$A$ is an event.</em> $A = \bigcap_{n\ge1} \bigcup_{i \ge n} A_i$, where $A_i$ is "toss $i$ is tails" and $A_i \in \F_0$. So $A \in \F$.</p>
<p><em>$A^c$ is countable.</em> A sequence with finitely many tails is all heads after some toss $n$; for each $n$ there are $2^n$ such sequences, and a countable union of finite sets is countable.</p>
<p><em>Single sequences have probability 0.</em> A sequence lies in the set of outcomes agreeing with it in the first $n$ tosses, which has probability $2^{-n}$ for every $n$.</p>
<p>By countable additivity $P(A^c) = 0$, so $P(A) = 1$.</p>
<p>Answer: (C).</p>`
      },
      {
        id: 'ch3-q24', type: 'nat', topic: '3.4', scope: 'beyond',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 17, Exercise 1(c) (the Lebesgue integral of a multiple of the indicator of the irrationals)',
        originUrl: JAG,
        stem: String.raw`<p>On $(\R, \B(\R), \lambda)$, where $\lambda$ is Lebesgue measure, let $f(x) = 3$ if $x$ is an irrational number in $[0, 3]$ and $f(x) = 0$ otherwise. What is $\int f\,d\lambda$?</p>`,
        answer: { min: 9, max: 9 },
        solution: String.raw`<p>$f = 3 \cdot \1_E$ with $E = [0, 3] \setminus \Q$, a simple function, so $\int f\,d\lambda = 3\,\lambda(E)$. The rationals in $[0, 3]$ are countable, and each point has length 0, so they have measure 0 and $\lambda(E) = \lambda([0, 3]) = 3$. Hence $\int f\,d\lambda = 3 \times 3 = 9$.</p>
<p>This $f$ has no Riemann integral: every interval contains points where $f = 3$ and points where $f = 0$, as with the Dirichlet function in <tref t="3.4"></tref>.</p>`
      },
      {
        id: 'ch3-q25', type: 'nat', topic: '3.4', scope: 'beyond',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 18, Exercise 4(b) (integration against the counting measure)',
        originUrl: JAG,
        stem: String.raw`<p>Let $\mu = \sum_{n=1}^\infty \delta_n$ be the counting measure on the positive integers, so $\mu(A)$ is the number of positive integers in the Borel set $A$. Let $g(x) = |x|\,2^{-|x|}$. What is $\int g\,d\mu$?</p>`,
        answer: { min: 2, max: 2 },
        solution: String.raw`<p>Integration against the counting measure is summation over the points it counts: $\int g\,d\mu = \sum_{n=1}^\infty g(n)$. Here
$$\int g\,d\mu = \sum_{n=1}^\infty \frac{n}{2^n} = \frac{1/2}{(1 - 1/2)^2} = 2,$$
using $\sum_{n \ge 1} n r^n = \frac{r}{(1 - r)^2}$ for $|r| < 1$. The values of $g$ off the positive integers, including at 0 and at negative numbers, do not matter, since $\mu$ gives them no weight.</p>`
      },
      {
        id: 'ch3-q26', type: 'nat', topic: '3.4', scope: 'beyond',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 19, §19.3, equation (19.4) and Exercise 1 (simple functions increasing to g)',
        originUrl: JAG,
        stem: String.raw`<p>For a measurable $g \ge 0$, the simple functions of Lecture 19 are
$$g_n(\omega) = \begin{cases} n, & g(\omega) \ge n, \\ \dfrac{i}{2^n}, & \dfrac{i}{2^n} \le g(\omega) < \dfrac{i+1}{2^n},\ i = 0, 1, \dots, n2^n - 1. \end{cases}$$
If $g(\omega) = 2.7$, what is $g_3(\omega)$?</p>`,
        answer: { min: 2.625, max: 2.625 },
        solution: String.raw`<p>$2.7 < 3$, so the second case applies with $n = 3$: round $2.7$ down to a multiple of $2^{-3} = 0.125$. Since $2^3 \times 2.7 = 21.6$, take $i = 21$:
$$g_3(\omega) = \frac{21}{8} = 2.625.$$
For comparison, $g_2(\omega) = 2$ because $2.7 \ge 2$ (the cap), and $g_4(\omega) = \lfloor 16 \times 2.7\rfloor / 16 = 43/16 = 2.6875$. The values increase towards $2.7$, which is Claim 1 of the lecture and the step that lets the monotone convergence theorem compute $\int g\,d\mu$.</p>`
      },
      {
        id: 'ch3-q27', type: 'nat', topic: '3.4',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 18, Exercise 3 (E(S_m/S_n) = m/n)',
        originUrl: JAG,
        stem: String.raw`<p>Let $X_1, \dots, X_8$ be independent and identically distributed positive random variables, and $S_k = X_1 + \dots + X_k$. What is $E(S_3 / S_8)$?</p>`,
        answer: { min: 0.375, max: 0.375 },
        solution: String.raw`<p>Each ratio $X_i / S_8$ lies in $(0, 1)$, so its mean exists. The $X_i$ are i.i.d., so the eight ratios $X_1/S_8, \dots, X_8/S_8$ all have the same distribution, hence the same mean $c$. They add up to 1, so $8c = 1$ and $c = \frac18$. By linearity (<tref t="3.4"></tref>),
$$E\Big(\frac{S_3}{S_8}\Big) = \sum_{i=1}^3 E\Big(\frac{X_i}{S_8}\Big) = \frac38 = 0.375.$$
The answer does not depend on the distribution of the $X_i$.</p>`
      },
      {
        id: 'ch3-q28', type: 'nat', topic: '3.2',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 9, Exercise 2 (independent colour and shape), with different numbers',
        originUrl: JAG,
        stem: String.raw`<p>A box holds 6 red balls, 9 red cubes, 4 blue balls and an unknown number of blue cubes. One object is chosen at random, and its colour and its shape are independent. How many blue cubes are in the box?</p>`,
        answer: { min: 6, max: 6 },
        solution: String.raw`<p>With $x$ blue cubes there are $19 + x$ objects: 15 red and 10 balls. Independence of "red" and "ball" (<tref t="3.2"></tref>) means
$$\frac{6}{19 + x} = \frac{15}{19 + x} \cdot \frac{10}{19 + x} \iff 6(19 + x) = 150 \iff x = 6.$$
Check: with 25 objects, $P(\text{red}) = \frac{15}{25} = \frac35$, $P(\text{ball}) = \frac{10}{25} = \frac25$, and $P(\text{red ball}) = \frac{6}{25} = \frac35 \cdot \frac25$.</p>`
      },
      {
        id: 'ch3-q29', type: 'nat', topic: '3.2',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 9, Exercise 7(e) (Fred and the dog food samples; the notes credit an MIT OpenCourseWare problem set), with three cans and seven calls',
        originUrl: JAG,
        stem: String.raw`<p>Fred calls door to door and leaves a can of dog food only when the door is answered (probability $\frac34$) and a dog lives there (probability $\frac23$). The two are independent, and different calls are independent. He needs a new supply right after the call on which he gives away his last can. Starting with three cans, what is the probability that he completes at least seven calls before he needs a new supply? Give the answer to four decimal places.</p>`,
        answer: { min: 0.3437, max: 0.3438 },
        solution: String.raw`<p>Each call leaves a can with probability $\frac34 \cdot \frac23 = \frac12$, independently. He runs out on the call that gives away his third can. Completing at least seven calls means the third can goes on call 7 or later, which happens exactly when the first six calls leave at most two cans:
$$P = \Big[\binom60 + \binom61 + \binom62\Big]\Big(\frac12\Big)^6 = \frac{1 + 6 + 15}{64} = \frac{22}{64} = 0.34375.$$</p>`
      },
      {
        id: 'ch3-q30', type: 'nat', topic: '3.4',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 20, Exercise 3 (best of several golf scores; the notes credit Bertsekas), with two days instead of three',
        originUrl: JAG,
        stem: String.raw`<p>Your golf score on any day is equally likely to be each of $101, 102, \dots, 110$, independently of other days. You play on two days and report the smaller score. By how much does your expected reported score fall below the expected score of a single day?</p>`,
        answer: { min: 1.65, max: 1.65 },
        solution: String.raw`<p>One day: $E(X_1) = 105.5$. For $M = \min(X_1, X_2)$ use the tail formula (<tref t="3.4"></tref>) on $M - 100 \in \{1, \dots, 10\}$: $P(M - 100 \ge j) = \big(\frac{11 - j}{10}\big)^2$, since both days must score at least $100 + j$. So
$$E(M) - 100 = \sum_{j=1}^{10}\Big(\frac{11-j}{10}\Big)^2 = \frac{1^2 + 2^2 + \dots + 10^2}{100} = \frac{385}{100} = 3.85.$$
$E(M) = 103.85$, which is $105.5 - 103.85 = 1.65$ below a single day.</p>`
      },
      {
        id: 'ch3-q31', type: 'nat', topic: '3.4',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 21, Exercise 1 (a workstation of three machines; the notes credit an MIT OpenCourseWare problem set), with different failure rates',
        originUrl: JAG,
        stem: String.raw`<p>Machines $M_1, M_2, M_3$ fail at independent exponential times with rates 2, 1 and 1 (means $\frac12$, 1 and 1). A workstation fails once $M_1$ has failed <em>and</em> at least one of $M_2, M_3$ has failed. What is the expected time until the workstation fails?</p>`,
        answer: { min: 0.75, max: 0.75 },
        solution: String.raw`<p>The workstation fails at $W = \max(T_1, V)$ with $V = \min(T_2, T_3)$. For independent times, $P(V > t) = P(T_2 > t)P(T_3 > t) = e^{-t}e^{-t} = e^{-2t}$, so $V$ is exponential with rate 2. In the same way $\min(T_1, V) = \min(T_1, T_2, T_3)$ has rate 4. Using $\max(a, b) = a + b - \min(a, b)$ and linearity,
$$E(W) = E(T_1) + E(V) - E(\min(T_1, T_2, T_3)) = \frac12 + \frac12 - \frac14 = \frac34.$$</p>`
      },
      {
        id: 'ch3-q32', type: 'nat', topic: '3.5',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 25, Exercise 2 (P(X = 0) from an MGF; the notes credit Bertsekas), with a different MGF',
        originUrl: JAG,
        stem: String.raw`<p>A non-negative integer-valued random variable $X$ has moment generating function $M(s) = \exp\!\big(3\,(e^{e^s - 1} - 1)\big)$. Find $P(X = 0)$, to three decimal places.</p>`,
        answer: { min: 0.149, max: 0.151 },
        solution: String.raw`<p>For integer-valued $X \ge 0$, $M(s) = \sum_k P(X = k) e^{sk}$. As $s \to -\infty$, each term with $k \ge 1$ tends to 0, and each is at most $P(X = k)$, so the sum tends to its $k = 0$ term:
$$P(X = 0) = \lim_{s \to -\infty} M(s) = \exp\!\big(3\,(e^{-1} - 1)\big) \approx 0.150.$$
Equivalently, the probability generating function is $G(z) = M(\ln z) = \exp(3(e^{z-1} - 1))$, and $P(X = 0) = G(0)$ (<tref t="3.5"></tref>). A quick check: $M(0) = \exp(3(e^0 - 1)) = 1$, as for every MGF. (This $M$ belongs to a sum of $N$ independent Poisson(1) variables, with $N \sim$ Poisson(3) independent of them.)</p>`
      },
      {
        id: 'ch3-q33', type: 'msq', topic: '3.1',
        origin: 'Adapted from Jagannathan, EE5110 Lecture 10, Exercise 3 (online dating and the Borel–Cantelli lemmas), with different growth rates',
        originUrl: JAG,
        stem: String.raw`<p>Each day Alice picks one man uniformly at random from the men on a dating site, independently of earlier days, and Bob is one of them. On day $n$ there are $100 + 20n$ men and $80 + 30n$ women. Consider three versions:</p>
<ol><li>Alice and Bob meet whenever Alice picks Bob.</li>
<li>Bob also picks a woman uniformly at random each day, independently, and they meet only when each picks the other.</li>
<li>As in version 1, but the number of men on day $n$ is $100 \cdot 2^n$ instead.</li></ol>
<p>Which statements are true?</p>`,
        options: [
          { t: String.raw`In version 1, with probability 1 they meet on infinitely many days`, ok: true,
            why: String.raw`$P(\text{meet on day } n) = \frac{1}{100 + 20n}$, whose sum diverges, and the days are independent, so the second Borel–Cantelli lemma applies.` },
          { t: String.raw`In version 1, with probability 1 they eventually stop meeting`,
            why: String.raw`The probabilities are not summable, so the first lemma does not apply; the second lemma gives the opposite conclusion.` },
          { t: String.raw`In version 2, with probability 1 they meet on only finitely many days`, ok: true,
            why: String.raw`$P(\text{meet on day } n) = \frac{1}{(100 + 20n)(80 + 30n)} \le \frac{1}{600\,n^2}$, which is summable, so the first lemma applies.` },
          { t: String.raw`In version 3, with probability 1 they meet on infinitely many days`,
            why: String.raw`$\sum_n \frac{1}{100 \cdot 2^n} < \infty$, so by the first lemma they meet only finitely often.` }
        ],
        solution: String.raw`<p>The first Borel–Cantelli lemma (<tref t="3.1"></tref>): if $\sum P(A_n) < \infty$, then with probability 1 only finitely many $A_n$ occur. The second lemma: if the $A_n$ are independent and $\sum P(A_n) = \infty$, then with probability 1 infinitely many occur.</p>
<ul><li>Version 1: $\sum \frac{1}{100 + 20n} = \infty$ (compare with the harmonic series) and the days are independent: they meet infinitely often.</li>
<li>Version 2: the daily probability is of order $1/n^2$, summable: finitely often.</li>
<li>Version 3: the daily probability shrinks geometrically, summable: finitely often.</li></ul>
<p>Answer: (A), (C).</p>`
      }
    ]
  });
})();
