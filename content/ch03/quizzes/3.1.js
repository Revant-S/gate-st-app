/* Topic quiz 3.1. Questions are ordered from warm-up to GATE level.
   Question format: see content/README.md. */
GST.addQuiz({
  id: 'topic:3.1',
  questions: [
    {
      id: '3.1-q1', type: 'mcq',
      origin: 'Adapted from Siegrist, Random Services, Probability Measures, Examples: Probability Rules (first exercise)',
      originUrl: 'https://www.randomservices.org/random/prob/Probability.html#rul',
      stem: String.raw`<p>Events $A$ and $B$ satisfy $P(A) = \tfrac13$, $P(B) = \tfrac14$ and $P(A \cap B) = \tfrac1{10}$. What is the probability that neither $A$ nor $B$ occurs?</p>`,
      options: [
        { t: String.raw`$\tfrac{31}{60}$`, val: 31/60, ok: true,
          why: String.raw`"Neither" is $A^c \cap B^c = (A \cup B)^c$, whose probability is $1 - P(A \cup B) = 1 - \tfrac{29}{60}$.` },
        { t: String.raw`$\tfrac{29}{60}$`, val: 29/60,
          why: String.raw`This is $P(A \cup B)$, the probability that at least one occurs: the opposite of what was asked.` },
        { t: String.raw`$\tfrac12$`, val: 1/2,
          why: String.raw`This is $(1-\tfrac13)(1-\tfrac14)$, which would be right only if $A$ and $B$ were independent. They are not: $P(A)P(B) = \tfrac1{12} \ne \tfrac1{10}$.` },
        { t: String.raw`$\tfrac{9}{10}$`, val: 9/10,
          why: String.raw`This is $P(A^c \cup B^c) = 1 - P(A \cap B)$, the probability that <em>not both</em> occur, which is a different event from "neither".` }
      ],
      solution: String.raw`<p>By De Morgan's law, "neither $A$ nor $B$" is $A^c \cap B^c = (A \cup B)^c$. By the addition rule,
$$P(A \cup B) = \tfrac13 + \tfrac14 - \tfrac1{10} = \tfrac{20 + 15 - 6}{60} = \tfrac{29}{60}.$$
By the complement rule, $P(A^c \cap B^c) = 1 - \tfrac{29}{60} = \tfrac{31}{60}$.</p>`
    },
    {
      id: '3.1-q2', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, Probability Measures, Examples: Probability Rules (third exercise)',
      originUrl: 'https://www.randomservices.org/random/prob/Probability.html#rul',
      stem: String.raw`<p>Events $A$ and $B$ satisfy $P(A \setminus B) = \tfrac16$, $P(B \setminus A) = \tfrac14$ and $P(A \cap B) = \tfrac1{12}$. Find $P(A^c \cap B^c)$. Give your answer as a decimal.</p>`,
      answer: { min: 0.5, max: 0.5 },
      solution: String.raw`<p>The three events $A \setminus B$, $B \setminus A$ and $A \cap B$ are pairwise disjoint and their union is $A \cup B$ (draw the Venn diagram: they are the three regions inside the two circles). By finite additivity,
$$P(A \cup B) = \tfrac16 + \tfrac14 + \tfrac1{12} = \tfrac{2 + 3 + 1}{12} = \tfrac12.$$
Then $P(A^c \cap B^c) = 1 - P(A \cup B) = \tfrac12 = 0.5$.</p>`
    },
    {
      id: '3.1-q3', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, Probability Measures, Examples: Birthdays (second exercise)',
      originUrl: 'https://www.randomservices.org/random/prob/Probability.html#birth',
      stem: String.raw`<p>Four people are chosen and their birth months recorded. Assume each of the $12^4$ ordered lists of months is equally likely. Find the probability that the four months are all different, rounded to three decimal places.</p>`,
      answer: { min: 0.572, max: 0.574 },
      solution: String.raw`<p>Take $\Omega$ to be the set of ordered lists $(m_1, m_2, m_3, m_4)$ of months; $\#\Omega = 12^4 = 20736$, all equally likely.</p>
<p>Lists with all months different: 12 choices for the first person, then 11, 10 and 9, so $12 \cdot 11 \cdot 10 \cdot 9 = 11880$ lists.</p>
$$P(\text{all different}) = \frac{11880}{20736} \approx 0.5729.$$
<p>So the answer is $0.573$. The chance that at least two share a month is about $0.427$, already large with only four people.</p>`
    },
    {
      id: '3.1-q4', type: 'msq',
      origin: "Adapted from Siegrist, Random Services, Probability Measures, Examples: Probability Rules (exercise on Boole's and Bonferroni's inequalities)",
      originUrl: 'https://www.randomservices.org/random/prob/Probability.html#rul',
      stem: String.raw`<p>Events $A$, $B$, $C$ satisfy $P(A) = \tfrac13$, $P(B) = \tfrac14$ and $P(C) = \tfrac15$. Nothing else is known about them. Which of the following statements <em>must</em> be true?</p>`,
      options: [
        { t: String.raw`$P(A \cup B \cup C) \le \tfrac{47}{60}$`, ok: true,
          why: String.raw`Boole's inequality: $P(A \cup B \cup C) \le \tfrac13 + \tfrac14 + \tfrac15 = \tfrac{20 + 15 + 12}{60} = \tfrac{47}{60}$.` },
        { t: String.raw`$P(A \cup B \cup C) \ge \tfrac13$`, ok: true,
          why: String.raw`$A \subseteq A \cup B \cup C$, so by monotonicity $P(A \cup B \cup C) \ge P(A) = \tfrac13$.` },
        { t: String.raw`$P(A \cap B \cap C) > 0$`,
          why: String.raw`Bonferroni gives only $P(A \cap B \cap C) \ge 1 - (\tfrac23 + \tfrac34 + \tfrac45) = -\tfrac{73}{60}$, which says nothing. In fact the intersection can be empty: since $\tfrac{47}{60} < 1$, we can take $A$, $B$, $C$ to be disjoint intervals of lengths $\tfrac13, \tfrac14, \tfrac15$ inside $[0,1]$ with a uniformly chosen point.` },
        { t: String.raw`$P(A \cap B \cap C) \le \tfrac15$`, ok: true,
          why: String.raw`$A \cap B \cap C \subseteq C$, so by monotonicity $P(A \cap B \cap C) \le P(C) = \tfrac15$.` }
      ],
      solution: String.raw`<p>Only facts that hold for <em>every</em> choice of events with these probabilities "must" be true. Monotonicity gives a lower bound for a union (it is at least as likely as its most likely member) and an upper bound for an intersection (it is at most as likely as its least likely member). Boole gives an upper bound for the union. For the intersection, Bonferroni's lower bound is negative, and a concrete example with disjoint events shows the intersection can have probability 0. The true statements are (A), (B) and (D).</p>`
    },
    {
      id: '3.1-q5', type: 'nat',
      origin: 'Adapted from Siegrist, Random Services, Probability Measures, Examples: Probability Rules (exercise on intersections from unions)',
      originUrl: 'https://www.randomservices.org/random/prob/Probability.html#rul',
      stem: String.raw`<p>Events $A$, $B$, $C$ satisfy
$$P(A) = \tfrac14,\; P(B) = \tfrac14,\; P(C) = \tfrac5{16},\; P(A \cup B) = \tfrac7{16},\; P(A \cup C) = \tfrac{23}{48},\; P(B \cup C) = \tfrac{11}{24},\; P(A \cup B \cup C) = \tfrac7{12}.$$
Find $P(A \cap B \cap C)$, rounded to four decimal places.</p>`,
      answer: { min: 0.0207, max: 0.0210 },
      solution: String.raw`<p><em>Step 1: pairwise intersections from the addition rule,</em> $P(X \cap Y) = P(X) + P(Y) - P(X \cup Y)$. Using 48ths: $P(A) = P(B) = \tfrac{12}{48}$, $P(C) = \tfrac{15}{48}$.
$$P(A \cap B) = \tfrac{12 + 12 - 21}{48} = \tfrac{3}{48},\quad P(A \cap C) = \tfrac{12 + 15 - 23}{48} = \tfrac{4}{48},\quad P(B \cap C) = \tfrac{12 + 15 - 22}{48} = \tfrac{5}{48}.$$</p>
<p><em>Step 2: inclusion–exclusion for three events, solved for the triple intersection.</em>
$$P(A \cap B \cap C) = P(A \cup B \cup C) - [P(A) + P(B) + P(C)] + [P(A\cap B) + P(A\cap C) + P(B \cap C)].$$
With $P(A \cup B \cup C) = \tfrac{28}{48}$:
$$P(A \cap B \cap C) = \tfrac{28 - 39 + 12}{48} = \tfrac{1}{48} \approx 0.02083.$$</p>`
    },
    {
      id: '3.1-q6', type: 'nat', scope: 'beyond',
      origin: 'Adapted from Siegrist, Random Services, Measurable Spaces: the σ-algebra generated by n sets, through the partition they cut out, and the exercise on three sets in general position',
      originUrl: 'https://www.randomservices.org/random/foundations/Measurable.html#gen7',
      stem: String.raw`<p>A die is rolled, $\Omega = \{1, 2, 3, 4, 5, 6\}$. Let $A = \{1, 2\}$, $B = \{2, 3\}$ and $C = \{6\}$. How many sets does the σ-algebra $\sigma(A, B, C)$ generated by these three events contain?</p>`,
      answer: { min: 32, max: 32 },
      solution: String.raw`<p><em>Atoms.</em> Sort the outcomes by which of $A, B, C$ they belong to. Outcomes with the same answers cannot be separated by any set built from $A, B, C$ by complements, unions and intersections. The groups are:</p>
<ul><li>$\{1\}$: in $A$ only;</li><li>$\{2\}$: in $A$ and $B$;</li><li>$\{3\}$: in $B$ only;</li><li>$\{6\}$: in $C$ only;</li><li>$\{4, 5\}$: in none of them.</li></ul>
<p>These five <strong>atoms</strong> partition $\Omega$, and each is in $\sigma(A, B, C)$; for example $\{1\} = A \cap B^c$ and $\{4, 5\} = (A \cup B \cup C)^c$.</p>
<p><em>Count.</em> Every set in $\sigma(A, B, C)$ is a union of atoms, and every union of atoms is in it. Each of the 5 atoms is either included or not, giving $2^5 = 32$ sets (<tref t="3.1"></tref>). Note that $\{4\}$ is <em>not</em> an event here: the information in $A, B, C$ cannot tell 4 from 5.</p>`
    },
    {
      id: '3.1-q7', type: 'msq', scope: 'beyond',
      origin: 'Adapted from MIT 6.436J (Fall 2018), Homework 1, Exercise 6',
      originUrl: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_hw1/',
      stem: String.raw`<p>Let $\Omega = \N = \{1, 2, 3, \dots\}$, and let $\F_0$ be the collection of subsets $A \subseteq \N$ such that $A$ is finite or its complement $A^c$ is finite. For $A \in \F_0$ set $P(A) = 0$ if $A$ is finite and $P(A) = 1$ if $A^c$ is finite. Which of the following statements are true?</p>`,
      options: [
        { t: String.raw`$\F_0$ is closed under complements and under finite unions`, ok: true,
          why: String.raw`Complements: the definition treats $A$ and $A^c$ alike. Unions: if $A$ and $B$ are both finite, so is $A \cup B$; if one of them, say $A$, has a finite complement, then $(A \cup B)^c \subseteq A^c$ is finite too.` },
        { t: String.raw`$\F_0$ is a σ-algebra`,
          why: String.raw`The even numbers are the countable union of $\{2\}, \{4\}, \{6\}, \dots$, each in $\F_0$. But the evens are infinite and so are the odds, so their union is not in $\F_0$.` },
        { t: String.raw`$P$ is finitely additive: $P(A \cup B) = P(A) + P(B)$ for disjoint $A, B \in \F_0$`, ok: true,
          why: String.raw`Two disjoint sets cannot both have finite complements, because $A^c \cup B^c = (A \cap B)^c = \N$ is infinite. If both are finite, both sides are 0; if exactly one has a finite complement, so does the union, and both sides are 1.` },
        { t: String.raw`$P$ is countably additive on $\F_0$`,
          why: String.raw`$\N = \{1\} \cup \{2\} \cup \cdots$ is a disjoint union of sets in $\F_0$, but $P(\N) = 1$ while $\sum_n P(\{n\}) = 0$.` }
      ],
      solution: String.raw`<p>This example shows why the axioms ask for a σ-algebra and countable additivity, and not just closure under finite unions and finite additivity (<tref t="3.1"></tref>).</p>
<p>$\F_0$ contains $\N$ and is closed under complements and finite unions, so it is a <strong>field</strong> (an algebra of sets). It is not a σ-algebra: the evens are a countable union of single points but are neither finite nor co-finite.</p>
<p>$P$ is finitely additive, because two disjoint sets in $\F_0$ cannot both be co-finite. It is not countably additive: splitting $\N$ into its points would give $1 = 0$. So no probability measure on $\sigma(\F_0)$ agrees with $P$ on $\F_0$; finite additivity alone does not produce a probability.</p>`
    }
  ]
});
