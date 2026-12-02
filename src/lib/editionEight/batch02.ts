export const EDITION_EIGHT_BATCH_02: Record<string, { theory: string }> = {
  'L13-density-matrices-mixed-states': {
    theory: String.raw`### Compare coherent and incoherent preparations

Quantum mechanics must describe both isolated pure preparations and ensembles whose classical preparation parameters are uncertain or whose partner subsystems are unobserved. An outer product $\lvert v\rangle\langle w\rvert$ acts on any vector $u$ by mapping $u \mapsto v\langle w, u\rangle$. For a square operator $A$ on a $d$-dimensional complex Hilbert space $\mathcal{H}$ with orthonormal basis $\{|e_k\rangle\}_{k=1}^d$, the trace is $\operatorname{Tr}(A) = \sum_{k=1}^d \langle e_k | A | e_k \rangle$, and a Hermitian operator $A = A^\dagger$ is positive semidefinite ($A \succeq 0$) when $\langle v, A v \rangle \ge 0$ for all $v \in \mathcal{H}$. A measurement outcome is represented by an effect $0 \preceq E \preceq I$, meaning both $E$ and $I - E$ are positive semidefinite.

:::definition Density Operator, Purity, and Mixed-State Born Rule

A **density operator** on a finite-dimensional Hilbert space $\mathcal{H}$ is a Hermitian, positive semidefinite operator $\rho$ ($\rho = \rho^\dagger$, $\langle v, \rho v\rangle \ge 0$ for all $v \in \mathcal{H}$) satisfying $\operatorname{Tr}(\rho) = 1$.

- A density operator is a **pure state** if $\rho = |\psi\rangle\langle\psi|$ for some unit vector $|\psi\rangle \in \mathcal{H}$, and a **mixed state** otherwise.
- A classical preparation that outputs unit state $|\psi_i\rangle$ with probability $p_i \ge 0$ ($\sum_i p_i = 1$) is represented by $\rho = \sum_i p_i |\psi_i\rangle\langle\psi_i|$.
- The **purity** of $\rho$ is $\operatorname{Tr}(\rho^2)$, and the **Born probability** of an outcome effect $E$ is $\Pr(E) = \operatorname{Tr}(E\rho)$.

:::

Two preparations that yield the same density operator $\rho$ produce identical probabilities $\operatorname{Tr}(E\rho)$ for every effect $E$ on that system and are therefore statistically indistinguishable by local measurements. Comparing $\rho_\Phi = |\Phi^+\rangle\langle\Phi^+|$ against the equal classical mixture $\rho_{\mathrm{mix}} = \frac{1}{2}|00\rangle\langle 00| + \frac{1}{2}|11\rangle\langle 11|$ illustrates the role of coherence:

$$
\rho_\Phi = \frac{1}{2}\Bigl(|00\rangle\langle 00| + |11\rangle\langle 11| + |00\rangle\langle 11| + |11\rangle\langle 00|\Bigr), \qquad \rho_{\mathrm{mix}} = \frac{1}{2}\Bigl(|00\rangle\langle 00| + |11\rangle\langle 11|\Bigr).
$$

Both share the same computational-basis diagonal entries, whereas $\rho_\Phi$ carries off-diagonal coherence terms $|00\rangle\langle 11|/2$ and $|11\rangle\langle 00|/2$.

:::theorem Ensemble Representation and Purity Criterion

Let $\mathcal{H}$ be a $d$-dimensional complex Hilbert space.

1. Every ensemble operator $\rho = \sum_{i=1}^k p_i |\psi_i\rangle\langle\psi_i|$ with $p_i \ge 0$, $\sum_{i=1}^k p_i = 1$, and $\||\psi_i\rangle\| = 1$ is a valid density operator satisfying $\operatorname{Tr}(E\rho) = \sum_{i=1}^k p_i \langle \psi_i | E | \psi_i \rangle$ for every effect $E$.
2. Conversely, every density operator $\rho$ admits an orthonormal ensemble decomposition $\rho = \sum_{j=1}^d \lambda_j |u_j\rangle\langle u_j|$ with $\lambda_j \ge 0$ and $\sum_{j=1}^d \lambda_j = 1$.
3. Every density operator satisfies $\frac{1}{d} \le \operatorname{Tr}(\rho^2) \le 1$, with $\operatorname{Tr}(\rho^2) = 1$ if and only if $\rho$ is a pure state.

:::proof

**Part 1.** For each $i$, $(|\psi_i\rangle\langle\psi_i|)^\dagger = |\psi_i\rangle\langle\psi_i|$, so $\rho^\dagger = \sum_i p_i |\psi_i\rangle\langle\psi_i| = \rho$. For any $v \in \mathcal{H}$,

$$
\langle v, \rho v \rangle = \sum_{i=1}^k p_i \langle v | \psi_i \rangle \langle \psi_i | v \rangle = \sum_{i=1}^k p_i |\langle \psi_i | v \rangle|^2 \ge 0.
$$

Extending $|\psi_i\rangle$ to an orthonormal basis gives $\operatorname{Tr}(|\psi_i\rangle\langle\psi_i|) = \langle \psi_i | \psi_i \rangle = 1$, so by linearity $\operatorname{Tr}(\rho) = \sum_i p_i = 1$. Similarly, in any orthonormal basis $\{|e_r\rangle\}_{r=1}^d$, using $\sum_r |e_r\rangle\langle e_r| = I$,

$$
\operatorname{Tr}(E|\psi_i\rangle\langle\psi_i|) = \sum_{r=1}^d \langle e_r | E | \psi_i \rangle \langle \psi_i | e_r \rangle = \langle \psi_i | \left(\sum_{r=1}^d |e_r\rangle\langle e_r|\right) E | \psi_i \rangle = \langle \psi_i | E | \psi_i \rangle,
$$

and linearity yields $\operatorname{Tr}(E\rho) = \sum_{i=1}^k p_i \langle \psi_i | E | \psi_i \rangle$.

**Part 2.** We prove by induction on $d = \dim(\mathcal{H})$ that every Hermitian operator $A$ on $\mathcal{H}$ has an orthonormal eigenbasis with real eigenvalues. If $d = 1$, pick any unit vector $|u_1\rangle$; then $A|u_1\rangle = \lambda_1 |u_1\rangle$ with $\lambda_1 = \langle u_1, A u_1\rangle = \langle A u_1, u_1\rangle = \overline{\lambda_1} \in \mathbb{R}$. For $d > 1$, choose any nonzero $v \in \mathcal{H}$. The $d+1$ vectors $v, Av, \dots, A^d v$ are linearly dependent, so some nonzero polynomial $q(t) = c_m \prod_{r=1}^m (t - \mu_r)$ over $\mathbb{C}$ satisfies $q(A)v = 0$. At least one factor $A - \mu_r I$ cannot be injective (otherwise $q(A)$ would be invertible), supplying a unit eigenvector $|u_1\rangle$ with $A|u_1\rangle = \lambda_1 |u_1\rangle$. As above, Hermiticity gives $\lambda_1 = \langle u_1, A u_1\rangle \in \mathbb{R}$. If $w \in u_1^\perp$, then $\langle u_1, A w\rangle = \langle A u_1, w\rangle = \lambda_1 \langle u_1, w\rangle = 0$, so $A$ restricts to a Hermitian operator on the $(d-1)$-dimensional space $u_1^\perp$. By the induction hypothesis, $u_1^\perp$ has an orthonormal eigenbasis $\{|u_2\rangle, \dots, |u_d\rangle\}$ with real eigenvalues $\lambda_2, \dots, \lambda_d$. Applying this to $\rho$ gives $\rho = \sum_{j=1}^d \lambda_j |u_j\rangle\langle u_j|$ with $\lambda_j = \langle u_j, \rho u_j \rangle \ge 0$ and $\sum_{j=1}^d \lambda_j = \operatorname{Tr}(\rho) = 1$.

**Part 3.** Using the orthonormal eigenbasis from Part 2, $\rho^2 = \sum_{j=1}^d \lambda_j^2 |u_j\rangle\langle u_j|$ and $\operatorname{Tr}(\rho^2) = \sum_{j=1}^d \lambda_j^2$. By the Cauchy–Schwarz inequality on $(\lambda_1,\dots,\lambda_d)$ and $(1,\dots,1)$ in $\mathbb{C}^d$,

$$
1 = \left(\sum_{j=1}^d \lambda_j \cdot 1\right)^2 \le \left(\sum_{j=1}^d \lambda_j^2\right)\left(\sum_{j=1}^d 1^2\right) = d\operatorname{Tr}(\rho^2),
$$

giving $\operatorname{Tr}(\rho^2) \ge 1/d$. For the upper bound, since $\lambda_j \ge 0$ and $\sum_j \lambda_j = 1$, every $\lambda_j \in [0, 1]$, hence $\lambda_j^2 \le \lambda_j$ with equality if and only if $\lambda_j \in \{0, 1\}$. Therefore

$$
\operatorname{Tr}(\rho^2) = \sum_{j=1}^d \lambda_j^2 \le \sum_{j=1}^d \lambda_j = 1.
$$

If $\rho = |\psi\rangle\langle\psi|$ is pure, then $\rho^2 = |\psi\rangle\langle\psi|\psi\rangle\langle\psi| = \rho$, so $\operatorname{Tr}(\rho^2) = \operatorname{Tr}(\rho) = 1$. Conversely, if $\operatorname{Tr}(\rho^2) = 1$, then $\sum_{j=1}^d (\lambda_j - \lambda_j^2) = 0$ with each term nonnegative, forcing $\lambda_j \in \{0, 1\}$ for all $j$. Combined with $\sum_{j=1}^d \lambda_j = 1$, exactly one index $j_0$ satisfies $\lambda_{j_0} = 1$ and all other $\lambda_j = 0$, so $\rho = |u_{j_0}\rangle\langle u_{j_0}|$ is pure. $\square$

:::

:::

### Trace out the subsystem you cannot measure

When an observer only accesses subsystem $A$ of a composite space $\mathcal{H}_A \otimes \mathcal{H}_B$, local measurements correspond to effects of the form $E_A \otimes I_B$. Tracing out subsystem $B$ produces the marginal operator on $\mathcal{H}_A$ that governs all local statistics.

:::definition Partial Trace and Reduced Density Operator

Let $\mathcal{H}_A$ and $\mathcal{H}_B$ have orthonormal bases $\{|i\rangle_A\}$ and $\{|j\rangle_B\}$. The **partial trace** over $B$ is the linear map $\operatorname{Tr}_B : \mathcal{L}(\mathcal{H}_A \otimes \mathcal{H}_B) \to \mathcal{L}(\mathcal{H}_A)$ defined on basis outer products by

$$
\operatorname{Tr}_B\bigl(|i\rangle\langle k| \otimes |j\rangle\langle \ell|\bigr) = \delta_{j\ell}\,|i\rangle\langle k|,
$$

or equivalently for any operator $M$ on $\mathcal{H}_A \otimes \mathcal{H}_B$ by $\operatorname{Tr}_B(M) = \sum_j (I_A \otimes \langle j|_B)\, M \,(I_A \otimes |j\rangle_B)$. For a bipartite density operator $\rho_{AB}$, the **reduced density operator** on $A$ is $\rho_A = \operatorname{Tr}_B(\rho_{AB})$.

:::

In the Bell state $\rho_\Phi = |\Phi^+\rangle\langle\Phi^+|$, the cross terms $|00\rangle\langle 11|/2$ and $|11\rangle\langle 00|/2$ carry unequal indices on $B$ ($0 \ne 1$) and therefore vanish under $\operatorname{Tr}_B$, leaving $\rho_A = I_A/2$. Even though the global state is pure ($\operatorname{Tr}(\rho_\Phi^2) = 1$), the subsystem state is maximally mixed ($\operatorname{Tr}(\rho_A^2) = 1/2$).

:::theorem Marginal Uniqueness and Entanglement-Induced Mixedness

Let $\rho_{AB}$ be a density operator on $\mathcal{H}_A \otimes \mathcal{H}_B$.

1. The reduced operator $\rho_A = \operatorname{Tr}_B(\rho_{AB})$ is a valid density operator on $\mathcal{H}_A$ and is the **unique** operator on $\mathcal{H}_A$ satisfying $\operatorname{Tr}(E_A \rho_A) = \operatorname{Tr}\bigl((E_A \otimes I_B)\rho_{AB}\bigr)$ for all effects $0 \preceq E_A \preceq I_A$.
2. For a normalized two-qubit pure state $|\psi\rangle = \sum_{i,j\in\{0,1\}} M_{ij}|ij\rangle$ with coefficient matrix $M \in \mathbb{C}^{2\times 2}$, the reduced state on the first qubit is $\rho_A = M M^\dagger$ and its purity satisfies

$$
\operatorname{Tr}(\rho_A^2) = 1 - 2|\det M|^2.
$$

Consequently, $\rho_A$ is pure if and only if $|\psi\rangle$ is a product state; in particular, for $|\Phi^+\rangle = \frac{1}{\sqrt{2}}(|00\rangle + |11\rangle)$, $\operatorname{Tr}(\rho_\Phi^2) = 1$ while $\operatorname{Tr}(\rho_A^2) = 1/2$.

:::proof

**Part 1 (Validity, marginal identity, and uniqueness).** For each basis vector $|j\rangle_B$, define $K_j = I_A \otimes \langle j|_B : \mathcal{H}_A \otimes \mathcal{H}_B \to \mathcal{H}_A$, whose adjoint is $K_j^\dagger = I_A \otimes |j\rangle_B$. Then $\rho_A = \sum_j K_j \rho_{AB} K_j^\dagger$ is Hermitian because $(K_j \rho_{AB} K_j^\dagger)^\dagger = K_j \rho_{AB}^\dagger K_j^\dagger = K_j \rho_{AB} K_j^\dagger$. For any $|v\rangle \in \mathcal{H}_A$,

$$
\langle v, \rho_A v \rangle = \sum_j \langle K_j^\dagger v,\, \rho_{AB}\, K_j^\dagger v \rangle \ge 0
$$

since $\rho_{AB} \succeq 0$. Moreover, $\operatorname{Tr}(\rho_A) = \sum_i \langle i | \rho_A | i \rangle = \sum_{i,j} \langle ij | \rho_{AB} | ij \rangle = \operatorname{Tr}(\rho_{AB}) = 1$.

To verify the marginal expectation identity, take any operator $E_A$ on $\mathcal{H}_A$. Since $E_A$ acts only on $\mathcal{H}_A$, $E_A K_j = K_j(E_A \otimes I_B)$, so

$$
\operatorname{Tr}(E_A \rho_A) = \sum_{i,j} \langle i | E_A K_j \rho_{AB} K_j^\dagger | i \rangle = \sum_{i,j} \langle ij | (E_A \otimes I_B) \rho_{AB} | ij \rangle = \operatorname{Tr}\bigl((E_A \otimes I_B)\rho_{AB}\bigr).
$$

For uniqueness, suppose $\sigma_A$ also satisfies $\operatorname{Tr}(E_A \sigma_A) = \operatorname{Tr}(E_A \rho_A)$ for all effects $0 \preceq E_A \preceq I_A$, and set $\Delta = \rho_A - \sigma_A$. For every unit vector $|u\rangle \in \mathcal{H}_A$, the rank-one projection $E_A = |u\rangle\langle u|$ satisfies $0 \preceq E_A \preceq I_A$ (as $0 \le |\langle u, w\rangle|^2 \le \|w\|^2$ by Cauchy–Schwarz), so $\langle u, \Delta u\rangle = \operatorname{Tr}(|u\rangle\langle u| \Delta) = 0$. Scaling yields $\langle v, \Delta v\rangle = 0$ for all $v \in \mathcal{H}_A$. Applying the polarization identity to any $x, y \in \mathcal{H}_A$,

$$
\langle x, \Delta y \rangle = \frac{1}{4}\sum_{r=0}^3 i^{-r} \langle x + i^r y,\, \Delta (x + i^r y) \rangle = 0,
$$

because the cross terms cancel via $\sum_{r=0}^3 i^{-r} = 0$, $\sum_{r=0}^3 i^{-2r} = 0$, and $\sum_{r=0}^3 1 = 4$. Hence $\Delta = 0$, so $\sigma_A = \rho_A$.

**Part 2 (Two-qubit purity and product test).** Expanding $|\psi\rangle\langle\psi|$ in the computational basis gives

$$
\rho_A = \operatorname{Tr}_B\!\left(\sum_{i,j,k,\ell\in\{0,1\}} M_{ij}\overline{M_{k\ell}}\,|i\rangle\langle k| \otimes |j\rangle\langle \ell|\right) = \sum_{i,k\in\{0,1\}} \left(\sum_{j\in\{0,1\}} M_{ij}\overline{M_{kj}}\right) |i\rangle\langle k| = M M^\dagger.
$$

Normalization of $|\psi\rangle$ gives $\operatorname{Tr}(M M^\dagger) = \sum_{i,j} |M_{ij}|^2 = 1$. For any $2 \times 2$ matrix $R = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, direct multiplication yields

$$
\operatorname{Tr}(R^2) = a^2 + 2bc + d^2 = (a + d)^2 - 2(ad - bc) = (\operatorname{Tr} R)^2 - 2\det R.
$$

Setting $R = \rho_A = M M^\dagger$ and using $\det(M M^\dagger) = \det(M)\overline{\det(M)} = |\det M|^2$ gives

$$
\operatorname{Tr}(\rho_A^2) = 1 - 2|\det M|^2.
$$

By Part 3 of the previous theorem, $\rho_A$ is pure if and only if $\operatorname{Tr}(\rho_A^2) = 1$, which holds if and only if $\det M = 0$, i.e., if and only if $|\psi\rangle$ is a product state. For $|\Phi^+\rangle$, $M = \frac{1}{\sqrt{2}}I_2$ satisfies $\det M = 1/2$, so $\rho_A = M M^\dagger = \frac{1}{2}I_2$ and $\operatorname{Tr}(\rho_A^2) = 1 - 2(1/4) = 1/2$, while $\operatorname{Tr}(\rho_\Phi^2) = 1$. $\square$

:::

:::`
  },

  'L14-circuit-model-universal-sets': {
    theory: String.raw`### 1. The circuit model

A quantum circuit transforms an $n$-qubit register by applying elementary unitary gates sequentially in time. In a matrix product $U_m \cdots U_2 U_1$, the rightmost gate $U_1$ acts first on the input ket and $U_m$ acts last. Because overall phase factors $e^{i\alpha}$ cancel in every Born-rule modulus squared, quantum gates are physically classified only up to global phase.

:::definition Quantum Circuit, Projective Equivalence, and Universality

Let $\mathcal{G} \subset \mathrm{U}(2^n)$ be a finite gate set on $n$ qubits, and define the **operator norm** of a matrix $A \in \mathbb{C}^{2^n \times 2^n}$ by $\|A\|_{\mathrm{op}} = \sup_{\|v\|=1} \|Av\|$.

1. A **circuit** over $\mathcal{G}$ is a finite product $U = U_m \cdots U_1$ with $U_k \in \mathcal{G}$.
2. Two unitaries $U, V \in \mathrm{U}(2^n)$ are **projectively equivalent** ($U \sim V$) if $U = e^{i\alpha} V$ for some $\alpha \in \mathbb{R}$. The quotient $\mathrm{PU}(2^n) = \mathrm{U}(2^n)/\mathrm{U}(1)$ is the **projective unitary group**, with equivalence classes denoted $[U]$.
3. The gate set $\mathcal{G}$ is **universal** (in the projective sense) if the subgroup $\langle \mathcal{G} \rangle$ projects to a dense subset of $\mathrm{PU}(2^n)$, meaning that for every $V \in \mathrm{U}(2^n)$ and every $\varepsilon > 0$ there exist $U \in \langle \mathcal{G} \rangle$ and $\alpha \in \mathbb{R}$ such that $\|e^{i\alpha} U - V\|_{\mathrm{op}} < \varepsilon$.

:::

When compiling a target circuit $V_m \cdots V_1$ by approximating each elementary gate $V_k$ with a synthesized block $U_k$, unitary norm preservation guarantees that gate-by-gate errors accumulate at most linearly in the gate count $m$.

:::theorem Global Phase Invariance and Linear Error Accumulation

1. If $U = e^{i\alpha} V$ in $\mathrm{U}(2^n)$, then $|\langle \phi | U | \psi \rangle|^2 = |\langle \phi | V | \psi \rangle|^2$ for all unit states $|\psi\rangle, |\phi\rangle \in \mathbb{C}^{2^n}$; hence $U$ and $V$ yield identical measurement distributions in every orthonormal basis.
2. For any unitaries $U_1, \dots, U_m, V_1, \dots, V_m \in \mathrm{U}(2^n)$,

$$
\|U_m \cdots U_1 - V_m \cdots V_1\|_{\mathrm{op}} \le \sum_{k=1}^m \|U_k - V_k\|_{\mathrm{op}}.
$$

:::proof

**Part 1.** By linearity of the inner product in its second argument, $\langle \phi | e^{i\alpha} V | \psi \rangle = e^{i\alpha} \langle \phi | V | \psi \rangle$, so

$$
|\langle \phi | U | \psi \rangle|^2 = |e^{i\alpha}|^2 |\langle \phi | V | \psi \rangle|^2 = |\langle \phi | V | \psi \rangle|^2.
$$

**Part 2.** First note two properties of the operator norm: for any $A, B \in \mathbb{C}^{2^n \times 2^n}$ and any vector $w$, $\|Bw\| \le \|B\|_{\mathrm{op}}\|w\|$, so $\|ABw\| \le \|A\|_{\mathrm{op}}\|Bw\| \le \|A\|_{\mathrm{op}}\|B\|_{\mathrm{op}}\|w\|$, yielding submultiplicativity $\|AB\|_{\mathrm{op}} \le \|A\|_{\mathrm{op}}\|B\|_{\mathrm{op}}$. Moreover, if $W \in \mathrm{U}(2^n)$, then $\|Ww\| = \|w\|$ for all $w$, so $\|W\|_{\mathrm{op}} = 1$.

We now proceed by induction on $m \ge 1$. For $m = 1$, both sides equal $\|U_1 - V_1\|_{\mathrm{op}}$. Suppose the bound holds for $m - 1 \ge 1$. Writing $A = U_m \cdots U_2$ and $B = V_m \cdots V_2$, insert and subtract $A V_1$:

$$
A U_1 - B V_1 = A(U_1 - V_1) + (A - B)V_1.
$$

By the triangle inequality, submultiplicativity, and $\|A\|_{\mathrm{op}} = \|V_1\|_{\mathrm{op}} = 1$,

$$
\|A U_1 - B V_1\|_{\mathrm{op}} \le \|A\|_{\mathrm{op}}\|U_1 - V_1\|_{\mathrm{op}} + \|A - B\|_{\mathrm{op}}\|V_1\|_{\mathrm{op}} = \|U_1 - V_1\|_{\mathrm{op}} + \|A - B\|_{\mathrm{op}}.
$$

Applying the induction hypothesis to $\|A - B\|_{\mathrm{op}}$ completes the induction. $\square$

:::

:::

### 2. Universal quantum gate sets

The one-qubit gates $H, T$ generate a dense subgroup **up to global phase**. Together with $\mathrm{CNOT}$ they are universal for fixed-size qubit registers in the same projective sense. To understand why the non-Clifford gate $T$ is indispensable, contrast the finite action of Clifford gates on the Pauli matrices with the irrational-angle rotation produced by $H$ and $T$.

:::definition Clifford+T Gate Set, Pauli Set, and Axial Rotations

On one qubit, let $Y = iXZ = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}$ alongside $I, X, Z, H$. Define the phase gate $S$, the $\pi/8$ gate $T$, and the $Z$- and $X$-axis rotations $R_z(\theta), R_x(\theta)$ by

$$
S = \begin{pmatrix} 1 & 0 \\ 0 & i \end{pmatrix}, \quad T = \begin{pmatrix} 1 & 0 \\ 0 & e^{i\pi/4} \end{pmatrix}, \quad R_z(\theta) = \begin{pmatrix} e^{-i\theta/2} & 0 \\ 0 & e^{i\theta/2} \end{pmatrix}, \quad R_x(\theta) = H R_z(\theta) H.
$$

On $n$ qubits, let $\mathcal{P}_n = \{ i^\tau P_1 \otimes \cdots \otimes P_n : P_j \in \{I, X, Y, Z\},\ \tau \in \{0,1,2,3\} \}$ be the finite set of signed Pauli strings ($|\mathcal{P}_n| \le 4^{n+1}$), and let $\mathcal{C}_n = \{ U \in \mathrm{U}(2^n) : U \mathcal{P}_n U^\dagger = \mathcal{P}_n \}$ be the Clifford normalizer of $\mathcal{P}_n$.

:::

Clifford gates alone preserve $\mathcal{P}_n$ under conjugation. Since the group of signed Pauli images on a finite register is finite, the projective Clifford group is finite and therefore cannot approximate arbitrary continuous unitaries.

:::theorem Non-Universality of Clifford Circuits

The gates $\{H_j, S_j, \mathrm{CNOT}_{j \to k}\}$ (acting on individual wires $j$ and pairs $j \ne k$) all belong to $\mathcal{C}_n$. Moreover, the projective Clifford group $\overline{\mathcal{C}}_n = \mathcal{C}_n / \mathrm{U}(1)$ injects into the finite permutation group $\mathrm{Sym}(\mathcal{P}_n)$ and hence is finite, so Clifford gates alone are not universal in $\mathrm{PU}(2^n)$.

:::proof

**Step 1 (Clifford gates normalize $\mathcal{P}_n$).** On one qubit, direct matrix multiplication gives

$$
H X H^\dagger = Z, \qquad H Z H^\dagger = X, \qquad H Y H^\dagger = i(H X H^\dagger)(H Z H^\dagger) = i Z X = -Y,
$$

and for $S$ (whose adjoint is $S^\dagger = \operatorname{diag}(1, -i)$):

$$
S X S^\dagger = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix} = Y, \qquad S Z S^\dagger = Z, \qquad S Y S^\dagger = i(S X S^\dagger)(S Z S^\dagger) = i Y Z = -X.
$$

For $\mathrm{CNOT}_{1\to 2}|a,b\rangle = |a, b\oplus a\rangle$ on computational basis states $|a,b\rangle$ ($a,b\in\{0,1\}$), $\mathrm{CNOT}^2 = I$ and $\mathrm{CNOT}^\dagger = \mathrm{CNOT}$. Evaluating on $|a,b\rangle$ using $X|u\rangle = |u\oplus 1\rangle$ and $Z|u\rangle = (-1)^u |u\rangle$ verifies

$$
\mathrm{CNOT}(X \otimes I)\mathrm{CNOT}|a,b\rangle = \mathrm{CNOT}|a\oplus 1, b\oplus a\rangle = |a\oplus 1, b\oplus 1\rangle = (X \otimes X)|a,b\rangle,
$$

$$
\mathrm{CNOT}(I \otimes X)\mathrm{CNOT}|a,b\rangle = \mathrm{CNOT}|a, b\oplus a\oplus 1\rangle = |a, b\oplus 1\rangle = (I \otimes X)|a,b\rangle,
$$

$$
\mathrm{CNOT}(Z \otimes I)\mathrm{CNOT}|a,b\rangle = (-1)^a \mathrm{CNOT}|a, b\oplus a\rangle = (-1)^a |a,b\rangle = (Z \otimes I)|a,b\rangle,
$$

$$
\mathrm{CNOT}(I \otimes Z)\mathrm{CNOT}|a,b\rangle = (-1)^{b\oplus a}\mathrm{CNOT}|a, b\oplus a\rangle = (-1)^{a+b}|a,b\rangle = (Z \otimes Z)|a,b\rangle.
$$

Since $Y_j = i X_j Z_j$ and every $P \in \mathcal{P}_n$ is a scalar multiple of a product of $X_j$ and $Z_j$ operators, and because conjugation $P \mapsto U P U^\dagger$ preserves products, each $H_j, S_j, \mathrm{CNOT}_{j\to k}$ maps $\mathcal{P}_n$ injectively into the finite set $\mathcal{P}_n$, hence bijectively onto $\mathcal{P}_n$. By composition, every word in $\langle H_j, S_j, \mathrm{CNOT}_{j\to k}\rangle$ lies in $\mathcal{C}_n$.

**Step 2 (Finiteness of $\overline{\mathcal{C}}_n$).** Define $\Phi : \mathcal{C}_n \to \mathrm{Sym}(\mathcal{P}_n)$ by $\Phi(U)(P) = U P U^\dagger$. Because $(UV)P(UV)^\dagger = U(VPV^\dagger)U^\dagger$ and $(e^{i\alpha}U)P(e^{i\alpha}U)^\dagger = UPU^\dagger$, $\Phi$ descends to a well-defined homomorphism $\overline{\Phi}: \overline{\mathcal{C}}_n \to \mathrm{Sym}(\mathcal{P}_n)$. Suppose $[U] \in \ker \overline{\Phi}$, so $U P U^\dagger = P$, i.e. $UP = PU$, for all $P \in \mathcal{P}_n$. Writing $U|b\rangle = \sum_{b'\in\{0,1\}^n} u_{b',b} |b'\rangle$, commutation with every $Z_j$ ($j=1,\dots,n$) gives

$$
(-1)^{b_j} \sum_{b'} u_{b',b} |b'\rangle = U Z_j |b\rangle = Z_j U |b\rangle = \sum_{b'} (-1)^{b'_j} u_{b',b} |b'\rangle,
$$

so $u_{b',b} = 0$ whenever $b' \ne b$ (they differ on at least one bit $j$). Thus $U$ is diagonal in the computational basis. Commutation with every $X_j$ then gives $u_{b\oplus e_j, b\oplus e_j} = u_{b,b}$ for all $b$ and $j$, so every diagonal entry of $U$ equals $u_{0\dots 0, 0\dots 0} = c$. Unitarity implies $|c|=1$, so $U = c I^{\otimes n}$ and $[U] = [I^{\otimes n}]$. Hence $\overline{\Phi}$ is injective, bounding $|\overline{\mathcal{C}}_n| \le |\mathrm{Sym}(\mathcal{P}_n)| \le (4^{n+1})! < \infty$. Because $\mathrm{PU}(2^n)$ contains infinitely many distinct projective classes (for instance $[R_z(\theta) \otimes I^{\otimes(n-1)}]$ for $\theta \in (0, 2\pi)$), the finite group $\overline{\mathcal{C}}_n$ has a strictly positive minimum distance to uncountably many unitaries and cannot be dense. $\square$

:::

:::

In contrast, $T X T^\dagger = (X+Y)/\sqrt{2}$, and $T = e^{i\pi/8} R_z(\pi/4)$ while $H T H = e^{i\pi/8} R_x(\pi/4)$. The Solovay–Kitaev bound applies to approximating fixed-size unitary gates from a fixed, inverse-closed, dense gate set; a general $n$-qubit unitary may already require exponentially many elementary operations before that approximation step.

:::theorem Non-Clifford Action and Irrational-Angle Rotation from $H$ and $T$

1. $T = e^{i\pi/8} R_z(\pi/4)$, $H T H = e^{i\pi/8} R_x(\pi/4)$, and $T X T^\dagger = \frac{1}{\sqrt{2}}(X + Y) \notin \mathcal{P}_1$, so $T \notin \mathcal{C}_1$.
2. The product $V = R_z(\pi/4) R_x(\pi/4) \in \mathrm{SU}(2)$ satisfies

$$
V = \cos^2(\pi/8)\, I - i \left[\frac{\sin(\pi/4)}{2}(X + Z) + \sin^2(\pi/8)\, Y\right],
$$

which is a rotation by angle $\theta$ satisfying $\cos(\theta/2) = \cos^2(\pi/8) = \frac{2+\sqrt{2}}{4}$ around a nontrivial axis; furthermore, $V^k \ne \pm I$ for every integer $k \ge 1$, so the subgroup $\{V^k : k \in \mathbb{Z}\}$ is dense in the one-parameter circle of rotations around that axis (and conjugating by $H$ yields a second dense rotation subgroup around a linearly independent axis).

:::proof

**Part 1.** Multiplying out $e^{i\pi/8} R_z(\pi/4)$ gives $\operatorname{diag}(e^{i\pi/8} e^{-i\pi/8}, e^{i\pi/8} e^{i\pi/8}) = \operatorname{diag}(1, e^{i\pi/4}) = T$. Conjugating by $H$ (using $H^2 = I$) gives $H T H = e^{i\pi/8} H R_z(\pi/4) H = e^{i\pi/8} R_x(\pi/4)$. Moreover,

$$
T X T^\dagger = \begin{pmatrix} 1 & 0 \\ 0 & e^{i\pi/4} \end{pmatrix} \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & e^{-i\pi/4} \end{pmatrix} = \begin{pmatrix} 0 & e^{-i\pi/4} \\ e^{i\pi/4} & 0 \end{pmatrix} = \frac{1}{\sqrt{2}}\begin{pmatrix} 0 & 1 - i \\ 1 + i & 0 \end{pmatrix} = \frac{X + Y}{\sqrt{2}}.
$$

Every element of $\mathcal{P}_1$ has a single nonzero entry per row or entries with equal modulus $1$, whereas $\frac{X+Y}{\sqrt{2}}$ has off-diagonal entries $(1\mp i)/\sqrt{2}$ and is not a scalar multiple of any Pauli matrix. Thus $T \notin \mathcal{C}_1$.

**Part 2.** Since $Z^2 = X^2 = I$, expanding $R_z(\pi/4) = \cos(\pi/8)I - i\sin(\pi/8)Z$ and $R_x(\pi/4) = H R_z(\pi/4) H = \cos(\pi/8)I - i\sin(\pi/8)X$ and multiplying using $Z X = i Y$ and $2\cos(\pi/8)\sin(\pi/8) = \sin(\pi/4)$ yields

$$
V = \cos^2(\pi/8)\,I - i\left[\frac{\sin(\pi/4)}{2}(X + Z) + \sin^2(\pi/8)\,Y\right].
$$

Writing $V = \cos(\theta/2)I - i\sin(\theta/2)\hat{n}\cdot(X,Y,Z)$ with unit axis $\hat{n} \in \mathbb{R}^3$ gives $\cos(\theta/2) = \cos^2(\pi/8) = \frac{1 + \cos(\pi/4)}{2} = \frac{2+\sqrt{2}}{4}$. Define $c_k = 2\cos(k\theta/2)$ for $k \ge 0$, so $V^k = \cos(k\theta/2)I - i\sin(k\theta/2)\hat{n}\cdot(X,Y,Z)$ has trace $c_k$. By the trigonometric identity $2\cos(\alpha)\cos(\beta) = \cos(\alpha+\beta) + \cos(\alpha-\beta)$, the sequence satisfies $c_0 = 2$, $c_1 = \frac{2+\sqrt{2}}{2}$, and $c_{k+1} = c_1 c_k - c_{k-1}$ for all $k \ge 1$.

Set $u = \sqrt{2}$ (so $u^2 = 2$) and observe that $c_1 = \frac{u^2 + u}{u^2} = \frac{1 + u}{u}$. We prove by induction on $k \ge 1$ that $c_k = \frac{A_k + B_k u}{u^k}$ for integers $A_k, B_k \in \mathbb{Z}$ with $A_k$ **odd**. For $k = 1$, $A_1 = 1$ and $B_1 = 1$. For $k = 2$,

$$
c_2 = c_1^2 - 2 = \frac{1 + 2u + u^2}{u^2} - 2 = \frac{-1 + 2u}{u^2},
$$

giving $A_2 = -1$ (odd) and $B_2 = 2$. For $k \ge 2$, the recurrence gives

$$
c_{k+1} = \frac{1+u}{u}\frac{A_k + B_k u}{u^k} - \frac{A_{k-1} + B_{k-1} u}{u^{k-1}} = \frac{(A_k + 2B_k - 2A_{k-1}) + (A_k + B_k - 2B_{k-1})u}{u^{k+1}},
$$

so $A_{k+1} = A_k + 2B_k - 2A_{k-1} \equiv A_k \equiv 1 \pmod 2$ is odd.

Suppose for contradiction that $V^k = \pm I$ for some $k \ge 1$. Then $c_k = \operatorname{Tr}(\pm I) = \pm 2$, so $\pm 2 u^k = A_k + B_k u$. If $k = 2m$ is even ($m \ge 1$), then $\pm 2^{m+1} - A_{2m} = B_{2m}\sqrt{2}$; since $\sqrt{2}$ is irrational, $B_{2m} = 0$ and $A_{2m} = \pm 2^{m+1}$ must be even, contradicting that $A_{2m}$ is odd. If $k = 2m+1$ is odd ($m \ge 0$), then $(\pm 2^{m+1} - B_{2m+1})\sqrt{2} = A_{2m+1}$; again irrationality of $\sqrt{2}$ forces $A_{2m+1} = 0$, contradicting that $A_{2m+1}$ is odd. Hence $V^k \ne \pm I$ for all $k \ge 1$.

Consequently, the points $\{e^{ik\theta/2} : k \in \mathbb{Z}\}$ on the unit circle are pairwise distinct (if $e^{ik\theta/2} = e^{i\ell\theta/2}$ for $k > \ell$, then $V^{k-\ell} = I$). For any $N \ge 1$, partitioning $[0, 2\pi)$ into $N$ arcs of length $2\pi/N$ and applying the pigeonhole principle to the $N+1$ powers $V^0, V^1, \dots, V^N$ gives integers $0 \le \ell < k \le N$ whose rotation angles differ by $\delta \in (0, 2\pi/N)$. Stepping by $V^{k-\ell}$ covers the circle to within $\delta < 2\pi/N$, proving density of $\{V^k\}$ in the one-parameter subgroup around $\hat{n}$. Finally, since $H(X+Z)H = X+Z$ and $HYH = -Y$, $H V H$ generates a dense subgroup around the linearly independent axis $\hat{n}'$ obtained by negating the $Y$-component of $\hat{n}$. $\square$

:::

:::

Combined with $\mathrm{CNOT}$, these dense single-qubit rotations generate a dense subgroup of $\mathrm{PU}(2^n)$, establishing projective Clifford+$T$ universality.`
  },

  'L15-pauli-matrices-algebra': {
    theory: String.raw`### 1. The Single-Qubit Pauli Matrices

The Pauli matrices in the standard computational basis $\{|0\rangle, |1\rangle\}$ are:

$$
I = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \quad X = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \quad Y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \quad Z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}
$$

:::definition Single-Qubit Pauli Set

The **single-qubit Pauli matrices** are $(\sigma_0, \sigma_1, \sigma_2, \sigma_3) = (I, X, Y, Z)$ defined above in $\mathbb{C}^{2 \times 2}$.

:::

Each nonidentity Pauli matrix satisfies four algebraic invariants that govern both single-qubit gate algebra and multi-qubit tensor products.

:::theorem Involution, Trace, and Determinant Identities

For every $j \in \{1, 2, 3\}$ ($\sigma_j \in \{X, Y, Z\}$):

1. **Hermitian:** $\sigma_j^\dagger = \sigma_j$.
2. **Unitary and involutory:** $\sigma_j^\dagger \sigma_j = \sigma_j^2 = I$.
3. **Traceless:** $\mathrm{Tr}(\sigma_j) = 0$, whereas $\mathrm{Tr}(I) = 2$.
4. **Determinant:** $\det(\sigma_j) = -1$, whereas $\det(I) = 1$.

:::proof

We verify each property directly from the $2 \times 2$ entries of $X, Y, Z$ (and $I$):

1. Taking the conjugate transpose gives $X^\dagger = X$, $Z^\dagger = Z$, and $Y^\dagger = \begin{pmatrix} 0 & \overline{i} \\ \overline{-i} & 0 \end{pmatrix} = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix} = Y$.
2. Squaring each matrix yields

$$
X^2 = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = I, \qquad Y^2 = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}\begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix} = \begin{pmatrix} -i^2 & 0 \\ 0 & -i^2 \end{pmatrix} = I, \qquad Z^2 = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}^2 = I.
$$

Because $\sigma_j^\dagger = \sigma_j$, it follows that $\sigma_j^\dagger \sigma_j = \sigma_j^2 = I$, so each $\sigma_j$ is unitary.
3. Summing diagonal entries gives $\mathrm{Tr}(X) = 0 + 0 = 0$, $\mathrm{Tr}(Y) = 0 + 0 = 0$, $\mathrm{Tr}(Z) = 1 + (-1) = 0$, and $\mathrm{Tr}(I) = 1 + 1 = 2$.
4. Computing determinants gives $\det(X) = 0 - 1 = -1$, $\det(Y) = 0 - (-i)(i) = -1$, $\det(Z) = (1)(-1) - 0 = -1$, and $\det(I) = 1$. $\square$

:::

:::

### 2. The Pauli Multiplication Rule

To express arbitrary products, commutators, and anticommutators of $X, Y, Z$ in a single formula, we introduce the standard commutator, anticommutator, and totally antisymmetric symbol.

:::definition Commutator, Anticommutator, and Levi-Civita Symbol

For square matrices $A, B \in \mathbb{C}^{2 \times 2}$, their **commutator** and **anticommutator** are

$$
[A, B] = AB - BA, \qquad \{A, B\} = AB + BA.
$$

The **Levi-Civita symbol** $\epsilon_{jkl}$ on indices $j, k, l \in \{1, 2, 3\}$ equals $+1$ if $(j,k,l)$ is a cyclic permutation of $(1,2,3)$, $-1$ if $(j,k,l)$ is an anti-cyclic permutation of $(1,2,3)$, and $0$ if any two indices are equal.

:::

Using this notation, every product of two Pauli matrices reduces to either $I$ or a third Pauli matrix scaled by $\pm i$, and distinct Pauli matrices strictly anticommute.

:::theorem Pauli Multiplication, Anticommutation, and Commutation Relations

For all indices $j, k \in \{1, 2, 3\}$ corresponding to $(\sigma_1, \sigma_2, \sigma_3) = (X, Y, Z)$:

$$
\sigma_j \sigma_k = \delta_{jk} I + i \sum_{l=1}^3 \epsilon_{jkl} \sigma_l, \qquad \{\sigma_j, \sigma_k\} = 2\delta_{jk} I, \qquad [\sigma_j, \sigma_k] = 2i \sum_{l=1}^3 \epsilon_{jkl} \sigma_l.
$$

In particular, $XY = iZ$, $YZ = iX$, $ZX = iY$, while $YX = -iZ$, $ZY = -iX$, and $XZ = -iY$.

:::proof

If $j = k$, then $\delta_{jk} = 1$ and $\epsilon_{jjl} = 0$ for all $l$, so the first identity reads $\sigma_j^2 = I$, established in the previous theorem. For the three cyclic pairs $(1,2), (2,3), (3,1)$, explicit multiplication gives

$$
XY = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix} = \begin{pmatrix} i & 0 \\ 0 & -i \end{pmatrix} = iZ,
$$

$$
YZ = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} = \begin{pmatrix} 0 & i \\ i & 0 \end{pmatrix} = iX,
$$

$$
ZX = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} = iY.
$$

Taking the adjoint of each cyclic identity and using Hermiticity $\sigma_m^\dagger = \sigma_m$ yields the three anti-cyclic products:

$$
YX = Y^\dagger X^\dagger = (XY)^\dagger = (iZ)^\dagger = -iZ, \qquad ZY = (YZ)^\dagger = -iX, \qquad XZ = (ZX)^\dagger = -iY.
$$

In all six off-diagonal cases, $\delta_{jk} = 0$ and the unique index $l$ making $\epsilon_{jkl} \ne 0$ supplies $\pm i \sigma_l$, matching $\sigma_j \sigma_k = \delta_{jk} I + i\sum_{l=1}^3 \epsilon_{jkl}\sigma_l$.

Finally, swapping $j$ and $k$ negates $\epsilon_{kjl} = -\epsilon_{jkl}$. Adding and subtracting the expressions for $\sigma_j \sigma_k$ and $\sigma_k \sigma_j$ produces

$$
\{\sigma_j, \sigma_k\} = \sigma_j \sigma_k + \sigma_k \sigma_j = 2\delta_{jk} I, \qquad [\sigma_j, \sigma_k] = \sigma_j \sigma_k - \sigma_k \sigma_j = 2i \sum_{l=1}^3 \epsilon_{jkl} \sigma_l. \quad \square
$$

:::

:::

### 3. Basis for $2 \times 2$ Complex Matrices

Because the four matrices $\{I, X, Y, Z\}$ are mutually orthogonal under the trace inner product and match the dimension of $\mathbb{C}^{2 \times 2}$, every single-qubit operator expands uniquely in the Pauli basis.

:::definition Hilbert–Schmidt Inner Product on $\mathbb{C}^{2 \times 2}$

The **Hilbert–Schmidt inner product** on $\mathbb{C}^{2 \times 2}$ is defined for $A, B \in \mathbb{C}^{2 \times 2}$ by

$$
\langle A, B \rangle_{\mathrm{HS}} = \mathrm{Tr}(A^\dagger B) = \sum_{r,s=1}^2 \overline{A_{rs}} B_{rs}.
$$

:::

Notice that $\langle A, B \rangle_{\mathrm{HS}}$ coincides with the standard complex inner product on $\mathbb{C}^4$ obtained by flattening the four matrix entries of $A$ and $B$.

:::theorem Pauli Basis Expansion and Hermiticity Criterion

The four Pauli matrices $\{\sigma_0, \sigma_1, \sigma_2, \sigma_3\} = \{I, X, Y, Z\}$ satisfy $\mathrm{Tr}(\sigma_\mu^\dagger \sigma_\nu) = 2\delta_{\mu\nu}$ and therefore form an orthogonal basis of $\mathbb{C}^{2 \times 2}$. Every matrix $A \in \mathbb{C}^{2 \times 2}$ has the unique expansion

$$
A = c_0 I + c_1 X + c_2 Y + c_3 Z, \qquad c_\mu = \frac{1}{2}\mathrm{Tr}(\sigma_\mu A),
$$

and $A$ is Hermitian ($A^\dagger = A$) if and only if $c_0, c_1, c_2, c_3 \in \mathbb{R}$.

:::proof

**Step 1 (Trace orthogonality).** Since every $\sigma_\mu$ is Hermitian and satisfies $\sigma_\mu^2 = I$, the diagonal cases give $\mathrm{Tr}(\sigma_\mu^\dagger \sigma_\mu) = \mathrm{Tr}(I) = 2$. For $\mu \ne \nu$: if one factor is $I$ and the other is $\sigma_j$ ($j \in \{1,2,3\}$), then $\mathrm{Tr}(\sigma_j) = 0$; if both are distinct indices $j, k \in \{1,2,3\}$, the multiplication rule gives $\sigma_j^\dagger \sigma_k = \sigma_j \sigma_k = i\sum_{l=1}^3 \epsilon_{jkl} \sigma_l$, whose trace vanishes by linearity because $\mathrm{Tr}(\sigma_l) = 0$ for each $l$. Hence $\mathrm{Tr}(\sigma_\mu^\dagger \sigma_\nu) = 2\delta_{\mu\nu}$.

**Step 2 (Basis and coefficient formula).** To test linear independence, suppose $\sum_{\mu=0}^3 c_\mu \sigma_\mu = 0$. Taking the inner product with $\sigma_\nu$ gives

$$
0 = \mathrm{Tr}\!\left(\sigma_\nu^\dagger \sum_{\mu=0}^3 c_\mu \sigma_\mu\right) = \sum_{\mu=0}^3 c_\mu \mathrm{Tr}(\sigma_\nu^\dagger \sigma_\mu) = 2 c_\nu,
$$

so $c_\nu = 0$ for all $\nu$. Because $\mathbb{C}^{2 \times 2}$ has complex dimension $4$ (spanned by the four standard matrix units), the four linearly independent vectors $\{\sigma_0, \sigma_1, \sigma_2, \sigma_3\}$ form a basis of $\mathbb{C}^{2 \times 2}$. Writing $A = \sum_{\mu=0}^3 c_\mu \sigma_\mu$ and multiplying by $\sigma_\nu = \sigma_\nu^\dagger$ before taking the trace gives $\mathrm{Tr}(\sigma_\nu A) = 2 c_\nu$, so $c_\nu = \frac{1}{2}\mathrm{Tr}(\sigma_\nu A)$ uniquely.

**Step 3 (Hermiticity criterion).** Using cyclic invariance of the trace, $\mathrm{Tr}(AB) = \sum_{r,s} A_{rs}B_{sr} = \mathrm{Tr}(BA)$, and $(\mathrm{Tr}(M))^* = \mathrm{Tr}(M^\dagger)$:

- ($\Leftarrow$) If $c_0, c_1, c_2, c_3 \in \mathbb{R}$, then $A^\dagger = \sum_{\mu=0}^3 \overline{c_\mu} \sigma_\mu^\dagger = \sum_{\mu=0}^3 c_\mu \sigma_\mu = A$, so $A$ is Hermitian.
- ($\Rightarrow$) Conversely, if $A^\dagger = A$, then for each $\mu \in \{0,1,2,3\}$,

$$
\overline{c_\mu} = \frac{1}{2}\overline{\mathrm{Tr}(\sigma_\mu A)} = \frac{1}{2}\mathrm{Tr}\bigl((\sigma_\mu A)^\dagger\bigr) = \frac{1}{2}\mathrm{Tr}(A^\dagger \sigma_\mu^\dagger) = \frac{1}{2}\mathrm{Tr}(A \sigma_\mu) = \frac{1}{2}\mathrm{Tr}(\sigma_\mu A) = c_\mu,
$$

which forces $c_\mu \in \mathbb{R}$. $\square$

:::

:::`
  },

  'L16-n-qubit-pauli-strings': {
    theory: String.raw`### 1. The $N$-Qubit Pauli Group $\mathcal{P}_n$

Operators acting independently on an $n$-qubit register combine through $n$-fold tensor products. Including the four global phase factors $\{\pm 1, \pm i\}$ yields a finite group closed under matrix multiplication.

:::definition The $N$-Qubit Pauli Group

The **$n$-qubit Pauli group** $\mathcal{P}_n \subset \mathrm{U}(2^n)$ is the set of all $n$-fold tensor products of single-qubit Pauli matrices scaled by fourth roots of unity:

$$
\mathcal{P}_n = \left\{ i^\tau P_1 \otimes P_2 \otimes \cdots \otimes P_n : P_j \in \{I, X, Y, Z\},\ \tau \in \{0, 1, 2, 3\} \right\}.
$$

:::

We now verify that $\mathcal{P}_n$ is indeed a group under matrix multiplication, determine its exact cardinality, and prove that any two elements either commute or anticommute.

:::theorem Group Structure, Cardinality, and Commutation Dichotomy of $\mathcal{P}_n$

1. $\mathcal{P}_n$ is a finite group of order $|\mathcal{P}_n| = 4^{n+1} = 2^{2n+2}$ under matrix multiplication.
2. Any two elements $A = i^\tau \bigotimes_{j=1}^n P_j$ and $B = i^{\tau'} \bigotimes_{j=1}^n Q_j$ in $\mathcal{P}_n$ satisfy $AB = (-1)^k BA$, where $k$ is the number of qubit positions $j \in \{1,\dots,n\}$ at which $P_j$ and $Q_j$ are distinct nonidentity Pauli matrices.

:::proof

**Part 1 (Group axioms and order).** Associativity holds because matrix multiplication is associative, and the identity element is $I^{\otimes n}$ ($\tau = 0$, $P_j = I$ for all $j$). Given $A = i^\tau \bigotimes_{j=1}^n P_j$ and $B = i^{\tau'} \bigotimes_{j=1}^n Q_j$ in $\mathcal{P}_n$, tensor-product multiplicativity gives

$$
AB = i^{\tau + \tau'} \bigotimes_{j=1}^n (P_j Q_j).
$$

By the single-qubit Pauli multiplication rule, each $P_j Q_j = i^{r_j} R_j$ for some $R_j \in \{I, X, Y, Z\}$ and $r_j \in \{0,1,2,3\}$. Collecting all scalar factors modulo $4$ yields $AB = i^{\tau''} \bigotimes_{j=1}^n R_j \in \mathcal{P}_n$ with $\tau'' \equiv \tau + \tau' + \sum_{j=1}^n r_j \pmod 4$. Because $P_j^2 = I$, the inverse of $A$ is $A^{-1} = i^{(4-\tau)\bmod 4} \bigotimes_{j=1}^n P_j \in \mathcal{P}_n$.

To show $|\mathcal{P}_n| = 4^{n+1}$, we prove that distinct tuples $(\tau, P_1, \dots, P_n)$ yield distinct matrices. For $2 \times 2$ matrices $M_1, \dots, M_n$, diagonal entries of $\bigotimes_{j=1}^n M_j$ multiply across tensor indices, so $\mathrm{Tr}\!\left(\bigotimes_{j=1}^n M_j\right) = \prod_{j=1}^n \mathrm{Tr}(M_j)$. Applying single-qubit trace orthogonality $\mathrm{Tr}(P_j^\dagger Q_j) = 2\delta_{P_j, Q_j}$ gives

$$
\mathrm{Tr}\!\left(\left(\bigotimes_{j=1}^n P_j\right)^\dagger \left(\bigotimes_{j=1}^n Q_j\right)\right) = \prod_{j=1}^n \mathrm{Tr}(P_j^\dagger Q_j) = 2^n \prod_{j=1}^n \delta_{P_j, Q_j}.
$$

If $i^\tau \bigotimes_{j=1}^n P_j = i^{\tau'} \bigotimes_{j=1}^n Q_j$, multiplying on the left by $\bigotimes_{j=1}^n P_j^\dagger$ and taking the trace yields $i^\tau 2^n = i^{\tau'} 2^n \prod_{j=1}^n \delta_{P_j, Q_j}$. Since $i^\tau 2^n \ne 0$, every $\delta_{P_j, Q_j}$ must equal $1$, forcing $(P_1,\dots,P_n) = (Q_1,\dots,Q_n)$ and then $i^\tau = i^{\tau'}$, so $\tau = \tau'$ in $\{0,1,2,3\}$. With $4$ phase choices and $4^n$ tensor strings, $|\mathcal{P}_n| = 4 \cdot 4^n = 4^{n+1} = 2^{2n+2}$.

**Part 2 (Commutation dichotomy).** On each wire $j$, the single-qubit relation says $P_j Q_j = (-1)^{s_j} Q_j P_j$, where $s_j = 1$ if $P_j, Q_j \in \{X, Y, Z\}$ with $P_j \ne Q_j$, and $s_j = 0$ otherwise (if $P_j = I$, $Q_j = I$, or $P_j = Q_j$). Multiplying across all $n$ factors and commuting the scalars $i^\tau, i^{\tau'}$ gives

$$
AB = i^{\tau+\tau'} \bigotimes_{j=1}^n (P_j Q_j) = i^{\tau+\tau'} \bigotimes_{j=1}^n \bigl((-1)^{s_j} Q_j P_j\bigr) = (-1)^{\sum_{j=1}^n s_j} BA = (-1)^k BA. \quad \square
$$

:::

:::

### 2. The Center of $\mathcal{P}_n$

Although $\mathcal{P}_n$ is non-abelian for every $n \ge 1$, the subgroup of elements that commute with every operator in $\mathcal{P}_n$ is remarkably small.

:::definition Center of a Group

The **center** $Z(G)$ of a group $G$ is the subgroup of elements commuting with every member of $G$:

$$
Z(G) = \{ A \in G : A g = g A \quad \forall\, g \in G \}.
$$

:::

Because any nonidentity factor on wire $j$ anticommutes with a local Pauli $X$ or $Z$ on that wire, only scalar multiples of the identity survive in $Z(\mathcal{P}_n)$.

:::theorem Center of the $N$-Qubit Pauli Group

The center of $\mathcal{P}_n$ consists strictly of the four scalar multiples of the identity operator:

$$
Z(\mathcal{P}_n) = \left\{ I^{\otimes n},\, -I^{\otimes n},\, i I^{\otimes n},\, -i I^{\otimes n} \right\} \cong \mathbb{Z}_4.
$$

:::proof

Every scalar multiple $i^\tau I^{\otimes n}$ commutes with all matrices in $\mathbb{C}^{2^n \times 2^n}$, so $\{ \pm I^{\otimes n}, \pm i I^{\otimes n} \} \subseteq Z(\mathcal{P}_n)$.

Conversely, let $A = i^\tau \bigotimes_{j=1}^n P_j \in Z(\mathcal{P}_n)$. Suppose for contradiction that $P_m \ne I$ for some wire $m \in \{1,\dots,n\}$. Choose $Q_m = Z$ if $P_m \in \{X, Y\}$, and choose $Q_m = X$ if $P_m = Z$; in either case $P_m$ and $Q_m$ are distinct nonidentity Paulis. Define $B = I^{\otimes(m-1)} \otimes Q_m \otimes I^{\otimes(n-m)} \in \mathcal{P}_n$. Then $A$ and $B$ differ in nonidentity factors at the single position $k = 1$ (wire $m$), so by the commutation theorem $AB = (-1)^1 BA = -BA$. Because $BA$ is unitary and hence nonzero, $AB = -BA \ne BA$, contradicting $A \in Z(\mathcal{P}_n)$. Thus $P_j = I$ for every $j \in \{1,\dots,n\}$, proving $Z(\mathcal{P}_n) = \{ i^\tau I^{\otimes n} : \tau \in \mathbb{Z}_4 \}$. The map $i^\tau I^{\otimes n} \mapsto \tau \pmod 4$ is a bijection preserving multiplication/addition, giving $Z(\mathcal{P}_n) \cong \mathbb{Z}_4$. $\square$

:::

:::

### 3. The Quotient Group $\mathcal{P}_n / Z(\mathcal{P}_n)$

Factoring out the central scalars collapses global phases and turns Pauli multiplication into componentwise binary addition.

:::definition Quotient Group $\mathcal{P}_n / Z(\mathcal{P}_n)$

Define the equivalence relation $P \sim Q$ on $\mathcal{P}_n$ by $P = c Q$ for some $c \in \{\pm 1, \pm i\}$, with coset $[P] = P Z(\mathcal{P}_n)$. Because every element of $Z(\mathcal{P}_n)$ commutes with all of $\mathcal{P}_n$, the coset multiplication $[P][Q] = [PQ]$ is well-defined and forms the **quotient group** $\mathcal{P}_n / Z(\mathcal{P}_n)$.

:::

:::theorem Abelian Quotient Isomorphism $\mathcal{P}_n / Z(\mathcal{P}_n) \cong \mathbb{F}_2^{2n}$

The quotient group $\mathcal{P}_n / Z(\mathcal{P}_n)$ is abelian and isomorphic to the $2n$-dimensional vector space $(\mathbb{F}_2^{2n}, +)$ over $\mathbb{F}_2$:

$$
\mathcal{P}_n / Z(\mathcal{P}_n) \cong \mathbb{F}_2^{2n}.
$$

:::proof

**Step 1 (Commutativity of the quotient).** For any $P, Q \in \mathcal{P}_n$, $PQ = (-1)^k QP$ with $(-1)^k I^{\otimes n} \in Z(\mathcal{P}_n)$. Hence $PQ$ and $QP$ belong to the same $Z(\mathcal{P}_n)$-coset: $[P][Q] = [PQ] = [QP] = [Q][P]$, so $\mathcal{P}_n / Z(\mathcal{P}_n)$ is abelian.

**Step 2 (Explicit isomorphism onto $\mathbb{F}_2^{2n}$).** On each single qubit, the four pairs $(x_j, z_j) \in \mathbb{F}_2^2$ produce $X^0 Z^0 = I$, $X^1 Z^0 = X$, $X^0 Z^1 = Z$, and $X^1 Z^1 = XZ = -iY$, so every $P \in \mathcal{P}_n$ can be written as $P = i^r \bigotimes_{j=1}^n (X^{x_j} Z^{z_j})$ for a unique $(x_1,\dots,x_n, z_1,\dots,z_n) \in \mathbb{F}_2^{2n}$ and unique $r \in \mathbb{Z}_4$. Define $\Phi: \mathcal{P}_n / Z(\mathcal{P}_n) \to \mathbb{F}_2^{2n}$ by

$$
\Phi\!\left(\left[i^r \bigotimes_{j=1}^n X^{x_j} Z^{z_j}\right]\right) = (x_1, \dots, x_n, z_1, \dots, z_n).
$$

This map is well-defined because changing $P$ by a scalar $c \in Z(\mathcal{P}_n)$ only alters $r$ modulo $4$ while leaving $(x, z)$ unchanged. To verify the homomorphism property, multiply two representatives: on wire $j$, $Z X = -X Z$ and $X^2 = Z^2 = I$ give

$$
(X^{x_j} Z^{z_j})(X^{x'_j} Z^{z'_j}) = (-1)^{z_j x'_j} X^{x_j + x'_j} Z^{z_j + z'_j} = (-1)^{z_j x'_j} X^{x_j \oplus x'_j} Z^{z_j \oplus z'_j}.
$$

Collecting all signs $(-1)^{\sum_j z_j x'_j}$ into the global phase $i^{r''}$ gives

$$
\Phi([P][Q]) = \Phi([PQ]) = (x \oplus x',\, z \oplus z') = \Phi([P]) \oplus \Phi([Q]).
$$

Finally, every $(x, z) \in \mathbb{F}_2^{2n}$ is the image of $[\bigotimes_{j=1}^n X^{x_j} Z^{z_j}]$ (surjectivity), and $\Phi([P]) = (0,0)$ holds if and only if $x_j = z_j = 0$ for all $j$, i.e. $P = i^r I^{\otimes n} \in Z(\mathcal{P}_n)$, so $[P]$ is the identity coset (injectivity, since $\Phi([P]) = \Phi([Q]) \implies \Phi([P Q^{-1}]) = 0$). Therefore $\Phi$ is a group isomorphism $\mathcal{P}_n / Z(\mathcal{P}_n) \cong \mathbb{F}_2^{2n}$. $\square$

:::

:::

### Quotient and register order

The coset $[P]$ identifies $P, iP, -P, -iP$. On each wire use the label $(x_j, z_j)$ for $X^{x_j} Z^{z_j}$, so commuting $Z$ past $X$ contributes only a scalar and the quotient product XORs the two labels. In written tensor products the left factor is the higher-order wire: thus $X \otimes Z$ flips the high bit and reads the low bit, whereas $Z \otimes X$ swaps those roles.`
  },

  'L17-binary-symplectic-encoding': {
    theory: String.raw`### 1. The Binary Encoding $[x \mid z]$

Each single-qubit Pauli operator is uniquely determined up to a power of $i$ by two bits $(x, z) \in \mathbb{F}_2^2$, recording the presence of $X$ and $Z$ factors:
- $I = X^0 Z^0 \implies (x, z) = (0, 0)$
- $X = X^1 Z^0 \implies (x, z) = (1, 0)$
- $Z = X^0 Z^1 \implies (x, z) = (0, 1)$
- $Y = i X^1 Z^1 \implies (x, z) = (1, 1)$ with raw phase $\tau = 1$ (since $i X Z = i(-iY) = Y$).

:::definition Raw Binary Symplectic Representation

For $x = (x_1, \dots, x_n) \in \mathbb{F}_2^n$ and $z = (z_1, \dots, z_n) \in \mathbb{F}_2^n$, define the **raw unsigned Pauli string** $R(x, z)$ and the **binary symplectic vector** $v \in \mathbb{F}_2^{2n}$ by

$$
R(x, z) = \bigotimes_{j=1}^n \bigl(X^{x_j} Z^{z_j}\bigr), \qquad v = (x_1, x_2, \dots, x_n \mid z_1, z_2, \dots, z_n) \in \mathbb{F}_2^{2n}.
$$

Together with a global phase exponent $\tau \in \mathbb{Z}_4 = \{0,1,2,3\}$, the **raw Pauli encoding** is $P_{\mathrm{raw}}(x, z, \tau) = i^\tau R(x, z)$.

:::

Storing $(x \mid z)$ in $\mathbb{F}_2^{2n}$ alongside a $2$-bit phase $\tau \in \mathbb{Z}_4$ provides an exact, lossless coordinate system for the entire $n$-qubit Pauli group $\mathcal{P}_n$.

:::theorem Bijective Encoding of $\mathcal{P}_n$ and Identity Criteria

1. The map $(x, z, \tau) \mapsto P_{\mathrm{raw}}(x, z, \tau) = i^\tau R(x, z)$ is a bijection from $\mathbb{F}_2^n \times \mathbb{F}_2^n \times \mathbb{Z}_4$ onto $\mathcal{P}_n$.
2. Dropping $\tau$ induces a group isomorphism $[P_{\mathrm{raw}}(x, z, \tau)] \mapsto (x \mid z)$ from $\mathcal{P}_n / Z(\mathcal{P}_n)$ onto $\mathbb{F}_2^{2n}$.
3. Under this encoding, $P_{\mathrm{raw}}(x, z, \tau)$ is a scalar multiple of the identity ($P_{\mathrm{raw}}(x, z, \tau) \in Z(\mathcal{P}_n)$) if and only if $x = z = 0$, and equals the exact identity $I^{\otimes n}$ if and only if $x = z = 0$ and $\tau \equiv 0 \pmod 4$.

:::proof

**Part 1.** Let $A = i^r \bigotimes_{j=1}^n P_j \in \mathcal{P}_n$ with $P_j \in \{I, X, Y, Z\}$ and $r \in \mathbb{Z}_4$. On each wire $j$, write $P_j = i^{s_j} X^{x_j} Z^{z_j}$ with $s_j = 1$ if $P_j = Y$ and $s_j = 0$ otherwise. Setting $\tau = (r + \sum_{j=1}^n s_j) \bmod 4 \in \mathbb{Z}_4$ yields $A = i^\tau R(x, z)$, proving surjectivity onto $\mathcal{P}_n$. Both $\mathbb{F}_2^n \times \mathbb{F}_2^n \times \mathbb{Z}_4$ and $\mathcal{P}_n$ have finite cardinality $2^n \cdot 2^n \cdot 4 = 4^{n+1}$, so a surjective map between finite sets of equal size is necessarily a bijection (equivalently, as shown in L16, $\mathrm{Tr}(R(x,z)^\dagger R(x',z')) = 2^n \delta_{x,x'}\delta_{z,z'}$ forces $(x,z)=(x',z')$ and $i^\tau = i^{\tau'}$).

**Part 2.** Since $Z X = -X Z$ and $X^2 = Z^2 = I$, multiplying two raw strings gives

$$
R(x, z) R(x', z') = \bigotimes_{j=1}^n \bigl((-1)^{z_j x'_j} X^{x_j \oplus x'_j} Z^{z_j \oplus z'_j}\bigr) = (-1)^{\sum_j z_j x'_j} R(x \oplus x', z \oplus z').
$$

Hence modulo the center $Z(\mathcal{P}_n) = \{i^k I^{\otimes n} : k \in \mathbb{Z}_4\}$, $[P_{\mathrm{raw}}(x, z, \tau)][P_{\mathrm{raw}}(x', z', \tau')] = [P_{\mathrm{raw}}(x \oplus x', z \oplus z', 0)]$. Thus $[P_{\mathrm{raw}}(x, z, \tau)] \mapsto (x \mid z)$ is a well-defined surjective homomorphism whose kernel consists of cosets with $x = z = 0$, namely $[I^{\otimes n}]$, establishing the isomorphism $\mathcal{P}_n / Z(\mathcal{P}_n) \cong \mathbb{F}_2^{2n}$.

**Part 3.** By Part 1, $i^\tau R(x, z)$ equals $i^k I^{\otimes n} = P_{\mathrm{raw}}(0, 0, k)$ if and only if $x = 0$, $z = 0$, and $\tau \equiv k \pmod 4$. Setting $k \in \mathbb{Z}_4$ arbitrary characterizes membership in $Z(\mathcal{P}_n)$, and setting $k = 0$ characterizes $I^{\otimes n}$. $\square$

:::

:::

### 2. Memory Layout and Bitboards

In high-performance stabilizer simulators, an $n$-qubit Pauli operator with $n \le 64$ is packed into two $64$-bit unsigned integers and one $8$-bit phase byte, avoiding the $2^{64} \times 2^{64} \times 16$-byte memory footprint of a dense complex matrix.

:::definition Packed Bitboard Representation

For $1 \le n \le 64$, the **packed bitboard representation** of $P_{\mathrm{raw}}(x, z, \tau) \in \mathcal{P}_n$ stores three fields $(\texttt{x\_bits}, \texttt{z\_bits}, \texttt{phase})$ where $\texttt{x\_bits}, \texttt{z\_bits} \in \{0, \dots, 2^{64}-1\}$ and $\texttt{phase} \in \{0, 1, 2, 3\}$:

$$
\texttt{x\_bits} = \sum_{q=0}^{n-1} x_q 2^q, \qquad \texttt{z\_bits} = \sum_{q=0}^{n-1} z_q 2^q, \qquad \texttt{phase} = \tau,
$$

with bit $q$ ($0 \le q < n$) equal to $1$ in $\texttt{x\_bits}$ when qubit $q$ carries $X$ or $Y$, equal to $1$ in $\texttt{z\_bits}$ when qubit $q$ carries $Z$ or $Y$, and all unused bits $q \ge n$ set to $0$.

:::

The three fields use $8 + 8 + 1 = 17$ payload bytes before compiler structure alignment padding.

### From wires to packed bits

Wire $q$ uses bit $q$ with zero-based indexing ($q=0$ is the least significant bit), whereas written tensor strings and kets order wires from the highest index $q = n-1$ on the left to $q = 0$ on the right.

:::theorem Bit-Indexed Word Bijection and Carryless Addition

For any $1 \le n \le 64$, the map $\beta_n : \mathbb{F}_2^n \to \{0, 1, \dots, 2^n - 1\}$ defined by $\beta_n(b_0, \dots, b_{n-1}) = \sum_{q=0}^{n-1} b_q 2^q$ is a bijection, and for all $a, b \in \mathbb{F}_2^n$,

$$
\beta_n(a \oplus b) = \beta_n(a) \mathbin{\oplus_{\mathrm{bit}}} \beta_n(b),
$$

where $\oplus_{\mathrm{bit}}$ denotes bitwise XOR on $64$-bit words. Consequently, $(\texttt{x\_bits}, \texttt{z\_bits}) = (0, 0)$ tests the unsigned identity $[P] = [I^{\otimes n}]$, while $(\texttt{x\_bits}, \texttt{z\_bits}, \texttt{phase} \bmod 4) = (0, 0, 0)$ tests exact equality to $I^{\otimes n}$.

:::proof

We prove bijectivity by induction on $n \ge 1$. For $n = 1$, $\beta_1(0) = 0$ and $\beta_1(1) = 1$, a bijection onto $\{0, 1\}$. For $n > 1$, any integer $N \in \{0, \dots, 2^n - 1\}$ writes uniquely as $N = b_0 + 2 M$ with $b_0 = N \bmod 2 \in \{0, 1\}$ and $M = (N - b_0)/2 \in \{0, \dots, 2^{n-1} - 1\}$. By the induction hypothesis, $M = \sum_{q=1}^{n-1} b_q 2^{q-1}$ for a unique $(b_1, \dots, b_{n-1}) \in \mathbb{F}_2^{n-1}$, so $N = \sum_{q=0}^{n-1} b_q 2^q$ uniquely.

By definition of bitwise XOR on unsigned binary words, bit $q$ of $\beta_n(a) \oplus_{\mathrm{bit}} \beta_n(b)$ equals $(a_q + b_q) \bmod 2 = (a \oplus b)_q$ independently at each $q \in \{0, \dots, n-1\}$ with no carry propagation between positions, while bits $q \ge n$ remain $0 \oplus 0 = 0$. Therefore

$$
\beta_n(a) \oplus_{\mathrm{bit}} \beta_n(b) = \sum_{q=0}^{n-1} (a \oplus b)_q 2^q = \beta_n(a \oplus b).
$$

Finally, by bijectivity of $\beta_n$ and the identity criterion of the previous theorem, $\texttt{x\_bits} = \texttt{z\_bits} = 0$ holds if and only if $x = z = 0$, and adding $\texttt{phase} \bmod 4 = 0$ holds if and only if the operator is $I^{\otimes n}$. $\square$

:::

:::

Note that while the three bitboard fields occupy $17$ payload bytes, Rust structure alignment typically pads the in-memory struct stride to a multiple of $8$ bytes (such as $24$ bytes).`
  },

  'L18-symplectic-product-commutation': {
    theory: String.raw`### 1. Commutation on individual wires

In stabilizer simulation, testing whether a measurement operator commutes with existing stabilizer generators lies at the heart of every inner loop. Using binary symplectic vectors reduces commutation testing from $2^n \times 2^n$ matrix multiplication to bitwise parity on $\mathbb{F}_2^{2n}$.

:::definition Wirewise Symplectic Pairing

For two single-qubit Pauli labels $(x_j, z_j), (a_j, b_j) \in \mathbb{F}_2^2$, their **wirewise symplectic pairing** is

$$
\omega_1\bigl((x_j, z_j), (a_j, b_j)\bigr) = x_j b_j + z_j a_j \pmod 2.
$$

:::

For two tensor-product Pauli labels $u = (x \mid z)$ and $v = (a \mid b)$, the local commutation sign on wire $j$ is $(-1)^{x_j b_j + z_j a_j}$. It is negative precisely when wire $j$ carries unequal nonidentity Pauli axes; at a $(Y, Y)$ position, both cross terms equal $1$ and sum to $2 \equiv 0 \pmod 2$.

:::theorem Single-Qubit Commutation Characterization

Let $P_1 = i^{\tau_1} X^{x_j} Z^{z_j}$ and $P_2 = i^{\tau_2} X^{a_j} Z^{b_j}$ be single-qubit Pauli operators with labels $(x_j, z_j), (a_j, b_j) \in \mathbb{F}_2^2$. Then

$$
P_1 P_2 = (-1)^{x_j b_j + z_j a_j} P_2 P_1,
$$

and $x_j b_j + z_j a_j \equiv 1 \pmod 2$ if and only if $(x_j, z_j)$ and $(a_j, b_j)$ are distinct nonzero vectors in $\mathbb{F}_2^2$ (that is, unequal nonidentity Pauli axes).

:::proof

Because $Z X = -X Z$, moving $Z$ past $X$ gives $Z^{z_j} X^{a_j} = (-1)^{z_j a_j} X^{a_j} Z^{z_j}$ and $Z^{b_j} X^{x_j} = (-1)^{b_j x_j} X^{x_j} Z^{b_j}$. Since $X$ powers and $Z$ powers commute with themselves ($X^{x_j + a_j} = X^{a_j + x_j}$, $Z^{z_j + b_j} = Z^{b_j + z_j}$) and scalars commute with all operators,

$$
P_1 P_2 = i^{\tau_1 + \tau_2} (-1)^{z_j a_j} X^{x_j + a_j} Z^{z_j + b_j}, \qquad P_2 P_1 = i^{\tau_1 + \tau_2} (-1)^{b_j x_j} X^{x_j + a_j} Z^{z_j + b_j}.
$$

Because $(-1)^{-b_j x_j} = (-1)^{b_j x_j}$, we have $P_1 P_2 = (-1)^{x_j b_j + z_j a_j} P_2 P_1$.

For the equivalence, observe that over $\mathbb{F}_2$ (where $-1 \equiv +1$),

$$
x_j b_j + z_j a_j \equiv x_j b_j - z_j a_j = \det \begin{pmatrix} x_j & z_j \\ a_j & b_j \end{pmatrix} \pmod 2.
$$

A $2 \times 2$ determinant over $\mathbb{F}_2$ is $1$ if and only if its two rows are linearly independent in $\mathbb{F}_2^2$. Because the only nonzero scalar in $\mathbb{F}_2$ is $1$, two vectors in $\mathbb{F}_2^2$ are linearly independent if and only if neither is $(0,0)$ and they are distinct. In particular, at $(Y,Y)$ both rows equal $(1,1)$, so $1\cdot 1 + 1\cdot 1 = 2 \equiv 0 \pmod 2$. $\square$

:::

:::

### 2. The Fundamental Commutation Identity

$$
\langle u,v\rangle_s=x\cdot b+z\cdot a\bmod2,\qquad
P(u)P(v)=(-1)^{\langle u,v\rangle_s}P(v)P(u).
$$

:::definition The $N$-Qubit Symplectic Inner Product

For binary symplectic vectors $u = (x \mid z)$ and $v = (a \mid b)$ in $\mathbb{F}_2^{2n}$, define their **symplectic inner product** by

$$
\langle u, v \rangle_s = x \cdot b + z \cdot a \pmod 2 = \sum_{j=1}^n (x_j b_j + z_j a_j) \pmod 2 = u^T J v \pmod 2, \qquad J = \begin{pmatrix} 0 & I_n \\ I_n & 0 \end{pmatrix}.
$$

:::

Note that over $\mathbb{F}_2$, $-I_n = I_n$, so $J = \begin{pmatrix} 0 & I_n \\ -I_n & 0 \end{pmatrix}$ agrees with the standard alternating matrix on $\mathbb{F}_2^{2n}$.

:::theorem Symplectic Form Properties and Fundamental Commutation Identity

1. The pairing $\langle \cdot, \cdot \rangle_s$ is a symplectic (bilinear, alternating, nondegenerate) form on $\mathbb{F}_2^{2n}$.
2. For any Pauli operators $P(u), P(v) \in \mathcal{P}_n$ with binary labels $u = (x \mid z)$ and $v = (a \mid b)$,

$$
P(u) P(v) = (-1)^{\langle u, v \rangle_s} P(v) P(u).
$$

Hence $P(u)$ and $P(v)$ commute if and only if $\langle u, v \rangle_s = 0$, which on packed $64$-bit words ($n \le 64$) equals the parity ($\operatorname{popcount} \bmod 2$) of $(x \mathbin{\&} b) \mathbin{\oplus} (z \mathbin{\&} a)$.

:::proof

**Part 1 (Symplectic form axioms).** Bilinearity in $u$ and $v$ follows immediately from matrix-vector linearity of $u^T J v$ over $\mathbb{F}_2$. To check alternation, evaluate on any $u = (x \mid z)$:

$$
\langle u, u \rangle_s = x \cdot z + z \cdot x = 2(x \cdot z) \equiv 0 \pmod 2.
$$

For nondegeneracy, $J^2 = \begin{pmatrix} 0 & I_n \\ I_n & 0 \end{pmatrix}^2 = I_{2n}$, so $J$ is invertible over $\mathbb{F}_2$; equivalently, if $\langle u, v\rangle_s = 0$ for all $v \in \mathbb{F}_2^{2n}$, testing $v = (e_j \mid 0)$ forces $z_j = 0$ and testing $v = (0 \mid e_j)$ forces $x_j = 0$ for every $j$, so $u = 0$.

**Part 2 (Commutation identity and bitboard parity).** Write $P(u) = i^\tau \bigotimes_{j=1}^n (X^{x_j} Z^{z_j})$ and $P(v) = i^{\tau'} \bigotimes_{j=1}^n (X^{a_j} Z^{b_j})$. Multiplying tensor-factor by tensor-factor and applying the single-qubit commutation identity on each wire $j$ gives

$$
P(u) P(v) = i^{\tau + \tau'} \bigotimes_{j=1}^n \Bigl((-1)^{x_j b_j + z_j a_j} X^{a_j} Z^{b_j} X^{x_j} Z^{z_j}\Bigr) = (-1)^{\sum_{j=1}^n (x_j b_j + z_j a_j)} P(v) P(u) = (-1)^{\langle u, v \rangle_s} P(v) P(u).
$$

Because $P(v) P(u)$ is unitary and therefore nonzero, $P(u) P(v) = P(v) P(u)$ holds if and only if $(-1)^{\langle u, v \rangle_s} = +1$, i.e. $\langle u, v \rangle_s \equiv 0 \pmod 2$.

On packed words $x, z, a, b$ ($0 \le q < n \le 64$, with unused bits zeroed), bit $q$ of $(x \mathbin{\&} b) \mathbin{\oplus} (z \mathbin{\&} a)$ is $(x_q b_q + z_q a_q) \bmod 2 \in \{0, 1\}$. The population count counts the number of $1$-bits in this word, so reducing its population count modulo $2$ evaluates

$$
\sum_{q=0}^{n-1} \bigl((x_q b_q + z_q a_q) \bmod 2\bigr) \equiv \sum_{q=0}^{n-1} (x_q b_q + z_q a_q) = \langle u, v \rangle_s \pmod 2. \quad \square
$$

:::

:::

On packed words evaluate the parity of $(x\mathbin{\&}b)\mathbin{\oplus}(z\mathbin{\&}a)$. Population count may compile to a hardware instruction on supported targets. Wider labels need a reduction across words.`
  },

  'L19-acquired-phases-hostens-moduli': {
    theory: String.raw`### 1. The Pauli Multiplication Phase Factor

While operator commutation depends only on the binary symplectic vectors $[x \mid z]$, multiplying stabilizer generators or propagating Pauli frames requires tracking the exact phase $i^\tau \in \{1, i, -1, -i\}$ modulo $4$.

:::definition Raw Ordered Pauli Representative

For binary vectors $x, z \in \mathbb{F}_2^n$, the **raw ordered representative** is

$$
R(x, z) = \bigotimes_{j=1}^n \bigl(X^{x_j} Z^{z_j}\bigr),
$$

so any element of $\mathcal{P}_n$ writes uniquely as $i^{\tau_{\mathrm{raw}}} R(x, z)$ with $\tau_{\mathrm{raw}} \in \mathbb{Z}_4$.

:::

When multiplying two single-qubit operators $P_1 = X^{x_1} Z^{z_1}$ and $P_2 = X^{x_2} Z^{z_2}$:

$$
P_1 P_2 = X^{x_1} Z^{z_1} X^{x_2} Z^{z_2} = (-1)^{z_1 x_2} X^{x_1 + x_2} Z^{z_1 + z_2}
$$

Because $X^2 = I$ and $Z^2 = I$, we reduce the exponents modulo $2$:
- $x_{\mathrm{new}} = x_1 \oplus x_2$
- $z_{\mathrm{new}} = z_1 \oplus z_2$

Reducing the powers of $X$ and $Z$ modulo two adds no phase. The phase shown above came from moving the first $Z$ factor past the second $X$ factor.

:::theorem Ordered Raw Pauli Multiplication Formula

For all $x, z, a, b \in \mathbb{F}_2^n$ and $\tau_1, \tau_2 \in \mathbb{Z}_4$,

$$
R(x, z) R(a, b) = (-1)^{z \cdot a} R(x \oplus a, z \oplus b) = i^{2(z \cdot a)} R(x \oplus a, z \oplus b),
$$

and consequently

$$
\bigl(i^{\tau_1} R(x, z)\bigr)\bigl(i^{\tau_2} R(a, b)\bigr) = i^{\bigl(\tau_1 + \tau_2 + 2(z \cdot a)\bigr) \bmod 4} R(x \oplus a, z \oplus b),
$$

where $z \cdot a = \sum_{j=1}^n z_j a_j \pmod 2$.

:::proof

On a single wire $j$, we claim $Z^{z_j} X^{a_j} = (-1)^{z_j a_j} X^{a_j} Z^{z_j}$: if $z_j = a_j = 1$, then $Z X = -X Z = (-1)^1 X Z$; otherwise at least one exponent is $0$, so one factor is $I$ and the operators commute with $(-1)^0 = 1$. Using $X^2 = Z^2 = I$, we have $X^{x_j + a_j} = X^{x_j \oplus a_j}$ and $Z^{z_j + b_j} = Z^{z_j \oplus b_j}$, because replacing $1 + 1 = 2$ by $0$ multiplies by $I$. Hence

$$
(X^{x_j} Z^{z_j})(X^{a_j} Z^{b_j}) = (-1)^{z_j a_j} X^{x_j + a_j} Z^{z_j + b_j} = (-1)^{z_j a_j} X^{x_j \oplus a_j} Z^{z_j \oplus b_j}.
$$

Multiplying tensor-product factors across $j = 1, \dots, n$ yields

$$
R(x, z) R(a, b) = \bigotimes_{j=1}^n \Bigl((-1)^{z_j a_j} X^{x_j \oplus a_j} Z^{z_j \oplus b_j}\Bigr) = (-1)^{\sum_{j=1}^n z_j a_j} R(x \oplus a, z \oplus b).
$$

Since $-1 = i^2$ and $i^4 = 1$, replacing $\sum_j z_j a_j$ by its residue $z \cdot a \bmod 2$ changes $2 \sum_j z_j a_j$ by a multiple of $4$, leaving $i^{2(z \cdot a)}$ invariant. Multiplying by $i^{\tau_1} i^{\tau_2} = i^{\tau_1 + \tau_2}$ and reducing the exponent modulo $4$ gives the stated formula. $\square$

:::

:::

### 2. The Aaronson-Gottesman $g$-Function

In Aaronson & Gottesman (2004), the tableau algorithm tracks Hermitian Pauli strings $P(x, z)$ rather than the non-Hermitian $R(x, z)$ when $x_j = z_j = 1$, using a wirewise integer function $g$ to accumulate the exponent of $i$.

:::definition Hermitian Pauli Representatives and the $g$-Function

For $x, z \in \mathbb{F}_2^n$, let $|x \cap z| = \sum_{j=1}^n x_j z_j$ count the number of $Y$-wires. The **Hermitian Pauli representative** is

$$
P(x, z) = i^{|x \cap z|} R(x, z) = \bigotimes_{j=1}^n \bigl(i^{x_j z_j} X^{x_j} Z^{z_j}\bigr),
$$

so $P(0,0)=I$, $P(1,0)=X$, $P(0,1)=Z$, and $P(1,1) = i X Z = Y$. The **Aaronson–Gottesman $g$-function** $g: \mathbb{F}_2^2 \times \mathbb{F}_2^2 \to \{-1, 0, 1\}$ is defined by

$$
g(x_1, z_1, x_2, z_2) =
\begin{cases}
0 & \text{if } (x_1, z_1) = (0, 0), \\
z_2 - x_2 & \text{if } (x_1, z_1) = (1, 1), \\
z_2(2 x_2 - 1) & \text{if } (x_1, z_1) = (1, 0), \\
x_2(1 - 2 z_2) & \text{if } (x_1, z_1) = (0, 1).
\end{cases}
$$

:::

Summing $g$ across all $n$ qubits modulo $4$ determines the net phase change of the product:

$$
\tau_{\mathrm{net}} = \left(\tau_1 + \tau_2 + \sum_{j=1}^n g(x_{1j}, z_{1j}, x_{2j}, z_{2j})\right) \pmod 4
$$

:::theorem Exact Phase Update for Hermitian Pauli Multiplication

For all $x, z, a, b \in \mathbb{F}_2^n$ and $\tau_1, \tau_2 \in \mathbb{Z}_4$,

$$
\bigl(i^{\tau_1} P(x, z)\bigr)\bigl(i^{\tau_2} P(a, b)\bigr) = i^{\tau_{\mathrm{net}}} P(x \oplus a, z \oplus b), \qquad \tau_{\mathrm{net}} \equiv \tau_1 + \tau_2 + \sum_{j=1}^n g(x_j, z_j, a_j, b_j) \pmod 4.
$$

:::proof

We first verify the single-qubit identity $P(x_1, z_1) P(x_2, z_2) = i^{g(x_1, z_1, x_2, z_2)} P(x_1 \oplus x_2, z_1 \oplus z_2)$ across all $16$ input pairs, grouped by $(x_1, z_1)$:

1. **Case $(x_1, z_1) = (0, 0)$:** $P(0, 0) = I$, so $I \cdot P(x_2, z_2) = i^0 P(x_2, z_2)$, matching $g = 0$.
2. **Case $(x_1, z_1) = (1, 1)$ ($Y$):** Here $g = z_2 - x_2$:
   - $(0,0)$: $Y I = Y = i^0 P(1,1)$, and $0 - 0 = 0$.
   - $(1,0)$: $Y X = -i Z = i^{-1} P(0,1)$, and $0 - 1 = -1$.
   - $(0,1)$: $Y Z = i X = i^1 P(1,0)$, and $1 - 0 = 1$.
   - $(1,1)$: $Y Y = I = i^0 P(0,0)$, and $1 - 1 = 0$.
3. **Case $(x_1, z_1) = (1, 0)$ ($X$):** Here $g = z_2(2x_2 - 1)$:
   - $(0,0)$: $X I = X = i^0 P(1,0)$, and $0(0 - 1) = 0$.
   - $(1,0)$: $X X = I = i^0 P(0,0)$, and $0(2 - 1) = 0$.
   - $(0,1)$: $X Z = -i Y = i^{-1} P(1,1)$, and $1(0 - 1) = -1$.
   - $(1,1)$: $X Y = i Z = i^1 P(0,1)$, and $1(2 - 1) = 1$.
4. **Case $(x_1, z_1) = (0, 1)$ ($Z$):** Here $g = x_2(1 - 2z_2)$:
   - $(0,0)$: $Z I = Z = i^0 P(0,1)$, and $0(1 - 0) = 0$.
   - $(1,0)$: $Z X = i Y = i^1 P(1,1)$, and $1(1 - 0) = 1$.
   - $(0,1)$: $Z Z = I = i^0 P(0,0)$, and $0(1 - 2) = 0$.
   - $(1,1)$: $Z Y = -i X = i^{-1} P(1,0)$, and $1(1 - 2) = -1$.

Multiplying across all $n$ tensor wires gives

$$
P(x, z) P(a, b) = \bigotimes_{j=1}^n \Bigl(i^{g(x_j, z_j, a_j, b_j)} P(x_j \oplus a_j, z_j \oplus b_j)\Bigr) = i^{\sum_{j=1}^n g(x_j, z_j, a_j, b_j)} P(x \oplus a, z \oplus b).
$$

Multiplying by $i^{\tau_1} i^{\tau_2} = i^{\tau_1 + \tau_2}$ and reducing the exponent modulo $4$ via $i^4 = 1$ yields the result. $\square$

:::

:::

### Raw and Hermitian representatives

Compare the two phase exponents carefully: L17's raw encoding stores $i^{\tau_{\mathrm{raw}}} R(x, z)$, whereas the Hermitian tableau encoding stores $i^{\tau_H} P(x, z)$ where $P(x, z) = i^{|x \cap z|} R(x, z)$. Switching between the two conventions only shifts the phase exponent by the $Y$-wire Hamming weight $|x \cap z|$.

:::theorem Conversion Between Raw and Hermitian Phase Exponents

For all $x, z, a, b \in \mathbb{F}_2^n$ and $k \in \mathbb{Z}_4$,

$$
i^k R(x, z) = i^{(k - |x \cap z|) \bmod 4} P(x, z),
$$

and the raw and Hermitian multiplication formulas agree via the exact modulo-$4$ congruence

$$
\sum_{j=1}^n g(x_j, z_j, a_j, b_j) \equiv 2(z \cdot a) + |x \cap z| + |a \cap b| - |(x \oplus a) \cap (z \oplus b)| \pmod 4.
$$

:::proof

From $P(x, z) = i^{|x \cap z|} R(x, z)$, multiplying both sides by $i^{-|x \cap z|}$ yields $R(x, z) = i^{-|x \cap z|} P(x, z)$, so $i^k R(x, z) = i^{(k - |x \cap z|)\bmod 4} P(x, z)$. Expanding the product $P(x, z) P(a, b)$ using raw representatives and applying the raw multiplication theorem gives

$$
\begin{aligned}
P(x, z) P(a, b) &= i^{|x \cap z| + |a \cap b|} R(x, z) R(a, b) \\
&= i^{|x \cap z| + |a \cap b| + 2(z \cdot a)} R(x \oplus a, z \oplus b) \\
&= i^{2(z \cdot a) + |x \cap z| + |a \cap b| - |(x \oplus a) \cap (z \oplus b)|} P(x \oplus a, z \oplus b).
\end{aligned}
$$

Comparing this expression with $P(x, z) P(a, b) = i^{\sum_{j=1}^n g(x_j, z_j, a_j, b_j)} P(x \oplus a, z \oplus b)$ and cancelling the nonzero unitary matrix $P(x \oplus a, z \oplus b)$ gives equality of powers of $i$, which is equivalence modulo $4$ in the exponent. $\square$

:::

:::`
  },

  'L20-pauli-sums-observables-hamiltonians': {
    theory: String.raw`### 1. Expanding Observables in the Pauli Basis

Because every $n$-qubit observable is a Hermitian matrix in $\mathbb{C}^{2^n \times 2^n}$, expressing operators in an orthogonal basis of Pauli strings replaces dense $2^n \times 2^n$ matrices with weighted lists of Pauli terms.

:::definition Hilbert–Schmidt Inner Product and $N$-Qubit Pauli Basis

On $\mathbb{C}^{2^n \times 2^n}$, define the **Hilbert–Schmidt inner product** $\langle A, B \rangle_{\mathrm{HS}} = \mathrm{Tr}(A^\dagger B)$. Let $\{P_j\}_{j=1}^{4^n}$ denote an enumeration of the $4^n$ unsigned $n$-qubit Hermitian Pauli strings

$$
\left\{ \sigma_1 \otimes \sigma_2 \otimes \cdots \otimes \sigma_n : \sigma_q \in \{I, X, Y, Z\} \right\}.
$$

:::

Under this inner product, the $4^n$ Pauli strings are pairwise orthogonal and span the entire matrix algebra $\mathbb{C}^{2^n \times 2^n}$, with strictly real coefficients for every physical observable.

:::theorem Unique Pauli Decomposition of Operators and Observables

The $4^n$ Pauli strings $\{P_j\}_{j=1}^{4^n}$ satisfy $\mathrm{Tr}(P_j^\dagger P_k) = 2^n \delta_{jk}$ and form an orthogonal basis of $\mathbb{C}^{2^n \times 2^n}$. Every matrix $A \in \mathbb{C}^{2^n \times 2^n}$ has a unique expansion

$$
A = \sum_{j=1}^{4^n} c_j P_j, \qquad c_j = \frac{1}{2^n} \mathrm{Tr}(P_j A),
$$

and $A$ is Hermitian ($A^\dagger = A$) if and only if $c_j \in \mathbb{R}$ for every $j \in \{1,\dots,4^n\}$.

:::proof

**Step 1 (Trace orthogonality).** For any $2 \times 2$ matrices $M_1, \dots, M_n$, the $(b, b)$ diagonal entry of $\bigotimes_{q=1}^n M_q$ for bitstring $b = (b_1,\dots,b_n) \in \{0,1\}^n$ is $\prod_{q=1}^n (M_q)_{b_q, b_q}$, so summing over $b \in \{0,1\}^n$ factors as $\mathrm{Tr}(\bigotimes_{q=1}^n M_q) = \prod_{q=1}^n \mathrm{Tr}(M_q)$. Writing $P_j = \bigotimes_{q=1}^n \sigma_{j,q}$ and $P_k = \bigotimes_{q=1}^n \sigma_{k,q}$ and applying single-qubit trace orthogonality $\mathrm{Tr}(\sigma_{j,q}^\dagger \sigma_{k,q}) = 2\delta_{\sigma_{j,q},\sigma_{k,q}}$ gives

$$
\mathrm{Tr}(P_j^\dagger P_k) = \prod_{q=1}^n \mathrm{Tr}(\sigma_{j,q}^\dagger \sigma_{k,q}) = \prod_{q=1}^n (2\delta_{\sigma_{j,q}, \sigma_{k,q}}) = 2^n \delta_{jk}.
$$

**Step 2 (Basis property and coefficients).** If $\sum_{j=1}^{4^n} c_j P_j = 0$, multiplying on the left by $P_k^\dagger$ and taking the trace yields $2^n c_k = 0$, so $c_k = 0$. Thus the $4^n$ strings are linearly independent in $\mathbb{C}^{2^n \times 2^n}$. Because $\mathbb{C}^{2^n \times 2^n}$ has complex dimension $(2^n)^2 = 4^n$ (spanned by the computational matrix units $|b\rangle\langle b'|$), $\{P_j\}_{j=1}^{4^n}$ is a basis. Expanding $A = \sum_{j=1}^{4^n} c_j P_j$ and using $P_k^\dagger = P_k$ gives $\mathrm{Tr}(P_k A) = \sum_j c_j \mathrm{Tr}(P_k^\dagger P_j) = 2^n c_k$, so $c_k = \frac{1}{2^n}\mathrm{Tr}(P_k A)$.

**Step 3 (Hermiticity criterion).** Since every $P_j$ is Hermitian ($P_j^\dagger = P_j$), if all $c_j \in \mathbb{R}$, then $A^\dagger = \sum_j \overline{c_j} P_j^\dagger = \sum_j c_j P_j = A$. Conversely, if $A^\dagger = A$, cyclic invariance of the trace gives

$$
\overline{c_j} = \frac{1}{2^n}\overline{\mathrm{Tr}(P_j A)} = \frac{1}{2^n}\mathrm{Tr}\bigl((P_j A)^\dagger\bigr) = \frac{1}{2^n}\mathrm{Tr}(A^\dagger P_j^\dagger) = \frac{1}{2^n}\mathrm{Tr}(A P_j) = \frac{1}{2^n}\mathrm{Tr}(P_j A) = c_j,
$$

so every $c_j \in \mathbb{R}$. $\square$

:::

:::

### 2. Sparsity of Physical Systems

While an arbitrary $2^n \times 2^n$ Hermitian matrix can involve all $4^n$ Pauli strings, physical Hamiltonians are **sparse** because fundamental interactions act on only a bounded number of particles at once.

:::definition Pauli Weight and $k$-Local Hamiltonians

The **Pauli weight** $\mathrm{wt}(P)$ of a Pauli string $P = \bigotimes_{q=1}^n \sigma_q$ is the number of qubit positions $q$ with $\sigma_q \ne I$. A Hermitian operator $H = \sum_{j=1}^M c_j P_j$ is **$k$-local** if every non-zero term satisfies $\mathrm{wt}(P_j) \le k$.

:::

In an $n$-qubit spin chain with nearest-neighbor interactions, $M = \mathcal{O}(n)$ terms; in a molecular electronic Hamiltonian with $n$ spin-orbitals under the Jordan–Wigner transformation, $M = \mathcal{O}(n^4)$ terms. More generally, any $k$-local Hamiltonian contains at most $\sum_{w=0}^k \binom{n}{w} 3^w = \mathcal{O}(n^k)$ Pauli terms, polynomially many in $n$ for fixed $k$.

### 3. Energy Evaluation via Linearity

Evaluating the expected energy of a quantum state reduces directly to measuring the individual Pauli expectations $\langle P_j \rangle$ and forming their weighted sum.

:::theorem Linearity of Pauli Expectation Values

For any density operator $\rho$ and any Hamiltonian $H = \sum_{j=1}^M c_j P_j$ ($c_j \in \mathbb{R}$),

$$
\langle H \rangle_\rho := \operatorname{Tr}(\rho H) = \sum_{j=1}^M c_j \operatorname{Tr}(\rho P_j).
$$

In particular, for a pure state $\rho = |\psi\rangle\langle\psi|$, $\langle H \rangle_\psi = \langle \psi | H | \psi \rangle = \sum_{j=1}^M c_j \langle \psi | P_j | \psi \rangle$.

:::proof

By linearity of matrix multiplication and of the trace,

$$
\operatorname{Tr}(\rho H) = \operatorname{Tr}\!\left(\sum_{j=1}^M c_j \rho P_j\right) = \sum_{j=1}^M c_j \operatorname{Tr}(\rho P_j).
$$

When $\rho = |\psi\rangle\langle\psi|$, expanding the trace in an orthonormal basis $\{|e_r\rangle\}_{r=1}^{2^n}$ (with $\sum_r |e_r\rangle\langle e_r| = I^{\otimes n}$) yields

$$
\operatorname{Tr}(|\psi\rangle\langle\psi| P_j) = \sum_{r=1}^{2^n} \langle e_r | \psi \rangle \langle \psi | P_j | e_r \rangle = \langle \psi | P_j \left(\sum_{r=1}^{2^n} |e_r\rangle\langle e_r|\right) | \psi \rangle = \langle \psi | P_j | \psi \rangle,
$$

which gives $\langle \psi | H | \psi \rangle = \sum_{j=1}^M c_j \langle \psi | P_j | \psi \rangle$. $\square$

:::

:::

### Expectation and ground energy

The expectation for a specified density matrix is $\operatorname{Tr}(\rho H)$. Local models often have a small number of Pauli terms, whereas a generic observable can require all $4^n$ coefficients. Regardless of sparsity, the minimum achievable expectation over all quantum states equals the lowest eigenvalue of $H$.

:::definition Ground-State Energy

For a Hermitian Hamiltonian $H = H^\dagger$ on $\mathbb{C}^{2^n}$ with real eigenvalues $\lambda_1 \le \lambda_2 \le \cdots \le \lambda_{2^n}$, the **ground-state energy** is $E_0 = \lambda_1 = \min_{\lambda \in \mathrm{spec}(H)} \lambda$.

:::

:::theorem Rayleigh–Ritz Variational Principle

Let $H = H^\dagger$ be a Hermitian operator on $\mathbb{C}^{2^n}$ with orthonormal eigenbasis $\{|u_r\rangle\}_{r=1}^{2^n}$ and eigenvalues $\lambda_1 \le \lambda_2 \le \cdots \le \lambda_{2^n}$. Then

$$
E_0 = \min_{\||\psi\rangle\| = 1} \langle \psi | H | \psi \rangle = \min_{\rho \succeq 0,\, \operatorname{Tr}(\rho) = 1} \operatorname{Tr}(\rho H),
$$

with equality attained at the pure ground state $|\psi\rangle = |u_1\rangle$ (and $\rho = |u_1\rangle\langle u_1|$). For $H = Z$, $|0\rangle$ gives $+1$ and the minimum is $E_0 = -1$.

:::proof

As proved in L13, every Hermitian operator $H$ on $\mathbb{C}^{2^n}$ admits an orthonormal eigenbasis $\{|u_r\rangle\}_{r=1}^{2^n}$ with real eigenvalues $\lambda_1 \le \dots \le \lambda_{2^n}$, so $H|u_r\rangle = \lambda_r |u_r\rangle$.

For any unit vector $|\psi\rangle = \sum_{r=1}^{2^n} \alpha_r |u_r\rangle$ ($\sum_r |\alpha_r|^2 = 1$), orthonormality gives

$$
\langle \psi | H | \psi \rangle = \sum_{r,s=1}^{2^n} \overline{\alpha_r} \alpha_s \lambda_s \langle u_r | u_s \rangle = \sum_{r=1}^{2^n} \lambda_r |\alpha_r|^2 \ge \lambda_1 \sum_{r=1}^{2^n} |\alpha_r|^2 = \lambda_1 = E_0,
$$

with equality when $|\psi\rangle = |u_1\rangle$.

For any density operator $\rho$ ($\rho \succeq 0$, $\operatorname{Tr}(\rho) = 1$), set $p_r = \langle u_r | \rho | u_r \rangle \ge 0$, so $\sum_{r=1}^{2^n} p_r = \operatorname{Tr}(\rho) = 1$. Computing $\operatorname{Tr}(\rho H)$ in the eigenbasis $\{|u_r\rangle\}$ yields

$$
\operatorname{Tr}(\rho H) = \sum_{r=1}^{2^n} \langle u_r | \rho H | u_r \rangle = \sum_{r=1}^{2^n} \lambda_r \langle u_r | \rho | u_r \rangle = \sum_{r=1}^{2^n} \lambda_r p_r \ge \lambda_1 \sum_{r=1}^{2^n} p_r = E_0,
$$

with equality when $\rho = |u_1\rangle\langle u_1|$. For $H = Z$, the orthonormal eigenbasis $\{|0\rangle, |1\rangle\}$ has eigenvalues $+1$ and $-1$, so $\langle 0 | Z | 0 \rangle = +1$ and $E_0 = -1$. $\square$

:::

:::`
  },

  'L21-clifford-group-definition': {
    theory: String.raw`### 1. The Normalizer Definition

Among all unitaries in $\mathrm{U}(2^n)$, the Clifford unitaries are precisely those whose conjugation action sends Pauli operators back to Pauli operators. Modding out continuous scalar phases isolates a finite symmetry group that acts directly on Pauli labels.

:::definition Clifford Group and Projective Clifford Group

The **$n$-qubit Clifford group** $\mathcal{C}_n$ is the normalizer of the $n$-qubit Pauli group $\mathcal{P}_n$ inside the unitary group $\mathrm{U}(2^n)$:

$$
\mathcal{C}_n = \left\{ U \in \mathrm{U}(2^n) : U \mathcal{P}_n U^\dagger = \mathcal{P}_n \right\}.
$$

Identifying operators that differ by a global scalar phase $\mathrm{U}(1) = \{ e^{i\alpha} I^{\otimes n} : \alpha \in \mathbb{R} \}$ defines the **projective Clifford group** $\overline{\mathcal{C}}_n = \mathcal{C}_n / \mathrm{U}(1)$.

:::

Because conjugation preserves Hermiticity and squares to the identity when applied to Hermitian Paulis, a Clifford unitary can only change the sign of a Hermitian Pauli string, never introducing a factor of $\pm i$.

:::theorem Group Structure and Sign-Only Conjugation on Hermitian Paulis

1. $\mathcal{C}_n$ is a subgroup of $\mathrm{U}(2^n)$ containing both $\mathcal{P}_n$ and the normal scalar subgroup $\mathrm{U}(1) I^{\otimes n}$.
2. For every $U \in \mathcal{C}_n$ and every Hermitian Pauli representative $P(x, z)$ ($x, z \in \mathbb{F}_2^n$), there exist a unique sign $\epsilon \in \{+1, -1\}$ and a unique label $(x' \mid z') \in \mathbb{F}_2^{2n}$ such that

$$
U P(x, z) U^\dagger = \epsilon P(x', z').
$$

:::proof

**Part 1.** Clearly $I^{\otimes n} \in \mathcal{C}_n$. If $U, V \in \mathcal{C}_n$, then $(UV)\mathcal{P}_n(UV)^\dagger = U(V\mathcal{P}_n V^\dagger)U^\dagger = U\mathcal{P}_n U^\dagger = \mathcal{P}_n$, so $UV \in \mathcal{C}_n$. Since $U \mathcal{P}_n U^\dagger = \mathcal{P}_n$, conjugating on the left by $U^\dagger$ and on the right by $U$ yields $\mathcal{P}_n = U^\dagger \mathcal{P}_n U$, so $U^{-1} = U^\dagger \in \mathcal{C}_n$. Thus $\mathcal{C}_n$ is a subgroup of $\mathrm{U}(2^n)$. Since $\mathcal{P}_n$ is a group, $Q \mathcal{P}_n Q^\dagger = \mathcal{P}_n$ for every $Q \in \mathcal{P}_n$, hence $\mathcal{P}_n \subseteq \mathcal{C}_n$. Every scalar unitary $e^{i\alpha} I^{\otimes n}$ commutes with all operators, so it belongs to $\mathcal{C}_n$ and satisfies $U(e^{i\alpha}I^{\otimes n})U^\dagger = e^{i\alpha} I^{\otimes n}$, making $\mathrm{U}(1)I^{\otimes n}$ a normal subgroup of $\mathcal{C}_n$.

**Part 2.** Recall from L19 that $P(x, z) = i^{|x \cap z|} R(x, z) = \bigotimes_{j=1}^n (i^{x_j z_j} X^{x_j} Z^{z_j})$ is Hermitian: $P(x,z)^\dagger = P(x,z)$. Because $U \in \mathcal{C}_n$ and $P(x,z) \in \mathcal{P}_n$, we have $U P(x, z) U^\dagger = i^r P(x', z')$ for some unique $(x' \mid z') \in \mathbb{F}_2^{2n}$ and $r \in \mathbb{Z}_4$. Taking the adjoint of both sides gives

$$
i^{-r} P(x', z') = i^{-r} P(x', z')^\dagger = \bigl(U P(x, z) U^\dagger\bigr)^\dagger = U P(x, z)^\dagger U^\dagger = U P(x, z) U^\dagger = i^r P(x', z').
$$

Since $P(x', z')$ is unitary and therefore nonzero, $i^{-r} = i^r$, which implies $i^{2r} = 1$, so $r \in \{0, 2\}$ and $i^r \in \{+1, -1\}$. $\square$

:::

:::

### 2. Signed and unsigned actions

Forgetting the $\pm 1$ signs produced by Clifford conjugation extracts a linear map on the quotient space $\overline{\mathcal{P}}_n = \mathcal{P}_n / Z(\mathcal{P}_n) \cong \mathbb{F}_2^{2n}$. Because unitary conjugation preserves commutation and anticommutation, that linear map automatically preserves the symplectic inner product.

:::definition Symplectic Action of a Clifford Operator

For each $U \in \mathcal{C}_n$, define its **unsigned label action** $\phi_U : \mathbb{F}_2^{2n} \to \mathbb{F}_2^{2n}$ by sending the label $u = (x \mid z)$ of $P(u)$ to the label $u' = (x' \mid z')$ of $U P(u) U^\dagger = \pm P(u')$.

:::

:::theorem Clifford Conjugation Induces a Symplectic Homomorphism

1. For every $U \in \mathcal{C}_n$, the map $\phi_U$ is linear over $\mathbb{F}_2$ and preserves the symplectic inner product:

$$
\langle \phi_U(u), \phi_U(v) \rangle_s = \langle u, v \rangle_s \qquad \forall\, u, v \in \mathbb{F}_2^{2n}.
$$

Hence the matrix representation $M_U$ of $\phi_U$ satisfies $M_U \in \mathrm{Sp}(2n, \mathbb{F}_2)$.
2. The map $\Psi : \overline{\mathcal{C}}_n \to \mathrm{Sp}(2n, \mathbb{F}_2)$ given by $\Psi([U]) = M_U$ is a well-defined group homomorphism whose kernel contains the projective Pauli subgroup $\overline{\mathcal{P}}_n = \mathcal{P}_n / Z(\mathcal{P}_n)$.

:::proof

**Part 1 (Linearity and symplectic preservation).** By L19, for any $u, v \in \mathbb{F}_2^{2n}$ there exists $m \in \mathbb{Z}_4$ such that $P(u) P(v) = i^m P(u \oplus v)$. Conjugating both sides by $U$ and inserting $U^\dagger U = I^{\otimes n}$ gives

$$
\bigl(U P(u) U^\dagger\bigr)\bigl(U P(v) U^\dagger\bigr) = U \bigl(P(u) P(v)\bigr) U^\dagger = i^m U P(u \oplus v) U^\dagger.
$$

Passing to binary labels modulo global phases, the left-hand side has label $\phi_U(u) \oplus \phi_U(v)$ and the right-hand side has label $\phi_U(u \oplus v)$, so $\phi_U(u \oplus v) = \phi_U(u) \oplus \phi_U(v)$. Over $\mathbb{F}_2$ the only scalars are $0$ and $1$, so additivity is equivalent to $\mathbb{F}_2$-linearity (with $\phi_U(0) = 0$ and $\phi_U(1\cdot u) = \phi_U(u)$).

Next, recall from L18 that $P(u) P(v) = (-1)^{\langle u, v \rangle_s} P(v) P(u)$. Conjugating both sides by $U$ yields

$$
\bigl(U P(u) U^\dagger\bigr)\bigl(U P(v) U^\dagger\bigr) = (-1)^{\langle u, v \rangle_s} \bigl(U P(v) U^\dagger\bigr)\bigl(U P(u) U^\dagger\bigr).
$$

On the other hand, writing $U P(u) U^\dagger = \epsilon_u P(\phi_U(u))$ and $U P(v) U^\dagger = \epsilon_v P(\phi_U(v))$ ($\epsilon_u, \epsilon_v \in \{\pm 1\}$) and applying L18 directly to $\phi_U(u)$ and $\phi_U(v)$ gives

$$
\bigl(U P(u) U^\dagger\bigr)\bigl(U P(v) U^\dagger\bigr) = (-1)^{\langle \phi_U(u), \phi_U(v) \rangle_s} \bigl(U P(v) U^\dagger\bigr)\bigl(U P(u) U^\dagger\bigr).
$$

Because $U P(v) U^\dagger U P(u) U^\dagger$ is unitary and nonzero, $(-1)^{\langle \phi_U(u), \phi_U(v) \rangle_s} = (-1)^{\langle u, v \rangle_s}$, hence $\langle \phi_U(u), \phi_U(v) \rangle_s = \langle u, v \rangle_s$ in $\mathbb{F}_2$. Since $\phi_{U^\dagger} \circ \phi_U = \mathrm{id}$ (verified in Part 2), $\phi_U$ is invertible, so its coordinate matrix $M_U$ lies in $\mathrm{Sp}(2n, \mathbb{F}_2)$.

**Part 2 (Well-definedness, homomorphism, and Pauli kernel inclusion).** If $V = e^{i\alpha} U$, then $V P V^\dagger = U P U^\dagger$ for every $P \in \mathcal{P}_n$, so $\phi_U$ depends only on the projective coset $[U] \in \overline{\mathcal{C}}_n$. For any $U, V \in \mathcal{C}_n$,

$$
(UV) P(u) (UV)^\dagger = U \bigl(V P(u) V^\dagger\bigr) U^\dagger = \pm U P(\phi_V(u)) U^\dagger = \pm P\bigl(\phi_U(\phi_V(u))\bigr),
$$

so $\phi_{UV} = \phi_U \circ \phi_V$ and $\Psi([U][V]) = M_U M_V = \Psi([U])\Psi([V])$. In particular $\phi_{U^\dagger} \circ \phi_U = \phi_I = \mathrm{id}$.

Finally, notice that $\mathcal{P}_n \cap \mathrm{U}(1)I^{\otimes n} = Z(\mathcal{P}_n)$, so $\mathcal{P}_n$ projects into $\overline{\mathcal{C}}_n$ as $\mathcal{P}_n \mathrm{U}(1)/\mathrm{U}(1) \cong \mathcal{P}_n / Z(\mathcal{P}_n) = \overline{\mathcal{P}}_n$. For any $Q = i^\tau P(v) \in \mathcal{P}_n$, L18 gives $Q P(u) Q^\dagger = (-1)^{\langle v, u \rangle_s} P(u)$ (using $Q P(u) = (-1)^{\langle v, u \rangle_s} P(u) Q$ and $Q^\dagger = Q^{-1}$). Since conjugation by $Q$ only introduces the sign $(-1)^{\langle v, u \rangle_s}$ without changing the Pauli label $u$, we have $\phi_Q(u) = u$ for all $u \in \mathbb{F}_2^{2n}$, so $\overline{\mathcal{P}}_n \subseteq \ker \Psi$. $\square$

:::

:::

:::theorem Lemma: Pauli-Conjugation Equivalence Up to Global Phase

Let $U, V \in \mathrm{U}(2^n)$ satisfy $U X_j U^\dagger = V X_j V^\dagger$ and $U Z_j U^\dagger = V Z_j V^\dagger$ for all $j \in \{1, \dots, n\}$ (equivalently, $U P U^\dagger = V P V^\dagger$ for every $P \in \mathcal{P}_n$). Then there exists a global phase scalar $e^{i\alpha} \in \mathrm{U}(1)$ such that $U = e^{i\alpha} V$.

:::proof

Set $W = V^\dagger U \in \mathrm{U}(2^n)$. Conjugating each generator by $V^\dagger$ gives $W X_j W^\dagger = X_j$ and $W Z_j W^\dagger = Z_j$, i.e. $W X_j = X_j W$ and $W Z_j = Z_j W$ for every $j \in \{1, \dots, n\}$. Write the action of $W$ on computational basis state $|b\rangle$ ($b \in \{0, 1\}^n$) as $W|b\rangle = \sum_{b' \in \{0,1\}^n} w_{b', b} |b'\rangle$. Equating $W Z_j |b\rangle = Z_j W |b\rangle$ gives

$$
(-1)^{b_j} \sum_{b'} w_{b', b} |b'\rangle = \sum_{b'} (-1)^{b'_j} w_{b', b} |b'\rangle \qquad \forall\, j \in \{1, \dots, n\}.
$$

Whenever $b' \ne b$, they differ in at least one coordinate $j$, forcing $w_{b', b} = -w_{b', b}$ and hence $w_{b', b} = 0$. Therefore $W$ is diagonal in the computational basis: $W|b\rangle = w_{b, b} |b\rangle$. Applying $W X_j |b\rangle = X_j W |b\rangle$ then yields $w_{b \oplus e_j, b \oplus e_j} |b \oplus e_j\rangle = w_{b, b} |b \oplus e_j\rangle$ for every wire $j$, so flipping any sequence of bits preserves the diagonal entry, meaning $w_{b, b} = w_{0\cdots 0, 0\cdots 0} =: c$ for all $b \in \{0, 1\}^n$. Since $W$ is unitary, $|c| = 1$, so $c = e^{i\alpha} \in \mathrm{U}(1)$, $W = e^{i\alpha} I^{\otimes n}$, and multiplying on the left by $V$ gives $U = e^{i\alpha} V$. $\square$

:::

:::

Equivalently, $\mathcal{C}_n / (\mathrm{U}(1)\mathcal{P}_n) \cong \mathrm{Sp}(2n, \mathbb{F}_2)$; L23 proves that $\ker \Psi$ equals $\overline{\mathcal{P}}_n$ and that $\Psi$ is surjective.`
  },

  'L22-standard-generators-conjugation': {
    theory: String.raw`### 1. The Elementary Clifford Generators

Every projective Clifford operation on $n$ qubits can be decomposed into a circuit built from just three families of elementary gates: Hadamard ($H$), Phase ($S$), and Controlled-NOT ($\mathrm{CNOT}$).

:::definition Elementary Clifford Generator Set

On an $n$-qubit register with wires $1, \dots, n$, the **elementary Clifford generators** are:

1. **Hadamard ($H_j$):** $H = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ acting on single qubit $j$.
2. **Phase ($S_j$):** $S = \begin{pmatrix} 1 & 0 \\ 0 & i \end{pmatrix}$ acting on single qubit $j$.
3. **Controlled-NOT ($\mathrm{CNOT}_{c \to t}$):** $\mathrm{CNOT}_{c \to t}$ acting on control qubit $c$ and distinct target qubit $t$ by flipping bit $t$ conditioned on bit $c$: $|a\rangle_c |b\rangle_t \mapsto |a\rangle_c |b \oplus a\rangle_t$.

:::

Notice that their inverses also belong to the subgroup they generate, since $H_j^\dagger = H_j$, $S_j^\dagger = S_j^3$, and $\mathrm{CNOT}_{c \to t}^\dagger = \mathrm{CNOT}_{c \to t}$.

### 2. Single-Qubit Conjugation Rules

Track how $H_j$ and $S_j$ transform single-qubit Pauli operators and binary bitboard coordinates $(x_j, z_j)$ under conjugation $P \mapsto U P U^\dagger$.

:::theorem Single-Qubit Clifford Conjugation and Bitboard Rules

On qubit $j$, the Hadamard and Phase gates satisfy:

1. **Hadamard Gate:** $H X H^\dagger = Z$, $H Z H^\dagger = X$, and $H Y H^\dagger = -Y$. In binary coordinates, $(x_j, z_j) \mapsto (z_j, x_j)$ (swaps $x_j$ and $z_j$).
2. **Phase Gate:** $S X S^\dagger = Y$, $S Z S^\dagger = Z$, and $S Y S^\dagger = -X$. In binary coordinates, $(x_j, z_j) \mapsto (x_j, z_j \oplus x_j)$ (updates $z_j \leftarrow z_j \oplus x_j$).

:::proof

**Part 1 (Hadamard).** From $H = H^\dagger$ and $H^2 = I$, direct matrix multiplication gives

$$
H X H^\dagger = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} = Z.
$$

Conjugating both sides again by $H$ and using $H^2 = I$ gives $H Z H^\dagger = H^2 X H^2 = X$. Because $Y = iXZ$,

$$
H Y H^\dagger = i (H X H^\dagger)(H Z H^\dagger) = i Z X = -i X Z = -Y.
$$

For binary coordinates $(x_j, z_j) \in \mathbb{F}_2^2$, checking $(0,0)\mapsto(0,0)$, $(1,0)\mapsto(0,1)$, $(0,1)\mapsto(1,0)$, and $(1,1)\mapsto(1,1)$ confirms $(x_j, z_j) \mapsto (z_j, x_j)$.

**Part 2 (Phase).** Since $S^\dagger = \operatorname{diag}(1, -i)$, multiplying explicitly gives

$$
S X S^\dagger = \begin{pmatrix} 1 & 0 \\ 0 & i \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & -i \end{pmatrix} = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix} = Y,
$$

while $S Z S^\dagger = \operatorname{diag}(1, i)\operatorname{diag}(1, -1)\operatorname{diag}(1, -i) = \operatorname{diag}(1, -1) = Z$ because diagonal matrices commute. Using $Y = iXZ$,

$$
S Y S^\dagger = i (S X S^\dagger)(S Z S^\dagger) = i Y Z = i(iX) = -X.
$$

Checking the four labels $(0,0)\mapsto(0,0)$, $(1,0)\mapsto(1,1)$, $(0,1)\mapsto(0,1)$, and $(1,1)\mapsto(1,0)$ matches $(x_j, z_j) \mapsto (x_j, z_j \oplus x_j)$. $\square$

:::

:::

### 3. Two-Qubit CNOT Conjugation Rules

Let qubit $1$ be the control ($c$) and qubit $2$ be the target ($t$). Under $\mathrm{CNOT}_{c \to t}$, $X$ errors propagate forward from control to target, whereas $Z$ phase errors propagate backward from target to control.

:::theorem CNOT Conjugation and Bitboard Update Rules

For control qubit $1$ and target qubit $2$, $\mathrm{CNOT} = \mathrm{CNOT}_{1\to 2}$ satisfies $\mathrm{CNOT}^\dagger = \mathrm{CNOT}$ and:

- **$X$ on Control:** $\mathrm{CNOT} (X \otimes I) \mathrm{CNOT} = X \otimes X$.
- **$X$ on Target:** $\mathrm{CNOT} (I \otimes X) \mathrm{CNOT} = I \otimes X$.
- **$Z$ on Control:** $\mathrm{CNOT} (Z \otimes I) \mathrm{CNOT} = Z \otimes I$.
- **$Z$ on Target:** $\mathrm{CNOT} (I \otimes Z) \mathrm{CNOT} = Z \otimes Z$.

In binary bitboard coordinates on control $c$ and target $t$, the unsigned symplectic update is

$$
x_t \leftarrow x_t \oplus x_c, \qquad z_c \leftarrow z_c \oplus z_t.
$$

:::proof

Because $\mathrm{CNOT}|a, b\rangle = |a, b \oplus a\rangle$ permutes the real orthonormal basis $\{|00\rangle, |01\rangle, |10\rangle, |11\rangle\}$ as an involution ($b \oplus a \oplus a = b$), its matrix is real symmetric and satisfies $\mathrm{CNOT}^\dagger = \mathrm{CNOT}$ and $\mathrm{CNOT}^2 = I$. Using $X|u\rangle = |u \oplus 1\rangle$ and $Z|u\rangle = (-1)^u |u\rangle$ for $a, b \in \{0, 1\}$:

1. $\mathrm{CNOT}(X \otimes I)\mathrm{CNOT}|a, b\rangle = \mathrm{CNOT}(X \otimes I)|a, b \oplus a\rangle = \mathrm{CNOT}|a \oplus 1, b \oplus a\rangle = |a \oplus 1, b \oplus a \oplus a \oplus 1\rangle = |a \oplus 1, b \oplus 1\rangle = (X \otimes X)|a, b\rangle$.
2. $\mathrm{CNOT}(I \otimes X)\mathrm{CNOT}|a, b\rangle = \mathrm{CNOT}(I \otimes X)|a, b \oplus a\rangle = \mathrm{CNOT}|a, b \oplus a \oplus 1\rangle = |a, b \oplus 1\rangle = (I \otimes X)|a, b\rangle$.
3. $\mathrm{CNOT}(Z \otimes I)\mathrm{CNOT}|a, b\rangle = \mathrm{CNOT}(Z \otimes I)|a, b \oplus a\rangle = (-1)^a \mathrm{CNOT}|a, b \oplus a\rangle = (-1)^a |a, b\rangle = (Z \otimes I)|a, b\rangle$.
4. $\mathrm{CNOT}(I \otimes Z)\mathrm{CNOT}|a, b\rangle = \mathrm{CNOT}(I \otimes Z)|a, b \oplus a\rangle = (-1)^{b \oplus a} \mathrm{CNOT}|a, b \oplus a\rangle = (-1)^{a+b} |a, b\rangle = (Z \otimes Z)|a, b\rangle$.

Since each equality holds on every basis ket $|a, b\rangle$, the operator identities follow. For the binary update on $P(x,z)$ over wires $(c, t)$, conjugating $X_c^{x_c} Z_c^{z_c} X_t^{x_t} Z_t^{z_t}$ by $\mathrm{CNOT}_{c\to t}$ gives, up to scalar sign,

$$
(X_c X_t)^{x_c} Z_c^{z_c} X_t^{x_t} (Z_c Z_t)^{z_t} \propto X_c^{x_c} Z_c^{z_c \oplus z_t} X_t^{x_t \oplus x_c} Z_t^{z_t},
$$

matching $x_t \leftarrow x_t \oplus x_c$ and $z_c \leftarrow z_c \oplus z_t$ while leaving $x_c$ and $z_t$ unchanged. $\square$

:::

:::

### Gate generation and signs

$H, S, \mathrm{CNOT}$ generate the projective qubit Clifford group $\overline{\mathcal{C}}_n$. One constructive proof reduces the images of $X_j, Z_j$ to the standard symplectic frame, one pair at a time, as in L25, and finishes by correcting the remaining generator signs with a Pauli. Note that an XOR-only implementation updates only the unsigned label action: for example, $\mathrm{CNOT}_{1\to 2}$ sends $X_1 Z_2$ to $(X_1 X_2)(Z_1 Z_2) = (X_1 Z_1) \otimes (X_2 Z_2) = (-iY_1)\otimes(-iY_2) = -Y_1 Y_2$, whose minus sign is invisible to the binary vectors alone.

:::theorem Projective Generation of the Clifford Group by $\{H, S, \mathrm{CNOT}\}$

Every projective Clifford class $[U] \in \overline{\mathcal{C}}_n$ can be written as a finite product of $[H_j]$, $[S_j]$, and $[\mathrm{CNOT}_{j\to k}]$ ($1 \le j, k \le n$, $j \ne k$):

$$
\overline{\mathcal{C}}_n = \bigl\langle [H_j],\, [S_j],\, [\mathrm{CNOT}_{j\to k}] \mid j \ne k \bigr\rangle.
$$

:::proof

Let $G = \langle H_j, S_j, \mathrm{CNOT}_{j\to k} \mid j \ne k \rangle \subseteq \mathcal{C}_n$. Note first that $H_j^\dagger = H_j$, $S_j^\dagger = S_j^3$, $\mathrm{CNOT}_{j\to k}^\dagger = \mathrm{CNOT}_{j\to k}$, and $\mathrm{SWAP}_{j,k} = \mathrm{CNOT}_{j\to k}\mathrm{CNOT}_{k\to j}\mathrm{CNOT}_{j\to k}$ (which swaps $|a,b\rangle \mapsto |a, b\oplus a\rangle \mapsto |b, a\oplus b\rangle \mapsto |b,a\rangle$) all lie in $G$, as do $Z_j = S_j^2$ and $X_j = H_j S_j^2 H_j$.

Take any $U \in \mathcal{C}_n$. By L21, the images $\tilde{X}_j = U X_j U^\dagger$ and $\tilde{Z}_j = U Z_j U^\dagger$ are signed Hermitian Pauli strings satisfying $[\tilde{X}_j, \tilde{X}_k] = [\tilde{Z}_j, \tilde{Z}_k] = 0$ and $\tilde{X}_j \tilde{Z}_k = (-1)^{\delta_{jk}} \tilde{Z}_k \tilde{X}_j$. We construct $C \in G$ by induction on $n$ (eliminating wire $1$, then recursing on wires $2, \dots, n$) such that $C \tilde{X}_j C^\dagger = \pm X_j$ and $C \tilde{Z}_j C^\dagger = \pm Z_j$ for all $j = 1, \dots, n$:

**Step 1 (Reduce $\tilde{Z}_1$ to $\pm Z_1$).** Because $\tilde{Z}_1$ anticommutes with $\tilde{X}_1$, $\tilde{Z}_1 \ne \pm I^{\otimes n}$, so its support $A = \{q : (\tilde{Z}_1)_q \ne I\}$ is nonempty. For each $q \in A$, apply $I$ (if wire $q$ is $Z$), $H_q$ (if $X$), or $H_q S_q^3$ (if $Y$, since $S^\dagger Y S = X$ and $HXH = Z$) so every wire $q \in A$ carries $Z_q$. Using $\mathrm{SWAP}_{1, q_0} \in G$ for some $q_0 \in A$, move $Z$ onto wire $1$. For each remaining $k \in A \setminus \{q_0\}$ (now at $k' \ne 1$), apply $\mathrm{CNOT}_{k' \to 1}$: since $\mathrm{CNOT}_{k'\to 1}(Z_{k'} Z_1)\mathrm{CNOT}_{k'\to 1} = Z_1$, this clears every wire $k' \ne 1$ and reduces $\tilde{Z}_1$ to $\pm Z_1$.

**Step 2 (Reduce $\tilde{X}_1$ to $\pm X_1$ while preserving $\pm Z_1$).** Let $X'_1$ be the current conjugate image of $\tilde{X}_1$. Since $X'_1$ anticommutes with $\pm Z_1$, wire $1$ of $X'_1$ must be $X$ or $Y$. If it is $Y$, apply $S_1^3$ (which sends $Y_1 \mapsto X_1$ and fixes $Z_1$). For every other wire $k > 1$ in the support of $X'_1$, apply $I$ (if $X$), $H_k$ (if $Z \mapsto X$), or $S_k$ (if $Y \mapsto -X$) on wire $k$, which leaves wire $1$ (and hence $\pm Z_1$) untouched. Then for each such $k > 1$, apply $\mathrm{CNOT}_{1\to k}$: since $\mathrm{CNOT}_{1\to k}(X_1 X_k)\mathrm{CNOT}_{1\to k} = X_1$ and $\mathrm{CNOT}_{1\to k}(Z_1)\mathrm{CNOT}_{1\to k} = Z_1$, all wires $k > 1$ are cleared from $X'_1$ while $\pm Z_1$ remains fixed.

**Step 3 (Decouple wire $1$ and recurse).** After Steps 1–2, the current conjugates of $\tilde{X}_j, \tilde{Z}_j$ for all $j \ge 2$ commute with both $\pm X_1$ and $\pm Z_1$. Their local factor on wire $1$ therefore commutes with both $X$ and $Z$, forcing it to be $I$ on wire $1$. Applying the induction hypothesis on the remaining $n - 1$ wires $\{2, \dots, n\}$ (never modifying wire $1$) produces $C \in G$ with $C \tilde{X}_j C^\dagger = \epsilon_j X_j$ and $C \tilde{Z}_j C^\dagger = \eta_j Z_j$ ($\epsilon_j, \eta_j \in \{+1, -1\}$) for every $j = 1, \dots, n$.

**Step 4 (Sign correction and projective uniqueness).** Define $Q = \prod_{j=1}^n X_j^{a_j} Z_j^{b_j} \in G \cap \mathcal{P}_n$ by choosing $b_j = 1$ iff $\epsilon_j = -1$ and $a_j = 1$ iff $\eta_j = -1$. Then $Q(\epsilon_j X_j)Q^\dagger = (-1)^{b_j}\epsilon_j X_j = X_j$ and $Q(\eta_j Z_j)Q^\dagger = (-1)^{a_j}\eta_j Z_j = Z_j$ for all $j$. Setting $W = Q C U$, we have $W X_j W^\dagger = X_j$ and $W Z_j W^\dagger = Z_j$ for every $j$, hence $W P W^\dagger = P$ for all $P \in \mathcal{P}_n$. As proved in L14, any unitary commuting with all $Z_j$ is diagonal in the computational basis and commuting with all $X_j$ forces all diagonal entries equal, so $W = e^{i\alpha} I^{\otimes n}$. Therefore $U = e^{i\alpha} C^\dagger Q^\dagger$, meaning $[U] = [C^{-1} Q^{-1}] \in G / (G \cap \mathrm{U}(1))$, which proves $\overline{\mathcal{C}}_n = \langle [H_j], [S_j], [\mathrm{CNOT}_{j\to k}] \rangle$. $\square$

:::

:::`
  },

  'L23-symplectic-clifford-isomorphism': {
    theory: String.raw`### Forget overall phases and conjugation signs separately

Let $\overline{\mathcal{C}}_n = \mathcal{C}_n / \mathrm{U}(1)$ denote the Clifford group modulo global scalar phase, and $\overline{\mathcal{P}}_n = \mathcal{P}_n / Z(\mathcal{P}_n)$ the Pauli group modulo its central phases $\{\pm 1, \pm i\}$. Each Clifford unitary sends a Pauli string to another Pauli string under conjugation. Forgetting both overall phases and conjugation signs produces a binary linear map on labels $(x \mid z) \in \mathbb{F}_2^{2n}$ that preserves the symplectic pairing.

:::definition Label Matrix of a Clifford Operator

Let $(e_1, \dots, e_n, f_1, \dots, f_n)$ be the standard symplectic basis of $\mathbb{F}_2^{2n}$, where $e_j$ is the binary label of $X_j$ and $f_j$ is the binary label of $Z_j$. For any $U \in \mathcal{C}_n$, its **binary symplectic matrix** $M_U \in \mathbb{F}_2^{2n \times 2n}$ is the matrix whose $2n$ columns are the binary labels of $U X_1 U^\dagger, \dots, U X_n U^\dagger, U Z_1 U^\dagger, \dots, U Z_n U^\dagger$.

:::

Because Pauli multiplication adds labels modulo $2$ and Clifford composition composes conjugation maps, passing from $[U] \in \overline{\mathcal{C}}_n$ to $M_U$ yields a group homomorphism into $\mathrm{Sp}(2n, \mathbb{F}_2)$.

:::theorem Homomorphism $\Psi : \overline{\mathcal{C}}_n \to \mathrm{Sp}(2n, \mathbb{F}_2)$

The assignment $\Psi([U]) = M_U$ is a well-defined group homomorphism from $\overline{\mathcal{C}}_n$ into $\mathrm{Sp}(2n, \mathbb{F}_2)$, satisfying $[U P(v) U^\dagger] = M_U v$ for every $v \in \mathbb{F}_2^{2n}$.

:::proof

As proved in L21, for each $U \in \mathcal{C}_n$ the unsigned label map $\phi_U : \mathbb{F}_2^{2n} \to \mathbb{F}_2^{2n}$ defined by $U P(v) U^\dagger = \pm P(\phi_U(v))$ is $\mathbb{F}_2$-linear, depends only on the projective coset $[U] = \mathrm{U}(1)U$, satisfies $\phi_{UV} = \phi_U \circ \phi_V$, and preserves the symplectic form $\langle \phi_U(u), \phi_U(v) \rangle_s = \langle u, v \rangle_s$. Because $M_U$ is the matrix of $\phi_U$ in the basis $(e_1,\dots,e_n, f_1,\dots,f_n)$, we have $\phi_U(v) = M_U v$ for all $v \in \mathbb{F}_2^{2n}$, $M_{UV} = M_U M_V$, and $(M_U u)^T J (M_U v) = u^T J v$ for all $u, v \in \mathbb{F}_2^{2n}$ (with $J = \begin{pmatrix} 0 & I_n \\ I_n & 0 \end{pmatrix}$ over $\mathbb{F}_2$). Taking $u, v$ over all pairs of standard basis vectors gives $M_U^T J M_U = J$, so $M_U \in \mathrm{Sp}(2n, \mathbb{F}_2)$. $\square$

:::

:::

### Identify the kernel

To relate $\overline{\mathcal{C}}_n$ and $\mathrm{Sp}(2n, \mathbb{F}_2)$ precisely, we must characterize both which projective Cliffords map to the identity matrix $I_{2n}$ (the kernel) and whether every binary symplectic matrix arises from some Clifford operator (surjectivity).

:::definition Generator Sign Vector

For $U \in \mathcal{C}_n$, the **generator sign vector** $(s^X \mid s^Z) \in \mathbb{F}_2^{2n}$ records the signs of the $2n$ conjugated single-qubit generators:

$$
U X_j U^\dagger = (-1)^{s^X_j} P(M_U e_j), \qquad U Z_j U^\dagger = (-1)^{s^Z_j} P(M_U f_j) \qquad (1 \le j \le n).
$$

:::

A Pauli conjugation changes only signs without altering binary labels, so every projective Pauli lies in $\ker \Psi$. Conversely, if a Clifford operator lies in $\ker \Psi$, multiplying it by a suitable Pauli cancels all $2n$ generator signs, forcing the composite unitary to commute with every $X_j$ and $Z_j$ and hence to be a scalar multiple of the identity.

:::theorem Kernel Characterization and Quotient Isomorphism $\overline{\mathcal{C}}_n / \overline{\mathcal{P}}_n \cong \mathrm{Sp}(2n, \mathbb{F}_2)$

1. The kernel of $\Psi : \overline{\mathcal{C}}_n \to \mathrm{Sp}(2n, \mathbb{F}_2)$ is precisely the projective Pauli subgroup $\overline{\mathcal{P}}_n$ (identifying $\mathcal{P}_n \mathrm{U}(1)/\mathrm{U}(1) \cong \mathcal{P}_n / Z(\mathcal{P}_n)$).
2. $\Psi$ is surjective onto $\mathrm{Sp}(2n, \mathbb{F}_2)$.
3. Consequently, $\Psi$ induces a group isomorphism

$$
\overline{\mathcal{C}}_n / \overline{\mathcal{P}}_n \cong \mathrm{Sp}(2n, \mathbb{F}_2).
$$

:::proof

**Part 1 (Kernel equals $\overline{\mathcal{P}}_n$).** Since $\mathcal{P}_n \cap \mathrm{U}(1) I^{\otimes n} = Z(\mathcal{P}_n)$, the image of $\mathcal{P}_n$ inside $\overline{\mathcal{C}}_n = \mathcal{C}_n/\mathrm{U}(1)$ is isomorphic to $\mathcal{P}_n / Z(\mathcal{P}_n) = \overline{\mathcal{P}}_n$. By L21 (and L18), every $Q = i^\tau P(v) \in \mathcal{P}_n$ satisfies $Q P(u) Q^\dagger = (-1)^{\langle v, u \rangle_s} P(u)$, so $\Psi([Q]) = I_{2n}$ and $\overline{\mathcal{P}}_n \subseteq \ker \Psi$.

Conversely, suppose $[U] \in \ker \Psi$, so $M_U = I_{2n}$. Then $U X_j U^\dagger = (-1)^{s^X_j} X_j$ and $U Z_j U^\dagger = (-1)^{s^Z_j} Z_j$ for all $j = 1,\dots,n$. Define the Pauli string $Q = \prod_{j=1}^n X_j^{s^Z_j} Z_j^{s^X_j} \in \mathcal{P}_n$. Because $Z_j X_j Z_j = -X_j$ and $X_j Z_j X_j = -Z_j$ while operators on different wires commute, $Q$ conjugates $X_j$ by $(-1)^{s^X_j}$ and $Z_j$ by $(-1)^{s^Z_j}$. Hence $W = Q U \in \mathcal{C}_n$ satisfies

$$
W X_j W^\dagger = X_j, \qquad W Z_j W^\dagger = Z_j \qquad \forall\, j \in \{1,\dots,n\}.
$$

Writing $W|b\rangle = \sum_{b' \in \{0,1\}^n} w_{b',b}|b'\rangle$ in the computational basis, $W Z_j = Z_j W$ implies $(-1)^{b_j} w_{b',b} = (-1)^{b'_j} w_{b',b}$ for all $j$, so $w_{b',b} = 0$ whenever $b' \ne b$ ($W$ is diagonal). Next, $W X_j = X_j W$ implies $w_{b \oplus e_j, b \oplus e_j} = w_{b,b}$ for all $b$ and $j$, so every diagonal entry equals $w_{0\dots 0, 0\dots 0} = c \in \mathrm{U}(1)$. Thus $Q U = c I^{\otimes n}$, giving $U = c Q^\dagger$, so $[U] = [Q^\dagger] \in \overline{\mathcal{P}}_n$.

**Part 2 (Surjectivity onto $\mathrm{Sp}(2n, \mathbb{F}_2)$).** First note that the elementary Clifford gates $H_q, S_q, \mathrm{CNOT}_{q\to r}$ ($q \ne r$) belong to $\mathcal{C}_n$ and act on labels $(x \mid z)$ via: $H_q$ swaps $x_q \leftrightarrow z_q$; $S_q$ maps $(x_q, z_q) \mapsto (x_q, z_q \oplus x_q)$; $\mathrm{CNOT}_{q\to r}$ maps $x_r \leftarrow x_r \oplus x_q$ and $z_q \leftarrow z_q \oplus z_r$ (and $\mathrm{SWAP}_{q,r} = \mathrm{CNOT}_{q\to r}\mathrm{CNOT}_{r\to q}\mathrm{CNOT}_{q\to r}$ swaps $x_q \leftrightarrow x_r$ and $z_q \leftrightarrow z_r$).

Given any $M \in \mathrm{Sp}(2n, \mathbb{F}_2)$, let its $2n$ columns be $(u_1, \dots, u_n, w_1, \dots, w_n)$, where $u_j = M e_j$ and $w_j = M f_j$. Since $M^T J M = J$, these columns form a symplectic frame: $\langle u_j, u_k\rangle_s = \langle w_j, w_k\rangle_s = 0$ and $\langle u_j, w_k\rangle_s = \delta_{jk}$. We prove by induction on $n \ge 1$ that there exists a Clifford $C$ with $\Psi([C]) M = I_{2n}$:

- Since $\langle u_1, w_1\rangle_s = 1$, $w_1 \ne 0$. On every wire $q$ where $(x_q(w_1), z_q(w_1)) \ne (0,0)$, apply $H_q$ if $(1,0)$ or $H_q S_q^\dagger$ if $(1,1)$ so that every nonzero wire of $w_1$ becomes $(0,1)$. Swap one nonzero wire to wire $1$, and for every other wire $k > 1$ with $z_k(w_1) = 1$, apply $\mathrm{CNOT}_{k\to 1}$ (which updates $z_k \leftarrow z_k \oplus z_1 = 1 \oplus 1 = 0$ and leaves $x = 0$ unchanged). Now $w_1 = f_1$.
- Because $\langle u_1, f_1\rangle_s = 1$, wire $1$ of $u_1$ satisfies $x_1(u_1) = 1$. If $z_1(u_1) = 1$, apply $S_1$ (which sends $(1,1)\mapsto(1,0)$ and fixes $f_1 = (0,1)$). On each other wire $k > 1$ with $(x_k(u_1), z_k(u_1)) \ne (0,0)$, apply $H_k$ (if $(0,1)$) or $S_k$ (if $(1,1)$) so wire $k$ becomes $(1,0)$ without touching wire $1$, then apply $\mathrm{CNOT}_{1\to k}$ (which adds $x_1 = 1$ into $x_k = 1$ to clear wire $k$, while leaving $f_1$ fixed since $z_k(f_1) = 0$). Now $u_1 = e_1$ and $w_1 = f_1$.
- For all $j \ge 2$, $\langle e_1, u_j\rangle_s = \langle f_1, u_j\rangle_s = 0$ and $\langle e_1, w_j\rangle_s = \langle f_1, w_j\rangle_s = 0$ force $x_1 = z_1 = 0$ on $u_j, w_j$ ($j \ge 2$). Their restrictions to wires $\{2,\dots,n\}$ form a symplectic frame in $\mathrm{Sp}(2(n-1), \mathbb{F}_2)$, which by induction reduces to $e_2,\dots,e_n,f_2,\dots,f_n$ via gates supported on $\{2,\dots,n\}$.

Combining these gates gives $C \in \mathcal{C}_n$ with $\Psi([C]) M = I_{2n}$, so $M = \Psi([C^{-1}])$, proving $\Psi$ is surjective.

**Part 3 (Quotient isomorphism).** Define $\overline{\Psi} : \overline{\mathcal{C}}_n / \overline{\mathcal{P}}_n \to \mathrm{Sp}(2n, \mathbb{F}_2)$ by $\overline{\Psi}([U]\overline{\mathcal{P}}_n) = \Psi([U])$. If $[U]\overline{\mathcal{P}}_n = [V]\overline{\mathcal{P}}_n$, then $[U^{-1}V] \in \overline{\mathcal{P}}_n = \ker \Psi$, so $\Psi([U]) = \Psi([V])$ (well-definedness). Conversely, $\Psi([U]) = \Psi([V])$ implies $[U^{-1}V] \in \ker \Psi = \overline{\mathcal{P}}_n$, so $[U]\overline{\mathcal{P}}_n = [V]\overline{\mathcal{P}}_n$ (injectivity). Homomorphism and surjectivity are inherited directly from $\Psi$. $\square$

:::

:::

:::theorem Lemma: Symplectic Matrix–Frame Bijection Over $\mathbb{F}_2$

A binary matrix $F \in \mathbb{F}_2^{2n \times 2n}$ belongs to $\mathrm{Sp}(2n, \mathbb{F}_2)$ (that is, $F^T J F = J$) if and only if its $2n$ columns $u_j = F e_j$ and $w_j = F f_j$ ($1 \le j \le n$) form an ordered symplectic basis (symplectic frame) of $\mathbb{F}_2^{2n}$, satisfying

$$
\langle u_j, u_k \rangle_s = 0, \qquad \langle w_j, w_k \rangle_s = 0, \qquad \langle u_j, w_k \rangle_s = \delta_{jk} \qquad \forall\, j, k \in \{1, \dots, n\}.
$$

:::proof

Order the standard symplectic basis vectors as $(c_1, \dots, c_{2n}) = (e_1, \dots, e_n, f_1, \dots, f_n)$, so column $a$ of $F$ is $F c_a$ and the $(a, b)$-entry of $J$ is $J_{ab} = c_a^T J c_b = \langle c_a, c_b \rangle_s$ (L18). Multiplying matrices gives

$$
(F^T J F)_{ab} = (F c_a)^T J (F c_b) = \langle F c_a, F c_b \rangle_s \qquad \forall\, a, b \in \{1, \dots, 2n\}.
$$

Consequently, $F^T J F = J$ holds entrywise if and only if $\langle F c_a, F c_b \rangle_s = \langle c_a, c_b \rangle_s$ for all pairs $a, b$, which expands across the $e$- and $f$-blocks to $\langle u_j, u_k \rangle_s = 0$, $\langle w_j, w_k \rangle_s = 0$, and $\langle u_j, w_k \rangle_s = \delta_{jk}$. By L07, any matrix satisfying $F^T J F = J$ is automatically invertible ($\det F \ne 0$, in fact invertible via $F^{-1} = J^{-1} F^T J$), so its $2n$ columns form an ordered symplectic basis of $\mathbb{F}_2^{2n}$. $\square$

:::

:::

To synthesize a Clifford operator realizing a specified symplectic matrix $M$ together with target signs $(s^X \mid s^Z)$, first lift $M$ to any $C \in \mathcal{C}_n$ with $\Psi([C]) = M$ (by reversing the pair-by-pair frame reduction above, detailed in L25), and then multiply at the input by a Pauli correction $Q \in \mathcal{P}_n$ whose bits match the discrepancy between the signs of $C$ and $(s^X \mid s^Z)$.`
  },

  'L24-symplectic-transvections': {
    theory: String.raw`Fix a vector $v$ in a finite-dimensional symplectic space $(V, B)$ over a field $F$ (with $B$ alternating and nondegenerate, represented in coordinates as $B(v, x) = v^T J x$) and a scalar $c \in F$. A transvection perturbs every vector solely along the fixed direction $v$ in proportion to its symplectic pairing with $v$, leaving the entire alternating geometry intact.

:::definition Symplectic Transvection

Let $(V, B)$ be a symplectic vector space over a field $F$. For any $v \in V$ and $c \in F$, the **symplectic transvection** $T_{v, c} : V \to V$ is the linear map

$$
T_{v, c}(x) = x + c B(v, x) v.
$$

In coordinates under the convention $B(v, x) = v^T J x$, its matrix is $T_{v, c} = I + c v v^T J$.

:::

Even in characteristic $2$, where $-1 = +1$ and symmetric forms need not be alternating, the alternating hypothesis $B(v, v) = 0$ ensures that every transvection is invertible, preserves $B$, and has rank-at-most-one displacement from the identity.

:::theorem Algebraic Properties and Symplectic Preservation of Transvections

For any vectors $v \in V$ and scalars $c, d \in F$ in a symplectic space $(V, B)$:

1. $T_{v, c}$ is linear, $T_{v, c} - I$ has rank at most $1$ (with matrix $c v v^T J$), and $T_{v, c}(x) = x$ for every $x \in v^\perp$ (if $v \ne 0$ and $c \ne 0$, the fixed-point subspace $\ker(T_{v,c} - I)$ equals the hyperplane $v^\perp$).
2. Transvections along a common direction add parameters: $T_{v, c} \circ T_{v, d} = T_{v, c+d}$. In particular, $T_{v, c}$ is invertible with $T_{v, c}^{-1} = T_{v, -c}$.
3. Every transvection preserves the symplectic form: $B(T_{v, c} x, T_{v, c} y) = B(x, y)$ for all $x, y \in V$, so $T_{v, c} \in \mathrm{Sp}(V, B)$.

:::proof

**Part 1.** Because $B(v, \cdot)$ is linear in its second argument, $T_{v, c}(a x + b y) = a x + b y + c(a B(v, x) + b B(v, y))v = a T_{v,c}(x) + b T_{v,c}(y)$. In coordinates, $(c v v^T J)x = c v (v^T J x) = c B(v, x) v$, matching $T_{v,c} - I$. Its image lies in $\operatorname{span}(v)$, which has dimension at most $1$, so $\operatorname{rank}(T_{v,c} - I) \le 1$. If $x \in v^\perp$, then $B(v, x) = 0$ and $T_{v, c}(x) = x$. Conversely, if $v \ne 0$, $c \ne 0$, and $T_{v, c}(x) = x$, then $c B(v, x) v = 0$ in a vector space over a field $F$ forces $B(v, x) = 0$, so $x \in v^\perp$.

**Part 2.** Using linearity of $B(v, \cdot)$ and the alternating condition $B(v, v) = 0$,

$$
\begin{aligned}
T_{v, c}\bigl(T_{v, d}(x)\bigr) &= T_{v, d}(x) + c B\bigl(v,\, x + d B(v, x) v\bigr) v \\
&= x + d B(v, x) v + c \bigl(B(v, x) + d B(v, x) B(v, v)\bigr) v \\
&= x + (c + d) B(v, x) v = T_{v, c+d}(x).
\end{aligned}
$$

Setting $d = -c$ yields $T_{v, c} \circ T_{v, -c} = T_{v, 0} = I$, and likewise $T_{v, -c} \circ T_{v, c} = I$, so $T_{v, c}^{-1} = T_{v, -c}$.

**Part 3.** Expanding $B(T_{v, c} x, T_{v, c} y)$ by bilinearity gives

$$
B\bigl(x + c B(v, x) v,\, y + c B(v, y) v\bigr) = B(x, y) + c B(v, y) B(x, v) + c B(v, x) B(v, y) + c^2 B(v, x) B(v, y) B(v, v).
$$

Because $B$ is alternating, $B(v, v) = 0$ eliminates the quadratic term, and $B(x, v) = -B(v, x)$ cancels the two linear cross terms:

$$
c B(v, y)(-B(v, x)) + c B(v, x) B(v, y) = 0.
$$

Thus $B(T_{v, c} x, T_{v, c} y) = B(x, y)$ for all $x, y \in V$. Since $T_{v, c}$ is invertible by Part 2, $T_{v, c} \in \mathrm{Sp}(V, B)$. $\square$

:::

:::

Products of elementary symplectic transformations support elimination algorithms. To implement a decomposition, track which pairings and already-fixed basis vectors each step must preserve; a generic row operation need not be symplectic, whereas transvections suffice to generate the entire symplectic group over every field.

:::theorem Generation of $\mathrm{Sp}(2n, F)$ by Symplectic Transvections

Every symplectic transformation $M \in \mathrm{Sp}(2n, F)$ on a $2n$-dimensional symplectic space $(V, B)$ over any field $F$ (including $\operatorname{char}(F) = 2$) can be factored as a product of at most $4n$ symplectic transvections.

:::proof

Let $(e_1, f_1, \dots, e_n, f_n)$ be a symplectic basis of $(V, B)$ (from L06), satisfying $B(e_j, f_k) = \delta_{jk}$ and $B(e_j, e_k) = B(f_j, f_k) = 0$. We first show that any two nonzero vectors $u, w \in V \setminus \{0\}$ can be mapped $u \mapsto w$ by at most $2$ transvections:

- If $u = w$, $0$ transvections suffice ($I$).
- If $B(u, w) \ne 0$, set $v = u - w$ and $c = -B(u, w)^{-1}$. Then $B(v, u) = B(u - w, u) = -B(w, u) = B(u, w)$, so $T_{v, c}(u) = u - B(u, w)^{-1} B(u, w)(u - w) = w$.
- If $B(u, w) = 0$ and $u \ne w$, nondegeneracy implies $u^\perp \ne V$ and $w^\perp \ne V$. If $u^\perp = w^\perp$, pick any $z \in V \setminus u^\perp$; otherwise pick $a \in u^\perp \setminus w^\perp$ and $b \in w^\perp \setminus u^\perp$ and set $z = a + b$, which gives $B(u, z) = B(u, b) \ne 0$ and $B(z, w) = B(a, w) \ne 0$. Applying the previous case twice routes $u \mapsto z \mapsto w$ in $2$ transvections.

We now prove by induction on $n \ge 1$ that every $M \in \mathrm{Sp}(2n, F)$ is reduced to $I$ by left-multiplying by at most $4n$ transvections. Given $M \in \mathrm{Sp}(2n, F)$:

1. **Fix $e_1$:** Because $M$ is invertible, $M e_1 \ne 0$, so a product $R_1$ of at most $2$ transvections maps $M e_1 \mapsto e_1$. Set $M_1 = R_1 M \in \mathrm{Sp}(2n, F)$, so $M_1 e_1 = e_1$.
2. **Fix $f_1$ without moving $e_1$:** Let $w = M_1 f_1$. Preservation of $B$ gives $B(e_1, w) = B(M_1 e_1, M_1 f_1) = B(e_1, f_1) = 1$. Notice that for any vector $z$ with $B(e_1, z) = 1$, we have $w - z \in e_1^\perp$, so every transvection along $w - z$ fixes $e_1$.
   - If $w = f_1$, $0$ transvections are needed.
   - If $B(w, f_1) \ne 0$, set $v = w - f_1$ and $c = -B(w, f_1)^{-1}$; then $v \in e_1^\perp$, so $T_{v, c}$ fixes $e_1$ and maps $w \mapsto f_1$.
   - If $B(w, f_1) = 0$ and $w \ne f_1$, take $z = e_1 + f_1$ (which satisfies $B(e_1, z) = 1$). Then $B(w, z) = B(w, e_1) + B(w, f_1) = -1 \ne 0$, so $T_{w - z, 1}$ fixes $e_1$ and maps $w \mapsto z$ (as $B(w - z, w) = -B(z, w) = B(w, z) = -1$). Next, $e_1 \in e_1^\perp$ (since $B(e_1, e_1) = 0$) and $B(e_1, z) = 1$, so $T_{e_1, -1}$ fixes $e_1$ and maps $z = e_1 + f_1 \mapsto (e_1 + f_1) - B(e_1, e_1 + f_1)e_1 = f_1$. Thus $R_2$ of at most $2$ transvections fixes $e_1$ and sends $w \mapsto f_1$.
3. **Recurse on the orthogonal complement:** Set $M_2 = R_2 M_1 \in \mathrm{Sp}(2n, F)$. Then $M_2$ fixes both $e_1$ and $f_1$, hence preserves $H_1 = \operatorname{span}(e_1, f_1)$ and therefore preserves $H_1^\perp = \operatorname{span}(e_2, f_2, \dots, e_n, f_n)$ (since $x \in H_1^\perp$ gives $B(M_2 x, e_1) = B(M_2 x, M_2 e_1) = B(x, e_1) = 0$ and similarly for $f_1$). If $n = 1$, $H_1^\perp = \{0\}$ and $M_2 = I$. If $n > 1$, the restriction $M_2|_{H_1^\perp} \in \mathrm{Sp}(2(n-1), F)$ is reduced to $I$ by induction using at most $4(n-1)$ transvections $T_{v, c}$ with $v \in H_1^\perp$, each of which extends to $V$ by fixing $H_1 \subseteq v^\perp$.

Thus $T_k \cdots T_1 M = I$ with $k \le 4n$, giving $M = T_1^{-1} \cdots T_k^{-1}$. Since $T_{v, c}^{-1} = T_{v, -c}$ is also a transvection, $M$ is a product of at most $4n$ symplectic transvections. $\square$

:::

:::

### A short factorization

Over $\mathbb{F}_2$, the scalar parameter $c$ can only be $0$ or $1$, so every nontrivial transvection takes the form $t_v(w) = w + \langle v, w \rangle_s v$.

:::definition Binary Axis Transvections

On $\mathbb{F}_2^2$ with symplectic pairing $\langle (x, z), (a, b) \rangle_s = xb + za \pmod 2$, define the **binary transvection** along $v \in \mathbb{F}_2^2$ by $t_v(w) = w + \langle v, w \rangle_s v$. Taking $Z = (0, 1)^T$ and $X = (1, 0)^T$ defines the two axis shears $t_Z$ and $t_X$.

:::

Multiplying these two binary shear matrices factors the unsigned Hadamard label swap into three transvections, with the rightmost factor acting first.

:::theorem Hadamard Label Factorization $H_{\mathrm{label}} = t_X t_Z t_X$

On symplectic coordinate vectors $(x, z)^T \in \mathbb{F}_2^2$, the matrices of the coordinate axis transvections $t_Z = t_{f_1}$ and $t_X = t_{e_1}$ are

$$
t_Z = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}, \qquad t_X = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix},
$$

and their matrix product over $\mathbb{F}_2$ yields the Hadamard label matrix $H_{\mathrm{label}} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ via

$$
t_X t_Z t_X = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = H_{\mathrm{label}}.
$$

:::proof

Evaluating $t_Z(w) = w + \langle (0,1), w \rangle_s (0,1)^T$ on the basis vectors $e_1 = (1, 0)^T$ and $f_1 = (0, 1)^T$ gives

$$
t_Z\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 1 \\ 0 \end{pmatrix} + 1\cdot\begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{pmatrix} 1 \\ 1 \end{pmatrix}, \qquad t_Z\begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{pmatrix} 0 \\ 1 \end{pmatrix} + 0\cdot\begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{pmatrix} 0 \\ 1 \end{pmatrix},
$$

giving the matrix $t_Z = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$, which agrees with the unsigned action $(x, z) \mapsto (x, z \oplus x)$ of $S$. Similarly, evaluating $t_X(w) = w + \langle (1,0), w \rangle_s (1,0)^T$ gives $t_X(1, 0)^T = (1, 0)^T$ and $t_X(0, 1)^T = (1, 1)^T$, yielding $t_X = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ (matching $H_{\mathrm{label}} t_Z H_{\mathrm{label}}$). Multiplying the matrices modulo $2$ from right to left gives

$$
t_X t_Z = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}, \qquad t_X t_Z t_X = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = H_{\mathrm{label}}. \quad \square
$$

:::

:::

This factorization acts in $\mathrm{Sp}(2, \mathbb{F}_2)$ modulo sign; verifying any lifted signed linear representation requires checking the sign action on basis matrices separately.`
  }
};
