import type { PaperReference } from '../curriculum';
import { studyPack } from '../curriculumLesson';

const ABBOTT_ANALYSIS: PaperReference = {
  title: 'Understanding Analysis',
  authors: 'Stephen Abbott',
  citation: 'Springer (2nd ed., 2015)',
  relevantSections:
    'Chapters 1–7: Completeness of R, Sequences, Continuity, Differentiation, and Riemann Integration'
};

export const SINGLE_VAR_CALCULUS_PACK = studyPack(
  {
    id: 'single-variable-calculus',
    title: 'Single-variable calculus and real analysis',
    subtitle:
      'Completeness of R, Sequences, Limits, Continuity, Derivatives, Mean Value Theorem, and Riemann Integrals',
    description:
      'Epsilon-N convergence, completeness of R, continuity and IVT, derivatives and MVT, and Riemann integration with the Fundamental Theorem.',
    color: 'sage',
    symbol: '∫',
    prerequisites: ['logic-and-axioms', 'mathematical-proofs']
  },
  133,
  [
    {
      id: 'L133-sequences-completeness-limits',
      title: 'Sequences, Convergence, Completeness of the Reals, and Limits',
      question:
        'What exact axiom separates the real numbers from the rationals, and how does it guarantee limits exist?',
      prerequisites: [
        'L114-number-systems-arithmetic-axioms',
        'L115-elementary-functions-algebra',
        'L69-quantifiers-counterexamples'
      ],
      durationMinutes: 55,
      reference: ABBOTT_ANALYSIS,
      formula: {
        name: 'Sequence limit and Squeeze Theorem',
        expression: String.raw`\forall \varepsilon > 0\;\exists N \in \mathbb{N}\;\forall n \ge N,\; |a_n - L| < \varepsilon`,
        context: 'Formal epsilon-N quantifier definition of convergence a_n -> L'
      },
      extraFormulas: [
        {
          formulaName: 'Monotone Convergence Theorem',
          expression: String.raw`(a_n \text{ increasing and bounded above}) \implies \lim_{n\to\infty} a_n = \sup_n a_n`,
          source: ABBOTT_ANALYSIS.title,
          theoremOrEquation: 'Theorem 2.4.2: Completeness via monotone sequences'
        }
      ],
      overview:
        'Rationals form an ordered field with holes like $\\sqrt{2}$. Adding the Completeness Axiom (every nonempty bounded-above subset has a least upper bound) closes those holes and makes bounded monotone sequences, Cauchy sequences, and continuous limits rigorous.',
      theory: String.raw`### Completeness of $\mathbb{R}$ and $\varepsilon$-$N$ convergence

Write $S \subseteq \mathbb{R}$ is **bounded above** if there exists $M \in \mathbb{R}$ with $x \le M$ for all $x \in S$. A number $s \in \mathbb{R}$ is the **supremum** (least upper bound) of $S$, written $s = \sup S$, if $s$ is an upper bound of $S$ and $s \le M$ for every upper bound $M$ of $S$.

:::definition Axiom of Completeness and Sequence Convergence

1. **Axiom of Completeness ($\mathbb{R}$):** Every nonempty subset $S \subseteq \mathbb{R}$ that is bounded above has a supremum $\sup S \in \mathbb{R}$.
2. **Sequence Limit ($\varepsilon$-$N$):** A sequence $(a_n)_{n \ge 1}$ in $\mathbb{R}$ **converges** to $L \in \mathbb{R}$ ($\lim_{n\to\infty} a_n = L$) if
$$
\forall \varepsilon > 0,\quad \exists N \in \mathbb{N},\quad \forall n \ge N,\quad |a_n - L| < \varepsilon.
$$
A sequence is **Cauchy** if $\forall \varepsilon > 0,\; \exists N \in \mathbb{N},\; \forall m, n \ge N,\; |a_m - a_n| < \varepsilon$.

:::

Notice the quantifier order in convergence (L69): first an adversary chooses $\varepsilon > 0$, then you must produce a threshold $N(\varepsilon)$ depending on $\varepsilon$, after which *all* tail terms $n \ge N$ stay within $\varepsilon$ of $L$.

:::lemma Uniqueness of Limits, Boundedness, and Algebraic Limit Laws

1. If $a_n \to L_1$ and $a_n \to L_2$, then $L_1 = L_2$.
2. Every convergent sequence is bounded ($\exists M > 0,\; \forall n,\; |a_n| \le M$).
3. If $a_n \to A$ and $b_n \to B$, then $a_n + b_n \to A + B$, $a_n b_n \to AB$, and (when $B \ne 0$ and $b_n \ne 0$) $a_n / b_n \to A / B$.

:::proof

1. Suppose $L_1 \ne L_2$, and set $\varepsilon = |L_1 - L_2|/2 > 0$. Pick $N_1, N_2$ such that $|a_n - L_1| < \varepsilon$ for $n \ge N_1$ and $|a_n - L_2| < \varepsilon$ for $n \ge N_2$. At $n = \max(N_1, N_2)$, the triangle inequality (L114) yields $|L_1 - L_2| \le |L_1 - a_n| + |a_n - L_2| < \varepsilon + \varepsilon = |L_1 - L_2|$, contradiction.
2. Taking $\varepsilon = 1$ gives $N$ such that $|a_n| \le |a_n - L| + |L| < 1 + |L|$ for all $n \ge N$; taking $M = \max(|a_1|, \dots, |a_{N-1}|, 1 + |L|)$ bounds all terms.
3. For sums, choose $N_1, N_2$ making $|a_n - A| < \varepsilon/2$ and $|b_n - B| < \varepsilon/2$; then for $n \ge \max(N_1, N_2)$, $|(a_n + b_n) - (A + B)| < \varepsilon$. For products, by Part 2 pick $M > 0$ with $|b_n| \le M$ for all $n$ and $M \ge |A|$; choosing $N$ so $|a_n - A| < \varepsilon/(2M)$ and $|b_n - B| < \varepsilon/(2M)$ yields
$$
|a_n b_n - AB| = |(a_n - A)b_n + A(b_n - B)| \le M|a_n - A| + |A||b_n - B| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.
$$
For quotients, choose $N_0$ so $|b_n - B| < |B|/2$, forcing $|b_n| > |B|/2$ (L114 Exercise 3) and $|b_n^{-1} - B^{-1}| = \frac{|B - b_n|}{|b_n||B|} < \frac{2}{|B|^2}|b_n - B| \to 0$. $\square$

:::

:::

### Monotone Convergence, Squeeze Theorem, and Cauchy Criterion

Completeness implies the Monotone Convergence Theorem, which in turn proves the Archimedean property ($\forall x \in \mathbb{R},\, \exists n \in \mathbb{N},\, n > x$) and Cauchy completeness of $\mathbb{R}$.

:::theorem Monotone Convergence, Squeeze Theorem, and Cauchy Completeness of $\mathbb{R}$

1. **(Archimedean Property)** For every $x \in \mathbb{R}$, there exists $n \in \mathbb{Z}_{>0}$ with $n > x$; equivalently, $\lim_{n\to\infty} 1/n = 0$.
2. **(Monotone Convergence Theorem)** Every increasing sequence ($a_n \le a_{n+1}$) bounded above converges to $\sup\{a_n : n \ge 1\}$.
3. **(Squeeze Theorem)** If $a_n \le b_n \le c_n$ for all $n \ge N_0$ and $\lim a_n = \lim c_n = L$, then $\lim b_n = L$.
4. **(Cauchy Criterion)** A sequence in $\mathbb{R}$ converges if and only if it is Cauchy.

:::proof

**1. Archimedean Property.** Suppose $\mathbb{Z}_{>0}$ were bounded above by $x$. By Completeness, $s = \sup \mathbb{Z}_{>0}$ exists. Since $s - 1 < s$, $s - 1$ is not an upper bound, so there exists $m \in \mathbb{Z}_{>0}$ with $s - 1 < m \implies s < m + 1 \in \mathbb{Z}_{>0}$, contradicting $s$ being an upper bound. Given $\varepsilon > 0$, choosing $N > 1/\varepsilon$ gives $0 < 1/n < \varepsilon$ for all $n \ge N$, so $1/n \to 0$.

**2. Monotone Convergence.** Let $S = \{a_n : n \ge 1\}$ and $L = \sup S$ (exists by Completeness). Given $\varepsilon > 0$, $L - \varepsilon < L$ is not an upper bound of $S$, so there exists $N$ with $L - \varepsilon < a_N$. Since $(a_n)$ is increasing, for all $n \ge N$ we have $L - \varepsilon < a_N \le a_n \le L < L + \varepsilon$, giving $|a_n - L| < \varepsilon$.

**3. Squeeze Theorem.** Given $\varepsilon > 0$, pick $N_1, N_2 \ge N_0$ such that $L - \varepsilon < a_n$ ($n \ge N_1$) and $c_n < L + \varepsilon$ ($n \ge N_2$). For $n \ge \max(N_1, N_2)$, $L - \varepsilon < a_n \le b_n \le c_n < L + \varepsilon$, so $|b_n - L| < \varepsilon$.

**4. Cauchy Criterion.** ($\Rightarrow$) If $a_n \to L$, pick $N$ with $|a_n - L| < \varepsilon/2$; then $|a_m - a_n| \le |a_m - L| + |L - a_n| < \varepsilon$ for $m, n \ge N$. ($\Leftarrow$) Suppose $(a_n)$ is Cauchy. Taking $\varepsilon = 1$ shows $(a_n)$ is bounded ($|a_n| \le M$). Define $u_k = \sup\{a_n : n \ge k\}$ and $\ell_k = \inf\{a_n : n \ge k\}$; since tails shrink, $u_k$ decreases and $\ell_k$ increases, both bounded in $[-M, M]$, so by Part 2 both converge: $\ell_k \to \ell$ and $u_k \to u$. Given $\varepsilon > 0$, Cauchy gives $N$ with $|a_m - a_n| < \varepsilon/2$ for $m, n \ge N$, forcing $u_N - \ell_N \le \varepsilon/2$, hence $u - \ell \le u_N - \ell_N \le \varepsilon/2$ for all $\varepsilon > 0 \implies u = \ell = L$. Since $\ell_n \le a_n \le u_n$, the Squeeze Theorem forces $a_n \to L$. $\square$

:::

:::`,
      example: String.raw`### Rigorous $\varepsilon$-$N$ proof and monotone limit

1. **Prove $\lim_{n\to\infty} \frac{2n+1}{n+3} = 2$:**
   Compute the error: $\left|\frac{2n+1}{n+3} - 2\right| = \left|\frac{2n+1 - 2n - 6}{n+3}\right| = \frac{5}{n+3} < \frac{5}{n}$. Given $\varepsilon > 0$, choose $N \in \mathbb{N}$ with $N > 5/\varepsilon$ (Archimedean property). Then for all $n \ge N$, $\left|\frac{2n+1}{n+3} - 2\right| < \frac{5}{n} \le \frac{5}{N} < \varepsilon$.
2. **Recursive sequence via Monotone Convergence:** Let $x_1 = 1$ and $x_{n+1} = \sqrt{2 + x_n}$. By induction $x_n < 2$ (if $x_n < 2$, $x_{n+1} < \sqrt{4} = 2$) and $x_{n+1}^2 - x_n^2 = 2 + x_n - x_n^2 = (2 - x_n)(1 + x_n) > 0$, so $(x_n)$ is increasing and bounded above. Thus $L = \lim x_n$ exists, and passing limits gives $L = \sqrt{2 + L} \implies L^2 - L - 2 = 0 \implies L = 2$ (since $L \ge 1$).`,
      exercise: String.raw`**Exercise 1 — Formal $\varepsilon$-$N$ Proof for a Quadratic Sequence.**
Prove strictly from the $\varepsilon$-$N$ definition that
$$
\lim_{n\to\infty} \frac{n}{n^2 + 4} = 0.
$$

:::hint
Note that for all $n \ge 1$, $\frac{n}{n^2 + 4} < \frac{n}{n^2} = \frac{1}{n}$, and pick $N > 1/\varepsilon$ using the Archimedean property.
:::

:::solution
**Formal Proof.**
Let $\varepsilon > 0$ be arbitrary. By the Archimedean property of $\mathbb{R}$, there exists a positive integer $N \in \mathbb{Z}_{>0}$ such that $N > 1/\varepsilon$. Then for every integer $n \ge N$, since $n^2 + 4 > n^2 > 0$,
$$
\left|\frac{n}{n^2 + 4} - 0\right| = \frac{n}{n^2 + 4} < \frac{n}{n^2} = \frac{1}{n} \le \frac{1}{N} < \varepsilon.
$$
By the $\varepsilon$-$N$ definition of convergence, $\lim_{n\to\infty} \frac{n}{n^2 + 4} = 0$. $\square$
:::

**Exercise 2 — Proving $\lim_{n\to\infty} r^n = 0$ for $|r| < 1$.**
Using Bernoulli's inequality $(1 + x)^n \ge 1 + nx$ ($x \ge 0$) from L122, prove formally that if $|r| < 1$, then $\lim_{n\to\infty} r^n = 0$.

:::hint
Handle $r = 0$ separately; for $0 < |r| < 1$, write $|r| = \frac{1}{1 + x}$ with $x = \frac{1}{|r|} - 1 > 0$.
:::

:::solution
**Formal Proof.**
If $r = 0$, then $r^n = 0$ for all $n \ge 1$, so $|r^n - 0| = 0 < \varepsilon$ for $N = 1$.

Now suppose $0 < |r| < 1$. Set $x = \frac{1}{|r|} - 1 > 0$, so $|r| = \frac{1}{1 + x}$. By Bernoulli's inequality (since $x > 0$), $(1 + x)^n \ge 1 + nx > nx$ for every $n \ge 1$. Therefore
$$
|r^n - 0| = |r|^n = \frac{1}{(1 + x)^n} < \frac{1}{nx}.
$$
Given any $\varepsilon > 0$, choose $N \in \mathbb{Z}_{>0}$ with $N > \frac{1}{\varepsilon x}$ (Archimedean property). Then for all $n \ge N$, $|r^n - 0| < \frac{1}{nx} \le \frac{1}{Nx} < \varepsilon$, proving $\lim_{n\to\infty} r^n = 0$. $\square$
:::

**Exercise 3 — Existence of $\sqrt{2}$ in $\mathbb{R}$ (and Absence in $\mathbb{Q}$) from Completeness.**
Let $S = \{x \in \mathbb{R} : x > 0 \land x^2 < 2\}$. Prove using the Axiom of Completeness that $s = \sup S$ exists and satisfies $s^2 = 2$.

:::hint
Show $S$ is nonempty ($1 \in S$) and bounded above ($2$ is an upper bound). Rule out $s^2 < 2$ by inspecting $(s + 1/n)^2 < 2$ for large $n$, and rule out $s^2 > 2$ by inspecting $(s - 1/n)^2 > 2$.
:::

:::solution
**Formal Proof.**
First, $1 \in S$ ($1 > 0, 1^2 = 1 < 2$), so $S \ne \varnothing$. Moreover, if $x > 2$, then $x^2 > 4 > 2$, so $x \notin S$; thus $2$ is an upper bound for $S$. By the Axiom of Completeness, $s = \sup S \in \mathbb{R}$ exists, with $1 \le s \le 2$.

- *Rule out $s^2 < 2$:* Suppose $s^2 < 2$, so $2 - s^2 > 0$. By the Archimedean property, pick $n \in \mathbb{Z}_{>0}$ large enough that $\frac{1}{n} < \frac{2 - s^2}{2s + 1}$ (and $n \ge 1$, so $1/n^2 \le 1/n$). Then
$$
\left(s + \frac{1}{n}\right)^2 = s^2 + \frac{2s}{n} + \frac{1}{n^2} \le s^2 + \frac{2s + 1}{n} < s^2 + (2 - s^2) = 2,
$$
placing $s + 1/n \in S$ strictly above $s$, contradicting that $s$ is an upper bound of $S$.
- *Rule out $s^2 > 2$:* Suppose $s^2 > 2$, so $s^2 - 2 > 0$. Pick $n \in \mathbb{Z}_{>0}$ with $\frac{1}{n} < \frac{s^2 - 2}{2s}$ (and $1/n < s$). Then
$$
\left(s - \frac{1}{n}\right)^2 = s^2 - \frac{2s}{n} + \frac{1}{n^2} > s^2 - \frac{2s}{n} > s^2 - (s^2 - 2) = 2.
$$
Thus every $x \ge s - 1/n$ satisfies $x^2 > 2$, so $x \notin S$; hence $s - 1/n$ is an upper bound of $S$ strictly smaller than $s$, contradicting $s = \sup S$.

By trichotomy in $\mathbb{R}$, $s^2 = 2$. $\square$
:::`,
      reflectionPrompts: [
        'In Exercise 3, why does Q satisfy all ordered field axioms yet fail to produce sup S inside Q?',
        'Why does every convergent sequence have to be Cauchy, and why does the converse require Completeness of R?'
      ]
    },
    {
      id: 'L134-continuity-ivt-uniform',
      title: 'Continuity, the Intermediate Value Theorem, and Uniform Continuity',
      question:
        'Why does continuity on a closed bounded interval guarantee both attaining extrema and crossing intermediate values?',
      prerequisites: ['L133-sequences-completeness-limits'],
      durationMinutes: 55,
      reference: ABBOTT_ANALYSIS,
      formula: {
        name: 'Epsilon-delta continuity',
        expression: String.raw`\forall \varepsilon > 0\;\exists \delta > 0\;\forall x \in D,\; |x - c| < \delta \implies |f(x) - f(c)| < \varepsilon`,
        context: 'Pointwise continuity of f : D -> R at c in D'
      },
      extraFormulas: [
        {
          formulaName: 'Bolzano–Weierstrass & Extreme Value Theorem',
          expression: String.raw`f \in C([a, b]) \implies \exists x_{\min}, x_{\max} \in [a, b],\; f(x_{\min}) \le f(x) \le f(x_{\max})`,
          source: ABBOTT_ANALYSIS.title,
          theoremOrEquation: 'Theorem 4.4.2: Continuous functions on compact intervals attain extrema'
        }
      ],
      overview:
        'Pointwise continuity preserves limits at individual inputs; on closed bounded intervals $[a, b]$, compactness (Bolzano–Weierstrass) upgrades pointwise continuity to boundedness, global maxima/minima, the Intermediate Value Theorem, and uniform continuity.',
      theory: String.raw`### $\varepsilon$-$\delta$ continuity and sequential characterization

Let $f : D \to \mathbb{R}$ ($D \subseteq \mathbb{R}$). Function limits $\lim_{x \to c} f(x) = L$ require $|f(x) - L| < \varepsilon$ whenever $0 < |x - c| < \delta$ ($x \in D$). Continuity at $c \in D$ drops the $0 <$ condition and sets $L = f(c)$.

:::definition Pointwise Continuity and Uniform Continuity

Let $f : D \to \mathbb{R}$:
1. $f$ is **continuous at $c \in D$** if $\forall \varepsilon > 0,\; \exists \delta > 0,\; \forall x \in D,\; |x - c| < \delta \implies |f(x) - f(c)| < \varepsilon$.
2. $f$ is **uniformly continuous on $D$** if one $\delta(\varepsilon) > 0$ works simultaneously across all points:
$$
\forall \varepsilon > 0,\quad \exists \delta > 0,\quad \forall x, y \in D,\quad |x - y| < \delta \implies |f(x) - f(y)| < \varepsilon.
$$

:::

Look closely at the quantifier order (L69): in pointwise continuity, $\delta$ may shrink depending on *both* $\varepsilon$ and $c$; in uniform continuity, $\delta$ depends *only* on $\varepsilon$.

:::lemma Sequential Continuity Criterion and Bolzano–Weierstrass Theorem

1. **(Sequential Continuity)** $f : D \to \mathbb{R}$ is continuous at $c \in D$ iff for every sequence $(x_n)$ in $D$ with $x_n \to c$, we have $f(x_n) \to f(c)$.
2. **(Bolzano–Weierstrass Theorem)** Every bounded sequence $(x_n)$ in $\mathbb{R}$ contains a convergent subsequence $(x_{n_k})$ (converging to a limit inside $[a, b]$ if $x_n \in [a, b]$).

:::proof

1. ($\Rightarrow$) Assume $f$ is continuous at $c$ and $x_n \to c$. Given $\varepsilon > 0$, continuity gives $\delta > 0$ with $|x - c| < \delta \implies |f(x) - f(c)| < \varepsilon$. Convergence $x_n \to c$ gives $N$ with $|x_n - c| < \delta$ for $n \ge N$, hence $|f(x_n) - f(c)| < \varepsilon$. ($\Leftarrow$) By contraposition: suppose $f$ is not continuous at $c$, so $\exists \varepsilon_0 > 0,\; \forall \delta > 0,\; \exists x \in D,\; |x - c| < \delta \land |f(x) - f(c)| \ge \varepsilon_0$. Taking $\delta = 1/n$ ($n \ge 1$) produces $x_n \in D$ with $|x_n - c| < 1/n \implies x_n \to c$, yet $|f(x_n) - f(c)| \ge \varepsilon_0$, so $f(x_n) \not\to f(c)$.
2. **Bolzano–Weierstrass by Nested Bisection:** Since $(x_n)$ is bounded, choose $I_0 = [a_0, b_0]$ containing all $x_n$. Bisect $I_0$ into $[a_0, m]$ and $[m, b_0]$; at least one half contains infinitely many indices $n$ of the sequence—call it $I_1 = [a_1, b_1]$, and pick $n_1 \ge 1$ with $x_{n_1} \in I_1$. Repeating inductively produces nested intervals $I_0 \supseteq I_1 \supseteq \cdots$ of length $(b_0 - a_0)/2^k$ and strictly increasing indices $n_1 < n_2 < \cdots$ with $x_{n_k} \in I_k$. Since $(a_k)$ is increasing and bounded above by $b_0$, $L = \lim a_k$ exists (Monotone Convergence, L133). Since $b_k - a_k = (b_0 - a_0)/2^k \to 0$, $b_k \to L$ too; by $a_k \le x_{n_k} \le b_k$ and the Squeeze Theorem, $x_{n_k} \to L \in [a_0, b_0]$. $\square$

:::

:::

### Extreme Value, Intermediate Value, and Uniform Continuity Theorems

These three cornerstones of analysis follow directly from Completeness and Bolzano–Weierstrass.

:::theorem Extreme Value, Intermediate Value, and Compact Uniform Continuity Theorems

Let $f : [a, b] \to \mathbb{R}$ be continuous on a closed bounded interval $[a, b]$ ($a < b$):
1. **(Extreme Value Theorem)** $f$ is bounded on $[a, b]$ and attains both a global maximum and a global minimum on $[a, b]$.
2. **(Intermediate Value Theorem)** If $y$ lies strictly between $f(a)$ and $f(b)$, there exists $c \in (a, b)$ with $f(c) = y$.
3. **(Heine–Cantor Uniform Continuity)** $f$ is uniformly continuous on $[a, b]$.

:::proof

**1. Extreme Value Theorem.** First show $f$ is bounded above: if not, for each $n \ge 1$ choose $x_n \in [a, b]$ with $f(x_n) > n$. By Bolzano–Weierstrass, a subsequence $x_{n_k} \to c \in [a, b]$; continuity gives $f(x_{n_k}) \to f(c)$ (finite!), contradicting $f(x_{n_k}) > n_k \to \infty$. Thus $M = \sup_{x \in [a, b]} f(x) \in \mathbb{R}$ exists. For each $k \ge 1$, $M - 1/k$ is not an upper bound, so choose $y_k \in [a, b]$ with $M - 1/k < f(y_k) \le M$. Passing to a convergent subsequence $y_{k_j} \to x_{\max} \in [a, b]$ (Bolzano–Weierstrass) gives $f(x_{\max}) = \lim f(y_{k_j}) = M$ by the Squeeze Theorem and continuity! Applying the same argument to $-f$ yields $x_{\min} \in [a, b]$ with $f(x_{\min}) = \inf f$.

**2. Intermediate Value Theorem.** Replacing $f(x)$ by $f(x) - y$ (and $-f$ if $f(a) > f(b)$), assume $f(a) < 0 < f(b)$ and seek $c \in (a, b)$ with $f(c) = 0$. Define $S = \{x \in [a, b] : f(x) \le 0\}$. Since $a \in S$ and $b$ is an upper bound, $c = \sup S \in [a, b]$ exists. Pick $x_n \in S$ with $c - 1/n < x_n \le c$; then $x_n \to c$, so continuity gives $f(c) = \lim f(x_n) \le 0$, forcing $c < b$ (as $f(b) > 0$). Also for $n$ large enough that $c + 1/n \le b$, $c + 1/n \notin S \implies f(c + 1/n) > 0$, so letting $n \to \infty$ gives $f(c) = \lim f(c + 1/n) \ge 0$. Combining $f(c) \le 0$ and $f(c) \ge 0$ yields $f(c) = 0$ (and $c \in (a, b)$ since $f(a) < 0, f(b) > 0$).

**3. Uniform Continuity.** Suppose for contradiction $f$ is not uniformly continuous on $[a, b]$. Then $\exists \varepsilon_0 > 0,\; \forall n \ge 1,\; \exists x_n, y_n \in [a, b]$ with $|x_n - y_n| < 1/n$ and $|f(x_n) - f(y_n)| \ge \varepsilon_0$. By Bolzano–Weierstrass, a subsequence $x_{n_k} \to c \in [a, b]$. Since $|y_{n_k} - c| \le |y_{n_k} - x_{n_k}| + |x_{n_k} - c| < 1/n_k + |x_{n_k} - c| \to 0$, $y_{n_k} \to c$ as well! By continuity at $c$, $f(x_{n_k}) - f(y_{n_k}) \to f(c) - f(c) = 0$, contradicting $|f(x_{n_k}) - f(y_{n_k})| \ge \varepsilon_0$. $\square$

:::

:::`,
      example: String.raw`### $\varepsilon$-$\delta$ proof and why open intervals break uniformity

1. **Prove $f(x) = x^2$ is continuous at $c \in \mathbb{R}$:** Given $\varepsilon > 0$, factor $|x^2 - c^2| = |x - c|\,|x + c|$. First restrict $|x - c| < 1$, which forces $|x| \le |x - c| + |c| < |c| + 1$ and hence $|x + c| \le |x| + |c| < 2|c| + 1$. Set $\delta = \min\!\left(1, \frac{\varepsilon}{2|c| + 1}\right) > 0$. Then $|x - c| < \delta \implies |x^2 - c^2| < \delta(2|c| + 1) \le \varepsilon$.
2. **Failure of uniform continuity on $(0, 1]$:** For $g(x) = 1/x$ on $(0, 1]$, take $x_n = 1/n$ and $y_n = 1/(2n)$. Then $|x_n - y_n| = 1/(2n) \to 0$, yet $|g(x_n) - g(y_n)| = |n - 2n| = n \ge 1$ forever! Removing the closed endpoint $0$ destroys Heine–Cantor.`,
      exercise: String.raw`**Exercise 1 — Proving Fixed-Point Existence via the Intermediate Value Theorem.**
Let $f : [0, 1] \to [0, 1]$ be continuous. Prove formally that $f$ has at least one fixed point $c \in [0, 1]$ satisfying $f(c) = c$.

:::hint
Define $g(x) = f(x) - x$ on $[0, 1]$. Check the signs of $g(0)$ and $g(1)$ and apply the Intermediate Value Theorem!
:::

:::solution
**Formal Proof.**
Define $g : [0, 1] \to \mathbb{R}$ by $g(x) = f(x) - x$. Since $f$ and $x \mapsto x$ are continuous on $[0, 1]$, $g$ is continuous on $[0, 1]$. Because $f([0, 1]) \subseteq [0, 1]$, we have $0 \le f(0) \le 1$ and $0 \le f(1) \le 1$, yielding
$$
g(0) = f(0) - 0 \ge 0 \qquad \text{and} \qquad g(1) = f(1) - 1 \le 0.
$$
- If $g(0) = 0$, take $c = 0$; if $g(1) = 0$, take $c = 1$.
- Otherwise, $g(1) < 0 < g(0)$. By the Intermediate Value Theorem applied to $g$ on $[0, 1]$, there exists $c \in (0, 1)$ such that $g(c) = 0$.
In all cases, $f(c) - c = 0$, i.e., $f(c) = c$. $\square$
:::

**Exercise 2 — Continuity of Composition via $\varepsilon$-$\delta$.**
Suppose $f : A \to B$ is continuous at $c \in A$ and $g : B \to \mathbb{R}$ is continuous at $f(c) \in B$. Prove strictly from the $\varepsilon$-$\delta$ definition that $g \circ f : A \to \mathbb{R}$ is continuous at $c$.

:::hint
Start with $\varepsilon > 0$ on $g$ to get an intermediate tolerance $\eta > 0$ around $f(c)$, then use continuity of $f$ at $c$ with target tolerance $\eta$!
:::

:::solution
**Formal Proof.**
Let $\varepsilon > 0$ be given. Since $g$ is continuous at $f(c) \in B$, there exists $\eta > 0$ such that for all $y \in B$,
$$
|y - f(c)| < \eta \implies |g(y) - g(f(c))| < \varepsilon.
$$
Now apply continuity of $f$ at $c \in A$ with tolerance $\eta > 0$: there exists $\delta > 0$ such that for all $x \in A$,
$$
|x - c| < \delta \implies |f(x) - f(c)| < \eta.
$$
Combining both implications for any $x \in A$ with $|x - c| < \delta$ (noting $y = f(x) \in B$) gives $|f(x) - f(c)| < \eta$ and hence $|(g \circ f)(x) - (g \circ f)(c)| = |g(f(x)) - g(f(c))| < \varepsilon$. Thus $g \circ f$ is continuous at $c$. $\square$
:::

**Exercise 3 — Uniform Continuity of Lipschitz Functions and $x \mapsto x^2$ Failure on $\mathbb{R}$.**
1. A map $f : D \to \mathbb{R}$ is **Lipschitz** with constant $K \ge 0$ if $|f(x) - f(y)| \le K |x - y|$ for all $x, y \in D$. Prove that every Lipschitz map is uniformly continuous on $D$.
2. Prove formally (by negating the $\varepsilon$-$\delta$ quantifiers) that $h(x) = x^2$ is *not* uniformly continuous on $\mathbb{R}$.

:::hint
For (2), take $\varepsilon_0 = 1$ and for any $\delta > 0$, choose $y_n = x_n + \delta/2$ with $x_n \to \infty$ so $|x_n^2 - y_n^2| \ge x_n \delta > 1$.
:::

:::solution
**Formal Proof.**
1. Assume $|f(x) - f(y)| \le K|x - y|$ for all $x, y \in D$. Given $\varepsilon > 0$, set $\delta = \frac{\varepsilon}{K + 1} > 0$. Then for all $x, y \in D$ with $|x - y| < \delta$,
$$
|f(x) - f(y)| \le K |x - y| \le K \cdot \frac{\varepsilon}{K + 1} < \varepsilon,
$$
proving uniform continuity on $D$ (since $\delta$ depends only on $\varepsilon$).
2. Negating uniform continuity requires finding $\varepsilon_0 > 0$ such that for every $\delta > 0$ there exist $x, y \in \mathbb{R}$ with $|x - y| < \delta$ yet $|x^2 - y^2| \ge \varepsilon_0$. Take $\varepsilon_0 = 1$. Given arbitrary $\delta > 0$, choose $x = \frac{2}{\delta} > 0$ and $y = x + \frac{\delta}{2}$. Then $|x - y| = \frac{\delta}{2} < \delta$, while
$$
|y^2 - x^2| = |y - x|\,|y + x| = \frac{\delta}{2}\left(2x + \frac{\delta}{2}\right) = x\delta + \frac{\delta^2}{4} = 2 + \frac{\delta^2}{4} > 1 = \varepsilon_0.
$$
Hence $h(x) = x^2$ is not uniformly continuous on $\mathbb{R}$. $\square$
:::`,
      reflectionPrompts: [
        'Where do both the Extreme Value Theorem and the Intermediate Value Theorem fail if the domain is changed from [0, 1] to (0, 1)?',
        'Why is every differentiable function on [a, b] with bounded derivative automatically Lipschitz and hence uniformly continuous?'
      ]
    },
    {
      id: 'L135-derivatives-mean-value-theorem',
      title: 'Derivatives, Differentiation Rules, and the Mean Value Theorem',
      question:
        'How does the Mean Value Theorem turn local derivative signs into global monotonicity and uniqueness?',
      prerequisites: ['L134-continuity-ivt-uniform'],
      durationMinutes: 55,
      reference: ABBOTT_ANALYSIS,
      formula: {
        name: 'Mean Value Theorem',
        expression: String.raw`f'(c) = \frac{f(b) - f(a)}{b - a} \qquad \text{for some } c \in (a, b)`,
        context: 'For f continuous on [a, b] and differentiable on (a, b)'
      },
      extraFormulas: [
        {
          formulaName: 'Product and Chain rules',
          expression: String.raw`(fg)'(x) = f'(x)g(x) + f(x)g'(x), \qquad (g \circ f)'(x) = g'(f(x))f'(x)`,
          source: ABBOTT_ANALYSIS.title,
          theoremOrEquation: 'Theorem 5.2.4: Algebraic and composition differentiation laws'
        }
      ],
      overview:
        "Differentiability approximates a curve locally by a linear map $h \\mapsto f'(x) h$. From the product and chain rules through Rolle’s theorem and the Mean Value Theorem, local derivative bounds enforce global inequalities, monotonicity, and constant-difference uniqueness.",
      theory: String.raw`### Definition of the derivative and algebraic rules

Let $f : I \to \mathbb{R}$ be defined on an open interval $I$ containing $c$.

:::definition Derivative and Differentiability

The function $f$ is **differentiable at $c$** if the difference-quotient limit

$$
f'(c) = \lim_{x \to c} \frac{f(x) - f(c)}{x - c} = \lim_{h \to 0} \frac{f(c + h) - f(c)}{h}
$$

exists as a finite real number. Equivalently, $f(c + h) = f(c) + f'(c)h + r(h)$ where the remainder satisfies $\lim_{h \to 0} r(h)/h = 0$.

:::

Using the remainder formulation $f(c + h) = f(c) + f'(c)h + o(h)$ proves continuity, the product rule, and the chain rule cleanly without hidden division-by-zero pitfalls when $f(x) = f(c)$ repeatedly near $c$.

:::lemma Differentiability Implies Continuity, Product Rule, and Chain Rule

1. If $f$ is differentiable at $c$, then $f$ is continuous at $c$.
2. If $f, g$ are differentiable at $c$, then $(fg)'(c) = f'(c)g(c) + f(c)g'(c)$ and (when $g(c) \ne 0$) $(f/g)'(c) = \frac{f'(c)g(c) - f(c)g'(c)}{g(c)^2}$.
3. **(Chain Rule)** If $f$ is differentiable at $c$ and $g$ is differentiable at $f(c)$, then $(g \circ f)'(c) = g'(f(c))f'(c)$.

:::proof

1. For $x \ne c$, $f(x) - f(c) = \frac{f(x) - f(c)}{x - c}(x - c)$. Taking $x \to c$ via limit product laws (L133) gives $\lim_{x \to c} (f(x) - f(c)) = f'(c) \cdot 0 = 0$, so $f(x) \to f(c)$.
2. For $x \ne c$, add and subtract $f(c)g(x)$:
$$
\frac{f(x)g(x) - f(c)g(c)}{x - c} = \frac{f(x) - f(c)}{x - c} g(x) + f(c) \frac{g(x) - g(c)}{x - c}.
$$
Since $g$ is continuous at $c$ (Part 1), $g(x) \to g(c)$; passing $x \to c$ yields $f'(c)g(c) + f(c)g'(c)$. Similarly $\frac{1/g(x) - 1/g(c)}{x - c} = -\frac{g(x)-g(c)}{x-c}\cdot\frac{1}{g(x)g(c)} \to -\frac{g'(c)}{g(c)^2}$, and applying the product rule to $f \cdot (1/g)$ gives the quotient rule.
3. Let $b = f(c)$. Define the auxiliary slope function $\phi(y) = \frac{g(y) - g(b)}{y - b}$ for $y \ne b$ and $\phi(b) = g'(b)$. Since $g$ is differentiable at $b$, $\lim_{y \to b} \phi(y) = g'(b) = \phi(b)$, so $\phi$ is continuous at $b$! Notice $g(y) - g(b) = \phi(y)(y - b)$ holds for *all* $y$ (even $y = b$, avoiding division by zero when $f(x) = f(c)$!). Setting $y = f(x)$ for $x \ne c$ gives
$$
\frac{g(f(x)) - g(f(c))}{x - c} = \phi(f(x)) \frac{f(x) - f(c)}{x - c}.
$$
Because $f$ is continuous at $c$ and $\phi$ is continuous at $f(c)$, $\phi(f(x)) \to \phi(f(c)) = g'(f(c))$ (L134 Exercise 2), yielding $(g \circ f)'(c) = g'(f(c))f'(c)$. $\square$

:::

:::

### Fermat's Interior Extremum, Rolle's Theorem, and Mean Value Theorem

At any interior local maximum or minimum where $f$ is differentiable, left and right secant slopes carry opposite signs and pinch $f'(c)$ to zero.

:::theorem Fermat's Interior Extremum, Rolle's Theorem, and Mean Value Theorem

1. **(Interior Extremum)** If $f$ has a local maximum or minimum at an interior point $c \in (a, b)$ and $f'(c)$ exists, then $f'(c) = 0$.
2. **(Rolle's Theorem)** If $f$ is continuous on $[a, b]$, differentiable on $(a, b)$, and $f(a) = f(b)$, then $f'(c) = 0$ for some $c \in (a, b)$.
3. **(Mean Value Theorem)** If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then there exists $c \in (a, b)$ such that $f(b) - f(a) = f'(c)(b - a)$.

:::proof

**1. Interior Extremum.** Suppose $f$ has a local maximum at $c \in (a, b)$ (for a minimum apply to $-f$). For sufficiently small $h > 0$, $f(c + h) \le f(c)$ and $f(c - h) \le f(c)$, so
$$
\frac{f(c + h) - f(c)}{h} \le 0 \le \frac{f(c - h) - f(c)}{-h}.
$$
Letting $h \to 0^+$ yields $f'(c) \le 0$ on the left and $0 \le f'(c)$ on the right, forcing $f'(c) = 0$.

**2. Rolle's Theorem.** By the Extreme Value Theorem (L134), $f$ attains both a maximum $M$ and a minimum $m$ on $[a, b]$. If $M = m$, $f$ is constant on $[a, b]$ so $f'(c) = 0$ everywhere in $(a, b)$. Otherwise, since $f(a) = f(b)$, at least one of $M, m$ differs from $f(a)$ and must be attained at an interior point $c \in (a, b)$. By Part 1, $f'(c) = 0$.

**3. Mean Value Theorem.** Tilt $f$ by subtracting the secant line connecting $(a, f(a))$ and $(b, f(b))$:
$$
h(x) = f(x) - \left[f(a) + \frac{f(b) - f(a)}{b - a}(x - a)\right].
$$
Clearly $h$ is continuous on $[a, b]$, differentiable on $(a, b)$ with $h'(x) = f'(x) - \frac{f(b) - f(a)}{b - a}$, and satisfies $h(a) = 0 = h(b)$. By Rolle's Theorem there exists $c \in (a, b)$ with $h'(c) = 0$, giving $f'(c) = \frac{f(b) - f(a)}{b - a}$. $\square$

:::

:::`,
      example: String.raw`### Standard derivatives and MVT inequality

1. **Power rule $f(x) = x^n$ ($n \in \mathbb{Z}_{>0}$):** Using $x^n - c^n = (x - c)\sum_{k=0}^{n-1} x^k c^{n-1-k}$ gives $\lim_{x\to c} \frac{x^n - c^n}{x - c} = \sum_{k=0}^{n-1} c^{n-1} = n c^{n-1}$.
2. **Sine inequality $|\sin x - \sin y| \le |x - y|$:** Given $x \ne y$, apply the Mean Value Theorem to $\sin t$ (using $(\sin t)' = \cos t$, established via $(\sin h)/h \to 1$): there exists $c$ between $x$ and $y$ with $\sin x - \sin y = (\cos c)(x - y)$. Since $|\cos c| \le 1$ (L115), $|\sin x - \sin y| \le |x - y|$.`,
      exercise: String.raw`**Exercise 1 — Zero Derivative Implies Constant and Monotonicity Criterion.**
Let $f$ be continuous on $[a, b]$ and differentiable on $(a, b)$. Prove using the Mean Value Theorem that:
1. If $f'(x) = 0$ for all $x \in (a, b)$, then $f$ is constant on $[a, b]$.
2. If $f'(x) \ge 0$ for all $x \in (a, b)$, then $f$ is nondecreasing ($x_1 < x_2 \implies f(x_1) \le f(x_2)$); and if $f'(x) > 0$ on $(a, b)$, $f$ is strictly increasing.

:::hint
Take arbitrary $x_1 < x_2$ in $[a, b]$ and apply the Mean Value Theorem to the restricted interval $[x_1, x_2]$!
:::

:::solution
**Formal Proof.**
Take any two points $x_1, x_2 \in [a, b]$ with $x_1 < x_2$. Since $f$ is continuous on $[x_1, x_2] \subseteq [a, b]$ and differentiable on $(x_1, x_2) \subseteq (a, b)$, the Mean Value Theorem yields $c \in (x_1, x_2)$ such that
$$
f(x_2) - f(x_1) = f'(c)(x_2 - x_1).
$$
1. If $f'(x) = 0$ on $(a, b)$, then $f'(c) = 0$, giving $f(x_2) - f(x_1) = 0$, so $f(x_2) = f(x_1)$. Fixing $x_1 = a$ shows $f(x) = f(a)$ for every $x \in [a, b]$.
2. Because $x_2 - x_1 > 0$: if $f'(c) \ge 0$ then $f(x_2) - f(x_1) \ge 0$, so $f(x_1) \le f(x_2)$; if $f'(c) > 0$ then $f(x_2) - f(x_1) > 0$, so $f(x_1) < f(x_2)$. $\square$
:::

**Exercise 2 — Differentiability of Inverse Functions.**
Suppose $f : (a, b) \to (c, d)$ is strictly increasing, bijective, and differentiable at $x_0 \in (a, b)$ with $f'(x_0) \ne 0$. Assuming $f^{-1}$ is continuous at $y_0 = f(x_0)$, prove formally that $(f^{-1})'(y_0) = \frac{1}{f'(x_0)}$.

:::hint
For $y \ne y_0$, write $x = f^{-1}(y)$ (so $x \ne x_0$ by injectivity) and rewrite $\frac{f^{-1}(y) - f^{-1}(y_0)}{y - y_0} = \frac{1}{(f(x) - f(x_0))/(x - x_0)}$.
:::

:::solution
**Formal Proof.**
Let $g = f^{-1} : (c, d) \to (a, b)$. For any $y \in (c, d)$ with $y \ne y_0$, set $x = g(y)$ so $f(x) = y$ and $f(x_0) = y_0$. Since $g$ is injective, $y \ne y_0 \implies x \ne x_0$. Thus
$$
\frac{g(y) - g(y_0)}{y - y_0} = \frac{x - x_0}{f(x) - f(x_0)} = \frac{1}{\frac{f(x) - f(x_0)}{x - x_0}}.
$$
Because $g$ is continuous at $y_0$, as $y \to y_0$ we have $x = g(y) \to g(y_0) = x_0$ (while $x \ne x_0$). Because $f$ is differentiable at $x_0$ with $f'(x_0) \ne 0$, the denominator converges to $f'(x_0) \ne 0$; by the quotient limit law (L133), $\lim_{y \to y_0} \frac{g(y) - g(y_0)}{y - y_0} = \frac{1}{f'(x_0)}$. $\square$
:::

**Exercise 3 — Cauchy's Mean Value Theorem and Concavity Inequality.**
1. For functions $f, g$ continuous on $[a, b]$ and differentiable on $(a, b)$, apply Rolle's Theorem to $H(x) = (f(b) - f(a))g(x) - (g(b) - g(a))f(x)$ to prove **Cauchy's Mean Value Theorem**: there exists $c \in (a, b)$ with $(f(b) - f(a))g'(c) = (g(b) - g(a))f'(c)$.
2. Prove via the MVT that for any twice-differentiable function $f$ with $f''(x) \ge 0$ on $(a, b)$, the tangent line lies below the graph: $f(x) \ge f(x_0) + f'(x_0)(x - x_0)$ for all $x, x_0 \in (a, b)$.

:::hint
In (1), verify $H(a) = H(b)$ algebraically! In (2), compare $f(x) - f(x_0) = f'(c)(x - x_0)$ with $f'(x_0)(x - x_0)$, noting that $f'' \ge 0$ makes $f'$ nondecreasing (Exercise 1)!
:::

:::solution
**Formal Proof.**
1. Compute $H(a)$ and $H(b)$:
$$
H(a) = f(b)g(a) - f(a)g(a) - g(b)f(a) + g(a)f(a) = f(b)g(a) - g(b)f(a),
$$
$$
H(b) = f(b)g(b) - f(a)g(b) - g(b)f(b) + g(a)f(b) = f(b)g(a) - g(b)f(a) = H(a).
$$
Since $H$ is continuous on $[a, b]$ and differentiable on $(a, b)$, Rolle's Theorem supplies $c \in (a, b)$ with $H'(c) = (f(b) - f(a))g'(c) - (g(b) - g(a))f'(c) = 0$.
2. Because $(f')' = f'' \ge 0$, Exercise 1 shows $f'$ is nondecreasing on $(a, b)$. For any $x \ne x_0$ in $(a, b)$, MVT gives $c$ strictly between $x_0$ and $x$ with $f(x) - f(x_0) = f'(c)(x - x_0)$.
   - If $x > x_0$, then $c > x_0 \implies f'(c) \ge f'(x_0)$ and $x - x_0 > 0 \implies f(x) - f(x_0) \ge f'(x_0)(x - x_0)$.
   - If $x < x_0$, then $c < x_0 \implies f'(c) \le f'(x_0)$ and $x - x_0 < 0$; multiplying by $(x - x_0) < 0$ reverses the inequality to $f(x) - f(x_0) \ge f'(x_0)(x - x_0)$.
   At $x = x_0$, equality holds trivially. $\square$
:::`,
      reflectionPrompts: [
        'Give an example of a function continuous at c that fails to be differentiable at c (e.g. |x| at 0).',
        "Why does knowing f'(x) = g'(x) on an open interval imply f - g is constant, whereas on (0, 1) union (2, 3) it need not be globally constant?"
      ]
    },
    {
      id: 'L136-riemann-integration-ftc',
      title: 'Riemann Integration, the Fundamental Theorem, and Improper Integrals',
      question:
        'Why does differentiation invert integration, and how do Darboux sums pin down integrability?',
      prerequisites: ['L135-derivatives-mean-value-theorem'],
      durationMinutes: 60,
      reference: ABBOTT_ANALYSIS,
      formula: {
        name: 'Fundamental Theorem of Calculus (Parts I and II)',
        expression: String.raw`\frac{d}{dx}\int_a^x f(t)\,dt = f(x), \qquad \int_a^b F'(t)\,dt = F(b) - F(a)`,
        context: "For continuous f on [a, b] and differentiable F with integrable F'"
      },
      extraFormulas: [
        {
          formulaName: 'Integration by parts and substitution',
          expression: String.raw`\int_a^b u(x)v'(x)\,dx = \bigl[u(x)v(x)\bigr]_a^b - \int_a^b u'(x)v(x)\,dx`,
          source: ABBOTT_ANALYSIS.title,
          theoremOrEquation: 'Chapter 7: Integration tools from the Fundamental Theorem'
        }
      ],
      overview:
        'Using upper and lower Darboux sums defines the definite integral rigorously for all bounded functions, proving every continuous (and every monotone) function is integrable. The Fundamental Theorem of Calculus unites integration and differentiation as exact inverses.',
      theory: String.raw`### Darboux upper/lower sums and Riemann integrability

Let $f : [a, b] \to \mathbb{R}$ be bounded ($m \le f(x) \le M$). A **partition** $P = \{a = x_0 < x_1 < \cdots < x_n = b\}$ cuts $[a, b]$ into subintervals $[x_{k-1}, x_k]$ of width $\Delta x_k = x_k - x_{k-1}$.

:::definition Darboux Sums and Riemann Integrability

On each subinterval $[x_{k-1}, x_k]$ of partition $P$, set $m_k = \inf_{x \in [x_{k-1}, x_k]} f(x)$ and $M_k = \sup_{x \in [x_{k-1}, x_k]} f(x)$. The **lower and upper Darboux sums** are

$$
L(f, P) = \sum_{k=1}^n m_k \Delta x_k, \qquad U(f, P) = \sum_{k=1}^n M_k \Delta x_k.
$$

The function $f$ is **Riemann (Darboux) integrable** on $[a, b]$ if $\sup_P L(f, P) = \inf_P U(f, P)$, in which case this common value is the **definite integral** $\int_a^b f(x)\,dx$.

:::

Refining a partition $P \subseteq Q$ can only raise $L(f, P) \le L(f, Q)$ and lower $U(f, Q) \le U(f, P)$, ensuring every lower sum lies below every upper sum: $L(f, P_1) \le L(f, P_1 \cup P_2) \le U(f, P_1 \cup P_2) \le U(f, P_2)$.

:::lemma Darboux Integrability Criterion and Continuity Integrability

1. **(Riemann/Darboux Criterion)** A bounded function $f : [a, b] \to \mathbb{R}$ is integrable iff for every $\varepsilon > 0$ there exists a partition $P$ with $U(f, P) - L(f, P) < \varepsilon$.
2. Every continuous function $f : [a, b] \to \mathbb{R}$ is integrable on $[a, b]$.

:::proof

1. ($\Rightarrow$) If $\int_a^b f = I = \sup_P L = \inf_P U$, given $\varepsilon > 0$ pick $P_1, P_2$ with $I - \varepsilon/2 < L(f, P_1)$ and $U(f, P_2) < I + \varepsilon/2$. Let $P = P_1 \cup P_2$; then $U(f, P) - L(f, P) \le U(f, P_2) - L(f, P_1) < \varepsilon$. ($\Leftarrow$) Conversely, for any $\varepsilon > 0$, $\inf U - \sup L \le U(f, P) - L(f, P) < \varepsilon$, forcing $\inf U = \sup L$.
2. Let $f \in C([a, b])$ and $\varepsilon > 0$. By Heine–Cantor Uniform Continuity (L134), there exists $\delta > 0$ such that $|x - y| < \delta \implies |f(x) - f(y)| < \frac{\varepsilon}{b - a}$. Choose a uniform partition $P$ with step $\Delta x_k = (b - a)/n < \delta$. On each subinterval $[x_{k-1}, x_k]$, $f$ attains its maximum $M_k$ and minimum $m_k$ (EVT), and since $|x_{\max} - x_{\min}| \le \Delta x_k < \delta$, $M_k - m_k < \frac{\varepsilon}{b - a}$. Summing gives $U(f, P) - L(f, P) = \sum_{k=1}^n (M_k - m_k)\Delta x_k < \frac{\varepsilon}{b-a}(b - a) = \varepsilon$, so $f$ is integrable by Part 1. $\square$

:::

:::

### Fundamental Theorem of Calculus and improper integrals

An **improper integral** on $[a, \infty)$ is defined as the limit $\int_a^\infty f(x)\,dx = \lim_{R \to \infty} \int_a^R f(x)\,dx$ whenever the limit exists. On compact intervals, the Fundamental Theorem connects integrals and antiderivatives.

:::theorem Fundamental Theorem of Calculus (Parts I and II)

1. **(Part I — Derivative of Accumulation)** If $f$ is integrable on $[a, b]$ and $G(x) = \int_a^x f(t)\,dt$ ($x \in [a, b]$), then $G$ is continuous on $[a, b]$; moreover, at every point $c \in [a, b]$ where $f$ is continuous, $G$ is differentiable and $G'(c) = f(c)$.
2. **(Part II — Evaluation via Antiderivative)** If $F$ is continuous on $[a, b]$, differentiable on $(a, b)$, and $F'$ is integrable on $[a, b]$, then
$$
\int_a^b F'(t)\,dt = F(b) - F(a).
$$

:::proof

**1. Part I.** If $|f(t)| \le M$ on $[a, b]$, then $|G(x) - G(y)| = |\int_y^x f(t)\,dt| \le M|x - y|$, so $G$ is Lipschitz (hence continuous, L134). Now assume $f$ is continuous at $c \in [a, b]$ and let $\varepsilon > 0$. Pick $\delta > 0$ so $|t - c| < \delta \implies |f(t) - f(c)| < \varepsilon$. For $0 < |h| < \delta$ (with $c + h \in [a, b]$), notice $\frac{G(c+h) - G(c)}{h} - f(c) = \frac{1}{h}\int_c^{c+h} (f(t) - f(c))\,dt$, which is bounded in magnitude by
$$
\left|\frac{G(c+h) - G(c)}{h} - f(c)\right| \le \frac{1}{|h|} \cdot |h| \sup_{t \text{ between } c, c+h} |f(t) - f(c)| < \varepsilon,
$$
where the strict inequality holds upon replacing $\varepsilon$ with $\varepsilon/2$ in the choice of $\delta$ (giving $\le \varepsilon/2 < \varepsilon$). Thus $G'(c) = f(c)$.

**2. Part II.** Let $P = \{a = x_0 < x_1 < \cdots < x_n = b\}$ be any partition of $[a, b]$. Apply the Mean Value Theorem (L135) to $F$ on each subinterval $[x_{k-1}, x_k]$: there exists $t_k \in (x_{k-1}, x_k)$ with $F(x_k) - F(x_{k-1}) = F'(t_k) \Delta x_k$. Telescoping across $k = 1, \dots, n$ yields
$$
F(b) - F(a) = \sum_{k=1}^n \bigl(F(x_k) - F(x_{k-1})\bigr) = \sum_{k=1}^n F'(t_k)\Delta x_k.
$$
Since $m_k \le F'(t_k) \le M_k$ on $[x_{k-1}, x_k]$, we have $L(F', P) \le F(b) - F(a) \le U(F', P)$ for *every* partition $P$. Therefore $\sup_P L(F', P) \le F(b) - F(a) \le \inf_P U(F', P)$. Because $F'$ is integrable, both ends equal $\int_a^b F'(t)\,dt$, forcing $\int_a^b F'(t)\,dt = F(b) - F(a)$. $\square$

:::

:::`,
      example: String.raw`### Evaluating moments and improper $p$-integrals

1. **Polynomial integral $\int_0^1 u^2\,du$ (used in Monte Carlo, L90):** Since $F(u) = u^3/3$ satisfies $F'(u) = u^2$ everywhere, FTC Part II gives $\int_0^1 u^2\,du = \frac{1^3}{3} - \frac{0^3}{3} = \frac{1}{3}$, and $\int_0^1 u^4\,du = \frac{1}{5}$.
2. **Improper integral $\int_1^\infty x^{-p}\,dx$ ($p > 1$):** For $R > 1$, $\int_1^R x^{-p}\,dx = \left[\frac{x^{1-p}}{1-p}\right]_1^R = \frac{1 - R^{1-p}}{p - 1}$. Because $1 - p < 0$, $R^{1-p} \to 0$ as $R \to \infty$, giving $\frac{1}{p - 1}$. At $p = 1$, $\int_1^R x^{-1}\,dx = \ln R \to \infty$.`,
      exercise: String.raw`**Exercise 1 — Proving Every Monotone Function on $[a, b]$ Is Integrable.**
Let $f : [a, b] \to \mathbb{R}$ be nondecreasing ($x \le y \implies f(x) \le f(y)$) on $[a, b]$. Using a uniform partition $P_n$ into $n$ subintervals of width $\Delta x = (b - a)/n$, prove that $U(f, P_n) - L(f, P_n) = \frac{b - a}{n}(f(b) - f(a))$ and conclude $f$ is integrable!

:::hint
Because $f$ is nondecreasing, on $[x_{k-1}, x_k]$ its infimum is $m_k = f(x_{k-1})$ and its supremum is $M_k = f(x_k)$, causing $U - L$ to telescope!
:::

:::solution
**Formal Proof.**
First, for all $x \in [a, b]$, $f(a) \le f(x) \le f(b)$, so $f$ is bounded. Let $\varepsilon > 0$ be given. For any $n \ge 1$, partition $[a, b]$ uniformly with $x_k = a + k\Delta x$ where $\Delta x = (b - a)/n$. Because $f$ is nondecreasing, on each $[x_{k-1}, x_k]$ we have $m_k = f(x_{k-1})$ and $M_k = f(x_k)$. Subtracting the Darboux sums gives a telescoping sum:
$$
U(f, P_n) - L(f, P_n) = \sum_{k=1}^n \bigl(f(x_k) - f(x_{k-1})\bigr)\Delta x = \Delta x \sum_{k=1}^n \bigl(f(x_k) - f(x_{k-1})\bigr) = \frac{b - a}{n}\bigl(f(b) - f(a)\bigr).
$$
Choosing $n > \frac{(b - a)(f(b) - f(a))}{\varepsilon}$ (Archimedean property) ensures $U(f, P_n) - L(f, P_n) < \varepsilon$. By the Darboux Criterion, $f$ is Riemann integrable on $[a, b]$. $\square$
:::

**Exercise 2 — Deriving Integration by Parts and Substitution from FTC.**
Assume $u, v$ are continuously differentiable on $[a, b]$ and $g$ is continuous while $\phi : [\alpha, \beta] \to [a, b]$ is continuously differentiable. Prove:
1. **Integration by parts:** $\int_a^b u(x)v'(x)\,dx = u(b)v(b) - u(a)v(a) - \int_a^b u'(x)v(x)\,dx$.
2. **Substitution rule:** $\int_\alpha^\beta g(\phi(t))\phi'(t)\,dt = \int_{\phi(\alpha)}^{\phi(\beta)} g(x)\,dx$.

:::hint
In (1), integrate $(uv)' = u'v + uv'$ using FTC Part II. In (2), set $G(x) = \int_a^x g(s)\,ds$ (so $G' = g$ by FTC Part I) and differentiate $G(\phi(t))$ by the Chain Rule!
:::

:::solution
**Formal Proof.**
1. By the Product Rule (L135), $(uv)'(x) = u'(x)v(x) + u(x)v'(x)$, which is continuous on $[a, b]$ and hence integrable. Applying FTC Part II to $F = uv$ yields
$$
u(b)v(b) - u(a)v(a) = \int_a^b \bigl(u'(x)v(x) + u(x)v'(x)\bigr)\,dx = \int_a^b u'(x)v(x)\,dx + \int_a^b u(x)v'(x)\,dx,
$$
and rearranging produces integration by parts.
2. Let $G(x) = \int_a^x g(s)\,ds$. Because $g$ is continuous on $[a, b]$, FTC Part I gives $G'(x) = g(x)$ everywhere on $[a, b]$. By the Chain Rule (L135), the composite $H(t) = G(\phi(t))$ is differentiable with $H'(t) = G'(\phi(t))\phi'(t) = g(\phi(t))\phi'(t)$ (continuous on $[\alpha, \beta]$). Applying FTC Part II to $H$ on $[\alpha, \beta]$ gives
$$
\int_\alpha^\beta g(\phi(t))\phi'(t)\,dt = G(\phi(\beta)) - G(\phi(\alpha)) = \int_a^{\phi(\beta)} g(s)\,ds - \int_a^{\phi(\alpha)} g(s)\,ds = \int_{\phi(\alpha)}^{\phi(\beta)} g(x)\,dx. \quad \square
$$
:::

**Exercise 3 — Proving Cauchy–Schwarz for Integrals.**
Let $f, g : [a, b] \to \mathbb{R}$ be Riemann integrable (so $f^2, g^2, fg$ are integrable). Prove formally that
$$
\left(\int_a^b f(x)g(x)\,dx\right)^2 \le \left(\int_a^b f(x)^2\,dx\right)\left(\int_a^b g(x)^2\,dx\right).
$$

:::hint
Consider the nonnegative quadratic polynomial $P(t) = \int_a^b (f(x) + t g(x))^2\,dx \ge 0$ for all $t \in \mathbb{R}$, expand it in $t$, and inspect its discriminant!
:::

:::solution
**Formal Proof.**
First handle the case $\int_a^b g(x)^2\,dx = 0$. Note that for every $t \in \mathbb{R}$, $(f(x) + t g(x))^2 \ge 0$ implies
$$
0 \le \int_a^b \bigl(f(x) + t g(x)\bigr)^2\,dx = \left(\int_a^b g^2\right) t^2 + 2\left(\int_a^b fg\right) t + \int_a^b f^2 = A t^2 + 2B t + C,
$$
where $A = \int_a^b g^2 \ge 0$, $B = \int_a^b fg$, and $C = \int_a^b f^2 \ge 0$.
- If $A = 0$, the linear function $2Bt + C \ge 0$ for all $t \in \mathbb{R}$ forces $B = 0$ (otherwise $t = -(C+1)/(2B)$ gives $-1 \ge 0$), so $B^2 = 0 = AC$.
- If $A > 0$, evaluate at $t = -B/A$:
$$
0 \le A\left(\frac{-B}{A}\right)^2 + 2B\left(\frac{-B}{A}\right) + C = C - \frac{B^2}{A} \implies B^2 \le AC.
$$
Substituting back $A, B, C$ gives $\left(\int_a^b fg\right)^2 \le \left(\int_a^b f^2\right)\left(\int_a^b g^2\right)$. $\square$
:::`,
      reflectionPrompts: [
        'Why does a jump discontinuity not break Riemann integrability, whereas a function equal to 1 on Q and 0 on R \\ Q fails?',
        'How does telescoping in FTC Part II turn a global integral into boundary values F(b) - F(a)?'
      ]
    }
  ]
);
