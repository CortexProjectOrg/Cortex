import type { PaperReference } from '../curriculum';
import { studyPack } from '../curriculumLesson';

const AXLER_LINEAR: PaperReference = {
  title: 'Linear Algebra Done Right',
  authors: 'Sheldon Axler',
  citation: 'Springer (4th ed., 2024)',
  sourceUrl: 'https://linear.axler.net/',
  relevantSections:
    'Chapters 3, 7, and 10: Linear Maps, Self-Adjoint / Normal Operators, Spectral Theorem, SVD, and Tensor Products'
};

const STRANG_LA: PaperReference = {
  title: 'Introduction to Linear Algebra',
  authors: 'Gilbert Strang',
  citation: 'Wellesley–Cambridge Press (6th ed., 2023)',
  relevantSections:
    'Chapters 2, 5, 6, and 7: Elimination, Determinants, Eigenvalues, and Singular Value Decomposition'
};

export const LINEAR_ALGEBRA_CORE_PACK = studyPack(
  {
    id: 'real-complex-linear-algebra',
    title: 'Gaussian elimination, determinants, spectra, and SVD',
    subtitle:
      'Row Reduction, Determinants, Spectral Theorem, Singular Value Decomposition, and Tensor Products',
    description:
      'Gaussian elimination and RREF, multilinear determinants, the Spectral Theorem for Hermitian/symmetric operators, SVD, and tensor products.',
    color: 'blue',
    symbol: 'SVD',
    prerequisites: ['linear-algebra', 'rings-and-field-extensions']
  },
  129,
  [
    {
      id: 'L129-gaussian-elimination-rref',
      title: 'Linear Systems, Gaussian Elimination, and Row Echelon Form',
      question:
        'Why does every matrix reduce by invertible row operations to a unique reduced row echelon form?',
      prerequisites: ['L04-vector-spaces-finite-fields', 'L05-linear-maps-matrices'],
      durationMinutes: 50,
      reference: STRANG_LA,
      formula: {
        name: 'Four Fundamental Subspaces & RREF Equivalence',
        expression: String.raw`EA = R, \qquad \ker(A) = \ker(R), \qquad \operatorname{rank}(A) = \operatorname{pivots}(R)`,
        context:
          'Left multiplication by invertible product E of elementary row matrices preserves kernel and row space'
      },
      extraFormulas: [
        {
          formulaName: 'Rouché–Capelli solvability criterion',
          expression: String.raw`Ax = b \text{ consistent} \iff \operatorname{rank}(A) = \operatorname{rank}([A \mid b])`,
          source: STRANG_LA.title,
          theoremOrEquation: 'Chapter 2–3: Pivot consistency of linear systems'
        }
      ],
      overview:
        'Solving $Ax = b$, finding a kernel basis, inverting a matrix, and computing subspace dimensions over any field ($\\mathbb{R}$, $\\mathbb{C}$, or $\\mathbb{F}_p$) all reduce to one systematic algorithm: Gaussian elimination to Reduced Row Echelon Form (RREF).',
      theory: String.raw`### Elementary row operations as invertible matrices

Given an $m \times n$ matrix $A$ over any field $F$, there are three **elementary row operations**: (1) swapping rows $i \leftrightarrow j$, (2) scaling row $i$ by $c \in F^\times$, and (3) adding $c$ times row $i$ to row $j$ ($i \ne j$). Each operation equals left-multiplying $A$ by an invertible **elementary matrix** $E \in \operatorname{GL}_m(F)$.

:::definition Row Echelon Form (REF) and Reduced Row Echelon Form (RREF)

A matrix $R \in F^{m \times n}$ is in **Row Echelon Form (REF)** if all zero rows sit at the bottom and the leading nonzero entry (**pivot**) of every nonzero row appears strictly to the right of the pivot in the row above it.

It is in **Reduced Row Echelon Form (RREF)** if in addition:
1. Every pivot equals $1$.
2. Every pivot is the sole nonzero entry in its column.

:::

Because left-multiplying by an invertible matrix $E$ applies an isomorphism $F^m \to F^m$, solving $Ax = b$ is equivalent to solving $(EA)x = Eb$, and $\ker(A) = \ker(EA)$ identically.

:::lemma Preservation of Kernel, Row Space, and Solution Sets

Let $A \in F^{m \times n}$ and let $E \in \operatorname{GL}_m(F)$ be invertible. Then:
1. $Ax = b \iff (EA)x = Eb$; in particular $\ker(EA) = \ker(A)$.
2. The row space of $EA$ equals the row space of $A$, and $\operatorname{rank}(EA) = \operatorname{rank}(A)$.
3. A column subset of $A$ is linearly independent iff the corresponding columns of $EA$ are linearly independent.

:::proof

1. If $Ax = b$, multiplying on the left by $E$ gives $E(Ax) = (EA)x = Eb$. Conversely, multiplying $(EA)x = Eb$ on the left by $E^{-1}$ recovers $Ax = b$. Setting $b = 0$ gives $\ker(EA) = \ker(A)$.
2. Each row of $EA$ is a linear combination of the rows of $A$ (with coefficients from the corresponding row of $E$), so $\operatorname{row}(EA) \subseteq \operatorname{row}(A)$. Since $A = E^{-1}(EA)$, the reverse inclusion holds too. Since $E$ is an isomorphism $F^m \to F^m$, $\operatorname{im}(EA) = E(\operatorname{im}(A))$ has the same dimension as $\operatorname{im}(A)$, giving $\operatorname{rank}(EA) = \operatorname{rank}(A)$.
3. Write $A = [a_1 \cdots a_n]$, so $EA = [Ea_1 \cdots Ea_n]$. Any linear dependence $\sum_{j \in S} c_j a_j = 0$ holds iff $E(\sum_{j \in S} c_j a_j) = \sum_{j \in S} c_j (Ea_j) = 0$ because $\ker(E) = \{0\}$. $\square$

:::

:::

### Existence and uniqueness of RREF

Not only can every matrix be reduced to RREF in finitely many steps, its RREF depends solely on the original matrix $A$—never on the order of row operations!

:::theorem Existence, Uniqueness of RREF, and Invertibility via Elimination

For every matrix $A \in F^{m \times n}$:
1. **(Existence)** A finite sequence of elementary row operations reduces $A$ to an RREF matrix $R = EA$ ($E \in \operatorname{GL}_m(F)$).
2. **(Uniqueness)** The RREF $R$ of $A$ is unique: if $R_1$ and $R_2$ are both in RREF and row-equivalent to $A$, then $R_1 = R_2$.
3. **(Invertibility Criterion)** A square matrix $A \in F^{n \times n}$ is invertible iff its RREF is $I_n$, in which case $[A \mid I_n]$ row-reduces to $[I_n \mid A^{-1}]$.

:::proof

**1. Existence.** Proceed by induction on columns $j = 1, \dots, n$ tracking current pivot row $r = 1$. At column $j$, inspect entries in rows $\ge r$: if all are $0$, advance $j$; otherwise swap a nonzero entry into row $r$, scale row $r$ by its reciprocal to make the pivot $1$, eliminate all other entries above and below in column $j$ (in rows $\ne r$), and increment $r \leftarrow r + 1$. Each step creates a new pivot column without altering previously cleared columns $< j$, terminating in RREF.

**2. Uniqueness (Induction on number of columns $n$).** Base $n = 1$: a nonzero column reduces uniquely to $(1, 0, \dots, 0)^T$, and the zero column to itself. Assume uniqueness holds for $m \times (n - 1)$ matrices. Given $A$ with $n$ columns, let $A'$ be its first $n - 1$ columns, and $R_1', R_2'$ the first $n - 1$ columns of $R_1, R_2$. Both $R_1', R_2'$ are RREFs of $A'$, so by the induction hypothesis $R_1' = R_2'$. Suppose for contradiction the $n$-th columns of $R_1$ and $R_2$ differ at some row $i$. Using $\ker(R_1) = \ker(A) = \ker(R_2)$, inspect the two possibilities for the $n$-th column:
- If column $n$ is a pivot column in $R_1$, then no vector in $\ker(R_1)$ can have $x_n \ne 0$ (since row $i$ of $R_1 x = 0$ has $x_n$ alone or free variables before pivot? No: in RREF, row $i$ has $1$ in column $n$ and $0$ in every prior pivot column, and all entries to the left in columns $< n$ are $0$ because it's the pivot row below earlier pivots! So $R_1 x = 0$ forces $x_n = 0$!). Thus $\ker(R_2) = \ker(R_1)$ forces column $n$ of $R_2$ to be a pivot column too (if not, setting free $x_n = 1$ and adjusting prior pivots yields $x \in \ker(R_2)$ with $x_n = 1 \ne 0$, contradiction!). Since $R_1' = R_2'$ have the same number of pivots $p$, the new pivot in column $n$ must sit in row $p + 1$ with $1$ there and $0$ elsewhere, forcing columns $n$ to match.
- If column $n$ is NOT a pivot column in either $R_1$ or $R_2$, set $x_n = -1$, set each pivot variable $x_{p_k}$ equal to $(R_1)_{k,n}$ (and other free variables $0$) to obtain a vector $x \in \ker(R_1) = \ker(R_2)$. Then $R_1 x = 0$ and $R_2 x = 0$ evaluate in row $k$ to $(R_1)_{k,n} - (R_1)_{k,n} = 0$ and $(R_2)_{k,n} - (R_1)_{k,n} = 0$, forcing $(R_1)_{k,n} = (R_2)_{k,n}$ for every row $k \le p$ (and rows $> p$ are zero in both)! Thus $R_1 = R_2$.

**3. Square invertibility.** For $A \in F^{n \times n}$, $A$ is invertible iff $\ker(A) = \{0\}$ (L05 Rank–Nullity) iff $\ker(R) = \{0\}$ iff $R$ has no free variables, i.e., $n$ pivots, forcing $R = I_n$. Then $EA = I_n \implies E = A^{-1}$, so $E[A \mid I_n] = [I_n \mid A^{-1}]$. $\square$

:::

:::`,
      example: String.raw`### Finding a kernel basis and inverse via RREF

Reduce $A = \begin{pmatrix} 1 & 2 & 1 \\ 2 & 4 & 3 \end{pmatrix}$ over $\mathbb{R}$:
1. $R_2 \leftarrow R_2 - 2R_1$: $\begin{pmatrix} 1 & 2 & 1 \\ 0 & 0 & 1 \end{pmatrix}$.
2. $R_1 \leftarrow R_1 - R_2$: $\begin{pmatrix} 1 & 2 & 0 \\ 0 & 0 & 1 \end{pmatrix} = R$.
Pivots are in columns $1$ and $3$ (rank $2$), and column $2$ is free. Setting $x_2 = t$ gives $x_1 + 2t = 0$ and $x_3 = 0$, so $\ker(A) = \operatorname{span}\{(-2, 1, 0)^T\}$. Notice the pivot columns $1$ and $3$ of the *original* $A$, $(1,2)^T$ and $(1,3)^T$, form a basis of $\operatorname{im}(A) = \mathbb{R}^2$.`,
      exercise: String.raw`**Exercise 1 — Proving Row Rank Equals Column Rank via RREF.**
Let $A \in F^{m \times n}$ have RREF $R = EA$ with $r$ pivots. Prove formally that $\dim\operatorname{im}(A) = r = \dim\operatorname{row}(A)$, establishing that column rank equals row rank over every field $F$.

:::hint
Show that the $r$ nonzero rows of $R$ are linearly independent (by inspecting pivot columns) and span $\operatorname{row}(R) = \operatorname{row}(A)$; simultaneously show the $r$ pivot columns of $R$ span $\operatorname{im}(R)$ and apply the Preservation Lemma to return to $A$.
:::

:::solution
**Formal Proof.**
Let $R$ have $r$ pivots in rows $1, \dots, r$ and columns $j_1 < j_2 < \cdots < j_r$.
1. **Row rank $= r$:** Rows $r+1, \dots, m$ of $R$ are zero, so $\operatorname{row}(R)$ is spanned by rows $\rho_1, \dots, \rho_r$. If $\sum_{i=1}^r c_i \rho_i = 0$, evaluating entry $j_k$ (where $\rho_k$ has pivot $1$ and all other rows $\rho_i$ have $0$) yields $c_k = 0$ for each $k = 1, \dots, r$. Thus $\rho_1, \dots, \rho_r$ form a basis of $\operatorname{row}(R)$, giving $\dim\operatorname{row}(A) = \dim\operatorname{row}(R) = r$ (Preservation Lemma).
2. **Column rank $= r$:** Every entry of $R$ below row $r$ is $0$, so all columns of $R$ lie in the $r$-dimensional subspace $W = \operatorname{span}(e_1, \dots, e_r) \subseteq F^m$. Moreover, the pivot columns $j_1, \dots, j_r$ of $R$ are literally the standard basis vectors $e_1, \dots, e_r$, so $\operatorname{im}(R) = W$ has dimension $r$. Because left multiplication by invertible $E$ is an isomorphism $F^m \to F^m$, $\dim\operatorname{im}(A) = \dim\operatorname{im}(R) = r$.
Hence $\dim\operatorname{im}(A) = \dim\operatorname{row}(A) = r$. $\square$
:::

**Exercise 2 — Elementary Matrix Inverses and Column Operations.**
Prove that each of the three elementary matrices $E \in \operatorname{GL}_m(F)$ (row swap $P_{ij}$, row scale $D_i(c)$ for $c \ne 0$, and row shear $L_{ji}(c) = I + c e_j e_i^T$ for $i \ne j$) is invertible by exhibiting its explicit inverse.

:::hint
Compute $P_{ij}^2$, $D_i(c) D_i(c^{-1})$, and $L_{ji}(c) L_{ji}(-c)$ using $(e_j e_i^T)^2 = 0$ when $i \ne j$.
:::

:::solution
**Formal Proof.**
1. *Row swap $P_{ij}$ ($i \ne j$):* Swapping rows $i$ and $j$ twice returns every standard basis vector $e_k$ to itself, so $P_{ij}^2 = I_m$; hence $P_{ij}^{-1} = P_{ij}$.
2. *Row scale $D_i(c) = I_m + (c - 1)e_i e_i^T$ ($c \ne 0$):* Since $e_i e_i^T$ is diagonal with $1$ at $(i,i)$, $D_i(c) D_i(c^{-1}) = I_m$ (scaling row $i$ by $c$ then $c^{-1}$ leaves $I_m$ unchanged). Thus $D_i(c)^{-1} = D_i(c^{-1})$.
3. *Row shear $L_{ji}(c) = I_m + c e_j e_i^T$ ($i \ne j$):* Notice $(e_j e_i^T)(e_j e_i^T) = e_j (e_i^T e_j) e_i^T = 0$ because $i \ne j \implies e_i^T e_j = 0$. Therefore
$$
L_{ji}(c) L_{ji}(-c) = (I_m + c e_j e_i^T)(I_m - c e_j e_i^T) = I_m + c e_j e_i^T - c e_j e_i^T - c^2(e_j e_i^T)^2 = I_m.
$$
Thus $L_{ji}(c)^{-1} = L_{ji}(-c)$. $\square$
:::

**Exercise 3 — Complete Solution Structure of $Ax = b$.**
Let $A \in F^{m \times n}$ and $b \in F^m$. Suppose $x_0 \in F^n$ satisfies $Ax_0 = b$. Prove formally that the full solution set $\{x \in F^n : Ax = b\}$ equals the affine coset $x_0 + \ker(A) = \{x_0 + z : z \in \ker(A)\}$.

:::hint
Show double inclusion using linearity $A(x - x_0) = Ax - Ax_0$.
:::

:::solution
**Formal Proof.**
- ($\supseteq$) Take any $x = x_0 + z$ with $z \in \ker(A)$ ($Az = 0$). By linearity of matrix multiplication,
$$
Ax = A(x_0 + z) = Ax_0 + Az = b + 0 = b.
$$
- ($\subseteq$) Conversely, let $x \in F^n$ be any solution to $Ax = b$. Set $z = x - x_0$. By linearity,
$$
Az = A(x - x_0) = Ax - Ax_0 = b - b = 0,
$$
so $z \in \ker(A)$ and $x = x_0 + z \in x_0 + \ker(A)$.
Hence $\{x \in F^n : Ax = b\} = x_0 + \ker(A)$. $\square$
:::`,
      reflectionPrompts: [
        'Why does Gaussian elimination work identically over GF(2), F_p, R, and C without changing the algorithm?',
        'Why do pivot columns of R point back to a basis in the original matrix A, rather than taking the columns of R directly as a basis of im(A)?'
      ]
    },
    {
      id: 'L130-determinants-multilinear-forms',
      title: 'Determinants, Multilinear Alternating Forms, and Cofactors',
      question:
        'What characterizes the determinant uniquely, and why does det(AB) = det(A)det(B) follow automatically?',
      prerequisites: ['L129-gaussian-elimination-rref', 'L128-symmetric-groups-actions'],
      durationMinutes: 60,
      reference: STRANG_LA,
      formula: {
        name: 'Leibniz determinant formula and multiplicativity',
        expression: String.raw`\det(A) = \sum_{\sigma \in S_n} \operatorname{sgn}(\sigma) \prod_{i=1}^n A_{i,\sigma(i)}, \qquad \det(AB) = \det(A)\det(B)`,
        context:
          'Unique normalized alternating n-linear form on columns (or rows) over any commutative ring/field F'
      },
      extraFormulas: [
        {
          formulaName: 'Laplace cofactor expansion & adjugate identity',
          expression: String.raw`A \operatorname{adj}(A) = \det(A) I_n`,
          source: STRANG_LA.title,
          theoremOrEquation: 'Chapter 5: Cofactors and matrix inversion'
        }
      ],
      overview:
        'Instead of treating $\\det(A)$ as an unexplained computational trick, defining it as the unique normalized alternating multilinear function of the matrix columns yields row-operation behavior, multiplicativity $\\det(AB) = \\det(A)\\det(B)$, transpose invariance, and invertible criteria from one principle.',
      theory: String.raw`### Multilinear alternating functions and the Leibniz formula

View an $n \times n$ matrix $A = [a_1 \mid \cdots \mid a_n]$ over a field $F$ as an ordered tuple of $n$ column vectors $a_1, \dots, a_n \in F^n$.

:::definition Multilinear Alternating Form and Determinant

A function $D : (F^n)^n \to F$ is:
1. **Multilinear** if it is linear in each column separately when the other $n - 1$ columns are held fixed.
2. **Alternating** if $D(a_1, \dots, a_n) = 0$ whenever two columns coincide ($a_i = a_j$ for some $i \ne j$).
3. **Normalized** if $D(e_1, \dots, e_n) = 1$ (on the identity matrix $I_n$).

The **determinant** of $A \in F^{n \times n}$ is defined explicitly by the **Leibniz formula**

$$
\det(A) = \sum_{\sigma \in S_n} \operatorname{sgn}(\sigma) \prod_{i=1}^n A_{i,\sigma(i)}.
$$

:::

Alternating multilinear functions negate whenever two columns are swapped—and stay completely invariant under adding a multiple of one column to another!

:::lemma Column-Operation Rules for Alternating Multilinear Forms

Let $D : (F^n)^n \to F$ be multilinear and alternating. Then:
1. Swapping any two distinct columns negates $D$: $D(\dots, u, \dots, v, \dots) = -D(\dots, v, \dots, u, \dots)$.
2. Adding $c$ times one column to another leaves $D$ unchanged: $D(\dots, a_j + c a_i, \dots) = D(\dots, a_j, \dots)$ ($i \ne j$).
3. For any permutation $\tau \in S_n$, $D(a_{\tau(1)}, \dots, a_{\tau(n)}) = \operatorname{sgn}(\tau) D(a_1, \dots, a_n)$.

:::proof

1. Applying alternating to the two arguments $u + v$ and $u + v$ (holding the remaining $n - 2$ columns fixed) and expanding by multilinearity in those two slots yields
$$
0 = D(\dots, u+v, \dots, u+v, \dots) = D(\dots, u, \dots, u, \dots) + D(\dots, u, \dots, v, \dots) + D(\dots, v, \dots, u, \dots) + D(\dots, v, \dots, v, \dots).
$$
Since the first and fourth terms vanish by the alternating property, $D(\dots, u, \dots, v, \dots) = -D(\dots, v, \dots, u, \dots)$.
2. Expanding by linearity in the $j$-th column gives $D(\dots, a_j + c a_i, \dots) = D(\dots, a_j, \dots) + c D(\dots, a_i, \dots)$ where the second term has $a_i$ in both positions $i$ and $j$, so it is $0$.
3. Factor $\tau$ into $m$ transpositions (L128); each transposition swaps two columns and multiplies $D$ by $-1$, giving $(-1)^m = \operatorname{sgn}(\tau)$. $\square$

:::

:::

### Uniqueness, multiplicativity, and Laplace cofactor expansion

Expanding $D(a_1, \dots, a_n)$ in the standard basis $a_j = \sum_{i=1}^n A_{ij} e_i$ forces any normalized alternating multilinear $D$ to coincide identically with the Leibniz formula—making multiplicativity $\det(AB) = \det(A)\det(B)$ a two-line corollary!

:::theorem Determinant Uniqueness, Multiplicativity, and Transpose Invariance

1. **(Existence & Uniqueness)** The Leibniz formula $\det$ is the *unique* normalized multilinear alternating function on $(F^n)^n$.
2. **(Multiplicativity & Invertibility)** For all $A, B \in F^{n \times n}$, $\det(AB) = \det(A)\det(B)$, and $A$ is invertible iff $\det(A) \ne 0$ (in which case $\det(A^{-1}) = \det(A)^{-1}$).
3. **(Transpose Invariance)** $\det(A^T) = \det(A)$ for all $A \in F^{n \times n}$, so row operations scale $\det$ by the exact same rules as column operations.

:::proof

**1. Uniqueness and Leibniz verification.** Let $D$ be any multilinear alternating form. Expanding every column $a_j = \sum_{i_j=1}^n A_{i_j, j} e_{i_j}$ by multilinearity gives
$$
D(a_1, \dots, a_n) = \sum_{i_1, \dots, i_n = 1}^n \left(\prod_{j=1}^n A_{i_j, j}\right) D(e_{i_1}, \dots, e_{i_n}).
$$
Whenever two indices $i_j = i_k$ coincide ($j \ne k$), the alternating property kills $D(e_{i_1}, \dots, e_{i_n}) = 0$. The remaining tuples $(i_1, \dots, i_n)$ are permutations $\pi \in S_n$ via $i_j = \pi(j)$. By part 3 of the Lemma, $D(e_{\pi(1)}, \dots, e_{\pi(n)}) = \operatorname{sgn}(\pi) D(e_1, \dots, e_n)$. Setting $D(I_n) = 1$ forces $D(A) = \sum_{\pi \in S_n} \operatorname{sgn}(\pi) \prod_{j=1}^n A_{\pi(j), j}$. Conversely, substituting $A_{i, \sigma(i)}$ versus $A_{\pi(j), j}$ ($\sigma = \pi^{-1}$, $\operatorname{sgn}(\sigma) = \operatorname{sgn}(\pi)$) verifies directly that the Leibniz formula is multilinear (each factor $A_{i, \sigma(i)}$ picks one entry per column) and alternating across arbitrary fields: if columns $u, v$ are identical, swapping $u$ and $v$ pairs each $\sigma$ with $\sigma' = \sigma(u \; v)$ where $\operatorname{sgn}(\sigma') = -\operatorname{sgn}(\sigma)$ and $\prod_i A_{i,\sigma(i)} = \prod_i A_{i,\sigma'(i)}$, so every paired summand cancels ($+P - P = 0$) even over characteristic-$2$ fields such as $\mathbb{F}_2$ (noting $D(I_n) = 1$ holds uniformly across fields).

**2. Multiplicativity & invertibility.** Fix $A \in F^{n \times n}$ and define $D_A(B) = \det(AB)$. Because the $j$-th column of $AB$ is $A b_j$ (linear in $b_j$), $D_A$ is multilinear and alternating in the columns of $B$! By Uniqueness, any multilinear alternating form $D_A$ must be a scalar multiple of $\det$, namely $D_A(B) = D_A(I_n) \det(B) = \det(A) \det(B)$. If $A$ is invertible, $1 = \det(I_n) = \det(A A^{-1}) = \det(A)\det(A^{-1}) \implies \det(A) \ne 0$. Conversely, if $A$ is not invertible, its columns are linearly dependent (some column is a combination of the others), and subtracting that combination via Part 2 of the Lemma yields a zero column, forcing $\det(A) = 0$.

**3. Transpose invariance.** Reindexing the Leibniz sum by $\tau = \sigma^{-1}$ (which ranges bijectively over $S_n$ with $\operatorname{sgn}(\tau) = \operatorname{sgn}(\sigma)$ and $\prod_{i=1}^n A_{i, \sigma(i)} = \prod_{k=1}^n A_{\tau(k), k} = \prod_{k=1}^n (A^T)_{k, \tau(k)}$) gives $\det(A) = \det(A^T)$. $\square$

:::

:::`,
      example: String.raw`### Determinant via elimination and cofactor expansion

For $A = \begin{pmatrix} 2 & 1 & 3 \\ 4 & 2 & 7 \\ 1 & 0 & 2 \end{pmatrix}$, swap $R_1 \leftrightarrow R_3$ (multiplies $\det$ by $-1$):
$$
\det(A) = -\det \begin{pmatrix} 1 & 0 & 2 \\ 4 & 2 & 7 \\ 2 & 1 & 3 \end{pmatrix}.
$$
Subtract $4R_1$ from $R_2$ and $2R_1$ from $R_3$ (preserves $\det$):
$$
\det(A) = -\det \begin{pmatrix} 1 & 0 & 2 \\ 0 & 2 & -1 \\ 0 & 1 & -1 \end{pmatrix} = -\bigl(1 \cdot (2(-1) - (-1)(1))\bigr) = -(-1) = 1.
$$
Thus $A$ is invertible over $\mathbb{Z}$ and $\mathbb{R}$ with $\det(A^{-1}) = 1$.`,
      exercise: String.raw`**Exercise 1 — Determinant of Block Triangular Matrices.**
Let $M = \begin{pmatrix} A & C \\ 0 & B \end{pmatrix} \in F^{(p+q)\times(p+q)}$ where $A \in F^{p \times p}$ and $B \in F^{q \times q}$. Prove from the Leibniz formula (or alternating multilinear uniqueness) that $\det(M) = \det(A)\det(B)$.

:::hint
Inspect any permutation $\sigma \in S_{p+q}$ in the Leibniz sum for $M$: if $\sigma(i) \le p$ for some $i > p$, what happens to the factor $M_{i, \sigma(i)}$?
:::

:::solution
**Formal Proof.**
Using the Leibniz formula $\det(M) = \sum_{\sigma \in S_{p+q}} \operatorname{sgn}(\sigma) \prod_{i=1}^{p+q} M_{i, \sigma(i)}$, observe that whenever $i > p$ and $\sigma(i) \le p$, the entry $M_{i, \sigma(i)}$ sits in the bottom-left zero block, so the entire product vanishes. Thus a permutation $\sigma$ can contribute a nonzero term only if $\sigma(\{p+1, \dots, p+q\}) \subseteq \{p+1, \dots, p+q\}$. Because $\sigma$ is a bijection on $\{1, \dots, p+q\}$, this forces $\sigma$ to restrict to a bijection $\alpha \in S_p$ on $\{1, \dots, p\}$ and a bijection $\beta \in S_q$ on $\{p+1, \dots, p+q\}$ (shifted by $p$).

Since $\alpha$ and $\beta$ act on disjoint sets, $\operatorname{sgn}(\sigma) = \operatorname{sgn}(\alpha)\operatorname{sgn}(\beta)$, and $\prod_{i=1}^{p+q} M_{i, \sigma(i)} = \left(\prod_{i=1}^p A_{i, \alpha(i)}\right)\left(\prod_{j=1}^q B_{j, \beta(j)}\right)$. Summing over all pairs $(\alpha, \beta) \in S_p \times S_q$ factors as
$$
\det(M) = \left(\sum_{\alpha \in S_p} \operatorname{sgn}(\alpha) \prod_{i=1}^p A_{i, \alpha(i)}\right)\left(\sum_{\beta \in S_q} \operatorname{sgn}(\beta) \prod_{j=1}^q B_{j, \beta(j)}\right) = \det(A)\det(B). \quad \square
$$
:::

**Exercise 2 — Vandermonde Determinant by Multilinear Reduction.**
Prove by induction on $n \ge 2$ that for scalars $x_1, \dots, x_n \in F$, the Vandermonde matrix $V(x_1, \dots, x_n)$ with $(i, j)$ entry $x_j^{i-1}$ ($1 \le i, j \le n$) has determinant
$$
\det V(x_1, \dots, x_n) = \prod_{1 \le i < j \le n} (x_j - x_i).
$$

:::hint
Subtract $x_1$ times row $n-1$ from row $n$, then row $n-2$ from row $n-1$, ..., down to row $1$ from row $2$, leaving $(1, 0, \dots, 0)^T$ in column $1$ and factoring $(x_j - x_1)$ out of column $j$ ($j \ge 2$)!
:::

:::solution
**Formal Proof.**
Proceed by induction on $n \ge 2$. Base $n = 2$: $\det \begin{pmatrix} 1 & 1 \\ x_1 & x_2 \end{pmatrix} = x_2 - x_1$.

Assume the formula for $n - 1$. In $V(x_1, \dots, x_n)$, replace row $i$ by $R_i - x_1 R_{i-1}$ successively from $i = n$ down to $i = 2$. None of these row operations alters $\det V$. The $(i, j)$ entry for $i \ge 2$ becomes $x_j^{i-1} - x_1 x_j^{i-2} = x_j^{i-2}(x_j - x_1)$. In particular, column $1$ becomes $(1, 0, \dots, 0)^T$.

Expanding along column $1$ (or using the block-triangular formula from Exercise 1) leaves an $(n-1) \times (n-1)$ determinant whose $(j-1)$-th column ($2 \le j \le n$) is $(x_j - x_1)(1, x_j, \dots, x_j^{n-2})^T$. By multilinearity in each of these $n - 1$ columns, factor out $\prod_{j=2}^n (x_j - x_1)$ to obtain
$$
\det V(x_1, \dots, x_n) = \left(\prod_{j=2}^n (x_j - x_1)\right) \det V(x_2, \dots, x_n) = \prod_{1 \le i < j \le n} (x_j - x_i). \quad \square
$$
:::

**Exercise 3 — Laplace Cofactor Expansion and Cramer's Adjugate Identity.**
Let $C_{ij} = (-1)^{i+j} \det(A^{(i,j)})$ be the $(i, j)$ cofactor of $A \in F^{n \times n}$ (where $A^{(i,j)}$ deletes row $i$ and column $j$), and let $\operatorname{adj}(A)$ have $(i, j)$ entry $C_{ji}$. Using linearity in row $i$ and the alternating property when two rows repeat, prove both $\sum_{j=1}^n A_{ij} C_{ij} = \det(A)$ and $\sum_{j=1}^n A_{kj} C_{ij} = 0$ for $k \ne i$, deducing $A \operatorname{adj}(A) = \det(A) I_n$.

:::hint
First prove the expansion for row $i$ by expanding row $i$ as $\sum_{j=1}^n A_{ij} e_j^T$ and checking that replacing row $i$ by $e_j^T$ gives $C_{ij}$. Then replace row $i$ of $A$ by a copy of row $k$ ($k \ne i$)!
:::

:::solution
**Formal Proof.**
Let $D_i(v)$ denote the determinant of $A$ with its $i$-th row replaced by $v^T$. For a standard basis row $e_j^T$, move row $i$ to row $1$ ($i - 1$ adjacent swaps, sign $(-1)^{i-1}$) and column $j$ to column $1$ ($j - 1$ adjacent swaps, sign $(-1)^{j-1}$). The resulting matrix has $1$ at $(1, 1)$, zeros down column $1$, and $A^{(i,j)}$ in the bottom-right $(n-1) \times (n-1)$ block; by Exercise 1, its determinant is $\det(A^{(i,j)})$, so $D_i(e_j) = (-1)^{i+j} \det(A^{(i,j)}) = C_{ij}$.

By row-linearity of $\det$ (transpose invariance + multilinearity), substituting row $i$ of $A$ ($v = \sum_{j=1}^n A_{ij} e_j$) yields
$$
\det(A) = D_i\left(\sum_{j=1}^n A_{ij} e_j\right) = \sum_{j=1}^n A_{ij} C_{ij}.
$$
Now take $k \ne i$ and replace row $i$ of $A$ with row $k$ of $A$. The modified matrix has two identical rows ($i$ and $k$), so its determinant is $0$ (alternating property). Expanding along row $i$ of the modified matrix (which has the exact same cofactors $C_{ij}$!) gives
$$
0 = \sum_{j=1}^n A_{kj} C_{ij} = \sum_{j=1}^n A_{kj} (\operatorname{adj}(A))_{ji} = \bigl(A \operatorname{adj}(A)\bigr)_{ki}.
$$
Combining $k = i$ and $k \ne i$ yields $(A \operatorname{adj}(A))_{ki} = \delta_{ki} \det(A)$, i.e., $A \operatorname{adj}(A) = \det(A) I_n$. $\square$
:::`,
      reflectionPrompts: [
        'Why does defining det(A) via multilinearity and alternation prove det(AB) = det(A)det(B) more cleanly than expanding Leibniz sums directly?',
        'Why does det(A) = 0 detect linear dependence of columns over every field, even F_2?'
      ]
    },
    {
      id: 'L131-spectral-theorem-hermitian',
      title: 'The Spectral Theorem for Symmetric and Hermitian Operators',
      question:
        'Why does every Hermitian or real symmetric operator possess a complete orthonormal eigenbasis with real eigenvalues?',
      prerequisites: [
        'L08-eigenvalues-without-diagonalization',
        'L09-complex-inner-products-hilbert',
        'L130-determinants-multilinear-forms'
      ],
      durationMinutes: 60,
      reference: AXLER_LINEAR,
      formula: {
        name: 'Spectral decomposition of a Hermitian / normal operator',
        expression: String.raw`A = A^\dagger \implies A = \sum_{j=1}^n \lambda_j |u_j\rangle\langle u_j| = U \Lambda U^\dagger \quad (\lambda_j \in \mathbb{R},\; U^\dagger U = I)`,
        context:
          'Finite-dimensional complex inner-product space (and orthogonal diagonalization Q Lambda Q^T for real symmetric A)'
      },
      extraFormulas: [
        {
          formulaName: 'Rayleigh–Ritz variational characterization',
          expression: String.raw`\lambda_{\min}(A) = \min_{\|v\|=1} \langle v, Av \rangle, \qquad \lambda_{\max}(A) = \max_{\|v\|=1} \langle v, Av \rangle`,
          source: AXLER_LINEAR.title,
          theoremOrEquation: 'Chapter 7: Rayleigh quotient bounds for self-adjoint operators'
        }
      ],
      softLinks: [
        {
          targetId: 'L20-pauli-sums-observables-hamiltonians',
          relationship:
            'Physical observables: real measurement outcomes and orthogonal projections follow from the Spectral Theorem.'
        },
        {
          targetId: 'L93-hamiltonian-time-evolution',
          relationship:
            'Unitary dynamics: spectral decomposition exponentiates Hermitian generators directly.'
        }
      ],
      overview:
        'General matrices can fail to be diagonalizable or have non-orthogonal eigenvectors. Adding the self-adjoint symmetry $A = A^\\dagger$ (or $A = A^T$ over $\\mathbb{R}$) forces all eigenvalues to be real, forces distinct eigenspaces to be orthogonal, and guarantees a full orthonormal eigenbasis.',
      theory: String.raw`### Adjoints, self-adjointness, and normal operators

Let $V$ be a finite-dimensional inner product space over $\mathbb{C}$ (or $\mathbb{R}$), with inner product $\langle u, v \rangle$ linear in the second argument (L09). For any linear operator $T : V \to V$, its **adjoint** $T^\dagger : V \to V$ is the unique operator satisfying $\langle u, Tv \rangle = \langle T^\dagger u, v \rangle$ for all $u, v \in V$ (represented in an orthonormal basis by the conjugate transpose $A^\dagger = \overline{A}^T$, or transpose $A^T$ over $\mathbb{R}$).

:::definition Self-Adjoint (Hermitian), Symmetric, Unitary, and Normal Operators

An operator $T : V \to V$ on a finite-dimensional inner product space $V$ is:
1. **Self-adjoint** (or **Hermitian** over $\mathbb{C}$, **symmetric** over $\mathbb{R}$) if $T^\dagger = T$, i.e., $\langle u, Tv \rangle = \langle Tu, v \rangle$ for all $u, v \in V$.
2. **Normal** if $T$ commutes with its adjoint: $T^\dagger T = T T^\dagger$.
3. **Unitary** (over $\mathbb{C}$) or **orthogonal** (over $\mathbb{R}$) if $T^\dagger T = T T^\dagger = I$.

:::

Notice that every self-adjoint and every unitary operator is normal! Crucially, self-adjointness immediately locks down eigenvalues and orthogonality.

:::lemma Real Eigenvalues, Eigenspace Orthogonality, and Invariant Complements

Let $T : V \to V$ be self-adjoint ($T^\dagger = T$):
1. Every eigenvalue $\lambda$ of $T$ is real ($\lambda \in \mathbb{R}$), and $\langle v, Tv \rangle \in \mathbb{R}$ for all $v \in V$.
2. Eigenvectors corresponding to distinct eigenvalues are orthogonal: if $Tu = \lambda u$, $Tv = \mu v$, and $\lambda \ne \mu$, then $\langle u, v \rangle = 0$.
3. If a subspace $W \subseteq V$ is $T$-invariant ($T(W) \subseteq W$), then its orthogonal complement $W^\perp = \{x \in V : \forall w \in W, \langle w, x \rangle = 0\}$ is also $T$-invariant.

:::proof

1. Let $Tv = \lambda v$ with $v \ne 0$. Using linearity in the second argument and conjugate-linearity in the first:
$$
\lambda \langle v, v \rangle = \langle v, \lambda v \rangle = \langle v, Tv \rangle = \langle T^\dagger v, v \rangle = \langle Tv, v \rangle = \langle \lambda v, v \rangle = \overline{\lambda} \langle v, v \rangle.
$$
Since $v \ne 0$, $\langle v, v \rangle > 0$, so dividing yields $\lambda = \overline{\lambda} \in \mathbb{R}$. Similarly for any $v$, $\overline{\langle v, Tv \rangle} = \langle Tv, v \rangle = \langle v, T^\dagger v \rangle = \langle v, Tv \rangle \in \mathbb{R}$.
2. Using Part 1 ($\lambda, \mu \in \mathbb{R}$), compute $\langle u, Tv \rangle$ two ways:
$$
\mu \langle u, v \rangle = \langle u, \mu v \rangle = \langle u, Tv \rangle = \langle Tu, v \rangle = \langle \lambda u, v \rangle = \overline{\lambda}\langle u, v \rangle = \lambda \langle u, v \rangle.
$$
Thus $(\mu - \lambda)\langle u, v \rangle = 0$; since $\mu \ne \lambda$, $\langle u, v \rangle = 0$.
3. Take any $x \in W^\perp$ and any $w \in W$. Because $T(W) \subseteq W$, we have $Tw \in W$, so $\langle Tw, x \rangle = 0$. Using self-adjointness gives $\langle w, Tx \rangle = \langle T^\dagger w, x \rangle = \langle Tw, x \rangle = 0$. Since $w \in W$ was arbitrary, $Tx \in W^\perp$. $\square$

:::

:::

### The Spectral Theorem (Real and Complex)

Combining invariant orthogonal complements with the existence of an eigenvalue (guaranteed over $\mathbb{C}$ by the Fundamental Theorem of Algebra applied to $\det(\lambda I - T) = 0$, and over $\mathbb{R}$ because $A$ viewed as a complex Hermitian matrix has a real eigenvalue $\lambda \in \mathbb{R}$, yielding a real solution to $(\lambda I - A)x = 0$!) proves the Spectral Theorem cleanly by induction on $\dim V$.

:::theorem Spectral Theorem for Self-Adjoint and Normal Operators

1. **(Self-Adjoint Spectral Theorem)** Let $T : V \to V$ be self-adjoint on an $n$-dimensional real or complex inner product space $V$. Then $V$ has an orthonormal basis $\{u_1, \dots, u_n\}$ of eigenvectors of $T$ with real eigenvalues $\lambda_1, \dots, \lambda_n \in \mathbb{R}$. In matrix form, $A = U \Lambda U^\dagger$ with $U$ unitary ($Q \Lambda Q^T$ with $Q$ orthogonal when $A$ is real symmetric) and $\Lambda = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$.
2. **(Complex Normal Spectral Theorem)** On a finite-dimensional complex inner product space, $T$ is normal ($T^\dagger T = T T^\dagger$) if and only if $T$ has an orthonormal eigenbasis.

:::proof

**1. Existence of an eigenbasis for self-adjoint $T$ (Induction on $n = \dim V$).**
Base $n = 1$: any unit vector $u_1$ spans $V$, so $Tu_1 = \lambda_1 u_1$ with $\lambda_1 \in \mathbb{R}$ by the Lemma.
Inductive step ($n \ge 2$): Consider the characteristic polynomial $p(\lambda) = \det(\lambda I - A)$ of degree $n \ge 1$ in an orthonormal basis. Over $\mathbb{C}$, $p(\lambda)$ has at least one root $\lambda_1 \in \mathbb{C}$ (Fundamental Theorem of Algebra); by Part 1 of the Lemma, $\lambda_1 \in \mathbb{R}$! (If $V$ is a real space with symmetric matrix $A = A^T$, viewing $A$ on $\mathbb{C}^n$ gives a real eigenvalue $\lambda_1 \in \mathbb{R}$; since $\det(\lambda_1 I - A) = 0$ over $\mathbb{R}$, the real linear system $(\lambda_1 I - A)x = 0$ has a nonzero real vector $x \in \mathbb{R}^n$ by RREF!) Normalize $u_1 = x / \|x\|$ so $Tu_1 = \lambda_1 u_1$ and $\|u_1\| = 1$.

Let $W = \operatorname{span}(u_1)$, which is $T$-invariant. By Part 3 of the Lemma, $W^\perp$ is $T$-invariant and has dimension $n - 1$ (since $V = W \oplus W^\perp$). Restricting $T$ to $W^\perp$ gives a self-adjoint operator $T|_{W^\perp} : W^\perp \to W^\perp$. By the induction hypothesis, $W^\perp$ admits an orthonormal eigenbasis $\{u_2, \dots, u_n\}$ of $T$. Then $\{u_1, u_2, \dots, u_n\}$ is an orthonormal eigenbasis of $V$.

**2. Complex normal operators.** ($\Leftarrow$) If $T = U \Lambda U^\dagger$ with $U$ unitary and $\Lambda$ diagonal, then $T^\dagger = U \overline{\Lambda} U^\dagger$, so $T^\dagger T = U |\Lambda|^2 U^\dagger = T T^\dagger$. ($\Rightarrow$) Conversely, if $T$ is normal on $\mathbb{C}^n$, note $\|Tx\|^2 = \langle Tx, Tx \rangle = \langle x, T^\dagger Tx \rangle = \langle x, T T^\dagger x \rangle = \|T^\dagger x\|^2$ for all $x$. Applying this to $T - \lambda I$ (still normal) shows $Tx = \lambda x \iff T^\dagger x = \overline{\lambda} x$! Picking a unit eigenvector $u_1$ of $T$ with $T u_1 = \lambda_1 u_1$ gives $T^\dagger u_1 = \overline{\lambda_1} u_1$, which forces $W^\perp = (\operatorname{span}(u_1))^\perp$ to be $T$-invariant ($\langle u_1, Tx \rangle = \langle T^\dagger u_1, x \rangle = \lambda_1 \langle u_1, x \rangle = 0$), and induction on $\dim V$ finishes the proof. $\square$

:::

:::`,
      example: String.raw`### Orthonormal diagonalization of a real symmetric $2 \times 2$ matrix

Take $A = \begin{pmatrix} 3 & 1 \\ 1 & 3 \end{pmatrix} = A^T$.
1. Characteristic polynomial: $\det(\lambda I - A) = (\lambda - 3)^2 - 1 = (\lambda - 4)(\lambda - 2)$, giving eigenvalues $\lambda_1 = 4$, $\lambda_2 = 2$.
2. Unit eigenvectors: $u_1 = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ 1 \end{pmatrix}$ and $u_2 = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ -1 \end{pmatrix}$. Notice $\langle u_1, u_2 \rangle = 0$ automatically!
3. Orthogonal decomposition: $Q = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ satisfies $Q^T Q = I$ and $A = 4 u_1 u_1^T + 2 u_2 u_2^T = Q \operatorname{diag}(4, 2) Q^T$.`,
      exercise: String.raw`**Exercise 1 — Proving Real Symmetric Matrices Have Real Eigenvalues via Complex Embedding.**
Let $A \in \mathbb{R}^{n \times n}$ satisfy $A^T = A$. Show step-by-step why:
1. Even if $A$ is viewed over $\mathbb{C}$, any complex eigenvalue $\lambda \in \mathbb{C}$ of $A$ must lie in $\mathbb{R}$.
2. If $v = x + iy \in \mathbb{C}^n \setminus \{0\}$ ($x, y \in \mathbb{R}^n$) satisfies $Av = \lambda v$ with $\lambda \in \mathbb{R}$, at least one of $x$ or $y$ is a nonzero real eigenvector of $A$.

:::hint
In (1), use $A^\dagger = \overline{A}^T = A^T = A$. In (2), separate real and imaginary parts of $A(x + iy) = \lambda(x + iy)$!
:::

:::solution
**Formal Proof.**
1. Since $A$ has real entries and $A^T = A$, its complex conjugate transpose is $A^\dagger = \overline{A}^T = A^T = A$. Thus $A$ is Hermitian on $\mathbb{C}^n$. By Part 1 of the Lemma, any eigenvalue $\lambda \in \mathbb{C}$ satisfying $Av = \lambda v$ ($v \ne 0$) must satisfy $\lambda = \overline{\lambda}$, so $\lambda \in \mathbb{R}$.
2. Write $v = x + iy$ with $x, y \in \mathbb{R}^n$. Because $A$ and $\lambda$ are both real, separating real and imaginary parts of $A(x + iy) = \lambda(x + iy)$ gives
$$
Ax + i(Ay) = \lambda x + i(\lambda y) \implies Ax = \lambda x \quad \text{and} \quad Ay = \lambda y.
$$
Since $v \ne 0$, we cannot have both $x = 0$ and $y = 0$; whichever of $x, y$ is nonzero is a real eigenvector of $A$ in $\mathbb{R}^n$ with eigenvalue $\lambda$. $\square$
:::

**Exercise 2 — Positive Semidefiniteness via Eigenvalues and Cholesky/Gram Factorization.**
For a Hermitian matrix $A = A^\dagger \in \mathbb{C}^{n \times n}$, prove formally that the following three conditions are equivalent:
(i) $\langle x, Ax \rangle \ge 0$ for all $x \in \mathbb{C}^n$;
(ii) Every eigenvalue $\lambda_j$ of $A$ satisfies $\lambda_j \ge 0$;
(iii) There exists a matrix $B \in \mathbb{C}^{n \times n}$ such that $A = B^\dagger B$ (and in fact $B = B^\dagger$ exists, the positive semidefinite square root $\sqrt{A}$).

:::hint
Expand $\langle x, Ax \rangle$ in the orthonormal eigenbasis $\{u_1, \dots, u_n\}$ from the Spectral Theorem: $\langle x, Ax \rangle = \sum_{j=1}^n \lambda_j |\langle u_j, x \rangle|^2$!
:::

:::solution
**Formal Proof.**
By the Spectral Theorem, write $A = U \Lambda U^\dagger$ with $U = [u_1 \cdots u_n]$ unitary and $\Lambda = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ ($\lambda_j \in \mathbb{R}$). For any $x \in \mathbb{C}^n$, set $c = U^\dagger x$ (so $c_j = \langle u_j, x \rangle$); then
$$
\langle x, Ax \rangle = \langle x, U \Lambda U^\dagger x \rangle = \langle U^\dagger x, \Lambda U^\dagger x \rangle = \sum_{j=1}^n \lambda_j |c_j|^2.
$$
- *(i) $\Rightarrow$ (ii):* Setting $x = u_k$ yields $0 \le \langle u_k, A u_k \rangle = \lambda_k \|u_k\|^2 = \lambda_k$.
- *(ii) $\Rightarrow$ (iii):* When every $\lambda_j \ge 0$, define $\sqrt{\Lambda} = \operatorname{diag}(\sqrt{\lambda_1}, \dots, \sqrt{\lambda_n})$ with real nonnegative diagonal entries, and set $B = U \sqrt{\Lambda} U^\dagger$. Then $B^\dagger = B$ and $B^\dagger B = U \sqrt{\Lambda} U^\dagger U \sqrt{\Lambda} U^\dagger = U \Lambda U^\dagger = A$.
- *(iii) $\Rightarrow$ (i):* If $A = B^\dagger B$, then $\langle x, Ax \rangle = \langle x, B^\dagger B x \rangle = \langle Bx, Bx \rangle = \|Bx\|^2 \ge 0$ for all $x \in \mathbb{C}^n$. $\square$
:::

**Exercise 3 — Proving the Rayleigh–Ritz Minimax Bounds.**
Let $A = A^\dagger \in \mathbb{C}^{n \times n}$ have ordered eigenvalues $\lambda_1 \le \lambda_2 \le \cdots \le \lambda_n$. Using the spectral expansion $\langle x, Ax \rangle = \sum_{j=1}^n \lambda_j |c_j|^2$ for unit vectors $\|x\| = 1$, prove formally that $\lambda_1 \le \langle x, Ax \rangle \le \lambda_n$ for all unit $x$, with equality at $u_1$ and $u_n$ respectively.

:::hint
Because $U$ is unitary, $\|x\|^2 = \|c\|^2 = \sum_{j=1}^n |c_j|^2 = 1$, so $\langle x, Ax \rangle$ is a convex combination of $\lambda_1, \dots, \lambda_n$.
:::

:::solution
**Formal Proof.**
Let $\{u_1, \dots, u_n\}$ be an orthonormal eigenbasis with $A u_j = \lambda_j u_j$ ($\lambda_1 \le \cdots \le \lambda_n$). For any unit vector $x \in \mathbb{C}^n$ ($\|x\|^2 = 1$), Parseval's identity (L09) gives $\sum_{j=1}^n |c_j|^2 = \|x\|^2 = 1$ where $c_j = \langle u_j, x \rangle$. Since every $|c_j|^2 \ge 0$ and $\lambda_1 \le \lambda_j \le \lambda_n$,
$$
\lambda_1 = \lambda_1 \sum_{j=1}^n |c_j|^2 \le \sum_{j=1}^n \lambda_j |c_j|^2 = \langle x, Ax \rangle \le \lambda_n \sum_{j=1}^n |c_j|^2 = \lambda_n.
$$
Evaluating at the unit vectors $x = u_1$ and $x = u_n$ achieves $\langle u_1, A u_1 \rangle = \lambda_1$ and $\langle u_n, A u_n \rangle = \lambda_n$, proving $\min_{\|x\|=1} \langle x, Ax \rangle = \lambda_1$ and $\max_{\|x\|=1} \langle x, Ax \rangle = \lambda_n$. $\square$
:::`,
      reflectionPrompts: [
        'Give an example of a 2x2 real matrix that is not symmetric and explain which step of the Spectral Theorem fails for it over R (or even over C if not normal).',
        'Why does $T$-invariance of $W$ automatically force $T$-invariance of $W^\\perp$ when $T = T^\\dagger$, yet fail for non-normal triangular matrices?'
      ]
    },
    {
      id: 'L132-svd-polar-tensor-products',
      title: 'Singular Value Decomposition, Polar Form, and Tensor Products',
      question:
        'How does SVD factor any rectangular matrix into orthogonal bases, and how do tensor products combine linear maps?',
      prerequisites: ['L131-spectral-theorem-hermitian', 'L05-linear-maps-matrices'],
      durationMinutes: 60,
      reference: AXLER_LINEAR,
      formula: {
        name: 'Singular Value Decomposition (SVD) & Kronecker Mixed-Product Law',
        expression: String.raw`A = U \Sigma V^\dagger = \sum_{j=1}^r \sigma_j u_j v_j^\dagger, \qquad (A \otimes B)(C \otimes D) = (AC) \otimes (BD)`,
        context:
          'Any rectangular A in C^{m x n} of rank r has unique singular values sigma_1 >= ... >= sigma_r > 0'
      },
      extraFormulas: [
        {
          formulaName: 'Eckart–Young low-rank approximation bound',
          expression: String.raw`\min_{\operatorname{rank}(B) \le k} \|A - B\|_F^2 = \sum_{j=k+1}^r \sigma_j^2`,
          source: STRANG_LA.title,
          theoremOrEquation: 'Chapter 7: Optimal Frobenius truncation by SVD'
        }
      ],
      softLinks: [
        {
          targetId: 'L65-schmidt-quantum-entanglement',
          relationship:
            'Bipartite state decomposition: Schmidt decomposition is SVD applied to an amplitude matrix.'
        },
        {
          targetId: 'L87-least-squares-qr-svd',
          relationship: 'Numerical pseudoinverse: SVD resolves rank deficiency and defines A^+.'
        }
      ],
      overview:
        'Square diagonalization fails on rectangular or defective matrices. The Singular Value Decomposition applies the Spectral Theorem to $A^\\dagger A$ to factor *every* linear map $A : F^n \\to F^m$ into a rotation, nonnegative coordinate scalings, and a second rotation—while tensor products lift vector spaces and matrices into multilinear product spaces.',
      theory: String.raw`### Singular Value Decomposition and Polar Decomposition

For any rectangular matrix $A \in \mathbb{C}^{m \times n}$, the Gram matrix $A^\dagger A \in \mathbb{C}^{n \times n}$ is Hermitian and positive semidefinite ($\langle x, A^\dagger A x \rangle = \|Ax\|^2 \ge 0$). Applying the Spectral Theorem (L131) to $A^\dagger A$ unlocks the SVD of $A$.

:::definition Singular Values, SVD, and Tensor (Kronecker) Product

Let $A \in \mathbb{C}^{m \times n}$. The **singular values** $\sigma_1 \ge \sigma_2 \ge \cdots \ge \sigma_p \ge 0$ ($p = \min(m, n)$) of $A$ are the square roots of the eigenvalues of $A^\dagger A$ (or $AA^\dagger$). A **Singular Value Decomposition (SVD)** factors $A = U \Sigma V^\dagger$ where $U \in \mathbb{C}^{m \times m}$ and $V \in \mathbb{C}^{n \times n}$ are unitary, and $\Sigma \in \mathbb{R}^{m \times n}$ has $\sigma_1, \dots, \sigma_p$ on its main diagonal and zeros elsewhere.

Given spaces $V, W$ over a field $F$ with bases $\{v_i\}_{i=1}^m$ and $\{w_j\}_{j=1}^n$, their **tensor product** $V \otimes W$ is the $mn$-dimensional $F$-vector space with basis $\{v_i \otimes w_j\}$ equipped with the bilinear map $(v, w) \mapsto v \otimes w$. For $A \in F^{p \times m}$ and $B \in F^{q \times n}$, the **Kronecker product** $A \otimes B \in F^{(pq) \times (mn)}$ acts on basis elements by $(A \otimes B)(v \otimes w) = (Av) \otimes (Bw)$, represented in block form with $(i, j)$-block $A_{ij} B$.

:::

First isolate the core link between eigenvectors of $A^\dagger A$ and orthonormal columns in $\mathbb{C}^m$.

:::lemma Image Orthogonality of Right Singular Vectors

Let $A \in \mathbb{C}^{m \times n}$ and let $\{v_1, \dots, v_n\}$ be an orthonormal eigenbasis of the Hermitian matrix $A^\dagger A$ with eigenvalues $\lambda_1 \ge \cdots \ge \lambda_r > 0 = \lambda_{r+1} = \cdots = \lambda_n$. Set $\sigma_j = \sqrt{\lambda_j}$ and $u_j = \frac{1}{\sigma_j} A v_j$ for $1 \le j \le r$. Then:
1. $\{u_1, \dots, u_r\}$ is an orthonormal set in $\mathbb{C}^m$ spanning $\operatorname{im}(A)$, so $r = \operatorname{rank}(A)$.
2. $A v_j = 0$ for all $j > r$, and $A^\dagger u_j = \sigma_j v_j$ for $1 \le j \le r$.

:::proof

1. For any $1 \le i, j \le r$,
$$
\langle u_i, u_j \rangle = \frac{1}{\sigma_i \sigma_j} \langle A v_i, A v_j \rangle = \frac{1}{\sigma_i \sigma_j} \langle v_i, A^\dagger A v_j \rangle = \frac{\lambda_j}{\sigma_i \sigma_j} \langle v_i, v_j \rangle = \delta_{ij}.
$$
Hence $\{u_1, \dots, u_r\}$ is orthonormal. For $j > r$, $\|A v_j\|^2 = \langle v_j, A^\dagger A v_j \rangle = 0 \implies A v_j = 0$. Since $\{v_1, \dots, v_n\}$ spans $\mathbb{C}^n$, $\operatorname{im}(A) = \operatorname{span}(A v_1, \dots, A v_n) = \operatorname{span}(u_1, \dots, u_r)$, so $\operatorname{rank}(A) = r$.
2. For $1 \le j \le r$, $A^\dagger u_j = \frac{1}{\sigma_j} A^\dagger A v_j = \frac{\lambda_j}{\sigma_j} v_j = \sigma_j v_j$. $\square$

:::

:::

Extending $\{u_1, \dots, u_r\}$ to an orthonormal basis $\{u_1, \dots, u_m\}$ of $\mathbb{C}^m$ (via Gram–Schmidt, L09) yields the SVD, Polar Decomposition, and the fundamental algebraic laws of tensor products.

:::theorem Singular Value Decomposition, Polar Decomposition, and Kronecker Mixed Product

1. **(SVD)** Every $A \in \mathbb{C}^{m \times n}$ admits a factorization $A = U \Sigma V^\dagger$ ($U \in U(m), V \in U(n)$), equivalently the outer-product sum $A = \sum_{j=1}^r \sigma_j u_j v_j^\dagger$ where $r = \operatorname{rank}(A)$. If $A \in \mathbb{R}^{m \times n}$, $U$ and $V$ can be chosen real orthogonal.
2. **(Polar Decomposition)** Every square $A \in \mathbb{C}^{n \times n}$ factors as $A = W P$ where $W$ is unitary and $P = \sqrt{A^\dagger A}$ is Hermitian positive semidefinite.
3. **(Tensor Mixed-Product & Trace)** For matrices of compatible dimensions, $(A \otimes B)(C \otimes D) = (AC) \otimes (BD)$, $(A \otimes B)^\dagger = A^\dagger \otimes B^\dagger$, and for square $A, B$, $\operatorname{Tr}(A \otimes B) = \operatorname{Tr}(A)\operatorname{Tr}(B)$.

:::proof

**1. SVD.** Let $v_1, \dots, v_n$ be an orthonormal eigenbasis of $A^\dagger A$, and construct orthonormal $u_1, \dots, u_r$ as in the Lemma (extending to an orthonormal basis $\{u_1, \dots, u_m\}$ of $\mathbb{C}^m$). Form $U = [u_1 \cdots u_m]$ and $V = [v_1 \cdots v_n]$. For every basis vector $v_j$: if $j \le r$, $A v_j = \sigma_j u_j = U \Sigma e_j = U \Sigma V^\dagger v_j$; if $j > r$, $A v_j = 0 = U \Sigma e_j = U \Sigma V^\dagger v_j$. Because two linear maps agreeing on a basis are equal, $A = U \Sigma V^\dagger = \sum_{j=1}^r \sigma_j u_j v_j^\dagger$. (Over $\mathbb{R}$, $A^T A$ is real symmetric, so $v_j$ and $u_j$ are real.)

**2. Polar Decomposition.** When $m = n$, $\Sigma$ is square, so insert $U^\dagger U = I$ or set $W = U V^\dagger$ (unitary as a product of unitaries) and $P = V \Sigma V^\dagger = \sqrt{A^\dagger A}$ (Hermitian PSD). Then $W P = (U V^\dagger)(V \Sigma V^\dagger) = U \Sigma V^\dagger = A$.

**3. Tensor Mixed-Product & Trace.** On any elementary tensor $v \otimes w$,
$$
\bigl((A \otimes B)(C \otimes D)\bigr)(v \otimes w) = (A \otimes B)(Cv \otimes Dw) = (ACv) \otimes (BDw) = \bigl((AC) \otimes (BD)\bigr)(v \otimes w).
$$
By bilinearity, $(A \otimes B)(C \otimes D) = (AC) \otimes (BD)$ on all of $V \otimes W$. Taking conjugate transposes on block entries gives $((A \otimes B)^\dagger)_{(i,a),(j,b)} = \overline{A_{ji} B_{ba}} = (A^\dagger)_{ij} (B^\dagger)_{ab}$, so $(A \otimes B)^\dagger = A^\dagger \otimes B^\dagger$. Summing diagonal blocks yields $\operatorname{Tr}(A \otimes B) = \sum_i A_{ii} \operatorname{Tr}(B) = \operatorname{Tr}(A)\operatorname{Tr}(B)$. $\square$

:::

:::`,
      example: String.raw`### Computing an SVD by hand and verifying tensor product action

Find the SVD of $A = \begin{pmatrix} 3 & 0 \\ 4 & 0 \end{pmatrix}$:
1. $A^T A = \begin{pmatrix} 25 & 0 \\ 0 & 0 \end{pmatrix}$, giving eigenvalues $\lambda_1 = 25, \lambda_2 = 0$, singular values $\sigma_1 = 5, \sigma_2 = 0$, and $V = I_2$ ($v_1 = (1,0)^T, v_2 = (0,1)^T$).
2. $u_1 = \frac{1}{5} A v_1 = \begin{pmatrix} 3/5 \\ 4/5 \end{pmatrix}$, completed orthogonally by $u_2 = \begin{pmatrix} -4/5 \\ 3/5 \end{pmatrix}$.
3. Check: $U \Sigma V^T = \begin{pmatrix} 3/5 & -4/5 \\ 4/5 & 3/5 \end{pmatrix}\begin{pmatrix} 5 & 0 \\ 0 & 0 \end{pmatrix} I_2 = \begin{pmatrix} 3 & 0 \\ 4 & 0 \end{pmatrix}$.`,
      exercise: String.raw`**Exercise 1 — Operator Norm, Frobenius Norm, and Condition Number via SVD.**
Let $A = U \Sigma V^\dagger \in \mathbb{C}^{m \times n}$ have singular values $\sigma_1 \ge \sigma_2 \ge \cdots \ge \sigma_p \ge 0$ ($p = \min(m, n)$). Prove formally that:
1. Unitary transformations preserve the Euclidean norm and Frobenius norm ($\|U X V^\dagger\|_F = \|X\|_F$, where $\|X\|_F^2 = \operatorname{Tr}(X^\dagger X)$).
2. $\|A\|_2 = \max_{\|x\|_2 = 1} \|Ax\|_2 = \sigma_1$ and $\|A\|_F^2 = \sum_{j=1}^p \sigma_j^2$.
3. When $m = n$ and $A$ is invertible, $\|A^{-1}\|_2 = 1/\sigma_n$, so $\kappa_2(A) = \sigma_1 / \sigma_n$.

:::hint
Use $y = V^\dagger x$ (unitary change of variables preserving $\|y\|_2 = \|x\|_2$) and cyclicity of trace $\operatorname{Tr}(BCD) = \operatorname{Tr}(DBC)$.
:::

:::solution
**Formal Proof.**
1. For any unitary $U, V$ and vector $x$, $\|U x\|_2^2 = \langle Ux, Ux \rangle = \langle x, U^\dagger U x \rangle = \|x\|_2^2$. For the Frobenius norm, cyclicity of trace gives
$$
\|U X V^\dagger\|_F^2 = \operatorname{Tr}(V X^\dagger U^\dagger U X V^\dagger) = \operatorname{Tr}(V X^\dagger X V^\dagger) = \operatorname{Tr}(V^\dagger V X^\dagger X) = \operatorname{Tr}(X^\dagger X) = \|X\|_F^2.
$$
2. Writing $y = V^\dagger x$, we have $\|y\|_2 = \|x\|_2 = 1$ and $\|Ax\|_2^2 = \|U \Sigma y\|_2^2 = \|\Sigma y\|_2^2 = \sum_{j=1}^p \sigma_j^2 |y_j|^2 \le \sigma_1^2 \sum_{j=1}^p |y_j|^2 \le \sigma_1^2$, with equality achieved at $y = e_1$ ($x = v_1$). Thus $\|A\|_2 = \sigma_1$. Also $\|A\|_F^2 = \|\Sigma\|_F^2 = \sum_{j=1}^p \sigma_j^2$.
3. If $m = n$ and $A$ is invertible, every $\sigma_j > 0$, and $A^{-1} = V \Sigma^{-1} U^\dagger$ is an SVD (up to reversing the order of singular values $1/\sigma_n \ge \cdots \ge 1/\sigma_1$). Applying part 2 gives $\|A^{-1}\|_2 = 1/\sigma_n$, so $\kappa_2(A) = \|A\|_2 \|A^{-1}\|_2 = \sigma_1/\sigma_n$. $\square$
:::

**Exercise 2 — Linear Independence of Elementary Tensors and Rank of Tensor Sums.**
Prove that if $\{x_1, \dots, x_k\} \subseteq V$ are linearly independent and $y_1, \dots, y_k \in W$ are arbitrary vectors, then $\sum_{j=1}^k x_j \otimes y_j = 0$ in $V \otimes W$ if and only if $y_1 = \cdots = y_k = 0$.

:::hint
Extend $\{x_1, \dots, x_k\}$ to a basis $\{x_1, \dots, x_m\}$ of $V$ and express each $y_j = \sum_{\ell=1}^n c_{j\ell} w_\ell$ in a basis $\{w_\ell\}$ of $W$. Then expand in the tensor basis $\{x_i \otimes w_\ell\}$!
:::

:::solution
**Formal Proof.**
($\Leftarrow$) If every $y_j = 0$, bilinearity gives $x_j \otimes 0 = 0$, so the sum is $0$.

($\Rightarrow$) Assume $\sum_{j=1}^k x_j \otimes y_j = 0$. Extend the linearly independent set $\{x_1, \dots, x_k\}$ to a basis $\{x_1, \dots, x_m\}$ of $V$ (L04), and choose a basis $\{w_1, \dots, w_n\}$ of $W$. Expanding each $y_j = \sum_{\ell=1}^n c_{j\ell} w_\ell$ ($c_{j\ell} \in F$) and using bilinearity gives
$$
0 = \sum_{j=1}^k x_j \otimes \left(\sum_{\ell=1}^n c_{j\ell} w_\ell\right) = \sum_{j=1}^k \sum_{\ell=1}^n c_{j\ell} (x_j \otimes w_\ell).
$$
Because $\{x_i \otimes w_\ell : 1 \le i \le m,\, 1 \le \ell \le n\}$ is a basis of $V \otimes W$, linear independence forces every coefficient $c_{j\ell} = 0$ ($1 \le j \le k,\, 1 \le \ell \le n$). Hence $y_j = \sum_{\ell=1}^n c_{j\ell} w_\ell = 0$ for every $j = 1, \dots, k$. $\square$
:::

**Exercise 3 — Eigenvalues and Unitaries of Kronecker Products.**
If $A \in \mathbb{C}^{m \times m}$ and $B \in \mathbb{C}^{n \times n}$ are both unitary, prove that $A \otimes B$ is unitary. Moreover, if $Av = \lambda v$ and $Bw = \mu w$, prove that $v \otimes w$ is an eigenvector of $A \otimes B$ with eigenvalue $\lambda \mu$.

:::hint
Apply the Mixed-Product and Conjugate-Transpose Laws from the Theorem directly to $(A \otimes B)^\dagger (A \otimes B)$.
:::

:::solution
**Formal Proof.**
1. Using $(A \otimes B)^\dagger = A^\dagger \otimes B^\dagger$ and the mixed-product law,
$$
(A \otimes B)^\dagger (A \otimes B) = (A^\dagger \otimes B^\dagger)(A \otimes B) = (A^\dagger A) \otimes (B^\dagger B) = I_m \otimes I_n = I_{mn},
$$
and symmetrically $(A \otimes B)(A \otimes B)^\dagger = I_{mn}$. Hence $A \otimes B$ is unitary.
2. Assuming $v \ne 0$ and $w \ne 0$, note $v \otimes w \ne 0$ (by Exercise 2, since $\{v\}$ is linearly independent and $w \ne 0$). Computing the action gives
$$
(A \otimes B)(v \otimes w) = (Av) \otimes (Bw) = (\lambda v) \otimes (\mu w) = (\lambda \mu)(v \otimes w),
$$
using bilinearity of $\otimes$. Thus $v \otimes w$ is an eigenvector with eigenvalue $\lambda \mu$. $\square$
:::`,
      reflectionPrompts: [
        'Why does every rectangular matrix admit an SVD even when eigenvalues do not exist for non-square matrices?',
        'How does Exercise 2 explain why a sum of two nonzero elementary tensors need not collapse to a single elementary tensor?'
      ]
    }
  ]
);
