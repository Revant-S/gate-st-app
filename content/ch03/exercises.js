/* Chapter 3 exercises: the end-of-lecture exercises of Jagannathan's EE5110 notes
   for the lectures this chapter uses, restated, with solutions written for this site. */
GST.addExercises({
  chapter: 3,
  summary: String.raw`Every end-of-lecture exercise from the Jagannathan lectures this chapter draws on, restated, each with a worked solution and a label saying whether it is inside the GATE ST syllabus.`,
  intro: String.raw`<p>These are the exercises printed at the end of Krishna Jagannathan's EE5110 lecture notes, for every lecture this chapter uses (Lectures 4–11, 14, 17–22 and 24–27; from Lecture 22 only the first exercise, the rest belonging to Chapter 5). They are grouped by lecture, in the order of the notes, and numbered as in the notes: Exercise L5.2 is Lecture 5, Exercise 2.</p>
<p>The statements are restated in this site's notation, and every solution was written for this site; the notes give no solutions. Where a statement in the notes contains a misprint, the exercise says what was corrected. Some exercises in the notes are credited there to other books or courses (Bertsekas and Tsitsiklis, Grimmett, Papoulis, MIT OpenCourseWare, Cambridge and Purdue problem sets). Those credits are repeated with each exercise, but the statements were taken from Jagannathan's notes; the original books and problem sets were not opened.</p>
<p>Each exercise carries one of two labels. <strong>In the GATE ST syllabus</strong> means the question could be asked in the exam as it stands, even if this one is longer than a GATE question. <strong>Not in the GATE ST syllabus</strong> means it needs the measure-theoretic material (σ-algebras, Lebesgue measure, the abstract integral) that the syllabus does not cover. Try each exercise before opening its solution.</p>`,
  sources: [
    { label: 'Krishna Jagannathan, EE5110 Probability Foundations for Electrical Engineers (IIT Madras, July–November 2015; NPTEL course 108106083), lecture notes, the Exercises sections of Lectures 4, 5, 6, 7, 8, 9, 10, 11 (Types of random variables), 14, 17, 18, 19, 20, 21, 22 (Exercise 1), 24, 25, 26 and 27',
      url: 'https://www.ee.iitm.ac.in/~krishnaj/ee5110notes.htm',
      note: 'No licence stated; every statement restated in our own words and credited. Solutions written for this site. Numerical answers checked in verification/checks_ch03.py.' }
  ],
  body: String.raw`
<h2 id="jx-l4">Lecture 4 · Probability spaces</h2>

<exercise id="jx-4-1" n="L4.1" scope="beyond" origin="Jagannathan, EE5110 Lecture 4, Exercise 1" title="finite and countable operations">
<p>(a) Let $\F_0$ be an algebra on $\Omega$ and $A_1, \dots, A_n \in \F_0$. Show that $\bigcup_{i=1}^n A_i$ and $\bigcap_{i=1}^n A_i$ are in $\F_0$.</p>
<p>(b) Let $\F$ be a σ-algebra and $A_1, A_2, \dots \in \F$. Show that $\bigcap_{i=1}^\infty A_i \in \F$.</p>
<solution>
<p>(a) An algebra contains $\Omega$, is closed under complements and is closed under the union of two sets. Closure under unions of $n$ sets follows by induction: $A_1 \cup \dots \cup A_n = (A_1 \cup \dots \cup A_{n-1}) \cup A_n$. For intersections use De Morgan's law,
$$\bigcap_{i=1}^n A_i = \Big(\bigcup_{i=1}^n A_i^c\Big)^c .$$
Each $A_i^c$ is in $\F_0$, so is their union, and so is its complement.</p>
<p>(b) The same identity with countably many sets: $\bigcap_i A_i = \big(\bigcup_i A_i^c\big)^c$. The complements are in $\F$, a σ-algebra is closed under countable unions, and then under one more complement.</p>
</solution>
</exercise>

<exercise id="jx-4-2" n="L4.2" scope="beyond" origin="Jagannathan, EE5110 Lecture 4, Exercise 2" title="properties and construction of σ-algebras">
<p>(a) Show that every σ-algebra is an algebra.</p>
<p>(b) If $A, B \in \F$, a σ-algebra, show that $A \setminus B$ and the symmetric difference $A \,\triangle\, B$ are in $\F$.</p>
<p>(c) A die is thrown, and a statistician only cares whether the outcome is odd or even. Write down a sample space and a σ-algebra for this experiment.</p>
<p>(d) Let $A_1, \dots, A_n$ be subsets of $\Omega$. Describe the smallest σ-algebra containing all of them. Give an upper bound for the number of sets in it, and say when the bound is reached. List the sets for $n = 2$.</p>
<solution>
<p>(a) A σ-algebra contains $\Omega$ and is closed under complements. For two sets $A, B$, use the countable sequence $A, B, B, B, \dots$; its union $A \cup B$ is in $\F$. So $\F$ is closed under finite unions and is an algebra.</p>
<p>(b) $A \setminus B = A \cap B^c$, an intersection of two members (Exercise L4.1). Then $A \,\triangle\, B = (A \setminus B) \cup (B \setminus A)$ is a union of two members.</p>
<p>(c) Take $\Omega = \{1, 2, 3, 4, 5, 6\}$ and $\F = \{\varnothing, \{1, 3, 5\}, \{2, 4, 6\}, \Omega\}$. It contains $\Omega$, the complement of each member is a member, and every union of members is a member. Coarser choices also work, for instance $\Omega = \{\text{odd}, \text{even}\}$ with all four of its subsets.</p>
<p>(d) For each choice of signs, form the <em>atom</em> $B_1 \cap B_2 \cap \dots \cap B_n$ where each $B_i$ is either $A_i$ or $A_i^c$. There are $2^n$ such intersections. Different atoms are disjoint (they disagree about at least one $A_i$), and together they cover $\Omega$ (every point lies in $A_i$ or in $A_i^c$ for each $i$). Some atoms may be empty.</p>
<p>The smallest σ-algebra containing $A_1, \dots, A_n$ is the collection of all unions of atoms. This collection contains each $A_i$ (the union of the atoms with $B_i = A_i$), it is closed under complements (the complement of a union of atoms is the union of the other atoms) and under unions. Any σ-algebra containing the $A_i$ contains every atom, hence every union of atoms; so this collection is the smallest. With at most $2^n$ non-empty atoms, there are at most $2^{2^n}$ sets. The bound is reached exactly when all $2^n$ atoms are non-empty.</p>
<p>For $n = 2$, the atoms are $A_1 \cap A_2$, $A_1 \cap A_2^c$, $A_1^c \cap A_2$, $A_1^c \cap A_2^c$. When all four are non-empty, the $2^4 = 16$ sets are:</p>
<ul>
<li>$\varnothing$ and $\Omega$;</li>
<li>the four atoms: $A_1 \cap A_2$, $A_1 \cap A_2^c$, $A_1^c \cap A_2$, $A_1^c \cap A_2^c$;</li>
<li>the six unions of two atoms: $A_1$, $A_2$, $A_1^c$, $A_2^c$, $A_1 \,\triangle\, A_2$ and $(A_1 \,\triangle\, A_2)^c$;</li>
<li>the four unions of three atoms, which are the complements of the atoms: $A_1^c \cup A_2^c$, $A_1^c \cup A_2$, $A_1 \cup A_2^c$, $A_1 \cup A_2$.</li>
</ul>
</solution>
</exercise>

<exercise id="jx-4-3" n="L4.3" scope="beyond" origin="Jagannathan, EE5110 Lecture 4, Exercise 3" title="unions and intersections of σ-algebras">
<p>Let $\F$ and $\mathcal{G}$ be σ-algebras on $\Omega$.</p>
<p>(a) Is $\F \cup \mathcal{G}$ (the sets lying in $\F$ or in $\mathcal{G}$) a σ-algebra?</p>
<p>(b) Show that $\F \cap \mathcal{G}$ (the sets lying in both) is a σ-algebra.</p>
<p>(c) Let $\{\F_i\}_{i \in I}$ be any family of σ-algebras on $\Omega$, with $I$ possibly uncountable. Show that $\bigcap_{i \in I} \F_i$ is a σ-algebra.</p>
<solution>
<p>(a) Not in general. Take $\Omega = \{1, 2, 3\}$, $\F = \{\varnothing, \{1\}, \{2, 3\}, \Omega\}$ and $\mathcal{G} = \{\varnothing, \{2\}, \{1, 3\}, \Omega\}$. Both are σ-algebras. The union of the collections contains $\{1\}$ and $\{2\}$ but not $\{1\} \cup \{2\} = \{1, 2\}$, so it is not closed under unions.</p>
<p>(c) This contains (b) as the case of two σ-algebras. Write $\mathcal{H} = \bigcap_i \F_i$.</p>
<ul>
<li>$\Omega$ is in every $\F_i$, so $\Omega \in \mathcal{H}$.</li>
<li>If $A \in \mathcal{H}$ then $A \in \F_i$ for every $i$, so $A^c \in \F_i$ for every $i$, so $A^c \in \mathcal{H}$.</li>
<li>If $A_1, A_2, \dots \in \mathcal{H}$, then for each $i$ all the $A_k$ are in $\F_i$, so $\bigcup_k A_k \in \F_i$. This holds for every $i$, so $\bigcup_k A_k \in \mathcal{H}$.</li>
</ul>
<p>Nothing in the argument counts the index set, so $I$ may be uncountable. This is what makes the σ-algebra generated by a collection well defined: it is the intersection of all σ-algebras containing that collection.</p>
</solution>
</exercise>

<exercise id="jx-4-4" n="L4.4" scope="beyond" origin="Jagannathan, EE5110 Lecture 4, Exercise 4" title="the trace σ-algebra">
<p>Let $\F$ be a σ-algebra on $\Omega$ and $B \in \F$. Show that $\mathcal{G} = \{A \cap B : A \in \F\}$ is a σ-algebra of subsets of $B$.</p>
<solution>
<p>Here $B$ plays the role of the whole space, so complements are taken inside $B$.</p>
<ul>
<li>$B = \Omega \cap B$ with $\Omega \in \F$, so $B \in \mathcal{G}$.</li>
<li>If $A \cap B \in \mathcal{G}$, its complement in $B$ is $B \setminus (A \cap B) = A^c \cap B$, and $A^c \in \F$. So it is in $\mathcal{G}$.</li>
<li>If $A_k \cap B \in \mathcal{G}$ for $k = 1, 2, \dots$, then $\bigcup_k (A_k \cap B) = \big(\bigcup_k A_k\big) \cap B$, and $\bigcup_k A_k \in \F$.</li>
</ul>
<p>Since $B \in \F$, the members of $\mathcal{G}$ are exactly the members of $\F$ that lie inside $B$. This σ-algebra is what conditioning on $B$ uses.</p>
</solution>
</exercise>

<exercise id="jx-4-5" n="L4.5" scope="beyond" origin="Jagannathan, EE5110 Lecture 4, Exercise 5" title="pulling a σ-algebra back through a function">
<p>Let $f : X \to Y$ be a function and $\F$ a σ-algebra on $Y$. Is $\mathcal{G} = \{f^{-1}(B) : B \in \F\}$ a σ-algebra on $X$? Here $f^{-1}(B) = \{x \in X : f(x) \in B\}$.</p>
<solution>
<p>Yes. Preimages commute with complements and unions:
$$f^{-1}(Y) = X, \qquad f^{-1}(B^c) = \big(f^{-1}(B)\big)^c, \qquad f^{-1}\Big(\bigcup_k B_k\Big) = \bigcup_k f^{-1}(B_k).$$
So $X \in \mathcal{G}$; the complement of $f^{-1}(B)$ is $f^{-1}(B^c)$ with $B^c \in \F$; and a countable union of preimages is the preimage of $\bigcup_k B_k \in \F$. Each identity is checked pointwise: for example, $x \in f^{-1}(B^c)$ means $f(x) \notin B$, which means $x \notin f^{-1}(B)$.</p>
<p>This is the σ-algebra generated by a random variable, $\sigma(X) = \{X^{-1}(B) : B \in \B(\R)\}$ (<tref t="3.3"></tref>).</p>
</solution>
</exercise>

<exercise id="jx-4-6" n="L4.6" scope="beyond" origin="Jagannathan, EE5110 Lecture 4, Exercise 6" title="finite, cofinite, countable and co-countable sets">
<p>Let $\Omega$ be any set.</p>
<p>(a) Is the collection $\F_1$ of all finite subsets of $\Omega$ an algebra?</p>
<p>(b) Let $\F_2$ consist of the finite subsets of $\Omega$ and the subsets whose complement is finite. Is $\F_2$ an algebra?</p>
<p>(c) Is $\F_2$ a σ-algebra?</p>
<p>(d) Let $\F_3$ consist of the countable subsets of $\Omega$ and the subsets whose complement is countable. Is $\F_3$ a σ-algebra?</p>
<solution>
<p>(a) Only when $\Omega$ is finite. An algebra must contain $\Omega$, and $\Omega \in \F_1$ only if $\Omega$ is finite. When $\Omega$ is finite, $\F_1$ is every subset of $\Omega$, which is an algebra.</p>
<p>(b) Yes, always. $\Omega$ has empty, hence finite, complement. The complement of a member is again a member, because the definition is symmetric in $A$ and $A^c$. For unions of two members: if both are finite, the union is finite; if one of them, say $A$, has finite complement, then $(A \cup B)^c \subseteq A^c$ is finite.</p>
<p>(c) It is a σ-algebra if and only if $\Omega$ is finite. If $\Omega$ is finite, $\F_2$ is every subset. If $\Omega$ is infinite, pick distinct points $\omega_1, \omega_2, \dots$ and split them into $E = \{\omega_2, \omega_4, \omega_6, \dots\}$ and the odd-numbered ones. Each $\{\omega_{2k}\}$ is in $\F_2$, but the countable union $E$ is infinite and its complement contains the infinitely many $\omega_{2k-1}$. So $E \notin \F_2$.</p>
<p>(d) Yes. $\Omega$ has empty complement. The definition is symmetric in $A$ and $A^c$. For a countable union $\bigcup_k A_k$: if every $A_k$ is countable, so is the union, since a countable union of countable sets is countable (<tref t="1.1"></tref>); if some $A_j$ has countable complement, then $(\bigcup_k A_k)^c \subseteq A_j^c$ is countable.</p>
</solution>
</exercise>

<h2 id="jx-l5">Lecture 5 · Properties of probability measures</h2>

<exercise id="jx-5-1" n="L5.1" scope="syllabus" origin="Jagannathan, EE5110 Lecture 5, Exercise 1" title="disjoint pieces and continuity">
<p>Let $A_1, A_2, \dots$ be events. Put $B_1 = A_1$ and $B_n = A_n \setminus \bigcup_{i \lt n} A_i$ for $n \ge 2$.</p>
<p>(a) Show that the $B_n$ are pairwise disjoint and that $\bigcup_n B_n = \bigcup_n A_n$.</p>
<p>(b) Prove continuity of probability: if $A_1 \subseteq A_2 \subseteq \cdots$ then $P(\bigcup_n A_n) = \lim_n P(A_n)$, and if $A_1 \supseteq A_2 \supseteq \cdots$ then $P(\bigcap_n A_n) = \lim_n P(A_n)$.</p>
<solution>
<p>(a) $B_n$ is the part of $A_n$ not already covered by earlier sets. If $m < n$, then $B_m \subseteq A_m$ while $B_n$ excludes $A_m$, so $B_m \cap B_n = \varnothing$. Each $B_n \subseteq A_n$, so $\bigcup B_n \subseteq \bigcup A_n$. Conversely, if $\omega \in \bigcup A_n$, let $n$ be the first index with $\omega \in A_n$; then $\omega \in B_n$.</p>
<p>(b) Increasing case. Here $\bigcup_{i \lt n} A_i = A_{n-1}$, so $B_n = A_n \setminus A_{n-1}$ and $A_n = B_1 \cup \dots \cup B_n$, a disjoint union. By countable additivity and part (a),
$$P\Big(\bigcup_n A_n\Big) = P\Big(\bigcup_n B_n\Big) = \sum_{k=1}^\infty P(B_k) = \lim_{n\to\infty} \sum_{k=1}^n P(B_k) = \lim_{n\to\infty} P(A_n).$$
Decreasing case. The complements $A_n^c$ increase, so by the first case and De Morgan,
$$P\Big(\bigcap_n A_n\Big) = 1 - P\Big(\bigcup_n A_n^c\Big) = 1 - \lim_n P(A_n^c) = \lim_n P(A_n).$$
This is the continuity theorem of <tref t="3.1"></tref>.</p>
</solution>
</exercise>

<exercise id="jx-5-2" n="L5.2" scope="syllabus" origin="Jagannathan, EE5110 Lecture 5, Exercise 2" title="all four aces" check="46/833">
<p>A standard deck of 52 cards is shuffled and dealt so that each of two people gets 26 cards. What is the probability that the first person gets all four aces?</p>
<solution>
<p>The first person's hand is a uniformly random set of 26 cards from 52, so there are $\binom{52}{26}$ equally likely hands. A hand with all four aces is the four aces plus 22 of the other 48 cards: $\binom{48}{22}$ hands. So
$$P = \frac{\binom{48}{22}}{\binom{52}{26}} = \frac{26 \cdot 25 \cdot 24 \cdot 23}{52 \cdot 51 \cdot 50 \cdot 49} = \frac{46}{833} \approx 0.0552.$$
The middle form comes from placing the four aces one at a time: the first ace lands in the first hand with probability $26/52$, the second with probability $25/51$, and so on.</p>
</solution>
</exercise>

<exercise id="jx-5-3" n="L5.3" scope="syllabus" origin="Jagannathan, EE5110 Lecture 5, Exercise 3" title="two likely events">
<p>Events $A$ and $B$ have $P(A) > 1 - \delta$ and $P(B) > 1 - \delta$ for some small $\delta > 0$. Show that $P(A \cap B)$ is close to 1; specifically, $P(A \cap B) > 1 - 2\delta$.</p>
<solution>
<p>By De Morgan and the union bound,
$$P(A \cap B) = 1 - P(A^c \cup B^c) \ge 1 - P(A^c) - P(B^c) > 1 - \delta - \delta.$$
The same argument with $n$ events gives $P(A_1 \cap \dots \cap A_n) \ge 1 - n\delta$.</p>
</solution>
</exercise>

<exercise id="jx-5-4" n="L5.4" scope="syllabus" origin="Jagannathan, EE5110 Lecture 5, Exercise 4; the notes credit it to Grimmett" title="a sharper union bound">
<p>Show that for events $A_1, \dots, A_n$,
$$P\Big(\bigcup_{r=1}^n A_r\Big) \le \min_{1 \le k \le n} \Big(\sum_{r=1}^n P(A_r) - \sum_{r \ne k} P(A_r \cap A_k)\Big).$$</p>
<solution>
<p>Fix $k$. Every point of the union lies either in $A_k$ or, outside $A_k$, in some $A_r$ with $r \ne k$:
$$\bigcup_{r=1}^n A_r = A_k \cup \bigcup_{r \ne k} (A_r \setminus A_k).$$
By the union bound, and since $P(A_r \setminus A_k) = P(A_r) - P(A_r \cap A_k)$,
$$\begin{aligned} P\Big(\bigcup_r A_r\Big) &\le P(A_k) + \sum_{r \ne k} \big[P(A_r) - P(A_r \cap A_k)\big] \\ &= \sum_{r} P(A_r) - \sum_{r \ne k} P(A_r \cap A_k). \end{aligned}$$
This holds for every $k$, so it holds for the smallest of the $n$ right-hand sides, which is the minimum in the statement.</p>
</solution>
</exercise>

<exercise id="jx-5-5" n="L5.5" scope="syllabus" origin="Jagannathan, EE5110 Lecture 5, Exercise 5" title="lengths of limits of intervals">
<p>On $\Omega = [0, 1]$, let $P$ give every interval with end points $a \le b$, open, closed or half-open, the probability $b - a$, its length. Let $A_n = [\frac{1}{n+1}, 1]$ and $B_n = [0, \frac{1}{n+1}]$ for $n \ge 1$.</p>
<p>(a) Why is $P$ a probability measure and not just a measure?</p>
<p>(b) Find $P(\bigcup_n A_n)$, $P(\bigcap_n A_n)$, $P(\bigcup_n B_n)$ and $P(\bigcap_n B_n)$.</p>
<p>(c) Find $P\big(\bigcap_n (B_n^c \cup A_n^c)\big)$.</p>
<p>(d) Let $C_m = [0, \frac1m]$ for a real number $m \ge 1$. Find $m$, in terms of $n$, such that $P(C_m) = P(A_n)$.</p>
<p>(e) With $C_n = [0, \frac1n]$, find $P\big(\bigcap_n (C_n \cap A_n)\big)$ and $P\big(\bigcup_n (C_n \cap A_n)\big)$.</p>
<solution>
<p>(a) It gives the whole space its length, $P([0, 1]) = 1$. A measure only needs countable additivity and $P(\varnothing) = 0$; total mass 1 is what makes it a probability measure.</p>
<p>(b) The $A_n$ increase ($A_1 = [\frac12, 1] \subseteq A_2 = [\frac13, 1] \subseteq \cdots$) and their union is $(0, 1]$: every $x > 0$ is eventually at least $\frac{1}{n+1}$, and $0$ never is. So $P(\bigcup A_n) = 1$, which agrees with continuity from below, $\lim_n (1 - \frac{1}{n+1}) = 1$. The intersection of an increasing sequence is its first set, $[\frac12, 1]$, with probability $\frac12$.</p>
<p>The $B_n$ decrease. Their union is the first set, $[0, \frac12]$, with probability $\frac12$. Their intersection is $\{0\}$, since $0$ is the only point below every $\frac1{n+1}$. So $P(\bigcap B_n) = 0 = \lim_n \frac{1}{n+1}$, as continuity from above predicts.</p>
<p>(c) By De Morgan, $B_n^c \cup A_n^c = (A_n \cap B_n)^c$, and $A_n \cap B_n = \{\frac{1}{n+1}\}$, a single point. So
$$\bigcap_n (B_n^c \cup A_n^c) = \Big(\bigcup_n \{\tfrac{1}{n+1}\}\Big)^c.$$
The union is countable and each point has length 0, so by countable additivity it has probability 0. The answer is $1 - 0 = 1$.</p>
<p>(d) $P(C_m) = \frac1m$ and $P(A_n) = 1 - \frac{1}{n+1} = \frac{n}{n+1}$. Setting them equal gives $m = \frac{n+1}{n} = 1 + \frac1n$.</p>
<p>(e) $C_n \cap A_n = [\frac{1}{n+1}, \frac1n]$. These intervals run down towards 0, each touching the next at one end point: $[\frac12, 1]$, $[\frac13, \frac12]$, $[\frac14, \frac13]$, and so on. The first two share only $\frac12$, and the third misses $\frac12$, so the intersection is empty and has probability 0. Their union is $(0, 1]$, with probability 1.</p>
</solution>
</exercise>

<exercise id="jx-5-6" n="L5.6" scope="syllabus" origin="Jagannathan, EE5110 Lecture 5, Exercise 6; the notes credit it to Grimmett" title="each point covered once or twice">
<p>Events $A_1, \dots, A_N$ are such that every outcome lies in at least one and at most two of them. Each has $P(A_n) = p$ and each pair has $P(A_m \cap A_n) = q$ for $m \ne n$. Show that $p \ge \frac1N$ and $q \le \frac2N$.</p>
<solution>
<p>Let $S = \sum_{n=1}^N \1_{A_n}$, the number of events that occur. By assumption $1 \le S \le 2$ always. Count the occurring events and the occurring pairs:
$$E(S) = \sum_n P(A_n) = Np, \qquad E\binom{S}{2} = \sum_{m \lt n} P(A_m \cap A_n) = \binom{N}{2} q.$$
Since $S \ge 1$, $Np = E(S) \ge 1$, so $p \ge 1/N$. Since $S \in \{1, 2\}$, $\binom{S}{2} = S - 1$, so $\binom N2 q = E(S) - 1 = Np - 1 \le 2 - 1 = 1$. Hence $q \le \frac{2}{N(N-1)} \le \frac2N$ for $N \ge 2$.</p>
</solution>
</exercise>

<h2 id="jx-l6">Lecture 6 · Discrete probability spaces</h2>

<exercise id="jx-6-1" n="L6.1" scope="syllabus" origin="Jagannathan, EE5110 Lecture 6, Exercise 1" title="white on the k-th draw">
<p>An urn holds $a$ white and $b$ black balls. Balls are drawn at random without replacement. Find the probability that the $k$-th draw is white, for $1 \le k \le a + b$.</p>
<solution>
<p>Imagine drawing all $a + b$ balls. Every ordering of the balls is equally likely, so by symmetry each ball is equally likely to be in position $k$. Of the $a + b$ balls, $a$ are white, so
$$P(k\text{-th draw is white}) = \frac{a}{a+b},$$
the same as for the first draw. Not knowing the earlier draws, you have no reason to favour one ball over another.</p>
</solution>
</exercise>

<exercise id="jx-6-2" n="L6.2" scope="syllabus" origin="Jagannathan, EE5110 Lecture 6, Exercise 2" title="both white with probability one third" check="10">
<p>An urn holds white and black balls. Two are drawn without replacement, and the probability that both are white is $\tfrac13$.</p>
<p>(a) What is the smallest possible number of balls in the urn? (b) What is the smallest possible number if the number of black balls is even?</p>
<solution>
<p>With $w$ white balls among $n$,
$$P(\text{both white}) = \frac{w}{n} \cdot \frac{w-1}{n-1} = \frac13 \iff 3w(w-1) = n(n-1).$$
(a) Try small $n$. $n = 2$: $n(n-1) = 2$, not a multiple of 3. $n = 3$: $n(n-1) = 6 = 3 \cdot 2$, so $w(w-1) = 2$ and $w = 2$. So the smallest urn has <strong>3 balls</strong>, 2 white and 1 black; indeed $\frac23 \cdot \frac12 = \frac13$.</p>
<p>(b) Here 1 black ball is odd, so continue. We need $n(n-1)/3$ to be a product $w(w-1)$ of consecutive integers:</p>
<ul>
<li>$n = 4$: $12/3 = 4$, no. $n = 5$: $20$ is not a multiple of 3. $n = 6$: $30/3 = 10$, no. $n = 7$: $42/3 = 14$, no. $n = 8$: $56$ is not a multiple of 3.</li>
<li>$n = 9$: $72/3 = 24$, no ($4 \cdot 5 = 20$, $5 \cdot 6 = 30$).</li>
<li>$n = 10$: $90/3 = 30 = 6 \cdot 5$, so $w = 6$ and there are $4$ black balls, which is even.</li>
</ul>
<p>So the answer to (b) is <strong>10 balls</strong>, 6 white and 4 black: $\frac{6}{10} \cdot \frac59 = \frac13$.</p>
</solution>
</exercise>

<exercise id="jx-6-3" n="L6.3" scope="syllabus" origin="Jagannathan, EE5110 Lecture 6, Exercise 3" title="normalising constants on the positive integers" check="1/(exp(2)-1)">
<p>Let $\Omega = \N = \{1, 2, 3, \dots\}$. For each $f$ below, find the constant $C$ that makes $P(\{x\}) = f(x)$ a probability measure.</p>
<p>(a) $f(x) = C 2^{-x}$. (b) $f(x) = C\,2^{-x}/x$. (c) $f(x) = C x^{-2}$. (d) $f(x) = C\,2^x / x!$.</p>
<solution>
<p>Each time $C$ is the reciprocal of the sum of the rest, and all the terms are positive.</p>
<p>(a) $\sum_{x\ge1} 2^{-x} = \frac{1/2}{1 - 1/2} = 1$, so $C = 1$.</p>
<p>(b) From the series $-\ln(1 - t) = \sum_{x \ge 1} t^x / x$ for $|t| < 1$, at $t = \frac12$: $\sum_{x\ge1} \frac{2^{-x}}{x} = \ln 2$. So $C = 1/\ln 2$.</p>
<p>(c) $\sum_{x \ge 1} x^{-2} = \pi^2/6$ (the Basel sum), so $C = 6/\pi^2$.</p>
<p>(d) $\sum_{x \ge 0} 2^x/x! = e^2$, and the sum starts at $x = 1$ here, so it misses the $x = 0$ term, which is 1: $\sum_{x\ge1} 2^x/x! = e^2 - 1$. So $C = \frac{1}{e^2 - 1} \approx 0.1565$.</p>
<p>The convention $\N = \{1, 2, \dots\}$ matters: in (b) the term at $x = 0$ would be infinite.</p>
</solution>
</exercise>

<exercise id="jx-6-4" n="L6.4" scope="syllabus" origin="Jagannathan, EE5110 Lecture 6, Exercise 4" title="odd and prime counts under the Poisson measure">
<p>On $\Omega = \{0, 1, 2, \dots\}$, the Poisson measure with parameter $\lambda > 0$ gives $P(\{k\}) = e^{-\lambda}\lambda^k / k!$. What probability does it give the set of odd numbers? The set of primes?</p>
<solution>
<p>Odd numbers. Add and subtract the two series
$$e^{\lambda} = \sum_{k\ge0} \frac{\lambda^k}{k!}, \qquad e^{-\lambda} = \sum_{k \ge 0} \frac{(-\lambda)^k}{k!}.$$
In the difference, even terms cancel and odd terms double: $\sum_{k \text{ odd}} \frac{\lambda^k}{k!} = \frac{e^\lambda - e^{-\lambda}}{2} = \sinh \lambda$. So
$$P(\text{odd}) = e^{-\lambda} \sinh\lambda = \frac{1 - e^{-2\lambda}}{2}.$$
It is always below $\frac12$ and tends to $\frac12$ as $\lambda \to \infty$.</p>
<p>Primes. The answer is the series
$$P(\text{prime}) = e^{-\lambda} \sum_{p \text{ prime}} \frac{\lambda^p}{p!} = e^{-\lambda}\Big(\frac{\lambda^2}{2!} + \frac{\lambda^3}{3!} + \frac{\lambda^5}{5!} + \frac{\lambda^7}{7!} + \cdots\Big),$$
which converges because it is dominated by the full Poisson series. No closed form is known, but for a given $\lambda$ it can be computed to any accuracy by summing enough terms, well past $p = \lambda$.</p>
</solution>
</exercise>
<h2 id="jx-l7">Lecture 7 · Borel sets and Lebesgue measure</h2>

<exercise id="jx-7-1" n="L7.1" scope="beyond" origin="Jagannathan, EE5110 Lecture 7, Exercise 1" title="adding one set to a σ-algebra">
<p>Let $\F$ be a σ-algebra on $\Omega$ and let $H \subseteq \Omega$ be a set not in $\F$. Let $\mathcal{G}$ be the collection of all sets $(H \cap A) \cup (H^c \cap B)$ with $A, B \in \F$.</p>
<p>(a) Show that $H \cap A \in \mathcal{G}$ for every $A \in \F$. (b) Show that $\mathcal{G}$ is a σ-algebra.</p>
<solution>
<p>Read a member of $\mathcal{G}$ as a rule with two cases: a point inside $H$ belongs to it when it is in $A$, and a point outside $H$ belongs to it when it is in $B$.</p>
<p>(a) Take $B = \varnothing$: $(H \cap A) \cup (H^c \cap \varnothing) = H \cap A$.</p>
<p>(b) With $A = B = \Omega$ we get $H \cup H^c = \Omega$, so $\Omega \in \mathcal{G}$. For complements, follow the rule: a point of $H$ is outside the set exactly when it is outside $A$, and a point of $H^c$ exactly when it is outside $B$. So
$$\big((H \cap A) \cup (H^c \cap B)\big)^c = (H \cap A^c) \cup (H^c \cap B^c),$$
which is in $\mathcal{G}$ because $A^c, B^c \in \F$. For countable unions, the two cases separate:
$$\bigcup_k \big((H \cap A_k) \cup (H^c \cap B_k)\big) = \Big(H \cap \bigcup_k A_k\Big) \cup \Big(H^c \cap \bigcup_k B_k\Big).$$</p>
<p>Taking $A = B$ shows $\F \subseteq \mathcal{G}$, and taking $A = \Omega$, $B = \varnothing$ shows $H \in \mathcal{G}$. Any σ-algebra containing $\F$ and $H$ contains every set of the form above, so $\mathcal{G}$ is exactly $\sigma(\F \cup \{H\})$, the σ-algebra generated by $\F$ together with $H$.</p>
</solution>
</exercise>

<exercise id="jx-7-2" n="L7.2" scope="beyond" origin="Jagannathan, EE5110 Lecture 7, Exercise 2" title="when a collection generates itself">
<p>Let $\mathcal{C}$ be a collection of subsets of $\Omega$. Show that $\mathcal{C} = \sigma(\mathcal{C})$ if and only if $\mathcal{C}$ is a σ-algebra.</p>
<solution>
<p>Recall that $\sigma(\mathcal{C})$ is the intersection of all σ-algebras containing $\mathcal{C}$: it is a σ-algebra (Exercise L4.3), it contains $\mathcal{C}$, and it is inside every σ-algebra that contains $\mathcal{C}$.</p>
<p>If $\mathcal{C} = \sigma(\mathcal{C})$, then $\mathcal{C}$ is a σ-algebra because $\sigma(\mathcal{C})$ is. Conversely, if $\mathcal{C}$ is a σ-algebra, it is one of the σ-algebras containing $\mathcal{C}$, so $\sigma(\mathcal{C}) \subseteq \mathcal{C}$. Always $\mathcal{C} \subseteq \sigma(\mathcal{C})$, so the two are equal.</p>
</solution>
</exercise>

<exercise id="jx-7-3" n="L7.3" scope="beyond" origin="Jagannathan, EE5110 Lecture 7, Exercise 3" title="generated σ-algebras are monotone">
<p>If $\mathcal{C} \subseteq \mathcal{D}$ are collections of subsets of $\Omega$, prove that $\sigma(\mathcal{C}) \subseteq \sigma(\mathcal{D})$.</p>
<solution>
<p>$\sigma(\mathcal{D})$ is a σ-algebra, and it contains $\mathcal{D}$, which contains $\mathcal{C}$. So it is one of the σ-algebras containing $\mathcal{C}$, and the smallest of those, $\sigma(\mathcal{C})$, lies inside it.</p>
</solution>
</exercise>

<exercise id="jx-7-4" n="L7.4" scope="beyond" origin="Jagannathan, EE5110 Lecture 7, Exercise 4" title="four Borel sets">
<p>Prove that the following subsets of $(0, 1]$ are Borel sets: (a) any countable set; (b) the irrational numbers in $(0, 1]$; (c) the Cantor set, built by repeatedly removing open middle thirds; (d) the numbers in $(0, 1]$ whose decimal expansion has no digit 7.</p>
<solution>
<p>The Borel sets of $(0, 1]$ contain every interval $(a, b]$ and are closed under complements and countable unions and intersections. Everything below is built from intervals by those operations.</p>
<p>(a) A single point is a countable intersection of intervals, $\{x\} = \bigcap_{n} (x - \frac1n, x] \cap (0, 1]$, so it is Borel. A countable set is a countable union of points.</p>
<p>(b) The rationals in $(0, 1]$ are countable, hence Borel by (a), and the irrationals are their complement.</p>
<p>(c) Let $K_0 = [0, 1]$ and let $K_{n}$ be what remains after removing the open middle third of each of the $2^{n-1}$ closed intervals of $K_{n-1}$. Each $K_n$ is a finite union of closed intervals, and a closed interval is Borel: $[a, b] = \bigcap_n (a - \frac1n, b]$. The Cantor set is $K = \bigcap_n K_n$, a countable intersection of Borel sets. (Intersect with $(0, 1]$ to drop the point 0; that removes one point and changes nothing.)</p>
<p>(d) Let $E_n$ be the set of numbers whose $n$-th decimal digit is 7. Fixing the first $n$ digits fixes an interval of length $10^{-n}$, so $E_n$ is a union of $10^{n-1}$ intervals (one for each choice of the first $n - 1$ digits) and is Borel. The required set is $\bigcap_n E_n^c$.</p>
<p>One detail: numbers such as $0.17 = 0.16999\ldots$ have two expansions, and the two may disagree about containing a 7. Whichever convention is chosen, the two candidate sets differ only within the countable set of terminating decimals, and by (a) that does not affect whether the set is Borel. As a bonus, continuity from above gives the set probability $\lim_n (9/10)^n = 0$ under the uniform measure.</p>
</solution>
</exercise>

<exercise id="jx-7-5" n="L7.5" scope="beyond" origin="Jagannathan, EE5110 Lecture 7, Exercise 5" title="closed intervals generate the Borel sets">
<p>Let $\mathcal{C}_c$ be the collection of all closed intervals contained in $(0, 1]$. Show that $\sigma(\mathcal{C}_c)$ is the Borel σ-algebra $\B$ of $(0, 1]$, which was generated by open intervals.</p>
<solution>
<p>The method: to show $\sigma(\mathcal{C}) \subseteq \sigma(\mathcal{D})$, it is enough to show that every set of $\mathcal{C}$ lies in $\sigma(\mathcal{D})$ (then use Exercise L7.3 and Exercise L7.2).</p>
<p>Closed intervals are Borel. For $0 < a \le b \le 1$, $[a, b] = \bigcap_{n} (a - \frac1n, b + \frac1n) \cap (0, 1]$, a countable intersection of open intervals when $b < 1$. When $b = 1$, use $\{1\} = (0, 1] \setminus (0, 1)$ and $[a, 1] = \bigcap_n (a - \frac1n, 1) \cup \{1\}$, where $n$ is large enough that $a - \frac1n \ge 0$. So $\sigma(\mathcal{C}_c) \subseteq \B$.</p>
<p>Open intervals are in $\sigma(\mathcal{C}_c)$. For $0 \le a < b \le 1$, $(a, b) = \bigcup_{n} [a + \frac1n, b - \frac1n]$, where the union runs over $n$ large enough that $a + \frac1n \le b - \frac1n$. If intervals $(a, 1]$ are also counted as open in $(0, 1]$, note that $(a, 1] = \bigcup_n [a + \frac1n, 1]$. So $\B \subseteq \sigma(\mathcal{C}_c)$.</p>
</solution>
</exercise>

<exercise id="jx-7-6" n="L7.6" scope="beyond" origin="Jagannathan, EE5110 Lecture 7, Exercise 6" title="the countable–co-countable measure">
<p>Let $\Omega = [0, 1]$ and let $\F_3$ be the σ-algebra of sets that are countable or have countable complement (Exercise L4.6(d)). Put $P(A) = 0$ if $A$ is countable and $P(A) = 1$ if $A^c$ is countable. Is $(\Omega, \F_3, P)$ a probability space?</p>
<solution>
<p>Yes. First, $P$ is well defined: no set is both countable and co-countable, because then $[0, 1] = A \cup A^c$ would be countable. Next, $P(\Omega) = 1$ since $\Omega^c = \varnothing$.</p>
<p>Countable additivity. Let $A_1, A_2, \dots$ be disjoint sets in $\F_3$.</p>
<ul>
<li>If all of them are countable, so is their union, and both sides of $P(\bigcup A_k) = \sum P(A_k)$ are 0.</li>
<li>Otherwise some $A_j$ has countable complement. Then every other $A_k$ is inside $A_j^c$, so it is countable and has probability 0. The union contains $A_j$, so its complement is countable and its probability is 1. Both sides equal $1 + 0 + 0 + \cdots = 1$.</li>
</ul>
<p>Two co-countable sets cannot be disjoint, since their complements together would cover $[0, 1]$; that is why the second case has exactly one such $A_j$. The space is legitimate but crude: it cannot give a probability to any interval whose length is strictly between 0 and 1. Such an interval and its complement are both uncountable, so the interval is not in $\F_3$ at all.</p>
</solution>
</exercise>

<exercise id="jx-7-7" n="L7.7" scope="beyond" origin="Jagannathan, EE5110 Lecture 7, Exercise 7" title="the Cantor set has length zero" check="0">
<p>Show that the Cantor set has Lebesgue measure 0, even though it can be put in one-to-one correspondence with $[0, 1]$.</p>
<solution>
<p>With $K_n$ as in Exercise L7.4(c), $K_n$ consists of $2^n$ disjoint closed intervals, each of length $3^{-n}$. So $\lambda(K_n) = (2/3)^n$. The $K_n$ decrease to the Cantor set $K$, so by continuity from above
$$\lambda(K) = \lim_{n \to \infty} \Big(\frac23\Big)^n = 0.$$
Equivalently, the removed middle thirds have total length $\frac13 + \frac29 + \frac4{27} + \cdots = \frac{1/3}{1 - 2/3} = 1$. The point of the exercise is that an uncountable set need not have positive length: $K$ is as numerous as $[0, 1]$, yet its length is 0. (A countable set always has length 0.)</p>
</solution>
</exercise>

<h2 id="jx-l8">Lecture 8 · The infinite coin toss</h2>

<exercise id="jx-8-1" n="L8.1–L8.2" scope="beyond" origin="Jagannathan, EE5110 Lecture 8, Exercises 1 and 2" title="events decided by finitely many tosses">
<p>Toss a fair coin forever: $\Omega = \{0, 1\}^\infty$, with 0 for heads and 1 for tails. Let $\F_n$ be the events that can be decided from the first $n$ tosses: $A \in \F_n$ when $A = \{\omega : (\omega_1, \dots, \omega_n) \in E\}$ for some $E \subseteq \{0, 1\}^n$. Let $\F_0 = \bigcup_n \F_n$ and $\F = \sigma(\F_0)$. The uniform measure gives $A \in \F_n$ the probability $|E| / 2^n$. (Exercise 1 of the notes is part (a) below.)</p>
<p>(a) Show that each $\F_n$ is a σ-algebra. (b) Describe $\F_0$ in words. (c) Show that $\F_0$ is an algebra.</p>
<p>(d) Let $A$ be the set of sequences with infinitely many tails. Is $A \in \F_0$? (e) Is $A^c$ countable?</p>
<p>(f) Let $B$ be the set of sequences in which every odd-numbered toss is heads. Show that $B$ is a countable intersection of sets in $\F_0$ but $B \notin \F_0$, so $\F_0$ is not a σ-algebra.</p>
<p>(g) Show that every single sequence $\{\omega\}$ is in $\F$ and has probability 0.</p>
<p>(h) Let $A_i$ be the event that toss $i$ is tails. Show that $A = \bigcap_{n=1}^\infty \bigcup_{i=n}^\infty A_i$, so $A \in \F$. What is $P(A)$?</p>
<p>(i) Let $T$ be the set of sequences whose fraction of tails tends to $\frac12$: $T = \{\omega : \lim_n \frac1n \sum_{i=1}^n \omega_i = \frac12\}$. Is $T \in \F_0$?</p>
<p>(j) Show that
$$T = \bigcap_{k=1}^\infty \bigcup_{m=1}^\infty \bigcap_{n=m}^\infty \Big\{\omega : \Big|\frac1n \sum_{i=1}^n \omega_i - \frac12\Big| < \frac1k\Big\},$$
that the set inside the unions and intersections is in $\F_0$, and hence that $T \in \F$.</p>
<solution>
<p>(a) Sets of $\F_n$ correspond to subsets $E$ of the finite set $\{0, 1\}^n$. $\Omega$ corresponds to $E = \{0, 1\}^n$; the complement of the set for $E$ is the set for $E^c$; and a union of sets corresponds to the union of the $E$'s. A countable union of subsets of a finite set is again a subset of it, so $\F_n$ is closed under countable unions.</p>
<p>(b) $\F_0$ is the collection of events whose occurrence can be settled after some finite number of tosses, the number depending on the event.</p>
<p>(c) $\Omega \in \F_1$. If $A \in \F_n$ then $A^c \in \F_n$. If $A \in \F_m$ and $B \in \F_n$, both are in $\F_{\max(m, n)}$ (since $\F_m \subseteq \F_{m+1} \subseteq \cdots$), and so is $A \cup B$.</p>
<p>(d) No. After any $n$ tosses, $A$ is still undecided: continuing with all heads puts $\omega$ outside $A$, and continuing with all tails puts it inside. So $A \notin \F_n$ for every $n$.</p>
<p>(e) Yes. $A^c$ is the set of sequences with finitely many tails, that is, sequences that are all heads after some toss $n$. For a fixed $n$ there are $2^n$ such sequences, one for each start. So $A^c$ is a countable union of finite sets, hence countable.</p>
<p>(f) $B = \bigcap_{k} \{\omega_{2k-1} = 0\}$, and each set in the intersection is in $\F_{2k-1}$. But $B \notin \F_n$ for any $n$: the all-heads sequence is in $B$, while the sequence that agrees with it for $n$ tosses and then shows tails at the next odd toss is not. A σ-algebra would contain this countable intersection, so $\F_0$ is not one.</p>
<p>(g) $\{\omega\} = \bigcap_n C_n$, where $C_n$ is the set of sequences agreeing with $\omega$ in the first $n$ tosses; $C_n \in \F_n$. So $\{\omega\} \in \F$, and $P(\{\omega\}) \le P(C_n) = 2^{-n}$ for every $n$, which forces $P(\{\omega\}) = 0$.</p>
<p>(h) $\omega$ has infinitely many tails if and only if, for every $n$, there is a tail at some toss $i \ge n$; that is the displayed formula. Each $A_i \in \F_i$, so the union and then the intersection are in $\F$. For the probability, $A^c$ is countable by (e) and each point has probability 0 by (g), so $P(A^c) = 0$ by countable additivity and $P(A) = 1$. This also follows from the second Borel–Cantelli lemma (Lecture 10).</p>
<p>(i) No. Changing finitely many tosses does not change the limit of the fraction, so no finite prefix decides $T$: any prefix can be continued by alternating heads and tails (giving a sequence in $T$) or by all tails (giving a sequence not in $T$).</p>
<p>(j) Unpack the limit: the fraction tends to $\frac12$ when for every $k$ there is an $m$ such that for all $n \ge m$ the fraction is within $\frac1k$ of $\frac12$. "For every" becomes an intersection, "there is" a union, giving the formula. The innermost set depends only on the first $n$ tosses, so it is in $\F_n \subseteq \F_0$. Countable intersections and unions of sets in $\F_0$ are in $\F$, so $T \in \F$. The strong law of large numbers (<tref t="6.4"></tref>) says $P(T) = 1$.</p>
</solution>
</exercise>

<h2 id="jx-l9">Lecture 9 · Conditional probability and independence</h2>

<exercise id="jx-9-1a" n="L9.1(a)" scope="beyond" origin="Jagannathan, EE5110 Lecture 9, Exercise 1(a)" title="independent σ-algebras from two events">
<p>Let $C, D \in \F$. Show that the σ-algebras $\F_1 = \{\varnothing, \Omega, C, C^c\}$ and $\F_2 = \{\varnothing, \Omega, D, D^c\}$ are independent (every set of $\F_1$ is independent of every set of $\F_2$) if and only if the events $C$ and $D$ are independent. (The notes print "$C, C \in \F$"; $C, D$ is meant.)</p>
<solution>
<p>If the σ-algebras are independent, then in particular $C$ and $D$ are.</p>
<p>Conversely, suppose $P(C \cap D) = P(C)P(D)$. Pairs involving $\varnothing$ or $\Omega$ are always independent: $P(\varnothing \cap G) = 0 = P(\varnothing)P(G)$ and $P(\Omega \cap G) = P(G) = P(\Omega)P(G)$. For $C$ and $D^c$,
$$P(C \cap D^c) = P(C) - P(C \cap D) = P(C) - P(C)P(D) = P(C)P(D^c).$$
The same step with the roles swapped gives $C^c$ and $D$, and applying it once more to $C^c$ and $D$ gives $C^c$ and $D^c$. That covers all sixteen pairs.</p>
</solution>
</exercise>

<exercise id="jx-9-1b" n="L9.1(b)" scope="syllabus" origin="Jagannathan, EE5110 Lecture 9, Exercise 1(b)" title="independence on a prime number of points">
<p>Let $\Omega = \{1, 2, \dots, p\}$ with $p$ prime, all subsets as events, and $P(A) = |A| / p$. Show that if $A$ and $B$ are independent, then at least one of them is $\varnothing$ or $\Omega$.</p>
<solution>
<p>Independence says $\frac{|A \cap B|}{p} = \frac{|A|}{p} \cdot \frac{|B|}{p}$, that is, $p\,|A \cap B| = |A|\,|B|$. So the prime $p$ divides the product $|A|\,|B|$, and therefore divides $|A|$ or $|B|$. Both sizes lie between 0 and $p$, so whichever one $p$ divides is 0 or $p$: that set is $\varnothing$ or $\Omega$. On such a space only the trivial events can be independent of anything.</p>
</solution>
</exercise>

<exercise id="jx-9-2" n="L9.2" scope="syllabus" origin="Jagannathan, EE5110 Lecture 9, Exercise 2" title="the number of blue cubes" check="9">
<p>A box holds 4 red balls, 6 red cubes, 6 blue balls and an unknown number of blue cubes. One object is picked at random, and its colour and its shape are independent. How many blue cubes are there?</p>
<solution>
<p>Let there be $x$ blue cubes, so $16 + x$ objects. Independence of "red" and "ball" means
$$P(\text{red ball}) = P(\text{red})\,P(\text{ball}): \qquad \frac{4}{16 + x} = \frac{10}{16 + x} \cdot \frac{10}{16 + x}.$$
So $4(16 + x) = 100$ and $x = 9$. Check: with 25 objects, $P(\text{red}) = \frac{10}{25} = \frac25$, $P(\text{ball}) = \frac{10}{25} = \frac25$ and $P(\text{red ball}) = \frac{4}{25}$. For two events, independence of one pair (red, ball) gives independence of the other three pairs too, as in Exercise L9.1(a).</p>
</solution>
</exercise>

<exercise id="jx-9-3" n="L9.3" scope="syllabus" origin="Jagannathan, EE5110 Lecture 9, Exercise 3" title="a truthful reporter" check="3/8">
<p>A man tells the truth 3 times out of 4. He throws a die and reports that it shows a six. What is the probability that it really is a six? (Assume, as is standard for this problem, that a lie turns a non-six into the report "six" and a six into "not six".)</p>
<solution>
<p>Bayes' theorem with the two cases "six" (probability $\frac16$) and "not six" ($\frac56$):
$$P(\text{six} \mid \text{reports six}) = \frac{\frac16 \cdot \frac34}{\frac16 \cdot \frac34 + \frac56 \cdot \frac14} = \frac{3/24}{3/24 + 5/24} = \frac38.$$
The assumption matters. If instead a lying man named one of the five wrong faces at random, a non-six would be reported as six with probability $\frac14 \cdot \frac15$, and the answer would be $\frac{3/24}{3/24 + 1/24} = \frac34$.</p>
</solution>
</exercise>

<exercise id="jx-9-4" n="L9.4" scope="syllabus" origin="Jagannathan, EE5110 Lecture 9, Exercise 4; the notes credit it to Bertsekas and Tsitsiklis, Problem 29" title="positive association is symmetric">
<p>Events $A$ and $B$ satisfy $P(A \mid B) > P(A)$. Show that $P(B \mid A) > P(B)$ and $P(A \mid B^c) < P(A)$.</p>
<solution>
<p>The hypothesis is $P(A \cap B) / P(B) > P(A)$, that is, $P(A \cap B) > P(A)P(B)$. In particular $P(A \cap B) > 0$, so $P(A) > 0$. Dividing by $P(A)$ gives $P(B \mid A) > P(B)$.</p>
<p>Also $P(B) < 1$: if $P(B) = 1$ then $P(A \cap B) = P(A) = P(A)P(B)$, contradicting the strict inequality. So $P(B^c) > 0$ and
$$P(A \cap B^c) = P(A) - P(A \cap B) < P(A) - P(A)P(B) = P(A)P(B^c).$$
Dividing by $P(B^c)$ gives $P(A \mid B^c) < P(A)$. If learning $B$ makes $A$ more likely, learning that $B$ failed makes $A$ less likely.</p>
</solution>
</exercise>

<exercise id="jx-9-5" n="L9.5" scope="syllabus" origin="Jagannathan, EE5110 Lecture 9, Exercise 5; the notes credit it to an MIT OpenCourseWare problem set" title="rewards for a tail followed by a head">
<p>A coin with $P(\text{heads}) = p$, $0 < p < 1$, is tossed $n$ times independently. For $k = 2, \dots, n$, a reward is paid at time $k + 1$ if toss $k - 1$ was a tail and toss $k$ a head. Let $A_k$ be the event that a reward is paid at time $k$. (a) Are $A_k$ and $A_{k+1}$ independent? (b) Are $A_k$ and $A_{k+2}$ independent?</p>
<solution>
<p>$A_k$ is the event that toss $k-2$ is a tail and toss $k-1$ a head, so $P(A_k) = (1-p)p$.</p>
<p>(a) No. $A_k$ needs toss $k - 1$ to be a head, and $A_{k+1}$ needs toss $k - 1$ to be a tail. They cannot both happen, so $P(A_k \cap A_{k+1}) = 0$, while $P(A_k)P(A_{k+1}) = p^2(1-p)^2 > 0$.</p>
<p>(b) Yes. $A_k$ depends on tosses $k - 2, k - 1$ and $A_{k+2}$ on tosses $k, k + 1$. These are different tosses, and events defined by disjoint groups of independent tosses are independent: $P(A_k \cap A_{k+2}) = p^2(1-p)^2 = P(A_k)P(A_{k+2})$.</p>
</solution>
</exercise>

<exercise id="jx-9-6" n="L9.6" scope="syllabus" origin="Jagannathan, EE5110 Lecture 9, Exercise 6; the notes credit it to a Cambridge problem set" title="which coin was it?">
<p>A drawer holds a fair coin and a coin with $P(\text{heads}) = p$. One is chosen at random, each with probability $\frac12$.</p>
<p>(a) The chosen coin is tossed $n$ times and shows $k$ heads and $n - k$ tails. What is the probability that it is the biased coin?</p>
<p>(b) Instead, the chosen coin is tossed until it has shown $k$ heads, which takes $n$ tosses in all. What is the probability that it is the biased coin?</p>
<solution>
<p>(a) By Bayes' theorem, with the binomial probabilities of the data under each coin,
$$P(\text{biased} \mid \text{data}) = \frac{\frac12 \binom nk p^k (1-p)^{n-k}}{\frac12 \binom nk p^k(1-p)^{n-k} + \frac12 \binom nk 2^{-n}} = \frac{p^k(1-p)^{n-k}}{p^k(1-p)^{n-k} + 2^{-n}}.$$</p>
<p>(b) Now the data are "the $k$-th head comes on toss $n$", which has the negative binomial probability $\binom{n-1}{k-1} p^k (1-p)^{n-k}$ under the biased coin and $\binom{n-1}{k-1} 2^{-n}$ under the fair one. The binomial coefficient cancels again, so the answer is the same as in (a).</p>
<p>The lesson: the posterior depends on the data only through how likely they are under each coin, and the two designs give likelihoods that differ only by a constant factor.</p>
</solution>
</exercise>

<exercise id="jx-9-7" n="L9.7" scope="syllabus" origin="Jagannathan, EE5110 Lecture 9, Exercise 7; the notes credit it to an MIT OpenCourseWare problem set" title="dog food samples" check="5/16">
<p>Fred calls door to door and leaves one can of dog food only when the door is answered and a dog lives there. A door is answered with probability $\frac34$, a household has a dog with probability $\frac23$, these are independent, and different calls are independent.</p>
<p>(a) Find the probability that his first sample goes on his third call.</p>
<p>(b) Given that he gave away exactly four samples in his first eight calls, find the probability that his fifth sample goes on his eleventh call.</p>
<p>(c) Find the probability that his second sample goes on his fifth call.</p>
<p>(d) Given that his second sample did not go on his second call, find the probability that it goes on his fifth call.</p>
<p>(e) Fred needs a new supply right after the call on which he gives away his last can. Starting with two cans, what is the probability that he completes at least five calls before he needs a new supply? </p>
<solution>
<p>Each call is a success (a sample left) with probability $\frac34 \cdot \frac23 = \frac12$, independently.</p>
<p>(a) Failure, failure, success: $(\frac12)^3 = \frac18$.</p>
<p>(b) Calls 9 to 11 are independent of the first eight. The fifth sample goes on call 11 exactly when calls 9 and 10 fail and call 11 succeeds: $\frac18$.</p>
<p>(c) One success in calls 1–4 and a success on call 5: $\binom41 (\frac12)^4 \cdot \frac12 = \frac18$.</p>
<p>(d) The second sample goes on call 2 only if calls 1 and 2 both succeed, with probability $\frac14$. The event in (c) lies inside the conditioning event, so the answer is $\frac{1/8}{3/4} = \frac16$.</p>
<p>(e) He completes at least five calls before needing more exactly when his second sample goes on call 5 or later, that is, when calls 1–4 contain at most one success:
$$\Big(\binom40 + \binom41\Big)\Big(\frac12\Big)^4 = \frac{5}{16}.$$</p>
</solution>
</exercise>

<exercise id="jx-9-8" n="L9.8" scope="syllabus" origin="Jagannathan, EE5110 Lecture 9, Exercise 8; the notes credit it to an MIT OpenCourseWare problem set" title="independence passes to increasing limits">
<p>Let $A_1 \subseteq A_2 \subseteq \cdots$ be events, each independent of an event $B$, and let $A = \bigcup_k A_k$. Show that $A$ and $B$ are independent.</p>
<solution>
<p>The events $A_k \cap B$ also increase, and their union is $A \cap B$. By continuity from below, applied twice,
$$P(A \cap B) = \lim_k P(A_k \cap B) = \lim_k P(A_k)P(B) = P(A)P(B).$$</p>
</solution>
</exercise>

<exercise id="jx-9-9" n="L9.9" scope="syllabus" origin="Jagannathan, EE5110 Lecture 9, Exercise 9; the notes credit it to a Cambridge problem set" title="pairwise but not mutually independent">
<p>Let $B_1, B_2, B_3, C$ be disjoint events with $P(B_i) = p$ and $P(C) = q$, where $3p + q \le 1$. Suppose $p = \sqrt q - q$. Prove that $B_1 \cup C$, $B_2 \cup C$, $B_3 \cup C$ are pairwise independent. Then prove or disprove: there are $p > 0$ and $q > 0$ making the three events mutually independent. (The notes print $B_1 \cup C$ three times; the three different events are meant.)</p>
<solution>
<p>Let $E_i = B_i \cup C$. By disjointness $P(E_i) = p + q = \sqrt q$. For $i \ne j$, $E_i \cap E_j = C$ because the $B$'s are disjoint from each other and from $C$. So
$$P(E_i \cap E_j) = q = (\sqrt q)^2 = P(E_i)P(E_j),$$
which is pairwise independence. Such $p, q$ exist: with $x = \sqrt q$, the condition $3p + q \le 1$ reads $3x - 2x^2 \le 1$, that is $(2x - 1)(x - 1) \ge 0$, which holds for $0 < q \le \frac14$; for example $q = \frac19$, $p = \frac29$.</p>
<p>Mutual independence is impossible for $p, q > 0$, with or without the relation $p = \sqrt q - q$. Mutual independence needs pairwise independence, $q = (p + q)^2$, and also $P(E_1 \cap E_2 \cap E_3) = P(C) = q = (p+q)^3$. Together these give $(p+q)^2 = (p+q)^3$, so $p + q$ is 0 or 1. $p + q = 0$ is ruled out by $q > 0$. $p + q = 1$ gives $q = 1$ and then $p = 0$. So no such $p, q > 0$ exist.</p>
</solution>
</exercise>
<h2 id="jx-l10">Lecture 10 · The Borel–Cantelli lemmas</h2>

<p>The Borel–Cantelli lemmas are in the GATE ST syllabus under Chapter 6. The first lemma is proved in <tref t="3.1"></tref>: if $\sum_n P(A_n) < \infty$, then with probability 1 only finitely many $A_n$ occur. The second lemma, proved in <tref t="3.2"></tref> and used below, says: if the $A_n$ are <em>independent</em> and $\sum_n P(A_n) = \infty$, then with probability 1 infinitely many of them occur.</p>

<exercise id="jx-10-1" n="L10.1" scope="syllabus" origin="Jagannathan, EE5110 Lecture 10, Exercise 1" title="the typing monkey">
<p>A monkey hits keys on a keyboard at random, forever. Show that a given passage of text (the notes use the Shakespeare monologue beginning "All the world's a stage") appears in full, with probability 1. Assume each keystroke is uniform over the $K$ keys and keystrokes are independent.</p>
<solution>
<p>Let the passage be $L$ characters long. Cut the keystrokes into consecutive blocks of length $L$, and let $E_j$ be the event that block $j$ spells the passage exactly. Each block has probability $p = K^{-L} > 0$ of doing so; $p$ is unimaginably small, but positive. Different blocks use different keystrokes, so the $E_j$ are independent, and $\sum_j P(E_j) = \sum_j p = \infty$. By the second Borel–Cantelli lemma, infinitely many $E_j$ occur with probability 1, so the passage appears, in fact infinitely often.</p>
<p>The blocks are only a device to get independent events: a passage straddling two blocks also counts, but ignoring those occurrences still leaves infinitely many.</p>
</solution>
</exercise>

<exercise id="jx-10-2" n="L10.2" scope="syllabus" origin="Jagannathan, EE5110 Lecture 10, Exercise 2; the notes credit it to an MIT OpenCourseWare problem set" title="a variant of the first lemma">
<p>Events $A_1, A_2, \dots$ satisfy $P(A_n) \to 0$ and $\sum_n P(A_n^c \cap A_{n+1}) < \infty$. Show that with probability 1 only finitely many $A_n$ occur. (Note that $\sum P(A_n)$ itself may diverge.)</p>
<solution>
<p>Let $D_n = A_n^c \cap A_{n+1}$, the event that the sequence "switches on" at step $n$. By the first Borel–Cantelli lemma, with probability 1 only finitely many $D_n$ occur. Fix such an outcome $\omega$, and let $N$ be later than its last switch-on. For $n \ge N$, $\omega \notin D_n$, which says: if $\omega$ is outside $A_n$, it is also outside $A_{n+1}$. So once $\omega$ is outside some $A_n$ with $n \ge N$, it stays outside every later one.</p>
<p>Hence, for this $\omega$, either it lies outside $A_n$ for all large $n$ (finitely many occur), or it lies in every $A_n$ with $n \ge N$. The second possibility has probability 0:
$$P\Big(\bigcup_N \bigcap_{n \ge N} A_n\Big) = \lim_{N} P\Big(\bigcap_{n \ge N} A_n\Big) \le \lim_N P(A_N) = 0,$$
using continuity from below for the increasing sets $\bigcap_{n \ge N} A_n$. So with probability 1 only finitely many $A_n$ occur. For example, $A_n = \{U \le 1/n\}$ with $U$ uniform has $\sum P(A_n) = \infty$ but $D_n = \varnothing$; this exercise covers it, while the first lemma alone does not.</p>
</solution>
</exercise>

<exercise id="jx-10-3" n="L10.3" scope="syllabus" origin="Jagannathan, EE5110 Lecture 10, Exercise 3" title="dates chosen at random">
<p>Starting on day 1, Alice picks one male member of a dating site uniformly at random each day and goes on a date with him. Her neighbour Bob is a member and dates Alice only on days she picks him. Each day 50 new men and 40 new women join. Picks on different days are independent.</p>
<p>(a) What is the probability that Alice and Bob have a date on day $n$? Will they eventually stop meeting?</p>
<p>(b) Now Bob also picks a woman uniformly at random each day, independently of Alice's pick, and they meet only when each picks the other. Will they eventually stop meeting?</p>
<p>(c) Back to (a), but the number of men grows by 1% a day. Will they eventually stop meeting?</p>
<solution>
<p>Let $m$ and $w$ be the numbers of men and women on the site when Alice starts, and assume the day's new members join before the day's picks.</p>
<p>(a) On day $n$ there are $m + 50n$ men, so $P(\text{date on day } n) = \frac{1}{m + 50n}$. The sum $\sum_n \frac{1}{m + 50n}$ diverges like the harmonic series, and the daily events are independent. By the second Borel–Cantelli lemma they meet on infinitely many days with probability 1: they never stop meeting.</p>
<p>(b) The two picks on a day are independent, so $P(\text{meet on day } n) = \frac{1}{(m + 50n)(w + 40n)} \le \frac{1}{2000\,n^2}$, which is summable. By the first lemma, with probability 1 they meet only finitely often: eventually they stop.</p>
<p>(c) On day $n$ there are about $m(1.01)^n$ men, so $P(\text{date on day } n) \approx \frac{1}{m}(1.01)^{-n}$, a convergent geometric series. They eventually stop meeting, with probability 1.</p>
<p>The dividing line is whether the daily probabilities shrink fast enough to have a finite sum: $1/n$ does not, $1/n^2$ and $(1.01)^{-n}$ do.</p>
</solution>
</exercise>

<exercise id="jx-10-4" n="L10.4" scope="syllabus" origin="Jagannathan, EE5110 Lecture 10, Exercise 4" title="returns of a biased random walk">
<p>Let $S_0 = 0$ and $S_n = X_1 + \dots + X_n$, where the steps $X_i$ are independent, $+1$ with probability $p$ and $-1$ with probability $q = 1 - p$.</p>
<p>(a) Show that $\{S_n = 0 \text{ infinitely often}\}$ is not a tail event of the sequence $(X_n)$: it is not determined by $X_{k+1}, X_{k+2}, \dots$ for every $k$.</p>
<p>(b) Show that $P(S_n = 0 \text{ infinitely often}) = 0$ when $p \ne \frac12$.</p>
<solution>
<p>(a) It is enough to find two step sequences that agree from step 2 on, one in the event and one not. Take $+1, -1, +1, -1, \dots$: its partial sums are $1, 0, 1, 0, \dots$, which return to 0 infinitely often. Change only the first step to $-1$: the partial sums become $-1, -2, -1, -2, \dots$, which never return to 0. So the event depends on $X_1$ and is not determined by $X_2, X_3, \dots$.</p>
<p>(b) The walk can be at 0 only at even times, and $S_{2n} = 0$ when exactly $n$ of the first $2n$ steps are $+1$:
$$P(S_{2n} = 0) = \binom{2n}{n} (pq)^n \le 4^n (pq)^n = (4pq)^n,$$
using $\binom{2n}{n} \le 2^{2n}$. When $p \ne \frac12$, $4pq = 1 - (p - q)^2 < 1$, so the sum over $n$ is a convergent geometric series. By the first Borel–Cantelli lemma, with probability 1 the walk is at 0 only finitely often. (For $p = \frac12$ the bound is useless and in fact the walk returns infinitely often.)</p>
</solution>
</exercise>

<h2 id="jx-l11">Lecture 11 · Types of random variables and the CDF</h2>

<exercise id="jx-11-1" n="L11.1" scope="beyond" origin="Jagannathan, EE5110 Lecture 11 (Random Variables: Types and CDF), Exercise 1" title="laws, π-systems and the indicator's CDF">
<p>(a) Let $X$ be a random variable on $(\Omega, \F, P)$. Prove that its law $P_X(B) = P(X \in B)$ is a probability measure on $(\R, \B(\R))$.</p>
<p>(b) Show that $\pi(\R) = \{(-\infty, x] : x \in \R\}$ is a π-system: it is closed under intersections of two sets.</p>
<p>(c) Prove that $\sigma(\pi(\R)) = \B(\R)$.</p>
<p>(d) Sketch the CDF of an indicator random variable $\1_A$ with $P(A) = p$.</p>
<p>(The notes ask to prove "Theorem 15.4" and "Lemma 15.6"; in the Lecture 11 notes these results are Theorem 11.4 and Lemma 11.6, stated here as (a) and (c).)</p>
<solution>
<p>(a) $P_X(B) = P(X^{-1}(B))$ makes sense because $X^{-1}(B) \in \F$ for Borel $B$. Then $P_X(\R) = P(\Omega) = 1$. If $B_1, B_2, \dots$ are disjoint Borel sets, their preimages are disjoint (no $\omega$ can map into two disjoint sets), and the preimage of the union is the union of the preimages, so
$$P_X\Big(\bigcup_k B_k\Big) = P\Big(\bigcup_k X^{-1}(B_k)\Big) = \sum_k P(X^{-1}(B_k)) = \sum_k P_X(B_k).$$</p>
<p>(b) $(-\infty, x] \cap (-\infty, y] = (-\infty, \min(x, y)]$, again in $\pi(\R)$.</p>
<p>(c) Each $(-\infty, x]$ is closed, hence Borel, so $\sigma(\pi(\R)) \subseteq \B(\R)$. Conversely, $\sigma(\pi(\R))$ contains $(a, b] = (-\infty, b] \setminus (-\infty, a]$ and therefore every open interval, $(a, b) = \bigcup_n (a, b - \frac1n]$. Every open set of $\R$ is a countable union of open intervals (with rational end points), and $\B(\R)$ is generated by open sets, so $\B(\R) \subseteq \sigma(\pi(\R))$.</p>
<p>(d) $\1_A$ takes the value 0 with probability $1 - p$ and 1 with probability $p$, so
$$F(x) = \begin{cases} 0, & x < 0, \\ 1 - p, & 0 \le x < 1, \\ 1, & x \ge 1. \end{cases}$$
The graph is a staircase: flat at 0, a jump of $1 - p$ at $x = 0$, flat, then a jump of $p$ at $x = 1$. At each jump the function takes the upper value (filled dot on top), which is right-continuity. This part on its own is within the syllabus.</p>
</solution>
</exercise>

<exercise id="jx-11-2" n="L11.2" scope="syllabus" origin="Jagannathan, EE5110 Lecture 11 (Random Variables: Types and CDF), Exercise 2" title="jumps of a CDF are point masses">
<p>Prove that $P(X = y) = F_X(y) - \lim_{x \uparrow y} F_X(x)$. Deduce that $F_X$ is continuous at $y$ if and only if $P(X = y) = 0$.</p>
<solution>
<p>The events $\{X \le y - \frac1n\}$ increase with $n$ and their union is $\{X < y\}$. By continuity from below, $P(X < y) = \lim_n F_X(y - \frac1n)$. Since $F_X$ is non-decreasing, the limit along $y - \frac1n$ equals the left limit $F_X(y-) = \lim_{x \uparrow y} F_X(x)$. Then
$$P(X = y) = P(X \le y) - P(X < y) = F_X(y) - F_X(y-).$$
A CDF is always right-continuous, so it is continuous at $y$ exactly when $F_X(y-) = F_X(y)$, that is, when $P(X = y) = 0$.</p>
</solution>
</exercise>

<exercise id="jx-11-3" n="L11.3" scope="syllabus" origin="Jagannathan, EE5110 Lecture 11 (Random Variables: Types and CDF), Exercise 3" title="which functions are CDFs?">
<p>Decide which of these are CDFs. For those that are, find the density; for those that are not, say what fails.</p>
<p>(a) $F(x) = 1 - e^{-x^2}$ for $x \ge 0$, and $0$ for $x < 0$.</p>
<p>(b) $F(x) = e^{-1/x}$ for $x > 0$, and $0$ for $x \le 0$.</p>
<p>(c) $F(x) = 0$ for $x \le 0$, $\frac13$ for $0 < x \le \frac12$, and $1$ for $x > \frac12$.</p>
<solution>
<p>A CDF must be non-decreasing, right-continuous, tend to 0 at $-\infty$ and to 1 at $+\infty$.</p>
<p>(a) Valid. It is continuous (both pieces are 0 at $x = 0$), increasing on $x > 0$, and $1 - e^{-x^2} \to 1$. Density $f(x) = 2x e^{-x^2}$ for $x > 0$, and 0 otherwise. (This is a Rayleigh distribution.)</p>
<p>(b) Valid. As $x \downarrow 0$, $-1/x \to -\infty$ and $e^{-1/x} \to 0$, so $F$ is continuous at 0. For $x > 0$, $F'(x) = x^{-2} e^{-1/x} > 0$, and $e^{-1/x} \to e^0 = 1$ as $x \to \infty$. Density $f(x) = x^{-2}e^{-1/x}$ for $x > 0$, and 0 otherwise.</p>
<p>(c) Not valid: it is not right-continuous. At 0, $F(0) = 0$ but $F(x) = \frac13$ for every $x$ slightly above 0; at $\frac12$, $F(\frac12) = \frac13$ but $F = 1$ just to the right. The other three properties hold. Moving the equality signs, so that $F = \frac13$ on $0 \le x < \frac12$ and $F = 1$ on $x \ge \frac12$, gives a valid CDF: a discrete law with mass $\frac13$ at 0 and $\frac23$ at $\frac12$. It has no density.</p>
</solution>
</exercise>

<exercise id="jx-11-4" n="L11.4" scope="syllabus" origin="Jagannathan, EE5110 Lecture 11 (Random Variables: Types and CDF), Exercise 4" title="the negative binomial">
<p>Independent Bernoulli($p$) trials $X_1, X_2, \dots$ are run, $0 < p \le 1$. Let $Y_n = X_1 + \dots + X_n$, which is Binomial($n, p$), and $V_k = \min\{n \ge 1 : Y_n = k\}$.</p>
<p>(a) Describe $V_k$ in words. (b) Show that $P(V_k = n) = \binom{n-1}{k-1} p^k (1-p)^{n-k}$ for $n = k, k+1, \dots$. (c) Show that $Y_n \ge k$ if and only if $V_k \le n$.</p>
<solution>
<p>(a) $V_k$ is the number of the trial on which the $k$-th success happens. $V_1$ is geometric.</p>
<p>(b) $V_k = n$ means trial $n$ is a success and exactly $k - 1$ of the first $n - 1$ trials are successes. These involve different trials, so
$$P(V_k = n) = \binom{n-1}{k-1} p^{k-1}(1-p)^{n-k} \cdot p = \binom{n-1}{k-1} p^{k}(1-p)^{n-k}.$$</p>
<p>(c) "At least $k$ successes in the first $n$ trials" and "the $k$-th success comes no later than trial $n$" describe the same outcomes. So $P(V_k \le n) = P(Y_n \ge k)$, which turns negative binomial probabilities into binomial ones. See <tref t="4.1"></tref>.</p>
</solution>
</exercise>

<exercise id="jx-11-5" n="L11.5" scope="syllabus" origin="Jagannathan, EE5110 Lecture 11 (Random Variables: Types and CDF), Exercise 5" title="a faulty Geiger counter">
<p>The number $N$ of α particles a sample emits in an hour is Poisson($\lambda$). A faulty counter misses each emission with probability $p$, independently. Let $K$ be the number it registers.</p>
<p>(a) Find $P(K = k)$. (b) Given $K = k$, find the PMF of $N$.</p>
<solution>
<p>Given $N = n$, $K$ is Binomial($n$, $1-p$).</p>
<p>(a) By total probability, for $k \ge 0$, writing $n = k + j$,
$$\begin{aligned} P(K = k) &= \sum_{n \ge k} e^{-\lambda}\frac{\lambda^n}{n!} \binom nk (1-p)^k p^{n-k} \\ &= e^{-\lambda} \frac{(\lambda(1-p))^k}{k!} \sum_{j \ge 0} \frac{(\lambda p)^j}{j!} = e^{-\lambda(1-p)} \frac{(\lambda(1-p))^k}{k!}. \end{aligned}$$
So $K$ is Poisson($\lambda(1 - p)$): thinning a Poisson count leaves a Poisson count.</p>
<p>(b) For $n \ge k$, Bayes gives
$$\begin{aligned} P(N = n \mid K = k) &= \frac{e^{-\lambda}\frac{\lambda^n}{n!}\binom nk (1-p)^k p^{n-k}}{e^{-\lambda(1-p)}\frac{(\lambda(1-p))^k}{k!}} \\ &= e^{-\lambda p}\frac{(\lambda p)^{n-k}}{(n-k)!}. \end{aligned}$$
So given $K = k$, the number of missed emissions $N - k$ is Poisson($\lambda p$), whatever $k$ is: the missed count is independent of the registered count.</p>
</solution>
</exercise>

<exercise id="jx-11-6" n="L11.6" scope="syllabus" origin="Jagannathan, EE5110 Lecture 11 (Random Variables: Types and CDF), Exercise 6" title="waiting for a bus" check="1/2">
<p>Buses come every 10 minutes from noon. A man arrives $X$ minutes after noon, where $F_X(x) = x/60$ on $[0, 60]$ (0 before, 1 after). What is the probability that he waits less than five minutes?</p>
<solution>
<p>$X$ is uniform on $[0, 60]$. Buses come at $0, 10, 20, \dots, 60$. He waits less than 5 minutes when he arrives in the last 5 minutes before a bus: $X \in (5, 10) \cup (15, 20) \cup \dots \cup (55, 60)$. That is six intervals of length 5, total 30 minutes out of 60, so the probability is $\frac{30}{60} = \frac12$.</p>
</solution>
</exercise>

<exercise id="jx-11-7" n="L11.7" scope="syllabus" origin="Jagannathan, EE5110 Lecture 11 (Random Variables: Types and CDF), Exercise 7" title="one formula, three types">
<p>For which $a$ and $b$ is $F(x) = 1 - a e^{-x/b}$ for $x \ge 0$, and $0$ for $x < 0$, a CDF? For which values is it the CDF of (a) a continuous, (b) a discrete, (c) a mixed random variable?</p>
<solution>
<p>If $a = 0$, then $F = 1$ on $[0, \infty)$ for any $b \ne 0$: a valid CDF. Otherwise $F$ must tend to 1, so $e^{-x/b} \to 0$, which needs $b > 0$. Then $F$ is non-decreasing on $[0, \infty)$ only if $a > 0$, and $F(0) = 1 - a \ge 0$ needs $a \le 1$. So the CDFs are: $a = 0$ (any $b \ne 0$), or $0 < a \le 1$ with $b > 0$.</p>
<p>The jump at 0 is $F(0) - F(0-) = 1 - a$, and away from 0, $F$ is continuous.</p>
<ul>
<li>(a) Continuous: no jump, so $a = 1$ and $b > 0$. This is the exponential distribution with mean $b$.</li>
<li>(b) Discrete: $a = 0$, all mass at 0 ($X = 0$ for sure).</li>
<li>(c) Mixed: $0 < a < 1$ and $b > 0$, an atom of size $1 - a$ at 0 plus a continuous part of total mass $a$ spread over $(0, \infty)$ with density $\frac ab e^{-x/b}$.</li>
</ul>
</solution>
</exercise>

<exercise id="jx-11-8" n="L11.8" scope="syllabus" origin="Jagannathan, EE5110 Lecture 11 (Random Variables: Types and CDF), Exercise 8" title="memoryless means exponential">
<p>Let $X$ be a continuous random variable with values in $[0, \infty)$. Show that $X$ is memoryless, $P(X > s + t \mid X > s) = P(X > t)$ for all $s, t \ge 0$, if and only if $X$ is exponential.</p>
<solution>
<p>Write $G(t) = P(X > t)$, so memorylessness says $G(s + t) = G(s)G(t)$.</p>
<p>If $X$ is exponential($\lambda$), $G(t) = e^{-\lambda t}$ and $e^{-\lambda(s+t)} = e^{-\lambda s}e^{-\lambda t}$.</p>
<p>Conversely, suppose $G(s + t) = G(s)G(t)$. Then $G(n) = G(1)^n$ and $G(1) = G(1/n)^n$ for positive integers $n$, so $G(m/n) = G(1)^{m/n}$ for every positive rational $m/n$.</p>
<ul>
<li>$G(1) > 0$: otherwise $G(1/n) = 0$ for every $n$, so $P(X > 0) = \lim_n G(1/n) = 0$ and $X = 0$ with probability 1, which is not a continuous random variable.</li>
<li>$G(1) < 1$: otherwise $G(n) = 1$ for all $n$ and $P(X = \infty) = 1$, impossible.</li>
</ul>
<p>So $G(1) = e^{-\lambda}$ with $\lambda > 0$, and $G(r) = e^{-\lambda r}$ for rational $r > 0$. $G = 1 - F$ is right-continuous, and every $t \ge 0$ is a limit of rationals decreasing to it, so $G(t) = e^{-\lambda t}$ for all $t \ge 0$: $X$ is exponential($\lambda$).</p>
</solution>
</exercise>

<h2 id="jx-l14">Lecture 14 · Transformations of random variables</h2>

<exercise id="jx-14-1" n="L14.1" scope="syllabus" origin="Jagannathan, EE5110 Lecture 14, Exercise 1" title="light bulbs with no memory">
<p>$n$ bulbs are switched on together. Their lifetimes are independent exponential(1).</p>
<p>(a) Find the distribution of the time until the first bulb fails.</p>
<p>(b) Find the CDF and density of the time until the room goes dark.</p>
<p>(c) Do the answers change if the bulbs are switched on at different times, all before the first failure?</p>
<p>(d) You walk in and see $m$ bulbs glowing. From that moment, what is the distribution of the time until the next failure?</p>
<solution>
<p>(a) $\min(T_1, \dots, T_n) > t$ means every bulb lasts past $t$: $P = (e^{-t})^n = e^{-nt}$. The first failure time is exponential($n$), with mean $1/n$.</p>
<p>(b) $\max(T_1, \dots, T_n) \le t$ means every bulb has failed by $t$:
$$F(t) = (1 - e^{-t})^n, \qquad f(t) = n e^{-t}(1 - e^{-t})^{n-1}, \qquad t \ge 0.$$</p>
<p>(c) Measured from the moment the last bulb is switched on, no. By memorylessness each bulb already burning has a remaining lifetime that is again exponential(1), independent of the others, so from that moment the answers to (a) and (b) hold unchanged. Measured from earlier moments, the answers are shifted by the switching delays.</p>
<p>(d) Exponential($m$). The past of the bulbs carries no information about their remaining lives, so the $m$ remaining lifetimes are independent exponential(1), and the next failure is their minimum.</p>
</solution>
</exercise>

<exercise id="jx-14-2" n="L14.2" scope="syllabus" origin="Jagannathan, EE5110 Lecture 14, Exercise 2" title="the minimum and who won">
<p>Let $X \sim$ exponential($\lambda$) and $Y \sim$ exponential($\mu$) be independent, and $Z = \min(X, Y)$.</p>
<p>(a) Show that $Z$ is independent of the event $\{X < Y\}$ (that is, $Z$ and $\1_{\{X < Y\}}$ are independent), and say what this means.</p>
<p>(b) Find $P(X = Z)$.</p>
<solution>
<p>(a) For $z \ge 0$, condition on $X$:
$$\begin{aligned} P(Z > z, X < Y) &= \int_z^\infty \lambda e^{-\lambda x} P(Y > x)\,dx \\ &= \int_z^\infty \lambda e^{-(\lambda+\mu)x}\,dx = \frac{\lambda}{\lambda+\mu} e^{-(\lambda+\mu)z}. \end{aligned}$$
Also $P(Z > z) = e^{-(\lambda+\mu)z}$ and $P(X < Y) = \frac{\lambda}{\lambda + \mu}$ (put $z = 0$). So $P(Z > z, X < Y) = P(Z > z)P(X < Y)$ for every $z$. Subtracting from $P(Z > z)$ gives the same for the complement $\{X \ge Y\}$. These sets determine the joint law of $(Z, \1_{\{X \lt Y\}})$, so the two are independent.</p>
<p>In words: knowing which of the two clocks rang first tells you nothing about when the first ring came.</p>
<p>(b) $X = Z$ exactly when $X \le Y$, and $P(X = Y) = 0$ for independent continuous variables, so $P(X = Z) = \frac{\lambda}{\lambda+\mu}$.</p>
</solution>
</exercise>
<h2 id="jx-l17">Lecture 17 · Integration and expectation</h2>

<exercise id="jx-17-1" n="L17.1" scope="beyond" origin="Jagannathan, EE5110 Lecture 17, Exercise 1" title="three Lebesgue integrals">
<p>On $(\R, \B(\R), \lambda)$, find the Lebesgue integral $\int f\,d\lambda$ when</p>
<p>(a) $f(\omega) = \omega$ for $\omega \in \{0, 1, \dots, n\}$ and $0$ elsewhere;</p>
<p>(b) $f(\omega) = 1$ for $\omega$ irrational in $[0, 1]$ and $0$ elsewhere;</p>
<p>(c) $f(\omega) = n$ for $\omega$ irrational in $[0, n]$ and $0$ elsewhere.</p>
<solution>
<p>Each $f$ is a simple function, so its integral is the sum of value × measure of the set where it takes that value.</p>
<p>(a) $f$ is non-zero only at the $n + 1$ points $0, \dots, n$, and each point has length 0. So $\int f\,d\lambda = \sum_{k=0}^n k \cdot \lambda(\{k\}) = 0$.</p>
<p>(b) $f = \1_{[0,1] \setminus \Q}$. Removing the countable set of rationals removes length 0, so $\lambda([0, 1] \setminus \Q) = 1$ and $\int f\,d\lambda = 1$. This $f$ is $1 - D$ on $[0, 1]$, where $D$ is the Dirichlet function of <tref t="3.4"></tref>; like $D$, it has no Riemann integral.</p>
<p>(c) $f = n \cdot \1_{[0,n] \setminus \Q}$, so $\int f\,d\lambda = n \cdot \lambda([0, n] \setminus \Q) = n \cdot n = n^2$.</p>
</solution>
</exercise>

<exercise id="jx-17-2" n="L17.2" scope="syllabus" origin="Jagannathan, EE5110 Lecture 17, Exercise 2" title="expectations on a finite space">
<p>Let $\Omega = \{\omega_1, \dots, \omega_n\}$ with $P(\{\omega_i\}) = \frac1n$, and $A = \{\omega_1, \dots, \omega_m\}$ for some $1 \le m \le n$. Find $E(X)$ when (a) $X = \1_A$; (b) $X(\omega_i) = i$ for $\omega_i \in A$ and $0$ otherwise.</p>
<solution>
<p>(a) $E(\1_A) = P(A) = \frac mn$.</p>
<p>(b) $E(X) = \sum_{i=1}^n X(\omega_i) P(\{\omega_i\}) = \frac1n \sum_{i=1}^m i = \frac{m(m+1)}{2n}$.</p>
</solution>
</exercise>

<h2 id="jx-l18">Lecture 18 · Properties of the integral</h2>

<exercise id="jx-18-1" n="L18.1" scope="beyond" origin="Jagannathan, EE5110 Lecture 18, Exercise 1" title="a finite integral means a finite function">
<p>Let $g : \Omega \to [0, \infty]$ be measurable with $\int g\,d\mu < \infty$. Show that $g < \infty$ almost everywhere, that is, $\mu(\{g = \infty\}) = 0$.</p>
<solution>
<p>Let $E = \{g = \infty\}$. For every number $c > 0$, $g \ge c\,\1_E$, so by monotonicity of the integral
$$c\,\mu(E) = \int c\,\1_E\,d\mu \le \int g\,d\mu < \infty.$$
If $\mu(E)$ were positive, the left side would exceed any bound as $c$ grows. So $\mu(E) = 0$. In probability language: a non-negative random variable with finite mean is finite with probability 1.</p>
</solution>
</exercise>

<exercise id="jx-18-2" n="L18.2" scope="beyond" origin="Jagannathan, EE5110 Lecture 18, Exercise 2" title="a density defines a probability measure">
<p>Let $f \ge 0$ be a Borel function on $\R$ with $\int f\,d\lambda = 1$. For Borel sets $A$, put $P_1(A) = \int_A f\,d\lambda$. Prove that $P_1$ is a probability measure on $(\R, \B(\R))$. (The notes also introduce a function $g$ in this exercise that is not used; it is omitted here.)</p>
<solution>
<p>$P_1(A) = \int f\1_A\,d\lambda \ge 0$, and $P_1(\R) = \int f\,d\lambda = 1$. For countable additivity, let $A_1, A_2, \dots$ be disjoint with union $A$. Then $f\1_A = \sum_k f\1_{A_k}$, and the partial sums $\sum_{k \le N} f\1_{A_k}$ increase to $f\1_A$. By linearity for finite sums and the monotone convergence theorem (Lecture 19),
$$P_1(A) = \lim_{N} \int \sum_{k \le N} f\1_{A_k}\,d\lambda = \lim_N \sum_{k \le N} P_1(A_k) = \sum_{k=1}^\infty P_1(A_k).$$
This is why any non-negative Borel function with total integral 1 is the density of some continuous random variable.</p>
</solution>
</exercise>

<exercise id="jx-18-3" n="L18.3" scope="syllabus" origin="Jagannathan, EE5110 Lecture 18, Exercise 3" title="a ratio of partial sums">
<p>Let $X_1, \dots, X_n$ be independent and identically distributed and <em>positive</em>, and $S_k = X_1 + \dots + X_k$. Show that $E(S_m / S_n) = \frac mn$ for $m \le n$.</p>
<p>(The notes assume that $E(X_1^{-1})$ exists. Positivity is what the argument needs: it keeps $S_n \ne 0$ and makes each ratio bounded. The notes' assumption is not needed for positive variables.)</p>
<solution>
<p>Each ratio $X_i / S_n$ lies in $(0, 1]$, so its expectation exists. The vector $(X_1, \dots, X_n)$ has the same joint distribution after any reordering of its entries, and $S_n$ does not change under reordering. So $X_1/S_n, \dots, X_n/S_n$ all have the same distribution and the same mean, call it $c$. Adding them,
$$nc = E\Big(\frac{X_1 + \dots + X_n}{S_n}\Big) = E(1) = 1,$$
so $c = \frac1n$, and by linearity $E(S_m/S_n) = \sum_{i=1}^m E(X_i/S_n) = \frac mn$.</p>
</solution>
</exercise>

<exercise id="jx-18-4" n="L18.4" scope="beyond" origin="Jagannathan, EE5110 Lecture 18, Exercise 4" title="integrals against point masses">
<p>The Dirac measure at $c$ is $\delta_c(A) = 1$ if $c \in A$ and $0$ otherwise. The counting measure on the positive integers is $\mu = \sum_{n=1}^\infty \delta_n$, so $\mu(A)$ is the number of positive integers in $A$. Let $g \ge 0$ be Borel.</p>
<p>(a) Show that $\int g\,d\delta_c = g(c)$. (b) Show that $\int g\,d\mu = \sum_{n=1}^\infty g(n)$. (The notes print $\delta_c$ in (b); the counting measure $\mu$ is meant.)</p>
<solution>
<p>(a) For a simple function $g = \sum_i a_i \1_{A_i}$ (disjoint $A_i$), $\int g\,d\delta_c = \sum_i a_i \delta_c(A_i)$, and only the $A_i$ containing $c$ counts, giving $g(c)$. For general $g \ge 0$, take simple $g_k \uparrow g$ (Lecture 19); by monotone convergence, $\int g\,d\delta_c = \lim_k g_k(c) = g(c)$.</p>
<p>(b) For simple $g$,
$$\int g\,d\mu = \sum_i a_i \mu(A_i) = \sum_i a_i \sum_n \1_{A_i}(n) = \sum_n \sum_i a_i \1_{A_i}(n) = \sum_n g(n),$$
where the order of summation may be swapped because every term is non-negative. For general $g \ge 0$, again take simple $g_k \uparrow g$. Then $\int g_k\,d\mu = \sum_n g_k(n)$ increases to $\sum_n g(n)$ (monotone convergence for series of non-negative terms), and to $\int g\,d\mu$ by the monotone convergence theorem. So a sum is an integral against counting measure, which is why one theory covers discrete and continuous expectations.</p>
</solution>
</exercise>

<h2 id="jx-l19">Lecture 19 · The monotone convergence theorem</h2>

<exercise id="jx-19-1" n="L19.1" scope="beyond" origin="Jagannathan, EE5110 Lecture 19, Exercise 1" title="the standard staircase approximation">
<p>For a measurable $g : \Omega \to [0, \infty]$, define $g_n(\omega) = n$ if $g(\omega) \ge n$, and $g_n(\omega) = i/2^n$ if $i/2^n \le g(\omega) < (i+1)/2^n$ for $i = 0, 1, \dots, n2^n - 1$. Prove Claim 1 of the notes: $g_n(\omega) \to g(\omega)$ and $g_n(\omega) \le g_{n+1}(\omega)$ for every $\omega$ and $n$.</p>
<solution>
<p>Below level $n$, $g_n$ rounds $g$ down to a multiple of $2^{-n}$: $g_n = \lfloor 2^n g \rfloor / 2^n$. At or above level $n$ it is capped at $n$.</p>
<p>Convergence. If $g(\omega) = \infty$, then $g_n(\omega) = n \to \infty$. If $g(\omega) < \infty$, then for $n > g(\omega)$, rounding down loses less than one step: $0 \le g(\omega) - g_n(\omega) < 2^{-n} \to 0$.</p>
<p>Monotonicity. Fix $\omega$ and write $y = g(\omega)$. Three cases:</p>
<ul>
<li>$y \ge n + 1$: $g_{n+1} = n + 1 > n = g_n$.</li>
<li>$n \le y < n + 1$: $g_n = n$, and $g_{n+1} = \lfloor 2^{n+1} y\rfloor / 2^{n+1} \ge \lfloor 2^{n+1} n\rfloor / 2^{n+1} = n$.</li>
<li>$y < n$: both are round-downs, and $\lfloor 2t \rfloor \ge 2\lfloor t \rfloor$ for every real $t$, so $g_{n+1} = \frac{\lfloor 2 \cdot 2^n y \rfloor}{2^{n+1}} \ge \frac{2\lfloor 2^n y \rfloor}{2^{n+1}} = g_n$. Halving the step can only keep or raise a round-down.</li>
</ul>
</solution>
</exercise>

<exercise id="jx-19-2" n="L19.2" scope="syllabus" origin="Jagannathan, EE5110 Lecture 19, Exercise 2" title="the tail formula for any non-negative variable">
<p>Let $X \ge 0$ be any random variable (not necessarily discrete or continuous) with $E(X) < \infty$.</p>
<p>(a) Prove that $n P(X > n) \to 0$. (b) Prove that $E(X) = \int_0^\infty P(X > x)\,dx$, an ordinary Riemann integral. (c) $X$ is stochastically larger than $Y$ if $P(X > a) \ge P(Y > a)$ for all $a$. For non-negative $X$ and $Y$, show that this implies $E(X) \ge E(Y)$.</p>
<solution>
<p>(a) On the event $\{X > n\}$, $X > n$, so $n P(X > n) \le E(X \1_{\{X > n\}}) = E(X) - E(X\1_{\{X \le n\}})$. The variables $X\1_{\{X \le n\}}$ increase to $X$, so by monotone convergence $E(X \1_{\{X \le n\}}) \to E(X)$, and the right side tends to 0.</p>
<p>(b) $x \mapsto P(X > x)$ is non-increasing, so it is Riemann integrable on every $[0, n]$. For each outcome, $\int_0^n \1_{\{X > x\}}\,dx = \min(X, n)$. Taking expectations and swapping expectation and integral (allowed for non-negative integrands, by Tonelli's theorem),
$$\int_0^n P(X > x)\,dx = E\big(\min(X, n)\big).$$
As $n \to \infty$, $\min(X, n) \uparrow X$, and monotone convergence gives $E(\min(X, n)) \to E(X)$. So the improper integral $\int_0^\infty P(X > x)\,dx$ converges to $E(X)$. The notes' hint follows a different route, approximating $\int x\,dP_X$ by sums and using (a) to show the boundary term $nP(X > n)$ vanishes. For discrete and continuous $X$ this is the tail formula of <tref t="3.4"></tref>.</p>
<p>(c) By (b), $E(X) = \int_0^\infty P(X > x)\,dx \ge \int_0^\infty P(Y > x)\,dx = E(Y)$, comparing the integrands point by point. (If $E(X) = \infty$ there is nothing to prove; the formula in (b) also holds then, both sides being infinite.)</p>
</solution>
</exercise>

<exercise id="jx-19-3" n="L19.3" scope="syllabus" origin="Jagannathan, EE5110 Lecture 19, Exercise 3" title="integrability of a power">
<p>The notes ask to show that $f(x) = x^{-\alpha}$ is integrable on $[0, \infty)$ for $\alpha > 1$. That is false, because of the behaviour near 0. Show instead: for $\alpha > 1$, $x^{-\alpha}$ is integrable on $[1, \infty)$, and it is not integrable on $(0, 1]$.</p>
<solution>
<p>On $[1, \infty)$: $\int_1^M x^{-\alpha}\,dx = \frac{1 - M^{1-\alpha}}{\alpha - 1} \to \frac{1}{\alpha-1}$ as $M \to \infty$, because $1 - \alpha < 0$. So the integral is finite.</p>
<p>On $(0, 1]$: for $0 < \varepsilon < 1$, $\int_\varepsilon^1 x^{-\alpha}\,dx = \frac{\varepsilon^{1-\alpha} - 1}{\alpha - 1} \to \infty$ as $\varepsilon \to 0$, again because $1 - \alpha < 0$. So $\int_0^\infty x^{-\alpha}\,dx = \infty$ for every $\alpha > 1$. (For $\alpha < 1$ the situation reverses, and for $\alpha = 1$ both pieces diverge; see <tref t="1.7"></tref>.)</p>
</solution>
</exercise>

<h2 id="jx-l20">Lecture 20 · Expectation of discrete random variables</h2>

<exercise id="jx-20-1" n="L20.1" scope="syllabus" origin="Jagannathan, EE5110 Lecture 20, Exercise 1; the notes credit it to Bertsekas" title="a PMF proportional to x squared" check="28">
<p>$X$ has PMF $p(x) = x^2 / a$ for $x \in \{-3, -2, -1, 0, 1, 2, 3\}$. Find $a$ and $E(X)$.</p>
<solution>
<p>The probabilities must add to 1: $a = 9 + 4 + 1 + 0 + 1 + 4 + 9 = 28$. The PMF is symmetric about 0 and the support is finite, so $E(X) = 0$.</p>
</solution>
</exercise>

<exercise id="jx-20-2" n="L20.2" scope="syllabus" origin="Jagannathan, EE5110 Lecture 20, Exercise 2; the notes credit it to Bertsekas" title="golden tickets">
<p>Each chocolate bar contains a golden ticket with probability $p$, independently. What is the expected number of bars you eat to find a ticket?</p>
<solution>
<p>The number of bars is geometric: $P(N = k) = (1 - p)^{k-1}p$ for $k \ge 1$. By the tail formula, $E(N) = \sum_{k \ge 0} P(N > k) = \sum_{k\ge0} (1 - p)^k = \frac1p$.</p>
</solution>
</exercise>

<exercise id="jx-20-3" n="L20.3" scope="syllabus" origin="Jagannathan, EE5110 Lecture 20, Exercise 3; the notes credit it to Bertsekas" title="best of three golf scores" check="2.475">
<p>Your golf score on a day is equally likely to be any of $101, 102, \dots, 110$, independently of other days. You play on three days and report $X = \min(X_1, X_2, X_3)$. By how much does your expected score improve?</p>
<solution>
<p>One day's expected score is $\frac{101 + 110}{2} = 105.5$. For the minimum use the tail formula on $X - 100 \in \{1, \dots, 10\}$: $P(X - 100 \ge j) = \big(\frac{11 - j}{10}\big)^3$ for $j = 1, \dots, 10$, because each day must score at least $100 + j$. So
$$E(X) - 100 = \sum_{j=1}^{10} \Big(\frac{11-j}{10}\Big)^3 = \frac{1^3 + 2^3 + \dots + 10^3}{1000} = \frac{3025}{1000} = 3.025.$$
$E(X) = 103.025$, an improvement of $105.5 - 103.025 = 2.475$ strokes.</p>
</solution>
</exercise>

<exercise id="jx-20-4" n="L20.4" scope="syllabus" origin="Jagannathan, EE5110 Lecture 20, Exercise 4; the notes credit it to Papoulis" title="the length of the first run">
<p>A coin with $P(\text{heads}) = p$, $q = 1 - p$, $0 < p < 1$, is tossed until the result differs from the first toss. Let $X$ be the length of the first run (the number of tosses equal to the first). Find the PMF of $X$ and show that $E(X) = \frac pq + \frac qp$.</p>
<solution>
<p>$X = k$ when the first $k$ tosses agree and toss $k + 1$ differs: either $k$ heads then a tail, or $k$ tails then a head. So
$$P(X = k) = p^k q + q^k p, \qquad k = 1, 2, \dots$$
Using $\sum_{k\ge1} k r^k = \frac{r}{(1-r)^2}$ for $|r| < 1$,
$$E(X) = q\sum_k k p^k + p \sum_k k q^k = q\cdot\frac{p}{q^2} + p\cdot\frac{q}{p^2} = \frac pq + \frac qp.$$
By the AM–GM inequality this is at least 2, with equality for a fair coin.</p>
</solution>
</exercise>

<h2 id="jx-l21">Lecture 21 · Expectation of continuous random variables</h2>

<exercise id="jx-21-1" n="L21.1" scope="syllabus" origin="Jagannathan, EE5110 Lecture 21, Exercise 1; the notes credit it to an MIT OpenCourseWare problem set" title="a workstation of three machines" check="7/6">
<p>Machines $M_1, M_2, M_3$ fail after independent exponential(1) times $T_1, T_2, T_3$. The workstation fails once $M_1$ has failed and at least one of $M_2, M_3$ has failed. Find the expected time to failure of the workstation.</p>
<solution>
<p>The workstation fails at $W = \max(T_1, V)$, where $V = \min(T_2, T_3)$ is exponential(2). Use $\max(a, b) = a + b - \min(a, b)$, and note that $\min(T_1, V) = \min(T_1, T_2, T_3)$ is exponential(3):
$$E(W) = E(T_1) + E(V) - E(\min(T_1, T_2, T_3)) = 1 + \frac12 - \frac13 = \frac76.$$</p>
</solution>
</exercise>

<exercise id="jx-21-2" n="L21.2" scope="syllabus" origin="Jagannathan, EE5110 Lecture 21, Exercise 2; the notes credit it to a Cambridge problem set" title="the integer part of an exponential" check="1/(exp(1)-1)">
<p>Let $Z$ be exponential(1) and $Z_{\text{int}} = \lfloor Z \rfloor$. Compute $E(Z_{\text{int}})$.</p>
<solution>
<p>$Z_{\text{int}}$ takes values $0, 1, 2, \dots$ and $Z_{\text{int}} \ge k$ exactly when $Z \ge k$. By the tail formula,
$$E(Z_{\text{int}}) = \sum_{k \ge 1} P(Z \ge k) = \sum_{k\ge1} e^{-k} = \frac{e^{-1}}{1 - e^{-1}} = \frac{1}{e - 1} \approx 0.582.$$
In fact $Z_{\text{int}}$ is geometric on $\{0, 1, \dots\}$ with $P(Z_{\text{int}} = k) = e^{-k}(1 - e^{-1})$.</p>
</solution>
</exercise>

<exercise id="jx-21-3" n="L21.3" scope="syllabus" origin="Jagannathan, EE5110 Lecture 21, Exercise 3; the notes credit it to Purdue University (Prof. Pollak)" title="compounding lognormal returns">
<p>Let $S_k$ be a price on day $k$ and $G_{k,n} = S_n / S_k$ the gross return from day $k$ to day $n$. The one-day returns $G_{k,k+1}$ are independent, each lognormal with parameters $\mu$ and $\sigma^2$ (so $\ln G_{k,k+1} \sim N(\mu, \sigma^2)$). Find the expected gross return from day 1 to day $n$.</p>
<solution>
<p>$G_{1,n} = \frac{S_n}{S_1} = \prod_{k=1}^{n-1} G_{k,k+1}$, a product of $n - 1$ independent factors, and the mean of a product of independent variables is the product of the means. For a lognormal factor, $E(e^{Y}) = e^{\mu + \sigma^2/2}$ when $Y \sim N(\mu, \sigma^2)$ (the normal MGF at 1, <tref t="4.5"></tref>). So
$$E(G_{1,n}) = e^{(n-1)(\mu + \sigma^2/2)}.$$
Note the extra $\sigma^2/2$: even with $\mu = 0$ the expected return grows, because the mean of $e^Y$ is pulled up by large values of $Y$.</p>
</solution>
</exercise>

<h2 id="jx-l22">Lecture 22 · Variance and covariance</h2>

<p>Only the first exercise of this lecture is about a single random variable. Exercises 2–5 concern covariance, correlation and products of several variables, and will appear on the Chapter 5 exercises page with topic 5.3.</p>

<exercise id="jx-22-1" n="L22.1" scope="syllabus" origin="Jagannathan, EE5110 Lecture 22, Exercise 1; the notes credit it to Papoulis" title="powers of two" check="56/9">
<p>Let $a \le b$ be positive integers, and let $X$ take each of the values $2^a, 2^{a+1}, \dots, 2^b$ with equal probability. Find $E(X)$ and $\Var(X)$.</p>
<solution>
<p>There are $n = b - a + 1$ values, each with probability $\frac1n$. By the geometric sum,
$$E(X) = \frac1n \sum_{k=a}^b 2^k = \frac{2^a(2^n - 1)}{n}, \qquad E(X^2) = \frac1n \sum_{k=a}^b 4^k = \frac{4^a(4^n - 1)}{3n}.$$
So
$$\Var(X) = E(X^2) - (E X)^2 = \frac{4^a(4^n - 1)}{3n} - \frac{4^a(2^n - 1)^2}{n^2}.$$
Check with $a = 1$, $b = 3$: the values are 2, 4, 8, so $E(X) = \frac{14}{3}$ and $E(X^2) = \frac{84}{3} = 28$, giving $\Var(X) = 28 - \frac{196}{9} = \frac{56}{9}$. The formulas give $\frac{2 \cdot 7}{3}$ and $\frac{4 \cdot 63}{9} - \frac{4 \cdot 49}{9}$, the same.</p>
</solution>
</exercise>

<h2 id="jx-l24">Lecture 24 · Probability generating functions</h2>

<exercise id="jx-24-1" n="L24.1" scope="syllabus" origin="Jagannathan, EE5110 Lecture 24, Exercise 1" title="reading a PMF off a PGF" check="16/81">
<p>Find the PMF of the random variable $X$ whose probability generating function is
$$G_X(z) = \frac{\left(\frac13 z + \frac23\right)^4}{z}.$$</p>
<solution>
<p>The numerator is the PGF of $B \sim$ Bin(4, 1/3), and dividing by $z$ lowers every power by one, so $X = B - 1$. Expanding,
$$G_X(z) = \frac{(z + 2)^4}{81 z} = \frac{1}{81}\Big(z^3 + 8z^2 + 24z + 32 + 16 z^{-1}\Big).$$
The coefficient of $z^k$ is $P(X = k)$:</p>
<ul>
<li>$P(X = -1) = \frac{16}{81}$, $P(X = 0) = \frac{32}{81}$, $P(X = 1) = \frac{24}{81}$, $P(X = 2) = \frac{8}{81}$, $P(X = 3) = \frac{1}{81}$.</li>
</ul>
<p>They add to $\frac{81}{81} = 1$. Here $X$ can be negative, so $G_X$ contains a negative power of $z$; see the remark on such variables in <tref t="3.5"></tref>.</p>
</solution>
</exercise>

<exercise id="jx-24-2" n="L24.2" scope="syllabus" origin="Jagannathan, EE5110 Lecture 24, Exercise 2" title="a branching process">
<p>A population starts with $X_0 = 1$ individual. In each generation, every individual independently has a random number of children, all with the same distribution on $\{0, 1, 2, \dots\}$ and PGF $G$. The children form the next generation, so $X_{n+1} = Y^{(n)}_1 + \dots + Y^{(n)}_{X_n}$, where the family sizes $Y^{(n)}_i$ are i.i.d. with PGF $G$ and independent of $X_n$. Show that the PGF $G_n$ of $X_n$ satisfies $G_{n+1}(z) = G(G_n(z))$, and that $E(X_n) = E(X_{n-1})\,G'(1)$.</p>
<solution>
<p>$X_{n+1}$ is a random sum: $X_n$ terms, each with PGF $G$, with $X_n$ independent of the terms. By the random-sum theorem of <tref t="3.5"></tref>, $G_{n+1}(z) = G_n(G(z))$. Since $G_0(z) = z$, induction gives $G_n = G \circ G \circ \dots \circ G$ ($n$ times). Composition of a function with itself does not depend on the order of grouping, so also $G_{n+1}(z) = G(G_n(z))$, the form in the exercise.</p>
<p>For the mean, let $\mu = G'(1)$ be the mean family size, assumed finite. (If $G$ is not defined beyond 1, $G'(1)$ means the derivative from the left.) The second part of the random-sum theorem gives $E(X_{n+1}) = E(X_n)\,\mu$, which is the claim with $n + 1$ in place of $n$. Hence $E(X_n) = \mu^n$: on average the population grows geometrically if $\mu > 1$ and dies down if $\mu < 1$.</p>
</solution>
</exercise>

<h2 id="jx-l25">Lecture 25 · Moment generating functions</h2>

<exercise id="jx-25-1" n="L25.1" scope="syllabus" origin="Jagannathan, EE5110 Lecture 25, Exercise 1; the notes credit it to Bertsekas" title="MGFs of the uniform distributions">
<p>Find the MGF of (a) $X$ uniform on the integers $\{a, a+1, \dots, b\}$; (b) $X$ uniform on the interval $[a, b]$, $a < b$.</p>
<solution>
<p>(a) With $N = b - a + 1$ values, a geometric sum gives, for $s \ne 0$,
$$M(s) = \frac1N \sum_{k=a}^b e^{sk} = \frac{e^{sa}\,(e^{sN} - 1)}{N\,(e^s - 1)},$$
and $M(0) = 1$.</p>
<p>(b) For $s \ne 0$,
$$M(s) = \frac{1}{b-a}\int_a^b e^{sx}\,dx = \frac{e^{sb} - e^{sa}}{s(b-a)},$$
and $M(0) = 1$, which is also the limit of the formula as $s \to 0$.</p>
</solution>
</exercise>

<exercise id="jx-25-2" n="L25.2" scope="syllabus" origin="Jagannathan, EE5110 Lecture 25, Exercise 2; the notes credit it to Bertsekas" title="which one is an MGF?" check="exp(2*(exp(-1)-1))">
<p>A non-negative integer-valued $X$ has one of these MGFs: (a) $M(s) = e^{2(e^{e^s - 1} - 1)}$; (b) $M(s) = e^{2(e^{e^s} - 1)}$. Explain why one of them cannot be an MGF, and use the other to find $P(X = 0)$.</p>
<solution>
<p>Every MGF has $M(0) = E(e^0) = 1$. For (a), $M(0) = e^{2(e^0 - 1)} = e^0 = 1$. For (b), $M(0) = e^{2(e - 1)} \ne 1$, so (b) is not an MGF.</p>
<p>For an integer-valued $X \ge 0$, $M(s) = \sum_k P(X = k)e^{sk}$. As $s \to -\infty$ every term with $k \ge 1$ tends to 0 (and they are bounded by $P(X = k)$, so the sum's limit is the limit term by term), leaving $P(X = 0) = \lim_{s \to -\infty} M(s)$. In (a), $e^s \to 0$, so
$$P(X = 0) = e^{2(e^{-1} - 1)} \approx 0.2825.$$</p>
</solution>
</exercise>

<exercise id="jx-25-3" n="L25.3" scope="syllabus" origin="Jagannathan, EE5110 Lecture 25, Exercise 3" title="variance from an MGF" check="3">
<p>Find the variance of $X$ if $M_X(s) = e^{3e^s - 3}$.</p>
<solution>
<p>$M_X(s) = e^{3(e^s - 1)}$ is the MGF of a Poisson(3) variable, so $\Var(X) = 3$. Directly: $M' = 3e^s M$ and $M'' = 3e^sM + 9e^{2s}M$, so $E(X) = M'(0) = 3$, $E(X^2) = M''(0) = 12$, and $\Var(X) = 12 - 9 = 3$.</p>
</solution>
</exercise>

<h2 id="jx-l26">Lecture 26 · Characteristic functions</h2>

<exercise id="jx-26-1" n="L26.1" scope="syllabus" origin="Jagannathan, EE5110 Lecture 26, Exercise 1; the notes credit it to Papoulis" title="the square of a normal, via the characteristic function">
<p>Let $X \sim N(0, \sigma^2)$ and $Y = aX^2$ with $a > 0$. Use the definition of the characteristic function to find the distribution of $Y$.</p>
<solution>
<p>The idea: write $\varphi_Y(\omega) = E(e^{i\omega Y})$ as an integral over $x$, change variables to $y$, and recognise $\int e^{i\omega y} f(y)\,dy$; the characteristic function determines the distribution, so $f$ is the density of $Y$. Here
$$\varphi_Y(\omega) = \int_{-\infty}^\infty e^{i\omega a x^2}\frac{e^{-x^2/(2\sigma^2)}}{\sigma\sqrt{2\pi}}\,dx = 2\int_0^\infty e^{i\omega a x^2}\frac{e^{-x^2/(2\sigma^2)}}{\sigma\sqrt{2\pi}}\,dx.$$
Put $y = ax^2$, so $x = \sqrt{y/a}$ and $dx = \frac{dy}{2\sqrt{ay}}$:
$$\varphi_Y(\omega) = \int_0^\infty e^{i\omega y}\, \frac{e^{-y/(2a\sigma^2)}}{\sigma\sqrt{2\pi a y}}\,dy,$$
so
$$f_Y(y) = \frac{e^{-y/(2a\sigma^2)}}{\sigma\sqrt{2\pi a y}}, \qquad y > 0.$$
This is $a\sigma^2$ times a chi-square variable with 1 degree of freedom (a gamma distribution with shape $\frac12$ and scale $2a\sigma^2$). The same density comes from the method for functions of a random variable in <tref t="3.6"></tref>, which is usually quicker.</p>
</solution>
</exercise>

<exercise id="jx-26-2" n="L26.2" scope="syllabus" origin="Jagannathan, EE5110 Lecture 26, Exercise 2; the notes credit it to Papoulis" title="the sine of a uniform angle">
<p>Let $X$ be uniform on $(-\frac\pi2, \frac\pi2)$ and $Y = \sin X$. Use the definition of the characteristic function to find the distribution of $Y$.</p>
<solution>
<p>$$\varphi_Y(\omega) = \frac1\pi \int_{-\pi/2}^{\pi/2} e^{i\omega \sin x}\,dx.$$
On this interval $\sin$ is increasing, so put $y = \sin x$, $dy = \cos x\,dx = \sqrt{1 - y^2}\,dx$:
$$\varphi_Y(\omega) = \int_{-1}^1 e^{i\omega y}\, \frac{1}{\pi\sqrt{1 - y^2}}\,dy,$$
so
$$f_Y(y) = \frac{1}{\pi\sqrt{1-y^2}}, \qquad -1 < y < 1.$$
This is the arcsine density on $(-1, 1)$: $Y$ piles up near $\pm1$, where the sine curve is flat. As in Exercise L26.1, the same answer follows from <tref t="3.6"></tref>.</p>
</solution>
</exercise>

<h2 id="jx-l27">Lecture 27 · Concentration inequalities</h2>

<exercise id="jx-27-1" n="L27.1" scope="syllabus" origin="Jagannathan, EE5110 Lecture 27, Exercise 1" title="how many samples?" check="2000">
<p>Let $\bar X_n$ be the mean of a random sample of size $n$ from a distribution with mean $\mu$ and variance $\sigma^2$. How large must $n$ be to guarantee $P(|\bar X_n - \mu| \le \sigma/10) \ge 0.95$?</p>
<solution>
<p>$\bar X_n$ has mean $\mu$ and variance $\sigma^2/n$. Chebyshev's inequality (<tref t="3.7"></tref>) gives
$$P\Big(|\bar X_n - \mu| > \frac{\sigma}{10}\Big) \le \frac{\sigma^2/n}{\sigma^2/100} = \frac{100}{n}.$$
This is at most $0.05$ when $n \ge 2000$. So $n = 2000$ guarantees the requirement for every distribution with that mean and variance. For a particular distribution fewer may do; the normal approximation suggests about $1.96^2 \times 100 \approx 385$, but that is an approximation, not a guarantee.</p>
</solution>
</exercise>

<exercise id="jx-27-2" n="L27.2" scope="syllabus" origin="Jagannathan, EE5110 Lecture 27, Exercise 2" title="bounding a binomial tail" check="0.0018">
<p>A coin lands heads with probability $\frac1{10}$ and is tossed 200 times. Give an upper bound on the probability of at least 120 heads.</p>
<solution>
<p>The number of heads $X$ is Binomial(200, 0.1), with $E(X) = 20$ and $\Var(X) = 200 \cdot 0.1 \cdot 0.9 = 18$. Three bounds, each better than the last:</p>
<ul>
<li>Markov: $P(X \ge 120) \le \frac{20}{120} = \frac16$.</li>
<li>Chebyshev: $\{X \ge 120\} \subseteq \{|X - 20| \ge 100\}$, so $P(X \ge 120) \le \frac{18}{100^2} = 0.0018$.</li>
<li>Chernoff: $P(X \ge 120) \le e^{-120\theta} E(e^{\theta X}) = e^{-120\theta}(0.9 + 0.1e^\theta)^{200}$ for every $\theta > 0$. The best choice is $e^\theta = \frac{0.6 \times 0.9}{0.4 \times 0.1} = 13.5$, giving a bound of about $6 \times 10^{-66}$.</li>
</ul>
<p>The exact probability is about $4 \times 10^{-67}$. Markov uses only the mean, Chebyshev the variance, and Chernoff the whole MGF, and the bounds improve accordingly.</p>
</solution>
</exercise>

<exercise id="jx-27-3" n="L27.3" scope="syllabus" origin="Jagannathan, EE5110 Lecture 27, Exercise 3" title="letters at a post office" check="0.9995">
<p>A post office handles on average 10,000 letters a day, with variance 2,000. What can be said about the probability that tomorrow it handles between 8,000 and 12,000 letters? More than 15,000?</p>
<solution>
<p>Let $X$ be tomorrow's count, $E(X) = 10{,}000$, $\Var(X) = 2{,}000$. By Chebyshev,
$$\begin{aligned} P(8{,}000 < X < 12{,}000) &= 1 - P(|X - 10{,}000| \ge 2{,}000) \\ &\ge 1 - \frac{2{,}000}{2{,}000^2} = 1 - \frac{1}{2{,}000} = 0.9995. \end{aligned}$$
For more than 15,000, Markov's inequality gives only $P(X > 15{,}000) \le \frac{10{,}000}{15{,}000} = \frac23$. Chebyshev does far better: $P(X > 15{,}000) \le P(|X - 10{,}000| \ge 5{,}000) \le \frac{2{,}000}{5{,}000^2} = 0.00008$.</p>
</solution>
</exercise>
`
});
