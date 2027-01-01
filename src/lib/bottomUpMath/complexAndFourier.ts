import type { PaperReference } from '../curriculum';
import { studyPack } from '../curriculumLesson';

const STEIN_SHAKARCHI_FOURIER: PaperReference = {
  title: 'Fourier Analysis: An Introduction',
  authors: 'Elias M. Stein and Rami Shakarchi',
  citation: 'Princeton University Press, 2003',
  relevantSections: 'Chapters 2–5: Fourier Series, Parseval Identity, and Fourier Transform on R'
};

const AHLFORS_COMPLEX: PaperReference = {
  title: 'Complex Analysis',
  authors: 'Lars V. Ahlfors',
  citation: 'McGraw-Hill (3rd ed., 1979)',
  relevantSections: 'Chapters 1 and 4: Complex Field, Euler Formula, and Fundamental Theorem of Algebra'
};

const KREYSZIG_FUNCTIONAL: PaperReference = {
  title: 'Introductory Functional Analysis with Applications',
  authors: 'Erwin Kreyszig',
  citation: 'Wiley Classics Library, 1989',
  relevantSections: 'Chapters 1–3: Metric Spaces, Banach Completeness, and Hilbert Spaces'
};

export const COMPLEX_AND_FOURIER_PACK = studyPack(
  {
    id: 'complex-analysis-fourier',
    title: 'Complex analysis, Hilbert completeness, and Fourier transforms',
    subtitle:
      'Euler’s Formula, Fundamental Theorem of Algebra, Complete Metric/Hilbert Spaces, and Parseval’s Identity',
    description:
      'Complex numbers and roots of unity, Fundamental Theorem of Algebra, completeness and Banach fixed points in metric/Hilbert spaces, and Fourier series/transforms with Plancherel–Parseval identities.',
    color: 'sky',
    symbol: 'ℱ',
    prerequisites: ['multivariable-calculus-odes', 'rings-fields-symmetries']
  },
  141,
  [
    {
      id: 'L141-complex-numbers-euler-roots',
      title: 'Complex Numbers, Euler’s Formula, and Roots of Unity',
      question:
        'How does expanding R to C turn rotation into multiplication and create the N-th roots of unity?',
      prerequisites: ['L115-elementary-functions-algebra', 'L137-infinite-series-taylor-theorem'],
      durationMinutes: 50,
      reference: AHLFORS_COMPLEX,
      formula: {
        name: 'Euler formula and De Moivre identity',
        expression: String.raw`e^{i\theta} = \cos\theta + i\sin\theta,\qquad z = r e^{i\theta},\qquad \zeta_N = e^{2\pi i / N}`,
        context: 'Polar geometry of complex multiplication and cyclic group of N-th roots of unity'
      },
      extraFormulas: [
        {
          formulaName: 'Orthogonality of N-th roots of unity',
          expression: String.raw`\sum_{k=0}^{N-1} e^{2\pi i j k / N} = \begin{cases} N & \text{if } N \mid j, \\ 0 & \text{otherwise} \end{cases}`,
          source: AHLFORS_COMPLEX.title,
          theoremOrEquation: 'Chapter 1: Geometric sum of cyclic roots of unity'
        }
      ],
      overview: String.raw`Because $x^2 + 1 = 0$ has no real root, adjoining a symbol $i$ with $i^2 = -1$ produces the complex field $\mathbb{C}$. Power series unite $\exp$, $\cos$, and $\sin$ through Euler’s formula $e^{i\theta} = \cos\theta + i\sin\theta$, turning multiplication into length scaling plus angle addition and making $z^N = 1$ solvable by $N$ equally spaced roots on the unit circle.`,
      theory: String.raw`### Algebraic construction of $\mathbb{C}$, conjugation, and modulus

Define $\mathbb{C}$ as pairs $(x, y) \in \mathbb{R}^2$ written $z = x + iy$, with componentwise addition and multiplication $(a + bi)(c + di) = (ac - bd) + i(ad + bc)$ so $i^2 = -1$. The real and imaginary parts are $\operatorname{Re}(z) = x$ and $\operatorname{Im}(z) = y$.

:::definition Complex Conjugate, Modulus, and Complex Exponential

For $z = x + iy \in \mathbb{C}$:
1. The **complex conjugate** is $\overline{z} = x - iy$, and the **modulus** is $|z| = \sqrt{z\overline{z}} = \sqrt{x^2 + y^2}$.
2. For any $w \in \mathbb{C}$, define $\exp(w) = e^w = \sum_{n=0}^\infty \frac{w^n}{n!}$, which converges absolutely since $\sum_{n=0}^\infty \frac{|w|^n}{n!} = e^{|w|} < \infty$ (L137).

:::

:::lemma Field Axioms, Multiplicativity of Modulus, and Triangle Inequality

1. Every $z \ne 0$ in $\mathbb{C}$ has multiplicative inverse $z^{-1} = \overline{z} / |z|^2$.
2. For all $z, w \in \mathbb{C}$: $\overline{z + w} = \overline{z} + \overline{w}$, $\overline{zw} = \overline{z}\overline{w}$, $|zw| = |z||w|$, and $|z + w| \le |z| + |w|$.

:::proof

1. Compute $z \cdot \frac{\overline{z}}{|z|^2} = \frac{z\overline{z}}{|z|^2} = \frac{x^2 + y^2}{x^2 + y^2} = 1$; ring/field axioms of $\mathbb{C}$ follow by direct expansion using field axioms of $\mathbb{R}$ (L114).
2. Direct arithmetic shows $\overline{zw} = (ac - bd) - i(ad + bc) = (a - bi)(c - di) = \overline{z}\overline{w}$. Thus $|zw|^2 = (zw)\overline{zw} = (z\overline{z})(w\overline{w}) = |z|^2 |w|^2$, and $|z|, |w| \ge 0$ gives $|zw| = |z||w|$. For the triangle inequality, note $\operatorname{Re}(u) \le |u|$, so
$$
|z + w|^2 = (z+w)(\overline{z} + \overline{w}) = |z|^2 + 2\operatorname{Re}(z\overline{w}) + |w|^2 \le |z|^2 + 2|z||w| + |w|^2 = (|z| + |w|)^2. \quad \square
$$

:::

:::

:::theorem Euler's Formula, De Moivre's Theorem, and $N$-th Roots of Unity

1. **Euler's Formula:** For every $\theta \in \mathbb{R}$, $e^{i\theta} = \cos\theta + i\sin\theta$, and $|e^{i\theta}| = 1$. Moreover $e^{z+w} = e^z e^w$ for all $z, w \in \mathbb{C}$.
2. **De Moivre's Formula:** $(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$ for all $n \in \mathbb{Z}$.
3. **Roots of Unity:** The solutions to $z^N = 1$ in $\mathbb{C}$ ($N \ge 1$) are precisely $\omega_N^k = e^{2\pi i k / N}$ ($k = 0, 1, \dots, N - 1$), forming a regular $N$-gon on the unit circle.

:::proof

1. By Taylor series (L137), $\cos\theta = \sum_{m=0}^\infty \frac{(-1)^m \theta^{2m}}{(2m)!}$ and $\sin\theta = \sum_{m=0}^\infty \frac{(-1)^m \theta^{2m+1}}{(2m+1)!}$ converge absolutely. Substituting $w = i\theta$ into $\sum_{n=0}^\infty \frac{w^n}{n!}$ and separating even indices $n = 2m$ ($i^{2m} = (-1)^m$) from odd indices $n = 2m+1$ ($i^{2m+1} = i(-1)^m$) (justified by absolute convergence) gives $e^{i\theta} = \cos\theta + i\sin\theta$, so $|e^{i\theta}| = \sqrt{\cos^2\theta + \sin^2\theta} = 1$. Next, by the Cauchy product of absolutely convergent series and the binomial theorem,
$$
e^z e^w = \sum_{n=0}^\infty \sum_{k=0}^n \frac{z^k w^{n-k}}{k!(n-k)!} = \sum_{n=0}^\infty \frac{1}{n!}(z+w)^n = e^{z+w}.
$$
2. Induction on $n \ge 0$ (and $e^{-i n \theta} = (e^{i\theta})^{-n}$) immediately yields $(e^{i\theta})^n = e^{i n \theta}$.
3. Writing $z = r e^{i\theta}$ ($r \ge 0$), $z^N = 1 \iff r^N e^{i N \theta} = 1 \iff r = 1$ and $N\theta = 2\pi k$ for $k \in \mathbb{Z}$, giving the $N$ distinct values $e^{2\pi i k / N}$ for $0 \le k < N$. $\square$

:::

:::`,
      example: String.raw`### Roots of unity filter and discrete orthogonality

Let $\omega = e^{2\pi i / 4} = i$, the primitive fourth root of unity. Its powers are $\{1, i, -1, -i\}$, whose sum is $1 + i - 1 - i = 0$, whereas $\sum_{k=0}^3 (\omega^4)^k = 1 + 1 + 1 + 1 = 4$. In general, for any $N \ge 1$ and integer $m$, the geometric series identity sums $\sum_{k=0}^{N-1} (e^{2\pi i m / N})^k$: if $N \mid m$ every term is $1$ giving $N$; otherwise $r = e^{2\pi i m / N} \ne 1$, so $\frac{1 - r^N}{1 - r} = \frac{1 - e^{2\pi i m}}{1 - r} = 0$. This orthogonality relation powers Fourier interpolation and period finding.`,
      exercise: String.raw`Complete these three formal proofs in complex arithmetic and roots of unity.

**Exercise 1 — Reverse Triangle Inequality and Cauchy–Schwarz in $\mathbb{C}^n$.**
(a) Prove that $||z| - |w|| \le |z - w|$ for all $z, w \in \mathbb{C}$.
(b) Define the Hermitian inner product $\langle u, v \rangle = \sum_{j=1}^n \overline{u_j} v_j$ for $u, v \in \mathbb{C}^n$. Prove Cauchy–Schwarz: $|\langle u, v \rangle| \le \|u\|\|v\|$ using $\overline{z}$ and a real parameter minimization $\|v - \lambda u\|^2 \ge 0$.

:::hint
In (a), apply the triangle inequality to $z = (z - w) + w$ and swap $z, w$. In (b), if $u \ne 0$, set $\lambda = \langle u, v \rangle / \|u\|^2$ and expand $\langle v - \lambda u, v - \lambda u \rangle \ge 0$.
:::

:::solution
**Formal Proof.**
(a) Writing $z = (z - w) + w$ and applying the triangle inequality gives $|z| \le |z - w| + |w|$, hence $|z| - |w| \le |z - w|$. Swapping the roles of $z$ and $w$ gives $|w| - |z| \le |w - z| = |z - w|$. Together, $||z| - |w|| \le |z - w|$.

(b) If $u = 0$, both sides equal $0$. Assume $u \ne 0$ ($\|u\|^2 = \langle u, u \rangle > 0$) and set $\lambda = \langle u, v \rangle / \|u\|^2 \in \mathbb{C}$. By sesquilinearity ($\langle x, \alpha y \rangle = \alpha \langle x, y \rangle$ and $\langle \alpha x, y \rangle = \overline{\alpha} \langle x, y \rangle$),
$$
0 \le \|v - \lambda u\|^2 = \langle v, v \rangle - \lambda \langle v, u \rangle - \overline{\lambda} \langle u, v \rangle + |\lambda|^2 \langle u, u \rangle.
$$
Since $\langle v, u \rangle = \overline{\langle u, v \rangle}$, we have $\lambda \langle v, u \rangle = \overline{\lambda} \langle u, v \rangle = |\lambda|^2 \|u\|^2 = |\langle u, v \rangle|^2 / \|u\|^2$. Substituting simplifies the inequality to
$$
0 \le \|v\|^2 - \frac{|\langle u, v \rangle|^2}{\|u\|^2} \implies |\langle u, v \rangle|^2 \le \|u\|^2 \|v\|^2.
$$
Taking square roots gives $|\langle u, v \rangle| \le \|u\|\|v\|$. $\square$
:::

**Exercise 2 — Sum of Powers of Roots of Unity and Cyclotomic Factorization.**
Let $\zeta = e^{2\pi i / N}$ ($N \ge 2$). Prove algebraically that:
(a) $\sum_{k=0}^{N-1} \zeta^{jk} = N \mathbf{1}_{N \mid j}$ for every integer $j \in \mathbb{Z}$.
(b) $\prod_{k=1}^{N-1} (1 - \zeta^k) = N$.

:::hint
In (a), factor $(1 - r)\sum_{k=0}^{N-1} r^k = 1 - r^N$ for $r = \zeta^j$. In (b), factor $z^N - 1 = \prod_{k=0}^{N-1} (z - \zeta^k)$, divide both sides by $z - 1$, and evaluate as $z \to 1$.
:::

:::solution
**Formal Proof.**
(a) Set $r = \zeta^j = e^{2\pi i j / N}$. Note $r^N = e^{2\pi i j} = 1$. If $N \mid j$, then $j = mN$, so $r = e^{2\pi i m} = 1$ and the sum is $\sum_{k=0}^{N-1} 1 = N$. If $N \nmid j$, write $j = qN + a$ with $1 \le a < N$; then $r = e^{2\pi i a/N}$ has argument $2\pi a/N \in (0, 2\pi)$, so $\operatorname{Im}(r) \ne 0$ or $r = -1 \ne 1$, forcing $1 - r \ne 0$. Multiplying by $1 - r$ telescopes:
$$
(1 - r)\sum_{k=0}^{N-1} r^k = 1 - r^N = 0 \implies \sum_{k=0}^{N-1} \zeta^{jk} = 0.
$$
(b) Because $\zeta^0 = 1, \zeta, \dots, \zeta^{N-1}$ are $N$ distinct roots of $P(z) = z^N - 1$ over the field $\mathbb{C}$ (and $\deg P = N$), polynomial division factors $z^N - 1 = \prod_{k=0}^{N-1} (z - \zeta^k) = (z - 1)\prod_{k=1}^{N-1} (z - \zeta^k)$. Meanwhile $z^N - 1 = (z - 1)\sum_{m=0}^{N-1} z^m$. Canceling $(z - 1)$ for $z \ne 1$ yields the polynomial identity
$$
\prod_{k=1}^{N-1} (z - \zeta^k) = 1 + z + \cdots + z^{N-1}.
$$
Substituting $z = 1$ gives $\prod_{k=1}^{N-1} (1 - \zeta^k) = N$. $\square$
:::

**Exercise 3 — Every Quadratic Equation Over $\mathbb{C}$ and Polar Multiplication.**
Prove rigorously that every nonzero $w = r e^{i\phi} \in \mathbb{C}$ ($r > 0$) has exactly two distinct complex square roots, and deduce that every quadratic polynomial $az^2 + bz + c$ ($a, b, c \in \mathbb{C}$, $a \ne 0$) factors completely into linear factors in $\mathbb{C}[z]$.

:::hint
Solve $z^2 = w$ via $z = \sqrt{r} e^{i\phi/2}$ and its negative, then complete the square on $az^2 + bz + c$.
:::

:::solution
**Formal Proof.**
Let $w = r e^{i\phi}$ with $r > 0, \phi \in \mathbb{R}$, and define $s_0 = \sqrt{r} e^{i\phi/2}$. Then $s_0^2 = r e^{i\phi} = w$ and $(-s_0)^2 = w$, with $s_0 \ne -s_0$ since $s_0 \ne 0$. Conversely, if $z^2 = w$, then $(z - s_0)(z + s_0) = z^2 - s_0^2 = 0$; since $\mathbb{C}$ is a field (no zero divisors), either $z = s_0$ or $z = -s_0$.
Given $P(z) = a z^2 + b z + c$ with $a \ne 0$, completing the square gives
$$
P(z) = a\left[\left(z + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a^2}\right].
$$
Let $\Delta = \frac{b^2 - 4ac}{4a^2} \in \mathbb{C}$. Either $\Delta = 0$ (giving double root $z_1 = z_2 = -b/(2a)$), or by the first part $\Delta = s^2$ for some $s \in \mathbb{C} \setminus \{0\}$, yielding $P(z) = a(z - z_1)(z - z_2)$ with $z_{1,2} = \frac{-b \pm 2as}{2a}$. $\square$
:::`,
      reflectionPrompts: [
        'Why do roots of unity sum to 0 whenever the frequency parameter is not a multiple of N?',
        'In Exercise 1(b), why did minimizing a real quadratic polynomial along lambda require taking a single complex ratio instead of a real inner product?'
      ]
    },
    {
      id: 'L142-complex-polynomials-fta',
      title: 'Complex Polynomials and the Fundamental Theorem of Algebra',
      question:
        'Why does every nonconstant complex polynomial have a root in C, ensuring every n x n matrix has eigenvalues?',
      prerequisites: [
        'L141-complex-numbers-euler-roots',
        'L126-polynomial-rings-euclidean-division',
        'L130-determinants-multilinear-forms',
        'L09-complex-inner-products-hilbert'
      ],
      durationMinutes: 50,
      reference: AHLFORS_COMPLEX,
      formula: {
        name: 'Linear factorization over C and Schur / eigenvalue guarantee',
        expression: String.raw`P(z) = c_n \prod_{j=1}^n (z - r_j),\qquad r_j \in \mathbb{C}\text{ whenever }\deg P = n \ge 1`,
        context: 'Algebraic closure of C: polynomial factorization and existence of complex eigenvalues'
      },
      extraFormulas: [
        {
          formulaName: 'Complex conjugate root symmetry for real polynomials',
          expression: String.raw`P \in \mathbb{R}[z] \text{ and } P(r) = 0 \implies P(\overline{r}) = 0`,
          source: AHLFORS_COMPLEX.title,
          theoremOrEquation:
            'Chapter 1: Factorization of real polynomials into linear and quadratic irreducibles'
        }
      ],
      overview: String.raw`Algebraic fields like $\mathbb{Q}$ and $\mathbb{R}$ leave polynomials such as $x^2 + 1$ irreducible. Completing $\mathbb{R}$ to $\mathbb{C}$ closes every polynomial: every nonconstant $P(z) \in \mathbb{C}[z]$ attains a global minimum of $|P(z)|$ on a compact disk, and any nonzero minimum can be strictly lowered—proving the Fundamental Theorem of Algebra and guaranteeing eigenvalues for every linear operator.`,
      theory: String.raw`### Growth at infinity and minimum modulus principle for polynomials

Let $P(z) = \sum_{k=0}^n c_k z^k \in \mathbb{C}[z]$ with degree $n \ge 1$ ($c_n \ne 0$). Because $|z + w| \ge ||z| - |w||$, the leading term $c_n z^n$ dominates $|P(z)|$ outside a large disk.

:::definition Algebraically Closed Field and Algebraic Multiplicity

1. A field $F$ is **algebraically closed** if every polynomial $P \in F[z]$ of degree $\ge 1$ has at least one root in $F$ (equivalently by L126, every $P$ factors into degree-$1$ linear factors over $F$).
2. The **algebraic multiplicity** of a root $r$ of $P$ is the largest integer $m \ge 1$ such that $(z - r)^m \mid P(z)$ in $F[z]$.

:::

:::lemma Lower Bound Outside a Large Disk (Growth Lemma)

Let $P(z) = \sum_{k=0}^n c_k z^k$ have degree $n \ge 1$ ($c_n \ne 0$). Then $\lim_{|z| \to \infty} |P(z)| = +\infty$; consequently, there exists $R > 0$ such that $|P(z)| > |P(0)| + 1$ whenever $|z| > R$.

:::proof

Write $P(z) = c_n z^n \left(1 + \sum_{k=0}^{n-1} \frac{c_k}{c_n} z^{k-n}\right)$ for $z \ne 0$. Let $M = \sum_{k=0}^{n-1} |c_k / c_n|$. Whenever $|z| \ge \max(1, 2M)$, we have $|z|^{k-n} \le |z|^{-1}$ for every $0 \le k \le n-1$, so
$$
\left|\sum_{k=0}^{n-1} \frac{c_k}{c_n} z^{k-n}\right| \le \frac{M}{|z|} \le \frac{1}{2}.
$$
By the reverse triangle inequality (L141), $|P(z)| \ge |c_n| |z|^n \left(1 - \frac{1}{2}\right) = \frac{|c_n|}{2} |z|^n \xrightarrow{|z| \to \infty} +\infty$. Taking $R = \max\left(1, 2M, \left(\frac{2(|P(0)|+2)}{|c_n|}\right)^{1/n}\right)$ yields $|P(z)| > |P(0)| + 1$ for $|z| > R$. $\square$

:::

:::

:::theorem Fundamental Theorem of Algebra (d’Alembert–Argand) and Existence of Eigenvalues

1. **Fundamental Theorem of Algebra (FTA):** Every polynomial $P(z) \in \mathbb{C}[z]$ of degree $n \ge 1$ has at least one root $z_0 \in \mathbb{C}$, hence splits completely as $P(z) = c_n \prod_{j=1}^n (z - r_j)$ in $\mathbb{C}[z]$.
2. **Existence of Complex Eigenvalues:** Every linear operator $T : \mathbb{C}^d \to \mathbb{C}^d$ ($d \ge 1$) has at least one eigenvalue $\lambda \in \mathbb{C}$ and associated eigenvector $v \ne 0$.

:::proof

1. By the Growth Lemma, choose $R > 0$ so $|P(z)| > |P(0)| + 1$ for $|z| > R$. The function $z \mapsto |P(z)|$ is continuous on the closed bounded disk $\overline{D_R} = \{z \in \mathbb{C} : |z| \le R\} \subset \mathbb{R}^2$, which is sequentially compact (every sequence has a convergent subsequence in $\overline{D_R}$, hence attains its minimum just as in the Extreme Value Theorem L134). Let $z_0 \in \overline{D_R}$ minimize $|P(z)|$ on $\overline{D_R}$; since $|P(z_0)| \le |P(0)| < |P(z)|$ for $|z| > R$, $z_0$ is the global minimum of $|P|$ on all of $\mathbb{C}$.
Suppose for contradiction that $P(z_0) \ne 0$. Define the normalized shifted polynomial $Q(w) = \frac{P(z_0 + w)}{P(z_0)} = 1 + a_m w^m + a_{m+1} w^{m+1} + \cdots + a_n w^n$, where $m \ge 1$ is the smallest index with $a_m \ne 0$ (exists because $\deg Q = n \ge 1$). Thus $|Q(w)| \ge 1 = |Q(0)|$ for all $w \in \mathbb{C}$. By L141 (De Moivre/polar roots), choose $w_0 \in \mathbb{C}$ solving $w_0^m = -1/a_m$, and consider $w = t w_0$ for small $t \in (0, 1)$. Then
$$
Q(t w_0) = 1 - t^m + t^{m+1} R(t),
$$
where $|R(t)| \le \sum_{j=m+1}^n |a_j| |w_0|^j = C$ is bounded for $t \in (0, 1)$. Picking $t \in (0, 1)$ small enough that $t C < \frac{1}{2}$ yields $1 - t^m > 0$ and
$$
|Q(t w_0)| \le |1 - t^m| + t^{m+1} |R(t)| \le 1 - t^m + \frac{1}{2} t^m = 1 - \frac{1}{2} t^m < 1 = |Q(0)|,
$$
contradicting minimality of $|P(z_0)|$. Hence $P(z_0) = 0$. Splitting $P(z) = c_n \prod_{j=1}^n (z - r_j)$ follows by induction on $n$ and polynomial division (L126).
2. The characteristic polynomial $p_T(\lambda) = \det(\lambda I - T)$ (L130) has degree $d \ge 1$ in $\mathbb{C}[\lambda]$. By FTA, $p_T(\lambda_0) = 0$ for some $\lambda_0 \in \mathbb{C}$, so $\lambda_0 I - T$ is non-invertible (L130) and $\ker(\lambda_0 I - T) \ne \{0\}$. $\square$

:::

:::`,
      example: String.raw`### Irreducibility contrast: R[x] vs C[x] and real factorization

Over $\mathbb{R}$, $P(x) = x^4 + 1$ has no real roots because $x^4 + 1 \ge 1$. Over $\mathbb{C}$, however, the four roots satisfy $z^4 = -1 = e^{i\pi}$, giving $\zeta_k = e^{i(\pi + 2\pi k)/4}$ for $k = 0, 1, 2, 3$: the conjugate pairs $e^{\pm i\pi/4} = \frac{1 \pm i}{\sqrt{2}}$ and $e^{\pm 3i\pi/4} = \frac{-1 \pm i}{\sqrt{2}}$. Grouping each conjugate pair produces the real quadratic factorization
$$
x^4 + 1 = \left[(x - e^{i\pi/4})(x - e^{-i\pi/4})\right]\left[(x - e^{3i\pi/4})(x - e^{-3i\pi/4})\right] = \left(x^2 - \sqrt{2} x + 1\right)\left(x^2 + \sqrt{2} x + 1\right).
$$`,
      exercise: String.raw`Write formal proofs for the following three algebraic consequences of FTA.

**Exercise 1 — Real Polynomial Conjugate Roots and Odd-Degree Real Roots.**
Let $P(z) = \sum_{k=0}^n c_k z^k \in \mathbb{R}[z]$ have real coefficients ($c_k \in \mathbb{R}$).
(a) Prove that $P(\overline{z}) = \overline{P(z)}$ for every $z \in \mathbb{C}$; hence non-real roots come in conjugate pairs with equal multiplicity.
(b) Deduce (both via FTA and via IVT L134) that every odd-degree real polynomial has at least one real root.

:::hint
In (a), apply conjugate linearity/multiplicativity (L141) to $\overline{\sum c_k z^k}$. In (b), pair non-real conjugate roots: they contribute an even number of roots!
:::

:::solution
**Formal Proof.**
(a) Because every $c_k \in \mathbb{R}$ satisfies $\overline{c_k} = c_k$, repeated application of $\overline{z + w} = \overline{z} + \overline{w}$ and $\overline{zw} = \overline{z}\overline{w}$ gives
$$
\overline{P(z)} = \sum_{k=0}^n \overline{c_k} (\overline{z})^k = \sum_{k=0}^n c_k (\overline{z})^k = P(\overline{z}).
$$
Thus $P(r) = 0 \iff P(\overline{r}) = \overline{P(r)} = 0$. Furthermore, if $r \notin \mathbb{R}$, dividing out the real quadratic $(z - r)(z - \overline{r}) = z^2 - 2\operatorname{Re}(r)z + |r|^2 \in \mathbb{R}[z]$ (by Euclidean polynomial division L126, whose quotient remains in $\mathbb{R}[z]$) and inducting on $\deg P$ proves that $r$ and $\overline{r}$ have equal multiplicity.
(b) Let $n = \deg P$ be odd. By FTA, $P$ has $n$ roots counted with multiplicity in $\mathbb{C}$. By Part (a), all roots in $\mathbb{C} \setminus \mathbb{R}$ occur in conjugate pairs $\{r, \overline{r}\}$ of equal multiplicity, contributing an even total multiplicity. Because $n$ is odd, at least one root must remain in $\mathbb{R}$. $\square$
:::

**Exercise 2 — Gauss–Lucas Geometry (Root-Sum Criticality for Monic Polynomials) / Vieta Formulas.**
Prove that for any monic polynomial $P(z) = z^n + c_{n-1} z^{n-1} + \cdots + c_0 = \prod_{j=1}^n (z - r_j)$ ($n \ge 1$) with roots $r_1, \dots, r_n \in \mathbb{C}$, the sum and product of the roots obey $\sum_{j=1}^n r_j = -c_{n-1}$ and $\prod_{j=1}^n r_j = (-1)^n c_0$, and prove rigorously that if $w$ is not a root of $P$, then
$$
\frac{P'(w)}{P(w)} = \sum_{j=1}^n \frac{1}{w - r_j}.
$$

:::hint
Use induction on $n$ for the coefficient identities and logarithmic-style product rule on $\prod_{j=1}^n (z - r_j)$.
:::

:::solution
**Formal Proof.**
Proceed by induction on $n \ge 1$ (L71). For $n = 1$, $P(z) = z - r_1 = z + c_0$, giving $r_1 = -c_0$ (sum and $(-1)^1 c_0 = r_1$ product) and $P'(w)/P(w) = 1/(w - r_1)$.
Assume both statements hold for degree $n - 1$, and write $P(z) = (z - r_n) Q(z)$ where $Q(z) = \prod_{j=1}^{n-1} (z - r_j) = z^{n-1} + b_{n-2} z^{n-2} + \cdots + b_0$. Comparing coefficients of $z^{n-1}$ and $z^0$ in $(z - r_n)Q(z)$ yields $c_{n-1} = b_{n-2} - r_n$ and $c_0 = -r_n b_0$. By the induction hypothesis on $Q$, $\sum_{j=1}^{n-1} r_j = -b_{n-2}$ and $\prod_{j=1}^{n-1} r_j = (-1)^{n-1} b_0$, hence
$$
\sum_{j=1}^n r_j = -b_{n-2} + r_n = -c_{n-1}, \qquad \prod_{j=1}^n r_j = (-1)^{n-1} b_0 r_n = (-1)^n c_0.
$$
For the derivative identity, the product rule gives $P'(z) = Q(z) + (z - r_n) Q'(z)$. When $P(w) \ne 0$ (so both $w - r_n \ne 0$ and $Q(w) \ne 0$), dividing by $P(w) = (w - r_n)Q(w)$ gives
$$
\frac{P'(w)}{P(w)} = \frac{1}{w - r_n} + \frac{Q'(w)}{Q(w)} = \frac{1}{w - r_n} + \sum_{j=1}^{n-1} \frac{1}{w - r_j} = \sum_{j=1}^n \frac{1}{w - r_j}. \quad \square
$$
:::

**Exercise 3 — Every Matrix Over $\mathbb{C}$ is Unitarily Upper-Triangularizable (Schur’s Theorem via FTA).**
Using FTA for the existence of one eigenvector $v_1$ ($T v_1 = \lambda_1 v_1$, $\|v_1\| = 1$), prove by induction on dimension $d \ge 1$ that every linear operator $T : \mathbb{C}^d \to \mathbb{C}^d$ admits an orthonormal basis (L09) in which its matrix is upper triangular.

:::hint
Extend $v_1$ to an orthonormal basis $(v_1, u_2, \dots, u_d)$ of $\mathbb{C}^d$, write $[T]$ in block form with top-left entry $\lambda_1$ and lower-left column $0$, and apply induction to the $(d-1)\times(d-1)$ lower-right block!
:::

:::solution
**Formal Proof.**
Base case $d = 1$: every $1 \times 1$ matrix is trivially upper triangular in any unit vector basis $\{v_1\}$.
Inductive step ($d \ge 2$): Assume true in dimension $d - 1$. By Theorem 2 (FTA applied to $\det(\lambda I - T)$), $T$ has an eigenvalue $\lambda_1 \in \mathbb{C}$ and nonzero eigenvector; normalize it to a unit vector $v_1 = w/\|w\|$. Complete $\{v_1\}$ via Gram–Schmidt (L09) to an orthonormal basis $B_1 = (v_1, u_2, \dots, u_d)$ of $\mathbb{C}^d$, with $W = \operatorname{span}(u_2,\dots,u_d) = \{v_1\}^\perp$. Since $T v_1 = \lambda_1 v_1$, the matrix of $T$ in $B_1$ has block form
$$
[T]_{B_1} = \begin{pmatrix} \lambda_1 & c^* \\ 0 & M \end{pmatrix},
$$
where $M \in \mathbb{C}^{(d-1)\times(d-1)}$ represents $P_W T|_W : W \to W$ (where $P_W$ orthogonally projects onto $W$). By the induction hypothesis, there is an orthonormal basis $(w_2,\dots,w_d)$ of $W$ in which $P_W T|_W$ has an upper triangular $(d-1)\times(d-1)$ matrix $R$. Since $w_2,\dots,w_d \in W = \{v_1\}^\perp$ remain orthogonal to $v_1$ and satisfy $T w_j = \langle v_1, T w_j \rangle v_1 + P_W T w_j$, the basis $(v_1, w_2, \dots, w_d)$ is orthonormal and renders $[T]$ upper triangular. $\square$
:::`,
      reflectionPrompts: [
        'In the proof of FTA, why was it essential that |P(z)| attains its minimum on a closed bounded disk rather than just having an infimum?',
        'How does Schur’s triangularization (Exercise 3) explain why tr(A) equals the sum of eigenvalues and det(A) equals their product for ANY complex matrix?'
      ]
    },
    {
      id: 'L143-metric-spaces-hilbert-completeness',
      title: 'Metric Spaces, Contraction Mappings, and Hilbert Completeness',
      question:
        'When does Cauchy completeness generalize from R to abstract spaces of vectors and functions, ensuring contractions and projections succeed?',
      prerequisites: ['L09-complex-inner-products-hilbert', 'L133-sequences-completeness-limits'],
      durationMinutes: 60,
      reference: KREYSZIG_FUNCTIONAL,
      formula: {
        name: 'Banach Contraction Principle and Riesz/Projection distance',
        expression: String.raw`d(Tx, Ty) \le \alpha\, d(x, y),\; \alpha \in [0, 1) \implies \exists!\, x^* \in X,\; T x^* = x^*,\; d(x_n, x^*) \le \frac{\alpha^n}{1-\alpha}d(x_1, x_0)`,
        context: 'Existence, uniqueness, and geometric convergence in complete metric spaces'
      },
      extraFormulas: [
        {
          formulaName: 'Parallelogram law in inner product spaces',
          expression: String.raw`\|x + y\|^2 + \|x - y\|^2 = 2\|x\|^2 + 2\|y\|^2`,
          source: KREYSZIG_FUNCTIONAL.title,
          theoremOrEquation: 'Section 3.1: Exact geometric law characterizing norms induced by inner products'
        }
      ],
      overview: String.raw`Replacing $|x - y|$ on $\mathbb{R}$ by an abstract distance $d(x, y)$ defines a metric space. Complete metric spaces capture where Cauchy sequences converge, powering Banach’s Contraction Mapping Theorem (and thus Picard ODE existence), while complete inner product spaces (Hilbert spaces like $\ell^2$ and $L^2$) guarantee orthogonal projections onto closed subspaces and Parseval expansions.`,
      theory: String.raw`### Metric spaces, Cauchy completeness, and norms

A single axiomatic abstraction covers $\mathbb{R}^n$, sequence spaces, continuous function spaces, and operator spaces.

:::definition Metric Space, Completeness, Banach and Hilbert Spaces

1. A **metric space** $(X, d)$ is a set $X$ with $d : X \times X \to [0, \infty)$ obeying: (i) $d(x, y) = 0 \iff x = y$, (ii) $d(x, y) = d(y, x)$, and (iii) $d(x, z) \le d(x, y) + d(y, z)$.
2. $(X, d)$ is **complete** if every Cauchy sequence $(x_n)$ ($\forall \varepsilon > 0,\,\exists N,\,\forall m, n \ge N,\, d(x_m, x_n) < \varepsilon$) converges to some $x \in X$ ($\lim_{n\to\infty} d(x_n, x) = 0$).
3. A **Banach space** is a complete normed vector space $(V, \|\cdot\|)$ with metric $d(x, y) = \|x - y\|$. A **Hilbert space** is an inner product space $(H, \langle \cdot, \cdot \rangle)$ (L09) that is complete in the induced norm $\|x\| = \sqrt{\langle x, x \rangle}$.

:::

For example, $C([a, b])$ with the uniform norm $\|f\|_\infty = \sup_{x \in [a, b]} |f(x)|$ is a Banach space (completeness is the uniform Cauchy theorem L134/L137), whereas $C([0, 1])$ with the $L^2$ norm $\|f\|_2 = \left(\int_0^1 |f(x)|^2\,dx\right)^{1/2}$ is *not* complete (its completion is $L^2([0, 1])$). On sequences, $\ell^2(\mathbb{Z}) = \left\{(c_n)_{n\in\mathbb{Z}} : \sum_{n\in\mathbb{Z}} |c_n|^2 < \infty\right\}$ is a separable Hilbert space!

:::lemma Parallelogram Law and Completeness of Closed Subspaces

1. **Parallelogram Law:** In any inner product space, $\|x + y\|^2 + \|x - y\|^2 = 2\|x\|^2 + 2\|y\|^2$.
2. A subset $Y \subseteq X$ of a complete metric space $(X, d)$ is complete (with the restricted metric) if and only if $Y$ is **closed** in $X$ (contains all limits in $X$ of sequences from $Y$).

:::proof

1. Expanding $\langle x \pm y, x \pm y \rangle = \|x\|^2 \pm 2\operatorname{Re}\langle x, y\rangle + \|y\|^2$ and adding cancels the cross terms, leaving $2\|x\|^2 + 2\|y\|^2$.
2. ($\Leftarrow$) Let $(y_n)$ in $Y$ be Cauchy. Since $X$ is complete, $y_n \to x$ for some $x \in X$; since $Y$ is closed, $x \in Y$. ($\Rightarrow$) Conversely, if $Y$ is complete and $y_n \in Y$ satisfies $y_n \to x \in X$, then $(y_n)$ is Cauchy in $Y$, hence converges to some $y \in Y$; by uniqueness of limits in $X$ ($d(x, y) \le d(x, y_n) + d(y_n, y) \to 0$), $x = y \in Y$. $\square$

:::

:::

:::theorem Banach Contraction Principle and Hilbert Closest-Point Projection

1. **Banach Fixed Point Theorem:** Let $(X, d)$ be a nonempty complete metric space and $T : X \to X$ a **contraction**: $\exists \alpha \in [0, 1)$ such that $d(Tx, Ty) \le \alpha\, d(x, y)$ for all $x, y \in X$. Then $T$ has a unique fixed point $x^* = T x^* \in X$, and $x_n = T^n x_0 \to x^*$ for every $x_0 \in X$.
2. **Hilbert Projection Theorem:** Let $H$ be a Hilbert space and $K \subseteq H$ a nonempty closed convex set (in particular, a closed subspace). For every $x \in H$, there exists a unique $y^* \in K$ minimizing $\|x - y\|$. If $K$ is a closed subspace, $x - y^* \perp K$.

:::proof

1. Pick any $x_0 \in X$ and set $x_{n+1} = T x_n$. By induction (L71), $d(x_{k+1}, x_k) \le \alpha^k d(x_1, x_0)$. For $m > n$, the triangle inequality sums the geometric tail:
$$
d(x_m, x_n) \le \sum_{k=n}^{m-1} d(x_{k+1}, x_k) \le d(x_1, x_0) \frac{\alpha^n}{1 - \alpha} \xrightarrow{n \to \infty} 0,
$$
so $(x_n)$ is Cauchy. By completeness, $x_n \to x^* \in X$. Since $d(T x_n, T x^*) \le \alpha\, d(x_n, x^*) \to 0$, $T$ is continuous, so $T x^* = \lim T x_n = \lim x_{n+1} = x^*$. If $T y^* = y^*$, then $d(x^*, y^*) = d(T x^*, T y^*) \le \alpha d(x^*, y^*)$, forcing $(1 - \alpha)d(x^*, y^*) \le 0 \implies d(x^*, y^*) = 0$.
2. Let $\delta = \inf_{y \in K} \|x - y\|$ and pick $y_n \in K$ with $\|x - y_n\| \to \delta$. Applying the Parallelogram Law to $u = x - y_m$ and $v = x - y_n$ (noting $\frac{1}{2}(y_m + y_n) \in K$ by convexity so $\|x - \frac{y_m + y_n}{2}\| \ge \delta$):
$$
\|y_m - y_n\|^2 = \|(x - y_n) - (x - y_m)\|^2 = 2\|x - y_n\|^2 + 2\|x - y_m\|^2 - 4\left\|x - \frac{y_m+y_n}{2}\right\|^2 \le 2\|x - y_n\|^2 + 2\|x - y_m\|^2 - 4\delta^2 \to 0.
$$
Thus $(y_n)$ is Cauchy in the closed set $K \subseteq H$, converging to a unique $y^* \in K$ (uniqueness by the same inequality with $\delta = \|x - y_1\| = \|x - y_2\|$). When $K$ is a subspace, for any $z \in K \setminus \{0\}$ and $t \in \mathbb{R}$, $y^* + t z \in K$ implies $g(t) = \|x - y^* - t z\|^2 \ge g(0)$; differentiating at $t = 0$ forces $\operatorname{Re}\langle x - y^*, z\rangle = 0$, and replacing $z$ by $iz$ gives $\langle x - y^*, z \rangle = 0$. $\square$

:::

:::`,
      example: String.raw`### Why $\ell^2(\mathbb{N})$ is a complete Hilbert space

Let $\ell^2 = \{x = (x_1, x_2, \dots) \in \mathbb{C}^{\mathbb{N}} : \sum_{k=1}^\infty |x_k|^2 < \infty\}$ with $\langle x, y \rangle = \sum_{k=1}^\infty \overline{x_k} y_k$. Given a Cauchy sequence $x^{(n)}$ in $\ell^2$, each coordinate satisfies $|x_k^{(m)} - x_k^{(n)}| \le \|x^{(m)} - x^{(n)}\|_{\ell^2} \to 0$, so $x_k^{(n)} \to y_k \in \mathbb{C}$ pointwise. Given $\varepsilon > 0$, choose $N$ so $\sum_{k=1}^M |x_k^{(m)} - x_k^{(n)}|^2 < \varepsilon^2$ for all $m, n \ge N$ and every finite cutoff $M$; letting $m \to \infty$ gives $\sum_{k=1}^M |y_k - x_k^{(n)}|^2 \le \varepsilon^2$, then $M \to \infty$ proves $y - x^{(n)} \in \ell^2$, $y \in \ell^2$, and $\|y - x^{(n)}\|_{\ell^2} \le \varepsilon$. Thus every Cauchy sequence in $\ell^2$ converges inside $\ell^2$.`,
      exercise: String.raw`Complete the following three formal proofs in metric and Hilbert spaces.

**Exercise 1 — Bessel’s Inequality and Infinite Orthogonal Expansions in Hilbert Space.**
Let $(e_k)_{k \ge 1}$ be an orthonormal sequence in a Hilbert space $H$ ($\langle e_j, e_k \rangle = \delta_{jk}$).
(a) For every $x \in H$ and $N \ge 1$, prove **Bessel's inequality**: $\sum_{k=1}^N |\langle e_k, x \rangle|^2 \le \|x\|^2$.
(b) Prove that $\sum_{k=1}^\infty c_k e_k$ converges in $H$ if and only if $\sum_{k=1}^\infty |c_k|^2 < \infty$, and when it converges to $s$, $\|s\|^2 = \sum_{k=1}^\infty |c_k|^2$.

:::hint
In (a), compute $\|x - \sum_{k=1}^N \langle e_k, x \rangle e_k\|^2 \ge 0$. In (b), evaluate the partial-sum difference $\|\sum_{k=n+1}^m c_k e_k\|^2 = \sum_{k=n+1}^m |c_k|^2$ using orthonormality and invoke completeness of $H$ and $\mathbb{R}$.
:::

:::solution
**Formal Proof.**
(a) Set $s_N = \sum_{k=1}^N c_k e_k$ with $c_k = \langle e_k, x \rangle$. Notice $\langle s_N, x \rangle = \sum_{k=1}^N \overline{c_k} \langle e_k, x \rangle = \sum_{k=1}^N |c_k|^2$, and by orthonormality $\langle s_N, s_N \rangle = \sum_{j,k=1}^N \overline{c_j} c_k \langle e_j, e_k \rangle = \sum_{k=1}^N |c_k|^2$. Therefore
$$
0 \le \|x - s_N\|^2 = \|x\|^2 - \langle s_N, x \rangle - \langle x, s_N \rangle + \|s_N\|^2 = \|x\|^2 - \sum_{k=1}^N |c_k|^2,
$$
proving $\sum_{k=1}^N |\langle e_k, x \rangle|^2 \le \|x\|^2$. Letting $N \to \infty$ gives $\sum_{k=1}^\infty |\langle e_k, x \rangle|^2 \le \|x\|^2$.

(b) Let $S_N = \sum_{k=1}^N c_k e_k$. For $m > n$, orthonormality yields the exact Pythagorean identity
$$
\|S_m - S_n\|^2 = \left\|\sum_{k=n+1}^m c_k e_k\right\|^2 = \sum_{k=n+1}^m |c_k|^2.
$$
Hence $(S_N)$ is Cauchy in $H$ if and only if the partial sums $\sum_{k=1}^N |c_k|^2$ are Cauchy in $\mathbb{R}$, i.e., $\sum_{k=1}^\infty |c_k|^2 < \infty$. Since $H$ and $\mathbb{R}$ are both complete, $(S_N)$ converges iff $\sum_{k=1}^\infty |c_k|^2 < \infty$. Finally, by continuity of the norm (reverse triangle inequality $|||S_N\| - \|s\|| \le \|S_N - s\|$), $\|s\|^2 = \lim_{N\to\infty} \|S_N\|^2 = \sum_{k=1}^\infty |c_k|^2$. $\square$
:::

**Exercise 2 — Continuity of $d$ and Why $\sup$-Norm Fails the Parallelogram Law.**
(a) Prove that $|d(x, y) - d(u, v)| \le d(x, u) + d(y, v)$ in any metric space $(X, d)$.
(b) Prove rigorously via the Parallelogram Law that the Banach space $(C([0, 1]), \|f\|_\infty = \max_{t\in[0,1]}|f(t)|)$ is **not** a Hilbert space (no inner product induces $\|\cdot\|_\infty$).

:::hint
In (a), apply the triangle inequality twice ($x \to u \to v \to y$). In (b), test $f(t) = 1$ and $g(t) = t$ against the Parallelogram Law.
:::

:::solution
**Formal Proof.**
(a) By the triangle inequality, $d(x, y) \le d(x, u) + d(u, v) + d(v, y)$, so $d(x, y) - d(u, v) \le d(x, u) + d(y, v)$. Swapping $(x, y)$ with $(u, v)$ yields $d(u, v) - d(x, y) \le d(x, u) + d(y, v)$. Combining both inequalities establishes $|d(x, y) - d(u, v)| \le d(x, u) + d(y, v)$.

(b) Let $f(t) = 1$ and $g(t) = t$ on $[0, 1]$. Then $\|f\|_\infty = 1$ and $\|g\|_\infty = 1$. Moreover, $f(t) + g(t) = 1 + t$ attains maximum $2$ at $t = 1$, while $f(t) - g(t) = 1 - t$ attains maximum $1$ at $t = 0$. Testing the Parallelogram Law gives
$$
\|f + g\|_\infty^2 + \|f - g\|_\infty^2 = 2^2 + 1^2 = 5 \ne 4 = 2(1)^2 + 2(1)^2 = 2\|f\|_\infty^2 + 2\|g\|_\infty^2.
$$
Since every norm induced by an inner product satisfies the Parallelogram Law (Lemma 1), no inner product on $C([0, 1])$ induces $\|\cdot\|_\infty$. $\square$
:::

**Exercise 3 — Local ODE Existence and Uniqueness (Picard–Lindelöf) via Banach Contraction.**
Let $F : [-T, T] \times \overline{B_R(x_0)} \to \mathbb{R}^n$ be continuous with $\|F(t, x)\| \le M$ and $L$-Lipschitz in $x$. Choose $h = \min(T, R/M, 1/(2L))$ and define $X = \{y \in C([-h, h], \mathbb{R}^n) : \|y(t) - x_0\| \le R\;\forall t\}$ equipped with metric $d(y, z) = \sup_{|t|\le h} \|y(t) - z(t)\|$. Prove that $(P y)(t) = x_0 + \int_0^t F(s, y(s))\,ds$ maps $X$ into $X$ and is a contraction with factor $\alpha \le 1/2$, proving existence of a unique ODE solution on $[-h, h]$.

:::hint
Check three points: $X$ is closed in complete $C([-h,h],\mathbb{R}^n)$; $\|Py(t) - x_0\| \le |t| M \le hM \le R$; and $\|Py(t) - Pz(t)\| \le h L d(y, z) \le \frac{1}{2} d(y, z)$.
:::

:::solution
**Formal Proof.**
Since uniform limits of continuous curves remain continuous and pointwise inequalities $\|y_n(t) - x_0\| \le R$ are preserved in the limit, $X$ is a nonempty closed subset ($y \equiv x_0 \in X$) of the complete space $C([-h, h], \mathbb{R}^n)$, hence $(X, d)$ is a nonempty complete metric space by Lemma 2.
First, for $y \in X$ and $t \in [-h, h]$, $s \mapsto F(s, y(s))$ is continuous, so $Py$ is continuous ($C^1$) and
$$
\|(P y)(t) - x_0\| = \left\|\int_0^t F(s, y(s))\,ds\right\| \le \left|\int_0^t \|F(s, y(s))\|\,ds\right| \le |t| M \le h M \le R,
$$
proving $P(X) \subseteq X$. Second, for any $y, z \in X$ and $t \in [-h, h]$,
$$
\|(P y)(t) - (P z)(t)\| = \left\|\int_0^t (F(s, y(s)) - F(s, z(s)))\,ds\right\| \le \left|\int_0^t L \|y(s) - z(s)\|\,ds\right| \le |t| L\, d(y, z) \le h L\, d(y, z) \le \frac{1}{2} d(y, z).
$$
Taking $\sup_{|t|\le h}$ gives $d(Py, Pz) \le \frac{1}{2} d(y, z)$. By Banach's Contraction Principle, $P$ has a unique fixed point $x^* = P x^* \in X$, which satisfies $x^*(0) = x_0$ and $(x^*)'(t) = F(t, x^*(t))$. $\square$
:::`,
      reflectionPrompts: [
        'Why does Exercise 1 guarantee that Fourier series with square-summable coefficients automatically converge in the Hilbert space norm?',
        'Why did choosing h <= 1/(2L) instead of any fixed h matter for making Picard iteration a contraction in sup-norm?'
      ]
    },
    {
      id: 'L144-fourier-series-transforms',
      title: 'Fourier Series, Parseval’s Identity, and the Continuous Fourier Transform',
      question:
        'Why do complex exponentials form an orthogonal basis for periodic signals, preserving energy and turning convolution into multiplication?',
      prerequisites: [
        'L141-complex-numbers-euler-roots',
        'L136-riemann-integration-ftc',
        'L143-metric-spaces-hilbert-completeness',
        'L139-multiple-gaussian-integrals',
        'L140-odes-matrix-exponentials'
      ],
      durationMinutes: 60,
      reference: STEIN_SHAKARCHI_FOURIER,
      formula: {
        name: 'Fourier coefficients, Parseval identity, and Fourier transform',
        expression: String.raw`\hat{f}_n = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(\theta) e^{-in\theta}\,d\theta,\qquad \frac{1}{2\pi}\int_{-\pi}^\pi |f(\theta)|^2\,d\theta = \sum_{n\in\mathbb{Z}} |\hat{f}_n|^2`,
        context: 'Unitary decomposition of periodic waves and L2 energy conservation'
      },
      extraFormulas: [
        {
          formulaName: 'Convolution theorem on the Fourier transform',
          expression: String.raw`\widehat{f * g}(\xi) = \hat{f}(\xi)\,\hat{g}(\xi),\qquad \hat{f}(\xi) = \int_{-\infty}^\infty f(x) e^{-2\pi i x \xi}\,dx`,
          source: STEIN_SHAKARCHI_FOURIER.title,
          theoremOrEquation: 'Chapter 5: Algebraic diagonalization of translation-invariant operators'
        }
      ],
      overview: String.raw`Complex exponentials $e_n(\theta) = e^{in\theta}$ ($n \in \mathbb{Z}$) are mutually orthogonal eigenfunctions of translation and differentiation on $[-\pi, \pi]$. Fourier analysis decomposes functions into frequency components $\hat{f}_n$, proves Parseval’s energy conservation via Hilbert geometry, and lifts to the continuous Fourier transform where differentiation becomes multiplication by $2\pi i \xi$ and convolution turns pointwise.`,
      theory: String.raw`### Orthonormal exponentials on $[-\pi, \pi]$ and Dirichlet kernels

Equip $C_{\text{per}}([-\pi, \pi])$ (and $L^2([-\pi, \pi])$) with the normalized inner product
$$
\langle f, g \rangle = \frac{1}{2\pi} \int_{-\pi}^\pi \overline{f(\theta)} g(\theta)\,d\theta.
$$
With respect to $\langle \cdot, \cdot \rangle$, the characters $e_n(\theta) = e^{i n \theta}$ ($n \in \mathbb{Z}$) are orthonormal: $\langle e_m, e_n \rangle = \frac{1}{2\pi}\int_{-\pi}^\pi e^{i(n-m)\theta}\,d\theta = \delta_{mn}$ (by FTC on $e^{ik\theta}/(ik)$ for $k \ne 0$).

:::definition Fourier Series, Partial Sums, and Convolution

For an integrable $2\pi$-periodic function $f$:
1. Its **$n$-th Fourier coefficient** is $\hat{f}_n = \langle e_n, f \rangle = \frac{1}{2\pi}\int_{-\pi}^\pi f(\theta) e^{-in\theta}\,d\theta$, and its symmetric $N$-th partial sum is $S_N f(\theta) = \sum_{n=-N}^N \hat{f}_n e^{in\theta}$.
2. The **periodic convolution** of $f$ and $g$ is $(f * g)(\theta) = \frac{1}{2\pi}\int_{-\pi}^\pi f(\theta - \phi) g(\phi)\,d\phi$; on $\mathbb{R}$, $(f * g)(x) = \int_{-\infty}^\infty f(x - y) g(y)\,dy$ with Fourier transform $\hat{f}(\xi) = \int_{-\infty}^\infty f(x) e^{-2\pi i x \xi}\,dx$.

:::

:::lemma Best $L^2$ Approximation by Trigonometric Polynomials and Smooth Decay

1. **Best Approximation:** Among all trigonometric polynomials $P_N(\theta) = \sum_{n=-N}^N c_n e^{in\theta}$, $\|f - P_N\|_2^2$ is uniquely minimized by $c_n = \hat{f}_n$, with minimum value $\|f\|_2^2 - \sum_{n=-N}^N |\hat{f}_n|^2 \ge 0$ (Bessel's inequality, L143).
2. **Smoothness $\leftrightarrow$ Decay:** If $f$ is $k$-times continuously differentiable and $2\pi$-periodic ($f \in C_{\text{per}}^k$), then $\widehat{f^{(k)}}_n = (in)^k \hat{f}_n$, and consequently $|\hat{f}_n| \le \frac{\|f^{(k)}\|_\infty}{|n|^k}$ for $n \ne 0$.

:::proof

1. Writing $f - P_N = (f - S_N f) + (S_N f - P_N)$, observe that $f - S_N f$ is orthogonal to every $e_n$ ($|n| \le N$) because $\langle e_n, f - S_N f \rangle = \hat{f}_n - \hat{f}_n = 0$. Since $S_N f - P_N \in \operatorname{span}\{e_{-N},\dots,e_N\}$, Pythagoras gives $\|f - P_N\|_2^2 = \|f - S_N f\|_2^2 + \sum_{n=-N}^N |\hat{f}_n - c_n|^2$, which is uniquely minimized iff $c_n = \hat{f}_n$.
2. For $k = 1$ and $n \ne 0$, integrating by parts (L136) and using $2\pi$-periodicity $f(\pi)e^{-in\pi} - f(-\pi)e^{in\pi} = 0$ yields
$$
\widehat{f'}_n = \frac{1}{2\pi}\int_{-\pi}^\pi f'(\theta) e^{-in\theta}\,d\theta = 0 - \frac{1}{2\pi}\int_{-\pi}^\pi f(\theta) (-in) e^{-in\theta}\,d\theta = in\,\hat{f}_n.
$$
By induction on $k$ (L71), $\widehat{f^{(k)}}_n = (in)^k \hat{f}_n$, so $|\hat{f}_n| = |n|^{-k} |\widehat{f^{(k)}}_n| \le |n|^{-k} \frac{1}{2\pi}\int_{-\pi}^\pi |f^{(k)}(\theta)|\,d\theta \le |n|^{-k} \|f^{(k)}\|_\infty$. $\square$

:::

:::

:::theorem Fourier Inversion for $C^2$ Periodic Maps, Parseval’s Identity, and Convolution Theorem

1. **Uniform Convergence for $C_{\text{per}}^2$:** If $f \in C_{\text{per}}^2([-\pi, \pi])$, then $\sum_{n \in \mathbb{Z}} |\hat{f}_n| < \infty$ and $S_N f(\theta) \to f(\theta)$ uniformly on $[-\pi, \pi]$.
2. **Parseval's Identity:** For every $f \in L^2([-\pi, \pi])$ (including all piecewise continuous functions via trigonometric polynomial approximation),
$$
\frac{1}{2\pi} \int_{-\pi}^\pi |f(\theta)|^2\,d\theta = \sum_{n=-\infty}^\infty |\hat{f}_n|^2.
$$
3. **Convolution Theorem:** On $[-\pi, \pi]$ (and on $\mathbb{R}$ for absolutely integrable $f, g$), $\widehat{f * g}_n = \hat{f}_n \hat{g}_n$ (and $\widehat{f*g}(\xi) = \hat{f}(\xi)\hat{g}(\xi)$).

:::proof

1. By Lemma 2 with $k = 2$, $|\hat{f}_n| \le \|f''\|_\infty / n^2$ for $n \ne 0$. Since $\sum_{n=1}^\infty 1/n^2$ converges ($\frac{1}{n^2} \le \frac{1}{n(n-1)} = \frac{1}{n-1} - \frac{1}{n}$ for $n \ge 2$), the Weierstrass $M$-test (L137) ensures $g(\theta) = \sum_{n\in\mathbb{Z}} \hat{f}_n e^{in\theta}$ converges uniformly to a continuous $2\pi$-periodic function $g$ satisfying $\hat{g}_n = \hat{f}_n$. (That $g = f$ follows from Fejér's kernel or Weierstrass trigonometric density: the only continuous periodic function orthogonal to all $e_n$ is $0$!)
2. For $f \in C_{\text{per}}^2$, uniform convergence $S_N f \to f$ implies $\|f - S_N f\|_2 \to 0$, hence $\sum_{|n|\le N} |\hat{f}_n|^2 = \|f\|_2^2 - \|f - S_N f\|_2^2 \to \|f\|_2^2$. Since smooth periodic functions are $L^2$-dense in $C_{\text{per}}$ and $L^2$ (via mollification / Fejér averages), the identity $\|f - S_N f\|_2 \to 0$ extends by Lemma 1 to all $f \in L^2([-\pi, \pi])$.
3. By Fubini's theorem (L139) and translation invariance $u = \theta - \phi$ on the $2\pi$-periodic circle (or $x - y$ on $\mathbb{R}$):
$$
\widehat{f * g}_n = \frac{1}{(2\pi)^2} \int_{-\pi}^\pi \left(\int_{-\pi}^\pi f(\theta - \phi) e^{-in(\theta-\phi)}\,d\theta\right) g(\phi) e^{-in\phi}\,d\phi = \hat{f}_n \hat{g}_n. \quad \square
$$

:::

:::`,
      example: String.raw`### Exact Gaussian Fourier transform

Let $f(x) = e^{-\pi x^2}$ on $\mathbb{R}$. Its Fourier transform is $\hat{f}(\xi) = \int_{-\infty}^\infty e^{-\pi x^2 - 2\pi i x \xi}\,dx$. Differentiating under the integral sign (Leibniz rule L139) and integrating by parts in $x$ gives
$$
\hat{f}'(\xi) = \int_{-\infty}^\infty (-2\pi i x) e^{-\pi x^2 - 2\pi i x \xi}\,dx = i \int_{-\infty}^\infty \left(\frac{d}{dx} e^{-\pi x^2}\right) e^{-2\pi i x \xi}\,dx = -i \int_{-\infty}^\infty e^{-\pi x^2}(-2\pi i \xi) e^{-2\pi i x \xi}\,dx = -2\pi \xi \hat{f}(\xi).
$$
Solving this first-order linear ODE ($\hat{f}'(\xi) + 2\pi\xi \hat{f}(\xi) = 0$ via integrating factor $e^{\pi\xi^2}$, L140) with initial value $\hat{f}(0) = \int_{-\infty}^\infty e^{-\pi x^2}\,dx = \frac{1}{\sqrt{\pi}}\sqrt{\pi} = 1$ (L139) gives $\hat{f}(\xi) = e^{-\pi \xi^2} = f(\xi)$: the normalized Gaussian is an exact eigenfunction of the Fourier transform!`,
      exercise: String.raw`Write three formal proofs linking Fourier series, Parseval's identity, and the continuous Fourier transform.

**Exercise 1 — Basel Problem $\sum_{n=1}^\infty 1/n^2 = \pi^2/6$ via Parseval.**
Let $f(\theta) = \theta$ on $(-\pi, \pi)$ (extended $2\pi$-periodically). Compute $\hat{f}_n$ directly for all $n \in \mathbb{Z}$, and apply Parseval's identity to prove $\sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}$.

:::hint
Since $\theta$ is odd, $\hat{f}_0 = 0$. For $n \ne 0$, integrate $\theta e^{-in\theta}$ by parts, evaluate $\|f\|_2^2 = \frac{1}{2\pi}\int_{-\pi}^\pi \theta^2 d\theta$, and equate $\sum |\hat{f}_n|^2$.
:::

:::solution
**Formal Proof.**
First, $\hat{f}_0 = \frac{1}{2\pi}\int_{-\pi}^\pi \theta\,d\theta = 0$. For $n \ne 0$, integration by parts with $u = \theta$, $dv = e^{-in\theta}d\theta$ yields
$$
\hat{f}_n = \frac{1}{2\pi}\left[\theta \frac{e^{-in\theta}}{-in}\right]_{-\pi}^{\pi} + \frac{1}{2\pi i n}\int_{-\pi}^\pi e^{-in\theta}\,d\theta = \frac{\pi (-1)^n + (-\pi)(-1)^n}{-2\pi i n} + 0 = \frac{i(-1)^n}{n}.
$$
Subtracting the lower boundary $-\pi \frac{(-1)^n}{-in}$ from the upper boundary $\pi \frac{(-1)^n}{-in}$ gives $\frac{2\pi (-1)^n}{-2\pi i n} = \frac{i(-1)^n}{n}$. Thus $|\hat{f}_n|^2 = \frac{1}{n^2}$ for every $n \ne 0$.
Next, the $L^2$ norm squared is
$$
\|f\|_2^2 = \frac{1}{2\pi}\int_{-\pi}^\pi \theta^2\,d\theta = \frac{1}{2\pi} \cdot \frac{2\pi^3}{3} = \frac{\pi^2}{3}.
$$
By Parseval's identity (which holds for piecewise continuous $f \in L^2([-\pi, \pi])$),
$$
\frac{\pi^2}{3} = \sum_{n \ne 0} |\hat{f}_n|^2 = 2 \sum_{n=1}^\infty \frac{1}{n^2} \implies \sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}. \quad \square
$$
:::

**Exercise 2 — Riemann–Lebesgue Lemma on $\mathbb{R}$.**
Suppose $f \in L^1(\mathbb{R})$ (meaning $\int_{-\infty}^\infty |f(x)|\,dx < \infty$) is piecewise $C^1$ on compact intervals, or prove directly for any $f \in C_c^1(\mathbb{R})$ (and extend by density to integrable step functions / $L^1$): prove that $\lim_{|\xi|\to\infty} \hat{f}(\xi) = 0$.

:::hint
First prove the result for $C^1$ functions supported on $[-R, R]$ by integrating by parts; alternatively, for any step function $g = \sum_{j=1}^m c_j \mathbf{1}_{[a_j, b_j]}$, integrate $\int_a^b e^{-2\pi i x \xi}\,dx$ explicitly and use $|\hat{f}(\xi) - \hat{g}(\xi)| \le \|f - g\|_1$.
:::

:::solution
**Formal Proof.**
Case 1 ($f = \mathbf{1}_{[a, b]}$, an indicator of a bounded interval): for $\xi \ne 0$,
$$
|\hat{f}(\xi)| = \left|\int_a^b e^{-2\pi i x \xi}\,dx\right| = \left|\frac{e^{-2\pi i b \xi} - e^{-2\pi i a \xi}}{-2\pi i \xi}\right| \le \frac{2}{2\pi |\xi|} = \frac{1}{\pi |\xi|} \xrightarrow{|\xi|\to\infty} 0.
$$
By linearity, $\hat{s}(\xi) \to 0$ as $|\xi|\to\infty$ for every finite linear combination $s$ of interval indicators (step function).
Case 2 (Continuous $f$ supported on $[-R, R]$, or general $f \in L^1(\mathbb{R})$): given $\varepsilon > 0$, there exists a step function $s$ (by uniform continuity on $[-R, R]$ and Riemann sums, or density of step functions in $L^1$) with $\int_{-\infty}^\infty |f(x) - s(x)|\,dx < \varepsilon/2$. Pick $M > 0$ such that $|\hat{s}(\xi)| < \varepsilon/2$ for all $|\xi| > M$. Then for all $|\xi| > M$,
$$
|\hat{f}(\xi)| \le |\hat{f}(\xi) - \hat{s}(\xi)| + |\hat{s}(\xi)| \le \int_{-\infty}^\infty |f(x) - s(x)| |e^{-2\pi i x \xi}|\,dx + |\hat{s}(\xi)| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon,
$$
proving $\lim_{|\xi|\to\infty} \hat{f}(\xi) = 0$. $\square$
:::

**Exercise 3 — Scaling, Translation, and Uncertainty Principle Identity (Heisenberg–Weyl).**
Let $f \in C^1(\mathbb{R})$ decay rapidly ($|f(x)|, |f'(x)| = O((1+|x|)^{-2})$ as $|x|\to\infty$) and normalize $\|f\|_2^2 = \int_{-\infty}^\infty |f(x)|^2\,dx = 1$.
(a) Prove that $\widehat{f'}(\xi) = 2\pi i \xi \hat{f}(\xi)$.
(b) Prove directly in position space (without needing Plancherel, or using Plancherel $\int |f'(x)|^2 dx = 4\pi^2 \int \xi^2 |\hat{f}(\xi)|^2 d\xi$) that
$$
\left(\int_{-\infty}^\infty x^2 |f(x)|^2\,dx\right) \left(\int_{-\infty}^\infty \xi^2 |\hat{f}(\xi)|^2\,d\xi\right) \ge \frac{1}{16\pi^2}.
$$

:::hint
In (b), integrate $\int x \frac{d}{dx}(|f(x)|^2)\,dx = \int x(f'(x)\overline{f(x)} + f(x)\overline{f'(x)})\,dx$ by parts to get $-1$, then apply Cauchy–Schwarz and Plancherel $\|\xi \hat{f}\|_2 = \frac{1}{2\pi}\|f'\|_2$.
:::

:::solution
**Formal Proof.**
(a) Integrating by parts on $[-R, R]$,
$$
\int_{-R}^R f'(x) e^{-2\pi i x \xi}\,dx = \left[f(x) e^{-2\pi i x \xi}\right]_{-R}^R + 2\pi i \xi \int_{-R}^R f(x) e^{-2\pi i x \xi}\,dx.
$$
As $R \to \infty$, the boundary terms vanish because $|f(\pm R)| \to 0$, yielding $\widehat{f'}(\xi) = 2\pi i \xi \hat{f}(\xi)$.

(b) Compute $\int_{-R}^R x \frac{d}{dx}|f(x)|^2\,dx$ by parts ($u = x$, $dv = (|f|^2)'\,dx$):
$$
\left[x |f(x)|^2\right]_{-R}^R - \int_{-R}^R |f(x)|^2\,dx \xrightarrow{R \to \infty} 0 - 1 = -1.
$$
On the other hand, $\frac{d}{dx}|f(x)|^2 = 2\operatorname{Re}(\overline{f(x)} f'(x))$. Taking absolute values and applying Cauchy–Schwarz on $L^2(\mathbb{R})$ gives
$$
1 = \left|2 \int_{-\infty}^\infty \operatorname{Re}\left(\overline{x f(x)}\, f'(x)\right) dx\right| \le 2 \|x f\|_2 \|f'\|_2.
$$
Squaring both sides yields $\|x f\|_2^2 \|f'\|_2^2 \ge \frac{1}{4}$. Substituting Plancherel's identity $\|f'\|_2^2 = \|\widehat{f'}\|_2^2 = 4\pi^2 \|\xi \hat{f}\|_2^2$ gives
$$
\left(\int_{-\infty}^\infty x^2 |f(x)|^2\,dx\right) \left(\int_{-\infty}^\infty \xi^2 |\hat{f}(\xi)|^2\,d\xi\right) = \frac{1}{4\pi^2} \|x f\|_2^2 \|f'\|_2^2 \ge \frac{1}{16\pi^2}. \quad \square
$$
:::`,
      reflectionPrompts: [
        'Why does Exercise 3 impose a strict lower bound on position-frequency localization simultaneously for EVERY signal, not just wave mechanics?',
        'How does the convolution theorem turn an O(N^2) filter on circles/lines into O(N) pointwise multiplication in frequency space (which FFT accelerates in L88)?'
      ]
    }
  ]
);
