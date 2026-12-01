export const EDITION_EIGHT_BATCH_05: Record<string, { theory: string }> = {
  'L49-quantum-observable-estimation-budget': {
    theory: String.raw`### 1. The Exact Sample-Mean Variance

:::definition Pauli Shot Estimator and Sample-Mean Variance

Let $H = c_0 I + \sum_{j=1}^M c_j P_j$ be a Hermitian Pauli expansion on $n$ qubits with real coefficients $c_0, c_1, \dots, c_M \in \mathbb{R}$ and distinct non-identity Pauli observables $P_j \in \mathcal{P}_n \setminus \{I\}$ ($P_j^\dagger = P_j$, $P_j^2 = I$). For a state $|\psi\rangle$ and $N_j \ge 1$ independent projective measurements of $P_j$, let $m_{j,1}, \dots, m_{j,N_j} \in \{+1, -1\}$ be the resulting Born-rule outcomes, let

$$
\hat{P}_j = \frac{1}{N_j} \sum_{k=1}^{N_j} m_{j,k}
$$

be the $j$-th sample mean, and when terms $P_1, \dots, P_M$ are measured in independent batches, define the **independent Pauli estimator**

$$
\hat{H} = c_0 + \sum_{j=1}^M c_j \hat{P}_j, \qquad \sigma_j^2 = \operatorname{Var}(m_{j,k}), \qquad s_j = |c_j| \sigma_j.
$$

:::

:::theorem Exact Variance of Independent Pauli Estimation

For any state $|\psi\rangle$ and any shot counts $N_1, \dots, N_M \ge 1$, each $\hat{P}_j$ and $\hat{H}$ are unbiased ($\mathbb{E}[\hat{P}_j] = \langle P_j \rangle$, $\mathbb{E}[\hat{H}] = \langle H \rangle$), the single-shot variance is $\sigma_j^2 = 1 - \langle P_j \rangle^2 \in [0, 1]$, and

$$
\operatorname{Var}(\hat{P}_j) = \frac{\sigma_j^2}{N_j} = \frac{1 - \langle P_j \rangle^2}{N_j} \le \frac{1}{N_j}, \qquad \operatorname{Var}(\hat{H}) = \sum_{j=1}^M \frac{c_j^2 \sigma_j^2}{N_j}.
$$

:::proof

Because $P_j$ is Hermitian with $P_j^2 = I$, its eigenvalues lie in $\{+1, -1\}$; letting $\Pi_j^\pm = \frac{1}{2}(I \pm P_j)$ denote the spectral projectors onto the $\pm 1$ eigenspaces, the Born rule gives outcome probabilities $p_j^\pm = \langle \psi | \Pi_j^\pm | \psi \rangle = \frac{1}{2}(1 \pm \langle P_j \rangle)$, where $\langle P_j \rangle = \langle \psi | P_j | \psi \rangle \in [-1, 1]$. Hence each single-shot outcome $m_{j,k}$ satisfies

$$
\mathbb{E}[m_{j,k}] = (+1)p_j^+ + (-1)p_j^- = \langle P_j \rangle, \qquad \mathbb{E}[m_{j,k}^2] = (+1)^2 p_j^+ + (-1)^2 p_j^- = 1,
$$

so $\sigma_j^2 = \mathbb{E}[m_{j,k}^2] - (\mathbb{E}[m_{j,k}])^2 = 1 - \langle P_j \rangle^2 \in [0, 1]$. By linearity of expectation, $\mathbb{E}[\hat{P}_j] = N_j^{-1}\sum_{k=1}^{N_j} \mathbb{E}[m_{j,k}] = \langle P_j \rangle$. By independence across the $N_j$ draws of $P_j$, cross-covariances $\operatorname{Cov}(m_{j,k}, m_{j,\ell})$ vanish for $k \neq \ell$, yielding

$$
\operatorname{Var}(\hat{P}_j) = \frac{1}{N_j^2} \sum_{k=1}^{N_j} \operatorname{Var}(m_{j,k}) = \frac{\sigma_j^2}{N_j} = \frac{1 - \langle P_j \rangle^2}{N_j} \le \frac{1}{N_j}.
$$

The identity term $c_0 I$ is deterministic ($\sigma_0 = 0$) and requires zero shots. Because the $M$ batches $\{\hat{P}_j\}_{j=1}^M$ are measured independently, $\mathbb{E}[\hat{H}] = c_0 + \sum_{j=1}^M c_j \langle P_j \rangle = \langle H \rangle$ and $\operatorname{Var}(\hat{H}) = \sum_{j=1}^M c_j^2 \operatorname{Var}(\hat{P}_j) = \sum_{j=1}^M \frac{c_j^2 \sigma_j^2}{N_j}$. $\square$

:::

:::

### 2. Worst-Case Sufficient $1/\epsilon^2$ Budget

:::definition Neyman Allocation and Worst-Case Sufficient Budget

For a fixed total budget $N = \sum_{j=1}^M N_j$ over terms with $s_j = |c_j|\sigma_j$, the continuous **Neyman allocation** assigns $N_j^* = N \frac{s_j}{\sum_{i=1}^M s_i}$ (when $\sum_{i=1}^M s_i > 0$). For a target standard error $\epsilon > 0$, define the state-agnostic **worst-case sufficient budget** (excluding the identity coefficient $c_0$) by

$$
N_{\text{sufficient}} = \left\lceil \frac{1}{\epsilon^2}\left(\sum_{j=1}^M |c_j|\right)^2 \right\rceil.
$$

:::

:::theorem Neyman Variance Lower Bound and Worst-Case $1/\epsilon^2$ Sufficiency

For any positive real shot allocation $N_1, \dots, N_M > 0$ with $\sum_{j=1}^M N_j = N$,

$$
\operatorname{Var}(\hat{H}) = \sum_{j=1}^M \frac{s_j^2}{N_j} \ge \frac{\left(\sum_{j=1}^M s_j\right)^2}{N},
$$

with equality if and only if $N_j \propto s_j$ whenever $\sum_{j=1}^M s_j > 0$. Consequently, the minimum continuous shot budget satisfying $\operatorname{Var}(\hat{H}) \le \epsilon^2$ is

$$
N_{\mathrm{opt}} = \frac{\left(\sum_{j=1}^M |c_j|\sigma_j\right)^2}{\epsilon^2} \le \frac{\left(\sum_{j=1}^M |c_j|\right)^2}{\epsilon^2},
$$

and allocating $N_j \propto |c_j|$ with total budget $N_{\text{sufficient}}$ achieves $\operatorname{Var}(\hat{H}) \le \epsilon^2$ for every quantum state $|\psi\rangle$.

:::proof

Apply the Cauchy–Schwarz inequality to the vectors $u_j = s_j / \sqrt{N_j}$ and $v_j = \sqrt{N_j}$ for $j = 1, \dots, M$:

$$
\left(\sum_{j=1}^M s_j\right)^2 = \left(\sum_{j=1}^M \frac{s_j}{\sqrt{N_j}} \sqrt{N_j}\right)^2 \le \left(\sum_{j=1}^M \frac{s_j^2}{N_j}\right)\left(\sum_{j=1}^M N_j\right) = \operatorname{Var}(\hat{H}) \cdot N.
$$

Dividing by $N > 0$ gives $\operatorname{Var}(\hat{H}) \ge (\sum_{j=1}^M s_j)^2 / N$. Equality in Cauchy–Schwarz holds if and only if $u$ and $v$ are linearly dependent; when $\sum_{j=1}^M s_j > 0$, this requires $s_j / \sqrt{N_j} = \lambda \sqrt{N_j}$ for a constant $\lambda > 0$ independent of $j$, equivalently $N_j = \lambda^{-1} s_j \propto s_j$. Normalizing $\sum_{j=1}^M N_j = N$ fixes $N_j^* = N s_j / \sum_{i=1}^M s_i$, and setting the optimal variance equal to $\epsilon^2$ yields $N_{\mathrm{opt}} = \epsilon^{-2} (\sum_{j=1}^M s_j)^2$.

Since $\sigma_j \le 1$, we have $s_j = |c_j|\sigma_j \le |c_j|$ and hence $N_{\mathrm{opt}} \le \epsilon^{-2} (\sum_{j=1}^M |c_j|)^2$. For the state-agnostic allocation $N_j = N_{\text{sufficient}} |c_j| / \|c_{\neq I}\|_1$ on terms with $c_j \neq 0$ (where $\|c_{\neq I}\|_1 = \sum_{j=1}^M |c_j|$),

$$
\operatorname{Var}(\hat{H}) = \sum_{j=1}^M \frac{c_j^2 \sigma_j^2}{N_{\text{sufficient}} |c_j| / \|c_{\neq I}\|_1} = \frac{\|c_{\neq I}\|_1}{N_{\text{sufficient}}} \sum_{j=1}^M |c_j|\sigma_j^2 \le \frac{\|c_{\neq I}\|_1^2}{N_{\text{sufficient}}} \le \epsilon^2,
$$

establishing uniform sufficiency across all states $|\psi\rangle$. $\square$

:::

:::

Notice that $N_{\text{sufficient}}$ is an upper bound on the Neyman optimum (not a universal lower bound, since state-dependent $\sigma_j < 1$ requires fewer shots). To additionally guarantee $|\hat{H} - \langle H \rangle| < \epsilon$ with failure probability at most $\delta$ via L91's Hoeffding bound, the budget scales by an extra factor $2\ln(2/\delta)$. Even for target standard error alone, with $\|c_{\neq I}\|_1 = 100$ and $\epsilon = 1.6 \times 10^{-3}$, the worst-case independent budget reaches $\approx 3.9 \times 10^9$ shots ($\sim 45$ days at $10^3\text{ shots/s}$), motivating commuting-clique grouping.`
  },

  'L50-commutation-graphs-clique-covers': {
    theory: String.raw`### 1. The commutation graph

:::definition Commutation Graph, QWC Cliques, and GC Cliques

Given non-identity Pauli observables $V = \{P_1, \dots, P_M\} \subset \mathcal{P}_n \setminus \{I\}$ with binary symplectic representations $u_j = (x_j, z_j) \in \mathbb{F}_2^{2n}$, the **general commutation (GC) graph** is $G = (V, E)$ with edge set

$$
E = \bigl\{ \{P_i, P_j\} : i \neq j,\ \omega(P_i, P_j) = 0 \bigr\},
$$

where $\omega(P_i, P_j) = x_i \cdot z_j + z_i \cdot x_j \bmod 2$ is L18's symplectic product. A subset $C \subseteq V$ is a **GC clique** if $[P_i, P_j] = 0$ for all $P_i, P_j \in C$, and is a **qubitwise commuting (QWC) clique** if on every qubit wire $q \in \{1, \dots, n\}$, all operators in $C$ share at most one non-identity single-qubit Pauli label from $\{X, Y, Z\}$ at position $q$.

:::

:::theorem QWC Containment and Wire-Overlap Parity Characterization

Every QWC clique is a GC clique, whereas a GC clique need not be QWC. Specifically, two Pauli strings $P_i, P_j \in V$ belong to a common GC clique if and only if the number of wires $q$ on which $P_{i,q}$ and $P_{j,q}$ are distinct non-identity Paulis is **even**, and to a common QWC clique if and only if that count is **zero**.

:::proof

By L18, the symplectic inner product splits additively over the $n$ qubit wires:

$$
\omega(P_i, P_j) \equiv \sum_{q=1}^n (x_{i,q} z_{j,q} + z_{i,q} x_{j,q}) \pmod 2.
$$

On wire $q$, let $s_q = x_{i,q} z_{j,q} + z_{i,q} x_{j,q} \bmod 2$. If either $P_{i,q} = I$ or $P_{j,q} = I$, one pair $(x, z)$ is $(0,0)$, so $s_q = 0$. If $P_{i,q} = P_{j,q} \in \{X, Y, Z\}$, then $s_q = 2 x_{i,q} z_{i,q} \equiv 0 \pmod 2$. If $P_{i,q}, P_{j,q} \in \{X, Y, Z\}$ are distinct, checking the unordered pairs $\{X, Y\}$, $\{X, Z\}$, $\{Y, Z\}$ directly gives $s_q = 1 \pmod 2$. Letting $k$ be the number of wires where $P_{i,q}$ and $P_{j,q}$ are distinct non-identity Paulis, we obtain $\omega(P_i, P_j) \equiv k \pmod 2$. Thus $[P_i, P_j] = 0$ iff $k$ is even.

If $C$ is QWC, every pair $P_i, P_j \in C$ has $k = 0$ (which is even), so $[P_i, P_j] = 0$ and $C$ is a GC clique. Conversely, $\{XX, YY, ZZ\}$ has $k = 2$ for every pair, forming a single GC clique that splits into three singleton QWC cliques because $k > 0$. $\square$

:::

:::

Every QWC clique can be diagonalized by single-qubit rotations alone, whereas general GC cliques yield fewer cliques at the cost of an entangling Clifford diagonalization circuit.

### 2. The Minimum Clique Cover Problem

:::definition Clique Cover, Anticommutation Coloring, and Partition Variance

A **clique cover** of $G = (V, E)$ is a collection of cliques $\{C_1, \dots, C_K\}$ satisfying $V = \bigcup_{k=1}^K C_k$; it is a **clique partition** if the cliques are pairwise disjoint. The **anticommutation complement graph** $\overline{G} = (V, \overline{E})$ has edges $\{P_i, P_j\} \in \overline{E} \iff \omega(P_i, P_j) = 1$. Given a clique partition $\{C_k\}_{k=1}^K$ measured independently with $N_k \ge 1$ joint shots on $C_k$, the single-shot covariance of terms $P_i, P_j \in C_k$ is $\operatorname{Cov}(P_i, P_j) = \langle P_i P_j \rangle - \langle P_i \rangle \langle P_j \rangle$.

:::

:::theorem Minimum Clique Cover, Complement Coloring, and Intra-Clique Variance

Let $\theta(G)$ be the minimum number of cliques covering $G$, let $\theta_{\mathrm{part}}(G)$ be the minimum number of cliques partitioning $G$, and let $\chi(\overline{G})$ be the chromatic number of the anticommutation graph $\overline{G}$. Then

$$
\theta(G) = \theta_{\mathrm{part}}(G) = \chi(\overline{G}).
$$

Furthermore, for any clique partition $\{C_k\}_{k=1}^K$ with independent batch counts $N_1, \dots, N_K \ge 1$, the grouped estimator $\hat{H} = c_0 + \sum_{k=1}^K \sum_{P_i \in C_k} c_i \hat{P}_i^{(k)}$ has variance

$$
\operatorname{Var}(\hat{H}) = \sum_{k=1}^K \frac{1}{N_k}\left(\sum_{P_i \in C_k} c_i^2 \operatorname{Var}(P_i) + \sum_{\substack{P_i, P_j \in C_k \\ i \neq j}} c_i c_j \operatorname{Cov}(P_i, P_j)\right).
$$

:::proof

Since every clique partition is a clique cover, $\theta(G) \le \theta_{\mathrm{part}}(G)$. Conversely, given any clique cover $\{C_1, \dots, C_K\}$, assign each vertex $P \in V$ exclusively to the clique $C_k$ of smallest index $k$ containing $P$, producing disjoint subsets $C'_k \subseteq C_k$. Any subset of a clique remains a clique, so discarding empty $C'_k$ yields a clique partition of size at most $K$; hence $\theta_{\mathrm{part}}(G) \le \theta(G)$ and $\theta(G) = \theta_{\mathrm{part}}(G)$.

Next, $C \subseteq V$ is a clique in $G$ (every distinct pair has $\{P_i, P_j\} \in E$) if and only if no pair in $C$ is adjacent in $\overline{G}$ (every pair has $\{P_i, P_j\} \notin \overline{E}$), i.e., $C$ is an independent set in $\overline{G}$. Therefore, partitioning $V$ into $K$ cliques of $G$ is equivalent to partitioning $V$ into $K$ color classes of a proper coloring of $\overline{G}$, proving $\theta_{\mathrm{part}}(G) = \chi(\overline{G})$.

Finally, because distinct cliques $C_k$ are measured on independent shot batches, $\hat{H}_k = \sum_{P_i \in C_k} c_i \hat{P}_i^{(k)}$ are independent and $\operatorname{Var}(\hat{H}) = \sum_{k=1}^K \operatorname{Var}(\hat{H}_k)$. Within clique $k$, each of the $N_k$ i.i.d. joint shots yields $S_{k,t} = \sum_{P_i \in C_k} c_i m_{i,t}^{(k)}$ with variance $\sum_{P_i \in C_k} c_i^2 \operatorname{Var}(P_i) + \sum_{i \neq j} c_i c_j \operatorname{Cov}(P_i, P_j)$, and averaging over $N_k$ independent shots divides this variance by $N_k$. $\square$

:::

:::

Because graph coloring is NP-hard in general, greedy heuristics depend strongly on vertex order and graph structure. Moreover, fewer measurement settings $K$ does not automatically reduce total estimator variance under a fixed shot budget, because correlated terms within a clique contribute cross-covariances $2 c_i c_j \operatorname{Cov}(P_i, P_j)$ that can inflate clique variance when positive.`
  },

  'L51-rotated-cliques-diagonalization-circuits': {
    theory: String.raw`### 1. The Clique Rotation Problem

:::definition Signed Clique Diagonalizer and Parity Decoder

Let $C = \{P_1, \dots, P_k\} \subset \mathcal{P}_n \setminus \{\pm I\}$ be a commuting clique of Hermitian Pauli observables ($P_j^\dagger = P_j$, $[P_i, P_j] = 0$), and let $r \le n$ be the $\mathbb{F}_2$-rank of their binary symplectic labels. A Clifford unitary $U$ **simultaneously diagonalizes** $C$ if there exist sign bits $r_j \in \{0, 1\}$ and $Z$-masks $z_j \in \{0, 1\}^n$ such that

$$
U P_j U^\dagger = (-1)^{r_j} Z^{z_j} \qquad \text{for all } j \in \{1, \dots, k\},
$$

where $Z^{z_j} = \bigotimes_{q=1}^n Z_q^{z_{j,q}}$. Given a computational-basis readout bitstring $b \in \{0, 1\}^n$ measured on $U|\psi\rangle$, the **classical XOR parity decoder** outputs

$$
y_j(b) = (-1)^{r_j + z_j \cdot b \pmod 2}.
$$

:::

:::theorem Simultaneous Clique Diagonalization and Exact Joint Sampling

Every pairwise-commuting Hermitian Pauli clique $C = \{P_1, \dots, P_k\}$ admits a Clifford diagonalizing unitary $U$ reducing each $P_j$ to $(-1)^{r_j} Z^{z_j}$. Measuring $U|\psi\rangle$ in the computational basis yields single-shot decoded outcomes $y_j(b)$ satisfying $\mathbb{E}[y_j(b)] = \langle \psi | P_j | \psi \rangle$ and $\mathbb{E}[y_i(b) y_j(b)] = \langle \psi | P_i P_j | \psi \rangle$, while preserving every multiplicative relation $P_3 = (-1)^s P_1 P_2$ identically as $y_3(b) = (-1)^s y_1(b) y_2(b)$ without extra quantum gates.

:::proof

Choose a maximal $\mathbb{F}_2$-linearly independent subset $\{G_1, \dots, G_r\} \subseteq C$ of binary symplectic labels, so $r$ equals the rank of $C$'s label matrix. Because all $G_a$ mutually commute, their binary labels span an isotropic subspace of $\mathbb{F}_2^{2n}$ (which has dimension at most $n$, since each independent stabilizer generator halves the $2^n$-dimensional Hilbert space), so $r \le n$. By L43's signed Clifford diagonalization procedure, there exists a Clifford unitary $U$ and $r$ distinct pivot wires $p_1, \dots, p_r \in \{1, \dots, n\}$ such that $U G_a U^\dagger = (-1)^{s_a} Z_{p_a}$ with $s_a \in \{0, 1\}$ for $a = 1, \dots, r$.

Every $P_j \in C$ has binary label in the $\mathbb{F}_2$-span of $\{G_1, \dots, G_r\}$, so there exist unique bits $u_{j,a} \in \{0, 1\}$ and a scalar phase $\eta_j \in \{\pm 1, \pm i\}$ such that $P_j = \eta_j \prod_{a=1}^r G_a^{u_{j,a}}$. Since the $G_a$ commute and satisfy $G_a^2 = I$, squaring gives $I = P_j^2 = \eta_j^2 I$, forcing $\eta_j = (-1)^{c_j}$ with $c_j \in \{0, 1\}$. Because conjugation by $U$ is an algebra homomorphism ($U(AB)U^\dagger = (UAU^\dagger)(UBU^\dagger)$),

$$
U P_j U^\dagger = (-1)^{c_j} \prod_{a=1}^r (U G_a U^\dagger)^{u_{j,a}} = (-1)^{c_j + \sum_{a=1}^r u_{j,a} s_a} \prod_{a=1}^r Z_{p_a}^{u_{j,a}} = (-1)^{r_j} Z^{z_j},
$$

where $r_j \equiv c_j + \sum_{a=1}^r u_{j,a} s_a \pmod 2$ and $z_j \in \{0, 1\}^n$ has bit $u_{j,a}$ at wire $p_a$ and $0$ elsewhere.

In the computational basis $\{|b\rangle : b \in \{0, 1\}^n\}$, each basis vector is an eigenstate of $Z^{z_j}$ with eigenvalue $(-1)^{z_j \cdot b}$, so $U P_j U^\dagger = \sum_{b \in \{0,1\}^n} y_j(b) |b\rangle\langle b|$. Drawing $b$ with Born probability $|\langle b | U | \psi \rangle|^2$ therefore gives

$$
\mathbb{E}[y_j(b)] = \sum_{b \in \{0,1\}^n} y_j(b) \langle \psi | U^\dagger | b \rangle\langle b | U | \psi \rangle = \langle \psi | U^\dagger (U P_j U^\dagger) U | \psi \rangle = \langle \psi | P_j | \psi \rangle,
$$

and likewise $y_i(b) y_j(b) = (-1)^{(r_i \oplus r_j) + (z_i \oplus z_j)\cdot b}$ is the eigenvalue of $(U P_i U^\dagger)(U P_j U^\dagger) = U(P_i P_j)U^\dagger$ on $|b\rangle$, giving $\mathbb{E}[y_i(b) y_j(b)] = \langle \psi | P_i P_j | \psi \rangle$. Finally, if $P_3 = (-1)^s P_1 P_2$, homomorphism preservation implies $(-1)^{r_3} Z^{z_3} = (-1)^{s + r_1 + r_2} Z^{z_1 \oplus z_2}$, so $r_3 \equiv s + r_1 + r_2 \pmod 2$ and $z_3 = z_1 \oplus z_2$, whence $y_3(b) = (-1)^s y_1(b) y_2(b)$ holds for every readout $b$. $\square$

:::

:::

### 2. Circuit Synthesis Complexity

:::definition Synthesis, Quantum Gate, and Classical Readout Costs

For a commuting clique of $k$ Pauli terms of binary rank $r \le \min(k, n)$ on $n$ qubits, measure (i) the **classical preprocessing cost** to reduce the $k \times (2n+1)$ signed tableau and extract $U$ and $\{(r_j, z_j)\}_{j=1}^k$, (ii) the **two-qubit gate count** of the synthesized Clifford circuit $U$, and (iii) the **per-shot classical decoding cost** to compute $\{y_j(b)\}_{j=1}^k$.

:::

:::theorem Polynomial Synthesis and Shot-Decoding Complexity

L43's diagonalization algorithm constructs the clique-rotation circuit $U$ and all decoder pairs $\{(r_j, z_j)\}_{j=1}^k$ in $O(k n^2)$ classical bit operations once per clique, using at most $r(n - 1) = O(rn)$ two-qubit CNOT gates (and $O(rn)$ single-qubit Clifford gates) before measurement. Decoding each shot $b \in \{0, 1\}^n$ costs $O(kn)$ bit operations via bitwise AND and parity.

:::proof

Represent the $k$ signed Paulis as $k$ rows storing $2n$ symplectic bits plus a sign bit. L43 executes $r \le \min(k, n)$ pivot steps. At step $a \in \{1, \dots, r\}$, there are $n - a + 1$ active wires not yet chosen as pivots:

1. Selecting an unreduced pivot row and a supported pivot wire $p_a$ scans at most $k$ rows and $n$ wires in $O(k + n)$ operations.
2. Rotating the pivot row's non-identity active wires to $Z$ uses at most $n - a + 1$ single-qubit Clifford gates, and clearing the remaining active wires on the pivot row uses at most $n - a$ gates of the form $\mathrm{CNOT}_{q \to p_a}$. Applying each gate to all $k$ rows updates $O(k)$ bits, costing $O(k(n - a + 1))$ operations at step $a$ and emitting at most $n - a$ two-qubit gates.
3. Since every remaining row commutes with the reduced pivot $\pm Z_{p_a}$, it carries $I$ or $Z$ on wire $p_a$; multiplying every row having $Z_{p_a}$ by the signed pivot row clears wire $p_a$ across all $k$ rows in $O(kn)$ bit operations.

Summing over the $r \le n$ pivot steps gives total two-qubit gate count at most $\sum_{a=1}^r (n - a) = rn - \frac{r(r+1)}{2} \le r(n - 1) = O(rn)$ and total classical preprocessing work $O(k r n) \subseteq O(k n^2)$. After all $r$ steps, each row $j$ directly holds $(r_j, z_j)$, and evaluating $y_j(b) = (-1)^{r_j + z_j \cdot b \pmod 2}$ computes $k$ length-$n$ inner products over $\mathbb{F}_2$ in $O(kn)$ bit operations per shot. $\square$

:::

:::

When comparing QWC vs. GC measurement circuits on noisy hardware, weigh the shot-count gain against the two-qubit gate error added by $U$.`
  },

  'L52-bayesian-adaptive-allocation': {
    theory: String.raw`### 1. The Neyman Optimal Allocation

:::definition Clique Weighted Variance and Marginal Shot Gain

Partition a Hamiltonian's non-identity Pauli terms into $K$ commuting cliques $\{C_1, \dots, C_K\}$ measured on independent batches of shots. A single shot in clique $g$ yields a joint outcome vector $Y_g \in \{+1, -1\}^{|C_g|}$ with covariance matrix $\Sigma_g = \operatorname{Cov}(Y_g)$. Given coefficient vector $c_g$, define the **clique weighted variance**

$$
V_g = c_g^{\mathsf{T}} \Sigma_g c_g = \operatorname{Var}(c_g^{\mathsf{T}} Y_g) \ge 0.
$$

For integer shot counts $N_g \ge 1$, define the **marginal variance reduction** obtained by adding one shot to clique $g$ as

$$
\Delta_g(N_g) = \frac{V_g}{N_g} - \frac{V_g}{N_g + 1} = \frac{V_g}{N_g(N_g + 1)}.
$$

:::

:::theorem Continuous Neyman Allocation and Discrete Greedy Optimality

For fixed batch sizes $N_1, \dots, N_K > 0$ summing to $N$, the aggregate estimator variance $\operatorname{Var}(\hat{H}) = \sum_{g=1}^K \frac{V_g}{N_g}$ is minimized (when $\sum_g \sqrt{V_g} > 0$) if and only if $N_g \propto \sqrt{V_g}$, attaining $\frac{1}{N}\left(\sum_{g=1}^K \sqrt{V_g}\right)^2$. Over integer allocations $N_g \ge 1$ with $\sum_{g=1}^K N_g = N \ge K$, initializing $N_g = 1$ for every $g$ and greedily incrementing $g^* \in \arg\max_g \Delta_g(N_g)$ for $N - K$ steps yields an exact integer minimizer of $\sum_{g=1}^K \frac{V_g}{N_g}$.

:::proof

Because distinct clique batches are drawn independently with settings and shot counts fixed in advance, $\hat{H} = c_0 + \sum_{g=1}^K c_g^{\mathsf{T}} \bar{Y}_g$ has variance $\operatorname{Var}(\hat{H}) = \sum_{g=1}^K \operatorname{Var}(c_g^{\mathsf{T}} \bar{Y}_g) = \sum_{g=1}^K \frac{V_g}{N_g}$. Applying Cauchy–Schwarz as in L49 with $s_g = \sqrt{V_g} \ge 0$ gives

$$
\left(\sum_{g=1}^K \sqrt{V_g}\right)^2 = \left(\sum_{g=1}^K \sqrt{\frac{V_g}{N_g}} \sqrt{N_g}\right)^2 \le \left(\sum_{g=1}^K \frac{V_g}{N_g}\right)\left(\sum_{g=1}^K N_g\right) = N\,\operatorname{Var}(\hat{H}),
$$

with equality iff $\sqrt{V_g / N_g} = \lambda \sqrt{N_g}$ for a constant $\lambda > 0$, i.e., $N_g \propto \sqrt{V_g}$.

For integer allocations $N_g \ge 1$, telescope each objective term using the first differences $\Delta_g(m) = \frac{V_g}{m(m+1)}$:

$$
\frac{V_g}{N_g} = V_g - \sum_{m=1}^{N_g - 1} \Delta_g(m).
$$

Minimizing $\sum_{g=1}^K \frac{V_g}{N_g}$ subject to $\sum_{g=1}^K (N_g - 1) = N - K$ is therefore equivalent to maximizing the sum of $N - K$ gains chosen as prefixes $\{1, \dots, N_g - 1\}$ from the sequences $\{\Delta_g(m)\}_{m \ge 1}$. Because $m(m+1) < (m+1)(m+2)$ and $V_g \ge 0$, each sequence $\Delta_g(1) \ge \Delta_g(2) \ge \cdots \ge 0$ is monotonically non-increasing. Consequently, selecting the $N - K$ largest numbers from the multiset $\{\Delta_g(m) : 1 \le g \le K,\ m \ge 1\}$ automatically takes a valid prefix $1 \le m \le N_g - 1$ in every clique $g$, and greedily picking $\arg\max_g \Delta_g(N_g)$ at each step achieves that exact global maximum. $\square$

:::

:::

### 2. Multi-Round Adaptive Refinement

:::definition Beta-Binomial Variance Regularizer and Two-Stage Adaptive Estimator

For a binary Pauli observable $P_g \in \{\pm 1\}$ with weight $w_g$ and success probability $p_g = (1 + \langle P_g \rangle)/2$, model $p_g$ with conjugate prior $\mathrm{Beta}(\alpha, \beta)$ ($\alpha, \beta > 0$). After observing $k$ outcomes equal to $+1$ in $m$ Stage-1 pilot shots, define the **posterior-predictive weighted variance**

$$
\hat{V}_g = 4 w_g^2 \, \mathbb{E}_{\mathrm{post}}[p_g(1 - p_g)],
$$

where $\mathbb{E}_{\mathrm{post}}$ denotes expectation under the updated posterior. A **two-stage adaptive estimator** selects Stage-2 shot counts $\{N_g^{(2)}\}_{g=1}^K$ using only Stage-1 pilot data and computes the final estimate $\hat{H}^{(2)} = c_0 + \sum_{g=1}^K w_g \bar{Y}_g^{(2)}$ exclusively from fresh independent Stage-2 shots.

:::

:::theorem Beta Conjugacy, Strict Positivity, and Unbiasedness of Two-Stage Allocation

Under $m$ i.i.d. $\operatorname{Bernoulli}(p)$ trials with $k$ $+1$-outcomes and prior $p \sim \mathrm{Beta}(\alpha, \beta)$ ($\alpha, \beta > 0$):

1. The posterior is $\mathrm{Beta}(a, b)$ with $a = \alpha + k$ and $b = \beta + m - k$, and its expected Bernoulli variance satisfies
   $$
   \mathbb{E}_{\mathrm{post}}[p(1 - p)] = \frac{ab}{(a+b)(a+b+1)} = \frac{(\alpha + k)(\beta + m - k)}{(\alpha + \beta + m)(\alpha + \beta + m + 1)} > 0,
   $$
   remaining strictly positive even when $k = 0$ or $k = m$.
2. Conditioning on the Stage-1 history $\mathcal{F}_1$ that determines positive Stage-2 shot counts $N_g^{(2)} \ge 1$, the two-stage estimator $\hat{H}^{(2)}$ is strictly unbiased ($\mathbb{E}[\hat{H}^{(2)}] = \langle H \rangle$) with exact variance $\operatorname{Var}(\hat{H}^{(2)}) = \mathbb{E}\!\left[\sum_{g=1}^K \frac{V_g}{N_g^{(2)}}\right]$.

:::proof

1. The $\mathrm{Beta}(\alpha, \beta)$ prior density on $(0, 1)$ is $\pi(p) = \frac{p^{\alpha - 1}(1 - p)^{\beta - 1}}{B(\alpha, \beta)}$, where $B(\alpha, \beta) = \frac{\Gamma(\alpha)\Gamma(\beta)}{\Gamma(\alpha+\beta)}$. Multiplying by the binomial likelihood $\binom{m}{k} p^k (1-p)^{m-k}$ gives a posterior density proportional to $p^{\alpha + k - 1}(1 - p)^{\beta + m - k - 1}$, whose normalization constant is $B(a, b)$ with $a = \alpha + k$ and $b = \beta + m - k$. Integrating $p(1-p)$ against this posterior and applying $\Gamma(z+1) = z\Gamma(z)$ yields

$$
\mathbb{E}_{\mathrm{post}}[p(1-p)] = \frac{1}{B(a, b)} \int_0^1 p^{(a+1)-1}(1-p)^{(b+1)-1}\,dp = \frac{B(a+1, b+1)}{B(a, b)} = \frac{\Gamma(a+1)\Gamma(b+1)}{\Gamma(a+b+2)} \cdot \frac{\Gamma(a+b)}{\Gamma(a)\Gamma(b)} = \frac{ab}{(a+b)(a+b+1)}.
$$

Because $\alpha, \beta > 0$ and $0 \le k \le m$, we always have $a \ge \alpha > 0$ and $b \ge \beta > 0$, ensuring $\mathbb{E}_{\mathrm{post}}[p(1-p)] > 0$ even if all pilot outcomes agree ($k = 0$ or $k = m$), preventing zero-shot division collapse. Writing the $\pm 1$ Pauli outcome as $Y_g = 2 X_g - 1$ with $X_g \sim \operatorname{Bernoulli}(p_g)$ gives $\operatorname{Var}(w_g Y_g \mid p_g) = 4 w_g^2 p_g(1 - p_g)$, yielding $\hat{V}_g = 4 w_g^2 \mathbb{E}_{\mathrm{post}}[p_g(1 - p_g)]$.

2. Conditional on the Stage-1 outcomes $\mathcal{F}_1$, the Stage-2 allocation $\{N_g^{(2)}\}$ is deterministic and the fresh Stage-2 shots are drawn independently from the fixed quantum state $|\psi\rangle$. Hence $\mathbb{E}[\bar{Y}_g^{(2)} \mid \mathcal{F}_1] = \langle P_g \rangle$ for every $g$, so by the tower law

$$
\mathbb{E}[\hat{H}^{(2)}] = \mathbb{E}\!\left[\mathbb{E}[\hat{H}^{(2)} \mid \mathcal{F}_1]\right] = c_0 + \sum_{g=1}^K w_g \langle P_g \rangle = \langle H \rangle.
$$

Because $\mathbb{E}[\hat{H}^{(2)} \mid \mathcal{F}_1] = \langle H \rangle$ is deterministic (zero variance across $\mathcal{F}_1$), the law of total variance $\operatorname{Var}(\hat{H}^{(2)}) = \mathbb{E}[\operatorname{Var}(\hat{H}^{(2)} \mid \mathcal{F}_1)] + \operatorname{Var}(\mathbb{E}[\hat{H}^{(2)} \mid \mathcal{F}_1])$ yields $\operatorname{Var}(\hat{H}^{(2)}) = \mathbb{E}\!\left[\sum_{g=1}^K \frac{V_g}{N_g^{(2)}}\right]$. By contrast, naively pooling Stage-1 and Stage-2 means into $\frac{m_g \bar{Y}_g^{(1)} + N_g^{(2)} \bar{Y}_g^{(2)}}{m_g + N_g^{(2)}}$ correlates the random denominator $m_g + N_g^{(2)}$ with $\bar{Y}_g^{(1)}$, introducing adaptive selection bias. $\square$

:::

:::

Regularization and finite-pilot uncertainty mean finite-sample adaptive schemes approach rather than saturate the asymptotic Cramér–Rao bound.`
  },

  'L53-mcmc-covariance-integration': {
    theory: String.raw`### Start with the joint measurement

:::definition Conditional Shot Covariance and Epistemic Covariance

Let $Y = (Y_1, \dots, Y_d)^{\mathsf{T}}$ denote the outcome vector of one joint measurement shot of commuting observables under a model parameter $\theta$. Define the **conditional mean vector** $\mu(\theta) = \mathbb{E}[Y \mid \theta]$, the **conditional second-moment matrix** $m_{ij}(\theta) = \mathbb{E}[Y_i Y_j \mid \theta]$, and the **conditional shot covariance matrix** $C(\theta) = \operatorname{Cov}(Y \mid \theta)$ with entries

$$
C_{ij}(\theta) = m_{ij}(\theta) - \mu_i(\theta)\mu_j(\theta).
$$

Given a posterior distribution $\pi(\theta \mid D)$ over $\theta$, define the **posterior mean conditional shot covariance** $\overline{C} = \mathbb{E}_\pi[C(\theta)]$ and the **posterior epistemic covariance** $\Sigma_{\mathrm{ep}} = \operatorname{Cov}_\pi(\mu(\theta))$.

:::

:::theorem Joint Sample-Mean Variance

For $N$ independent joint shots $Y^{(1)}, \dots, Y^{(N)}$ drawn at a fixed parameter $\theta$ and any weight vector $w \in \mathbb{R}^d$, the sample mean $\bar{Y} = N^{-1}\sum_{t=1}^N Y^{(t)}$ satisfies

$$
\operatorname{Var}(w^{\mathsf{T}} \bar{Y} \mid \theta) = \frac{w^{\mathsf{T}} C(\theta) w}{N}.
$$

In particular, for two outcomes $A = Y_1$ and $B = Y_2$ with weights $w = (1, 1)^{\mathsf{T}}$,

$$
\operatorname{Var}(\overline{A+B}) = \frac{\operatorname{Var}(A) + \operatorname{Var}(B) + 2\operatorname{Cov}(A, B)}{N}.
$$

:::proof

Because $Y^{(1)}, \dots, Y^{(N)}$ are i.i.d. conditional on $\theta$, the sample mean $\bar{Y}$ has conditional covariance $\operatorname{Cov}(\bar{Y} \mid \theta) = \frac{1}{N^2}\sum_{t=1}^N \operatorname{Cov}(Y^{(t)} \mid \theta) = \frac{1}{N} C(\theta)$. By bilinearity of covariance,

$$
\operatorname{Var}(w^{\mathsf{T}} \bar{Y} \mid \theta) = \mathbb{E}\!\left[\bigl(w^{\mathsf{T}}(\bar{Y} - \mu(\theta))\bigr)^2 \mid \theta\right] = w^{\mathsf{T}} \operatorname{Cov}(\bar{Y} \mid \theta) w = \frac{w^{\mathsf{T}} C(\theta) w}{N}.
$$

Setting $d = 2$ and $w = (1, 1)^{\mathsf{T}}$ expands $w^{\mathsf{T}} C(\theta) w = C_{11}(\theta) + C_{22}(\theta) + 2 C_{12}(\theta) = \operatorname{Var}(A) + \operatorname{Var}(B) + 2\operatorname{Cov}(A, B)$, giving the stated formula for $\operatorname{Var}(\overline{A+B})$. $\square$

:::

:::

This is a sampling variance conditional on that distribution. It can be estimated from joint shot data. Marginal counts alone do not generally identify the term $\mathbb{E}[AB]$.

### Propagate the posterior draw by draw

If a model gives a posterior for the joint outcome probabilities, compute $\mu_A$ and $\mu_B$ using the same probability draw. For a target $H = w_A \mu_A + w_B \mu_B$, the posterior variance is $w^{\mathsf{T}} \Sigma_{\mathrm{ep}} w$, where $\Sigma_{\mathrm{ep}}$ is the posterior covariance of the means. Compute the same quantity by forming $H$ for every draw and taking its variance. This posterior uncertainty is distinct from the shot covariance in the first formula.

:::theorem Law of Total Covariance for Posterior Predictive Shots

For a future joint shot $Y^*$ drawn conditionally on $\theta \sim \pi(\theta \mid D)$, the posterior predictive covariance decomposes as the sum of the mean conditional shot covariance and the posterior epistemic covariance (AQUIRE Eq. 7):

$$
\operatorname{Cov}(Y^*) = \mathbb{E}_\pi[C(\theta)] + \operatorname{Cov}_\pi(\mu(\theta)) = \overline{C} + \Sigma_{\mathrm{ep}}.
$$

Moreover, for any linear target $H(\theta) = w^{\mathsf{T}} \mu(\theta)$, its posterior variance equals $\operatorname{Var}_\pi(H(\theta)) = w^{\mathsf{T}} \Sigma_{\mathrm{ep}} w$.

:::proof

Let $\bar{\mu} = \mathbb{E}_\pi[\mu(\theta)]$; by the tower rule, $\mathbb{E}[Y^*] = \mathbb{E}_\pi[\mathbb{E}[Y^* \mid \theta]] = \bar{\mu}$. Writing $Y^* - \bar{\mu} = (Y^* - \mu(\theta)) + (\mu(\theta) - \bar{\mu})$, the $(i, j)$ entry of $\operatorname{Cov}(Y^*)$ becomes

$$
\operatorname{Cov}_{ij}(Y^*) = \mathbb{E}_\pi\!\left[\mathbb{E}\!\left[(Y_i^* - \mu_i(\theta) + \mu_i(\theta) - \bar{\mu}_i)(Y_j^* - \mu_j(\theta) + \mu_j(\theta) - \bar{\mu}_j) \mid \theta\right]\right].
$$

Because $\mathbb{E}[Y_i^* - \mu_i(\theta) \mid \theta] = 0$, both cross terms $(Y_i^* - \mu_i(\theta))(\mu_j(\theta) - \bar{\mu}_j)$ and $(\mu_i(\theta) - \bar{\mu}_i)(Y_j^* - \mu_j(\theta))$ vanish under the inner expectation. What remains is

$$
\operatorname{Cov}_{ij}(Y^*) = \mathbb{E}_\pi\!\left[\mathbb{E}[(Y_i^* - \mu_i(\theta))(Y_j^* - \mu_j(\theta)) \mid \theta]\right] + \mathbb{E}_\pi\!\left[(\mu_i(\theta) - \bar{\mu}_i)(\mu_j(\theta) - \bar{\mu}_j)\right] = \overline{C}_{ij} + (\Sigma_{\mathrm{ep}})_{ij}.
$$

Finally, $H(\theta) - \mathbb{E}_\pi[H(\theta)] = w^{\mathsf{T}}(\mu(\theta) - \bar{\mu})$, so squaring and taking $\mathbb{E}_\pi$ gives $\operatorname{Var}_\pi(H(\theta)) = w^{\mathsf{T}} \mathbb{E}_\pi[(\mu(\theta) - \bar{\mu})(\mu(\theta) - \bar{\mu})^{\mathsf{T}}] w = w^{\mathsf{T}} \Sigma_{\mathrm{ep}} w$. $\square$

:::

:::

### Check the precision of the computation

MCMC draws can be autocorrelated. That affects the Monte Carlo error in posterior summaries, such as the variance of $H$ or its quantiles. Examine chain agreement and effective sample size for the summaries you use. A posterior interval also depends on the likelihood and prior. Neither accounting for covariance nor running a longer chain guarantees frequentist coverage or removes hardware bias.

### Conditional shot covariance in AQUIRE

:::definition Metropolis–Hastings Kernel and Effective Sample Size

For the **AQUIRE** (*Adaptive Quantum observable estimation via Bayesian updating and Posterior Covariance integration*) framework, draw parameter vectors $\theta_1, \dots, \theta_B$ via **Metropolis–Hastings MCMC**: from state $\theta$, propose $\theta' \sim q(\cdot \mid \theta)$ and accept $\theta_{b+1} = \theta'$ with probability

$$
\alpha(\theta, \theta') = \min\!\left(1, \frac{\pi(\theta' \mid D) q(\theta \mid \theta')}{\pi(\theta \mid D) q(\theta' \mid \theta)}\right),
$$

setting $\theta_{b+1} = \theta$ on rejection. For a stationary chain summary $f(\theta_b)$ with $\sigma_f^2 = \operatorname{Var}_\pi(f(\theta))$ and lag-$k$ autocorrelation $\rho_k = \operatorname{Cov}(f(\theta_1), f(\theta_{1+k})) / \sigma_f^2$ satisfying $\sum_{k=1}^\infty |\rho_k| < \infty$, define the **Effective Sample Size**

$$
\mathrm{ESS} = \frac{B}{1 + 2\sum_{k \ge 1} \rho_k}.
$$

:::

:::theorem Metropolis–Hastings Stationarity and Autocorrelated Estimator Variance

1. The Metropolis–Hastings transition kernel satisfies detailed balance with respect to $\pi(\cdot \mid D)$, making $\pi(\cdot \mid D)$ stationary.
2. Along a stationary MCMC run of length $B$, the Monte Carlo estimator $\hat{f}_B = \frac{1}{B}\sum_{b=1}^B f(\theta_b)$ (including repeated states after rejections) satisfies

$$
\lim_{B \to \infty} B \operatorname{Var}(\hat{f}_B) = \sigma_f^2 \left(1 + 2 \sum_{k=1}^\infty \rho_k\right), \qquad \text{so} \qquad \operatorname{Var}(\hat{f}_B) \approx \frac{\sigma_f^2}{\mathrm{ESS}}.
$$

:::proof

1. On any pair $\theta \neq \theta'$ with positive target-proposal support, the probability flow from $\theta$ to $\theta'$ under $\pi(\cdot \mid D)$ is

$$
\pi(\theta \mid D) q(\theta' \mid \theta) \alpha(\theta, \theta') = \min\!\bigl(\pi(\theta \mid D) q(\theta' \mid \theta),\; \pi(\theta' \mid D) q(\theta \mid \theta')\bigr).
$$

This expression is symmetric under exchanging $\theta$ and $\theta'$, so detailed balance holds identically; summing or integrating over $\theta$ shows $\pi(\cdot \mid D)$ is invariant by L92.

2. Using stationarity ($\operatorname{Cov}(f(\theta_a), f(\theta_b)) = \sigma_f^2 \rho_{|a-b|}$) to expand $\operatorname{Var}(\hat{f}_B)$ gives

$$
B \operatorname{Var}(\hat{f}_B) = \frac{1}{B} \sum_{a=1}^B \sum_{b=1}^B \sigma_f^2 \rho_{|a-b|} = \sigma_f^2 \left(1 + 2 \sum_{k=1}^{B-1} \left(1 - \frac{k}{B}\right)\rho_k\right),
$$

since exactly $B - k$ ordered pairs $(a, b)$ satisfy $b - a = k$ for $1 \le k \le B - 1$. Defining $\rho_{B,k} = (1 - k/B)\rho_k$ for $k < B$ and $0$ for $k \ge B$, we have $|\rho_{B,k}| \le |\rho_k|$ with $\sum_{k=1}^\infty |\rho_k| < \infty$ and $\rho_{B,k} \to \rho_k$ as $B \to \infty$. By dominated convergence, $B \operatorname{Var}(\hat{f}_B) \to \sigma_f^2(1 + 2\sum_{k=1}^\infty \rho_k)$, giving $\operatorname{Var}(\hat{f}_B) \approx \sigma_f^2 / \mathrm{ESS}$ for large $B$. $\square$

:::

:::

AQUIRE Eq. (7a) integrates $m_{ij}(\theta) - \mu_i(\theta)\mu_j(\theta)$ over the posterior to compute mean conditional shot covariance, while the covariance of $\mu(\theta)$ captures epistemic uncertainty; both sum to total posterior predictive covariance. See [AQUIRE Eq. (7) and Appendix C](https://arxiv.org/html/2605.00682v1).`
  },

  'L54-hardware-noise-systematic-shifts': {
    theory: String.raw`### Estimate both assignment probabilities

:::definition Binary Readout Assignment Channel and Mitigation Estimator

For an effective single-qubit binary readout model with false-positive flip $e_{01} = P(\hat{1} \mid 0)$ and false-negative flip $e_{10} = P(\hat{0} \mid 1)$, define the **assignment matrix**

$$
M = \begin{pmatrix} 1 - e_{01} & e_{10} \\ e_{01} & 1 - e_{10} \end{pmatrix}.
$$

When the true $|1\rangle$-population is $p = \operatorname{Tr}(|1\rangle\langle 1|\rho) \in [0, 1]$, the reported $|1\rangle$-probability is $q = e_{01}(1 - p) + (1 - e_{10})p$, i.e., $(1 - q, q)^{\mathsf{T}} = M(1 - p, p)^{\mathsf{T}}$. Given an empirical reported frequency $\hat{q}$ from $N$ circuit shots and calibrated $(e_{01}, e_{10})$ with $e_{01} + e_{10} \neq 1$, define the **mitigated population estimator**

$$
\hat{p}_{\mathrm{mit}} = \frac{\hat{q} - e_{01}}{1 - e_{01} - e_{10}}.
$$

:::

:::theorem Invertibility, Unbiasedness, and Variance Amplification of Assignment Inversion

The assignment matrix $M$ is invertible if and only if $e_{01} + e_{10} \neq 1$, with $\det(M) = 1 - e_{01} - e_{10}$ and unique solution $p = \frac{q - e_{01}}{1 - e_{01} - e_{10}}$. When $(e_{01}, e_{10})$ are fixed and $\hat{q}$ is the sample mean of $N$ independent reported bits, $\hat{p}_{\mathrm{mit}}$ satisfies $\mathbb{E}[\hat{p}_{\mathrm{mit}}] = p$ and

$$
\operatorname{Var}(\hat{p}_{\mathrm{mit}}) = \frac{\operatorname{Var}(\hat{q})}{(1 - e_{01} - e_{10})^2} = \frac{q(1 - q)}{N (1 - e_{01} - e_{10})^2}.
$$

Near $e_{01} + e_{10} = 1$, $M$ becomes singular and statistical fluctuations blow up by $|1 - e_{01} - e_{10}|^{-1}$; on finite data, outcomes $\hat{q}$ outside the range between $e_{01}$ and $1 - e_{10}$ yield $\hat{p}_{\mathrm{mit}} \notin [0, 1]$.

:::proof

Direct calculation gives $\det(M) = (1 - e_{01})(1 - e_{10}) - e_{01} e_{10} = 1 - e_{01} - e_{10}$. Hence $M$ is invertible iff $1 - e_{01} - e_{10} \neq 0$, in which case

$$
M^{-1} = \frac{1}{1 - e_{01} - e_{10}} \begin{pmatrix} 1 - e_{10} & -e_{10} \\ -e_{01} & 1 - e_{01} \end{pmatrix}.
$$

Extracting the second entry of $M^{-1}(1 - q, q)^{\mathsf{T}}$ yields

$$
p = \frac{-e_{01}(1 - q) + (1 - e_{01})q}{1 - e_{01} - e_{10}} = \frac{q - e_{01}}{1 - e_{01} - e_{10}}.
$$

Because $\mathbb{E}[\hat{q}] = q = e_{01} + (1 - e_{01} - e_{10})p$ and $N\hat{q} \sim \operatorname{Binomial}(N, q)$, linearity gives $\mathbb{E}[\hat{p}_{\mathrm{mit}}] = p$ and scaling by $(1 - e_{01} - e_{10})^{-1}$ multiplies $\operatorname{Var}(\hat{q}) = \frac{q(1-q)}{N}$ by $(1 - e_{01} - e_{10})^{-2}$. Finally, when $e_{01} + e_{10} < 1$, the affine map $\hat{q} \mapsto \frac{\hat{q} - e_{01}}{1 - e_{01} - e_{10}}$ evaluates to $< 0$ whenever $\hat{q} < e_{01}$ and to $> 1$ whenever $\hat{q} > 1 - e_{10}$ (with reversed inequalities when $e_{01} + e_{10} > 1$). $\square$

:::

:::

Prepare $|0\rangle$ repeatedly to calibrate $e_{01}$ and $|1\rangle$ repeatedly to calibrate $e_{10}$, solving for $p$ with separate calibration counts and propagating calibration uncertainty and device drift when appreciable.

### Extrapolate only under a noise-scaling model

:::definition First-Order Zero-Noise Extrapolation (Richardson Extrapolation)

Suppose an observable expectation $E(\lambda)$ varies smoothly with an effective noise-scale factor $\lambda \ge 0$ according to $E(\lambda) = E_0 + c\lambda + R(\lambda)$, where $E_0 = E(0)$ is the ideal noiseless value and $|R(\lambda)| \le C\lambda^2$. Given independent unbiased estimators $\widehat{E}(\lambda_1)$ and $\widehat{E}(\lambda_2)$ at distinct positive noise scales $0 < \lambda_1 < \lambda_2$, the **first-order Richardson extrapolate** is

$$
\widehat{E}_{\mathrm{ZNE}} = \frac{\lambda_2 \widehat{E}(\lambda_1) - \lambda_1 \widehat{E}(\lambda_2)}{\lambda_2 - \lambda_1},
$$

which for $\lambda_1 = 1$ and $\lambda_2 = 2$ specializes to $\widehat{E}_{\mathrm{ZNE}} = 2\widehat{E}(1) - \widehat{E}(2)$.

:::

:::theorem Linear Noise Cancellation and ZNE Variance Amplification

Under $E(\lambda) = E_0 + c\lambda + R(\lambda)$ and independent estimators $\widehat{E}(\lambda_1), \widehat{E}(\lambda_2)$ with $\mathbb{E}[\widehat{E}(\lambda_k)] = E(\lambda_k)$, the linear extrapolate cancels the $O(\lambda)$ error term exactly:

$$
\mathbb{E}[\widehat{E}_{\mathrm{ZNE}}] - E_0 = \frac{\lambda_2 R(\lambda_1) - \lambda_1 R(\lambda_2)}{\lambda_2 - \lambda_1},
$$

while its estimator variance increases to

$$
\operatorname{Var}(\widehat{E}_{\mathrm{ZNE}}) = \frac{\lambda_2^2 \operatorname{Var}(\widehat{E}(\lambda_1)) + \lambda_1^2 \operatorname{Var}(\widehat{E}(\lambda_2))}{(\lambda_2 - \lambda_1)^2},
$$

which equals $4\operatorname{Var}(\widehat{E}(1)) + \operatorname{Var}(\widehat{E}(2))$ at $(\lambda_1, \lambda_2) = (1, 2)$.

:::proof

By linearity of expectation,

$$
\mathbb{E}[\widehat{E}_{\mathrm{ZNE}}] = \frac{\lambda_2 (E_0 + c\lambda_1 + R(\lambda_1)) - \lambda_1 (E_0 + c\lambda_2 + R(\lambda_2))}{\lambda_2 - \lambda_1} = E_0 + \frac{c(\lambda_2\lambda_1 - \lambda_1\lambda_2)}{\lambda_2 - \lambda_1} + \frac{\lambda_2 R(\lambda_1) - \lambda_1 R(\lambda_2)}{\lambda_2 - \lambda_1}.
$$

The linear coefficient $c$ cancels identically, leaving residual bias $\frac{\lambda_2 R(\lambda_1) - \lambda_1 R(\lambda_2)}{\lambda_2 - \lambda_1}$ of order $O(\lambda_1\lambda_2)$. Because $\widehat{E}(\lambda_1)$ and $\widehat{E}(\lambda_2)$ are independent, $\operatorname{Cov}(\widehat{E}(\lambda_1), \widehat{E}(\lambda_2)) = 0$, so

$$
\operatorname{Var}(\widehat{E}_{\mathrm{ZNE}}) = \left(\frac{\lambda_2}{\lambda_2 - \lambda_1}\right)^2 \operatorname{Var}(\widehat{E}(\lambda_1)) + \left(\frac{-\lambda_1}{\lambda_2 - \lambda_1}\right)^2 \operatorname{Var}(\widehat{E}(\lambda_2)).
$$

Substituting $\lambda_1 = 1$ and $\lambda_2 = 2$ gives coefficients $2$ and $-1$, hence variance $4\operatorname{Var}(\widehat{E}(1)) + \operatorname{Var}(\widehat{E}(2))$. $\square$

:::

:::

Folding gates keeps the ideal circuit action and lengthens the implementation. The mapping from circuit length to effective noise scale $\lambda$ is an experimental assumption to check.

### Verify a conserved quantity

If an ideal circuit stays in one particle-number sector, check the Hamming weight for an occupation-basis readout. For one qubit per occupation, $N = \sum_j (I - Z_j)/2$. A record in the wrong sector fails the test, while faults that preserve the sector can pass. Report the acceptance rate and the uncertainty of the conditional estimate.`
  },

  'L55-majorana-fermions-encodings': {
    theory: String.raw`### 1. The Majorana Operator Definition

:::definition Majorana Fermion Operators

For $n$ fermionic modes with creation and annihilation operators $a_j^\dagger, a_j$ ($j = 1, \dots, n$) satisfying canonical anticommutation relations $\{a_j, a_k^\dagger\} = \delta_{jk} I$ and $\{a_j, a_k\} = \{a_j^\dagger, a_k^\dagger\} = 0$ from L37, define the $2n$ **Majorana operators** by

$$
\gamma_{2j-1} = a_j + a_j^\dagger, \qquad \gamma_{2j} = -i (a_j - a_j^\dagger), \qquad j = 1, \dots, n.
$$

Inverting this linear transformation gives

$$
a_j = \frac{\gamma_{2j-1} + i \gamma_{2j}}{2}, \qquad a_j^\dagger = \frac{\gamma_{2j-1} - i \gamma_{2j}}{2}.
$$

:::

:::theorem Clifford Algebra of Majorana Operators

The $2n$ Majorana operators form a Hermitian basis generating the real Clifford algebra:

1. **Self-Adjoint:** $\gamma_\mu^\dagger = \gamma_\mu$ for all $\mu \in \{1, \dots, 2n\}$.
2. **Clifford Algebra Anticommutation:** $\{\gamma_\mu, \gamma_\nu\} = \gamma_\mu \gamma_\nu + \gamma_\nu \gamma_\mu = 2\delta_{\mu\nu} I$ for all $\mu, \nu \in \{1, \dots, 2n\}$.
3. **Involutions:** $\gamma_\mu^2 = I$ for every $\mu$.

:::proof

For each mode $j \in \{1, \dots, n\}$, taking adjoints gives $\gamma_{2j-1}^\dagger = (a_j + a_j^\dagger)^\dagger = a_j^\dagger + a_j = \gamma_{2j-1}$ and $\gamma_{2j}^\dagger = (+i)(a_j^\dagger - a_j) = -i(a_j - a_j^\dagger) = \gamma_{2j}$, proving (1).

For (2), use bilinearity of $\{A, B\} = AB + BA$ and the fermionic relations $\{a_j, a_k^\dagger\} = \delta_{jk} I$, $\{a_j, a_k\} = \{a_j^\dagger, a_k^\dagger\} = 0$:

$$
\{\gamma_{2j-1}, \gamma_{2k-1}\} = \{a_j + a_j^\dagger, a_k + a_k^\dagger\} = \{a_j, a_k\} + \{a_j, a_k^\dagger\} + \{a_j^\dagger, a_k\} + \{a_j^\dagger, a_k^\dagger\} = 2\delta_{jk} I,
$$

$$
\{\gamma_{2j}, \gamma_{2k}\} = (-i)^2 \{a_j - a_j^\dagger, a_k - a_k^\dagger\} = -\bigl(\{a_j, a_k\} - \{a_j, a_k^\dagger\} - \{a_j^\dagger, a_k\} + \{a_j^\dagger, a_k^\dagger\}\bigr) = 2\delta_{jk} I,
$$

$$
\{\gamma_{2j-1}, \gamma_{2k}\} = -i\{a_j + a_j^\dagger, a_k - a_k^\dagger\} = -i\bigl(-\{a_j, a_k^\dagger\} + \{a_j^\dagger, a_k\}\bigr) = -i(-\delta_{jk} I + \delta_{jk} I) = 0.
$$

Setting $\mu = \nu$ in (2) gives $2\gamma_\mu^2 = 2I$, hence $\gamma_\mu^2 = I$, proving (3). Finally, $\frac{1}{2}(\gamma_{2j-1} + i\gamma_{2j}) = \frac{1}{2}(a_j + a_j^\dagger + a_j - a_j^\dagger) = a_j$, and taking adjoints recovers $a_j^\dagger$. $\square$

:::

:::

### 2. Jordan-Wigner vs. Bravyi-Kitaev

:::definition Jordan–Wigner and Bravyi–Kitaev Encodings

1. **Jordan–Wigner (JW) Mapping:** Store each orbital occupation $n_j$ on qubit $j \in \{1, \dots, n\}$ and represent Majoranas as
   $$
   \gamma_{2j-1}^{\mathrm{JW}} = Z_1 Z_2 \cdots Z_{j-1} X_j, \qquad \gamma_{2j}^{\mathrm{JW}} = Z_1 Z_2 \cdots Z_{j-1} Y_j.
   $$
2. **Bravyi–Kitaev (BK) Mapping (Bravyi & Kitaev 2002):** Let $n = 2^L$ (padding unused orbitals if needed). For $q \in \{1, \dots, n\}$, let $\operatorname{lowbit}(q) = 2^{\nu_2(q)}$ be the largest power of $2$ dividing $q$, and define the Fenwick partial-sum block $S(q) = \{q - \operatorname{lowbit}(q) + 1, \dots, q\}$ so qubit $q$ stores parity $x_q = \bigoplus_{k \in S(q)} n_k$. Each orbital $j \in \{1, \dots, n\}$ is assigned three Fenwick-tree subsets: the **update set** $U(j) = \{q > j : j \in S(q)\}$, the **parity set** $P(j)$ partitioning $\{1, \dots, j - 1\}$ into maximal Fenwick blocks (generated by $q \leftarrow q - \operatorname{lowbit}(q)$ from $j - 1$), and the **flip set** $F(j) \subseteq P(j)$ partitioning $S(j) \setminus \{j\}$ into Fenwick blocks. With $R(j) = P(j) \triangle F(j) = P(j) \setminus F(j)$, the BK Majoranas are
   $$
   \gamma_{2j-1}^{\mathrm{BK}} = Z_{P(j)} X_j X_{U(j)}, \qquad \gamma_{2j}^{\mathrm{BK}} = Z_{R(j)} Y_j X_{U(j)}.
   $$

:::

:::theorem Algebraic Validity and Pauli Weight Scaling of JW vs. BK

Both the Jordan–Wigner and Bravyi–Kitaev encodings satisfy the full Majorana Clifford algebra $\{\gamma_\mu, \gamma_\nu\} = 2\delta_{\mu\nu} I$ and $\gamma_\mu^\dagger = \gamma_\mu$. However, the maximum single-mode Pauli weight scales as $\Theta(n)$ under Jordan–Wigner ($\operatorname{wt}(\gamma_{2j-1}^{\mathrm{JW}}) = \operatorname{wt}(\gamma_{2j}^{\mathrm{JW}}) = j$), whereas under Bravyi–Kitaev $|U(j)|, |P(j)|, |F(j)| \le L = \lceil \log_2 n \rceil$, bounding every Majorana Pauli weight by $2\lceil \log_2 n \rceil + 1 = \mathcal{O}(\log_2 n)$.

:::proof

First check Jordan–Wigner directly: each $\gamma_\mu^{\mathrm{JW}}$ is a tensor product of Pauli operators $\{I, X, Y, Z\}$, hence Hermitian and unitary ($\gamma_\mu^2 = I$). On the same mode $j$, $Z_1 \cdots Z_{j-1} X_j$ and $Z_1 \cdots Z_{j-1} Y_j$ commute on wires $1, \dots, j-1$ and anticommute on wire $j$. For $j < k$, $\gamma_{2j-1}^{\mathrm{JW}}$ and $\gamma_{2j}^{\mathrm{JW}}$ carry $X_j$ or $Y_j$ at wire $j$ while $\gamma_{2k-1}^{\mathrm{JW}}$ and $\gamma_{2k}^{\mathrm{JW}}$ carry $Z_j$ at wire $j$ and agree on $Z_1 \cdots Z_{j-1}$, so every cross-mode pair anticommutes on wire $j$ alone and hence globally. The weight on mode $j$ is $j$, reaching $n$ for $j = n$.

For Bravyi–Kitaev, define the lower-triangular invertible $\mathbb{F}_2$-linear map $x = B n \pmod 2$ given by $B_{qk} = 1 \iff k \in S(q)$ (diagonal entries $B_{qq} = 1$, since $q \in S(q)$). This induces the unitary basis permutation $W_B |n\rangle = |B n \bmod 2\rangle$ on $(\mathbb{C}^2)^{\otimes n}$. Under conjugation by $W_B$:

- Flipping occupation bit $n_j$ toggles $x_q$ iff $j \in S(q)$, i.e., for $q \in \{j\} \cup U(j)$, so $W_B X_j W_B^\dagger = X_j X_{U(j)}$.
- By construction of the Fenwick blocks, $n_j = x_j \oplus \bigoplus_{q \in F(j)} x_q$ and $\bigoplus_{k < j} n_k = \bigoplus_{q \in P(j)} x_q$, so $W_B Z_j W_B^\dagger = Z_j Z_{F(j)}$ and $W_B (Z_1 \cdots Z_{j-1}) W_B^\dagger = Z_{P(j)}$.

Because $P(j) < j < U(j)$ are pairwise disjoint, conjugating $\gamma_{2j-1}^{\mathrm{JW}} = (Z_1 \cdots Z_{j-1}) X_j$ and $\gamma_{2j}^{\mathrm{JW}} = -i (Z_1 \cdots Z_{j-1} Z_j) X_j$ by $W_B$ yields

$$
W_B \gamma_{2j-1}^{\mathrm{JW}} W_B^\dagger = Z_{P(j)} X_j X_{U(j)} = \gamma_{2j-1}^{\mathrm{BK}}, \qquad W_B \gamma_{2j}^{\mathrm{JW}} W_B^\dagger = -i Z_{P(j)} Z_j Z_{F(j)} X_j X_{U(j)} = Z_{R(j)} Y_j X_{U(j)} = \gamma_{2j}^{\mathrm{BK}},
$$

since $Z_{P(j)} Z_{F(j)} = Z_{P(j) \triangle F(j)} = Z_{R(j)}$ and $-i Z_j X_j = Y_j$. Because conjugation by the unitary $W_B$ preserves Hermiticity and all anticommutators, $\{\gamma_\mu^{\mathrm{BK}}, \gamma_\nu^{\mathrm{BK}}\} = 2\delta_{\mu\nu} I$.

Finally, to bound the Fenwick set sizes for $n = 2^L$: in $U(j)$, each step $q \leftarrow q + \operatorname{lowbit}(q)$ strictly increases $\nu_2(q) \in \{0, 1, \dots, L\}$, so $|U(j)| \le L$; in $P(j)$, each step $q \leftarrow q - \operatorname{lowbit}(q)$ clears one $1$-bit in the $L$-bit binary expansion of $j - 1$, so $|P(j)| \le L$, and $F(j) \subseteq P(j)$ gives $|R(j)| \le |P(j)| \le L$. Since $P(j)$, $\{j\}$, and $U(j)$ are disjoint, $\operatorname{wt}(\gamma_{2j-1}^{\mathrm{BK}}) = 1 + |P(j)| + |U(j)| \le 2L + 1$ and $\operatorname{wt}(\gamma_{2j}^{\mathrm{BK}}) = 1 + |R(j)| + |U(j)| \le 2L + 1 = \mathcal{O}(\log_2 n)$. $\square$

:::

:::

Here Majorana operators are Hermitian combinations of creation and annihilation operators. Although Bravyi–Kitaev reduces single-mode Pauli weight from $\mathcal{O}(n)$ in Jordan–Wigner to $\mathcal{O}(\log_2 n)$, compiled circuit depth still depends on device connectivity and gate scheduling.`
  },

  'L56-gaussian-states-matchgate-simulation': {
    theory: String.raw`### 1. Quadratic (Free) Fermionic Hamiltonians

:::definition Quadratic Fermionic Hamiltonian and Gaussian Unitary

With $\hbar = 1$ and Majorana operators $\gamma = (\gamma_1, \dots, \gamma_{2n})^{\mathsf{T}}$ satisfying $\{\gamma_j, \gamma_k\} = 2\delta_{jk} I$ from L55, a **quadratic (free) fermionic Hamiltonian** associated with a real skew-symmetric generator $A = -A^{\mathsf{T}} \in \mathbb{R}^{2n \times 2n}$ is

$$
H = \frac{i}{4} \sum_{j, k = 1}^{2n} A_{jk} \gamma_j \gamma_k.
$$

Its generated time evolution $U(t) = e^{-iHt}$ (including nearest-neighbor two-mode **matchgate** circuits) is a **fermionic Gaussian unitary**.

:::

:::theorem Heisenberg $\mathrm{SO}(2n)$ Rotation of Majorana Operators

The operator $H = \frac{i}{4} \sum_{j,k=1}^{2n} A_{jk} \gamma_j \gamma_k$ is Hermitian, and the Heisenberg-evolved Majorana vector $\gamma(t) = U^\dagger(t) \gamma U(t) = e^{iHt} \gamma e^{-iHt}$ obeys the closed linear differential equation $\dot{\gamma}(t) = A \gamma(t)$, yielding the exact orthogonal transformation

$$
\gamma(t) = R(t) \gamma(0), \qquad R(t) = e^{At} \in \mathrm{SO}(2n).
$$

:::proof

First verify Hermiticity using $\gamma_j^\dagger = \gamma_j$, real $A_{jk}$, and $A_{kj} = -A_{jk}$:

$$
H^\dagger = -\frac{i}{4} \sum_{j,k=1}^{2n} A_{jk} \gamma_k \gamma_j = -\frac{i}{4} \sum_{j,k=1}^{2n} A_{kj} \gamma_j \gamma_k = \frac{i}{4} \sum_{j,k=1}^{2n} A_{jk} \gamma_j \gamma_k = H.
$$

Next compute the commutator $[\gamma_j \gamma_k, \gamma_\ell]$ using $\gamma_a \gamma_b = 2\delta_{ab} I - \gamma_b \gamma_a$:

$$
\gamma_j \gamma_k \gamma_\ell = \gamma_j (2\delta_{k\ell} I - \gamma_\ell \gamma_k) = 2\delta_{k\ell}\gamma_j - (2\delta_{j\ell} I - \gamma_\ell \gamma_j)\gamma_k = 2(\delta_{k\ell}\gamma_j - \delta_{j\ell}\gamma_k) + \gamma_\ell \gamma_j \gamma_k,
$$

so $[\gamma_j \gamma_k, \gamma_\ell] = 2(\delta_{k\ell}\gamma_j - \delta_{j\ell}\gamma_k)$. Multiplying by $\frac{i}{4} A_{jk}$ and summing over $j, k$ gives

$$
i[H, \gamma_\ell] = -\frac{1}{4}\sum_{j,k=1}^{2n} A_{jk} \cdot 2(\delta_{k\ell}\gamma_j - \delta_{j\ell}\gamma_k) = -\frac{1}{2}\left(\sum_{j=1}^{2n} A_{j\ell}\gamma_j - \sum_{k=1}^{2n} A_{\ell k}\gamma_k\right) = \sum_{j=1}^{2n} A_{\ell j}\gamma_j,
$$

using $A_{j\ell} = -A_{\ell j}$. Differentiating $\gamma_\ell(t) = e^{iHt}\gamma_\ell e^{-iHt}$ therefore gives $\frac{d}{dt}\gamma_\ell(t) = e^{iHt}(i[H, \gamma_\ell])e^{-iHt} = \sum_{j=1}^{2n} A_{\ell j}\gamma_j(t)$, i.e., $\dot{\gamma}(t) = A\gamma(t)$, whose unique solution with $\gamma(0) = \gamma$ is $\gamma(t) = e^{At}\gamma(0)$. Finally, $R(t)^{\mathsf{T}} R(t) = e^{A^{\mathsf{T}}t} e^{At} = e^{(-A+A)t} = I$ (since $A^{\mathsf{T}}$ and $A = -A^{\mathsf{T}}$ commute), and $\det R(t) = e^{\operatorname{Tr}(At)} = e^0 = 1$, proving $R(t) \in \mathrm{SO}(2n)$. $\square$

:::

:::

### 2. The Fermionic Covariance Matrix

:::definition Fermionic Covariance Matrix, Even Gaussian State, and Pfaffian

For any quantum state $\rho$ on $n$ fermionic modes, define its $2n \times 2n$ **covariance matrix** $\Gamma$ by

$$
\Gamma_{jk} = \frac{i}{2}\operatorname{Tr}\!\left(\rho [\gamma_j, \gamma_k]\right), \qquad 1 \le j, k \le 2n.
$$

An **even fermionic Gaussian state** is a density operator of the form $\rho = \frac{1}{Z} e^{\frac{i}{4}\gamma^{\mathsf{T}} W \gamma}$ for a real skew-symmetric $W \in \mathbb{R}^{2n \times 2n}$ (or a zero-temperature limit thereof, such as $U|\mathrm{vac}\rangle\langle\mathrm{vac}|U^\dagger$ with $U$ Gaussian). For any skew-symmetric $2k \times 2k$ matrix $M$, its **Pfaffian** $\operatorname{Pf}(M)$ is defined recursively along row $1$ (with $\operatorname{Pf}(\emptyset) = 1$) by

$$
\operatorname{Pf}(M) = \sum_{r=2}^{2k} (-1)^r M_{1r} \operatorname{Pf}(M_{\widehat{1,r}}),
$$

where $M_{\widehat{1,r}}$ removes rows and columns $1, r$ (and satisfies $\operatorname{Pf}(M)^2 = \det M$).

:::

:::theorem Covariance Spectral Bounds, $\mathrm{SO}(2n)$ Evolution, and Wick's Pfaffian Theorem

1. **Real Skew-Symmetry and Spectral Uncertainty:** For every quantum state $\rho$, $\Gamma$ is real and skew-symmetric ($\Gamma^{\mathsf{T}} = -\Gamma$) with imaginary conjugate eigenvalue pairs $\pm i\nu_r$ ($|\nu_r| \le 1$), satisfying $-I \preceq \Gamma^2 \preceq 0$. Moreover, a Gaussian state $\rho$ is pure if and only if $\Gamma^2 = -I$.
2. **Schrödinger Evolution:** Under a Gaussian unitary $U$ inducing $\gamma \mapsto U^\dagger \gamma U = R\gamma$ with $R \in \mathrm{SO}(2n)$, the state $\rho' = U\rho U^\dagger$ has covariance matrix $\Gamma' = R \Gamma R^{\mathsf{T}}$.
3. **Wick's Theorem and Polynomial Matchgate Complexity:** For any even fermionic Gaussian state $\rho$ and any distinct indices $j_1, \dots, j_{2k} \in \{1, \dots, 2n\}$,

$$
\langle \gamma_{j_1}\cdots \gamma_{j_{2k}} \rangle = i^{-k} \operatorname{Pf}\!\left(\Gamma|_{j_1, \dots, j_{2k}}\right),
$$

where $\Gamma|_{j_1, \dots, j_{2k}}$ is the $2k \times 2k$ principal submatrix indexed by $(j_1, \dots, j_{2k})$. Updating $\Gamma$ across $m$ local matchgates takes $O(mn)$ arithmetic operations, while evaluating $M$ $2k$-Majorana observables via the Pfaffian takes $O(M k^3)$ operations ($O(n^3)$ for $2k = O(n)$).

:::proof

1. Since $\gamma_j$ and $\gamma_k$ are Hermitian, $(i[\gamma_j, \gamma_k])^\dagger = -i[\gamma_k, \gamma_j] = i[\gamma_j, \gamma_k]$ is Hermitian, so $\Gamma_{jk} = \frac{1}{2}\operatorname{Tr}(\rho(i[\gamma_j, \gamma_k])) \in \mathbb{R}$, and $[\gamma_k, \gamma_j] = -[\gamma_j, \gamma_k]$ gives $\Gamma^{\mathsf{T}} = -\Gamma$. By the real skew-symmetric normal form, there exists $Q \in \mathrm{SO}(2n)$ such that $\tilde{\Gamma} = Q \Gamma Q^{\mathsf{T}} = \bigoplus_{r=1}^n \begin{pmatrix} 0 & -\nu_r \\ \nu_r & 0 \end{pmatrix}$ with $\nu_r \in \mathbb{R}$, so $\Gamma^2 = Q^{\mathsf{T}} \operatorname{diag}(-\nu_1^2, -\nu_1^2, \dots, -\nu_n^2, -\nu_n^2) Q$. Define orthogonal Majoranas $\tilde{\gamma} = Q\gamma$, which obey $\{\tilde{\gamma}_a, \tilde{\gamma}_b\} = 2(QQ^{\mathsf{T}})_{ab} I = 2\delta_{ab} I$. Then $P_r = i \tilde{\gamma}_{2r-1}\tilde{\gamma}_{2r}$ is Hermitian with $P_r^2 = I$, so all eigenvalues of $P_r$ lie in $[-1, 1]$. Since $\rho \succeq 0$ with $\operatorname{Tr}(\rho) = 1$, $\nu_r = -\tilde{\Gamma}_{2r-1, 2r} = -\operatorname{Tr}(\rho P_r) \in [-1, 1]$, proving $-I \preceq \Gamma^2 \preceq 0$. For an even Gaussian state $\rho = \bigotimes_{r=1}^n \bigl(p_r |0_r\rangle\langle 0_r| + (1 - p_r)|1_r\rangle\langle 1_r|\bigr)$ in the normal-form Fock modes ($p_r = \frac{1+\nu_r}{2}$, taking $Q$ to enforce $\nu_r \ge 0$), $\rho$ is pure iff every $p_r \in \{0, 1\}$, i.e., every $\nu_r = 1$, which holds iff $\Gamma^2 = -I$.

2. By cyclicity of trace and $U^\dagger \gamma_j U = \sum_{p=1}^{2n} R_{jp} \gamma_p$,

$$
\Gamma'_{jk} = \frac{i}{2}\operatorname{Tr}\!\left(U\rho U^\dagger [\gamma_j, \gamma_k]\right) = \frac{i}{2}\operatorname{Tr}\!\left(\rho [U^\dagger \gamma_j U,\, U^\dagger \gamma_k U]\right) = \sum_{p,q=1}^{2n} R_{jp} R_{kq} \Gamma_{pq} = (R \Gamma R^{\mathsf{T}})_{jk}.
$$

3. First suppose $\rho = |\psi\rangle\langle\psi| = U_0 |\mathrm{vac}\rangle\langle\mathrm{vac}| U_0^\dagger$ is a pure Gaussian state with $U_0^\dagger \gamma_j U_0 = \sum_{m=1}^{2n} R_{jm} \gamma_m$, where $a_r|\mathrm{vac}\rangle = 0$ for the vacuum modes $\gamma_{2r-1} = a_r + a_r^\dagger$, $\gamma_{2r} = -i(a_r - a_r^\dagger)$. Decompose each transformed operator $b_j = U_0^\dagger \gamma_j U_0 = b_j^{(-)} + b_j^{(+)}$ into its annihilation ($a_r$) and creation ($a_r^\dagger$) parts, so $b_j^{(-)}|\mathrm{vac}\rangle = 0$, $\langle\mathrm{vac}| b_j^{(+)} = 0$, and $\{b_a^{(-)}, b_b^{(-)}\} = \{b_a^{(+)}, b_b^{(+)}\} = 0$. For distinct indices $a \neq b$, $\Gamma_{ab} = i \langle \psi | \gamma_a \gamma_b | \psi \rangle = i \langle\mathrm{vac}| b_a b_b |\mathrm{vac}\rangle = i \{b_a^{(-)}, b_b^{(+)}\}$, so $\{b_a^{(-)}, b_b^{(+)}\} = i^{-1}\Gamma_{ab}$. In $\langle\mathrm{vac}| b_{j_1} b_{j_2} \cdots b_{j_{2k}} |\mathrm{vac}\rangle$, the $b_{j_1}^{(+)}$ term annihilates $\langle\mathrm{vac}|$; pushing $b_{j_1}^{(-)}$ rightward via $b_{j_1}^{(-)} b_{j_r} = \{b_{j_1}^{(-)}, b_{j_r}^{(+)}\} - b_{j_r} b_{j_1}^{(-)}$ until it annihilates $|\mathrm{vac}\rangle$ gives

$$
\langle\gamma_{j_1}\cdots\gamma_{j_{2k}}\rangle = \sum_{r=2}^{2k} (-1)^r \{b_{j_1}^{(-)}, b_{j_r}^{(+)}\} \langle\mathrm{vac}| b_{j_2}\cdots \widehat{b_{j_r}} \cdots b_{j_{2k}} |\mathrm{vac}\rangle = i^{-1}\sum_{r=2}^{2k} (-1)^r \Gamma_{j_1, j_r} \langle\gamma_{j_2}\cdots \widehat{\gamma_{j_r}} \cdots \gamma_{j_{2k}}\rangle,
$$

matching the recursive definition of $i^{-k}\operatorname{Pf}(\Gamma|_{j_1,\dots,j_{2k}})$ by induction on $k$. For a general mixed even Gaussian state $\rho = \bigotimes_{r=1}^n (p_r|0_r\rangle\langle 0_r| + (1-p_r)|1_r\rangle\langle 1_r|)$, introduce ancilla modes $\{r'\}$ and apply the quadratic Gaussian unitary $\prod_{r=1}^n \exp(\theta_r(a_r^\dagger a_{r'}^\dagger + a_r a_{r'}))$ with $\cos^2\theta_r = p_r$ to the $2n$-mode vacuum; the resulting pure $2n$-mode Gaussian state $|\Psi\rangle$ reproduces every physical expectation $\operatorname{Tr}(\rho\,\gamma_{j_1}\cdots\gamma_{j_{2k}}) = \langle\Psi|\gamma_{j_1}\cdots\gamma_{j_{2k}}|\Psi\rangle$ and shares the identical physical covariance submatrix $\Gamma$, proving Wick's formula for all even Gaussian states.

Finally, a local matchgate rotates $O(1)$ Majorana modes, so $R$ differs from $I$ on $O(1)$ rows/columns and $\Gamma \mapsto R\Gamma R^{\mathsf{T}}$ modifies $O(n)$ entries per gate ($O(mn)$ flops for $m$ gates). Skew-symmetric Gaussian elimination (skew-symmetric $L D L^{\mathsf{T}}$ decomposition) computes each $2k \times 2k$ Pfaffian in $O(k^3)$ flops, giving $O(Mk^3)$ across $M$ observables. $\square$

:::

:::

Dense storage of $\Gamma$ requires $O(n^2)$ space; at $1{,}000$ modes a dense double-precision array has $2{,}000^2$ entries, or $32\text{ MB}$.`
  },

  'L57-qec-stabilizer-codes-automorphisms': {
    theory: String.raw`### Define the code by joint eigenvalues

:::definition Stabilizer Code, Pauli Normalizer, and Code Distance

Let $S = \langle g_1, \dots, g_r \rangle \subset \mathcal{P}_n$ be an abelian subgroup of Hermitian Pauli operators generated by $r$ independent commuting checks with $-I^{\otimes n} \notin S$. Its **code space** is the joint $+1$-eigenspace

$$
V_S = \{ |\psi\rangle \in (\mathbb{C}^2)^{\otimes n} : M |\psi\rangle = |\psi\rangle \text{ for all } M \in S \},
$$

which by L27 has dimension $2^{n-r}$ (encoding $k = n - r$ logical qubits) and orthogonal projector $\Pi_S = \frac{1}{|S|}\sum_{M \in S} M$. The **Pauli normalizer** of $S$ is

$$
N(S) = \{ P \in \mathcal{P}_n : P M P^\dagger \in S \text{ for all } M \in S \}.
$$

Modulo global phases $\langle iI \rangle = \{\pm I, \pm iI\}$, the **code distance** is

$$
d = \min_{P \in N(S) \setminus \langle iI, S\rangle} \operatorname{wt}(P).
$$

:::

:::theorem Normalizer–Centralizer Equivalence and Error-Correction Threshold

1. Because $-I^{\otimes n} \notin S$, $N(S)$ equals the centralizer $\{P \in \mathcal{P}_n : [P, M] = 0 \text{ for all } M \in S\}$. A Pauli $P \in \mathcal{P}_n$ preserves $V_S$ ($P V_S = V_S$) iff $P \in N(S)$, and acts as a scalar multiple of the identity on $V_S$ iff $P \in \langle iI, S\rangle$.
2. A stabilizer code of distance $d$ detects every nontrivial error of weight $< d$ and corrects arbitrary Pauli errors supported on at most $t = \lfloor (d-1)/2 \rfloor$ qubits.

:::proof

1. Any two elements of $\mathcal{P}_n$ either commute or anticommute, so $P M P^\dagger = \pm M$ for $P \in \mathcal{P}_n$ and $M \in S$. If $P$ anticommutes with some $M \in S$, then $P M P^\dagger = -M$; since $M \in S$ and $-I^{\otimes n} \notin S$, we cannot have $-M \in S$ (else $M(-M) = -I^{\otimes n} \in S$), so $P \notin N(S)$. Conversely, commuting with every $M \in S$ gives $P M P^\dagger = M \in S$, so $P \in N(S)$.

If $P \in N(S)$, then $[P, M] = 0$ for all $M \in S$, hence $P\Pi_S = \Pi_S P$ and $P V_S = V_S$. If $P \notin N(S)$, then $P$ anticommutes with some check $g_a \in S$, so for any $|\psi\rangle \in V_S$, $g_a(P|\psi\rangle) = -P g_a|\psi\rangle = -P|\psi\rangle$, yielding a flipped syndrome and $P|\psi\rangle \perp V_S$. Any $P = cM \in \langle iI, S\rangle$ ($c \in \{\pm 1, \pm i\}$, $M \in S$) satisfies $P|\psi\rangle = c|\psi\rangle$ on $V_S$. Conversely, if $P \in N(S) \setminus \langle iI, S\rangle$ (for $k = n - r \ge 1$), extending the binary labels of $g_1, \dots, g_r$ to a symplectic basis of $\mathbb{F}_2^{2n}$ shows the symplectic quotient $S^\perp / S \cong \mathbb{F}_2^{2k}$ is nondegenerate, so $P$ anticommutes with some $Q \in N(S)$; on $V_S$, $PQ = -QP$ prevents $P$ from acting as a scalar on the nonzero space $V_S$.

2. For any two Pauli errors $E_a, E_b$ of weight at most $t = \lfloor (d-1)/2 \rfloor$, the product $E_a^\dagger E_b$ satisfies $\operatorname{wt}(E_a^\dagger E_b) \le \operatorname{wt}(E_a) + \operatorname{wt}(E_b) \le 2t \le d - 1 < d$. By definition of $d$, $E_a^\dagger E_b \notin N(S) \setminus \langle iI, S\rangle$. Hence either $E_a^\dagger E_b \notin N(S)$—so $E_a$ and $E_b$ have different commutation parities against $\{g_1, \dots, g_r\}$, producing distinct syndromes and projecting corrupted states into orthogonal error sectors—or $E_a^\dagger E_b = cM \in \langle iI, S\rangle$, so $E_a$ and $E_b$ share the same syndrome and $E_a^\dagger E_b |\psi\rangle = c|\psi\rangle$ for all $|\psi\rangle \in V_S$, meaning the recovery $E_a^\dagger$ restores $|\psi\rangle$ up to global phase even when $E_b$ occurred. $\square$

:::

:::

A repetition code can correct one bit flip despite distance $1$ for general Pauli errors: $Z_1$ commutes with both checks ($ZZI, IZZ$) and acts as logical $Z$.

### Compute the induced logical action

:::definition Stabilizer Code Automorphism and Transversal Gate

A unitary $U \in \mathcal{U}(2^n)$ is a **signed stabilizer automorphism** of $S$ if $U S U^\dagger = S$ as a set of signed Pauli operators (every $M \in S$ conjugates to an element of $S$, not $-S$). A single-block unitary $U = \bigotimes_{q=1}^n U_q$ is **transversal** if it acts independently by single-qubit unitaries on each physical qubit.

:::

:::theorem Code-Space Invariance, Logical Conjugation Action, and Error Weight Preservation

1. If $U S U^\dagger = S$, then $U$ preserves $V_S$ ($U V_S = V_S$). If $U$ is additionally a Clifford unitary, it maps $N(S)$ onto $N(S)$ and induces a well-defined logical Clifford action on cosets $N(S)/\langle iI, S\rangle$, completely determined by conjugating chosen logical $\bar{X}$ and $\bar{Z}$ representatives modulo $S$.
2. If $U = \bigotimes_{q=1}^n U_q$ is transversal and a single-qubit error $E_q$ occurs on physical qubit $q$ prior to $U$, then $U E_q = (U_q E_q U_q^\dagger) U$, keeping the propagated error strictly single-qubit on wire $q$.

:::proof

1. Because $M \mapsto U M U^\dagger$ bijectively permutes $S$, summing over $S$ gives

$$
U \Pi_S U^\dagger = \frac{1}{|S|}\sum_{M \in S} U M U^\dagger = \frac{1}{|S|}\sum_{M' \in S} M' = \Pi_S,
$$

so $U \Pi_S = \Pi_S U$. For any $|\psi\rangle \in V_S$, $\Pi_S(U|\psi\rangle) = U \Pi_S |\psi\rangle = U|\psi\rangle$, proving $U(V_S) \subseteq V_S$, and the same argument for $U^\dagger$ yields $U(V_S) = V_S$. If $U$ is Clifford and $L \in N(S)$, then for every $M \in S$, writing $M = U M_0 U^\dagger$ with $M_0 = U^\dagger M U \in S$ gives $(U L U^\dagger) M (U L U^\dagger)^\dagger = U (L M_0 L^\dagger) U^\dagger \in U S U^\dagger = S$, so $U L U^\dagger \in N(S)$. Furthermore, for any $M \in S$, $U(LM)U^\dagger = (ULU^\dagger)(UMU^\dagger) \in (ULU^\dagger)S$, so conjugation respects $S$-cosets and logical representatives modulo $S$ uniquely fix the induced action on $V_S$.

2. For $U = \bigotimes_{j=1}^n U_j$ and $E_q$ supported only on wire $q$, tensor-product multiplication acts wirewise:

$$
U E_q U^\dagger = \left(\bigotimes_{j \neq q} U_j I_j U_j^\dagger\right) \otimes (U_q E_q U_q^\dagger) = I^{\otimes (q-1)} \otimes (U_q E_q U_q^\dagger) \otimes I^{\otimes (n-q)}.
$$

Multiplying on the right by $U$ yields $U E_q = (U E_q U^\dagger) U$, so the propagated error remains supported on wire $q$ alone without spreading weight across qubits. $\square$

:::

:::

A permutation can swap checks and still act as identity on encoded information, and a check-preserving unitary need not be transversal; fault tolerance for a complete operation also depends on how the operation is implemented and how errors are corrected. The three-qubit repetition checks are $ZZI$ and $IZZ$; for the Steane code, the same weight-four binary check support can define an $X$ check and a $Z$ check, for example $IIIXXXX$ and $IIIZZZZ$ under one choice of column order.`
  },

  'L58-cuda-lanczos-gpu-kernels': {
    theory: String.raw`### 1. Mapping Basis States to GPU Threads

:::definition Output-Major Pauli Gather Kernel

Let $H = \sum_{m=1}^M c_m P_m$ be a Hermitian Pauli sum on $n$ qubits with $c_m \in \mathbb{R}$ and $P_m = (-1)^{r_m} i^{|x_m \cap z_m|} X^{x_m} Z^{z_m}$ ($x_m, z_m \in \{0, \dots, 2^n - 1\}$) as in L47. Given an input state vector $v \in \mathbb{C}^{2^n}$, the **output-major thread mapping** assigns each basis index $j \in \{0, \dots, 2^n - 1\}$ to a dedicated GPU thread, which accumulates

$$
w_j = \sum_{m=1}^M c_m (-1)^{r_m + |k_m \cap z_m|} i^{|x_m \cap z_m|} v_{k_m}, \qquad k_m = j \oplus x_m,
$$

in a local register before writing $w_j$ once to global memory.

:::

:::theorem Exactness and Write-Conflict Freedom of Output-Major Gathering

The output-major gather kernel computes the exact matrix-vector product $w = Hv$ with zero write races across threads and requires no atomic memory operations.

:::proof

By L47, each Pauli term acts on computational basis state $|k\rangle$ via $P_m |k\rangle = (-1)^{r_m + |k \cap z_m|} i^{|x_m \cap z_m|} |k \oplus x_m\rangle$. Expanding $v = \sum_{k=0}^{2^n - 1} v_k |k\rangle$ and taking the inner product with $\langle j|$ gives

$$
(P_m v)_j = \sum_{k=0}^{2^n - 1} v_k \langle j | P_m | k \rangle = \sum_{k=0}^{2^n - 1} v_k (-1)^{r_m + |k \cap z_m|} i^{|x_m \cap z_m|} \delta_{j,\, k \oplus x_m}.
$$

Because bitwise XOR satisfies $k \oplus x_m = j \iff k = j \oplus x_m = k_m$, exactly one basis index $k_m$ contributes to output $j$ for each term $m$. Summing over $m = 1, \dots, M$ weighted by $c_m$ equals $w_j = \langle j | H | v \rangle$. Since distinct threads are assigned distinct indices $j$ and each thread performs only read-only loads from $v$ and a single exclusive store to $w_j$, no two threads ever write to the same memory address. $\square$

:::

:::

### 2. Hardware Intrinsic Bit-Twiddling & Warp Coalescing

:::definition Warp Partition and Intra-Warp Shuffle Criterion

For $n \ge 5$, partition the thread/basis index space $\{0, \dots, 2^n - 1\}$ into aligned 32-thread **warps** $W_q = \{32q, 32q + 1, \dots, 32q + 31\}$ ($0 \le q < 2^{n-5}$). Write each index $j = (q \ll 5) \mathbin{|} \ell$, where $q = j \gg 5$ is the **warp index** and $\ell = j \mathbin{\&} 31 \in \{0, \dots, 31\}$ is the **lane index**.

:::

:::theorem Low-Bit Intra-Warp Closure and High-Bit Cross-Warp Routing

Under an XOR gather $j \mapsto j \oplus x$ with flip mask $x \in \{0, \dots, 2^n - 1\}$:

1. **Intra-warp closure:** $j \oplus x$ lies inside the same warp $W_q$ as $j$ for every thread $j$ (enabling register-to-register warp shuffle exchange such as \_\_shfl\_xor\_sync without global re-reads) if and only if $x < 32$ (only the low $5$ bits of $x$ may be nonzero).
2. **High-bit cross-warp mapping:** When $x \ge 32$, every thread in warp $W_q$ gathers from the distinct aligned warp $W_{q'}$ with $q' = q \oplus (x \gg 5) \neq q$, so intra-warp shuffles cannot supply $v_{j \oplus x}$ and global or shared memory loads must service the cross-warp access.

:::proof

Decompose $j = (q \ll 5) \mathbin{|} \ell$ and $x = (x_{\mathrm{hi}} \ll 5) \mathbin{|} x_{\mathrm{lo}}$, where $\ell = j \mathbin{\&} 31$, $x_{\mathrm{lo}} = x \mathbin{\&} 31$, $q = j \gg 5$, and $x_{\mathrm{hi}} = x \gg 5$. Because bitwise XOR operates independently on disjoint bit positions,

$$
j \oplus x = \bigl((q \oplus x_{\mathrm{hi}}) \ll 5\bigr) \mathbin{|} (\ell \oplus x_{\mathrm{lo}}).
$$

Therefore $(j \oplus x) \gg 5 = q \oplus x_{\mathrm{hi}}$. This equals $q$ if and only if $x_{\mathrm{hi}} = 0$, which is equivalent to $x < 32$. In that case, lane $\ell$ of warp $W_q$ requires the amplitude held by lane $\ell \oplus x_{\mathrm{lo}}$ in the same warp $W_q$, and since $\ell \mapsto \ell \oplus x_{\mathrm{lo}}$ is a bijection on $\{0, \dots, 31\}$, a single \_\_shfl\_xor\_sync register exchange supplies $v_{j \oplus x}$ without re-reading DRAM. Conversely, when $x \ge 32$, $x_{\mathrm{hi}} \neq 0$ implies $q' = q \oplus x_{\mathrm{hi}} \neq q$, so all $32$ gathered addresses lie in a different warp $W_{q'}$ (or block), making register shuffles within $W_q$ impossible and leaving memory-segment transactions to govern throughput. $\square$

:::

:::

### 3. Coalesced Memory Access and Shared Memory Tiling

:::definition Bandwidth-Bound Memory Traffic Floor

For a complex-single ($\mathrm{float2}$, $8$-byte) state vector of dimension $2^n$ and sustained device memory bandwidth $B_{\mathrm{peak}}$ (bytes/s), one full read of $v$ plus one full write of $w$ moves $2 \cdot 2^n \cdot 8$ bytes across off-chip DRAM/HBM, defining the **roofline transfer time lower bound**

$$
t_{\mathrm{transfer}} \ge \frac{2 \cdot 2^n \cdot 8\ \mathrm{bytes}}{B_{\mathrm{peak}}}.
$$

:::

:::theorem DRAM/HBM Bandwidth Bound for Matrix-Free Pauli Products

Any kernel evaluating $w = Hv$ that reads every amplitude of $v$ and writes every amplitude of $w$ once across off-chip memory at sustained peak bandwidth $B_{\mathrm{peak}}$ satisfies execution time $t_{\mathrm{kernel}} \ge \frac{2 \cdot 2^n \cdot 8\ \mathrm{bytes}}{B_{\mathrm{peak}}}$. If terms cannot be fused in registers or shared memory and require $P \ge 1$ separate global passes, or if a Lanczos iteration performs $r$ additional vector reads/writes in inner products and AXPY updates, the traffic lower bound scales to $(2P + r) \cdot 2^n \cdot 8$ bytes.

:::proof

Each complex-single entry stores two 32-bit floats totaling $8$ bytes, so a length-$2^n$ state vector occupies $S = 2^n \cdot 8$ bytes. Evaluating $w = Hv$ for a Hamiltonian touching every basis amplitude requires transferring at least $S$ bytes inbound for $v$ and $S$ bytes outbound for $w$, giving minimum off-chip traffic $D_{\min} = 2 S = 2 \cdot 2^n \cdot 8$ bytes. Because off-chip memory delivers at most $B_{\mathrm{peak}}$ bytes per second, total data-transfer duration satisfies $t_{\mathrm{kernel}} \ge D_{\min} / B_{\mathrm{peak}}$. When multi-term passes or Lanczos reductions/AXPYs add $P - 1$ read/write passes and $r$ vector accesses, minimum off-chip traffic grows additively to $(2P + r) S$ bytes, scaling the latency floor linearly. $\square$

:::

:::

On memory-bound sparse matrix-vector steps, peak sustained DRAM/HBM bandwidth bounds single-pass gather+write latency; shared-memory tiling only helps if threads reuse amplitudes across multiple terms sharing active low bits. A full Lanczos iteration also includes inner-product reductions, vector AXPY updates, host-device synchronization, and any reorthogonalization.`
  },

  'L59-batched-cuda-covariance-offload': {
    theory: String.raw`### 1. Heterogeneous Quantum Computing Pipeline

:::definition Upper-Triangle Conditional Covariance Integrand and Estimator

For $d$ jointly measurable observables $Y_1, \dots, Y_d$ and a posterior parameter draw $\theta$, let $\mu_i(\theta) = \mathbb{E}[Y_i \mid \theta]$, $m_{ij}(\theta) = \mathbb{E}[Y_i Y_j \mid \theta]$, and $C_{ij}(\theta) = m_{ij}(\theta) - \mu_i(\theta)\mu_j(\theta)$ as in L53. Pack the $P = \frac{d(d+1)}{2}$ upper-triangle entries ($1 \le i \le j \le d$) into a flat vector $C(\theta) \in \mathbb{R}^P$. Given $B$ retained MCMC draws $\{\theta_b\}_{b=1}^B$ (including repeated states after rejected proposals), the **AQUIRE Eq. (7a) conditional covariance estimator** is

$$
\widehat{\overline{C}}_{ij} = \frac{1}{B} \sum_{b=1}^B \bigl(m_{ij}(\theta_b) - \mu_i(\theta_b)\mu_j(\theta_b)\bigr).
$$

:::

:::theorem Upper-Triangle Symmetry and Empirical Predictive Covariance Decomposition

1. Because $C(\theta_b)$ is symmetric ($C_{ij}(\theta_b) = C_{ji}(\theta_b)$), the full $d \times d$ matrix $\widehat{\overline{C}}$ is uniquely specified by its $P = \frac{d(d+1)}{2}$ upper-triangle means.
2. Across any empirical sample $\{\theta_b\}_{b=1}^B$ with equal weights $1/B$ (retaining post-rejection repeats), the sample predictive covariance $\widehat{\Sigma}^{\mathrm{pred}}$ decomposes identically into the integrated conditional covariance plus the epistemic covariance of $\mu(\theta_b)$:

$$
\widehat{\Sigma}_{ij}^{\mathrm{pred}} = \frac{1}{B}\sum_{b=1}^B m_{ij}(\theta_b) - \bar{\mu}_i \bar{\mu}_j = \widehat{\overline{C}}_{ij} + \widehat{\Sigma}_{ij}^{\mathrm{ep}}, \qquad \widehat{\Sigma}_{ij}^{\mathrm{ep}} = \frac{1}{B}\sum_{b=1}^B \mu_i(\theta_b)\mu_j(\theta_b) - \bar{\mu}_i \bar{\mu}_j,
$$

where $\bar{\mu}_i = \frac{1}{B}\sum_{b=1}^B \mu_i(\theta_b)$.

:::proof

1. Jointly measurable observables commute, so $m_{ij}(\theta_b) = \mathbb{E}[Y_i Y_j \mid \theta_b] = \mathbb{E}[Y_j Y_i \mid \theta_b] = m_{ji}(\theta_b)$ and $\mu_i(\theta_b)\mu_j(\theta_b) = \mu_j(\theta_b)\mu_i(\theta_b)$, giving $C_{ij}(\theta_b) = C_{ji}(\theta_b)$. By linearity of the sample mean, $\widehat{\overline{C}}_{ij} = \widehat{\overline{C}}_{ji}$, and the number of upper-triangle pairs $1 \le i \le j \le d$ is $\sum_{i=1}^d (d - i + 1) = \frac{d(d+1)}{2}$.

2. Summing $\widehat{\overline{C}}_{ij}$ and $\widehat{\Sigma}_{ij}^{\mathrm{ep}}$ cancels $\frac{1}{B}\sum_{b=1}^B \mu_i(\theta_b)\mu_j(\theta_b)$ pointwise:

$$
\widehat{\overline{C}}_{ij} + \widehat{\Sigma}_{ij}^{\mathrm{ep}} = \frac{1}{B}\sum_{b=1}^B \bigl(m_{ij}(\theta_b) - \mu_i(\theta_b)\mu_j(\theta_b)\bigr) + \frac{1}{B}\sum_{b=1}^B \mu_i(\theta_b)\mu_j(\theta_b) - \bar{\mu}_i\bar{\mu}_j = \frac{1}{B}\sum_{b=1}^B m_{ij}(\theta_b) - \bar{\mu}_i\bar{\mu}_j = \widehat{\Sigma}_{ij}^{\mathrm{pred}}.
$$

Retaining repeated states after rejected Metropolis–Hastings steps in the $1/B$ average is required so the empirical occupancy matches the stationary target $\pi(\theta \mid D)$ (as established in L53 and L92), keeping Monte Carlo numerical error distinct from posterior epistemic covariance $\Sigma_{\mathrm{ep}}$. $\square$

:::

:::

### 2. Batched CUDA Architecture

:::definition Two-Pass Block-Synchronized Reduction and Multi-Chain Substreams

Partition the $B$ retained MCMC draws into $G$ disjoint thread-block slices $\mathcal{I}_0, \dots, \mathcal{I}_{G-1}$ ($\bigsqcup_{g=0}^{G-1} \mathcal{I}_g = \{1, \dots, B\}$). In **Pass 1**, block $g$ evaluates $C_p(\theta_b)$ for $b \in \mathcal{I}_g$, accumulates per-thread partials in shared memory, synchronizes all threads in block $g$ before reducing shared memory into $S_g[p] = \sum_{b \in \mathcal{I}_g} C_p(\theta_b)$, and writes row $S_g[0 \dots P-1]$ to global scratch memory. In **Pass 2**, launched strictly after Pass 1 completes, a second reduction kernel sums $\sum_{g=0}^{G-1} S_g[p]$ and divides by $B$. When running $M$ parallel MCMC chains of length $B_{\mathrm{chain}}$ ($B = M B_{\mathrm{chain}}$), assign each chain an independent counter-based or splittable PRNG substream.

:::

:::theorem Exactness of Two-Pass Shared-Memory Reduction and Multi-Chain Variance Scaling

1. Under block-synchronized shared-memory reduction in Pass 1 followed by sequential Pass 2 aggregation, the two-pass CUDA kernel computes the exact empirical sum $\frac{1}{B}\sum_{b=1}^B C_p(\theta_b)$ (up to floating-point rounding) using $O(GP)$ global scratch writes with zero inter-block race conditions or atomic contention.
2. Pooling $M$ independent stationary chains each of length $B_{\mathrm{chain}}$ via disjoint PRNG substreams reduces Monte Carlo variance by $1/M$ relative to a single chain of length $B_{\mathrm{chain}}$, whereas duplicating repeated post-rejection states inside one chain increases $B$ without increasing the Effective Sample Size.

:::proof

1. Because $\{\mathcal{I}_0, \dots, \mathcal{I}_{G-1}\}$ is a disjoint partition of $\{1, \dots, B\}$, exact summation splits as

$$
\frac{1}{B}\sum_{b=1}^B C_p(\theta_b) = \frac{1}{B}\sum_{g=0}^{G-1} \sum_{b \in \mathcal{I}_g} C_p(\theta_b) = \frac{1}{B}\sum_{g=0}^{G-1} S_g[p].
$$

Within each block $g$, barrier synchronization after writing thread accumulators to shared memory guarantees memory visibility across the block before the tree reduction reads those slots. Because block $g$ writes exclusively to its dedicated scratch row $S_g[0 \dots P-1]$, blocks never contend on shared addresses, and stream ordering guarantees Pass 2 reads finalized $S_g[p]$ values.

2. Disjoint counter-based or splittable PRNG substreams generate independent Markov chain trajectories $\{\theta_b^{(c)}\}_{b=1}^{B_{\mathrm{chain}}}$ across chains $c = 1, \dots, M$. Thus the chain means $\hat{C}_p^{(c)} = B_{\mathrm{chain}}^{-1}\sum_{b=1}^{B_{\mathrm{chain}}} C_p(\theta_b^{(c)})$ are independent and identically distributed with common variance $\operatorname{Var}(\hat{C}_p^{(1)}) \approx \sigma_p^2 / \mathrm{ESS}_{\mathrm{chain}}$ (by L53). Averaging across the $M$ independent chains gives

$$
\operatorname{Var}\!\left(\frac{1}{M}\sum_{c=1}^M \hat{C}_p^{(c)}\right) = \frac{1}{M^2}\sum_{c=1}^M \operatorname{Var}(\hat{C}_p^{(c)}) = \frac{\operatorname{Var}(\hat{C}_p^{(1)})}{M}.
$$

Conversely, repeating a rejected state within one chain adds lag-$1$ autocorrelation without introducing fresh randomness, keeping the denominator $1 + 2\sum_{k\ge 1} \rho_k$ scaling proportionally with the repeat multiplicity. $\square$

:::

:::

Report Monte Carlo uncertainty using chain-aware diagnostics or batch means. See [AQUIRE Appendix C](https://arxiv.org/html/2605.00682v1).`
  },

  'L60-qudit-algebra-mixed-dimension-registers': {
    theory: String.raw`### Write the operators on basis states

:::definition Qudit Shift, Clock, and Heisenberg–Weyl Operators

In local dimension $d \ge 2$ with orthonormal computational basis $\{|0\rangle, |1\rangle, \dots, |d-1\rangle\}$ of $\mathbb{C}^d$ and primitive $d$-th root of unity $\omega = \omega_d = e^{2\pi i / d}$, define the **shift operator** $X$ and **clock operator** $Z$ by

$$
X |j\rangle = |j + 1 \bmod d\rangle, \qquad Z |j\rangle = \omega^j |j\rangle, \qquad j \in \{0, \dots, d - 1\}.
$$

On a mixed-dimension register $\bigotimes_{s=1}^n \mathbb{C}^{d_s}$ with modular exponent tuples $u = (x, z)$ ($x_s, z_s \in \mathbb{Z}_{d_s}$), define the **Heisenberg–Weyl operator**

$$
W(x, z) = \bigotimes_{s=1}^n X_{d_s}^{x_s} Z_{d_s}^{z_s}.
$$

:::

:::theorem Heisenberg–Weyl Product and Commutation Phase Law

In dimension $d$, $X^d = Z^d = I$, $ZX = \omega XZ$, and for all integers $a, b \in \mathbb{Z}$, $Z^b X^a = \omega^{ab} X^a Z^b$. On a mixed-dimension register $\bigotimes_{s=1}^n \mathbb{C}^{d_s}$, two Heisenberg–Weyl operators $W(x, z)$ and $W(a, b)$ satisfy

$$
W(x, z) W(a, b) = \left(\prod_{s=1}^n \omega_{d_s}^{z_s a_s}\right) W(x + a,\, z + b),
$$

with slot-$s$ addition modulo $d_s$, and obey the commutation relation

$$
W(x, z) W(a, b) = \left(\prod_{s=1}^n \omega_{d_s}^{z_s a_s - x_s b_s}\right) W(a, b) W(x, z).
$$

In particular, on a homogeneous $n$-qudit register of dimension $d$, letting $\langle u, v \rangle = z \cdot a - x \cdot b \pmod d$ gives $W(u) W(v) = \omega_d^{\langle u, v \rangle} W(v) W(u)$.

:::proof

Fix a single site of dimension $d$. For any computational basis ket $|j\rangle$, applying $X$ $d$ times yields $X^d |j\rangle = |j + d \bmod d\rangle = |j\rangle$, and $Z^d |j\rangle = \omega^{dj} |j\rangle = (e^{2\pi i})^j |j\rangle = |j\rangle$, so $X^d = Z^d = I$. Evaluating $ZX$ and $XZ$ on $|j\rangle$ gives

$$
ZX|j\rangle = Z|j + 1 \bmod d\rangle = \omega^{j + 1 \bmod d} |j + 1 \bmod d\rangle = \omega^{j+1} |j + 1 \bmod d\rangle,
$$

since $\omega^d = 1$, whereas $XZ|j\rangle = \omega^j X|j\rangle = \omega^j |j + 1 \bmod d\rangle$. Because they match on every basis vector, $ZX = \omega XZ$.

For exponents $a, b \ge 0$ (extending to negative integers via $X^{-1} = X^{d-1}$ and $Z^{-1} = Z^{d-1}$), induction on $a$ gives $Z X^a = \omega^a X^a Z$ (since moving $Z$ past one factor of $X$ multiplies by $\omega$), and induction on $b$ moves each of the $b$ factors of $Z$ across $X^a$, yielding $Z^b X^a = \omega^{ab} X^a Z^b$.

On the tensor product $\bigotimes_{s=1}^n \mathbb{C}^{d_s}$, multiplication acts independently on each site $s$:

$$
\bigl(X_{d_s}^{x_s} Z_{d_s}^{z_s}\bigr)\bigl(X_{d_s}^{a_s} Z_{d_s}^{b_s}\bigr) = X_{d_s}^{x_s} \bigl(\omega_{d_s}^{z_s a_s} X_{d_s}^{a_s} Z_{d_s}^{z_s}\bigr) Z_{d_s}^{b_s} = \omega_{d_s}^{z_s a_s} X_{d_s}^{x_s + a_s \bmod d_s} Z_{d_s}^{z_s + b_s \bmod d_s},
$$

using $X_{d_s}^{d_s} = Z_{d_s}^{d_s} = I_{d_s}$. Taking the tensor product over $s = 1, \dots, n$ multiplies the local scalar phases to give the product formula. Exchanging $(x, z) \leftrightarrow (a, b)$ gives $W(a, b) W(x, z) = \bigl(\prod_{s=1}^n \omega_{d_s}^{b_s x_s}\bigr) W(x + a, z + b)$; dividing the two scalar factors yields $\prod_{s=1}^n \omega_{d_s}^{z_s a_s - x_s b_s}$, which reduces to $\omega_d^{\langle u, v \rangle}$ when every $d_s = d$. $\square$

:::

:::

In a mixed register with local dimensions $d_i$, each site's labels have their own modulus. A qutrit and a four-level site together have $12$ basis states labeled by pairs. On a qubit–qutrit register define $P = X_2 \otimes X_3$ and $Q = Z_2 \otimes Z_3$; then $QP = (\omega_2 \omega_3) PQ = -e^{2\pi i/3} PQ$.

### Know which labels form a field

:::definition Prime-Dimension Heisenberg–Weyl and Projective Clifford Quotient

For $n$ qudits of prime dimension $d = p$, let $\mathcal{H}_{n,p}$ be the group generated by $\{W(u) : u \in \mathbb{F}_p^{2n}\}$ and global phases, with center $Z(\mathcal{H}_{n,p}) = \{c I^{\otimes n}\} \cap \mathcal{H}_{n,p}$ and quotient $\overline{\mathcal{H}}_{n,p} = \mathcal{H}_{n,p} / Z(\mathcal{H}_{n,p}) \cong \mathbb{F}_p^{2n}$. Let $\mathcal{C}_{n,p}$ be the normalizer of $\mathcal{H}_{n,p}$ in $\mathcal{U}(p^n)$ (the **qudit Clifford group**), and let $\overline{\mathcal{C}}_{n,p} = \mathcal{C}_{n,p} / \mathrm{U}(1)$ be its projective quotient.

:::

:::theorem Symplectic Homomorphism over $\mathbb{F}_p$ and Zero-Divisor Obstruction for Composite $d$

1. For prime $d = p$, conjugation by any Clifford $U \in \mathcal{C}_{n,p}$ acts on labels $u = (x, z) \in \mathbb{F}_p^{2n}$ via a unique symplectic matrix $M_U \in \operatorname{Sp}(2n, \mathbb{F}_p)$ satisfying $U W(u) U^\dagger \propto W(M_U u)$. The map $[U] \mapsto M_U$ is a group homomorphism with kernel $\overline{\mathcal{H}}_{n,p}$, embedding $\overline{\mathcal{C}}_{n,p} / \overline{\mathcal{H}}_{n,p} \hookrightarrow \operatorname{Sp}(2n, \mathbb{F}_p)$ (in fact an isomorphism onto $\operatorname{Sp}(2n, \mathbb{F}_p)$).
2. For composite $d = ab$ with $1 < a, b < d$, the residue ring $\mathbb{Z}_d$ has nonzero zero divisors ($[a][b] = [0]$), so $X_d^a$ has order at most $b < d$ and $a$ has no multiplicative inverse modulo $d$, preventing field Gaussian elimination over $\mathbb{Z}_d$.

:::proof

1. For $U \in \mathcal{C}_{n,p}$, conjugation defines a map $\phi: \mathbb{F}_p^{2n} \to \mathbb{F}_p^{2n}$ and phase $\alpha(u) \in \mathrm{U}(1)$ by $U W(u) U^\dagger = \alpha(u) W(\phi(u))$. Comparing $U(W(u)W(v))U^\dagger = (U W(u) U^\dagger)(U W(v) U^\dagger)$ modulo global scalar phases gives $\phi(u + v) = \phi(u) + \phi(v)$ in $\mathbb{F}_p^{2n}$ for all $u, v$. Because $\mathbb{F}_p = \{0, 1, \dots, p-1\}$ is additively generated by $1$, $\phi(cu) = c\,\phi(u)$ for every $c \in \mathbb{F}_p$, so $\phi(u) = M_U u$ is $\mathbb{F}_p$-linear; invertibility of $U$ forces $\phi$ to be bijective, hence $M_U \in \operatorname{GL}(2n, \mathbb{F}_p)$. Conjugating the commutation relation $W(u) W(v) = \omega_p^{\langle u, v \rangle} W(v) W(u)$ by $U$ yields

$$
\omega_p^{\langle M_U u, M_U v \rangle} W(M_U v) W(M_U u) = \omega_p^{\langle u, v \rangle} W(M_U v) W(M_U u),
$$

so $\langle M_U u, M_U v \rangle \equiv \langle u, v \rangle \pmod p$ for all $u, v \in \mathbb{F}_p^{2n}$, proving $M_U \in \operatorname{Sp}(2n, \mathbb{F}_p)$ as in L07. Homomorphism compatibility $M_{UV} = M_U M_V$ follows from $U(V W(u) V^\dagger)U^\dagger$.

For the kernel, every Heisenberg–Weyl operator $W(w)$ conjugates $W(u)$ to $\omega_p^{\langle w, u \rangle} W(u)$, giving $M_{W(w)} = I$. Conversely, suppose $M_U = I$. On each site $s \in \{1, \dots, n\}$, $U X_{p,s} U^\dagger = \lambda_s X_{p,s}$ and $U Z_{p,s} U^\dagger = \mu_s Z_{p,s}$. Raising to the $p$-th power gives $I = \lambda_s^p I = \mu_s^p I$, so $\lambda_s = \omega_p^{b_s}$ and $\mu_s = \omega_p^{-a_s}$ for some $a_s, b_s \in \mathbb{F}_p$. Defining $W(a, b) = \bigotimes_{s=1}^n X_{p,s}^{a_s} Z_{p,s}^{b_s}$, the unitary $V = W(a, b)^{-1} U$ commutes with every $X_{p,s}$ and every $Z_{p,s}$. Because the joint eigenbasis $\{|j\rangle : j \in \mathbb{Z}_p^n\}$ of $\{Z_{p,s}\}$ has distinct eigenvalue tuples $(\omega_p^{j_1}, \dots, \omega_p^{j_n})$, commuting with every $Z_{p,s}$ forces $V$ to be diagonal in the computational basis; commuting with every $X_{p,s}$ then forces all diagonal entries $V_{j + e_s, j + e_s} = V_{j,j}$ to agree, so $V = c I$ and $[U] = [W(a, b)] \in \overline{\mathcal{H}}_{n,p}$.

2. When $d = ab$ with $1 < a, b < d$, by L03 $\gcd(a, d) = a > 1$, so Bézout's identity implies there is no integer $k$ with $ka \equiv 1 \pmod d$, and $[a][b] = [d] = [0]$ in $\mathbb{Z}_d$. Consequently $(X_d^a)^b = X_d^d = I_d$, so the cyclic group generated by $X_d^a$ has order $b < d$ and scalar multiplication by $k \in \mathbb{Z}_d$ cannot normalize a nonzero label $(a, 0)$ to $(1, 0)$ during Gaussian elimination. $\square$

:::

:::

For composite $d$, $\mathbb{Z}_d$ is a ring with zero divisors, so elimination steps that divide by every nonzero coefficient no longer apply; choose the modular description and the phase convention together when implementing qudit Clifford gates.`
  }
};
