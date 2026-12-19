/* Lesson 3.2 — Conditional probability, Bayes' theorem, independence. */
GST.addTopic({
  id: '3.2',
  prereqs: ['3.1'],
  sources: [
    { label: 'Siegrist, <em>Random Services</em>, Probability Spaces › Conditional Probability: definition, multiplication rule, total probability, Bayes\' theorem, dice and coin examples, diagnostic testing',
      url: 'https://www.randomservices.org/random/prob/Conditional.html',
      note: 'CC BY 2.0. Adapted: the theorems and proofs, the dice and bag-of-coins examples, and the posterior formula used in the figure (section "Diagnostic Testing", #dia4).' },
    { label: 'Siegrist, <em>Random Services</em>, Probability Spaces › Independence: independence of two and of many events, complements, the pairwise-but-not-mutual dice example',
      url: 'https://www.randomservices.org/random/prob/Independence.html',
      note: 'CC BY 2.0. Adapted: the definitions, the complement theorem and the example in the section on mutual independence.' },
    { label: 'Grinstead and Snell, <em>Introduction to Probability</em>, §4.1 Discrete Conditional Probability: Definition 4.1 and Theorem 4.1 (pp. 139–140), Definition 4.2 (p. 141), Bayes\' formula (pp. 145–146)',
      url: 'https://math.dartmouth.edu/~prob/prob/prob.pdf',
      note: 'GNU FDL. Second source for the definition of independence and for Bayes\' formula.' },
    { label: 'Penn State STAT 414, Lesson 4 Conditional Probability (§4.4 multiplication rule); Lesson 5 Independent Events (§5.1, §5.2, mutual independence); Lesson 6 Bayes\' Theorem',
      url: 'https://online.stat.psu.edu/stat414/Lesson05.html#mutual-independence',
      note: 'CC BY-NC 4.0. Second source for the multiplication rule, the complement theorem and mutual independence.' },
    { label: 'Krishna Jagannathan, EE5110 Probability Foundations for Electrical Engineers (IIT Madras, July–November 2015; NPTEL course 108106083), lecture notes: Lecture 9 Conditional Probability and Independence (Theorem 9.2, Definitions 9.5–9.7, §9.2.1 Independence of σ-algebras)',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated: used as a reference and rewritten, not copied. Source for the caution about conditioning on null events and for independent σ-algebras.' },
    { label: 'Jagannathan, EE5110 notes, Lecture 10 The Borel–Cantelli Lemmas (Lemma 10.2, Lemma 10.3, the example with P(H_n) = 1/n)',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated; rewritten. Main source for the second Borel–Cantelli lemma and its example.' },
    { label: 'MIT OpenCourseWare 6.436J Fundamentals of Probability (Fall 2018), Lecture 3 notes: §1 Theorem 1(a), §2 Definition 2 (independence of families and of σ-fields), §3 Theorem 3(b) and the remark after it',
      url: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_lec03/',
      note: 'CC BY-NC-SA 4.0. Second source for every result in the sections on independent σ-algebras and the second Borel–Cantelli lemma; the counterexample in the common mistake is from its remark.' }
  ],
  body: String.raw`
<motivation>
<p>A disease affects 1 person in 100. A test for it is quite accurate: it is positive for 99% of people who have the disease and negative for 95% of people who do not. You test positive. How worried should you be? Is the chance that you have the disease 99%? 95%? Something else?</p>
<p>Most people's first answer is "about 99%". The correct answer is about 17%. To see why, we need a way to update a probability when we learn that some event has happened. That is conditional probability, and the rule for "turning it around" is Bayes' theorem.</p>
</motivation>

<h2>Conditional probability</h2>
<p>Suppose we learn that an event $B$ has occurred. The outcomes outside $B$ are now impossible, so only the part of $A$ inside $B$ can still happen. The new probability of $A$ should therefore be proportional to $P(A \cap B)$. It must also give probability 1 to $B$ itself, and that fixes the constant of proportionality.</p>

<defn id="def-cond" title="conditional probability">
<p>Let $B$ be an event with $P(B) > 0$. The <strong>conditional probability of $A$ given $B$</strong> is
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$
If $P(B) = 0$, this formula does not define $P(A \mid B)$.</p>
</defn>

<p>When the outcomes are equally likely, $P(A \mid B) = \#(A \cap B)/\#B$: we simply count inside the smaller sample space $B$.</p>

<thm id="thm-cond-measure" title="conditioning gives a probability measure">
<p>Let $(\Omega, \F, P)$ be a probability space and $B \in \F$ with $P(B) > 0$. Then $P_B(A) = P(A \mid B)$, for $A \in \F$, is a probability measure on the same measurable space $(\Omega, \F)$. Consequently every rule of <tref t="3.1"></tref> holds for conditional probabilities given a fixed $B$; for example $P(A^c \mid B) = 1 - P(A \mid B)$.</p>
</thm>
<proof>
<p>$P(A \mid B) \ge 0$ because it is a ratio of a non-negative number and a positive one. $P(\Omega \mid B) = P(B)/P(B) = 1$. If $A_1, A_2, \dots$ are pairwise disjoint, so are $A_1 \cap B, A_2 \cap B, \dots$, and their union is $(\bigcup_i A_i) \cap B$. Hence
$$P\Big(\bigcup_i A_i \,\Big|\, B\Big) = \frac{P\big(\bigcup_i (A_i \cap B)\big)}{P(B)} = \sum_i \frac{P(A_i \cap B)}{P(B)} = \sum_i P(A_i \mid B).$$</p>
</proof>

<example id="ex-3.2-measure" level="easy" title="the new probability, outcome by outcome" check="2/3" origin="Standard calculation">
<p>A fair die is rolled and you are told that the score is at least 4, so $B = \{4, 5, 6\}$. Write down the conditional probability of each score, and find $P(\text{even} \mid B)$, $P(\text{odd} \mid B)$ and $P(\text{even} \mid B^c)$.</p>
<p><strong>Solution.</strong> $P(B) = \frac12$. Scores 1, 2, 3 are impossible now: $P(\{1\} \mid B) = 0$, and the same for 2 and 3. Scores 4, 5, 6 go from $\frac16$ to $\frac{1/6}{1/2} = \frac13$ each. The six new numbers add to 1, as the theorem says they must. So
$$P(\text{even} \mid B) = P(\{4\} \mid B) + P(\{6\} \mid B) = \tfrac23, \qquad P(\text{odd} \mid B) = 1 - \tfrac23 = \tfrac13.$$
Given $B^c = \{1, 2, 3\}$, only the score 2 is even, so $P(\text{even} \mid B^c) = \frac13$.</p>
<p>The complement rule works on the <em>left</em> of the bar, where the condition stays fixed. It does not work on the right: $P(\text{even} \mid B) + P(\text{even} \mid B^c)$ need not be 1. Here it happens to be $\frac23 + \frac13 = 1$, but for the event "score at least 1" it is $1 + 1 = 2$.</p>
</example>

<p>In the language of <tref t="3.1"></tref>: conditioning keeps the same outcomes and the same events, and only redistributes probability. Everything outside $B$ gets probability 0, and what is inside $B$ is scaled up by the factor $1/P(B)$ so that the total is again 1.</p>
<p><strong>A caution.</strong> The definition needs $P(B) > 0$. If $X$ is uniform on $[0,1]$, the event "$X$ is rational" has probability 0, so "the probability that $X < \tfrac12$ given that $X$ is rational" is not defined by this formula, even though the event is perfectly possible. Conditioning on null events such as $\{X = x\}$ for a continuous $X$ needs a different construction, taken up with joint distributions in Chapter 5.</p>

<p>Rearranging the definition gives the most useful way of computing the probability that two things both happen: first one, then the other <em>given</em> the first.</p>

<thm id="thm-mult" title="multiplication rule">
<p>If $P(A_1 \cap \cdots \cap A_{n-1}) > 0$, then
$$P(A_1 \cap A_2 \cap \cdots \cap A_n) = P(A_1)\, P(A_2 \mid A_1)\, P(A_3 \mid A_1 \cap A_2) \cdots P(A_n \mid A_1 \cap \cdots \cap A_{n-1}).$$</p>
</thm>
<proof>
<p>The condition makes every conditioning event have positive probability, because each of $A_1$, $A_1 \cap A_2$, … contains $A_1 \cap \cdots \cap A_{n-1}$. By the definition, each factor is a ratio, and the product telescopes: $P(A_1) \cdot \frac{P(A_1 \cap A_2)}{P(A_1)} \cdot \frac{P(A_1 \cap A_2 \cap A_3)}{P(A_1 \cap A_2)} \cdots = P(A_1 \cap \cdots \cap A_n)$.</p>
</proof>

<example id="ex-3.2-draws" level="easy" title="drawing one after another" check="7/40" origin="Standard calculation">
<p>A box holds 7 good bulbs and 3 defective ones. Bulbs are drawn one at a time without replacement. Find the probability that (a) the first three are all good; (b) the first defective bulb appears on the third draw.</p>
<p><strong>Solution.</strong> Let $G_i$ be "draw $i$ is good". After each draw, update what is left in the box.</p>
<p>(a) $P(G_1) = \frac{7}{10}$. Given $G_1$, 6 good bulbs remain among 9; given $G_1 \cap G_2$, 5 among 8:
$$P(G_1 \cap G_2 \cap G_3) = \frac{7}{10}\cdot\frac69\cdot\frac58 = \frac{210}{720} = \frac{7}{24}.$$</p>
<p>(b) This is good, good, defective. Only the last factor changes: after two good draws, 3 of the 8 bulbs left are defective, so
$$P(G_1 \cap G_2 \cap G_3^c) = \frac{7}{10}\cdot\frac69\cdot\frac38 = \frac{126}{720} = \frac{7}{40}.$$</p>
<p>Check: the two answers add to $\frac{7}{24} + \frac{7}{40} = \frac{7}{15} = \frac{7}{10}\cdot\frac69 = P(G_1 \cap G_2)$, as they should, since after two good draws the third is either good or defective.</p>
</example>

<h2>Total probability and Bayes' theorem</h2>
<p>Often the easiest way to find $P(B)$ is to split the world into cases, find the probability of $B$ in each case, and average with weights equal to the probabilities of the cases.</p>

<defn id="def-partition" title="partition">
<p>Events $H_1, H_2, \dots$ (finitely or countably many) form a <strong>partition</strong> of $\Omega$ if they are pairwise disjoint and their union is $\Omega$: exactly one of them occurs.</p>
</defn>

<thm id="thm-total" title="law of total probability">
<p>If $H_1, H_2, \dots$ is a partition of $\Omega$ with $P(H_i) > 0$ for each $i$, then for every event $B$
$$P(B) = \sum_i P(H_i)\, P(B \mid H_i).$$</p>
</thm>
<proof>
<p>The events $B \cap H_i$ are pairwise disjoint with union $B$. By countable additivity and the multiplication rule, $P(B) = \sum_i P(B \cap H_i) = \sum_i P(H_i) P(B \mid H_i)$.</p>
</proof>

<thm id="thm-bayes" title="Bayes' theorem">
<p>Under the same conditions, and if also $P(B) > 0$, for each $j$
$$P(H_j \mid B) = \frac{P(H_j)\, P(B \mid H_j)}{\sum_i P(H_i)\, P(B \mid H_i)}.$$</p>
</thm>
<proof>
<p>By the definition and the multiplication rule, $P(H_j \mid B) = P(H_j \cap B)/P(B) = P(H_j) P(B \mid H_j)/P(B)$. Replace $P(B)$ by the law of total probability.</p>
</proof>

<p>The words that go with Bayes' theorem are worth learning. The $H_i$ are <em>hypotheses</em>, $B$ is the <em>evidence</em>, $P(H_j)$ is the <em>prior</em> probability of hypothesis $j$, $P(B \mid H_j)$ is the <em>likelihood</em> of the evidence under it, and $P(H_j \mid B)$ is the <em>posterior</em>. The theorem says: posterior is proportional to prior times likelihood, scaled so that the posteriors add to 1.</p>

<example id="ex-3.2-dice" level="easy" title="conditioning on the sum of two dice" check="0.25" origin="Adapted from Siegrist, Conditional Probability, Dice and Coins" origin-url="https://www.randomservices.org/random/prob/Conditional.html#die1">
<p>Two fair dice are thrown. Given that the sum is 5, what is the probability that the first die shows 3? Are the events "first die is 3" and "sum is 5" independent?</p>
<p><strong>Solution.</strong> Use the 36 equally likely ordered pairs. Let $A = \{\text{first die} = 3\}$ and $B = \{\text{sum} = 5\} = \{(1,4), (2,3), (3,2), (4,1)\}$. Then $A \cap B = \{(3,2)\}$, so
$$P(A \mid B) = \frac{\#(A \cap B)}{\#B} = \frac14 = 0.25.$$
Without the information, $P(A) = 6/36 = 1/6$. Learning that the sum is 5 made "first die is 3" <em>more</em> likely, because a sum of 5 rules out first scores of 5 and 6. So the events are not independent.</p>
</example>

<example id="ex-3.2-bag" level="gate" title="a coin chosen from a bag" check="18/41" origin="Adapted from Siegrist, Conditional Probability, Dice and Coins (bag of coins exercise)" origin-url="https://www.randomservices.org/random/prob/Conditional.html#bag">
<p>A bag contains 12 coins: 5 are fair, 4 land heads with probability $\tfrac13$, and 3 have heads on both sides. A coin is drawn at random and tossed once. (a) Find the probability of a head. (b) Given that the toss is a head, find the probability that the coin is two-headed.</p>
<p><strong>Solution.</strong> <em>Partition.</em> Let $F$, $Q$, $D$ be the events that the coin is fair, biased, two-headed. Exactly one occurs, with $P(F) = \tfrac{5}{12}$, $P(Q) = \tfrac{4}{12}$, $P(D) = \tfrac{3}{12}$. Let $H$ be the event of a head; $P(H \mid F) = \tfrac12$, $P(H \mid Q) = \tfrac13$, $P(H \mid D) = 1$.</p>
<p>(a) <em>Total probability.</em>
$$P(H) = \tfrac{5}{12}\cdot\tfrac12 + \tfrac{4}{12}\cdot\tfrac13 + \tfrac{3}{12}\cdot 1 = \tfrac{5}{24} + \tfrac{4}{36} + \tfrac{3}{12} = \tfrac{15}{72} + \tfrac{8}{72} + \tfrac{18}{72} = \tfrac{41}{72}.$$</p>
<p>(b) <em>Bayes.</em> The numerator is the term for $D$ in the sum above:
$$P(D \mid H) = \frac{P(D) P(H \mid D)}{P(H)} = \frac{18/72}{41/72} = \frac{18}{41} \approx 0.439.$$</p>
<p>The prior probability of a two-headed coin was $3/12 = 0.25$; seeing a head raised it to about $0.44$, because two-headed coins produce heads more readily than the others. As a check, the three posteriors $\tfrac{15}{41}, \tfrac{8}{41}, \tfrac{18}{41}$ add to 1.</p>
</example>

<h2>Back to the test</h2>
<p>Let $D$ be "has the disease" and $T$ "tests positive". We know $P(D) = 0.01$, the <em>sensitivity</em> $P(T \mid D) = 0.99$ and the <em>specificity</em> $P(T^c \mid D^c) = 0.95$, so $P(T \mid D^c) = 0.05$. By Bayes' theorem with the partition $D, D^c$:
$$P(D \mid T) = \frac{0.01 \times 0.99}{0.01 \times 0.99 + 0.99 \times 0.05} = \frac{0.0099}{0.0594} = \frac16 \approx 0.167.$$
Think of 10&#8239;000 people: 100 are ill and 99 of them test positive; 9900 are healthy and 495 of them test positive anyway. Of the 594 positives, only 99 are ill. The disease is rare, so false positives from the large healthy group swamp the true positives.</p>

<figure data-fig="bayes-posterior" data-caption="Posterior probability $P(D \mid T)$ of disease after a positive test, as a function of the prior $P(D)$, for the sensitivity and specificity set by the sliders. The marked point is the prior chosen with the third slider. The dashed diagonal is $P(D \mid T) = P(D)$: a test is informative only when the curve lies above it."></figure>

<p>Try making the specificity 0.999 with prior 0.01: the posterior jumps to about 0.91. For rare conditions, specificity matters far more than sensitivity.</p>

<mistake title="confusing P(A | B) with P(B | A)">
<p>The test above has $P(T \mid D) = 0.99$, but $P(D \mid T) \approx 0.17$. These answer different questions: the first asks how often ill people test positive, the second how often positive people are ill. In general
$$P(D \mid T) = P(T \mid D)\,\frac{P(D)}{P(T)},$$
so, unless both are 0, the two are equal only when $P(D) = P(T)$. In court this mistake is called the <em>prosecutor's fallacy</em>: "the chance of this evidence if he were innocent is tiny" is not the same as "the chance he is innocent given this evidence is tiny".</p>
</mistake>

<h2>Independence</h2>
<p>Sometimes learning that $B$ occurred tells us nothing about $A$: $P(A \mid B) = P(A)$. Multiplying by $P(B)$ turns this into a symmetric statement that also makes sense when $P(B) = 0$. That symmetric form is the definition.</p>

<defn id="def-indep" title="independence of two events">
<p>Events $A$ and $B$ are <strong>independent</strong> if $P(A \cap B) = P(A)\,P(B)$. If $P(B) > 0$, this is equivalent to $P(A \mid B) = P(A)$; if $P(A) > 0$, to $P(B \mid A) = P(B)$.</p>
</defn>

<thm id="thm-indep-compl" title="complements of independent events">
<p>If $A$ and $B$ are independent, then so are $A$ and $B^c$, $A^c$ and $B$, and $A^c$ and $B^c$.</p>
</thm>
<proof>
<p>By the difference rule, $P(A \cap B^c) = P(A) - P(A \cap B) = P(A) - P(A)P(B) = P(A)\,[1 - P(B)] = P(A)\,P(B^c)$. This proves the first claim; the second is the same with the roles swapped, and the third follows by applying the first two in turn.</p>
</proof>

<example id="ex-3.2-one-die" level="easy" title="test it, do not guess it" check="1/6" origin="Standard calculation">
<p>One fair die is rolled. Let $A = \{2, 4, 6\}$ ("even"), $B = \{1, 2\}$ ("at most 2") and $C = \{1, 2, 3\}$ ("at most 3"). Is $A$ independent of $B$? Of $C$?</p>
<p><strong>Solution.</strong> Compare the two sides of the definition.</p>
<ul>
<li>$A$ and $B$: $P(A \cap B) = P(\{2\}) = \frac16$ and $P(A)P(B) = \frac12\cdot\frac13 = \frac16$. Equal, so they are <strong>independent</strong>, even though both are about the same roll.</li>
<li>$A$ and $C$: $P(A \cap C) = P(\{2\}) = \frac16$, but $P(A)P(C) = \frac12\cdot\frac12 = \frac14$. Not equal, so they are <strong>dependent</strong>.</li>
</ul>
<p>In words: half of all scores are even, and half of $\{1, 2\}$ is even, so learning $B$ changes nothing. Only a third of $\{1, 2, 3\}$ is even, so learning $C$ lowers the chance of "even".</p>
<p>By the theorem on complements, $A$ is also independent of $B^c = \{3, 4, 5, 6\}$: two of those four scores are even, again half.</p>
</example>

<p>For more than two events, independence must hold for every sub-collection, not just for pairs.</p>

<defn id="def-mutual" title="mutual independence">
<p>Events $A_1, \dots, A_n$ are <strong>(mutually) independent</strong> if for every choice of two or more distinct indices $i_1 < i_2 < \cdots < i_k$,
$$P(A_{i_1} \cap A_{i_2} \cap \cdots \cap A_{i_k}) = P(A_{i_1})\, P(A_{i_2}) \cdots P(A_{i_k}).$$
That is $2^n - n - 1$ conditions. For three events: the three pairwise products <em>and</em> $P(A \cap B \cap C) = P(A)P(B)P(C)$. An infinite collection of events is independent if every finite sub-collection is.</p>
</defn>

<example id="ex-3.2-system" level="easy" title="a system with a backup" check="0.846" origin="Standard calculation">
<p>A system works if component $A$ works and at least one of $B$ and $C$ works. The components work independently with probabilities $0.9$, $0.8$ and $0.7$. Find the probability that the system works.</p>
<p><strong>Solution.</strong> <em>"At least one" means: use the complement.</em> Both $B$ and $C$ fail with probability $0.2 \times 0.3 = 0.06$, using independence of the complements. So at least one of them works with probability $1 - 0.06 = 0.94$.</p>
<p><em>"And" means: multiply.</em> $A$ is also independent of the event $B \cup C$. This follows from mutual independence and the addition rule:
$$\begin{aligned} P(A \cap (B \cup C)) &= P(A \cap B) + P(A \cap C) - P(A \cap B \cap C) \\ &= P(A)\big[P(B) + P(C) - P(B)P(C)\big] = P(A)P(B \cup C). \end{aligned}$$
So
$$P(\text{system works}) = 0.9 \times 0.94 = 0.846.$$</p>
<p>Without $C$ the system would work with probability $0.9 \times 0.8 = 0.72$. Two slips to avoid: adding $0.8 + 0.7$ for "at least one", which is more than 1, and multiplying $0.9 \times 0.8 \times 0.7 = 0.504$, which is the probability that <em>all three</em> work.</p>
</example>

<example id="ex-3.2-first" level="gate" title="repeated rounds: who wins first?" check="0.6" origin="Standard calculation">
<p>Two teams play independent rounds. In each round, team 1 wins with probability $0.3$, team 2 wins with probability $0.2$, and the round is drawn with probability $0.5$. They play until some round is won. Find the probability that team 1 wins (a) in round 3, (b) at all.</p>
<p><strong>Solution.</strong> (a) Rounds 1 and 2 must be drawn and round 3 won by team 1. By independence, multiply: $0.5 \times 0.5 \times 0.3 = 0.075$.</p>
<p>(b) <em>Way 1: add over the round.</em> "Team 1 wins in round $k$" needs $k - 1$ draws first. For different $k$ these events are disjoint, so
$$P(\text{team 1 wins}) = \sum_{k=1}^\infty (0.5)^{k-1}(0.3) = \frac{0.3}{1 - 0.5} = 0.6.$$</p>
<p><em>Way 2: condition on the first round.</em> Let $w$ be the answer. After a draw the contest starts again, with the same probability $w$. By the law of total probability,
$$w = 0.3\cdot 1 + 0.2\cdot 0 + 0.5\cdot w, \qquad\text{so}\qquad 0.5w = 0.3, \quad w = 0.6.$$</p>
<p>The draws only delay the result: $0.6 = \frac{0.3}{0.3 + 0.2}$ is the conditional probability that team 1 wins a round, given that the round is not drawn. In the same way team 2 wins with probability $0.4$. The two add to 1, so a contest that is drawn for ever has probability 0.</p>
</example>

<example id="ex-3.2-pairwise" level="easy" title="pairwise independent but not independent" check="5/216" origin="Adapted from Siegrist, Independence, Dice" origin-url="https://www.randomservices.org/random/prob/Independence.html#die1">
<p>Two fair dice are thrown. Let $A$ = "first die is 3", $B$ = "second die is 4", $C$ = "sum is 7". Show that each pair is independent but the three events are not. Compute $P(A \cap B \cap C) - P(A)P(B)P(C)$.</p>
<p><strong>Solution.</strong> Each event contains 6 of the 36 outcomes, so $P(A) = P(B) = P(C) = \tfrac16$. Each pairwise intersection is the single outcome $(3,4)$: for example, if the first die is 3 and the sum is 7, the second must be 4. So $P(A \cap B) = P(A \cap C) = P(B \cap C) = \tfrac1{36} = \tfrac16 \cdot \tfrac16$, and every pair is independent. But $A \cap B \cap C = \{(3,4)\}$ too, so
$$P(A \cap B \cap C) - P(A)P(B)P(C) = \tfrac1{36} - \tfrac1{216} = \tfrac{5}{216} \ne 0.$$
Indeed $A \cap B$ forces $C$: once you know both dice, the sum is determined.</p>
</example>

<mistake title="disjoint does not mean independent">
<p>"$A$ and $B$ cannot happen together, so they have nothing to do with each other, so they are independent." The opposite is true. If $A \cap B = \emptyset$ and both have positive probability, then $P(A \cap B) = 0 < P(A)P(B)$, so they are <em>dependent</em>: learning that $A$ occurred tells you for certain that $B$ did not. Example: one die, $A = \{1\}$, $B = \{2\}$; $P(A \mid B) = 0 \ne \tfrac16 = P(A)$.</p>
</mistake>

<remark>
<p>In practice independence is usually an <em>assumption</em> built into a model, such as separate tosses of a coin or separate units on a production line, rather than something checked from data. When we say that a fair die is thrown $n$ times independently, we mean that every event determined by one throw is independent of the events determined by the others. Equivalently, all $6^n$ sequences are equally likely, which is the model used in <tref t="3.1"></tref>.</p>
</remark>

<h2>Independent information: independent σ-algebras</h2>
<beyond title="independent σ-algebras">
<p>This whole section. The exam asks about the independence of events and of random variables.</p>
</beyond>
<p>In <tref t="3.1"></tref> a σ-algebra was read as a body of information: the collection of yes/no questions whose answers we know. Independence extends naturally from single events to whole bodies of information.</p>

<defn id="def-indep-sigma" title="independent σ-algebras">
<p>Let $\F_1$ and $\F_2$ be σ-algebras contained in $\F$. They are <strong>independent</strong> if every event of $\F_1$ is independent of every event of $\F_2$: $P(A_1 \cap A_2) = P(A_1)P(A_2)$ for all $A_1 \in \F_1$, $A_2 \in \F_2$. More generally, σ-algebras $\F_1, \F_2, \dots$ are independent if, whenever one event $A_i$ is chosen from each $\F_i$, the events $A_1, A_2, \dots$ are independent.</p>
</defn>

<p>In words: whatever you learn from the first body of information does not change any probability concerning the second. The simplest case links back to independent events.</p>

<thm id="thm-indep-sigma" title="independent events give independent σ-algebras">
<p>Events $A$ and $B$ are independent if and only if the σ-algebras $\sigma(\{A\}) = \{\emptyset, A, A^c, \Omega\}$ and $\sigma(\{B\}) = \{\emptyset, B, B^c, \Omega\}$ are independent.</p>
</thm>
<proof>
<p>If the σ-algebras are independent, then in particular $A$ (a member of the first) and $B$ (a member of the second) are independent. Conversely, suppose $A$ and $B$ are independent. We must check $P(E \cap F) = P(E)P(F)$ for the 16 pairs with $E \in \{\emptyset, A, A^c, \Omega\}$ and $F \in \{\emptyset, B, B^c, \Omega\}$. If $E$ or $F$ is $\emptyset$, both sides are 0. If $E = \Omega$, both sides equal $P(F)$, and similarly if $F = \Omega$. The four remaining pairs, $(A, B)$, $(A, B^c)$, $(A^c, B)$ and $(A^c, B^c)$, are independent by the theorem on complements above.</p>
</proof>

<p>This is the precise meaning of "separate tosses of a coin are independent". In an endless sequence of tosses, let $\F_{\text{odd}}$ be the information in the odd-numbered tosses and $\F_{\text{even}}$ the information in the even-numbered ones. These two σ-algebras are independent: no event decided by the odd tosses (such as "toss 1 and toss 3 agree") says anything about any event decided by the even tosses (such as "there is a head among tosses 2, 4 and 6"). Proving it from the definition takes a theorem beyond this course (it is enough to check independence for events that depend on finitely many tosses), but it is exactly what the word "independent" in "independent tosses" is meant to say.</p>

<h2>The second Borel–Cantelli lemma</h2>
<p>The first Borel–Cantelli lemma in <tref t="3.1"></tref> says: if $\sum P(A_n) < \infty$, only finitely many of the $A_n$ occur, almost surely. What if the sum is infinite? Then more is needed, and independence is exactly enough.</p>

<thm id="thm-bc2" title="second Borel–Cantelli lemma">
<p>Let $A_1, A_2, \dots$ be <em>independent</em> events with $\sum_{n=1}^\infty P(A_n) = \infty$. Then $P(A_n \text{ i.o.}) = 1$: with probability 1, infinitely many of the $A_n$ occur.</p>
</thm>
<proof>
<p><em>Step 1: complements stay independent.</em> For finitely many independent events, replacing one of them by its complement keeps them independent: if $C$ is the intersection of some of the others, the difference rule gives $P(C \cap A^c) = P(C) - P(C \cap A) = P(C) - P(C)P(A) = P(C)P(A^c)$. Doing this one event at a time shows that $A_n^c, A_{n+1}^c, \dots, A_m^c$ are independent, so</p>
$$P\Big(\bigcap_{i=n}^m A_i^c\Big) = \prod_{i=n}^m \big(1 - P(A_i)\big).$$
<p><em>Step 2: an inequality.</em> For every real $x$, $1 - x \le e^{-x}$ (the line $1 - x$ is the tangent to the convex curve $e^{-x}$ at $x = 0$). Hence</p>
$$\prod_{i=n}^m \big(1 - P(A_i)\big) \le \exp\Big(-\sum_{i=n}^m P(A_i)\Big) \xrightarrow[m \to \infty]{} 0,$$
<p>because the series diverges, so its partial sums from $i = n$ onward grow without bound.</p>
<p><em>Step 3: continuity.</em> As $m$ grows, the events $\bigcap_{i=n}^m A_i^c$ decrease to $\bigcap_{i \ge n} A_i^c$, "none of $A_n, A_{n+1}, \dots$ occurs". By continuity of probability and Steps 1–2, this event has probability 0, for every $n$.</p>
<p><em>Step 4.</em> "Only finitely many $A_n$ occur" is the event $\bigcup_n \bigcap_{i \ge n} A_i^c$, a countable union of events of probability 0. By Boole's inequality it has probability 0, so its complement $\{A_n \text{ i.o.}\}$ has probability 1.</p>
</proof>

<p>Put together, the two lemmas say that for <em>independent</em> events the long run is never uncertain: $P(A_n \text{ i.o.})$ is 0 if $\sum P(A_n) < \infty$ and 1 if $\sum P(A_n) = \infty$. It is never, say, $\tfrac12$. One consequence: roll a fair die forever and split the rolls into blocks of three, (1, 2, 3), (4, 5, 6), and so on. The events "block $k$ is 6, 6, 6" are independent (different blocks use different rolls), each with probability $\tfrac1{216}$, and these probabilities add up to $\infty$. So, almost surely, three sixes in a row happen infinitely often. The same argument works for any fixed finite pattern.</p>

<example id="ex-3.2-bc2" level="gate" title="rarer and rarer successes" check="0.01" origin="Adapted from Jagannathan, EE5110 Lecture 10 (the example with P(H_n) = 1/n)" origin-url="https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm">
<p>Independent trials are carried out, and trial $n$ succeeds with probability $\frac1n$. Let $A_n$ be the event that trial $n$ succeeds. (a) Do successes stop eventually? (b) Find the probability that none of trials $2, 3, \dots, 100$ succeeds. (c) Compare with success probabilities $\frac1{n^2}$.</p>
<p><strong>Solution.</strong> (a) $\sum_{n} \frac1n$ is the harmonic series, which diverges, and the trials are independent. By the second Borel–Cantelli lemma, infinitely many trials succeed with probability 1. The success probabilities shrink to 0, but not fast enough to stop the successes.</p>
<p>(b) By independence of the complements (Step 1 of the proof),</p>
$$P\Big(\bigcap_{n=2}^{100} A_n^c\Big) = \prod_{n=2}^{100}\Big(1 - \frac1n\Big) = \prod_{n=2}^{100} \frac{n-1}{n} = \frac12 \cdot \frac23 \cdot \frac34 \cdots \frac{99}{100} = \frac{1}{100} = 0.01.$$
<p>The product telescopes: each numerator cancels the previous denominator. The same calculation from trial 2 to trial $N$ gives $\frac1N \to 0$, which is the proof's Step 3 in a concrete case.</p>
<p>(c) $\sum \frac1{n^2} = \frac{\pi^2}{6} < \infty$, so by the first Borel–Cantelli lemma only finitely many trials succeed, almost surely, and independence is not even needed for this conclusion. The dividing line is whether the probabilities are summable, not whether they tend to 0.</p>
</example>

<mistake title="using the second lemma without independence">
<p>"$\sum P(A_n) = \infty$, so infinitely many $A_n$ occur almost surely." Not without independence. Toss one fair coin once, let $C$ be "heads", and put $A_n = C$ for every $n$. Then $\sum P(A_n) = \tfrac12 + \tfrac12 + \cdots = \infty$, but $\{A_n \text{ i.o.}\} = C$ has probability $\tfrac12$, not 1. The events are as dependent as possible: they all say the same thing.</p>
</mistake>
`
});
