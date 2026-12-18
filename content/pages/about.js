/* About this course: how to use it, what is checked and how. */
GST.addPage({
  id: 'about',
  title: 'About this course',
  body: String.raw`
<h2>What it covers</h2>
<p>The syllabus is the official GATE 2027 Statistics (ST) syllabus, split into 12 chapters and 76 numbered topics, with one addition: characteristic functions, in topic 3.5. The 2027 syllabus does not name them, but GATE ST 2022 asked a question on them. Chapters that are not started are shown in the contents as "Not yet written". A chapter that is partly written lists only the topics written so far: Chapter 1 has its two calculus refreshers, 1.7 and 1.10, and the rest of it comes later.</p>

<h2>How to use it</h2>
<ul>
<li>Read the topics in order. Each lesson begins with a problem that shows why the idea is needed, then gives the intuition, the precise definitions and theorems, worked examples (one warm-up and one at GATE level, at least), and a common mistake.</li>
<li>When you have read a topic, mark it as read, then take its quiz: five questions on the topic, and, where the topic has a measure-theoretic side, one or two more on that. Material outside the GATE ST syllabus is labelled "Not in the GATE ST syllabus" wherever it appears. The two calculus refreshers in Chapter 1, topics 1.7 and 1.10, are the exception: each ends with a long practice set (44 and 56 questions), grouped by technique from warm-up to exam level. A topic counts as complete when it is marked as read and your best quiz score is at least 70%.</li>
<li>At the end of each chapter, take the chapter quiz: 15 to 40 questions across all its topics, at least a third of them from past GATE papers, none repeated from the topic quizzes.</li>
<li>Wrong answers go to the <a href="#/review">retry list</a>.</li>
</ul>

<h2>Quizzes and scoring</h2>
<p>Questions use the three GATE formats (see <a href="#/page/notation">Notation</a>). Submitting an answer locks it, marks it, and makes the solution available in a closed panel below the question. "Show solution" before answering also locks the question, and that question then scores zero in the current attempt. A quiz attempt has a score once every question has been answered or revealed; the latest and best scores are kept. "Start a new attempt" clears the answers but keeps the scores.</p>
<p>Every question names its origin. "GATE ST 2025, Q.__" marks a question from an official paper (Chapter 1 also uses official GATE MA and IIT JAM MS papers, labelled the same way), and its solution, labelled "Worked solution", is our own working, checked against the official key. "From" means the question is taken as published in an open textbook. "Adapted from" means the numbers or wording have been changed.</p>

<h2>Your data</h2>
<p>Progress is stored in this browser, on this device. If you connect sync on <a href="#/progress">Your progress and sync</a>, it is also kept in one private GitHub repository, so that your devices agree; that is the only thing the course ever sends. The same page exports a copy, imports one, or resets everything.</p>

<h2>How the content is checked</h2>
<p>Every quiz answer and every worked example is re-derived by hand and then checked a second way by computer: exact arithmetic with SymPy, distribution functions with SciPy, and simulation where it helps. The verification log in the project folder (<code>verification/</code>) records, for each item, the source, the answer, the method and the result. Theorem statements are compared against two listed sources, named at the end of each topic.</p>
`
});
