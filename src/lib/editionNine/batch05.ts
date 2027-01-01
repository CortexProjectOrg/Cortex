import type { EditionNineContentUpgrade } from './types';

export const EDITION_NINE_BATCH_05: Record<string, EditionNineContentUpgrade> = {
  'L49-quantum-observable-estimation-budget': {
    lemmaSection: String.raw`### Supporting Lemma: Hoeffding Concentration and the High-Probability Budget Factor

The Neyman variance calculation above bounds the mean-squared error $\operatorname{Var}(\hat{H}) \le \epsilon^2$, which by Chebyshev's inequality alone only yields a polynomial tail guarantee. To turn a variance budget into an exponential confidence guarantee $\mathbb{P}(|\hat{H} - \langle H \rangle| < \epsilon) \ge 1 - \delta$, we establish the exact Hoeffding moment-generating-function bound directly for bounded Pauli shot outcomes.

:::lemma Hoeffding Tail Bound and High-Probability Shot Budget for Independent Pauli Estimation

Let $H = c_0 I + \sum_{j=1}^M c_j P_j$ and let $\hat{H} = c_0 + \sum_{j=1}^M c_j \hat{P}_j$ be the independent Pauli estimator constructed from $N_j \ge 1$ i.i.d. Born-rule outcomes $m_{j,k} \in \{+1, -1\}$ per term $P_j$ with $\|c_{\neq I}\|_1 = \sum_{j=1}^M |c_j| > 0$. Then for every tolerance $\epsilon > 0$,

$$
\mathbb{P}\!\left(\lvert \hat{H} - \langle H \rangle \rvert \ge \epsilon\right) \le 2\exp\!\left(-\frac{\epsilon^2}{2 \sum_{j=1}^M c_j^2 / N_j}\right).
$$

In particular, if $N_j \ge N \frac{|c_j|}{\|c_{\neq I}\|_1}$ for every $j$ with $c_j \neq 0$, choosing $N \ge \frac{2 \|c_{\neq I}\|_1^2}{\epsilon^2}\ln(2/\delta)$ guarantees $\mathbb{P}(|\hat{H} - \langle H \rangle| < \epsilon) \ge 1 - \delta$ for any state $|\psi\rangle$.

:::proof

First prove Hoeffding's lemma for an arbitrary zero-mean random variable $Z$ supported on a bounded interval $[a, b]$ of width $w = b - a \ge 0$. Define the cumulant-generating function $\psi(\lambda) = \ln \mathbb{E}[e^{\lambda Z}]$ for $\lambda \in \mathbb{R}$. Differentiating twice under the expectation (valid since $Z$ is bounded) gives

$$
\psi'(\lambda) = \frac{\mathbb{E}[Z e^{\lambda Z}]}{\mathbb{E}[e^{\lambda Z}]}, \qquad \psi''(\lambda) = \frac{\mathbb{E}[Z^2 e^{\lambda Z}]}{\mathbb{E}[e^{\lambda Z}]} - \left(\frac{\mathbb{E}[Z e^{\lambda Z}]}{\mathbb{E}[e^{\lambda Z}]}\right)^2 = \operatorname{Var}_{\mathbb{P}_\lambda}(Z),
$$

where $\mathbb{P}_\lambda$ is the tilted probability measure $d\mathbb{P}_\lambda(z) = \frac{e^{\lambda z}}{\mathbb{E}[e^{\lambda Z}]}\,d\mathbb{P}(z)$, also supported on $[a, b]$. Letting $m = \frac{a+b}{2}$, every $z \in [a, b]$ satisfies $|z - m| \le \frac{w}{2}$, so

$$
\psi''(\lambda) = \inf_{t \in \mathbb{R}} \mathbb{E}_{\mathbb{P}_\lambda}\!\left[(Z - t)^2\right] \le \mathbb{E}_{\mathbb{P}_\lambda}\!\left[(Z - m)^2\right] \le \frac{w^2}{4}.
$$

Since $\psi(0) = 0$ and $\psi'(0) = \mathbb{E}[Z] = 0$, Taylor's theorem at $0$ gives $\psi(\lambda) = \frac{1}{2}\psi''(\xi)\lambda^2 \le \frac{\lambda^2 w^2}{8}$ for all $\lambda \in \mathbb{R}$, i.e., $\mathbb{E}[e^{\lambda Z}] \le \exp(\lambda^2 w^2 / 8)$.

Now write $\hat{H} - \langle H \rangle = \sum_{j=1}^M \sum_{k=1}^{N_j} X_{j,k}$ where $X_{j,k} = \frac{c_j}{N_j}(m_{j,k} - \langle P_j \rangle)$. Since $m_{j,k} \in \{-1, +1\}$ and $\mathbb{E}[m_{j,k}] = \langle P_j \rangle$, each $X_{j,k}$ has mean zero and lies in an interval of width $w_{j,k} = \frac{2|c_j|}{N_j}$. By independence across all terms $j$ and shots $k$, for any $\lambda > 0$,

$$
\mathbb{E}\!\left[e^{\lambda(\hat{H} - \langle H \rangle)}\right] = \prod_{j=1}^M \prod_{k=1}^{N_j} \mathbb{E}\!\left[e^{\lambda X_{j,k}}\right] \le \exp\!\left(\frac{\lambda^2}{8} \sum_{j=1}^M N_j \left(\frac{2|c_j|}{N_j}\right)^2\right) = \exp\!\left(\frac{\lambda^2}{2} S\right),
$$

where $S = \sum_{j=1}^M \frac{c_j^2}{N_j} > 0$. Applying Markov's inequality to the nonnegative random variable $e^{\lambda(\hat{H} - \langle H \rangle)}$ yields

$$
\mathbb{P}(\hat{H} - \langle H \rangle \ge \epsilon) \le e^{-\lambda \epsilon} \mathbb{E}\!\left[e^{\lambda(\hat{H} - \langle H \rangle)}\right] \le \exp\!\left(-\lambda \epsilon + \frac{\lambda^2}{2} S\right).
$$

Setting $\lambda = \epsilon / S > 0$ minimizes the exponent and gives $\mathbb{P}(\hat{H} - \langle H \rangle \ge \epsilon) \le \exp(-\frac{\epsilon^2}{2S})$. Repeating the identical bound for $-(\hat{H} - \langle H \rangle) = \sum_{j,k} (-X_{j,k})$ (which has the same mean zero and interval width) and applying the union bound produces

$$
\mathbb{P}(\lvert \hat{H} - \langle H \rangle \rvert \ge \epsilon) \le 2\exp\!\left(-\frac{\epsilon^2}{2 S}\right) = 2\exp\!\left(-\frac{\epsilon^2}{2 \sum_{j=1}^M c_j^2 / N_j}\right).
$$

Finally, when $N_j \ge N \frac{|c_j|}{\|c_{\neq I}\|_1}$ for all $j$ with $c_j \neq 0$, we have

$$
S = \sum_{c_j \neq 0} \frac{c_j^2}{N_j} \le \sum_{c_j \neq 0} \frac{c_j^2}{N |c_j| / \|c_{\neq I}\|_1} = \frac{\|c_{\neq I}\|_1}{N} \sum_{j=1}^M |c_j| = \frac{\|c_{\neq I}\|_1^2}{N}.
$$

Substituting $N \ge \frac{2 \|c_{\neq I}\|_1^2}{\epsilon^2}\ln(2/\delta)$ gives $\frac{\epsilon^2}{2S} \ge \frac{\epsilon^2 N}{2\|c_{\neq I}\|_1^2} \ge \ln(2/\delta)$, so $2\exp(-\frac{\epsilon^2}{2S}) \le \delta$, proving $\mathbb{P}(|\hat{H} - \langle H \rangle| < \epsilon) \ge 1 - \delta$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Identity-Term Invariance and Worst-Case Shot Budget).** Let $H = c_0 I + \sum_{j=1}^M c_j P_j$ and $\hat{H} = c_0 + \sum_{j=1}^M c_j \hat{P}_j$ be the independent Pauli estimator.
1. Prove formally that for every quantum state $|\psi\rangle$ and every shot allocation $\{N_j\}_{j=1}^M$, adding $c_0 I$ adds zero shots to the budget and leaves $\operatorname{Var}(\hat{H})$ unchanged.
2. Given $\|c_{\neq I}\|_1 = \sum_{j=1}^M |c_j| = 50.0$ and target standard error $\epsilon = 0.01$, compute and prove the exact worst-case sufficient budget $N_{\text{sufficient}}$ and the acquisition duration in minutes at a hardware rate of $10^4\text{ shots/s}$.

:::hint

Use the variance identity $\operatorname{Var}(c_0 + Y) = \operatorname{Var}(Y)$ for any constant $c_0 \in \mathbb{R}$, then substitute $\|c_{\neq I}\|_1$ and $\epsilon$ into the ceiling formula for $N_{\text{sufficient}}$.

:::

:::solution

**Formal Proof.**
1. Because $I|\psi\rangle = |\psi\rangle$ for every normalized state $|\psi\rangle$, the identity expectation $\langle I \rangle = 1$ is deterministic and requires zero quantum measurements. Setting $\hat{H}_{\neq I} = \sum_{j=1}^M c_j \hat{P}_j$, we have $\hat{H} = c_0 + \hat{H}_{\neq I}$ and $\mathbb{E}[\hat{H}] = c_0 + \mathbb{E}[\hat{H}_{\neq I}]$. Therefore
$$
\operatorname{Var}(\hat{H}) = \mathbb{E}\!\left[(\hat{H} - \mathbb{E}[\hat{H}])^2\right] = \mathbb{E}\!\left[\bigl((c_0 + \hat{H}_{\neq I}) - (c_0 + \mathbb{E}[\hat{H}_{\neq I}])\bigr)^2\right] = \operatorname{Var}(\hat{H}_{\neq I}).
$$
Thus $c_0$ contributes neither variance nor shot cost to $N_{\text{sufficient}}$.

2. By the Neyman sufficiency theorem, allocating $N_j \propto |c_j|$ with total budget $N_{\text{sufficient}} = \lceil \epsilon^{-2} \|c_{\neq I}\|_1^2 \rceil$ guarantees $\operatorname{Var}(\hat{H}) \le \epsilon^2$ for every $|\psi\rangle$. Substituting $\|c_{\neq I}\|_1 = 50.0$ and $\epsilon = 0.01$ gives
$$
N_{\text{sufficient}} = \left\lceil \frac{50.0^2}{0.01^2} \right\rceil = \left\lceil (5000)^2 \right\rceil = 2.5 \times 10^7\text{ shots}.
$$
At a fixed sampling rate of $r = 10^4\text{ shots/s}$, the total acquisition time is
$$
T = \frac{2.5 \times 10^7}{10^4\text{ shots/s}} = 2{,}500\text{ s} = \frac{2{,}500}{60}\text{ min} = \frac{125}{3}\text{ min} \approx 41.67\text{ min}.
$$
Hence $c_0 I$ is excluded from the budget and $2.5 \times 10^7$ shots require $41\frac{2}{3}\text{ min}$. $\square$

:::

**Exercise 2 (Variance Penalty of Uniform Allocation).** Suppose all $M \ge 1$ non-identity Pauli terms satisfy $c_j \neq 0$ and have maximal single-shot variance $\sigma_j^2 = 1$. Compare the estimator variance $\operatorname{Var}(\hat{H}_{\mathrm{unif}})$ under uniform allocation $N_j = N / M$ against $\operatorname{Var}(\hat{H}_{\mathrm{prop}})$ under coefficient-proportional allocation $N_j = N |c_j| / \|c_{\neq I}\|_1$ (treating $N_j > 0$ continuously). Prove that

$$
\frac{\operatorname{Var}(\hat{H}_{\mathrm{unif}})}{\operatorname{Var}(\hat{H}_{\mathrm{prop}})} = \frac{M \sum_{j=1}^M c_j^2}{\left(\sum_{j=1}^M |c_j|\right)^2} \ge 1,
$$

with equality if and only if $|c_1| = |c_2| = \cdots = |c_M|$.

:::hint

Compute both variances directly from $\operatorname{Var}(\hat{H}) = \sum_{j=1}^M c_j^2 \sigma_j^2 / N_j$, take their ratio, and apply Cauchy–Schwarz to $(|c_1|, \dots, |c_M|)$ and $(1, \dots, 1)$.

:::

:::solution

**Formal Proof.**
With $\sigma_j^2 = 1$, substituting $N_j = N / M$ into $\operatorname{Var}(\hat{H}) = \sum_{j=1}^M \frac{c_j^2 \sigma_j^2}{N_j}$ yields
$$
\operatorname{Var}(\hat{H}_{\mathrm{unif}}) = \sum_{j=1}^M \frac{c_j^2}{N / M} = \frac{M \sum_{j=1}^M c_j^2}{N}.
$$
Substituting $N_j = N |c_j| / \|c_{\neq I}\|_1$ where $\|c_{\neq I}\|_1 = \sum_{j=1}^M |c_j| > 0$ yields
$$
\operatorname{Var}(\hat{H}_{\mathrm{prop}}) = \sum_{j=1}^M \frac{c_j^2}{N |c_j| / \|c_{\neq I}\|_1} = \frac{\|c_{\neq I}\|_1}{N} \sum_{j=1}^M |c_j| = \frac{\left(\sum_{j=1}^M |c_j|\right)^2}{N}.
$$
Dividing the two expressions cancels $N$ and gives
$$
\frac{\operatorname{Var}(\hat{H}_{\mathrm{unif}})}{\operatorname{Var}(\hat{H}_{\mathrm{prop}})} = \frac{M \sum_{j=1}^M c_j^2}{\left(\sum_{j=1}^M |c_j|\right)^2}.
$$
Applying the Cauchy–Schwarz inequality to the vectors $u = (|c_1|, \dots, |c_M|)$ and $v = (1, \dots, 1)$ in $\mathbb{R}^M$ produces
$$
\left(\sum_{j=1}^M |c_j|\right)^2 = \left(\sum_{j=1}^M |c_j| \cdot 1\right)^2 \le \left(\sum_{j=1}^M c_j^2\right)\left(\sum_{j=1}^M 1^2\right) = M \sum_{j=1}^M c_j^2.
$$
Dividing by $(\sum_{j=1}^M |c_j|)^2 > 0$ proves that the ratio is at least $1$. By the equality condition of Cauchy–Schwarz, equality holds if and only if $u$ and $v$ are linearly dependent, i.e., there exists $\lambda > 0$ with $|c_j| = \lambda$ for all $j = 1, \dots, M$. $\square$

:::

**Exercise 3 (Integer Rounding Overhead Above Continuous Neyman Allocation).** Suppose $s_j = |c_j|\sigma_j > 0$ for every $j = 1, \dots, M$, set $S_1 = \sum_{j=1}^M s_j$ and $N_{\mathrm{opt}} = S_1^2 / \epsilon^2$, and define the rounded integer shot counts $n_j = \left\lceil N_{\mathrm{opt}} \frac{s_j}{S_1} \right\rceil \in \mathbb{Z}_{\ge 1}$. Prove that:
1. The total integer shot count satisfies $N_{\mathrm{opt}} \le \sum_{j=1}^M n_j < N_{\mathrm{opt}} + M$.
2. The realized estimator variance $\operatorname{Var}(\hat{H}) = \sum_{j=1}^M \frac{s_j^2}{n_j}$ satisfies $\operatorname{Var}(\hat{H}) \le \epsilon^2$.

:::hint

Use the ceiling bounds $x \le \lceil x \rceil < x + 1$ for every real $x$, sum over $j = 1, \dots, M$, and compare each term $s_j^2 / n_j$ termwise against $s_j^2 / (N_{\mathrm{opt}} s_j / S_1)$.

:::

:::solution

**Formal Proof.**
1. For each $j \in \{1, \dots, M\}$, set $x_j = N_{\mathrm{opt}} \frac{s_j}{S_1} > 0$. By definition of the ceiling function, $x_j \le \lceil x_j \rceil < x_j + 1$, so $n_j \ge x_j$ and $n_j < x_j + 1$ (in particular $n_j \ge 1$). Summing over $j = 1, \dots, M$ and noting $\sum_{j=1}^M x_j = N_{\mathrm{opt}} \frac{\sum_{j=1}^M s_j}{S_1} = N_{\mathrm{opt}}$ gives
$$
N_{\mathrm{opt}} = \sum_{j=1}^M x_j \le \sum_{j=1}^M n_j < \sum_{j=1}^M (x_j + 1) = N_{\mathrm{opt}} + M.
$$

2. Because $n_j \ge x_j = N_{\mathrm{opt}} \frac{s_j}{S_1} > 0$ and $s_j^2 > 0$, inverting inequalities yields $\frac{s_j^2}{n_j} \le \frac{s_j^2}{N_{\mathrm{opt}} s_j / S_1} = \frac{S_1 s_j}{N_{\mathrm{opt}}}$ for every $j$. Summing over $j = 1, \dots, M$ gives
$$
\operatorname{Var}(\hat{H}) = \sum_{j=1}^M \frac{s_j^2}{n_j} \le \frac{S_1}{N_{\mathrm{opt}}} \sum_{j=1}^M s_j = \frac{S_1^2}{N_{\mathrm{opt}}} = \epsilon^2,
$$
since $N_{\mathrm{opt}} = S_1^2 / \epsilon^2$. $\square$

:::`
  },

  'L50-commutation-graphs-clique-covers': {
    lemmaSection: String.raw`### Supporting Lemma: Symplectic Bound on Pairwise Anticommuting Pauli Sets

Because the minimum clique cover size $\theta(G)$ equals the chromatic number $\chi(\overline{G})$ of the anticommutation graph $\overline{G}$, every pairwise anticommuting set of observables forces distinct measurement groups. Here we prove directly over $\mathbb{F}_2$ both this pigeonhole lower bound and the sharp $2n + 1$ upper bound on the number of pairwise anticommuting $n$-qubit Pauli operators.

:::lemma Clique Cover Lower Bound and Symplectic Rank Limit on Anticommuting Sets

Let $G = (V, E)$ be the general commutation graph on $V \subseteq \mathcal{P}_n \setminus \{I\}$ and let $\omega(\overline{G})$ denote the maximum cardinality of a pairwise anticommuting subset of $V$. Then

$$
\theta(G) = \chi(\overline{G}) \ge \omega(\overline{G}) \quad \text{and} \quad \omega(\overline{G}) \le 2n + 1.
$$

:::proof

First, if $A = \{Q_1, \dots, Q_m\} \subseteq V$ is pairwise anticommuting ($m = \omega(\overline{G})$), then for any two distinct indices $a \neq b$, $\omega(Q_a, Q_b) = 1$, so $\{Q_a, Q_b\} \notin E$. Hence no GC clique in $G$ can contain more than one element of $A$. In any clique cover $\{C_1, \dots, C_K\}$ of $G$, the $m$ elements of $A$ must therefore lie in $m$ distinct cliques, giving $K \ge m$; taking the minimum over all clique covers yields $\theta(G) \ge \omega(\overline{G})$.

Second, let $u_a = (x_a, z_a)^{\mathsf{T}} \in \mathbb{F}_2^{2n}$ be the binary symplectic label of $Q_a$ for $a = 1, \dots, m$, and stack these labels as columns of the matrix $U = [u_1 \mid \cdots \mid u_m] \in \mathbb{F}_2^{2n \times m}$. Let $\Omega = \begin{pmatrix} 0 & I_n \\ I_n & 0 \end{pmatrix} \in \mathbb{F}_2^{2n \times 2n}$ represent the symplectic form $\omega(Q_a, Q_b) = u_a^{\mathsf{T}} \Omega u_b \pmod 2$ over $\mathbb{F}_2$, and define the $m \times m$ symplectic Gram matrix $M = U^{\mathsf{T}} \Omega U \in \mathbb{F}_2^{m \times m}$. Because every $Q_a$ commutes with itself ($M_{aa} = 0$) and anticommutes with every $Q_b$ for $b \neq a$ ($M_{ab} = 1$), we have

$$
M = J_m - I_m \in \mathbb{F}_2^{m \times m},
$$

where $J_m$ is the $m \times m$ all-ones matrix and $I_m$ is the identity matrix over $\mathbb{F}_2$.

Suppose $m$ is even. Then $J_m^2 = m J_m = 0$ in $\mathbb{F}_2$, and $2 J_m = 0$ in $\mathbb{F}_2$, so

$$
M^2 = (J_m - I_m)^2 = J_m^2 - 2J_m + I_m = I_m \pmod 2.
$$

Thus $M$ is invertible over $\mathbb{F}_2$ and has $\mathbb{F}_2$-rank $m$. Since $M = U^{\mathsf{T}} \Omega U$ and $U$ has $2n$ rows,

$$
m = \operatorname{rank}_{\mathbb{F}_2}(M) = \operatorname{rank}_{\mathbb{F}_2}(U^{\mathsf{T}} \Omega U) \le \operatorname{rank}_{\mathbb{F}_2}(U) \le 2n.
$$

If $m$ is odd, then $\{Q_1, \dots, Q_{m-1}\}$ is a pairwise anticommuting set of even size $m - 1$, so applying the even case gives $m - 1 \le 2n$, i.e., $m \le 2n + 1$. Consequently $\omega(\overline{G}) \le 2n + 1$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (GC vs. QWC Cliques on Two-Qubit Bell Observables).** Let $V = \{X_1 X_2, Z_1 Z_2, Y_1 Y_2\} \subset \mathcal{P}_2 \setminus \{I\}$.
1. Using the wire-overlap parity characterization $\omega(P_i, P_j) \equiv k \pmod 2$, prove rigorously which pairs in $V$ commute and construct both the general commutation graph $G = (V, E)$ and its anticommutation complement $\overline{G} = (V, \overline{E})$.
2. Prove that $\theta(G) = \theta_{\mathrm{part}}(G) = \chi(\overline{G}) = 1$ under general commutation, whereas any qubitwise commuting (QWC) partition of $V$ requires exactly $3$ cliques.

:::hint

Count the qubit wires $q \in \{1, 2\}$ where two operators carry distinct non-identity single-qubit Paulis from $\{X, Y, Z\}$, then check whether that count is $0$ (QWC) or merely even (GC).

:::

:::solution

**Formal Proof.**
1. Write each pair $(P_i, P_j)$ across wires $q = 1, 2$:
   - For $(X_1 X_2, Z_1 Z_2)$, wire $1$ carries $(X, Z)$ and wire $2$ carries $(X, Z)$, so $k = 2$ wires have distinct non-identity Paulis.
   - For $(X_1 X_2, Y_1 Y_2)$, wire $1$ carries $(X, Y)$ and wire $2$ carries $(X, Y)$, so $k = 2$.
   - For $(Z_1 Z_2, Y_1 Y_2)$, wire $1$ carries $(Z, Y)$ and wire $2$ carries $(Z, Y)$, so $k = 2$.
   By the wire-overlap parity characterization, $[P_i, P_j] = 0$ if and only if $k \equiv 0 \pmod 2$. Because $k = 2$ is even for all three pairs, every pair commutes: $E$ is the complete triangle $K_3$ on $V$, while $\overline{E} = \emptyset$ (three isolated vertices in $\overline{G}$).

2. Because $G = K_3$, the entire set $V$ forms a single GC clique, so $\theta(G) \le 1$; since $V \neq \emptyset$, $\theta(G) \ge 1$, giving $\theta(G) = \theta_{\mathrm{part}}(G) = 1$. Equivalently, $\overline{G}$ has no edges, so assigning color $1$ to all three vertices gives a valid proper coloring and $\chi(\overline{G}) = 1$. By contrast, two operators belong to a common QWC clique if and only if $k = 0$. Since every pair in $V$ has $k = 2 > 0$, no two elements of $V$ can share a QWC clique; hence every QWC clique in $V$ is a singleton and any QWC cover requires exactly $|V| = 3$ cliques. $\square$

:::

**Exercise 2 (Neyman Dominance of Merging vs. Equal-Shot Variance Inflation).** Let $A, B \subset V$ be disjoint cliques whose union $A \cup B$ is also a clique, and write $S_A = \sum_{P_i \in A} c_i P_i$ and $S_B = \sum_{P_j \in B} c_j P_j$ with state-dependent variances $V_A = \operatorname{Var}(S_A)$ and $V_B = \operatorname{Var}(S_B)$.
1. Prove that under continuous Neyman shot allocation of a total budget $N > 0$, measuring $A \cup B$ as one clique never increases variance relative to measuring $A$ and $B$ as two independent cliques:
   $$
   \frac{\operatorname{Var}(S_A + S_B)}{N} \le \frac{(\sqrt{V_A} + \sqrt{V_B})^2}{N}.
   $$
2. Give an explicit $3$-qubit state $|\psi\rangle$ and $3$-term commuting Hamiltonian $H = c_1 P_1 + c_2 P_2 + c_3 P_3$ demonstrating that under equal-shot allocation ($N/K$ shots per clique), merging $\{P_1\}$ and $\{P_2\}$ from $K = 3$ cliques into $K = 2$ cliques strictly increases the total estimator variance.

:::hint

Expand $\operatorname{Var}(S_A + S_B) = V_A + V_B + 2\operatorname{Cov}(S_A, S_B)$ and apply Cauchy–Schwarz for part (1). For part (2), use an entangled Bell state $|\Phi^+\rangle_{12} \otimes |+\rangle_3$ with large coefficients on $Z_1, Z_2$ and a small coefficient on $Z_3$.

:::

:::solution

**Formal Proof.**
1. Under independent measurements of $A$ and $B$ with $N_A + N_B = N$, Cauchy–Schwarz gives minimum variance $\frac{(\sqrt{V_A} + \sqrt{V_B})^2}{N} = \frac{V_A + V_B + 2\sqrt{V_A V_B}}{N}$. Under a single joint measurement of $A \cup B$ with all $N$ shots,
$$
\frac{\operatorname{Var}(S_A + S_B)}{N} = \frac{V_A + V_B + 2\operatorname{Cov}(S_A, S_B)}{N}.
$$
By Cauchy–Schwarz on centered random variables, $\operatorname{Cov}(S_A, S_B) \le |\operatorname{Cov}(S_A, S_B)| \le \sqrt{V_A V_B}$, which implies $\operatorname{Var}(S_A + S_B) \le (\sqrt{V_A} + \sqrt{V_B})^2$, proving the inequality.

2. Take $n = 3$ qubits in the state $|\psi\rangle = \frac{1}{\sqrt{2}}(|00\rangle + |11\rangle)_{12} \otimes |+\rangle_3$ and the mutually commuting Hamiltonian $H = 10 Z_1 + 10 Z_2 + Z_3$. On $|\psi\rangle$, $\langle Z_1 \rangle = \langle Z_2 \rangle = \langle Z_3 \rangle = 0$ and $\langle Z_1 Z_2 \rangle = 1$, so $\operatorname{Var}(Z_1) = \operatorname{Var}(Z_2) = \operatorname{Var}(Z_3) = 1$ and $\operatorname{Cov}(Z_1, Z_2) = \langle Z_1 Z_2 \rangle - \langle Z_1 \rangle\langle Z_2 \rangle = 1$.
   - Under the $3$-clique partition $\{\{Z_1\}, \{Z_2\}, \{Z_3\}\}$ with equal shots $N_1 = N_2 = N_3 = N/3$:
     $$
     \operatorname{Var}_{\mathrm{3\text{-}clique}}(\hat{H}) = \frac{3}{N}\bigl(10^2(1) + 10^2(1) + 1^2(1)\bigr) = \frac{603}{N}.
     $$
   - Merging $\{Z_1\}$ and $\{Z_2\}$ into $C_{12} = \{Z_1, Z_2\}$ with $C_3 = \{Z_3\}$ gives $K = 2$ cliques with equal shots $N_{12} = N_3 = N/2$. The intra-clique variance of $C_{12}$ is $10^2(1) + 10^2(1) + 2(10)(10)\operatorname{Cov}(Z_1, Z_2) = 400$, so
     $$
     \operatorname{Var}_{\mathrm{2\text{-}clique}}(\hat{H}) = \frac{2}{N}(400 + 1) = \frac{802}{N} > \frac{603}{N}.
     $$
   Thus positive intra-clique covariance causes fewer settings ($K=2$ vs. $K=3$) to yield strictly higher estimator variance under equal-shot allocation. $\square$

:::

**Exercise 3 (Chromatic Bound for Single-Qubit Paulis and Maximal GC Clique Size).**
1. Prove that for $n = 1$ qubit and $V = \{X, Y, Z\}$, the commutation graph has $\theta(G) = \chi(\overline{G}) = 3$.
2. For arbitrary $n \ge 1$, prove that any GC clique $C \subseteq \mathcal{P}_n \setminus \{I\}$ of unsigned non-identity Pauli operators has cardinality $|C| \le 2^n - 1$.

:::hint

For (2), examine the $\mathbb{F}_2$-linear span $W \subseteq \mathbb{F}_2^{2n}$ of the binary symplectic labels of $C$, note that $W \subseteq W^\perp$ for the nondegenerate symplectic form $\omega$, and count nonzero vectors in $W$.

:::

:::solution

**Formal Proof.**
1. On $n = 1$ qubit, every pair in $\{X, Y, Z\}$ has $k = 1$ wire with distinct non-identity Paulis ($1 \equiv 1 \pmod 2$), so every pair anticommutes. Hence $E = \emptyset$ and $\overline{G} = K_3$. Because any proper coloring of $K_3$ requires $3$ distinct colors, $\theta(G) = \chi(K_3) = 3$.

2. Let $\ell: \mathcal{P}_n / \{\pm I, \pm iI\} \to \mathbb{F}_2^{2n}$ map each unsigned Pauli operator to its binary symplectic label $u = (x, z)^{\mathsf{T}}$. Because $C$ consists of distinct unsigned non-identity Pauli operators, $\ell$ is injective on $C$ and $0 \notin \ell(C)$. Let $W = \operatorname{span}_{\mathbb{F}_2}(\ell(C)) \subseteq \mathbb{F}_2^{2n}$. By bilinearity of $\omega(u, v) = u^{\mathsf{T}} \Omega v \pmod 2$ and pairwise commutation in $C$, $\omega(u, v) = 0$ for all $u, v \in W$, so $W \subseteq W^\perp = \{v \in \mathbb{F}_2^{2n} : u^{\mathsf{T}}\Omega v = 0\ \forall u \in W\}$. Since $\Omega = \begin{pmatrix} 0 & I_n \\ I_n & 0 \end{pmatrix}$ is invertible over $\mathbb{F}_2$, the map $v \mapsto B^{\mathsf{T}} \Omega v$ (where the columns of $B \in \mathbb{F}_2^{2n \times r}$ form a basis of $W$ of dimension $r = \dim W$) is surjective onto $\mathbb{F}_2^r$ with kernel $W^\perp$, giving $\dim W + \dim W^\perp = 2n$. From $W \subseteq W^\perp$ we get $r \le 2n - r$, hence $r \le n$. Since $\ell(C) \subseteq W \setminus \{0\}$ and $|W| = 2^r$, we conclude $|C| = |\ell(C)| \le 2^r - 1 \le 2^n - 1$. $\square$

:::`
  },

  'L51-rotated-cliques-diagonalization-circuits': {
    lemmaSection: String.raw`### Supporting Lemma: Symplectic Rank Bound for Isotropic Subspaces

The simultaneous diagonalization algorithm assumes that a maximal linearly independent subset of commuting clique labels has size $r \le n$. Below we establish this rank bound purely from $\mathbb{F}_2$ symplectic linear algebra, guaranteeing that every commuting clique fits onto at most $n$ independent pivot wires.

:::lemma Dimension Bound for Symplectic Isotropic Subspaces

Let $\omega(u, v) = x \cdot z' + z \cdot x' \pmod 2$ be the standard symplectic bilinear form on $\mathbb{F}_2^{2n}$, represented as $\omega(u, v) = u^{\mathsf{T}} \Omega v$ with $\Omega = \begin{pmatrix} 0 & I_n \\ I_n & 0 \end{pmatrix} \in \mathbb{F}_2^{2n \times 2n}$. If $W \subseteq \mathbb{F}_2^{2n}$ is an isotropic subspace ($\omega(u, v) = 0$ for all $u, v \in W$), then $r = \dim_{\mathbb{F}_2}(W) \le n$, and consequently every commuting clique $C \subset \mathcal{P}_n \setminus \{\pm I\}$ of distinct unsigned Pauli strings has $\mathbb{F}_2$-rank $r \le n$ and cardinality $|C| \le 2^r - 1 \le 2^n - 1$.

:::proof

Let $r = \dim_{\mathbb{F}_2}(W)$. If $r = 0$, the bound $0 \le n$ holds trivially; assume $r \ge 1$ and choose a basis $\{e_1, \dots, e_r\}$ of $W$. Arrange these vectors as columns of a matrix $B \in \mathbb{F}_2^{2n \times r}$, which has $\mathbb{F}_2$-rank $r$. Define the $\mathbb{F}_2$-linear map $T: \mathbb{F}_2^{2n} \to \mathbb{F}_2^r$ by

$$
T(v) = B^{\mathsf{T}} \Omega v, \qquad (T(v))_a = e_a^{\mathsf{T}} \Omega v = \omega(e_a, v) \pmod 2 \quad (a = 1, \dots, r).
$$

Observe that $\Omega^2 = \begin{pmatrix} I_n & 0 \\ 0 & I_n \end{pmatrix} = I_{2n}$ over $\mathbb{F}_2$, so $\Omega$ is invertible. Because $B^{\mathsf{T}} \in \mathbb{F}_2^{r \times 2n}$ has rank $r$ and $\Omega$ is invertible, the matrix $B^{\mathsf{T}}\Omega$ has rank $r$, meaning $\dim_{\mathbb{F}_2}(\operatorname{im} T) = r$. By bilinearity of $\omega$, a vector $v \in \mathbb{F}_2^{2n}$ satisfies $T(v) = 0$ if and only if $\omega(w, v) = 0$ for every $w \in W$, so $\ker(T) = W^\perp$. Applying the rank-nullity theorem over $\mathbb{F}_2$ gives

$$
\dim_{\mathbb{F}_2}(W^\perp) + \dim_{\mathbb{F}_2}(\operatorname{im} T) = 2n \implies \dim_{\mathbb{F}_2}(W^\perp) = 2n - r.
$$

Because $W$ is isotropic, every $w \in W$ satisfies $\omega(u, w) = 0$ for all $u \in W$, hence $W \subseteq W^\perp$. Comparing dimensions gives

$$
r = \dim_{\mathbb{F}_2}(W) \le \dim_{\mathbb{F}_2}(W^\perp) = 2n - r \implies 2r \le 2n \implies r \le n.
$$

Finally, let $C \subset \mathcal{P}_n \setminus \{\pm I\}$ be a commuting clique of distinct unsigned Pauli strings. Their binary symplectic labels $\ell(P_j) \in \mathbb{F}_2^{2n} \setminus \{0\}$ satisfy $\omega(\ell(P_i), \ell(P_j)) = 0$ for all $i, j$, so $W = \operatorname{span}_{\mathbb{F}_2}\{\ell(P_j) : P_j \in C\}$ is isotropic of dimension $r \le n$. Since $\ell$ is injective on unsigned Paulis and $0 \notin \ell(C)$, we obtain $|C| \le |W \setminus \{0\}| = 2^r - 1 \le 2^n - 1$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Clifford Conjugation and Parity Decoding on a Two-Qubit Clique).** Let $U = H_1\,\mathrm{CNOT}_{1\to 2}$ on $n = 2$ qubits (control $1$, target $2$) and let $C = \{P_1, P_2, P_3\} = \{X_1 X_2, Z_1 Z_2, Y_1 Y_2\}$.
1. Using the Clifford conjugation identities $H X H = Z$, $H Z H = X$, $\mathrm{CNOT}_{1\to 2}(X_1 I_2)\mathrm{CNOT}_{1\to 2} = X_1 X_2$, and $\mathrm{CNOT}_{1\to 2}(I_1 Z_2)\mathrm{CNOT}_{1\to 2} = Z_1 Z_2$ (together with $\mathrm{CNOT}_{1\to 2}^\dagger = \mathrm{CNOT}_{1\to 2}$), prove that $U P_1 U^\dagger = Z_1$, $U P_2 U^\dagger = Z_2$, and $U P_3 U^\dagger = -Z_1 Z_2$, and identify $(r_j, z_j)$ for $j = 1, 2, 3$.
2. Evaluate the classical XOR parity decoder $y_j(b) = (-1)^{r_j + z_j \cdot b \pmod 2}$ at $b = (1, 0)$ and $b = (1, 1)$, and prove that $y_1(b) y_2(b) y_3(b) = -1$ holds for every $b \in \{0, 1\}^2$, matching $P_1 P_2 P_3 = -I$.

:::hint

Note that $\mathrm{CNOT}_{1\to 2}$ is its own inverse, so conjugating by $\mathrm{CNOT}_{1\to 2}$ swaps $X_1 I_2 \leftrightarrow X_1 X_2$ and $I_1 Z_2 \leftrightarrow Z_1 Z_2$; then use $Y_1 Y_2 = -(X_1 X_2)(Z_1 Z_2)$.

:::

:::solution

**Formal Proof.**
1. Since $H_1^\dagger = H_1$ and $\mathrm{CNOT}_{1\to 2}^\dagger = \mathrm{CNOT}_{1\to 2}$, conjugating $P_1 = X_1 X_2$ by $U = H_1\,\mathrm{CNOT}_{1\to 2}$ gives
$$
U(X_1 X_2)U^\dagger = H_1\bigl(\mathrm{CNOT}_{1\to 2}(X_1 X_2)\mathrm{CNOT}_{1\to 2}\bigr)H_1 = H_1(X_1 I_2)H_1 = Z_1 I_2 = Z_1,
$$
so $(r_1, z_1) = (0, (1, 0))$. Next, because $\mathrm{CNOT}_{1\to 2}(Z_1 Z_2)\mathrm{CNOT}_{1\to 2} = I_1 Z_2$ and $H_1$ acts trivially on wire $2$,
$$
U(Z_1 Z_2)U^\dagger = H_1(I_1 Z_2)H_1 = I_1 Z_2 = Z_2,
$$
so $(r_2, z_2) = (0, (0, 1))$. Using $X Z = -i Y \implies Y = i X Z$ on each qubit, we have $P_3 = Y_1 Y_2 = (i X_1 Z_1)(i X_2 Z_2) = -(X_1 X_2)(Z_1 Z_2) = -P_1 P_2$. By homomorphism of unitary conjugation,
$$
U P_3 U^\dagger = -(U P_1 U^\dagger)(U P_2 U^\dagger) = -Z_1 Z_2 = (-1)^1 Z^{(1,1)},
$$
so $(r_3, z_3) = (1, (1, 1))$.

2. Evaluating $y_j(b) = (-1)^{r_j + z_j \cdot b \pmod 2}$:
   - At $b = (1, 0)$: $y_1(1,0) = (-1)^1 = -1$, $y_2(1,0) = (-1)^0 = +1$, and $y_3(1,0) = (-1)^{1 + 1 + 0} = +1$, giving product $(-1)(+1)(+1) = -1$.
   - At $b = (1, 1)$: $y_1(1,1) = (-1)^1 = -1$, $y_2(1,1) = (-1)^1 = -1$, and $y_3(1,1) = (-1)^{1 + 1 + 1} = -1$, giving product $(-1)(-1)(-1) = -1$.
   For arbitrary $b = (b_1, b_2) \in \{0, 1\}^2$, summing exponents modulo $2$ yields
   $$
   y_1(b) y_2(b) y_3(b) = (-1)^{b_1 + b_2 + (1 + b_1 + b_2)} = (-1)^{1 + 2(b_1 + b_2)} = -1,
   $$
   matching $P_1 P_2 P_3 = (-P_3)P_3 = -P_3^2 = -I$. $\square$

:::

**Exercise 2 (Hermiticity Forces Real Signs in Generator Expansions).** Let $\{G_1, \dots, G_r\} \subset \mathcal{P}_n \setminus \{\pm I\}$ be pairwise commuting Hermitian Pauli operators, and let $P \in \mathcal{P}_n$ be a Hermitian Pauli operator ($P^\dagger = P$, $P^2 = I$) whose binary symplectic label equals $\sum_{a=1}^r u_a \ell(G_a) \pmod 2$ for bits $u_a \in \{0, 1\}$. Prove that $P = (-1)^c \prod_{a=1}^r G_a^{u_a}$ for some $c \in \{0, 1\}$, and deduce that in any Clifford diagonalization $U G_a U^\dagger = (-1)^{s_a} Z_{p_a}$ we have $U P U^\dagger = (-1)^{r_P} Z^{z_P}$ with real sign bit $r_P \in \{0, 1\}$.

:::hint

Every element of $\mathcal{P}_n$ having the same binary symplectic label as $Q = \prod_{a=1}^r G_a^{u_a}$ differs from $Q$ by a scalar phase $\eta \in \{\pm 1, \pm i\}$. Square both sides and use pairwise commutation of the $G_a$.

:::

:::solution

**Formal Proof.**
Define $Q = \prod_{a=1}^r G_a^{u_a}$. Because $\ell$ is an $\mathbb{F}_2$-linear homomorphism from $\mathcal{P}_n / \langle i I \rangle$ to $\mathbb{F}_2^{2n}$, we have $\ell(Q) = \sum_{a=1}^r u_a \ell(G_a) = \ell(P)$, so $P = \eta Q$ for a unique scalar phase $\eta \in \{\pm 1, \pm i\}$. Because the operators $G_1, \dots, G_r$ pairwise commute and each $G_a$ is a Hermitian Pauli satisfying $G_a^2 = I$, squaring $Q$ gives
$$
Q^2 = \prod_{a=1}^r G_a^{2 u_a} = I.
$$
Squaring $P = \eta Q$ therefore yields
$$
I = P^2 = (\eta Q)^2 = \eta^2 Q^2 = \eta^2 I,
$$
so $\eta^2 = 1$, forcing $\eta \in \{+1, -1\}$, i.e., $\eta = (-1)^c$ for some $c \in \{0, 1\}$. Finally, since conjugation by a Clifford unitary $U$ is an algebra homomorphism,
$$
U P U^\dagger = (-1)^c \prod_{a=1}^r \bigl(U G_a U^\dagger\bigr)^{u_a} = (-1)^c \prod_{a=1}^r \bigl((-1)^{s_a} Z_{p_a}\bigr)^{u_a} = (-1)^{r_P} Z^{z_P},
$$
where $r_P \equiv c + \sum_{a=1}^r u_a s_a \pmod 2$ lies in $\{0, 1\}$ and $z_P \in \{0, 1\}^n$ has entry $u_a$ on pivot wire $p_a$ and $0$ elsewhere. $\square$

:::

**Exercise 3 (Tightness of the Two-Qubit CNOT Count Bound for Rank $1$).** Define the Pauli weight $\operatorname{wt}(P)$ of an $n$-qubit Pauli string $P \in \mathcal{P}_n$ as the number of qubit wires on which $P$ is not proportional to $I$.
1. Prove that conjugation by any single-qubit Clifford gate preserves $\operatorname{wt}(P)$, and conjugation by any $\mathrm{CNOT}$ gate changes $\operatorname{wt}(P)$ by at most $1$ (i.e., $|\operatorname{wt}(\mathrm{CNOT}\,P\,\mathrm{CNOT}) - \operatorname{wt}(P)| \le 1$).
2. Deduce that any circuit composed of single-qubit Cliffords and $\mathrm{CNOT}$ gates mapping the rank-$1$ clique $C = \{X^{\otimes n}\}$ to $\{\pm Z_1\}$ requires at least $n - 1$ $\mathrm{CNOT}$ gates, proving that the synthesis upper bound $\sum_{a=1}^r (n - a) = n - 1$ is tight at $r = 1$.

:::hint

On the two wires $(c, t)$ of a $\mathrm{CNOT}$, check the local weight before and after conjugation: $I \otimes I$ is fixed, while any non-identity two-qubit Pauli has local weight $1$ or $2$.

:::

:::solution

**Formal Proof.**
1. Any single-qubit Clifford $V_q$ on wire $q$ maps $I_q \mapsto I_q$ and bijectively permutes the non-identity single-qubit Paulis $\{\pm X_q, \pm Y_q, \pm Z_q\}$ while leaving all other wires unchanged, so $\operatorname{wt}(V_q P V_q^\dagger) = \operatorname{wt}(P)$. Next, consider $\mathrm{CNOT}_{c \to t}$ on two distinct wires $c, t$, and write $\operatorname{wt}(P) = w_{\mathrm{rest}} + w_{c,t}(P)$, where $w_{\mathrm{rest}}$ counts non-identity factors outside $\{c, t\}$ and $w_{c,t}(P) \in \{0, 1, 2\}$ is the local weight on $\{c, t\}$. Conjugation by $\mathrm{CNOT}_{c\to t}$ leaves $w_{\mathrm{rest}}$ unchanged and maps $I_c \otimes I_t$ to $I_c \otimes I_t$ ($w_{c,t} = 0 \mapsto 0$). Because conjugation is invertible, any Pauli with $w_{c,t}(P) \ge 1$ must map to a non-identity two-qubit Pauli with $w_{c,t}(P') \in \{1, 2\}$. Hence $|w_{c,t}(P') - w_{c,t}(P)| \le 1$, proving
$$
\bigl|\operatorname{wt}(\mathrm{CNOT}_{c\to t} P\,\mathrm{CNOT}_{c\to t}) - \operatorname{wt}(P)\bigr| \le 1.
$$

2. For $P = X^{\otimes n}$, $\operatorname{wt}(P) = n$, whereas for $P' = \pm Z_1$, $\operatorname{wt}(P') = 1$. If a circuit $U$ contains $m$ $\mathrm{CNOT}$ gates interspersed with arbitrary single-qubit Cliffords, then each single-qubit gate changes weight by $0$ and each $\mathrm{CNOT}$ reduces weight by at most $1$. By the triangle inequality over the sequence of gates, $n - 1 = \operatorname{wt}(P) - \operatorname{wt}(U P U^\dagger) \le m$, so $m \ge n - 1$. Since the diagonalization algorithm emits at most $\sum_{a=1}^1 (n - a) = n - 1$ $\mathrm{CNOT}$ gates for $r = 1$, the bound $n - 1$ is tight. $\square$

:::`
  },

  'L52-bayesian-adaptive-allocation': {
    lemmaSection: String.raw`### Supporting Lemma: Selection Bias Under Naive Two-Stage Pooling

Theorem 2 established that evaluating $\hat{H}^{(2)}$ solely on fresh Stage-2 shots preserves exact unbiasedness. Here we derive the exact closed-form bias incurred when Stage-1 and Stage-2 sample means are pooled naively, showing why adaptive Stage-2 shot counts correlate with the Stage-1 outcomes.

:::lemma Exact Selection Bias of Pooled Adaptive Estimators

Let $P_g \in \{\pm 1\}$ be a Pauli observable with true expectation $\mu_g = \langle P_g \rangle \in [-1, 1]$. Suppose Stage 1 collects $m \ge 1$ i.i.d. shots $Y_{g,1}^{(1)}, \dots, Y_{g,m}^{(1)}$ with sample mean $\bar{Y}_g^{(1)}$ and history $\mathcal{F}_1$, selects a Stage-2 shot count $N_g^{(2)} = N_g^{(2)}(\mathcal{F}_1) \ge 1$, and collects $N_g^{(2)}$ fresh conditional i.i.d. shots with sample mean $\bar{Y}_g^{(2)}$ satisfying $\mathbb{E}[\bar{Y}_g^{(2)} \mid \mathcal{F}_1] = \mu_g$. Then the pooled estimator

$$
\hat{P}_{g,\mathrm{pool}} = \frac{m \bar{Y}_g^{(1)} + N_g^{(2)} \bar{Y}_g^{(2)}}{m + N_g^{(2)}}
$$

has exact bias

$$
\mathbb{E}\!\left[\hat{P}_{g,\mathrm{pool}}\right] - \mu_g = \operatorname{Cov}\!\left(m \bar{Y}_g^{(1)},\; \frac{1}{m + N_g^{(2)}}\right).
$$

In particular, for $m = 2$ Bernoulli shots ($Y_{g,t}^{(1)} = 2X_t - 1$ with $X_t \sim \operatorname{Bernoulli}(p)$ and $k = X_1 + X_2$) under any symmetric variance-adaptive rule $N_g^{(2)}(0) = N_g^{(2)}(2) = N_{\mathrm{low}} < N_{\mathrm{high}} = N_g^{(2)}(1)$,

$$
\mathbb{E}\!\left[\hat{P}_{g,\mathrm{pool}}\right] - \mu_g = 4p(1-p)(1-2p)\left(\frac{1}{2 + N_{\mathrm{high}}} - \frac{1}{2 + N_{\mathrm{low}}}\right) \neq 0 \qquad \text{whenever } p \notin \left\{0, \tfrac{1}{2}, 1\right\}.
$$

:::proof

Condition on the Stage-1 history $\mathcal{F}_1$. Because $m$ is deterministic, $N_g^{(2)}$ and $\bar{Y}_g^{(1)}$ are $\mathcal{F}_1$-measurable, and $\mathbb{E}[\bar{Y}_g^{(2)} \mid \mathcal{F}_1] = \mu_g$, linearity of conditional expectation gives

$$
\mathbb{E}\!\left[\hat{P}_{g,\mathrm{pool}} \mid \mathcal{F}_1\right] = \frac{m \bar{Y}_g^{(1)} + N_g^{(2)} \mu_g}{m + N_g^{(2)}} = \mu_g + \frac{m\bigl(\bar{Y}_g^{(1)} - \mu_g\bigr)}{m + N_g^{(2)}}.
$$

Taking the total expectation via the tower law and noting $\mathbb{E}[m(\bar{Y}_g^{(1)} - \mu_g)] = 0$, we obtain

$$
\mathbb{E}\!\left[\hat{P}_{g,\mathrm{pool}}\right] - \mu_g = \mathbb{E}\!\left[\bigl(m\bar{Y}_g^{(1)} - \mathbb{E}[m\bar{Y}_g^{(1)}]\bigr) \frac{1}{m + N_g^{(2)}}\right] = \operatorname{Cov}\!\left(m \bar{Y}_g^{(1)},\; \frac{1}{m + N_g^{(2)}}\right).
$$

For the $m = 2$ Bernoulli example, $\bar{Y}_g^{(1)} = \frac{2k - 2}{2} = k - 1$ and $\mu_g = 2p - 1$, so $m(\bar{Y}_g^{(1)} - \mu_g) = 2(k - 2p)$. Since $k \sim \operatorname{Binomial}(2, p)$ takes values $0, 1, 2$ with probabilities $(1-p)^2, 2p(1-p), p^2$, and $\mathbb{E}[k - 2p] = 0$, subtracting $\frac{2}{2 + N_{\mathrm{low}}}\mathbb{E}[k - 2p] = 0$ leaves only the $k = 1$ discrepancy:

$$
\mathbb{E}\!\left[\hat{P}_{g,\mathrm{pool}}\right] - \mu_g = \mathbb{E}\!\left[\frac{2(k - 2p)}{2 + N_g^{(2)}(k)}\right] = 2(1 - 2p) \cdot 2p(1-p) \left(\frac{1}{2 + N_{\mathrm{high}}} - \frac{1}{2 + N_{\mathrm{low}}}\right).
$$

Because $N_{\mathrm{high}} > N_{\mathrm{low}}$, the parenthesized difference is strictly negative; thus the bias is nonzero whenever $p \in (0, 1) \setminus \{\frac{1}{2}\}$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Continuous Neyman Optimum and Adaptive Unbiasedness).** Two independent commuting cliques have weighted per-shot variances $V_1 = 0.16$ and $V_2 = 0.64$, and the total budget is $N = 1{,}000$ shots.
1. Derive and prove the exact continuous Neyman optimal shot allocation $(N_1^*, N_2^*)$ and the resulting optimal variance $\operatorname{Var}(\hat{H}^*)$ (also check the discrete integer rounding $(333, 667)$).
2. Explain and prove formally via the law of total expectation why evaluating $\hat{H}^{(2)} = c_0 + \sum_{g=1}^K w_g \bar{Y}_g^{(2)}$ exclusively on fresh Stage-2 shots avoids the adaptive selection bias of pooling Stage-1 and Stage-2 means.

:::hint

Apply the continuous Neyman proportionality $N_g^* = N \sqrt{V_g} / \sum_i \sqrt{V_i}$ for part (1), and condition on the Stage-1 history $\mathcal{F}_1$ for part (2).

:::

:::solution

**Formal Proof.**
1. By the continuous Neyman theorem, $\operatorname{Var}(\hat{H}) = \frac{V_1}{N_1} + \frac{V_2}{N_2}$ subject to $N_1 + N_2 = N$ is minimized uniquely when $N_g^* = N \frac{\sqrt{V_g}}{\sqrt{V_1} + \sqrt{V_2}}$. With $V_1 = 0.16$ and $V_2 = 0.64$, we have $\sqrt{V_1} = 0.4$, $\sqrt{V_2} = 0.8$, and $\sqrt{V_1} + \sqrt{V_2} = 1.2$. For $N = 1{,}000$:
$$
N_1^* = 1{,}000 \cdot \frac{0.4}{1.2} = \frac{1{,}000}{3} \approx 333.33, \qquad N_2^* = 1{,}000 \cdot \frac{0.8}{1.2} = \frac{2{,}000}{3} \approx 666.67.
$$
The continuous optimal variance is
$$
\operatorname{Var}(\hat{H}^*) = \frac{(\sqrt{V_1} + \sqrt{V_2})^2}{N} = \frac{(1.2)^2}{1{,}000} = 1.44 \times 10^{-3}.
$$
With integer counts $(N_1, N_2) = (333, 667)$, the realized variance is $\frac{0.16}{333} + \frac{0.64}{667} \approx 1.4400014 \times 10^{-3}$.

2. Let $\mathcal{F}_1$ be the $\sigma$-algebra generated by all Stage-1 outcomes. Because $N_g^{(2)}$ is a function of $\mathcal{F}_1$ alone and the Stage-2 shots are drawn independently from the fixed quantum state $|\psi\rangle$, we have $\mathbb{E}[\bar{Y}_g^{(2)} \mid \mathcal{F}_1] = \langle P_g \rangle$ for every $g$ regardless of the adaptive rule determining $N_g^{(2)} \ge 1$. Hence
$$
\mathbb{E}\!\left[\hat{H}^{(2)}\right] = \mathbb{E}\!\left[\mathbb{E}\!\left[c_0 + \sum_{g=1}^K w_g \bar{Y}_g^{(2)} \;\middle|\; \mathcal{F}_1\right]\right] = c_0 + \sum_{g=1}^K w_g \langle P_g \rangle = \langle H \rangle.
$$
By contrast, pooling $\bar{Y}_g^{(1)}$ and $\bar{Y}_g^{(2)}$ weights $\bar{Y}_g^{(1)}$ by $m_g / (m_g + N_g^{(2)})$, which correlates with $\bar{Y}_g^{(1)}$ through $N_g^{(2)}(\mathcal{F}_1)$ and introduces bias $\operatorname{Cov}\bigl(m_g \bar{Y}_g^{(1)}, (m_g + N_g^{(2)})^{-1}\bigr)$. $\square$

:::

**Exercise 2 (Beta-Binomial Variance Positivity Under Unanimous Pilot Data).** Let $P_g \in \{\pm 1\}$ have weight $w_g \neq 0$ and $+1$-probability $p_g \sim \mathrm{Beta}(\alpha, \beta)$ under the symmetric Jeffreys prior $\alpha = \beta = \frac{1}{2}$. Suppose all $m \ge 1$ Stage-1 pilot shots return $+1$ ($k = m$). Compute $\hat{V}_g = 4 w_g^2 \mathbb{E}_{\mathrm{post}}[p_g(1 - p_g)]$ explicitly as a function of $m$ and $w_g$, and prove that $\hat{V}_g > 0$ for every finite $m \ge 1$ while $\lim_{m \to \infty} m \hat{V}_g = 2 w_g^2$.

:::hint

Substitute $\alpha = \beta = 1/2$ and $k = m$ into $a = \alpha + k$, $b = \beta + m - k$, and $\mathbb{E}_{\mathrm{post}}[p(1-p)] = \frac{ab}{(a+b)(a+b+1)}$.

:::

:::solution

**Formal Proof.**
By Beta-Binomial conjugacy with $\alpha = \beta = \frac{1}{2}$ and $k = m$, the posterior parameters are
$$
a = \frac{1}{2} + m, \qquad b = \frac{1}{2} + m - m = \frac{1}{2}, \qquad a + b = m + 1.
$$
Applying the posterior variance formula yields
$$
\mathbb{E}_{\mathrm{post}}\!\left[p_g(1 - p_g)\right] = \frac{ab}{(a+b)(a+b+1)} = \frac{(m + \frac{1}{2})\cdot \frac{1}{2}}{(m + 1)(m + 2)} = \frac{2m + 1}{4(m + 1)(m + 2)}.
$$
Multiplying by $4 w_g^2$ gives the closed-form regularized variance estimate
$$
\hat{V}_g = 4 w_g^2 \cdot \frac{2m + 1}{4(m + 1)(m + 2)} = \frac{w_g^2(2m + 1)}{(m + 1)(m + 2)}.
$$
Because $w_g \neq 0$ and $m \ge 1$, both numerator and denominator are strictly positive, ensuring $\hat{V}_g > 0$ (whereas the unregularized sample plug-in variance $4 w_g^2 \frac{k}{m}(1 - \frac{k}{m})$ vanishes identically at $k = m$). Finally, multiplying by $m$ and taking the limit gives
$$
\lim_{m \to \infty} m \hat{V}_g = w_g^2 \lim_{m \to \infty} \frac{2m^2 + m}{m^2 + 3m + 2} = 2 w_g^2,
$$
proving $\hat{V}_g = \Theta(m^{-1})$. $\square$

:::

**Exercise 3 (Exchange Optimality Criterion for Greedy Integer Shot Allocation).** Let $V_1, \dots, V_K \ge 0$ and $N \ge K$, and recall $\Delta_g(m) = \frac{V_g}{m(m+1)}$ for $m \ge 1$. Prove via a direct exchange argument that an integer vector $(N_1, \dots, N_K) \in \mathbb{Z}_{\ge 1}^K$ with $\sum_{g=1}^K N_g = N$ minimizes $F(N_1, \dots, N_K) = \sum_{g=1}^K \frac{V_g}{N_g}$ if and only if

$$
\Delta_a(N_a) \le \Delta_b(N_b - 1) \qquad \text{for all } a, b \in \{1, \dots, K\} \text{ with } N_b \ge 2,
$$

and verify by induction that the greedy algorithm satisfies this condition at every step.

:::hint

For necessity, examine $F(\dots, N_a+1, \dots, N_b-1, \dots) - F(N_1, \dots, N_K)$. For sufficiency, compare any feasible $(N'_1, \dots, N'_K)$ to $(N_1, \dots, N_K)$ via the telescoping sum $\frac{V_g}{N'_g} - \frac{V_g}{N_g}$ and monotonicity of $\Delta_g(m)$.

:::

:::solution

**Formal Proof.**
**Necessity:** Suppose $(N_1, \dots, N_K)$ minimizes $F$ and $N_b \ge 2$. Moving one shot from clique $b$ to clique $a \neq b$ yields another feasible allocation whose objective change is
$$
\left(\frac{V_a}{N_a + 1} - \frac{V_a}{N_a}\right) + \left(\frac{V_b}{N_b - 1} - \frac{V_b}{N_b}\right) = -\Delta_a(N_a) + \Delta_b(N_b - 1) \ge 0,
$$
so $\Delta_a(N_a) \le \Delta_b(N_b - 1)$. (For $a = b$, $\Delta_a(N_a) \le \Delta_a(N_a - 1)$ holds automatically since $m(m+1)$ increases strictly with $m$.)

**Sufficiency:** Suppose $\Delta_a(N_a) \le \Delta_b(N_b - 1)$ for all $a, b$ with $N_b \ge 2$, and let $T = \max\{\Delta_a(N_a) : 1 \le a \le K\}$. For any other feasible allocation $(N'_1, \dots, N'_K) \in \mathbb{Z}_{\ge 1}^K$ with $\sum_g N'_g = N$, partition indices into $I_+ = \{g : N'_g > N_g\}$ and $I_- = \{g : N'_g < N_g\}$, so $\sum_{g \in I_+} (N'_g - N_g) = \sum_{g \in I_-} (N_g - N'_g) = D \ge 0$. Because $\Delta_g(m)$ is non-increasing in $m$:
- For $g \in I_+$, $\frac{V_g}{N'_g} - \frac{V_g}{N_g} = -\sum_{m=N_g}^{N'_g - 1} \Delta_g(m) \ge -(N'_g - N_g)\Delta_g(N_g) \ge -(N'_g - N_g) T$.
- For $g \in I_-$, we have $N_g \ge 2$ and $\Delta_g(m) \ge \Delta_g(N_g - 1) \ge T$ for all $m \le N_g - 1$, so $\frac{V_g}{N'_g} - \frac{V_g}{N_g} = \sum_{m=N'_g}^{N_g - 1} \Delta_g(m) \ge (N_g - N'_g) T$.

Summing over all $g$ gives $F(N') - F(N) \ge -D T + D T = 0$, proving $(N_1, \dots, N_K)$ is globally optimal.

**Greedy invariant:** At $N = K$, every $N_g = 1$ so the condition holds vacuously. Assume it holds at total budget $t \ge K$, and let $g^* \in \arg\max_a \Delta_a(N_a)$ receive the next shot ($N'_{g^*} = N_{g^*} + 1$, $N'_c = N_c$ for $c \neq g^*$). Then:
- For any $a$ and any $b \neq g^*$ with $N'_b = N_b \ge 2$: $\Delta_a(N'_a) \le \Delta_a(N_a) \le \Delta_b(N_b - 1) = \Delta_b(N'_b - 1)$.
- For any $a$ and $b = g^*$: by choice of $g^*$, $\Delta_a(N'_a) \le \Delta_a(N_a) \le \Delta_{g^*}(N_{g^*}) = \Delta_{g^*}(N'_{g^*} - 1)$.
Thus the optimality criterion holds at every step by induction. $\square$

:::`
  },

  'L53-mcmc-covariance-integration': {
    lemmaSection: String.raw`### Supporting Lemma: Stationarity of Detailed-Balance Kernels with Rejection Atoms

The Metropolis–Hastings algorithm produces a transition kernel that blends continuous or discrete off-diagonal proposals with a finite probability mass of remaining at the current state $\theta$ upon rejection. Below we prove directly that symmetric off-diagonal probability flow (detailed balance) guarantees invariance of $\pi(\cdot \mid D)$ once the rejection atom is explicitly accounted for.

:::lemma Stationarity of Detailed-Balance Transition Kernels with Rejection Mass

Let $(\Theta, \mathcal{B}, \nu)$ be a $\sigma$-finite measure space (such as Lebesgue measure on $\mathbb{R}^p$ or counting measure on a discrete space), and let $\pi(\theta) \ge 0$ be a normalized probability density ($\int_\Theta \pi(\theta)\,\nu(d\theta) = 1$). Suppose a Markov transition kernel $K(\theta, \cdot)$ has the decomposition

$$
K(\theta, A) = \int_A k(\theta, \theta')\,\nu(d\theta') + r(\theta)\mathbf{1}_A(\theta), \qquad A \in \mathcal{B},
$$

where $k(\theta, \theta') \ge 0$ is jointly measurable, $r(\theta) = 1 - \int_\Theta k(\theta, \theta')\,\nu(d\theta') \ge 0$ is the rejection probability at $\theta$, and detailed balance $\pi(\theta) k(\theta, \theta') = \pi(\theta') k(\theta', \theta)$ holds for $(\nu \otimes \nu)$-almost every $(\theta, \theta')$. Then $\pi$ is stationary under $K$:

$$
\int_\Theta \pi(\theta) K(\theta, A)\,\nu(d\theta) = \int_A \pi(\theta')\,\nu(d\theta') \qquad \text{for all } A \in \mathcal{B}.
$$

In particular, the Metropolis–Hastings kernel with off-diagonal density $k(\theta, \theta') = q(\theta' \mid \theta)\alpha(\theta, \theta')$ preserves $\pi(\cdot \mid D)$.

:::proof

Fix any measurable set $A \in \mathcal{B}$. Substituting the decomposition of $K(\theta, A)$ gives

$$
\int_\Theta \pi(\theta) K(\theta, A)\,\nu(d\theta) = \int_\Theta \pi(\theta) \left(\int_A k(\theta, \theta')\,\nu(d\theta')\right)\nu(d\theta) + \int_\Theta \pi(\theta) r(\theta) \mathbf{1}_A(\theta)\,\nu(d\theta).
$$

Because $\pi(\theta) k(\theta, \theta') \ge 0$ everywhere, Tonelli's theorem permits exchanging the order of integration in the first term. Applying the detailed-balance identity $\pi(\theta) k(\theta, \theta') = \pi(\theta') k(\theta', \theta)$ yields

$$
\int_\Theta \left(\int_A \pi(\theta) k(\theta, \theta')\,\nu(d\theta')\right)\nu(d\theta) = \int_A \pi(\theta') \left(\int_\Theta k(\theta', \theta)\,\nu(d\theta)\right)\nu(d\theta') = \int_A \pi(\theta')\bigl(1 - r(\theta')\bigr)\,\nu(d\theta'),
$$

where the last equality uses the definition $r(\theta') = 1 - \int_\Theta k(\theta', \theta)\,\nu(d\theta)$. Relabeling the dummy variable $\theta$ as $\theta'$ in the rejection integral $\int_A \pi(\theta) r(\theta)\,\nu(d\theta)$ and adding the two pieces cancels $\pi(\theta') r(\theta')$ pointwise:

$$
\int_\Theta \pi(\theta) K(\theta, A)\,\nu(d\theta) = \int_A \pi(\theta')\bigl(1 - r(\theta')\bigr)\,\nu(d\theta') + \int_A \pi(\theta') r(\theta')\,\nu(d\theta') = \int_A \pi(\theta')\,\nu(d\theta').
$$

For the Metropolis–Hastings kernel with target $\pi(\cdot \mid D)$ and proposal density $q(\cdot \mid \theta)$, $k(\theta, \theta') = q(\theta' \mid \theta)\min\!\bigl(1, \frac{\pi(\theta' \mid D) q(\theta \mid \theta')}{\pi(\theta \mid D) q(\theta' \mid \theta)}\bigr)$ satisfies $\pi(\theta \mid D) k(\theta, \theta') = \min\bigl(\pi(\theta \mid D) q(\theta' \mid \theta), \pi(\theta' \mid D) q(\theta \mid \theta')\bigr)$ (and $0$ outside mutual support), which is symmetric in $(\theta, \theta')$, with $\int_\Theta k(\theta, \theta')\,\nu(d\theta') \le \int_\Theta q(\theta' \mid \theta)\,\nu(d\theta') = 1$ ensuring $r(\theta) \ge 0$. Hence $\pi(\cdot \mid D)$ is invariant. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Unidentifiability of Posterior Variance from Uncoupled Marginal Draws).** Suppose a joint measurement model has marginal posterior variances $\sigma_A^2 = \operatorname{Var}_\pi(\mu_A(\theta)) > 0$ and $\sigma_B^2 = \operatorname{Var}_\pi(\mu_B(\theta)) > 0$, and you retain only separate uncoupled posterior draws from the marginals $\pi_A$ and $\pi_B$ rather than joint draws $\theta \sim \pi(\theta \mid D)$.
1. Prove that for $H(\theta) = \mu_A(\theta) + \mu_B(\theta)$, any true posterior variance $\operatorname{Var}_\pi(H)$ in the interval $[(\sigma_A - \sigma_B)^2, (\sigma_A + \sigma_B)^2]$ is compatible with the same marginal distributions $\pi_A, \pi_B$ (specifically, prove the interval bound via Cauchy–Schwarz and construct explicit two-point joint distributions with symmetric $\pm \sigma_A, \pm \sigma_B$ marginals attaining both endpoints).
2. Prove why computing $H(\theta_b) = \mu_A(\theta_b) + \mu_B(\theta_b)$ on each joint posterior draw $\theta_b$ ($b = 1, \dots, B$) and taking the sample variance recovers $w^{\mathsf{T}} \widehat{\Sigma}_{\mathrm{ep}} w$ for $w = (1, 1)^{\mathsf{T}}$.

:::hint

Expand $\operatorname{Var}_\pi(\mu_A + \mu_B) = \sigma_A^2 + \sigma_B^2 + 2\operatorname{Cov}_\pi(\mu_A, \mu_B)$ and bound $|\operatorname{Cov}_\pi(\mu_A, \mu_B)| \le \sigma_A \sigma_B$. For the joint construction, couple binary variables $S_A \in \{-\sigma_A, +\sigma_A\}$ and $S_B \in \{-\sigma_B, +\sigma_B\}$ positively vs. negatively.

:::

:::solution

**Formal Proof.**
1. By bilinearity of covariance,
$$
\operatorname{Var}_\pi(H) = \sigma_A^2 + \sigma_B^2 + 2\operatorname{Cov}_\pi(\mu_A, \mu_B).
$$
By Cauchy–Schwarz, $-\sigma_A \sigma_B \le \operatorname{Cov}_\pi(\mu_A, \mu_B) \le \sigma_A \sigma_B$. Substituting the two endpoints gives
$$
(\sigma_A - \sigma_B)^2 = \sigma_A^2 + \sigma_B^2 - 2\sigma_A \sigma_B \le \operatorname{Var}_\pi(H) \le \sigma_A^2 + \sigma_B^2 + 2\sigma_A \sigma_B = (\sigma_A + \sigma_B)^2.
$$
To demonstrate non-identifiability from marginals alone, let $\pi_A$ assign probability $1/2$ to $\pm \sigma_A$ and $\pi_B$ assign probability $1/2$ to $\pm \sigma_B$.
- If $(\mu_A, \mu_B) = (\sigma_A, \sigma_B)$ or $(-\sigma_A, -\sigma_B)$ each with probability $1/2$, then $\operatorname{Cov}_\pi(\mu_A, \mu_B) = +\sigma_A \sigma_B$ and $\operatorname{Var}_\pi(H) = (\sigma_A + \sigma_B)^2$.
- If $(\mu_A, \mu_B) = (\sigma_A, -\sigma_B)$ or $(-\sigma_A, \sigma_B)$ each with probability $1/2$, then $\operatorname{Cov}_\pi(\mu_A, \mu_B) = -\sigma_A \sigma_B$ and $\operatorname{Var}_\pi(H) = (\sigma_A - \sigma_B)^2$.
Both joint laws have the exact same marginals $\pi_A$ and $\pi_B$, while independent draws from $\pi_A \times \pi_B$ impose $\operatorname{Cov} = 0$ and report $\sigma_A^2 + \sigma_B^2$, missing $(\Sigma_{\mathrm{ep}})_{AB}$.

2. Given joint draws $\theta_1, \dots, \theta_B$ with $\mu(\theta_b) = (\mu_A(\theta_b), \mu_B(\theta_b))^{\mathsf{T}}$, $\bar{\mu} = \frac{1}{B}\sum_{b=1}^B \mu(\theta_b)$, and empirical epistemic covariance $\widehat{\Sigma}_{\mathrm{ep}} = \frac{1}{B}\sum_{b=1}^B (\mu(\theta_b) - \bar{\mu})(\mu(\theta_b) - \bar{\mu})^{\mathsf{T}}$, setting $w = (1, 1)^{\mathsf{T}}$ gives $H(\theta_b) = w^{\mathsf{T}} \mu(\theta_b)$ and $\bar{H} = w^{\mathsf{T}} \bar{\mu}$, whence
$$
\frac{1}{B}\sum_{b=1}^B \bigl(H(\theta_b) - \bar{H}\bigr)^2 = \frac{1}{B}\sum_{b=1}^B w^{\mathsf{T}} (\mu(\theta_b) - \bar{\mu})(\mu(\theta_b) - \bar{\mu})^{\mathsf{T}} w = w^{\mathsf{T}} \widehat{\Sigma}_{\mathrm{ep}} w.
$$
Thus draw-by-draw evaluation of $H(\theta_b)$ automatically captures the cross-covariance $2(\widehat{\Sigma}_{\mathrm{ep}})_{AB}$. $\square$

:::

**Exercise 2 (Loewner Ordering in the Posterior Predictive Covariance Decomposition).** Using $C(\theta) = \operatorname{Cov}(Y \mid \theta)$, $\overline{C} = \mathbb{E}_\pi[C(\theta)]$, $\Sigma_{\mathrm{ep}} = \operatorname{Cov}_\pi(\mu(\theta))$, and $\operatorname{Cov}(Y^*) = \overline{C} + \Sigma_{\mathrm{ep}}$:
1. Prove that $\overline{C} \succeq 0$, $\Sigma_{\mathrm{ep}} \succeq 0$, and $\operatorname{Cov}(Y^*) \succeq \Sigma_{\mathrm{ep}}$ in the positive-semidefinite Loewner order.
2. Characterize precisely when $\overline{C} = 0$ and when $\Sigma_{\mathrm{ep}} = 0$, explaining why omitting $\overline{C}$ underestimates future single-shot uncertainty while including $\overline{C}$ in $\operatorname{Var}_\pi(H(\theta))$ overestimates parameter-uncertainty error bars.

:::hint

Test quadratic forms $w^{\mathsf{T}} M w$ for an arbitrary $w \in \mathbb{R}^d$ and relate them to scalar conditional or epistemic variances.

:::

:::solution

**Formal Proof.**
1. Fix any vector $w \in \mathbb{R}^d$. For each $\theta$, by bilinearity of conditional covariance,
$$
w^{\mathsf{T}} C(\theta) w = \mathbb{E}\!\left[\bigl(w^{\mathsf{T}}(Y - \mu(\theta))\bigr)^2 \;\middle|\; \theta\right] = \operatorname{Var}(w^{\mathsf{T}} Y \mid \theta) \ge 0.
$$
Taking expectation over $\theta \sim \pi(\theta \mid D)$ preserves nonnegativity, giving $w^{\mathsf{T}} \overline{C} w = \mathbb{E}_\pi[w^{\mathsf{T}} C(\theta) w] \ge 0$, so $\overline{C} \succeq 0$ (and $\overline{C}$ is symmetric because each $C(\theta)$ is symmetric). Similarly, writing $\bar{\mu} = \mathbb{E}_\pi[\mu(\theta)]$,
$$
w^{\mathsf{T}} \Sigma_{\mathrm{ep}} w = \mathbb{E}_\pi\!\left[\bigl(w^{\mathsf{T}}(\mu(\theta) - \bar{\mu})\bigr)^2\right] = \operatorname{Var}_\pi(w^{\mathsf{T}} \mu(\theta)) \ge 0,
$$
so $\Sigma_{\mathrm{ep}} \succeq 0$. Combining both with $\operatorname{Cov}(Y^*) = \overline{C} + \Sigma_{\mathrm{ep}}$ gives $w^{\mathsf{T}}(\operatorname{Cov}(Y^*) - \Sigma_{\mathrm{ep}})w = w^{\mathsf{T}} \overline{C} w \ge 0$ for all $w \in \mathbb{R}^d$, proving $\operatorname{Cov}(Y^*) \succeq \Sigma_{\mathrm{ep}}$.

2. Since $C(\theta) \succeq 0$ for every $\theta$, $\overline{C} = 0$ if and only if $\operatorname{Tr}(\overline{C}) = \sum_{i=1}^d \mathbb{E}_\pi[\operatorname{Var}(Y_i \mid \theta)] = 0$, which holds iff $Y = \mu(\theta)$ almost surely conditionally on $\theta$ for $\pi$-a.e. $\theta$ (noiseless deterministic outcomes given $\theta$). Similarly, $\Sigma_{\mathrm{ep}} = 0$ iff $\operatorname{Tr}(\Sigma_{\mathrm{ep}}) = \sum_{i=1}^d \operatorname{Var}_\pi(\mu_i(\theta)) = 0$, meaning $\mu(\theta)$ is $\pi$-almost surely constant (no posterior epistemic uncertainty about the mean). Because the posterior variance of $H(\theta) = w^{\mathsf{T}} \mu(\theta)$ equals $w^{\mathsf{T}} \Sigma_{\mathrm{ep}} w$ alone, adding $w^{\mathsf{T}} \overline{C} w$ conflates single-shot aleatoric fluctuations with parameter uncertainty, whereas dropping $\overline{C}$ underestimates the predictive variance $w^{\mathsf{T}}(\overline{C} + \Sigma_{\mathrm{ep}})w$ of a future shot $w^{\mathsf{T}} Y^*$. $\square$

:::

**Exercise 3 (AR(1) Autocorrelation Decay and Effective Sample Size).** Suppose a stationary Markov chain summary follows $f(\theta_{b+1}) = \phi f(\theta_b) + \eta_{b+1}$ with $|\phi| < 1$, $\mathbb{E}[f(\theta_b)] = 0$, $\operatorname{Var}(f(\theta_b)) = \sigma_f^2 > 0$, and i.i.d. zero-mean innovations $\eta_{b+1}$ independent of $\{\theta_s : s \le b\}$ with $\operatorname{Var}(\eta_{b+1}) = (1 - \phi^2)\sigma_f^2$.
1. Prove by induction that $\rho_k = \operatorname{Cov}(f(\theta_1), f(\theta_{1+k})) / \sigma_f^2 = \phi^k$ for all $k \ge 0$, and verify $\sum_{k=1}^\infty |\rho_k| < \infty$.
2. Substitute $\rho_k = \phi^k$ into $\mathrm{ESS} = \frac{B}{1 + 2\sum_{k \ge 1}\rho_k}$ to prove that $\mathrm{ESS} = B \frac{1 - \phi}{1 + \phi}$ and $\lim_{B \to \infty} B \operatorname{Var}(\hat{f}_B) = \sigma_f^2 \frac{1 + \phi}{1 - \phi}$.

:::hint

Multiply $f(\theta_{1+k}) = \phi f(\theta_k) + \eta_{1+k}$ by $f(\theta_1)$ and use $\mathbb{E}[f(\theta_1)\eta_{1+k}] = 0$ for the induction step, then sum the geometric series.

:::

:::solution

**Formal Proof.**
1. For $k = 0$, $\rho_0 = \operatorname{Var}(f(\theta_1)) / \sigma_f^2 = 1 = \phi^0$. Assume $\rho_k = \phi^k$ for some $k \ge 0$. Since $\eta_{1+k+1}$ has mean zero and is independent of $\theta_1$, we have $\mathbb{E}[f(\theta_1)\eta_{2+k}] = \mathbb{E}[f(\theta_1)]\mathbb{E}[\eta_{2+k}] = 0$. Therefore
$$
\operatorname{Cov}\bigl(f(\theta_1), f(\theta_{1+k+1})\bigr) = \mathbb{E}\!\left[f(\theta_1)\bigl(\phi f(\theta_{1+k}) + \eta_{2+k}\bigr)\right] = \phi\,\mathbb{E}\!\left[f(\theta_1) f(\theta_{1+k})\right] = \phi \sigma_f^2 \rho_k = \sigma_f^2 \phi^{k+1},
$$
so $\rho_{k+1} = \phi^{k+1}$, completing the induction. Since $|\phi| < 1$, the absolute series converges geometrically: $\sum_{k=1}^\infty |\rho_k| = \sum_{k=1}^\infty |\phi|^k = \frac{|\phi|}{1 - |\phi|} < \infty$.

2. Using the convergent geometric series $\sum_{k=1}^\infty \phi^k = \frac{\phi}{1 - \phi}$, we compute
$$
1 + 2\sum_{k=1}^\infty \rho_k = 1 + \frac{2\phi}{1 - \phi} = \frac{1 - \phi + 2\phi}{1 - \phi} = \frac{1 + \phi}{1 - \phi} > 0.
$$
Hence the Effective Sample Size is
$$
\mathrm{ESS} = \frac{B}{1 + 2\sum_{k=1}^\infty \rho_k} = B\,\frac{1 - \phi}{1 + \phi},
$$
and by the autocorrelated estimator variance theorem, $\lim_{B \to \infty} B \operatorname{Var}(\hat{f}_B) = \sigma_f^2(1 + 2\sum_{k=1}^\infty \rho_k) = \sigma_f^2 \frac{1 + \phi}{1 - \phi}$. $\square$

:::`
  },

  'L54-hardware-noise-systematic-shifts': {
    lemmaSection: String.raw`### Supporting Lemma: ZNE Bias Bound and Optimal Shot Split Across Noise Scales

While first-order Richardson extrapolation removes the linear $O(\lambda)$ error term, it introduces a residual bias from $R(\lambda)$ and requires allocating a fixed total shot budget between the two noise scales $\lambda_1 < \lambda_2$. The lemma below bounds the residual bias explicitly and proves that no shot split can avoid variance amplification.

:::lemma Residual Bias Bound and Optimal Shot Allocation for First-Order ZNE

Suppose $E(\lambda) = E_0 + c\lambda + R(\lambda)$ with $|R(\lambda)| \le C\lambda^2$ for all $\lambda \ge 0$, and let $\widehat{E}(\lambda_1), \widehat{E}(\lambda_2)$ be independent unbiased estimators at $0 < \lambda_1 < \lambda_2$ with per-shot variances $\sigma_1^2, \sigma_2^2 > 0$ ($\operatorname{Var}(\widehat{E}(\lambda_k)) = \sigma_k^2 / N_k$). Then for $\widehat{E}_{\mathrm{ZNE}} = \frac{\lambda_2 \widehat{E}(\lambda_1) - \lambda_1 \widehat{E}(\lambda_2)}{\lambda_2 - \lambda_1}$:
1. The residual systematic bias satisfies
   $$
   \left\lvert \mathbb{E}[\widehat{E}_{\mathrm{ZNE}}] - E_0 \right\rvert \le C \lambda_1 \lambda_2 \frac{\lambda_2 + \lambda_1}{\lambda_2 - \lambda_1}.
   $$
2. Subject to a fixed shot budget $N_1 + N_2 = N_{\mathrm{tot}}$ (treated continuously over $N_1, N_2 > 0$), $\operatorname{Var}(\widehat{E}_{\mathrm{ZNE}})$ is uniquely minimized at $N_1^* = N_{\mathrm{tot}}\frac{\lambda_2 \sigma_1}{\lambda_2 \sigma_1 + \lambda_1 \sigma_2}$ and $N_2^* = N_{\mathrm{tot}}\frac{\lambda_1 \sigma_2}{\lambda_2 \sigma_1 + \lambda_1 \sigma_2}$, attaining
   $$
   \operatorname{Var}_{\min}(\widehat{E}_{\mathrm{ZNE}}) = \frac{(\lambda_2 \sigma_1 + \lambda_1 \sigma_2)^2}{N_{\mathrm{tot}}(\lambda_2 - \lambda_1)^2} > \frac{\sigma_1^2}{N_{\mathrm{tot}}}.
   $$

:::proof

1. By linearity of expectation and cancellation of $c\lambda_1 \lambda_2$, Theorem 2 gives $\mathbb{E}[\widehat{E}_{\mathrm{ZNE}}] - E_0 = \frac{\lambda_2 R(\lambda_1) - \lambda_1 R(\lambda_2)}{\lambda_2 - \lambda_1}$. Since $\lambda_2 - \lambda_1 > 0$ and $|R(\lambda_k)| \le C\lambda_k^2$, the triangle inequality yields

$$
\left\lvert \mathbb{E}[\widehat{E}_{\mathrm{ZNE}}] - E_0 \right\rvert \le \frac{\lambda_2 |R(\lambda_1)| + \lambda_1 |R(\lambda_2)|}{\lambda_2 - \lambda_1} \le \frac{C(\lambda_2 \lambda_1^2 + \lambda_1 \lambda_2^2)}{\lambda_2 - \lambda_1} = C\lambda_1 \lambda_2 \frac{\lambda_2 + \lambda_1}{\lambda_2 - \lambda_1}.
$$

2. Using independence of $\widehat{E}(\lambda_1)$ and $\widehat{E}(\lambda_2)$, write $w_1 = \frac{\lambda_2}{\lambda_2 - \lambda_1} > 0$ and $w_2 = \frac{\lambda_1}{\lambda_2 - \lambda_1} > 0$, so

$$
\operatorname{Var}(\widehat{E}_{\mathrm{ZNE}}) = \frac{w_1^2 \sigma_1^2}{N_1} + \frac{w_2^2 \sigma_2^2}{N_2}.
$$

Applying Cauchy–Schwarz to $(w_1\sigma_1/\sqrt{N_1},\, w_2\sigma_2/\sqrt{N_2})$ and $(\sqrt{N_1},\, \sqrt{N_2})$ gives

$$
(w_1 \sigma_1 + w_2 \sigma_2)^2 \le \left(\frac{w_1^2 \sigma_1^2}{N_1} + \frac{w_2^2 \sigma_2^2}{N_2}\right)(N_1 + N_2) = N_{\mathrm{tot}}\operatorname{Var}(\widehat{E}_{\mathrm{ZNE}}),
$$

with equality iff $N_k \propto w_k \sigma_k$, i.e., $N_1^* = N_{\mathrm{tot}} \frac{\lambda_2 \sigma_1}{\lambda_2 \sigma_1 + \lambda_1 \sigma_2}$ and $N_2^* = N_{\mathrm{tot}} \frac{\lambda_1 \sigma_2}{\lambda_2 \sigma_1 + \lambda_1 \sigma_2}$. Dividing by $N_{\mathrm{tot}}$ yields

$$
\operatorname{Var}_{\min}(\widehat{E}_{\mathrm{ZNE}}) = \frac{(\lambda_2 \sigma_1 + \lambda_1 \sigma_2)^2}{N_{\mathrm{tot}}(\lambda_2 - \lambda_1)^2}.
$$

Finally, since $\lambda_1, \sigma_1, \sigma_2 > 0$ and $\lambda_2 > \lambda_1$, we have $(\lambda_2 \sigma_1 + \lambda_1 \sigma_2) - (\lambda_2 - \lambda_1)\sigma_1 = \lambda_1(\sigma_1 + \sigma_2) > 0$, so $\frac{\lambda_2 \sigma_1 + \lambda_1 \sigma_2}{\lambda_2 - \lambda_1} > \sigma_1$ and therefore $\operatorname{Var}_{\min}(\widehat{E}_{\mathrm{ZNE}}) > \sigma_1^2 / N_{\mathrm{tot}}$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Two-Point Richardson Extrapolation and Standard Error Propagation).** Suppose independent unbiased estimators at noise scales $\lambda_1 = 1$ and $\lambda_2 = 2$ yield $\widehat{E}(1) = -0.91$ and $\widehat{E}(2) = -0.86$, each with standard error $0.02$.
1. Derive the first-order extrapolate $\widehat{E}_{\mathrm{ZNE}} = 2\widehat{E}(1) - \widehat{E}(2)$ from the linear model $E(\lambda) = E_0 + c\lambda$, and prove the exact numerical estimate and standard error.
2. Under $E(\lambda) = E_0 + c\lambda + R(\lambda)$ with $|R(\lambda)| \le C\lambda^2$, prove that $|\mathbb{E}[\widehat{E}_{\mathrm{ZNE}}] - E_0| \le 6C$, explaining why higher-order residual curvature and mismatched noise scaling lie outside the reported sampling standard error.

:::hint

Eliminate $c$ between $\widehat{E}(1) = E_0 + c$ and $\widehat{E}(2) = E_0 + 2c$, compute $\operatorname{Var}(2\widehat{E}(1) - \widehat{E}(2))$ using independence, and apply the triangle inequality to $2 R(1) - R(2)$.

:::

:::solution

**Formal Proof.**
1. Solving the linear model $\widehat{E}(1) = \hat{E}_0 + \hat{c}$ and $\widehat{E}(2) = \hat{E}_0 + 2\hat{c}$ by taking $2\widehat{E}(1) - \widehat{E}(2)$ eliminates $\hat{c}$ and yields
$$
\widehat{E}_{\mathrm{ZNE}} = 2\widehat{E}(1) - \widehat{E}(2) = 2(-0.91) - (-0.86) = -1.82 + 0.86 = -0.96.
$$
Because $\widehat{E}(1)$ and $\widehat{E}(2)$ are independent with $\operatorname{SE}(\widehat{E}(1)) = \operatorname{SE}(\widehat{E}(2)) = 0.02$, bilinearity of variance gives
$$
\operatorname{Var}(\widehat{E}_{\mathrm{ZNE}}) = 2^2 \operatorname{Var}(\widehat{E}(1)) + (-1)^2 \operatorname{Var}(\widehat{E}(2)) = (4 + 1)(0.02)^2 = 5(0.02)^2,
$$
so the standard error is $\operatorname{SE}(\widehat{E}_{\mathrm{ZNE}}) = \sqrt{5}\,(0.02) \approx 0.0447$.

2. Under $E(\lambda) = E_0 + c\lambda + R(\lambda)$ with $\mathbb{E}[\widehat{E}(\lambda_k)] = E(\lambda_k)$, linearity gives
$$
\mathbb{E}[\widehat{E}_{\mathrm{ZNE}}] - E_0 = 2(E_0 + c + R(1)) - (E_0 + 2c + R(2)) - E_0 = 2R(1) - R(2).
$$
By the triangle inequality and $|R(\lambda)| \le C\lambda^2$,
$$
|\mathbb{E}[\widehat{E}_{\mathrm{ZNE}}] - E_0| \le 2|R(1)| + |R(2)| \le 2C(1)^2 + C(2)^2 = 6C.
$$
Because $\operatorname{SE}(\widehat{E}_{\mathrm{ZNE}}) = \sqrt{\operatorname{Var}(\widehat{E}_{\mathrm{ZNE}})}$ measures only finite-shot fluctuations around $\mathbb{E}[\widehat{E}_{\mathrm{ZNE}}]$, any nonzero residual curvature $2R(1) - R(2)$ or discrepancy between nominal $(\lambda_1, \lambda_2) = (1, 2)$ and physical gate noise scaling produces deterministic bias that does not shrink with more shots and is not included in the standard error. $\square$

:::

**Exercise 2 (MSE Reduction via Simplex Clipping in Readout Mitigation).** Let $\hat{p}_{\mathrm{mit}} = \frac{\hat{q} - e_{01}}{1 - e_{01} - e_{10}}$ be the assignment-inverted estimator of $p \in [0, 1]$ with $e_{01} + e_{10} < 1$, and define the clipped estimator $\tilde{p} = \min(1, \max(0, \hat{p}_{\mathrm{mit}}))$.
1. Prove that for every $p \in [0, 1]$ and every empirical frequency $\hat{q} \in [0, 1]$, $(\tilde{p} - p)^2 \le (\hat{p}_{\mathrm{mit}} - p)^2$, with strict inequality whenever $\hat{p}_{\mathrm{mit}} \notin [0, 1]$.
2. Deduce that $\operatorname{MSE}(\tilde{p}) \le \operatorname{MSE}(\hat{p}_{\mathrm{mit}})$ while $\tilde{p}$ generally loses strict unbiasedness whenever $\mathbb{P}(\hat{p}_{\mathrm{mit}} \notin [0, 1]) > 0$.

:::hint

Analyze the three cases $\hat{p}_{\mathrm{mit}} < 0$, $\hat{p}_{\mathrm{mit}} \in [0, 1]$, and $\hat{p}_{\mathrm{mit}} > 1$ using $0 \le p \le 1$.

:::

:::solution

**Formal Proof.**
1. Fix $p \in [0, 1]$. Consider the three cases for $\hat{p}_{\mathrm{mit}}$:
   - If $\hat{p}_{\mathrm{mit}} \in [0, 1]$, then $\tilde{p} = \hat{p}_{\mathrm{mit}}$ and $(\tilde{p} - p)^2 = (\hat{p}_{\mathrm{mit}} - p)^2$.
   - If $\hat{p}_{\mathrm{mit}} < 0$ (which occurs when $\hat{q} < e_{01}$ since $1 - e_{01} - e_{10} > 0$), then $\tilde{p} = 0$. Since $p \ge 0$ and $-\hat{p}_{\mathrm{mit}} > 0$, we have $0 \le p - \tilde{p} = p < p - \hat{p}_{\mathrm{mit}}$, so $(\tilde{p} - p)^2 < (\hat{p}_{\mathrm{mit}} - p)^2$.
   - If $\hat{p}_{\mathrm{mit}} > 1$ (which occurs when $\hat{q} > 1 - e_{10}$), then $\tilde{p} = 1$. Since $p \le 1$ and $\hat{p}_{\mathrm{mit}} - 1 > 0$, we have $0 \le \tilde{p} - p = 1 - p < \hat{p}_{\mathrm{mit}} - p$, so $(\tilde{p} - p)^2 < (\hat{p}_{\mathrm{mit}} - p)^2$.
   In all cases $(\tilde{p} - p)^2 \le (\hat{p}_{\mathrm{mit}} - p)^2$, strictly whenever $\hat{p}_{\mathrm{mit}} \notin [0, 1]$.

2. Taking expectations over $\hat{q}$ preserves the inequality:
$$
\operatorname{MSE}(\tilde{p}) = \mathbb{E}\!\left[(\tilde{p} - p)^2\right] \le \mathbb{E}\!\left[(\hat{p}_{\mathrm{mit}} - p)^2\right] = \operatorname{MSE}(\hat{p}_{\mathrm{mit}}),
$$
with strict inequality whenever $\mathbb{P}(\hat{p}_{\mathrm{mit}} \notin [0, 1]) > 0$. On the other hand, $\tilde{p} - \hat{p}_{\mathrm{mit}} = (-\hat{p}_{\mathrm{mit}})\mathbf{1}_{\{\hat{p}_{\mathrm{mit}} < 0\}} - (\hat{p}_{\mathrm{mit}} - 1)\mathbf{1}_{\{\hat{p}_{\mathrm{mit}} > 1\}}$. Taking expectations gives $\mathbb{E}[\tilde{p}] = p + \mathbb{E}[\tilde{p} - \hat{p}_{\mathrm{mit}}]$; for instance, when $p = 0$ and $e_{01} > 0$ with $N \ge 1$, $\tilde{p} \ge 0$ everywhere and $\mathbb{P}(\tilde{p} > 0) = \mathbb{P}(\hat{q} > e_{01}) > 0$, forcing $\mathbb{E}[\tilde{p}] > 0 = p$. $\square$

:::

**Exercise 3 (Particle-Number Postselection Acceptance and Conditional Bias).** Let $N = \sum_{j=1}^n \frac{I - Z_j}{2}$ be the occupation-number operator with projector $\Pi_k$ onto the Hamming-weight-$k$ subspace, and suppose an ideal state $|\psi\rangle$ satisfies $\Pi_k |\psi\rangle = |\psi\rangle$. Noise produces a mixed state $\rho = (1 - p_{\mathrm{err}})|\psi\rangle\langle\psi| + p_{\mathrm{leak}}\rho_{\mathrm{leak}} + p_{\mathrm{in}}\rho_{\mathrm{in}}$, where $p_{\mathrm{err}} = p_{\mathrm{leak}} + p_{\mathrm{in}} < 1$, $\Pi_k \rho_{\mathrm{leak}} \Pi_k = 0$, and $\Pi_k \rho_{\mathrm{in}} \Pi_k = \rho_{\mathrm{in}}$ with $\operatorname{Tr}(\rho_{\mathrm{leak}}) = \operatorname{Tr}(\rho_{\mathrm{in}}) = 1$. For any observable $O$ commuting with $\Pi_k$, prove that postselecting on $N = k$ yields acceptance probability $P_{\mathrm{acc}} = 1 - p_{\mathrm{leak}}$ and conditional bias

$$
\operatorname{Tr}(\rho_{\mathrm{cond}} O) - \langle \psi | O | \psi \rangle = \frac{p_{\mathrm{in}}}{1 - p_{\mathrm{leak}}}\bigl(\operatorname{Tr}(\rho_{\mathrm{in}} O) - \langle \psi | O | \psi \rangle\bigr).
$$

:::hint

Compute $P_{\mathrm{acc}} = \operatorname{Tr}(\Pi_k \rho)$ and $\rho_{\mathrm{cond}} = \Pi_k \rho \Pi_k / P_{\mathrm{acc}}$, then simplify $\operatorname{Tr}(\rho_{\mathrm{cond}} O) - \langle\psi|O|\psi\rangle$ using $1 - p_{\mathrm{err}} = (1 - p_{\mathrm{leak}}) - p_{\mathrm{in}}$.

:::

:::solution

**Formal Proof.**
Using $\Pi_k |\psi\rangle\langle\psi| \Pi_k = |\psi\rangle\langle\psi|$, $\Pi_k \rho_{\mathrm{leak}} \Pi_k = 0$, and $\Pi_k \rho_{\mathrm{in}} \Pi_k = \rho_{\mathrm{in}}$, projecting $\rho$ onto sector $k$ yields
$$
\Pi_k \rho \Pi_k = (1 - p_{\mathrm{err}})|\psi\rangle\langle\psi| + p_{\mathrm{in}}\rho_{\mathrm{in}}.
$$
Since $p_{\mathrm{err}} = p_{\mathrm{leak}} + p_{\mathrm{in}}$, taking the trace gives the acceptance probability
$$
P_{\mathrm{acc}} = \operatorname{Tr}(\Pi_k \rho \Pi_k) = (1 - p_{\mathrm{err}})\langle\psi|\psi\rangle + p_{\mathrm{in}}\operatorname{Tr}(\rho_{\mathrm{in}}) = 1 - p_{\mathrm{leak}} > 0.
$$
Hence the postselected conditional state is
$$
\rho_{\mathrm{cond}} = \frac{\Pi_k \rho \Pi_k}{P_{\mathrm{acc}}} = \frac{(1 - p_{\mathrm{leak}} - p_{\mathrm{in}})|\psi\rangle\langle\psi| + p_{\mathrm{in}}\rho_{\mathrm{in}}}{1 - p_{\mathrm{leak}}} = \left(1 - \frac{p_{\mathrm{in}}}{1 - p_{\mathrm{leak}}}\right)|\psi\rangle\langle\psi| + \frac{p_{\mathrm{in}}}{1 - p_{\mathrm{leak}}}\rho_{\mathrm{in}}.
$$
Because $[O, \Pi_k] = 0$, measuring $O$ on the accepted shots yields $\operatorname{Tr}(\rho_{\mathrm{cond}} O)$. Subtracting $\langle\psi|O|\psi\rangle$ gives
$$
\operatorname{Tr}(\rho_{\mathrm{cond}} O) - \langle\psi|O|\psi\rangle = \frac{p_{\mathrm{in}}}{1 - p_{\mathrm{leak}}}\bigl(\operatorname{Tr}(\rho_{\mathrm{in}} O) - \langle\psi|O|\psi\rangle\bigr).
$$
In particular, postselection removes $\rho_{\mathrm{leak}}$ completely while leaving a bias proportional to $p_{\mathrm{in}} / (1 - p_{\mathrm{leak}})$ from sector-preserving faults. $\square$

:::`
  },

  'L55-majorana-fermions-encodings': {
    lemmaSection: String.raw`### Supporting Lemma: Fenwick Prefix Partition and Flip-Set Identities

The Bravyi–Kitaev transformation relies on decomposing cumulative orbital parities $\bigoplus_{k < j} n_k$ and single-orbital occupations $n_j$ into at most $L = \lceil \log_2 n \rceil$ Fenwick-tree parity registers $x_q = \bigoplus_{k \in S(q)} n_k$. Below we prove these exact Fenwick block-partition identities directly from binary bit clearing.

:::lemma Fenwick Prefix Partition and Flip-Set Decomposition

For $n = 2^L$ and $q \in \{1, \dots, n\}$, let $\operatorname{lowbit}(q) = 2^{\nu_2(q)}$ and $S(q) = \{q - \operatorname{lowbit}(q) + 1, \dots, q\}$, with parity registers $x_q = \bigoplus_{k \in S(q)} n_k$ modulo $2$. For any integer $m \in \{0, 1, \dots, n - 1\}$, define $P_{\mathrm{prefix}}(m)$ by initializing $q_0 = m$ and iterating $q_{t+1} = q_t - \operatorname{lowbit}(q_t)$ while $q_t > 0$, stopping at $q_s = 0$ and setting $P_{\mathrm{prefix}}(m) = \{q_0, \dots, q_{s-1}\}$ (with $P_{\mathrm{prefix}}(0) = \emptyset$). Then:
1. The intervals $\{S(q) : q \in P_{\mathrm{prefix}}(m)\}$ are pairwise disjoint and partition $\{1, \dots, m\}$, with $|P_{\mathrm{prefix}}(m)| \le L$ and $\bigoplus_{q \in P_{\mathrm{prefix}}(m)} x_q = \bigoplus_{k=1}^m n_k$.
2. For each $j \in \{1, \dots, n\}$, taking $P(j) = P_{\mathrm{prefix}}(j - 1)$ and $F(j) = \{q \in P(j) : q > j - \operatorname{lowbit}(j)\}$ gives $F(j) \subseteq P(j)$ partitioning $S(j) \setminus \{j\}$, so $\bigoplus_{q \in P(j)} x_q = \bigoplus_{k=1}^{j-1} n_k$ and $n_j = x_j \oplus \bigoplus_{q \in F(j)} x_q$.

:::proof

1. For $m = 0$, $P_{\mathrm{prefix}}(0) = \emptyset$ partitions $\emptyset$ and the empty XOR sum is $0$. Fix $m \in \{1, \dots, n-1\}$. At each step $t \in \{0, \dots, s-1\}$ with $q_t > 0$, $\operatorname{lowbit}(q_t) = 2^{\nu_2(q_t)}$ is the value of the least significant $1$-bit in the $L$-bit binary expansion of $q_t$. Subtracting $\operatorname{lowbit}(q_t)$ clears that single $1$-bit and leaves all higher bits unchanged, so $0 \le q_{t+1} < q_t$ and the number of steps $s$ equals the number of $1$-bits in $m$; since $m < 2^L$, $s \le L$. Moreover, by definition of $S(q_t)$,

$$
S(q_t) = \{q_t - \operatorname{lowbit}(q_t) + 1, \dots, q_t\} = \{q_{t+1} + 1, \dots, q_t\}.
$$

Because $q_0 = m > q_1 > \cdots > q_s = 0$, the half-open integer blocks $\{q_{t+1} + 1, \dots, q_t\}$ are contiguous, strictly ordered, and pairwise disjoint, with union $\{1, \dots, m\}$. Summing $x_q = \bigoplus_{k \in S(q)} n_k$ over $q \in P_{\mathrm{prefix}}(m)$ modulo $2$ visits each $k \in \{1, \dots, m\}$ exactly once, proving $\bigoplus_{q \in P_{\mathrm{prefix}}(m)} x_q = \bigoplus_{k=1}^m n_k$.

2. Fix $j \in \{1, \dots, n\}$ and set $m = j - 1$, so $P(j) = P_{\mathrm{prefix}}(j - 1)$ satisfies $|P(j)| \le L$ and $\bigoplus_{q \in P(j)} x_q = \bigoplus_{k=1}^{j-1} n_k$. Write $r = \nu_2(j) \ge 0$, so $j = a \cdot 2^{r+1} + 2^r$ for an integer $a \ge 0$. If $r = 0$ ($j$ is odd), then $\operatorname{lowbit}(j) = 1$, $S(j) \setminus \{j\} = \emptyset$, and $F(j) = \{q \in P(j) : q > j - 1\} = \emptyset$, yielding $x_j = n_j$. If $r \ge 1$, then $j - \operatorname{lowbit}(j) = a \cdot 2^{r+1}$ and

$$
j - 1 = a \cdot 2^{r+1} + (2^r - 1) = a \cdot 2^{r+1} + \sum_{b=0}^{r-1} 2^b.
$$

Starting the prefix descent at $q_0 = j - 1$, the $t$-th step ($t = 0, \dots, r-1$) clears bit $t$, reaching $q_r = a \cdot 2^{r+1} = j - \operatorname{lowbit}(j)$ after exactly $r$ steps. Hence $F(j) = \{q \in P(j) : q > j - \operatorname{lowbit}(j)\} = \{q_0, \dots, q_{r-1}\} \subseteq P(j)$, and the corresponding intervals $\{S(q_t)\}_{t=0}^{r-1}$ partition $\{q_r + 1, \dots, q_0\} = \{j - \operatorname{lowbit}(j) + 1, \dots, j - 1\} = S(j) \setminus \{j\}$. Therefore

$$
x_j \oplus \bigoplus_{q \in F(j)} x_q = \left(\bigoplus_{k \in S(j)} n_k\right) \oplus \left(\bigoplus_{k \in S(j)\setminus \{j\}} n_k\right) = n_j,
$$

because every $k \in S(j) \setminus \{j\}$ cancels modulo $2$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Majorana Bilinear Commutator and Hopping Term Expansion).** Using the Majorana Clifford algebra relations $\{\gamma_\mu, \gamma_\nu\} = 2\delta_{\mu\nu} I$ and $a_j = \frac{1}{2}(\gamma_{2j-1} + i\gamma_{2j})$, $a_j^\dagger = \frac{1}{2}(\gamma_{2j-1} - i\gamma_{2j})$:
1. Prove the bilinear commutator identity $[\gamma_1 \gamma_2, \gamma_2 \gamma_3] = 2\gamma_1 \gamma_3$ directly from the anticommutation relations.
2. Express the two-mode hopping operator $a_1^\dagger a_2 + a_2^\dagger a_1$ in terms of $\gamma_1, \gamma_2, \gamma_3, \gamma_4$, proving that it simplifies to $\frac{i}{2}(\gamma_1 \gamma_4 - \gamma_2 \gamma_3)$, and convert this expression to its Jordan–Wigner qubit Pauli form.

:::hint

For (1), use $\gamma_2^2 = I$ and $\gamma_\mu \gamma_\nu = -\gamma_\nu \gamma_\mu$ for $\mu \neq \nu$. For (2), expand both products $a_1^\dagger a_2$ and $a_2^\dagger a_1$, and swap distinct Majoranas to cancel symmetric terms.

:::

:::solution

**Formal Proof.**
1. Because $\gamma_1, \gamma_2, \gamma_3$ have distinct indices, they pairwise anticommute ($\gamma_\mu \gamma_\nu = -\gamma_\nu \gamma_\mu$ for $\mu \neq \nu$) and satisfy $\gamma_2^2 = I$. Evaluating both products gives
$$
(\gamma_1 \gamma_2)(\gamma_2 \gamma_3) = \gamma_1 (\gamma_2^2) \gamma_3 = \gamma_1 \gamma_3,
$$
and
$$
(\gamma_2 \gamma_3)(\gamma_1 \gamma_2) = -\gamma_2 \gamma_1 \gamma_3 \gamma_2 = +\gamma_2 \gamma_1 \gamma_2 \gamma_3 = -\gamma_1 \gamma_2^2 \gamma_3 = -\gamma_1 \gamma_3.
$$
Subtracting yields $[\gamma_1 \gamma_2, \gamma_2 \gamma_3] = \gamma_1 \gamma_3 - (-\gamma_1 \gamma_3) = 2\gamma_1 \gamma_3$.

2. Expanding $a_1^\dagger a_2$ and $a_2^\dagger a_1$ in Majoranas gives
$$
a_1^\dagger a_2 = \frac{1}{4}(\gamma_1 - i\gamma_2)(\gamma_3 + i\gamma_4) = \frac{1}{4}\bigl(\gamma_1\gamma_3 + i\gamma_1\gamma_4 - i\gamma_2\gamma_3 + \gamma_2\gamma_4\bigr),
$$
$$
a_2^\dagger a_1 = \frac{1}{4}(\gamma_3 - i\gamma_4)(\gamma_1 + i\gamma_2) = \frac{1}{4}\bigl(\gamma_3\gamma_1 + i\gamma_3\gamma_2 - i\gamma_4\gamma_1 + \gamma_4\gamma_2\bigr).
$$
Since distinct Majoranas anticommute ($\gamma_3\gamma_1 = -\gamma_1\gamma_3$, $\gamma_4\gamma_2 = -\gamma_2\gamma_4$, $\gamma_3\gamma_2 = -\gamma_2\gamma_3$, and $\gamma_4\gamma_1 = -\gamma_1\gamma_4$), adding the two expansions cancels $\gamma_1\gamma_3$ and $\gamma_2\gamma_4$ while doubling the imaginary terms:
$$
a_1^\dagger a_2 + a_2^\dagger a_1 = \frac{1}{4}\bigl(2i\gamma_1\gamma_4 - 2i\gamma_2\gamma_3\bigr) = \frac{i}{2}(\gamma_1\gamma_4 - \gamma_2\gamma_3).
$$
Substituting the Jordan–Wigner operators $\gamma_1^{\mathrm{JW}} = X_1$, $\gamma_2^{\mathrm{JW}} = Y_1$, $\gamma_3^{\mathrm{JW}} = Z_1 X_2$, $\gamma_4^{\mathrm{JW}} = Z_1 Y_2$ and using $X_1 Z_1 = -i Y_1$, $Y_1 Z_1 = i X_1$ gives
$$
\frac{i}{2}\bigl(X_1 Z_1 Y_2 - Y_1 Z_1 X_2\bigr) = \frac{i}{2}\bigl(-i Y_1 Y_2 - i X_1 X_2\bigr) = \frac{1}{2}(X_1 X_2 + Y_1 Y_2). \quad \square
$$

:::

**Exercise 2 (Number Operator and Fermionic Parity in Majorana and JW Representations).** For each fermionic mode $j \in \{1, \dots, n\}$, let $n_j = a_j^\dagger a_j$.
1. Prove that $n_j = \frac{1}{2}(I + i \gamma_{2j-1} \gamma_{2j})$ and hence the single-mode parity operator satisfies $I - 2n_j = -i\gamma_{2j-1}\gamma_{2j} = Z_j^{\mathrm{JW}}$.
2. Prove that the total fermion-number parity $P_{\mathrm{tot}} = \prod_{j=1}^n (I - 2n_j) = (-i)^n \gamma_1 \gamma_2 \cdots \gamma_{2n}$ satisfies $P_{\mathrm{tot}}^2 = I$, anticommutes with every single Majorana $\gamma_\mu$, and commutes with every quadratic product $\gamma_\mu \gamma_\nu$.

:::hint

Compute $\gamma_{2j-1}\gamma_{2j}$ using $\{a_j, a_j^\dagger\} = I$ and $a_j^2 = (a_j^\dagger)^2 = 0$. For part (2), commute $\gamma_\mu$ past each factor $\gamma_1 \cdots \gamma_{2n}$ noting that $2n - 1$ factors differ from $\gamma_\mu$.

:::

:::solution

**Formal Proof.**
1. Expanding $\gamma_{2j-1}\gamma_{2j}$ in terms of $a_j, a_j^\dagger$ and using $a_j^2 = (a_j^\dagger)^2 = 0$ and $a_j a_j^\dagger = I - a_j^\dagger a_j = I - n_j$ gives
$$
\gamma_{2j-1}\gamma_{2j} = -i(a_j + a_j^\dagger)(a_j - a_j^\dagger) = -i(-a_j a_j^\dagger + a_j^\dagger a_j) = -i(2n_j - I) = i(I - 2n_j).
$$
Multiplying by $-i$ yields $-i\gamma_{2j-1}\gamma_{2j} = I - 2n_j$, and rearranging gives $n_j = \frac{1}{2}(I + i\gamma_{2j-1}\gamma_{2j})$. Under Jordan–Wigner, $-i\gamma_{2j-1}^{\mathrm{JW}}\gamma_{2j}^{\mathrm{JW}} = -i(Z_1\cdots Z_{j-1} X_j)(Z_1\cdots Z_{j-1} Y_j) = -i(X_j Y_j) = Z_j$.

2. Because the pairs $\gamma_{2j-1}\gamma_{2j}$ for distinct $j$ commute (each pair swaps an even number of indices across another pair) and $(-i\gamma_{2j-1}\gamma_{2j})^2 = -( \gamma_{2j-1}\gamma_{2j} )(\gamma_{2j-1}\gamma_{2j}) = + \gamma_{2j-1}^2 \gamma_{2j}^2 = I$, multiplying over $j = 1, \dots, n$ yields $P_{\mathrm{tot}} = \prod_{j=1}^n (-i\gamma_{2j-1}\gamma_{2j}) = (-i)^n \gamma_1\gamma_2\cdots\gamma_{2n}$ with $P_{\mathrm{tot}}^2 = I$. For any $\mu \in \{1, \dots, 2n\}$, moving $\gamma_\mu$ past the product $\gamma_1 \cdots \gamma_{2n}$ commutes with $\gamma_\mu$ itself ($1$ factor) and anticommutes with the remaining $2n - 1$ factors; since $2n - 1$ is odd, $\gamma_\mu P_{\mathrm{tot}} = (-1)^{2n-1} P_{\mathrm{tot}} \gamma_\mu = -P_{\mathrm{tot}} \gamma_\mu$. Applying this twice gives
$$
P_{\mathrm{tot}}(\gamma_\mu \gamma_\nu) = -\gamma_\mu P_{\mathrm{tot}} \gamma_\nu = +\gamma_\mu \gamma_\nu P_{\mathrm{tot}},
$$
so $[P_{\mathrm{tot}}, \gamma_\mu \gamma_\nu] = 0$. $\square$

:::

**Exercise 3 (Bravyi–Kitaev Update Set Bound and $n = 4$ Verification).** Let $n = 2^L$ and recall $U(j) = \{q > j : j \in S(q)\}$.
1. Prove that every $q \in U(j)$ is reached from $j$ by iterating the Fenwick ascent map $q \mapsto q + \operatorname{lowbit}(q)$ while $q \le n$, and that each step strictly increases $\nu_2(q)$, proving $|U(j)| \le L$.
2. For $n = 4$ ($L = 2$), compute $P(j), F(j), R(j), U(j)$ and the resulting Majorana Pauli strings for modes $j = 2$ and $j = 3$, and verify directly that $\{\gamma_3^{\mathrm{BK}}, \gamma_5^{\mathrm{BK}}\} = 0$ and $\{\gamma_5^{\mathrm{BK}}, \gamma_6^{\mathrm{BK}}\} = 0$.

:::hint

For (1), characterize $j \in S(q)$ in binary: $q$ has zeros in bits $0, \dots, \nu_2(q)-1$, a $1$ at bit $\nu_2(q)$, and matches $j$ strictly above bit $\nu_2(q)$; adding $\operatorname{lowbit}(j)$ always increases $\nu_2$ and cannot overshoot $q$.

:::

:::solution

**Formal Proof.**
1. Let $q \in U(j)$, so $q > j$ and $j \in S(q) = \{q - 2^r + 1, \dots, q\}$ where $r = \nu_2(q)$. In binary, $q$ has bit $r$ equal to $1$, bits $0, \dots, r-1$ equal to $0$, and since $q - 2^r < j < q$, $j$ matches $q$ on all bits $> r$, has bit $r$ equal to $0$, and is nonzero on bits $0, \dots, r-1$. In particular, $t = \nu_2(j) < r$, and adding $\operatorname{lowbit}(j) = 2^t$ to $j$ clears bit $t$ and carries through consecutive $1$-bits until stopping at the lowest $0$-bit above $t$ (at some position $t' > t$ with $t' \le r$), producing $j' = j + \operatorname{lowbit}(j)$ with $\nu_2(j') = t' > \nu_2(j)$ and $j < j' \le q$. If $j' = q$, then $q$ is reached in one step; if $j' < q$, then $j'$ still agrees with $q$ above bit $r$ and has bit $r$ equal to $0$, so $j' \in S(q)$ and $j \in S(j')$ (because $j' - \operatorname{lowbit}(j') < j < j'$). By induction, iterating $x \mapsto x + \operatorname{lowbit}(x)$ visits every $q \in U(j)$ in strictly increasing order of $\nu_2(q) \in \{1, \dots, L\}$, so $|U(j)| \le L$. Conversely, every step $x \mapsto x' = x + \operatorname{lowbit}(x)$ satisfies $x' - \operatorname{lowbit}(x') < x < x'$, and transitivity of block containment ($x \in S(x')$ implies $S(x) \subset S(x')$) ensures $j \in S(q)$ for every ascent iterate $q \le n$.

2. For $n = 4$, the Fenwick blocks are $S(1) = \{1\}$, $S(2) = \{1, 2\}$, $S(3) = \{3\}$, $S(4) = \{1, 2, 3, 4\}$.
   - For $j = 2$: $P(2) = \{1\}$, $F(2) = \{q \in \{1\} : q > 2 - 2\} = \{1\}$, $R(2) = P(2) \setminus F(2) = \emptyset$, and $U(2) = \{4\}$. Thus
     $$
     \gamma_3^{\mathrm{BK}} = Z_1 X_2 X_4, \qquad \gamma_4^{\mathrm{BK}} = Y_2 X_4.
     $$
   - For $j = 3$: $P(3) = P_{\mathrm{prefix}}(2) = \{2\}$, $F(3) = \{q \in \{2\} : q > 3 - 1\} = \emptyset$, $R(3) = \{2\}$, and $U(3) = \{4\}$. Thus
     $$
     \gamma_5^{\mathrm{BK}} = Z_2 X_3 X_4, \qquad \gamma_6^{\mathrm{BK}} = Z_2 Y_3 X_4.
     $$
   Checking anticommutation wirewise: $\gamma_3^{\mathrm{BK}} = Z_1 X_2 I_3 X_4$ and $\gamma_5^{\mathrm{BK}} = I_1 Z_2 X_3 X_4$ anticommute only on wire $2$ ($X_2 Z_2 = -Z_2 X_2$), so $\{\gamma_3^{\mathrm{BK}}, \gamma_5^{\mathrm{BK}}\} = 0$; likewise $\gamma_5^{\mathrm{BK}}$ and $\gamma_6^{\mathrm{BK}}$ differ only on wire $3$ ($X_3 Y_3 = -Y_3 X_3$), so $\{\gamma_5^{\mathrm{BK}}, \gamma_6^{\mathrm{BK}}\} = 0$. $\square$

:::`
  },

  'L56-gaussian-states-matchgate-simulation': {
    lemmaSection: String.raw`### Supporting Lemma: Two-Mode Quadratic Gaussian Purification

To extend Wick's Pfaffian theorem from pure Gaussian states to mixed thermal or diagonal even Gaussian states, the proof introduces ancilla modes and applies a two-mode Bogoliubov-like unitary. Below we verify rigorously that this purification operator is generated by a real skew-symmetric quadratic Hamiltonian and reproduces all even physical expectations exactly.

:::lemma Two-Mode Quadratic Gaussian Purification of Mixed Diagonal Marginals

Let $p \in [0, 1]$ and choose $\theta \in [0, \pi/2]$ with $\cos^2\theta = p$. On a two-mode fermionic Fock space generated by $(a, b)$ over the vacuum $|00\rangle$ ($a|00\rangle = b|00\rangle = 0$) with Majorana operators $\gamma_1 = a + a^\dagger$, $\gamma_2 = -i(a - a^\dagger)$, $\gamma_3 = b + b^\dagger$, and $\gamma_4 = -i(b - b^\dagger)$, define

$$
H_{\mathrm{pur}} = \frac{i}{2}(\gamma_1 \gamma_3 - \gamma_2 \gamma_4), \qquad U(\theta) = e^{-i \theta H_{\mathrm{pur}}}.
$$

Then:
1. $H_{\mathrm{pur}} = i(a^\dagger b^\dagger + a b)$ is a Hermitian quadratic fermionic Hamiltonian with real skew-symmetric generator matrix, so $U(\theta) = \exp\bigl(\theta(a^\dagger b^\dagger + a b)\bigr)$ is a fermionic Gaussian unitary.
2. $|\Psi(\theta)\rangle = U(\theta)|00\rangle = \cos\theta\,|00\rangle + \sin\theta\,|11\rangle$ (where $|11\rangle = a^\dagger b^\dagger |00\rangle$), and for every even physical observable $O_a$ built from $\gamma_1, \gamma_2$ (including $I$ and $i\gamma_1\gamma_2$), $\langle \Psi(\theta) | O_a | \Psi(\theta) \rangle = \operatorname{Tr}(\rho_a O_a)$ where $\rho_a = p |0\rangle\langle 0| + (1 - p)|1\rangle\langle 1|$.

:::proof

1. Substitute $\gamma_1, \gamma_2, \gamma_3, \gamma_4$ in terms of $a, a^\dagger, b, b^\dagger$, or equivalently expand $a^\dagger b^\dagger + ab$ in Majoranas:

$$
a^\dagger b^\dagger + a b = \frac{1}{4}(\gamma_1 - i\gamma_2)(\gamma_3 - i\gamma_4) + \frac{1}{4}(\gamma_1 + i\gamma_2)(\gamma_3 + i\gamma_4) = \frac{1}{2}(\gamma_1 \gamma_3 - \gamma_2 \gamma_4),
$$

because the cross terms $\mp \frac{i}{4}(\gamma_1\gamma_4 + \gamma_2\gamma_3)$ cancel identically. Multiplying by $i$ gives $i(a^\dagger b^\dagger + ab) = \frac{i}{2}(\gamma_1\gamma_3 - \gamma_2\gamma_4) = H_{\mathrm{pur}}$. Writing $H_{\mathrm{pur}} = \frac{i}{4}\sum_{j,k=1}^4 A_{jk}\gamma_j\gamma_k$ with $A_{13} = -A_{31} = 1$, $A_{24} = -A_{42} = -1$, and all other entries $0$ shows $A = -A^{\mathsf{T}} \in \mathbb{R}^{4 \times 4}$, so $H_{\mathrm{pur}}$ is Hermitian and $U(\theta) = e^{-i\theta H_{\mathrm{pur}}} = \exp\bigl(\theta(a^\dagger b^\dagger + ab)\bigr)$ is a Gaussian unitary.

2. Set $K = a^\dagger b^\dagger + a b$. Because $a|00\rangle = b|00\rangle = 0$ and $(a^\dagger)^2 = (b^\dagger)^2 = 0$, we have

$$
K|00\rangle = a^\dagger b^\dagger |00\rangle = |11\rangle, \qquad K|11\rangle = a b a^\dagger b^\dagger |00\rangle = -a a^\dagger b b^\dagger |00\rangle = -|00\rangle,
$$

using $b a^\dagger = -a^\dagger b$, $b b^\dagger |00\rangle = |00\rangle$, and $a a^\dagger |00\rangle = |00\rangle$. Consequently $K^{2m}|00\rangle = (-1)^m |00\rangle$ and $K^{2m+1}|00\rangle = (-1)^m |11\rangle$ for all $m \ge 0$. Expanding the exponential power series gives

$$
U(\theta)|00\rangle = \sum_{m=0}^\infty \frac{\theta^{2m}}{(2m)!}(-1)^m |00\rangle + \sum_{m=0}^\infty \frac{\theta^{2m+1}}{(2m+1)!}(-1)^m |11\rangle = \cos\theta\,|00\rangle + \sin\theta\,|11\rangle.
$$

Any even observable $O_a$ on mode $a$ is a linear combination of $I$ and $i\gamma_1\gamma_2 = 2a^\dagger a - I$, both of which preserve occupation number on both modes and commute with $b^\dagger$. Thus $\langle 00 | O_a | 11 \rangle = 0$, $\langle 00 | O_a | 00 \rangle = \langle 0 | O_a | 0 \rangle$, and $\langle 11 | O_a | 11 \rangle = \langle 1 | O_a | 1 \rangle$, giving

$$
\langle \Psi(\theta) | O_a | \Psi(\theta) \rangle = \cos^2\theta\,\langle 0 | O_a | 0 \rangle + \sin^2\theta\,\langle 1 | O_a | 1 \rangle = p\langle 0 | O_a | 0 \rangle + (1-p)\langle 1 | O_a | 1 \rangle = \operatorname{Tr}(\rho_a O_a). \quad \square
$$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Fock Vacuum Covariance Spectrum and Orthogonal Preservation).** Let $|\mathrm{vac}\rangle$ be the $n$-mode Fock vacuum ($a_r |\mathrm{vac}\rangle = 0$ for $r = 1, \dots, n$) with Majoranas $\gamma_{2r-1} = a_r + a_r^\dagger$ and $\gamma_{2r} = -i(a_r - a_r^\dagger)$.
1. Prove directly that $\langle\mathrm{vac}|\gamma_{2r-1}\gamma_{2r}|\mathrm{vac}\rangle = i$ for each $r$ and $\langle\mathrm{vac}|\gamma_j \gamma_k|\mathrm{vac}\rangle = 0$ whenever $j, k$ belong to distinct modes, hence $\Gamma_{\mathrm{vac}} = \bigoplus_{r=1}^n \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ and $\Gamma_{\mathrm{vac}}^2 = -I$.
2. Prove that for any Gaussian unitary $U$ inducing $R \in \mathrm{SO}(2n)$, the evolved state $U|\mathrm{vac}\rangle$ has covariance matrix $\Gamma' = R \Gamma_{\mathrm{vac}} R^{\mathsf{T}}$ satisfying $(\Gamma')^2 = -I$.

:::hint

Use $a_r a_r^\dagger |\mathrm{vac}\rangle = |\mathrm{vac}\rangle$ and $a_r |\mathrm{vac}\rangle = \langle \mathrm{vac} | a_r^\dagger = 0$ for part (1), and $R^{\mathsf{T}} R = I$ for part (2).

:::

:::solution

**Formal Proof.**
1. For any $j \neq k$, $[\gamma_j, \gamma_k] = 2\gamma_j \gamma_k$ because $\{\gamma_j, \gamma_k\} = 0$, so $\Gamma_{jk} = i \langle \mathrm{vac} | \gamma_j \gamma_k | \mathrm{vac} \rangle$, while $\Gamma_{jj} = 0$. On the same mode $r$,
$$
\langle\mathrm{vac}|\gamma_{2r-1}\gamma_{2r}|\mathrm{vac}\rangle = -i\langle\mathrm{vac}|(a_r + a_r^\dagger)(a_r - a_r^\dagger)|\mathrm{vac}\rangle = -i\langle\mathrm{vac}|(-a_r a_r^\dagger)|\mathrm{vac}\rangle = i\langle\mathrm{vac}|(I - a_r^\dagger a_r)|\mathrm{vac}\rangle = i,
$$
so $(\Gamma_{\mathrm{vac}})_{2r-1, 2r} = i(i) = -1$ and $(\Gamma_{\mathrm{vac}})_{2r, 2r-1} = +1$. On distinct modes $r \neq s$, every term of $\gamma_{2r-1}$ or $\gamma_{2r}$ acting on $|\mathrm{vac}\rangle$ yields $a_r^\dagger |\mathrm{vac}\rangle$ (single occupation on mode $r$), while $\gamma_{2s-1}$ or $\gamma_{2s}$ yields $a_s^\dagger |\mathrm{vac}\rangle$ (single occupation on mode $s$), which are orthogonal; hence $(\Gamma_{\mathrm{vac}})_{jk} = 0$ across distinct modes. Thus $\Gamma_{\mathrm{vac}} = \bigoplus_{r=1}^n \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$. Since $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}^2 = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}$, we obtain $\Gamma_{\mathrm{vac}}^2 = -I$.

2. Under $\rho' = U|\mathrm{vac}\rangle\langle\mathrm{vac}|U^\dagger$ with $U^\dagger \gamma U = R\gamma$ and $R \in \mathrm{SO}(2n)$, Schrödinger covariance evolution gives $\Gamma' = R \Gamma_{\mathrm{vac}} R^{\mathsf{T}}$. Because $R^{\mathsf{T}} R = R R^{\mathsf{T}} = I$,
$$
(\Gamma')^2 = (R \Gamma_{\mathrm{vac}} R^{\mathsf{T}})(R \Gamma_{\mathrm{vac}} R^{\mathsf{T}}) = R \Gamma_{\mathrm{vac}}^2 R^{\mathsf{T}} = R(-I)R^{\mathsf{T}} = -R R^{\mathsf{T}} = -I. \quad \square
$$

:::

**Exercise 2 (Wick's Four-Point Identity and Separate Matchgate vs. Pfaffian Complexities).**
1. Using Wick's theorem $\langle \gamma_{j_1}\cdots\gamma_{j_{2k}} \rangle = i^{-k}\operatorname{Pf}(\Gamma|_{j_1,\dots,j_{2k}})$ and the recursive definition of the Pfaffian, prove the four-point identity
   $$
   \langle \gamma_1 \gamma_2 \gamma_3 \gamma_4 \rangle = \langle \gamma_1 \gamma_2 \rangle \langle \gamma_3 \gamma_4 \rangle - \langle \gamma_1 \gamma_3 \rangle \langle \gamma_2 \gamma_4 \rangle + \langle \gamma_1 \gamma_4 \rangle \langle \gamma_2 \gamma_3 \rangle.
   $$
2. Prove the separate asymptotic operation counts: propagating $\Gamma \mapsto R\Gamma R^{\mathsf{T}}$ through $m$ local matchgates on $n$ modes takes $O(mn)$ operations, whereas evaluating $M$ $2k$-Majorana observables via $2k \times 2k$ Pfaffians takes $O(M k^3)$ operations.

:::hint

For (1), expand $\operatorname{Pf}(\Gamma|_{1,2,3,4})$ along row $1$ into $2 \times 2$ Pfaffians and relate $\Gamma_{ab}$ to $i\langle \gamma_a \gamma_b \rangle$. For (2), exploit the sparsity of $R - I$ when only $c = O(1)$ Majorana modes rotate per local matchgate.

:::

:::solution

**Formal Proof.**
1. For $2 \times 2$ skew-symmetric matrices, $\operatorname{Pf}\begin{pmatrix} 0 & M_{12} \\ -M_{12} & 0 \end{pmatrix} = M_{12} \operatorname{Pf}(\emptyset) = M_{12}$. Expanding $\operatorname{Pf}(\Gamma|_{1,2,3,4})$ along row $1$ gives
$$
\operatorname{Pf}(\Gamma|_{1,2,3,4}) = \Gamma_{12}\operatorname{Pf}(\Gamma|_{3,4}) - \Gamma_{13}\operatorname{Pf}(\Gamma|_{2,4}) + \Gamma_{14}\operatorname{Pf}(\Gamma|_{2,3}) = \Gamma_{12}\Gamma_{34} - \Gamma_{13}\Gamma_{24} + \Gamma_{14}\Gamma_{23}.
$$
Multiplying by $i^{-2} = -1$ yields $\langle \gamma_1 \gamma_2 \gamma_3 \gamma_4 \rangle = -(\Gamma_{12}\Gamma_{34} - \Gamma_{13}\Gamma_{24} + \Gamma_{14}\Gamma_{23})$. Since $\langle \gamma_a \gamma_b \rangle = i^{-1}\Gamma_{ab}$ for $a \neq b$, we have $-\Gamma_{ab}\Gamma_{cd} = (i^{-1}\Gamma_{ab})(i^{-1}\Gamma_{cd}) = \langle \gamma_a\gamma_b \rangle \langle \gamma_c\gamma_d \rangle$, yielding
$$
\langle \gamma_1 \gamma_2 \gamma_3 \gamma_4 \rangle = \langle \gamma_1 \gamma_2 \rangle \langle \gamma_3 \gamma_4 \rangle - \langle \gamma_1 \gamma_3 \rangle \langle \gamma_2 \gamma_4 \rangle + \langle \gamma_1 \gamma_4 \rangle \langle \gamma_2 \gamma_3 \rangle.
$$

2. A local matchgate acts on $O(1)$ adjacent modes, so its orthogonal matrix $R \in \mathrm{SO}(2n)$ acts nontrivially on a set $S$ of $|S| = c = O(1)$ Majorana indices and equals the identity on $S^c$. Under $\Gamma \mapsto R\Gamma R^{\mathsf{T}}$:
   - Entries $(p, q) \in S^c \times S^c$ are unchanged ($0$ operations).
   - Entries in $S \times S^c$ and $S^c \times S$ require multiplying a $c \times c$ block by a $c \times (2n - c)$ block and its transpose, taking $O(c^2 n) = O(n)$ operations.
   - The $c \times c$ subblock $S \times S$ takes $O(c^3) = O(1)$ operations.
   Thus updating $\Gamma$ over $m$ matchgates takes $O(mn)$ arithmetic operations. Independently, each $2k$-Majorana observable extracts a $2k \times 2k$ principal submatrix of $\Gamma$ and computes its Pfaffian by skew-symmetric $L D L^{\mathsf{T}}$ Gaussian elimination: step $t \in \{1, \dots, k\}$ updates a skew-symmetric submatrix of size $2(k-t) \times 2(k-t)$ in $O((k-t)^2)$ operations, totaling $\sum_{t=1}^k O((k-t)^2) = O(k^3)$ per observable and $O(M k^3)$ across $M$ observables. $\square$

:::

**Exercise 3 (Lie Algebra Homomorphism $\mathfrak{so}(2n)$ of Quadratic Majoranas).** For any real skew-symmetric matrix $A = -A^{\mathsf{T}} \in \mathbb{R}^{2n \times 2n}$, define the anti-Hermitian operator $K(A) = \frac{1}{4}\sum_{j,k=1}^{2n} A_{jk}\gamma_j \gamma_k = -i H(A)$. Using $i[H(A), \gamma_\ell] = \sum_{p=1}^{2n} A_{\ell p}\gamma_p$ (equivalently $[K(A), \gamma_\ell] = -\sum_{p=1}^{2n} A_{\ell p}\gamma_p = \sum_{p=1}^{2n} A_{p\ell}\gamma_p$), prove that for any $A, B \in \mathfrak{so}(2n)$,

$$
\left[K(A), K(B)\right] = K([A, B]), \qquad \text{where } [A, B] = AB - BA.
$$

:::hint

Apply the commutator derivation identity $[K(A), \gamma_\ell \gamma_m] = [K(A), \gamma_\ell]\gamma_m + \gamma_\ell [K(A), \gamma_m]$, substitute $[K(A), \gamma_\ell] = \sum_p A_{p\ell}\gamma_p$, and simplify with $A^{\mathsf{T}} = -A$.

:::

:::solution

**Formal Proof.**
From $i[H(A), \gamma_\ell] = \sum_{p=1}^{2n} A_{\ell p}\gamma_p$ and $K(A) = -i H(A)$, we have $[K(A), \gamma_\ell] = -\sum_{p=1}^{2n} A_{\ell p}\gamma_p = \sum_{p=1}^{2n} A_{p\ell}\gamma_p$ by skew-symmetry $A_{p\ell} = -A_{\ell p}$. Using the Leibniz rule $[X, YZ] = [X, Y]Z + Y[X, Z]$ on $K(B) = \frac{1}{4}\sum_{\ell, m = 1}^{2n} B_{\ell m}\gamma_\ell \gamma_m$, we compute

$$
\begin{aligned}
[K(A), K(B)] &= \frac{1}{4}\sum_{\ell, m = 1}^{2n} B_{\ell m} \bigl([K(A), \gamma_\ell]\gamma_m + \gamma_\ell [K(A), \gamma_m]\bigr) \\
&= \frac{1}{4}\sum_{\ell, m, p = 1}^{2n} \bigl(A_{p\ell} B_{\ell m} \gamma_p \gamma_m + B_{\ell m} A_{pm} \gamma_\ell \gamma_p\bigr).
\end{aligned}
$$

In the first sum, $\sum_{\ell=1}^{2n} A_{p\ell} B_{\ell m} = (AB)_{pm}$; relabeling $(p, m) \to (j, k)$ gives $\sum_{j,k} (AB)_{jk}\gamma_j \gamma_k$. In the second sum, skew-symmetry $A_{pm} = -A_{mp}$ gives $\sum_{m=1}^{2n} B_{\ell m} A_{pm} = -\sum_{m=1}^{2n} B_{\ell m} A_{mp} = -(BA)_{\ell p}$; relabeling $(\ell, p) \to (j, k)$ gives $-\sum_{j,k} (BA)_{jk}\gamma_j\gamma_k$. Combining both terms yields

$$
[K(A), K(B)] = \frac{1}{4}\sum_{j, k = 1}^{2n} \bigl((AB)_{jk} - (BA)_{jk}\bigr)\gamma_j \gamma_k = K([A, B]).
$$

Notice also that $[A, B]^{\mathsf{T}} = B^{\mathsf{T}} A^{\mathsf{T}} - A^{\mathsf{T}} B^{\mathsf{T}} = (-B)(-A) - (-A)(-B) = -[A, B]$, confirming $[A, B] \in \mathfrak{so}(2n)$. $\square$

:::`
  },

  'L57-qec-stabilizer-codes-automorphisms': {
    lemmaSection: String.raw`### Supporting Lemma: Stabilizer Group Cardinality, Projector, and Code-Space Dimension

The theory of stabilizer codes rests on the fact that $r$ independent commuting checks define an orthogonal projector $\Pi_S$ onto a $2^{n-r}$-dimensional code space $V_S$. Below we prove this structure directly from the group generated by $g_1, \dots, g_r$ and the tracelessness of non-identity Pauli operators.

:::lemma Stabilizer Group Size, Orthogonal Projector, and Dimension Formula

Let $S = \langle g_1, \dots, g_r \rangle \subset \mathcal{P}_n$ be an abelian group generated by $r$ independent Hermitian Pauli checks ($g_a^\dagger = g_a$, $g_a^2 = I^{\otimes n}$) with $-I^{\otimes n} \notin S$. Then:
1. Every element $M \in S$ has a unique representation $M(\alpha) = g_1^{\alpha_1} \cdots g_r^{\alpha_r}$ with $\alpha \in \{0, 1\}^r$, so $|S| = 2^r$.
2. The operator $\Pi_S = \prod_{a=1}^r \frac{I^{\otimes n} + g_a}{2} = \frac{1}{|S|} \sum_{M \in S} M$ is the orthogonal projector onto the code space $V_S$.
3. The code space has dimension $\dim V_S = \operatorname{Tr}(\Pi_S) = 2^{n-r}$.

:::proof

1. Because $g_1, \dots, g_r$ pairwise commute and satisfy $g_a^2 = I^{\otimes n}$, every word in $g_1, \dots, g_r$ reduces to $g_1^{\alpha_1}\cdots g_r^{\alpha_r}$ for some $\alpha \in \{0, 1\}^r$. Suppose $g_1^{\alpha_1}\cdots g_r^{\alpha_r} = g_1^{\beta_1}\cdots g_r^{\beta_r}$ for $\alpha, \beta \in \{0, 1\}^r$. Multiplying by the inverse (which equals the same product because $g_a^2 = I^{\otimes n}$) gives $\prod_{a=1}^r g_a^{\alpha_a \oplus \beta_a} = I^{\otimes n}$. By minimal independence of the generators $g_1, \dots, g_r$ (no generator equals a product of the others, and $-I^{\otimes n} \notin S$ excludes nontrivial binary dependencies producing $-I^{\otimes n}$), we must have $\alpha_a \oplus \beta_a = 0$ for every $a$, hence $\alpha = \beta$. Therefore $|S| = 2^r$.

2. Let $Q_a = \frac{I^{\otimes n} + g_a}{2}$. Since $g_a^\dagger = g_a$ and $g_a^2 = I^{\otimes n}$, we have $Q_a^\dagger = Q_a$ and $Q_a^2 = \frac{I^{\otimes n} + 2g_a + g_a^2}{4} = Q_a$, and because $[g_a, g_b] = 0$, the projections $Q_1, \dots, Q_r$ pairwise commute. Expanding the product gives

$$
\Pi_S = \prod_{a=1}^r \frac{I^{\otimes n} + g_a}{2} = \frac{1}{2^r}\sum_{\alpha \in \{0, 1\}^r} g_1^{\alpha_1}\cdots g_r^{\alpha_r} = \frac{1}{|S|} \sum_{M \in S} M.
$$

Because $Q_1, \dots, Q_r$ are commuting orthogonal projectors, $\Pi_S^\dagger = \Pi_S$ and $\Pi_S^2 = \Pi_S$. Moreover, $g_a Q_a = Q_a$ implies $g_a \Pi_S = \Pi_S$ for every $a$, so $\operatorname{ran}(\Pi_S) \subseteq V_S$; conversely, if $|\psi\rangle \in V_S$, then $g_a|\psi\rangle = |\psi\rangle$ for all $a$ gives $Q_a|\psi\rangle = |\psi\rangle$ and $\Pi_S|\psi\rangle = |\psi\rangle$, proving $\operatorname{ran}(\Pi_S) = V_S$.

3. Every single-qubit non-identity Pauli $X, Y, Z$ is traceless ($\operatorname{Tr}(X) = \operatorname{Tr}(Y) = \operatorname{Tr}(Z) = 0$), while $\operatorname{Tr}(I) = 2$. Because trace factors over tensor products ($\operatorname{Tr}(\bigotimes_{q=1}^n A_q) = \prod_{q=1}^n \operatorname{Tr}(A_q)$), every $M \in S \setminus \{I^{\otimes n}, -I^{\otimes n}\}$ has at least one non-identity tensor factor and therefore satisfies $\operatorname{Tr}(M) = 0$. Since $-I^{\otimes n} \notin S$, the only element of $S$ with nonzero trace is $I^{\otimes n}$ itself ($\operatorname{Tr}(I^{\otimes n}) = 2^n$). Because the trace of an orthogonal projector equals the dimension of its range,

$$
\dim V_S = \operatorname{Tr}(\Pi_S) = \frac{1}{|S|}\sum_{M \in S} \operatorname{Tr}(M) = \frac{1}{2^r} \operatorname{Tr}(I^{\otimes n}) = 2^{n-r}. \quad \square
$$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Signed vs. Unsigned Automorphisms on the 3-Qubit Repetition Code).** Consider the 3-qubit bit-flip code $S = \langle g_1, g_2 \rangle = \langle ZZI, IZZ \rangle$.
1. Conjugate both generators by $X_1 = X \otimes I \otimes I$, showing that $X_1$ preserves the unsigned supports of $g_1, g_2$ while mapping $g_1 \mapsto -g_1$, hence $X_1 \notin N(S)$ and $X_1 V_S \perp V_S$.
2. Verify that $Z_1$ and $X_1 X_2 X_3$ belong to $N(S) \setminus \langle iI, S \rangle$ and anticommute (showing $k = 1$ and $d = 1$), and prove that the cyclic qubit permutation $\pi = (1\,2\,3)$ is a signed automorphism of $S$ that fixes both $\bar{Z} = Z_1$ and $\bar{X} = X_1 X_2 X_3$ modulo $S$ (implementing logical $\bar{I}$).

:::hint

For $X_1$, use $X Z X = -Z$. For $\pi = (1\,2\,3)$, check $\pi(ZZI) = IZZ$, $\pi(IZZ) = ZIZ = (ZZI)(IZZ) \in S$, and $\pi(Z_1) = Z_2 = (ZZI) Z_1$.

:::

:::solution

**Formal Proof.**
1. Because $X Z X^\dagger = -Z$ and $X I X^\dagger = I$, conjugating the checks by $X_1$ yields
$$
X_1 (ZZI) X_1^\dagger = (-Z)ZI = -ZZI = -g_1, \qquad X_1 (IZZ) X_1^\dagger = IZZ = g_2.
$$
Thus $X_1$ leaves the unsigned check supports $\{1, 2\}$ and $\{2, 3\}$ invariant, yet maps $g_1 \mapsto -g_1 \notin S$ (since $-I^{\otimes 3} \notin S$). Hence $X_1 \notin N(S)$. For any $|\psi\rangle \in V_S$, $g_1(X_1|\psi\rangle) = -X_1 g_1|\psi\rangle = -X_1|\psi\rangle$, so $\langle \phi | X_1 | \psi \rangle = \langle \phi | g_1 X_1 | \psi \rangle = -\langle \phi | X_1 | \psi \rangle = 0$ for all $|\phi\rangle \in V_S$, proving $X_1 V_S \perp V_S$ (error sector with syndrome $(1, 0)$).

2. Since $Z_1$ is purely $Z$-type, $[Z_1, g_1] = [Z_1, g_2] = 0$, so $Z_1 \in N(S)$; similarly $X_1 X_2 X_3$ overlaps both $ZZI$ and $IZZ$ on $2$ wires, so $[X_1 X_2 X_3, g_1] = [X_1 X_2 X_3, g_2] = 0$ and $X_1 X_2 X_3 \in N(S)$. Moreover, $\{Z_1, X_1 X_2 X_3\} = 0$ because they anticommute on wire $1$ alone. Neither can lie in $\langle iI, S \rangle$ because every element of $\langle iI, S \rangle$ commutes with all of $N(S)$. Since $Z_1$ has weight $1$, we obtain $d = 1$ (and $k = 3 - 2 = 1$). Next, let $U_\pi$ permute wires by $(1\,2\,3)$ (sending wire $1 \to 2 \to 3 \to 1$). Then
$$
U_\pi (ZZI) U_\pi^\dagger = IZZ = g_2 \in S, \qquad U_\pi (IZZ) U_\pi^\dagger = ZIZ = g_1 g_2 \in S,
$$
so $U_\pi S U_\pi^\dagger = S$ ($U_\pi$ is a signed automorphism). On logical representatives,
$$
U_\pi \bar{Z} U_\pi^\dagger = Z_2 = (ZZI) Z_1 = g_1 \bar{Z} \in \bar{Z} S, \qquad U_\pi \bar{X} U_\pi^\dagger = X_1 X_2 X_3 = \bar{X},
$$
so $U_\pi$ preserves both $\bar{X}$ and $\bar{Z}$ modulo $S$ and acts as $\bar{I}$ on $V_S$. $\square$

:::

**Exercise 2 (CSS Structure and Transversal Hadamard of the $[[7, 1, 3]]$ Steane Code).** Let $C^\perp \subset C \subset \mathbb{F}_2^7$ be the $3$-dimensional self-orthogonal dual of the $[7, 4, 3]$ Hamming code ($h_a \cdot h_b \equiv 0 \pmod 2$ for all $h_a, h_b \in C^\perp$, e.g., weight-$4$ checks including $IIIXXXX$ and $IIIZZZZ$ in one column order), with basis $\{h_1, h_2, h_3\}$ of $C^\perp$ and $\mathbf{1} = (1, \dots, 1) \in C \setminus C^\perp$. Define $S = \langle X(h_1), X(h_2), X(h_3), Z(h_1), Z(h_2), Z(h_3) \rangle$, where $X(h) = \bigotimes_{q=1}^7 X_q^{h_q}$ and $Z(h) = \bigotimes_{q=1}^7 Z_q^{h_q}$.
1. Prove that all $6$ generators pairwise commute, $-I^{\otimes 7} \notin S$, and $\dim V_S = 2$ ($k = 1$).
2. Prove that transversal Hadamard $U = H^{\otimes 7}$ satisfies $U S U^\dagger = S$ and maps logical $\bar{X} = X^{\otimes 7}$ and $\bar{Z} = Z^{\otimes 7}$ to $\bar{Z}$ and $\bar{X}$, respectively.

:::hint

For commutation of $X(h_a)$ and $Z(h_b)$, count the wires where both $h_a$ and $h_b$ equal $1$; for $-I^{\otimes 7} \notin S$, write any element of $S$ as $\pm X(u) Z(v)$ with $u, v \in C^\perp$ and verify the phase sign when $u = v = 0$.

:::

:::solution

**Formal Proof.**
1. Any two $X$-type checks commute, any two $Z$-type checks commute, and $X(h_a) Z(h_b) = (-1)^{h_a \cdot h_b} Z(h_b) X(h_a)$. Because $C^\perp$ is self-orthogonal, $h_a \cdot h_b \equiv 0 \pmod 2$ for all $a, b \in \{1, 2, 3\}$, so all $6$ generators pairwise commute. Moreover, every product of generators splits as $\prod_a X(h_a)^{\alpha_a} \prod_b Z(h_b)^{\beta_b} = X(u) Z(v)$ where $u = \sum_a \alpha_a h_a \in C^\perp$ and $v = \sum_b \beta_b h_b \in C^\perp$ (with no scalar $-1$ factor because the $X$ and $Z$ generators commute). Since $\{h_1, h_2, h_3\}$ is linearly independent in $\mathbb{F}_2^7$, $X(u) Z(v) = \pm I^{\otimes 7}$ forces $u = v = 0$, which yields $+I^{\otimes 7}$ (never $-I^{\otimes 7}$), proving both $-I^{\otimes 7} \notin S$ and independence of the $6$ generators. Hence $\dim V_S = 2^{7 - 6} = 2$.

2. Because $H X H^\dagger = Z$ and $H Z H^\dagger = X$, conjugating each generator by $U = H^{\otimes 7}$ gives
$$
U X(h_a) U^\dagger = Z(h_a) \in S, \qquad U Z(h_a) U^\dagger = X(h_a) \in S \qquad (a = 1, 2, 3).
$$
Since $U$ swaps the two sets of generators bijectively, $U S U^\dagger = S$. Finally, $\mathbf{1} \in C$ means $\mathbf{1} \cdot h_a \equiv 0 \pmod 2$ for all $a$, so $\bar{X} = X(\mathbf{1})$ and $\bar{Z} = Z(\mathbf{1})$ commute with all checks; since $\mathbf{1} \notin C^\perp$, neither lies in $\langle iI, S \rangle$, and $\mathbf{1} \cdot \mathbf{1} = 7 \equiv 1 \pmod 2$ gives $\{\bar{X}, \bar{Z}\} = 0$. Conjugating by $U = H^{\otimes 7}$ gives $U \bar{X} U^\dagger = Z(\mathbf{1}) = \bar{Z}$ and $U \bar{Z} U^\dagger = X(\mathbf{1}) = \bar{X}$, implementing logical $\bar{H}$. $\square$

:::

**Exercise 3 (Nondegeneracy of the Symplectic Quotient $S^\perp / S$).** Let $W \subset \mathbb{F}_2^{2n}$ be an $r$-dimensional isotropic subspace ($r < n$) spanned by the binary symplectic labels $\{w_1, \dots, w_r\}$ of the stabilizer generators of $S$. Prove that for every $u \in W^\perp \setminus W$, there exists $v \in W^\perp$ such that $\omega(u, v) = 1$, and deduce why no $P \in N(S) \setminus \langle iI, S \rangle$ can act as a scalar multiple of the identity on $V_S$.

:::hint

Stack $w_1, \dots, w_r, u$ as columns of a $2n \times (r+1)$ matrix $M$, observe that $M^{\mathsf{T}} \Omega$ has full row rank $r + 1$, and solve $M^{\mathsf{T}} \Omega v = (0, \dots, 0, 1)^{\mathsf{T}}$.

:::

:::solution

**Formal Proof.**
Because $u \notin W$ and $\{w_1, \dots, w_r\}$ is a basis of $W$, the vectors $\{w_1, \dots, w_r, u\}$ are linearly independent in $\mathbb{F}_2^{2n}$. Arrange them as the columns of $M = [w_1 \mid \cdots \mid w_r \mid u] \in \mathbb{F}_2^{2n \times (r+1)}$. Since $\Omega = \begin{pmatrix} 0 & I_n \\ I_n & 0 \end{pmatrix}$ is invertible over $\mathbb{F}_2$ and $M^{\mathsf{T}}$ has rank $r + 1$, the linear map $v \mapsto M^{\mathsf{T}} \Omega v$ from $\mathbb{F}_2^{2n}$ to $\mathbb{F}_2^{r+1}$ has rank $r + 1$ and is therefore surjective. Consequently, there exists $v \in \mathbb{F}_2^{2n}$ satisfying

$$
M^{\mathsf{T}} \Omega v = \begin{pmatrix} \omega(w_1, v) \\ \vdots \\ \omega(w_r, v) \\ \omega(u, v) \end{pmatrix} = \begin{pmatrix} 0 \\ \vdots \\ 0 \\ 1 \end{pmatrix}.
$$

The first $r$ equations place $v$ in $W^\perp$, while the last equation gives $\omega(u, v) = 1$.

Now let $P \in N(S) \setminus \langle iI, S \rangle$. Because $N(S)$ equals the centralizer of $S$ and $P \notin \langle iI, S \rangle$, its binary label $u = \ell(P)$ satisfies $u \in W^\perp \setminus W$. Choosing $v \in W^\perp$ with $\omega(u, v) = 1$ and picking any Pauli $Q \in \mathcal{P}_n$ with $\ell(Q) = v$ gives $Q \in N(S)$ (so $Q V_S = V_S$) and $P Q = -Q P$. Since $r < n$, $\dim V_S = 2^{n-r} \ge 2$ (nonzero). If $P$ acted as a scalar $\lambda I$ on $V_S$, then for any nonzero $|\psi\rangle \in V_S$ we would have $Q|\psi\rangle \in V_S$ and thus $P(Q|\psi\rangle) = \lambda Q|\psi\rangle = Q(\lambda|\psi\rangle) = Q(P|\psi\rangle)$, contradicting $PQ|\psi\rangle = -QP|\psi\rangle$ (since $\lambda \neq 0$ as $P^2 = \pm I$). Hence $P$ cannot act as a scalar on $V_S$. $\square$

:::`
  },

  'L58-cuda-lanczos-gpu-kernels': {
    lemmaSection: String.raw`### Supporting Lemma: Aligned-Segment Bijection and Shared-Memory Tile Closure

Thread-block shared-memory tiling only eliminates off-chip DRAM passes when all threads in a cooperative thread array (CTA) gather amplitudes from within their own loaded tile. Below we prove that any XOR index permutation $j \mapsto j \oplus x$ maps aligned $2^b$-element blocks bijectively onto single aligned blocks, and characterize tile closure identically by $x < 2^b$.

:::lemma Aligned-Segment Bijection and Block-Tile Closure of XOR Gathers

Fix $n \ge 1$ and $b \in \{1, \dots, n\}$, and partition the basis index space $\{0, \dots, 2^n - 1\}$ into $2^{n-b}$ aligned contiguous segments

$$
T_Q = \bigl\{ (Q \ll b) \mathbin{|} r : 0 \le r < 2^b \bigr\}, \qquad 0 \le Q < 2^{n-b}.
$$

For any Pauli flip mask $x \in \{0, \dots, 2^n - 1\}$:
1. **Aligned-Segment Bijection:** The gather map $j \mapsto j \oplus x$ restricts to a bijection from $T_Q$ onto the single aligned segment $T_{Q'}$ with $Q' = Q \oplus (x \gg b)$. In particular, for $b = 5$ ($32$ $\mathrm{float2}$ entries $= 256$ bytes), every warp $W_Q = T_Q$ accesses a permutation of one aligned $256$-byte segment.
2. **Tile Closure and Traffic Reduction:** A Pauli term $P_m$ satisfies $j \oplus x_m \in T_Q$ for all $j \in T_Q$ if and only if $x_m < 2^b$. Consequently, evaluating any sub-sum $\mathcal{M}_{\mathrm{low}} = \{m : x_m < 2^b\}$ via a single shared-memory tile load of $v|_{T_Q}$ reduces off-chip memory traffic for those $|\mathcal{M}_{\mathrm{low}}|$ terms from $2 |\mathcal{M}_{\mathrm{low}}| \cdot 2^n \cdot 8$ bytes to $2 \cdot 2^n \cdot 8$ bytes.

:::proof

1. Decompose any index $j \in T_Q$ as $j = (Q \ll b) \mathbin{|} r$ with $0 \le r < 2^b$, and decompose $x = (x_{\mathrm{hi}} \ll b) \mathbin{|} x_{\mathrm{lo}}$ where $x_{\mathrm{hi}} = x \gg b$ and $x_{\mathrm{lo}} = x \mathbin{\&} (2^b - 1) \in \{0, \dots, 2^b - 1\}$. Because bitwise XOR operates independently on bit positions $\{0, \dots, b - 1\}$ and $\{b, \dots, n - 1\}$,

$$
j \oplus x = \bigl((Q \oplus x_{\mathrm{hi}}) \ll b\bigr) \mathbin{|} (r \oplus x_{\mathrm{lo}}).
$$

As $r$ varies over $\{0, \dots, 2^b - 1\}$, $r \oplus x_{\mathrm{lo}}$ remains in $\{0, \dots, 2^b - 1\}$, and since $(r \oplus x_{\mathrm{lo}}) \oplus x_{\mathrm{lo}} = r$, the map $r \mapsto r \oplus x_{\mathrm{lo}}$ is an involution and hence a bijection on $\{0, \dots, 2^b - 1\}$. Therefore $j \mapsto j \oplus x$ maps $T_Q$ bijectively onto $T_{Q'}$ with $Q' = Q \oplus x_{\mathrm{hi}} = Q \oplus (x \gg b)$. At $b = 5$, $2^5 = 32$ complex-single ($\mathrm{float2}$) elements occupy $32 \cdot 8 = 256$ contiguous bytes aligned to $256$-byte boundaries.

2. By (1), $j \oplus x_m \in T_Q$ for all $j \in T_Q$ holds if and only if $T_{Q \oplus (x_m \gg b)} = T_Q$, which occurs iff $x_m \gg b = 0$, i.e., $x_m < 2^b$. When every $m \in \mathcal{M}_{\mathrm{low}}$ satisfies $x_m < 2^b$, a thread block assigned to $T_Q$ performs one coalesced global read of the $2^b$ amplitudes $\{v_j : j \in T_Q\}$ into shared memory, synchronizes, accumulates $\sum_{m \in \mathcal{M}_{\mathrm{low}}} c_m (-1)^{r_m + |k_m \cap z_m|} i^{|x_m \cap z_m|} v_{k_m}$ from shared memory in registers (since every $k_m = j \oplus x_m \in T_Q$ is present in shared memory), and performs one coalesced global write of $\{w_j : j \in T_Q\}$. Summing over all $2^{n-b}$ disjoint segments $T_Q$ transfers $2 \cdot 2^n \cdot 8$ bytes globally, compared to $2 |\mathcal{M}_{\mathrm{low}}| \cdot 2^n \cdot 8$ bytes if each term were executed as a separate global pass. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Single-Wire $Y_q$ Gather Rule and Warp Routing).** Let $P = Y_q$ act on wire $q \in \{0, \dots, n-1\}$ (bit mask $2^q$), corresponding to $x = z = 2^q$ and $r = 0$ in the representation $P = (-1)^r i^{|x \cap z|} X^x Z^z$.
1. From the output-major gather formula $w_j = (-1)^{r + |k \cap z|} i^{|x \cap z|} v_k$ with $k = j \oplus x$, prove that
   $$
   w_j = \begin{cases} -i\,v_{j \oplus 2^q} & \text{if bit } q \text{ of } j \text{ is } 0, \\ +i\,v_{j \oplus 2^q} & \text{if bit } q \text{ of } j \text{ is } 1. \end{cases}
   $$
2. For $n \ge 11$, prove why flipping wire $q = 0$ ($x = 1$) permits an intra-warp XOR register shuffle without cross-warp traffic, whereas flipping wire $q = 10$ ($x = 1024$) forces warp $W_p$ to read entirely from the distinct warp $W_{p \oplus 32}$.

:::hint

Compute $|x \cap z| = 1$ and relate bit $q$ of $k = j \oplus 2^q$ to bit $q$ of $j$; for (2), decompose $j = (p \ll 5) \mathbin{|} \ell$ and apply $(j \oplus x) \gg 5 = p \oplus (x \gg 5)$.

:::

:::solution

**Formal Proof.**
1. Because $x = z = 2^q$ has Hamming weight $1$, $|x \cap z| = |\{q\}| = 1$, so $i^{|x \cap z|} = i$. Moreover, $r = 0$ and $|k \cap z|$ equals bit $q$ of $k = j \oplus 2^q$, which is $1 - j_q$ where $j_q \in \{0, 1\}$ denotes bit $q$ of $j$. Substituting into the output-major gather rule gives
$$
w_j = (-1)^{1 - j_q} i\,v_{j \oplus 2^q}.
$$
When $j_q = 0$, $(-1)^1 i = -i$, giving $w_j = -i\,v_{j \oplus 2^q}$; when $j_q = 1$, $(-1)^0 i = +i$, giving $w_j = +i\,v_{j \oplus 2^q}$. This matches the matrix action $Y|0\rangle = i|1\rangle$ and $Y|1\rangle = -i|0\rangle$ under $\langle j | Y_q | v \rangle$.

2. Decompose each thread index $j = (p \ll 5) \mathbin{|} \ell$ with warp index $p = j \gg 5$ and lane $\ell = j \mathbin{\&} 31$. By bitwise separation, $(j \oplus x) \gg 5 = p \oplus (x \gg 5)$.
   - For $q = 0$, $x = 2^0 = 1 < 32$, so $x \gg 5 = 0$ and $(j \oplus 1) \gg 5 = p$; every thread in warp $W_p$ needs the amplitude of lane $\ell \oplus 1$ inside the same warp $W_p$, enabling register-to-register warp shuffle exchange.
   - For $q = 10$, $x = 2^{10} = 1024 \ge 32$, so $x \gg 5 = 32 \neq 0$ and $(j \oplus 1024) \gg 5 = p \oplus 32 \neq p$. Every thread in $W_p$ gathers from the distinct aligned warp $W_{p \oplus 32}$, so intra-warp register exchange is impossible and global or shared-memory reads must supply the cross-warp segment. $\square$

:::

**Exercise 2 (Effective Bandwidth and Lanczos Memory Traffic Floor).**
1. Suppose a single-pass output-major kernel performs one full state-vector read and one full state-vector write totaling $4.3\text{ GB}$ ($4.3 \times 10^9$ bytes) in $5\text{ ms}$ ($5 \times 10^{-3}\text{ s}$). Prove the achieved effective sustained memory bandwidth in $\text{GB/s}$ and $\text{TB/s}$.
2. Consider a complex-single ($\mathrm{float2}$, $8$-byte) state vector on $n = 28$ qubits, and suppose one Lanczos iteration executes $P = 1$ full pass for $w = Hv$ together with $r = 5$ auxiliary vector reads/writes (one inner product reading $v, w$ and one three-term recurrence update reading $2$ vectors and writing $1$). Prove the exact minimum off-chip DRAM/HBM traffic in bytes and in $\text{GiB}$ ($1\text{ GiB} = 2^{30}\text{ bytes}$).

:::hint

Bandwidth equals total bytes transferred divided by execution duration. For $n = 28$ qubits, compute $S = 2^{28} \cdot 8 = 2^{31}$ bytes and multiply by $(2P + r)$.

:::

:::solution

**Formal Proof.**
1. Moving $D = 4.3 \times 10^9$ bytes in duration $t = 5 \times 10^{-3}\text{ s}$ achieves sustained effective bandwidth
$$
B_{\mathrm{eff}} = \frac{D}{t} = \frac{4.3 \times 10^9\text{ bytes}}{5 \times 10^{-3}\text{ s}} = 8.6 \times 10^{11}\text{ bytes/s} = 860\text{ GB/s} = 0.86\text{ TB/s}.
$$
By the roofline lower bound $t_{\mathrm{kernel}} \ge D / B_{\mathrm{peak}}$, the device peak bandwidth must satisfy $B_{\mathrm{peak}} \ge 860\text{ GB/s}$.

2. For $n = 28$ qubits in $\mathrm{float2}$ ($8$ bytes per entry), one state vector occupies
$$
S = 2^{28} \cdot 8 = 2^{28} \cdot 2^3 = 2^{31}\text{ bytes} = 2 \cdot 2^{30}\text{ bytes} = 2\text{ GiB}.
$$
Under $P = 1$ matrix-vector pass ($2P = 2$ vector transfers) plus $r = 5$ auxiliary vector reads/writes, the minimum off-chip memory traffic per Lanczos step is
$$
D_{\min} = (2P + r) S = (2 \cdot 1 + 5) \cdot 2^{31}\text{ bytes} = 7 \cdot 2^{31}\text{ bytes} = 14\text{ GiB} \approx 15.03\text{ GB}.
$$
Any hardware implementation without cross-step caching of the full $2\text{ GiB}$ vectors must transfer at least $14\text{ GiB}$ across off-chip memory per Lanczos iteration. $\square$

:::

**Exercise 3 (Bitwise Proof of Hermitian Symmetry in Output-Major Coefficients).** Let $P_m = (-1)^{r_m} i^{|x_m \cap z_m|} X^{x_m} Z^{z_m}$ with $c_m \in \mathbb{R}$, and define the output-major gather coefficient

$$
\alpha_m(j, k) = \delta_{k,\, j \oplus x_m}\, (-1)^{r_m + |k \cap z_m|}\, i^{|x_m \cap z_m|}.
$$

Using the bitwise parity identity $|(j \oplus x_m) \cap z_m| \equiv |j \cap z_m| + |x_m \cap z_m| \pmod 2$, prove directly at the index level that $\alpha_m(k, j) = \overline{\alpha_m(j, k)}$ for all $j, k \in \{0, \dots, 2^n - 1\}$, and deduce that $(Hv)_j$ defines a Hermitian matrix $H = H^\dagger$.

:::hint

Show first that $k = j \oplus x_m \iff j = k \oplus x_m$, then compute $(-1)^{|(j \oplus x_m)\cap z_m|} i^{|x_m \cap z_m|} = (-1)^{|j \cap z_m|} (-i)^{|x_m \cap z_m|}$.

:::

:::solution

**Formal Proof.**
First verify the bitwise parity identity: on each bit position $s \in \{0, \dots, n-1\}$ where bit $s$ of $z_m$ equals $1$, bit $s$ of $j \oplus x_m$ equals $(j_s + x_{m,s}) \bmod 2 \equiv j_s + x_{m,s} \pmod 2$. Summing over all $s$ with $z_{m,s} = 1$ gives
$$
|(j \oplus x_m) \cap z_m| \equiv |j \cap z_m| + |x_m \cap z_m| \pmod 2.
$$
Because $k = j \oplus x_m \iff j = k \oplus x_m$, the Kronecker delta factor satisfies $\delta_{k,\, j \oplus x_m} = \delta_{j,\, k \oplus x_m}$. When $k \neq j \oplus x_m$, both $\alpha_m(j, k)$ and $\alpha_m(k, j)$ vanish. When $k = j \oplus x_m$, substituting $|k \cap z_m| \equiv |j \cap z_m| + |x_m \cap z_m| \pmod 2$ gives
$$
\begin{aligned}
\alpha_m(j, k) &= (-1)^{r_m + |j \cap z_m| + |x_m \cap z_m|} i^{|x_m \cap z_m|} \\
&= (-1)^{r_m + |j \cap z_m|} (-i)^{|x_m \cap z_m|} \\
&= \overline{(-1)^{r_m + |j \cap z_m|} i^{|x_m \cap z_m|}} = \overline{\alpha_m(k, j)},
\end{aligned}
$$
since $(-1)^t i^t = (-i)^t = \overline{i^t}$ for every integer $t \ge 0$ and $(-1)^{r_m + |j \cap z_m|} \in \mathbb{R}$. Multiplying by $c_m \in \mathbb{R}$ and summing over $m = 1, \dots, M$ gives $H_{jk} = \sum_{m=1}^M c_m \alpha_m(j, k) = \sum_{m=1}^M c_m \overline{\alpha_m(k, j)} = \overline{H_{kj}}$, proving $H = H^\dagger$. $\square$

:::`
  },

  'L59-batched-cuda-covariance-offload': {
    lemmaSection: String.raw`### Supporting Lemma: Variance Invariance and ESS Scaling Under State Repetition

When a Metropolis–Hastings run stalls in repeated states or when states are synthetically duplicated to enlarge the sample count $B$, arithmetic work grows linearly without injecting fresh statistical information. Below we prove both finite-sample variance invariance for exact $r$-duplication and the exact factor-$r$ scaling of the asymptotic variance denominator in Effective Sample Size.

:::lemma Sample-Variance Invariance and Asymptotic ESS Invariance Under $r$-Fold Repetition

Let $\{X_t\}_{t \in \mathbb{Z}}$ be a stationary real-valued process with $\mathbb{E}[X_t] = \mu$, variance $\sigma^2 = \operatorname{Var}(X_0) > 0$, lag-$k$ autocorrelations $\rho_k = \operatorname{Cov}(X_0, X_k)/\sigma^2$ satisfying $\sum_{k=1}^\infty |\rho_k| < \infty$, and sample mean $\bar{X}_{B_0} = \frac{1}{B_0}\sum_{t=0}^{B_0 - 1} X_t$.
1. **Deterministic $r$-Duplication:** If each draw $X_t$ is repeated $r \ge 1$ times to form $\tilde{X}_{r t + s} = X_t$ ($0 \le s < r$) over length $B = r B_0$, then $\bar{\tilde{X}}_B = \bar{X}_{B_0}$ identically and $\operatorname{Var}(\bar{\tilde{X}}_B) = \operatorname{Var}(\bar{X}_{B_0})$ for every $B_0 \ge 1$.
2. **Stationary Asymptotic Scaling:** For the stationary phase-randomized $r$-duplicated process $\tilde{X}_m = X_{\lfloor (m + U)/r \rfloor}$ (where $U \sim \operatorname{Unif}(\{0, \dots, r-1\})$ is independent of $\{X_t\}$), the asymptotic variance scales by $r$:

$$
\lim_{B \to \infty} B \operatorname{Var}\!\left(\bar{\tilde{X}}_B\right) = r \lim_{B_0 \to \infty} B_0 \operatorname{Var}(\bar{X}_{B_0}) = r \sigma^2 \left(1 + 2\sum_{k=1}^\infty \rho_k\right),
$$

leaving the Effective Sample Size invariant ($\mathrm{ESS}(\tilde{X}) = \mathrm{ESS}(X)$).

:::proof

1. Partitioning $\{0, 1, \dots, r B_0 - 1\}$ into blocks $m = r t + s$ ($0 \le t < B_0$, $0 \le s < r$) gives

$$
\bar{\tilde{X}}_B = \frac{1}{r B_0} \sum_{t=0}^{B_0 - 1} \sum_{s=0}^{r-1} \tilde{X}_{r t + s} = \frac{1}{r B_0} \sum_{t=0}^{B_0 - 1} r X_t = \frac{1}{B_0} \sum_{t=0}^{B_0 - 1} X_t = \bar{X}_{B_0}.
$$

Hence $\operatorname{Var}(\bar{\tilde{X}}_B) = \operatorname{Var}(\bar{X}_{B_0})$ for every $B_0 \ge 1$.

2. Write any sample length $B \ge r$ as $B = r B_0 + q$ with $B_0 = \lfloor B / r \rfloor \ge 1$ and $0 \le q < r$. For each realization $U \in \{0, \dots, r-1\}$, inspecting the index blocks of $\lfloor (m + U)/r \rfloor$ for $0 \le m < r B_0$ shows $(r - U)$ copies of $X_0$, $r$ copies of each $X_t$ ($1 \le t \le B_0 - 1$), and $U$ copies of $X_{B_0}$, plus $q$ boundary terms from $r B_0 \le m < B$. Therefore

$$
\sum_{m=0}^{B-1} (\tilde{X}_m - \mu) = r \sum_{t=0}^{B_0 - 1} (X_t - \mu) + R_B,
$$

where the boundary remainder $R_B = U(X_{B_0} - X_0) + \sum_{m=r B_0}^{B-1} (\tilde{X}_m - \mu)$ is a sum of at most $2r$ terms of the form $\pm(X_t - \mu)$. By the $L^2$ triangle inequality (Minkowski's inequality) for centered random variables, $\sqrt{\operatorname{Var}(R_B)} \le 2r\sigma$. Applying the $L^2$ triangle inequality to $\sum_{m=0}^{B-1} (\tilde{X}_m - \mu)$ and dividing by $\sqrt{B}$ gives

$$
\left\lvert \sqrt{B \operatorname{Var}\!\left(\bar{\tilde{X}}_B\right)} - \sqrt{\frac{r^2 B_0}{B} \cdot B_0 \operatorname{Var}(\bar{X}_{B_0})} \right\rvert \le \frac{\sqrt{\operatorname{Var}(R_B)}}{\sqrt{B}} \le \frac{2r\sigma}{\sqrt{B}} \xrightarrow[B \to \infty]{} 0.
$$

Because $\frac{r^2 B_0}{B} \to r$ and $B_0 \operatorname{Var}(\bar{X}_{B_0}) \to \sigma^2(1 + 2\sum_{k=1}^\infty \rho_k)$ as $B \to \infty$, squaring the limit yields $\lim_{B \to \infty} B \operatorname{Var}(\bar{\tilde{X}}_B) = r \sigma^2(1 + 2\sum_{k=1}^\infty \rho_k)$. Thus the integrated autocorrelation factor multiplies by $r$ while $B = r B_0$, leaving $\mathrm{ESS} = \frac{B}{r(1 + 2\sum_{k \ge 1}\rho_k)} = \frac{B_0}{1 + 2\sum_{k \ge 1}\rho_k}$ unchanged. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Exact Predictive Decomposition on a Bell-State Posterior).** Let $d = 2$ with commuting observables $Y_1 = Z_1$ and $Y_2 = Z_2$ ($Z_1^2 = Z_2^2 = I$).
1. For a posterior $\pi(\theta \mid D)$ concentrated on the single state $|\Phi^+\rangle = \frac{1}{\sqrt{2}}(|00\rangle + |11\rangle)$, compute $\mu(\theta)$, $m(\theta)$, $C(\theta)$, $\Sigma_{\mathrm{ep}}$, and $\operatorname{Cov}(Y^*)$, and prove that $\operatorname{Var}(Z_1 + Z_2 \mid \Phi^+) = 4$ despite $\mu = (0, 0)^{\mathsf{T}}$ and $\Sigma_{\mathrm{ep}} = 0$.
2. Now let the posterior assign equal probability $1/2$ to $|\Phi^+\rangle$ and $|00\rangle$. Compute $\widehat{\overline{C}}$, $\widehat{\Sigma}^{\mathrm{ep}}$, and $\widehat{\Sigma}^{\mathrm{pred}}$ explicitly, verifying entrywise that $\widehat{\Sigma}^{\mathrm{pred}} = \widehat{\overline{C}} + \widehat{\Sigma}^{\mathrm{ep}}$.

:::hint

On $|\Phi^+\rangle$, $\langle Z_1 \rangle = \langle Z_2 \rangle = 0$ and $\langle Z_1 Z_2 \rangle = 1$; on $|00\rangle$, $\langle Z_1 \rangle = \langle Z_2 \rangle = \langle Z_1 Z_2 \rangle = 1$.

:::

:::solution

**Formal Proof.**
1. On $|\Phi^+\rangle = \frac{1}{\sqrt{2}}(|00\rangle + |11\rangle)$, $\langle Z_1 \rangle = \langle Z_2 \rangle = 0$, $\langle Z_1^2 \rangle = \langle Z_2^2 \rangle = 1$, and $Z_1 Z_2 |\Phi^+\rangle = |\Phi^+\rangle$ gives $\langle Z_1 Z_2 \rangle = 1$. Thus
$$
\mu = \begin{pmatrix} 0 \\ 0 \end{pmatrix}, \qquad m = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}, \qquad C = m - \mu \mu^{\mathsf{T}} = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}.
$$
Because $\pi$ is a point mass on $|\Phi^+\rangle$, $\mu(\theta)$ has zero variance, so $\Sigma_{\mathrm{ep}} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$, $\overline{C} = C$, and $\operatorname{Cov}(Y^*) = \overline{C} + \Sigma_{\mathrm{ep}} = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$. With $w = (1, 1)^{\mathsf{T}}$, $\operatorname{Var}(Z_1 + Z_2 \mid \Phi^+) = w^{\mathsf{T}} C w = 1 + 1 + 2(1) = 4$.

2. On $|00\rangle$, $\mu^{(2)} = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$, $m^{(2)} = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$, and $C^{(2)} = m^{(2)} - \mu^{(2)}(\mu^{(2)})^{\mathsf{T}} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$. Averaging over $|\Phi^+\rangle$ and $|00\rangle$ with weight $1/2$ each gives:
$$
\widehat{\overline{C}} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} + \frac{1}{2}\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 1/2 & 1/2 \\ 1/2 & 1/2 \end{pmatrix},
$$
and $\bar{\mu} = \frac{1}{2}\begin{pmatrix} 0 \\ 0 \end{pmatrix} + \frac{1}{2}\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 1/2 \\ 1/2 \end{pmatrix}$. The epistemic covariance is
$$
\widehat{\Sigma}^{\mathrm{ep}} = \frac{1}{2}\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} + \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} - \begin{pmatrix} 1/4 & 1/4 \\ 1/4 & 1/4 \end{pmatrix} = \begin{pmatrix} 1/4 & 1/4 \\ 1/4 & 1/4 \end{pmatrix}.
$$
Meanwhile $\bar{m} = \frac{1}{2} m^{(1)} + \frac{1}{2} m^{(2)} = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$, so
$$
\widehat{\Sigma}^{\mathrm{pred}} = \bar{m} - \bar{\mu}\bar{\mu}^{\mathsf{T}} = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} - \begin{pmatrix} 1/4 & 1/4 \\ 1/4 & 1/4 \end{pmatrix} = \begin{pmatrix} 3/4 & 3/4 \\ 3/4 & 3/4 \end{pmatrix} = \widehat{\overline{C}} + \widehat{\Sigma}^{\mathrm{ep}},
$$
verifying the decomposition entry by entry. $\square$

:::

**Exercise 2 (Upper-Triangle Packing Bijection and Centered Sum Conditioning).**
1. For zero-based indices $0 \le i \le j \le d - 1$, prove that the row-major packing index
   $$
   p(i, j) = i d - \frac{i(i - 1)}{2} + (j - i)
   $$
   is a bijection from $\mathcal{U}_d = \{(i, j) \in \mathbb{Z}^2 : 0 \le i \le j \le d - 1\}$ onto $\{0, 1, \dots, P - 1\}$, where $P = \frac{d(d+1)}{2}$.
2. Prove the identity $\widehat{\Sigma}^{\mathrm{ep}}_{ij} = \frac{1}{B}\sum_{b=1}^B (\mu_i(\theta_b) - \bar{\mu}_i)(\mu_j(\theta_b) - \bar{\mu}_j) = \frac{1}{B}\sum_{b=1}^B \mu_i(\theta_b)\mu_j(\theta_b) - \bar{\mu}_i \bar{\mu}_j$, and explain why the centered two-pass formulation preserves nonnegativity $\widehat{\Sigma}^{\mathrm{ep}}_{ii} \ge 0$ in floating-point arithmetic whereas uncentered subtraction risks catastrophic cancellation.

:::hint

For (1), compute the cumulative count of entries in rows $0, \dots, i-1$ ($d + (d-1) + \dots + (d - i + 1)$) and verify strict interval disjointness across rows $i$.

:::

:::solution

**Formal Proof.**
1. Row $r \in \{0, \dots, d-1\}$ of $\mathcal{U}_d$ contains $d - r$ columns ($j = r, \dots, d-1$). The starting offset $s(i)$ of row $i$ equals the total number of entries in rows $0, \dots, i-1$:
$$
s(i) = \sum_{r=0}^{i-1} (d - r) = i d - \frac{i(i - 1)}{2}.
$$
Inside row $i$, $j - i$ varies strictly over $\{0, 1, \dots, d - i - 1\}$, so $p(i, j) = s(i) + (j - i)$ maps row $i$ bijectively onto the integer interval $[s(i),\, s(i) + d - i - 1] = [s(i),\, s(i+1) - 1]$. Because $s(0) = 0$ and $s(d) = d^2 - \frac{d(d-1)}{2} = \frac{d(d+1)}{2} = P$, the intervals $\{[s(i), s(i+1) - 1]\}_{i=0}^{d-1}$ partition $\{0, 1, \dots, P - 1\}$ disjointly, proving $p$ is a bijection.

2. Expanding the centered sum and substituting $\sum_{b=1}^B \mu_i(\theta_b) = B\bar{\mu}_i$ gives
$$
\begin{aligned}
\frac{1}{B}\sum_{b=1}^B \bigl(\mu_i(\theta_b) - \bar{\mu}_i\bigr)\bigl(\mu_j(\theta_b) - \bar{\mu}_j\bigr) &= \frac{1}{B}\sum_{b=1}^B \mu_i(\theta_b)\mu_j(\theta_b) - \bar{\mu}_i \bar{\mu}_j - \bar{\mu}_j \bar{\mu}_i + \bar{\mu}_i \bar{\mu}_j \\
&= \frac{1}{B}\sum_{b=1}^B \mu_i(\theta_b)\mu_j(\theta_b) - \bar{\mu}_i \bar{\mu}_j.
\end{aligned}
$$
When the posterior is tightly concentrated around $\bar{\mu}_i \neq 0$ with variance $\sigma^2 \ll \bar{\mu}_i^2$, the uncentered average $\frac{1}{B}\sum_{b=1}^B \mu_i(\theta_b)^2 = \bar{\mu}_i^2 + \sigma^2$ and $\bar{\mu}_i^2$ agree in leading digits, so rounding error in floating-point subtraction can erase precision and even produce negative values on the diagonal $i = j$. By contrast, the centered two-pass sum squares differences $(\mu_i(\theta_b) - \bar{\mu}_i)^2 \ge 0$ directly, avoiding large-mean subtraction and guaranteeing $\widehat{\Sigma}^{\mathrm{ep}}_{ii} \ge 0$. $\square$

:::

**Exercise 3 (Sticky-Rejection Autocorrelation vs. Multi-Chain Variance Scaling).** Consider a two-state symmetric Markov chain on $\Theta = \{-1, +1\}$ that proposes the opposite state $-x$ and accepts with probability $a \in (0, 1)$ (staying at $x$ with probability $1 - a$), with summary $f(\theta) = \theta$ and stationary distribution $\pi(\pm 1) = \frac{1}{2}$.
1. Prove by induction that for a stationary run, the lag-$k$ autocorrelation equals $\rho_k = (1 - 2a)^k$ for all $k \ge 0$, and show that $\mathrm{ESS} = B \frac{a}{1 - a}$ (so low acceptance $a \to 0$ produces long rejected runs and shrinks $\mathrm{ESS}$ linearly in $a$).
2. Prove why pooling $M$ independent chains each of length $B_{\mathrm{chain}} = B / M$ using disjoint counter-based PRNG substreams reduces Monte Carlo variance by $1/M$ relative to a single chain of length $B_{\mathrm{chain}}$ without inflating autocorrelation.

:::hint

Compute $\mathbb{E}[\theta_{t+1} \mid \theta_t] = (1 - a)\theta_t + a(-\theta_t) = (1 - 2a)\theta_t$ and use the tower property for part (1).

:::

:::solution

**Formal Proof.**
1. On $\{-1, +1\}$ under $\pi(\pm 1) = 1/2$, $\mathbb{E}[f(\theta_t)] = 0$ and $\sigma_f^2 = \operatorname{Var}_\pi(f(\theta)) = 1$, so $\rho_k = \mathbb{E}[\theta_1 \theta_{1+k}]$. For $k = 0$, $\rho_0 = \mathbb{E}[\theta_1^2] = 1 = (1 - 2a)^0$. Assume $\rho_k = (1 - 2a)^k$. Conditioning on $\theta_{1+k}$ gives
$$
\mathbb{E}[\theta_{1+k+1} \mid \theta_{1+k}] = (1 - a)\theta_{1+k} + a(-\theta_{1+k}) = (1 - 2a)\theta_{1+k}.
$$
By the tower property and Markov property,
$$
\rho_{k+1} = \mathbb{E}[\theta_1 \theta_{2+k}] = \mathbb{E}\!\left[\theta_1 \mathbb{E}[\theta_{2+k} \mid \theta_1, \dots, \theta_{1+k}]\right] = (1 - 2a)\mathbb{E}[\theta_1 \theta_{1+k}] = (1 - 2a)^{k+1}.
$$
Since $0 < a < 1$ implies $|1 - 2a| < 1$, the geometric series converges:
$$
1 + 2\sum_{k=1}^\infty \rho_k = 1 + \frac{2(1 - 2a)}{1 - (1 - 2a)} = 1 + \frac{1 - 2a}{a} = \frac{1 - a}{a},
$$
yielding $\mathrm{ESS} = \frac{B}{(1-a)/a} = B \frac{a}{1 - a}$. As $a \to 0$, expected sojourn time $1/a$ diverges and $\mathrm{ESS}/B \sim a$ collapses.

2. Disjoint counter-based PRNG substreams seed $M$ independent trajectories $\{\theta_b^{(c)}\}_{b=1}^{B_{\mathrm{chain}}}$ ($c = 1, \dots, M$) with identical marginal law and common single-chain variance $v_1 = \operatorname{Var}(\hat{f}^{(1)})$ (where $\hat{f}^{(c)} = B_{\mathrm{chain}}^{-1}\sum_{b=1}^{B_{\mathrm{chain}}} f(\theta_b^{(c)})$). Because the pooled estimator is $\hat{f}_{\mathrm{pool}} = \frac{1}{M}\sum_{c=1}^M \hat{f}^{(c)}$ and $\operatorname{Cov}(\hat{f}^{(c)}, \hat{f}^{(c')}) = 0$ for $c \neq c'$,
$$
\operatorname{Var}(\hat{f}_{\mathrm{pool}}) = \frac{1}{M^2}\sum_{c=1}^M \operatorname{Var}(\hat{f}^{(c)}) = \frac{v_1}{M} \approx \frac{\sigma_f^2}{M \cdot \mathrm{ESS}_{\mathrm{chain}}},
$$
strictly dividing variance by $M$ using genuinely independent samples rather than repeated states. $\square$

:::`
  },

  'L60-qudit-algebra-mixed-dimension-registers': {
    lemmaSection: String.raw`### Supporting Lemma: Trace Orthogonality and Operator-Basis Completeness of Heisenberg–Weyl Operators

The proof that the projective Clifford quotient embeds faithfully modulo the Heisenberg–Weyl group relies on showing that any unitary commuting with every shift and clock generator must be a scalar multiple of the identity. Below we prove a stronger, dimension-agnostic result for any mixed-dimension register: the Heisenberg–Weyl operators form an orthogonal basis of the entire operator algebra under the Hilbert–Schmidt inner product.

:::lemma Hilbert–Schmidt Orthogonality and Centralizer Triviality of Heisenberg–Weyl Operators

Let $\mathcal{H} = \bigotimes_{s=1}^n \mathbb{C}^{d_s}$ be a mixed-dimension register with local dimensions $d_s \ge 2$ and total Hilbert-space dimension $D = \prod_{s=1}^n d_s$, and let $W(x, z) = \bigotimes_{s=1}^n X_{d_s}^{x_s} Z_{d_s}^{z_s}$ ($x_s, z_s \in \mathbb{Z}_{d_s}$). Then:
1. The $D^2$ operators $\{W(x, z) : x_s, z_s \in \mathbb{Z}_{d_s}\}$ satisfy the Hilbert–Schmidt orthogonality relation
   $$
   \operatorname{Tr}\!\left(W(a, b)^\dagger W(x, z)\right) = D \prod_{s=1}^n \delta_{x_s, a_s} \delta_{z_s, b_s},
   $$
   and hence form an orthogonal basis of $\mathcal{L}(\mathcal{H})$.
2. Any operator $V \in \mathcal{L}(\mathcal{H})$ commuting with every single-site shift $X_{d_s, s}$ and clock $Z_{d_s, s}$ ($s = 1, \dots, n$) is a scalar multiple of the identity ($V = c I$).

:::proof

1. First evaluate a single site of dimension $d \ge 2$ with $\omega = e^{2\pi i/d}$ and computational basis $\{|0\rangle, \dots, |d-1\rangle\}$. Because $X$ and $Z$ are unitary ($X^\dagger = X^{-1}$ and $Z^\dagger = Z^{-1}$), $(X^a Z^b)^\dagger = Z^{-b} X^{-a}$. By cyclicity of the trace,

$$
\operatorname{Tr}\!\left((X^a Z^b)^\dagger X^x Z^z\right) = \operatorname{Tr}\!\left(Z^{-b} X^{x - a} Z^z\right) = \operatorname{Tr}\!\left(X^{x - a} Z^{z - b}\right).
$$

Evaluating matrix elements in the computational basis gives $\langle j | X^{x - a} Z^{z - b} | j \rangle = \omega^{(z - b)j} \langle j | j + x - a \bmod d \rangle$. If $x \not\equiv a \pmod d$, every diagonal entry vanishes, giving trace $0$. If $x \equiv a \pmod d$, then $X^{x-a} = I$ and the trace equals $\sum_{j=0}^{d-1} \omega^{(z-b)j}$: when $z \equiv b \pmod d$ every summand is $1$ (giving $d$), whereas when $z \not\equiv b \pmod d$ the ratio $\zeta = \omega^{z-b} \neq 1$ satisfies $\zeta^d = 1$, so $\sum_{j=0}^{d-1} \zeta^j = \frac{1 - \zeta^d}{1 - \zeta} = 0$. Hence $\operatorname{Tr}((X^a Z^b)^\dagger X^x Z^z) = d\,\delta_{x, a \bmod d}\delta_{z, b \bmod d}$.

On the tensor product $\mathcal{H} = \bigotimes_{s=1}^n \mathbb{C}^{d_s}$, the trace factors across sites:

$$
\operatorname{Tr}\!\left(W(a, b)^\dagger W(x, z)\right) = \prod_{s=1}^n \operatorname{Tr}\!\left((X_{d_s}^{a_s} Z_{d_s}^{b_s})^\dagger X_{d_s}^{x_s} Z_{d_s}^{z_s}\right) = \left(\prod_{s=1}^n d_s\right) \prod_{s=1}^n \delta_{x_s, a_s} \delta_{z_s, b_s} = D \prod_{s=1}^n \delta_{x_s, a_s} \delta_{z_s, b_s}.
$$

Because these $D^2$ operators are pairwise orthogonal and nonzero with respect to the inner product $\langle A, B \rangle_{\mathrm{HS}} = \operatorname{Tr}(A^\dagger B)$ on the $D^2$-dimensional space $\mathcal{L}(\mathcal{H})$, they are linearly independent and span $\mathcal{L}(\mathcal{H})$.

2. Suppose $V \in \mathcal{L}(\mathcal{H})$ commutes with every $X_{d_s, s}$ and $Z_{d_s, s}$. Then $V$ commutes with every product $W(a, b)$. Expanding $V = \sum_{x, z} c_{x,z} W(x, z)$ in the orthogonal basis $\{W(x, z)\}$ and conjugating by $W(a, b)$ using the Heisenberg–Weyl commutation phase law gives

$$
\sum_{x, z} c_{x,z} W(x, z) = V = W(a, b) V W(a, b)^\dagger = \sum_{x, z} c_{x,z} \left(\prod_{s=1}^n \omega_{d_s}^{b_s x_s - a_s z_s}\right) W(x, z).
$$

By uniqueness of basis expansion, $c_{x,z}\bigl(1 - \prod_{s=1}^n \omega_{d_s}^{b_s x_s - a_s z_s}\bigr) = 0$ for all $(a, b)$. For any $(x, z) \neq (0, 0)$, some site $s$ has $x_s \not\equiv 0 \pmod{d_s}$ or $z_s \not\equiv 0 \pmod{d_s}$. Choosing $a = 0$ and $b = e_s$ (respectively $b = 0$ and $a = e_s$) makes the scalar phase $\omega_{d_s}^{x_s} \neq 1$ (respectively $\omega_{d_s}^{-z_s} \neq 1$), forcing $c_{x,z} = 0$. Hence only $c_{0,0}$ can survive, proving $V = c_{0,0} W(0, 0) = c_{0,0} I$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Commutation Phases in $d = 4$ and Qubit–Qutrit Registers).**
1. In dimension $d = 4$ ($\omega_4 = i$), use $Z^b X^a = \omega_4^{ab} X^a Z^b$ to compute the exact scalar phases relating $Z X^2$ to $X^2 Z$ and $Z^2 X^2$ to $X^2 Z^2$, and prove that the subgroup $\langle X^2, Z^2 \rangle \subset \mathcal{H}_{1,4}$ is abelian and isomorphic to $\mathbb{Z}_2 \times \mathbb{Z}_2$.
2. On a mixed qubit–qutrit register $\mathbb{C}^2 \otimes \mathbb{C}^3$, define $P = X_2 \otimes X_3$ and $Q = Z_2 \otimes Z_3$. Prove the exact commutation relation $Q P = \eta P Q$ and determine, with proof, the smallest positive integer $m \ge 1$ such that $Q P^m = P^m Q$.

:::hint

For (1), compute $i^2$ and $i^4$ and check the orders of $X^2$ and $Z^2$. For (2), evaluate the product of site phases $(-1)^m e^{2\pi i m / 3} = 1$.

:::

:::solution

**Formal Proof.**
1. In dimension $d = 4$ with $\omega_4 = e^{2\pi i / 4} = i$, the power commutation law $Z^b X^a = \omega_4^{ab} X^a Z^b$ yields
$$
Z X^2 = i^{1 \cdot 2} X^2 Z = -X^2 Z, \qquad Z^2 X^2 = i^{2 \cdot 2} X^2 Z^2 = i^4 X^2 Z^2 = X^2 Z^2.
$$
Thus $X^2$ and $Z^2$ commute, and $(X^2)^2 = X^4 = I_4$, $(Z^2)^2 = Z^4 = I_4$. Because $X^2 \neq I_4$, $Z^2 \neq I_4$, and $X^2 Z^2$ maps $|0\rangle \mapsto |2\rangle \neq |0\rangle$ (so $X^2 Z^2 \neq I_4$, meaning $X^2 \neq Z^2$), the four elements $\{I_4, X^2, Z^2, X^2 Z^2\}$ are distinct and satisfy the group law of $\mathbb{Z}_2 \times \mathbb{Z}_2$.

2. Using $Z_2 X_2 = \omega_2 X_2 Z_2 = -X_2 Z_2$ on $\mathbb{C}^2$ ($\omega_2 = -1$) and $Z_3 X_3 = \omega_3 X_3 Z_3 = e^{2\pi i/3} X_3 Z_3$ on $\mathbb{C}^3$, tensor-product multiplication gives
$$
Q P = (Z_2 X_2) \otimes (Z_3 X_3) = (-X_2 Z_2) \otimes (\omega_3 X_3 Z_3) = -e^{2\pi i/3} P Q,
$$
so $\eta = -e^{2\pi i/3} = e^{5\pi i/3}$. Applying $Q P = \eta P Q$ inductively $m$ times yields $Q P^m = \eta^m P^m Q$ where $\eta^m = (-1)^m e^{2\pi i m / 3} = e^{i \pi m (1 + 2/3)} = e^{5\pi i m / 3}$. Since $P^m Q$ is invertible, $Q P^m = P^m Q$ holds if and only if $\eta^m = 1$, which requires both $(-1)^m = 1$ ($2 \mid m$) and $e^{2\pi i m / 3} = 1$ ($3 \mid m$). Because $\gcd(2, 3) = 1$, the smallest positive integer divisible by both $2$ and $3$ is $m = \operatorname{lcm}(2, 3) = 6$. $\square$

:::

**Exercise 2 (Qudit Quantum Fourier Transform as a Symplectic Clifford Gate).** In dimension $d \ge 2$ with $\omega = e^{2\pi i / d}$, define the single-qudit Fourier operator $F = \frac{1}{\sqrt{d}} \sum_{j,k=0}^{d-1} \omega^{jk} |j\rangle\langle k|$.
1. Prove that $F$ is unitary ($F^\dagger F = I_d$) and acts on $X$ and $Z$ by $F X F^\dagger = Z$ and $F Z F^\dagger = X^{-1}$.
2. When $d = p$ is prime, determine the matrix $M_F \in \operatorname{GL}(2, \mathbb{F}_p)$ representing $F$ on labels $(x, z)^{\mathsf{T}} \in \mathbb{F}_p^2$, prove directly that $M_F \in \operatorname{Sp}(2, \mathbb{F}_p)$, and prove that $M_F^4 = I_2$.

:::hint

Verify $F^\dagger F$ via the geometric sum $\sum_{j=0}^{d-1} \omega^{j(k' - k)} = d\,\delta_{k, k' \bmod d}$; for $F X F^\dagger$, apply $F X$ and $Z F$ to an arbitrary basis ket $|k\rangle$.

:::

:::solution

**Formal Proof.**
1. Computing $(F^\dagger F)_{k', k} = \langle k' | F^\dagger F | k \rangle$ gives
$$
\langle k' | F^\dagger F | k \rangle = \frac{1}{d} \sum_{j=0}^{d-1} \omega^{j(k - k')} = \delta_{k, k'},
$$
because if $k = k'$ each summand is $1$, whereas if $k \neq k'$ then $\zeta = \omega^{k - k'} \neq 1$ satisfies $\zeta^d = 1$ and $\sum_{j=0}^{d-1} \zeta^j = \frac{1 - \zeta^d}{1 - \zeta} = 0$. Hence $F^\dagger F = I_d$ (unitarity in finite dimension). Next, evaluate $F X$ and $Z F$ on any basis vector $|k\rangle$:
$$
F X |k\rangle = F |k + 1 \bmod d\rangle = \frac{1}{\sqrt{d}}\sum_{j=0}^{d-1} \omega^{j(k + 1 \bmod d)} |j\rangle = \frac{1}{\sqrt{d}}\sum_{j=0}^{d-1} \omega^j \omega^{jk} |j\rangle = Z F |k\rangle,
$$
using $\omega^d = 1$, so $F X F^\dagger = Z$. Similarly, using $X^{-1}|j\rangle = |j - 1 \bmod d\rangle$ and shifting the summation index $j' = j - 1 \bmod d$,
$$
F Z |k\rangle = \omega^k F |k\rangle = \frac{1}{\sqrt{d}}\sum_{j=0}^{d-1} \omega^{(j+1)k} |j\rangle = \frac{1}{\sqrt{d}}\sum_{j'=0}^{d-1} \omega^{j' k} |j' - 1 \bmod d\rangle = X^{-1} F |k\rangle,
$$
giving $F Z F^\dagger = X^{-1}$.

2. For $d = p$ prime and any label $u = (x, z)^{\mathsf{T}} \in \mathbb{F}_p^2$, conjugating $W(x, z) = X^x Z^z$ yields
$$
F(X^x Z^z)F^\dagger = (F X F^\dagger)^x (F Z F^\dagger)^z = Z^x X^{-z} = \omega_p^{-xz} X^{-z} Z^x = \omega_p^{-xz} W(-z, x),
$$
so $F$ maps $(x, z)^{\mathsf{T}} \mapsto (-z, x)^{\mathsf{T}} = M_F \begin{pmatrix} x \\ z \end{pmatrix}$ with
$$
M_F = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} \in \operatorname{GL}(2, \mathbb{F}_p).
$$
To check symplectic invariance for any $u = (x, z)^{\mathsf{T}}$ and $v = (a, b)^{\mathsf{T}}$ in $\mathbb{F}_p^2$,
$$
\langle M_F u, M_F v \rangle = (-z, x) \text{ paired with } (-b, a) = x(-b) - (-z)a = z a - x b = \langle u, v \rangle \pmod p,
$$
proving $M_F \in \operatorname{Sp}(2, \mathbb{F}_p)$. Finally, $M_F^2 = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix} = -I_2$ and $M_F^4 = (-I_2)^2 = I_2$. $\square$

:::

**Exercise 3 (Order-Deficiency and Non-Invertible Elimination in Composite Dimension).**
1. In composite dimension $d = 4$, prove that $W(2, 0) = X_4^2$ has order $2$ while $W(1, 0) = X_4$ has order $4$, and prove rigorously that no unitary $U \in \mathcal{U}(4)$ and scalar $\alpha \in \mathrm{U}(1)$ can satisfy $U X_4 U^\dagger = \alpha X_4^2$.
2. More generally, let $d = ab$ with $1 < a, b < d$. Prove that the subgroup $\langle (a, 0) \rangle = \{k(a, 0) \bmod d : k \in \mathbb{Z}_d\}$ has cardinality $b < d$, and deduce why $(a, 0)$ cannot be normalized to $(1, 0)$ by scalar multiplication in $\mathbb{Z}_d$.

:::hint

For (1), raise $U X_4 U^\dagger = \alpha X_4^2$ to the $2$nd power vs. examining eigenvalues or orders. For (2), determine all $k \in \{0, \dots, d-1\}$ satisfying $ka \equiv 0 \pmod{ab}$.

:::

:::solution

**Formal Proof.**
1. On $\mathbb{C}^4$, $X_4 |j\rangle = |j + 1 \bmod 4\rangle$, so $X_4^2 |0\rangle = |2\rangle \neq |0\rangle$ while $(X_4^2)^2 |j\rangle = X_4^4 |j\rangle = |j\rangle$ for every $j \in \{0, 1, 2, 3\}$; hence $X_4^2$ has exact order $2$ (while $X_4^m |0\rangle = |m\rangle \neq |0\rangle$ for $m = 1, 2, 3$ shows $X_4$ has order $4$). Suppose for contradiction that $U X_4 U^\dagger = \alpha X_4^2$ for some $U \in \mathcal{U}(4)$ and $\alpha \in \mathrm{U}(1)$. Squaring both sides gives
$$
U X_4^2 U^\dagger = \alpha^2 (X_4^2)^2 = \alpha^2 I_4,
$$
and conjugating back by $U^\dagger$ forces $X_4^2 = \alpha^2 I_4$, which is impossible since $X_4^2 |0\rangle = |2\rangle$ is orthogonal to $|0\rangle$. (Equivalently, $X_4$ has four distinct eigenvalues $\{1, i, -1, -i\}$ whereas $\alpha X_4^2$ has only two distinct eigenvalues $\{\pm \alpha\}$.)

2. Let $d = ab$ with $1 < a, b < d$. An integer $k \in \mathbb{Z}_d$ satisfies $k a \equiv 0 \pmod{ab}$ if and only if $ab \mid ka$, i.e., $b \mid k$. In $\{0, 1, \dots, ab - 1\}$, the multiples of $b$ are $\{0, b, 2b, \dots, (a-1)b\}$, giving a kernel of size $a$ for the homomorphism $k \mapsto k(a, 0) \bmod d$. By the first isomorphism theorem for finite abelian groups, the image $\langle (a, 0) \rangle$ has cardinality
$$
|\langle (a, 0) \rangle| = \frac{d}{a} = b < d.
$$
In particular, since every entry $k a \bmod d$ is a multiple of $a > 1$ (as $a \mid d$ and $a \mid ka$), no integer $k \in \mathbb{Z}_d$ can satisfy $ka \equiv 1 \pmod d$, preventing row scaling of $(a, 0)$ to $(1, 0)$ in $\mathbb{Z}_d$ Gaussian elimination. $\square$

:::`
  }
};
