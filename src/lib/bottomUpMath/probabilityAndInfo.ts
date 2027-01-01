import type { PaperReference } from '../curriculum';
import { studyPack } from '../curriculumLesson';

const BLITZSTEIN_HWANG: PaperReference = {
  title: 'Introduction to Probability',
  authors: 'Joseph K. Blitzstein and Jessica Hwang',
  citation: 'Chapman and Hall/CRC (2nd ed., 2019)',
  sourceUrl: 'https://projects.iq.harvard.edu/stat110/home',
  relevantSections:
    'Chapters 1–10: Probability Spaces, Random Variables, Distributions, Expectation, and Limit Theorems'
};

const COVER_THOMAS: PaperReference = {
  title: 'Elements of Information Theory',
  authors: 'Thomas M. Cover and Joy A. Thomas',
  citation: 'Wiley-Interscience (2nd ed., 2006)',
  relevantSections:
    'Chapters 2–5: Entropy, Relative Entropy, Mutual Information, and Data Processing Inequality'
};

export const PROBABILITY_AND_INFO_PACK = studyPack(
  {
    id: 'probability-and-information',
    title: 'Probability theory, limit theorems, and information theory',
    subtitle:
      'Kolmogorov Axioms, Distributions, Chebyshev/Chernoff/LLN/CLT, and Shannon Entropy & KL Divergence',
    description:
      'Kolmogorov probability spaces, random variables, classical discrete/continuous distributions, moment-generating functions, tail inequalities, LLN/CLT, and Shannon entropy, KL divergence, and mutual information.',
    color: 'sage',
    symbol: 'ℍ',
    prerequisites: [
      'combinatorics-and-recurrences',
      'multivariable-calculus-odes',
      'complex-analysis-fourier'
    ]
  },
  145,
  [
    {
      id: 'L145-probability-spaces-random-variables',
      title: 'Probability Spaces, Random Variables, Expectation, and Variance',
      question:
        'How do Kolmogorov’s three axioms formalize chance, and why does expectation remain linear even for dependent variables?',
      prerequisites: ['L121-counting-bijections-pigeonhole', 'L136-riemann-integration-ftc'],
      durationMinutes: 50,
      reference: BLITZSTEIN_HWANG,
      formula: {
        name: 'Linearity of expectation and variance decomposition',
        expression: String.raw`\mathbb{E}[aX + bY] = a\mathbb{E}[X] + b\mathbb{E}[Y],\qquad \operatorname{Var}(X) = \mathbb{E}[X^2] - \mathbb{E}[X]^2`,
        context: 'Universal additivity of mean and second-moment characterization of dispersion'
      },
      extraFormulas: [
        {
          formulaName: 'Union bound and covariance identity',
          expression: String.raw`\mathbb{P}\left(\bigcup_{n=1}^\infty A_n\right) \le \sum_{n=1}^\infty \mathbb{P}(A_n),\qquad \operatorname{Var}(X+Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X,Y)`,
          source: BLITZSTEIN_HWANG.title,
          theoremOrEquation: 'Chapter 7: Subadditivity and variance of correlated sums'
        }
      ],
      overview:
        'Probability becomes rigorous measure theory once sample spaces $\\Omega$, event collections $\\mathcal{F}$, and probability measures $\\mathbb{P}$ satisfy three Kolmogorov axioms. Random variables map outcomes to real numbers, where linearity of expectation holds unconditionally (even under arbitrary dependence) while variance adds precisely when variables are uncorrelated.',
      theory: String.raw`### Kolmogorov axioms and event calculus

Specify an experiment by a triple $(\Omega, \mathcal{F}, \mathbb{P})$: a sample space $\Omega$ of outcomes, a collection of measurable events $\mathcal{F} \subseteq \mathcal{P}(\Omega)$ closed under complements and countable unions ($\sigma$-algebra), and a probability function $\mathbb{P} : \mathcal{F} \to \mathbb{R}$.

:::definition Kolmogorov Probability Space and Independence

1. $(\Omega, \mathcal{F}, \mathbb{P})$ is a **probability space** if:
   - (Nonnegativity) $\mathbb{P}(A) \ge 0$ for every $A \in \mathcal{F}$;
   - (Normalization) $\mathbb{P}(\Omega) = 1$;
   - (Countable additivity) For pairwise disjoint $A_1, A_2, \ldots \in \mathcal{F}$, $\mathbb{P}\left(\bigcup_{n=1}^\infty A_n\right) = \sum_{n=1}^\infty \mathbb{P}(A_n)$.
2. Events $A, B \in \mathcal{F}$ are **independent** if $\mathbb{P}(A \cap B) = \mathbb{P}(A)\mathbb{P}(B)$.
3. A **random variable** is a function $X : \Omega \to \mathbb{R}$ such that $\{X \le x\} \in \mathcal{F}$ for all $x \in \mathbb{R}$, with **cumulative distribution function (CDF)** $F_X(x) = \mathbb{P}(X \le x)$.

:::

:::lemma Derived Rules of Probability (Monotonicity, Union Bound, Continuity)

From the three axioms alone:
1. $\mathbb{P}(\varnothing) = 0$, $\mathbb{P}(A^c) = 1 - \mathbb{P}(A) \in [0, 1]$, and $A \subseteq B \implies \mathbb{P}(A) \le \mathbb{P}(B)$.
2. **Boole's Union Bound:** For any countable family $(A_n)$, $\mathbb{P}\left(\bigcup_{n=1}^\infty A_n\right) \le \sum_{n=1}^\infty \mathbb{P}(A_n)$.
3. **Continuity of Probability:** If $A_1 \subseteq A_2 \subseteq \cdots$, then $\mathbb{P}\left(\bigcup_{n=1}^\infty A_n\right) = \lim_{n\to\infty} \mathbb{P}(A_n)$.

:::proof

1. Since $\Omega = \Omega \cup \varnothing \cup \varnothing \cdots$ is disjoint, $1 = \mathbb{P}(\Omega) + \sum_{k=1}^\infty \mathbb{P}(\varnothing)$, forcing $\mathbb{P}(\varnothing) = 0$. Similarly $\Omega = A \sqcup A^c$ gives $1 = \mathbb{P}(A) + \mathbb{P}(A^c)$, and $A^c \in \mathcal{F}$ gives $\mathbb{P}(A) = 1 - \mathbb{P}(A^c) \le 1$. If $A \subseteq B$, $B = A \sqcup (B \setminus A)$ gives $\mathbb{P}(B) = \mathbb{P}(A) + \mathbb{P}(B \setminus A) \ge \mathbb{P}(A)$.
2. Define disjoint shells $B_1 = A_1$ and $B_n = A_n \setminus \bigcup_{k=1}^{n-1} A_k \subseteq A_n$ for $n \ge 2$. Since $\bigcup_{n=1}^\infty A_n = \bigsqcup_{n=1}^\infty B_n$, countable additivity and monotonicity (Part 1) give $\mathbb{P}(\bigcup A_n) = \sum_{n=1}^\infty \mathbb{P}(B_n) \le \sum_{n=1}^\infty \mathbb{P}(A_n)$.
3. Setting $B_1 = A_1$ and $B_n = A_n \setminus A_{n-1}$ for $n \ge 2$ gives $\mathbb{P}(\bigcup_{n=1}^\infty A_n) = \sum_{n=1}^\infty \mathbb{P}(B_n) = \lim_{N\to\infty} \sum_{n=1}^N \mathbb{P}(B_n) = \lim_{N\to\infty} \mathbb{P}(A_N)$. $\square$

:::

:::

:::theorem Expectation Linearity, Variance Identity, and Cauchy–Schwarz for Random Variables

Define $\mathbb{E}[X] = \sum_x x\,\mathbb{P}(X = x)$ (discrete) or $\int_{-\infty}^\infty x f_X(x)\,dx$ (continuous density $f_X$), when absolutely convergent. Let $\mu = \mathbb{E}[X]$ and $\operatorname{Var}(X) = \mathbb{E}[(X - \mu)^2]$.
1. **Linearity:** $\mathbb{E}[aX + bY] = a\mathbb{E}[X] + b\mathbb{E}[Y]$ holds without assuming independence.
2. **Variance and Covariance:** $\operatorname{Var}(X) = \mathbb{E}[X^2] - (\mathbb{E}[X])^2$, $\operatorname{Var}(aX + b) = a^2 \operatorname{Var}(X)$, and for $\operatorname{Cov}(X, Y) = \mathbb{E}[(X - \mathbb{E}[X])(Y - \mathbb{E}[Y])] = \mathbb{E}[XY] - \mathbb{E}[X]\mathbb{E}[Y]$, $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)$.
3. **Random-Variable Cauchy–Schwarz:** $(\mathbb{E}[|XY|])^2 \le \mathbb{E}[X^2] \mathbb{E}[Y^2]$.

:::proof

1. In the finite/countable discrete case (and analogously for integrals), partitioning $\Omega$ by pairs $(x, y)$ gives $\mathbb{E}[aX + bY] = \sum_{x,y} (ax + by)\mathbb{P}(X=x, Y=y) = a\sum_x x \sum_y \mathbb{P}(X=x,Y=y) + b\sum_y y \sum_x \mathbb{P}(X=x,Y=y) = a\mathbb{E}[X] + b\mathbb{E}[Y]$.
2. Expanding $(X - \mu)^2 = X^2 - 2\mu X + \mu^2$ and applying Part 1 gives $\mathbb{E}[(X - \mu)^2] = \mathbb{E}[X^2] - 2\mu\mathbb{E}[X] + \mu^2 = \mathbb{E}[X^2] - \mu^2$. Similarly $(X + Y - (\mu_X + \mu_Y))^2 = (X - \mu_X)^2 + (Y - \mu_Y)^2 + 2(X - \mu_X)(Y - \mu_Y)$, and taking $\mathbb{E}[\cdot]$ yields the sum variance formula.
3. For any $t \in \mathbb{R}$, $0 \le \mathbb{E}[(|X| - t|Y|)^2] = \mathbb{E}[X^2] - 2t\,\mathbb{E}[|XY|] + t^2 \mathbb{E}[Y^2]$. If $\mathbb{E}[Y^2] = 0$, taking $t \to \infty$ forces $\mathbb{E}[|XY|] = 0$. Otherwise setting $t = \mathbb{E}[|XY|]/\mathbb{E}[Y^2]$ gives $0 \le \mathbb{E}[X^2] - (\mathbb{E}[|XY|])^2/\mathbb{E}[Y^2]$. $\square$

:::

:::`,
      example: String.raw`### Indicator method for fixed points of a random permutation

Suppose $n$ hats are returned uniformly at random among $n$ guests (each permutation $\sigma \in S_n$ has probability $1/n!$). Let $X_i = \mathbf{1}_{\{\sigma(i) = i\}}$ be the indicator that guest $i$ gets their own hat, and $X = \sum_{i=1}^n X_i$ be the total fixed points. Although $X_1, \dots, X_n$ are *not* independent (if $n - 1$ guests match, the last one must too!), linearity gives $\mathbb{E}[X] = \sum_{i=1}^n \mathbb{P}(\sigma(i) = i) = \sum_{i=1}^n \frac{(n-1)!}{n!} = 1$, independent of $n$! Computing $\mathbb{E}[X_i X_j] = \frac{(n-2)!}{n!} = \frac{1}{n(n-1)}$ for $i \ne j$ similarly yields $\operatorname{Var}(X) = \mathbb{E}[X^2] - 1 = 1 + n(n-1)\frac{1}{n(n-1)} - 1 = 1$.`,
      exercise: String.raw`Write formal proofs for the following three fundamental probability identities.

**Exercise 1 — Tail-Sum Formula for Expectation.**
Let $X$ be a nonnegative random variable taking values in $\{0, 1, 2, \dots\}$. Prove carefully (justification via Fubini/Tonelli for nonnegative double sums) that
$$
\mathbb{E}[X] = \sum_{k=1}^\infty \mathbb{P}(X \ge k).
$$

:::hint
Write $n = \sum_{k=1}^\infty \mathbf{1}_{\{k \le n\}}$ and exchange the order of summation over $n \ge 1$ and $k \ge 1$.
:::

:::solution
**Formal Proof.**
For every integer $n \ge 0$, $n = \sum_{k=1}^n 1 = \sum_{k=1}^\infty \mathbf{1}_{\{k \le n\}}$. Expanding $\mathbb{E}[X]$ by definition:
$$
\mathbb{E}[X] = \sum_{n=0}^\infty n\,\mathbb{P}(X = n) = \sum_{n=1}^\infty \sum_{k=1}^\infty \mathbf{1}_{\{k \le n\}} \mathbb{P}(X = n).
$$
Because all summands are nonnegative, exchanging the order of summation (Tonelli's theorem for nonnegative sums; every partial inequality over finite $N, K$ is monotone) gives
$$
\mathbb{E}[X] = \sum_{k=1}^\infty \sum_{n=k}^\infty \mathbb{P}(X = n) = \sum_{k=1}^\infty \mathbb{P}(X \ge k),
$$
since $\{X \ge k\} = \bigsqcup_{n=k}^\infty \{X = n\}$ is a countable disjoint union. $\square$
:::

**Exercise 2 — Zero Covariance Does Not Imply Independence.**
Construct an explicit discrete random pair $(X, Y)$ with $\operatorname{Cov}(X, Y) = 0$ such that $X$ and $Y$ are *not* independent, and prove both claims rigorously.

:::hint
Take $X$ uniform on $\{-1, 0, 1\}$ and set $Y = X^2$.
:::

:::solution
**Formal Proof.**
Let $\Omega = \{-1, 0, 1\}$ with uniform probability $\mathbb{P}(\{-1\}) = \mathbb{P}(\{0\}) = \mathbb{P}(\{1\}) = 1/3$, and set $X(\omega) = \omega$, $Y(\omega) = \omega^2$. By symmetry of $X$,
$$
\mathbb{E}[X] = \frac{-1 + 0 + 1}{3} = 0, \qquad \mathbb{E}[XY] = \mathbb{E}[X^3] = \frac{(-1)^3 + 0 + 1^3}{3} = 0.
$$
Therefore $\operatorname{Cov}(X, Y) = \mathbb{E}[XY] - \mathbb{E}[X]\mathbb{E}[Y] = 0 - 0 = 0$.
However, $X$ and $Y$ are not independent: $\mathbb{P}(X = 0) = 1/3$ and $\mathbb{P}(Y = 1) = \mathbb{P}(X \in \{-1, 1\}) = 2/3$, so $\mathbb{P}(X = 0)\mathbb{P}(Y = 1) = 2/9 > 0$, whereas the event $\{X = 0 \land Y = 1\} = \varnothing$ has probability $0 \ne 2/9$. $\square$
:::

**Exercise 3 — Correlation Bound $|\rho(X, Y)| \le 1$ and Exact Equality Criterion.**
Suppose $X, Y$ have finite positive variances $\sigma_X^2 = \operatorname{Var}(X) > 0$, $\sigma_Y^2 = \operatorname{Var}(Y) > 0$, and define $\rho(X, Y) = \frac{\operatorname{Cov}(X, Y)}{\sigma_X \sigma_Y}$. Prove that $|\rho(X, Y)| \le 1$, and prove that $|\rho(X, Y)| = 1$ if and only if $Y = aX + b$ almost surely (with probability $1$) for constants $a \ne 0, b$.

:::hint
Standardize $\tilde{X} = (X - \mathbb{E}[X])/\sigma_X$, $\tilde{Y} = (Y - \mathbb{E}[Y])/\sigma_Y$, then compute $\operatorname{Var}(\tilde{Y} \mp \tilde{X}) = 2(1 \mp \rho)$. Note $\operatorname{Var}(Z) = 0 \iff \mathbb{P}(Z = \mathbb{E}[Z]) = 1$.
:::

:::solution
**Formal Proof.**
Define the standardized variables $\tilde{X} = \frac{X - \mathbb{E}[X]}{\sigma_X}$ and $\tilde{Y} = \frac{Y - \mathbb{E}[Y]}{\sigma_Y}$, both having mean $0$ and variance $1$, with $\mathbb{E}[\tilde{X}\tilde{Y}] = \rho(X, Y)$. For either sign $\pm$,
$$
0 \le \mathbb{E}[(\tilde{Y} \mp \tilde{X})^2] = \mathbb{E}[\tilde{Y}^2] + \mathbb{E}[\tilde{X}^2] \mp 2\mathbb{E}[\tilde{X}\tilde{Y}] = 2(1 \mp \rho).
$$
Thus $1 - \rho \ge 0$ and $1 + \rho \ge 0$, proving $|\rho(X, Y)| \le 1$.
Now if $|\rho| = 1$, choose the sign matching $\rho = \pm 1$; then $\mathbb{E}[(\tilde{Y} - \rho \tilde{X})^2] = 0$. Since $Z = (\tilde{Y} - \rho \tilde{X})^2 \ge 0$, Markov's argument ($\mathbb{P}(Z \ge \varepsilon) \le \mathbb{E}[Z]/\varepsilon = 0$ for all $\varepsilon = 1/k$, taking union over $k \in \mathbb{N}$ by countable subadditivity) implies $\mathbb{P}(\tilde{Y} = \rho \tilde{X}) = 1$, i.e., $Y = a X + b$ with probability $1$ where $a = \rho \sigma_Y / \sigma_X \ne 0$ and $b = \mathbb{E}[Y] - a\mathbb{E}[X]$. Conversely, if $Y = a X + b$ a.s. with $a \ne 0$, then $\sigma_Y = |a|\sigma_X$ and $\operatorname{Cov}(X, aX+b) = a\sigma_X^2$, giving $\rho = \operatorname{sgn}(a) = \pm 1$. $\square$
:::`,
      reflectionPrompts: [
        'In the hat-matching example, why does E[X] = 1 stay exact without assuming independence while Var(X) requires checking pairwise products E[X_i X_j]?',
        'Why is Exercise 1 so helpful for proving E[Geom(p)] = 1/p in two lines?'
      ]
    },
    {
      id: 'L146-classical-distributions',
      title: 'Classical Discrete & Continuous Distributions, Gaussians, and Moment Generating Functions',
      question:
        'Why do Bernoulli, Binomial, Poisson, Exponential, and Normal distributions recur everywhere, and how do MGFs identify distributions?',
      prerequisites: [
        'L145-probability-spaces-random-variables',
        'L139-multiple-gaussian-integrals',
        'L122-binomial-theorem-multinomial'
      ],
      durationMinutes: 55,
      reference: BLITZSTEIN_HWANG,
      formula: {
        name: 'Binomial, Poisson, Exponential, and Gaussian laws',
        expression: String.raw`M_{X+Y}(t) = M_X(t)M_Y(t)\;\text{ (independent)},\qquad f_{\mathcal{N}(\mu,\sigma^2)}(x) = \frac{1}{\sqrt{2\pi\sigma^2}} e^{-\frac{(x-\mu)^2}{2\sigma^2}}`,
        context: 'Multiplicativity of moment generating functions and exact Gaussian density normalization'
      },
      extraFormulas: [
        {
          formulaName: 'Poisson limit from Binomial',
          expression: String.raw`\lim_{n\to\infty} \binom{n}{k}\left(\frac{\lambda}{n}\right)^k \left(1 - \frac{\lambda}{n}\right)^{n-k} = e^{-\lambda}\frac{\lambda^k}{k!}`,
          source: BLITZSTEIN_HWANG.title,
          theoremOrEquation: 'Theorem 4.8.1: Law of rare events connecting Binomial and Poisson'
        }
      ],
      overview: String.raw`A handful of canonical probability distributions solve most modeling problems: Binomial counts $k$ independent successes, Poisson models rare arrivals as $n \to \infty$ with $np = \lambda$, Exponential describes memoryless waiting times, and the Normal (Gaussian) density arises by rotational invariance and limits of sums. Moment generating functions turn sums of independent random variables into ordinary multiplication.`,
      theory: String.raw`### Canonical discrete and continuous probability laws

Every continuous random variable $X$ with smooth CDF $F_X$ has **probability density function (PDF)** $f_X(x) = F_X'(x) \ge 0$ with $\int_{-\infty}^\infty f_X(x)\,dx = 1$, and $\mathbb{E}[g(X)] = \int_{-\infty}^\infty g(x) f_X(x)\,dx$.

:::definition Core Distributions and Moment Generating Functions (MGFs)

1. **Bernoulli($p$) & Binomial($n, p$):** $X = \sum_{i=1}^n B_i$ of $n$ independent $\mathbb{P}(B_i = 1) = p$ trials has $\mathbb{P}(X = k) = \binom{n}{k} p^k (1-p)^{n-k}$ ($0 \le k \le n$), $\mathbb{E}[X] = np$, $\operatorname{Var}(X) = np(1-p)$.
2. **Poisson($\lambda$) ($\lambda > 0$):** $\mathbb{P}(X = k) = e^{-\lambda}\frac{\lambda^k}{k!}$ ($k \ge 0$), $\mathbb{E}[X] = \operatorname{Var}(X) = \lambda$.
3. **Exponential($\lambda$) ($\lambda > 0$):** PDF $f(t) = \lambda e^{-\lambda t}$ ($t \ge 0$), CDF $1 - e^{-\lambda t}$, $\mathbb{E}[T] = 1/\lambda$, $\operatorname{Var}(T) = 1/\lambda^2$.
4. **Normal $\mathcal{N}(\mu, \sigma^2)$ ($\sigma > 0$):** PDF $\phi_{\mu,\sigma}(x) = \frac{1}{\sqrt{2\pi}\sigma} e^{-(x-\mu)^2/(2\sigma^2)}$, with $\mathbb{E}[X] = \mu$ and $\operatorname{Var}(X) = \sigma^2$.
5. **MGF:** $M_X(t) = \mathbb{E}[e^{tX}]$ (defined for $t$ in an open interval around $0$ where finite).

:::

:::lemma Properties of MGFs and Gaussian Normalization

1. Whenever $M_X(t)$ is finite on $(-\delta, \delta)$, $M_X^{(k)}(0) = \mathbb{E}[X^k]$, and if $X, Y$ are independent then $M_{X+Y}(t) = M_X(t) M_Y(t)$.
2. For standard normal $Z \sim \mathcal{N}(0, 1)$, $\int_{-\infty}^\infty \frac{1}{\sqrt{2\pi}} e^{-z^2/2}\,dz = 1$, $M_Z(t) = e^{t^2/2}$, $\mathbb{E}[Z] = 0$, and $\operatorname{Var}(Z) = 1$.

:::proof

1. Termwise differentiation of the power series $\mathbb{E}[\sum_{k=0}^\infty \frac{t^k X^k}{k!}]$ inside $(-\delta, \delta)$ (justified by dominated convergence / uniform bounds on $|t| \le \delta/2$) gives $M_X^{(k)}(0) = \mathbb{E}[X^k]$. For independent $X, Y$, $e^{tX}$ and $e^{tY}$ are independent, so $\mathbb{E}[e^{t(X+Y)}] = \mathbb{E}[e^{tX}e^{tY}] = \mathbb{E}[e^{tX}]\mathbb{E}[e^{tY}]$.
2. Substitute $z = \sqrt{2} x$ into $\int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi}$ (L139) to obtain $\int_{-\infty}^\infty e^{-z^2/2}\,dz = \sqrt{2\pi}$. Completing the square in the exponent gives
$$
M_Z(t) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^\infty e^{tz - z^2/2}\,dz = e^{t^2/2} \int_{-\infty}^\infty \frac{1}{\sqrt{2\pi}} e^{-(z-t)^2/2}\,dz = e^{t^2/2}.
$$
Expanding $e^{t^2/2} = 1 + 0\cdot t + \frac{1}{2}t^2 + \frac{1}{8}t^4 + \cdots$ and reading off coefficients of $t^k/k!$ yields $\mathbb{E}[Z] = 0$, $\mathbb{E}[Z^2] = 1$, hence $\operatorname{Var}(Z) = 1$ (and $\mathbb{E}[Z^{2m}] = (2m-1)!!$). $\square$

:::

:::

:::theorem Poisson Law of Rare Events and Closure Under Independent Sums

1. **Poisson Limit:** Fix $\lambda > 0$ and integer $k \ge 0$. If $X_n \sim \operatorname{Binomial}(n, p_n)$ with $n p_n \to \lambda$, then $\lim_{n\to\infty} \mathbb{P}(X_n = k) = e^{-\lambda}\frac{\lambda^k}{k!}$.
2. **Additivity:** If $X_1 \sim \mathcal{N}(\mu_1, \sigma_1^2)$ and $X_2 \sim \mathcal{N}(\mu_2, \sigma_2^2)$ are independent, then $X_1 + X_2 \sim \mathcal{N}(\mu_1 + \mu_2, \sigma_1^2 + \sigma_2^2)$ (and analogously independent $\operatorname{Pois}(\lambda_1) + \operatorname{Pois}(\lambda_2) \sim \operatorname{Pois}(\lambda_1 + \lambda_2)$).

:::proof

1. Set $\lambda_n = n p_n \to \lambda$. Expanding $\binom{n}{k} \left(\frac{\lambda_n}{n}\right)^k \left(1 - \frac{\lambda_n}{n}\right)^{n-k}$ gives
$$
\frac{\lambda_n^k}{k!} \left[\prod_{j=0}^{k-1} \left(1 - \frac{j}{n}\right)\right] \left(1 - \frac{\lambda_n}{n}\right)^{-k} \left(1 - \frac{\lambda_n}{n}\right)^n.
$$
As $n \to \infty$, $\lambda_n^k \to \lambda^k$, the finite product of $k$ factors $(1 - j/n) \to 1$, $(1 - \lambda_n/n)^{-k} \to 1$, and $\ln\left(1 - \frac{\lambda_n}{n}\right)^n = n \ln\left(1 - \frac{\lambda_n}{n}\right) = n\left(-\frac{\lambda_n}{n} + O(n^{-2})\right) \to -\lambda$, so $\left(1 - \frac{\lambda_n}{n}\right)^n \to e^{-\lambda}$.
2. If $X_i = \mu_i + \sigma_i Z_i$ with $Z_i \sim \mathcal{N}(0, 1)$, then $M_{X_i}(t) = e^{\mu_i t} M_{Z_i}(\sigma_i t) = \exp(\mu_i t + \frac{1}{2}\sigma_i^2 t^2)$. By Lemma 1, $M_{X_1 + X_2}(t) = \exp((\mu_1+\mu_2)t + \frac{1}{2}(\sigma_1^2+\sigma_2^2)t^2)$, which is the MGF of $\mathcal{N}(\mu_1+\mu_2, \sigma_1^2+\sigma_2^2)$ (since MGFs on an interval around $0$ uniquely determine the distribution; alternatively, verify directly via convolution of Gaussian densities). $\square$

:::

:::`,
      example: String.raw`### MGF of Binomial and Poisson distributions

For a single $\operatorname{Bernoulli}(p)$ trial $B$, $M_B(t) = (1 - p)e^{0} + p e^{t} = 1 - p + p e^t$. Thus for $X \sim \operatorname{Binomial}(n, p)$, independence gives $M_X(t) = (1 - p + p e^t)^n$. Substituting $p = \lambda/n$ and letting $n \to \infty$ gives $\left(1 + \frac{\lambda(e^t - 1)}{n}\right)^n \to \exp(\lambda(e^t - 1))$, which matches the direct Poisson($\lambda$) MGF: $\sum_{k=0}^\infty e^{-\lambda} \frac{(\lambda e^t)^k}{k!} = e^{-\lambda} e^{\lambda e^t} = \exp(\lambda(e^t - 1))$.`,
      exercise: String.raw`Complete three formal proofs covering Exponential memorylessness, Poisson sums, and Gaussian tail bounds.

**Exercise 1 — Memoryless Characterization of the Exponential Distribution.**
Let $T > 0$ be a continuous random variable with continuous survival function $S(t) = \mathbb{P}(T > t)$ on $[0, \infty)$ obeying the **memoryless property** $\mathbb{P}(T > s + t \mid T > s) = \mathbb{P}(T > t)$ for all $s, t \ge 0$, with $0 < S(1) < 1$. Prove rigorously that $T \sim \operatorname{Exponential}(\lambda)$ for $\lambda = -\ln S(1) > 0$.

:::hint
Rewrite the conditional probability as $S(s + t) = S(s) S(t)$. Deduce $S(m/n) = S(1)^{m/n}$ for all positive rationals $m/n$ (L71/L114), and extend to all real $t \ge 0$ by continuity or monotonicity of $S$.
:::

:::solution
**Formal Proof.**
By definition of conditional probability, $\mathbb{P}(T > s + t \mid T > s) = \frac{\mathbb{P}(T > s + t, T > s)}{\mathbb{P}(T > s)} = \frac{S(s+t)}{S(s)}$, so $S(s + t) = S(s) S(t)$ for all $s, t \ge 0$. Since $S(1) = e^{-\lambda}$ with $\lambda = -\ln S(1) > 0$, induction on $n \in \mathbb{N}$ gives $S(n) = S(1)^n = e^{-\lambda n}$. Next, for any integer $q \ge 1$, $S(1) = S(q \cdot \frac{1}{q}) = S(1/q)^q$, and since $S(1/q) > 0$ (otherwise $S(1) = 0$), $S(1/q) = S(1)^{1/q} = e^{-\lambda/q}$. By induction on $p \in \mathbb{N}$, $S(p/q) = S(1/q)^p = e^{-\lambda p/q}$ for every rational $r = p/q \in \mathbb{Q}_{\ge 0}$.
Finally, for any real $t \ge 0$, choose rational sequences $r_k \downarrow t$ and $q_k \uparrow t$ (or use continuity of $S$): since $S$ is non-increasing ($x \le y \implies \{T > y\} \subseteq \{T > x\} \implies S(y) \le S(x)$), $e^{-\lambda r_k} = S(r_k) \le S(t) \le S(q_k) = e^{-\lambda q_k}$. Letting $k \to \infty$ squeezes $S(t) = e^{-\lambda t}$, so $F_T(t) = 1 - e^{-\lambda t}$ and $T \sim \operatorname{Exponential}(\lambda)$. $\square$
:::

**Exercise 2 — Sum of Independent Poisson Random Variables (Direct Convolution Proof).**
Without using MGFs, prove directly from the Binomial Theorem (L122) that if $X \sim \operatorname{Pois}(\lambda_1)$ and $Y \sim \operatorname{Pois}(\lambda_2)$ are independent, then $X + Y \sim \operatorname{Pois}(\lambda_1 + \lambda_2)$, and furthermore determine the conditional distribution of $X$ given $X + Y = n$.

:::hint
Sum $\sum_{k=0}^n \mathbb{P}(X = k)\mathbb{P}(Y = n-k)$ and factor out $\frac{e^{-(\lambda_1 + \lambda_2)}}{n!}$.
:::

:::solution
**Formal Proof.**
For any integer $n \ge 0$, partitioning $\{X + Y = n\}$ over $X = k \in \{0,\dots,n\}$ and using independence gives
$$
\mathbb{P}(X + Y = n) = \sum_{k=0}^n \mathbb{P}(X = k)\mathbb{P}(Y = n - k) = \sum_{k=0}^n e^{-\lambda_1}\frac{\lambda_1^k}{k!} e^{-\lambda_2}\frac{\lambda_2^{n-k}}{(n-k)!}.
$$
Multiplying numerator and denominator by $n!$ and applying the Binomial Theorem (L122) yields
$$
\mathbb{P}(X + Y = n) = \frac{e^{-(\lambda_1 + \lambda_2)}}{n!} \sum_{k=0}^n \binom{n}{k} \lambda_1^k \lambda_2^{n-k} = e^{-(\lambda_1 + \lambda_2)} \frac{(\lambda_1 + \lambda_2)^n}{n!},
$$
so $X + Y \sim \operatorname{Pois}(\lambda_1 + \lambda_2)$. Dividing the $k$-th summand by $\mathbb{P}(X + Y = n)$ yields
$$
\mathbb{P}(X = k \mid X + Y = n) = \binom{n}{k} \left(\frac{\lambda_1}{\lambda_1 + \lambda_2}\right)^k \left(\frac{\lambda_2}{\lambda_1 + \lambda_2}\right)^{n-k},
$$
so $(X \mid X + Y = n) \sim \operatorname{Binomial}\left(n, \frac{\lambda_1}{\lambda_1 + \lambda_2}\right)$. $\square$
:::

**Exercise 3 — Mills' Ratio Gaussian Tail Bound.**
Let $Z \sim \mathcal{N}(0, 1)$. Prove rigorously that for every $t > 0$,
$$
\mathbb{P}(Z \ge t) \le \frac{1}{t \sqrt{2\pi}} e^{-t^2/2}, \qquad \text{and also (via Chernoff)} \quad \mathbb{P}(Z \ge t) \le e^{-t^2/2}.
$$

:::hint
For $x \ge t > 0$, note $1 \le x / t$, multiply by $e^{-x^2/2}$, and integrate $\frac{d}{dx}(-e^{-x^2/2}) = x e^{-x^2/2}$. For the second bound, evaluate $\mathbb{P}(Z \ge t) \le e^{-\theta t} \mathbb{E}[e^{\theta Z}] = e^{\theta^2/2 - \theta t}$ at $\theta = t$.
:::

:::solution
**Formal Proof.**
First, for all $x \ge t > 0$, we have $\frac{x}{t} \ge 1$, so $e^{-x^2/2} \le \frac{x}{t} e^{-x^2/2}$. Integrating from $t$ to $\infty$ gives
$$
\mathbb{P}(Z \ge t) = \frac{1}{\sqrt{2\pi}} \int_t^\infty e^{-x^2/2}\,dx \le \frac{1}{t\sqrt{2\pi}} \int_t^\infty x e^{-x^2/2}\,dx = \frac{1}{t\sqrt{2\pi}} \left[-e^{-x^2/2}\right]_t^\infty = \frac{1}{t\sqrt{2\pi}} e^{-t^2/2}.
$$
Notice this bound diverges as $t \to 0^+$. To get a bound valid for *all* $t > 0$, apply Markov's inequality to $e^{tZ} \ge 0$: for $Z \ge t > 0$, $e^{tZ} \ge e^{t^2}$, so
$$
\mathbb{P}(Z \ge t) \le e^{-t^2} \mathbb{E}[e^{tZ}] = e^{-t^2} M_Z(t) = e^{-t^2} e^{t^2/2} = e^{-t^2/2}. \quad \square
$$
:::`,
      reflectionPrompts: [
        'Why does Exercise 1 guarantee that the Exponential distribution is the UNIQUE continuous distribution without aging or history?',
        'Notice that M_Z(t) = e^{t^2/2} gave the tight Gaussian Chernoff bound in three lines; what goes wrong with MGFs for heavy-tailed distributions like Cauchy or Pareto?'
      ]
    },
    {
      id: 'L147-inequalities-lln-clt',
      title: 'Markov, Chebyshev, Chernoff, Law of Large Numbers, and Central Limit Theorem',
      question:
        'Why do empirical averages converge to the true mean, and why do fluctuations universally approach a Gaussian bell curve?',
      prerequisites: ['L146-classical-distributions', 'L144-fourier-series-transforms'],
      durationMinutes: 60,
      reference: BLITZSTEIN_HWANG,
      formula: {
        name: 'Chebyshev inequality, Weak LLN, and Central Limit Theorem',
        expression: String.raw`\mathbb{P}(|X - \mu| \ge \varepsilon) \le \frac{\operatorname{Var}(X)}{\varepsilon^2},\qquad \frac{\sum_{i=1}^n (X_i - \mu)}{\sigma\sqrt{n}} \xrightarrow{d} \mathcal{N}(0, 1)`,
        context:
          'Polynomial variance decay of sample means and Gaussian universality via characteristic functions'
      },
      extraFormulas: [
        {
          formulaName: 'Chernoff–Hoeffding exponential tail bound',
          expression: String.raw`\mathbb{P}(X \ge a) \le \inf_{t > 0} e^{-ta} M_X(t)`,
          source: BLITZSTEIN_HWANG.title,
          theoremOrEquation: 'Chapter 10: Exponential concentration from moment generating functions'
        }
      ],
      overview:
        'Probability becomes predictive via concentration and limit theorems. Markov’s and Chebyshev’s inequalities turn finite variance into exact $\\sigma^2/(n\\varepsilon^2)$ convergence of empirical means (Weak Law of Large Numbers), while Chernoff bounds sharpen tail decay from inverse polynomial to exponential. Zooming in by $\\sqrt{n}$ turns the Fourier characteristic function of any finite-variance i.i.d. sum into $e^{-t^2/2}$—proving the Central Limit Theorem.',
      theory: String.raw`### Concentration hierarchy: Markov, Chebyshev, and Chernoff

Three inequalities convert moments into quantitative tail bounds $\mathbb{P}(X \ge a)$, trading stronger moment assumptions for exponentially tighter bounds.

:::definition Characteristic Function and Convergence in Probability / Distribution

1. The **characteristic function** of a real random variable $X$ is the Fourier transform of its law: $\varphi_X(t) = \mathbb{E}[e^{i t X}] = \mathbb{E}[\cos(tX)] + i\,\mathbb{E}[\sin(tX)]$ ($t \in \mathbb{R}$). Notice $|\varphi_X(t)| \le 1$ exists for *every* random variable!
2. $Y_n \xrightarrow{p} c$ (**in probability**) if $\forall \varepsilon > 0,\; \lim_{n\to\infty}\mathbb{P}(|Y_n - c| \ge \varepsilon) = 0$.
3. $Y_n \xrightarrow{d} Y$ (**in distribution**) if $\lim_{n\to\infty} F_{Y_n}(x) = F_Y(x)$ at every continuity point $x$ of $F_Y$ (equivalently by Lévy's Continuity Theorem, $\varphi_{Y_n}(t) \to \varphi_Y(t)$ pointwise for all $t \in \mathbb{R}$).

:::

:::lemma Markov, Chebyshev, and Chernoff Inequalities

1. **Markov:** If $Y \ge 0$ and $a > 0$, then $\mathbb{P}(Y \ge a) \le \frac{\mathbb{E}[Y]}{a}$.
2. **Chebyshev:** If $\mu = \mathbb{E}[X]$ and $\sigma^2 = \operatorname{Var}(X) < \infty$, then $\forall \varepsilon > 0$, $\mathbb{P}(|X - \mu| \ge \varepsilon) \le \frac{\sigma^2}{\varepsilon^2}$.
3. **Chernoff:** For any random variable $X$ and $a \in \mathbb{R}$, $\mathbb{P}(X \ge a) \le \inf_{t > 0} e^{-ta} \mathbb{E}[e^{tX}]$.

:::proof

1. Since $Y \ge 0$, the pointwise inequality $a\,\mathbf{1}_{\{Y \ge a\}} \le Y$ holds everywhere on $\Omega$. Taking expectations and using $\mathbb{E}[\mathbf{1}_A] = \mathbb{P}(A)$ yields $a\,\mathbb{P}(Y \ge a) \le \mathbb{E}[Y]$.
2. Set $Y = (X - \mu)^2 \ge 0$ and $a = \varepsilon^2 > 0$. Because $\{|X - \mu| \ge \varepsilon\} = \{(X-\mu)^2 \ge \varepsilon^2\}$, Markov's inequality immediately yields $\mathbb{P}(|X-\mu| \ge \varepsilon) \le \mathbb{E}[(X-\mu)^2]/\varepsilon^2 = \sigma^2/\varepsilon^2$.
3. For every $t > 0$, $x \mapsto e^{tx}$ is strictly increasing and positive, so $\{X \ge a\} = \{e^{tX} \ge e^{ta}\}$. Applying Markov to $Y = e^{tX}$ yields $\mathbb{P}(X \ge a) \le e^{-ta}\mathbb{E}[e^{tX}]$, and taking the infimum over $t > 0$ gives the tightest bound. $\square$

:::

:::

:::theorem Weak Law of Large Numbers (WLLN) and Central Limit Theorem (CLT)

Let $X_1, X_2, \ldots$ be i.i.d. random variables with mean $\mu$ and finite variance $\sigma^2 \in (0, \infty)$, and let $\overline{X}_n = \frac{1}{n}\sum_{i=1}^n X_i$.
1. **Weak Law of Large Numbers:** $\overline{X}_n \xrightarrow{p} \mu$ as $n \to \infty$; explicitly, $\mathbb{P}(|\overline{X}_n - \mu| \ge \varepsilon) \le \frac{\sigma^2}{n \varepsilon^2}$.
2. **Central Limit Theorem (Characteristic Function Limit):** Set $S_n = \frac{\sum_{i=1}^n (X_i - \mu)}{\sigma \sqrt{n}}$. Then $\lim_{n\to\infty} \varphi_{S_n}(t) = e^{-t^2/2} = \varphi_{\mathcal{N}(0, 1)}(t)$ for every $t \in \mathbb{R}$, so by Lévy's Continuity Theorem, $S_n \xrightarrow{d} \mathcal{N}(0, 1)$.

:::proof

1. By linearity (L145), $\mathbb{E}[\overline{X}_n] = \frac{1}{n}\sum_{i=1}^n \mu = \mu$. By pairwise independence, $\operatorname{Cov}(X_i, X_j) = 0$ for $i \ne j$, so $\operatorname{Var}(\overline{X}_n) = \frac{1}{n^2}\sum_{i=1}^n \operatorname{Var}(X_i) = \frac{\sigma^2}{n}$. Applying Chebyshev's inequality to $\overline{X}_n$ gives $\mathbb{P}(|\overline{X}_n - \mu| \ge \varepsilon) \le \frac{\sigma^2}{n\varepsilon^2} \xrightarrow{n\to\infty} 0$.
2. Define standardized $Y_i = (X_i - \mu)/\sigma$, which are i.i.d. with $\mathbb{E}[Y_i] = 0$ and $\mathbb{E}[Y_i^2] = 1$. Fix $t \in \mathbb{R}$ and note $S_n = \frac{1}{\sqrt{n}}\sum_{i=1}^n Y_i$. By independence,
$$
\varphi_{S_n}(t) = \mathbb{E}\left[\prod_{k=1}^n e^{i (t/\sqrt{n}) Y_k}\right] = \left(\varphi_{Y_1}\!\left(\frac{t}{\sqrt{n}}\right)\right)^n.
$$
By second-order Taylor expansion with bound $|e^{i\theta} - (1 + i\theta - \frac{\theta^2}{2})| \le \min(\frac{|\theta|^3}{6}, \theta^2)$ (integrating the complex exponential remainder L137/L141): substituting $\theta = \frac{t}{\sqrt{n}} Y_1$ and taking expectations (since $\mathbb{E}[Y_1] = 0$ and $\mathbb{E}[Y_1^2] = 1$) shows
$$
\varphi_{Y_1}\!\left(\frac{t}{\sqrt{n}}\right) = 1 - \frac{t^2}{2n} + o\!\left(\frac{1}{n}\right) \quad \text{as } n \to \infty,
$$
because $n \cdot \mathbb{E}\!\left[\min\!\left(\frac{|t|^3 |Y_1|^3}{6 n^{3/2}}, \frac{t^2 Y_1^2}{n}\right)\right] = \mathbb{E}\!\left[\min\!\left(\frac{|t|^3 |Y_1|^3}{6 \sqrt{n}}, t^2 Y_1^2\right)\right] \to 0$ as $n \to \infty$ (splitting at $|Y_1| \le R$ vs $|Y_1| > R$ since $\mathbb{E}[Y_1^2] = 1 < \infty$). Hence $\left(1 - \frac{t^2}{2n} + o(n^{-1})\right)^n \to e^{-t^2/2} = \varphi_{\mathcal{N}(0, 1)}(t)$. $\square$

:::

:::`,
      example: String.raw`### Polynomial vs. exponential sample complexity in coin-bias estimation

Suppose $X_1, \dots, X_n \sim \operatorname{Bernoulli}(p)$ independently, and we estimate $p$ by $\overline{X}_n$ within $\varepsilon = 0.01$ with failure probability $\le \delta = 0.01$. Since $\operatorname{Var}(X_i) = p(1-p) \le 1/4$, Chebyshev guarantees failure $\le \frac{1/4}{n \varepsilon^2} \le \delta$ at $n = 250{,}000$ samples ($O(1/(\delta\varepsilon^2))$). By contrast, Hoeffding's lemma gives $M_{X_i - p}(t) \le e^{t^2/8}$ (Chernoff bound), yielding $\mathbb{P}(|\overline{X}_n - p| \ge \varepsilon) \le 2e^{-2n\varepsilon^2}$, which requires only $n \ge \frac{\ln(2/\delta)}{2\varepsilon^2} \approx 26{,}492$ samples ($O(\varepsilon^{-2}\ln(1/\delta))$—exponentially better in $1/\delta$!).`,
      exercise: String.raw`Complete three formal proofs on concentration inequalities, Hoeffding's lemma, and when WLLN fails.

**Exercise 1 — Hoeffding’s Lemma on Bounded Random Variables.**
Let $X$ satisfy $\mathbb{E}[X] = 0$ and $a \le X \le b$.
(a) Prove that $\operatorname{Var}(X) \le \frac{(b - a)^2}{4}$.
(b) Prove **Hoeffding's Lemma**: $\mathbb{E}[e^{tX}] \le e^{t^2(b-a)^2/8}$ for all $t \in \mathbb{R}$, and deduce Hoeffding's inequality $\mathbb{P}\left(\sum_{i=1}^n (X_i - \mathbb{E}[X_i]) \ge \varepsilon\right) \le \exp\left(-\frac{2\varepsilon^2}{\sum_{i=1}^n (b_i - a_i)^2}\right)$.

:::hint
In (a), shift by midpoint $m = (a+b)/2$ so $|X - m| \le (b-a)/2$ and use $\operatorname{Var}(X) \le \mathbb{E}[(X-m)^2]$. In (b), set $\psi(t) = \ln \mathbb{E}[e^{tX}]$, verify $\psi(0) = \psi'(0) = 0$ and $\psi''(t)$ is the variance of a tilted distribution still supported in $[a, b]$, so $\psi''(t) \le (b-a)^2/4$, and apply Taylor's theorem (L137)!
:::

:::solution
**Formal Proof.**
(a) Let $m = \frac{a+b}{2}$. Because $a \le X \le b$, $|X - m| \le \frac{b-a}{2}$, so $(X - m)^2 \le \frac{(b-a)^2}{4}$. Since $\mathbb{E}[X] = 0$ minimizes $\mathbb{E}[(X - c)^2]$,
$$
\operatorname{Var}(X) = \mathbb{E}[X^2] \le \mathbb{E}[(X - m)^2] \le \frac{(b - a)^2}{4}.
$$
(b) Define $\psi(t) = \ln \mathbb{E}[e^{tX}]$. Because $X$ is bounded, differentiation under the expectation yields $\psi'(t) = \frac{\mathbb{E}[X e^{tX}]}{\mathbb{E}[e^{tX}]}$ and
$$
\psi''(t) = \frac{\mathbb{E}[X^2 e^{tX}]}{\mathbb{E}[e^{tX}]} - \left(\frac{\mathbb{E}[X e^{tX}]}{\mathbb{E}[e^{tX}]}\right)^2.
$$
Recognizing $p_t(dx) = \frac{e^{tx}}{\mathbb{E}[e^{tX}]} \mathbb{P}(dx)$ as a valid probability measure still supported in $[a, b]$, $\psi''(t) = \operatorname{Var}_{p_t}(X) \le \frac{(b-a)^2}{4}$ by Part (a). Notice $\psi(0) = \ln 1 = 0$ and $\psi'(0) = \mathbb{E}[X] = 0$. By Taylor's theorem with Lagrange remainder at $0$ (L137), for some $\xi$ between $0$ and $t$,
$$
\psi(t) = \psi(0) + \psi'(0) t + \frac{\psi''(\xi)}{2} t^2 \le \frac{(b-a)^2}{8} t^2 \implies \mathbb{E}[e^{tX}] \le e^{t^2(b-a)^2/8}.
$$
For independent $X_i \in [a_i, b_i]$, centering $Y_i = X_i - \mathbb{E}[X_i]$ shifts $[a_i, b_i]$ by $-\mathbb{E}[X_i]$ leaving width $b_i - a_i$ unchanged; Chernoff gives for any $t > 0$:
$$
\mathbb{P}\left(\sum_{i=1}^n Y_i \ge \varepsilon\right) \le e^{-t\varepsilon} \prod_{i=1}^n \mathbb{E}[e^{t Y_i}] \le \exp\left(-t\varepsilon + \frac{t^2}{8}\sum_{i=1}^n (b_i - a_i)^2\right).
$$
Minimizing the quadratic in $t$ at $t^* = \frac{4\varepsilon}{\sum_{i=1}^n (b_i - a_i)^2} > 0$ produces $\exp\left(-\frac{2\varepsilon^2}{\sum_{i=1}^n (b_i - a_i)^2}\right)$. $\square$
:::

**Exercise 2 — Jensen's Inequality and Second-Moment Lower Bound (Paley–Zygmund).**
Let $Z \ge 0$ have $0 < \mathbb{E}[Z^2] < \infty$ and $\mathbb{E}[Z] > 0$. Prove the **Paley–Zygmund inequality**: for every $\theta \in [0, 1]$,
$$
\mathbb{P}(Z > \theta\,\mathbb{E}[Z]) \ge (1 - \theta)^2 \frac{\mathbb{E}[Z]^2}{\mathbb{E}[Z^2]}; \qquad \text{in particular } \mathbb{P}(Z > 0) \ge \frac{\mathbb{E}[Z]^2}{\mathbb{E}[Z^2]}.
$$

:::hint
Split $Z = Z\,\mathbf{1}_{\{Z \le \theta\mathbb{E}[Z]\}} + Z\,\mathbf{1}_{\{Z > \theta\mathbb{E}[Z]\}}$ and apply Cauchy–Schwarz (L145) to the second term!
:::

:::solution
**Formal Proof.**
Decompose $\mathbb{E}[Z] = \mathbb{E}[Z\,\mathbf{1}_{\{Z \le \theta\mathbb{E}[Z]\}}] + \mathbb{E}[Z\,\mathbf{1}_{\{Z > \theta\mathbb{E}[Z]\}}]$. The first term is bounded above by $\theta\,\mathbb{E}[Z]\,\mathbb{P}(Z \le \theta\mathbb{E}[Z]) \le \theta\,\mathbb{E}[Z]$. Applying Cauchy–Schwarz (L145) to $X = Z$ and $Y = \mathbf{1}_{\{Z > \theta\mathbb{E}[Z]\}}$ bounds the second term above by
$$
\sqrt{\mathbb{E}[Z^2]\,\mathbb{E}[\mathbf{1}_{\{Z > \theta\mathbb{E}[Z]\}}^2]} = \sqrt{\mathbb{E}[Z^2]\,\mathbb{P}(Z > \theta\mathbb{E}[Z])}.
$$
Hence $(1 - \theta)\mathbb{E}[Z] \le \sqrt{\mathbb{E}[Z^2]\,\mathbb{P}(Z > \theta\mathbb{E}[Z])}$. Squaring both non-negative sides and dividing by $\mathbb{E}[Z^2]$ gives the inequality; setting $\theta = 0$ yields $\mathbb{P}(Z > 0) \ge \mathbb{E}[Z]^2/\mathbb{E}[Z^2]$. $\square$
:::

**Exercise 3 — Failure of WLLN and CLT for the Cauchy Distribution.**
Let $X_1, X_2, \dots$ be i.i.d. Cauchy random variables with density $f(x) = \frac{1}{\pi(1 + x^2)}$ on $\mathbb{R}$. Prove via the characteristic function $\varphi_{X_1}(t) = \int_{-\infty}^\infty \frac{e^{itx}}{\pi(1+x^2)}\,dx = e^{-|t|}$ (accepting this Fourier pair, which inverts $\int_{-\infty}^\infty e^{-|x|} e^{-2\pi i x \xi} dx = \frac{2}{1 + 4\pi^2 \xi^2}$!) that the sample mean $\overline{X}_n = \frac{1}{n}\sum_{k=1}^n X_k$ has the *exact same* Cauchy distribution for every $n \ge 1$, so $\overline{X}_n$ fails both WLLN and CLT.

:::hint
Compute $\varphi_{\overline{X}_n}(t) = (\varphi_{X_1}(t/n))^n$ directly and compare to $\varphi_{X_1}(t)$.
:::

:::solution
**Formal Proof.**
First note that $\mathbb{E}[|X_1|] = \frac{2}{\pi}\int_0^\infty \frac{x}{1+x^2}\,dx = \left[\frac{1}{\pi}\ln(1+x^2)\right]_0^\infty = +\infty$, so Cauchy has neither a finite mean nor a finite variance. Using independence of $X_1, \dots, X_n$ and $\varphi_{X_1}(u) = e^{-|u|}$, the characteristic function of $\overline{X}_n$ at any $t \in \mathbb{R}$ is
$$
\varphi_{\overline{X}_n}(t) = \mathbb{E}\left[\prod_{k=1}^n e^{i (t/n) X_k}\right] = \left(\varphi_{X_1}\!\left(\frac{t}{n}\right)\right)^n = \left(e^{-|t|/n}\right)^n = e^{-|t|} = \varphi_{X_1}(t).
$$
Because the characteristic function (Fourier transform of a probability distribution) uniquely determines the distribution, $\overline{X}_n \sim \operatorname{Cauchy}(0, 1)$ for every $n \ge 1$. Hence $\mathbb{P}(|\overline{X}_n| > 1) = \frac{2}{\pi}\int_1^\infty \frac{dx}{1+x^2} = \frac{1}{2}$ never goes to $0$ (violating WLLN), and rescaling by $\sqrt{n}$ causes $\varphi_{\sqrt{n}\overline{X}_n}(t) = e^{-\sqrt{n}|t|} \to \mathbf{1}_{\{t=0\}}$, violating Gaussian convergence. $\square$
:::`,
      reflectionPrompts: [
        'In Exercise 1, why did tilting the measure by e^{tX} / E[e^{tX}] stay inside the original support [a, b] and preserve the 1/4 variance bound?',
        'Why do characteristic functions handle heavy-tailed distributions like Cauchy cleanly when MGFs diverge for every t != 0?'
      ]
    },
    {
      id: 'L148-entropy-mutual-information',
      title: 'Shannon Entropy, Relative Entropy (KL), and Mutual Information',
      question:
        'How is missing information measured uniquely, why is KL divergence always nonnegative, and why can processing never create mutual information?',
      prerequisites: ['L145-probability-spaces-random-variables', 'L115-elementary-functions-algebra'],
      durationMinutes: 55,
      reference: COVER_THOMAS,
      formula: {
        name: 'Shannon entropy, Gibbs inequality, and mutual information',
        expression: String.raw`H(X) = -\sum_{x} p(x)\log_2 p(x),\qquad D_{\mathrm{KL}}(p\|q) = \sum_x p(x)\log_2\frac{p(x)}{q(x)} \ge 0,\qquad I(X;Y) = D_{\mathrm{KL}}(p_{X,Y}\|p_X p_Y)`,
        context: 'Exact additivity of uncertainty, nonnegativity of relative entropy, and dependence measure'
      },
      extraFormulas: [
        {
          formulaName: 'Chain rule and Data Processing Inequality',
          expression: String.raw`H(X, Y) = H(X) + H(Y \mid X),\qquad X \to Y \to Z \implies I(X; Z) \le I(X; Y)`,
          source: COVER_THOMAS.title,
          theoremOrEquation: 'Theorem 2.8.1: Markov post-processing can never increase mutual information'
        }
      ],
      overview: String.raw`Information theory quantifies uncertainty and statistical divergence axiomatically. Shannon entropy $H(X)$ measures the expected bits needed to encode samples from $p(x)$, KL divergence $D_{\mathrm{KL}}(p \| q) \ge 0$ (Gibbs’ inequality) bounds $H(X) \le \log_2 |\mathcal{X}|$ and powers statistical distinguishability, and mutual information $I(X; Y) = H(X) - H(X \mid Y)$ cannot increase along any Markov chain.`,
      theory: String.raw`### Shannon entropy, conditional entropy, and KL divergence

Throughout, adopt the continuous convention $0 \log_2 0 = 0$ (since $\lim_{t \to 0^+} t \log_2 t = 0$), and assume logarithms are base $2$ (bits) or natural $\ln$ (nats; inequalities hold identically up to $\ln 2$).

:::definition Shannon Entropy, Conditional Entropy, KL Divergence, and Mutual Information

Let $(X, Y)$ take values in finite sets $\mathcal{X} \times \mathcal{Y}$ with joint law $p(x, y)$ and marginals $p(x), p(y)$:
1. **Entropy:** $H(X) = -\sum_{x \in \mathcal{X}} p(x) \log_2 p(x)$.
2. **Conditional Entropy:** $H(Y \mid X) = \sum_{x \in \mathcal{X}} p(x) H(Y \mid X = x) = -\sum_{x, y} p(x, y) \log_2 p(y \mid x)$.
3. **Kullback–Leibler Divergence:** For distributions $p, q$ on $\mathcal{X}$ with $p(x) > 0 \implies q(x) > 0$,
$$
D_{\mathrm{KL}}(p \| q) = \sum_{x : p(x) > 0} p(x) \log_2 \frac{p(x)}{q(x)}.
$$
4. **Mutual Information:** $I(X; Y) = H(X) - H(X \mid Y) = D_{\mathrm{KL}}(p_{X, Y} \| p_X \otimes p_Y)$.

:::

:::lemma Jensen's Inequality and Gibbs' Nonnegativity of KL Divergence

1. **Jensen's Inequality:** If $f : I \to \mathbb{R}$ is strictly concave ($f''(u) < 0$) and $X$ takes values in $I$, then $\mathbb{E}[f(X)] \le f(\mathbb{E}[X])$, with equality iff $X = \mathbb{E}[X]$ almost surely.
2. **Gibbs' Inequality:** For any distributions $p, q$ on finite $\mathcal{X}$, $D_{\mathrm{KL}}(p \| q) \ge 0$, with equality if and only if $p(x) = q(x)$ for all $x \in \mathcal{X}$.

:::proof

1. Let $\mu = \mathbb{E}[X] \in I$ and pick a supporting tangent line $L(x) = f(\mu) + m(x - \mu)$ with $m = f'(\mu)$ (or left/right slope). By strict concavity, $f(x) \le L(x)$ for all $x \in I$, with strict inequality whenever $x \ne \mu$. Taking expectations yields $\mathbb{E}[f(X)] \le f(\mu) + m(\mathbb{E}[X] - \mu) = f(\mathbb{E}[X])$. If equality holds, $\mathbb{E}[L(X) - f(X)] = 0$ with $L(X) - f(X) \ge 0$, forcing $X = \mu$ a.s.
2. Equivalently using $\ln u \le u - 1$ (with equality iff $u = 1$; since $(\ln u)'' = -1/u^2 < 0$), let $S = \{x : p(x) > 0\}$. Then
$$
-\ln 2 \cdot D_{\mathrm{KL}}(p \| q) = \sum_{x \in S} p(x) \ln \frac{q(x)}{p(x)} \le \sum_{x \in S} p(x)\left(\frac{q(x)}{p(x)} - 1\right) = \sum_{x \in S} q(x) - \sum_{x \in S} p(x) \le 1 - 1 = 0.
$$
Thus $D_{\mathrm{KL}}(p \| q) \ge 0$. Equality forces both $\sum_{x\in S} q(x) = 1$ (so $q(x) = 0$ outside $S$) and $\frac{q(x)}{p(x)} = 1$ on $S$, i.e., $p \equiv q$. $\square$

:::

:::

:::theorem Maximum Entropy, Chain Rule, Conditioning Reduces Entropy, and Data Processing

1. **Bounds:** $0 \le H(X) \le \log_2 |\mathcal{X}|$, with $H(X) = \log_2 |\mathcal{X}|$ iff $X$ is uniform and $H(X) = 0$ iff $X$ is deterministic.
2. **Chain Rules:** $H(X, Y) = H(X) + H(Y \mid X)$ and $I(X; Y, Z) = I(X; Z) + I(X; Y \mid Z)$.
3. **Conditioning Cannot Increase Entropy:** $I(X; Y) = H(X) - H(X \mid Y) \ge 0$, with equality iff $X \perp Y$.
4. **Data Processing Inequality:** If $X \to Y \to Z$ forms a Markov chain ($X \perp Z \mid Y$, so $I(X; Z \mid Y) = 0$), then $I(X; Z) \le I(X; Y)$.

:::proof

1. Clearly $-p(x)\log_2 p(x) \ge 0$, vanishing iff $p(x) \in \{0, 1\}$, so $H(X) = 0 \iff X$ is constant a.s. Comparing $p$ against uniform $u(x) = 1/|\mathcal{X}|$ via Gibbs' inequality yields $0 \le D_{\mathrm{KL}}(p \| u) = \log_2 |\mathcal{X}| - H(X)$, with equality iff $p \equiv u$.
2. Expand $-\sum_{x, y} p(x, y)\log_2(p(x)p(y \mid x)) = -\sum_x p(x)\log_2 p(x) - \sum_{x,y} p(x,y)\log_2 p(y \mid x) = H(X) + H(Y \mid X)$. Applying the chain rule inside $I(X; Y, Z) = H(Y, Z) - H(Y, Z \mid X)$ yields $I(X; Z) + I(X; Y \mid Z)$.
3. Since $H(X) - H(X \mid Y) = \sum_{x,y} p(x, y)\log_2 \frac{p(x, y)}{p(x)p(y)} = D_{\mathrm{KL}}(p_{X, Y} \| p_X \otimes p_Y)$, Gibbs' inequality proves $I(X; Y) \ge 0$ with equality iff $p(x, y) = p(x)p(y)$ everywhere.
4. Expand $I(X; Y, Z)$ in two orders using Part 2:
$$
I(X; Z) + I(X; Y \mid Z) = I(X; Y, Z) = I(X; Y) + I(X; Z \mid Y).
$$
By the Markov property, conditioned on $Y = y$, $X$ and $Z$ are independent, so $I(X; Z \mid Y) = 0$ by Part 3. Because $I(X; Y \mid Z) \ge 0$, we conclude $I(X; Z) \le I(X; Y)$. $\square$

:::

:::`,
      example: String.raw`### Binary symmetric channel capacity via conditioning & Gibbs

Let $X \in \{0, 1\}$ with $\mathbb{P}(X = 1) = q$, pass through a channel flipping each bit independently with probability $p \in (0, 1)$ to produce $Y = X \oplus Z$ ($Z \sim \operatorname{Bernoulli}(p)$ independent of $X$). Given $X = x$, the uncertainty in $Y$ is solely $Z$: $H(Y \mid X = x) = H(p) = -p\log_2 p - (1-p)\log_2(1-p)$. Hence
$$
I(X; Y) = H(Y) - H(Y \mid X) = H(Y) - H(p) \le 1 - H(p),
$$
with equality when $X \sim \operatorname{Bernoulli}(1/2)$, forcing marginal $Y \sim \operatorname{Bernoulli}(1/2)$ ($H(Y) = 1$). No encoding can send more than $1 - H(p)$ bits per channel use!`,
      exercise: String.raw`Prove the following three fundamental theorems of classical information theory.

**Exercise 1 — Fano’s Inequality (Information Lower Bound on Error Probability).**
Suppose $X \in \mathcal{X}$ ($|\mathcal{X}| \ge 2$) is estimated by $\hat{X} = g(Y)$ with error probability $P_e = \mathbb{P}(\hat{X} \ne X)$. Prove **Fano's inequality**:
$$
H(X \mid Y) \le H_2(P_e) + P_e \log_2(|\mathcal{X}| - 1),
$$
where $H_2(t) = -t\log_2 t - (1-t)\log_2(1-t)$ is the binary entropy function.

:::hint
Define the error indicator $E = \mathbf{1}_{\{\hat{X} \ne X\}}$. Expand $H(E, X \mid Y)$ two ways via the chain rule: first $H(X \mid Y) + H(E \mid X, Y)$, second $H(E \mid Y) + H(X \mid E, Y)$. Notice $E$ is determined by $(X, Y)$ so $H(E \mid X, Y) = 0$, $H(E \mid Y) \le H(E) = H_2(P_e)$, and when $E = 0$, $X = \hat{X}$ is fixed by $Y$.
:::

:::solution
**Formal Proof.**
Let $E = \mathbf{1}_{\{g(Y) \ne X\}}$. Because $E$ is a deterministic function of $(X, Y)$, $H(E \mid X, Y) = 0$. Expanding $H(E, X \mid Y)$ in both orders using the conditional chain rule gives
$$
H(X \mid Y) + H(E \mid X, Y) = H(E, X \mid Y) = H(E \mid Y) + H(X \mid E, Y).
$$
On the left side, $H(E \mid X, Y) = 0$. On the right side:
1. Since conditioning never increases entropy (Theorem 3), $H(E \mid Y) \le H(E) = H_2(P_e)$.
2. Splitting $H(X \mid E, Y) = \mathbb{P}(E = 0) H(X \mid E = 0, Y) + \mathbb{P}(E = 1) H(X \mid E = 1, Y)$: when $E = 0$, $X = g(Y)$ is completely determined by $Y$, so $H(X \mid E = 0, Y) = 0$. When $E = 1$, $X$ takes values in $\mathcal{X} \setminus \{g(Y)\}$, which has size $|\mathcal{X}| - 1$, so by Theorem 1, $H(X \mid E = 1, Y) \le \log_2(|\mathcal{X}| - 1)$.
Combining these bounds gives $H(X \mid Y) \le H_2(P_e) + P_e \log_2(|\mathcal{X}| - 1)$. $\square$
:::

**Exercise 2 — Kraft Inequality and Optimality of Prefix Codes (Lower Bound $\mathbb{E}[\ell] \ge H(X)$).**
Let $C : \mathcal{X} \to \{0, 1\}^*$ be a prefix-free (instantaneous) binary code with codeword lengths $\ell(x) \in \mathbb{Z}_{\ge 1}$.
(a) Prove the **Kraft inequality**: $\sum_{x \in \mathcal{X}} 2^{-\ell(x)} \le 1$.
(b) Deduce **Shannon's source-coding lower bound**: $\mathbb{E}[\ell(X)] \ge H(X)$.

:::hint
In (a), view codewords of length $\le L = \max_x \ell(x)$ as disjoint subtrees of descendants of length $L$ in the full binary tree $\{0, 1\}^L$. Each leaf of length $\ell(x)$ claims $2^{L - \ell(x)}$ leaves at depth $L$. In (b), let $q(x) = 2^{-\ell(x)} / Z$ with $Z = \sum 2^{-\ell(x)} \le 1$ and apply Gibbs' inequality $D_{\mathrm{KL}}(p \| q) \ge 0$!
:::

:::solution
**Formal Proof.**
(a) Set $L = \max_{x \in \mathcal{X}} \ell(x)$. Associate each codeword $c = C(x)$ of length $\ell(x)$ with the set $S_x \subseteq \{0, 1\}^L$ of binary strings of length $L$ having $c$ as a prefix; clearly $|S_x| = 2^{L - \ell(x)}$. Because $C$ is prefix-free (no codeword is a prefix of another), the sets $\{S_x\}_{x \in \mathcal{X}}$ are pairwise disjoint subsets of $\{0, 1\}^L$. Therefore
$$
\sum_{x \in \mathcal{X}} 2^{L - \ell(x)} = \sum_{x \in \mathcal{X}} |S_x| \le |\{0, 1\}^L| = 2^L \implies \sum_{x \in \mathcal{X}} 2^{-\ell(x)} \le 1.
$$
(b) Let $Z = \sum_{x \in \mathcal{X}} 2^{-\ell(x)} \le 1$ and define the probability distribution $q(x) = 2^{-\ell(x)} / Z$ on $\mathcal{X}$. By Gibbs' inequality (Lemma 2),
$$
0 \le D_{\mathrm{KL}}(p \| q) = \sum_x p(x) \log_2 \frac{p(x)}{2^{-\ell(x)}/Z} = -H(X) + \sum_x p(x)\ell(x) + \log_2 Z.
$$
Since $Z \le 1$, $\log_2 Z \le 0$, leaving $\mathbb{E}[\ell(X)] = \sum_x p(x)\ell(x) \ge H(X) - \log_2 Z \ge H(X)$. $\square$
:::

**Exercise 3 — Pinsker’s Inequality (Total Variation vs. KL Divergence — Binary Case & Sum Rule).**
Let $p = (r, 1-r)$ and $q = (s, 1-s)$ be two Bernoulli distributions ($0 < r, s < 1$). Prove using calculus on $g(r) = D_{\mathrm{KL}}(\operatorname{Bern}(r) \| \operatorname{Bern}(s))$ (where KL is in **nats**) that
$$
D_{\mathrm{KL}}^{\text{nat}}(p \| q) \ge 2 (r - s)^2 = \frac{1}{2}\|p - q\|_1^2.
$$

:::hint
Fix $s \in (0, 1)$ and analyze $h(r) = r\ln\frac{r}{s} + (1-r)\ln\frac{1-r}{1-s} - 2(r - s)^2$ on $(0, 1)$. Compute $h(s)$, $h'(s)$, and show $h''(r) = \frac{1}{r(1-r)} - 4 \ge 0$ for all $r \in (0, 1)$!
:::

:::solution
**Formal Proof.**
Fix $s \in (0, 1)$ and define $h(r) = r\ln\frac{r}{s} + (1-r)\ln\frac{1-r}{1-s} - 2(r - s)^2$ for $r \in (0, 1)$. Notice first that $h(s) = 0$. Differentiating with respect to $r$ gives
$$
h'(r) = \ln\frac{r}{s} + 1 - \ln\frac{1-r}{1-s} - 1 - 4(r - s) = \ln\frac{r(1-s)}{s(1-r)} - 4(r - s),
$$
so $h'(s) = \ln 1 - 0 = 0$. Differentiating a second time gives
$$
h''(r) = \frac{1}{r} + \frac{1}{1-r} - 4 = \frac{1 - 4r(1-r)}{r(1-r)} = \frac{(1 - 2r)^2}{r(1-r)} \ge 0
$$
for all $r \in (0, 1)$. Since $h'' \ge 0$, $h'$ is nondecreasing with $h'(s) = 0$, so $h'(t) \le 0$ for $t \in (0, s]$ and $h'(t) \ge 0$ for $t \in [s, 1)$. By the Mean Value Theorem (L135), $h(r) - h(s) = h'(\xi)(r - s) \ge 0$ for some $\xi$ between $s$ and $r$, hence $h(r) \ge h(s) = 0$. Note also $\|p - q\|_1 = |r - s| + |(1-r) - (1-s)| = 2|r - s|$, so $D_{\mathrm{KL}}^{\text{nat}}(p \| q) \ge 2(r - s)^2 = \frac{1}{2}\|p - q\|_1^2$. $\square$
:::`,
      reflectionPrompts: [
        'Why does Kraft inequality (Exercise 2) establish H(X) as a hard compression limit regardless of how clever a prefix code is?',
        'In Fano’s inequality (Exercise 1), what happens to P_e if H(X | Y) is strictly positive (nonzero equivocation)?'
      ]
    }
  ]
);
