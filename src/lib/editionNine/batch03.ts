import type { EditionNineContentUpgrade } from './types';

export const EDITION_NINE_BATCH_03: Record<string, EditionNineContentUpgrade> = {
  'L25-clifford-circuit-synthesis': {
    lemmaSection: String.raw`### Supporting Lemma: Column-Pair Pivot Clearing in $\mathrm{Sp}(2n, \mathbb{F}_2)$

Standard Clifford synthesis eliminates off-target Pauli support on qubit $k$ by reducing one symplectic pair $(e_k, f_k)$ at a time. The underlying linear step uses elementary conjugation operations to force unit commutation overlap between the $X$ and $Z$ generators on wire $k$ before decoupling the remaining wires.

:::lemma Symplectic Transvection Pivot Normalization

Let $u, v \in \mathbb{F}_2^{2n}$ satisfy $\langle u, v \rangle_s = 1$ (an anticommuting pair of Pauli generators, L18). Then there exists a product of elementary generators ($H$, $S$, and $\mathrm{CNOT}$) whose symplectic matrix $F \in \mathrm{Sp}(2n, \mathbb{F}_2)$ maps $(u, v)$ onto the canonical first-wire pair $(e_1, f_1)$ where $e_1 = (1, 0, \dots, 0 \mid 0, \dots, 0)$ and $f_1 = (0, \dots, 0 \mid 1, 0, \dots, 0)$.

:::proof

First inspect vector $u = (x^{(u)} \mid z^{(u)}) \neq 0$. Applying Hadamard $H_j$ swaps bits $x_j^{(u)} \leftrightarrow z_j^{(u)}$, and applying Phase $S_j$ replaces $z_j^{(u)} \leftarrow z_j^{(u)} \oplus x_j^{(u)}$ while preserving $x_j^{(u)}$. Hence on any qubit $j$ where $(x_j^{(u)}, z_j^{(u)}) \neq (0, 0)$, at most one $H_j$ and one $S_j$ leave $x_j^{(u)} = 1$ and $z_j^{(u)} = 0$. Pick the smallest index $j_0$ with $x_{j_0}^{(u)} = 1$ and swap wire $j_0$ to wire $1$ via three CNOTs. For every other wire $j > 1$ with $x_j^{(u)} = 1$, applying $\mathrm{CNOT}_{1 \to j}$ XORs $x_1^{(u)} = 1$ into $x_j^{(u)}$, setting $x_j^{(u)} = 0$ (and clearing any residual $z_j^{(u)}$ with $S_j$ and $H_j$ swaps). This maps $u \mapsto e_1$.

Because symplectic transformations preserve $\langle \cdot, \cdot \rangle_s$ (L07), the image $v' = F_1 v = (x^{(v')} \mid z^{(v')})$ satisfies $\langle e_1, v' \rangle_s = z_1^{(v')} = 1$. To map $v' \mapsto f_1$ while preserving $e_1$, consider two cases using symplectic transvections $T_w(y) = y \oplus \langle w, y \rangle_s w$ (L24):
- If $x_1^{(v')} = 1$, set $w = f_1 \oplus v'$. Since $\langle f_1, e_1 \rangle_s = 1$ and $\langle v', e_1 \rangle_s = 1$, we obtain $\langle w, e_1 \rangle_s = 0$, while $\langle w, v' \rangle_s = \langle f_1, v' \rangle_s \oplus 0 = x_1^{(v')} = 1$. Thus $T_w(e_1) = e_1$ and $T_w(v') = v' \oplus (f_1 \oplus v') = f_1$.
- If $x_1^{(v')} = 0$ and $v' \neq f_1$, first apply $T_{e_1}$: $\langle e_1, e_1 \rangle_s = 0$ fixes $e_1$, and $\langle e_1, v' \rangle_s = 1$ sends $v' \mapsto v'' := v' \oplus e_1$, which now has $x_1^{(v'')} = 1$ and $\langle e_1, v'' \rangle_s = 1$, reducing immediately to the first case via $T_{f_1 \oplus v''}$.
By L24, every transvection compiles directly into $H, S, \mathrm{CNOT}$ gates, normalizing $(u, v) \mapsto (e_1, f_1)$. $\square$

:::

:::`,
    exercise: String.raw`Prove the following identities and synthesis lower bounds for elementary Clifford gates.

**Exercise 1 — Proof of Three-CNOT Swap Synthesis.**
Prove rigorously by tracing conjugation on the four single-qubit generators $X_0, Z_0, X_1, Z_1$ that $W = \mathrm{CNOT}(0, 1)\,\mathrm{CNOT}(1, 0)\,\mathrm{CNOT}(0, 1)$ satisfies $W P W^\dagger = \mathrm{SWAP}\, P\, \mathrm{SWAP}$ for every $2$-qubit Pauli $P$, hence $W = e^{i\theta}\mathrm{SWAP}$ (with $e^{i\theta} = 1$ checked on $|01\rangle$).

:::hint
Apply $\mathrm{CNOT}(c, t) : X_c \mapsto X_c X_t,\; X_t \mapsto X_t,\; Z_c \mapsto Z_c,\; Z_t \mapsto Z_c Z_t$ step by step from innermost gate to outermost gate on $X_0, Z_0, X_1, Z_1$.
:::

:::solution
**Formal Proof.**
Recall that $\mathrm{CNOT}(c, t)$ acts by conjugation as $X_c \mapsto X_c X_t$, $X_t \mapsto X_t$, $Z_c \mapsto Z_c$, and $Z_t \mapsto Z_c Z_t$. Trace each generator under $G_3 G_2 G_1$ where $G_1 = \mathrm{CNOT}(0,1)$, $G_2 = \mathrm{CNOT}(1,0)$, $G_3 = \mathrm{CNOT}(0,1)$:
1. $X_0 \xrightarrow{G_1} X_0 X_1 \xrightarrow{G_2} (X_0) (X_0 X_1) = X_1 \xrightarrow{G_3} X_1$.
2. $X_1 \xrightarrow{G_1} X_1 \xrightarrow{G_2} X_0 X_1 \xrightarrow{G_3} (X_0 X_1) X_1 = X_0$.
3. $Z_0 \xrightarrow{G_1} Z_0 \xrightarrow{G_2} Z_1 Z_0 \xrightarrow{G_3} Z_0 (Z_0 Z_1) = Z_1$.
4. $Z_1 \xrightarrow{G_1} Z_0 Z_1 \xrightarrow{G_2} (Z_1 Z_0) Z_1 = Z_0 \xrightarrow{G_3} Z_0$.

Because $\{X_0, Z_0, X_1, Z_1\}$ multiplicatively generate $\mathcal{P}_2$ up to phases and span all operators via Pauli expansion (L16, L22), $W P W^\dagger = \mathrm{SWAP}\, P\, \mathrm{SWAP}$ for all $P$, forcing $W^\dagger \mathrm{SWAP}$ to commute with every Pauli matrix and hence equal $e^{i\phi} I$ (Schur's lemma / trivial Pauli centralizer). Evaluating both unitaries on basis states $|00\rangle \mapsto |00\rangle$ and $|01\rangle \xrightarrow{G_1}|01\rangle \xrightarrow{G_2}|11\rangle \xrightarrow{G_3}|10\rangle$ fixes $e^{i\phi} = 1$, so $W = \mathrm{SWAP}$. $\square$
:::

**Exercise 2 — CNOT Rank Lower Bound for Permuting Three Qubits.**
Let $F_\pi \in \mathrm{Sp}(6, \mathbb{F}_2)$ be the symplectic permutation matrix corresponding to the $3$-cycle $\pi = (0\; 1\; 2)$ ($X_0 \mapsto X_1 \mapsto X_2 \mapsto X_0$). Prove that decomposing $F_\pi$ purely into $\mathrm{CNOT}$ gates (on arbitrary connectivity, with no auxiliary qubits) requires at least $3$ CNOT gates.

:::hint
Inspect $\operatorname{rank}_{\mathbb{F}_2}(A - I_3)$ on the $3 \times 3$ $X$-block $A$ acting by $X_j \mapsto X_{\pi(j)}$. How much can a single $\mathrm{CNOT}$ increase $\operatorname{rank}_{\mathbb{F}_2}(M - I_3)$?
:::

:::solution
**Formal Proof.**
Any circuit consisting solely of CNOT gates acts on the $3$-bit $X$-subspace via an invertible matrix $M \in \mathrm{GL}(3, \mathbb{F}_2)$, with each CNOT left-multiplying by an elementary transvection $E_{ij} = I_3 + e_i e_j^T$ ($i \neq j$). For any matrix $B$, replacing $B$ by $E_{ij} B$ changes $E_{ij} B - I_3 = (B - I_3) + e_i (e_j^T B)$, which is a rank-$1$ update; hence by subadditivity of matrix rank (L05), $\operatorname{rank}_{\mathbb{F}_2}(E_{ij} B - I_3) \le \operatorname{rank}_{\mathbb{F}_2}(B - I_3) + 1$.
For a $k$-CNOT circuit starting from $I_3$, induction gives $\operatorname{rank}_{\mathbb{F}_2}(M - I_3) \le k$.
For the $3$-cycle $\pi = (0\; 1\; 2)$, the permutation matrix $A_\pi$ has rows $e_1^T, e_2^T, e_0^T$, so
$$
A_\pi - I_3 = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix} \pmod{2}.
$$
The first two rows are linearly independent and their sum is $(1, 0, 1)$, so $\operatorname{rank}_{\mathbb{F}_2}(A_\pi - I_3) = 2$. To strengthen the lower bound to $k \ge 3$, observe that every elementary transvection $E_{ij} = I_3 + e_i e_j^T$ modifies only row $i$ while leaving rows $r \neq i$ unchanged. Consequently, any product $M = E_{ij} E_{kl}$ of $2$ CNOTs alters at most $2$ rows of $I_3$, so at least one row $r \in \{0, 1, 2\} \setminus \{i, k\}$ stays equal to $e_r^T$ with diagonal entry $M_{rr} = 1$. Since the $3$-cycle permutation $A_\pi$ is a derangement ($A_{rr} = 0$ for every $r$), no $2$-CNOT circuit can realize $A_\pi$, forcing $k \ge 3$. (Explicitly, $\mathrm{CNOT}(0,1)\,\mathrm{CNOT}(1,0)\,\mathrm{CNOT}(0,1)$ swaps $0 \leftrightarrow 1$ and $3$ CNOTs across $\{0,1,2\}$ can update all three rows.) Thus any CNOT realization of a $3$-qubit derangement requires at least $3$ CNOT gates. $\square$
:::`,
    reflectionPrompts: [
      'Why does the Lemma of transvection normalization guarantee a clean inductive reduction from n qubits to n - 1 qubits?',
      'In Exercise 2, why did tracking the number of touched rows give a stronger lower bound (3 vs 2) than raw matrix rank alone?'
    ]
  },
  'L26-clifford-uniform-sampling': {
    lemmaSection: String.raw`### Supporting Lemma: Symplectic Pair Counting over $\mathbb{F}_2^{2m}$

The closed-form product formula for $|\mathrm{Sp}(2n, \mathbb{F}_2)|$ rests on counting valid extensions $(a_1, b_1)$ of an empty basis in a $2m$-dimensional symplectic vector space over $\mathbb{F}_2$.

:::lemma First-Pair Counting and Orthogonal Complement Dimension in $\mathbb{F}_2^{2m}$

Let $(V, \langle \cdot, \cdot \rangle_s)$ be a nondegenerate symplectic space of dimension $2m$ ($m \ge 1$) over $\mathbb{F}_2$. Then:
1. There are $2^{2m} - 1$ choices for a nonzero vector $a \in V$.
2. For any fixed $a \neq 0$, there are $2^{2m - 1}$ choices for $b \in V$ satisfying $\langle a, b \rangle_s = 1$.
3. For any such pair $(a, b)$, $W = \operatorname{span}\{a, b\}^\perp = \{w \in V : \langle a, w \rangle_s = \langle b, w \rangle_s = 0\}$ is a nondegenerate symplectic subspace of dimension $2m - 2$ satisfying $V = \operatorname{span}\{a, b\} \oplus W$.

:::proof

1. $|V| = 2^{2m}$ over $\mathbb{F}_2$, and excluding only the zero vector $0$ leaves $2^{2m} - 1$ nonzero vectors $a$.
2. Fix $a \neq 0$, and consider the $\mathbb{F}_2$-linear functional $\ell_a : V \to \mathbb{F}_2$ given by $\ell_a(v) = \langle a, v \rangle_s$. Because $\langle \cdot, \cdot \rangle_s$ is nondegenerate (L06), $\ell_a$ is not the zero map, so its image is all of $\mathbb{F}_2$ ($\dim \operatorname{im}(\ell_a) = 1$). By Rank–Nullity (L05), $\dim \ker(\ell_a) = 2m - 1$, giving $|\ker(\ell_a)| = 2^{2m - 1}$. Its unique nontrivial coset $\ell_a^{-1}(1) = \{b \in V : \langle a, b \rangle_s = 1\}$ therefore has identical cardinality $2^{2m - 1}$.
3. Note $W = \ker(\ell_a) \cap \ker(\ell_b)$. For any $v \in V$, write $v_{\text{symp}} = \langle a, v \rangle_s b + \langle b, v \rangle_s a \in \operatorname{span}\{a, b\}$. Direct substitution gives $\langle a, v - v_{\text{symp}} \rangle_s = \langle a, v \rangle_s - \langle a, v \rangle_s (1) - \langle b, v \rangle_s (0) = 0$ and similarly $\langle b, v - v_{\text{symp}} \rangle_s = 0$. Hence $v - v_{\text{symp}} \in W$, proving $V = \operatorname{span}\{a, b\} + W$. Moreover, if $x = \alpha a + \beta b \in \operatorname{span}\{a, b\} \cap W$, then $\beta = \langle a, x \rangle_s = 0$ and $\alpha = \langle x, b \rangle_s = 0$, so $V = \operatorname{span}\{a, b\} \oplus W$ and $\dim W = 2m - 2$. Finally, if $w \in W$ obeyed $\langle w, u \rangle_s = 0$ for all $u \in W$, then $\langle w, v \rangle_s = 0$ for all $v \in V$, forcing $w = 0$ by nondegeneracy on $V$. $\square$

:::

:::`,
    exercise: String.raw`Prove the combinatorial cardinality and uniformity properties of $\mathrm{Sp}(2n, \mathbb{F}_2)$ and $\overline{\mathcal{C}}_n$.

**Exercise 1 — Explicit Enumeration of $\mathrm{Sp}(2, \mathbb{F}_2)$ and Order-$6$ Isomorphism.**
Using columns $(x, z)^T \in \mathbb{F}_2^2$ and $\omega((x_1, z_1), (x_2, z_2)) = x_1 z_2 + z_1 x_2 \bmod 2$:
(a) Prove that a $2 \times 2$ binary matrix $F = [a \mid b]$ lies in $\mathrm{Sp}(2, \mathbb{F}_2)$ if and only if $\det_{\mathbb{F}_2}(F) = 1$, and explicitly list all $6$ matrices in $\mathrm{Sp}(2, \mathbb{F}_2)$.
(b) Prove that hierarchical uniform sampling picks $a = (0, 1)^T$ with probability $1/3$ and each valid $b \in \{(1,0)^T, (1,1)^T\}$ with conditional probability $1/2$, making every matrix equally likely with probability $1/6$.

:::hint
Check $\omega(a, b) = x_1 z_2 + z_1 x_2 \equiv x_1 z_2 - z_1 x_2 = \det[a \mid b] \pmod 2$.
:::

:::solution
**Formal Proof.**
(a) In characteristic $2$, $-1 \equiv +1 \pmod 2$, so for $a = (x_1, z_1)^T$ and $b = (x_2, z_2)^T$,
$$
\omega(a, b) = x_1 z_2 + z_1 x_2 \equiv x_1 z_2 - z_1 x_2 = \det_{\mathbb{F}_2}(F) \pmod 2.
$$
By alternating bilinearity, $\omega(a, a) = 0$ and $\omega(b, b) = 0$ hold automatically for *every* $a, b \in \mathbb{F}_2^2$, so $F \in \mathrm{Sp}(2, \mathbb{F}_2) \iff \omega(a, b) = 1 \iff \det_{\mathbb{F}_2}(F) = 1$. Thus $\mathrm{Sp}(2, \mathbb{F}_2) = \mathrm{GL}(2, \mathbb{F}_2)$ has size $(2^2 - 1)(2^2 - 2) = 3 \cdot 2 = 6$:
$$
\begin{pmatrix}1&0\\0&1\end{pmatrix},\;
\begin{pmatrix}1&1\\0&1\end{pmatrix},\;
\begin{pmatrix}1&0\\1&1\end{pmatrix},\;
\begin{pmatrix}0&1\\1&0\end{pmatrix},\;
\begin{pmatrix}0&1\\1&1\end{pmatrix},\;
\begin{pmatrix}1&1\\1&0\end{pmatrix}.
$$
(b) In round $m = 1$, there are $2^2 - 1 = 3$ nonzero vectors in $\mathbb{F}_2^2$, so picking uniformly gives $\Pr(a = (0, 1)^T) = 1/3$. For $a = (0, 1)^T$, $\omega(a, (x, z)^T) = 0\cdot z + 1\cdot x = x \bmod 2$, so the valid partner set $\{b : \omega(a, b) = 1\}$ is $\{(1, 0)^T, (1, 1)^T\}$ of size $2$. Conditional uniform sampling assigns probability $1/2$ to each partner, so every single frame $(a, b) \in \mathrm{Sp}(2, \mathbb{F}_2)$ is sampled with probability $\frac{1}{3} \cdot \frac{1}{2} = \frac{1}{6}$. $\square$
:::

**Exercise 2 — Induction Proof of $|\mathrm{Sp}(2n, \mathbb{F}_2)| = 2^{n^2}\prod_{j=1}^n (2^{2j} - 1)$ and Asymptotic Ratio.**
Using Lemma (First-Pair Counting), prove by induction on $n \ge 1$ the exact cardinality of $\mathrm{Sp}(2n, \mathbb{F}_2)$ and show how $|\overline{\mathcal{C}}_n| = 4^n |\mathrm{Sp}(2n, \mathbb{F}_2)|$ follows from the Clifford–Symplectic quotient exact sequence (L23).

:::hint
Induct on $n$ by writing $|\mathrm{Sp}(2n, \mathbb{F}_2)| = (2^{2n} - 1) 2^{2n - 1} |\mathrm{Sp}(2(n-1), \mathbb{F}_2)|$ and summing exponents $\sum_{j=1}^n (2j - 1) = n^2$. Then use the First Isomorphism Theorem on $\Phi : \overline{\mathcal{C}}_n \to \mathrm{Sp}(2n, \mathbb{F}_2)$.
:::

:::solution
**Formal Proof.**
Let $N_n = |\mathrm{Sp}(2n, \mathbb{F}_2)|$ count ordered symplectic bases $(a_1, b_1, \dots, a_n, b_n)$ of $\mathbb{F}_2^{2n}$ (each basis determines a unique $F \in \mathrm{Sp}(2n, \mathbb{F}_2)$ via $F e_j = a_j, F f_j = b_j$, and vice versa).
- Base case $n = 1$: By Exercise 1, $N_1 = 6 = 2^{1^2}(2^2 - 1) = 2 \cdot 3$.
- Inductive step: Assume true for $n - 1 \ge 1$. To choose an ordered symplectic basis of $\mathbb{F}_2^{2n}$, by the Lemma there are $2^{2n} - 1$ choices for $a_1 \neq 0$, then $2^{2n - 1}$ choices for $b_1$ with $\langle a_1, b_1 \rangle_s = 1$. Every remaining vector $a_2, b_2, \dots, a_n, b_n$ must lie in $W = \operatorname{span}\{a_1, b_1\}^\perp$ (a nondegenerate $2(n-1)$-dimensional symplectic space) and form a symplectic basis of $W$, yielding $|\mathrm{Sp}(2(n-1), \mathbb{F}_2)|$ extensions for each choice of $(a_1, b_1)$. Thus
$$
N_n = (2^{2n} - 1) 2^{2n - 1} N_{n-1} = (2^{2n} - 1) 2^{2n - 1} \cdot 2^{(n-1)^2} \prod_{j=1}^{n-1}(2^{2j} - 1) = 2^{n^2} \prod_{j=1}^n (2^{2j} - 1),
$$
since $(n-1)^2 + 2n - 1 = n^2$.
Finally, by L23, the symplectic projection $\Phi : \overline{\mathcal{C}}_n \to \mathrm{Sp}(2n, \mathbb{F}_2)$ is a surjective group homomorphism whose kernel is $\ker(\Phi) = \overline{\mathcal{P}}_n$, which has size $2^{2n} = 4^n$. By the First Isomorphism Theorem (L110), $|\overline{\mathcal{C}}_n / \overline{\mathcal{P}}_n| = |\mathrm{Sp}(2n, \mathbb{F}_2)|$, hence $|\overline{\mathcal{C}}_n| = 4^n |\mathrm{Sp}(2n, \mathbb{F}_2)|$. $\square$
:::`,
    reflectionPrompts: [
      'Why does each recursion step preserve exact uniformity over the remaining orthogonal complement W without rejection sampling?',
      'Notice how fast |C_n| grows as 2^{O(n^2)} while sampling uses only O(n^3) field operations (or O(n^2 log n) via Koenig–Smolin).'
    ]
  },
  'L27-stabilizer-states-generators': {
    lemmaSection: String.raw`### Supporting Lemma: Uniqueness of Hermitian Sign Phase and Trace Averaging

Before projecting onto $V_S$, every Hermitian element $g \in \mathcal{P}_n$ satisfies $g^2 = I^{\otimes n}$, splitting its eigenvalues cleanly into $+1$ and $-1$ of equal trace balance unless $g = \pm I^{\otimes n}$.

:::lemma Trace Vanishing and Spectrum Dichotomy of Non-Scalar Stabilizer Operators

Let $S \subset \mathcal{P}_n$ be a stabilizer group ($S$ abelian and $-I^{\otimes n} \notin S$). Then:
1. Every $M \in S$ is Hermitian ($M^\dagger = M$) with $M^2 = I^{\otimes n}$.
2. Every $M \in S \setminus \{I^{\otimes n}\}$ satisfies $\operatorname{Tr}(M) = 0$.
3. Moreover, if $M_1, \dots, M_k$ are independent generators, the elements of $S$ map bijectively onto the $2^k$ distinct combinations $\mathbb{F}_2^k$.

:::proof

1. Any $M \in \mathcal{P}_n$ writes $M = \alpha P$ with $\alpha \in \{\pm 1, \pm i\}$ and $P$ Hermitian ($P^2 = I^{\otimes n}$, L16). Because $-I^{\otimes n} \notin S$ and $S$ is closed under multiplication, $\alpha \notin \{\pm i\}$ (otherwise $M^2 = (\pm i)^2 P^2 = -I^{\otimes n} \in S$, contradiction). Hence $\alpha = \pm 1$, making $M = \pm P$ Hermitian with $M^2 = I^{\otimes n}$.
2. Since $-I^{\otimes n} \notin S$, $M \in S \setminus \{I^{\otimes n}\}$ means $M = \pm P$ where $P$ has at least one non-identity tensor factor $X, Y$, or $Z$. Because $\operatorname{Tr}(X) = \operatorname{Tr}(Y) = \operatorname{Tr}(Z) = 0$ and $\operatorname{Tr}(A \otimes B) = \operatorname{Tr}(A)\operatorname{Tr}(B)$ (L12/L16), $\operatorname{Tr}(M) = \pm \operatorname{Tr}(P) = 0$.
3. Because $S$ is abelian with $g_j^2 = I$, every product reduces modulo exponents $2$ to $\prod_{j=1}^k g_j^{a_j}$ ($a \in \mathbb{F}_2^k$). Under the binary symplectic map $v : \mathcal{P}_n \to \mathbb{F}_2^{2n}$ (L17), $v(\prod g_j^{a_j}) = \sum a_j v(g_j)$. Linear independence of $\{v(g_j)\}$ over $\mathbb{F}_2$ makes $a \mapsto \sum a_j v(g_j)$ injective, and because $S$ contains no phases $\neq +1$ on $I^{\otimes n}$ (if $\prod g_j^{a_j} = -I^{\otimes n}$ with $a \neq 0$, then $-I^{\otimes n} \in S$, impossible), distinct $a \in \mathbb{F}_2^k$ yield $2^k$ distinct operators. $\square$

:::

:::`,
    exercise: String.raw`Prove structural properties of stabilizer groups and compute explicit stabilized subspaces.

**Exercise 1 — Uniqueness of the Stabilized State for $|S| = 2^n$ and Bell Sign Proof.**
(a) Using $\operatorname{Tr}(\Pi_S)$ where $\Pi_S = \frac{1}{|S|} \sum_{M \in S} M$, prove cleanly that if $S = \langle g_1, \dots, g_k \rangle$ has $k = n$ independent generators, then $\dim(V_S) = 1$, so $|\psi_S\rangle$ is unique up to global phase.
(b) Prove rigorously from the stabilizer eigenvalues $+1$ that the Bell state $|\Phi^+\rangle = \frac{1}{\sqrt{2}}(|00\rangle + |11\rangle)$ is stabilized by $\langle X \otimes X, Z \otimes Z \rangle$, and verify $g_1 g_2 = -Y \otimes Y$ also stabilizes $|\Phi^+\rangle$.

:::hint
In (a), recall for an orthogonal projector $\Pi_S^2 = \Pi_S = \Pi_S^\dagger$, $\dim(\operatorname{im}\Pi_S) = \operatorname{Tr}(\Pi_S)$. Use the Supporting Lemma to evaluate $\sum_{M \in S} \operatorname{Tr}(M)$.
:::

:::solution
**Formal Proof.**
(a) By construction $\Pi_S = \frac{1}{2^k} \sum_{M \in S} M$ is Hermitian (every $M \in S$ is Hermitian) and idempotent ($\Pi_S^2 = \frac{1}{4^k}\sum_{M, N \in S} M N = \frac{1}{4^k} \sum_{M \in S} \sum_{L \in S} L = \Pi_S$ via reindexing $L = MN$ on group $S$), so $\Pi_S$ is an orthogonal projector onto $V_S$ with $\dim(V_S) = \operatorname{Tr}(\Pi_S)$. Applying the Supporting Lemma:
$$
\operatorname{Tr}(\Pi_S) = \frac{1}{2^k}\left(\operatorname{Tr}(I^{\otimes n}) + \sum_{M \in S \setminus \{I^{\otimes n}\}} \operatorname{Tr}(M)\right) = \frac{2^n + 0}{2^k} = 2^{n - k}.
$$
Setting $k = n$ gives $\dim(V_S) = 2^0 = 1$, establishing uniqueness of $|\psi_S\rangle$ up to phase.

(b) Compute the action on $|\Phi^+\rangle = \frac{1}{\sqrt{2}}(|00\rangle + |11\rangle)$:
- $(Z \otimes Z)|00\rangle = (+1)(+1)|00\rangle = |00\rangle$ and $(Z \otimes Z)|11\rangle = (-1)(-1)|11\rangle = |11\rangle$, so $(Z \otimes Z)|\Phi^+\rangle = |\Phi^+\rangle$.
- $(X \otimes X)|00\rangle = |11\rangle$ and $(X \otimes X)|11\rangle = |00\rangle$, so $(X \otimes X)|\Phi^+\rangle = |\Phi^+\rangle$.
Next, $(X \otimes X)(Z \otimes Z) = (XZ) \otimes (XZ) = (-iY) \otimes (-iY) = (-i)^2 (Y \otimes Y) = -Y \otimes Y$. Since $S$ is closed under products, $(-Y \otimes Y)|\Phi^+\rangle = (X \otimes X)(Z \otimes Z)|\Phi^+\rangle = |\Phi^+\rangle$. Moreover, the symplectic encodings $v(X \otimes X) = (1, 1 \mid 0, 0)$ and $v(Z \otimes Z) = (0, 0 \mid 1, 1)$ are linearly independent over $\mathbb{F}_2$ and satisfy $\omega = 1\cdot 1 + 1\cdot 1 = 0 \pmod 2$, so by Part (a), $|\Phi^+\rangle$ is the *unique* state stabilized by $\langle X \otimes X, Z \otimes Z \rangle$. $\square$
:::

**Exercise 2 — Generators of $|00\rangle$ and $|++\rangle$ and Closure Against $-I$.**
(a) Prove that $S_1 = \langle Z_1, Z_2 \rangle$ uniquely stabilizes $|00\rangle$ and $S_2 = \langle X_1, X_2 \rangle$ uniquely stabilizes $|++\rangle$.
(b) Prove that adding $g_3 = Y \otimes Y$ to $\langle X \otimes X, Z \otimes Z \rangle$ destroys the stabilizer condition (stabilizes only $0$).

:::hint
Check commutator/product against $-Y \otimes Y$ already inside $\langle X \otimes X, Z \otimes Z \rangle$!
:::

:::solution
**Formal Proof.**
(a) Clearly $Z_1 |00\rangle = (+1)|00\rangle$ and $Z_2 |00\rangle = (+1)|00\rangle$, with independent encodings $(0,0\mid 1,0)$ and $(0,0\mid 0,1)$. By Part (a) of Exercise 1 ($n = k = 2 \implies \dim = 1$), $|00\rangle$ is the unique state stabilized by $\langle Z_1, Z_2 \rangle$. Conjugating by $H_1 H_2$ maps $Z_j \mapsto X_j$ and $|00\rangle \mapsto H|0\rangle \otimes H|0\rangle = |++\rangle$, preserving independence and uniqueness.
(b) By Exercise 1(b), $-Y \otimes Y = (X \otimes X)(Z \otimes Z) \in S$. Any group containing both $-Y \otimes Y$ and $+Y \otimes Y$ contains their product $(-Y \otimes Y)(Y \otimes Y) = -(Y^2 \otimes Y^2) = -I^{\otimes 2}$, violating the defining requirement $-I^{\otimes n} \notin S$ (any vector stabilized by both $+I$ and $-I$ satisfies $v = -v \implies v = 0$). $\square$
:::`,
    reflectionPrompts: [
      'Why does linear independence in F_2^{2n} automatically forbid any nontrivial generator product from equaling +I up to sign (leaving only ±I to exclude -I)?',
      'How does the trace identity dim(V_S) = 2^{n-k} explain why error-correcting codes fix k < n stabilizer generators to preserve a 2^{n-k}-dimensional code space?'
    ]
  },
  'L28-aaronson-gottesman-tableaux': {
    lemmaSection: String.raw`### Supporting Lemma: Invertibility of the Binary Symplectic Tableau Matrix

A valid Aaronson–Gottesman tableau packs $2n$ Pauli rows $(D_1, \dots, D_n; S_1, \dots, S_n)$ obeying canonical commutation brackets $[D_i, D_j] = [S_i, S_j] = 0$ and $[D_i, S_j] = 0$ ($i \neq j$), $D_i S_i = -S_i D_i$. That condition alone forces the $2n$ binary row vectors to span the entire phase space $\mathbb{F}_2^{2n}$.

:::lemma Dual Symplectic Brackets Force Linear Independence of All $2n$ Rows

Let $v(D_1), \dots, v(D_n), v(S_1), \dots, v(S_n) \in \mathbb{F}_2^{2n}$ satisfy the Aaronson–Gottesman commutation matrix
$$
\langle v(S_i), v(S_j) \rangle_s = 0, \qquad \langle v(D_i), v(D_j) \rangle_s = 0, \qquad \langle v(D_i), v(S_j) \rangle_s = \delta_{ij}
$$
for all $1 \le i, j \le n$. Then the $2n$ vectors $\{v(D_1), \dots, v(D_n), v(S_1), \dots, v(S_n)\}$ are linearly independent over $\mathbb{F}_2$, hence form a symplectic basis of $\mathbb{F}_2^{2n}$.

:::proof

Suppose a linear combination over $\mathbb{F}_2$ vanishes:
$$
w := \sum_{j=1}^n \alpha_j v(D_j) + \sum_{j=1}^n \beta_j v(S_j) = 0 \in \mathbb{F}_2^{2n}, \qquad \alpha_j, \beta_j \in \mathbb{F}_2.
$$
Fix any index $i \in \{1, \dots, n\}$. Taking the symplectic inner product of $w$ with $v(S_i)$ and using bilinearity over $\mathbb{F}_2$ gives
$$
0 = \langle w, v(S_i) \rangle_s = \sum_{j=1}^n \alpha_j \langle v(D_j), v(S_i) \rangle_s + \sum_{j=1}^n \beta_j \langle v(S_j), v(S_i) \rangle_s = \sum_{j=1}^n \alpha_j \delta_{ji} + 0 = \alpha_i.
$$
Symmetrically, taking the symplectic inner product of $w$ with $v(D_i)$ gives
$$
0 = \langle w, v(D_i) \rangle_s = \sum_{j=1}^n \alpha_j \langle v(D_j), v(D_i) \rangle_s + \sum_{j=1}^n \beta_j \langle v(S_j), v(D_i) \rangle_s = 0 + \sum_{j=1}^n \beta_j \delta_{ij} = \beta_i.
$$
Since $\alpha_i = \beta_i = 0$ for every $i \in \{1, \dots, n\}$, the $2n$ rows are linearly independent in the $2n$-dimensional space $\mathbb{F}_2^{2n}$, hence form a full basis! $\square$

:::

:::`,
    exercise: String.raw`Analyze and construct valid Aaronson–Gottesman tableaux and dual Pauli decompositions.

**Exercise 1 — Explicit $4 \times 5$ Tableau Construction for $|++\rangle$ and Dual Proof.**
(a) Construct the full $4 \times 5$ Aaronson–Gottesman tableau ($D_1, D_2, S_1, S_2$ with sign bits $r_i$) for $|++\rangle = H_1 H_2 |00\rangle$.
(b) Prove directly from the symplectic bilinear form $\omega$ (L18) that $\omega(D_i, S_j) = \delta_{ij}$, $\omega(D_1, D_2) = 0$, and $\omega(S_1, S_2) = 0$.

:::hint
Starting from the computational identity tableau ($D_j = X_j, S_j = Z_j$), apply Hadamard $H_1 H_2$ which swaps $X_j \leftrightarrow Z_j$ with $r = 0$.
:::

:::solution
**Formal Proof.**
(a) For $|00\rangle$, $D_1 = X_1$, $D_2 = X_2$, $S_1 = Z_1$, $S_2 = Z_2$. Applying $H_1 H_2$ conjugates $H X H = Z$ and $H Z H = X$ with zero sign flips, giving $D_1 = Z_1, D_2 = Z_2, S_1 = X_1, S_2 = X_2$. In $(x_1, x_2 \mid z_1, z_2 \mid r)$ columns:
$$
T(|++\rangle) = \begin{pmatrix}
0 & 0 & 1 & 0 & 0 \\
0 & 0 & 0 & 1 & 0 \\
1 & 0 & 0 & 0 & 0 \\
0 & 1 & 0 & 0 & 0
\end{pmatrix}.
$$
(b) Compute $\omega(u, v) = x^{(u)} \cdot z^{(v)} + z^{(u)} \cdot x^{(v)} \pmod 2$:
- Between destabilizers $v(D_1) = (0,0\mid 1,0)$ and $v(D_2) = (0,0\mid 0,1)$: both $x$-halves are $0$, so $\omega(D_1, D_2) = 0$.
- Between stabilizers $v(S_1) = (1,0\mid 0,0)$ and $v(S_2) = (0,1\mid 0,0)$: both $z$-halves are $0$, so $\omega(S_1, S_2) = 0$.
- Across $D_i, S_j$: $\omega(D_i, S_j) = e_i \cdot e_j + 0 = \delta_{ij} \pmod 2$.
Hence all canonical Aaronson–Gottesman symplectic brackets hold identically. $\square$
:::

**Exercise 2 — Explicit Symplectic Expansion Formula in a Tableau Basis.**
Let $(D_1, \dots, D_n, S_1, \dots, S_n)$ be any valid tableau. Prove cleanly that every Pauli vector $v \in \mathbb{F}_2^{2n}$ has the unique coordinate expansion
$$
v = \sum_{i=1}^n \langle v(S_i), v \rangle_s\, v(D_i) + \sum_{i=1}^n \langle v(D_i), v \rangle_s\, v(S_i),
$$
and deduce that $P(v)$ commutes with every stabilizer $S_1, \dots, S_n$ if and only if $v \in \operatorname{span}_{\mathbb{F}_2}\{v(S_1), \dots, v(S_n)\}$.

:::hint
Take $v = \sum_j \alpha_j v(D_j) + \sum_j \beta_j v(S_j)$ (which exists by the Supporting Lemma!) and apply $\langle v(S_i), \cdot \rangle_s$ and $\langle v(D_i), \cdot \rangle_s$.
:::

:::solution
**Formal Proof.**
By the Supporting Lemma, $\{v(D_1), \dots, v(D_n), v(S_1), \dots, v(S_n)\}$ is a basis of $\mathbb{F}_2^{2n}$, so any $v \in \mathbb{F}_2^{2n}$ admits unique coefficients $\alpha_j, \beta_j \in \mathbb{F}_2$ such that $v = \sum_{j=1}^n \alpha_j v(D_j) + \sum_{j=1}^n \beta_j v(S_j)$. Computing the inner products against basis elements using the canonical brackets gives
$$
\langle v(S_i), v \rangle_s = \sum_{j=1}^n \alpha_j \langle v(S_i), v(D_j) \rangle_s + 0 = \alpha_i, \qquad \langle v(D_i), v \rangle_s = 0 + \sum_{j=1}^n \beta_j \langle v(D_i), v(S_j) \rangle_s = \beta_i.
$$
Substituting $\alpha_i, \beta_i$ yields the explicit formula. In particular, $P(v)$ commutes with every stabilizer $S_i$ iff $\langle v(S_i), v \rangle_s = 0$ for all $i = 1, \dots, n$, which holds iff $\alpha_1 = \dots = \alpha_n = 0$, i.e., $v = \sum_{i=1}^n \beta_i v(S_i) \in \operatorname{span}\{v(S_1), \dots, v(S_n)\}$. $\square$
:::`,
    reflectionPrompts: [
      'Why is computing the coefficients of v in a tableau basis an O(n^2) inner-product dot rather than O(n^3) Gaussian elimination?',
      'Notice how Destabilizers act as the exact dual vectors measuring whether an operator anticommutes with each Stabilizer.'
    ]
  },
  'L29-tableau-gate-updates': {
    lemmaSection: String.raw`### Supporting Lemma: Algebraic Soundness of Single-Row Sign Updates

Every Pauli row $R_i = (-1)^{r_i} P(x_i, z_i)$ uses the convention $Y = i X Z$ on each wire, i.e., $P(x, z) = \bigotimes_{q} i^{x_q z_q} X^{x_q} Z^{z_q}$. Proving exactness of the Aaronson–Gottesman bit rules reduces to checking how $H, S$, and $\mathrm{CNOT}$ conjugate individual wire factors and accumulate $(-1)$ factors in $r_i$.

:::lemma Exact Sign-Bit Formula on Single-Qubit Wires Under $H, S$, and $\mathrm{CNOT}$

Let $x, z, x_c, z_c, x_t, z_t \in \{0, 1\}$. On the Hermitian single-qubit wire operator $P(x, z) = i^{xz} X^x Z^z$:
1. $H P(x, z) H^\dagger = (-1)^{xz} P(z, x)$.
2. $S P(x, z) S^\dagger = (-1)^{xz} P(x, x \oplus z)$.
3. $\mathrm{CNOT}_{c \to t} (P(x_c, z_c) \otimes P(x_t, z_t)) \mathrm{CNOT}_{c \to t}^\dagger = (-1)^{x_c z_t (x_t \oplus z_c \oplus 1)} P(x_c, z_c \oplus z_t) \otimes P(x_c \oplus x_t, z_t)$.

:::proof

Evaluate over all bit tuples cleanly:
1. Check all 4 pairs $(x, z) \in \{0, 1\}^2$: $(0, 0) \mapsto I$ ($xz=0$); $(1, 0): H X H = Z = P(0, 1)$ ($xz=0$); $(0, 1): H Z H = X = P(1, 0)$ ($xz=0$); $(1, 1): H Y H = H(iXZ)H = i Z X = -i X Z = -Y = (-1)^{1\cdot 1} P(1, 1)$. All 4 match $(-1)^{xz} P(z, x)$.
2. Check all 4 pairs: $(0, 0) \mapsto I$; $(0, 1): S Z S^\dagger = Z = P(0, 1)$ ($xz=0$); $(1, 0): S X S^\dagger = Y = P(1, 1)$ ($xz=0$); $(1, 1): S Y S^\dagger = -X = (-1)^{1\cdot 1} P(1, 0)$ because $S(iXZ)S^\dagger = i Y Z = i(iXZ)Z = -X$. All 4 match $(-1)^{xz} P(x, x \oplus z)$.
3. Expand $P(x_c, z_c) \otimes P(x_t, z_t) = i^{x_c z_c + x_t z_t} X_c^{x_c} Z_c^{z_c} X_t^{x_t} Z_t^{z_t}$. Conjugating by $\mathrm{CNOT}_{c \to t}$ replaces $X_c \mapsto X_c X_t$, $Z_c \mapsto Z_c$, $X_t \mapsto X_t$, $Z_t \mapsto Z_c Z_t$, giving
$$
i^{x_c z_c + x_t z_t} X_c^{x_c} X_t^{x_c} Z_c^{z_c} X_t^{x_t} Z_c^{z_t} Z_t^{z_t}.
$$
Moving $Z_c^{z_c}$ past $X_t^{x_c}$ and $Z_c^{z_t}$ past $X_t^{x_t}$ costs zero sign because operators on distinct wires commute, while within each wire $X^2 = Z^2 = I$ gives $X_t^{x_c} X_t^{x_t} = X_t^{x_c \oplus x_t}$ and $Z_c^{z_c} Z_c^{z_t} = Z_c^{z_c \oplus z_t}$. Hence the operator product equals $i^{x_c z_c + x_t z_t} (X_c^{x_c} Z_c^{z_c \oplus z_t} \otimes X_t^{x_c \oplus x_t} Z_t^{z_t})$. Comparing the prefactor exponent $x_c z_c + x_t z_t$ against the target definition $P(x_c, z_c \oplus z_t) \otimes P(x_c \oplus x_t, z_t) = i^{x_c (z_c \oplus z_t) + (x_c \oplus x_t) z_t} (X_c^{x_c} Z_c^{z_c \oplus z_t} \otimes X_t^{x_c \oplus x_t} Z_t^{z_t})$ using the integer identity $a \oplus b = a + b - 2ab$ for $a, b \in \{0, 1\}$, the phase exponent difference $\Delta = [x_c z_c + x_t z_t] - [x_c (z_c + z_t - 2z_c z_t) + (x_c + x_t - 2x_c x_t) z_t] \pmod 4$ evaluates to:
$$
\Delta = 2 x_c z_t (x_t + z_c - 1) \equiv 2 x_c z_t (x_t \oplus z_c \oplus 1) \pmod 4.
$$
Since $i^2 = -1$, multiplying by $i^\Delta$ produces $(-1)^{x_c z_t (x_t \oplus z_c \oplus 1)}$. $\square$

:::

:::`,
    exercise: String.raw`Trace exact Aaronson–Gottesman tableau updates and prove group-homomorphic consistency.

**Exercise 1 — Bell State Evolution Under Phase Gate $S_1$ via Bit-Update Formulas.**
Start from the Bell state $|\Phi^+\rangle = \mathrm{CNOT}_{1\to 2} H_1 |00\rangle$.
(a) Write down the $4 \times 5$ tableau $T(|\Phi^+\rangle)$ and explicitly apply the Aaronson–Gottesman bit-update formulas for $S_2$ (representing $I \otimes S$ acting on wire $2$, and symmetrically verify $S_1$ on wire $1$).
(b) Prove directly from the statevector $|\psi'\rangle = (I \otimes S)|\Phi^+\rangle = \frac{1}{\sqrt{2}}(|00\rangle + i|11\rangle)$ that the resulting stabilizer generators both fix $|\psi'\rangle$ with eigenvalue $+1$.

:::hint
In $T(|\Phi^+\rangle)$, $S_1 = X_1 X_2$ and $S_2 = Z_1 Z_2$, while $D_1 = Z_1$ and $D_2 = X_2$. Apply $r_i \leftarrow r_i \oplus (x_{ia} z_{ia})$, $z_{ia} \leftarrow z_{ia} \oplus x_{ia}$ on the $S$-acted wire!
:::

:::solution
**Formal Proof.**
(a) Under $H_1 |00\rangle \mapsto |+0\rangle$, $(D_1, D_2, S_1, S_2) = (Z_1, X_2, X_1, Z_2)$. Under $\mathrm{CNOT}_{1 \to 2}$, all $r$ stay $0$ and $(D_1, D_2, S_1, S_2) = (Z_1, X_2, X_1 X_2, Z_1 Z_2)$.
Now apply $S_2$ (Phase gate on wire $2$, representing $I \otimes S$):
- On $D_1 = Z_1$: $(x_{12}, z_{12}) = (0, 0)$, unchanged ($Z_1$).
- On $D_2 = X_2$: $(x_{22}, z_{22}) = (1, 0)$, so $r_2 \leftarrow 0 \oplus (1\cdot 0) = 0$ and $z_{22} \leftarrow 0 \oplus 1 = 1$, giving $Y_2$.
- On $S_1 = X_1 X_2$: $(x_{32}, z_{32}) = (1, 0)$, so $r_3 \leftarrow 0 \oplus (1\cdot 0) = 0$ and $z_{32} \leftarrow 0 \oplus 1 = 1$, giving $X_1 Y_2 = X \otimes Y$.
- On $S_2 = Z_1 Z_2$: $(x_{42}, z_{42}) = (0, 1)$, so $r_4 \leftarrow 0 \oplus 0 = 0$ and $z_{42} \leftarrow 1 \oplus 0 = 1$, unchanged ($Z_1 Z_2$).

(b) Compute action on $|\psi'\rangle = (I \otimes S)|\Phi^+\rangle = \frac{1}{\sqrt{2}}(|00\rangle + i|11\rangle)$:
- $(Z \otimes Z)|\psi'\rangle = \frac{1}{\sqrt{2}}(|00\rangle + i(-1)(-1)|11\rangle) = |\psi'\rangle$.
- Recall $Y|0\rangle = i|1\rangle$ and $Y|1\rangle = -i|0\rangle$. Hence $(X \otimes Y)|\psi'\rangle = \frac{1}{\sqrt{2}}(X|0\rangle \otimes Y|0\rangle + i X|1\rangle \otimes Y|1\rangle) = \frac{1}{\sqrt{2}}(|1\rangle \otimes i|1\rangle + i|0\rangle \otimes (-i|0\rangle)) = \frac{1}{\sqrt{2}}(i|11\rangle + |00\rangle) = |\psi'\rangle$.
Since $(X \otimes Y)$ and $(Z \otimes Z)$ are independent and commute, the updated tableau specifies $(I \otimes S)|\Phi^+\rangle$ uniquely. $\square$
:::

**Exercise 2 — Proof That CNOT Update Preserves All Canonical Tableau Symplectic Brackets.**
Let $T$ satisfy $\langle v(S_i), v(S_j) \rangle_s = 0$, $\langle v(D_i), v(D_j) \rangle_s = 0$, and $\langle v(D_i), v(S_j) \rangle_s = \delta_{ij}$. Using the $4 \times 4$ matrix representation $F_{\mathrm{CNOT}}$ on wires $(c, t)$, prove algebraically that $\langle F_{\mathrm{CNOT}} u, F_{\mathrm{CNOT}} w \rangle_s = \langle u, w \rangle_s$ for all $u, w \in \mathbb{F}_2^{2n}$, hence any gate update preserves tableau validity.

:::hint
Check preservation on wires $c, t$ directly: $(x_c, x_t \oplus x_c, z_c \oplus z_t, z_t)$ plugged into $x'_c z'_c + x'_t z'_t$ modulo $2$.
:::

:::solution
**Formal Proof.**
Any two rows $u, w \in \mathbb{F}_2^{2n}$ are untouched outside wires $c, t$, so it suffices to check the $(c, t)$-contribution $x_c^{(u)} z_c^{(w)} + z_c^{(u)} x_c^{(w)} + x_t^{(u)} z_t^{(w)} + z_t^{(u)} x_t^{(w)} \pmod 2$. Under $F_{\mathrm{CNOT}}$:
$x'_c = x_c$, $x'_t = x_t \oplus x_c$, $z'_c = z_c \oplus z_t$, and $z'_t = z_t$. Expand over $\mathbb{F}_2$:
$$
\begin{aligned}
x_c^{(u)}(z_c^{(w)} + z_t^{(w)}) + (z_c^{(u)} + z_t^{(u)}) x_c^{(w)} + (x_t^{(u)} + x_c^{(u)}) z_t^{(w)} + z_t^{(u)}(x_t^{(w)} + x_c^{(w)}) \\
= \bigl(x_c^{(u)} z_c^{(w)} + z_c^{(u)} x_c^{(w)} + x_t^{(u)} z_t^{(w)} + z_t^{(u)} x_t^{(w)}\bigr) + 2\bigl(x_c^{(u)} z_t^{(w)} + z_t^{(u)} x_c^{(w)}\bigr).
\end{aligned}
$$
Modulo $2$, the $2(\cdots)$ cross-term vanishes identically! Hence $F_{\mathrm{CNOT}} \in \mathrm{Sp}(2n, \mathbb{F}_2)$ preserves every pairwise symplectic inner product $\langle \cdot, \cdot \rangle_s$, preserving tableau validity automatically across all gate updates. $\square$
:::`,
    reflectionPrompts: [
      'Why was it crucial that the cross term 2(x_c z_t + z_t x_c) vanished modulo 2 in CNOT preservation, whereas the i-phase exponent only vanished modulo 4?',
      'Notice how updating just one gate touches only two columns (x_a, z_a or c, t) across all 2n rows—this makes each gate cost O(n) bit flips instead of exponential O(2^n).'
    ]
  },
  'L30-stabilizer-measurement-algorithm': {
    lemmaSection: String.raw`### Supporting Lemma: Unique Anticommuting Pivot Reduction via Row Multiplication

When measuring $Z_a$ in Case 1 ($x_{S_p, a} = 1$ for at least one stabilizer row $S_p$), the Aaronson–Gottesman algorithm multiplies every other anticommuting row $R_i$ ($i \neq p$, $x_{R_i, a} = 1$) by $S_p$. Doing so isolates anticommutation onto the single pivot row $S_p$ without changing the stabilized subgroup $S$!

:::lemma Pivot Row Elimination Preserves Stabilizer Subgroup and Canonical Brackets

Suppose $S_p$ anticommutes with $Z_a$ ($x_{S_p, a} = 1$). Replace every other stabilizer $S_j \leftarrow S_j S_p$ (when $x_{S_j, a} = 1$, $j \neq p$) and every destabilizer $D_j \leftarrow D_j S_p$ (when $x_{D_j, a} = 1$, using a dedicated replacement rule or $D_p \leftarrow S_p$, $S_p \leftarrow (-1)^b Z_a$). Before replacing $S_p$ itself, the pre-collapse group generated by $\{S_1, \dots, S_n\}$ is identical, every $S_j$ ($j \neq p$) now commutes with $Z_a$, and all destabilizer brackets $\langle v(D_j), v(S_k) \rangle_s = \delta_{jk}$ ($j \neq p, k \neq p$) remain invariant!

:::proof

Because row multiplication multiplies $S_j$ ($j \neq p$) by a group element $S_p \in \langle S_1, \dots, S_n \rangle$ and never alters $S_p$ itself, the inverse operation $S_j \mapsto S_j S_p^{-1} = S_j S_p$ recovers the old generators, so the generated stabilizer group $S$ is unchanged! On wire $a$, $x_{(S_j S_p), a} = x_{S_j, a} \oplus x_{S_p, a} = 1 \oplus 1 = 0$, so every $S_j$ ($j \neq p$) now commutes with $Z_a$.
For canonical brackets after $D_p \leftarrow S_p$ and $S_p^{\text{new}} = (-1)^b Z_a$:
- For $j \neq p, k \neq p$: both updated $S_k$ and $D_j$ equal $S_k^{\text{old}} (S_p)^c$ and $D_j^{\text{old}} (S_p)^d$ ($c, d \in \{0, 1\}$). Because $[S_p, S_k^{\text{old}}] = 0$ and $[S_p, D_j^{\text{old}}] = 0$ ($j \neq p$!), all $(S_k, S_\ell)$, $(D_j, D_\ell)$, and $(D_j, S_k)$ brackets for $j, k \neq p$ remain unchanged!
- For $p$ vs $k \neq p$: $\langle v(S_p^{\text{new}}), v(S_k) \rangle_s = \langle v(Z_a), v(S_k) \rangle_s = x_{S_k, a} = 0$ (since $S_k$ was cleared!), and $\langle v(S_p^{\text{new}}), v(D_k) \rangle_s = x_{D_k, a} = 0$ (for $k \neq p$ cleared too!). Also $\langle v(D_p^{\text{new}}), v(S_k) \rangle_s = \langle v(S_p^{\text{old}}), v(S_k) \rangle_s = 0$, while $\langle v(D_p^{\text{new}}), v(D_k) \rangle_s = \langle v(S_p^{\text{old}}), v(D_k) \rangle_s = 0$ ($k \neq p$), and finally $\langle v(D_p^{\text{new}}), v(S_p^{\text{new}}) \rangle_s = \langle v(S_p^{\text{old}}), v(Z_a) \rangle_s = x_{S_p, a} = 1$. Thus all $2n \times 2n$ brackets remain canonical! $\square$

:::

:::`,
    exercise: String.raw`Analyze random vs. deterministic projective measurements on explicit stabilizer tableaux.

**Exercise 1 — Case Identification ($|00\rangle$ vs. $|+0\rangle$) and Post-Measurement Collapse.**
(a) Determine formally whether measuring $Z_1$ on $|00\rangle$ is Case 1 (random) or Case 2 (deterministic), and prove its outcome using the deterministic scratch-accumulator reconstruction.
(b) Determine whether measuring $Z_1$ on $|+0\rangle = H_1 |00\rangle$ is Case 1 or Case 2, trace the Case 1 tableau update on $T(|+0\rangle)$ when outcome $Z_1 = -1$ ($b = 1$) occurs, and prove the final state is $|10\rangle$.

:::hint
Write $T(|00\rangle)$ ($S_1 = Z_1, S_2 = Z_2$) and $T(|+0\rangle)$ ($D_1 = Z_1, D_2 = X_2, S_1 = X_1, S_2 = Z_2$). Inspect bit $x_{S_i, 1}$!
:::

:::solution
**Formal Proof.**
(a) For $|00\rangle$, stabilizers are $S_1 = Z_1, S_2 = Z_2$ and destabilizers are $D_1 = X_1, D_2 = X_2$. Both stabilizers have $x_{S_1, 1} = x_{S_2, 1} = 0$, so NO stabilizer row anticommutes with $Z_1$: **Case 2 (deterministic)**.
To extract $+Z_1$ or $-Z_1$, search destabilizers for $x_{D_i, 1} = 1$: only $i = 1$ ($D_1 = X_1$) has $x_{D_1, 1} = 1$. Initialize scratch accumulator $A = I$ ($r_{\text{scratch}} = 0$) and multiply in $S_1 = Z_1$, yielding $A = Z_1$ with sign bit $r_{\text{scratch}} = 0$, so the measurement outcome is $b = 0$ (eigenvalue $+1$) with probability $1$.

(b) For $|+0\rangle = H_1 |00\rangle$, $(D_1, D_2, S_1, S_2) = (Z_1, X_2, X_1, Z_2)$. Checking column $x_{\cdot, 1}$ of stabilizers gives $x_{S_1, 1} = 1$ (since $S_1 = X_1$) and $x_{S_2, 1} = 0$: **Case 1 (random, probability $1/2$ each)** with unique pivot $p = 1$.
When outcome $b = 1$ ($-1$ eigenvalue) is drawn:
1. Multiply any other rows with $x_{R_i, 1} = 1$ by $S_1$: here $x_{D_1, 1} = x_{D_2, 1} = x_{S_2, 1} = 0$, so no other rows need clearing.
2. Copy $D_1^{\text{new}} \leftarrow S_1^{\text{old}} = X_1$.
3. Set $S_1^{\text{new}} \leftarrow (-1)^1 Z_1 = -Z_1$.
The updated stabilizers are $\langle -Z_1, Z_2 \rangle$. Since $(-Z_1)|10\rangle = -(-1)|10\rangle = |10\rangle$ and $Z_2|10\rangle = (+1)|10\rangle$, by L27 uniqueness the collapsed state is $|10\rangle$. $\square$
:::

**Exercise 2 — Proof of the $1/2$ Probability Law for Anticommuting Paulis.**
Let $|\psi\rangle$ be any normalized state stabilized by $P \in \mathcal{P}_n$ ($P|\psi\rangle = |\psi\rangle$), and let $Q \in \mathcal{P}_n$ be a Hermitian Pauli ($Q^2 = I$) satisfying $P Q = -Q P$. Prove directly from inner products (using the spectral projectors $\Pi_{\pm} = \frac{I \pm Q}{2}$) that measuring $Q$ on $|\psi\rangle$ gives outcomes $+1$ and $-1$ with probability *exactly* $1/2$ each!

:::hint
Compute $\langle \psi | Q | \psi \rangle = \langle \psi | P^\dagger Q P | \psi \rangle$ using $P Q P = -Q$.
:::

:::solution
**Formal Proof.**
Since $P$ is Hermitian and unitary ($P^2 = I$) with $P|\psi\rangle = |\psi\rangle$, and $P Q = -Q P \implies P Q P = -Q$, evaluate the expectation value $\langle \psi | Q | \psi \rangle$:
$$
\langle \psi | Q | \psi \rangle = \langle P\psi | Q | P\psi \rangle = \langle \psi | P Q P | \psi \rangle = -\langle \psi | Q | \psi \rangle.
$$
Therefore $2\langle \psi | Q | \psi \rangle = 0 \implies \langle \psi | Q | \psi \rangle = 0$.
By Born's rule on the orthogonal eigenprojectors $\Pi_\pm = \frac{I \pm Q}{2}$ of $Q$:
$$
\Pr(Q = \pm 1) = \langle \psi | \Pi_\pm | \psi \rangle = \frac{\langle \psi | I | \psi \rangle \pm \langle \psi | Q | \psi \rangle}{2} = \frac{1 \pm 0}{2} = \frac{1}{2}. \quad \square
$$
:::`,
    reflectionPrompts: [
      'Notice how Exercise 2 proves P(Q=+1) = P(Q=-1) = 1/2 in two lines for ANY operator Q anticommuting with ANY symmetry P of |psi>!',
      'Why does deterministic measurement (Case 2) reconstruct ±Z_a from S_i weighted precisely by x_{D_i, a}?'
    ]
  },
  'L31-gottesman-knill-theorem': {
    lemmaSection: String.raw`### Supporting Lemma: Polynomial Multi-Qubit Pauli Measurement Reduction

The Gottesman–Knill theorem handles arbitrary multi-qubit Hermitian Pauli measurements $P \in \mathcal{P}_n$ in addition to single-qubit $Z_a$ measurements by compiling any non-identity Pauli $P$ into a single-qubit $Z_1$ measurement via $O(n)$ Clifford gates.

:::lemma $O(n)$-Gate Clifford Reduction of Any Hermitian Pauli Measurement to $Z_1$

For any non-identity Hermitian Pauli string $P = (-1)^s \bigotimes_{j=1}^n P_j$ ($P_j \in \{I, X, Y, Z\}$, $P \neq \pm I^{\otimes n}$), there exists an explicit Clifford circuit $C$ containing at most $O(n)$ single-qubit Cliffords ($H, S$) and $\mathrm{CNOT}$ gates such that $C P C^\dagger = (-1)^s Z_1$.

:::proof

Let $A = \{j \in \{1, \dots, n\} : P_j \neq I\}$ be the nonempty support of $P$ ($1 \le |A| \le n$).
1. **Align every active tensor factor to $Z$:** For each $j \in A$: if $P_j = Z$ apply $I$; if $P_j = X$ apply $H_j$ ($H X H^\dagger = Z$); if $P_j = Y$ apply $H_j S_j^\dagger$ (since $S = \operatorname{diag}(1, i)$ gives $S^\dagger Y S = \begin{pmatrix}1&0\\0&-i\end{pmatrix}\begin{pmatrix}0&-i\\i&0\end{pmatrix}\begin{pmatrix}1&0\\0&i\end{pmatrix} = \begin{pmatrix}0&1\\1&0\end{pmatrix} = X$, hence $(H S^\dagger) Y (S H) = H X H = Z$). Using $V = \bigotimes_{j \in A} V_j$ (at most $2n$ single-qubit gates), $V P V^\dagger = (-1)^s \bigotimes_{j \in A} Z_j$.
2. **Fold multi-qubit $Z$-parity onto one qubit:** Pick an anchor $a_0 \in A$ (say $\min A$). For each remaining $j \in A \setminus \{a_0\}$, apply $\mathrm{CNOT}_{j \to a_0}$, which conjugates $Z_j Z_{a_0} \mapsto Z_j (Z_j Z_{a_0}) = Z_{a_0}$ while leaving all $Z_k$ ($k \neq a_0$) untouched! Multiplying those $|A| - 1 \le n - 1$ CNOTs reduces the tensor product to $(-1)^s Z_{a_0}$.
3. **Swap anchor $a_0$ to wire $1$:** If $a_0 \neq 1$, apply at most $3$ CNOTs for $\mathrm{SWAP}(a_0, 1)$, sending $(-1)^s Z_{a_0} \mapsto (-1)^s Z_1$.
The total gate count is at most $2n + (n - 1) + 3 = O(n)$; measuring $Z_1$ and applying $C^\dagger$ leaves the exact Born probabilities and collapsed post-measurement state of measuring $P$. $\square$

:::

:::`,
    exercise: String.raw`Prove complexity bounds and resource scaling for large-scale stabilizer simulation.

**Exercise 1 — Tight $O(gn + mn^2)$ Runtime Proof of Gottesman–Knill.**
Consider an adaptive stabilizer circuit on $n$ qubits initialized in $|0\rangle^{\otimes n}$, applying $g$ Clifford gates ($H, S, \mathrm{CNOT}$) and $m$ single-qubit $Z$ measurements (plus classical adaptive control in $O(1)$ per outcome). Prove carefully that the total classical bit complexity is $O(gn + mn^2)$ (and $O(n^2)$ bits of memory).

:::hint
Charge each Clifford gate $O(n)$ row updates across $2n$ rows, and charge each measurement $O(n^2)$ row-XOR operations (up to $2n$ rows each costing $O(n)$ bits).
:::

:::solution
**Formal Proof.**
1. *Memory:* The tableau holds $2n$ rows of $2n + 1$ bits (destabilizers and stabilizers), totaling $2n(2n + 1) = 4n^2 + 2n = O(n^2)$ bits.
2. *Initialization:* Preparing $|0\rangle^{\otimes n}$ writes $2n \times 2n$ diagonal identity blocks in $O(n^2)$ bit writes (absorbed into $O(n^2)$ for $m \ge 1$ or sparse tracking).
3. *Clifford gates ($g$ steps):* Each gate ($H_a, S_a, \mathrm{CNOT}_{a\to b}$) touches only $1$ or $2$ columns per row across $2n$ rows, requiring $O(1)$ bit operations per row and hence $O(n)$ bit operations per gate: total $O(gn)$ over $g$ gates.
4. *Measurements ($m$ steps):* For $Z_a$, scanning column $x_{\cdot, a}$ takes $O(n)$ time. In Case 1 (random), at most $2n - 1$ row multiplications occur, each XORing two length-$(2n+1)$ rows plus computing one inner phase sum in $O(n)$ time, costing $O(n^2)$ bit operations total per measurement. In Case 2 (deterministic), at most $n$ stabilizer rows are XORed into the scratch accumulator, again costing $O(n^2)$ bit operations. Multiplying by $m$ measurements gives $O(mn^2)$, totaling $O(gn + mn^2)$ bit operations overall. $\square$
:::

**Exercise 2 — GHZ Stabilizer Generators, Memory Calculation, and Multi-Shot Sampling Distinction.**
(a) Write down a complete independent set of $n$ stabilizer generators for the $n$-qubit GHZ state $|\mathrm{GHZ}_n\rangle = \frac{1}{\sqrt{2}}(|0\dots 0\rangle + |1\dots 1\rangle)$ ($n \ge 2$), explicitly verify $n = 3$, and prove they commute, are independent, and uniquely fix $|\mathrm{GHZ}_n\rangle$.
(b) Calculate the exact memory in bytes and megabytes ($\text{MB} = 10^6\text{ B}$) for a $2{,}000$-qubit Aaronson–Gottesman tableau, and explain carefully why a *single* $n$-qubit tableau represents $1$ conditional shot trajectory rather than storing all $2^n$ joint outcome weights simultaneously.

:::hint
Try $g_1 = X^{\otimes n}$ and $g_j = Z_{j-1} Z_j$ for $j = 2, \dots, n$. Why does $X^{\otimes n}$ commute with $Z_{j-1} Z_j$? Notice an even number ($2$) of intersecting wires flips sign twice: $(-1)^2 = +1$!
:::

:::solution
**Formal Proof.**
(a) Choose $S_{\mathrm{GHZ}} = \langle X_1 X_2 \cdots X_n,\; Z_1 Z_2,\; Z_2 Z_3,\; \dots,\; Z_{n-1} Z_n \rangle$. For $n = 3$, the three generators are $X_1 X_2 X_3$, $Z_1 Z_2$, and $Z_2 Z_3$.
- *Commutation:* All $Z_{j-1} Z_j$ pairwise commute. Each $Z_{j-1} Z_j$ overlaps with $X^{\otimes n}$ on *two* wires $\{j-1, j\}$, so $\langle v(X^{\otimes n}), v(Z_{j-1} Z_j) \rangle_s = 1 + 1 \equiv 0 \pmod 2$.
- *Independence:* In $\mathbb{F}_2^{2n}$, $X^{\otimes n}$ is the sole generator with $x$-support; deleting it leaves $(Z_1 Z_2, \dots, Z_{n-1} Z_n)$ whose $z$-parts are rows of an $(n-1) \times n$ matrix in echelon form (pivots at $1, 2, \dots, n-1$), having rank $n - 1$. Thus total rank is $1 + (n - 1) = n$.
- *Verification:* On $|\mathrm{GHZ}_n\rangle$, $Z_{j-1} Z_j |0\dots 0\rangle = (+1)|0\dots 0\rangle$ and $Z_{j-1} Z_j |1\dots 1\rangle = (-1)(-1)|1\dots 1\rangle = |1\dots 1\rangle$, while $X^{\otimes n}$ exchanges $|0\dots 0\rangle \leftrightarrow |1\dots 1\rangle$. By uniqueness (L27), $|\mathrm{GHZ}_n\rangle$ is the unique stabilized state.

(b) At $n = 2{,}000$, the tableau matrix has $2n \times (2n + 1) = 4{,}000 \times 4{,}001 = 16{,}004{,}000$ bits. Dividing by $8$ bits/byte gives $2{,}000{,}500$ bytes $\approx 2.0005\,\text{MB}$. Notice that a single tableau executes *one* sampled measurement history (collapsing random Case 1 branches coin-by-coin) to produce *one* sample from the distribution; collecting $K$ independent shots runs $K$ independent measurement passes (or batches $K$ Pauli frames over a common reference tableau) rather than materializing the $2^{2000}$-entry probability vector. $\square$
:::`,
    reflectionPrompts: [
      'Why does packing rows into 64-bit CPU words shave a constant factor of 64 off row XOR operations without changing the asymptotic O(n^2) measurement bound?',
      'Which ingredient of quantum speedup (non-Clifford phases / magic) is deliberately absent from stabilizer circuits?'
    ]
  },
  'L32-magic-states-pauli-based-computation': {
    lemmaSection: String.raw`### Supporting Lemma: Adaptive $S$-Gate Phase Correction in $T$-Injection

The $T$-gate injection gadget measures the ancillary magic state $|A\rangle = T|+\rangle$ after entangling it with data qubit $|\psi\rangle$. Why does an outcome $m = 1$ impart an extra $S$ error that classical feedback fixes into exact $T|\psi\rangle$?

:::lemma Algebraic Branch Decomposition of the $\mathrm{CNOT}(|\psi\rangle \otimes T|+\rangle)$ Gadget

For any normalized qubit state $|\psi\rangle = a|0\rangle + b|1\rangle$ and magic state $|A\rangle = \frac{1}{\sqrt{2}}(|0\rangle + e^{i\pi/4}|1\rangle)$, applying $\mathrm{CNOT}_{\text{data}\to\text{anc}}$ yields
$$
\mathrm{CNOT}_{\text{data}\to\text{anc}}\bigl(|\psi\rangle \otimes |A\rangle\bigr) = \frac{1}{\sqrt{2}}\bigl(T|\psi\rangle\bigr) \otimes |0\rangle + \frac{e^{i\pi/4}}{\sqrt{2}}\bigl(S^\dagger T |\psi\rangle\bigr) \otimes |1\rangle.
$$

:::proof

Expand the input tensor product before CNOT:
$$
|\psi\rangle \otimes |A\rangle = \frac{1}{\sqrt{2}}\Bigl(a|00\rangle + a e^{i\pi/4}|01\rangle + b|10\rangle + b e^{i\pi/4}|11\rangle\Bigr).
$$
Applying $\mathrm{CNOT}_{\text{data}\to\text{anc}}$ preserves $|0\rangle$ control terms and flips the ancilla on $|1\rangle$ control terms ($|10\rangle \leftrightarrow |11\rangle$):
$$
\mathrm{CNOT}(|\psi\rangle \otimes |A\rangle) = \frac{1}{\sqrt{2}}\Bigl(a|00\rangle + a e^{i\pi/4}|01\rangle + b|11\rangle + b e^{i\pi/4}|10\rangle\Bigr).
$$
Group terms by the computational basis $|0\rangle_{\text{anc}}$ and $|1\rangle_{\text{anc}}$ of the ancilla:
- Coefficient of $|0\rangle_{\text{anc}}$: $\frac{1}{\sqrt{2}}\bigl(a|0\rangle + b e^{i\pi/4}|1\rangle\bigr) = \frac{1}{\sqrt{2}} T|\psi\rangle$.
- Coefficient of $|1\rangle_{\text{anc}}$: $\frac{1}{\sqrt{2}}\bigl(a e^{i\pi/4}|0\rangle + b|1\rangle\bigr) = \frac{e^{i\pi/4}}{\sqrt{2}}\bigl(a|0\rangle + b e^{-i\pi/4}|1\rangle\bigr)$.
Since $T = \operatorname{diag}(1, e^{i\pi/4})$ and $S^\dagger = \operatorname{diag}(1, -i) = \operatorname{diag}(1, e^{-i\pi/2})$, we compute $S^\dagger T = \operatorname{diag}(1, e^{-i\pi/4})$, matching $\frac{e^{i\pi/4}}{\sqrt{2}}(S^\dagger T|\psi\rangle) \otimes |1\rangle$ identically! Applying $S$ conditionally upon $m = 1$ cancels $S^\dagger$ ($S S^\dagger = I$), leaving $e^{i\pi/4} T|\psi\rangle$. $\square$

:::

:::`,
    exercise: String.raw`Prove branch probabilities, adaptive correction necessity, and gadget-based universality.

**Exercise 1 — Proof of Omitted-Correction Phase Error and Basis Blindness.**
Suppose during $T$-injection on $|\psi\rangle = a|0\rangle + b|1\rangle$, the ancilla yields $m = 1$, and the classical adaptive $S$ correction is *omitted*.
(a) Prove that the un-corrected post-measurement state differs from $T|\psi\rangle$ by the relative phase $e^{-i\pi/2} = -i$ on $|1\rangle$ (the $S^\dagger$ operator error).
(b) Prove rigorously that if $|\psi\rangle = |+\rangle$, computational-basis measurement probabilities $(p_0, p_1)$ cannot distinguish $T|+\rangle$ from $S^\dagger T|+\rangle$ (nor even $X$-basis expectations), whereas a $Y$-basis measurement succeeds cleanly with separation $\bigl|\langle T|+\rvert Y \lvert T|+\rangle - \langle T|+\rvert S Y S^\dagger \lvert T|+\rangle\bigr| = \sqrt{2}$.

:::hint
Compare $|\langle 0|S^\dagger T|+\rangle|^2$ vs $|\langle 1|S^\dagger T|+\rangle|^2$ magnitudes, check why $\langle X \rangle = 2\operatorname{Re}(\overline{\alpha}\beta)$ stays blind, and evaluate $\langle Y \rangle = 2\operatorname{Im}(\overline{\alpha}\beta)$!
:::

:::solution
**Formal Proof.**
(a) By the Supporting Lemma, projecting onto $|1\rangle_{\text{anc}}$ leaves $e^{i\pi/4} S^\dagger T|\psi\rangle$. Ignoring the global phase $e^{i\pi/4}$, comparing $S^\dagger T(a|0\rangle + b|1\rangle) = a|0\rangle + b e^{-i\pi/4}|1\rangle$ to $T|\psi\rangle = a|0\rangle + b e^{+i\pi/4}|1\rangle$ reveals that the $|1\rangle$ amplitude carries an extra factor $\frac{e^{-i\pi/4}}{e^{+i\pi/4}} = e^{-i\pi/2} = -i$, corresponding precisely to forgetting $S$ on the $|1\rangle$ component ($S^\dagger T$ instead of $T$).

(b) Specialize to $|\psi\rangle = |+\rangle$ ($a = b = 1/\sqrt{2}$). Then $|T|+\rangle = \frac{1}{\sqrt{2}}(|0\rangle + e^{i\pi/4}|1\rangle)$ and $|S^\dagger T|+\rangle = \frac{1}{\sqrt{2}}(|0\rangle + e^{-i\pi/4}|1\rangle)$. Both share identical computational-basis probabilities $p_0 = |1/\sqrt{2}|^2 = 1/2$ and $p_1 = |e^{\pm i\pi/4}/\sqrt{2}|^2 = 1/2$, so $Z$-basis histograms are identically $(1/2, 1/2)$.
In the $X$-basis, however, $\langle X \rangle = 2\operatorname{Re}(\overline{\alpha}\beta)$ gives:
- For $T|+\rangle$: $\langle X \rangle = \cos(\pi/4) = +1/\sqrt{2}$;
- For $S^\dagger T|+\rangle$: $\operatorname{Re}(e^{-i\pi/4}) = \cos(-\pi/4) = +1/\sqrt{2}$ as well because $\cos$ is even, so $X$-basis measurements give identical marginals too! Passing to the $Y$-basis ($\langle Y \rangle = 2\operatorname{Im}(\overline{\alpha}\beta)$) separates them maximally: $\langle Y \rangle_+ = \sin(\pi/4) = +1/\sqrt{2}$ for $T|+\rangle$ whereas $\langle Y \rangle_- = \sin(-\pi/4) = -1/\sqrt{2}$ for $S^\dagger T|+\rangle$, yielding $|\langle Y \rangle_+ - \langle Y \rangle_-| = \sqrt{2}$ (both $Z$ and $X$ are blind to complex conjugation $i \mapsto -i$, while $Y$ reverses sign). $\square$
:::

**Exercise 2 — Pushing Cliffords Past $T$ Into Pauli-Based Measurement Order.**
Suppose a circuit applies $C_0$, then $T_q$, then $C_1$ (where $C_0, C_1$ are Clifford). Using the $T$-gate injection identity with a magic state $|A\rangle$ on ancilla $a$ (replacing $T_q$ by CNOT/adaptive $S$ + $Z_a$ measurement), prove algebraically that commuting $C_1$ left past $Z_a$ transforms $Z_a$ into a multi-qubit Pauli measurement on $(q, a)$ with an adaptive Clifford feedback absorbed onto future Paulis.

:::hint
Express projective measurement $\Pi_{m} = \frac{I + (-1)^m P}{2}$ and use $C_1 \Pi_m C_1^\dagger = \frac{I + (-1)^m (C_1 P C_1^\dagger)}{2}$, noting $C_1 P C_1^\dagger \in \mathcal{P}$ since $C_1$ is Clifford!
:::

:::solution
**Formal Proof.**
Using $T$-injection, executing $T_q$ on wire $q$ followed by Clifford $C_1$ yields state $C_1 S_q^m \langle m |_a \mathrm{CNOT}_{q\to a}(|\psi\rangle \otimes |A\rangle_a)$ (ignoring global phase). Writing the circuit prior to final readout, push every Clifford unitary past earlier projective measurements step-by-step: every measurement projector $\Pi_P^{(m)} = \frac{I + (-1)^m P}{2}$ followed by any Clifford unitary $U_c$ satisfies
$$
U_c \Pi_P^{(m)} = \frac{I + (-1)^m (U_c P U_c^\dagger)}{2} U_c.
$$
Because $U_c$ belongs to the Clifford group $\mathcal{C}$, $P' = U_c P U_c^\dagger$ is again a Hermitian Pauli string in $\mathcal{P}$ (and $C_1 S_q^m$ acts as an adaptive Clifford frame depending on outcome $m$). Pushing all Clifford gates (including $\mathrm{CNOT}_{q\to a}$ and $C_1$) to the end converts $Z_a$ into an adaptive sequence of multi-qubit Pauli measurements on $(q, a)$ consuming $|A\rangle^{\otimes t}$. $\square$
:::`,
    reflectionPrompts: [
      'Notice how carefully checking X vs Y in Exercise 1 caught the even-symmetry cos(-pi/4) = cos(+pi/4) trap: Y is required to detect phase conjugation!',
      'Why does Pauli-Based Computation fix the classical simulation scaling squarely at 2^{O(t)} dependent ONLY on T-count t rather than total qubit count n?'
    ]
  },
  'L33-program-ir-routes': {
    lemmaSection: String.raw`### Supporting Lemma: Memory Scaling Separation Between Dense Kets and Tableaux

A compiler routing between simulator backends decides feasibility from exact byte budgets before running a shot. Quantifying when an Aaronson–Gottesman tableau beats a dense double-precision statevector provides an exact threshold for any $n$-qubit register.

:::lemma Exact Byte Dominance of Tableaux Over Dense Statevectors for $n \ge 12$

Let $M_{\mathrm{sv}}(n) = 16 \cdot 2^n$ bytes denote the memory of one complex128 dense statevector on $n$ qubits, and let $M_{\mathrm{tab}}(n) = 2n\lceil (2n + 1)/8 \rceil$ bytes (or bit-packed $\lceil 2n(2n+1)/8 \rceil$) denote an Aaronson–Gottesman tableau. Then for every $n \ge 12$, $M_{\mathrm{tab}}(n) < M_{\mathrm{sv}}(n)$—specifically $M_{\mathrm{sv}}(12) = 65{,}536$ B vs. $M_{\mathrm{tab}}(12) \le 96$ B—and for every $n \ge 30$, $M_{\mathrm{sv}}(n) > 17.1$ GB while $M_{\mathrm{tab}}(n) < 1$ KB.

:::proof

Evaluate the exact upper bound $M_{\mathrm{tab}}(n) \le 2n \cdot \frac{2n + 8}{8} = \frac{n(n+4)}{2}$ bytes (padding each row up to full bytes). At $n = 12$, $\frac{12 \cdot 16}{2} = 96$ B (in strict bit packing, $\lceil 24 \cdot 25 / 8 \rceil = 75$ B), whereas $M_{\mathrm{sv}}(12) = 16 \cdot 4096 = 65{,}536$ B, so $M_{\mathrm{tab}}(12) < M_{\mathrm{sv}}(12)$ holds strictly.
Proceed by induction on $n \ge 12$ (L71): assuming $\frac{n(n+4)}{2} < 16 \cdot 2^n$, compare the additive step against doubling: for $n \ge 12$,
$$
\frac{(n+1)(n+5)}{2} - \frac{n(n+4)}{2} = n + \frac{5}{2} < \frac{n(n+4)}{2} < 16 \cdot 2^n,
$$
hence $M_{\mathrm{tab}}(n + 1) < M_{\mathrm{tab}}(n) + M_{\mathrm{sv}}(n) < 2 M_{\mathrm{sv}}(n) = M_{\mathrm{sv}}(n + 1)$. Finally at $n = 30$, $M_{\mathrm{sv}}(30) = 16 \cdot 2^{30}\text{ B} = 16\text{ GiB} \approx 17.18\text{ GB}$, whereas $M_{\mathrm{tab}}(30) \le \frac{30 \cdot 34}{2} = 510\text{ B} < 10^3\text{ B}$. $\square$

:::

:::`,
    exercise: String.raw`Prove routing invariants, memory thresholds, and contract equivalence in simulation compilers.

**Exercise 1 — Byte-Budget Routing Selection and Exact Ratio at $n = 35$.**
Consider an IR program $(\mathcal{W}, \mathcal{O}, \mathcal{R})$ on $n = 35$ qubits composed exclusively of $H, S, \mathrm{CNOT}$ gates and $Z$-measurements ($t = 0$ non-Clifford gates) requesting $1{,}000$ independent samples.
(a) Prove cleanly why the dense statevector route fails eligibility under any sub-$500\text{ GiB}$ RAM host budget, whereas the Clifford tableau route succeeds.
(b) Compute the exact bit-packed size in bytes (and KB) of the $n = 35$ tableau and compare its ratio to $M_{\mathrm{sv}}(35) = 16 \cdot 2^{35}\text{ B}$.

:::hint
Note $2^{30}\text{ B} = 1\text{ GiB}$, so $16 \cdot 2^{35} = 512\text{ GiB}$! Meanwhile tableau uses $2n(2n+1)$ bits.
:::

:::solution
**Formal Proof.**
(a) Because every gate in $\mathcal{O}$ belongs to $\{H, S, \mathrm{CNOT}\}$ ($t = 0$) and the request $\mathcal{R}$ asks only for $Z$-measurement samples, both the statevector backend and the tableau backend support the operation contract (by Gottesman–Knill, L31). However, evaluating the dense statevector RAM footprint gives $M_{\mathrm{sv}}(35) = 16 \cdot 2^{35}\text{ B} = 16 \cdot 32\text{ GiB} = 512\text{ GiB} \approx 549.76\text{ GB}$, exceeding any host budget below $500\text{ GiB}$, so an eligibility-first router immediately disqualifies statevector simulation and routes to the Clifford tableau engine.
(b) The bit-packed tableau uses $2(35)(2\cdot 35 + 1) = 70 \times 71 = 4{,}970$ bits, which equals $\lceil 4970 / 8 \rceil = 622$ bytes ($\approx 0.622\text{ KB}$, even byte-aligned per row gives $70 \times 9 = 630$ bytes). The memory compression ratio is $\frac{549{,}755{,}813{,}888}{622} \approx 8.84 \times 10^8$, nearly a billion-fold smaller. $\square$
:::

**Exercise 2 — Monotonic Soundness of Contract-Preserving IR Passes.**
Suppose an IR normalization pass rewrites instruction list $\mathcal{O}$ into $\mathcal{O}'$ while maintaining an equivalence invariant $\mathcal{D}(\mathcal{O}) = \mathcal{D}(\mathcal{O}')$ (identical Born outcome distributions on all output requests $\mathcal{R}$). Prove formally that if backend $B_1$ and backend $B_2$ are both *sound* on valid contracts ($\operatorname{Pr}_{B_k}(Y = y \mid \mathcal{O}) = \mathcal{D}(\mathcal{O})(y)$) and eligible on $\mathcal{O}'$, then the routed output distribution $\operatorname{Pr}_{\mathrm{router}}(Y = y \mid \mathcal{O})$ is invariant under switching between $B_1$ and $B_2$ and under running the IR normalization pass.

:::hint
Compose the distributional equalities directly!
:::

:::solution
**Formal Proof.**
Let $\mathcal{D}(\mathcal{O})$ denote the exact target quantum output probability distribution of IR contract $(\mathcal{W}, \mathcal{O}, \mathcal{R})$. By soundness of the normalization pass, $\mathcal{D}(\mathcal{O}') = \mathcal{D}(\mathcal{O})$. By eligibility-first soundness of any accepted backend $B \in \{B_1, B_2\}$ on $\mathcal{O}'$, we have for every output bitstring $y$:
$$
\operatorname{Pr}_{B}(Y = y \mid \mathcal{O}') = \mathcal{D}(\mathcal{O}')(y) = \mathcal{D}(\mathcal{O})(y).
$$
Equating right-hand sides shows $\operatorname{Pr}_{B_1}(Y = y \mid \mathcal{O}') = \operatorname{Pr}_{B_2}(Y = y \mid \mathcal{O}') = \operatorname{Pr}_{B_1}(Y = y \mid \mathcal{O})$ identically, proving exact distributional invariance across both normalization passes and eligible backend choices. $\square$
:::`,
    reflectionPrompts: [
      'Why does checking O(n^2) memory before allocation eliminate mid-run OOM crashes across mixed quantum-classical programs?',
      'Which contract requests (e.g., full complex amplitude extraction vs Z-basis bitstring shots) change backend eligibility even when all gates are Clifford?'
    ]
  },
  'L34-pauli-frame-batched-sampling': {
    lemmaSection: String.raw`### Supporting Lemma: Linearity of Reference-Plus-Frame Conjugation

Pauli frame simulation propagates a single noiseless reference stabilizer state alongside $K$ noisy shot vectors in $\mathbb{F}_2^{2n}$ over GF(2) using bitwise word XORs. Why does tracking only the *difference* Pauli $P(F_t)$ recover exact noisy measurement bits without updating $K$ full $2n \times 2n$ tableaux?

:::lemma Equivariance of Clifford Evolution and $Z$-Measurement Under a Pauli Frame

Suppose at circuit layer $t$ a shot's true state equals $|\psi_{\text{shot}}\rangle = P(F_t)|\psi_{\text{ref}}\rangle$ (up to global phase) where $F_t = (x^{(t)}, z^{(t)}) \in \mathbb{F}_2^{2n}$. Then:
1. For any Clifford gate $U$, $U |\psi_{\text{shot}}\rangle = P(F_{t+1}) (U|\psi_{\text{ref}}\rangle)$ up to global phase, where $F_{t+1} = F_U F_t$ uses the linear symplectic map $F_U \in \mathrm{Sp}(2n, \mathbb{F}_2)$ (with **zero sign-bit updates needed**!).
2. For a deterministic $Z_a$ measurement on $|\psi_{\text{ref}}\rangle$ giving $m_{\text{ref}} \in \{0, 1\}$, $|\psi_{\text{shot}}\rangle$ yields the exact bit $m_{\text{shot}} = m_{\text{ref}} \oplus x_a^{(t)}$.

:::proof

1. Insert $U^\dagger U = I$ between $U$ and $P(F_t)$:
$$
U |\psi_{\text{shot}}\rangle = U P(F_t) |\psi_{\text{ref}}\rangle = (U P(F_t) U^\dagger)(U |\psi_{\text{ref}}\rangle).
$$
Since $U \in \mathcal{C}_n$ is Clifford, $U P(F_t) U^\dagger = (\pm 1) P(F_U F_t)$ (L21). Because global phase $\pm 1$ leaves both the physical ray and all future measurement probabilities unchanged, setting $F_{t+1} = F_U F_t \in \mathbb{F}_2^{2n}$ preserves the frame relation identically without tracking signs!
2. If $Z_a |\psi_{\text{ref}}\rangle = (-1)^{m_{\text{ref}}} |\psi_{\text{ref}}\rangle$, test $Z_a |\psi_{\text{shot}}\rangle = Z_a P(F_t) |\psi_{\text{ref}}\rangle$. By the symplectic commutation law (L18), $Z_a P(F_t) = (-1)^{\langle v(Z_a), F_t \rangle_s} P(F_t) Z_a = (-1)^{x_a^{(t)}} P(F_t) Z_a$. Hence
$$
Z_a |\psi_{\text{shot}}\rangle = (-1)^{x_a^{(t)}} P(F_t) Z_a |\psi_{\text{ref}}\rangle = (-1)^{m_{\text{ref}} \oplus x_a^{(t)}} P(F_t)|\psi_{\text{ref}}\rangle = (-1)^{m_{\text{ref}} \oplus x_a^{(t)}} |\psi_{\text{shot}}\rangle,
$$
proving deterministically that outcome $m_{\text{shot}} = m_{\text{ref}} \oplus x_a^{(t)}$ has probability $1$. $\square$

:::

:::`,
    exercise: String.raw`Prove Pauli-frame fault propagation laws, measurement randomization, and SIMD throughput bounds.

**Exercise 1 — Propagating a Target $Z$ Error Backward and Forward Through $\mathrm{CNOT}_{c\to t}$.**
Let a Pauli fault $Z_t$ (frame bit $z_t = 1, x_t = x_c = z_c = 0$) strike immediately *before* $\mathrm{CNOT}_{c \to t}$.
(a) Prove using the symplectic update rule for $\mathrm{CNOT}_{c \to t}$ ($x'_t = x_t \oplus x_c,\; z'_c = z_c \oplus z_t$) that the outgoing frame carries errors on *both* wires: $Z_c Z_t$.
(b) Suppose instead a random (Case 1) non-reset $Z_a$ measurement occurs on a frame with prior frame bit $x_a$. Prove mathematically why the updated post-measurement frame must randomize (resample $p = 1/2$) the $z_a$ bit (or reset $z_a \leftarrow 0$ after physical reset), whereas failure to update $z_a$ breaks coherence under a subsequent $H_a$.

:::hint
In (a), evaluate $\mathrm{CNOT}_{c\to t} (I_c \otimes Z_t) \mathrm{CNOT}_{c\to t}^\dagger$. In (b), write $|\psi_{\text{shot}}\rangle$ after a Case 1 $Z_a$ collapse relative to the post-measurement reference $|\psi'_{\text{ref}}\rangle$ and apply $H_a$!
:::

:::solution
**Formal Proof.**
(a) Under $F_{\mathrm{CNOT}}$ with input frame $(x_c, x_t \mid z_c, z_t) = (0, 0 \mid 0, 1)$, we get $z'_c = 0 \oplus 1 = 1$, $z'_t = 1$, and $x'_c = x'_t = 0$. Equivalently by conjugation, $\mathrm{CNOT}_{c\to t} Z_t \mathrm{CNOT}_{c\to t}^\dagger = Z_c Z_t$. Thus a $Z$ fault on the target spreads backward onto the control qubit as a correlated $Z_c Z_t$ frame error.

(b) In a Case 1 random measurement of $Z_a$ (so $Z_a$ is not in the stabilizer group and has marginal probability $1/2$ for each outcome $m \in \{0, 1\}$), projecting with $\Pi_a^{(m)} = \frac{I + (-1)^m Z_a}{2}$ satisfies
$$
\Pi_a^{(m)} (Z_a \rho Z_a) \Pi_a^{(m)} = \bigl((-1)^m \Pi_a^{(m)}\bigr) \rho \bigl((-1)^m \Pi_a^{(m)}\bigr) = \Pi_a^{(m)} \rho \Pi_a^{(m)}.
$$
Because $\Pi_a^{(m)}$ collapses qubit $a$ onto the $1$-dimensional eigenstate $|m\rangle\langle m|$, applying $Z_a$ either before or after collapse multiplies $|m\rangle_a$ by the unobservable global phase $(-1)^m$. Meanwhile, if a shot had an $x_a$ flip without tracking $z_a$, subsequent Hadamard rotation $H_a$ converts phase errors $Z_a$ into detectable $X_a$ errors; re-randomizing $z_a \in \{0, 1\}$ at a fresh random $Z_a$ measurement uniformly models the unknown relative phase conjugate to the collapsed branch without affecting the post-measurement stabilizer state $|m\rangle\langle m|$. $\square$
:::

**Exercise 2 — Batch Bit-Packing Throughput Lower Bound.**
If a 64-bit bitwise word simultaneously updates $64$ independent shots in parallel (word-level XOR $z_c \mathrel{\oplus}= z_t$ across one 64-bit word) at $3\,\text{GHz}$ with $2$ clock cycles per CNOT word operation, compute rigorously the upper throughput rate in shots per second and verify why batched frames achieve a $64\times$ speedup over single-shot sequential frames.

:::hint
Divide clock cycles per second ($3 \times 10^9\,\text{Hz}$) by $2$ cycles per word update, and multiply by $64$ shots per 64-bit word.
:::

:::solution
**Formal Proof.**
Each single-word bitwise operation executes $\frac{3 \times 10^9\text{ cycles/s}}{2\text{ cycles/op}} = 1.5 \times 10^9$ word updates per second. Because each $64$-bit machine word packs one frame bit $(x_q^{(s)}, z_q^{(s)})$ across $B = 64$ independent shots $s \in \{0, \dots, 63\}$ concurrently ($\mathrm{dst}[q] \mathrel{\oplus}= \mathrm{src}[q]$ performs $64$ $\mathbb{F}_2$ additions in a single instruction with zero cross-shot carry), the per-gate shot throughput is
$$
64\text{ shots/word} \times 1.5 \times 10^9\text{ word ops/s} = 9.6 \times 10^{10}\text{ CNOT-shot updates/s}.
$$
Even if processed without $64$-bit batching (1 shot per operation), throughput drops by exactly factor $1/64$ to $1.5 \times 10^9\text{ ops/s}$, establishing the linear $64\times$ batching speedup factor from word-level bit packing. $\square$
:::`,
    reflectionPrompts: [
      'Why does packing B shots into machine words convert O(B) per-gate scaling cleanly down to O(ceil(B/64)) word operations?',
      'Which errors cannot be handled purely linearly inside a fixed Pauli frame without branching or re-solving the tableau?'
    ]
  },
  'L35-circuit-peephole-rewrites': {
    lemmaSection: String.raw`### Supporting Lemma: Exact Commutation Normalizer for CNOT Push-Throughs

Peephole optimizers push single-qubit $Z$ and $X$ Paulis past two-qubit $\mathrm{CNOT}$ gates to merge adjacent single-qubit rotations and cancel pairs. Checking equivalence cleanly reduces to verifying two conjugation identities modulo global phase.

:::lemma CNOT Single-Qubit Pauli and Diagonal-Phase Commutation Laws

Let $\mathrm{CNOT}_{c \to t} = |0\rangle\langle 0|_c \otimes I_t + |1\rangle\langle 1|_c \otimes X_t$, and let $R_z(\theta) = e^{-i\theta Z/2}$ on wire $c$. Then:
1. **Control-$Z$ and Target-$X$ Free Pass-Through:** $[Z_c, \mathrm{CNOT}_{c \to t}] = 0$, $[X_t, \mathrm{CNOT}_{c \to t}] = 0$, and more generally $[R_{z,c}(\theta), \mathrm{CNOT}_{c \to t}] = 0$.
2. **Symmetric $X_c$ and $Z_t$ Splitting:** $\mathrm{CNOT}_{c \to t} X_c = (X_c X_t)\,\mathrm{CNOT}_{c \to t}$ and $\mathrm{CNOT}_{c \to t} Z_t = (Z_c Z_t)\,\mathrm{CNOT}_{c \to t}$.

:::proof

Use the orthonormal computational projectors $|0\rangle\langle 0|_c$ and $|1\rangle\langle 1|_c$ summing to $I_c$:
1. Since $R_{z,c}(\theta) = e^{-i\theta/2}|0\rangle\langle 0|_c + e^{+i\theta/2}|1\rangle\langle 1|_c$ is diagonal in $\{|0\rangle_c, |1\rangle_c\}$, multiplying on either side of $|0\rangle\langle 0|_c \otimes I_t + |1\rangle\langle 1|_c \otimes X_t$ preserves both projectors and yields $[R_{z,c}(\theta), \mathrm{CNOT}_{c\to t}] = 0$; setting $\theta = \pi$ gives $[Z_c, \mathrm{CNOT}_{c\to t}] = 0$ (up to global $-i$ factor). Likewise $X_t$ commutes with both $I_t$ and $X_t$, so $[X_t, \mathrm{CNOT}_{c\to t}] = 0$.
2. Compute on control-$X_c = |1\rangle\langle 0|_c + |0\rangle\langle 1|_c$:
$$
\mathrm{CNOT}_{c\to t} X_c = |0\rangle\langle 1|_c \otimes I_t + |1\rangle\langle 0|_c \otimes X_t = (X_c \otimes X_t)\bigl(|1\rangle\langle 1|_c \otimes X_t + |0\rangle\langle 0|_c \otimes I_t\bigr) = (X_c X_t)\,\mathrm{CNOT}_{c\to t}.
$$
Similarly $Z_t X_t = -X_t Z_t$ while $Z_t I_t = I_t Z_t$, so
$$
\mathrm{CNOT}_{c\to t} Z_t = |0\rangle\langle 0|_c \otimes Z_t - |1\rangle\langle 1|_c \otimes X_t Z_t = (Z_c \otimes Z_t)\bigl(|0\rangle\langle 0|_c \otimes I_t + |1\rangle\langle 1|_c \otimes X_t\bigr) = (Z_c Z_t)\,\mathrm{CNOT}_{c\to t}. \quad \square
$$

:::

:::`,
    exercise: String.raw`Prove correctness of multi-gate peephole simplifications and invariant termination.

**Exercise 1 — Algebraic Peephole Reduction of Conjugated Operators.**
Using exact matrix / Pauli identities ($S^2 = Z$, $H Z H = X$, $\mathrm{CNOT}^2 = I$, and the Supporting Lemma), prove rigorously:
(a) $\mathrm{CNOT}_{1\to 2}\,(I_1 \otimes Z_2)\,\mathrm{CNOT}_{1\to 2} = Z_1 \otimes Z_2$.
(b) $H S S H = X$ identically (with global phase $1$).

:::hint
In (a), apply Part 2 of the Supporting Lemma to push $Z_2$ left through $\mathrm{CNOT}_{1\to 2}$, then cancel $\mathrm{CNOT}_{1\to 2}^2 = I$.
:::

:::solution
**Formal Proof.**
(a) By Supporting Lemma Part 2, $\mathrm{CNOT}_{1\to 2} Z_2 = (Z_1 Z_2)\,\mathrm{CNOT}_{1\to 2}$. Right-multiplying by $\mathrm{CNOT}_{1\to 2}$ gives
$$
\mathrm{CNOT}_{1\to 2} (I_1 \otimes Z_2) \mathrm{CNOT}_{1\to 2} = (Z_1 \otimes Z_2)\,\mathrm{CNOT}_{1\to 2}^2 = Z_1 \otimes Z_2,
$$
since $\mathrm{CNOT}_{1\to 2}^2 = |0\rangle\langle 0|_1 \otimes I_2 + |1\rangle\langle 1|_1 \otimes X_2^2 = I_1 \otimes I_2$.

(b) Compute $S^2 = \operatorname{diag}(1, i)^2 = \operatorname{diag}(1, -1) = Z$. Then using $H = \frac{1}{\sqrt{2}}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ and $H^\dagger = H$ ($H^2 = I$):
$$
H S S H = H Z H = \frac{1}{2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}1&1\\1&-1\end{pmatrix} = \frac{1}{2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}\begin{pmatrix}1&1\\1&-1\end{pmatrix} = \begin{pmatrix}0&1\\1&0\end{pmatrix} = X. \quad \square
$$
:::

**Exercise 2 — Termination of Monotone Gate-Count Peephole Passes.**
Suppose an optimizer applies local rewrites from a finite dictionary $\mathcal{R}$ where every rule $L \to R$ strictly decreases total gate count ($|R| < |L|$), except possibly a phase-push commutation rule that pushes single-qubit diagonal $Z$-rotations strictly toward the right circuit boundary until hitting another $Z$-rotation or gate end. Prove using lexicographic potential $\Phi = (|\mathcal{O}|, \sum_{\text{diag gates } g} \mathrm{dist\_to\_end}(g))$ (via well-ordering of $\mathbb{N}^2$) that the peephole loop must always terminate in finite time.

:::hint
Verify that every rule strictly decreases $|\mathcal{O}|$ or keeps $|\mathcal{O}|$ constant while strictly decreasing the total distance-to-right sum, a nonnegative integer!
:::

:::solution
**Formal Proof.**
Let $L = |\mathcal{O}| \ge 0$ be the current gate count and let $D(\mathcal{O}) = \sum_{j : \text{gate } j\text{ is diagonal } Z\text{-rot}} (L - j) \ge 0$ measure total distance of un-merged diagonal rotations from the circuit output. At initialization $L = L_0$ and $D \le \sum_{j=1}^{L_0} j \le L_0^2$.
Inspect each rewrite step:
- If a fusion/cancellation rule fires (e.g. $H^2 \to \varnothing$, $\mathrm{CNOT}^2 \to \varnothing$, $S^2 \to Z$, $T^2 \to S$), the gate count $L$ drops by at least $1$, while $D \le L^2$ stays bounded by $L_0^2$.
- Between gate-count drops, each commutation push strictly increases position $j$ of one diagonal gate by $1$ without changing $L$, so $D(\mathcal{O})$ strictly decreases by $1$.
Therefore, the explicit integer potential $\Psi(\mathcal{O}) = (L_0^2 + 1) L + D(\mathcal{O}) \in \mathbb{Z}_{\ge 0}$ satisfies $\Delta\Psi \le -1$ on every single rewrite step (since even a gate-count drop reducing $L$ by $\ge 1$ while increasing $D$ by at most $L_0^2$ yields $\Delta\Psi \le -(L_0^2 + 1) + L_0^2 = -1$). Because $\Psi$ is a nonnegative integer initialized at $\Psi_0 \le L_0^3 + 2L_0^2$ (well-ordering of $\mathbb{N}$), the optimization loop must terminate after finitely many steps! $\square$
:::`,
    reflectionPrompts: [
      'Why does adding an unrestricted rule (such as H X H <-> Z without orientation) risk infinite rewrite loops unless a strictly decreasing potential exists?',
      'Which pairs of commuting gates allow diagonal phase polynomials to merge globally across intermediate CNOT networks?'
    ]
  },
  'L36-ket-networks-path-sums': {
    lemmaSection: String.raw`### Supporting Lemma: Slice Decomposition and Partitioned Inner Products

Statevector slicing divides $2^n$ complex amplitudes across $2^k$ memory-bounded prefix chunks $\psi_p \in \mathbb{C}^{2^{n-k}}$. Why does slicing compute both exact marginal probabilities and inner products without ever instantiating the full $2^n$-element array simultaneously?

:::lemma Prefix-Slice Parseval Decomposition of Norms and Matrix Expectations

Let an $n$-qubit state $|\psi\rangle = \sum_{p \in \{0, 1\}^k} |p\rangle \otimes |\psi_p\rangle$ be sliced along $k$ prefix qubits ($0 \le k \le n$), where $\psi_p(s) = \langle p, s | \psi \rangle \in \mathbb{C}$ for $s \in \{0, 1\}^{n-k}$. Then:
1. Total squared norm equals the exact sum of slice energies: $\|\psi\|_2^2 = \sum_{p \in \{0, 1\}^k} \|\psi_p\|_2^2$.
2. Applying any operator acting only on suffix wires ($I_k \otimes U_{\text{suf}}$) or diagonally on prefix wires ($|q\rangle\langle q| \otimes V_q$) updates each slice $|\psi_p\rangle$ independently in $O(2^{n-k})$ RAM without inter-slice communication.

:::proof

1. Because the computational basis $\{|p\rangle \otimes |s\rangle : p \in \{0, 1\}^k, s \in \{0, 1\}^{n-k}\}$ is orthonormal in $(\mathbb{C}^2)^{\otimes n}$, expanding the squared Euclidean norm gives
$$
\|\psi\|_2^2 = \sum_{p \in \{0, 1\}^k} \sum_{s \in \{0, 1\}^{n-k}} |\langle p, s | \psi \rangle|^2 = \sum_{p \in \{0, 1\}^k} \|\psi_p\|_2^2.
$$
2. By linearity of the tensor product,
$$
(I_k \otimes U_{\text{suf}}) \sum_{p \in \{0, 1\}^k} |p\rangle \otimes |\psi_p\rangle = \sum_{p \in \{0, 1\}^k} |p\rangle \otimes (U_{\text{suf}}|\psi_p\rangle),
$$
and for controlled suffix unitaries $\sum_{q} |q\rangle\langle q| \otimes V_q$, using $\langle q | p \rangle = \delta_{qp}$ isolates $\sum_{p} |p\rangle \otimes (V_p |\psi_p\rangle)$. Thus each slice transforms independently inside fixed $2^{n-k}$-amplitude RAM. $\square$

:::

:::`,
    exercise: String.raw`Analyze memory walls, prefix slicing counts, and exact Feynman path sums.

**Exercise 1 — Complex-128 RAM Floor, Slicing Factor, and Prefix Bit Count.**
(a) Compute in exact gigabytes ($\text{GB} = 10^9\text{ B}$) and gibibytes ($\text{GiB} = 2^{30}\text{ B}$) the RAM required to store a single $32$-qubit dense complex double-precision ($16$ bytes/amplitude) statevector.
(b) Prove mathematically that if host RAM holds at most $M = 2^{26}$ complex amplitudes, a $30$-qubit circuit requires $S \ge 2^{30 - 26} = 16$ disjoint slices (fixing $k = 4$ prefix wires), and verify that any single-qubit gate acting on one of those $4$ prefix wires requires coupling slice $p$ solely with slice $p \oplus e_j$ (pairs of slices).

:::hint
Note $2^{30} = 1{,}073{,}741{,}824$, and each complex128 entry takes $2 \times 8 = 16$ bytes.
:::

:::solution
**Formal Proof.**
(a) A $32$-qubit statevector holds $2^{32}$ complex amplitudes, each occupying $16$ bytes ($8$ B real + $8$ B imaginary). Total bytes equal $16 \times 2^{32} = 2^4 \times 2^{32} = 2^{36}\text{ B} = 64 \times 2^{30}\text{ B} = 64\text{ GiB} = 68{,}719{,}476{,}736\text{ B} \approx 68.72\text{ GB}$.
(b) Each active slice stores $2^{n-k}$ amplitudes. Feasibility requires $2^{30 - k} \le 2^{26} \iff 30 - k \le 26 \iff k \ge 4$. Hence the minimum number of equal slices is $2^k = 2^4 = 16$ slices of $2^{26}$ amplitudes each. If a single-qubit gate $U$ acts on prefix wire $j \in \{0, \dots, k - 1\}$, then $\langle p' | U | p \rangle = 0$ unless $p'$ agrees with $p$ on every prefix bit except possibly bit $j$; hence the updated slice $|\psi'_p\rangle = U_{00}^{(p_j)} |\psi_{p}\rangle + U_{01}^{(p_j)} |\psi_{p \oplus e_j}\rangle$ pairs each slice $p$ strictly with its single bit-flip partner $p \oplus e_j$. $\square$
:::

**Exercise 2 — Exact Discrete Feynman Path-Sum Evaluation.**
Using the definition $\langle x_{\text{out}} | U_2 U_1 | x_{\text{in}} \rangle = \sum_{y \in \{0, 1\}^n} \langle x_{\text{out}} | U_2 | y \rangle \langle y | U_1 | x_{\text{in}} \rangle$, evaluate the exact amplitude $\langle 01 | \mathrm{CNOT}_{1\to 2} (H_1 \otimes I_2) | 00 \rangle$ explicitly by summing over all four intermediate basis strings $y \in \{00, 01, 10, 11\}$, and repeat for $\langle 11 | \mathrm{CNOT}_{1\to 2} (H_1 \otimes I_2) | 00 \rangle$.

:::hint
Since $H_1 \otimes I_2$ acts trivially on wire $2$, $\langle y_1 y_2 | H_1 \otimes I_2 | 00 \rangle = \langle y_1 | H | 0 \rangle \delta_{y_2, 0}$ is nonzero ONLY for $y \in \{00, 10\}$.
:::

:::solution
**Formal Proof.**
Let $U_1 = H_1 \otimes I_2$ and $U_2 = \mathrm{CNOT}_{1\to 2}$, with $|x_{\text{in}}\rangle = |00\rangle$. Expanding the matrix elements $\langle y_1 y_2 | H \otimes I | 00 \rangle = H_{y_1, 0} \delta_{y_2, 0}$ across all $y \in \{00, 01, 10, 11\}$ yields:
- $y = 00$: $1/\sqrt{2}$;
- $y = 01$: $0$;
- $y = 10$: $1/\sqrt{2}$;
- $y = 11$: $0$.
Meanwhile $U_2 |00\rangle = |00\rangle$ and $U_2 |10\rangle = |11\rangle$.
- For $x_{\text{out}} = 01$: $\langle 01 | U_2 | 00 \rangle = 0$ and $\langle 01 | U_2 | 10 \rangle = 0$, so all four path terms vanish, giving $\langle 01 | \mathrm{CNOT}_{1\to 2} H_1 | 00 \rangle = 0$.
- For $x_{\text{out}} = 11$: $\langle 11 | U_2 | 00 \rangle = 0$ and $\langle 11 | U_2 | 10 \rangle = 1$, so the unique nonzero path is $00 \to 10 \to 11$, contributing $1 \cdot \frac{1}{\sqrt{2}} = \frac{1}{\sqrt{2}}$. $\square$
:::`,
    reflectionPrompts: [
      'Notice how slicing trades 2^k time overhead (or k-cut gate branching) directly for 2^{-k} RAM footprint without losing exact amplitude precision.',
      'Why does computing a single amplitude via Feynman path sums require O(mn) space instead of O(2^n), yet scale exponentially with gate depth/branching?'
    ]
  }
};
