/*
 * syllabus.js — the GATE 2027 ST syllabus, split into numbered topics.
 * Checked against the official PDF on 2026-12-15:
 * https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/ST_GATE2027_Syllabus.pdf
 * A chapter appears as "Not yet written" until its lessons and quizzes are loaded.
 */
GST.setSyllabus([
  { n: 1, title: 'Calculus', topics: [
    { id: '1.1', title: 'Finite, countable and uncountable sets' },
    { id: '1.2', title: 'Sequences: convergence, boundedness, monotonicity, Cauchy criterion' },
    { id: '1.3', title: 'Series: convergence tests, alternating series, absolute and conditional convergence' },
    { id: '1.4', title: 'Power series and radius of convergence' },
    { id: '1.5', title: 'Limits, continuity, uniform continuity, monotone functions, differentiability' },
    { id: '1.6', title: "Rolle's, mean value and Taylor's theorems, L'Hôpital's rules, maxima and minima" },
    { id: '1.7', title: 'Riemann integration and improper integrals' },
    { id: '1.8', title: 'Functions of several variables: limits, continuity, partial and directional derivatives, gradient, total derivative' },
    { id: '1.9', title: "Multivariable Taylor's theorem, maxima, minima, saddle points, Lagrange multipliers" },
    { id: '1.10', title: 'Double and triple integrals and their applications' }
  ]},
  { n: 2, title: 'Matrix Theory', topics: [
    { id: '2.1', title: 'Subspaces of ℝⁿ and ℂⁿ, span, linear independence, basis, dimension' },
    { id: '2.2', title: 'Row and column space, rank, nullity, row reduced echelon form, linear systems' },
    { id: '2.3', title: 'Trace, determinant, inverse' },
    { id: '2.4', title: 'Inner products, Gram–Schmidt orthonormalization' },
    { id: '2.5', title: 'Eigenvalues, eigenvectors, characteristic polynomial, Cayley–Hamilton theorem' },
    { id: '2.6', title: 'Symmetric, skew-symmetric, Hermitian, skew-Hermitian, orthogonal and unitary matrices and their eigenvalues' },
    { id: '2.7', title: 'Change of basis, equivalence, similarity, diagonalizability' },
    { id: '2.8', title: 'Positive definite and semi-definite matrices, quadratic forms' },
    { id: '2.9', title: 'Singular value decomposition' }
  ]},
  { n: 3, title: 'Probability', topics: [
    { id: '3.1', title: 'Axioms and properties of probability', short: 'Axioms and properties' },
    { id: '3.2', title: "Conditional probability, Bayes' theorem, independence", short: 'Conditional probability, Bayes, independence' },
    { id: '3.3', title: 'Random variables, CDF, PMF and PDF', short: 'Random variables, CDF, PMF, PDF' },
    { id: '3.4', title: 'Expectation, variance and moments', short: 'Expectation, variance, moments' },
    { id: '3.5', title: 'Moment and probability generating functions, characteristic functions', short: 'Generating functions' },
    { id: '3.6', title: 'Quantiles and functions of a random variable', short: 'Quantiles, functions of a random variable' },
    { id: '3.7', title: 'Markov, Chebyshev and Jensen inequalities', short: 'Markov, Chebyshev, Jensen' }
  ]},
  { n: 4, title: 'Standard Univariate Distributions', topics: [
    { id: '4.1', title: 'Bernoulli, binomial, geometric, negative binomial' },
    { id: '4.2', title: 'Hypergeometric, discrete uniform, Poisson' },
    { id: '4.3', title: 'Continuous uniform, exponential, double exponential, Weibull' },
    { id: '4.4', title: 'Gamma, beta of the first and second kinds' },
    { id: '4.5', title: 'Normal and Cauchy' }
  ]},
  { n: 5, title: 'Joint Distributions', topics: [
    { id: '5.1', title: 'Joint CDF, PMF and PDF' },
    { id: '5.2', title: 'Marginal and conditional distributions, conditional expectation and moments' },
    { id: '5.3', title: 'Product moments, correlation, joint MGF, independence' },
    { id: '5.4', title: 'Functions of random vectors' },
    { id: '5.5', title: 'Order statistics: joint and marginal distributions' },
    { id: '5.6', title: 'Multinomial and bivariate normal distributions' },
    { id: '5.7', title: 'Central chi-square, t and F distributions' }
  ]},
  { n: 6, title: 'Convergence of Random Variables', topics: [
    { id: '6.1', title: 'Convergence in distribution, in probability, almost surely and in r-th mean, and how they relate' },
    { id: '6.2', title: "Slutsky's lemma" },
    { id: '6.3', title: 'Borel–Cantelli lemma' },
    { id: '6.4', title: 'Weak and strong laws of large numbers' },
    { id: '6.5', title: 'Central limit theorem for i.i.d. random variables' }
  ]},
  { n: 7, title: 'Stochastic Processes', topics: [
    { id: '7.1', title: 'Markov chains with finite and countable state space, n-step transition probabilities' },
    { id: '7.2', title: 'Classification of states' },
    { id: '7.3', title: 'Limiting behaviour, stationary distributions' },
    { id: '7.4', title: 'Poisson process' },
    { id: '7.5', title: 'Birth-and-death, pure-birth and pure-death processes' },
    { id: '7.6', title: 'Brownian motion and its basic properties' }
  ]},
  { n: 8, title: 'Estimation', topics: [
    { id: '8.1', title: 'Sufficiency, factorization theorem, minimal sufficiency' },
    { id: '8.2', title: 'Completeness, completeness of exponential families' },
    { id: '8.3', title: "Ancillary statistics, Basu's theorem and its applications" },
    { id: '8.4', title: 'Unbiasedness, UMVUE, Rao–Blackwell and Lehmann–Scheffé theorems' },
    { id: '8.5', title: 'Cramér–Rao inequality, consistent estimators' },
    { id: '8.6', title: 'Method of moments, maximum likelihood estimators and their properties' },
    { id: '8.7', title: 'Pivotal quantities, confidence intervals, coverage probability' }
  ]},
  { n: 9, title: 'Testing of Hypotheses', topics: [
    { id: '9.1', title: 'Neyman–Pearson lemma, most powerful tests' },
    { id: '9.2', title: 'Monotone likelihood ratio, UMP tests' },
    { id: '9.3', title: 'UMP unbiased tests, exponential families' },
    { id: '9.4', title: 'Likelihood ratio tests' },
    { id: '9.5', title: 'Large-sample tests' }
  ]},
  { n: 10, title: 'Non-parametric Statistics', topics: [
    { id: '10.1', title: 'Empirical distribution function and its properties' },
    { id: '10.2', title: 'Goodness of fit: chi-square and Kolmogorov–Smirnov tests' },
    { id: '10.3', title: 'Run, sign and Wilcoxon signed-rank tests' },
    { id: '10.4', title: 'Mann–Whitney U and Kruskal–Wallis tests' },
    { id: '10.5', title: 'Spearman and Kendall rank correlation' }
  ]},
  { n: 11, title: 'Multivariate Analysis', topics: [
    { id: '11.1', title: 'Multivariate normal distribution: properties, marginals and conditionals' },
    { id: '11.2', title: 'Maximum likelihood estimation of the mean vector and dispersion matrix' },
    { id: '11.3', title: 'Wishart distribution and its basic properties' },
    { id: '11.4', title: "Hotelling's T² test" },
    { id: '11.5', title: 'Multiple and partial correlation coefficients' }
  ]},
  { n: 12, title: 'Regression Analysis', topics: [
    { id: '12.1', title: 'Simple linear regression' },
    { id: '12.2', title: 'Multiple linear regression, R² and adjusted R²' },
    { id: '12.3', title: 'Distributions of quadratic forms, Fisher–Cochran theorem' },
    { id: '12.4', title: 'Gauss–Markov theorem' },
    { id: '12.5', title: 'Tests and confidence intervals for regression coefficients' }
  ]}
]);
