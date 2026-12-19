/* Topic quiz 3.2. */
GST.addQuiz({
  id: 'topic:3.2',
  questions: [
    {
      id: '3.2-q1', type: 'mcq',
      origin: 'Adapted from Siegrist, Random Services, Conditional Probability, Examples: Basic Rules (first exercise)',
      originUrl: 'https://www.randomservices.org/random/prob/Conditional.html#exm',
      stem: String.raw`<p>Events $A$ and $B$ satisfy $P(A) = \tfrac13$, $P(B) = \tfrac14$ and $P(A \cap B) = \tfrac1{10}$. Find $P(A^c \mid B^c)$.</p>`,
      options: [
        { t: String.raw`$\tfrac{31}{45}$`, val: 31/45, ok: true,
          why: String.raw`$P(A^c \cap B^c) / P(B^c) = \tfrac{31}{60} \big/ \tfrac34 = \tfrac{31}{45}$.` },
        { t: String.raw`$\tfrac{31}{60}$`, val: 31/60,
          why: String.raw`This is $P(A^c \cap B^c)$, the numerator only; it has not been divided by $P(B^c)$.` },
        { t: String.raw`$\tfrac23$`, val: 2/3,
          why: String.raw`This is $P(A^c)$. It would equal $P(A^c \mid B^c)$ only if $A$ and $B$ were independent, and they are not, since $\tfrac13 \cdot \tfrac14 \ne \tfrac1{10}$.` },
        { t: String.raw`$\tfrac35$`, val: 3/5,
          why: String.raw`This is $P(A^c \mid B) = 1 - P(A \mid B) = 1 - \tfrac25$: conditioning on $B$ instead of $B^c$.` }
      ],
      solution: String.raw`<p>By the definition, $P(A^c \mid B^c) = P(A^c \cap B^c)/P(B^c)$.</p>
<p>Numerator: $A^c \cap B^c = (A \cup B)^c$ and $P(A \cup B) = \tfrac13 + \tfrac14 - \tfrac1{10} = \tfrac{29}{60}$, so $P(A^c \cap B^c) = \tfrac{31}{60}$.</p>
<p>Denominator: $P(B^c) = 1 - \tfrac14 = \tfrac34$.</p>
$$P(A^c \mid B^c) = \frac{31/60}{3/4} = \frac{31 \cdot 4}{60 \cdot 3} = \frac{31}{45}.$$`
    },
    {
      id: '3.2-q2', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, Conditional Probability, Examples: Simple Populations (smoking and COPD exercise)',
      originUrl: 'https://www.randomservices.org/random/prob/Conditional.html#exm',
      stem: String.raw`<p>In a population, 30% of people smoke and 8% have a lung disease. Among smokers, 12% have the disease. A person with the disease is chosen at random. What is the probability that this person smokes? Give a decimal.</p>`,
      answer: { min: 0.45, max: 0.45 },
      solution: String.raw`<p>Let $S$ = smokes and $C$ = has the disease. We know $P(S) = 0.30$, $P(C) = 0.08$, $P(C \mid S) = 0.12$, and want $P(S \mid C)$.</p>
<p>Multiplication rule: $P(S \cap C) = P(S)\,P(C \mid S) = 0.30 \times 0.12 = 0.036$.</p>
<p>Definition: $P(S \mid C) = P(S \cap C)/P(C) = 0.036 / 0.08 = 0.45$.</p>
<p>Since $0.45 > 0.30 = P(S)$, the disease and smoking are positively associated (not independent).</p>`
    },
    {
      id: '3.2-q3', type: 'msq',
      origin: 'Adapted from Siegrist, Random Services, Conditional Probability, Examples: Dice and Coins (first exercise)',
      originUrl: 'https://www.randomservices.org/random/prob/Conditional.html#die1',
      stem: String.raw`<p>Two fair dice are thrown. Let $X_1$ be the score on the first die and $Y$ the sum of the two scores. Which of the following pairs of events are independent?</p>`,
      options: [
        { t: String.raw`$\{X_1 = 3\}$ and $\{Y = 7\}$`, ok: true,
          why: String.raw`$P(X_1 = 3, Y = 7) = P(\{(3,4)\}) = \tfrac1{36}$ and $P(X_1 = 3)P(Y = 7) = \tfrac16 \cdot \tfrac6{36} = \tfrac1{36}$. Equal, so independent. Whatever the first die shows, exactly one value of the second die makes the sum 7.` },
        { t: String.raw`$\{X_1 = 3\}$ and $\{Y = 5\}$`,
          why: String.raw`$P(X_1 = 3, Y = 5) = P(\{(3,2)\}) = \tfrac1{36}$, but $P(X_1 = 3)P(Y = 5) = \tfrac16 \cdot \tfrac4{36} = \tfrac1{54}$. Not equal: they are positively correlated.` },
        { t: String.raw`$\{X_1 = 3\}$ and $\{X_1 = 2\}$`,
          why: String.raw`These are disjoint events of positive probability, so $P(\text{both}) = 0 \ne \tfrac1{36} = P \cdot P$. Disjoint events are dependent.` },
        { t: String.raw`$\{X_1 \ne 3\}$ and $\{Y \ne 7\}$`, ok: true,
          why: String.raw`These are the complements of the events in (A), which are independent; complements of independent events are independent. Directly: $P = 1 - \tfrac16 - \tfrac16 + \tfrac1{36} = \tfrac{25}{36} = \tfrac56 \cdot \tfrac56$.` }
      ],
      solution: String.raw`<p>Check $P(E \cap F) = P(E)P(F)$ for each pair, counting among the 36 equally likely ordered outcomes. $P(X_1 = 3) = \tfrac16$, $P(Y = 7) = \tfrac6{36}$, $P(Y = 5) = \tfrac4{36}$. Pairs (A) and (D) satisfy the product rule; (B) and (C) do not. Note that (B) shows a sum and a single die can be dependent, while (A) shows they can be independent: it depends on the particular values.</p>`
    },
    {
      id: '3.2-q4', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, Conditional Probability, Examples: Dice and Coins (die-coin exercise)',
      originUrl: 'https://www.randomservices.org/random/prob/Conditional.html#die3',
      stem: String.raw`<p>A fair die is rolled, and then a fair coin is tossed as many times as the number shown on the die. Let $N$ be the die score and $H$ the event that every coin toss is a head. Find $P(N = 1 \mid H)$, rounded to three decimal places.</p>`,
      answer: { min: 0.507, max: 0.509 },
      solution: String.raw`<p><em>Partition by the die score.</em> $P(N = n) = \tfrac16$ for $n = 1, \dots, 6$, and given $N = n$ the $n$ tosses are independent, so $P(H \mid N = n) = (\tfrac12)^n$.</p>
<p><em>Total probability.</em>
$$P(H) = \frac16\sum_{n=1}^{6} \frac{1}{2^n} = \frac16\left(1 - \frac1{64}\right) = \frac16 \cdot \frac{63}{64} = \frac{21}{128}.$$</p>
<p><em>Bayes.</em>
$$P(N = 1 \mid H) = \frac{P(N = 1) P(H \mid N = 1)}{P(H)} = \frac{\tfrac16 \cdot \tfrac12}{21/128} = \frac{1/12}{21/128} = \frac{128}{252} = \frac{32}{63} \approx 0.508.$$</p>
<p>Seeing all heads makes small die scores much more likely: the prior for $N = 1$ was $\tfrac16$.</p>`
    },
    {
      id: '3.2-q5', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, Independence, Examples: Dice (craps exercise)',
      originUrl: 'https://www.randomservices.org/random/prob/Independence.html#crp',
      stem: String.raw`<p>A pair of fair dice is thrown repeatedly, independently. Find the probability that a sum of 5 appears before a sum of 7. Give a decimal.</p>`,
      answer: { min: 0.4, max: 0.4 },
      solution: String.raw`<p>On each throw, $P(\text{sum } 5) = \tfrac4{36}$, $P(\text{sum } 7) = \tfrac6{36}$, and $P(\text{neither}) = \tfrac{26}{36}$.</p>
<p><em>Method 1: sum over the throw on which 5 first appears.</em> "5 before 7" happens exactly when, for some $k \ge 1$, the first $k - 1$ throws are neither 5 nor 7 and throw $k$ is a 5. These events are disjoint for different $k$, and by independence
$$P = \sum_{k=1}^\infty \left(\tfrac{26}{36}\right)^{k-1} \tfrac{4}{36} = \frac{4/36}{1 - 26/36} = \frac{4/36}{10/36} = \frac{4}{10} = 0.4.$$</p>
<p><em>Method 2: condition on the first throw.</em> Let $p$ be the required probability. If the first throw is 5 we have succeeded, if it is 7 we have failed, and otherwise the game starts afresh: $p = \tfrac4{36} + \tfrac{26}{36}\,p$, so $p = 4/10$.</p>
<p>In words: only throws showing 5 or 7 matter, and among those, 5 has 4 of the 10 ways.</p>`
    },
    {
      id: '3.2-q6', type: 'msq',
      origin: 'Adapted from MIT 6.436J (Fall 2018), Homework 2, Exercise 3',
      originUrl: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_hw2/',
      stem: String.raw`<p>A number $\omega$ is chosen uniformly from $\Omega = [0, 1)$, so probability is length (Lebesgue measure). Write $\omega = 0.d_1 d_2 d_3 \dots$ in decimal, never ending in an infinite string of 9s, so that the expansion is unique. The digits $d_1, d_2, \dots$ are then independent, each uniform on $\{0, 1, \dots, 9\}$. Which of the following statements are true?</p>`,
      options: [
        { t: String.raw`The probability that at least one digit is 9 equals 1`, ok: true,
          why: String.raw`$P(\text{no 9 among } d_1, \dots, d_n) = (0.9)^n$. The event "no 9 at all" lies inside each of these events, so its probability is at most $(0.9)^n$ for every $n$, hence 0.` },
        { t: String.raw`The probability that infinitely many digits are 9 equals 1`, ok: true,
          why: String.raw`The events $A_k = \{d_k = 9\}$ are independent with $P(A_k) = \tfrac1{10}$, so $\sum_k P(A_k) = \infty$ and the second Borel–Cantelli lemma gives $P(A_k \text{ i.o.}) = 1$.` },
        { t: String.raw`Every $\omega \in [0, 1)$ has at least one digit equal to 9`,
          why: String.raw`$\omega = 0.1$ has no 9 at all. The numbers without a 9 form a non-empty set; it just has probability 0.` },
        { t: String.raw`By the first Borel–Cantelli lemma, the probability that infinitely many digits are 9 is 0`,
          why: String.raw`The first lemma needs $\sum_k P(A_k) < \infty$, but every term is $\tfrac1{10}$ and the sum is infinite. The first lemma says nothing here; the second one applies.` }
      ],
      solution: String.raw`<p><em>One digit.</em> The set $\{d_k = 9\}$ is a union of $10^{k-1}$ intervals, each of length $10^{-k}$, so it has probability $\tfrac1{10}$.</p>
<p><em>At least one 9.</em> $P(\text{no 9 among the first } n \text{ digits}) = (0.9)^n \to 0$, and these events decrease to "no 9 anywhere", so that event has probability 0 (continuity, <tref t="3.1"></tref>).</p>
<p><em>Infinitely many 9s.</em> The events $\{d_k = 9\}$ are independent and their probabilities sum to $\infty$, so by the second Borel–Cantelli lemma infinitely many of them occur with probability 1 (<tref t="3.2"></tref>).</p>
<p>Probability 0 is not the same as impossible: $0.1$, $0.5$ and $0.1212\ldots$ contain no 9. The numbers with no 9 form a null set.</p>`
    },
    {
      id: '3.2-q7', type: 'mcq', scope: 'beyond',
      origin: 'Adapted from MIT 6.436J (Fall 2018), Homework 2, Exercise 5(b) (an event independent of each of two events need not be independent of their intersection)',
      originUrl: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_hw2/',
      stem: String.raw`<p>A fair coin is tossed twice. Let $\F_1 = \sigma(H_1)$, the information in the first toss, where $H_1$ is "the first toss is a head"; let $\F_2 = \sigma(H_2)$ for the second toss; and let $\F_3 = \sigma(S)$, where $S$ is "both tosses show the same face". Which statement is true?</p>`,
      options: [
        { t: String.raw`$\F_1, \F_2, \F_3$ are mutually independent`,
          why: String.raw`$P(H_1 \cap H_2 \cap S) = P(\text{HH}) = \tfrac14$, but $P(H_1)P(H_2)P(S) = \tfrac18$.` },
        { t: String.raw`Each pair of them is independent, but the three are not mutually independent`, ok: true,
          why: String.raw`Every pair satisfies the product rule for its generating events, hence for the whole σ-algebras; the triple fails at $H_1 \cap H_2 \cap S$.` },
        { t: String.raw`$\F_1$ and $\F_3$ are not independent, because $S$ depends on the first toss`,
          why: String.raw`$P(H_1 \cap S) = P(\text{HH}) = \tfrac14 = \tfrac12 \cdot \tfrac12 = P(H_1)P(S)$. Knowing the first toss tells you nothing about whether the second will match it.` },
        { t: String.raw`No two of them are independent`,
          why: String.raw`$\F_1$ and $\F_2$ are independent by the setup, and the other two pairs also pass the product rule.` }
      ],
      solution: String.raw`<p>Each σ-algebra here has four sets, for example $\F_3 = \{\emptyset, S, S^c, \Omega\}$. Two such σ-algebras $\sigma(A)$ and $\sigma(B)$ are independent exactly when $A$ and $B$ are independent events: products involving $\emptyset$ or $\Omega$ hold automatically, and complements of independent events are independent (<tref t="3.2"></tref>).</p>
<p>The four outcomes HH, HT, TH, TT each have probability $\tfrac14$, and $S = \{\text{HH}, \text{TT}\}$. Then $P(H_1 \cap S) = P(H_2 \cap S) = P(H_1 \cap H_2) = \tfrac14 = \tfrac12 \cdot \tfrac12$, so every pair is independent. But $P(H_1 \cap H_2 \cap S) = \tfrac14 \ne \tfrac18$, so the three are not mutually independent: knowing both $\F_1$ and $\F_2$ determines $S$.</p>
<p>This is the counterexample the source exercise asks for: $S$ is independent of $H_1$ and of $H_2$, but not of $H_1 \cap H_2$, since $P(S \mid H_1 \cap H_2) = 1 \ne \tfrac12 = P(S)$.</p>`
    }
  ]
});
