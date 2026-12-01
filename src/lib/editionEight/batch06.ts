export const EDITION_EIGHT_BATCH_06: Record<string, { theory: string }> = {
  'L61-quantum-channels-kraus': {
    theory: String.raw`### From a larger unitary to an open system

Let a finite-dimensional system $S$ ($\mathcal{H}_S = \mathbb{C}^{d_A}$) start in a state $\rho$ and an independent environment $E$ ($\mathcal{H}_E = \mathbb{C}^{d_E}$) start in $|0\rangle\langle 0|$, where $\{|k\rangle\}_{k=0}^{d_E-1}$ is an orthonormal basis of $\mathcal{H}_E$. Applying a joint unitary $U$ on $\mathcal{H}_S \otimes \mathcal{H}_E$ and discarding $E$ produces the reduced map $\mathcal{E}(\rho) = \operatorname{Tr}_E[U(\rho \otimes |0\rangle\langle 0|)U^\dagger]$. The system and environment need not remain independent after the interaction; an initially correlated system–environment state requires more care and need not define a single channel on every possible system input.

:::definition Quantum Channel (CPTP Map)

Let $\mathcal{M}_d(\mathbb{C})$ denote the space of $d \times d$ complex matrices. A linear map $\mathcal{E}: \mathcal{M}_{d_A}(\mathbb{C}) \to \mathcal{M}_{d_B}(\mathbb{C})$ is:

1. **Positive** if $\mathcal{E}(X) \succeq 0$ whenever $X \in \mathcal{M}_{d_A}(\mathbb{C})$ is positive semidefinite ($X \succeq 0$).
2. **Completely positive (CP)** if for every auxiliary dimension $d_R \ge 1$, the extended map $\mathcal{I}_{d_R} \otimes \mathcal{E}: \mathcal{M}_{d_R}(\mathbb{C}) \otimes \mathcal{M}_{d_A}(\mathbb{C}) \to \mathcal{M}_{d_R}(\mathbb{C}) \otimes \mathcal{M}_{d_B}(\mathbb{C})$ is positive, where $\mathcal{I}_{d_R}$ is the identity map on $\mathcal{M}_{d_R}(\mathbb{C})$.
3. **Trace preserving (TP)** if $\operatorname{Tr}(\mathcal{E}(X)) = \operatorname{Tr}(X)$ for all $X \in \mathcal{M}_{d_A}(\mathbb{C})$.

A linear map that is both completely positive and trace preserving is a **quantum channel** (a CPTP map).

:::

:::theorem Stinespring Reduction to Kraus Form

Let $U$ be a unitary operator on $\mathcal{H}_S \otimes \mathcal{H}_E$ with orthonormal environment basis $\{|k\rangle\}_{k=0}^{d_E-1}$, and define linear operators $K_k: \mathcal{H}_S \to \mathcal{H}_S$ by $K_k = (I_S \otimes \langle k|) U (I_S \otimes |0\rangle)$. Then for every $X \in \mathcal{M}_{d_A}(\mathbb{C})$,

$$
\mathcal{E}(X) = \operatorname{Tr}_E\!\left[U(X \otimes |0\rangle\langle 0|)U^\dagger\right] = \sum_{k=0}^{d_E-1} K_k X K_k^\dagger,
$$

and the operators satisfy the completeness identity $\sum_{k=0}^{d_E-1} K_k^\dagger K_k = I_S$.

:::proof

In the orthonormal basis $\{|k\rangle\}_{k=0}^{d_E-1}$ of $\mathcal{H}_E$, the partial trace of any operator $M$ on $\mathcal{H}_S \otimes \mathcal{H}_E$ satisfies $\operatorname{Tr}_E(M) = \sum_{k=0}^{d_E-1} (I_S \otimes \langle k|) M (I_S \otimes |k\rangle)$ (by linearity from $\operatorname{Tr}_E(|ij\rangle\langle k\ell|) = \delta_{j\ell}|i\rangle\langle k|$). Substituting $M = U(X \otimes |0\rangle\langle 0|)U^\dagger$ and factoring $X \otimes |0\rangle\langle 0| = (I_S \otimes |0\rangle) X (I_S \otimes \langle 0|)$ gives

$$
\mathcal{E}(X) = \sum_{k=0}^{d_E-1} (I_S \otimes \langle k|) U (I_S \otimes |0\rangle) X (I_S \otimes \langle 0|) U^\dagger (I_S \otimes |k\rangle) = \sum_{k=0}^{d_E-1} K_k X K_k^\dagger,
$$

because $K_k^\dagger = ((I_S \otimes \langle k|) U (I_S \otimes |0\rangle))^\dagger = (I_S \otimes \langle 0|) U^\dagger (I_S \otimes |k\rangle)$. Using the resolution of the identity $\sum_{k=0}^{d_E-1} |k\rangle\langle k| = I_E$ and unitarity $U^\dagger U = I_S \otimes I_E$, we obtain

$$
\sum_{k=0}^{d_E-1} K_k^\dagger K_k = (I_S \otimes \langle 0|) U^\dagger \left(\sum_{k=0}^{d_E-1} I_S \otimes |k\rangle\langle k|\right) U (I_S \otimes |0\rangle) = (I_S \otimes \langle 0|)(I_S \otimes I_E)(I_S \otimes |0\rangle) = I_S.
$$

Thus every unitary dilation with a fixed pure environment state induces a trace-preserving operator sum. $\square$

:::

:::

### The completeness check

Complete positivity is strictly stronger than positivity on isolated inputs: a map such as matrix transposition preserves positive semidefiniteness on a single system yet maps the maximally entangled state on $R \otimes S$ to an operator with negative eigenvalues. The operator-sum condition gives an algebraic criterion that settles both complete positivity and trace preservation at once.

:::definition Kraus Representation and Choi Matrix

A linear map $\Phi: \mathcal{M}_{d_A}(\mathbb{C}) \to \mathcal{M}_{d_B}(\mathbb{C})$ has a **Kraus (operator-sum) representation** if there exists a finite family of operators $\{K_k\}_{k=1}^m$ in $\mathbb{C}^{d_B \times d_A}$ such that

$$
\Phi(X) = \sum_{k=1}^m K_k X K_k^\dagger \qquad \text{for all } X \in \mathcal{M}_{d_A}(\mathbb{C}).
$$

The operators satisfy **Kraus completeness** when $\sum_{k=1}^m K_k^\dagger K_k = I_{d_A}$. Using the computational basis $\{|a\rangle\}_{a=0}^{d_A-1}$ of $\mathbb{C}^{d_A}$ and the unnormalized maximally entangled vector $|\Omega\rangle = \sum_{a=0}^{d_A-1} |a\rangle \otimes |a\rangle \in \mathbb{C}^{d_A} \otimes \mathbb{C}^{d_A}$, the **Choi matrix** of $\Phi$ is

$$
J(\Phi) = (\mathcal{I}_{d_A} \otimes \Phi)(|\Omega\rangle\langle\Omega|) = \sum_{a,b=0}^{d_A-1} |a\rangle\langle b| \otimes \Phi(|a\rangle\langle b|).
$$

:::

:::theorem Choi–Kraus Characterization of CPTP Maps

In finite dimensions, a linear map $\Phi: \mathcal{M}_{d_A}(\mathbb{C}) \to \mathcal{M}_{d_B}(\mathbb{C})$ is completely positive and trace preserving if and only if it admits a finite Kraus representation $\Phi(X) = \sum_{k=1}^m K_k X K_k^\dagger$ satisfying $\sum_{k=1}^m K_k^\dagger K_k = I_{d_A}$.

:::proof

First suppose $\Phi(X) = \sum_{k=1}^m K_k X K_k^\dagger$ with $\sum_{k=1}^m K_k^\dagger K_k = I_{d_A}$. By linearity and cyclicity of the trace, for every $X \in \mathcal{M}_{d_A}(\mathbb{C})$,

$$
\operatorname{Tr}(\Phi(X)) = \sum_{k=1}^m \operatorname{Tr}(K_k X K_k^\dagger) = \sum_{k=1}^m \operatorname{Tr}(K_k^\dagger K_k X) = \operatorname{Tr}\!\left(\left(\sum_{k=1}^m K_k^\dagger K_k\right) X\right) = \operatorname{Tr}(X),
$$

so $\Phi$ is trace preserving. To check complete positivity, fix any integer $d_R \ge 1$ and any positive semidefinite matrix $M \in \mathcal{M}_{d_R d_A}(\mathbb{C})$. Since $\mathcal{I}_{d_R} \otimes \Phi$ acts linearly via $(\mathcal{I}_{d_R} \otimes \Phi)(A \otimes B) = A \otimes \Phi(B)$, expanding $M$ in a basis shows

$$
(\mathcal{I}_{d_R} \otimes \Phi)(M) = \sum_{k=1}^m (I_{d_R} \otimes K_k) M (I_{d_R} \otimes K_k)^\dagger.
$$

Each summand is Hermitian because $M = M^\dagger$, and for every vector $|\phi\rangle \in \mathbb{C}^{d_R} \otimes \mathbb{C}^{d_B}$, defining $|\psi_k\rangle = (I_{d_R} \otimes K_k^\dagger)|\phi\rangle$ yields

$$
\langle\phi|(\mathcal{I}_{d_R} \otimes \Phi)(M)|\phi\rangle = \sum_{k=1}^m \langle\psi_k| M |\psi_k\rangle \ge 0
$$

because $M \succeq 0$. Hence $(\mathcal{I}_{d_R} \otimes \Phi)(M) \succeq 0$, proving $\Phi$ is completely positive.

Conversely, suppose $\Phi$ is CP and TP. The rank-one operator $|\Omega\rangle\langle\Omega|$ is positive semidefinite because $\langle v|\Omega\rangle\langle\Omega|v\rangle = |\langle\Omega|v\rangle|^2 \ge 0$ for all $|v\rangle$. By complete positivity (with $d_R = d_A$), the Choi matrix $J(\Phi) = (\mathcal{I}_{d_A} \otimes \Phi)(|\Omega\rangle\langle\Omega|)$ is positive semidefinite, hence Hermitian with real nonnegative eigenvalues. By the spectral theorem for finite-dimensional Hermitian matrices, $J(\Phi)$ has an orthonormal eigenbasis $\{|e_k\rangle\}$ with eigenvalues $\lambda_k \ge 0$; retaining only the $m \le d_A d_B$ strictly positive eigenvalues and setting $|u_k\rangle = \sqrt{\lambda_k}|e_k\rangle$ gives

$$
J(\Phi) = \sum_{k=1}^m |u_k\rangle\langle u_k|.
$$

Write each vector $|u_k\rangle \in \mathbb{C}^{d_A} \otimes \mathbb{C}^{d_B}$ uniquely as $|u_k\rangle = \sum_{a=0}^{d_A-1} |a\rangle \otimes |\tilde{u}_{k,a}\rangle$ with $|\tilde{u}_{k,a}\rangle \in \mathbb{C}^{d_B}$, and define $K_k \in \mathbb{C}^{d_B \times d_A}$ by $K_k |a\rangle = |\tilde{u}_{k,a}\rangle$ for $0 \le a < d_A$. Then

$$
\sum_{a,b=0}^{d_A-1} |a\rangle\langle b| \otimes \Phi(|a\rangle\langle b|) = J(\Phi) = \sum_{k=1}^m \sum_{a,b=0}^{d_A-1} |a\rangle\langle b| \otimes K_k |a\rangle\langle b| K_k^\dagger.
$$

Applying $\langle a| \otimes I_{d_B}$ on the left and $|b\rangle \otimes I_{d_B}$ on the right isolates the $(a,b)$ block, showing $\Phi(|a\rangle\langle b|) = \sum_{k=1}^m K_k |a\rangle\langle b| K_k^\dagger$ for every matrix unit $|a\rangle\langle b|$. Since the matrix units span $\mathcal{M}_{d_A}(\mathbb{C})$, linearity implies $\Phi(X) = \sum_{k=1}^m K_k X K_k^\dagger$ for all $X \in \mathcal{M}_{d_A}(\mathbb{C})$.

Finally, set $C = \sum_{k=1}^m K_k^\dagger K_k$. Trace preservation gives $\operatorname{Tr}(C X) = \operatorname{Tr}(\Phi(X)) = \operatorname{Tr}(X)$, so $\operatorname{Tr}((C - I_{d_A}) X) = 0$ for every $X \in \mathcal{M}_{d_A}(\mathbb{C})$. Choosing $X = (C - I_{d_A})^\dagger$ yields $\sum_{i,j} |(C - I_{d_A})_{ij}|^2 = \operatorname{Tr}((C - I_{d_A})(C - I_{d_A})^\dagger) = 0$, so $C = I_{d_A}$. $\square$

:::

:::

### Measurement versus forgetting an outcome

A single CPTP map describes the averaged evolution when all environment or measurement records are discarded, whereas conditioning on an observed outcome splits the map into separate branches.

:::definition Quantum Instrument and Selective Post-Measurement State

Given Kraus operators $\{K_k\}_{k=1}^m$ with $\sum_{k=1}^m K_k^\dagger K_k = I_{d_A}$ and an input density matrix $\rho$, the **probability** of outcome $k$ is $p_k(\rho) = \operatorname{Tr}(K_k \rho K_k^\dagger)$. Whenever $p_k(\rho) > 0$, the **conditional post-measurement state** is

$$
\rho_k = \frac{K_k \rho K_k^\dagger}{p_k(\rho)}.
$$

More generally, if one reported classical label $\omega$ collects a subset $S_\omega \subseteq \{1,\dots,m\}$ of Kraus indices (forming a partition of $\{1,\dots,m\}$), its probability is $p_\omega(\rho) = \operatorname{Tr}\!\left(\sum_{k \in S_\omega} K_k \rho K_k^\dagger\right)$ and, when $p_\omega(\rho) > 0$, its conditional state is $p_\omega(\rho)^{-1} \sum_{k \in S_\omega} K_k \rho K_k^\dagger$.

:::

:::theorem Averaged Channel as a Mixture of Conditional Outcomes

For any density matrix $\rho$ and any coarse-grained partition $\{S_\omega\}$ of a complete Kraus family $\{K_k\}_{k=1}^m$, the outcome probabilities satisfy $p_\omega(\rho) \ge 0$ and $\sum_\omega p_\omega(\rho) = 1$, every conditional state $\rho_\omega$ (for $p_\omega(\rho) > 0$) is a valid density matrix, and forgetting the outcome recovers the linear channel:

$$
\sum_{\omega:\, p_\omega(\rho) > 0} p_\omega(\rho)\,\rho_\omega = \sum_{k=1}^m K_k \rho K_k^\dagger = \Phi(\rho).
$$

Conversely, the single-outcome map $\rho \mapsto \rho_\omega$ is generally nonlinear whenever $p_\omega(\rho)$ varies with $\rho$.

:::proof

Each operator $\tilde{\rho}_\omega = \sum_{k \in S_\omega} K_k \rho K_k^\dagger$ is Hermitian and satisfies $\langle v | \tilde{\rho}_\omega | v \rangle = \sum_{k \in S_\omega} \langle K_k^\dagger v | \rho | K_k^\dagger v \rangle \ge 0$ for all $|v\rangle$ because $\rho \succeq 0$. Hence $p_\omega(\rho) = \operatorname{Tr}(\tilde{\rho}_\omega) \ge 0$ as a sum of nonnegative eigenvalues. Summing over all $\omega$ yields

$$
\sum_\omega p_\omega(\rho) = \operatorname{Tr}\!\left(\sum_{k=1}^m K_k \rho K_k^\dagger\right) = \operatorname{Tr}(\Phi(\rho)) = \operatorname{Tr}(\rho) = 1.
$$

If $p_\omega(\rho) > 0$, then $\rho_\omega = \tilde{\rho}_\omega / p_\omega(\rho)$ is a positive scalar multiple of a positive semidefinite matrix, hence $\rho_\omega \succeq 0$, and $\operatorname{Tr}(\rho_\omega) = \operatorname{Tr}(\tilde{\rho}_\omega)/p_\omega(\rho) = 1$. If $p_\omega(\rho) = 0$, then $\tilde{\rho}_\omega \succeq 0$ with trace zero has all eigenvalues zero, so $\tilde{\rho}_\omega = 0$. Therefore

$$
\sum_{\omega:\, p_\omega(\rho) > 0} p_\omega(\rho)\,\rho_\omega = \sum_\omega \tilde{\rho}_\omega = \sum_{k=1}^m K_k \rho K_k^\dagger = \Phi(\rho).
$$

To see nonlinearity of the conditional map, take $K_0 = |0\rangle\langle 0| + \tfrac{1}{\sqrt{2}}|1\rangle\langle 1|$ and $K_1 = \tfrac{1}{\sqrt{2}}|1\rangle\langle 1|$ (so $K_0^\dagger K_0 + K_1^\dagger K_1 = I_2$). For $\rho_A = |0\rangle\langle 0|$ we have $p_0(\rho_A) = 1$ and $\rho_{A,0} = |0\rangle\langle 0|$, while for $\rho_B = |1\rangle\langle 1|$ we have $p_0(\rho_B) = 1/2$ and $\rho_{B,0} = |1\rangle\langle 1|$. For their equal mixture $\rho = \tfrac{1}{2}\rho_A + \tfrac{1}{2}\rho_B$, we obtain $p_0(\rho) = 3/4$ and conditional state $\tfrac{2}{3}|0\rangle\langle 0| + \tfrac{1}{3}|1\rangle\langle 1| \neq \tfrac{1}{2}\rho_{A,0} + \tfrac{1}{2}\rho_{B,0}$. Thus conditioning is nonlinear while the averaged map $\Phi$ is linear. $\square$

:::

:::

### Simulation checks

A density matrix on $n$ qubits has $4^n$ complex entries, compared with $2^n$ amplitudes for a pure state. Test trace, Hermiticity, and positivity after a channel step. Do not repair a large negative eigenvalue by silently clipping it: first check the Kraus completeness relation and the implementation. Different Kraus lists can represent the same averaged channel, so their labels are not unique physical events without a specified measurement model.`
  },

  'L62-quantum-noise-channels': {
    theory: String.raw`### Fix the parameter convention

Write a single-qubit density matrix as $\rho = \begin{pmatrix} 1-q & c \\ c^* & q \end{pmatrix}$, where $q \in [0,1]$ is the excited-state population and $c \in \mathbb{C}$ is the off-diagonal coherence ($|c|^2 \le q(1-q)$). State the parameterization explicitly whenever comparing noise rates across simulators.

:::definition Phase-Flip, Coherence-Dephasing, and Unital Channels

For a single qubit, define two standard dephasing conventions:

1. **Phase-flip channel** with flip probability $p \in [0, 1]$: $\mathcal{Z}_p(\rho) = (1-p)\rho + p Z\rho Z$, with Kraus operators $K_0 = \sqrt{1-p}\,I$ and $K_1 = \sqrt{p}\,Z$.
2. **Coherence-damping channel** with strength $\lambda \in [0, 1]$: $\mathcal{D}_\lambda(\rho) = (1-\lambda)\rho + \lambda \operatorname{diag}(\rho)$.

A CPTP channel $\mathcal{E}: \mathcal{M}_d(\mathbb{C}) \to \mathcal{M}_d(\mathbb{C})$ is **unital** if it preserves the maximally mixed state, $\mathcal{E}(I_d/d) = I_d/d$ (equivalently $\mathcal{E}(I_d) = I_d$). A density matrix $\sigma$ is a **fixed point** of $\mathcal{E}$ if $\mathcal{E}(\sigma) = \sigma$.

:::

Comparing the two conventions shows that $\mathcal{Z}_p$ multiplies $c$ by $1 - 2p$ while leaving $q$ unchanged, whereas $\mathcal{D}_\lambda$ multiplies $c$ by $1 - \lambda$. Complete dephasing occurs at $p = 1/2$ ($\lambda = 1$); at $p = 1$, $\mathcal{Z}_1(\rho) = Z\rho Z$ is the deterministic unitary $Z$, not stronger irreversible dephasing.

:::theorem Dephasing Parameter Matching and Fixed-Point Line

For every $p \in [0, 1/2]$, $\mathcal{Z}_p = \mathcal{D}_{2p}$, and for every $p \in [0, 1]$, $\mathcal{Z}_p$ is a unital CPTP map sending Bloch vector $(x, y, z)$ to $((1-2p)x, (1-2p)y, z)$. When $p \in (0, 1)$, the fixed points of $\mathcal{Z}_p$ are precisely the diagonal states $\operatorname{diag}(1-q, q)$ ($q \in [0, 1]$), forming the vertical Bloch axis $\{(0, 0, z) : z \in [-1, 1]\}$.

:::proof

Kraus completeness holds because $K_0^\dagger K_0 + K_1^\dagger K_1 = (1-p)I + p Z^2 = I$, so $\mathcal{Z}_p$ is CPTP by the Choi–Kraus theorem (L61). Moreover, $\mathcal{Z}_p(I/2) = (1-p)I/2 + p Z I Z / 2 = I/2$, so $\mathcal{Z}_p$ is unital. Since $Z X Z = -X$, $Z Y Z = -Y$, and $Z Z Z = Z$, writing $\rho = \tfrac{1}{2}(I + xX + yY + zZ)$ yields

$$
\mathcal{Z}_p(\rho) = \frac{1}{2}\Bigl(I + (1-2p)x X + (1-2p)y Y + z Z\Bigr).
$$

In computational coordinates where $\rho = \begin{pmatrix} 1-q & c \\ c^* & q \end{pmatrix}$ and $Z\rho Z = \begin{pmatrix} 1-q & -c \\ -c^* & q \end{pmatrix}$, we get $\mathcal{Z}_p(\rho) = \begin{pmatrix} 1-q & (1-2p)c \\ (1-2p)c^* & q \end{pmatrix}$, which equals $(1-2p)\rho + 2p\operatorname{diag}(\rho) = \mathcal{D}_{2p}(\rho)$ for $0 \le p \le 1/2$. When $0 < p < 1$, we have $1 - 2p \neq 1$, so $(1-2p)c = c$ holds if and only if $c = 0$ (equivalently $x = y = 0$). Every diagonal density matrix $\operatorname{diag}(1-q, q)$ with $q \in [0,1]$ ($z = 1 - 2q \in [-1,1]$) therefore satisfies $\mathcal{Z}_p(\rho) = \rho$, and no state with $c \neq 0$ does. $\square$

:::

:::

### Relaxation toward the ground state

Unlike pure dephasing, energy relaxation moves population irreversibly from $|1\rangle$ to $|0\rangle$ and simultaneously damps coherence.

:::definition Amplitude-Damping Channel

For damping parameter $\gamma \in [0, 1]$, the **amplitude-damping channel** $\mathcal{A}_\gamma: \mathcal{M}_2(\mathbb{C}) \to \mathcal{M}_2(\mathbb{C})$ is defined by the two Kraus operators

$$
K_0 = \begin{pmatrix} 1 & 0 \\ 0 & \sqrt{1-\gamma} \end{pmatrix}, \qquad K_1 = \begin{pmatrix} 0 & \sqrt{\gamma} \\ 0 & 0 \end{pmatrix},
$$

via $\mathcal{A}_\gamma(\rho) = K_0 \rho K_0^\dagger + K_1 \rho K_1^\dagger$.

:::

:::theorem CPTP Structure, Composition, and Unique Fixed Point of Amplitude Damping

For every $\gamma \in [0, 1]$, $\mathcal{A}_\gamma$ is a CPTP map acting on $\rho = \begin{pmatrix} 1-q & c \\ c^* & q \end{pmatrix}$ as

$$
\mathcal{A}_\gamma(\rho) = \begin{pmatrix} 1 - (1-\gamma)q & \sqrt{1-\gamma}\,c \\ \sqrt{1-\gamma}\,c^* & (1-\gamma)q \end{pmatrix}.
$$

Furthermore:

1. $\mathcal{A}_\gamma$ is non-unital for every $\gamma > 0$.
2. For any $\gamma_1, \gamma_2 \in [0, 1]$, $\mathcal{A}_{\gamma_2} \circ \mathcal{A}_{\gamma_1} = \mathcal{A}_{\gamma_{12}}$ where $\gamma_{12} = 1 - (1-\gamma_1)(1-\gamma_2)$.
3. For every $\gamma \in (0, 1]$, $|0\rangle\langle 0|$ is the unique fixed point of $\mathcal{A}_\gamma$, and $\lim_{n\to\infty} \mathcal{A}_\gamma^n(\rho) = |0\rangle\langle 0|$ for every initial state $\rho$.

:::proof

First check Kraus completeness:

$$
K_0^\dagger K_0 + K_1^\dagger K_1 = \begin{pmatrix} 1 & 0 \\ 0 & 1-\gamma \end{pmatrix} + \begin{pmatrix} 0 & 0 \\ 0 & \gamma \end{pmatrix} = I_2,
$$

so $\mathcal{A}_\gamma$ is CPTP by the Choi–Kraus theorem (L61). Direct matrix multiplication on $\rho = \begin{pmatrix} 1-q & c \\ c^* & q \end{pmatrix}$ yields

$$
K_0 \rho K_0^\dagger = \begin{pmatrix} 1-q & \sqrt{1-\gamma}\,c \\ \sqrt{1-\gamma}\,c^* & (1-\gamma)q \end{pmatrix}, \qquad K_1 \rho K_1^\dagger = \begin{pmatrix} \gamma q & 0 \\ 0 & 0 \end{pmatrix}.
$$

Adding these two matrices and noting $(1-q) + \gamma q = 1 - (1-\gamma)q$ establishes the formula for $\mathcal{A}_\gamma(\rho)$.

1. Setting $\rho = I_2/2$ ($q = 1/2$, $c = 0$) gives $\mathcal{A}_\gamma(I_2/2) = \operatorname{diag}\!\left(\frac{1+\gamma}{2}, \frac{1-\gamma}{2}\right)$, which differs from $I_2/2$ whenever $\gamma > 0$, proving non-unitality.
2. Applying $\mathcal{A}_{\gamma_2}$ to $\mathcal{A}_{\gamma_1}(\rho)$ replaces $q$ by $(1-\gamma_2)(1-\gamma_1)q = (1-\gamma_{12})q$ and multiplies $c$ by $\sqrt{1-\gamma_2}\sqrt{1-\gamma_1} = \sqrt{(1-\gamma_1)(1-\gamma_2)} = \sqrt{1-\gamma_{12}}$, which matches $\mathcal{A}_{\gamma_{12}}(\rho)$ entry by entry.
3. Let $\gamma \in (0, 1]$ and suppose $\mathcal{A}_\gamma(\rho) = \rho$. Equating the $(1,1)$ entry gives $(1-\gamma)q = q$, hence $\gamma q = 0$, so $q = 0$ because $\gamma > 0$. Equating the $(0,1)$ entry gives $\sqrt{1-\gamma}\,c = c$; since $\sqrt{1-\gamma} < 1$, we obtain $(1 - \sqrt{1-\gamma})c = 0$, so $c = 0$. Thus $\rho = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} = |0\rangle\langle 0|$. Conversely, $q = 0, c = 0$ is preserved by $\mathcal{A}_\gamma$. By induction using part 2, $\mathcal{A}_\gamma^n = \mathcal{A}_{1 - (1-\gamma)^n}$, which maps $\rho$ to $\begin{pmatrix} 1-(1-\gamma)^n q & (1-\gamma)^{n/2}c \\ (1-\gamma)^{n/2}c^* & (1-\gamma)^n q \end{pmatrix} \to |0\rangle\langle 0|$ as $n \to \infty$ since $0 \le 1 - \gamma < 1$. $\square$

:::

:::

### A geometric reading

In Bloch coordinates $\rho = \frac{1}{2}(I + xX + yY + zZ)$, the visualization uses the $x$–$z$ plane and the initial state $|+\rangle$; it is a cross-section, not the entire Bloch sphere. Amplitude damping contracts transverse coordinates while shifting the sphere's center toward $|0\rangle$.

:::theorem Bloch-Sphere Affine Action of Amplitude Damping

For $\rho = \frac{1}{2}(I + xX + yY + zZ)$ with $(x,y,z) \in \mathbb{R}^3$ and $x^2+y^2+z^2 \le 1$, the channel $\mathcal{A}_\gamma$ maps the Bloch vector to

$$
(x', y', z') = \bigl(\sqrt{1-\gamma}\,x,\; \sqrt{1-\gamma}\,y,\; (1-\gamma)z + \gamma\bigr),
$$

with output purity

$$
\operatorname{Tr}\!\left(\mathcal{A}_\gamma(\rho)^2\right) = \frac{1}{2}\Bigl(1 + (1-\gamma)(x^2+y^2) + \bigl((1-\gamma)z + \gamma\bigr)^2\Bigr).
$$

:::proof

Using $X = \begin{pmatrix}0&1\\1&0\end{pmatrix}$, $Y = \begin{pmatrix}0&-i\\i&0\end{pmatrix}$, and $Z = \begin{pmatrix}1&0\\0&-1\end{pmatrix}$, we have $q = \frac{1-z}{2}$ and $c = \frac{x-iy}{2}$. Under $\mathcal{A}_\gamma$, the output matrix has excited population $q' = (1-\gamma)q = (1-\gamma)\frac{1-z}{2}$ and coherence $c' = \sqrt{1-\gamma}\,c = \frac{\sqrt{1-\gamma}\,x - i\sqrt{1-\gamma}\,y}{2}$. Recovering the output Bloch components from $z' = 1 - 2q'$ and $c' = \frac{x'-iy'}{2}$ gives

$$
z' = 1 - (1-\gamma)(1-z) = (1-\gamma)z + \gamma, \qquad x' = \sqrt{1-\gamma}\,x, \qquad y' = \sqrt{1-\gamma}\,y.
$$

Because $\operatorname{Tr}(I)=2$, $\operatorname{Tr}(\sigma_j)=0$, and $\operatorname{Tr}(\sigma_j\sigma_k)=2\delta_{jk}$ for $\sigma_j \in \{X,Y,Z\}$, the purity of $\rho' = \frac{1}{2}(I + x'X + y'Y + z'Z)$ is

$$
\operatorname{Tr}(\rho'^2) = \frac{1}{4}\left(2 + 2x'^2 + 2y'^2 + 2z'^2\right) = \frac{1}{2}\Bigl(1 + (1-\gamma)(x^2+y^2) + \bigl((1-\gamma)z + \gamma\bigr)^2\Bigr).
$$

At $\gamma = 1$, $(x',y',z') = (0,0,1)$ and the purity equals $1$ for every initial state. $\square$

:::

:::

### What purity does and does not tell you

Purity is $\frac{1}{2}(1 + x^2 + y^2 + z^2)$. Unlike unital dephasing, amplitude damping does not make purity decrease monotonically across all states: damping $|+\rangle$ initially lowers purity as coherence shrinks faster than the state approaches the north pole, after which purity increases back to $1$ at the pure ground state $|0\rangle\langle 0|$. For a time-homogeneous decay model, $\gamma(t) = 1 - e^{-t/T_1}$; this relation is a model assumption, not a definition of every experimental noise process.`
  },

  'L63-lindblad-quantum-dynamics': {
    theory: String.raw`### Generator and assumptions

In a finite-dimensional, time-homogeneous Markov model, a continuous family of evolutions $\{\mathcal{E}_t\}_{t \ge 0}$ satisfies the composition law $\mathcal{E}_{t+s} = \mathcal{E}_t \circ \mathcal{E}_s$, leading to a linear differential equation $\dot{\rho} = \mathcal{L}(\rho)$ with solution $\mathcal{E}_t = e^{t\mathcal{L}}$. Arbitrary memory effects are outside this semigroup assumption.

:::definition Quantum Dynamical Semigroup and GKSL (Lindblad) Generator

A **quantum dynamical semigroup** on $\mathcal{M}_d(\mathbb{C})$ is a family $\{\mathcal{E}_t\}_{t \ge 0}$ of CPTP linear maps such that $\mathcal{E}_0 = \mathcal{I}$, $\mathcal{E}_{t+s} = \mathcal{E}_t \circ \mathcal{E}_s$ for all $t, s \ge 0$, and $\lim_{t \to 0^+} \|\mathcal{E}_t - \mathcal{I}\| = 0$.

With $\hbar = 1$, a **Gorini–Kossakowski–Sudarshan–Lindblad (GKSL) generator** is defined for a Hermitian Hamiltonian $H = H^\dagger \in \mathcal{M}_d(\mathbb{C})$ and jump operators $\{L_j\}_{j=1}^m \subset \mathcal{M}_d(\mathbb{C})$ (each absorbing the square root of its nonnegative rate) by

$$
\mathcal{L}(X) = -i[H, X] + \sum_{j=1}^m \left(L_j X L_j^\dagger - \frac{1}{2}\{L_j^\dagger L_j, X\}\right),
$$

where $\{A, B\} = AB + BA$ is the anticommutator and $[A, B] = AB - BA$ is the commutator.

:::

### Why the trace is constant

Trace preservation alone does not ensure complete positivity, nor even positivity of all eigenvalues. The specific GKSL structure of $\mathcal{L}$ ensures all three properties—trace preservation, Hermiticity preservation, and complete positivity—for the exact semigroup $\mathcal{E}_t = e^{t\mathcal{L}}$.

:::theorem Trace Preservation, Hermiticity, and Complete Positivity of GKSL Dynamics

Let $\mathcal{L}$ be a GKSL generator on $\mathcal{M}_d(\mathbb{C})$. Then:

1. $\operatorname{Tr}(\mathcal{L}(X)) = 0$ for every $X \in \mathcal{M}_d(\mathbb{C})$, so $\operatorname{Tr}(e^{t\mathcal{L}}(X)) = \operatorname{Tr}(X)$ for all $t \in \mathbb{R}$.
2. $\mathcal{L}(X)^\dagger = \mathcal{L}(X^\dagger)$ for every $X \in \mathcal{M}_d(\mathbb{C})$, so $e^{t\mathcal{L}}$ preserves Hermiticity.
3. For every $t \ge 0$, the map $\mathcal{E}_t = e^{t\mathcal{L}}$ is completely positive and trace preserving.

:::proof

1. By linearity and cyclicity of the trace, $\operatorname{Tr}([H, X]) = \operatorname{Tr}(HX) - \operatorname{Tr}(XH) = 0$, and for every jump operator $L_j$,

$$
\operatorname{Tr}\!\left(L_j X L_j^\dagger - \frac{1}{2}L_j^\dagger L_j X - \frac{1}{2}X L_j^\dagger L_j\right) = \operatorname{Tr}(L_j^\dagger L_j X) - \frac{1}{2}\operatorname{Tr}(L_j^\dagger L_j X) - \frac{1}{2}\operatorname{Tr}(L_j^\dagger L_j X) = 0.
$$

Summing over $j$ gives $\operatorname{Tr}(\mathcal{L}(X)) = 0$ for all $X$. Inductively, $\operatorname{Tr}(\mathcal{L}^k(X)) = 0$ for all $k \ge 1$, so

$$
\operatorname{Tr}\!\left(e^{t\mathcal{L}}(X)\right) = \operatorname{Tr}(X) + \sum_{k=1}^\infty \frac{t^k}{k!} \operatorname{Tr}(\mathcal{L}^k(X)) = \operatorname{Tr}(X).
$$

2. Using $H^\dagger = H$, $(AB)^\dagger = B^\dagger A^\dagger$, and $(L_j^\dagger L_j)^\dagger = L_j^\dagger L_j$, taking the adjoint of $\mathcal{L}(X)$ yields

$$
\mathcal{L}(X)^\dagger = i[X^\dagger, H] + \sum_{j=1}^m \left(L_j X^\dagger L_j^\dagger - \frac{1}{2}\{L_j^\dagger L_j, X^\dagger\}\right) = -i[H, X^\dagger] + \sum_{j=1}^m \left(L_j X^\dagger L_j^\dagger - \frac{1}{2}\{L_j^\dagger L_j, X^\dagger\}\right) = \mathcal{L}(X^\dagger).
$$

3. Fix $t > 0$ (the case $t = 0$ is $\mathcal{I}$, which is trivially CPTP). Define $H_{\mathrm{eff}} = H - \frac{i}{2}\sum_{j=1}^m L_j^\dagger L_j$, and for small $\Delta t > 0$, define $K_0 = I_d - iH_{\mathrm{eff}}\Delta t$ and $K_j = \sqrt{\Delta t}\,L_j$ for $1 \le j \le m$. Note that

$$
M(\Delta t) := \sum_{j=0}^m K_j^\dagger K_j = (I_d + iH_{\mathrm{eff}}^\dagger \Delta t)(I_d - iH_{\mathrm{eff}}\Delta t) + \Delta t \sum_{j=1}^m L_j^\dagger L_j = I_d + \Delta t^2 H_{\mathrm{eff}}^\dagger H_{\mathrm{eff}},
$$

because $i(H_{\mathrm{eff}}^\dagger - H_{\mathrm{eff}}) = -\sum_{j=1}^m L_j^\dagger L_j$. Since $A := H_{\mathrm{eff}}^\dagger H_{\mathrm{eff}} \succeq 0$, every eigenvalue of $M(\Delta t) = I_d + \Delta t^2 A$ is at least $1$, so $M(\Delta t)^{-1/2}$ is well-defined and satisfies $\|M(\Delta t)^{-1/2} - I_d\| \le \frac{1}{2}\Delta t^2 \|A\|$ (as $0 \le 1 - (1 + \Delta t^2 \mu)^{-1/2} \le \frac{1}{2}\Delta t^2 \mu$ for $\mu \ge 0$). Set $\tilde{K}_j = K_j M(\Delta t)^{-1/2}$ for $0 \le j \le m$. Then

$$
\sum_{j=0}^m \tilde{K}_j^\dagger \tilde{K}_j = M(\Delta t)^{-1/2}\left(\sum_{j=0}^m K_j^\dagger K_j\right) M(\Delta t)^{-1/2} = I_d,
$$

so by the Choi–Kraus theorem (L61), $\Phi_{\Delta t}(X) := \sum_{j=0}^m \tilde{K}_j X \tilde{K}_j^\dagger$ is an exact CPTP map. Moreover, expanding $K_0 X K_0^\dagger + \sum_{j=1}^m K_j X K_j^\dagger = X + \Delta t\,\mathcal{L}(X) + \Delta t^2 H_{\mathrm{eff}} X H_{\mathrm{eff}}^\dagger$ and using $\|M(\Delta t)^{-1/2} - I_d\| = O(\Delta t^2)$ shows that in the operator norm on linear maps on $\mathcal{M}_d(\mathbb{C})$,

$$
\Phi_{\Delta t} = \mathcal{I} + \Delta t\,\mathcal{L} + R(\Delta t), \qquad \|R(\Delta t)\| \le C_1 \Delta t^2
$$

for a constant $C_1$ independent of $\Delta t \le 1$. Set $\Delta t = t/n$, $P_n = \Phi_{t/n}$, and $Q_n = e^{(t/n)\mathcal{L}}$. Since $Q_n = \mathcal{I} + \frac{t}{n}\mathcal{L} + O(t^2/n^2)$, we have $\|P_n - Q_n\| \le C_2 t^2/n^2$ for large $n$. Furthermore, $\|Q_n\| \le e^{(t/n)\|\mathcal{L}\|}$ and $\|P_n\| \le 1 + \frac{t}{n}\|\mathcal{L}\| + C_1\frac{t^2}{n^2} \le e^{(t/n)\|\mathcal{L}\| + C_1 t^2/n^2}$, so $\|P_n\|^k \le e^{t\|\mathcal{L}\| + C_1 t^2/n}$ and $\|Q_n\|^{n-1-k} \le e^{t\|\mathcal{L}\|}$ for $0 \le k < n$. By the telescoping identity,

$$
\left\|P_n^n - e^{t\mathcal{L}}\right\| = \left\|P_n^n - Q_n^n\right\| = \left\|\sum_{k=0}^{n-1} P_n^k (P_n - Q_n) Q_n^{n-1-k}\right\| \le n \cdot e^{2t\|\mathcal{L}\| + C_1 t^2/n} \cdot C_2 \frac{t^2}{n^2} \xrightarrow{n \to \infty} 0.
$$

Each $P_n^n$ is a composition of CPTP maps and is therefore CPTP. For any $d_R \ge 1$ and $M \succeq 0$, $(\mathcal{I}_{d_R} \otimes P_n^n)(M) \succeq 0$ and $\operatorname{Tr}(P_n^n(X)) = \operatorname{Tr}(X)$; passing to the limit $n \to \infty$ preserves the closed cone of positive semidefinite matrices and the trace equality, proving $\mathcal{E}_t = e^{t\mathcal{L}}$ is CPTP. $\square$

:::

:::

### Decaying qubit

Take $H = 0$ and a single jump operator $L = \sqrt{\kappa}\,|0\rangle\langle 1|$ with decay rate $\kappa \ge 0$. In this pure-relaxation model, populations decay at rate $\kappa$ while off-diagonal coherences decay at half that rate, $\kappa/2$.

:::theorem Exact Amplitude-Damping Solution for Spontaneous Decay

For $H = 0$ and $L = \sqrt{\kappa}\,|0\rangle\langle 1|$ ($\kappa \ge 0$), the Lindblad equation $\dot{\rho} = \mathcal{L}(\rho)$ has the unique solution $\rho(t) = \mathcal{A}_{\gamma(t)}(\rho(0))$ for all $t \ge 0$, where $\mathcal{A}_\gamma$ is the amplitude-damping channel (L62) with $\gamma(t) = 1 - e^{-\kappa t}$.

:::proof

Compute $L^\dagger L = \kappa |1\rangle\langle 0|0\rangle\langle 1| = \kappa |1\rangle\langle 1|$. For $\rho = \begin{pmatrix} \rho_{00} & \rho_{01} \\ \rho_{10} & \rho_{11} \end{pmatrix}$, we have $L\rho L^\dagger = \kappa\rho_{11}|0\rangle\langle 0|$ and

$$
-\frac{1}{2}\{L^\dagger L, \rho\} = -\frac{\kappa}{2}\left(\begin{pmatrix} 0 & 0 \\ \rho_{10} & \rho_{11} \end{pmatrix} + \begin{pmatrix} 0 & \rho_{01} \\ 0 & \rho_{11} \end{pmatrix}\right) = \begin{pmatrix} 0 & -\frac{\kappa}{2}\rho_{01} \\ -\frac{\kappa}{2}\rho_{10} & -\kappa\rho_{11} \end{pmatrix}.
$$

Thus $\dot{\rho} = \mathcal{L}(\rho)$ reduces to the linear scalar equations $\dot{\rho}_{11} = -\kappa \rho_{11}$, $\dot{\rho}_{00} = \kappa \rho_{11}$, $\dot{\rho}_{01} = -(\kappa/2)\rho_{01}$, and $\dot{\rho}_{10} = -(\kappa/2)\rho_{10}$. Multiplying $\dot{\rho}_{11} + \kappa \rho_{11} = 0$ by $e^{\kappa t}$ gives $\frac{d}{dt}(e^{\kappa t}\rho_{11}(t)) = 0$, so $\rho_{11}(t) = e^{-\kappa t}\rho_{11}(0)$. Similarly $\frac{d}{dt}(e^{\kappa t/2}\rho_{01}(t)) = 0$ yields $\rho_{01}(t) = e^{-\kappa t/2}\rho_{01}(0)$, and $\rho_{10}(t) = e^{-\kappa t/2}\rho_{10}(0)$. Since $\rho_{00}(t) + \rho_{11}(t) = \operatorname{Tr}(\rho(0)) = 1$, we get $\rho_{00}(t) = 1 - e^{-\kappa t}\rho_{11}(0)$. Substituting $1 - \gamma(t) = e^{-\kappa t}$ into the explicit matrix form of $\mathcal{A}_\gamma$ from L62 matches every entry identically. $\square$

:::

:::

### Discretization is a separate approximation

Forward Euler, $\rho_{m+1} = \rho_m + \Delta t\,\mathcal{L}(\rho_m)$, preserves trace algebraically but need not preserve positivity. Even small time steps do not turn it into an exact quantum channel on all inputs. Compare against an exact soluble model, reduce the step size, inspect the smallest eigenvalue, and distinguish integrator error from the model's validity. Dense Liouvillian matrices scale as $d^2 \times d^2$; applying $\mathcal{L}$ without materializing that matrix can save memory.

:::theorem Trace Preservation Without Positivity in Forward Euler

For every GKSL generator $\mathcal{L}$ and step size $\Delta t > 0$, the forward Euler map $\Phi_{\mathrm{FE}}(\rho) = \rho + \Delta t\,\mathcal{L}(\rho)$ satisfies $\operatorname{Tr}(\Phi_{\mathrm{FE}}(\rho)) = \operatorname{Tr}(\rho)$. However, for the decaying qubit ($H = 0$, $L = \sqrt{\kappa}\,|0\rangle\langle 1|$, $\kappa > 0$) and every step size $\Delta t > 0$, there exists a pure input state $\rho$ such that $\Phi_{\mathrm{FE}}(\rho)$ has a strictly negative eigenvalue.

:::proof

By Theorem 1, $\operatorname{Tr}(\mathcal{L}(\rho)) = 0$, so $\operatorname{Tr}(\Phi_{\mathrm{FE}}(\rho)) = \operatorname{Tr}(\rho) + \Delta t\operatorname{Tr}(\mathcal{L}(\rho)) = \operatorname{Tr}(\rho)$. For the decaying qubit, consider any pure state $|\psi\rangle = \sqrt{1-q}\,|0\rangle + \sqrt{q}\,|1\rangle$ with $q \in (0, 1)$, so $\rho = |\psi\rangle\langle\psi|$ satisfies $\rho_{00} = 1-q$, $\rho_{11} = q$, and $|\rho_{01}|^2 = q(1-q)$. Using $\mathcal{L}(\rho)$ from Theorem 2, the Euler output $\rho' = \rho + \Delta t\,\mathcal{L}(\rho)$ has entries

$$
\rho'_{00} = 1 - q + \kappa\Delta t\, q, \qquad \rho'_{11} = q(1 - \kappa\Delta t), \qquad |\rho'_{01}|^2 = q(1-q)\left(1 - \frac{\kappa\Delta t}{2}\right)^2.
$$

If $\kappa\Delta t > 1$, taking $q = 1$ ($\rho = |1\rangle\langle 1|$) already gives $\rho'_{11} = 1 - \kappa\Delta t < 0$. If $0 < \kappa\Delta t \le 1$, compute the determinant of $\rho'$:

$$
\det(\rho') = \bigl((1-q) + \kappa\Delta t\, q\bigr) q(1 - \kappa\Delta t) - q(1-q)\left(1 - \kappa\Delta t + \frac{\kappa^2\Delta t^2}{4}\right) = q\,\kappa\Delta t\left[q\left(1 - \frac{3}{4}\kappa\Delta t\right) - \frac{\kappa\Delta t}{4}\right].
$$

Choosing $q = \frac{\kappa\Delta t}{8} \in (0, 1)$ gives $q\bigl(1 - \frac{3}{4}\kappa\Delta t\bigr) - \frac{\kappa\Delta t}{4} < q - \frac{\kappa\Delta t}{4} = -\frac{\kappa\Delta t}{8} < 0$, so $\det(\rho') < 0$. Since $\rho'$ is a Hermitian $2 \times 2$ matrix with trace $1$ and negative determinant (product of its two real eigenvalues), one eigenvalue of $\rho'$ is strictly negative. $\square$

:::

:::
`
  },

  'L64-quantum-trajectories': {
    theory: String.raw`### Jump and no-jump branches

Storing a density matrix requires $O(d^2)$ entries, whereas a pure state vector requires only $O(d)$ amplitudes. The Monte Carlo wave-function (MCWF) method unravels the Lindblad master equation into stochastic pure-state evolutions driven by an effective non-Hermitian Hamiltonian interrupted by random quantum jumps. Zero-probability branches must never be normalized.

:::definition Monte Carlo Wave-Function (MCWF) Step

Let $H = H^\dagger$ and $\{L_j\}_{j=1}^m$ define a GKSL generator $\mathcal{L}$ on $\mathbb{C}^d$, and define the **effective non-Hermitian Hamiltonian**

$$
H_{\mathrm{eff}} = H - \frac{i}{2}\sum_{j=1}^m L_j^\dagger L_j.
$$

Given a unit vector $|\psi\rangle \in \mathbb{C}^d$ and time step $\Delta t > 0$ small enough that $\sum_{j=1}^m p_j \le 1$, define the first-order **jump probabilities** $p_j = \Delta t \langle\psi| L_j^\dagger L_j |\psi\rangle$ ($1 \le j \le m$) and **no-jump probability** $p_0 = 1 - \sum_{j=1}^m p_j$. A single stochastic MCWF step selects one branch according to $\{p_0, p_1, \dots, p_m\}$:

- **Jump branch $j$** (selected only when $p_j > 0$): $|\psi(\Delta t)\rangle = |\psi_j\rangle := \frac{L_j|\psi\rangle}{\|L_j|\psi\rangle\|}$.
- **No-jump branch $0$** (selected when $p_0 > 0$): $|\psi(\Delta t)\rangle = |\psi_0\rangle := \frac{(I_d - iH_{\mathrm{eff}}\Delta t)|\psi\rangle}{\|(I_d - iH_{\mathrm{eff}}\Delta t)|\psi\rangle\|}$.

:::

### Recovering the master equation

Average the **outer products** $|\psi(\Delta t)\rangle\langle\psi(\Delta t)|$, weighted by branch probabilities. Averaging state vectors instead would create spurious interference between different measurement records.

:::theorem Trajectory Unraveling Recovers the GKSL Equation

For every normalized state $|\psi\rangle \in \mathbb{C}^d$ ($\rho = |\psi\rangle\langle\psi|$) and sufficiently small $\Delta t > 0$ (such that $\Delta t \sum_{j=1}^m \|L_j\|^2 \le 1/2$), the ensemble-averaged density matrix after one MCWF step satisfies

$$
\mathbb{E}\!\left[|\psi(\Delta t)\rangle\langle\psi(\Delta t)|\right] = p_0 |\psi_0\rangle\langle\psi_0| + \sum_{j:\, p_j > 0} p_j |\psi_j\rangle\langle\psi_j| = \rho + \Delta t\,\mathcal{L}(\rho) + O(\Delta t^2).
$$

More generally, if a mixed initial state is decomposed as $\rho = \sum_\alpha w_\alpha |\psi^{(\alpha)}\rangle\langle\psi^{(\alpha)}|$ with $w_\alpha \ge 0$ and $\sum_\alpha w_\alpha = 1$, sampling $|\psi^{(\alpha)}\rangle$ with probability $w_\alpha$ and applying one MCWF step yields $\rho + \Delta t\,\mathcal{L}(\rho) + O(\Delta t^2)$.

:::proof

Let $|\tilde{\psi}_0\rangle = (I_d - iH_{\mathrm{eff}}\Delta t)|\psi\rangle$ be the unnormalized no-jump vector. Because $H = H^\dagger$ and $(L_j^\dagger L_j)^\dagger = L_j^\dagger L_j$, we have $H_{\mathrm{eff}}^\dagger = H + \frac{i}{2}\sum_{j=1}^m L_j^\dagger L_j$, so $i(H_{\mathrm{eff}}^\dagger - H_{\mathrm{eff}}) = -\sum_{j=1}^m L_j^\dagger L_j$. Computing the squared norm of $|\tilde{\psi}_0\rangle$ gives

$$
\|\tilde{\psi}_0\|^2 = \langle\psi|(I_d + iH_{\mathrm{eff}}^\dagger \Delta t)(I_d - iH_{\mathrm{eff}}\Delta t)|\psi\rangle = 1 - \Delta t \sum_{j=1}^m \langle\psi|L_j^\dagger L_j|\psi\rangle + \Delta t^2 \|H_{\mathrm{eff}}|\psi\rangle\|^2 = p_0 + \Delta t^2 \|H_{\mathrm{eff}}|\psi\rangle\|^2.
$$

Under $\Delta t \sum_{j=1}^m \|L_j\|^2 \le 1/2$, we have $\sum_{j=1}^m p_j \le 1/2$, hence $\|\tilde{\psi}_0\|^2 \ge p_0 \ge 1/2$. Therefore

$$
\frac{p_0}{\|\tilde{\psi}_0\|^2} = 1 - \frac{\Delta t^2 \|H_{\mathrm{eff}}|\psi\rangle\|^2}{\|\tilde{\psi}_0\|^2} = 1 + O(\Delta t^2),
$$

with an error bounded uniformly by $2\Delta t^2 \|H_{\mathrm{eff}}\|^2$. Since $|\psi_0\rangle\langle\psi_0| = |\tilde{\psi}_0\rangle\langle\tilde{\psi}_0| / \|\tilde{\psi}_0\|^2$, the no-jump contribution is

$$
p_0 |\psi_0\rangle\langle\psi_0| = \bigl(1 + O(\Delta t^2)\bigr)(I_d - iH_{\mathrm{eff}}\Delta t)\rho(I_d + iH_{\mathrm{eff}}^\dagger\Delta t) = \rho - i\Delta t\bigl(H_{\mathrm{eff}}\rho - \rho H_{\mathrm{eff}}^\dagger\bigr) + O(\Delta t^2).
$$

Expanding $H_{\mathrm{eff}}$ and $H_{\mathrm{eff}}^\dagger$ yields

$$
-i\bigl(H_{\mathrm{eff}}\rho - \rho H_{\mathrm{eff}}^\dagger\bigr) = -i[H, \rho] - \frac{1}{2}\sum_{j=1}^m \left(L_j^\dagger L_j \rho + \rho L_j^\dagger L_j\right).
$$

For each jump branch with $p_j > 0$, we have $\|L_j|\psi\rangle\|^2 = \langle\psi|L_j^\dagger L_j|\psi\rangle = p_j / \Delta t$, so

$$
p_j |\psi_j\rangle\langle\psi_j| = p_j \frac{L_j |\psi\rangle\langle\psi| L_j^\dagger}{\|L_j|\psi\rangle\|^2} = \Delta t\, L_j \rho L_j^\dagger.
$$

If $p_j = 0$, then $\|L_j|\psi\rangle\|^2 = 0$, forcing $L_j|\psi\rangle = 0$ and $\Delta t\, L_j \rho L_j^\dagger = 0$ identically. Adding the no-jump and jump contributions produces

$$
\mathbb{E}\!\left[|\psi(\Delta t)\rangle\langle\psi(\Delta t)|\right] = \rho + \Delta t\left(-i[H,\rho] + \sum_{j=1}^m \left(L_j\rho L_j^\dagger - \frac{1}{2}\{L_j^\dagger L_j,\rho\}\right)\right) + O(\Delta t^2) = \rho + \Delta t\,\mathcal{L}(\rho) + O(\Delta t^2).
$$

For a mixed initial ensemble $\rho = \sum_\alpha w_\alpha |\psi^{(\alpha)}\rangle\langle\psi^{(\alpha)}|$, linearity of expectation and of $\mathcal{L}$ gives $\sum_\alpha w_\alpha \bigl(|\psi^{(\alpha)}\rangle\langle\psi^{(\alpha)}| + \Delta t\,\mathcal{L}(|\psi^{(\alpha)}\rangle\langle\psi^{(\alpha)}|) + O(\Delta t^2)\bigr) = \rho + \Delta t\,\mathcal{L}(\rho) + O(\Delta t^2)$. $\square$

:::

:::

For $M$ independent trajectories, estimate $\langle O \rangle$ by $M^{-1}\sum_{m=1}^M \langle\psi_m| O |\psi_m\rangle$. Sampling uncertainty typically scales as $M^{-1/2}$ for finite variance, which is distinct from time-discretization error. A mixed initial state needs an ensemble decomposition as well; one arbitrarily selected pure state is not an equivalent initialization.

### Exact waiting times in a simple model

For an initially excited, undriven qubit with $H = 0$ and $L = \sqrt{\kappa}\,|0\rangle\langle 1|$, the survival probability decays exponentially and permits an exact continuous-time sampling rule without time-step discretization. This exact waiting-time shortcut applies to this model, not every driven multichannel process.

:::theorem Exact Waiting-Time Distribution for Undriven Decay

Let $H = 0$, $L = \sqrt{\kappa}\,|0\rangle\langle 1|$ with $\kappa > 0$, and $|\psi(0)\rangle = |1\rangle$. Then:

1. In the limit $\Delta t = t/N \to 0$ over $N$ MCWF steps, the probability of no jump up to time $t \ge 0$ converges to $e^{-\kappa t}$, and the conditional no-jump state remains $|1\rangle$.
2. Drawing $U$ uniformly on $(0, 1)$ and setting $T = -(\ln U)/\kappa$ yields $\Pr(T > t) = e^{-\kappa t}$ for all $t \ge 0$. Defining $|\psi(t)\rangle = |1\rangle$ for $t < T$ and $|\psi(t)\rangle = |0\rangle$ for $t \ge T$ reproduces the exact Lindblad solution $\rho(t) = e^{-\kappa t}|1\rangle\langle 1| + (1 - e^{-\kappa t})|0\rangle\langle 0|$.

:::proof

1. At state $|1\rangle$, $H_{\mathrm{eff}} = -\frac{i\kappa}{2}|1\rangle\langle 1|$, so $(I_2 - iH_{\mathrm{eff}}\Delta t)|1\rangle = (1 - \frac{\kappa\Delta t}{2})|1\rangle$. For $\kappa\Delta t < 2$, normalizing yields $|1\rangle$ identically at every no-jump step. At each step of size $\Delta t = t/N$ starting from $|1\rangle$, the jump probability is $p_1 = \kappa\Delta t = \kappa t / N$ and the no-jump probability is $p_0 = 1 - \kappa t / N$. Because steps are independent and the no-jump state stays $|1\rangle$, the probability of surviving $N$ steps without a jump is $(1 - \kappa t / N)^N$. Taking $N \to \infty$ (since $\ln(1 - x/N)^N = N(-x/N + O(N^{-2})) \to -x$) gives the survival probability $e^{-\kappa t}$.
2. Because $U \sim \mathrm{Uniform}(0, 1)$ and $\kappa > 0$, for every $t \ge 0$ we have

$$
\Pr(T > t) = \Pr\!\left(-\frac{\ln U}{\kappa} > t\right) = \Pr(\ln U < -\kappa t) = \Pr(U < e^{-\kappa t}) = e^{-\kappa t},
$$

since $0 < e^{-\kappa t} \le 1$. Once a jump occurs ($L|1\rangle = \sqrt{\kappa}\,|0\rangle$), the state becomes $|0\rangle$, where $L|0\rangle = 0$ and $H_{\mathrm{eff}}|0\rangle = 0$, so no further evolution or jumps occur. Thus the ensemble average at time $t$ is

$$
\mathbb{E}\!\left[|\psi(t)\rangle\langle\psi(t)|\right] = \Pr(T > t)|1\rangle\langle 1| + \Pr(T \le t)|0\rangle\langle 0| = e^{-\kappa t}|1\rangle\langle 1| + (1 - e^{-\kappa t})|0\rangle\langle 0|,
$$

which agrees identically with the exact Lindblad solution from L63. $\square$

:::

:::

### Computational tradeoff

One trajectory stores $O(d)$ amplitudes rather than an $O(d^2)$ density matrix, but many trajectories may be needed for accurate or rare-event observables. Independent random streams, uncertainty estimates, and step-size convergence are part of a reliable simulation. The unraveling depends on the chosen monitoring scheme; a single simulated jump record is not an observer-independent history of an unmonitored system.

Take $\kappa > 0$. At a fixed time $t$, the sample labeled $1$ can represent survival, with Bernoulli probability $e^{-\kappa t}$. Varying $t$ traces the survival function.`
  },

  'L65-schmidt-quantum-entanglement': {
    theory: String.raw`### Reshape amplitudes into a matrix

Choose a bipartition $A|B$ of a composite Hilbert space $\mathcal{H}_A \otimes \mathcal{H}_B$ with orthonormal product bases $\{|a\rangle_A\}_{a=0}^{d_A-1}$ and $\{|b\rangle_B\}_{b=0}^{d_B-1}$. Any unit pure state $|\psi\rangle = \sum_{a=0}^{d_A-1} \sum_{b=0}^{d_B-1} C_{ab} |a\rangle_A |b\rangle_B$ encodes a $d_A \times d_B$ coefficient matrix $C$. Applying the singular value decomposition (SVD, L87) to $C$ reveals the exact minimal number of product terms required to build $|\psi\rangle$.

:::definition Schmidt Decomposition and Schmidt Rank

Let $|\psi\rangle \in \mathcal{H}_A \otimes \mathcal{H}_B$ be a unit vector ($\||\psi\rangle\| = 1$). A **Schmidt decomposition** of $|\psi\rangle$ across the bipartition $A|B$ is an expansion

$$
|\psi\rangle = \sum_{\alpha=1}^r s_\alpha |u_\alpha\rangle_A |v_\alpha\rangle_B,
$$

where $s_1 \ge s_2 \ge \dots \ge s_r > 0$ are positive real **Schmidt coefficients**, $\{|u_\alpha\rangle_A\}_{\alpha=1}^r$ is an orthonormal set in $\mathcal{H}_A$, and $\{|v_\alpha\rangle_B\}_{\alpha=1}^r$ is an orthonormal set in $\mathcal{H}_B$. The integer $r$ is the **Schmidt rank** of $|\psi\rangle$ across $A|B$.

:::

:::theorem Existence of the Schmidt Decomposition and Product-State Criterion

Every unit vector $|\psi\rangle \in \mathcal{H}_A \otimes \mathcal{H}_B$ admits a Schmidt decomposition with $1 \le r \le \min(d_A, d_B)$ and $\sum_{\alpha=1}^r s_\alpha^2 = 1$, where $r = \operatorname{rank}(C)$ for the reshaped coefficient matrix $C$. Moreover, $|\psi\rangle$ is a product state ($|\psi\rangle = |u\rangle_A \otimes |v\rangle_B$) if and only if $r = 1$.

:::proof

Write $|\psi\rangle = \sum_{a=0}^{d_A-1} \sum_{b=0}^{d_B-1} C_{ab}|a\rangle_A|b\rangle_B$. By the SVD theorem (L87), $C = U S V^\dagger$, where $U \in \mathbb{C}^{d_A \times d_A}$ and $V \in \mathbb{C}^{d_B \times d_B}$ are unitary and $S \in \mathbb{R}^{d_A \times d_B}$ has diagonal entries $s_1 \ge \dots \ge s_k \ge 0$ ($k = \min(d_A, d_B)$) and zeros elsewhere. Let $r = \operatorname{rank}(C)$ be the number of strictly positive singular values $s_\alpha > 0$ (with $r \ge 1$ because $\|C\|_F^2 = \||\psi\rangle\|^2 = 1$). Since $C_{ab} = \sum_{\alpha=1}^r s_\alpha U_{a\alpha} (V^\dagger)_{\alpha b} = \sum_{\alpha=1}^r s_\alpha U_{a\alpha} V_{b\alpha}^*$, define

$$
|u_\alpha\rangle_A = \sum_{a=0}^{d_A-1} U_{a\alpha}|a\rangle_A, \qquad |v_\alpha\rangle_B = \sum_{b=0}^{d_B-1} V_{b\alpha}^*|b\rangle_B \qquad (1 \le \alpha \le r).
$$

Substitution yields $|\psi\rangle = \sum_{\alpha=1}^r s_\alpha |u_\alpha\rangle_A |v_\alpha\rangle_B$. Because $U$ is unitary, $\langle u_\alpha | u_{\alpha'} \rangle = \sum_a U_{a\alpha}^* U_{a\alpha'} = (U^\dagger U)_{\alpha\alpha'} = \delta_{\alpha\alpha'}$. Because $V$ is unitary, $\langle v_\alpha | v_{\alpha'} \rangle = \sum_b V_{b\alpha} V_{b\alpha'}^* = (V^\dagger V)_{\alpha'\alpha} = \delta_{\alpha\alpha'}$. Normalization gives $1 = \langle\psi|\psi\rangle = \sum_{\alpha,\alpha'=1}^r s_\alpha s_{\alpha'} \delta_{\alpha\alpha'} \delta_{\alpha\alpha'} = \sum_{\alpha=1}^r s_\alpha^2$.

If $r = 1$, then $s_1 = 1$ and $|\psi\rangle = |u_1\rangle_A |v_1\rangle_B$ is a product state. Conversely, if $|\psi\rangle = |u\rangle_A \otimes |v\rangle_B$ with unit vectors $|u\rangle_A = \sum_a u_a |a\rangle_A$ and $|v\rangle_B = \sum_b v_b |b\rangle_B$, then $C_{ab} = u_a v_b$, so $C = u v^\mathsf T$ has rank $1$ and hence $r = \operatorname{rank}(C) = 1$. $\square$

:::

:::

### Reduced states and entropy

Tracing out one subsystem leaves a reduced density matrix on the complementary subsystem whose nonzero eigenvalues match the squared Schmidt coefficients. Entropy of one subsystem measures entanglement here because the joint state is pure; the same shortcut is invalid for a general mixed joint state.

:::definition Reduced Density Matrix and Entanglement Entropy

For a pure bipartite state $|\psi\rangle \in \mathcal{H}_A \otimes \mathcal{H}_B$ with coefficient matrix $C$, define the **reduced density matrices** on $A$ and $B$ by partial trace:

$$
\rho_A = \operatorname{Tr}_B(|\psi\rangle\langle\psi|) := \sum_{b=0}^{d_B-1} (I_A \otimes \langle b|_B)|\psi\rangle\langle\psi|(I_A \otimes |b\rangle_B), \qquad \rho_B = \operatorname{Tr}_A(|\psi\rangle\langle\psi|) := \sum_{a=0}^{d_A-1} (\langle a|_A \otimes I_B)|\psi\rangle\langle\psi|(|a\rangle_A \otimes I_B).
$$

With $0\log_2 0 := 0$, the **von Neumann entanglement entropy** (in bits) of $\rho_A$ is $S(\rho_A) = -\sum_{\alpha=1}^r s_\alpha^2 \log_2(s_\alpha^2)$.

:::

:::theorem Isospectral Reduced States and Schmidt-Rank Entropy Bound

Let $|\psi\rangle = \sum_{\alpha=1}^r s_\alpha |u_\alpha\rangle_A |v_\alpha\rangle_B$ be a Schmidt decomposition across $A|B$. Then:

1. $\rho_A = \sum_{\alpha=1}^r s_\alpha^2 |u_\alpha\rangle_A\langle u_\alpha|_A$ and $\rho_B = \sum_{\alpha=1}^r s_\alpha^2 |v_\alpha\rangle_B\langle v_\alpha|_B$, so $\rho_A$ and $\rho_B$ have identical nonzero eigenvalues $\{s_\alpha^2\}_{\alpha=1}^r$ (even when $d_A \neq d_B$) and equal entropies $S(\rho_A) = S(\rho_B)$.
2. The entanglement entropy satisfies $0 \le S(\rho_A) \le \log_2 r$, with $S(\rho_A) = 0$ if and only if $|\psi\rangle$ is a product state ($r = 1$) and $S(\rho_A) = \log_2 r$ if and only if $s_1^2 = \dots = s_r^2 = 1/r$.

:::proof

1. In the orthonormal product basis $\{|a\rangle_A |b\rangle_B\}$, $(I_A \otimes \langle b|)|\psi\rangle = \sum_a C_{ab}|a\rangle_A$, so $\rho_A = \sum_{a,a',b} C_{ab} C_{a'b}^* |a\rangle\langle a'|$, which has matrix representation $C C^\dagger$. Using $C = U S V^\dagger$ and $V^\dagger V = I_{d_B}$, we obtain $\rho_A = U S S^\dagger U^\dagger = \sum_{\alpha=1}^r s_\alpha^2 |u_\alpha\rangle\langle u_\alpha|$. Similarly, $(\langle a| \otimes I_B)|\psi\rangle = \sum_b C_{ab}|b\rangle_B$, giving $\rho_B = \sum_{b,b',a} C_{ab} C_{ab'}^* |b\rangle\langle b'|$, whose matrix is $C^\mathsf T C^* = (C^\dagger C)^\mathsf T = (V S^\dagger S V^\dagger)^\mathsf T = \sum_{\alpha=1}^r s_\alpha^2 |v_\alpha\rangle\langle v_\alpha|$. Because $\{|u_\alpha\rangle\}_{\alpha=1}^r$ and $\{|v_\alpha\rangle\}_{\alpha=1}^r$ are orthonormal sets, $\{|u_\alpha\rangle\}$ and $\{|v_\alpha\rangle\}$ are orthonormal eigenvectors of $\rho_A$ and $\rho_B$ with identical nonzero eigenvalues $s_1^2, \dots, s_r^2$ (any remaining eigenvalues in dimensions $d_A - r$ or $d_B - r$ are $0$). Hence $S(\rho_A) = S(\rho_B) = -\sum_{\alpha=1}^r s_\alpha^2 \log_2(s_\alpha^2)$.
2. Since $0 < s_\alpha^2 \le 1$, each term $-s_\alpha^2 \log_2(s_\alpha^2) \ge 0$, so $S(\rho_A) \ge 0$, with equality iff every $s_\alpha^2 = 1$, i.e., $r = 1$. For the upper bound, apply the elementary inequality $\ln x \le x - 1$ (valid for all $x > 0$, with equality iff $x = 1$) to $x_\alpha = \frac{1}{r s_\alpha^2} > 0$:

$$
\ln r - \sum_{\alpha=1}^r s_\alpha^2 \ln\!\left(\frac{1}{s_\alpha^2}\right) = \sum_{\alpha=1}^r s_\alpha^2 \ln\!\left(\frac{1}{r s_\alpha^2}\right) \le \sum_{\alpha=1}^r s_\alpha^2 \left(\frac{1}{r s_\alpha^2} - 1\right) = \sum_{\alpha=1}^r \frac{1}{r} - \sum_{\alpha=1}^r s_\alpha^2 = 1 - 1 = 0.
$$

Rearranging and dividing by $\ln 2$ gives $S(\rho_A) \le \log_2 r$, with equality iff $x_\alpha = 1$ (so $s_\alpha^2 = 1/r$) for every $\alpha \in \{1,\dots,r\}$. $\square$

:::

:::

### Truncation and a precise error measure

Keeping the largest $\chi$ Schmidt terms produces the optimal rank-$\chi$ approximation in Hilbert-space norm. Keep the three resulting accuracy numbers—the unnormalized squared norm error $\epsilon$, the normalized squared overlap (fidelity) $1 - \epsilon$, and the normalized squared vector distance $2 - 2\sqrt{1-\epsilon}$—strictly separate.

:::theorem Eckart–Young Best Low-Rank Approximation and Truncation Metrics

Let $|\psi\rangle = \sum_{\alpha=1}^r s_\alpha |u_\alpha\rangle_A |v_\alpha\rangle_B$ ($s_1 \ge \dots \ge s_r > 0$) have coefficient matrix $C \in \mathbb{C}^{d_A \times d_B}$, and fix an integer $\chi$ with $1 \le \chi \le r$. Define the unnormalized truncated state $|\tilde{\psi}_\chi\rangle = \sum_{\alpha=1}^\chi s_\alpha |u_\alpha\rangle_A |v_\alpha\rangle_B$ and discarded weight $\epsilon = \sum_{\alpha=\chi+1}^r s_\alpha^2$. Then:

1. **(Eckart–Young optimality)** For every state $|\phi\rangle \in \mathcal{H}_A \otimes \mathcal{H}_B$ of Schmidt rank at most $\chi$ (coefficient matrix $M$ with $\operatorname{rank}(M) \le \chi$),

$$
\||\psi\rangle - |\phi\rangle\|^2 = \|C - M\|_F^2 \ge \||\psi\rangle - |\tilde{\psi}_\chi\rangle\|^2 = \epsilon = \sum_{\alpha=\chi+1}^r s_\alpha^2.
$$

2. **(Normalized truncation metrics)** If $\epsilon < 1$, the normalized state $|\hat{\psi}_\chi\rangle = |\tilde{\psi}_\chi\rangle / \sqrt{1 - \epsilon}$ maximizes $|\langle\psi|\hat{\phi}\rangle|^2$ and minimizes $\||\psi\rangle - |\hat{\phi}\rangle\|^2$ among all unit states $|\hat{\phi}\rangle$ of Schmidt rank $\le \chi$, achieving

$$
\left|\langle\psi|\hat{\psi}_\chi\rangle\right|^2 = 1 - \epsilon, \qquad \||\psi\rangle - |\hat{\psi}_\chi\rangle\|^2 = 2 - 2\sqrt{1 - \epsilon}.
$$

:::proof

1. Let $M \in \mathbb{C}^{d_A \times d_B}$ have $\operatorname{rank}(M) = k \le \chi$, and let $W = \operatorname{im}(M) \subseteq \mathbb{C}^{d_A}$ ($\dim W = k$). Let $P_W$ be the orthogonal projection onto $W$ (L09) and $P_{W^\perp} = I_{d_A} - P_W$ be the orthogonal projection onto $W^\perp$, which has dimension $d_A - k \ge d_A - \chi$. Because $P_W M = M$ and $P_{W^\perp} M = 0$, every column $j$ of $C - M$ splits orthogonally into $(P_W C - M)_{\cdot,j} \in W$ and $(P_{W^\perp} C)_{\cdot,j} \in W^\perp$. By the Pythagorean theorem summed over columns,

$$
\|C - M\|_F^2 = \|P_W C - M\|_F^2 + \|P_{W^\perp} C\|_F^2 \ge \|P_{W^\perp} C\|_F^2 = \operatorname{Tr}\!\left(C^\dagger P_{W^\perp} C\right) = \operatorname{Tr}\!\left(P_{W^\perp} C C^\dagger\right).
$$

Extend $\{|u_\alpha\rangle\}_{\alpha=1}^r$ to a complete orthonormal eigenbasis $\{|u_\alpha\rangle\}_{\alpha=1}^{d_A}$ of $\mathbb{C}^{d_A}$ (with $s_\alpha = 0$ for $\alpha > r$), so $C C^\dagger = \sum_{\alpha=1}^{d_A} s_\alpha^2 |u_\alpha\rangle\langle u_\alpha|$. Let $\{|q_j\rangle\}_{j=1}^{d_A-k}$ be an orthonormal basis of $W^\perp$, so $P_{W^\perp} = \sum_{j=1}^{d_A-k} |q_j\rangle\langle q_j|$, and set $p_\alpha = \|P_{W^\perp} |u_\alpha\rangle\|^2 = \sum_{j=1}^{d_A-k} |\langle q_j | u_\alpha \rangle|^2$. Then $0 \le p_\alpha \le \||u_\alpha\rangle\|^2 = 1$ for every $\alpha$, and

$$
\sum_{\alpha=1}^{d_A} p_\alpha = \sum_{j=1}^{d_A-k} \sum_{\alpha=1}^{d_A} |\langle u_\alpha | q_j \rangle|^2 = \sum_{j=1}^{d_A-k} \||q_j\rangle\|^2 = d_A - k \ge d_A - \chi.
$$

Compute $\operatorname{Tr}(P_{W^\perp} C C^\dagger) = \sum_{\alpha=1}^{d_A} s_\alpha^2 p_\alpha$. Using $s_\alpha^2 \ge s_\chi^2$ for $1 \le \alpha \le \chi$ and $s_\alpha^2 \le s_\chi^2$ for $\chi + 1 \le \alpha \le d_A$ (together with $p_\alpha \ge 0$ and $1 - p_\alpha \ge 0$), we obtain

$$
\sum_{\alpha=1}^{d_A} s_\alpha^2 p_\alpha - \sum_{\alpha=\chi+1}^{d_A} s_\alpha^2 = \sum_{\alpha=1}^\chi s_\alpha^2 p_\alpha - \sum_{\alpha=\chi+1}^{d_A} s_\alpha^2 (1 - p_\alpha) \ge s_\chi^2 \left(\sum_{\alpha=1}^\chi p_\alpha - \sum_{\alpha=\chi+1}^{d_A} (1 - p_\alpha)\right) = s_\chi^2 \left(\sum_{\alpha=1}^{d_A} p_\alpha - (d_A - \chi)\right) \ge 0.
$$

Therefore $\|C - M\|_F^2 \ge \sum_{\alpha=\chi+1}^r s_\alpha^2 = \epsilon$. Conversely, $|\psi\rangle - |\tilde{\psi}_\chi\rangle = \sum_{\alpha=\chi+1}^r s_\alpha |u_\alpha\rangle_A |v_\alpha\rangle_B$ has squared norm $\sum_{\alpha=\chi+1}^r s_\alpha^2 = \epsilon$, attaining the bound.

2. For any unit vector $|\hat{\phi}\rangle$ of Schmidt rank $\le \chi$, set $|\phi\rangle = \langle\hat{\phi}|\psi\rangle |\hat{\phi}\rangle$, which also has Schmidt rank $\le \chi$. Since $|\psi\rangle - |\phi\rangle$ is orthogonal to $|\hat{\phi}\rangle$, the Pythagorean theorem gives $1 = \||\psi\rangle\|^2 = |\langle\hat{\phi}|\psi\rangle|^2 + \||\psi\rangle - |\phi\rangle\|^2$. Applying part 1 to $|\phi\rangle$ yields $|\langle\psi|\hat{\phi}\rangle|^2 = 1 - \||\psi\rangle - |\phi\rangle\|^2 \le 1 - \epsilon$, and consequently

$$
\||\psi\rangle - |\hat{\phi}\rangle\|^2 = 2 - 2\operatorname{Re}\langle\psi|\hat{\phi}\rangle \ge 2 - 2|\langle\psi|\hat{\phi}\rangle| \ge 2 - 2\sqrt{1-\epsilon}.
$$

For $|\hat{\psi}_\chi\rangle = |\tilde{\psi}_\chi\rangle / \sqrt{1-\epsilon}$, $\||\tilde{\psi}_\chi\rangle\|^2 = \sum_{\alpha=1}^\chi s_\alpha^2 = 1 - \epsilon$, so $\||\hat{\psi}_\chi\rangle\| = 1$, $\langle\psi|\hat{\psi}_\chi\rangle = \frac{1}{\sqrt{1-\epsilon}}\sum_{\alpha=1}^\chi s_\alpha^2 = \sqrt{1-\epsilon}$, $|\langle\psi|\hat{\psi}_\chi\rangle|^2 = 1 - \epsilon$, and $\||\psi\rangle - |\hat{\psi}_\chi\rangle\|^2 = 2 - 2\sqrt{1-\epsilon}$, attaining both optima. $\square$

:::

:::

Local unitaries on $A$ and $B$ change Schmidt vectors but preserve singular values; a gate crossing the cut can change them, and the singular spectrum may also change when the partition changes, so always name the cut. Writing $C = U \operatorname{diag}(s) V^\dagger$, the columns of $U$ are left Schmidt vectors, the coordinatewise conjugates of the columns of $V$ are right Schmidt vectors, the singular values $s$ are amplitudes, and their squares are the reduced-state eigenvalues. For $C = \operatorname{diag}(\sqrt{3}/2, 1/2)$, the state is $(\sqrt{3}/2)|00\rangle + (1/2)|11\rangle$ and the weights are $3/4, 1/4$.`
  },

  'L66-matrix-product-quantum-states': {
    theory: String.raw`### Physical and virtual indices

A general $N$-site pure state with local dimension $d$ has $d^N$ complex amplitudes. When entanglement across contiguous cuts is bounded, an open-boundary matrix product state (MPS) replaces that exponential coefficient array with a chain of $N$ order-$3$ tensors. Virtual indices are summed when neighboring tensors are contracted; they are not additional physical qubits.

:::definition Open-Boundary Matrix Product State (MPS)

Let $N \ge 2$ and let each site $j \in \{1, \dots, N\}$ have local computational basis $\{|i_j\rangle\}_{i_j=0}^{d-1}$ of dimension $d \ge 2$. Given **bond dimensions** $\chi_0, \chi_1, \dots, \chi_N \ge 1$ with boundary constraints $\chi_0 = \chi_N = 1$, an **open-boundary MPS** assigns to each site $j$ and local index $i_j \in \{0,\dots,d-1\}$ a matrix $A^{[j] i_j} \in \mathbb{C}^{\chi_{j-1} \times \chi_j}$, representing the state

$$
|\psi\rangle = \sum_{i_1,\dots,i_N=0}^{d-1} \psi_{i_1\cdots i_N} |i_1 \cdots i_N\rangle, \qquad \psi_{i_1\cdots i_N} = A^{[1] i_1} A^{[2] i_2} \cdots A^{[N] i_N}.
$$

Because $\chi_0 = \chi_N = 1$, the matrix product evaluates to a $1 \times 1$ scalar amplitude.

:::

### Why a bond limits entanglement

Cutting a single virtual bond $\ell$ between sites $\ell$ and $\ell+1$ limits both the Schmidt rank and the bipartite entanglement entropy across that cut. Increasing a bond dimension increases representational capacity; it does not itself create entanglement in an unchanged state.

:::theorem Bond-Dimension Bound on Schmidt Rank and Entropy

Let $|\psi\rangle \in (\mathbb{C}^d)^{\otimes N}$ be a normalized open-boundary MPS with bond dimensions $(\chi_0, \dots, \chi_N)$. For every cut $\ell \in \{1, \dots, N-1\}$ partitioning the chain into $A = \{1,\dots,\ell\}$ and $B = \{\ell+1,\dots,N\}$, the Schmidt rank $r_\ell$ and von Neumann entanglement entropy $S(\rho_A)$ satisfy

$$
r_\ell \le \min\!\left(\chi_\ell,\, d^\ell,\, d^{N-\ell}\right), \qquad S(\rho_A) \le \log_2 r_\ell \le \log_2 \min\!\left(\chi_\ell,\, d^\ell,\, d^{N-\ell}\right) \le \log_2 \chi_\ell.
$$

:::proof

For each virtual index $\alpha \in \{1, \dots, \chi_\ell\}$ on bond $\ell$, define the left and right block vectors

$$
|\phi_\alpha^L\rangle = \sum_{i_1,\dots,i_\ell=0}^{d-1} \left(A^{[1] i_1} \cdots A^{[\ell] i_\ell}\right)_{1,\alpha} |i_1 \cdots i_\ell\rangle \in (\mathbb{C}^d)^{\otimes \ell}, \qquad |\phi_\alpha^R\rangle = \sum_{i_{\ell+1},\dots,i_N=0}^{d-1} \left(A^{[\ell+1] i_{\ell+1}} \cdots A^{[N] i_N}\right)_{\alpha,1} |i_{\ell+1} \cdots i_N\rangle \in (\mathbb{C}^d)^{\otimes (N-\ell)}.
$$

Expanding the matrix product between $A^{[\ell] i_\ell}$ and $A^{[\ell+1] i_{\ell+1}}$ over $\alpha \in \{1, \dots, \chi_\ell\}$ gives

$$
|\psi\rangle = \sum_{\alpha=1}^{\chi_\ell} |\phi_\alpha^L\rangle \otimes |\phi_\alpha^R\rangle.
$$

Let $C \in \mathbb{C}^{d^\ell \times d^{N-\ell}}$ be the coefficient matrix of $|\psi\rangle$ across $A|B$. Writing each vector as a column, we have $C = \sum_{\alpha=1}^{\chi_\ell} \phi_\alpha^L (\phi_\alpha^R)^\mathsf T = L R$, where $L \in \mathbb{C}^{d^\ell \times \chi_\ell}$ has columns $\phi_\alpha^L$ and $R \in \mathbb{C}^{\chi_\ell \times d^{N-\ell}}$ has rows $(\phi_\alpha^R)^\mathsf T$. Because matrix rank is at most the smaller matrix dimension (L05) and $\operatorname{rank}(LR) \le \min(\operatorname{rank}(L), \operatorname{rank}(R))$, we obtain

$$
r_\ell = \operatorname{rank}(C) \le \chi_\ell, \qquad r_\ell = \operatorname{rank}(C) \le \min\!\left(d^\ell,\, d^{N-\ell}\right),
$$

so $r_\ell \le \min(\chi_\ell, d^\ell, d^{N-\ell})$. By Theorem 2 of L65, $S(\rho_A) \le \log_2 r_\ell$ (equality holds when all $r_\ell$ reduced-state eigenvalues are uniform, $1/r_\ell$). Monotonicity of $\log_2$ immediately yields $S(\rho_A) \le \log_2 \min(\chi_\ell, d^\ell, d^{N-\ell}) \le \log_2 \chi_\ell$. $\square$

:::

:::

For uniform interior bond dimension $\chi$, storing the MPS requires $\sum_{j=1}^N d\chi_{j-1}\chi_j = O(Nd\chi^2)$ scalars. This estimate is useful only if the required accuracy is achievable at that $\chi$; exact bond dimensions of a generic state grow exponentially with $N$, so MPS is not an efficient description of every state.

### Gauge freedom and contractions

Inserting invertible matrices across virtual bonds modifies adjacent tensors while leaving every physical amplitude unchanged. Choosing isometric gauges yields canonical forms whose center tensor directly exposes the Schmidt spectrum across the active cut. Compute norms and local expectation values by contracting transfer tensors along the chain instead of expanding all $d^N$ amplitudes.

:::definition Bond Gauge Transformation and Canonical Gauges

A **bond gauge transformation** applies invertible matrices $G_j \in \mathrm{GL}(\chi_j, \mathbb{C})$ for $1 \le j < N$ (with $G_0 = G_N = (1)$) via

$$
\tilde{A}^{[j] i_j} = G_{j-1}^{-1} A^{[j] i_j} G_j \qquad (1 \le j \le N,\; 0 \le i_j < d).
$$

A site tensor $A^{[j]}$ is **left-canonical** (left-isometric) if $\sum_{i=0}^{d-1} (A^{[j] i})^\dagger A^{[j] i} = I_{\chi_j}$, and **right-canonical** (right-isometric) if $\sum_{i=0}^{d-1} B^{[j] i} (B^{[j] i})^\dagger = I_{\chi_{j-1}}$. An MPS is in **mixed-canonical form centered at site $k$** if sites $1, \dots, k-1$ are left-canonical and sites $k+1, \dots, N$ are right-canonical.

:::

:::theorem Gauge Invariance and Exact Canonical MPS Construction

1. Every bond gauge transformation preserves all physical amplitudes $\psi_{i_1\cdots i_N}$.
2. Every state $|\psi\rangle \in (\mathbb{C}^d)^{\otimes N}$ admits an exact left-canonical MPS representation on sites $1, \dots, N-1$ whose bond dimensions equal the exact Schmidt ranks $\chi_\ell = r_\ell \le \min(d^\ell, d^{N-\ell})$ across every cut $\ell = 1, \dots, N-1$.

:::proof

1. By associativity of matrix multiplication, adjacent inverse pairs cancel identically:

$$
\tilde{A}^{[1] i_1} \tilde{A}^{[2] i_2} \cdots \tilde{A}^{[N] i_N} = G_0^{-1} A^{[1] i_1} (G_1 G_1^{-1}) A^{[2] i_2} (G_2 G_2^{-1}) \cdots (G_{N-1} G_{N-1}^{-1}) A^{[N] i_N} G_N = A^{[1] i_1} A^{[2] i_2} \cdots A^{[N] i_N}.
$$

2. We construct the tensors inductively from left to right. For $j = 1$, reshape $\psi_{i_1\cdots i_N}$ into a $d \times d^{N-1}$ matrix $C^{(0)}$ with row $i_1$ and column $(i_2,\dots,i_N)$. Take its thin SVD (L87) keeping only the $\chi_1 = \operatorname{rank}(C^{(0)}) = r_1$ strictly positive singular values: $C^{(0)} = U_1 S_1 V_1^\dagger$ with $U_1 \in \mathbb{C}^{d \times \chi_1}$ satisfying $U_1^\dagger U_1 = I_{\chi_1}$. Define $(A^{[1] i_1})_{1,\alpha_1} = (U_1)_{i_1, \alpha_1}$ and set $R^{(1)} = S_1 V_1^\dagger \in \mathbb{C}^{\chi_1 \times d^{N-1}}$. Then $\sum_{i_1} (A^{[1] i_1})^\dagger A^{[1] i_1} = U_1^\dagger U_1 = I_{\chi_1}$, and the left block vectors $|L_{\alpha_1}\rangle = \sum_{i_1} (U_1)_{i_1,\alpha_1}|i_1\rangle$ are orthonormal.

Inductively, suppose after step $j-1 < N-1$ we have constructed left-canonical tensors $A^{[1]}, \dots, A^{[j-1]}$ whose left block vectors $\{|L_{\alpha_{j-1}}\rangle\}_{\alpha_{j-1}=1}^{\chi_{j-1}}$ are orthonormal in $(\mathbb{C}^d)^{\otimes (j-1)}$, together with a remainder matrix $R^{(j-1)} \in \mathbb{C}^{\chi_{j-1} \times d^{N-j+1}}$ of full row rank $\chi_{j-1} = r_{j-1}$ satisfying $|\psi\rangle = \sum_{\alpha_{j-1}, i_j, \dots, i_N} R^{(j-1)}_{\alpha_{j-1}, (i_j\cdots i_N)} |L_{\alpha_{j-1}}\rangle |i_j\cdots i_N\rangle$. Reshape $R^{(j-1)}$ into a $(\chi_{j-1} d) \times d^{N-j}$ matrix $\tilde{C}^{(j)}$ with row $(\alpha_{j-1}, i_j)$ and column $(i_{j+1},\dots,i_N)$. Because $\{|L_{\alpha_{j-1}}\rangle \otimes |i_j\rangle\}$ is an orthonormal set of size $\chi_{j-1} d$ spanning the left support of $|\psi\rangle$, the matrix $\tilde{C}^{(j)}$ has the exact same nonzero singular values and rank as the full bipartition matrix across cut $j|(j+1)$, namely $\chi_j = \operatorname{rank}(\tilde{C}^{(j)}) = r_j \le \min(d^j, d^{N-j})$. Take the thin SVD $\tilde{C}^{(j)} = U_j S_j V_j^\dagger$ keeping these $\chi_j$ positive singular values ($U_j^\dagger U_j = I_{\chi_j}$), set $(A^{[j] i_j})_{\alpha_{j-1},\alpha_j} = (U_j)_{(\alpha_{j-1}, i_j), \alpha_j}$, and set $R^{(j)} = S_j V_j^\dagger \in \mathbb{C}^{\chi_j \times d^{N-j}}$. Then

$$
\sum_{i_j=0}^{d-1} (A^{[j] i_j})^\dagger A^{[j] i_j} = U_j^\dagger U_j = I_{\chi_j},
$$

and the new left block vectors $|L_{\alpha_j}\rangle = \sum_{\alpha_{j-1}, i_j} (U_j)_{(\alpha_{j-1}, i_j), \alpha_j} |L_{\alpha_{j-1}}\rangle |i_j\rangle$ are orthonormal because $U_j$ has orthonormal columns in an orthonormal basis. At $j = N$, define $(A^{[N] i_N})_{\alpha_{N-1}, 1} = R^{(N-1)}_{\alpha_{N-1}, i_N}$, completing the exact MPS factorization. $\square$

:::

:::

### Choosing a simulation representation

Product states need bond dimension one. A GHZ state needs dimension two across any nontrivial contiguous cut, despite involving arbitrarily many sites. Many generic highly entangled states require much larger bonds. The cut entropy and discarded singular weight are diagnostics; neither total qubit count nor a single bond bound proves a full simulation will remain cheap.`
  },

  'L67-tebd-quantum-time-evolution': {
    theory: String.raw`### Split a nearest-neighbor Hamiltonian

Time-evolving block decimation (TEBD) simulates $e^{-iHt}|\psi\rangle$ for a one-dimensional nearest-neighbor Hamiltonian $H = \sum_{j=1}^{N-1} h_{j,j+1}$, where each $h_{j,j+1}$ is a Hermitian operator acting nontrivially only on sites $j$ and $j+1$. Grouping odd and even bonds separates $H$ into two sums of mutually commuting two-site terms. Nonlocal interactions require a different decomposition or additional handling.

:::definition Even–Odd Splitting and Second-Order Suzuki–Trotter Propagator

For $H = \sum_{j=1}^{N-1} h_{j,j+1}$, define the **odd-bond** and **even-bond** sub-Hamiltonians

$$
H_o = \sum_{\substack{1 \le j \le N-1 \\ j\text{ odd}}} h_{j,j+1}, \qquad H_e = \sum_{\substack{1 \le j \le N-1 \\ j\text{ even}}} h_{j,j+1},
$$

so $H = H_o + H_e$. Because distinct terms within $H_o$ (and likewise within $H_e$) act on disjoint site pairs, they commute pairwise, and $e^{-i H_o \Delta t} = \prod_{j\text{ odd}} e^{-i h_{j,j+1}\Delta t}$ and $e^{-i H_e \Delta t} = \prod_{j\text{ even}} e^{-i h_{j,j+1}\Delta t}$ factor into layers of parallel two-site unitary gates. Define the **symmetric second-order Suzuki–Trotter step**

$$
U_2(\Delta t) = e^{-i H_e \Delta t / 2}\, e^{-i H_o \Delta t}\, e^{-i H_e \Delta t / 2}.
$$

:::

Here $e^{tM} = \sum_{k=0}^\infty \frac{t^k}{k!} M^k$ denotes the finite-dimensional matrix exponential, which satisfies $\frac{d}{dt} e^{tM} = M e^{tM} = e^{tM} M$ and produces unitary operators ($\|e^{-iKt}\| = 1$ in operator norm) whenever $K = K^\dagger$.

:::theorem Second-Order Suzuki–Trotter Error Bound

Let $A = -i H_e$ and $B = -i H_o$ be anti-Hermitian operators on a finite-dimensional Hilbert space. For every step size $\Delta t \ge 0$, the single-step splitting error satisfies

$$
\left\|e^{-i H \Delta t} - U_2(\Delta t)\right\| \le C_2 \Delta t^3 + C_3 \Delta t^4,
$$

where $C_2 = \frac{1}{8}\|[A, [A, B]]\| + \frac{1}{12}\|[B, [B, A]]\|$ and $C_3 = \frac{1}{24}\|A\|\|[B,[B,A]]\| + \frac{1}{48}\|A\|^2\|[A,B]\|$. Consequently, for fixed total time $T > 0$ split into $r$ steps of size $\Delta t = T/r$ (with $\Delta t \le \tau$), the accumulated product-formula error before truncation satisfies

$$
\left\|e^{-i H T} - U_2(\Delta t)^r\right\| \le C T \Delta t^2
$$

for $C = C_2 + C_3 \tau$.

:::proof

For $s \ge 0$, write $F(s) = e^{sA/2} e^{sB} e^{sA/2}$ and $U_{\mathrm{ex}}(s) = e^{s(A+B)}$, both of which are unitary because $A, B, A+B$ are anti-Hermitian. Differentiating $F(s)$ via the product rule gives

$$
F'(s) = \frac{1}{2}A F(s) + e^{sA/2} B e^{sB} e^{sA/2} + F(s)\frac{1}{2}A = \bigl(A + B + \Delta(s)\bigr) F(s),
$$

where $\Delta(s) := F'(s) F(s)^{-1} - (A+B)$ simplifies, using $e^{sA/2} A e^{-sA/2} = A$, to

$$
\Delta(s) = \bigl(e^{sA/2} B e^{-sA/2} - B\bigr) + \frac{1}{2}\Bigl(e^{sA/2}\bigl(e^{sB} A e^{-sB} - A\bigr)e^{-sA/2}\Bigr) =: g_1(s) + g_2(s).
$$

By Duhamel's identity, $\frac{d}{ds}\bigl(e^{(t-s)(A+B)} F(s)\bigr) = e^{(t-s)(A+B)}\bigl(F'(s) - (A+B)F(s)\bigr) = e^{(t-s)(A+B)}\Delta(s)F(s)$. Integrating from $s = 0$ to $s = t = \Delta t$ (with $F(0) = I$) and taking the operator norm (using $\|e^{(t-s)(A+B)}\| = \|F(s)\| = 1$) gives

$$
\left\|U_2(\Delta t) - e^{-iH\Delta t}\right\| = \left\|\int_0^{\Delta t} e^{(\Delta t - s)(A+B)} \Delta(s) F(s)\,ds\right\| \le \int_0^{\Delta t} \|\Delta(s)\|\,ds.
$$

Define the conjugation map $\Phi_X(u)(Y) = e^{uX} Y e^{-uX}$, which preserves operator norm when $X$ is anti-Hermitian and satisfies $\frac{d}{du}\Phi_X(u)(Y) = \Phi_X(u)([X, Y])$. Let $h(s) = \Phi_B(s)(A) - A$. Then:

1. $g_1(0) = 0$, $g_1'(s) = \frac{1}{2}\Phi_A(s/2)([A,B])$, $g_1'(0) = \frac{1}{2}[A,B]$, and $g_1''(s) = \frac{1}{4}\Phi_A(s/2)([A,[A,B]])$, so $\|g_1''(u)\| = \frac{1}{4}\|[A,[A,B]]\|$.
2. $h(0) = 0$, $h'(s) = \Phi_B(s)([B,A]) = -\Phi_B(s)([A,B])$, $h'(0) = -[A,B]$, and $h''(s) = \Phi_B(s)([B,[B,A]])$. For $g_2(s) = \frac{1}{2}\Phi_A(s/2)(h(s))$, we have $g_2(0) = 0$,

$$
g_2'(s) = \frac{1}{4}\Phi_A(s/2)([A, h(s)]) + \frac{1}{2}\Phi_A(s/2)(h'(s)), \qquad g_2'(0) = -\frac{1}{2}[A,B],
$$

and

$$
g_2''(s) = \frac{1}{8}\Phi_A(s/2)([A,[A,h(s)]]) + \frac{1}{2}\Phi_A(s/2)([A, h'(s)]) + \frac{1}{2}\Phi_A(s/2)(h''(s)).
$$

Crucially, $\Delta(0) = g_1(0) + g_2(0) = 0$ and $\Delta'(0) = g_1'(0) + g_2'(0) = \frac{1}{2}[A,B] - \frac{1}{2}[A,B] = 0$, canceling all $O(\Delta t^2)$ error. Moreover, $\|h(u)\| = \left\|\int_0^u h'(v)\,dv\right\| \le u\|[A,B]\|$ and $h'(u) = -[A,B] + \int_0^u h''(v)\,dv$ gives $\|[A, h'(u)]\| \le \|[A,[A,B]]\| + 2\|A\| u \|[B,[B,A]]\|$ (since $\|[A, Y]\| \le 2\|A\|\|Y\|$). Bounding each term of $\Delta''(u) = g_1''(u) + g_2''(u)$ yields

$$
\|\Delta''(u)\| \le \frac{3}{4}\|[A,[A,B]]\| + \frac{1}{2}\|[B,[B,A]]\| + u\left(\|A\|\|[B,[B,A]]\| + \frac{1}{2}\|A\|^2\|[A,B]\|\right).
$$

By Taylor's integral remainder for $\Delta(0) = \Delta'(0) = 0$, $\Delta(s) = \int_0^s (s-u)\Delta''(u)\,du$. Integrating $\int_0^{\Delta t}\int_0^s (s-u)\,du\,ds = \frac{\Delta t^3}{6}$ and $\int_0^{\Delta t}\int_0^s (s-u)u\,du\,ds = \frac{\Delta t^4}{24}$ gives $\|e^{-iH\Delta t} - U_2(\Delta t)\| \le C_2 \Delta t^3 + C_3 \Delta t^4$.

Finally, because $U_{\mathrm{ex}} = e^{-iH\Delta t}$ and $U_2 = U_2(\Delta t)$ are unitary ($\|U_{\mathrm{ex}}\| = \|U_2\| = 1$), the telescoping identity over $r$ steps yields

$$
\left\|e^{-iHT} - U_2(\Delta t)^r\right\| = \left\|\sum_{k=0}^{r-1} U_{\mathrm{ex}}^{r-1-k}(U_{\mathrm{ex}} - U_2)U_2^k\right\| \le r \left\|U_{\mathrm{ex}} - U_2\right\| \le r(C_2 + C_3 \tau)\Delta t^3 = C T \Delta t^2,
$$

since $r \Delta t = T$. $\square$

:::

:::

### A two-site update

Each gate in $U_2(\Delta t)$ acts on two neighboring sites $(j, j+1)$. Bringing the MPS into mixed-canonical form centered at that bond ensures the reshaped two-site matrix carries exact Schmidt weights.

:::definition Canonical Two-Site Gate Update

Given an MPS in mixed-canonical form across bond $(j, j+1)$ (left-canonical on $1,\dots,j-1$, right-canonical on $j+2,\dots,N$), contract the two active site tensors (absorbing the bond weights) into $\Theta_{\alpha i_j i_{j+1} \beta}$ and apply the two-site unitary gate $g \in \mathrm{U}(d^2)$ on physical indices $(i_j, i_{j+1})$:

$$
\Theta'_{\alpha, i'_j, i'_{j+1}, \beta} = \sum_{i_j, i_{j+1}=0}^{d-1} g_{(i'_j, i'_{j+1}), (i_j, i_{j+1})}\,\Theta_{\alpha, i_j, i_{j+1}, \beta}.
$$

Reshape $\Theta'$ into a matrix of size $(\chi_{j-1}d) \times (d\chi_{j+1})$ with row index $(\alpha, i'_j)$ and column index $(i'_{j+1}, \beta)$ and take its SVD $\Theta' = \sum_{a=1}^R s_a U_{(\alpha, i'_j), a} V^\dagger_{a, (i'_{j+1}, \beta)}$.

:::

Because $g$ can generate entanglement across bond $j$, the exact rank $R$ can exceed the previous bond dimension $\chi_j$.

### Compress with a measured loss

Outside a canonical gauge, singular values of an arbitrary two-site tensor need not equal the physical Schmidt coefficients across that cut. In mixed-canonical form, however, the left and right environment bases are orthonormal, so the singular values $s_a$ of $\Theta'$ are literally the Schmidt coefficients of the post-gate state.

:::definition Local SVD Truncation and Discarded Weight

Retaining the top $\chi$ singular values ($1 \le \chi \le R$) of the canonical two-site SVD produces the truncated unnormalized state $|\tilde{\phi}\rangle$ with **local discarded weight**

$$
\epsilon = \sum_{a > \chi} s_a^2,
$$

and (when $\epsilon < 1$) the normalized state $|\hat{\phi}\rangle = |\tilde{\phi}\rangle / \sqrt{1 - \epsilon}$, splitting $U$ and $\operatorname{diag}(s_1,\dots,s_\chi) V^\dagger$ back into left- and right-canonical tensors around the next active bond.

:::

:::theorem Accumulated Truncation Error Under Sequential Two-Site Updates

Starting from a unit MPS $|\psi_0\rangle$, perform $K$ sequential two-site unitary gates $U_1, \dots, U_K$ followed after each gate $m$ by canonical SVD truncation with discarded weight $\epsilon_m < 1$. Let $|\psi_K^{\mathrm{exact}}\rangle = U_K \cdots U_1 |\psi_0\rangle$ be the untruncated state, let $|\tilde{\psi}_K\rangle$ be the unnormalized truncated state (if no renormalization is applied), and let $|\hat{\psi}_K\rangle$ be the renormalized truncated state (if renormalized after each truncation). Then:

$$
\||\psi_K^{\mathrm{exact}}\rangle - |\tilde{\psi}_K\rangle\| \le \sum_{m=1}^K \sqrt{\epsilon_m}, \qquad \||\psi_K^{\mathrm{exact}}\rangle - |\hat{\psi}_K\rangle\| \le \delta_K := \sum_{m=1}^K \sqrt{2 - 2\sqrt{1 - \epsilon_m}} \le \sum_{m=1}^K \sqrt{2\epsilon_m},
$$

and the overlap with the renormalized state satisfies $\operatorname{Re}\langle\psi_K^{\mathrm{exact}}|\hat{\psi}_K\rangle \ge 1 - \frac{1}{2}\delta_K^2$.

:::proof

We treat both variants by induction on the step index $m = 0, \dots, K$, starting from $|\psi_0^{\mathrm{exact}}\rangle = |\tilde{\psi}_0\rangle = |\hat{\psi}_0\rangle = |\psi_0\rangle$ (error $0$ at $m = 0$).

First consider the unnormalized sequence $|\tilde{\psi}_m\rangle$. Because the left environment $\{|L_\alpha\rangle\}$ ($1,\dots,j-1$) and right environment $\{|R_\beta\rangle\}$ ($j+2,\dots,N$) are orthonormal in mixed-canonical form, $\{|L_\alpha\rangle \otimes |i'_j\rangle\}$ and $\{|i'_{j+1}\rangle \otimes |R_\beta\rangle\}$ form orthonormal product bases on the left and right halves of the cut. Hence the SVD of $\Theta'$ computes the exact Schmidt decomposition of $|\tilde{\phi}_m\rangle := U_m |\tilde{\psi}_{m-1}\rangle$ across that cut, and discarding singular values $a > \chi$ incurs Hilbert-space error $\||\tilde{\phi}_m\rangle - |\tilde{\psi}_m\rangle\| = \sqrt{\sum_{a>\chi} s_{m,a}^2} = \sqrt{\epsilon_m}$ (where $\epsilon_m$ is the squared norm lost at step $m$). Using the triangle inequality and unitarity of $U_m$ ($\|U_m v\| = \|v\|$),

$$
\||\psi_m^{\mathrm{exact}}\rangle - |\tilde{\psi}_m\rangle\| \le \|U_m(|\psi_{m-1}^{\mathrm{exact}}\rangle - |\tilde{\psi}_{m-1}\rangle)\| + \||\tilde{\phi}_m\rangle - |\tilde{\psi}_m\rangle\| = \||\psi_{m-1}^{\mathrm{exact}}\rangle - |\tilde{\psi}_{m-1}\rangle\| + \sqrt{\epsilon_m}.
$$

Inducting from $m = 0$ to $K$ yields $\||\psi_K^{\mathrm{exact}}\rangle - |\tilde{\psi}_K\rangle\| \le \sum_{m=1}^K \sqrt{\epsilon_m}$.

Now consider the renormalized sequence $|\hat{\psi}_m\rangle$, where $|\phi_m\rangle := U_m |\hat{\psi}_{m-1}\rangle$ is a unit vector at every step $m$. By Theorem 3 (part 2) of L65 applied to the Schmidt decomposition of $|\phi_m\rangle$, the renormalized truncated state $|\hat{\psi}_m\rangle$ satisfies

$$
\||\phi_m\rangle - |\hat{\psi}_m\rangle\| = \sqrt{2 - 2\sqrt{1 - \epsilon_m}} = \sqrt{\frac{2\epsilon_m}{1 + \sqrt{1 - \epsilon_m}}} \le \sqrt{2\epsilon_m}.
$$

Again by the triangle inequality and unitarity of $U_m$,

$$
\||\psi_m^{\mathrm{exact}}\rangle - |\hat{\psi}_m\rangle\| \le \|U_m(|\psi_{m-1}^{\mathrm{exact}}\rangle - |\hat{\psi}_{m-1}\rangle)\| + \||\phi_m\rangle - |\hat{\psi}_m\rangle\| = \||\psi_{m-1}^{\mathrm{exact}}\rangle - |\hat{\psi}_{m-1}\rangle\| + \sqrt{2 - 2\sqrt{1 - \epsilon_m}},
$$

so induction gives $\||\psi_K^{\mathrm{exact}}\rangle - |\hat{\psi}_K\rangle\| \le \delta_K$. Finally, since both $|\psi_K^{\mathrm{exact}}\rangle$ and $|\hat{\psi}_K\rangle$ are unit vectors, expanding the squared distance $2 - 2\operatorname{Re}\langle\psi_K^{\mathrm{exact}}|\hat{\psi}_K\rangle = \||\psi_K^{\mathrm{exact}}\rangle - |\hat{\psi}_K\rangle\|^2 \le \delta_K^2$ yields $\operatorname{Re}\langle\psi_K^{\mathrm{exact}}|\hat{\psi}_K\rangle \ge 1 - \frac{1}{2}\delta_K^2$. $\square$

:::

:::

### Two convergence studies

At a sufficiently large bond cap, halve the time step to test product-formula convergence. At a sufficiently small time step, increase the bond cap or tighten the cutoff to test truncation convergence. A smaller time step alone does not guarantee better results at fixed bond dimension, because it also changes the number of truncations $K$: accumulated discarded weights are useful diagnostics but are not automatically the final observable error or infidelity, since worst-case norm errors accumulate via $\sum_m \sqrt{\epsilon_m}$ rather than $\sum_m \epsilon_m$.

For fixed local dimension, the dense local SVD often gives a cost scaling cubically in the bond dimension, $O(d^3 \chi^3)$. Entanglement growth after a quench can force the bond dimension upward, limiting accessible times even in one dimension.`
  },

  'L68-dmrg-quantum-ground-states': {
    theory: String.raw`### The variational objective

The density-matrix renormalization group (DMRG) searches for the lowest-energy state of a many-body Hamiltonian $H$ inside an MPS family of bounded bond dimension. The variational bound applies to the energy of the actual normalized trial state; uncontrolled approximate contractions or inaccurate energy reporting can obscure it.

:::definition Rayleigh Quotient and MPS Variational Family

Let $H = H^\dagger$ be a Hermitian Hamiltonian on $(\mathbb{C}^d)^{\otimes N}$ with eigenvalues $E_0 \le E_1 \le \dots \le E_{D-1}$ ($D = d^N$). For any nonzero vector $|\psi\rangle \in (\mathbb{C}^d)^{\otimes N}$, define its **Rayleigh quotient** (variational energy) and **energy variance** (for unit $|\psi\rangle$) by

$$
E(|\psi\rangle) = \frac{\langle\psi| H |\psi\rangle}{\langle\psi|\psi\rangle}, \qquad \operatorname{Var}_H(|\psi\rangle) = \langle\psi| H^2 |\psi\rangle - \langle\psi| H |\psi\rangle^2.
$$

Given a bond-dimension cap $\chi \ge 1$, the **MPS variational family** $\mathcal{M}_\chi \subset (\mathbb{C}^d)^{\otimes N}$ is the set of all open-boundary MPS states with $\chi_j \le \chi$ on every bond.

:::

:::theorem Rayleigh–Ritz Variational Principle and Variance Criterion

Let $H = H^\dagger$ have ground-state energy $E_0$. Then:

1. For every nonzero vector $|\psi\rangle \in (\mathbb{C}^d)^{\otimes N}$, $E(|\psi\rangle) \ge E_0$, with equality if and only if $H|\psi\rangle = E_0|\psi\rangle$.
2. For every unit vector $|\psi\rangle$, $\operatorname{Var}_H(|\psi\rangle) = \|(H - E(|\psi\rangle)I)|\psi\rangle\|^2 \ge 0$, so $\operatorname{Var}_H(|\psi\rangle) = 0$ if and only if $|\psi\rangle$ is an eigenstate of $H$ (not necessarily the ground state).

:::proof

1. By the spectral theorem for Hermitian matrices, choose an orthonormal eigenbasis $\{|\phi_n\rangle\}_{n=0}^{D-1}$ of $(\mathbb{C}^d)^{\otimes N}$ with $H|\phi_n\rangle = E_n |\phi_n\rangle$ ($E_0 \le E_1 \le \dots \le E_{D-1}$). Expand $|\psi\rangle = \sum_{n=0}^{D-1} c_n |\phi_n\rangle$. Then $\langle\psi|\psi\rangle = \sum_{n=0}^{D-1} |c_n|^2 > 0$ and

$$
\langle\psi| H |\psi\rangle - E_0 \langle\psi|\psi\rangle = \sum_{n=0}^{D-1} (E_n - E_0)|c_n|^2 \ge 0,
$$

because $E_n - E_0 \ge 0$ and $|c_n|^2 \ge 0$ for every $n$. Dividing by $\langle\psi|\psi\rangle$ yields $E(|\psi\rangle) \ge E_0$. Equality holds iff $\sum_n (E_n - E_0)|c_n|^2 = 0$, which forces $c_n = 0$ for all $n$ with $E_n > E_0$, i.e., $|\psi\rangle$ lies in the $E_0$-eigenspace and $H|\psi\rangle = E_0|\psi\rangle$.

2. Let $\bar{E} = E(|\psi\rangle) = \langle\psi|H|\psi\rangle$ for a unit vector $|\psi\rangle$. Because $H = H^\dagger$ and $\bar{E} \in \mathbb{R}$, the operator $H - \bar{E}I$ is Hermitian, so

$$
\|(H - \bar{E}I)|\psi\rangle\|^2 = \langle\psi|(H - \bar{E}I)^2|\psi\rangle = \langle\psi|H^2|\psi\rangle - 2\bar{E}\langle\psi|H|\psi\rangle + \bar{E}^2\langle\psi|\psi\rangle = \langle\psi|H^2|\psi\rangle - \bar{E}^2 = \operatorname{Var}_H(|\psi\rangle).
$$

Hence $\operatorname{Var}_H(|\psi\rangle) \ge 0$, with equality iff $(H - \bar{E}I)|\psi\rangle = 0$, meaning $|\psi\rangle$ is an eigenstate of $H$ with eigenvalue $\bar{E}$—which can be an excited eigenvalue $E_n > E_0$. $\square$

:::

:::

### Freeze the environment, optimize the center

Rather than optimizing all $N$ tensors simultaneously, DMRG freezes all tensors except a single active center tensor $M^{[k]}$ (or pair of neighboring tensors) and contracts the surrounding tensors and Hamiltonian (often represented as a matrix product operator) into a local effective problem. In a canonical gauge, the surrounding basis is orthonormal and no generalized overlap matrix appears; a matrix-free Lanczos solver (L46) can apply the effective operator without storing it densely.

:::definition Canonical Single-Site Embedding and Effective Hamiltonian

Fix site $k \in \{1, \dots, N\}$ and freeze left-canonical tensors $A^{[1]}, \dots, A^{[k-1]}$ and right-canonical tensors $B^{[k+1]}, \dots, B^{[N]}$ (L66). Define the left and right environment vectors

$$
|L_\alpha\rangle = \sum_{i_1,\dots,i_{k-1}=0}^{d-1} \left(A^{[1] i_1}\cdots A^{[k-1] i_{k-1}}\right)_{1,\alpha} |i_1\cdots i_{k-1}\rangle, \qquad |R_\beta\rangle = \sum_{i_{k+1},\dots,i_N=0}^{d-1} \left(B^{[k+1] i_{k+1}}\cdots B^{[N] i_N}\right)_{\beta,1} |i_{k+1}\cdots i_N\rangle,
$$

for $\alpha \in \{1,\dots,\chi_{k-1}\}$ and $\beta \in \{1,\dots,\chi_k\}$ (with $|L_1\rangle$ or $|R_1\rangle$ empty at boundary sites $k=1$ or $k=N$). Let $V_k: \mathbb{C}^{\chi_{k-1} d \chi_k} \to (\mathbb{C}^d)^{\otimes N}$ be the linear **single-site embedding** mapping the flattened coefficient vector $a = (a_{\alpha, i_k, \beta})$ of the center tensor $M^{[k]}$ to

$$
|\psi(a)\rangle = V_k a := \sum_{\alpha=1}^{\chi_{k-1}} \sum_{i_k=0}^{d-1} \sum_{\beta=1}^{\chi_k} a_{\alpha, i_k, \beta}\, |L_\alpha\rangle \otimes |i_k\rangle \otimes |R_\beta\rangle,
$$

and define the **single-site effective Hamiltonian** $H_{\mathrm{eff}}^{(k)} = V_k^\dagger H V_k \in \mathcal{M}_{\chi_{k-1} d \chi_k}(\mathbb{C})$.

:::

:::theorem Reduction to an Orthonormal Local Quadratic Form and Sweep Monotonicity

Let $V_k$ be the single-site embedding in mixed-canonical form at site $k$. Then:

1. **(Isometry)** $V_k^\dagger V_k = I_{\chi_{k-1} d \chi_k}$, so $\|\psi(a)\|^2 = a^\dagger a$ for every $a \in \mathbb{C}^{\chi_{k-1} d \chi_k}$.
2. **(Quadratic form reduction)** $H_{\mathrm{eff}}^{(k)} = V_k^\dagger H V_k$ is Hermitian, and the global Rayleigh quotient collapses to the standard local quadratic form

$$
E(V_k a) = \frac{a^\dagger H_{\mathrm{eff}}^{(k)} a}{a^\dagger a},
$$

whose minimum over $a \neq 0$ equals the smallest eigenvalue of $H_{\mathrm{eff}}^{(k)} a = E a$.
3. **(Exact one-site sweep monotonicity)** Updating $a$ to a ground eigenvector $a^*$ of $H_{\mathrm{eff}}^{(k)}$ satisfies $E(V_k a^*) \le E(V_k a_{\mathrm{old}})$, and shifting the canonical center to site $k \pm 1$ via untruncated QR/SVD preserves $|\psi\rangle$ and $E(|\psi\rangle)$. Hence exact one-site DMRG sweeps produce a nonincreasing energy sequence bounded below by $E_0$.

:::proof

1. We verify $\langle L_\alpha | L_{\alpha'} \rangle = \delta_{\alpha\alpha'}$ by induction on $j = 1, \dots, k-1$. At $j = 1$, $\langle L^{(1)}_{\alpha_1} | L^{(1)}_{\alpha'_1} \rangle = \sum_{i_1} (A^{[1] i_1})^*_{1,\alpha_1} (A^{[1] i_1})_{1,\alpha'_1} = \delta_{\alpha_1,\alpha'_1}$ by left-isometry. Assuming $\langle L^{(j-1)}_{\alpha_{j-1}} | L^{(j-1)}_{\alpha'_{j-1}} \rangle = \delta_{\alpha_{j-1},\alpha'_{j-1}}$, expanding $|L^{(j)}_{\alpha_j}\rangle = \sum_{\alpha_{j-1}, i_j} (A^{[j] i_j})_{\alpha_{j-1},\alpha_j} |L^{(j-1)}_{\alpha_{j-1}}\rangle \otimes |i_j\rangle$ gives

$$
\langle L^{(j)}_{\alpha_j} | L^{(j)}_{\alpha'_j} \rangle = \sum_{\alpha_{j-1}, i_j} (A^{[j] i_j})^*_{\alpha_{j-1},\alpha_j} (A^{[j] i_j})_{\alpha_{j-1},\alpha'_j} = \left(\sum_{i_j=0}^{d-1} (A^{[j] i_j})^\dagger A^{[j] i_j}\right)_{\alpha_j,\alpha'_j} = \delta_{\alpha_j,\alpha'_j}.
$$

Symmetrically, right-isometry $\sum_{i_j} B^{[j] i_j} (B^{[j] i_j})^\dagger = I_{\chi_{j-1}}$ implies $\langle R_\beta | R_{\beta'} \rangle = \delta_{\beta\beta'}$ by induction from $j = N$ down to $k+1$. Because $\{|L_\alpha\rangle \otimes |i_k\rangle \otimes |R_\beta\rangle\}$ is a tensor product of three orthonormal sets, its columns form an orthonormal set in $(\mathbb{C}^d)^{\otimes N}$, meaning $V_k^\dagger V_k = I_{\chi_{k-1} d \chi_k}$ and $\langle V_k a | V_k a \rangle = a^\dagger (V_k^\dagger V_k) a = a^\dagger a$.

2. Since $H = H^\dagger$, $(H_{\mathrm{eff}}^{(k)})^\dagger = (V_k^\dagger H V_k)^\dagger = V_k^\dagger H^\dagger V_k = H_{\mathrm{eff}}^{(k)}$. Substituting $|\psi(a)\rangle = V_k a$ into the Rayleigh quotient and using part 1 yields

$$
E(V_k a) = \frac{\langle V_k a | H | V_k a \rangle}{\langle V_k a | V_k a \rangle} = \frac{a^\dagger (V_k^\dagger H V_k) a}{a^\dagger (V_k^\dagger V_k) a} = \frac{a^\dagger H_{\mathrm{eff}}^{(k)} a}{a^\dagger a}.
$$

Applying Theorem 1 to the Hermitian matrix $H_{\mathrm{eff}}^{(k)}$ on $\mathbb{C}^{\chi_{k-1} d \chi_k}$ proves that the minimum of this quotient over $a \neq 0$ equals its smallest eigenvalue $\lambda_{\min}(H_{\mathrm{eff}}^{(k)})$, attained by any eigenvector solving $H_{\mathrm{eff}}^{(k)} a = \lambda_{\min}(H_{\mathrm{eff}}^{(k)}) a$. (Outside a canonical gauge, $V_k^\dagger V_k = N_k \succ 0$ is generally not the identity, giving the generalized eigenproblem $H_{\mathrm{eff}}^{(k)} a = E N_k a$.)

3. Since $a_{\mathrm{old}} \neq 0$ is in the search space $\mathbb{C}^{\chi_{k-1} d \chi_k}$, $E(V_k a^*) = \lambda_{\min}(H_{\mathrm{eff}}^{(k)}) \le E(V_k a_{\mathrm{old}})$. To shift the canonical center from $k$ to $k+1$, reshape $M^{[k]}_{\alpha, i_k, \beta}$ as a $(\chi_{k-1} d) \times \chi_k$ matrix and factor $M^{[k]} = Q R$ via untruncated thin SVD (or thin QR when full column rank, L87), where $Q \in \mathbb{C}^{(\chi_{k-1}d) \times r}$ satisfies $Q^\dagger Q = I_r$ ($r \le \chi_k$) and $R \in \mathbb{C}^{r \times \chi_k}$. Setting $A^{[k]}_{\mathrm{new}} = Q$ makes site $k$ left-canonical and absorbing $R$ into $M^{[k+1]}_{\mathrm{new}} = R B^{[k+1]}$ preserves every product $M^{[k] i_k} B^{[k+1] i_{k+1}} = A^{[k] i_k}_{\mathrm{new}} M^{[k+1] i_{k+1}}_{\mathrm{new}}$, leaving $|\psi\rangle$ and $E(|\psi\rangle)$ unchanged (and symmetrically for moving $k \to k-1$). By Theorem 1, every energy in the sequence is bounded below by $E_0$. $\square$

:::

:::

### Sweeps and bond growth

Move the canonical center from one end to the other and back, updating environments as you go. One-site updates optimize within the current bond structure. Two-site updates temporarily combine neighboring tensors, optimize them jointly, then split with an SVD; this permits adapting the bond dimension, at the cost of a truncation step. An exact local solve lowers or preserves the energy in its local search space, but subsequent truncation can raise it.

### Convergence is not a certificate of the ground state

The tensor optimization is not jointly convex. Different initial states or symmetry sectors can lead to different stationary results. Track energy changes, local solver residuals, bond dependence, discarded weight, and observables. Because $\operatorname{Var}_H(|\psi\rangle)$ vanishes for every eigenstate, including excited eigenstates, a small variance alone does not prove ground-state convergence.

### A practical benchmark

For a short chain, compare with exact diagonalization and check the same Hamiltonian normalization, boundary conditions, and symmetry sector. Then increase system size gradually. Low-entanglement ground states of many one-dimensional local systems are a favorable setting, but criticality, long-range couplings, and higher-dimensional mappings can require substantially larger bonds.

With left and right basis tensors fixed, $V_k$ embeds the active center coefficients into the full chain, giving $H_{\mathrm{eff}} = V_k^\dagger H V_k$ whose matrix elements contract the Hamiltonian with both environments.`
  },

  'L69-quantifiers-counterexamples': {
    theory: String.raw`### Read the domain first

Every quantified statement specifies both a domain of discourse and a predicate. The statement $\forall n \in \mathbb{Z},\, n^2 \ge n$ ranges over negative integers and zero as well as positive integers. The existential statement $\exists n \in \mathbb{Z},\, n^2 = 4$ needs one witness, such as $n = 2$; that witness tells you nothing about the universal claim that every integer squares to $4$.

:::definition Quantified Predicates, Implication, and Witnesses

Let $D$ be a set (the **domain**) and let $P(x)$ be a proposition-valued **predicate** on $D$.

1. The **universal quantification** $\forall x \in D,\, P(x)$ is true if and only if $P(a)$ is true for every element $a \in D$; equivalently, its failure set $\{x \in D : \neg P(x)\}$ is empty.
2. The **existential quantification** $\exists x \in D,\, P(x)$ is true if and only if there exists at least one element $a \in D$ (called a **witness**) for which $P(a)$ is true; equivalently, $\{x \in D : P(x)\} \neq \varnothing$.
3. A **counterexample** to $\forall x \in D,\, P(x)$ is an element $a \in D$ for which $\neg P(a)$ holds.
4. For propositions $A$ and $B$, the **implication** $A \Rightarrow B$ is false if and only if $A$ is true and $B$ is false; logically, $(A \Rightarrow B) \iff (\neg A \lor B)$.

:::

### Quantifier order is a dependency

Write down who chooses each variable before trying a proof: a variable bound by an inner quantifier may depend on all outer variables, whereas a variable bound by an outer existential quantifier must be fixed once and for all before the inner variables are chosen.

:::theorem Quantifier-Order Strength Asymmetry

For any sets $D_1, D_2$ and any binary predicate $R(x, y)$ on $D_1 \times D_2$,

$$
\bigl(\exists y \in D_2\,\forall x \in D_1:\; R(x,y)\bigr) \;\Longrightarrow\; \bigl(\forall x \in D_1\,\exists y \in D_2:\; R(x,y)\bigr),
$$

whereas the converse implication does not hold in general.

:::proof

Assume $\exists y \in D_2\,\forall x \in D_1:\; R(x,y)$. By definition of $\exists$, there exists a fixed witness $y_0 \in D_2$ such that $\forall x \in D_1:\; R(x, y_0)$. To prove $\forall x \in D_1\,\exists y \in D_2:\; R(x,y)$, let $x \in D_1$ be arbitrary and set $y = y_0 \in D_2$. Since $R(x, y_0)$ holds for every $x \in D_1$, $y_0$ witnesses $\exists y \in D_2:\; R(x, y)$. Because $x \in D_1$ was arbitrary, $\forall x \in D_1\,\exists y \in D_2:\; R(x, y)$ holds.

To refute the converse, exhibit a counterexample: take $D_1 = D_2 = \mathbb{Z}$ and $R(x, y) := (y > x)$. First, $\forall x \in \mathbb{Z}\,\exists y \in \mathbb{Z}:\; y > x$ is true: given any $x \in \mathbb{Z}$, choosing $y = x + 1 \in \mathbb{Z}$ gives $y > x$. Second, $\exists y \in \mathbb{Z}\,\forall x \in \mathbb{Z}:\; y > x$ is false: for every proposed $y \in \mathbb{Z}$, setting $x = y \in \mathbb{Z}$ produces $y \le x$, so $\forall x \in \mathbb{Z}:\; y > x$ fails for every candidate $y$. Thus the stronger reversed claim is false while the weaker order holds. $\square$

:::

:::

### Negate from the outside inward

Negate a universal by exhibiting a failure; negate an existential by ruling out every candidate. Keep the original domains intact when negating quantifiers.

:::theorem Quantifier and Implication Negation Laws

For any domains $D, D_1, D_2$, predicates $P(x)$ on $D$ and $R(x,y)$ on $D_1 \times D_2$, and propositions $A, B$:

1. $\neg\bigl(\forall x \in D,\; P(x)\bigr) \iff \exists x \in D,\; \neg P(x)$.
2. $\neg\bigl(\exists x \in D,\; P(x)\bigr) \iff \forall x \in D,\; \neg P(x)$.
3. $\neg\bigl(\forall x \in D_1\,\exists y \in D_2:\; R(x,y)\bigr) \iff \exists x \in D_1\,\forall y \in D_2:\; \neg R(x,y)$.
4. $\neg(A \Rightarrow B) \iff (A \land \neg B)$.

:::proof

1. By definition, $\forall x \in D,\; P(x)$ holds iff $\{x \in D : \neg P(x)\} = \varnothing$. Therefore $\neg(\forall x \in D,\; P(x))$ holds iff $\{x \in D : \neg P(x)\} \neq \varnothing$, which by definition is $\exists x \in D,\; \neg P(x)$.
2. Applying part 1 to the negated predicate $\neg P(x)$ and using double negation $\neg(\neg P(x)) \iff P(x)$ gives $\neg(\forall x \in D,\; \neg P(x)) \iff \exists x \in D,\; P(x)$. Negating both sides and applying double negation again yields $\neg(\exists x \in D,\; P(x)) \iff \forall x \in D,\; \neg P(x)$.
3. Define $Q(x) := \bigl(\exists y \in D_2:\; R(x,y)\bigr)$. Applying part 1 to $\forall x \in D_1,\; Q(x)$ and then part 2 to $Q(x)$ inside each $x \in D_1$ gives

$$
\neg\bigl(\forall x \in D_1\,\exists y \in D_2:\; R(x,y)\bigr) \iff \exists x \in D_1,\; \neg Q(x) \iff \exists x \in D_1\,\forall y \in D_2:\; \neg R(x,y).
$$

4. By definition, $A \Rightarrow B$ is false if and only if $A$ is true and $B$ is false. Hence $\neg(A \Rightarrow B)$ is true if and only if $A$ is true and $\neg B$ is true, which is the exact truth condition of $A \land \neg B$. (Notice that a case where $A$ is false makes $A \Rightarrow B$ true and therefore cannot refute the implication.) $\square$

:::

:::

### Turn definitions into proof instructions

To prove $A \subseteq B$, take an arbitrary $x \in A$ and derive $x \in B$; to refute $A \subseteq B$, exhibit a counterexample $x \in A \setminus B$ (matching the negation $\exists x,\; x \in A \land x \notin B$ from Theorem 2). To prove set equality $A = B$, prove $x \in A \iff x \in B$ for an arbitrary $x$, or prove both $A \subseteq B$ and $B \subseteq A$.`
  },

  'L70-direct-contrapositive-contradiction': {
    theory: String.raw`### A direct proof opens the hypothesis

To prove $P \Rightarrow Q$ directly, assume $P$ and unpack its definitions to derive $Q$.

:::definition Divisibility, Parity, and Coprimality

For integers $a, b \in \mathbb{Z}$:

1. $a$ **divides** $b$, written $a \mid b$, if $\exists k \in \mathbb{Z}$ such that $b = a k$.
2. An integer $n$ is **even** if $2 \mid n$ (i.e., $n = 2k$ for some $k \in \mathbb{Z}$), and **odd** if $n = 2k + 1$ for some $k \in \mathbb{Z}$.
3. Integers $a, b$ (not both zero) are **coprime** if $\gcd(a, b) = 1$, i.e., no integer $d > 1$ satisfies both $d \mid a$ and $d \mid b$.

:::

:::theorem Transitivity of Divisibility

For all integers $a, b, c \in \mathbb{Z}$, if $a \mid b$ and $b \mid c$, then $a \mid c$.

:::proof

Assume $a \mid b$ and $b \mid c$. By definition of divisibility, there exist witnesses $k \in \mathbb{Z}$ and $\ell \in \mathbb{Z}$ such that $b = a k$ and $c = b \ell$. Substituting $b = ak$ into $c = b\ell$ yields

$$
c = (ak)\ell = a(k\ell).
$$

Since $k, \ell \in \mathbb{Z}$ implies $k\ell \in \mathbb{Z}$, the integer $m = k\ell$ witnesses $\exists m \in \mathbb{Z},\, c = am$, so $a \mid c$. $\square$

:::

:::

### Contraposition starts from failure of the conclusion

When $P$ is awkward to expand directly, assuming $\neg Q$ and proving $\neg P$ is logically identical to proving $P \Rightarrow Q$. By contrast, the converse $Q \Rightarrow P$ is a separate assertion that need not follow.

:::definition Contrapositive, Converse, and Contradiction

Let $P$ and $Q$ be propositions, and let $\bot$ denote a contradiction (any false conjunction $R \land \neg R$).

1. The **contrapositive** of $P \Rightarrow Q$ is $\neg Q \Rightarrow \neg P$.
2. The **converse** of $P \Rightarrow Q$ is $Q \Rightarrow P$.
3. **Proof by contradiction** of $P \Rightarrow Q$ assumes $P \land \neg Q$ and derives $\bot$ (for an unconditional claim $Q$, assume $\neg Q$ and derive $\bot$).

:::

:::theorem Logical Equivalence of Direct Proof, Contraposition, and Contradiction

For any propositions $P$ and $Q$,

$$
(P \Rightarrow Q) \;\iff\; (\neg Q \Rightarrow \neg P) \;\iff\; \bigl((P \land \neg Q) \Rightarrow \bot\bigr),
$$

whereas the converse $Q \Rightarrow P$ is not logically equivalent to $P \Rightarrow Q$.

:::proof

Recall from L69 that $(A \Rightarrow B) \iff (\neg A \lor B)$ and $\neg(P \Rightarrow Q) \iff (P \land \neg Q)$.

1. Setting $A = \neg Q$ and $B = \neg P$ gives

$$
(\neg Q \Rightarrow \neg P) \iff (\neg\neg Q \lor \neg P) \iff (Q \lor \neg P) \iff (\neg P \lor Q) \iff (P \Rightarrow Q).
$$

2. Because $\bot$ is always false, $(X \lor \bot) \iff X$ for every proposition $X$. Taking $X = \neg(P \land \neg Q)$ gives

$$
\bigl((P \land \neg Q) \Rightarrow \bot\bigr) \iff \bigl(\neg(P \land \neg Q) \lor \bot\bigr) \iff \neg(P \land \neg Q) \iff \neg\neg(P \Rightarrow Q) \iff (P \Rightarrow Q).
$$

3. To refute equivalence with the converse, take $P := (4 \mid n)$ and $Q := (2 \mid n)$ for $n \in \mathbb{Z}$. For every $n$, if $n = 4k$ then $n = 2(2k)$, so $P \Rightarrow Q$ holds. However, at $n = 2$, $2 \mid 2$ is true while $4 \mid 2$ is false ($2 = 4k$ has no integer solution), so $Q \Rightarrow P$ fails at $n = 2$. $\square$

:::

:::

:::theorem Parity Lemma for Squares

For every integer $n \in \mathbb{Z}$, if $n^2$ is even, then $n$ is even.

:::proof

By Theorem 2, it suffices to prove the contrapositive: if $n$ is not even, then $n^2$ is not even. Every integer $n$ divided by $2$ leaves remainder $0$ or $1$ ($n = 2k$ or $n = 2k + 1$ for some $k \in \mathbb{Z}$; note that $2m = 2k+1$ implies $2(m-k) = 1$, impossible in $\mathbb{Z}$, so every non-even integer is odd). Assume $n = 2k + 1$ for some $k \in \mathbb{Z}$. Expanding gives

$$
n^2 = (2k+1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1.
$$

Because $2k^2 + 2k \in \mathbb{Z}$, $n^2$ is odd and therefore not even. By contraposition, if $n^2$ is even then $n$ is even. $\square$

:::

:::

### Cases must cover the entire domain

A proof by cases is valid only if the cases exhaust the domain. A residue modulo $3$ is a remainder $0$, $1$, or $2$; two integers with the same remainder differ by a multiple of $3$, and addition and multiplication respect remainders.

:::theorem Divisibility of Three Consecutive Integers by 3

For every integer $n \in \mathbb{Z}$, $3 \mid n(n+1)(n+2)$.

:::proof

By division with remainder $3$, every $n \in \mathbb{Z}$ (including negative integers) can be written uniquely as $n = 3q + r$ with $q \in \mathbb{Z}$ and $r \in \{0, 1, 2\}$. We check the three exhaustive cases:

- **Case $r = 0$:** $n = 3q$, so $n(n+1)(n+2) = 3 \cdot q(n+1)(n+2)$, divisible by $3$.
- **Case $r = 1$:** $n + 2 = 3q + 3 = 3(q+1)$, so $n(n+1)(n+2) = 3 \cdot n(n+1)(q+1)$, divisible by $3$.
- **Case $r = 2$:** $n + 1 = 3q + 3 = 3(q+1)$, so $n(n+1)(n+2) = 3 \cdot n(q+1)(n+2)$, divisible by $3$.

In every case $n(n+1)(n+2)$ is an integer multiple of $3$, so $3 \mid n(n+1)(n+2)$. $\square$

:::

:::

### Contradiction needs an impossible conjunction

A surprising conclusion alone is insufficient for proof by contradiction: you must identify the explicit earlier hypothesis or axiom that is violated.

:::theorem Irrationality of $\sqrt{2}$

There do not exist integers $p, q \in \mathbb{Z}$ with $q \neq 0$ such that $(p/q)^2 = 2$; that is, $\sqrt{2}$ is irrational.

:::proof

Suppose for contradiction that $\sqrt{2} = p/q$ for some integers $p, q$ with $q \neq 0$. Dividing both $p$ and $q$ by $d = \gcd(|p|, |q|) \ge 1$ (and negating both if $q < 0$) yields positive coprime integers $a, b \in \mathbb{Z}_{>0}$ such that $\sqrt{2} = a/b$ and $\gcd(a, b) = 1$ (any common divisor $c > 1$ of $p/d$ and $q/d$ would give a larger common divisor $cd$ of $|p|$ and $|q|$).

Squaring $a/b = \sqrt{2}$ gives $a^2 = 2b^2$. Since $b^2 \in \mathbb{Z}$, $a^2$ is even. By the Parity Lemma (Theorem 3), $a$ is even, so $a = 2k$ for some $k \in \mathbb{Z}$. Substituting into $a^2 = 2b^2$ gives

$$
4k^2 = 2b^2 \implies b^2 = 2k^2.
$$

Thus $b^2$ is even, and applying the Parity Lemma again shows that $b$ is even. Hence $2 \mid a$ and $2 \mid b$, contradicting $\gcd(a, b) = 1$. Therefore no rational representation exists and $\sqrt{2}$ is irrational. $\square$

:::

:::
`
  },

  'L71-induction-recursive-arguments': {
    theory: String.raw`### Prove a family of statements

To prove an infinite family of statements $\{P(n)\}_{n \ge n_0}$ indexed by integers $n \ge n_0$, specify the predicate $P(n)$ and starting index $n_0$ explicitly. The validity of induction rests on the Well-Ordering Principle for the nonnegative integers $\mathbb{Z}_{\ge 0}$.

:::definition Well-Ordering Principle and Inductive Predicate

A set $S \subseteq \mathbb{Z}$ is **well-ordered** if every nonempty subset of $S$ has a least element. The **Well-Ordering Principle (WOP)** states as an axiom of the integers that $\mathbb{Z}_{\ge 0} = \{0, 1, 2, \dots\}$ is well-ordered:

$$
\forall A \subseteq \mathbb{Z}_{\ge 0},\quad A \neq \varnothing \;\Longrightarrow\; \exists m \in A\;\forall a \in A:\; m \le a.
$$

Given $n_0 \in \mathbb{Z}$ and a predicate $P(n)$ on $\{n \in \mathbb{Z} : n \ge n_0\}$, proving $P(n_0)$ is the **base case**, and proving $\forall k \ge n_0,\; (P(k) \Rightarrow P(k+1))$ is the **inductive step** (with $P(k)$ called the **induction hypothesis**).

:::

:::theorem Principle of Ordinary Mathematical Induction

Let $n_0 \in \mathbb{Z}$ and let $P(n)$ be a predicate for all integers $n \ge n_0$. If

1. $P(n_0)$ holds, and
2. for every integer $k \ge n_0$, $P(k) \Rightarrow P(k+1)$,

then $P(n)$ holds for all integers $n \ge n_0$.

:::proof

Suppose for contradiction (L70) that the claim fails, so the counterexample set

$$
C = \{n \in \mathbb{Z} : n \ge n_0 \text{ and } \neg P(n)\}
$$

is nonempty. Define the shifted set $S = \{n - n_0 : n \in C\} \subseteq \mathbb{Z}_{\ge 0}$. Since $C \neq \varnothing$, we have $S \neq \varnothing$. By the Well-Ordering Principle, $S$ has a least element $s_0 \in S$, corresponding to a least counterexample $m = n_0 + s_0 \in C$.

Because $P(n_0)$ holds by hypothesis 1, $n_0 \notin C$, so $m > n_0$ and therefore $m - 1 \ge n_0$. By minimality of $m$ in $C$, $m - 1 \notin C$, which forces $P(m - 1)$ to be true. Applying hypothesis 2 with $k = m - 1 \ge n_0$ yields $P((m-1)+1) = P(m)$, contradicting $m \in C$. Thus $C = \varnothing$, meaning $P(n)$ holds for all $n \ge n_0$. $\square$

:::

:::

### A sum gives a one-step recurrence

Sums defined sequentially satisfy $S_{k+1} = S_k + a_{k+1}$, matching the single-step structure of ordinary induction. The empty sum at $n = 0$ equals $0$.

:::theorem Sum of the First $n$ Odd Positive Integers

For every integer $n \ge 0$, defining $S_n = \sum_{j=1}^n (2j - 1)$ (with $S_0 = 0$) gives $S_n = n^2$.

:::proof

We apply Ordinary Induction (Theorem 1) with $n_0 = 0$ and predicate $P(n) := \bigl(S_n = n^2\bigr)$.

- **Base case ($n = 0$):** By convention for the empty sum, $S_0 = 0 = 0^2$, so $P(0)$ holds.
- **Inductive step:** Let $k \ge 0$ be arbitrary and assume the induction hypothesis $P(k)$, i.e., $S_k = k^2$. By definition of the sum, $S_{k+1}$ splits into the first $k$ terms plus the $(k+1)$-st term:

$$
S_{k+1} = \sum_{j=1}^{k+1} (2j - 1) = S_k + \bigl(2(k+1) - 1\bigr) = k^2 + (2k + 1) = (k+1)^2.
$$

Thus $P(k) \Rightarrow P(k+1)$ holds for all $k \ge 0$. By Theorem 1, $S_n = n^2$ for all $n \ge 0$. $\square$

:::

:::

### Strong induction supplies all earlier cases

For a recurrence using $a_k$ and $a_{k-1}$, or when factoring a composite integer $n = ab$ with $2 \le a, b < n$, the step needs earlier indices beyond just $n - 1$. In strong induction, the step may assume $P(j)$ for every earlier index in the declared range.

:::theorem Principle of Strong Induction

Let $n_0 \in \mathbb{Z}$ and let $P(n)$ be a predicate defined for all integers $n \ge n_0$. Suppose that for every integer $k \ge n_0$,

$$
\bigl(\forall j \in \mathbb{Z},\; n_0 \le j < k \Rightarrow P(j)\bigr) \;\Longrightarrow\; P(k).
$$

(Equivalently, $P(n_0)$ holds and for all $k \ge n_0$, $\bigl(\bigwedge_{j=n_0}^k P(j)\bigr) \Rightarrow P(k+1)$.) Then $P(n)$ holds for all integers $n \ge n_0$.

:::proof

We derive Strong Induction from Ordinary Induction (Theorem 1)—and hence from the Well-Ordering Principle—by applying Theorem 1 to the cumulative predicate

$$
Q(k) \;:=\; \bigl(\forall j \in \mathbb{Z},\; n_0 \le j \le k \Rightarrow P(j)\bigr) \qquad (k \ge n_0).
$$

- **Base case ($k = n_0$):** At $k = n_0$, there is no integer $j$ satisfying $n_0 \le j < n_0$, so the antecedent $\forall j \in \mathbb{Z},\; (n_0 \le j < n_0 \Rightarrow P(j))$ is vacuously true (L69). The strong-induction hypothesis at $k = n_0$ therefore gives $P(n_0)$. Since the only integer $j$ with $n_0 \le j \le n_0$ is $j = n_0$, $Q(n_0)$ holds.
- **Inductive step:** Let $k \ge n_0$ be arbitrary and assume $Q(k)$, so $P(j)$ holds for every integer $j$ with $n_0 \le j \le k$—equivalently, $n_0 \le j < k+1$. Applying the strong-induction hypothesis at index $k+1 \ge n_0$ yields $P(k+1)$. Combining $Q(k)$ with $P(k+1)$ establishes $P(j)$ for all integers $n_0 \le j \le k+1$, which is $Q(k+1)$.

By Ordinary Induction (Theorem 1), $Q(n)$ holds for every $n \ge n_0$. Taking $j = n$ in $Q(n)$ shows that $P(n)$ holds for every $n \ge n_0$. $\square$

:::

:::

### Look for a gap at the first step

An inductive step proved only under the assumption $k \ge 2$ does not take $P(1)$ to $P(2)$. For instance, in a two-step recurrence $a_{n+2} = a_{n+1} + a_n$, computing $a_2$ from $a_1$ and $a_0$ requires checking both base cases $P(0)$ and $P(1)$ before invoking the step for $k \ge 1$. Always verify the very first transition from the base case(s) before treating the general algebra as complete.`
  },

  'L72-invariants-termination': {
    theory: String.raw`### State what remains true

A loop computes by repeatedly transforming program variables while a guard condition remains true. Proving an algorithm correct splits into two obligations: establishing what remains true on every iteration (partial correctness), and proving that the loop eventually halts (termination).

:::definition Deterministic Loop, Loop Invariant, and Termination Variant

Model a while-loop as a state machine $(Q, Q_0, G, \delta)$ with state space $Q$, initial states $Q_0 \subseteq Q$, guard predicate $G: Q \to \{\mathrm{true}, \mathrm{false}\}$, and transition map $\delta: \{q \in Q : G(q)\} \to Q$. An execution from $q_0 \in Q_0$ produces states $q_{t+1} = \delta(q_t)$ while $G(q_t)$ holds, terminating at step $T$ if $G(q_T)$ is false.

1. A predicate $I(q)$ on $Q$ is a **loop invariant** if:
   - **(Initialization)** $I(q_0)$ holds for every $q_0 \in Q_0$.
   - **(Maintenance)** $\forall q \in Q,\; \bigl(I(q) \land G(q)\bigr) \Rightarrow I(\delta(q))$.
2. A function $v: \{q \in Q : I(q)\} \to \mathbb{Z}_{\ge 0}$ is a **termination variant** (or ranking function) if whenever $I(q) \land G(q)$ holds, $v(\delta(q)) < v(q)$ (equivalently $v(\delta(q)) \le v(q) - 1$).

:::

### Correctness and termination

An invariant can hold forever even if a loop never stops. To establish termination, exhibit a nonnegative integer variant that decreases strictly on every iteration: by the Well-Ordering Principle (L71), there is no infinite strictly descending sequence of nonnegative integers. A positive real number that halves forever does not provide the same guarantee.

:::theorem Total Correctness via Loop Invariant and Integer Variant

Let $(Q, Q_0, G, \delta)$ be a deterministic loop with invariant $I(q)$, termination variant $v$, and desired postcondition $P(q)$ satisfying the exit condition

$$
\forall q \in Q,\quad \bigl(I(q) \land \neg G(q)\bigr) \;\Longrightarrow\; P(q).
$$

Then for every initial state $q_0 \in Q_0$, the loop terminates in at most $v(q_0)$ iterations at a state $q_T$ satisfying $P(q_T)$.

:::proof

Fix $q_0 \in Q_0$. First prove by ordinary induction on $t \in \mathbb{Z}_{\ge 0}$ (L71) that if the loop executes at least $t$ steps (so states $q_0, q_1, \dots, q_t$ are reached), then $I(q_t)$ holds and $v(q_t) \le v(q_0) - t$:

- **Base case ($t = 0$):** Since $q_0 \in Q_0$, Initialization gives $I(q_0)$, and $v(q_0) \le v(q_0) - 0$.
- **Inductive step:** Suppose the loop reaches step $t + 1$, so $q_t$ exists, $G(q_t)$ is true, and $q_{t+1} = \delta(q_t)$. By the induction hypothesis, $I(q_t)$ holds and $v(q_t) \le v(q_0) - t$. Because $I(q_t) \land G(q_t)$ holds, Maintenance yields $I(q_{t+1})$ and the variant condition yields $v(q_{t+1}) \le v(q_t) - 1 \le v(q_0) - (t + 1)$.

Now suppose for contradiction that the loop runs for at least $v(q_0) + 1$ steps. Applying the inductive claim at $t = v(q_0) + 1$ shows $I(q_t)$ holds and $v(q_t) \le v(q_0) - (v(q_0) + 1) = -1$, contradicting $v(q_t) \in \mathbb{Z}_{\ge 0}$ (equivalently, the set of variant values along an infinite execution would be a nonempty subset of $\mathbb{Z}_{\ge 0}$ with no least element, contradicting Well-Ordering).

Therefore the loop must terminate at some finite step $T \le v(q_0)$ where $G(q_T)$ is false. By the inductive claim at $t = T$, $I(q_T)$ holds, so $I(q_T) \land \neg G(q_T)$ holds. The exit condition immediately delivers $P(q_T)$. $\square$

:::

:::

### Euclid preserves the common divisors

The Euclidean algorithm computes $\gcd(a_0, b_0)$ for $a_0, b_0 \in \mathbb{Z}_{\ge 0}$ (not both zero) by repeatedly replacing $(a, b)$ with $(b, a \bmod b)$ while $b > 0$.

:::definition Common Divisors and Greatest Common Divisor

For integers $a, b \in \mathbb{Z}$ not both zero, define the set of positive **common divisors** $\operatorname{CD}(a, b) = \{d \in \mathbb{Z}_{>0} : d \mid a \text{ and } d \mid b\}$, and define the **greatest common divisor** $\gcd(a, b) = \max \operatorname{CD}(a, b)$. (Since $1 \in \operatorname{CD}(a,b)$ and every $d \in \operatorname{CD}(a,b)$ satisfies $d \le \max(|a|, |b|)$, $\operatorname{CD}(a,b)$ is finite and nonempty; in particular, for $a > 0$, $\operatorname{CD}(a, 0) = \{d \in \mathbb{Z}_{>0} : d \mid a\}$, so $\gcd(a, 0) = a$.)

:::

:::theorem Euclidean GCD Invariance, Termination, and Total Correctness

Initialize $(a, b) = (a_0, b_0) \in \mathbb{Z}_{\ge 0}^2$ with $(a_0, b_0) \neq (0, 0)$. While $b > 0$, write $a = qb + r$ with $q, r \in \mathbb{Z}$ and $0 \le r < b$, and update $(a, b) \leftarrow (b, r)$. Then the loop terminates in at most $b_0$ iterations and exits with $a = \gcd(a_0, b_0)$.

:::proof

First justify the division step for $a \in \mathbb{Z}_{\ge 0}$ and $b \in \mathbb{Z}_{>0}$: the set $S = \{a - kb : k \in \mathbb{Z},\; a - kb \ge 0\} \subseteq \mathbb{Z}_{\ge 0}$ is nonempty (since $a \in S$ at $k = 0$), so by Well-Ordering (L71) it has a least element $r = a - qb \ge 0$. If $r \ge b$, then $r - b = a - (q+1)b \ge 0$ would belong to $S$ and be strictly smaller than $r$, contradicting minimality. Hence $0 \le r < b$ and $a = qb + r$.

Define the loop guard $G(a,b) := (b > 0)$, the loop invariant

$$
I(a, b) \;:=\; \Bigl(a, b \in \mathbb{Z}_{\ge 0} \;\land\; (a,b) \neq (0,0) \;\land\; \operatorname{CD}(a,b) = \operatorname{CD}(a_0, b_0)\Bigr),
$$

and the termination variant $v(a, b) = b$. We verify the conditions of Theorem 1:

1. **Initialization:** At $(a_0, b_0)$, the preconditions give $a_0, b_0 \in \mathbb{Z}_{\ge 0}$, $(a_0, b_0) \neq (0,0)$, and trivially $\operatorname{CD}(a_0, b_0) = \operatorname{CD}(a_0, b_0)$, so $I(a_0, b_0)$ holds.
2. **Maintenance:** Assume $I(a, b)$ and $b > 0$, and let $(a', b') = (b, r)$ where $a = qb + r$ with $0 \le r < b$. Then $a' = b > 0$ and $b' = r \ge 0$, so $a', b' \in \mathbb{Z}_{\ge 0}$ and $(a', b') \neq (0,0)$. Moreover, we show $\operatorname{CD}(a, b) = \operatorname{CD}(b, r)$:
   - If $d \in \operatorname{CD}(a, b)$, then $a = dm$ and $b = dn$ for integers $m, n$, so $r = a - qb = d(m - qn)$, meaning $d \mid r$ and hence $d \in \operatorname{CD}(b, r)$.
   - Conversely, if $d \in \operatorname{CD}(b, r)$, then $b = dn$ and $r = d\ell$ for integers $n, \ell$, so $a = qb + r = d(qn + \ell)$, meaning $d \mid a$ and hence $d \in \operatorname{CD}(a, b)$.
   Thus $\operatorname{CD}(b, r) = \operatorname{CD}(a, b) = \operatorname{CD}(a_0, b_0)$, establishing $I(b, r)$.
3. **Termination variant:** Under $I(a, b) \land (b > 0)$, $v(a, b) = b \in \mathbb{Z}_{\ge 0}$ and $v(b, r) = r < b = v(a, b)$, so $v(\delta(a,b)) \le v(a,b) - 1$.
4. **Exit postcondition:** Whenever $I(a, b) \land \neg(b > 0)$ holds, $b \in \mathbb{Z}_{\ge 0}$ and $b \le 0$ force $b = 0$, while $(a, b) \neq (0,0)$ forces $a > 0$. Consequently,

$$
\gcd(a_0, b_0) = \max \operatorname{CD}(a_0, b_0) = \max \operatorname{CD}(a, 0) = a.
$$

By Theorem 1, the algorithm halts in at most $v(a_0, b_0) = b_0$ steps with $a = \gcd(a_0, b_0)$. $\square$

:::

:::

### Choose an invariant that proves something

For a sum loop over an array $x_0, \dots, x_{n-1}$, the weak invariant “the accumulator is a number” is preserved on every step yet fails to connect the input to the output at exit. The stronger invariant “at the top of iteration $i \in \{0,\dots,n\}$, the accumulator equals $\sum_{j=0}^{i-1} x_j$” matches initialization at $i = 0$ (empty sum $0$) and combines with the exit condition $i = n$ to prove the output equals $\sum_{j=0}^{n-1} x_j$, while $v = n - i$ proves termination.`
  }
};
