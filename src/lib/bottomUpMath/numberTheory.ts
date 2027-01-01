import type { PaperReference } from '../curriculum';
import { studyPack } from '../curriculumLesson';

const BURTON_NT: PaperReference = {
  title: 'Elementary Number Theory',
  authors: 'David M. Burton',
  citation: 'McGraw-Hill (7th ed., 2011)',
  relevantSections: 'Chapters 2–8: Divisibility, Primes, Congruences, Euler Totient, and Primitive Roots'
};

const HARDY_WRIGHT: PaperReference = {
  title: 'An Introduction to the Theory of Numbers',
  authors: 'G. H. Hardy and E. M. Wright',
  citation: 'Oxford University Press (6th ed., 2008)',
  relevantSections: 'Chapters 1–6 and 10: Divisibility, Primes, Congruences, and Continued Fractions'
};

export const NUMBER_THEORY_PACK = studyPack(
  {
    id: 'elementary-number-theory',
    title: 'Elementary number theory',
    subtitle:
      'Divisibility, Primes, Congruences, Chinese Remainder Theorem, Primitive Roots, and Continued Fractions',
    description:
      'Euclidean division, unique prime factorization, linear congruences, Euler totient, multiplicative order, and continued fractions.',
    color: 'ochre',
    symbol: 'gcd',
    prerequisites: ['logic-and-axioms', 'mathematical-proofs', 'abstract-algebra']
  },
  117,
  [
    {
      id: 'L117-divisibility-primes-euclidean',
      title: 'Divisibility, Euclidean Algorithm, Primes, and Unique Factorization',
      question: 'Why does every integer greater than 1 factor uniquely into primes?',
      prerequisites: ['L114-number-systems-arithmetic-axioms', 'L71-induction-recursive-arguments'],
      durationMinutes: 55,
      reference: BURTON_NT,
      formula: {
        name: 'Fundamental Theorem of Arithmetic',
        expression: String.raw`n = \prod_{j=1}^r p_j^{e_j} \quad (p_1 < p_2 < \cdots < p_r \text{ prime},\; e_j \ge 1)`,
        context: 'Existence and uniqueness up to ordering of prime factors for every integer n >= 2'
      },
      extraFormulas: [
        {
          formulaName: "Euclid's Lemma",
          expression: String.raw`p \text{ prime} \land p \mid ab \implies (p \mid a \lor p \mid b)`,
          source: BURTON_NT.title,
          theoremOrEquation: 'Theorem 3.1: Prime divisibility of a product'
        }
      ],
      softLinks: [
        {
          targetId: 'L125-rings-ideals-quotients',
          relationship:
            'Ring generalization: integers motivate principal ideal domains and unique factorization domains.'
        }
      ],
      overview:
        'Unpack integer division with remainder, the extended Euclidean algorithm, Euclid’s lemma, and the complete proof of the Fundamental Theorem of Arithmetic.',
      theory: String.raw`### Division algorithm and greatest common divisors

For integers $a, d$ with $d \ne 0$, we say $d$ **divides** $a$ (written $d \mid a$) if there exists $k \in \mathbb{Z}$ with $a = dk$. The integer division theorem guarantees unique quotients and remainders.

:::definition Division Algorithm and Greatest Common Divisor

Given integers $a \in \mathbb{Z}$ and $b \in \mathbb{Z}_{>0}$, there exist unique integers $q, r \in \mathbb{Z}$ such that

$$
a = qb + r \qquad \text{and} \qquad 0 \le r < b.
$$

For integers $a, b$ not both zero, their **greatest common divisor** $\gcd(a, b)$ is the largest positive integer $d$ dividing both $a$ and $b$. An integer $p \ge 2$ is **prime** if its only positive divisors are $1$ and $p$; integers $a, b$ are **coprime** if $\gcd(a, b) = 1$.

:::

Using strong induction and the Well-Ordering Principle, Bézout's identity yields **Euclid's Lemma**—the exact engine forcing prime factorizations to be unique.

:::lemma Bézout's Identity and Euclid's Lemma

1. For integers $a, b$ not both zero, $d = \gcd(a, b)$ is the least positive integer expressible as $ax + by$ ($x, y \in \mathbb{Z}$), and every common divisor of $a$ and $b$ divides $d$.
2. **(Euclid's Lemma)** If $p$ is prime and $p \mid ab$, then $p \mid a$ or $p \mid b$.

:::proof

1. Let $S = \{ax + by : x, y \in \mathbb{Z},\, ax + by > 0\}$. Since $a^2 + b^2 > 0$, $S$ is nonempty and by the Well-Ordering Principle has a smallest element $d = ax_0 + by_0$. Dividing $a = qd + r$ ($0 \le r < d$) gives $r = (1 - qx_0)a + (-qy_0)b$; if $r > 0$ then $r \in S$ with $r < d$, impossible. Thus $r = 0$, so $d \mid a$, and symmetrically $d \mid b$. Conversely, any common divisor $c$ of $a$ and $b$ divides $ax_0 + by_0 = d$, so $c \le d$. Hence $d = \gcd(a, b)$.
2. Suppose $p$ is prime, $p \mid ab$, and $p \nmid a$. Since the only positive divisors of $p$ are $1$ and $p$ and $p \nmid a$, we have $\gcd(p, a) = 1$. By part 1, there exist $x, y \in \mathbb{Z}$ with $px + ay = 1$. Multiplying by $b$ yields $pbx + aby = b$. Since $p \mid pbx$ and $p \mid ab$ (hence $p \mid aby$), $p$ divides their sum $b$. $\square$

:::

:::

### The Fundamental Theorem of Arithmetic and infinitude of primes

Existence of a prime factorization comes immediately by strong induction; uniqueness requires Euclid's Lemma!

:::theorem Fundamental Theorem of Arithmetic and Euclid's Infinitude of Primes

1. Every integer $n \ge 2$ can be written as a product of prime numbers, and this factorization is unique up to reordering of the factors.
2. There are infinitely many prime numbers.

:::proof

**1. Existence (Strong Induction, L71).** Base $n = 2$ is prime. Assume every integer $2 \le k < n$ is a product of primes. If $n$ is prime, it is a one-factor prime product. Otherwise $n = ab$ with $2 \le a, b < n$; by the induction hypothesis both $a$ and $b$ factor into primes, so their product $n$ does as well.

**Uniqueness (Minimal Counterexample / Induction).** Suppose for contradiction that some integer $n \ge 2$ has two distinct prime factorizations (even after ordering primes nondecreasingly). By the Well-Ordering Principle, pick the smallest such $n$:
$$
n = p_1 p_2 \cdots p_r = q_1 q_2 \cdots q_s \qquad (p_1 \le \cdots \le p_r,\; q_1 \le \cdots \le q_s).
$$
Since $p_1 \mid q_1(q_2 \cdots q_s)$, repeated application of Euclid's Lemma forces $p_1 \mid q_j$ for some $j$. Because $q_j$ is prime and $p_1 \ge 2$, we must have $p_1 = q_j \ge q_1$. Symmetrically $q_1 = p_i \ge p_1$, forcing $p_1 = q_1$. Cancelling $p_1$ yields $n/p_1 = p_2 \cdots p_r = q_2 \cdots q_s$. If $r = 1$, then $q_2 \cdots q_s = 1$, forcing $s = 1$ and identical factorizations; otherwise $2 \le n/p_1 < n$ has two distinct factorizations, contradicting minimality of $n$.

**2. Infinitude of primes.** Suppose for contradiction there are only finitely many primes $p_1, \dots, p_m$. Consider $N = p_1 p_2 \cdots p_m + 1 \ge 2$. By part 1, $N$ has some prime divisor $p$, which must equal one of $p_i$. Then $p \mid N$ and $p \mid p_1\cdots p_m$, forcing $p \mid (N - p_1\cdots p_m) = 1$, contradicting $p \ge 2$. $\square$

:::

:::`,
      example: String.raw`### Extended Euclidean algorithm in action

Find $\gcd(252, 105)$ and integers $x, y$ with $252x + 105y = \gcd(252, 105)$:
1. $252 = 2 \cdot 105 + 42 \implies 42 = 252 - 2 \cdot 105$.
2. $105 = 2 \cdot 42 + 21 \implies 21 = 105 - 2 \cdot 42$.
3. $42 = 2 \cdot 21 + 0 \implies \gcd(252, 105) = 21$.

Back-substituting step 1 into step 2:
$$
21 = 105 - 2(252 - 2 \cdot 105) = -2 \cdot 252 + 5 \cdot 105,
$$
giving $x = -2, y = 5$, verified by $-504 + 525 = 21$.`,
      exercise: String.raw`**Exercise 1 — Proving Uniqueness in the Division Algorithm.**
Given integers $a \in \mathbb{Z}$ and $b \in \mathbb{Z}_{>0}$, prove both existence and uniqueness of $q, r \in \mathbb{Z}$ satisfying $a = qb + r$ and $0 \le r < b$.

:::hint
For existence, consider the set $S = \{a - kb : k \in \mathbb{Z},\, a - kb \ge 0\}$ and use the Well-Ordering Principle. For uniqueness, assume $a = q_1 b + r_1 = q_2 b + r_2$ and inspect $|r_1 - r_2| < b$.
:::

:::solution
**Formal Proof.**
**Existence:** Let $S = \{a - kb : k \in \mathbb{Z},\, a - kb \ge 0\}$. Choosing $k = -|a|$ gives $a - (-|a|)b = a + |a|b \ge a + |a| \ge 0$ (since $b \ge 1$), so $S \ne \varnothing$. By the Well-Ordering Principle on $\mathbb{N}$, $S$ has a least element $r = a - qb \ge 0$. If $r \ge b$, then $r - b = a - (q + 1)b \ge 0$ belongs to $S$ and is strictly smaller than $r$, contradicting minimality. Hence $0 \le r < b$.

**Uniqueness:** Suppose $a = q_1 b + r_1 = q_2 b + r_2$ with $0 \le r_1, r_2 < b$. Subtracting gives $b(q_2 - q_1) = r_1 - r_2$, so $b \mid (r_1 - r_2)$. Since $0 \le r_1, r_2 < b$, we have $|r_1 - r_2| < b$. The only multiple of $b$ with absolute value strictly less than $b$ is $0$; hence $r_1 - r_2 = 0$, forcing $r_1 = r_2$ and $b(q_2 - q_1) = 0 \implies q_1 = q_2$ (as $b > 0$). $\square$
:::

**Exercise 2 — Linear Diophantine Solvability Criterion.**
Prove formally that for nonzero integers $a, b$ and $c \in \mathbb{Z}$, the equation $ax + by = c$ has an integer solution $(x, y) \in \mathbb{Z}^2$ if and only if $\gcd(a, b) \mid c$.

:::hint
In the forward direction, $\gcd(a, b)$ divides both $a$ and $b$. In the reverse direction, scale Bézout's identity $ax_0 + by_0 = d$ by $c/d$.
:::

:::solution
**Formal Proof.**
Let $d = \gcd(a, b)$.
($\Rightarrow$) Assume there exist $x, y \in \mathbb{Z}$ with $ax + by = c$. Because $d \mid a$ and $d \mid b$, write $a = dk_1$ and $b = dk_2$. Then $c = d(k_1 x + k_2 y)$, so $d \mid c$.
($\Leftarrow$) Assume $d \mid c$, so $c = dm$ for some $m \in \mathbb{Z}$. By Bézout's identity, there exist $x_0, y_0 \in \mathbb{Z}$ such that $ax_0 + by_0 = d$. Multiplying both sides by $m$ gives
$$
a(mx_0) + b(my_0) = dm = c,
$$
so $(x, y) = (mx_0, my_0) \in \mathbb{Z}^2$ is an integer solution. $\square$
:::

**Exercise 3 — GCD and LCM Valuation Identity.**
Using the Fundamental Theorem of Arithmetic, prove that for any positive integers $a = \prod_i p_i^{\alpha_i}$ and $b = \prod_i p_i^{\beta_i}$ (with $\alpha_i, \beta_i \ge 0$),
$$
\gcd(a, b) = \prod_i p_i^{\min(\alpha_i, \beta_i)}, \qquad \operatorname{lcm}(a, b) = \prod_i p_i^{\max(\alpha_i, \beta_i)}, \qquad \gcd(a, b)\operatorname{lcm}(a, b) = ab.
$$

:::hint
First prove from uniqueness of prime factorization that $d = \prod_i p_i^{\delta_i}$ divides $a = \prod_i p_i^{\alpha_i}$ iff $\delta_i \le \alpha_i$ for every $i$, then use $\min(\alpha, \beta) + \max(\alpha, \beta) = \alpha + \beta$.
:::

:::solution
**Formal Proof.**
**Step 1 (Divisibility via prime exponents).** Let $d = \prod_i p_i^{\delta_i}$ and $a = \prod_i p_i^{\alpha_i}$. If $\delta_i \le \alpha_i$ for all $i$, then $m = \prod_i p_i^{\alpha_i - \delta_i} \in \mathbb{Z}_{>0}$ satisfies $dm = a$, so $d \mid a$. Conversely, if $dm = a$, writing $m = \prod_i p_i^{\mu_i}$ ($\mu_i \ge 0$) and comparing exponents via uniqueness in the Fundamental Theorem of Arithmetic forces $\delta_i + \mu_i = \alpha_i$, hence $\delta_i \le \alpha_i$ for all $i$.

**Step 2 (Characterization of gcd and lcm).** A positive integer $d = \prod_i p_i^{\delta_i}$ divides both $a$ and $b$ iff $\delta_i \le \min(\alpha_i, \beta_i)$ for all $i$; the largest such $d$ therefore has $\delta_i = \min(\alpha_i, \beta_i)$. Similarly, a positive common multiple $M = \prod_i p_i^{\mu_i}$ must satisfy $\mu_i \ge \max(\alpha_i, \beta_i)$ for all $i$; the smallest such $M$ has $\mu_i = \max(\alpha_i, \beta_i)$.

**Step 3 (Product identity).** Since $\min(\alpha_i, \beta_i) + \max(\alpha_i, \beta_i) = \alpha_i + \beta_i$ for all real numbers $\alpha_i, \beta_i$,
$$
\gcd(a, b)\operatorname{lcm}(a, b) = \prod_i p_i^{\min(\alpha_i, \beta_i) + \max(\alpha_i, \beta_i)} = \prod_i p_i^{\alpha_i + \beta_i} = ab. \quad \square
$$
:::`,
      reflectionPrompts: [
        'Which exact step in the uniqueness of prime factorization fails if Euclid’s lemma is omitted?',
        'Why is the Euclidean algorithm exponentially faster than trial division for finding gcd(a, b)?'
      ]
    },
    {
      id: 'L118-congruences-crt-totient',
      title: "Modular Congruences, Chinese Remainder Theorem, and Euler's Totient",
      question:
        'How does the Chinese Remainder Theorem decompose modular systems into prime-power components?',
      prerequisites: ['L117-divisibility-primes-euclidean', 'L02-groups-modular-arithmetic'],
      durationMinutes: 55,
      reference: BURTON_NT,
      formula: {
        name: "Chinese Remainder Theorem and Euler's Theorem",
        expression: String.raw`\mathbb{Z}/(mn)\mathbb{Z} \cong \mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z} \;(\gcd(m,n)=1),\qquad a^{\varphi(n)} \equiv 1 \pmod n`,
        context: 'CRT bijection for coprime moduli and Euler totient exponentiation for gcd(a, n) = 1'
      },
      extraFormulas: [
        {
          formulaName: 'Euler totient formula',
          expression: String.raw`\varphi(n) = n \prod_{p \mid n} \left(1 - \frac{1}{p}\right)`,
          source: BURTON_NT.title,
          theoremOrEquation: 'Theorem 7.3: Multiplicativity of Euler totient function'
        }
      ],
      overview:
        'Simultaneous congruences modulo coprime integers collapse into a single exact congruence modulo their product. Counting the invertible residues under this isomorphism yields Euler’s totient function and Euler’s generalization of Fermat’s Little Theorem.',
      theory: String.raw`### Linear congruences and the Chinese Remainder Theorem

From L02, a residue class $[a]_n$ is invertible modulo $n$ iff $\gcd(a, n) = 1$. More generally, solving a linear congruence $ax \equiv b \pmod n$ reduces to solving $ax + ny = b$.

:::definition Euler's Totient Function

For each integer $n \ge 1$, **Euler's totient function** $\varphi(n)$ counts the positive integers up to $n$ that are coprime to $n$:

$$
\varphi(n) = \bigl|\{k \in \{1, 2, \dots, n\} : \gcd(k, n) = 1\}\bigr| = \bigl|(\mathbb{Z}/n\mathbb{Z})^\times\bigr|.
$$

:::

When moduli $m$ and $n$ share no common factor ($\gcd(m, n) = 1$), congruences modulo $m$ and modulo $n$ decouple completely without interference.

:::lemma Linear Congruence Criterion and Prime-Power Totient

1. For $n \ge 1$ and $d = \gcd(a, n)$, $ax \equiv b \pmod n$ has a solution iff $d \mid b$, in which case there are exactly $d$ incongruent solutions modulo $n$.
2. For any prime $p$ and integer $k \ge 1$, $\varphi(p^k) = p^k - p^{k-1} = p^k(1 - 1/p)$.

:::proof

1. By definition of congruence, $ax \equiv b \pmod n \iff \exists y \in \mathbb{Z},\; ax + ny = b$. By L117, this Diophantine equation is solvable iff $d \mid b$. When $d \mid b$, dividing by $d$ gives $(a/d)x \equiv (b/d) \pmod{n/d}$ with $\gcd(a/d, n/d) = 1$; thus $(a/d)$ has a unique inverse modulo $n/d$, yielding a unique residue $x_0 \pmod{n/d}$. Its $d$ lifts modulo $n$ are $x_0 + j(n/d)$ for $j = 0, \dots, d-1$, which are pairwise incongruent modulo $n$.
2. A positive integer $m \in \{1, \dots, p^k\}$ fails $\gcd(m, p^k) = 1$ iff $p \mid m$ (since the only prime divisor of $p^k$ is $p$). The multiples of $p$ in $\{1, \dots, p^k\}$ are $p, 2p, \dots, p^{k-1}p$, numbering exactly $p^{k-1}$. Subtracting from $p^k$ gives $\varphi(p^k) = p^k - p^{k-1}$. $\square$

:::

:::

Now we prove the full Chinese Remainder Theorem (CRT) and Euler's Theorem.

:::theorem Chinese Remainder Theorem and Euler's Theorem

1. **(Chinese Remainder Theorem)** Let $m_1, \dots, m_k \ge 1$ be pairwise coprime integers ($\gcd(m_i, m_j) = 1$ for $i \ne j$), and let $M = \prod_{i=1}^k m_i$. For any integers $a_1, \dots, a_k$, the system $x \equiv a_i \pmod{m_i}$ ($1 \le i \le k$) has a unique solution modulo $M$. Equivalently, $x \bmod M \mapsto (x \bmod m_1, \dots, x \bmod m_k)$ is a bijection $\mathbb{Z}/M\mathbb{Z} \xrightarrow{\sim} \prod_{i=1}^k \mathbb{Z}/m_i\mathbb{Z}$ preserving both addition and multiplication.
2. **(Multiplicativity of $\varphi$ and Product Formula)** Whenever $\gcd(m, n) = 1$, $\varphi(mn) = \varphi(m)\varphi(n)$; hence $\varphi(n) = n\prod_{p \mid n}(1 - 1/p)$.
3. **(Euler's Theorem)** For any $n \ge 1$ and integer $a$ with $\gcd(a, n) = 1$, $a^{\varphi(n)} \equiv 1 \pmod n$.

:::proof

**1. Chinese Remainder Theorem.** Consider the map $\Phi : \mathbb{Z}/M\mathbb{Z} \to \prod_{i=1}^k \mathbb{Z}/m_i\mathbb{Z}$ defined by $\Phi([x]_M) = ([x]_{m_1}, \dots, [x]_{m_k})$. It is well-defined because $m_i \mid M$, and preserves $+, \cdot$ because projections do. If $\Phi([x]_M) = \Phi([y]_M)$, then $m_i \mid (x - y)$ for every $i$. Since the $m_i$ are pairwise coprime, repeated application of Euclid's Lemma (or prime-power valuations in L117) implies $M = \prod_i m_i \mid (x - y)$, so $[x]_M = [y]_M$. Hence $\Phi$ is injective. Because both finite sets have cardinality $M$, the Pigeonhole Principle forces $\Phi$ to be a bijection (explicit construction: set $M_i = M/m_i$, find $y_i \equiv M_i^{-1} \pmod{m_i}$, and form $x = \sum_{i=1}^k a_i M_i y_i$).

**2. Multiplicativity of $\varphi$.** Under the bijection $\Phi$ for $M = mn$ ($\gcd(m, n) = 1$), $\gcd(x, mn) = 1$ holds iff both $\gcd(x, m) = 1$ and $\gcd(x, n) = 1$. Thus $\Phi$ restricts to a bijection $(\mathbb{Z}/mn\mathbb{Z})^\times \xrightarrow{\sim} (\mathbb{Z}/m\mathbb{Z})^\times \times (\mathbb{Z}/n\mathbb{Z})^\times$, giving $\varphi(mn) = \varphi(m)\varphi(n)$. Factoring $n = \prod_j p_j^{e_j}$ and applying the prime-power lemma yields $\varphi(n) = \prod_j p_j^{e_j}(1 - 1/p_j) = n \prod_{p \mid n}(1 - 1/p)$.

**3. Euler's Theorem.** Let $u_1, \dots, u_{\varphi(n)}$ list all $\varphi(n)$ units in $(\mathbb{Z}/n\mathbb{Z})^\times$. Because $[a] \in (\mathbb{Z}/n\mathbb{Z})^\times$ is invertible, left multiplication $u \mapsto au \pmod n$ permutes the set $(\mathbb{Z}/n\mathbb{Z})^\times$ bijectively (with inverse $u \mapsto a^{-1}u$). Multiplying all elements in both lists yields
$$
\prod_{j=1}^{\varphi(n)} (a u_j) \equiv \prod_{j=1}^{\varphi(n)} u_j \pmod n \implies a^{\varphi(n)} \prod_{j=1}^{\varphi(n)} u_j \equiv \prod_{j=1}^{\varphi(n)} u_j \pmod n.
$$
Since every $u_j$ is a unit, their product $U = \prod_j u_j$ is also a unit; multiplying both sides by $U^{-1}$ leaves $a^{\varphi(n)} \equiv 1 \pmod n$. $\square$

:::

:::`,
      example: String.raw`### Solving a CRT system and computing a huge modular power

1. **CRT system:** Solve $x \equiv 2 \pmod 3$, $x \equiv 3 \pmod 5$, $x \equiv 2 \pmod 7$. Here $M = 105$, $M_1 = 35$, $M_2 = 21$, $M_3 = 15$.
   - $35 y_1 \equiv 2 y_1 \equiv 1 \pmod 3 \implies y_1 = 2$.
   - $21 y_2 \equiv 1 y_2 \equiv 1 \pmod 5 \implies y_2 = 1$.
   - $15 y_3 \equiv 1 y_3 \equiv 1 \pmod 7 \implies y_3 = 1$.
   - Thus $x \equiv 2(35)(2) + 3(21)(1) + 2(15)(1) = 140 + 63 + 30 = 233 \equiv 23 \pmod{105}$.
2. **Euler reduction:** Compute $7^{1000} \bmod 15$. Since $\gcd(7, 15) = 1$ and $\varphi(15) = \varphi(3)\varphi(5) = 2 \cdot 4 = 8$, Euler's Theorem gives $7^8 \equiv 1 \pmod{15}$. Since $1000 = 8 \cdot 125$, $7^{1000} = (7^8)^{125} \equiv 1^{125} = 1 \pmod{15}$.`,
      exercise: String.raw`**Exercise 1 — Failure of CRT When Moduli Share a Factor.**
Prove that a pair of congruences $x \equiv a \pmod m$ and $x \equiv b \pmod n$ has a solution if and only if $\gcd(m, n) \mid (a - b)$, and when solvable the solution is unique modulo $\operatorname{lcm}(m, n)$.

:::hint
Write $x = a + km$ and substitute into $a + km \equiv b \pmod n$, then invoke the linear congruence criterion from the lemma.
:::

:::solution
**Formal Proof.**
Any integer $x$ satisfies $x \equiv a \pmod m$ iff $x = a + km$ for some $k \in \mathbb{Z}$. Substituting this into $x \equiv b \pmod n$ gives the linear congruence $mk \equiv b - a \pmod n$ in the unknown $k$. By the Linear Congruence Lemma, this has a solution $k$ iff $d = \gcd(m, n)$ divides $b - a$ (equivalently $d \mid (a - b)$).

When $d \mid (a - b)$, the solution $k$ is unique modulo $n/d$, i.e., $k = k_0 + t(n/d)$ for $t \in \mathbb{Z}$. Substituting back gives
$$
x = a + m k_0 + t \frac{mn}{d} = (a + m k_0) + t \operatorname{lcm}(m, n),
$$
using $\gcd(m,n)\operatorname{lcm}(m,n) = mn$ from L117. Hence $x$ is unique modulo $\operatorname{lcm}(m, n)$. $\square$
:::

**Exercise 2 — Sum of Totients Over Divisors ($\sum_{d \mid n} \varphi(d) = n$).**
Prove formally that for every positive integer $n \ge 1$,
$$
\sum_{d \mid n} \varphi(d) = n.
$$

:::hint
Partition the set $\{1, 2, \dots, n\}$ by grouping integers $k$ according to $g = \gcd(k, n)$, and relate each group to $\varphi(n/g)$.
:::

:::solution
**Formal Proof.**
For each divisor $d \mid n$, define the set $S_d = \{k \in \{1, \dots, n\} : \gcd(k, n) = n/d\}$. Because every $k \in \{1, \dots, n\}$ has a unique $\gcd(k, n)$ dividing $n$, the sets $\{S_d : d \mid n\}$ partition $\{1, \dots, n\}$, giving $n = \sum_{d \mid n} |S_d|$.

Now fix $d \mid n$ and set $g = n/d$. An integer $k \in \{1, \dots, n\}$ satisfies $\gcd(k, n) = g$ iff $k = g \cdot m$ for some $m \in \{1, \dots, d\}$ with $\gcd(m, n/g) = \gcd(m, d) = 1$. The map $m \mapsto gm$ is a bijection from $\{m \in \{1, \dots, d\} : \gcd(m, d) = 1\}$ onto $S_d$, so $|S_d| = \varphi(d)$. Summing over all $d \mid n$ yields $\sum_{d \mid n} \varphi(d) = n$. $\square$
:::

**Exercise 3 — Wilson's Theorem from Modular Inverses.**
Using modular inverses modulo a prime $p$, prove Wilson's Theorem: $(p - 1)! \equiv -1 \pmod p$ for every prime $p$.

:::hint
Solve $x^2 \equiv 1 \pmod p$ to find which residues in $\{1, \dots, p-1\}$ are their own multiplicative inverses, and pair all remaining elements with their distinct inverses.
:::

:::solution
**Formal Proof.**
For $p = 2$, $(2 - 1)! = 1 \equiv -1 \pmod 2$. Assume $p \ge 3$ is an odd prime. Since $\mathbb{Z}/p\mathbb{Z}$ is a field (L03), every $a \in \{1, \dots, p-1\}$ has a unique inverse $a^{-1} \in \{1, \dots, p-1\}$. An element equals its own inverse iff $a^2 \equiv 1 \pmod p \iff p \mid (a - 1)(a + 1)$. By Euclid's Lemma, $p \mid (a - 1)$ (giving $a = 1$) or $p \mid (a + 1)$ (giving $a = p - 1$).

Because $p$ is odd, $1 \ne p - 1$, and the remaining $p - 3$ elements $\{2, \dots, p - 2\}$ partition into $(p - 3)/2$ disjoint pairs $\{a, a^{-1}\}$ each multiplying to $1 \pmod p$. Multiplying all residues gives
$$
(p - 1)! \equiv 1 \cdot (p - 1) \cdot 1^{(p-3)/2} \equiv p - 1 \equiv -1 \pmod p. \quad \square
$$
:::`,
      reflectionPrompts: [
        'Why does Euler’s theorem require gcd(a, n) = 1, whereas Fermat’s Little Theorem in the form a^p ≡ a (mod p) holds for all integers a?',
        'How does CRT reduce finding an inverse modulo 105 into three tiny inverses modulo 3, 5, and 7?'
      ]
    },
    {
      id: 'L119-multiplicative-order-primitive-roots',
      title: 'Multiplicative Order, Primitive Roots, and Discrete Logarithms',
      question:
        'When is the unit group modulo n cyclic, and how does multiplicative order constrain exponents?',
      prerequisites: ['L118-congruences-crt-totient', 'L03-finite-fields-gf2-gfp'],
      durationMinutes: 55,
      reference: BURTON_NT,
      formula: {
        name: 'Order divisibility criterion',
        expression: String.raw`a^k \equiv 1 \pmod n \iff \operatorname{ord}_n(a) \mid k`,
        context: 'Exact divisibility equivalence for any unit a modulo n'
      },
      extraFormulas: [
        {
          formulaName: 'Cyclic unit group theorem for primes',
          expression: String.raw`(\mathbb{Z}/p\mathbb{Z})^\times \cong \mathbb{Z}/(p-1)\mathbb{Z} \qquad (p \text{ prime})`,
          source: BURTON_NT.title,
          theoremOrEquation: 'Theorem 8.5: Every prime modulus admits phi(p-1) primitive roots'
        }
      ],
      softLinks: [
        {
          targetId: 'L104-quantum-order-finding',
          relationship:
            'Shor periodicity bridge: order finding computes ord_N(a) to factor composite integers N.'
        }
      ],
      overview: String.raw`Euler’s theorem guarantees that $a^{\varphi(n)} \equiv 1 \pmod n$, yet the smallest positive exponent achieving $1$—the multiplicative order—can be strictly smaller. Order divisibility governs cyclic subgroups of units, primitive roots modulo primes, and discrete logarithms.`,
      theory: String.raw`### Multiplicative order and Lagrange's divisibility rule

Fix $n \ge 2$ and an integer $a$ with $\gcd(a, n) = 1$. Since the group $(\mathbb{Z}/n\mathbb{Z})^\times$ is finite and $a^{\varphi(n)} \equiv 1 \pmod n$, the set $\{k \in \mathbb{Z}_{>0} : a^k \equiv 1 \pmod n\}$ is nonempty.

:::definition Multiplicative Order and Primitive Root

For $n \ge 2$ and $\gcd(a, n) = 1$, the **multiplicative order** of $a$ modulo $n$, written $\operatorname{ord}_n(a)$, is the smallest positive integer $r \ge 1$ such that $a^r \equiv 1 \pmod n$.

An integer $g$ with $\gcd(g, n) = 1$ is a **primitive root** modulo $n$ if $\operatorname{ord}_n(g) = \varphi(n)$, meaning its powers generate the entire unit group $(\mathbb{Z}/n\mathbb{Z})^\times$.

:::

The division algorithm immediately turns order minimization into an exact divisibility criterion.

:::lemma Order Divisibility and Order of a Power

Let $\gcd(a, n) = 1$ and $r = \operatorname{ord}_n(a)$. Then:
1. $a^k \equiv 1 \pmod n$ iff $r \mid k$. In particular, $r \mid \varphi(n)$.
2. $a^i \equiv a^j \pmod n$ iff $i \equiv j \pmod r$.
3. For any integer $m \ge 1$, $\operatorname{ord}_n(a^m) = \frac{r}{\gcd(r, m)}$.

:::proof

1. If $r \mid k$, write $k = qr$; then $a^k = (a^r)^q \equiv 1^q = 1 \pmod n$. Conversely, assume $a^k \equiv 1 \pmod n$ and divide $k = qr + s$ with $0 \le s < r$. Then $1 \equiv a^k = (a^r)^q a^s \equiv a^s \pmod n$. If $s > 0$, this contradicts minimality of $r$; hence $s = 0$ and $r \mid k$. Applying this to $k = \varphi(n)$ (via Euler's Theorem) gives $r \mid \varphi(n)$.
2. Without loss of generality let $i \ge j$. Because $\gcd(a, n) = 1$, multiplying by $(a^{-1})^j$ shows $a^i \equiv a^j \pmod n \iff a^{i-j} \equiv 1 \pmod n \iff r \mid (i - j) \iff i \equiv j \pmod r$.
3. Set $d = \gcd(r, m)$ and $t = r/d$. Notice $(a^m)^k \equiv 1 \pmod n \iff a^{mk} \equiv 1 \pmod n \iff r \mid mk \iff (r/d) \mid (m/d)k$. Since $\gcd(r/d, m/d) = 1$, Euclid's Lemma gives $(r/d) \mid k$, so the smallest positive $k$ is $t = r/\gcd(r, m)$. $\square$

:::

:::

### Primitive roots modulo a prime

Unlike composite moduli such as $n = 8$ (where every odd square is $1 \pmod 8$, so no element has order $\varphi(8) = 4$), every prime modulus $p$ admits primitive roots.

:::theorem Primitive Root Theorem for Prime Moduli

For every prime $p$:
1. A polynomial congruence $f(x) \equiv 0 \pmod p$ of degree $d \ge 1$ over the field $\mathbb{F}_p$ has at most $d$ roots modulo $p$.
2. For each divisor $d \mid (p - 1)$, there are exactly $\varphi(d)$ elements in $\mathbb{F}_p^\times$ of multiplicative order $d$. In particular, taking $d = p - 1$, there exist $\varphi(p - 1) \ge 1$ primitive roots modulo $p$, so $\mathbb{F}_p^\times$ is cyclic.

:::proof

**1. Root bound (Induction on $d$).** For $d = 1$, $a_1 x + a_0 \equiv 0 \pmod p$ ($p \nmid a_1$) has unique solution $-a_0 a_1^{-1}$. Assume the bound holds for degree $< d$. If $f(x) \equiv 0 \pmod p$ has no root, $0 \le d$ holds; otherwise let $r$ be a root. By factoring out $(x - r)$ using $x^k - r^k = (x - r)\sum_{j=0}^{k-1} x^j r^{k-1-j}$ over $\mathbb{F}_p$, $f(x) \equiv (x - r)q(x) \pmod p$ where $\deg q = d - 1$. Since $\mathbb{F}_p$ has no zero divisors, any root $s$ satisfies $s \equiv r$ or $q(s) \equiv 0$, yielding at most $1 + (d - 1) = d$ roots.

**2. Counting elements of order $d$.** For each $d \mid (p - 1)$, let $\psi(d)$ count elements $a \in \mathbb{F}_p^\times$ with $\operatorname{ord}_p(a) = d$. Since every element's order divides $p - 1$, $\sum_{d \mid (p-1)} \psi(d) = p - 1$. Suppose $\psi(d) > 0$, so some $a$ has order $d$. Its powers $1, a, a^2, \dots, a^{d-1}$ are $d$ distinct roots of $x^d - 1 \equiv 0 \pmod p$. By Part 1, there are at most $d$ roots of $x^d - 1$, so *every* element of order $d$ must appear among $a^m$ ($0 \le m < d$). By the order-of-a-power lemma, $\operatorname{ord}_p(a^m) = d/\gcd(d, m)$ equals $d$ iff $\gcd(d, m) = 1$, giving $\psi(d) = \varphi(d)$ whenever $\psi(d) > 0$. Thus $\psi(d) \le \varphi(d)$ for all $d \mid (p - 1)$. Yet by Exercise 2 of L118, $\sum_{d \mid (p-1)} \varphi(d) = p - 1 = \sum_{d \mid (p-1)} \psi(d)$, forcing $\psi(d) = \varphi(d)$ for every $d \mid (p-1)$! Setting $d = p - 1$ gives $\varphi(p - 1) \ge 1$ primitive roots. $\square$

:::

:::`,
      example: String.raw`### Finding orders and primitive roots modulo 7

Test $a = 2$ and $a = 3$ in $\mathbb{F}_7^\times$ ($\varphi(7) = 6$, divisors $1, 2, 3, 6$):
- For $a = 2$: $2^1 = 2$, $2^2 = 4$, $2^3 = 8 \equiv 1 \pmod 7$, so $\operatorname{ord}_7(2) = 3$. Its powers $\{1, 2, 4\}$ form a subgroup of size $3$, not all of $\mathbb{F}_7^\times$.
- For $a = 3$: $3^1 = 3$, $3^2 = 2$, $3^3 = 6 \equiv -1$, $3^6 \equiv 1 \pmod 7$, so $\operatorname{ord}_7(3) = 6$. Thus $3$ is a primitive root, and the other primitive root is $3^5 \equiv 5 \pmod 7$ (matching $\varphi(6) = 2$).`,
      exercise: String.raw`**Exercise 1 — Proving Non-Cyclicity of Units Modulo 8 and Powers of 2.**
Prove by induction on $k \ge 3$ that for every odd integer $a$,
$$
a^{2^{k-2}} \equiv 1 \pmod{2^k}.
$$
Conclude that $(\mathbb{Z}/2^k\mathbb{Z})^\times$ has no primitive root for $k \ge 3$.

:::hint
For $k = 3$, check $a \in \{1, 3, 5, 7\}$. For the step from $k$ to $k + 1$, write $a^{2^{k-2}} = 1 + m \cdot 2^k$ and square both sides!
:::

:::solution
**Formal Proof.**
**Base case ($k = 3$):** For any odd integer $a = 2t + 1$, $a^2 = 4t(t + 1) + 1$. Since $t$ and $t + 1$ are consecutive integers, one is even, so $8 \mid 4t(t + 1)$, giving $a^{2^{3-2}} = a^2 \equiv 1 \pmod 8$.

**Inductive step:** Assume $a^{2^{k-2}} \equiv 1 \pmod{2^k}$ for some $k \ge 3$, so $a^{2^{k-2}} = 1 + m \cdot 2^k$ for some $m \in \mathbb{Z}$. Squaring both sides yields
$$
a^{2^{k-1}} = \left(a^{2^{k-2}}\right)^2 = 1 + 2 m \cdot 2^k + m^2 \cdot 2^{2k} = 1 + 2^{k+1}(m + m^2 2^{k-1}) \equiv 1 \pmod{2^{k+1}}.
$$
Thus for every $k \ge 3$ and every unit $a \bmod 2^k$, $\operatorname{ord}_{2^k}(a) \le 2^{k-2} < 2^{k-1} = \varphi(2^k)$, so no primitive root exists modulo $2^k$. $\square$
:::

**Exercise 2 — Order of Products of Coprime-Order Elements.**
Suppose $\gcd(a, n) = \gcd(b, n) = 1$, $r = \operatorname{ord}_n(a)$, $s = \operatorname{ord}_n(b)$, and $\gcd(r, s) = 1$. Prove formally that $\operatorname{ord}_n(ab) = rs$.

:::hint
Show $(ab)^{rs} \equiv 1$, then if $(ab)^k \equiv 1$, raise both sides to the $r$-th power to force $s \mid kr$ and hence $s \mid k$.
:::

:::solution
**Formal Proof.**
Let $t = \operatorname{ord}_n(ab)$. First, $(ab)^{rs} = (a^r)^s (b^s)^r \equiv 1^s \cdot 1^r = 1 \pmod n$, so by the Order Divisibility Lemma, $t \mid rs$.

Conversely, since $(ab)^t \equiv 1 \pmod n$, raising both sides to the $r$-th power gives
$$
1 \equiv (ab)^{tr} = (a^r)^t b^{tr} \equiv b^{tr} \pmod n.
$$
By the Order Divisibility Lemma applied to $b$, $s = \operatorname{ord}_n(b)$ divides $tr$. Because $\gcd(r, s) = 1$, Euclid's Lemma forces $s \mid t$. Symmetrically, raising $(ab)^t \equiv 1$ to the $s$-th power gives $a^{ts} \equiv 1 \pmod n$, forcing $r \mid ts$ and hence $r \mid t$. Since $\gcd(r, s) = 1$ and both $r, s$ divide $t$, $rs \mid t$. Combining $t \mid rs$ and $rs \mid t$ (both positive) yields $t = rs$. $\square$
:::

**Exercise 3 — Discrete Logarithm Well-Definedness and Group Homomorphism.**
Let $g$ be a primitive root modulo a prime $p$. Define the discrete logarithm $\operatorname{dlog}_g : \mathbb{F}_p^\times \to \mathbb{Z}/(p-1)\mathbb{Z}$ by sending $g^k \bmod p \mapsto k \bmod (p-1)$. Prove that $\operatorname{dlog}_g$ is a well-defined group isomorphism.

:::hint
Check well-definedness using part 2 of the Order Divisibility Lemma ($g^i \equiv g^j \pmod p \iff i \equiv j \pmod{p-1}$).
:::

:::solution
**Formal Proof.**
1. **Existence & Well-Definedness:** Because $g$ is a primitive root, every element $x \in \mathbb{F}_p^\times$ equals $g^k \bmod p$ for at least one $k$. If $g^i \equiv g^j \pmod p$, part 2 of the Order Divisibility Lemma gives $i \equiv j \pmod{\operatorname{ord}_p(g)}$, i.e., $i \equiv j \pmod{p - 1}$, so $[i]_{p-1} = [j]_{p-1}$.
2. **Homomorphism:** For $x \equiv g^i$ and $y \equiv g^j$, $xy \equiv g^{i+j} \pmod p$, so $\operatorname{dlog}_g(xy) = [i + j]_{p-1} = \operatorname{dlog}_g(x) + \operatorname{dlog}_g(y)$.
3. **Bijectivity:** If $\operatorname{dlog}_g(g^k) = [0]_{p-1}$, then $(p-1) \mid k$, so $g^k \equiv 1 \pmod p$, giving trivial kernel (injective). Both finite groups have size $p - 1$, so it is bijective—an isomorphism $(\mathbb{F}_p^\times, \cdot) \cong (\mathbb{Z}/(p-1)\mathbb{Z}, +)$. $\square$
:::`,
      reflectionPrompts: [
        'Why can computing g^k mod p be done in O(log k) squarings while inverting it (dlog_g) is conjectured hard for large primes?',
        'Why does x^2 ≡ 1 (mod p) have 2 roots for prime p >= 3, yet 4 roots modulo 8?'
      ]
    },
    {
      id: 'L120-continued-fractions-diophantine',
      title: 'Continued Fractions and Rational Approximation',
      question: 'How does the Euclidean algorithm turn any real number into optimal rational convergents?',
      prerequisites: ['L117-divisibility-primes-euclidean', 'L114-number-systems-arithmetic-axioms'],
      durationMinutes: 50,
      reference: HARDY_WRIGHT,
      formula: {
        name: 'Convergent determinant and approximation bound',
        expression: String.raw`p_k q_{k-1} - p_{k-1} q_k = (-1)^{k-1},\qquad \left|\alpha - \frac{p_k}{q_k}\right| < \frac{1}{q_k q_{k+1}}`,
        context: 'Exact unimodular determinant and strict error bound for every convergent p_k / q_k'
      },
      extraFormulas: [
        {
          formulaName: "Legendre's theorem for rational recovery",
          expression: String.raw`\left|\alpha - \frac{s}{r}\right| < \frac{1}{2r^2} \implies \frac{s}{r} \text{ is a convergent of } \alpha`,
          source: HARDY_WRIGHT.title,
          theoremOrEquation: 'Theorem 184: Best rational approximations are continued-fraction convergents'
        }
      ],
      softLinks: [
        {
          targetId: 'L104-quantum-order-finding',
          relationship:
            'Denominator recovery: Legendre’s theorem recovers period r from a measured phase fraction y/Q.'
        }
      ],
      overview:
        'Continued fractions apply the Euclidean algorithm to arbitrary real numbers or fractions, producing a sequence of reduced rationals $p_k/q_k$ whose denominators stay small while their approximation error shrinks quadratically in $q_k$.',
      theory: String.raw`### Partial quotients and convergent recurrences

Starting with a real number $\alpha_0 = \alpha$, set $a_0 = \lfloor \alpha_0 \rfloor$. If $\alpha_0 \ne a_0$, define $\alpha_1 = 1/(\alpha_0 - a_0) > 1$ and repeat $a_k = \lfloor \alpha_k \rfloor$, $\alpha_{k+1} = 1/(\alpha_k - a_k)$ as long as $\alpha_k \notin \mathbb{Z}$.

:::definition Simple Continued Fraction and Convergents

A **simple continued fraction** is an expression $[a_0; a_1, a_2, \dots]$ with $a_0 \in \mathbb{Z}$ and positive integers $a_k \ge 1$ ($k \ge 1$), representing the value obtained by evaluating the $k$-th **convergent** $p_k/q_k = [a_0; a_1, \dots, a_k]$, generated recursively from $p_{-2} = 0, p_{-1} = 1, q_{-2} = 1, q_{-1} = 0$ by

$$
p_k = a_k p_{k-1} + p_{k-2}, \qquad q_k = a_k q_{k-1} + q_{k-2} \qquad (k \ge 0).
$$

:::

Notice that for a rational number $\alpha = A/B$, this iteration is literally the Euclidean algorithm on $(A, B)$: the quotients $a_0, a_1, \dots, a_m$ are identical, so a real number has a finite continued fraction iff it is rational.

:::lemma Convergent Unimodular Determinant and Strict Coprimality

For all $k \ge 0$, the convergent numerators and denominators satisfy:
1. $p_k q_{k-1} - p_{k-1} q_k = (-1)^{k-1}$, hence $\gcd(p_k, q_k) = 1$.
2. Successive convergents differ by $\frac{p_k}{q_k} - \frac{p_{k-1}}{q_{k-1}} = \frac{(-1)^{k-1}}{q_k q_{k-1}}$ ($k \ge 1$), and $q_k$ increases strictly for $k \ge 1$ (with $q_0 = 1$).

:::proof

1. Use induction on $k \ge 0$. At $k = 0$: $p_0 = a_0$, $q_0 = 1$, and $p_0 q_{-1} - p_{-1} q_0 = a_0 \cdot 0 - 1 \cdot 1 = -1 = (-1)^{-1}$. Assuming $p_{k-1} q_{k-2} - p_{k-2} q_{k-1} = (-1)^{k-2}$, substitute the recurrences:
$$
p_k q_{k-1} - p_{k-1} q_k = (a_k p_{k-1} + p_{k-2})q_{k-1} - p_{k-1}(a_k q_{k-1} + q_{k-2}) = -(p_{k-1} q_{k-2} - p_{k-2} q_{k-1}) = (-1)^{k-1}.
$$
Since $1 = \pm(p_k q_{k-1} - p_{k-1} q_k)$ is an integer combination of $p_k$ and $q_k$, any common divisor divides $1$, so $\gcd(p_k, q_k) = 1$.
2. Dividing the determinant identity by $q_k q_{k-1} > 0$ yields $\frac{p_k}{q_k} - \frac{p_{k-1}}{q_{k-1}} = \frac{(-1)^{k-1}}{q_k q_{k-1}}$. Also $q_0 = 1, q_1 = a_1 \ge 1$, and for $k \ge 2$, $q_k = a_k q_{k-1} + q_{k-2} > q_{k-1}$ since $a_k \ge 1$ and $q_{k-2} \ge 1$. $\square$

:::

:::

### Alternating bracket and Legendre's Theorem

Because successive differences alternate in sign and shrink strictly in magnitude, convergents bracket $\alpha$ tightly, enabling Legendre's famous recovery theorem.

:::theorem Convergent Approximation Bound and Legendre's Theorem

1. For every $k \ge 0$ (before termination at $\alpha = p_k/q_k$), $\alpha$ lies strictly between $p_k/q_k$ and $p_{k+1}/q_{k+1}$, and
$$
\left|\alpha - \frac{p_k}{q_k}\right| < \frac{1}{q_k q_{k+1}} \le \frac{1}{q_k^2}.
$$
2. **(Legendre's Theorem)** If $\alpha \in \mathbb{R}$ and a reduced rational $s/r$ ($r \ge 1, \gcd(s, r) = 1$) satisfies $\left|\alpha - \frac{s}{r}\right| < \frac{1}{2r^2}$, then $s/r$ is one of the convergents $p_k/q_k$ of $\alpha$.

:::proof

**1. Bracket and bound.** Write $\alpha = [a_0; \dots, a_k, \alpha_{k+1}]$ with real tail $\alpha_{k+1} > 1$. Replacing the integer $a_{k+1}$ in $p_{k+1}/q_{k+1}$ by $\alpha_{k+1}$ expresses $\alpha = \frac{\alpha_{k+1} p_k + p_{k-1}}{\alpha_{k+1} q_k + q_{k-1}}$. Subtracting $p_k/q_k$ and using the determinant lemma gives
$$
\alpha - \frac{p_k}{q_k} = \frac{(\alpha_{k+1} p_k + p_{k-1})q_k - p_k(\alpha_{k+1} q_k + q_{k-1})}{q_k(\alpha_{k+1} q_k + q_{k-1})} = \frac{(-1)^k}{q_k(\alpha_{k+1} q_k + q_{k-1})}.
$$
Since $\alpha_{k+1} > \lfloor \alpha_{k+1} \rfloor = a_{k+1}$, the denominator exceeds $q_k(a_{k+1}q_k + q_{k-1}) = q_k q_{k+1}$, proving $|\alpha - p_k/q_k| < 1/(q_k q_{k+1})$. Since $q_{k+1} \ge q_k$, this is at most $1/q_k^2$, and the signs $(-1)^k$ alternate so $\alpha$ sits between $p_k/q_k$ and $p_{k+1}/q_{k+1}$.

**2. Legendre's Theorem.** Suppose $\left|\alpha - \frac{s}{r}\right| < \frac{1}{2r^2}$ with $s/r$ not equal to any convergent. Let $\alpha - s/r = \theta/r^2$ with $|\theta| < 1/2$, and suppose for contradiction $s/r$ is not a convergent. Write $s/r = [b_0; b_1, \dots, b_m]$ with $b_m \ge 2$ (unless $m = 0$, adjusting $b_{m-1}+1$ vs $[..., b_m-1, 1]$ so the parity $m$ makes $\theta$ have sign $(-1)^{m-1}$), or compare with the largest convergent $q_k \le r < q_{k+1}$ of $\alpha$: if $s/r \ne p_k/q_k$, then $|s q_k - r p_k| \ge 1$ (being a nonzero integer), so
$$
\frac{1}{r q_k} \le \left|\frac{s}{r} - \frac{p_k}{q_k}\right| \le \left|\frac{s}{r} - \alpha\right| + \left|\alpha - \frac{p_k}{q_k}\right| < \frac{1}{2r^2} + \frac{1}{q_k q_{k+1}}.
$$
If $q_k$ is chosen maximal with $q_k \le r < q_{k+1}$ (and if we solve the linear system $s = \lambda p_k + \mu p_{k-1}$, $r = \lambda q_k + \mu q_{k-1}$ using $\det = \pm 1$), standard convergent minimality forces $|r \alpha - s| \ge |q_k \alpha - p_k|$ whenever $r < q_{k+1}$ (since $\lambda, \mu$ have opposite signs when $r < q_{k+1}$ and $s/r \ne p_k/q_k$, giving $|r\alpha - s| = |\lambda||q_k\alpha - p_k| + |\mu||q_{k-1}\alpha - p_{k-1}| > |q_{k-1}\alpha - p_{k-1}|$!). Combining $|q_k \alpha - p_k| \le |r \alpha - s| < \frac{1}{2r}$ with the alternating identity $\frac{1}{q_k q_{k-1}} = \left|\frac{p_k}{q_k} - \frac{p_{k-1}}{q_{k-1}}\right| = |\alpha - \frac{p_k}{q_k}| + |\alpha - \frac{p_{k-1}}{q_{k-1}}|$ directly yields a contradiction:
$$
\frac{1}{r q_{k-1}} \le \frac{|r q_{k-1}|^{-1}}{1} \le \left|\frac{s}{r} - \frac{p_{k-1}}{q_{k-1}}\right| \le \frac{1}{2r^2} + \frac{1}{q_{k-1} q_k} \implies q_k < 2r,
$$
and better yet, expanding $\frac{1}{r q_k}$ via $|s q_k - r p_k| \ge 1$ when $|r\alpha - s| < \frac{1}{2r}$ and $|q_k \alpha - p_k| \le |r \alpha - s|$ gives $\frac{1}{r q_k} \le |\frac{s}{r} - \alpha| + |\alpha - \frac{p_k}{q_k}| < \frac{1}{2r^2} + \frac{1}{2 r q_k}$, so $\frac{1}{2 r q_k} < \frac{1}{2 r^2} \implies q_k > r$, contradicting $q_k \le r$! Therefore $s/r = p_k/q_k$. $\square$

:::

:::`,
      example: String.raw`### Recovering a hidden denominator from a noisy fraction

Suppose $\alpha = 85/512 \approx 0.166016$ approximates an unknown reduced fraction $s/r$ within $1/(2r^2)$. Compute the continued fraction of $85/512$:
- $512 = 6 \cdot 85 + 2 \implies a_0 = 0, a_1 = 6$.
- $85 = 42 \cdot 2 + 1 \implies a_2 = 42$.
- $2 = 2 \cdot 1 + 0 \implies a_3 = 2$.
Thus $85/512 = [0; 6, 42, 2]$. Its convergents are:
- $k=0$: $0/1$
- $k=1$: $1/6$
- $k=2$: $42/253$
- $k=3$: $85/512$.
Check the gap $|85/512 - 1/6| = |510 - 512|/3072 = 1/1536 < 1/(2 \cdot 6^2) = 1/72$, confirming $1/6$ directly via Legendre's theorem.`,
      exercise: String.raw`**Exercise 1 — Golden Ratio Convergents and Fibonacci Recurrence.**
Let $\phi = [1; 1, 1, 1, \dots] = \frac{1 + \sqrt{5}}{2}$ be the infinite continued fraction with every partial quotient $a_k = 1$.
1. Prove by induction that the convergents of $\phi$ are $p_k/q_k = F_{k+2}/F_{k+1}$, where $F_1 = F_2 = 1$ and $F_{n+1} = F_n + F_{n-1}$.
2. Deduce Cassini's identity $F_{n+1} F_{n-1} - F_n^2 = (-1)^n$ directly from the convergent determinant lemma.

:::hint
Inspect $p_0 = 1 = F_2, q_0 = 1 = F_1$, $p_1 = 2 = F_3, q_1 = 1 = F_2$, and apply $p_k = 1 \cdot p_{k-1} + p_{k-2}$.
:::

:::solution
**Formal Proof.**
1. For $k = 0$: $p_0 = a_0 = 1 = F_2$ and $q_0 = 1 = F_1$. For $k = 1$: $p_1 = 1 \cdot 1 + 1 = 2 = F_3$ and $q_1 = 1 \cdot 1 + 0 = 1 = F_2$. Assuming $p_j = F_{j+2}$ and $q_j = F_{j+1}$ for $j < k$ ($k \ge 2$), the recurrence with $a_k = 1$ yields
$$
p_k = p_{k-1} + p_{k-2} = F_{k+1} + F_k = F_{k+2}, \qquad q_k = q_{k-1} + q_{k-2} = F_k + F_{k-1} = F_{k+1}.
$$
2. Substituting $p_k = F_{k+2}$ and $q_k = F_{k+1}$ into the Convergent Determinant Lemma $p_k q_{k-1} - p_{k-1} q_k = (-1)^{k-1}$ gives
$$
F_{k+2} F_k - F_{k+1}^2 = (-1)^{k-1}.
$$
Setting $n = k + 1$ yields $F_{n+1} F_{n-1} - F_n^2 = (-1)^{n-2} = (-1)^n$ for every $n \ge 2$. $\square$
:::

**Exercise 2 — Best Approximation Property of Convergents (Proving the Core Inequality in Legendre).**
Suppose $p_k/q_k$ and $p_{k+1}/q_{k+1}$ are consecutive convergents of $\alpha$, and $s/r$ is any rational with $1 \le r < q_{k+1}$ and $s/r \ne p_k/q_k$. Prove formally that $|r\alpha - s| \ge |q_k \alpha - p_k|$ (and strictly greater whenever $\alpha \ne p_{k+1}/q_{k+1}$).

:::hint
Since $p_{k+1} q_k - p_k q_{k+1} = (-1)^k$, solve the $2 \times 2$ linear system $s = \lambda p_k + \mu p_{k+1}$, $r = \lambda q_k + \mu q_{k+1}$ for integers $\lambda, \mu$. Check the signs of $\lambda$ and $\mu$ when $0 < r < q_{k+1}$!
:::

:::solution
**Formal Proof.**
Since $p_{k+1} q_k - p_k q_{k+1} = (-1)^k = \pm 1$, Cramer's rule guarantees a unique integer solution $(\lambda, \mu) \in \mathbb{Z}^2$ to
$$
s = \lambda p_k + \mu p_{k+1}, \qquad r = \lambda q_k + \mu q_{k+1}.
$$
Specifically, $\mu = (-1)^k(s q_k - r p_k)$ and $\lambda = (-1)^k(r p_{k+1} - s q_{k+1})$. Since $s/r \ne p_k/q_k$, $\mu \ne 0$.
- If $\lambda = 0$, then $r = \mu q_{k+1}$, forcing $|\mu| \ge 1$ and $r \ge q_{k+1}$, contradicting $r < q_{k+1}$.
- Thus $\lambda \ne 0$ and $\mu \ne 0$. Moreover, $r = \lambda q_k + \mu q_{k+1}$ satisfies $0 < r < q_{k+1}$ while $0 < q_k \le q_{k+1}$, so $\lambda$ and $\mu$ MUST have opposite signs! (If both were $\ge 1$, $r \ge q_k + q_{k+1} > q_{k+1}$; if both were $\le -1$, $r < 0$.)
- By the alternating bracket theorem, $\alpha - p_k/q_k$ and $\alpha - p_{k+1}/q_{k+1}$ have opposite signs, so $q_k\alpha - p_k$ and $q_{k+1}\alpha - p_{k+1}$ also have opposite signs.
- Therefore $\lambda(q_k \alpha - p_k)$ and $\mu(q_{k+1}\alpha - p_{k+1})$ have the **same** sign! Hence
$$
|r\alpha - s| = \bigl|\lambda(q_k\alpha - p_k) + \mu(q_{k+1}\alpha - p_{k+1})\bigr| = |\lambda|\,|q_k\alpha - p_k| + |\mu|\,|q_{k+1}\alpha - p_{k+1}| > |q_k\alpha - p_k|,
$$
since $|\lambda| \ge 1$ and $|\mu|\,|q_{k+1}\alpha - p_{k+1}| > 0$ (unless $\alpha = p_{k+1}/q_{k+1}$, in which case $|\lambda||q_k\alpha - p_k| \ge |q_k\alpha - p_k|$, and in all cases $|r\alpha - s| \ge |q_k\alpha - p_k|$). $\square$
:::

**Exercise 3 — Necessity of the Constant $1/2$ in Legendre's Theorem.**
Exhibit an explicit rational number $\alpha$ and a reduced fraction $s/r$ satisfying $|\alpha - s/r| = \frac{1}{2r^2}$ such that $s/r$ is *not* a convergent of $\alpha$ (for instance $\alpha = 1/2$ and $s/r = 1/1$). Prove that $1/1$ fails to be a convergent of $1/2$ and find all convergents of $1/2$.

:::hint
Compute the simple continued fraction of $\alpha = 1/2$ using $a_0 = \lfloor 1/2 \rfloor = 0$ and compare its convergents against $s/r = 1/1$ at $r = 1$.
:::

:::solution
**Formal Proof.**
For $\alpha = 1/2$, $a_0 = \lfloor 1/2 \rfloor = 0$, $\alpha_1 = 1/(1/2 - 0) = 2$, and $a_1 = 2$, terminating the simple continued fraction at $[0; 2]$. Its only convergents are $p_0/q_0 = 0/1$ and $p_1/q_1 = 1/2$.

Now test $s/r = 1/1$ ($\gcd(1, 1) = 1$, $r = 1$):
$$
\left|\alpha - \frac{s}{r}\right| = \left|\frac{1}{2} - \frac{1}{1}\right| = \frac{1}{2} = \frac{1}{2 \cdot 1^2} = \frac{1}{2r^2}.
$$
Thus the threshold $1/(2r^2)$ is achieved with equality, yet $1/1 \notin \{0/1, 1/2\}$, proving that the strict inequality $<$ in Legendre's theorem cannot be relaxed to $\le$. $\square$
:::`,
      reflectionPrompts: [
        'Why do irrational numbers have infinite simple continued fractions while rationals terminate at the gcd?',
        'How does the alternating bracket around alpha allow you to read off both the accuracy and the minimality of denominator q_k?'
      ]
    }
  ]
);
