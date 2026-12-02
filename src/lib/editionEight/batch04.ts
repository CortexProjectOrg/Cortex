export const EDITION_EIGHT_BATCH_04: Record<string, { theory: string }> = {
  'L37-many-body-hamiltonians-models': {
    theory: String.raw`### 1. Canonical Quantum Spin Models

Quantum many-body physics studies interacting spin-$1/2$ systems on lattices whose Hamiltonians are sums of few-body Pauli strings from L20.

:::definition Transverse-Field Ising, Heisenberg $XYZ$, and Fermionic Second-Quantized Models

1. **Transverse-Field Ising Model (TFIM):** On a graph of spin sites with edge set $E$, coupling $J \in \mathbb{R}$, and transverse field $h \in \mathbb{R}$,
   $$
   H_{\text{TFIM}} = -J \sum_{\langle j, k \rangle \in E} Z_j Z_k - h \sum_j X_j.
   $$
   Take at least two sites for an open chain, or at least three sites for a periodic ring counting each nearest-neighbor bond once.
2. **Heisenberg $XYZ$ Model:**
   $$
   H_{XYZ} = \sum_{\langle j, k \rangle \in E} \left( J_x X_j X_k + J_y Y_j Y_k + J_z Z_j Z_k \right),
   $$
   reducing at $J_x = J_y = J_z$ to the isotropic $\mathrm{SU}(2)$-invariant $XXX$ model.
3. **Electronic Structure Operators:** On $n$ spin-orbitals, **fermionic annihilation and creation operators** $a_p, a_p^\dagger$ ($p = 1, \dots, n$) act on occupation Fock states by satisfying the **canonical anticommutation relations (CAR)**:
   $$
   \{a_p, a_q^\dagger\} := a_p a_q^\dagger + a_q^\dagger a_p = \delta_{pq} I, \qquad \{a_p, a_q\} = 0, \qquad \{a_p^\dagger, a_q^\dagger\} = 0.
   $$

:::

### 2. Molecular Electronic Structure Hamiltonians

In the Born–Oppenheimer approximation, the second-quantized molecular electronic Hamiltonian is a sum of one-electron core terms (kinetic energy and nuclear attraction integrals $h_{pq}$) and two-electron Coulomb repulsion terms ($g_{pqrs}$):

$$
H = \sum_{p, q = 1}^{n} h_{pq} a_p^\dagger a_q + \frac{1}{2} \sum_{p, q, r, s = 1}^{n} g_{pqrs} a_p^\dagger a_q^\dagger a_s a_r.
$$

### 3. Mapping Fermions to Qubits (Jordan-Wigner)

Qubit Pauli operators on distinct wires commute, whereas fermionic operators on distinct spin-orbitals anticommute. The Jordan–Wigner construction bridges the two algebras by prepending a $Z$-parity string to every single-site ladder operator.

:::definition The Jordan–Wigner Transformation

On $n$ qubits with computational basis states encoding orbital occupations $|n_1 n_2 \cdots n_n\rangle \in (\mathbb{C}^2)^{\otimes n}$, define the **Jordan–Wigner creation and annihilation operators** for $j \in \{1, \dots, n\}$ by

$$
a_j^\dagger = \left(\bigotimes_{k < j} Z_k\right) \otimes \left(\frac{X_j - i Y_j}{2}\right), \qquad a_j = \left(\bigotimes_{k < j} Z_k\right) \otimes \left(\frac{X_j + i Y_j}{2}\right),
$$

with all remaining qubits $m > j$ carrying identity $I_m$.

:::

:::theorem Algebraic Exactness of the Jordan–Wigner Representation

For all $p, q \in \{1, \dots, n\}$, the Jordan–Wigner qubit operators satisfy the canonical fermionic anticommutation relations $\{a_p, a_q^\dagger\} = \delta_{pq} I$ and $\{a_p, a_q\} = \{a_p^\dagger, a_q^\dagger\} = 0$, together with the diagonal number operator identity $n_p := a_p^\dagger a_p = \frac{I - Z_p}{2}$.

:::proof

Write $\sigma_j^- = \frac{X_j - i Y_j}{2} = |1\rangle\langle 0|_j$ and $\sigma_j^+ = \frac{X_j + i Y_j}{2} = |0\rangle\langle 1|_j$ on qubit $j$ (using $X = |0\rangle\langle 1| + |1\rangle\langle 0|$ and $iY = |0\rangle\langle 1| - |1\rangle\langle 0|$). Because $Z|0\rangle = |0\rangle$ and $Z|1\rangle = -|1\rangle$, direct matrix multiplication on wire $j$ gives

$$
Z_j \sigma_j^\pm = \mp \sigma_j^\pm, \qquad \sigma_j^\pm Z_j = \pm \sigma_j^\pm \implies \{Z_j, \sigma_j^+\} = \{Z_j, \sigma_j^-\} = 0,
$$

and moreover

$$
(\sigma_j^+)^2 = (\sigma_j^-)^2 = 0, \qquad \sigma_j^- \sigma_j^+ = |1\rangle\langle 1|_j = \frac{I - Z_j}{2}, \qquad \sigma_j^+ \sigma_j^- = |0\rangle\langle 0|_j = \frac{I + Z_j}{2}.
$$

Now verify all three cases on tensor products (L12):

1. **Same orbital ($p = q$):** Since $Z_k^2 = I_k$ on every wire $k < p$, the parity strings square to identity:
   $$
   a_p^2 = \left(\bigotimes_{k < p} Z_k^2\right) \otimes (\sigma_p^+)^2 = 0, \qquad (a_p^\dagger)^2 = \left(\bigotimes_{k < p} Z_k^2\right) \otimes (\sigma_p^-)^2 = 0,
   $$
   so $\{a_p, a_p\} = \{a_p^\dagger, a_p^\dagger\} = 0$. Furthermore,
   $$
   n_p = a_p^\dagger a_p = I_{<p} \otimes \sigma_p^- \sigma_p^+ = \frac{I - Z_p}{2}, \qquad a_p a_p^\dagger = I_{<p} \otimes \sigma_p^+ \sigma_p^- = \frac{I + Z_p}{2},
   $$
   whose sum is $\{a_p, a_p^\dagger\} = \frac{I - Z_p}{2} + \frac{I + Z_p}{2} = I$.

2. **Distinct orbitals ($p < q$):** Let $\tau_p \in \{\sigma_p^+, \sigma_p^-\}$ and $\tau_q \in \{\sigma_q^+, \sigma_q^-\}$. On wires $k < p$, both operators carry $Z_k$, which commutes with $Z_k$. On wire $p$, the $p$-operator has $\tau_p$ while the $q$-operator has $Z_p$ (since $p < q$), and we proved $Z_p \tau_p + \tau_p Z_p = 0$. On all wires $m > p$, the $p$-operator acts as $I_m$, which commutes with whatever $Z_m, \tau_q,$ or $I_m$ appears in the $q$-operator. Multiplying wire-by-wire yields exactly one anticommuting factor (wire $p$) and commuting factors elsewhere, so
   $$
   \left(\bigotimes_{k < p} Z_k \otimes \tau_p\right) \left(\bigotimes_{k < q} Z_k \otimes \tau_q\right) = -\left(\bigotimes_{k < q} Z_k \otimes \tau_q\right) \left(\bigotimes_{k < p} Z_k \otimes \tau_p\right).
   $$
   Choosing $(\tau_p, \tau_q) = (\sigma_p^+, \sigma_q^-)$ gives $\{a_p, a_q^\dagger\} = 0$; choosing $(\sigma_p^+, \sigma_q^+)$ gives $\{a_p, a_q\} = 0$; and choosing $(\sigma_p^-, \sigma_q^-)$ gives $\{a_p^\dagger, a_q^\dagger\} = 0$. By symmetry (or taking adjoints), $p > q$ also vanishes. $\square$

:::

:::

:::theorem $\mathcal{O}(n^4)$ Pauli Decomposition of the Electronic Hamiltonian

Under the Jordan–Wigner transformation, every molecular electronic structure Hamiltonian $H$ on $n$ spin-orbitals maps exactly to a linear combination of at most $16 n^4 + 4 n^2 = \mathcal{O}(n^4)$ $n$-qubit Pauli strings.

:::proof

Each ladder operator $a_p^\dagger = \frac{1}{2}\bigl((\bigotimes_{k<p} Z_k) X_p - i (\bigotimes_{k<p} Z_k) Y_p\bigr)$ is a sum of $2$ Pauli strings, and likewise $a_q$ is a sum of $2$ Pauli strings. By distributivity and closure of the Pauli group up to $\pm 1, \pm i$ factors (L20), every one-electron product $a_p^\dagger a_q$ expands into at most $2 \times 2 = 4$ Pauli strings, and there are $n^2$ index pairs $(p, q)$. Similarly, every two-electron product $a_p^\dagger a_q^\dagger a_s a_r$ is a product of four two-term sums and therefore expands into at most $2^4 = 16$ Pauli strings, summed over $n^4$ quadruples $(p, q, r, s)$. Combining all like Pauli strings in the $2^n \times 2^n$ Hermitian operator space produces at most $4n^2 + 16n^4 = \mathcal{O}(n^4)$ distinct Pauli strings (and even fewer after exploiting Hermitian and integral symmetries). $\square$

:::

:::`
  },

  'L38-symmetry-as-operator-commutation': {
    theory: String.raw`### 1. Symmetry as operator commutation

A symmetry of a quantum system leaves its energy operator invariant under conjugation, splitting the Hilbert space into orthogonal sectors that never mix under dynamics.

:::definition Operator Symmetry and Involution Sector Projectors

A unitary operator $U \in \mathrm{U}(2^n)$ is a **symmetry** of a Hermitian Hamiltonian $H$ if $U H U^\dagger = H$, or equivalently (multiplying on the right by $U$), $[H, U] = H U - U H = 0$. A Hermitian **involution** $S$ ($S^\dagger = S$ and $S^2 = I$) has eigenvalues in $\{-1, +1\}$ and **sector projectors**

$$
\Pi_+ = \frac{I + S}{2}, \qquad \Pi_- = \frac{I - S}{2}.
$$

:::

Before testing termwise Pauli commutation on a sum of operators, collect equal Hermitian Pauli labels, absorb scalar signs into their coefficients, and drop terms whose net coefficient is zero; by L20, the remaining Pauli labels are linearly independent.

### 2. Simultaneous Eigenspaces and Block Diagonalization

:::theorem Block-Diagonalization Into Symmetry Eigenspaces

Let $U$ be a unitary symmetry of $H$ ($[H, U] = 0$) with distinct eigenvalues $\{\lambda_1, \dots, \lambda_r\}$ and orthogonal eigenprojection operators $\Pi_1, \dots, \Pi_r$ summing to $\sum_{j=1}^r \Pi_j = I$. Then:

1. $H$ leaves each eigenspace $V_j = \operatorname{im}(\Pi_j) = \ker(U - \lambda_j I)$ invariant: $H(V_j) \subseteq V_j$.
2. Cross-sector matrix elements vanish identically: $\Pi_j H \Pi_k = 0$ for every $j \neq k$, yielding the block-diagonal decomposition
   $$
   H = \bigoplus_{j=1}^{r} H_j, \qquad H_j := \Pi_j H \Pi_j.
   $$

:::proof

Because $U$ is unitary ($U^\dagger U = U U^\dagger = I$, hence normal), its spectral decomposition over $\mathbb{C}^{2^n}$ decomposes the space into pairwise orthogonal eigenspaces $\mathbb{C}^{2^n} = \bigoplus_{j=1}^r V_j$ with $\Pi_j \Pi_k = \delta_{jk} \Pi_j$ and $\Pi_j^\dagger = \Pi_j$. Take any $|\psi\rangle \in V_k$, so $U |\psi\rangle = \lambda_k |\psi\rangle$. Since $U H = H U$,

$$
U (H |\psi\rangle) = H (U |\psi\rangle) = \lambda_k (H |\psi\rangle),
$$

so $H |\psi\rangle \in \ker(U - \lambda_k I) = V_k$, proving (1). Consequently $\Pi_k H \Pi_k = H \Pi_k$, and for any $j \neq k$, $\Pi_j H \Pi_k = (\Pi_j \Pi_k) H \Pi_k = 0$. Expanding $H = (\sum_{j=1}^r \Pi_j) H (\sum_{k=1}^r \Pi_k) = \sum_{j=1}^r \Pi_j H \Pi_j$ expresses $H$ as the orthogonal direct sum $\bigoplus_{j=1}^r H_j$ in any basis adapted to $\bigoplus_j V_j$. $\square$

:::

:::

:::theorem Balanced Sector Ranks for Traceless Involutions and Termwise Pauli Equivalence

1. Let $S$ be any Hermitian involution ($S^2 = I$) on $n$ qubits. Its sector dimensions are $\dim(\Pi_\pm) = \frac{2^n \pm \operatorname{Tr}(S)}{2}$; in particular, $\dim(\Pi_+) = \dim(\Pi_-) = 2^{n-1}$ if and only if $\operatorname{Tr}(S) = 0$ (which holds for every non-identity Hermitian Pauli operator, whereas a general involution can have unequal sector ranks).
2. Let $H = \sum_{v \in \mathcal{I}} c_v P(v)$ be canonicalized into distinct Hermitian Pauli strings with $c_v \neq 0$. Then a Pauli string $Q$ satisfies $[Q, H] = 0$ if and only if $[Q, P(v)] = 0$ for every $v \in \mathcal{I}$.

:::proof

1. Both $\Pi_+$ and $\Pi_-$ are orthogonal projectors since $\Pi_\pm^\dagger = \Pi_\pm$ and
   $$
   \Pi_\pm^2 = \frac{I \pm 2S + S^2}{4} = \frac{2I \pm 2S}{4} = \Pi_\pm.
   $$
   The eigenvalues of an orthogonal projector belong to $\{0, 1\}$, so its rank (sector dimension) equals its trace:
   $$
   \dim(\Pi_\pm) = \operatorname{Tr}(\Pi_\pm) = \operatorname{Tr}\!\left(\frac{I \pm S}{2}\right) = \frac{2^n \pm \operatorname{Tr}(S)}{2}.
   $$
   Hence $\dim(\Pi_+) = \dim(\Pi_-)$ iff $\operatorname{Tr}(S) = 0$. Every non-identity Pauli $P(v)$ contains at least one factor $X, Y,$ or $Z$ of trace $0$, so $\operatorname{Tr}(P(v)) = 0$ by multiplicativity of trace across tensor factors (L12, L20), giving equal dimensions $2^{n-1}$. By contrast, the rank-$1$ projector reflection $S = I - 2|0^n\rangle\langle 0^n|$ satisfies $S^2 = I$ with $\operatorname{Tr}(S) = 2^n - 2$, giving unequal sector dimensions $2^n - 1$ and $1$.

2. If $[Q, P(v)] = 0$ for every $v \in \mathcal{I}$, linearity immediately gives $[Q, H] = \sum_v c_v [Q, P(v)] = 0$. Conversely, suppose $[Q, H] = 0$. Because any two Pauli strings either commute ($[Q, P(v)] = 0$) or anticommute ($Q P(v) = -P(v) Q \implies [Q, P(v)] = 2 Q P(v)$), let $\mathcal{A} = \{v \in \mathcal{I} : Q P(v) = -P(v) Q\}$. Then
   $$
   0 = [Q, H] = \sum_{v \in \mathcal{A}} 2 c_v Q P(v).
   $$
   Multiplying on the left by $Q^\dagger = Q$ (using $Q^2 = I$ for Hermitian Paulis) yields $\sum_{v \in \mathcal{A}} 2 c_v P(v) = 0$. Since the distinct Hermitian Pauli strings $\{P(v)\}_{v \in \mathcal{I}}$ are linearly independent over $\mathbb{C}$ (L20) and every $c_v \neq 0$, the set $\mathcal{A}$ must be empty. Hence $[Q, P(v)] = 0$ for all $v \in \mathcal{I}$. $\square$

:::

:::`
  },

  'L39-clifford-symmetries-paper-tour': {
    theory: String.raw`### 1. Clifford Symmetries of Quantum Hamiltonians

Beyond diagonal Pauli symmetries, a non-Pauli Clifford unitary $U \in \mathcal{C}_n$ permutes the Pauli basis up to $\pm 1$ signs (L23) and can induce global symmetries linking spatially separated terms of a Hamiltonian.

:::definition Clifford Symmetry of a Canonicalized Hamiltonian

Let $H = \sum_{v \in V_H} c_v P(v)$ be written in the distinct Hermitian Pauli basis with nonzero real coefficients $c_v \in \mathbb{R} \setminus \{0\}$. A Clifford operator $U \in \mathcal{C}_n$ is a **Clifford symmetry** of $H$ if $U H U^\dagger = H$. Writing the symplectic action of $U$ from L23 as $U P(v) U^\dagger = s_v P(F v)$ with $F \in \mathrm{Sp}(2n, \mathbb{F}_2)$ and signs $s_v \in \{\pm 1\}$, both the binary map $F$ and the conjugation signs $s_v$ determine whether $H$ is preserved.

:::

:::theorem Signed-Permutation Criterion for Clifford Symmetries

A Clifford unitary $U \in \mathcal{C}_n$ with binary action $F \in \mathrm{Sp}(2n, \mathbb{F}_2)$ and signs $s_v \in \{\pm 1\}$ ($U P(v) U^\dagger = s_v P(F v)$) is a symmetry of $H = \sum_{v \in V_H} c_v P(v)$ ($c_v \neq 0$) if and only if $F(V_H) = V_H$ as a subset of $\mathbb{F}_2^{2n}$ and

$$
s_v c_v = c_{Fv} \qquad \text{for every } v \in V_H.
$$

In particular, invariance under $F$ alone (or equality of $|c_v|$ and $|c_{Fv}|$) is necessary but not sufficient.

:::proof

Conjugating $H$ by $U$ and using linearity gives

$$
U H U^\dagger = \sum_{v \in V_H} c_v \, U P(v) U^\dagger = \sum_{v \in V_H} s_v c_v P(F v).
$$

Because $F \in \mathrm{Sp}(2n, \mathbb{F}_2)$ is invertible, $v \mapsto Fv$ is injective on $\mathbb{F}_2^{2n}$, so the operators $\{P(Fv)\}_{v \in V_H}$ remain distinct Hermitian Pauli strings. Subtracting $H = \sum_{w \in V_H} c_w P(w)$, we have $U H U^\dagger = H$ if and only if

$$
\sum_{w \in F(V_H) \cup V_H} \tilde{c}_w P(w) = 0,
$$

where $\tilde{c}_w$ compares the image coefficient $s_{F^{-1}w} c_{F^{-1}w}$ (if $w \in F(V_H)$) with $c_w$ (if $w \in V_H$). By linear independence of distinct Pauli strings over $\mathbb{C}$ (L20), every coefficient $\tilde{c}_w$ vanishes identically: no element of $F(V_H)$ can lie outside $V_H$ (since $s_v c_v \neq 0$), so $F(V_H) \subseteq V_H$, hence $F(V_H) = V_H$ by finiteness of $V_H$ and injectivity of $F$, and matching coefficients gives $s_v c_v = c_{Fv}$ for all $v \in V_H$. For insufficiency of the binary map $F$ alone, let $H = X + Z$ ($c_X = c_Z = +1$) and take $U = Y \in \mathcal{C}_1$, whose binary action is $F = I_2$ ($F(V_H) = V_H$), yet $Y(X + Z)Y^\dagger = -(X + Z) \neq H$ because $s_X = s_Z = -1$. $\square$

:::

:::

### 2. Restricting the Hamiltonian

Any unitary symmetry gives invariant eigenspaces by L38. While every non-identity Hermitian Pauli symmetry can be rotated by a Clifford to a single-wire $Z$ and therefore has two equal sectors of size $2^{n-1}$, a general Clifford symmetry can possess fundamentally different spectral multiplicities.

:::theorem Sector-Dimension Inequivalence of General Clifford Symmetries

No Clifford symmetry $U \in \mathcal{C}_n$ with unequal eigenspace dimensions (or $\operatorname{Tr}(U) \neq 0$ when $U^2 = I$) can be unitarily conjugate to a single-wire Pauli $Z_1$. Explicitly, on $n = 3$ qubits, the Clifford reflection symmetry $U = \mathrm{SWAP}_{13}$ of an open $3$-spin chain has sector dimensions $6$ and $2$, whereas every Pauli involution has sector dimensions $4$ and $4$.

:::proof

Unitary conjugation preserves trace ($\operatorname{tr}(U A U^\dagger) = \operatorname{tr}(A)$) and eigenvalues ($\det(\lambda I - U A U^\dagger) = \det(\lambda I - A)$). For $n = 3$, any single-wire $Z_1$ satisfies $\operatorname{Tr}(Z_1) = 0$ and has $(+1)$-eigenspace and $(-1)$-eigenspace each of dimension $4$. For $U = \mathrm{SWAP}_{13}$ acting on computational basis kets $|b_1 b_2 b_3\rangle \mapsto |b_3 b_2 b_1\rangle$, the invariant diagonal basis states are precisely those with $b_1 = b_3$, namely $\{|0 b_2 0\rangle, |1 b_2 1\rangle : b_2 \in \{0, 1\}\}$ ($4$ basis vectors), while pairs $\{|0 b_2 1\rangle, |1 b_2 0\rangle\}$ form two $2$-cycles giving symmetric combinations $\frac{|0 b_2 1\rangle + |1 b_2 0\rangle}{\sqrt{2}}$ ($+1$ eigenvalue, $2$ vectors) and antisymmetric combinations $\frac{|0 b_2 1\rangle - |1 b_2 0\rangle}{\sqrt{2}}$ ($-1$ eigenvalue, $2$ vectors). Hence $\operatorname{Tr}(\mathrm{SWAP}_{13}) = 4$, $\dim V_{+1} = 4 + 2 = 6$, and $\dim V_{-1} = 2 \neq 4$, so no unitary $W$ can satisfy $W \mathrm{SWAP}_{13} W^\dagger = Z_1$. $\square$

:::

:::`
  },

  'L40-colored-graphs-interaction-graphs': {
    theory: String.raw`### 1. Construction of the Colored Interaction Graph

To discover hidden Clifford symmetries without enumerating exponentially many operators, we encode the commutation geometry and couplings of a Hamiltonian as a colored graph.

:::definition Colored Anticommutation Interaction Graph $G_H$

Given a canonicalized Pauli Hamiltonian $H = \sum_{j=1}^{M} c_j P_j$ over distinct non-identity Hermitian Pauli strings $P_j = P(v_j)$ with nonzero real coefficients $c_j$, its **colored interaction graph** $G_H = (V, E, c_V)$ consists of:
1. **Vertices:** $V = \{1, \dots, M\}$, one vertex per Pauli term $P_j$.
2. **Vertex Coloring:** $c_V(j) = c_j$ (or $|c_j|$ when sign flips $s_j \in \{\pm 1\}$ are permitted).
3. **Anticommutation Edges:** $(i, j) \in E$ if and only if $P_i$ and $P_j$ anticommute, i.e. $\langle v_i, v_j \rangle_s = 1$ in $\mathbb{F}_2$ (L18).

:::

### 2. Graph Automorphisms as Quantum Symmetries

A **color-preserving graph automorphism** of $G_H = (V, E, c_V)$ is a bijection $\phi: V \to V$ such that $c_V(\phi(j)) = c_V(j)$ for all $j \in V$ and $(\phi(i), \phi(j)) \in E \iff (i, j) \in E$ for all $i, j \in V$.

:::theorem Graph Automorphism Invariance: Necessary Condition and Non-Sufficiency

1. **Necessity:** Every Clifford symmetry $U \in \mathcal{C}_n$ of $H = \sum_{j=1}^M c_j P_j$ satisfying $U P_j U^\dagger = s_j P_{\phi(j)}$ induces an automorphism $\phi$ of $G_H$ preserving the unsigned vertex colors $|c_V|(j) = |c_j|$ (and preserving $c_V$ itself whenever every sign satisfies $s_j = +1$).
2. **Non-Sufficiency:** A color-preserving graph automorphism $\phi$ of $G_H$ does not guarantee a Clifford symmetry of $H$; both symplectic linearity on the underlying $\mathbb{F}_2^{2n}$ labels and sign consistency $s_j c_j = c_{\phi(j)}$ must be verified independently.

:::proof

For (1), let $U \in \mathcal{C}_n$ satisfy $U H U^\dagger = H$. By the Signed-Permutation Criterion (conjugating any Pauli string by $U \in \mathcal{C}_n$ maps $P_j$ to $\pm P_{\phi(j)}$), $U$ acts on $V$ via the bijection $\phi$ defined by $F(v_j) = v_{\phi(j)}$ with $s_j c_j = c_{\phi(j)}$. Taking absolute values immediately yields $|c_{\phi(j)}| = |s_j c_j| = |c_j|$ (and $c_{\phi(j)} = c_j$ if $s_j = +1$). Furthermore, because $F \in \mathrm{Sp}(2n, \mathbb{F}_2)$ preserves the symplectic inner product (equivalently, unitary conjugation preserves whether $P_i P_j = +P_j P_i$ or $-P_j P_i$),

$$
\langle v_{\phi(i)}, v_{\phi(j)} \rangle_s = \langle F v_i, F v_j \rangle_s = \langle v_i, v_j \rangle_s \pmod 2.
$$

Thus $(\phi(i), \phi(j)) \in E \iff (i, j) \in E$, so $\phi$ is a graph automorphism of $G_H$.

For (2), consider the $1$-qubit Hamiltonian $H = X_1 + Y_1 + Z_1$ ($c_X = c_Y = c_Z = +1$). Because $X_1, Y_1, Z_1$ pairwise anticommute, $G_H$ is the monochromatic complete graph $K_3$, so the vertex transposition $\phi = (X_1 \leftrightarrow Y_1)(Z_1)$ preserves every color and edge (and even corresponds to the invertible $\mathbb{F}_2$-linear symplectic map $F = \begin{pmatrix}0&1\\1&0\end{pmatrix} \in \mathrm{Sp}(2, \mathbb{F}_2)$ swapping $(1,0) \leftrightarrow (0,1)$ and fixing $(1,1)$). However, if there existed a unitary $U$ fixing all signs ($U X_1 U^\dagger = +Y_1$, $U Y_1 U^\dagger = +X_1$, $U Z_1 U^\dagger = +Z_1$), then conjugating the Pauli product $X_1 Y_1 = i Z_1$ by $U$ would give

$$
i Z_1 = U(i Z_1) U^\dagger = U(X_1 Y_1)U^\dagger = (U X_1 U^\dagger)(U Y_1 U^\dagger) = Y_1 X_1 = -i Z_1,
$$

a contradiction since $Z_1 \neq 0$. Thus $s_X = s_Y = s_Z = +1$ cannot hold simultaneously for any unitary, so $\phi$ lifts to no Clifford symmetry with all signs $+1$ (any Hadamard-type unitary $U$ swapping $X_1 \leftrightarrow Z_1$ or $X_1 \leftrightarrow Y_1$ must negate at least one Pauli). $\square$

:::

:::`
  },

  'L41-partition-refinement-backtracking': {
    theory: String.raw`### 1. Equitable Partition Refinement

Searching all $M!$ vertex permutations of a colored graph $G = (V, E, c)$ directly is infeasible for even modest $M$. Color refinement narrows the symmetry candidates deterministically without ever discarding a valid automorphism.

:::definition Ordered Partition, Equitable Refinement, and Color-Preserving Automorphism

Let $G = (V, E)$ be a finite graph. An **ordered partition** $\pi = (C_1, C_2, \dots, C_k)$ decomposes $V$ into disjoint nonempty subsets (cells) covering $V$. A partition $\pi$ is **equitable** if for every pair of cells $(C_a, C_b)$ and any two vertices $u, v \in C_a$, they have the same number of neighbors in $C_b$: $|N(u) \cap C_b| = |N(v) \cap C_b|$. Starting from an initial coloring $\pi^{(0)}$, one **refinement step** splits each cell $C_a$ according to the signature tuple $\bigl(|N(u) \cap C_1|, \dots, |N(u) \cap C_k|\bigr)$ ordered deterministically, repeating until $\pi^{(t+1)} = \pi^{(t)}$ reaches an equitable partition $\pi^*$.

:::

### 2. Individualization and Backtracking Search

An equitable partition $\pi^*$ is discrete ($|C_a| = 1$ for all $a$) only on sufficiently asymmetric graphs; highly regular graphs leave cells of size $|C_a| \ge 2$. Choosing one non-singleton cell, pinning (**individualizing**) a vertex $v \in C_a$ into its own singleton cell $(\{v\}, C_a \setminus \{v\})$, and re-running refinement branches a backtracking tree down to discrete leaves, where pairing corresponding positions across two discrete leaves yields candidate permutations verified against all edges and initial colors.

:::theorem Automorphism Invariance of Equitable Partition Refinement

Let $\pi^{(0)} = (C_1^{(0)}, \dots, C_{k_0}^{(0)})$ be an initial vertex partition and let $\phi \in \mathrm{Aut}(G, \pi^{(0)})$ be any graph automorphism mapping each initial cell onto itself ($\phi(C_j^{(0)}) = C_j^{(0)}$). Then at every refinement step $t \ge 0$, $\phi$ preserves every cell of $\pi^{(t)}$ setwise, and therefore preserves the equitable refinement $\pi^*$.

:::proof

We prove by induction on $t \ge 0$ (L01, L02) that $\phi(C_a^{(t)}) = C_a^{(t)}$ for every cell $C_a^{(t)}$ of $\pi^{(t)}$.

**Base case ($t = 0$).** By assumption $\phi$ preserves the initial color partition $\pi^{(0)}$, so $\phi(C_j^{(0)}) = C_j^{(0)}$ for all $1 \le j \le k_0$.

**Inductive step.** Assume $\phi(C_b^{(t)}) = C_b^{(t)}$ for every cell $b = 1, \dots, k_t$ in $\pi^{(t)}$. Because $\phi$ is a graph automorphism, $w \in N(u) \iff \phi(w) \in N(\phi(u))$, so $\phi$ maps $N(u)$ bijectively onto $N(\phi(u))$. Combined with $\phi(C_b^{(t)}) = C_b^{(t)}$, $\phi$ restricts to a bijection between the intersections:

$$
\phi\bigl(N(u) \cap C_b^{(t)}\bigr) = N(\phi(u)) \cap C_b^{(t)} \implies |N(u) \cap C_b^{(t)}| = |N(\phi(u)) \cap C_b^{(t)}|
$$

for every $b \in \{1, \dots, k_t\}$. Since also $u$ and $\phi(u)$ lie in the same cell $C_a^{(t)}$ of $\pi^{(t)}$, their cell-by-cell degree signature tuples $\bigl(|N(\cdot) \cap C_b^{(t)}|\bigr)_{b=1}^{k_t}$ are identical. Because $\pi^{(t+1)}$ partitions each cell $C_a^{(t)}$ purely by this tuple in a fixed deterministic order, $u$ and $\phi(u)$ land in the exact same subcell $C_{a'}^{(t+1)}$. Since $\phi$ is a bijection on finite $V$, mapping every element of $C_{a'}^{(t+1)}$ back into $C_{a'}^{(t+1)}$ forces $\phi(C_{a'}^{(t+1)}) = C_{a'}^{(t+1)}$.

Because every refinement strictly increases the number of cells until $\pi^{(t+1)} = \pi^{(t)}$ in at most $|V|$ steps, the stabilizing equitable partition $\pi^*$ is fixed setwise by $\phi$. Consequently, fixing any reference discrete leaf for one canonical vertex choice and backtracking across all alternative choices in the same cell explores a superset of every automorphism orbit without ever missing an automorphism. $\square$

:::

:::`
  },

  'L42-term-fixers-exact-kernel': {
    theory: String.raw`### 1. Definition of the Term Fixer Kernel

Not every symmetry needs to permute terms nontrivially: many quantum Hamiltonians possess exact Pauli symmetries $P(v)$ that commute with every individual Pauli term $P_j$ in $H$ (equivalently fixing every term under conjugation, $P(v) P_j P(v)^\dagger = P_j$).

:::definition Symplectic Term-Fixer Kernel

For a Hamiltonian $H = \sum_{j=1}^M c_j P(u_j)$ on $n$ qubits whose Pauli terms have binary symplectic vectors $u_j = (a_j, b_j) \in \mathbb{F}_2^{2n}$ ($a_j$ for $X$, $b_j$ for $Z$), the **term-fixer kernel** is

$$
\mathcal{K}(H) = \bigl\{ v = (x, z) \in \mathbb{F}_2^{2n} : \langle u_j, v \rangle_s = b_j \cdot x + a_j \cdot z = 0 \text{ in } \mathbb{F}_2 \text{ for all } j = 1, \dots, M \bigr\}.
$$

:::

### 2. Formulation as a Linear System over $\mathbb{F}_2$

Stacking the swapped rows $(b_j \mid a_j)$ into an $M \times 2n$ binary parity-check matrix $A$ over $\mathbb{F}_2$ converts all $M$ commutation equations into the homogeneous linear system $A v = 0$, whose nullspace over $\mathbb{F}_2$ (computed via Gaussian elimination in L04) gives an explicit basis for $\mathcal{K}(H)$.

:::theorem Term-Fixer Linear Algebra Theorem

A Hermitian Pauli string $P(v)$ fixes every individual term of $H = \sum_{j=1}^M c_j P(u_j)$ ($c_j \neq 0$) under conjugation if and only if $v \in \ker_{\mathbb{F}_2}(A) = \mathcal{K}(H)$, where row $j$ of $A$ is $(b_j \mid a_j)$. Moreover, if all terms of $H$ are distinct non-identity Paulis, then $P(v)$ commutes with $H$ as a whole if and only if $v \in \mathcal{K}(H)$.

:::proof

By the Binary Symplectic Commutation Theorem (L18), two Pauli strings $P(u_j)$ and $P(v)$ satisfy $[P(u_j), P(v)] = 0$ (equivalently $P(v) P(u_j) P(v)^\dagger = P(u_j)$ since $P(v)^2 = I$) if and only if their symplectic inner product vanishes in $\mathbb{F}_2$:

$$
\langle u_j, v \rangle_s = (b_j \cdot x + a_j \cdot z) \bmod 2 = (b_j \mid a_j) \cdot \begin{pmatrix} x \\ z \end{pmatrix} = 0.
$$

Therefore $v$ commutes simultaneously with $P(u_1), \dots, P(u_M)$ iff $A v = 0$ over $\mathbb{F}_2$, which is precisely $v \in \ker_{\mathbb{F}_2}(A) = \mathcal{K}(H)$. If $H$ is canonicalized with nonzero distinct terms, because distinct Pauli strings are linearly independent in $\mathbb{C}^{2^n \times 2^n}$, $[P(v), H] = 0 \iff [P(v), P(u_j)] = 0$ for all $j$, closing the equivalence. $\square$

:::

:::

### 3. Choose a commuting subgroup

Vectors in $\mathcal{K}(H)$ commute with every term of $H$, yet two vectors in $\mathcal{K}(H)$ need not commute with one another. Simultaneous block-diagonalization requires extracting a maximally commuting (**isotropic**) subspace of $\mathcal{K}(H)$ where every pair has symplectic inner product zero.

:::theorem Symplectic Decomposition and Maximal Isotropic Selection in $\mathcal{K}(H)$

Any subspace $W \subseteq \mathbb{F}_2^{2n}$ (in particular $W = \mathcal{K}(H)$) admits a basis $\mathcal{B} = \{p_1, q_1, \dots, p_r, q_r, z_1, \dots, z_s\}$ such that:
1. Each $(p_i, q_i)$ is an anticommuting hyperbolic pair ($\langle p_i, q_i \rangle_s = 1$) orthogonal under $\langle \cdot, \cdot \rangle_s$ to every other basis vector.
2. $\{z_1, \dots, z_s\}$ spans the **symplectic radical** $\operatorname{rad}(W) = \{w \in W : \langle w, w' \rangle_s = 0 \ \forall w' \in W\}$.
3. Consequently, selecting one member from each hyperbolic pair together with the radical yields a **maximal isotropic subspace** $S = \operatorname{span}\{p_1, \dots, p_r, z_1, \dots, z_s\} \subseteq W$ of dimension $k = r + s = \frac{1}{2}(\dim W + \dim \operatorname{rad}(W))$, defining an independent commuting abelian stabilizer group of size $2^k$.

:::proof

We induct on $\dim W$ over $\mathbb{F}_2$. If $\langle u, v \rangle_s = 0$ for every pair $u, v \in W$, then $W = \operatorname{rad}(W)$, $r = 0$, $s = \dim W$, and any $\mathbb{F}_2$-basis $\{z_1, \dots, z_s\}$ of $W$ satisfies (1)–(2). Otherwise, pick $p_1, q_1 \in W$ with $\langle p_1, q_1 \rangle_s = 1$. Because $\langle w, w \rangle_s = 0$ identically over $\mathbb{F}_2$ (alternating form, L06), $p_1$ and $q_1$ are necessarily linearly independent (if $q_1 = \alpha p_1$ then $\langle p_1, q_1 \rangle_s = 0$). For every $w \in W$, define its projected complement

$$
w' := w + \langle w, q_1 \rangle_s p_1 + \langle w, p_1 \rangle_s q_1 \in W.
$$

Using $\langle p_1, p_1 \rangle_s = \langle q_1, q_1 \rangle_s = 0$ and symmetry/alternation ($\langle q_1, p_1 \rangle_s = \langle p_1, q_1 \rangle_s = 1$ in $\mathbb{F}_2$),

$$
\langle w', p_1 \rangle_s = \langle w, p_1 \rangle_s + \langle w, p_1 \rangle_s \langle q_1, p_1 \rangle_s = 2\langle w, p_1 \rangle_s = 0, \qquad \langle w', q_1 \rangle_s = 2\langle w, q_1 \rangle_s = 0.
$$

Hence $W = \operatorname{span}\{p_1, q_1\} \oplus W'$ with $W' = \{w \in W : \langle w, p_1 \rangle_s = \langle w, q_1 \rangle_s = 0\}$ and $\dim W' = \dim W - 2$. By the induction hypothesis, $W'$ decomposes into $r - 1$ mutually orthogonal hyperbolic pairs plus $\operatorname{rad}(W') = \operatorname{rad}(W)$.

Clearly $S = \operatorname{span}\{p_1, \dots, p_r, z_1, \dots, z_s\}$ is isotropic ($\langle u, v \rangle_s = 0$ on all generators, hence by bilinearity on all of $S$) and has dimension $r + s$. To prove maximality, let $I \subseteq W$ be any isotropic subspace. Restricting $\langle \cdot, \cdot \rangle_s$ to $W/\operatorname{rad}(W) \cong \mathbb{F}_2^{2r}$ gives a non-degenerate symplectic form on a $2r$-dimensional space; by L06 (dimension of isotropic subspace plus its symplectic orthogonal complement equals $2r$), the image of $I$ in $W/\operatorname{rad}(W)$ has dimension at most $r$, so $\dim I \le r + \dim\operatorname{rad}(W) = r + s$. Since $\dim W = 2r + s$, we have $r + s = \frac{1}{2}(\dim W + s)$. $\square$

:::

:::`
  },

  'L43-commuting-paulis-sector-resolution': {
    theory: String.raw`### 1. The Diagonalization Theorem

Once an independent set of $k$ pairwise commuting Hermitian Pauli symmetries $S_1, \dots, S_k$ has been selected (for example, by L42), they share an eigenbasis, and an explicit Clifford unitary rotates all $k$ symmetries simultaneously onto single-qubit $Z$ operators on wires $1, \dots, k$.

:::definition Clifford Sector-Diagonalizing Circuit

A Clifford unitary $U \in \mathcal{C}_n$ **simultaneously diagonalizes** an independent, pairwise commuting Hermitian Pauli tuple $(S_1, \dots, S_k)$ ($S_j^2 = I$, $[S_i, S_j] = 0$) onto the prefix register if there exist signs $\eta_j \in \{\pm 1\}$ (or exact $+1$ signs using trailing $X_j$ bit flips) such that

$$
U S_j U^\dagger = Z_j \qquad \text{for every } j = 1, \dots, k.
$$

:::

:::theorem Constructive Simultaneous Clifford Diagonalization of Commuting Paulis

Let $S_1, \dots, S_k$ ($1 \le k \le n$) be linearly independent, pairwise commuting Hermitian Pauli operators on $n$ qubits ($S_j \neq \pm I$, with independent symplectic vectors in $\mathbb{F}_2^{2n}$). Then there exists a polynomial-size Clifford circuit $U \in \mathcal{C}_n$ constructed from single-qubit $H, S, X$ gates and $\mathrm{CNOT}$s such that $U S_j U^\dagger = Z_j$ for all $j = 1, \dots, k$.

:::proof

We construct $U$ iteratively for $j = 1, \dots, k$, maintaining at the start of iteration $j$ an independent, pairwise commuting tuple $(S_1^{(j)}, \dots, S_k^{(j)})$ related to $(S_1, \dots, S_k)$ by an already constructed Clifford unitary $U_{<j}$ and invertible row multiplications, such that $S_i^{(j)} = Z_i$ for all $1 \le i < j$.

**Base ($j = 1$).** $U_{<1} = I$ leaves the condition over $1 \le i < 1$ vacuously satisfied.

**Inductive step ($j$).** Since $S_j^{(j)}$ commutes with every $Z_i$ ($1 \le i < j$), on each prefix wire $i < j$ the Pauli factor of $S_j^{(j)}$ cannot be $X$ or $Y$, so it belongs to $\{I, Z\}$. Whenever wire $i < j$ carries $Z_i$, replace $S_j^{(j)}$ by the product $S_i^{(j)} S_j^{(j)} = Z_i S_j^{(j)}$ (which still commutes with all rows and preserves linear independence of the symplectic vectors). After clearing wires $1, \dots, j-1$ to identity $I$, independence guarantees $S_j^{(j)}$ cannot equal $\pm I$, so its support meets some suffix wire $p \ge j$ with non-identity factor $A_p \in \{X, Y, Z\}$.

Now act only on wires $\{j, \dots, n\}$ (fixing $Z_1, \dots, Z_{j-1}$ pointwise):
1. Apply $H_p$ if $A_p = X$, or $H_p S_p^\dagger$ if $A_p = Y$, turning wire $p$ into $Z_p$ (L22). For every other wire $q \ge j$ where $S_j^{(j)}$ is non-identity, likewise apply local $H_q$ or $H_q S_q^\dagger$ so every nontrivial factor of $S_j^{(j)}$ becomes $Z$.
2. For each other active wire $q$ carrying $Z_q$, apply $\mathrm{CNOT}_{q \to p}$: by L22, $\mathrm{CNOT}_{c \to t}$ fixes $Z_c$ and sends $Z_t \mapsto Z_c Z_t$, so $\mathrm{CNOT}_{q \to p}(Z_q Z_p)\mathrm{CNOT}_{q \to p}^\dagger = Z_q (Z_q Z_p) = Z_p$, folding all nontrivial factors into wire $p$ alone and leaving $\pm Z_p$.
3. If $p \neq j$, swap wire $p$ and wire $j$ using three $\mathrm{CNOT}$s ($\mathrm{SWAP}_{p, j} \in \mathcal{C}_n$); if the sign on $\pm Z_j$ is $-1$, apply $X_j$ (which maps $-Z_j \mapsto +Z_j$ while fixing all other wires). Call the combined suffix Clifford $V_j$; then $V_j S_j^{(j)} V_j^\dagger = Z_j$, while $V_j Z_i V_j^\dagger = Z_i$ for all $i < j$.
4. Under $V_j U_{<j}$ alone, any clearing multiplications $S_j \leftarrow \bigl(\prod_{i < j} S_i^{b_i}\bigr) S_j$ ($b_i \in \{0, 1\}$) performed prior to step 1 mean the unmodified generator $S_j$ was mapped to $\bigl(\prod_{i < j} Z_i^{b_i}\bigr) Z_j$. Conjugating next by $W_j = \prod_{i < j,\, b_i = 1} \mathrm{CNOT}_{i \to j}$ leaves every $Z_i$ ($i < j$) fixed while mapping $Z_j \mapsto \bigl(\prod_{i < j} Z_i^{b_i}\bigr) Z_j$, so $W_j V_j U_{<j}$ maps the original generator $S_j$ directly to $+Z_j$ and fixes every $Z_i$ ($i < j$). Setting $U_{\le j} = W_j V_j U_{<j}$ and updating $S_\ell^{(j+1)} := W_j V_j S_\ell^{(j)} (W_j V_j)^\dagger$ for $\ell > j$ preserves pairwise commutation and independence (since conjugation is an isomorphism) across $\mathcal{O}(kn)$ gates in total. Notice also that $k \le n$ because $\{Z_1, \dots, Z_k\}$ produces $k$ independent binary vectors in the $n$-dimensional isotropic subspace $\operatorname{span}\{e_{Z,1}, \dots, e_{Z,n}\} \subset \mathbb{F}_2^{2n}$. $\square$

:::

:::

### 2. Algorithmic Procedure

Track the accumulated $\pm 1$ phase bit on each pivot row and any row multiplications throughout elimination, or retain negative pivot signs and flip the target sector bit convention accordingly.

### 3. Hilbert Space Projection

:::theorem Reduced Dimension of Projected Commuting Sectors

After conjugating a Hamiltonian $H$ commuting with $S_1, \dots, S_k$ by the diagonalizing Clifford $U$ ($U S_j U^\dagger = Z_j$), every Pauli term in $U H U^\dagger = \sum_v c_v P'(v)$ acts exclusively by $I$ or $Z$ on wires $1, \dots, k$. Substituting fixed sector eigenvalues $z_j = s_j \in \{+1, -1\}$ yields a reduced Hamiltonian $H_{\vec{s}}$ acting on $n - k$ qubits with matrix dimension $2^{n-k}$.

:::proof

Because $U$ is unitary and $[H, S_j] = 0$, we have $[U H U^\dagger, U S_j U^\dagger] = [U H U^\dagger, Z_j] = 0$ for every $j \in \{1, \dots, k\}$. Because distinct Pauli strings are linearly independent, every retained Pauli term $P'(v)$ in canonicalized $U H U^\dagger$ must individually commute with $Z_1, \dots, Z_k$. Since $[X, Z] \neq 0$ and $[Y, Z] \neq 0$, the single-qubit factor of $P'(v)$ on each wire $j \in \{1, \dots, k\}$ must be either $I_j$ or $Z_j$. On the fixed computational eigenstate $|b_1 \cdots b_k\rangle$ with $(-1)^{b_j} = s_j$, we have $Z_j |b_j\rangle = s_j |b_j\rangle$ and $I_j |b_j\rangle = 1 \cdot |b_j\rangle$, so restricting $U H U^\dagger$ to $|b_1 \cdots b_k\rangle \otimes (\mathbb{C}^2)^{\otimes(n-k)}$ replaces each prefix operator $Z_j$ by the scalar $s_j$ and acts solely on the remaining $n - k$ qubits of Hilbert dimension $2^{n-k}$. $\square$

:::

:::`
  },

  'L44-block-diagonalization-pipeline': {
    theory: String.raw`### 1. The 5-Stage Block-Diagonalization Architecture

Combining the preceding modules yields an automated algebraic pipeline that shrinks exponentially large Hamiltonians before invoking an iterative or dense eigensolver:

1. Canonicalize the Pauli expansion $H = \sum_{j=1}^M c_j P_j$ over distinct Hermitian strings; use L39 and L40 to search for non-Pauli Clifford symmetries when needed.
2. Compute the symplectic term-fixer kernel $\mathcal{K}(H)$ with L42 and extract a maximal independent commuting subset $S_1, \dots, S_k$.
3. Construct the simultaneous Clifford diagonalizing circuit $U$ via L43 sending $U S_j U^\dagger = Z_j$, and conjugate every term of $H$ to $U H U^\dagger$.
4. Substitute the sector eigenvalue assignment $\vec{s} = (s_1, \dots, s_k) \in \{+1, -1\}^k$ on wires $1, \dots, k$ to obtain the $(n - k)$-qubit block $H_{\vec{s}}$.
5. Solve the requested symmetry sector $H_{\vec{s}}$, or compare $\min_{\vec{s}} \lambda_{\min}(H_{\vec{s}})$ across sectors when computing the global ground energy.

:::definition Symmetry-Reduced Sector Pipeline Map

Given an $n$-qubit Hamiltonian $H$ and $k$ independent commuting Pauli symmetries $S_1, \dots, S_k$ diagonalized by $U \in \mathcal{C}_n$ ($U S_j U^\dagger = Z_j$), for each binary sector label $b \in \{0, 1\}^k$ (with eigenvalue sign vector $s_j = (-1)^{b_j}$), the **projected sector block** $H_{\vec{s}}$ is the $(2^{n-k} \times 2^{n-k})$ Hermitian operator defined by

$$
|b\rangle\langle b| \otimes H_{\vec{s}} = \Pi_{\vec{s}}^{\mathrm{diag}} \left( U H U^\dagger \right) \Pi_{\vec{s}}^{\mathrm{diag}}, \qquad \Pi_{\vec{s}}^{\mathrm{diag}} := |b_1 \cdots b_k\rangle\langle b_1 \cdots b_k| \otimes I_{2^{n-k}}.
$$

:::

:::theorem Exact Isospectrality and Exponential Compression of the 5-Stage Pipeline

Let $H$ be any $n$-qubit Hermitian Hamiltonian reduced across $k$ independent commuting Pauli symmetries into the $2^k$ sector blocks $\{H_{\vec{s}}\}_{\vec{s} \in \{\pm 1\}^k}$. Then:

1. **Multiset Spectral Equivalence:** Counting eigenvalue multiplicities,
   $$
   \operatorname{spec}(H) = \bigsqcup_{\vec{s} \in \{\pm 1\}^k} \operatorname{spec}(H_{\vec{s}}), \qquad E_0(H) = \min_{\vec{s} \in \{\pm 1\}^k} E_0(H_{\vec{s}}).
   $$
2. **Vector Compression Ratio:** Dense or matrix-free state-vector storage per sector shrinks by factor $2^k$, from $2^n$ complex amplitudes to $2^{n-k}$ complex amplitudes.

:::proof

Because $U$ is unitary, $H$ and $U H U^\dagger$ are unitarily similar and therefore share the exact same eigenvalues with identical multiplicities (L08). By L43, every Pauli term in canonicalized $U H U^\dagger$ commutes with $Z_1, \dots, Z_k$ and thus carries only $I$ or $Z$ on the first $k$ wires. Consequently, $U H U^\dagger$ is strictly diagonal in the computational basis $\{|b\rangle\}_{b \in \{0,1\}^k}$ of the prefix register: for $b \neq b'$, every prefix $Z$-word sends $|b'\rangle$ to $\pm |b'\rangle \perp |b\rangle$, so $\bigl(|b\rangle\langle b| \otimes I\bigr) U H U^\dagger \bigl(|b'\rangle\langle b'| \otimes I\bigr) = 0$.

Ordering the global basis as $\bigoplus_{b \in \{0,1\}^k} |b\rangle \otimes (\mathbb{C}^2)^{\otimes(n-k)}$ therefore expresses $U H U^\dagger$ as the exact block-diagonal matrix $\operatorname{diag}(H_{\vec{s}^{(0)}}, \dots, H_{\vec{s}^{(2^k-1)}})$. The characteristic polynomial factors over diagonal blocks:

$$
\det(\lambda I_{2^n} - H) = \det(\lambda I_{2^n} - U H U^\dagger) = \prod_{\vec{s} \in \{\pm 1\}^k} \det(\lambda I_{2^{n-k}} - H_{\vec{s}}),
$$

which establishes equality of the eigenvalue multisets and hence $E_0(H) = \min_{\vec{s}} E_0(H_{\vec{s}})$. Each block acts on $n - k$ qubits of Hilbert space dimension $2^{n-k} = 2^n / 2^k$. $\square$

:::

:::

Each independent symmetry bit halves the block dimension while preserving the exact spectrum; total solve cost depends on both the reduced block size and how many sectors are required.`
  },

  'L45-krylov-subspaces-power-iteration': {
    theory: String.raw`### 1. Krylov Subspaces and Rayleigh Quotients

When a Hamiltonian or reduced sector matrix $A \in \mathbb{C}^{N \times N}$ is too large to factorize directly ($N = 2^{n-k}$), matrix-vector products $v \mapsto Av$ still remain computable. Collecting repeated images generates low-dimensional search subspaces adapted to the extreme eigenvalues.

:::definition Krylov Subspace, Rayleigh Quotient, and Shift-and-Invert Operator

Let $A \in \mathbb{C}^{N \times N}$ and let $v_1 \in \mathbb{C}^N$ be a nonzero starting vector.
1. The **order-$m$ Krylov subspace** is $\mathcal{K}_m(A, v_1) = \operatorname{span}\{v_1, A v_1, \dots, A^{m-1} v_1\}$.
2. For any unit vector $x \in \mathbb{C}^N$ ($\|x\|_2 = 1$), its **Rayleigh quotient** is $\theta(x) = x^\dagger A x$, with eigenpair residual vector $r(x) = A x - \theta(x) x$.
3. For a scalar shift $\sigma \notin \operatorname{spec}(A)$, the **shift-and-invert operator** is $(A - \sigma I)^{-1}$.

:::

### 2. Convergence of Power Iteration and Shift-and-Invert

Power iteration generates normalized iterates $v^{(k)} = \frac{A^k v_0}{\|A^k v_0\|_2}$. Convergence to a dominant eigenvector depends on both a non-zero initial projection and a strict spectral magnitude gap, whereas shift-and-invert transforms any interior eigenvalue close to $\sigma$ into the largest-magnitude eigenvalue.

:::theorem Geometric Convergence of Power Iteration

Let $A \in \mathbb{C}^{N \times N}$ be diagonalizable with eigenbasis $\{u_1, \dots, u_N\}$ corresponding to eigenvalues $\lambda_1, \dots, \lambda_N$ ordered so $|\lambda_1| > |\lambda_2| \ge \dots \ge |\lambda_N|$. Suppose $v_0 = \sum_{j=1}^N c_j u_j$ satisfies $c_1 \neq 0$, and define $\alpha_k := \operatorname{sgn}(\lambda_1^k c_1) = \frac{\lambda_1^k c_1}{|\lambda_1^k c_1|}$. Then the normalized power iterates converge geometrically to $u_1$ up to unit phase:

$$
\left\| \frac{A^k v_0}{\|A^k v_0\|_2} - \alpha_k \frac{u_1}{\|u_1\|_2} \right\|_2 \le 2 C_0 \left|\frac{\lambda_2}{\lambda_1}\right|^k, \qquad C_0 := \frac{1}{|c_1|\|u_1\|_2}\sum_{j=2}^N |c_j|\|u_j\|_2.
$$

:::proof

By linearity and the eigenvector property $A^k u_j = \lambda_j^k u_j$, factor out $\lambda_1^k c_1$:

$$
A^k v_0 = \lambda_1^k c_1 \left( u_1 + \sum_{j=2}^N \frac{c_j}{c_1}\left(\frac{\lambda_j}{\lambda_1}\right)^k u_j \right) =: \lambda_1^k c_1 (u_1 + w_k).
$$

Because $|\lambda_j / \lambda_1| \le |\lambda_2 / \lambda_1|$ for every $j \ge 2$, the triangle inequality gives

$$
\|w_k\|_2 \le \left|\frac{\lambda_2}{\lambda_1}\right|^k \sum_{j=2}^N \frac{|c_j|}{\|u_1\|_2^{-1} |c_1|} \frac{\|u_j\|_2}{\|u_1\|_2} = C_0 \|u_1\|_2 \left|\frac{\lambda_2}{\lambda_1}\right|^k.
$$

Writing $z_k := \frac{u_1 + w_k}{\|u_1\|_2}$, the normalized iterate satisfies $\frac{A^k v_0}{\|A^k v_0\|_2} = \alpha_k \frac{z_k}{\|z_k\|_2}$, while $\|z_k - \frac{u_1}{\|u_1\|_2}\|_2 = \frac{\|w_k\|_2}{\|u_1\|_2} \le C_0 |\lambda_2/\lambda_1|^k$. By the triangle inequality, $\bigl| \|z_k\|_2 - 1 \bigr| \le \|z_k - \frac{u_1}{\|u_1\|_2}\|_2$, so

$$
\left\| \frac{z_k}{\|z_k\|_2} - \frac{u_1}{\|u_1\|_2} \right\|_2 \le \left\| \frac{z_k}{\|z_k\|_2} - z_k \right\|_2 + \left\| z_k - \frac{u_1}{\|u_1\|_2} \right\|_2 = \bigl|1 - \|z_k\|_2\bigr| + \frac{\|w_k\|_2}{\|u_1\|_2} \le 2 C_0 \left|\frac{\lambda_2}{\lambda_1}\right|^k.
$$

Multiplying inside the norm by the unimodular scalar $\alpha_k$ ($|\alpha_k| = 1$) gives the stated phase-aligned bound, showing why $c_1 \neq 0$ and $|\lambda_2| < |\lambda_1|$ are essential. $\square$

:::

:::

:::theorem Spectral Transformation and Hermitian Residual Eigenvalue Bound

1. **Shift-and-Invert Spectral Mapping:** For any $\sigma \notin \operatorname{spec}(A)$, a scalar $\lambda$ is an eigenvalue of $A$ with eigenvector $u$ if and only if $(\lambda - \sigma)^{-1}$ is an eigenvalue of $(A - \sigma I)^{-1}$ with the same eigenvector $u$.
2. **Hermitian Residual Bound:** If $A = A^\dagger$ is Hermitian and $x \in \mathbb{C}^N$ is any unit vector with scalar $\theta \in \mathbb{R}$, then $A$ has at least one eigenvalue $\lambda$ satisfying $|\lambda - \theta| \le \|A x - \theta x\|_2$.

:::proof

For (1), since $\sigma \notin \operatorname{spec}(A)$, $(A - \sigma I)$ is invertible and $\lambda - \sigma \neq 0$ for every eigenvalue $\lambda$ of $A$. Hence

$$
A u = \lambda u \iff (A - \sigma I) u = (\lambda - \sigma) u \iff (A - \sigma I)^{-1} u = \frac{1}{\lambda - \sigma} u.
$$

Thus the eigenvalue closest to $\sigma$ attains the largest magnitude $|(\lambda - \sigma)^{-1}|$ under power iteration with $(A - \sigma I)^{-1}$.

For (2), by the spectral theorem for Hermitian matrices (L09), choose an orthonormal eigenbasis $\{e_1, \dots, e_N\}$ of $\mathbb{C}^N$ with $A e_j = \lambda_j e_j$ ($\lambda_j \in \mathbb{R}$). Expand $x = \sum_{j=1}^N \beta_j e_j$ with $\sum_{j=1}^N |\beta_j|^2 = \|x\|_2^2 = 1$. Since $\{(A - \theta I)e_j\} = \{(\lambda_j - \theta)e_j\}$ remains orthogonal, Parseval's identity (L09) yields

$$
\|A x - \theta x\|_2^2 = \sum_{j=1}^N |\beta_j|^2 |\lambda_j - \theta|^2 \ge \left(\min_{1 \le j \le N} |\lambda_j - \theta|^2\right) \sum_{j=1}^N |\beta_j|^2 = \min_{1 \le j \le N} |\lambda_j - \theta|^2.
$$

Taking nonnegative square roots yields $\min_j |\lambda_j - \theta| \le \|A x - \theta x\|_2$. $\square$

:::

:::`
  },

  'L46-lanczos-three-term-recurrence': {
    theory: String.raw`### 1. The Lanczos Tridiagonalization Process

Running Gram–Schmidt orthogonalization on a general Krylov basis $\mathcal{K}_m(A, q_1)$ requires storing and subtracting projections onto all $m - 1$ earlier vectors at step $m$. When $A$ is Hermitian, symmetry collapses that full orthogonalization to just three consecutive vectors.

:::definition Lanczos Recurrence and Tridiagonal Projection Matrix

Let $A = A^\dagger \in \mathbb{C}^{N \times N}$ be Hermitian, pick a unit vector $q_1 \in \mathbb{C}^N$, and set $q_0 = 0$, $\beta_0 = 0$. At step $j = 1, 2, \dots, m$, define

$$
w_j = A q_j - \beta_{j-1} q_{j-1}, \qquad \alpha_j = q_j^\dagger w_j, \qquad r_j = w_j - \alpha_j q_j, \qquad \beta_j = \|r_j\|_2,
$$

stopping at an invariant Krylov subspace if $\beta_j = 0$, and otherwise setting $q_{j+1} = r_j / \beta_j$. Collecting $Q_m = [q_1, \dots, q_m] \in \mathbb{C}^{N \times m}$ and defining the $m \times m$ real symmetric tridiagonal matrix

$$
T_m = \begin{pmatrix}
\alpha_1 & \beta_1 & & \\
\beta_1 & \alpha_2 & \ddots & \\
& \ddots & \ddots & \beta_{m-1} \\
& & \beta_{m-1} & \alpha_m
\end{pmatrix},
$$

the eigenvalues $\theta_i$ of $T_m$ are called **Ritz values**, and if $T_m y = \theta y$ ($\|y\|_2 = 1$), the vector $u = Q_m y$ is the corresponding **Ritz vector**.

:::

:::theorem Exact Three-Term Orthogonality, Matrix Recurrence, and Ritz Residual Formula

In exact arithmetic for Hermitian $A = A^\dagger$, as long as $\beta_1, \dots, \beta_{m-1} > 0$:

1. **Orthonormality & Real Symmetry:** $\{q_1, \dots, q_m\}$ is an orthonormal basis of $\mathcal{K}_m(A, q_1)$, every $\alpha_j$ is real, and $A q_j \perp q_i$ for all $1 \le i \le j - 2$.
2. **Matrix Decomposition:** $A Q_m = Q_m T_m + \beta_m q_{m+1} e_m^{\mathsf{T}}$ (with $q_{m+1} := 0$ when $\beta_m = 0$) and $Q_m^\dagger A Q_m = T_m$.
3. **Exact Ritz Residual:** For any normalized eigenpair $T_m y = \theta y$ ($\|y\|_2 = 1$), the Ritz vector $u = Q_m y$ satisfies $\|u\|_2 = 1$ and

$$
\|A u - \theta u\|_2 = \beta_m |e_m^{\mathsf{T}} y|.
$$

:::proof

We prove (1) by strong induction on $j \in \{1, \dots, m\}$, showing simultaneously that $\{q_1, \dots, q_j\}$ is an orthonormal basis of $\mathcal{K}_j(A, q_1)$ and $\alpha_j \in \mathbb{R}$.

**Base case ($j = 1$).** $\|q_1\|_2 = 1$, $\operatorname{span}\{q_1\} = \mathcal{K}_1(A, q_1)$, and $\alpha_1 = q_1^\dagger (A q_1) = (A q_1)^\dagger q_1 = \overline{\alpha_1} \in \mathbb{R}$ by Hermiticity $A^\dagger = A$.

**Inductive step.** Suppose $\{q_1, \dots, q_j\}$ is an orthonormal basis of $\mathcal{K}_j(A, q_1)$ and $\beta_j > 0$. By definition,

$$
q_{j+1} = \frac{1}{\beta_j}\bigl(A q_j - \alpha_j q_j - \beta_{j-1} q_{j-1}\bigr).
$$

First, $\alpha_j = q_j^\dagger (A q_j - \beta_{j-1} q_{j-1}) = q_j^\dagger A q_j \in \mathbb{R}$ since $q_j^\dagger q_{j-1} = 0$ and $A^\dagger = A$. Next check inner products $q_i^\dagger r_j$ for all $1 \le i \le j$:
- For $i = j$: $q_j^\dagger r_j = q_j^\dagger w_j - \alpha_j (q_j^\dagger q_j) = \alpha_j - \alpha_j = 0$.
- For $i = j - 1$ (when $j \ge 2$): using the recurrence at step $j-1$ ($A q_{j-1} = \beta_{j-2} q_{j-2} + \alpha_{j-1} q_{j-1} + \beta_{j-1} q_j$) and Hermiticity $A^\dagger = A$,
  $$
  q_{j-1}^\dagger r_j = q_{j-1}^\dagger A q_j - \beta_{j-1} (q_{j-1}^\dagger q_{j-1}) = (A q_{j-1})^\dagger q_j - \beta_{j-1} = \beta_{j-1}(q_j^\dagger q_j) - \beta_{j-1} = 0,
  $$
  since $q_{j-2}^\dagger q_j = q_{j-1}^\dagger q_j = 0$.
- For $1 \le i \le j - 2$: since $q_i \in \mathcal{K}_i(A, q_1)$, applying $A$ gives $A q_i \in \mathcal{K}_{i+1}(A, q_1) = \operatorname{span}\{q_1, \dots, q_{i+1}\} \subseteq \operatorname{span}\{q_1, \dots, q_{j-1}\}$. Hence $(A q_i)^\dagger q_j = 0$ by orthogonality of $q_j$ to $q_1, \dots, q_{j-1}$, so
  $$
  q_i^\dagger r_j = q_i^\dagger A q_j - \alpha_j (q_i^\dagger q_j) - \beta_{j-1}(q_i^\dagger q_{j-1}) = (A q_i)^\dagger q_j - 0 - 0 = 0.
  $$

Normalizing $q_{j+1} = r_j / \beta_j$ therefore adds a unit vector orthogonal to $q_1, \dots, q_j$ belonging to $\operatorname{span}\{q_{j-1}, q_j, A q_j\} \subseteq \mathcal{K}_{j+1}(A, q_1)$, completing the orthonormal basis of $\mathcal{K}_{j+1}(A, q_1)$.

For (2), rearranging the definition for each column $j = 1, \dots, m$ gives $A q_j = \beta_{j-1} q_{j-1} + \alpha_j q_j + \beta_j q_{j+1}$, which in matrix column form is precisely $A Q_m = Q_m T_m + \beta_m q_{m+1} e_m^{\mathsf{T}}$. Multiplying on the left by $Q_m^\dagger$ and using $Q_m^\dagger Q_m = I_m$ and $Q_m^\dagger q_{m+1} = 0$ yields $Q_m^\dagger A Q_m = T_m$.

For (3), let $T_m y = \theta y$ with $\|y\|_2 = 1$, and set $u = Q_m y$. Since $Q_m$ has orthonormal columns, $\|u\|_2 = \|y\|_2 = 1$. Multiplying $A Q_m - \theta Q_m = Q_m(T_m - \theta I_m) + \beta_m q_{m+1} e_m^{\mathsf{T}}$ on the right by $y$ cancels the first term and leaves $A u - \theta u = \beta_m (e_m^{\mathsf{T}} y) q_{m+1}$. Taking Euclidean norms and using $\|q_{m+1}\|_2 = 1$ yields $\|A u - \theta u\|_2 = \beta_m |e_m^{\mathsf{T}} y|$. Finite precision can slowly break orthogonality $Q_m^\dagger Q_m = I_m$, requiring explicit reorthogonalization steps to maintain orthogonality in practice. $\square$

:::

:::`
  },

  'L47-matrix-free-hamiltonian-products': {
    theory: String.raw`### 1. The Pauli Basis Action

Storing a dense $2^n \times 2^n$ Hamiltonian matrix becomes impossible long before storing two state vectors of length $2^n$. Instead of assembling matrix entries, matrix-free Lanczos evaluates $v \mapsto H v$ term by term using the exact bit-level action of each signed Pauli string.

:::definition Binary-Indexed Signed Pauli Action

Label qubit wires $q \in \{0, \dots, n-1\}$ so computational basis state $|k\rangle$ encodes integer $k = \sum_{q=0}^{n-1} k_q 2^q$ with bits $k_q \in \{0, 1\}$. Using the Hostens–Dehaene–De Moor phase convention, let a signed Hermitian Pauli operator be written as

$$
P = (-1)^r i^{|x \cap z|} X^x Z^z,
$$

where $x, z \in \{0, 1\}^n$ are binary masks (treated as $n$-bit integers via bitwise AND $\cap$ and bitwise XOR $\oplus$), $r \in \{0, 1\}$, and $|w| = \sum_{q=0}^{n-1} w_q$ denotes Hamming weight.

:::

:::theorem Exact Bitwise Action, Involution, and Collision-Free Property

For every computational basis vector $|k\rangle$ ($0 \le k < 2^n$), the signed Hermitian Pauli $P = (-1)^r i^{|x \cap z|} X^x Z^z$ satisfies:

1. **Bitwise Action Law:** $P |k\rangle = (-1)^{r + |k \cap z|} i^{|x \cap z|} |k \oplus x\rangle$.
2. **Involution Verification:** Applying $P$ twice yields $P^2 |k\rangle = |k\rangle$.
3. **Component-Wise Gather Rule:** For any state vector $v \in \mathbb{C}^{2^n}$, the $j$-th output amplitude $(P v)_j = \langle j | P | v \rangle$ reads a single input coordinate $k = j \oplus x$:
   $$
   (P v)_j = (-1)^{r + |k \cap z|} i^{|x \cap z|} \, v_{j \oplus x}.
   $$

:::proof

On each individual qubit $q \in \{0, \dots, n-1\}$, the operators $Z^{z_q}$ and $X^{x_q}$ act on $|k_q\rangle$ ($k_q \in \{0, 1\}$) by

$$
Z^{z_q} |k_q\rangle = (-1)^{k_q z_q} |k_q\rangle, \qquad X^{x_q} |k_q\rangle = |k_q \oplus x_q\rangle.
$$

Therefore $X^{x_q} Z^{z_q} |k_q\rangle = (-1)^{k_q z_q} |k_q \oplus x_q\rangle$. Multiplying across all $n$ tensor factors (L12) multiplies the signs into $(-1)^{\sum_{q=0}^{n-1} k_q z_q} = (-1)^{|k \cap z|}$ and shifts the basis integer bitwise to $|k \oplus x\rangle$. Multiplying by the scalar factor $(-1)^r i^{|x \cap z|}$ yields (1):

$$
P |k\rangle = (-1)^{r + |k \cap z|} i^{|x \cap z|} |k \oplus x\rangle.
$$

For (2), apply $P$ a second time to $|k \oplus x\rangle$:

$$
P^2 |k\rangle = (-1)^{2r + |k \cap z| + |(k \oplus x) \cap z|} \, i^{2 |x \cap z|} |k \oplus x \oplus x\rangle.
$$

In $\mathbb{F}_2$, $\bigl(|k \cap z| + |(k \oplus x) \cap z|\bigr) \bmod 2 = \sum_{q=0}^{n-1} \bigl(k_q z_q + (k_q \oplus x_q) z_q\bigr) \bmod 2 = \sum_{q=0}^{n-1} x_q z_q \bmod 2 = |x \cap z| \bmod 2$, while $i^{2|x \cap z|} = (-1)^{|x \cap z|}$ and $k \oplus x \oplus x = k$. Thus $P^2 |k\rangle = (-1)^{|x \cap z| + |x \cap z|} |k\rangle = |k\rangle$.

For (3), because the XOR map $k \mapsto j = k \oplus x$ is an involution ($j \oplus x = k$), it is a bijection on $\{0, \dots, 2^n - 1\}$, so expanding $|v\rangle = \sum_{k=0}^{2^n - 1} v_k |k\rangle$ gives

$$
P |v\rangle = \sum_{k=0}^{2^n - 1} (-1)^{r + |k \cap z|} i^{|x \cap z|} v_k |k \oplus x\rangle = \sum_{j=0}^{2^n - 1} (-1)^{r + |(j \oplus x) \cap z|} i^{|x \cap z|} v_{j \oplus x} |j\rangle,
$$

reading off $(P v)_j = (-1)^{r + |k \cap z|} i^{|x \cap z|} v_k$ with $k = j \oplus x$. $\square$

:::

:::

### 2. Matrix-Free Multiplication Algorithm

For a Hamiltonian $H = \sum_{m=1}^M c_m P_m$, evaluating $y = H v$ computes $y_j = \sum_{m=1}^M c_m (P_m v)_j$ using $O(M 2^n)$ arithmetic operations while holding only vectors of length $2^n$ instead of a $2^n \times 2^n$ dense matrix.

### 3. Cache and Memory Efficiency

Because $k \mapsto j \oplus x$ is a bijection, every output index receives exactly one contribution per Pauli term without write conflicts across parallel threads; memory throughput depends on which bits appear in $x_m$ and whether terms are looped inside output chunks or streamed across vectors.`
  },

  'L48-convergence-precision-architecture': {
    theory: String.raw`### 1. Orthogonality Loss, Ghost Eigenvalues, and Spectral Gaps

In finite-precision floating-point arithmetic, the computed Lanczos vectors satisfy a perturbed three-term relation $A \widehat{Q}_m = \widehat{Q}_m \widehat{T}_m + \widehat{\beta}_m \widehat{q}_{m+1} e_m^{\mathsf{T}} + E_m$ where $\|E_m\|_2$ reflects rounding at unit roundoff $u$ (L86). Once a Ritz pair converges closely to an extreme eigenvalue, tiny rounding components aligned with that eigenvector grow exponentially inside subsequent residuals and spawn duplicate **ghost eigenvalues** alongside the true eigenvalue.

:::definition Orthogonality Drift and Spectral Isolation Gap

Let $\widehat{Q}_m = [\widehat{q}_1, \dots, \widehat{q}_m] \in \mathbb{C}^{N \times m}$ contain the computed Lanczos vectors.
1. The **loss of orthogonality** at step $m$ is measured by $\|I_m - \widehat{Q}_m^\dagger \widehat{Q}_m\|_2$.
2. For a Hermitian matrix $A = A^\dagger$ and a scalar approximation $\theta \in \mathbb{R}$ closest to a simple eigenvalue $\lambda_1 \in \operatorname{spec}(A)$ with unit eigenvector $u_1$, the **spectral isolation gap** is $\delta := \min_{\lambda_j \neq \lambda_1} |\lambda_j - \theta|$.

:::

### 2. Why Residuals Alone Do Not Bound Eigenvector Accuracy or Multiplicity

:::theorem Residual, Gap, and Eigenvector Angle Bound (Davis–Kahan Variant)

Let $A = A^\dagger \in \mathbb{C}^{N \times N}$ be Hermitian with simple target eigenvalue $\lambda_1$ (unit eigenvector $u_1$) and orthogonal complement $u_1^\perp$. Let $x \in \mathbb{C}^N$ ($\|x\|_2 = 1$) be any unit approximation (such as a normalized Ritz vector) with $\theta = x^\dagger A x$ and residual $r = A x - \theta x$. Decompose $x = \cos\phi \cdot e^{i\gamma} u_1 + \sin\phi \cdot u_\perp$ with $\phi \in [0, \pi/2]$ and unit $u_\perp \perp u_1$. If $\delta = \min_{j \ge 2} |\lambda_j - \theta| > 0$, then:

1. **Eigenvalue Distance:** $|\lambda_1 - \theta|$ (more generally $\min_j |\lambda_j - \theta|$) satisfies $\min_j |\lambda_j - \theta| \le \|r\|_2$.
2. **Eigenvector Direction Error:**
   $$
   \sin\phi \le \frac{\|r\|_2}{\delta}.
   $$
3. **Ghost Detection Criterion:** If two unit approximations $x_1, x_2$ both have small residuals for the same Ritz cluster yet $|\langle x_1, x_2 \rangle| \approx 1$, the orthogonal projection $\|x_2 - \langle x_1, x_2 \rangle x_1\|_2 = \sqrt{1 - |\langle x_1, x_2 \rangle|^2}$ approaches zero, ruling out a genuine $2$-dimensional eigenspace.

:::proof

Choose an orthonormal eigenbasis $\{u_1, u_2, \dots, u_N\}$ of $A$ with $A u_j = \lambda_j u_j$ ($\lambda_j \in \mathbb{R}$, L09). Write the orthogonal component along $u_1^\perp$ as $\sin\phi \, u_\perp = \sum_{j=2}^N c_j u_j$, so by Parseval's identity $\sum_{j=2}^N |c_j|^2 = \sin^2\phi$. Applying $(A - \theta I)$ yields

$$
r = (A - \theta I)x = \cos\phi\, e^{i\gamma}(\lambda_1 - \theta) u_1 + \sum_{j=2}^N c_j (\lambda_j - \theta) u_j.
$$

Because $u_1, \dots, u_N$ are orthonormal, taking squared Euclidean norms separates every term cleanly:

$$
\|r\|_2^2 = \cos^2\phi\, |\lambda_1 - \theta|^2 + \sum_{j=2}^N |c_j|^2 |\lambda_j - \theta|^2.
$$

Statement (1) follows from $\cos^2\phi + \sum_{j=2}^N |c_j|^2 = 1$, just as in L45. Dropping the nonnegative first term and bounding $|\lambda_j - \theta| \ge \delta$ on every $j \ge 2$ gives

$$
\|r\|_2^2 \ge \sum_{j=2}^N |c_j|^2 \delta^2 = \delta^2 \sin^2\phi \implies \sin\phi \le \frac{\|r\|_2}{\delta},
$$

proving (2) and showing explicitly how a tiny gap $\delta$ permits a large eigenvector error $\sin\phi$ even when $\|r\|_2$ is small. Finally, for (3), decomposing $x_2 = \langle x_1, x_2 \rangle x_1 + x_\perp$ with $x_\perp \perp x_1$ gives $1 = \|x_2\|_2^2 = |\langle x_1, x_2 \rangle|^2 + \|x_\perp\|_2^2$ by Pythagoras, so $\|x_2 - \langle x_1, x_2 \rangle x_1\|_2 = \sqrt{1 - |\langle x_1, x_2 \rangle|^2}$. Hence nearly collinear ghost vectors lose linear independence before signaling true spectral degeneracy, motivating full or selective reorthogonalization against converged Ritz directions and explicit checks on both $\|r\|_2$ and $\|I_m - \widehat{Q}_m^\dagger \widehat{Q}_m\|_2$. $\square$

:::

:::`
  }
};
