/* Lesson 3.1 — Axioms and properties of probability. Content only; layout lives in js/. */
GST.addTopic({
  id: '3.1',
  prereqs: ['school set notation (union, intersection, complement)', 'counting with permutations and combinations', '1.1'],
  sources: [
    { label: 'Siegrist, <em>Random Services</em>, Probability Spaces › Probability Measures: definition, rules of probability, Boole and Bonferroni inequalities, inclusion–exclusion, coin, sampling and matching examples',
      url: 'https://www.randomservices.org/random/prob/Probability.html',
      note: 'CC BY 2.0. Adapted: the definition of a probability measure, the basic rules and their proofs, the coin and matching examples.' },
    { label: 'Siegrist, <em>Random Services</em>, Probability Spaces › Convergence: the continuity theorems',
      url: 'https://www.randomservices.org/random/prob/Convergence.html#con',
      note: 'CC BY 2.0. Used for the continuity theorem and its proof.' },
    { label: 'Grinstead and Snell, <em>Introduction to Probability</em>, §1.2 Discrete Probability Distributions, Theorems 1.1–1.4 (pp. 22–24)',
      url: 'https://math.dartmouth.edu/~prob/prob/prob.pdf',
      note: 'GNU FDL. Second source for the basic rules and the addition rule.' },
    { label: 'Penn State STAT 414, Lesson 2 Properties of Probability, §2.6 Five Theorems',
      url: 'https://online.stat.psu.edu/stat414/Lesson02.html#five-theorems',
      note: 'CC BY-NC 4.0. Second source for the basic rules.' },
    { label: 'MIT OpenCourseWare 6.436J Fundamentals of Probability (Fall 2018), Lecture 1 notes: §3 Discrete probability spaces (Definition 1), §4 σ-fields (Definition 2, Proposition 1, §4.1 σ-fields as information), §5 Probability measures (Definition 3, almost sure events), §6 Continuity of probabilities (Theorem 1)',
      url: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_lec01/',
      note: 'CC BY-NC-SA 4.0. Second source for every measure-theoretic definition and theorem in this lesson, and for the continuity theorem.' },
    { label: 'MIT OpenCourseWare 6.436J, Lecture 2 notes: §1 Carathéodory\'s extension theorem (Theorem 1), §2 Coin tosses, a uniform measure on {0,1}<sup>∞</sup>, §3 Lebesgue measure on [0,1] and ℝ (§3.1 Borel sets)',
      url: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_lec02/',
      note: 'CC BY-NC-SA 4.0. Second source for Borel sets, Lebesgue measure, the infinite coin-toss model and the impossibility of a uniform measure on all subsets.' },
    { label: 'MIT OpenCourseWare 6.436J, Lecture 3 notes: §3 The Borel–Cantelli lemma (Theorem 3)',
      url: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_lec03/',
      note: 'CC BY-NC-SA 4.0. Second source for the first Borel–Cantelli lemma.' },
    { label: 'Krishna Jagannathan, EE5110 Probability Foundations for Electrical Engineers (IIT Madras, July–November 2015; NPTEL course 108106083), lecture notes: Lecture 4 Probability Spaces (§4.3 Sigma algebra, §4.4 Measure, §4.5 Probability measure)',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated: used as a reference and rewritten, not copied. Main source for the σ-algebra section, including the "first head on an even toss" example.' },
    { label: 'Jagannathan, EE5110 notes, Lecture 5 Properties of Probability Measures (Properties 5–8: continuity and the union bound) and Lecture 6 Discrete Probability Spaces (Definition 6.1, Exercise 3)',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated; rewritten. Source for the section on countable sample spaces and its example.' },
    { label: 'Jagannathan, EE5110 notes, Lecture 7 Borel Sets and Lebesgue Measure (Theorem 7.1, Theorem 7.2, Lemma 7.4, Theorem 7.5, §7.4, Definition 7.7, the Cantor set) and Lecture 8 The Infinite Coin Toss Model',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated; rewritten. Main source for the section on the interval [0,1].' },
    { label: 'Jagannathan, EE5110 notes, Lecture 10 The Borel–Cantelli Lemmas (Lemma 10.1 and its proof)',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated; rewritten. Main source for the first Borel–Cantelli lemma.' }
  ],
  body: String.raw`
<motivation>
<p>Throw two fair dice. Is a total of 9 as likely as a total of 10?</p>
<p>A natural first attempt: a total of 9 comes from the pairs $\{3,6\}$ and $\{4,5\}$, and a total of 10 from $\{4,6\}$ and $\{5,5\}$. Two ways each, so the chances look equal. Gamblers who played with dice did not find them equal, and they were right. The argument above quietly assumed that the 21 unordered pairs $\{a,b\}$ are equally likely, and nothing justified that assumption.</p>
<p>To settle such questions we need to say, before calculating anything, <em>what the possible outcomes are</em> and <em>how probability is spread over them</em>. That is what the axioms of probability do. We return to the dice at the end of the lesson.</p>
</motivation>

<h2>Outcomes and events</h2>
<p>A <strong>random experiment</strong> is any procedure whose result we cannot predict with certainty: tossing a coin, recording tomorrow's rainfall, choosing a student at random. We describe it with three ingredients.</p>

<defn id="def-sample-space" title="sample space, outcome, event">
<p>The <strong>sample space</strong> $\Omega$ is the set of all possible outcomes of the experiment. An element $\omega \in \Omega$ is an <strong>outcome</strong>. An <strong>event</strong> is a subset $A \subseteq \Omega$; we say that $A$ <em>occurs</em> if the outcome $\omega$ lies in $A$.</p>
</defn>

<p>For one toss of a die, $\Omega = \{1,2,3,4,5,6\}$ and "an even number" is the event $A = \{2,4,6\}$. For two dice thrown one after the other, a natural sample space is the set of ordered pairs $\Omega = \{1,\dots,6\}^2$, which has $36$ elements; the outcome $(3,6)$ means "first die 3, second die 6".</p>

<p>Because events are sets, the operations on sets have meanings in words. Here $A$ and $B$ are events.</p>
<div class="table-wrap"><table>
<thead><tr><th scope="col">Set</th><th scope="col">Read as</th><th scope="col">Occurs when</th></tr></thead>
<tbody>
<tr><td>$A \cup B$</td><td>$A$ or $B$</td><td>at least one of $A$, $B$ occurs</td></tr>
<tr><td>$A \cap B$</td><td>$A$ and $B$</td><td>both occur</td></tr>
<tr><td>$A^c = \Omega \setminus A$</td><td>not $A$</td><td>$A$ does not occur</td></tr>
<tr><td>$A \setminus B = A \cap B^c$</td><td>$A$ but not $B$</td><td>$A$ occurs and $B$ does not</td></tr>
<tr><td>$A \cap B = \emptyset$</td><td>$A$, $B$ disjoint (mutually exclusive)</td><td>they can never occur together</td></tr>
<tr><td>$A \subseteq B$</td><td>$A$ implies $B$</td><td>whenever $A$ occurs, so does $B$</td></tr>
</tbody></table></div>

<p>Two identities, <strong>De Morgan's laws</strong>, are used constantly: $(A \cup B)^c = A^c \cap B^c$ ("not (A or B)" is "neither") and $(A \cap B)^c = A^c \cup B^c$ ("not both" is "at least one fails"). Both extend to any number of events, including countably many.</p>

<h2>Which subsets count as events: σ-algebras</h2>
<beyond title="σ-algebras">
<p>This whole section. For the exam it is enough that complements, unions and intersections of events are events.</p>
</beyond>
<p>So far every subset of $\Omega$ has been allowed as an event. For a die or a pack of cards that is harmless. For a point chosen from an interval it leads to real contradictions (the section on the interval $[0,1]$ below shows why), and the way out is to decide in advance <em>which</em> subsets will be given probabilities. This chosen list of subsets is written $\F$ (a curly F), and its members are called <strong>events</strong>.</p>
<p>What must the list contain? A good way to think about it: an event is a yes/no question about the outcome, and $\F$ is the set of questions we are allowed to ask. Three requirements are then natural.</p>
<ul>
<li>We can always ask "did the experiment produce an outcome at all?", so $\Omega$ is on the list.</li>
<li>If we can ask "did $A$ happen?", we can ask "did $A$ fail to happen?", so $A^c$ is on the list too.</li>
<li>If we can ask about each of $A_1, A_2, A_3, \dots$, we can ask "did at least one of them happen?", so their union is on the list.</li>
</ul>
<p>The third requirement is made for a whole sequence of events, not just for two. Here is why it is needed. Toss a coin until the first head appears, and ask "was the number of tosses even?" That event is "first head on toss 2" or "on toss 4" or "on toss 6" and so on: a union of infinitely many events, one for each even number. A list closed only under unions of two (or finitely many) sets could fail to contain it.</p>

<defn id="def-sigma" title="σ-algebra; measurable space">
<p>A collection $\F$ of subsets of $\Omega$ is a <strong>σ-algebra</strong> (also called a <strong>σ-field</strong>) if</p>
<ol>
<li>$\Omega \in \F$;</li>
<li>if $A \in \F$ then $A^c \in \F$ (closed under complements);</li>
<li>if $A_1, A_2, \dots \in \F$ then $\bigcup_{i=1}^\infty A_i \in \F$ (closed under countable unions).</li>
</ol>
<p>The members of $\F$ are the <strong>events</strong>, and the pair $(\Omega, \F)$ is a <strong>measurable space</strong>.</p>
</defn>

<p>The Greek letter σ ("sigma") is a reminder of "countably many", as in the summation sign $\Sigma$. Some books write condition 1 as $\emptyset \in \F$ instead; the two versions are equivalent because $\emptyset = \Omega^c$ and $\Omega = \emptyset^c$.</p>

<thm id="thm-sigma-closure" title="what else a σ-algebra contains">
<p>If $\F$ is a σ-algebra and $A, B, A_1, A_2, \dots \in \F$, then</p>
<ol>
<li>$\emptyset \in \F$;</li>
<li>$A_1 \cup \dots \cup A_n \in \F$ for every $n$ (finite unions);</li>
<li>$\bigcap_{i=1}^\infty A_i \in \F$ and $A_1 \cap \dots \cap A_n \in \F$ (intersections);</li>
<li>$A \setminus B \in \F$.</li>
</ol>
</thm>
<proof>
<p>(1) $\emptyset = \Omega^c$, and $\F$ is closed under complements.</p>
<p>(2) Extend the finite list to an infinite one by repeating the empty set: $A_1, \dots, A_n, \emptyset, \emptyset, \dots$. Its countable union is $A_1 \cup \dots \cup A_n$, which is therefore in $\F$.</p>
<p>(3) By De Morgan's law, $\bigcap_i A_i = \big(\bigcup_i A_i^c\big)^c$. Each $A_i^c$ is in $\F$, so their union is in $\F$, and so is its complement. For a finite intersection, repeat $\Omega$ instead of $\emptyset$.</p>
<p>(4) $A \setminus B = A \cap B^c$, an intersection of two members of $\F$.</p>
</proof>

<p>So once a list of events is a σ-algebra, every set you can build from events by finitely or countably many unions, intersections and complements is again an event. Three σ-algebras exist on every sample space:</p>
<ul>
<li>$\{\emptyset, \Omega\}$, the smallest. An observer who knows only this σ-algebra learns nothing about the outcome.</li>
<li>$\{\emptyset, A, A^c, \Omega\}$ for a fixed set $A$. This observer learns whether $A$ happened, and nothing more.</li>
<li>The collection of all subsets of $\Omega$ (the <strong>power set</strong>), the largest. This observer learns the outcome exactly.</li>
</ul>
<p>This reading, <em>a σ-algebra describes how much information we have</em>, is worth keeping. Toss a coin twice, $\Omega = \{HH, HT, TH, TT\}$, and suppose you are shown only the first toss. The events whose occurrence you can decide are exactly $\emptyset$, $\Omega$, $\{HH, HT\}$ ("first toss heads") and $\{TH, TT\}$. These four sets form a σ-algebra. The event $\{HH\}$ is not in it: seeing H first, you cannot tell whether $HH$ happened.</p>

<p>Usually we start from a few sets we care about and want the smallest σ-algebra containing them.</p>

<defn id="def-sigma-gen" title="generated σ-algebra">
<p>Let $\mathcal C$ be any collection of subsets of $\Omega$. The <strong>σ-algebra generated by $\mathcal C$</strong>, written $\sigma(\mathcal C)$, is the smallest σ-algebra that contains every set in $\mathcal C$: it is a σ-algebra, it contains $\mathcal C$, and it is contained in every other σ-algebra that contains $\mathcal C$.</p>
</defn>

<thm id="thm-sigma-gen" title="the generated σ-algebra exists">
<p>For every collection $\mathcal C$ of subsets of $\Omega$, $\sigma(\mathcal C)$ exists. It is the intersection of all σ-algebras that contain $\mathcal C$: a set belongs to $\sigma(\mathcal C)$ exactly when it belongs to every σ-algebra containing $\mathcal C$.</p>
</thm>
<proof>
<p>There is at least one σ-algebra containing $\mathcal C$, namely the power set, so the intersection is over a non-empty family. Call the intersection $\mathcal G$. We check the three conditions. $\Omega$ is in every σ-algebra, hence in $\mathcal G$. If $A \in \mathcal G$, then $A$ is in each σ-algebra of the family; each of them contains $A^c$, so $A^c \in \mathcal G$. If $A_1, A_2, \dots \in \mathcal G$, each σ-algebra of the family contains all the $A_i$ and hence their union, so the union is in $\mathcal G$. Thus $\mathcal G$ is a σ-algebra. It contains $\mathcal C$ because every member of the family does. Finally, if $\mathcal H$ is any σ-algebra containing $\mathcal C$, then $\mathcal H$ is one of the sets being intersected, so $\mathcal G \subseteq \mathcal H$.</p>
</proof>

<example id="ex-3.1-sigma" level="easy" title="the σ-algebra of two questions about a die" check="16" origin="Adapted from Jagannathan, EE5110 Lecture 4, Exercise 2(d), and MIT 6.436J Lecture 1, §4, Example (d)" origin-url="https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_lec01/">
<p>A die is rolled, $\Omega = \{1, \dots, 6\}$. You are told only the answers to two questions: "is the score even?" ($A = \{2,4,6\}$) and "is the score at most 3?" ($B = \{1,2,3\}$). List the σ-algebra $\sigma(\{A, B\})$ and count its members.</p>
<p><strong>Solution.</strong> <em>Step 1: what can be told apart.</em> The two answers split $\Omega$ into four pieces, one for each pair of answers:</p>
<ul>
<li>even and at most 3: $A \cap B = \{2\}$;</li>
<li>even and more than 3: $A \cap B^c = \{4, 6\}$;</li>
<li>odd and at most 3: $A^c \cap B = \{1, 3\}$;</li>
<li>odd and more than 3: $A^c \cap B^c = \{5\}$.</li>
</ul>
<p>These four pieces (call them <em>atoms</em>) are disjoint and their union is $\Omega$. Each is built from $A$ and $B$ by complements and intersections, so each is in $\sigma(\{A, B\})$.</p>
<p><em>Step 2: unions of atoms.</em> Any union of atoms is then also in the σ-algebra. Conversely, the collection of all unions of atoms (including the empty union $\emptyset$ and the union of all four, $\Omega$) is already a σ-algebra: the complement of a union of atoms is the union of the remaining atoms, and a union of unions of atoms is a union of atoms. It contains $A = \{2\} \cup \{4,6\}$ and $B = \{2\} \cup \{1,3\}$. So it is exactly $\sigma(\{A, B\})$.</p>
<p><em>Step 3: count.</em> A union of atoms is fixed by choosing, for each of the 4 atoms, whether to include it. That gives $2^4 = 16$ events. They include, for example, $\{4,5,6\}$ ("more than 3"), $\{2,5\}$ ("even and at most 3, or odd and more than 3") and $\{1,3,5\}$ ("odd").</p>
<p><em>Not in it:</em> $\{4\}$. Knowing "even" and "more than 3" leaves 4 and 6 indistinguishable, so the question "was it a 4?" cannot be answered.</p>
</example>

<remark>
<p>The same reasoning works for any finite number of sets $A_1, \dots, A_n$. The non-empty sets of the form $B_1 \cap \dots \cap B_n$, with each $B_i$ equal to $A_i$ or $A_i^c$, are disjoint and cover $\Omega$. If there are $k$ of them, $\sigma(\{A_1, \dots, A_n\})$ consists of all their unions and has exactly $2^k$ members. Since $k \le 2^n$, there are at most $2^{2^n}$ events.</p>
</remark>

<h2>The axioms</h2>
<p>What should a probability be? Think of repeating the experiment many times. The proportion of repetitions in which $A$ occurs is a number between 0 and 1; the whole sample space occurs every time, so its proportion is 1; and if $A$ and $B$ can never happen together, the proportion for "$A$ or $B$" is the sum of the two proportions. The axioms keep exactly these three features and nothing else. The third is asked to hold for countably many events, not just two, for a reason explained after the definition.</p>

<defn id="def-prob" title="probability measure; Kolmogorov's axioms">
<p>Let $(\Omega, \F)$ be a measurable space. A <strong>probability measure</strong> on it is a function $P$ that assigns to each event $A \in \F$ a real number $P(A)$ such that</p>
<ol>
<li>$P(A) \ge 0$ for every event $A$;</li>
<li>$P(\Omega) = 1$;</li>
<li>(<em>countable additivity</em>) if $A_1, A_2, \dots$ is a finite or countably infinite sequence of pairwise disjoint events (that is, $A_i \cap A_j = \emptyset$ whenever $i \ne j$), then
$$P\Big(\bigcup_{i} A_i\Big) = \sum_{i} P(A_i).$$</li>
</ol>
<p>The triple $(\Omega, \F, P)$ is a <strong>probability space</strong>.</p>
</defn>

<p>Notice that $P$ is defined only on $\F$: a set that is not an event has no probability at all, not even zero. Axiom 3 is safe because $\F$ is closed under countable unions, so the union on its left-hand side is an event.</p>
<p>Drop the requirement $P(\Omega) = 1$ and allow the value $+\infty$, and you get a <strong>measure</strong>: a function $\mu$ on $\F$ with $\mu(\emptyset) = 0$, $\mu(A) \ge 0$, and countable additivity. "Length" on the real line is the most important measure that is not a probability (the whole line has infinite length). A probability measure is simply a measure of total mass 1, which is why probability theory can borrow the whole of measure theory.</p>

<p><strong>Which σ-algebra do we use?</strong> When $\Omega$ is finite or countable we always take $\F$ to be the power set, so every subset is an event; the section on countable sample spaces below shows this works. When $\Omega$ is an interval of real numbers we use the Borel σ-algebra, described in the section on the interval $[0,1]$. Every set you will meet in GATE problems is an event under these choices.</p>

<p><strong>Why countably many, not just finitely many?</strong> Toss a fair coin until the first head. The event "the first head comes on an odd-numbered toss" is the disjoint union of "first head on toss 1", "on toss 3", "on toss 5", and so on, an infinite sequence of events with probabilities $\tfrac12, \tfrac18, \tfrac1{32}, \dots$. Finite additivity alone does not let us add infinitely many terms; countable additivity does, and gives
$$\tfrac12 + \tfrac18 + \tfrac1{32} + \cdots = \frac{1/2}{1 - 1/4} = \tfrac23 .$$
On the other hand, additivity over <em>uncountably</em> many events is not asked for, and would be false: if a point is chosen uniformly from $[0,1]$, each single point has probability 0, yet $[0,1]$ is the union of its points and has probability 1. This is one place where the difference between countable and uncountable sets (<tref t="1.1"></tref>) matters.</p>

<h2>Consequences of the axioms</h2>
<p>Every rule you use for computing probabilities follows from the three axioms. Here are the basic ones, with proofs, because the proofs show how to reason with disjoint pieces.</p>

<thm id="thm-basic" title="basic rules">
<p>Let $A$ and $B$ be events in a probability space. Then</p>
<ol>
<li>$P(\emptyset) = 0$;</li>
<li>(<em>finite additivity</em>) if $A_1,\dots,A_n$ are pairwise disjoint, $P(A_1 \cup \dots \cup A_n) = P(A_1) + \dots + P(A_n)$;</li>
<li>(<em>complement rule</em>) $P(A^c) = 1 - P(A)$;</li>
<li>(<em>difference rule</em>) $P(B \setminus A) = P(B) - P(A \cap B)$;</li>
<li>(<em>monotonicity</em>) if $A \subseteq B$ then $P(A) \le P(B)$; in particular $0 \le P(A) \le 1$;</li>
<li>(<em>addition rule</em>) $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.</li>
</ol>
</thm>
<proof>
<p>(1) The events $\Omega, \emptyset, \emptyset, \dots$ are pairwise disjoint (the empty set is disjoint from everything, including itself) and their union is $\Omega$. Axiom 3 gives $P(\Omega) = P(\Omega) + P(\emptyset) + P(\emptyset) + \cdots$. Since $P(\Omega) = 1$ is finite, the sum of the non-negative numbers $P(\emptyset)$ repeated infinitely often must be $0$, so $P(\emptyset) = 0$.</p>
<p>(2) Apply axiom 3 to $A_1, \dots, A_n, \emptyset, \emptyset, \dots$ and use (1).</p>
<p>(3) $A$ and $A^c$ are disjoint with union $\Omega$, so by (2) $1 = P(\Omega) = P(A) + P(A^c)$.</p>
<p>(4) $B$ is the disjoint union of $A \cap B$ and $B \setminus A$, so $P(B) = P(A \cap B) + P(B \setminus A)$.</p>
<p>(5) If $A \subseteq B$ then $A \cap B = A$, so by (4) $P(B) - P(A) = P(B \setminus A) \ge 0$ by axiom 1. Taking $B = \Omega$ gives $P(A) \le 1$.</p>
<p>(6) $A \cup B$ is the disjoint union of $A$ and $B \setminus A$. By (2) and (4), $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.</p>
</proof>

<example id="ex-3.1-rules" level="easy" title="the rules on one pair of events" check="1/2" origin="Standard calculation">
<p>In a class, a randomly chosen student plays cricket with probability $0.5$ and football with probability $0.4$, and plays both with probability $0.2$. Find the probability that the student plays (a) at least one of the two; (b) neither; (c) cricket but not football; (d) exactly one of the two.</p>
<p><strong>Solution.</strong> Let $A$ be "plays cricket" and $B$ "plays football": $P(A) = 0.5$, $P(B) = 0.4$, $P(A \cap B) = 0.2$.</p>
<ul>
<li>(a) Addition rule: $P(A \cup B) = 0.5 + 0.4 - 0.2 = 0.7$.</li>
<li>(b) "Neither" is $A^c \cap B^c = (A \cup B)^c$ by De Morgan, so the complement rule gives $1 - 0.7 = 0.3$.</li>
<li>(c) Difference rule: $P(A \setminus B) = P(A) - P(A \cap B) = 0.5 - 0.2 = 0.3$.</li>
<li>(d) "Exactly one" is the disjoint union of $A \setminus B$ and $B \setminus A$, so add: $0.3 + (0.4 - 0.2) = 0.5$.</li>
</ul>
<p>Check: the four disjoint pieces "only cricket", "only football", "both", "neither" have probabilities $0.3, 0.2, 0.2, 0.3$, which add to 1. When a problem gets confusing, split $\Omega$ into disjoint pieces like this and fill in one number for each.</p>
</example>

<p>The addition rule says that $P(A) + P(B)$ counts the overlap $A \cap B$ twice, so it must be subtracted once. For three events the same bookkeeping gives</p>
$$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A\cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C).$$

<example id="ex-3.1-three" level="easy" title="three overlapping events" check="11/15" origin="Standard calculation">
<p>A number is chosen at random from $1, 2, \dots, 60$, all equally likely. Find the probability that it is divisible by at least one of 2, 3 and 5.</p>
<p><strong>Solution.</strong> Let $A$, $B$, $C$ be "divisible by 2", "by 3", "by 5". They contain $30$, $20$ and $12$ numbers. Since all 60 numbers are equally likely, each probability is a count divided by 60. A number divisible by 2 and by 3 is a multiple of 6, and so on, so the overlaps contain
$$\#(A \cap B) = \tfrac{60}{6} = 10, \qquad \#(A \cap C) = \tfrac{60}{10} = 6,$$
$$\#(B \cap C) = \tfrac{60}{15} = 4, \qquad \#(A \cap B \cap C) = \tfrac{60}{30} = 2.$$
Dividing everything by 60 and using the formula,
$$P(A \cup B \cup C) = \frac{30 + 20 + 12 - 10 - 6 - 4 + 2}{60} = \frac{44}{60} = \frac{11}{15}.$$</p>
<p>Why the last term is <em>added</em>: the number 30 lies in all three events. It is counted 3 times by the single terms and removed 3 times by the pairs, so without the final $+2$ it and 60 would not be counted at all.</p>
</example>

<thm id="thm-inex" title="inclusion–exclusion">
<p>For any events $A_1, \dots, A_n$,</p>
$$P\Big(\bigcup_{i=1}^n A_i\Big) = \sum_{k=1}^{n} (-1)^{k+1} \sum_{1 \le i_1 < \cdots < i_k \le n} P(A_{i_1} \cap \cdots \cap A_{i_k}).$$
<p>In words: add the probabilities of single events, subtract those of all pairwise intersections, add those of all triple intersections, and so on, alternating signs.</p>
</thm>
<proof sketch>
<p>Induction on $n$. The case $n = 2$ is the addition rule. For the step, write $\bigcup_{i=1}^{n+1} A_i = B \cup A_{n+1}$ with $B = \bigcup_{i=1}^{n} A_i$, apply the addition rule to get $P(B) + P(A_{n+1}) - P(B \cap A_{n+1})$, note that $B \cap A_{n+1} = \bigcup_{i=1}^n (A_i \cap A_{n+1})$, and expand both $P(B)$ and $P(B \cap A_{n+1})$ with the induction hypothesis. Collecting terms by the number of events intersected gives the formula for $n+1$.</p>
</proof>

<p>Often we do not need the exact value of $P(A \cup B \cup \cdots)$; a quick bound is enough. Dropping the subtracted terms can only increase the right-hand side:</p>

<thm id="thm-boole" title="Boole's and Bonferroni's inequalities">
<p>For any finite or countably infinite sequence of events $A_1, A_2, \dots$,</p>
$$P\Big(\bigcup_i A_i\Big) \le \sum_i P(A_i) \quad\text{(Boole)}, \qquad P\Big(\bigcap_i A_i\Big) \ge 1 - \sum_i \big[1 - P(A_i)\big] \quad\text{(Bonferroni)}.$$
</thm>
<proof>
<p>Boole: put $B_1 = A_1$ and $B_n = A_n \setminus (A_1 \cup \dots \cup A_{n-1})$ for $n \ge 2$. The $B_n$ are pairwise disjoint, have the same union as the $A_n$, and $B_n \subseteq A_n$. By axiom 3 and monotonicity, $P(\bigcup A_n) = \sum P(B_n) \le \sum P(A_n)$.</p>
<p>Bonferroni: by De Morgan, $(\bigcap A_i)^c = \bigcup A_i^c$. Boole's inequality and the complement rule give $1 - P(\bigcap A_i) \le \sum P(A_i^c) = \sum [1 - P(A_i)]$. Rearrange.</p>
</proof>

<example id="ex-3.1-bonf" level="easy" title="a guarantee without knowing the overlaps" check="0.95" origin="Standard calculation">
<p>A machine has five parts. Each works with probability $0.99$, and nothing is known about how failures are related. What can be said about the probability that all five work?</p>
<p><strong>Solution.</strong> Let $A_i$ be "part $i$ works". Bonferroni's inequality gives
$$P(A_1 \cap \cdots \cap A_5) \ge 1 - 5(1 - 0.99) = 1 - 0.05 = 0.95.$$
In Boole's form: the chance that at least one part fails is at most $5 \times 0.01 = 0.05$.</p>
<p>The multiplication $0.99^5 \approx 0.951$ would need independence (<tref t="3.2"></tref>), which is not given. The bound $0.95$ is attained when the five failure events are disjoint, so no better lower bound is possible. At the other extreme, if all the parts fail together the probability is $0.99$.</p>
</example>

<example id="ex-3.1-range" level="gate" title="how large and how small can they be?" check="0.3" origin="Standard calculation">
<p>$P(A) = 0.7$ and $P(B) = 0.6$, and nothing else is known. Find the smallest and largest possible values of $P(A \cap B)$ and of $P(A \cup B)$.</p>
<p><strong>Solution.</strong> <em>Intersection.</em> It lies inside both events, so $P(A \cap B) \le 0.6$, the smaller of the two. Bonferroni gives $P(A \cap B) \ge 1 - (0.3 + 0.4) = 0.3$.</p>
<p><em>Union.</em> $P(A \cup B) = 0.7 + 0.6 - P(A \cap B)$, so the union is largest when the intersection is smallest:
$$0.7 = 1.3 - 0.6 \;\le\; P(A \cup B) \;\le\; 1.3 - 0.3 = 1.$$</p>
<p><em>Are these values really reached?</em> Draw one of ten equally likely balls numbered 1 to 10, and let $A = \{1, \dots, 7\}$.</p>
<ul>
<li>With $B = \{1, \dots, 6\}$, $B$ lies inside $A$: the intersection has probability $0.6$ and the union $0.7$.</li>
<li>With $B = \{5, \dots, 10\}$, the overlap is only $\{5, 6, 7\}$: the intersection has probability $0.3$ and the union $1$.</li>
</ul>
<p>A bound answers "how large can it be?" only after an example shows that it can be reached. The intersection cannot be empty here, because $0.7 + 0.6 > 1$.</p>
</example>

<p>Either bound can be useless: if the $P(A_i)$ add up to more than 1, Boole says only $P(\cup A_i) \le$ (something bigger than 1), which we knew already.</p>

<p>The last property is a limit statement. It is the reason distribution functions in <tref t="3.3"></tref> are right-continuous.</p>

<thm id="thm-cont" title="continuity of probability">
<p>Let $A_1, A_2, \dots$ be events.</p>
<ol>
<li>If the sequence is increasing, $A_1 \subseteq A_2 \subseteq \cdots$, then $P(A_n) \to P\big(\bigcup_{n=1}^\infty A_n\big)$ as $n \to \infty$.</li>
<li>If the sequence is decreasing, $A_1 \supseteq A_2 \supseteq \cdots$, then $P(A_n) \to P\big(\bigcap_{n=1}^\infty A_n\big)$ as $n \to \infty$.</li>
</ol>
</thm>
<proof>
<p>(1) Put $B_1 = A_1$ and $B_i = A_i \setminus A_{i-1}$ for $i \ge 2$: the "new part" added at step $i$. The $B_i$ are pairwise disjoint, $A_n = B_1 \cup \dots \cup B_n$, and $\bigcup_n A_n = \bigcup_i B_i$. By axiom 3,
$$P\Big(\bigcup_n A_n\Big) = \sum_{i=1}^\infty P(B_i) = \lim_{n\to\infty} \sum_{i=1}^n P(B_i) = \lim_{n \to \infty} P(A_n).$$</p>
<p>(2) The complements $A_n^c$ increase. By (1), De Morgan and the complement rule, $P(\bigcap A_n) = 1 - P(\bigcup A_n^c) = 1 - \lim P(A_n^c) = \lim P(A_n)$.</p>
</proof>

<example id="ex-3.1-six" level="easy" title="a six must come sooner or later" check="1" origin="Standard calculation">
<p>A fair die is thrown for ever. Show that the probability of never seeing a six is 0.</p>
<p><strong>Solution.</strong> Let $A_n$ be "no six in the first $n$ throws". The $6^n$ results of $n$ throws are equally likely and $5^n$ of them contain no six, so $P(A_n) = (5/6)^n$.</p>
<p><em>Is the sequence monotone?</em> No six in the first $n + 1$ throws implies no six in the first $n$, so $A_{n+1} \subseteq A_n$: the events decrease. "No six ever" is $\bigcap_n A_n$. By part (2) of the theorem,
$$P(\text{no six ever}) = \lim_{n \to \infty}\Big(\frac56\Big)^n = 0,$$
so a six appears at some time with probability 1.</p>
<p>The same thing through part (1): the events $A_n^c$, "a six within the first $n$ throws", increase, and $P(A_n^c) = 1 - (5/6)^n \to 1$.</p>
</example>

<p>Continuity is the tool for questions about the very long run, which is the subject of the next section.</p>

<h2>Events that happen infinitely often</h2>
<p>Many questions about an endless sequence of trials have the form "does this keep happening forever, or does it eventually stop?" A machine may fail on some days; will the failures ever stop? A gambler may hit a losing streak; will such streaks keep recurring? To answer them we first need an event that says "infinitely many of the $A_n$ occur", and σ-algebras guarantee it exists.</p>

<defn id="def-io" title="infinitely often">
<p>Let $A_1, A_2, \dots$ be events. The event that <strong>infinitely many of them occur</strong>, read "$A_n$ infinitely often" and written $\{A_n \text{ i.o.}\}$, is</p>
$$\{A_n \text{ i.o.}\} = \bigcap_{n=1}^\infty \ \bigcup_{m = n}^\infty A_m .$$
</defn>

<p>Read the formula from the inside out. $B_n = \bigcup_{m \ge n} A_m$ is the event "at least one of $A_n, A_{n+1}, \dots$ occurs", that is, "something happens at time $n$ or later". The outcome $\omega$ lies in every $B_n$ exactly when, however far out you start, some later $A_m$ still contains $\omega$; that is, when $\omega$ belongs to infinitely many of the $A_m$. Since it is built from events by countable unions and intersections, $\{A_n \text{ i.o.}\}$ is an event, by the closure theorem for σ-algebras above. Its complement, by De Morgan's laws, is $\bigcup_{n} \bigcap_{m \ge n} A_m^c$: "from some time on, none of the $A_m$ occurs", or "only finitely many occur".</p>

<example id="ex-3.1-io" level="easy" title="which outcomes are in “infinitely often”?" check="2" origin="Standard calculation">
<p>A coin is tossed for ever and $A_n$ is the event that toss $n$ is a head. Which of these outcomes lie in $\{A_n \text{ i.o.}\}$?
(a) $HTHTHT\ldots$, alternating for ever; (b) $HHHHHTTTT\ldots$, five heads and then only tails; (c) heads exactly at tosses $1, 10, 100, 1000, \dots$; (d) $TTTT\ldots$</p>
<p><strong>Solution.</strong> Ask: however far out I start, is there still a head to come?</p>
<ul>
<li>(a) Yes. After any toss there is a head within two more tosses. In the event.</li>
<li>(b) No. From toss 6 on there are none, so $\omega \notin B_6 = \bigcup_{m \ge 6} A_m$, and it fails to be in the intersection. Not in the event.</li>
<li>(c) Yes. The heads get rarer and rarer, but after any $n$ there is a later power of 10. In the event.</li>
<li>(d) No. It is not even in $B_1$.</li>
</ul>
<p>Two of the four are in the event. Case (c) is the one to remember: "infinitely often" says nothing about how frequent the occurrences are, only that they never stop.</p>
</example>

<thm id="thm-bc1" title="first Borel–Cantelli lemma">
<p>Let $A_1, A_2, \dots$ be any events with $\sum_{n=1}^\infty P(A_n) < \infty$. Then $P(A_n \text{ i.o.}) = 0$: with probability 1, only finitely many of the $A_n$ occur.</p>
</thm>
<proof>
<p>Let $B_n = \bigcup_{m \ge n} A_m$. These events decrease, $B_1 \supseteq B_2 \supseteq \cdots$, because each one is a union over fewer sets than the one before, and their intersection is $\{A_n \text{ i.o.}\}$. By continuity of probability (part 2) and then Boole's inequality,</p>
$$P(A_n \text{ i.o.}) = \lim_{n \to \infty} P(B_n) \le \lim_{n \to \infty} \sum_{m=n}^\infty P(A_m).$$
<p>The sum $\sum_{m \ge n} P(A_m)$ is the tail of a convergent series, and the tails of a convergent series tend to 0. A probability cannot be negative, so $P(A_n \text{ i.o.}) = 0$.</p>
</proof>

<p>No independence is assumed: the lemma holds for any events whatever. The converse needs independence and is proved in <tref t="3.2"></tref>.</p>

<example id="ex-3.1-bc" level="gate" title="failures that die out" check="11" origin="Adapted from Jagannathan, EE5110 Lecture 10 (the example with P(H_n) = 1/n²), with geometric failure probabilities" origin-url="https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm">
<p>A new machine is run every day. Let $A_n$ be the event that it fails on day $n$, and suppose $P(A_n) = 2^{-n}$. Nothing is assumed about how failures on different days are related. (a) Show that, with probability 1, the machine fails on only finitely many days. (b) Find the smallest day $m$ for which the probability of any failure on day $m$ or later is guaranteed to be at most $0.001$.</p>
<p><strong>Solution.</strong> (a) $\sum_{n \ge 1} 2^{-n} = 1 < \infty$, so by the first Borel–Cantelli lemma $P(A_n \text{ i.o.}) = 0$. With probability 1 the failures stop after some (random) day.</p>
<p>(b) "Some failure on day $m$ or later" is the event $B_m = \bigcup_{n \ge m} A_n$. Since we know nothing about how the $A_n$ overlap, the best general bound is Boole's inequality:</p>
$$P(B_m) \le \sum_{n=m}^\infty 2^{-n} = 2^{-m} \cdot \frac{1}{1 - \tfrac12} = 2^{1-m}.$$
<p>We need $2^{1-m} \le 0.001$, that is $2^{m-1} \ge 1000$. Since $2^9 = 512 < 1000 \le 1024 = 2^{10}$, we need $m - 1 \ge 10$, so $m = 11$. The bound is attained when the $A_n$ for $n \ge m$ are disjoint, so no smaller $m$ can be guaranteed from the given information.</p>
</example>

<h2>Countable sample spaces</h2>
<p>When $\Omega$ is finite or countably infinite (its elements can be listed as $\omega_1, \omega_2, \dots$), probability is as simple as it can be: give each outcome a weight, and the probability of any set is the sum of the weights in it.</p>

<defn id="def-discrete-space" title="discrete probability space">
<p>A probability space $(\Omega, \F, P)$ is <strong>discrete</strong> if $\Omega$ is finite or countably infinite, $\F$ is the power set of $\Omega$, and for every $A \subseteq \Omega$</p>
$$P(A) = \sum_{\omega \in A} p(\omega), \qquad \text{where } p(\omega) = P(\{\omega\}).$$
</defn>

<thm id="thm-discrete-space" title="weights define a probability measure">
<p>Let $\Omega$ be finite or countably infinite, and let $p(\omega) \ge 0$ be numbers with $\sum_{\omega \in \Omega} p(\omega) = 1$. Then $P(A) = \sum_{\omega \in A} p(\omega)$ defines a probability measure on the power set of $\Omega$. Conversely, every probability measure on the power set of a countable $\Omega$ has this form.</p>
</thm>
<proof>
<p>The sums make sense: a series of non-negative terms has the same sum (finite or $+\infty$) in whatever order it is added, so $\sum_{\omega \in A} p(\omega)$ needs no ordering of $A$. Axiom 1 holds because the weights are non-negative, and axiom 2 is the assumption $\sum_{\omega \in \Omega} p(\omega) = 1$. For axiom 3, let $A_1, A_2, \dots$ be disjoint with union $A$. Each $\omega \in A$ lies in exactly one $A_i$, so the terms of $\sum_{\omega \in A} p(\omega)$ can be grouped by the set they lie in; for non-negative terms, grouping does not change the sum:</p>
$$P(A) = \sum_{\omega \in A} p(\omega) = \sum_{i} \sum_{\omega \in A_i} p(\omega) = \sum_i P(A_i).$$
<p>Conversely, if $P$ is a probability measure on the power set, each $A$ is the countable disjoint union of its singletons $\{\omega\}$, and axiom 3 gives $P(A) = \sum_{\omega \in A} P(\{\omega\})$.</p>
</proof>

<p>So on a countable sample space you never have to worry about which sets are events, and specifying a probability means specifying the weights. The geometric weights $p(k) = (1-q)^{k-1} q$ on $\{1, 2, \dots\}$ and the Poisson weights $p(k) = e^{-\lambda}\lambda^k/k!$ on $\{0, 1, 2, \dots\}$ are two examples used throughout the syllabus (Chapter 4).</p>

<example id="ex-3.1-weights" level="gate" title="a measure on the positive integers" check="(exp(2)+1)/(2*exp(2))" origin="Adapted from Jagannathan, EE5110 Lecture 6, Exercise 3(d)" origin-url="https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm">
<p>Let $\Omega = \{1, 2, 3, \dots\}$ and $p(x) = C\,\dfrac{2^x}{x!}$. (a) Find the constant $C$ that makes this a probability measure. (b) Find the probability that the outcome is odd.</p>
<p><strong>Solution.</strong> (a) The exponential series gives $\sum_{x=0}^\infty \frac{2^x}{x!} = e^2$. Our sum starts at $x = 1$, so it misses the $x = 0$ term, which equals 1:</p>
$$\sum_{x=1}^\infty \frac{2^x}{x!} = e^2 - 1, \qquad\text{so}\qquad C = \frac{1}{e^2 - 1} \approx 0.1565.$$
<p>With this $C$ the weights are non-negative and sum to 1, so the theorem above says they define a probability measure on all subsets of $\Omega$.</p>
<p>(b) The odd numbers form the event $\{1, 3, 5, \dots\}$, a countable disjoint union of singletons, so by countable additivity</p>
$$P(\text{odd}) = C \sum_{k=0}^\infty \frac{2^{2k+1}}{(2k+1)!}.$$
<p>The odd-power terms of $e^{y}$ add to $\sinh y = \frac{e^{y} - e^{-y}}{2}$, so the sum is $\sinh 2 = \frac{e^2 - e^{-2}}{2}$. Therefore</p>
$$P(\text{odd}) = \frac{e^2 - e^{-2}}{2(e^2 - 1)} = \frac{e^4 - 1}{2e^2(e^2 - 1)} = \frac{e^2 + 1}{2e^2} \approx 0.5677,$$
<p>using $e^4 - 1 = (e^2 - 1)(e^2 + 1)$.</p>
</example>

<h2>Uncountable sample spaces: a point chosen from [0, 1]</h2>
<beyond title="Borel sets and Lebesgue measure">
<p>The construction in this section: Borel sets, Lebesgue measure, the Cantor set and the sets that have no length. Two results in it are needed for the exam: a uniform point on $[0, 1]$ falls in an interval with probability equal to the length of the interval, and every single point has probability 0.</p>
</beyond>
<p>Now pick a number "uniformly at random" from $\Omega = [0, 1]$. This experiment is the model behind every continuous distribution in the syllabus, so it is worth seeing why it needs more care than a die.</p>
<p><strong>Weights on points do not work.</strong> All points should be treated alike, so each would get the same weight $c$. If $c > 0$, the event $\{1, \tfrac12, \tfrac13, \dots\}$ would have probability $c + c + c + \cdots = \infty$. So $c = 0$. But then the weights say nothing about $P([\tfrac12, \tfrac23])$: that interval is a union of <em>uncountably</em> many points, and axiom 3 lets us add probabilities only over countably many sets. Point weights cannot determine the measure.</p>
<p><strong>Start from intervals instead.</strong> We know what we want for intervals: $P([a, b]) = b - a$, the length. So we give probabilities to intervals first and then ask which other sets can be given a probability consistently. The answer is: every set that can be built from intervals by countably many complements, unions and intersections.</p>

<defn id="def-borel" title="Borel sets">
<p>The <strong>Borel σ-algebra</strong> on $[0, 1]$, written $\B$, is the σ-algebra generated by the intervals $[a, b] \subseteq [0, 1]$. Its members are the <strong>Borel sets</strong>. The Borel σ-algebra on $\R$, written $\B(\R)$, is generated in the same way by the intervals of $\R$.</p>
</defn>

<p>It does not matter which kind of interval is used to generate $\B$: open intervals $(a, b)$, closed ones $[a, b]$, half-open ones, or the rays $(-\infty, x]$ all generate the same σ-algebra on $\R$, because each kind can be built from any other by countable operations. The next theorem does this for intervals with end points, starting from the closed ones.</p>

<thm id="thm-borel-sets" title="what is a Borel set">
<p>Every single point $\{b\}$ is a Borel set. Consequently every interval (open, closed or half-open), every countable set (for example the rational numbers $\Q \cap [0,1]$) and every complement of a countable set (for example the irrational numbers in $[0,1]$) is a Borel set.</p>
</thm>
<proof>
<p>The single point $b$ is the intersection of the shrinking intervals $[b - \frac1n, b + \frac1n]$ (cut down to $[0,1]$): a number $h \ne b$ falls outside them once $\frac1n < |h - b|$. A countable intersection of Borel sets is Borel, so $\{b\}$ is Borel. Removing end points from a closed interval gives the other kinds, for example $(a, b] = [a, b] \setminus \{a\}$. A countable set is the countable union of its points, so it is Borel, and the complement of a Borel set is Borel.</p>
</proof>

<p>Very few sets that anyone writes down fail to be Borel; the GATE syllabus never meets one. The next theorem is the foundation of every continuous distribution.</p>

<thm id="thm-lebesgue" title="Lebesgue measure">
<p>There is exactly one probability measure $\lambda$ on $([0,1], \B)$ that gives every interval its length: $\lambda([a, b]) = b - a$ for $0 \le a \le b \le 1$. It is called <strong>Lebesgue measure</strong> or the <strong>uniform distribution</strong> on $[0, 1]$. In the same way there is exactly one measure on $(\R, \B(\R))$ giving every interval its length; it has total mass $+\infty$.</p>
</thm>
<proof sketch>
<p>The construction, due to Carathéodory, is longer than this course can include, but its plan is simple. (1) Work first on $(0, 1]$. Look at finite unions of disjoint intervals $(a_1, b_1] \cup \dots \cup (a_n, b_n]$ inside it, together with $\emptyset$, and give each the total length $\sum (b_i - a_i)$. These sets form an <em>algebra</em> on $(0, 1]$ (closed under complements and finite unions), and they generate its Borel sets. (2) Show that total length is countably additive on this algebra. This is the hard step. It uses the Heine–Borel property of the real line: if a closed bounded interval is covered by a sequence of open intervals, then finitely many of those intervals already cover it. (3) Apply Carathéodory's extension theorem: a countably additive function with total mass 1 on an algebra extends to exactly one probability measure on the σ-algebra the algebra generates. Finally, add the single point 0 and give it measure 0, which turns $(0, 1]$ into $[0, 1]$.</p>
</proof>

<p>Two consequences are used all the time.</p>
<ul>
<li><em>Points have probability 0.</em> The intervals $[b - \frac1n, b]$ decrease to $\{b\}$ and have length $\frac1n$, so by continuity of probability $\lambda(\{b\}) = \lim \frac1n = 0$.</li>
<li><em>Countable sets have probability 0.</em> A countable set is a countable disjoint union of points, so by axiom 3 its probability is $0 + 0 + \cdots = 0$. For example, a uniform random number is rational with probability 0 and irrational with probability 1.</li>
</ul>

<defn id="def-as" title="almost surely">
<p>An event $A$ with $P(A) = 1$ is said to occur <strong>almost surely</strong> (abbreviated a.s.), or <strong>with probability 1</strong>. An event with probability 0 is called a <strong>null event</strong>.</p>
</defn>

<p>"Almost surely" is not the same as "certainly". A uniform random number is irrational almost surely, yet rational outcomes such as $\tfrac12$ are perfectly possible; the set of them is merely too small to carry any probability. Likewise, "probability 0" does not mean "impossible".</p>
<p>The converse of the second bullet is false: a set of probability 0 can be uncountable. The <strong>Cantor set</strong> is what is left of $[0,1]$ after removing the open middle third $(\frac13, \frac23)$, then the open middle thirds of the two pieces that remain, and so on forever. The removed intervals are disjoint, with total length $\frac13 + \frac29 + \frac4{27} + \cdots = \frac{1/3}{1 - 2/3} = 1$, so the Cantor set has length 0. Yet it contains as many points as $[0,1]$ itself. It appears again in <tref t="3.3"></tref>, as a distribution that is neither discrete nor continuous.</p>

<example id="ex-3.1-digits" level="gate" title="a number with no 9 in it" check="44" origin="Adapted from Jagannathan, EE5110 Lecture 7, §7.4 and Exercise 4(d) (decimal expansions avoiding a digit)" origin-url="https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm">
<p>Let $X$ be uniform on $[0, 1]$. Let $E_n$ be the event that none of the first $n$ decimal digits of $X$ is a 9. (a) Find $P(E_n)$. (b) Find the probability that the decimal expansion of $X$ contains no 9 at all. (c) Find the smallest $n$ with $P(E_n) < 0.01$.</p>
<p><strong>Solution.</strong> <em>A technical point first.</em> A few numbers have two decimal expansions, such as $0.2000\ldots = 0.1999\ldots$. Only countably many numbers do (those of the form $k/10^n$), so together they have probability 0 and can be ignored.</p>
<p>(a) Fixing the first $n$ digits as $d_1 d_2 \ldots d_n$ confines $X$ to an interval of length $10^{-n}$. $E_n$ allows 9 choices for each digit, so it is a union of $9^n$ such intervals, which do not overlap (apart from end points). Its probability is the total length,</p>
$$P(E_n) = 9^n \cdot 10^{-n} = 0.9^n.$$
<p>(b) "No 9 at all" is the event $E = \bigcap_n E_n$, and the $E_n$ decrease ($E_{n+1} \subseteq E_n$: avoiding 9 in $n+1$ digits implies avoiding it in the first $n$). By continuity of probability,</p>
$$P(E) = \lim_{n \to \infty} 0.9^n = 0.$$
<p>So almost every number has a 9 somewhere in its expansion, even though the set $E$ of numbers without one is uncountable (it is built like the Cantor set, with 10 pieces at each stage instead of 3).</p>
<p>(c) We need $0.9^n < 0.01$, that is $n > \frac{\ln 100}{\ln(10/9)} = \frac{4.6052}{0.10536} \approx 43.7$. So $n = 44$. Check: $0.9^{43} \approx 0.0108$ and $0.9^{44} \approx 0.0097$.</p>
</example>

<deeper title="why some sets get no length at all">
<p>Why not simply give a probability to <em>every</em> subset of $[0,1]$? Because no countably additive "length" on all subsets can also be unchanged by sliding sets around. Here is the idea, for readers who want it.</p>
<p>Think of $[0,1)$ as a circle, so that sliding a set to the right by $r$ wraps the part that passes 1 back to the start. A uniform measure should give a slid set the same probability as the original. Now call two numbers <em>related</em> if they differ by a rational number. This splits $[0,1)$ into groups of related numbers. Choose one number from each group and let $V$ be the set of choices. (Making infinitely many such choices at once uses the axiom of choice.) Slide $V$ by each rational $r \in [0,1)$: the slid copies are disjoint, there are countably many of them, and together they cover $[0,1)$. If $V$ had a probability $v$, countable additivity would give $1 = v + v + v + \cdots$, which is impossible whether $v = 0$ or $v > 0$. So $V$ cannot be given any probability. Such sets cannot be described explicitly, and they never arise from questions about real experiments, but their existence is why probability is defined on a σ-algebra rather than on all subsets.</p>
</deeper>

<remark>
<p><strong>Infinitely many coin tosses.</strong> The same method builds a model for tossing a fair coin forever. The outcomes are infinite sequences of H and T, an uncountable set. The events decided by the first $n$ tosses get the obvious probabilities (each pattern of $n$ tosses has probability $2^{-n}$), and Carathéodory's theorem extends these to the σ-algebra they generate. For example, "every toss is a head" lies inside "the first $n$ tosses are heads" for each $n$, so by continuity it has probability $\lim 2^{-n} = 0$. In fact this model and the uniform distribution on $[0,1]$ are two descriptions of the same thing: read the tosses as the binary digits of a number (H = 0, T = 1), and that number is uniform on $[0,1]$.</p>
</remark>

<h2>Equally likely outcomes</h2>
<p>In many experiments symmetry suggests that no outcome is favoured: a fair die, a well-shuffled deck, a sample drawn at random. If $\Omega$ is finite and all outcomes are equally likely, axioms 2 and 3 force each outcome to have probability $1/\#\Omega$, where $\#A$ denotes the number of elements of $A$, and then</p>
$$P(A) = \frac{\#A}{\#\Omega}.$$
<p>This is the <strong>classical</strong> or <strong>uniform</strong> model. Using it is a modelling decision, and it is only as good as the choice of $\Omega$. Computing with it is counting. When $n$ objects are drawn from a population of $m$ distinct objects, the number of possible samples is</p>
<div class="table-wrap"><table>
<thead><tr><th scope="col"></th><th scope="col">order recorded</th><th scope="col">order ignored</th></tr></thead>
<tbody>
<tr><th scope="row">with replacement</th><td>$m^n$</td><td>$\binom{m+n-1}{n}$</td></tr>
<tr><th scope="row">without replacement</th><td>$m(m-1)\cdots(m-n+1)$</td><td>$\binom{m}{n}$</td></tr>
</tbody></table></div>
<p>A random sample drawn with order recorded is uniform on the set in the first column. The same is true without replacement and with order ignored, since each unordered set of $n$ objects corresponds to exactly $n!$ ordered samples. (Without replacement we need $n \le m$.) The top-right cell is the trap: unordered samples drawn <em>with</em> replacement are <strong>not</strong> equally likely, as the motivating problem shows.</p>

<example id="ex-3.1-table" level="easy" title="the four cells of the table" check="14/33" origin="Standard calculation">
<p>(a) Two balls are drawn from five balls numbered 1 to 5. How many samples are there in each of the four cases? (b) A committee of 4 is chosen at random from 7 men and 5 women. Find the probability that it has exactly 2 women.</p>
<p><strong>Solution.</strong> (a) Here $m = 5$ and $n = 2$.</p>
<ul>
<li>With replacement, ordered: $5^2 = 25$, from $(1, 1)$ to $(5, 5)$.</li>
<li>Without replacement, ordered: $5 \cdot 4 = 20$; the five doubles are gone.</li>
<li>Without replacement, unordered: $\binom52 = 10$; $(1, 2)$ and $(2, 1)$ are now the same, so half of 20.</li>
<li>With replacement, unordered: $\binom{6}{2} = 15$, the 10 pairs and the 5 doubles.</li>
</ul>
<p>The last case is the unequal one: $\{1, 2\}$ comes from two of the 25 equally likely ordered samples and $\{1, 1\}$ from only one.</p>
<p>(b) A committee is an unordered sample without replacement: $\binom{12}{4} = 495$ equally likely choices. Choose the 2 women in $\binom52 = 10$ ways and the 2 men in $\binom72 = 21$ ways; each choice of women goes with each choice of men, so multiply:
$$P(\text{exactly 2 women}) = \frac{10 \times 21}{495} = \frac{14}{33} \approx 0.424.$$</p>
</example>

<p>The same idea works on a continuous sample space, with counting replaced by Lebesgue measure. If a point is chosen uniformly from a region $\Omega$ of finite, positive length (or area, or volume), then $P(A) = \text{length}(A) / \text{length}(\Omega)$ for every Borel set $A \subseteq \Omega$. Each single point then has probability zero.</p>

<example id="ex-3.1-disc" level="easy" title="a point in a disc" check="1/4" origin="Standard calculation">
<p>A dart lands uniformly on a round board of radius 1. Find the probability that it lands within $\frac12$ of the centre, and the probability that it lands exactly on the circle of radius $\frac12$.</p>
<p><strong>Solution.</strong> Uniform on a region of the plane means probability is proportional to <em>area</em>. The inner disc has area $\pi\big(\frac12\big)^2 = \frac\pi4$ and the board has area $\pi$, so the probability is $\frac14$. It is not $\frac12$: half the radius is a quarter of the area.</p>
<p>The circle itself is a curve and has area 0, so the second probability is 0, although the dart may land there. The points within $\frac12$ of the centre therefore have the same probability whether the edge is included or not.</p>
</example>

<example id="ex-3.1-coins" level="easy" title="three coin tosses" check="0.625" origin="Adapted from Siegrist, Probability Measures, Coins exercise" origin-url="https://www.randomservices.org/random/prob/Probability.html#coin1">
<p>A fair coin is tossed three times. Let $A$ be the event that the first toss is a head and $B$ the event that there are exactly two heads. Find $P(A)$, $P(B)$, $P(A \cap B)$ and $P(A \cup B)$.</p>
<p><strong>Solution.</strong> Write outcomes as strings, H for head and T for tail. The sample space is the set of $2^3 = 8$ strings, all equally likely because the coin is fair and the tosses are recorded in order.</p>
<ul>
<li>$A = \{\text{HHH}, \text{HHT}, \text{HTH}, \text{HTT}\}$, so $P(A) = 4/8 = 1/2$.</li>
<li>$B = \{\text{HHT}, \text{HTH}, \text{THH}\}$, so $P(B) = 3/8$.</li>
<li>$A \cap B = \{\text{HHT}, \text{HTH}\}$, so $P(A \cap B) = 2/8 = 1/4$.</li>
<li>By the addition rule, $P(A \cup B) = \tfrac12 + \tfrac38 - \tfrac14 = \tfrac58$.</li>
</ul>
<p>Check by listing: $A \cup B = \{\text{HHH}, \text{HHT}, \text{HTH}, \text{HTT}, \text{THH}\}$ has 5 of the 8 outcomes, so $P(A \cup B) = 5/8 = 0.625$.</p>
</example>

<example id="ex-3.1-match" level="gate" title="the matching problem" check="0.625" origin="Adapted from Siegrist, Probability Measures, Matching exercise" origin-url="https://www.randomservices.org/random/prob/Probability.html#mat1">
<p>Four letters are written to four different people, and four envelopes are addressed. The letters are put into the envelopes at random, one per envelope. Find the probability that at least one letter is in its correct envelope.</p>
<p><strong>Solution.</strong> <em>Sample space.</em> Record which envelope each letter goes to: an outcome is a permutation $(x_1, x_2, x_3, x_4)$ of $(1,2,3,4)$, where $x_i$ is the envelope receiving letter $i$. There are $4! = 24$ permutations, and "at random" means each is equally likely.</p>
<p><em>Events.</em> Let $A_i$ be the event that letter $i$ is in envelope $i$. We want $P(A_1 \cup A_2 \cup A_3 \cup A_4)$. The $A_i$ overlap, so we use inclusion–exclusion.</p>
<p><em>Intersections.</em> If $k$ specified letters are correctly placed, the other $4-k$ letters can be arranged in $(4-k)!$ ways, so for any $k$ distinct indices
$$P(A_{i_1} \cap \cdots \cap A_{i_k}) = \frac{(4-k)!}{4!}.$$
There are $\binom{4}{k}$ ways to choose the $k$ indices, so the $k$-th sum in inclusion–exclusion equals $\binom{4}{k} \frac{(4-k)!}{4!} = \frac{1}{k!}$.</p>
<p><em>Assemble.</em>
$$P(\text{at least one match}) = \frac{1}{1!} - \frac{1}{2!} + \frac{1}{3!} - \frac{1}{4!} = 1 - \frac12 + \frac16 - \frac1{24} = \frac{24 - 12 + 4 - 1}{24} = \frac{15}{24} = \frac58.$$</p>
<p><em>Check by counting.</em> The permutations of 4 objects with no fixed point (derangements) number 9, so $24 - 9 = 15$ permutations have at least one match, giving $15/24 = 5/8$ again.</p>
<p>The same argument with $n$ letters gives $\sum_{k=1}^n (-1)^{k+1}/k!$, which tends to $1 - e^{-1} \approx 0.632$ as $n \to \infty$. Remarkably, the answer barely depends on $n$ once $n \ge 4$.</p>
</example>

<mistake title="adding probabilities of events that overlap">
<p>"The chance of a six on the first die is $1/6$, and on the second die is $1/6$, so the chance of at least one six is $1/6 + 1/6 = 1/3$."</p>
<p>Axiom 3 lets you add only for <em>disjoint</em> events, and these two can happen together. The outcome $(6,6)$ has been counted twice. Correctly, by the addition rule,
$$P(\text{at least one six}) = \tfrac16 + \tfrac16 - \tfrac1{36} = \tfrac{11}{36},$$
or by the complement rule, $1 - (5/6)^2 = 11/36$. The error grows with the number of events: with seven dice, the same mistake gives $7/6$, a "probability" larger than 1.</p>
</mistake>

<h2>Back to the dice</h2>
<p>Take $\Omega$ to be the 36 ordered pairs. This is the right model for fair dice: each die is fair, and what one die shows has no influence on the other (this is the <em>independence</em> of <tref t="3.2"></tref>), so all 36 ordered pairs have the same probability. A total of 9 is the event $\{(3,6), (6,3), (4,5), (5,4)\}$, with probability $4/36$. A total of 10 is $\{(4,6), (6,4), (5,5)\}$, with probability $3/36$. The unordered pair $\{5,5\}$ arises from one ordered outcome, while $\{4,6\}$ arises from two. So 9 is more likely than 10, and the unordered model was wrong: it gave the 21 unordered pairs equal weight when they do not have it.</p>
`
});
