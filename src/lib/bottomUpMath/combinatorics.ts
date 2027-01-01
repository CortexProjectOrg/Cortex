import type { PaperReference } from '../curriculum';
import { studyPack } from '../curriculumLesson';

const BONA_COMB: PaperReference = {
  title: 'A Walk Through Combinatorics',
  authors: 'Miklós Bóna',
  citation: 'World Scientific (4th ed., 2016)',
  relevantSections:
    'Chapters 1–8: Counting, Pigeonhole Principle, Binomial Coefficients, Inclusion–Exclusion, and Generating Functions'
};

const WILF_GF: PaperReference = {
  title: 'generatingfunctionology',
  authors: 'Herbert S. Wilf',
  citation: 'A K Peters / CRC Press (3rd ed., 2006)',
  sourceUrl: 'https://www2.math.upenn.edu/~wilf/DownldGF.html',
  relevantSections: 'Chapters 1–2: Ordinary Generating Functions and Recurrence Relations'
};

const MIT_MATH_CS: PaperReference = {
  title: 'Mathematics for Computer Science',
  authors: 'Eric Lehman, F. Thomson Leighton, and Albert R. Meyer',
  citation: 'MIT OpenCourseWare, 2015',
  sourceUrl:
    'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf',
  relevantSections: 'Chapters 14–15: Sums, Asymptotics, Stirling Bounds, and Recurrences'
};

export const COMBINATORICS_PACK = studyPack(
  {
    id: 'combinatorics-counting',
    title: 'Combinatorics and counting',
    subtitle:
      'Bijective Counting, Pigeonhole Principle, Binomial Theorem, Inclusion–Exclusion, and Recurrences',
    description:
      'Counting by bijection, permutations and combinations, binomial identities, inclusion–exclusion, generating functions, and recurrences.',
    color: 'sage',
    symbol: 'C(n,k)',
    prerequisites: ['logic-and-axioms', 'math-foundations', 'mathematical-proofs']
  },
  121,
  [
    {
      id: 'L121-counting-bijections-pigeonhole',
      title: 'Bijective Counting, Permutations, Combinations, and the Pigeonhole Principle',
      question:
        'How does constructing a bijection prove two counting formulas equal without expanding either?',
      prerequisites: ['L01-sets-maps-proofs', 'L114-number-systems-arithmetic-axioms'],
      durationMinutes: 45,
      reference: BONA_COMB,
      formula: {
        name: 'Permutations and combinations',
        expression: String.raw`P(n, k) = \frac{n!}{(n-k)!}, \qquad \binom{n}{k} = \frac{n!}{k!(n-k)!}`,
        context: 'Ordered k-tuples and unordered k-element subsets of an n-element set (0 <= k <= n)'
      },
      extraFormulas: [
        {
          formulaName: 'Generalized Pigeonhole Principle',
          expression: String.raw`|A| > r |B| \implies \exists b \in B,\; |f^{-1}(b)| \ge r + 1`,
          source: BONA_COMB.title,
          theoremOrEquation: 'Chapter 1: Pigeonhole Principle'
        }
      ],
      softLinks: [
        {
          targetId: 'L04-vector-spaces-finite-fields',
          relationship: 'Coordinate counting: q^d counts d-tuples over a q-element field by the product rule.'
        },
        {
          targetId: 'L149-graphs-trees-connectivity',
          relationship: 'Graph counting: handshake lemma and tree enumeration build on bijective counting.'
        }
      ],
      overview:
        'Counting exact finite sets underpins dimension counting over finite fields, group sizes, discrete probability spaces, and complexity bounds. Rather than memorizing separate cases, bijective proofs map unfamiliar objects onto standardized lists and subsets.',
      theory: String.raw`### Fundamental counting rules and bijections

Write $[n] = \{1, 2, \dots, n\}$ for $n \ge 1$ and $[0] = \varnothing$. A finite set $A$ has cardinality $|A| = n$ if there exists a bijection $f : [n] \to A$.

:::definition Sum, Product, Quotient Rules, and Factorial / Binomial Numbers

For finite sets $A, B$:
1. **Bijection Principle:** If there exists a bijection $A \to B$, then $|A| = |B|$.
2. **Sum Rule:** If $A \cap B = \varnothing$, then $|A \cup B| = |A| + |B|$.
3. **Product Rule:** $|A \times B| = |A| \cdot |B|$.
4. **Division Rule:** If an equivalence relation partitions $A$ into classes all of equal size $d$, then $|A/{\sim}| = |A|/d$.

For integers $0 \le k \le n$, set $0! = 1$, $n! = \prod_{j=1}^n j$, $P(n, k) = \frac{n!}{(n-k)!}$ (ordered $k$-arrangements without repetition), and $\binom{n}{k} = \frac{n!}{k!(n-k)!}$ (unordered $k$-subsets).

:::

The Pigeonhole Principle states that no injective map can squeeze a larger finite set into a smaller one; its generalized form guarantees a dense fiber.

:::lemma Generalized Pigeonhole Principle

Let $f : A \to B$ be any function between nonempty finite sets. Then there exists some $b \in B$ whose fiber satisfies $|f^{-1}(b)| \ge \lceil |A| / |B| \rceil$. In particular, if $|A| > r |B|$ for an integer $r \ge 1$, then some $b \in B$ receives at least $r + 1$ elements of $A$.

:::proof

The fibers $\{f^{-1}(b) : b \in B\}$ partition $A$, so by the Sum Rule $|A| = \sum_{b \in B} |f^{-1}(b)|$. Let $M = \max_{b \in B} |f^{-1}(b)|$. Then
$$
|A| \le \sum_{b \in B} M = M |B| \implies M \ge \frac{|A|}{|B|}.
$$
Since $M$ is an integer, $M \ge \lceil |A|/|B| \rceil$. When $|A| > r|B|$, $|A|/|B| > r$, so the smallest integer at least $|A|/|B|$ is $\ge r + 1$. $\square$

:::

:::

### Counting subsets, strings, and multisets

The division rule converts ordered sequences into unordered subsets by quotienting out all $k!$ permutations of the chosen elements.

:::theorem Counting Permutations, Subsets, and Multisets (Stars and Bars)

1. The number of length-$k$ sequences of distinct elements from an $n$-set is $P(n, k) = n(n-1)\cdots(n-k+1) = \frac{n!}{(n-k)!}$, and the number of $k$-element subsets is $\binom{n}{k} = \frac{P(n, k)}{k!}$.
2. The number of all subsets (power set) of an $n$-set is $|\mathcal{P}([n])| = 2^n$.
3. **(Stars and Bars)** The number of nonnegative integer solutions $(x_1, \dots, x_n) \in \mathbb{N}^n$ to $x_1 + \cdots + x_n = k$ is $\binom{n + k - 1}{k}$.

:::proof

1. By the Product Rule, choosing an ordered $k$-tuple $(a_1, \dots, a_k)$ of distinct elements from $[n]$ gives $n$ choices for $a_1$, $n - 1$ remaining choices for $a_2$, down to $n - k + 1$ for $a_k$, yielding $P(n, k) = n!/(n-k)!$. Grouping ordered $k$-tuples that share the same underlying $k$-element subset gives equivalence classes each of size $k!$ (the permutations of those $k$ elements). By the Division Rule, the number of $k$-subsets is $P(n, k)/k! = \frac{n!}{k!(n-k)!}$.
2. Define $\chi : \mathcal{P}([n]) \to \{0, 1\}^n$ by setting $\chi(S)_i = 1$ iff $i \in S$. This indicator map has inverse $w \mapsto \{i \in [n] : w_i = 1\}$, so it is a bijection. By the Product Rule, $|\{0, 1\}^n| = 2^n$.
3. Represent a tuple $(x_1, \dots, x_n)$ summing to $k$ as a binary string of $k$ stars ($*$) and $n - 1$ bars ($\mid$): put $x_1$ stars before the first bar, $x_2$ between the first and second bars, and so on. Conversely, any string of length $n + k - 1$ with $k$ stars and $n - 1$ bars uniquely determines $n$ nonnegative integer run lengths summing to $k$. This bijection maps solutions onto choosing which $k$ of the $n + k - 1$ positions hold stars, giving count $\binom{n + k - 1}{k}$. $\square$

:::

:::`,
      example: String.raw`### Two ways to count subsets and Pigeonhole in sequences

- **Power set identity:** Since every subset has some size $k \in \{0, \dots, n\}$, partitioning $\mathcal{P}([n])$ by cardinality gives $\sum_{k=0}^n \binom{n}{k} = 2^n$. For $n = 4$: $\binom{4}{0} + \binom{4}{1} + \binom{4}{2} + \binom{4}{3} + \binom{4}{4} = 1 + 4 + 6 + 4 + 1 = 16 = 2^4$.
- **Pigeonhole modular difference:** Pick any $6$ integers $a_1, \dots, a_6$. Reducing modulo $5$ maps $6$ numbers into $5$ residue classes $\{0, 1, 2, 3, 4\}$. Since $6 > 1 \cdot 5$, at least two chosen numbers share the same remainder modulo $5$, so their difference is divisible by $5$.`,
      exercise: String.raw`**Exercise 1 — Bijective Proof of Symmetry and Subset-of-Subset Identity.**
Prove *bijectively* (without expanding factorials!) that for all integers $0 \le m \le k \le n$:
1. $\binom{n}{k} = \binom{n}{n-k}$.
2. $\binom{n}{k}\binom{k}{m} = \binom{n}{m}\binom{n-m}{k-m}$.

:::hint
For (1), map each $k$-subset $S$ to its complement $[n] \setminus S$. For (2), interpret both sides as counting pairs $(M, K)$ of nested subsets $M \subseteq K \subseteq [n]$ with $|M| = m, |K| = k$.
:::

:::solution
**Formal Proof.**
1. Define $\Phi : \mathcal{P}_k([n]) \to \mathcal{P}_{n-k}([n])$ by $\Phi(S) = [n] \setminus S$. Because $|[n] \setminus S| = n - |S| = n - k$, $\Phi$ maps into $\mathcal{P}_{n-k}([n])$, and $\Phi(\Phi(S)) = [n] \setminus ([n] \setminus S) = S$, so $\Phi$ is its own inverse (hence bijective). By the Bijection Principle, $\binom{n}{k} = \binom{n}{n-k}$.
2. Let $\mathcal{F} = \{(M, K) : M \subseteq K \subseteq [n],\; |M| = m,\; |K| = k\}$. We count $|\mathcal{F}|$ in two ways:
   - *First choose $K$, then $M$:* There are $\binom{n}{k}$ choices for the $k$-subset $K \subseteq [n]$, and for each fixed $K$ there are $\binom{k}{m}$ choices for an $m$-subset $M \subseteq K$. Hence $|\mathcal{F}| = \binom{n}{k}\binom{k}{m}$.
   - *First choose $M$, then $K \setminus M$:* There are $\binom{n}{m}$ choices for the $m$-subset $M \subseteq [n]$; to complete $K = M \cup R$ with $R \subseteq [n] \setminus M$, we must choose a $(k - m)$-subset $R$ from the remaining $n - m$ elements in $\binom{n-m}{k-m}$ ways. Hence $|\mathcal{F}| = \binom{n}{m}\binom{n-m}{k-m}$.
Equating the two counts of $|\mathcal{F}|$ proves the identity. $\square$
:::

**Exercise 2 — Positive Integer Solutions via Stars and Bars.**
Using a bijection onto nonnegative solutions, prove that the number of strictly positive integer tuples $(y_1, \dots, y_n) \in \mathbb{Z}_{>0}^n$ satisfying $y_1 + \cdots + y_n = k$ (for $k \ge n \ge 1$) is $\binom{k-1}{n-1}$.

:::hint
Substitute $x_i = y_i - 1 \ge 0$ and verify the resulting bijection.
:::

:::solution
**Formal Proof.**
Define the map $(y_1, \dots, y_n) \mapsto (y_1 - 1, \dots, y_n - 1)$. Since each $y_i \ge 1$, each $x_i = y_i - 1 \ge 0$, and $\sum_{i=1}^n x_i = \sum_{i=1}^n y_i - n = k - n$. Conversely, $(x_1, \dots, x_n) \mapsto (x_1 + 1, \dots, x_n + 1)$ provides an explicit two-sided inverse mapping nonnegative solutions summing to $k - n$ to positive solutions summing to $k$. By the Stars and Bars theorem with $n$ variables summing to $k - n$, the count is
$$
\binom{n + (k - n) - 1}{k - n} = \binom{k - 1}{k - n} = \binom{k - 1}{n - 1}. \quad \square
$$
:::

**Exercise 3 — Erdős–Szekeres Monotone Subsequence Proof via Pigeonhole.**
Prove that any sequence of $mn + 1$ distinct real numbers $a_1, a_2, \dots, a_{mn+1}$ contains either a strictly increasing subsequence of length $m + 1$ or a strictly decreasing subsequence of length $n + 1$.

:::hint
For each index $i$, let $x_i$ be the length of the longest increasing subsequence ending at $a_i$ and $y_i$ the length of the longest decreasing subsequence ending at $a_i$. Assume for contradiction $1 \le x_i \le m$ and $1 \le y_i \le n$ for all $i$, and compare $(x_i, y_i)$ with $(x_j, y_j)$ for $i < j$.
:::

:::solution
**Formal Proof.**
Assume for contradiction that every strictly increasing subsequence has length at most $m$ and every strictly decreasing subsequence has length at most $n$. For each index $i \in \{1, \dots, mn + 1\}$, let $x_i \in \{1, \dots, m\}$ be the maximum length of an increasing subsequence ending at $a_i$, and $y_i \in \{1, \dots, n\}$ the maximum length of a decreasing subsequence ending at $a_i$.

The map $i \mapsto (x_i, y_i)$ sends $mn + 1$ indices into $\{1, \dots, m\} \times \{1, \dots, n\}$, a set of size $mn$. By the Pigeonhole Principle, there exist distinct indices $i < j$ such that $(x_i, y_i) = (x_j, y_j)$. Because all $a_k$ are distinct, either $a_i < a_j$ or $a_i > a_j$:
- If $a_i < a_j$, appending $a_j$ to a length-$x_i$ increasing subsequence ending at $a_i$ produces an increasing subsequence ending at $a_j$ of length $x_i + 1$, forcing $x_j \ge x_i + 1 > x_i$, contradicting $x_i = x_j$.
- If $a_i > a_j$, appending $a_j$ to a length-$y_i$ decreasing subsequence ending at $a_i$ yields $y_j \ge y_i + 1 > y_i$, contradicting $y_i = y_j$.

Both cases contradict $(x_i, y_i) = (x_j, y_j)$, proving the claim. $\square$
:::`,
      reflectionPrompts: [
        'Why do double-counting and bijections often give simpler proofs than algebraic manipulation of factorials?',
        'How does the Pigeonhole Principle prove existence without constructing an explicit witness?'
      ]
    },
    {
      id: 'L122-binomial-theorem-multinomial',
      title: 'The Binomial Theorem, Pascal Identities, and Multinomial Coefficients',
      question: 'Why do the same coefficients count subset choices and polynomial expansion terms?',
      prerequisites: ['L121-counting-bijections-pigeonhole', 'L71-induction-recursive-arguments'],
      durationMinutes: 50,
      reference: BONA_COMB,
      formula: {
        name: 'Binomial Theorem',
        expression: String.raw`(x + y)^n = \sum_{k=0}^n \binom{n}{k} x^{n-k} y^k`,
        context: 'Holds in any commutative ring (in particular R, C, or F_p) for integer n >= 0'
      },
      extraFormulas: [
        {
          formulaName: 'Multinomial expansion',
          expression: String.raw`(x_1 + \cdots + x_m)^n = \sum_{k_1+\cdots+k_m=n} \frac{n!}{k_1!\cdots k_m!} x_1^{k_1}\cdots x_m^{k_m}`,
          source: BONA_COMB.title,
          theoremOrEquation: 'Theorem 4.6: Multinomial Theorem'
        }
      ],
      overview:
        'Expanding $(x + y)^n$ generates $2^n$ products of $x$ and $y$, and grouping terms by degree turns Pascal’s recurrence into the Binomial Theorem. Extending to $m$ variables yields multinomial coefficients used across probability, Frobenius maps, and power series.',
      theory: String.raw`### Pascal's identity and Vandermonde's convolution

The combinatorial definition $\binom{n}{k}$ satisfies a local additive recurrence enabling inductive proofs and triangular generation.

:::definition Binomial and Multinomial Coefficients

For nonnegative integers $n \ge k \ge 0$, the **binomial coefficient** $\binom{n}{k} = \frac{n!}{k!(n - k)!}$ counts the $k$-element subsets of an $n$-element set (with $0! = 1$, and $\binom{n}{k} = 0$ when $k < 0$ or $k > n$). More generally, for $k_1, \dots, k_m \ge 0$ with $k_1 + \cdots + k_m = n$, the **multinomial coefficient** $\binom{n}{k_1, \dots, k_m} = \frac{n!}{k_1! \cdots k_m!}$ counts the ordered partitions of $[n]$ into $m$ labeled blocks of sizes $k_1, \dots, k_m$.

:::

:::lemma Pascal's Identity and Hockey-Stick Identity

For all integers $n \ge 1$ and $1 \le k \le n$:
1. **Pascal's Identity:** $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$ (taking $\binom{n-1}{n} = 0$).
2. **Hockey-Stick Identity:** $\sum_{j=k}^n \binom{j}{k} = \binom{n+1}{k+1}$ for all $n \ge k \ge 0$.

:::proof

1. **Combinatorial proof (Bijection / Sum Rule):** Partition all $k$-subsets $S \subseteq [n]$ into two disjoint families according to whether $n \in S$. A $k$-subset containing $n$ is uniquely $T \cup \{n\}$ for a $(k-1)$-subset $T \subseteq [n-1]$ ($\binom{n-1}{k-1}$ subsets). A $k$-subset avoiding $n$ is a $k$-subset of $[n-1]$ ($\binom{n-1}{k}$ subsets). Summing gives Pascal's identity.
2. **Induction on $n \ge k$:** At $n = k$, $\binom{k}{k} = 1 = \binom{k+1}{k+1}$. Assuming $\sum_{j=k}^n \binom{j}{k} = \binom{n+1}{k+1}$, adding the $(n+1)$-th term and applying Pascal's identity gives
$$
\sum_{j=k}^{n+1} \binom{j}{k} = \binom{n+1}{k+1} + \binom{n+1}{k} = \binom{n+2}{k+1}. \quad \square
$$

:::

:::

### Binomial and Multinomial Theorems

Because binomial coefficients count ways to select $k$ copies of $y$ out of $n$ factors $(x+y)$, the Binomial Theorem holds in any commutative ring, including $\mathbb{R}$, $\mathbb{C}$, and $\mathbb{F}_p$.

:::theorem Binomial and Multinomial Theorems

1. For every integer $n \ge 0$ and commuting elements $x, y$,
$$
(x + y)^n = \sum_{k=0}^n \binom{n}{k} x^{n-k} y^k.
$$
2. For integers $n \ge 0$, $m \ge 1$, and commuting $x_1, \dots, x_m$,
$$
(x_1 + \cdots + x_m)^n = \sum_{\substack{k_1 + \cdots + k_m = n \\ k_i \ge 0}} \binom{n}{k_1, \dots, k_m} x_1^{k_1}\cdots x_m^{k_m}, \qquad \binom{n}{k_1, \dots, k_m} = \frac{n!}{k_1! \cdots k_m!}.
$$

:::proof

**1. Induction via Pascal's Identity.** Base $n = 0$: $(x+y)^0 = 1 = \binom{0}{0}x^0 y^0$. Assuming the formula for $n$, multiply by $(x + y)$:
$$
(x+y)^{n+1} = x \sum_{k=0}^n \binom{n}{k} x^{n-k} y^k + y \sum_{k=0}^n \binom{n}{k} x^{n-k} y^k = x^{n+1} + \sum_{k=1}^n \left[\binom{n}{k} + \binom{n}{k-1}\right] x^{n+1-k} y^k + y^{n+1},
$$
where the second sum was reindexed via $k \mapsto k - 1$. By Pascal's identity, $\binom{n}{k} + \binom{n}{k-1} = \binom{n+1}{k}$, matching $(x+y)^{n+1}$.

**2. Multinomial induction on $m$ (or counting words).** Expanding $(x_1 + \cdots + x_m)^n$ produces $m^n$ monomials obtained by selecting one variable $x_{i_r}$ from each of the $n$ factors. A monomial equals $x_1^{k_1}\cdots x_m^{k_m}$ iff $x_1$ is chosen in $k_1$ factors, $x_2$ in $k_2$ of the remaining factors, and so forth:
$$
\binom{n}{k_1}\binom{n-k_1}{k_2}\cdots\binom{n - k_1 - \cdots - k_{m-1}}{k_m} = \frac{n!}{k_1!(n-k_1)!}\frac{(n-k_1)!}{k_2!(n-k_1-k_2)!}\cdots = \frac{n!}{k_1!\cdots k_m!}. \quad \square
$$

:::

:::`,
      example: String.raw`### Alternating binomial sum and prime divisibility

Setting $x = 1, y = -1$ in $(x + y)^n$ for $n \ge 1$ gives
$$
0 = (1 - 1)^n = \sum_{k=0}^n (-1)^k \binom{n}{k} \implies \sum_{k\text{ even}} \binom{n}{k} = \sum_{k\text{ odd}} \binom{n}{k} = 2^{n-1}.
$$
Every nonempty finite set has exactly as many even-sized subsets as odd-sized subsets ($2^{n-1}$ each). Also, for prime $p$ and $1 \le k \le p - 1$, $p$ divides the numerator $p!$ of $\binom{p}{k} = \frac{p!}{k!(p-k)!}$ while $p \nmid k!(p-k)!$, so $p \mid \binom{p}{k}$, explaining why $(a+b)^p \equiv a^p + b^p \pmod p$.`,
      exercise: String.raw`**Exercise 1 — Proving Vandermonde's Identity Two Ways (Combinatorially and Algebraically).**
Prove that for all nonnegative integers $a, b, r$ with $r \le a + b$,
$$
\sum_{k=0}^r \binom{a}{k}\binom{b}{r - k} = \binom{a + b}{r},
$$
and deduce $\sum_{k=0}^n \binom{n}{k}^2 = \binom{2n}{n}$.

:::hint
Either count $r$-subsets of $A \sqcup B$ ($|A|=a, |B|=b$) by intersecting with $A$, or compare the coefficient of $x^r$ in $(1 + x)^{a+b} = (1 + x)^a (1 + x)^b$.
:::

:::solution
**Formal Proof.**
**Algebraic proof:** By the Binomial Theorem, $(1 + x)^a = \sum_{i=0}^a \binom{a}{i} x^i$ and $(1 + x)^b = \sum_{j=0}^b \binom{b}{j} x^j$. Multiplying gives $(1 + x)^{a+b} = (1 + x)^a (1 + x)^b$. On the left side, the coefficient of $x^r$ is $\binom{a+b}{r}$. On the right side, multiplying terms $x^i \cdot x^j$ contributes to $x^r$ precisely when $i + j = r$, i.e., $j = r - i$ ($0 \le i \le r$, taking $\binom{n}{k} = 0$ for $k > n$). Equating coefficients of $x^r$ gives
$$
\sum_{k=0}^r \binom{a}{k}\binom{b}{r-k} = \binom{a+b}{r}.
$$
Setting $a = b = r = n$ and using $\binom{n}{n-k} = \binom{n}{k}$ yields $\sum_{k=0}^n \binom{n}{k}^2 = \binom{2n}{n}$. $\square$
:::

**Exercise 2 — Weighted Binomial Sum via Algebra or Differentiation.**
Prove that for every integer $n \ge 1$,
$$
\sum_{k=0}^n k \binom{n}{k} = n 2^{n-1}.
$$

:::hint
Use the absorption identity $k\binom{n}{k} = n\binom{n-1}{k-1}$ for $k \ge 1$ (or count pointed subsets $(x, S)$ with $x \in S \subseteq [n]$ in two ways).
:::

:::solution
**Formal Proof.**
For $k = 0$, the summand is $0$. For $1 \le k \le n$, direct factorial algebra gives
$$
k\binom{n}{k} = k \frac{n!}{k!(n-k)!} = n \frac{(n-1)!}{(k-1)!((n-1)-(k-1))!} = n \binom{n-1}{k-1}.
$$
Summing from $k = 1$ to $n$ and substituting $j = k - 1$ gives
$$
\sum_{k=0}^n k \binom{n}{k} = n \sum_{k=1}^n \binom{n-1}{k-1} = n \sum_{j=0}^{n-1} \binom{n-1}{j} = n \cdot 2^{n-1},
$$
using $(1 + 1)^{n-1} = 2^{n-1}$. $\square$
:::

**Exercise 3 — Bernoulli's Inequality via the Binomial Theorem.**
For real $x \ge 0$ and integer $n \ge 1$, prove $(1 + x)^n \ge 1 + nx$ from the Binomial Theorem, and show how $(1 + x)^n \ge \frac{n(n-1)}{2} x^2$ ($n \ge 2$) proves that $r^n \to \infty$ for every $r > 1$.

:::hint
Every term $\binom{n}{k} x^k$ in the Binomial expansion is nonnegative when $x \ge 0$.
:::

:::solution
**Formal Proof.**
By the Binomial Theorem, $(1 + x)^n = 1 + nx + \sum_{k=2}^n \binom{n}{k} x^k$. Since $x \ge 0$ and $\binom{n}{k} > 0$, every term for $k \ge 2$ is nonnegative, immediately yielding $(1 + x)^n \ge 1 + nx$.

For $n \ge 2$ and $x > 0$, keeping only the $k = 2$ term gives $(1 + x)^n \ge \binom{n}{2} x^2 = \frac{n(n-1)}{2}x^2$ (indeed $(1 + x)^n \ge 1 + nx$). Writing $r = 1 + x$ with $x = r - 1 > 0$, we obtain $r^n \ge 1 + n(r - 1)$, which exceeds any given bound $M > 0$ as soon as $n > \frac{M - 1}{r - 1}$. $\square$
:::`,
      reflectionPrompts: [
        'Why does Pascal’s identity fail if we forget the convention 0! = 1?',
        'What additional assumption in the Binomial Theorem would fail if x and y were noncommuting matrices?'
      ]
    },
    {
      id: 'L123-inclusion-exclusion-generating-functions',
      title: 'Inclusion–Exclusion, Derangements, and Generating Functions',
      question:
        'How do alternating sums and formal power series turn overlapping constraints into closed formulas?',
      prerequisites: ['L122-binomial-theorem-multinomial'],
      durationMinutes: 55,
      reference: WILF_GF,
      formula: {
        name: 'Principle of Inclusion–Exclusion (PIE)',
        expression: String.raw`\left|\bigcup_{i=1}^n A_i\right| = \sum_{\varnothing \ne I \subseteq [n]} (-1)^{|I|-1} \left|\bigcap_{i \in I} A_i\right|`,
        context: 'Exact cardinality of a union of n finite sets'
      },
      extraFormulas: [
        {
          formulaName: 'Number of derangements D_n',
          expression: String.raw`D_n = n! \sum_{k=0}^n \frac{(-1)^k}{k!}`,
          source: BONA_COMB.title,
          theoremOrEquation: 'Theorem 7.6: Permutations with zero fixed points'
        }
      ],
      overview:
        'When sets overlap, naive addition overcounts intersections. Inclusion–Exclusion uses the alternating binomial identity to ensure every element is counted exactly once, while ordinary generating functions encode entire infinite counting sequences as single algebraic expressions.',
      theory: String.raw`### The Principle of Inclusion–Exclusion

Let $U$ be a finite universe containing subsets $A_1, \dots, A_n$. Instead of tracing $2^n$ regions ad hoc, Inclusion–Exclusion computes $|\bigcup_{i=1}^n A_i|$ and its complement $|U \setminus \bigcup_{i=1}^n A_i|$ with one alternating sum.

:::definition Derangement and Ordinary Generating Function

A **derangement** of $[n]$ is a bijection $\pi : [n] \to [n]$ with no fixed points ($\pi(i) \ne i$ for all $i \in [n]$); let $D_n$ denote the number of derangements of $[n]$ (with $D_0 = 1$).

Given a sequence $(a_n)_{n \ge 0}$, its **ordinary generating function** (OGF) is the formal power series

$$
A(x) = \sum_{n=0}^\infty a_n x^n.
$$

:::

Algebraic operations on formal power series mirror combinatorial operations directly: adding two OGFs adds sequences (Sum Rule), and multiplying $A(x)B(x) = \sum_{n \ge 0} \left(\sum_{k=0}^n a_k b_{n-k}\right) x^n$ corresponds to partitioned products.

:::lemma Alternating Indicator Identity for Inclusion–Exclusion

For any element $x \in U$ lying in exactly $m \ge 0$ of the sets $A_1, \dots, A_n$, define $\mathbf{1}_I(x) = 1$ if $x \in \bigcap_{i \in I} A_i$ and $0$ otherwise (with $\mathbf{1}_\varnothing(x) = 1$). Then

$$
\sum_{I \subseteq [n]} (-1)^{|I|} \mathbf{1}_I(x) = \begin{cases} 1, & m = 0, \\ 0, & m \ge 1. \end{cases}
$$

:::proof

Let $S = \{i \in [n] : x \in A_i\}$, so $|S| = m$. Notice $x \in \bigcap_{i \in I} A_i$ iff $I \subseteq S$. Hence $\mathbf{1}_I(x) = 1$ precisely for the subsets $I \subseteq S$. Grouping by size $k = |I|$ gives
$$
\sum_{I \subseteq [n]} (-1)^{|I|} \mathbf{1}_I(x) = \sum_{I \subseteq S} (-1)^{|I|} = \sum_{k=0}^m (-1)^k \binom{m}{k}.
$$
If $m = 0$, the single term $k = 0$ evaluates to $1$. If $m \ge 1$, the Binomial Theorem gives $(1 - 1)^m = 0$. $\square$

:::

:::

Summing the alternating indicator identity over all $x \in U$ yields both Inclusion–Exclusion and the exact formula for derangements.

:::theorem Inclusion–Exclusion and Derangement Formula

1. For finite sets $A_1, \dots, A_n \subseteq U$,
$$
\left|U \setminus \bigcup_{i=1}^n A_i\right| = \sum_{I \subseteq [n]} (-1)^{|I|} \left|\bigcap_{i \in I} A_i\right| \quad \text{and} \quad \left|\bigcup_{i=1}^n A_i\right| = \sum_{\varnothing \ne I \subseteq [n]} (-1)^{|I|-1} \left|\bigcap_{i \in I} A_i\right|.
$$
2. For all $n \ge 0$, $D_n = n! \sum_{k=0}^n \frac{(-1)^k}{k!}$.
3. **(Geometric Formal Series)** In the ring of formal power series, $(1 - x)^{-1} = \sum_{n=0}^\infty x^n$ and $(1 - x)^{-m} = \sum_{n=0}^\infty \binom{n + m - 1}{n} x^n$ for $m \ge 1$.

:::proof

**1. Proof of PIE.** Sum the lemma over all $x \in U$:
$$
\left|U \setminus \bigcup_{i=1}^n A_i\right| = \sum_{x \in U} \sum_{I \subseteq [n]} (-1)^{|I|} \mathbf{1}_I(x) = \sum_{I \subseteq [n]} (-1)^{|I|} \sum_{x \in U} \mathbf{1}_I(x) = \sum_{I \subseteq [n]} (-1)^{|I|} \left|\bigcap_{i \in I} A_i\right|.
$$
Subtracting this from $|U| = \left|\bigcap_{i \in \varnothing} A_i\right|$ yields the union formula.

**2. Derangements.** Take $U = S_n$ (all $n!$ permutations) and let $A_i = \{\pi \in S_n : \pi(i) = i\}$. For any $I \subseteq [n]$ of size $k$, a permutation fixing every $i \in I$ permutes the remaining $n - k$ elements arbitrarily, so $|\bigcap_{i \in I} A_i| = (n - k)!$. Summing over the $\binom{n}{k}$ subsets $I$ of size $k$ gives
$$
D_n = \sum_{k=0}^n (-1)^k \binom{n}{k} (n - k)! = \sum_{k=0}^n (-1)^k \frac{n!}{k!} = n! \sum_{k=0}^n \frac{(-1)^k}{k!}.
$$

**3. Formal series inverse and Stars-and-Bars OGF.** Multiplying $(1 - x) \sum_{n \ge 0} x^n$ telescopes to $1$, proving $(1 - x)^{-1} = \sum_{n \ge 0} x^n$. Raising to the $m$-th power, the coefficient of $x^n$ in $(1 - x)^{-m} = (\sum_{j \ge 0} x^j)^m$ counts the number of nonnegative tuples $(j_1, \dots, j_m)$ summing to $n$, which by Stars and Bars (L121) is $\binom{n + m - 1}{n}$. $\square$

:::

:::`,
      example: String.raw`### Counting onto maps and derangements of 4 items

1. **Derangements $D_4$:**
   $$
   D_4 = 4!\left(1 - 1 + \frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!}\right) = 24 \cdot \left(\frac{1}{2} - \frac{1}{6} + \frac{1}{24}\right) = 12 - 4 + 1 = 9.
   $$
   Notice $D_4 / 4! = 9/24 = 0.375 \approx e^{-1} \approx 0.36788$.
2. **Extracting a restricted sum with OGFs:** The number of solutions to $x_1 + x_2 + x_3 = 7$ with $x_i \in \{0, 1, 2, 3\}$ is the coefficient $[x^7](1 + x + x^2 + x^3)^3 = [x^7](1 - x^4)^3 (1 - x)^{-3}$. Expanding $(1 - x^4)^3 = 1 - 3x^4 + 3x^8 - x^{12}$, only $1$ and $-3x^4$ contribute at degree $\le 7$:
   $$
   \binom{7 + 3 - 1}{7} - 3\binom{3 + 3 - 1}{3} = \binom{9}{7} - 3\binom{5}{3} = 36 - 30 = 6.
   $$`,
      exercise: String.raw`**Exercise 1 — Deriving Euler's Totient Product Formula via Inclusion–Exclusion.**
Let $n \ge 2$ have distinct prime divisors $p_1, \dots, p_k$. Using Inclusion–Exclusion on $U = \{1, \dots, n\}$ and $A_i = \{m \in U : p_i \mid m\}$, give an independent proof that
$$
\varphi(n) = n \prod_{i=1}^k \left(1 - \frac{1}{p_i}\right).
$$

:::hint
For any subset $I \subseteq [k]$, $|\bigcap_{i \in I} A_i|$ counts multiples of $\prod_{i \in I} p_i$ in $\{1, \dots, n\}$, which equals $n / \prod_{i \in I} p_i$.
:::

:::solution
**Formal Proof.**
A positive integer $m \in U = \{1, \dots, n\}$ satisfies $\gcd(m, n) = 1$ iff $m$ is divisible by none of the prime factors $p_1, \dots, p_k$ of $n$; thus $\varphi(n) = |U \setminus \bigcup_{i=1}^k A_i|$. For any subset $I \subseteq [k]$, since the primes $p_i$ are distinct, $m$ is divisible by every $p_i$ ($i \in I$) iff $\prod_{i \in I} p_i$ divides $m$. Because $\prod_{i \in I} p_i$ divides $n$, the count of such multiples in $\{1, \dots, n\}$ is exact:
$$
\left|\bigcap_{i \in I} A_i\right| = \frac{n}{\prod_{i \in I} p_i}.
$$
By Inclusion–Exclusion,
$$
\varphi(n) = \sum_{I \subseteq [k]} (-1)^{|I|} \frac{n}{\prod_{i \in I} p_i} = n \sum_{I \subseteq [k]} \prod_{i \in I} \left(-\frac{1}{p_i}\right) = n \prod_{i=1}^k \left(1 - \frac{1}{p_i}\right),
$$
where the last equality expands the product over all $2^k$ choices of picking either $1$ or $-1/p_i$ from each factor. $\square$
:::

**Exercise 2 — Counting Surjective Functions by Inclusion–Exclusion.**
Let $|A| = m$ and $|B| = n$ ($m, n \ge 1$). Prove that the number of surjective functions $f : A \to B$ is
$$
\sum_{k=0}^n (-1)^k \binom{n}{k} (n - k)^m.
$$

:::hint
Let $U$ be all $n^m$ maps $A \to B$, and let $F_b = \{f \in U : b \notin f(A)\}$ be the functions missing $b \in B$.
:::

:::solution
**Formal Proof.**
Let $U$ be the set of all functions $f : A \to B$, so $|U| = n^m$. For each $b \in B$, let $F_b = \{f \in U : b \notin f(A)\}$ be the maps avoiding output $b$. A function is surjective iff it belongs to none of the $F_b$, i.e., iff it lies in $U \setminus \bigcup_{b \in B} F_b$.

For any $k$-element subset $I \subseteq B$, a map lies in $\bigcap_{b \in I} F_b$ iff its image lies in $B \setminus I$, a set of size $n - k$; there are $(n - k)^m$ such functions. There are $\binom{n}{k}$ subsets $I$ of size $k$. By Inclusion–Exclusion,
$$
\left|U \setminus \bigcup_{b \in B} F_b\right| = \sum_{k=0}^n (-1)^k \binom{n}{k} (n - k)^m. \quad \square
$$
:::

**Exercise 3 — Proving the Derangement Recurrence Combinatorially and via Generating Functions.**
Prove directly that for $n \ge 2$, $D_n = (n - 1)(D_{n-1} + D_{n-2})$. Then use this recurrence to verify $D_n - n D_{n-1} = (-1)^n$ for all $n \ge 1$.

:::hint
For a derangement $\pi$ of $[n]$, fix $k = \pi(1) \in \{2, \dots, n\}$ ($n - 1$ choices) and split into the two cases $\pi(k) = 1$ versus $\pi(k) \ne 1$.
:::

:::solution
**Formal Proof.**
**Part 1 (Recurrence):** Let $\pi$ be a derangement of $[n]$ ($n \ge 2$). Because $\pi(1) \ne 1$, there are $n - 1$ choices for $k = \pi(1) \in \{2, \dots, n\}$. Partition these derangements into two disjoint cases:
- *Case 1 ($\pi(k) = 1$):* Then $\pi$ swaps $1$ and $k$, and restricts to a derangement of the remaining $n - 2$ elements $[n] \setminus \{1, k\}$, giving $D_{n-2}$ completions.
- *Case 2 ($\pi(k) \ne 1$):* Consider the bijection $\tilde{\pi}$ on $\{2, \dots, n\}$ defined by $\tilde{\pi}(j) = \pi(j)$ for $\pi(j) \ne 1$, and $\tilde{\pi}(j) = k$ for the unique $j$ with $\pi(j) = 1$ (note $j \ne k$ since $\pi(k) \ne 1$, so $\tilde{\pi}(j) = k \ne j$). Thus $\tilde{\pi}$ is a derangement of $\{2, \dots, n\}$ ($D_{n-1}$ completions), and $\pi$ is uniquely recovered from $\tilde{\pi}$ and $k$.

Summing both cases over the $n - 1$ choices of $k$ gives $D_n = (n - 1)(D_{n-1} + D_{n-2})$.

**Part 2 (Single-step telescoping):** Rewrite the recurrence as $D_n - n D_{n-1} = -(D_{n-1} - (n - 1) D_{n-2})$. Using induction from $n = 1$ ($D_1 - 1 \cdot D_0 = 0 - 1 = (-1)^1$), each increment flips the sign, yielding $D_n - n D_{n-1} = (-1)^n$ for all $n \ge 1$. $\square$
:::`,
      reflectionPrompts: [
        'Why does Inclusion–Exclusion alternate signs at each intersection size?',
        'How does converting a sequence into an ordinary generating function turn convolution sums into ordinary polynomial multiplication?'
      ]
    },
    {
      id: 'L124-recurrences-asymptotic-bounds',
      title: 'Linear Recurrences, Asymptotic Estimates, and Stirling Bounds',
      question:
        'How do characteristic roots and integral comparisons predict the growth of recurrences and factorials?',
      prerequisites: ['L123-inclusion-exclusion-generating-functions', 'L115-elementary-functions-algebra'],
      durationMinutes: 55,
      reference: MIT_MATH_CS,
      formula: {
        name: 'Factorial asymptotic bounds (weak Stirling)',
        expression: String.raw`\left(\frac{n}{e}\right)^n \le n! \le e n \left(\frac{n}{e}\right)^n`,
        context: 'Elementary tight exponential-growth bounds for n! (n >= 1)'
      },
      extraFormulas: [
        {
          formulaName: 'Characteristic polynomial of a linear recurrence',
          expression: String.raw`a_n = c_1 a_{n-1} + \cdots + c_d a_{n-d} \;\longleftrightarrow\; r^d - c_1 r^{d-1} - \cdots - c_d = 0`,
          source: WILF_GF.title,
          theoremOrEquation: 'Chapter 1: Solving constant-coefficient homogeneous recurrences'
        }
      ],
      softLinks: [
        {
          targetId: 'L97-cost-models-asymptotics',
          relationship:
            'Algorithmic runtime: asymptotic growth classes O, Omega, Theta build on recurrence bounds.'
        },
        {
          targetId: 'L88-dft-fast-fourier-transform',
          relationship: 'Divide-and-conquer: T(N) = 2T(N/2) + cN yields N log N via recursion-tree summation.'
        }
      ],
      overview:
        'Analyzing algorithms and combinatorial counts requires extracting closed forms and tight growth bounds from recursive definitions. Characteristic equations solve constant-coefficient linear recurrences exactly, while elementary telescoping and geometric comparisons bound sums and factorials.',
      theory: String.raw`### Homogeneous linear recurrences

Consider a sequence $(a_n)_{n \ge 0}$ satisfying $a_n = c_1 a_{n-1} + c_2 a_{n-2} + \cdots + c_d a_{n-d}$ ($c_d \ne 0$). Trying an exponential ansatz $a_n = r^n$ ($r \ne 0$) and dividing by $r^{n-d}$ gives the **characteristic equation** $r^d - c_1 r^{d-1} - \cdots - c_d = 0$.

:::definition Characteristic Polynomial and Harmonic Numbers

For the linear recurrence $a_n - \sum_{j=1}^d c_j a_{n-j} = 0$, its **characteristic polynomial** is $P(r) = r^d - \sum_{j=1}^d c_j r^{d-j}$.

For $n \ge 1$, the $n$-th **harmonic number** is $H_n = \sum_{k=1}^n \frac{1}{k}$.

:::

Because a linear recurrence is closed under sums and scalar multiples of solutions, distinct characteristic roots produce a basis for all initial conditions via the generating function denominator.

:::lemma Generating Function of a Second-Order Recurrence

Let $a_n = c_1 a_{n-1} + c_2 a_{n-2}$ for $n \ge 2$ with $c_2 \ne 0$. Its OGF $A(x) = \sum_{n \ge 0} a_n x^n$ equals the rational function

$$
A(x) = \frac{a_0 + (a_1 - c_1 a_0)x}{1 - c_1 x - c_2 x^2}.
$$

Consequently, if the characteristic polynomial $r^2 - c_1 r - c_2 = (r - r_1)(r - r_2)$ has distinct roots $r_1 \ne r_2$, then there exist unique constants $\alpha, \beta$ with $a_n = \alpha r_1^n + \beta r_2^n$ for all $n \ge 0$.

:::proof

Multiply $a_n - c_1 a_{n-1} - c_2 a_{n-2} = 0$ by $x^n$ and sum over $n \ge 2$:
$$
\bigl(A(x) - a_0 - a_1 x\bigr) - c_1 x\bigl(A(x) - a_0\bigr) - c_2 x^2 A(x) = 0.
$$
Collecting $A(x)$ terms gives $(1 - c_1 x - c_2 x^2)A(x) = a_0 + (a_1 - c_1 a_0)x$. Notice $1 - c_1 x - c_2 x^2 = (1 - r_1 x)(1 - r_2 x)$ when $r^2 - c_1 r - c_2 = (r - r_1)(r - r_2)$. When $r_1 \ne r_2$, partial fractions decompose
$$
\frac{a_0 + (a_1 - c_1 a_0)x}{(1 - r_1 x)(1 - r_2 x)} = \frac{\alpha}{1 - r_1 x} + \frac{\beta}{1 - r_2 x} = \sum_{n=0}^\infty (\alpha r_1^n + \beta r_2^n)x^n,
$$
where equating $n = 0$ and $n = 1$ coefficients ($\alpha + \beta = a_0$, $\alpha r_1 + \beta r_2 = a_1$) has unique solution since $r_1 - r_2 \ne 0$. $\square$

:::

:::

### Bounding $n!$, $H_n$, and divide-and-conquer trees

Before calculus or right alongside discrete math, elementary algebraic bounds pin down $\ln(n!)$, $H_n$, and divide-and-conquer recurrences up to constant factors.

:::theorem Elementary Harmonic and Weak Stirling Factorial Bounds

1. **(Harmonic logarithm bound)** For every integer $m \ge 1$, $\frac{1}{2} \le \sum_{k=m+1}^{2m} \frac{1}{k} \le 1$; hence $\frac{k}{2} + 1 \le H_{2^k} \le k + 1$ for all $k \ge 0$, proving $H_n = \Theta(\log n)$.
2. **(Weak Stirling factorial bound)** For every integer $n \ge 1$,
$$
\left(\frac{n}{e}\right)^n \le n! \le e n \left(\frac{n}{e}\right)^n.
$$
Equivalently, $\ln(n!) = n \ln n - n + \Theta(\ln n) = \Theta(n \log n)$.

:::proof

**1. Harmonic dyadic grouping.** For $m + 1 \le k \le 2m$, $\frac{1}{2m} \le \frac{1}{k} \le \frac{1}{m}$. Summing over $m$ terms gives $\frac{1}{2} = m \cdot \frac{1}{2m} \le \sum_{k=m+1}^{2m} \frac{1}{k} \le m \cdot \frac{1}{m} = 1$. Splitting $H_{2^k} = 1 + \sum_{j=0}^{k-1} \sum_{i = 2^j + 1}^{2^{j+1}} \frac{1}{i}$ gives $1 + \frac{k}{2} \le H_{2^k} \le 1 + k$. For any $n \ge 1$, pick $k = \lfloor \log_2 n \rfloor$ so $2^k \le n < 2^{k+1}$; monotonicity gives $\frac{1}{2}\log_2 n \le H_n \le \log_2 n + 2$.

**2. Factorial bounds via $e^n$ and $(1 + 1/k)^k < e < (1 + 1/k)^{k+1}$.** Recall the classical bounding property of $e = \lim_{k\to\infty}(1 + 1/k)^k = \sum_{m=0}^\infty \frac{1}{m!}$: for every integer $k \ge 1$, $(1 + 1/k)^k < e < (1 + 1/k)^{k+1}$, and for $n \ge 1$, $n^n/n!$ is one positive summand in $e^n = \sum_{m=0}^\infty \frac{n^m}{m!}$, immediately yielding $\frac{n^n}{n!} \le e^n \implies n! \ge (n/e)^n$. For the upper bound, multiply $(1 + 1/k)^{k+1} > e$ over $k = 1, \dots, n - 1$ to obtain a telescoping product:
$$
e^{n-1} < \prod_{k=1}^{n-1} \left(\frac{k+1}{k}\right)^{k+1} = \frac{2^2}{1^2} \frac{3^3}{2^3} \cdots \frac{n^n}{(n-1)^n} = \frac{n^n}{(n-1)!} = \frac{n \cdot n^n}{n!}.
$$
Rearranging gives $n! < e n \left(\frac{n}{e}\right)^n$. Combining both bounds proves $\left(\frac{n}{e}\right)^n \le n! \le e n \left(\frac{n}{e}\right)^n$. $\square$

:::

:::`,
      example: String.raw`### Solving Binet's Fibonacci formula via OGFs

For $F_0 = 0, F_1 = 1$, $F_n = F_{n-1} + F_{n-2}$ ($n \ge 2$), the OGF lemma yields
$$
F(x) = \frac{x}{1 - x - x^2} = \frac{1}{\sqrt{5}}\left(\frac{1}{1 - \phi x} - \frac{1}{1 - \hat{\phi} x}\right),
$$
where $\phi = \frac{1 + \sqrt{5}}{2}$ and $\hat{\phi} = \frac{1 - \sqrt{5}}{2}$ are the roots of $r^2 - r - 1 = 0$. Extracting $[x^n]F(x)$ gives Binet's exact formula $F_n = \frac{\phi^n - \hat{\phi}^n}{\sqrt{5}}$. Notice $|\hat{\phi}| < 1$, so $F_n$ is the nearest integer to $\phi^n / \sqrt{5}$.`,
      exercise: String.raw`**Exercise 1 — Repeated Root Case of Linear Recurrences.**
Suppose $a_n = 2r a_{n-1} - r^2 a_{n-2}$ ($n \ge 2, r \ne 0$) so the characteristic polynomial $(t - r)^2$ has a repeated root $r$. Prove via generating functions that $a_n = (\alpha + \beta n) r^n$ for unique constants $\alpha, \beta$.

:::hint
Substitute $c_1 = 2r, c_2 = -r^2$ into the OGF lemma to obtain denominator $(1 - rx)^2$, then apply Theorem 3 of L123 for $(1 - rx)^{-2} = \sum_{n \ge 0} (n + 1) r^n x^n$.
:::

:::solution
**Formal Proof.**
By the OGF Lemma with $c_1 = 2r, c_2 = -r^2$,
$$
A(x) = \frac{a_0 + (a_1 - 2r a_0)x}{1 - 2rx + r^2 x^2} = \frac{a_0 + (a_1 - 2r a_0)x}{(1 - rx)^2}.
$$
Rewrite the numerator in powers of $(1 - rx)$ or decompose into $\frac{A_1}{1 - rx} + \frac{A_2}{(1 - rx)^2}$: writing $a_0 + (a_1 - 2ra_0)x = A_1(1 - rx) + A_2$ gives $-A_1 r = a_1 - 2ra_0$ and $A_1 + A_2 = a_0$, so $A_1 = 2a_0 - a_1/r$ and $A_2 = a_1/r - a_0$. Using $(1 - rx)^{-1} = \sum_{n \ge 0} r^n x^n$ and $(1 - rx)^{-2} = \sum_{n \ge 0} (n + 1) r^n x^n$ (L123 with $m = 2$), the coefficient of $x^n$ is
$$
a_n = \bigl(A_1 + A_2(n + 1)\bigr)r^n = \left(a_0 + \left(\frac{a_1}{r} - a_0\right)n\right)r^n,
$$
which has the exact form $(\alpha + \beta n)r^n$ with $\alpha = a_0$ and $\beta = a_1/r - a_0$. Uniqueness follows from matching $n = 0$ and $n = 1$. $\square$
:::

**Exercise 2 — Solving a Divide-and-Conquer Recurrence by Induction.**
Define $T(1) = 0$ and $T(n) = 2T(n/2) + n$ for powers of two $n = 2^k$ ($k \ge 0$). Prove by induction on $k$ that $T(2^k) = k 2^k = n \log_2 n$.

:::hint
Check $k = 0$ ($T(1) = 0 = 0 \cdot 1$), then plug the hypothesis $T(2^k) = k 2^k$ into $T(2^{k+1}) = 2 T(2^k) + 2^{k+1}$.
:::

:::solution
**Formal Proof.**
Proceed by ordinary induction on $k \ge 0$ where $n = 2^k$:
- *Base case ($k = 0$):* $T(2^0) = T(1) = 0 = 0 \cdot 2^0$.
- *Inductive step:* Assume $T(2^k) = k 2^k$ for some $k \ge 0$. Applying the recurrence at $n = 2^{k+1}$ gives
$$
T(2^{k+1}) = 2 T(2^k) + 2^{k+1} = 2(k 2^k) + 2^{k+1} = k 2^{k+1} + 2^{k+1} = (k + 1)2^{k+1}.
$$
Since $k = \log_2 n$, this proves $T(n) = n \log_2 n$ for every power of two $n \ge 1$. $\square$
:::

**Exercise 3 — Bounding the Central Binomial Coefficient $\binom{2n}{n}$.**
Prove purely by elementary counting and algebra (without Stirling) that for every integer $n \ge 1$,
$$
\frac{4^n}{2n + 1} \le \binom{2n}{n} \le 4^n.
$$

:::hint
Notice $\binom{2n}{n}$ is the single largest binomial coefficient in $(1 + 1)^{2n} = \sum_{k=0}^{2n} \binom{2n}{k}$, which has $2n + 1$ nonnegative terms!
:::

:::solution
**Formal Proof.**
By the Binomial Theorem, $4^n = (1 + 1)^{2n} = \sum_{k=0}^{2n} \binom{2n}{k}$.
1. *Upper bound:* Since every term $\binom{2n}{k}$ is positive, the single $k = n$ term satisfies $\binom{2n}{n} \le \sum_{k=0}^{2n} \binom{2n}{k} = 4^n$.
2. *Lower bound:* Compare adjacent binomial coefficients via their ratio for $0 \le k < 2n$:
$$
\frac{\binom{2n}{k+1}}{\binom{2n}{k}} = \frac{2n - k}{k + 1}.
$$
This ratio is $\ge 1$ iff $2n - k \ge k + 1 \iff k \le n - \frac{1}{2}$, i.e., for $0 \le k \le n - 1$, and $< 1$ for $n \le k \le 2n - 1$. Thus $\binom{2n}{n}$ is the maximum among all $2n + 1$ terms in the sum:
$$
4^n = \sum_{k=0}^{2n} \binom{2n}{k} \le (2n + 1)\binom{2n}{n} \implies \binom{2n}{n} \ge \frac{4^n}{2n + 1}. \quad \square
$$
:::`,
      reflectionPrompts: [
        'Why do repeated roots of the characteristic polynomial multiply r^n by powers of n?',
        'How does bounding a sum by (number of terms) x (maximum term) immediately give both upper and lower exponential asymptotics for C(2n, n)?'
      ]
    }
  ]
);
