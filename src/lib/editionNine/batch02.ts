import type { EditionNineContentUpgrade } from './types';

export const EDITION_NINE_BATCH_02: Record<string, EditionNineContentUpgrade> = {
  'L13-density-matrices-mixed-states': {
    lemmaSection: String.raw`### Supporting Lemma: Strict Convexity of Purity Under Mixing

Classical mixtures of distinct preparations always lose purity relative to their components, in sharp contrast to coherent quantum superpositions. The following lemma proves the exact purity-deficit identity for any convex mixture and verifies the upper bound $\operatorname{Tr}(\sigma^2) \le 1$ directly from positive semidefiniteness.

:::lemma Purity Deficit of Convex Mixtures

Let $\mathcal{H}$ be a $d$-dimensional complex Hilbert space, and let $\rho_1, \rho_2$ be density operators on $\mathcal{H}$ ($\rho_i = \rho_i^\dagger$, $\langle v, \rho_i v \rangle \ge 0$ for all $v \in \mathcal{H}$, and $\operatorname{Tr}(\rho_i) = 1$). For any $p \in (0, 1)$, define $\rho = (1 - p)\rho_1 + p\rho_2$. Then:

1. $\rho$ is a density operator on $\mathcal{H}$ and $\operatorname{Tr}(\rho_i^2) \le 1$ for $i \in \{1, 2\}$.
2. The purity of $\rho$ satisfies the exact identity

$$
\operatorname{Tr}(\rho^2) = (1 - p)\operatorname{Tr}(\rho_1^2) + p\operatorname{Tr}(\rho_2^2) - p(1 - p)\operatorname{Tr}\bigl((\rho_1 - \rho_2)^2\bigr).
$$

3. $\operatorname{Tr}\bigl((\rho_1 - \rho_2)^2\bigr) \ge 0$, with equality if and only if $\rho_1 = \rho_2$. Consequently, whenever $\rho_1 \ne \rho_2$, $\operatorname{Tr}(\rho^2) < (1 - p)\operatorname{Tr}(\rho_1^2) + p\operatorname{Tr}(\rho_2^2) \le 1$, so no nontrivial convex mixture of distinct density operators is pure.

:::proof

Fix an orthonormal basis $\{|e_k\rangle\}_{k=1}^d$ of $\mathcal{H}$, so $\sum_{k=1}^d |e_k\rangle\langle e_k| = I$. For any operators $A, B$ on $\mathcal{H}$, expanding the trace gives cyclic invariance:

$$
\operatorname{Tr}(AB) = \sum_{k=1}^d \langle e_k | A \left(\sum_{\ell=1}^d |e_\ell\rangle\langle e_\ell|\right) B | e_k \rangle = \sum_{k,\ell=1}^d \langle e_k | A | e_\ell \rangle \langle e_\ell | B | e_k \rangle = \sum_{\ell=1}^d \langle e_\ell | B \left(\sum_{k=1}^d |e_k\rangle\langle e_k|\right) A | e_\ell \rangle = \operatorname{Tr}(BA).
$$

**Part 1.** Since $(1-p), p > 0$, $\rho^\dagger = (1-p)\rho_1^\dagger + p\rho_2^\dagger = \rho$, and for any $v \in \mathcal{H}$, $\langle v, \rho v\rangle = (1-p)\langle v, \rho_1 v\rangle + p\langle v, \rho_2 v\rangle \ge 0$. By linearity of the trace, $\operatorname{Tr}(\rho) = (1-p)\operatorname{Tr}(\rho_1) + p\operatorname{Tr}(\rho_2) = 1$, so $\rho$ is a density operator.

Next, for either $\sigma \in \{\rho_1, \rho_2\}$, write $\sigma_{jk} = \langle e_j | \sigma | e_k \rangle$. Hermiticity gives $\sigma_{kj} = \overline{\sigma_{jk}}$ and $\sigma_{kk} \in [0, 1]$. For every pair $j, k \in \{1, \dots, d\}$ and every real scalar $t > 0$, setting $v = t|e_j\rangle - \overline{\sigma_{jk}}|e_k\rangle$ yields

$$
0 \le \langle v, \sigma v \rangle = t^2 \sigma_{jj} - t \sigma_{jk} \sigma_{kj} - t \overline{\sigma_{jk}} \sigma_{jk} + |\sigma_{jk}|^2 \sigma_{kk} = t^2 \sigma_{jj} - 2t |\sigma_{jk}|^2 + |\sigma_{jk}|^2 \sigma_{kk}.
$$

If $\sigma_{kk} > 0$, choosing $t = \sigma_{kk}$ gives $\sigma_{kk}(\sigma_{jj}\sigma_{kk} - |\sigma_{jk}|^2) \ge 0$, hence $|\sigma_{jk}|^2 \le \sigma_{jj}\sigma_{kk}$. If $\sigma_{kk} = 0$, the inequality reads $t(t\sigma_{jj} - 2|\sigma_{jk}|^2) \ge 0$ for all $t > 0$; choosing $t = |\sigma_{jk}|^2 / (\sigma_{jj} + 1)$ (if $\sigma_{jk} \ne 0$) yields $|\sigma_{jk}|^2 (\sigma_{jj}/(\sigma_{jj}+1) - 2) < 0$, a contradiction, so $\sigma_{jk} = 0$ and $|\sigma_{jk}|^2 = 0 = \sigma_{jj}\sigma_{kk}$. Thus $|\sigma_{jk}|^2 \le \sigma_{jj}\sigma_{kk}$ for all $j, k$, so

$$
\operatorname{Tr}(\sigma^2) = \sum_{j,k=1}^d \sigma_{jk}\sigma_{kj} = \sum_{j,k=1}^d |\sigma_{jk}|^2 \le \sum_{j,k=1}^d \sigma_{jj}\sigma_{kk} = \left(\sum_{j=1}^d \sigma_{jj}\right)^2 = \bigl(\operatorname{Tr}(\sigma)\bigr)^2 = 1.
$$

**Part 2.** Expanding $\rho^2 = (1-p)^2 \rho_1^2 + p(1-p)(\rho_1\rho_2 + \rho_2\rho_1) + p^2 \rho_2^2$ and using $\operatorname{Tr}(\rho_2\rho_1) = \operatorname{Tr}(\rho_1\rho_2)$ gives

$$
\operatorname{Tr}(\rho^2) = (1-p)^2 \operatorname{Tr}(\rho_1^2) + 2p(1-p)\operatorname{Tr}(\rho_1\rho_2) + p^2 \operatorname{Tr}(\rho_2^2).
$$

Subtracting this from $(1-p)\operatorname{Tr}(\rho_1^2) + p\operatorname{Tr}(\rho_2^2)$ and using $(1-p) - (1-p)^2 = p(1-p)$ and $p - p^2 = p(1-p)$, we obtain

$$
\begin{aligned}
(1-p)\operatorname{Tr}(\rho_1^2) + p\operatorname{Tr}(\rho_2^2) - \operatorname{Tr}(\rho^2)
&= p(1-p)\operatorname{Tr}(\rho_1^2) - 2p(1-p)\operatorname{Tr}(\rho_1\rho_2) + p(1-p)\operatorname{Tr}(\rho_2^2) \\
&= p(1-p)\operatorname{Tr}\bigl((\rho_1 - \rho_2)^2\bigr),
\end{aligned}
$$

which rearranges directly to the claimed identity.

**Part 3.** Let $\Delta = \rho_1 - \rho_2$. Because $\Delta$ is Hermitian ($\Delta^\dagger = \Delta$), we have $\Delta_{kj} = \overline{\Delta_{jk}}$ and therefore

$$
\operatorname{Tr}(\Delta^2) = \sum_{j,k=1}^d \Delta_{jk}\Delta_{kj} = \sum_{j,k=1}^d |\Delta_{jk}|^2 \ge 0.
$$

This sum of nonnegative terms vanishes if and only if $\Delta_{jk} = 0$ for every $j, k \in \{1, \dots, d\}$, which holds if and only if $\Delta = 0$, i.e., $\rho_1 = \rho_2$. When $\rho_1 \ne \rho_2$ and $p \in (0, 1)$, we have $p(1-p)\operatorname{Tr}(\Delta^2) > 0$, so Part 2 and Part 1 yield $\operatorname{Tr}(\rho^2) < (1-p)\operatorname{Tr}(\rho_1^2) + p\operatorname{Tr}(\rho_2^2) \le 1$. Because every pure state has purity $1$, $\rho$ cannot be pure. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Partial Trace and Purity of an Asymmetric Two-Qubit State).** Let $|\psi\rangle = \sqrt{\frac{3}{4}}|00\rangle + \sqrt{\frac{1}{4}}|11\rangle \in \mathcal{H}_A \otimes \mathcal{H}_B$. Write out the global density operator $\rho_{AB} = |\psi\rangle\langle\psi|$ in the computational basis $\{|00\rangle, |01\rangle, |10\rangle, |11\rangle\}$, derive the reduced density operator $\rho_A = \operatorname{Tr}_B(\rho_{AB})$ directly from the definition of $\operatorname{Tr}_B$, compute $\operatorname{Tr}(\rho_A^2)$ both directly and via the formula $\operatorname{Tr}(\rho_A^2) = 1 - 2|\det M|^2$, and prove that $|\psi\rangle$ is not a product state.

:::hint
Expand $|\psi\rangle\langle\psi|$ into four basis outer products $|i\rangle\langle k| \otimes |j\rangle\langle \ell|$, apply $\operatorname{Tr}_B(|i\rangle\langle k| \otimes |j\rangle\langle \ell|) = \delta_{j\ell}|i\rangle\langle k|$ to eliminate cross terms with $j \ne \ell$, and identify the $2 \times 2$ coefficient matrix $M$ with $|\psi\rangle = \sum_{i,j} M_{ij}|ij\rangle$.
:::

:::solution
**Formal Proof.**

Expanding $\rho_{AB} = |\psi\rangle\langle\psi|$ in the computational basis gives

$$
\rho_{AB} = \frac{3}{4}|00\rangle\langle 00| + \frac{\sqrt{3}}{4}|00\rangle\langle 11| + \frac{\sqrt{3}}{4}|11\rangle\langle 00| + \frac{1}{4}|11\rangle\langle 11|.
$$

Applying the linearity of $\operatorname{Tr}_B$ and the basis rule $\operatorname{Tr}_B(|i\rangle\langle k| \otimes |j\rangle\langle \ell|) = \delta_{j\ell}|i\rangle\langle k|$, the two cross terms carry $(j, \ell) = (0, 1)$ and $(j, \ell) = (1, 0)$ with $\delta_{01} = \delta_{10} = 0$ and therefore vanish, whereas the diagonal terms carry $(j, \ell) = (0, 0)$ and $(1, 1)$ with $\delta_{00} = \delta_{11} = 1$:

$$
\rho_A = \operatorname{Tr}_B(\rho_{AB}) = \frac{3}{4}|0\rangle\langle 0| + \frac{1}{4}|1\rangle\langle 1| = \begin{pmatrix} 3/4 & 0 \\ 0 & 1/4 \end{pmatrix}.
$$

Squaring $\rho_A$ yields $\rho_A^2 = \operatorname{diag}(9/16, 1/16)$, so its purity is

$$
\operatorname{Tr}(\rho_A^2) = \frac{9}{16} + \frac{1}{16} = \frac{10}{16} = \frac{5}{8}.
$$

Equivalently, writing $|\psi\rangle = \sum_{i,j\in\{0,1\}} M_{ij}|ij\rangle$ gives the diagonal coefficient matrix $M = \operatorname{diag}(\sqrt{3}/2, 1/2)$, so $\det M = \sqrt{3}/4$ and

$$
1 - 2|\det M|^2 = 1 - 2\left(\frac{3}{16}\right) = 1 - \frac{3}{8} = \frac{5}{8},
$$

in agreement with the direct calculation. Since $\operatorname{Tr}(\rho_A^2) = \frac{5}{8} < 1$, $\rho_A$ is mixed; if $|\psi\rangle = |\alpha\rangle \otimes |\beta\rangle$ were a normalized product state, we would have $\rho_A = \operatorname{Tr}_B(|\alpha\rangle\langle\alpha| \otimes |\beta\rangle\langle\beta|) = |\alpha\rangle\langle\alpha|$ with purity $1$, a contradiction (equivalently, $\det M = \sqrt{3}/4 \ne 0$, so $M$ has rank $2$ rather than rank $1$). $\square$
:::

**Exercise 2 (Coherence Versus Classical Mixing for Bell Pairs).** Consider the coherent Bell state $\rho_\Phi = |\Phi^+\rangle\langle\Phi^+|$ with $|\Phi^+\rangle = \frac{1}{\sqrt{2}}(|00\rangle + |11\rangle)$ and the incoherent mixture $\rho_{\mathrm{mix}} = \frac{1}{2}|00\rangle\langle 00| + \frac{1}{2}|11\rangle\langle 11|$ on $\mathcal{H}_A \otimes \mathcal{H}_B$. Prove that $\operatorname{Tr}(\rho_\Phi^2) = 1$ whereas $\operatorname{Tr}(\rho_{\mathrm{mix}}^2) = \frac{1}{2}$, prove that both have the identical reduced state $\operatorname{Tr}_B(\rho_\Phi) = \operatorname{Tr}_B(\rho_{\mathrm{mix}}) = \frac{1}{2}I_A$, and construct an explicit global effect $0 \preceq E \preceq I$ satisfying $\operatorname{Tr}(E\rho_\Phi) \ne \operatorname{Tr}(E\rho_{\mathrm{mix}})$.

:::hint
To compute $\operatorname{Tr}(\rho_{\mathrm{mix}}^2)$, use orthogonality $\langle 00 | 11 \rangle = 0$ or apply the purity-deficit formula to $\rho_1 = |00\rangle\langle 00|$ and $\rho_2 = |11\rangle\langle 11|$. For the global effect $E$, test the rank-one projection $E = |\Phi^+\rangle\langle\Phi^+|$.
:::

:::solution
**Formal Proof.**

Since $|\Phi^+\rangle$ is a unit vector, $\rho_\Phi^2 = |\Phi^+\rangle\langle\Phi^+|\Phi^+\rangle\langle\Phi^+| = \rho_\Phi$, and therefore $\operatorname{Tr}(\rho_\Phi^2) = \operatorname{Tr}(\rho_\Phi) = 1$. On the other hand, because $|00\rangle$ and $|11\rangle$ are orthogonal unit vectors, $(|00\rangle\langle 00|)(|11\rangle\langle 11|) = 0$, so

$$
\rho_{\mathrm{mix}}^2 = \frac{1}{4}|00\rangle\langle 00| + \frac{1}{4}|11\rangle\langle 11|, \qquad \operatorname{Tr}(\rho_{\mathrm{mix}}^2) = \frac{1}{4} + \frac{1}{4} = \frac{1}{2}.
$$

Taking the partial trace over $B$, the coherence cross terms $\frac{1}{2}|00\rangle\langle 11|$ and $\frac{1}{2}|11\rangle\langle 00|$ in $\rho_\Phi$ satisfy $\delta_{01} = \delta_{10} = 0$ and vanish under $\operatorname{Tr}_B$. Since $\rho_\Phi$ and $\rho_{\mathrm{mix}}$ share the same computational-basis diagonal part $\rho_{\mathrm{mix}}$, both yield

$$
\operatorname{Tr}_B(\rho_\Phi) = \operatorname{Tr}_B(\rho_{\mathrm{mix}}) = \frac{1}{2}|0\rangle\langle 0| + \frac{1}{2}|1\rangle\langle 1| = \frac{1}{2}I_A.
$$

Now define $E = |\Phi^+\rangle\langle\Phi^+|$. For every vector $v \in \mathcal{H}_A \otimes \mathcal{H}_B$, $0 \le |\langle \Phi^+, v\rangle|^2 = \langle v, E v\rangle \le \|v\|^2$ by the Cauchy–Schwarz inequality, so $0 \preceq E \preceq I$ is a valid measurement effect. Computing its Born probabilities gives $\operatorname{Tr}(E\rho_\Phi) = \operatorname{Tr}(\rho_\Phi^2) = 1$, whereas

$$
\operatorname{Tr}(E\rho_{\mathrm{mix}}) = \frac{1}{2}\langle \Phi^+ | 00 \rangle\langle 00 | \Phi^+ \rangle + \frac{1}{2}\langle \Phi^+ | 11 \rangle\langle 11 | \Phi^+ \rangle = \frac{1}{2}\left(\frac{1}{2}\right) + \frac{1}{2}\left(\frac{1}{2}\right) = \frac{1}{2} \ne 1.
$$

Thus $E$ distinguishes $\rho_\Phi$ from $\rho_{\mathrm{mix}}$ even though their reduced density operators on $A$ coincide. $\square$
:::

**Exercise 3 (Local Operator Pull-Out Property of the Partial Trace).** Let $\mathcal{H}_A$ and $\mathcal{H}_B$ be finite-dimensional complex Hilbert spaces with orthonormal bases $\{|i\rangle_A\}$ and $\{|j\rangle_B\}$, and let $M \in \mathcal{L}(\mathcal{H}_A \otimes \mathcal{H}_B)$ and $A, C \in \mathcal{L}(\mathcal{H}_A)$. Prove directly from $\operatorname{Tr}_B(M) = \sum_j (I_A \otimes \langle j|_B) M (I_A \otimes |j\rangle_B)$ that

$$
\operatorname{Tr}_B\bigl((A \otimes I_B)\, M\, (C \otimes I_B)\bigr) = A\, \operatorname{Tr}_B(M)\, C,
$$

and deduce that for any product state $\rho_{AB} = \rho_A \otimes \sigma_B$ ($\operatorname{Tr}(\sigma_B) = 1$) and any local unitary $U_A$ on $\mathcal{H}_A$, $\operatorname{Tr}_B\bigl((U_A \otimes I_B)\rho_{AB}(U_A^\dagger \otimes I_B)\bigr) = U_A \rho_A U_A^\dagger$.

:::hint
Verify the operator identities $(I_A \otimes \langle j|_B)(A \otimes I_B) = A(I_A \otimes \langle j|_B)$ and $(C \otimes I_B)(I_A \otimes |j\rangle_B) = (I_A \otimes |j\rangle_B)C$ on arbitrary product basis vectors $|i\rangle_A \otimes |k\rangle_B$ and $|i\rangle_A$, respectively.
:::

:::solution
**Formal Proof.**

For any basis vectors $|i\rangle_A \in \mathcal{H}_A$ and $|k\rangle_B \in \mathcal{H}_B$, we evaluate $(I_A \otimes \langle j|_B)(A \otimes I_B)$ on $|i\rangle_A \otimes |k\rangle_B$:

$$
(I_A \otimes \langle j|_B)(A \otimes I_B)(|i\rangle_A \otimes |k\rangle_B) = (I_A \otimes \langle j|_B)(A|i\rangle_A \otimes |k\rangle_B) = \langle j | k \rangle\, A|i\rangle_A = A\bigl((I_A \otimes \langle j|_B)(|i\rangle_A \otimes |k\rangle_B)\bigr).
$$

By linearity over the basis $\{|i\rangle_A \otimes |k\rangle_B\}$, $(I_A \otimes \langle j|_B)(A \otimes I_B) = A(I_A \otimes \langle j|_B)$. Similarly, on every basis vector $|i\rangle_A \in \mathcal{H}_A$,

$$
(C \otimes I_B)(I_A \otimes |j\rangle_B)|i\rangle_A = (C \otimes I_B)(|i\rangle_A \otimes |j\rangle_B) = (C|i\rangle_A) \otimes |j\rangle_B = (I_A \otimes |j\rangle_B)(C|i\rangle_A),
$$

so $(C \otimes I_B)(I_A \otimes |j\rangle_B) = (I_A \otimes |j\rangle_B)C$. Substituting both relations into the definition of $\operatorname{Tr}_B$ and factoring $A$ and $C$ out of the sum over $j$ gives

$$
\begin{aligned}
\operatorname{Tr}_B\bigl((A \otimes I_B)\, M\, (C \otimes I_B)\bigr)
&= \sum_j (I_A \otimes \langle j|_B)(A \otimes I_B)\, M\, (C \otimes I_B)(I_A \otimes |j\rangle_B) \\
&= \sum_j A (I_A \otimes \langle j|_B)\, M\, (I_A \otimes |j\rangle_B) C \\
&= A \left(\sum_j (I_A \otimes \langle j|_B)\, M\, (I_A \otimes |j\rangle_B)\right) C = A\,\operatorname{Tr}_B(M)\,C.
\end{aligned}
$$

For $\rho_{AB} = \rho_A \otimes \sigma_B$, note that $(I_A \otimes \langle j|_B)(\rho_A \otimes \sigma_B)(I_A \otimes |j\rangle_B) = \langle j | \sigma_B | j \rangle \rho_A$, so $\operatorname{Tr}_B(\rho_A \otimes \sigma_B) = \left(\sum_j \langle j | \sigma_B | j \rangle\right)\rho_A = \operatorname{Tr}(\sigma_B)\rho_A = \rho_A$. Setting $A = U_A$, $C = U_A^\dagger$, and $M = \rho_A \otimes \sigma_B$ in the pull-out identity yields

$$
\operatorname{Tr}_B\bigl((U_A \otimes I_B)\rho_{AB}(U_A^\dagger \otimes I_B)\bigr) = U_A\,\operatorname{Tr}_B(\rho_{AB})\,U_A^\dagger = U_A \rho_A U_A^\dagger.
$$

This confirms that local unitary evolution on $A$ commutes with tracing out $B$ on any product state. $\square$
:::`
  },

  'L14-circuit-model-universal-sets': {
    lemmaSection: String.raw`### Supporting Lemma: Unitary Invariance and Adjoint Isometry of the Operator Norm

When compiling quantum circuits up to global phase, gate synthesis repeatedly inverts, conjugates, and rescales approximated unitaries. The following lemma establishes that the operator norm $\|\cdot\|_{\mathrm{op}}$ is invariant under left and right unitary multiplication, taking adjoints, and global phase shifts, ensuring that projective approximation errors remain unchanged under circuit inversion and unitary change of basis.

:::lemma Operator-Norm Stability Under Unitary Transformations and Adjoints

Let $\|A\|_{\mathrm{op}} = \sup_{\|v\|=1} \|Av\|$ denote the operator norm on $\mathbb{C}^{2^n \times 2^n}$. For all $A \in \mathbb{C}^{2^n \times 2^n}$, $W_1, W_2 \in \mathrm{U}(2^n)$, $U, V \in \mathrm{U}(2^n)$, and $\alpha \in \mathbb{R}$:

1. $\|W_1 A W_2\|_{\mathrm{op}} = \|A\|_{\mathrm{op}}$.
2. $\|A^\dagger\|_{\mathrm{op}} = \|A\|_{\mathrm{op}}$; in particular, $\|U^\dagger - V^\dagger\|_{\mathrm{op}} = \|U - V\|_{\mathrm{op}}$.
3. $\|W_1(e^{i\alpha}U)W_1^\dagger - W_1 V W_1^\dagger\|_{\mathrm{op}} = \|e^{i\alpha} U - V\|_{\mathrm{op}} = \|U - e^{-i\alpha} V\|_{\mathrm{op}}$.

:::proof

**Part 1.** Because $W_1 \in \mathrm{U}(2^n)$ preserves Euclidean norms, $\|W_1 w\| = \|w\|$ for every $w \in \mathbb{C}^{2^n}$. Moreover, $W_2 \in \mathrm{U}(2^n)$ is invertible with $W_2^{-1} = W_2^\dagger \in \mathrm{U}(2^n)$, so $v \mapsto W_2 v$ restricts to a bijection of the unit sphere $\{v \in \mathbb{C}^{2^n} : \|v\| = 1\}$ onto itself. Consequently,

$$
\|W_1 A W_2\|_{\mathrm{op}} = \sup_{\|v\|=1} \|W_1(A W_2 v)\| = \sup_{\|v\|=1} \|A(W_2 v)\| = \sup_{\|w\|=1} \|A w\| = \|A\|_{\mathrm{op}}.
$$

**Part 2.** We first show that $\|A\|_{\mathrm{op}} = \sup_{\|u\|=\|v\|=1} |\langle u | A | v \rangle|$. For any unit vectors $u, v \in \mathbb{C}^{2^n}$, the Cauchy–Schwarz inequality gives

$$
|\langle u | A | v \rangle| \le \|u\|\,\|Av\| = \|Av\| \le \|A\|_{\mathrm{op}},
$$

so $\sup_{\|u\|=\|v\|=1} |\langle u | A | v \rangle| \le \|A\|_{\mathrm{op}}$. Conversely, for any unit vector $v$, if $Av = 0$ then $\|Av\| = 0 \le \sup_{\|u\|=\|w\|=1}|\langle u | A | w \rangle|$; if $Av \ne 0$, setting $u = Av / \|Av\|$ gives a unit vector with $|\langle u | A | v \rangle| = \langle Av | Av \rangle / \|Av\| = \|Av\|$. Taking the supremum over $\|v\| = 1$ gives $\|A\|_{\mathrm{op}} \le \sup_{\|u\|=\|v\|=1} |\langle u | A | v \rangle|$, establishing equality.

Now use the definition of the adjoint $\langle u | A | v \rangle = \langle A^\dagger u | v \rangle = \overline{\langle v | A^\dagger | u \rangle}$:

$$
\|A\|_{\mathrm{op}} = \sup_{\|u\|=\|v\|=1} |\langle u | A | v \rangle| = \sup_{\|u\|=\|v\|=1} |\langle v | A^\dagger | u \rangle| = \|A^\dagger\|_{\mathrm{op}}.
$$

Applying this to $A = U - V$ and using $(U - V)^\dagger = U^\dagger - V^\dagger$ yields $\|U^\dagger - V^\dagger\|_{\mathrm{op}} = \|U - V\|_{\mathrm{op}}$.

**Part 3.** Set $A = e^{i\alpha} U - V$ and $W_2 = W_1^\dagger \in \mathrm{U}(2^n)$ in Part 1 to obtain

$$
\|W_1(e^{i\alpha} U)W_1^\dagger - W_1 V W_1^\dagger\|_{\mathrm{op}} = \|W_1(e^{i\alpha}U - V)W_1^\dagger\|_{\mathrm{op}} = \|e^{i\alpha}U - V\|_{\mathrm{op}}.
$$

Finally, $e^{-i\alpha} I^{\otimes n} \in \mathrm{U}(2^n)$, so applying Part 1 with $W_1 = e^{-i\alpha} I^{\otimes n}$ and $W_2 = I^{\otimes n}$ yields $\|e^{i\alpha} U - V\|_{\mathrm{op}} = \|e^{-i\alpha}(e^{i\alpha} U - V)\|_{\mathrm{op}} = \|U - e^{-i\alpha}V\|_{\mathrm{op}}$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Non-Clifford Group Commutator $H T H T^\dagger$).** Compute the group commutator $U = H T H T^\dagger$ explicitly as a $2 \times 2$ matrix, prove that $U \ne e^{i\alpha} I$ for every $\alpha \in \mathbb{R}$ (in particular $U \ne I$), and prove rigorously that $U \notin \mathcal{C}_1$.

:::hint
Compute $H T H$ first using $H = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ and multiply on the right by $T^\dagger = \operatorname{diag}(1, e^{-i\pi/4})$. To prove $U \notin \mathcal{C}_1$, evaluate $U Z U^\dagger$ using $T^\dagger Z T = Z$, $H Z H = X$, and $T X T^\dagger = \frac{1}{\sqrt{2}}(X + Y)$.
:::

:::solution
**Formal Proof.**

Multiplying out $H T H$ gives

$$
H T H = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & e^{i\pi/4} \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 1 + e^{i\pi/4} & 1 - e^{i\pi/4} \\ 1 - e^{i\pi/4} & 1 + e^{i\pi/4} \end{pmatrix}.
$$

Multiplying on the right by $T^\dagger = \operatorname{diag}(1, e^{-i\pi/4})$ yields

$$
U = H T H T^\dagger = \frac{1}{2}\begin{pmatrix} 1 + e^{i\pi/4} & (1 - e^{i\pi/4})e^{-i\pi/4} \\ 1 - e^{i\pi/4} & (1 + e^{i\pi/4})e^{-i\pi/4} \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 1 + e^{i\pi/4} & e^{-i\pi/4} - 1 \\ 1 - e^{i\pi/4} & e^{-i\pi/4} + 1 \end{pmatrix}.
$$

Because $e^{i\pi/4} = \frac{1 + i}{\sqrt{2}} \ne 1$, the off-diagonal entry $U_{21} = \frac{1 - e^{i\pi/4}}{2}$ is nonzero, whereas $e^{i\alpha} I$ is diagonal for every $\alpha \in \mathbb{R}$; hence $U \ne e^{i\alpha} I$ and in particular $U \ne I$.

To prove $U \notin \mathcal{C}_1$, compute $U Z U^\dagger$. Since $T^\dagger$ and $Z$ are diagonal, $T^\dagger Z T = Z$. Together with $H = H^\dagger$, $H Z H = X$, $T X T^\dagger = \frac{1}{\sqrt{2}}(X + Y)$, and $H Y H = -Y$, we obtain

$$
U Z U^\dagger = H T H (T^\dagger Z T) H T^\dagger H = H (T X T^\dagger) H = H\left(\frac{X + Y}{\sqrt{2}}\right)H = \frac{Z - Y}{\sqrt{2}} = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & i \\ -i & -1 \end{pmatrix}.
$$

Every element of $\mathcal{P}_1 = \{ i^\tau P : P \in \{I, X, Y, Z\},\ \tau \in \{0,1,2,3\} \}$ has matrix entries of modulus $0$ or $1$, whereas $U Z U^\dagger$ has four entries of modulus $1/\sqrt{2}$. Hence $U Z U^\dagger \notin \mathcal{P}_1$, proving $U \notin \mathcal{C}_1$. $\square$
:::

**Exercise 2 (Non-Universality of $\{H, \mathrm{CNOT}\}$).** Consider the gate set $\mathcal{G} = \{H_j, \mathrm{CNOT}_{j\to k} : 1 \le j, k \le n,\ j \ne k\}$ on $n$ qubits. Prove both of the following obstructions to universality:

1. Every circuit $U \in \langle \mathcal{G} \rangle$ has strictly real matrix entries ($U \in \mathrm{O}(2^n)$), and for any $n \ge 1$ and $\alpha \in \mathbb{R}$, the operator-norm distance to $V = S \otimes I^{\otimes (n-1)}$ satisfies $\|e^{i\alpha}U - V\|_{\mathrm{op}} \ge \frac{1}{\sqrt{2}}$.
2. $\langle \mathcal{G} \rangle \subseteq \mathcal{C}_n$, so its projective image in $\mathrm{PU}(2^n)$ is finite.

:::hint
For Part 1, prove closure under matrix multiplication and inversion for real unitary matrices, and compare $(e^{i\alpha}U - V)$ on the basis states $|00\dots 0\rangle$ and $|10\dots 0\rangle$ using the inequality $|r - z| \ge |\operatorname{Im}(z)|$ for $r \in \mathbb{R}$ and $z \in \mathbb{C}$.
:::

:::solution
**Formal Proof.**

**Part 1.** In the computational basis, each $H_j$ and $\mathrm{CNOT}_{j\to k}$ is a real matrix (specifically $H = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} \in \mathbb{R}^{2\times 2}$ and $\mathrm{CNOT}_{j\to k}$ is a permutation matrix with entries in $\{0, 1\}$), and their inverses equal themselves ($H_j^{-1} = H_j$, $\mathrm{CNOT}_{j\to k}^{-1} = \mathrm{CNOT}_{j\to k}$). Since products of real matrices are real, every $U \in \langle \mathcal{G} \rangle$ has real entries in the computational basis.

Let $V = S \otimes I^{\otimes(n-1)} \in \mathrm{U}(2^n)$, $|b_0\rangle = |00\dots 0\rangle$, and $|b_1\rangle = |10\dots 0\rangle$. For any $U \in \langle \mathcal{G} \rangle$, the diagonal entries $a = \langle b_0 | U | b_0 \rangle$ and $d = \langle b_1 | U | b_1 \rangle$ are real numbers, while $V|b_0\rangle = |b_0\rangle$ and $V|b_1\rangle = i|b_1\rangle$. Using $\|w\| \ge |\langle b_m | w \rangle|$ for unit vector $|b_m\rangle$ and $|r - z| \ge |\operatorname{Im}(z)|$ for $r \in \mathbb{R}, z \in \mathbb{C}$, we obtain for every $\alpha \in \mathbb{R}$:

$$
\|e^{i\alpha}U - V\|_{\mathrm{op}} \ge \|(e^{i\alpha}U - V)|b_0\rangle\| \ge |e^{i\alpha} a - 1| = |a - e^{-i\alpha}| \ge |\operatorname{Im}(e^{-i\alpha})| = |\sin\alpha|,
$$

$$
\|e^{i\alpha}U - V\|_{\mathrm{op}} \ge \|(e^{i\alpha}U - V)|b_1\rangle\| \ge |e^{i\alpha} d - i| = |d - i e^{-i\alpha}| \ge |\operatorname{Im}(i e^{-i\alpha})| = |\cos\alpha|.
$$

Because $\sin^2\alpha + \cos^2\alpha = 1$, $\max(|\sin\alpha|, |\cos\alpha|) \ge \frac{1}{\sqrt{2}}$ for every $\alpha \in \mathbb{R}$, so $\|e^{i\alpha}U - V\|_{\mathrm{op}} \ge \frac{1}{\sqrt{2}}$. Thus $\mathcal{G}$ is not universal in $\mathrm{PU}(2^n)$.

**Part 2.** Conjugating single-qubit Paulis by $H_j$ sends $X_j \mapsto Z_j$, $Z_j \mapsto X_j$, $Y_j \mapsto -Y_j$, and leaves all wires $m \ne j$ fixed, so $H_j \in \mathcal{C}_n$. Similarly, $\mathrm{CNOT}_{j\to k}$ maps $X_j \mapsto X_j X_k$, $X_k \mapsto X_k$, $Z_j \mapsto Z_j$, $Z_k \mapsto Z_j Z_k$, and fixes all other wires, so $\mathrm{CNOT}_{j\to k} \in \mathcal{C}_n$. Since $\mathcal{C}_n$ is a subgroup of $\mathrm{U}(2^n)$, $\langle \mathcal{G} \rangle \subseteq \mathcal{C}_n$, and because $\overline{\mathcal{C}}_n = \mathcal{C}_n / \mathrm{U}(1)$ injects into the finite group $\mathrm{Sym}(\mathcal{P}_n)$, the projective image of $\langle \mathcal{G} \rangle$ is finite. $\square$
:::

**Exercise 3 (Minimum $T$-Count Proof for the Circuit $W = H T H S T H$).** Consider the single-qubit circuit $W = H T H S T H$ over $\{H, S, T\}$.

1. Compute the conjugated operator $W Z W^\dagger$ explicitly in the Pauli basis $\{I, X, Y, Z\}$.
2. Using the fact that every Clifford unitary $C \in \mathcal{C}_1$ maps $\{X, Y, Z\}$ into $\{\pm X, \pm Y, \pm Z\}$, prove that $W$ cannot be equal (even up to global phase) to any circuit of the form $C_0$ or $C_1 T C_2$ with $C_0, C_1, C_2 \in \mathcal{C}_1$ (nor with $T^\dagger = S^3 T$), and conclude that the minimum $T$-count of $W$ over $\{H, S, T\}$ is $2$.

:::hint
Propagate $Z$ from inside out through each gate of $W = H T H S T H$: $H$, then $T$, then $S$, then $H$, then $T$, then $H$, using $T Y T^\dagger = \frac{Y - X}{\sqrt{2}}$. Then examine how many nonzero Pauli coefficients $C_1 T C_2 Z (C_1 T C_2)^\dagger$ can possess.
:::

:::solution
**Formal Proof.**

**Part 1.** Using $H X H = Z$, $H Z H = X$, $H Y H = -Y$, $S X S^\dagger = Y$, $S Y S^\dagger = -X$, $S Z S^\dagger = Z$, $T Z T^\dagger = Z$, $T X T^\dagger = \frac{X + Y}{\sqrt{2}}$, and $T Y T^\dagger = i(T X T^\dagger)(T Z T^\dagger) = i\frac{X+Y}{\sqrt{2}}Z = \frac{Y - X}{\sqrt{2}}$, we conjugate $Z$ step by step from right to left across $W = H T H S T H$:

$$
\begin{aligned}
Z &\xrightarrow{H} X \xrightarrow{T} \frac{X + Y}{\sqrt{2}} \xrightarrow{S} \frac{Y - X}{\sqrt{2}} \xrightarrow{H} \frac{-Y - Z}{\sqrt{2}} \\
&\xrightarrow{T} -\frac{1}{\sqrt{2}}\left(\frac{Y - X}{\sqrt{2}} + Z\right) = \frac{1}{2}X - \frac{1}{2}Y - \frac{1}{\sqrt{2}}Z \\
&\xrightarrow{H} -\frac{1}{\sqrt{2}}X + \frac{1}{2}Y + \frac{1}{2}Z.
\end{aligned}
$$

Thus $W Z W^\dagger = -\frac{1}{\sqrt{2}}X + \frac{1}{2}Y + \frac{1}{2}Z$.

**Part 2.** For any $C \in \mathcal{C}_1$, conjugation $P \mapsto C P C^\dagger$ preserves Hermiticity, trace $0$, and square $I$, and maps $\mathcal{P}_1$ onto $\mathcal{P}_1$; hence $C P C^\dagger \in \{\pm X, \pm Y, \pm Z\}$ for every $P \in \{X, Y, Z\}$. If $W = e^{i\alpha} C_0$ with $C_0 \in \mathcal{C}_1$, then $W Z W^\dagger = C_0 Z C_0^\dagger \in \{\pm X, \pm Y, \pm Z\}$, which has exactly $1$ nonzero coefficient in the basis $\{I, X, Y, Z\}$.

Suppose instead that $W = e^{i\alpha} C_1 T C_2$ with $C_1, C_2 \in \mathcal{C}_1$ (note that $T^\dagger = S^3 T$ and $T^k = S^m T$ for every odd $k$, so absorbing $S^m \in \mathcal{C}_1$ into $C_1$ covers all $0$- or $1$-$T$ circuits over $\{H, S, T, T^\dagger\}$). Writing $C_2 Z C_2^\dagger = \eta P$ with $\eta \in \{\pm 1\}$ and $P \in \{X, Y, Z\}$:
- If $P = Z$, then $T(\eta Z)T^\dagger = \eta Z$, so $W Z W^\dagger = \eta C_1 Z C_1^\dagger$ has $1$ nonzero Pauli coefficient.
- If $P = X$ or $P = Y$, then $T(\eta P)T^\dagger = \frac{\eta}{\sqrt{2}}(\pm X \pm Y)$, so applying the permutation action of $C_1$ maps $X$ and $Y$ to distinct elements of $\{\pm X, \pm Y, \pm Z\}$, leaving $W Z W^\dagger$ with exactly $2$ nonzero Pauli coefficients.

Because $\{I, X, Y, Z\}$ is linearly independent over $\mathbb{C}$ (as $a X + b Y + c Z = \begin{pmatrix} c & a - ib \\ a + ib & -c \end{pmatrix} = 0 \implies a = b = c = 0$), the expansion $W Z W^\dagger = -\frac{1}{\sqrt{2}}X + \frac{1}{2}Y + \frac{1}{2}Z$ has $3$ nonzero Pauli coefficients and cannot equal any operator with $1$ or $2$ nonzero coefficients. Hence $W$ cannot be written with $0$ or $1$ $T$-gate. Since the explicit circuit $W = H T H S T H$ uses $2$ $T$-gates, the minimum $T$-count of $W$ is $2$. $\square$
:::`
  },

  'L15-pauli-matrices-algebra': {
    lemmaSection: String.raw`### Supporting Lemma: Cyclic Trace Symmetry and the Pauli Squaring Identity

The Hilbert–Schmidt inner product and Pauli basis expansion depend on cyclic symmetry of the matrix trace, while single-qubit operator norm and spectral calculations rely on the algebraic fact that any linear combination of $X, Y, Z$ squares to a scalar multiple of $I$. The following lemma proves both properties directly from the $2 \times 2$ matrix definitions.

:::lemma Trace Symmetry and the Pauli Vector Squaring Identity

1. For all $A, B \in \mathbb{C}^{2 \times 2}$, $\mathrm{Tr}(AB) = \mathrm{Tr}(BA)$ and $\overline{\mathrm{Tr}(A)} = \mathrm{Tr}(A^\dagger)$.
2. For any complex vector $\vec{c} = (c_1, c_2, c_3) \in \mathbb{C}^3$, let $\vec{c} \cdot \vec{\sigma} = c_1 X + c_2 Y + c_3 Z$. Then

$$
(\vec{c} \cdot \vec{\sigma})^2 = (c_1^2 + c_2^2 + c_3^2)\, I,
$$

and for any $c_0 \in \mathbb{C}$, $\det(c_0 I + \vec{c} \cdot \vec{\sigma}) = c_0^2 - c_1^2 - c_2^2 - c_3^2$.

:::proof

**Part 1.** Writing out matrix multiplication entrywise gives

$$
\mathrm{Tr}(AB) = \sum_{r=1}^2 (AB)_{rr} = \sum_{r=1}^2 \sum_{s=1}^2 A_{rs} B_{sr} = \sum_{s=1}^2 \sum_{r=1}^2 B_{sr} A_{rs} = \sum_{s=1}^2 (BA)_{ss} = \mathrm{Tr}(BA).
$$

For the conjugate transpose, $(A^\dagger)_{rr} = \overline{A_{rr}}$ for $r \in \{1, 2\}$, so $\overline{\mathrm{Tr}(A)} = \sum_{r=1}^2 \overline{A_{rr}} = \sum_{r=1}^2 (A^\dagger)_{rr} = \mathrm{Tr}(A^\dagger)$.

**Part 2.** Recall that $(\sigma_1, \sigma_2, \sigma_3) = (X, Y, Z)$ satisfy $\sigma_j^2 = I$ and $\sigma_j \sigma_k + \sigma_k \sigma_j = 0$ for all $j \ne k$ (explicitly, $XY + YX = iZ - iZ = 0$, $YZ + ZY = iX - iX = 0$, and $ZX + XZ = iY - iY = 0$). Expanding $(\vec{c} \cdot \vec{\sigma})^2$ yields

$$
\left(\sum_{j=1}^3 c_j \sigma_j\right)^2 = \sum_{j=1}^3 c_j^2 \sigma_j^2 + \sum_{1 \le j < k \le 3} c_j c_k (\sigma_j \sigma_k + \sigma_k \sigma_j) = (c_1^2 + c_2^2 + c_3^2)I.
$$

For the determinant formula, evaluate $M = c_0 I + c_1 X + c_2 Y + c_3 Z$ explicitly in $\mathbb{C}^{2\times 2}$:

$$
M = \begin{pmatrix} c_0 + c_3 & c_1 - i c_2 \\ c_1 + i c_2 & c_0 - c_3 \end{pmatrix}.
$$

Taking the determinant gives

$$
\det(M) = (c_0 + c_3)(c_0 - c_3) - (c_1 - i c_2)(c_1 + i c_2) = (c_0^2 - c_3^2) - (c_1^2 + c_2^2) = c_0^2 - c_1^2 - c_2^2 - c_3^2.
$$

Both identities are therefore proved directly from the $2 \times 2$ matrix representation. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Pauli Combination Squaring and Unitarity Criterion).** Compute $(X + Z)^2$ directly from the Pauli multiplication and anticommutation rules $\sigma_j \sigma_k = \delta_{jk} I + i\sum_{l=1}^3 \epsilon_{jkl} \sigma_l$. More generally, let $M = c_1 X + c_2 Y + c_3 Z$ with $(c_1, c_2, c_3) \in \mathbb{R}^3$. Prove that $M$ is unitary ($M^\dagger M = I$) if and only if $c_1^2 + c_2^2 + c_3^2 = 1$, and determine the eigenvalues of $M$ when $c_1^2 + c_2^2 + c_3^2 = 1$.

:::hint
Expand $(X+Z)^2 = X^2 + XZ + ZX + Z^2$ using $XZ = -iY$ and $ZX = iY$. For $M = c_1 X + c_2 Y + c_3 Z$ with real coefficients, use $M^\dagger = M$ and compute $M^2$ via $\{\sigma_j, \sigma_k\} = 2\delta_{jk} I$.
:::

:::solution
**Formal Proof.**

Using $X^2 = Z^2 = I$ and $XZ = -iY$, $ZX = iY$ (equivalently $\{X, Z\} = 0$),

$$
(X + Z)^2 = X^2 + XZ + ZX + Z^2 = I + (-iY) + iY + I = 2I.
$$

Now let $M = \sum_{j=1}^3 c_j \sigma_j$ with $c_1, c_2, c_3 \in \mathbb{R}$. Because $\sigma_j^\dagger = \sigma_j$ and $\overline{c_j} = c_j$, $M$ is Hermitian ($M^\dagger = M$), so $M^\dagger M = M^2$. Expanding $M^2$ and using $\sigma_j \sigma_k + \sigma_k \sigma_j = 2\delta_{jk}I$ gives

$$
M^\dagger M = M^2 = \sum_{j=1}^3 c_j^2 \sigma_j^2 + \sum_{1 \le j < k \le 3} c_j c_k \{\sigma_j, \sigma_k\} = (c_1^2 + c_2^2 + c_3^2) I.
$$

Since $I \ne 0$, $(c_1^2 + c_2^2 + c_3^2) I = I$ holds if and only if $c_1^2 + c_2^2 + c_3^2 = 1$. When $c_1^2 + c_2^2 + c_3^2 = 1$, any eigenvalue $\lambda$ of $M$ satisfies $\lambda^2 = 1$ (from $M^2 v = v$), so $\lambda \in \{+1, -1\}$; moreover, $\mathrm{Tr}(M) = \sum_{j=1}^3 c_j \mathrm{Tr}(\sigma_j) = 0$ equals the sum of the two eigenvalues of $M$, forcing one eigenvalue $+1$ and one eigenvalue $-1$. $\square$
:::

**Exercise 2 (Pauli Basis Expansion and Hilbert–Schmidt Parseval Formula).** Use the coefficient formula $c_\mu = \frac{1}{2}\mathrm{Tr}(\sigma_\mu A)$ to find the unique Pauli expansion of $A = \begin{pmatrix} 0 & 2 \\ 2 & 0 \end{pmatrix}$ and of $B = \begin{pmatrix} 3 & 1 - i \\ 1 + i & -1 \end{pmatrix}$, verifying directly that both satisfy $c_\mu \in \mathbb{R}$. In addition, prove that for any $A = \sum_{\mu=0}^3 a_\mu \sigma_\mu$ and $B = \sum_{\mu=0}^3 b_\mu \sigma_\mu$ in $\mathbb{C}^{2\times 2}$,

$$
\langle A, B \rangle_{\mathrm{HS}} = \mathrm{Tr}(A^\dagger B) = 2\sum_{\mu=0}^3 \overline{a_\mu} b_\mu.
$$

:::hint
Compute each $\mathrm{Tr}(\sigma_\mu A)$ and $\mathrm{Tr}(\sigma_\mu B)$ explicitly, then use the orthogonality relation $\mathrm{Tr}(\sigma_\mu^\dagger \sigma_\nu) = 2\delta_{\mu\nu}$ and conjugate-linearity of $A \mapsto A^\dagger$ to derive the Parseval formula.
:::

:::solution
**Formal Proof.**

For $A = \begin{pmatrix} 0 & 2 \\ 2 & 0 \end{pmatrix}$:
- $c_0 = \frac{1}{2}\mathrm{Tr}(I A) = \frac{1}{2}(0 + 0) = 0$.
- $c_1 = \frac{1}{2}\mathrm{Tr}(X A) = \frac{1}{2}\mathrm{Tr}\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix} = 2$.
- $c_2 = \frac{1}{2}\mathrm{Tr}(Y A) = \frac{1}{2}\mathrm{Tr}\begin{pmatrix} -2i & 0 \\ 0 & 2i \end{pmatrix} = 0$.
- $c_3 = \frac{1}{2}\mathrm{Tr}(Z A) = \frac{1}{2}\mathrm{Tr}\begin{pmatrix} 0 & 2 \\ -2 & 0 \end{pmatrix} = 0$.

Hence $A = 2 X$, with $c_1 = 2 \in \mathbb{R}$ and $c_0 = c_2 = c_3 = 0 \in \mathbb{R}$ (consistent with $A^\dagger = A$).

For $B = \begin{pmatrix} 3 & 1 - i \\ 1 + i & -1 \end{pmatrix}$:
- $d_0 = \frac{1}{2}\mathrm{Tr}(I B) = \frac{1}{2}(3 - 1) = 1$.
- $d_1 = \frac{1}{2}\mathrm{Tr}(X B) = \frac{1}{2}\bigl((1+i) + (1-i)\bigr) = 1$.
- $d_2 = \frac{1}{2}\mathrm{Tr}(Y B) = \frac{1}{2}\bigl(-i(1+i) + i(1-i)\bigr) = \frac{1}{2}(1 - i + 1 + i) = 1$.
- $d_3 = \frac{1}{2}\mathrm{Tr}(Z B) = \frac{1}{2}(3 - (-1)) = 2$.

Hence $B = I + X + Y + 2Z$, again with all real coefficients (consistent with $B^\dagger = B$).

Finally, for arbitrary $A = \sum_{\mu=0}^3 a_\mu \sigma_\mu$ and $B = \sum_{\nu=0}^3 b_\nu \sigma_\nu$ in $\mathbb{C}^{2\times 2}$, taking the adjoint gives $A^\dagger = \sum_{\mu=0}^3 \overline{a_\mu}\sigma_\mu^\dagger$. By bilinearity of matrix multiplication, linearity of the trace, and $\mathrm{Tr}(\sigma_\mu^\dagger \sigma_\nu) = 2\delta_{\mu\nu}$,

$$
\langle A, B \rangle_{\mathrm{HS}} = \mathrm{Tr}(A^\dagger B) = \sum_{\mu=0}^3 \sum_{\nu=0}^3 \overline{a_\mu} b_\nu \mathrm{Tr}(\sigma_\mu^\dagger \sigma_\nu) = \sum_{\mu=0}^3 \sum_{\nu=0}^3 \overline{a_\mu} b_\nu (2\delta_{\mu\nu}) = 2\sum_{\mu=0}^3 \overline{a_\mu} b_\mu.
$$

Hence the Pauli basis is orthogonal with constant squared norm $2$ for every basis matrix. $\square$
:::

**Exercise 3 (Triple Pauli Trace Tensor $\mathrm{Tr}(\sigma_j \sigma_k \sigma_l)$).** Using the Pauli multiplication formula $\sigma_j \sigma_k = \delta_{jk} I + i\sum_{m=1}^3 \epsilon_{jkm} \sigma_m$ and trace orthogonality $\mathrm{Tr}(\sigma_m^\dagger \sigma_l) = 2\delta_{ml}$, prove that for all indices $j, k, l \in \{1, 2, 3\}$,

$$
\mathrm{Tr}(\sigma_j \sigma_k \sigma_l) = 2i\,\epsilon_{jkl}.
$$

Deduce that $\mathrm{Tr}(XYZ) = 2i$ (which is an algebraic matrix invariant independent of any quantum state $\rho$), and evaluate $\mathrm{Tr}(\rho X Y Z)$ for the maximally mixed state $\rho = \frac{1}{2}I$.

:::hint
Multiply $\sigma_j \sigma_k = \delta_{jk}I + i\sum_{m=1}^3 \epsilon_{jkm}\sigma_m$ on the right by $\sigma_l$, take the trace using $\mathrm{Tr}(\sigma_l) = 0$ and $\mathrm{Tr}(\sigma_m \sigma_l) = 2\delta_{ml}$, and specialize to $(j, k, l) = (1, 2, 3)$.
:::

:::solution
**Formal Proof.**

For any $j, k, l \in \{1, 2, 3\}$, substituting $\sigma_j \sigma_k = \delta_{jk} I + i\sum_{m=1}^3 \epsilon_{jkm}\sigma_m$ yields

$$
\sigma_j \sigma_k \sigma_l = \delta_{jk} \sigma_l + i\sum_{m=1}^3 \epsilon_{jkm} \sigma_m \sigma_l.
$$

Taking the trace and using linearity together with $\mathrm{Tr}(\sigma_l) = 0$ and $\mathrm{Tr}(\sigma_m \sigma_l) = \mathrm{Tr}(\sigma_m^\dagger \sigma_l) = 2\delta_{ml}$ gives

$$
\mathrm{Tr}(\sigma_j \sigma_k \sigma_l) = \delta_{jk}\mathrm{Tr}(\sigma_l) + i\sum_{m=1}^3 \epsilon_{jkm}\mathrm{Tr}(\sigma_m \sigma_l) = i\sum_{m=1}^3 \epsilon_{jkm}(2\delta_{ml}) = 2i\,\epsilon_{jkl}.
$$

Setting $(j, k, l) = (1, 2, 3)$ (where $(\sigma_1, \sigma_2, \sigma_3) = (X, Y, Z)$ and $\epsilon_{123} = +1$), we obtain $\mathrm{Tr}(XYZ) = 2i$ (equivalently, $XYZ = (iZ)Z = i I$, whose trace is $i\mathrm{Tr}(I) = 2i$). Because $\mathrm{Tr}(XYZ)$ is a matrix trace, it does not depend on any state $\rho$; for the maximally mixed state $\rho = \frac{1}{2}I$, linearity gives $\mathrm{Tr}(\rho XYZ) = \frac{1}{2}\mathrm{Tr}(XYZ) = i$. $\square$
:::`
  },

  'L16-n-qubit-pauli-strings': {
    lemmaSection: String.raw`### Supporting Lemma: Centralizer Index and Commutator Subgroup of $\mathcal{P}_n$

Although $\mathcal{P}_n$ is non-abelian for every $n \ge 1$, its non-central elements behave in a tightly structured way: every non-central Pauli operator commutes with exactly half of $\mathcal{P}_n$ and anticommutes with the other half, and every group commutator in $\mathcal{P}_n$ collapses to $\pm I^{\otimes n}$.

:::lemma Half-Commutation Law and Commutator Subgroup of $\mathcal{P}_n$

Let $n \ge 1$.

1. For every non-central element $A \in \mathcal{P}_n \setminus Z(\mathcal{P}_n)$, define its centralizer $C_{\mathcal{P}_n}(A) = \{ B \in \mathcal{P}_n : AB = BA \}$ and its anticommutant $\mathcal{A}(A) = \{ B \in \mathcal{P}_n : AB = -BA \}$. Then $C_{\mathcal{P}_n}(A)$ is a subgroup of $\mathcal{P}_n$ of index $2$, $\mathcal{P}_n = C_{\mathcal{P}_n}(A) \sqcup \mathcal{A}(A)$, and

$$
|C_{\mathcal{P}_n}(A)| = |\mathcal{A}(A)| = \frac{1}{2}|\mathcal{P}_n| = 2^{2n+1}.
$$

2. The commutator subgroup $[\mathcal{P}_n, \mathcal{P}_n] = \langle A B A^{-1} B^{-1} : A, B \in \mathcal{P}_n \rangle$ equals $\{I^{\otimes n}, -I^{\otimes n}\}$.

:::proof

**Part 1.** Write $A = i^\tau \bigotimes_{j=1}^n P_j \in \mathcal{P}_n \setminus Z(\mathcal{P}_n)$. For every $B = i^{\tau'} \bigotimes_{j=1}^n Q_j \in \mathcal{P}_n$, each single-qubit factor satisfies $P_j Q_j = (-1)^{s_j} Q_j P_j$ where $s_j = 1$ if $P_j, Q_j \in \{X, Y, Z\}$ with $P_j \ne Q_j$, and $s_j = 0$ otherwise. Multiplying across the $n$ tensor positions yields $AB = (-1)^k BA$ with $k = \sum_{j=1}^n s_j$, so every $B \in \mathcal{P}_n$ belongs to either $C_{\mathcal{P}_n}(A)$ or $\mathcal{A}(A)$. Because $BA$ is unitary and nonzero, $BA \ne -BA$, so $C_{\mathcal{P}_n}(A) \cap \mathcal{A}(A) = \emptyset$.

Define $\chi_A : \mathcal{P}_n \to \{+1, -1\}$ by $A B = \chi_A(B) B A$. For any $B, C \in \mathcal{P}_n$, associativity gives

$$
A(BC) = (AB)C = \chi_A(B) B (AC) = \chi_A(B)\chi_A(C) (BC)A.
$$

Cancelling the invertible unitary matrix $(BC)A$ on the right shows $\chi_A(BC) = \chi_A(B)\chi_A(C)$, so $\chi_A$ is a group homomorphism with $\ker(\chi_A) = C_{\mathcal{P}_n}(A)$ and $\chi_A^{-1}(-1) = \mathcal{A}(A)$.

Since $A \notin Z(\mathcal{P}_n)$, $A$ cannot be a scalar multiple of $I^{\otimes n}$, so there exists a wire $m \in \{1, \dots, n\}$ with $P_m \ne I$. Choosing $Q_m = Z$ if $P_m \in \{X, Y\}$ and $Q_m = X$ if $P_m = Z$, the local operator $B_0 = I^{\otimes (m-1)} \otimes Q_m \otimes I^{\otimes (n-m)} \in \mathcal{P}_n$ differs from $A$ in nonidentity factors at wire $m$ alone, giving $A B_0 = -B_0 A$, i.e., $\chi_A(B_0) = -1$. Then left multiplication $C \mapsto B_0 C$ maps $C_{\mathcal{P}_n}(A)$ into $\mathcal{A}(A)$ (since $\chi_A(B_0 C) = -1 \cdot 1 = -1$) and has inverse $B \mapsto B_0^{-1} B$ (since $\chi_A(B_0^{-1} B) = (-1)^{-1}(-1) = +1$). Thus $|C_{\mathcal{P}_n}(A)| = |\mathcal{A}(A)|$, and since $|\mathcal{P}_n| = 4^{n+1} = 2^{2n+2}$, both sets have cardinality $2^{2n+1}$.

**Part 2.** For any $A, B \in \mathcal{P}_n$, either $AB = BA$ or $AB = -BA$, so $A B A^{-1} B^{-1} = (\pm B A) A^{-1} B^{-1} = \pm I^{\otimes n}$. Since $\{I^{\otimes n}, -I^{\otimes n}\}$ is already a subgroup of $\mathcal{P}_n$, $[\mathcal{P}_n, \mathcal{P}_n] \subseteq \{I^{\otimes n}, -I^{\otimes n}\}$. For $n \ge 1$, choosing $A = X \otimes I^{\otimes(n-1)}$ and $B = Z \otimes I^{\otimes(n-1)}$ yields $ABA^{-1}B^{-1} = -I^{\otimes n}$, and choosing $A = B = I^{\otimes n}$ yields $I^{\otimes n}$. Hence $[\mathcal{P}_n, \mathcal{P}_n] = \{I^{\otimes n}, -I^{\otimes n}\}$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Exact Order and Trace Orthogonality of $\mathcal{P}_3$).** Prove from the definition of $\mathcal{P}_3$ that $|\mathcal{P}_3| = 4^4 = 256$. Specifically, prove tensor-product trace multiplicativity $\mathrm{Tr}(M_1 \otimes M_2 \otimes M_3) = \mathrm{Tr}(M_1)\mathrm{Tr}(M_2)\mathrm{Tr}(M_3)$ for $M_1, M_2, M_3 \in \mathbb{C}^{2 \times 2}$, and use single-qubit trace orthogonality $\mathrm{Tr}(P^\dagger Q) = 2\delta_{PQ}$ to prove that distinct $4$-tuples $(\tau, P_1, P_2, P_3) \in \mathbb{Z}_4 \times \{I, X, Y, Z\}^3$ define distinct matrices in $\mathcal{P}_3$.

:::hint
Express the diagonal entries of $M_1 \otimes M_2 \otimes M_3$ in the computational basis $\{|b_1 b_2 b_3\rangle : b_1, b_2, b_3 \in \{0, 1\}\}$, factor the triple sum, and multiply $i^\tau (P_1 \otimes P_2 \otimes P_3) = i^{\tau'} (Q_1 \otimes Q_2 \otimes Q_3)$ on the left by $(P_1 \otimes P_2 \otimes P_3)^\dagger$ before taking the trace.
:::

:::solution
**Formal Proof.**

In the computational basis $\{|b_1 b_2 b_3\rangle : b_1, b_2, b_3 \in \{0, 1\}\}$ of $(\mathbb{C}^2)^{\otimes 3}$, the diagonal entry of $M_1 \otimes M_2 \otimes M_3$ at $|b_1 b_2 b_3\rangle$ is $(M_1)_{b_1, b_1}(M_2)_{b_2, b_2}(M_3)_{b_3, b_3}$. Summing over $b_1, b_2, b_3 \in \{0, 1\}$ factors as

$$
\mathrm{Tr}(M_1 \otimes M_2 \otimes M_3) = \sum_{b_1, b_2, b_3 \in \{0,1\}} (M_1)_{b_1, b_1}(M_2)_{b_2, b_2}(M_3)_{b_3, b_3} = \prod_{j=1}^3 \sum_{b_j \in \{0,1\}} (M_j)_{b_j, b_j} = \mathrm{Tr}(M_1)\mathrm{Tr}(M_2)\mathrm{Tr}(M_3).
$$

Now suppose $i^\tau (P_1 \otimes P_2 \otimes P_3) = i^{\tau'} (Q_1 \otimes Q_2 \otimes Q_3)$ for $\tau, \tau' \in \{0, 1, 2, 3\}$ and $P_j, Q_j \in \{I, X, Y, Z\}$. Multiplying both sides on the left by $(P_1 \otimes P_2 \otimes P_3)^\dagger = P_1^\dagger \otimes P_2^\dagger \otimes P_3^\dagger$ and taking the trace via multiplicativity and $(A_1 \otimes A_2 \otimes A_3)(B_1 \otimes B_2 \otimes B_3) = (A_1 B_1) \otimes (A_2 B_2) \otimes (A_3 B_3)$ gives

$$
i^\tau \prod_{j=1}^3 \mathrm{Tr}(P_j^\dagger P_j) = i^{\tau'} \prod_{j=1}^3 \mathrm{Tr}(P_j^\dagger Q_j).
$$

Since $\mathrm{Tr}(P_j^\dagger Q_j) = 2\delta_{P_j, Q_j}$ for $P_j, Q_j \in \{I, X, Y, Z\}$, the left-hand side equals $8 i^\tau \ne 0$, while the right-hand side equals $8 i^{\tau'} \delta_{P_1, Q_1}\delta_{P_2, Q_2}\delta_{P_3, Q_3}$. Hence every Kronecker delta must equal $1$, forcing $(P_1, P_2, P_3) = (Q_1, Q_2, Q_3)$, and then $8 i^\tau = 8 i^{\tau'}$ forces $i^\tau = i^{\tau'}$, so $\tau = \tau'$ in $\{0, 1, 2, 3\}$. Thus the $4 \cdot 4^3 = 256$ tuples parameterize $256$ distinct matrices, giving $|\mathcal{P}_3| = 256$. $\square$
:::

**Exercise 2 (Coordinatewise Commutation Analysis of $P_A = X \otimes Z \otimes I$ and $P_B = Y \otimes Y \otimes Z$).** Determine whether $P_A = X \otimes Z \otimes I$ and $P_B = Y \otimes Y \otimes Z$ commute or anticommute by evaluating the single-qubit sign $s_j \in \{0, 1\}$ ($P_j Q_j = (-1)^{s_j} Q_j P_j$) at each coordinate $j \in \{1, 2, 3\}$, and compute both products $P_A P_B$ and $P_B P_A$ explicitly in $\mathcal{P}_3$.

:::hint
Compute $XY$ vs $YX$ on wire $1$, $ZY$ vs $YZ$ on wire $2$, and $IZ$ vs $ZI$ on wire $3$, then count how many wires give $s_j = 1$.
:::

:::solution
**Formal Proof.**

Evaluate the single-qubit product and commutation sign on each wire $j \in \{1, 2, 3\}$:
1. **Wire $1$:** $P_1 = X$ and $Q_1 = Y$ are distinct nonidentity Paulis, with $XY = iZ$ and $YX = -iZ = -XY$, so $s_1 = 1$.
2. **Wire $2$:** $P_2 = Z$ and $Q_2 = Y$ are distinct nonidentity Paulis, with $ZY = -iX$ and $YZ = iX = -ZY$, so $s_2 = 1$.
3. **Wire $3$:** $P_3 = I$ and $Q_3 = Z$ satisfy $IZ = Z = ZI$, so $s_3 = 0$.

Counting the anticommuting coordinates gives $k = s_1 + s_2 + s_3 = 1 + 1 + 0 = 2$, so by the commutation relation $P_A P_B = (-1)^k P_B P_A = (-1)^2 P_B P_A = P_B P_A$; hence $P_A$ and $P_B$ commute.

Multiplying factor by factor directly confirms equality:

$$
P_A P_B = (XY) \otimes (ZY) \otimes (IZ) = (iZ) \otimes (-iX) \otimes Z = (-i^2)(Z \otimes X \otimes Z) = Z \otimes X \otimes Z,
$$

$$
P_B P_A = (YX) \otimes (YZ) \otimes (ZI) = (-iZ) \otimes (iX) \otimes Z = (-i^2)(Z \otimes X \otimes Z) = Z \otimes X \otimes Z.
$$

Thus $P_A P_B = P_B P_A = Z \otimes X \otimes Z$, confirming commutation directly. $\square$
:::

**Exercise 3 (Element Orders and an Alternative Proof that $\mathcal{P}_n / Z(\mathcal{P}_n)$ is Abelian).** Let $A = i^\tau \bigotimes_{j=1}^n P_j \in \mathcal{P}_n$ with $\tau \in \{0, 1, 2, 3\}$ and $P_j \in \{I, X, Y, Z\}$.

1. Prove that $A^2 = (-1)^\tau I^{\otimes n}$, and classify the multiplicative order of $A$ according to $\tau$ and whether $A \in Z(\mathcal{P}_n)$.
2. Deduce that $[A]^2 = [I^{\otimes n}]$ for every coset $[A] \in \mathcal{P}_n / Z(\mathcal{P}_n)$, and prove that any group $G$ satisfying $g^2 = e$ for all $g \in G$ is necessarily abelian.

:::hint
For Part 1, use $P_j^2 = I$ for every $P_j \in \{I, X, Y, Z\}$ and $i^{2\tau} = (-1)^\tau$. For Part 2, apply $(gh)^2 = e$ (or $g = g^{-1}$) in an abstract group $G$.
:::

:::solution
**Formal Proof.**

**Part 1.** Since $P_j^2 = I$ for every $P_j \in \{I, X, Y, Z\}$, tensor-product multiplicativity gives

$$
A^2 = (i^\tau)^2 \bigotimes_{j=1}^n P_j^2 = (i^2)^\tau \bigotimes_{j=1}^n I = (-1)^\tau I^{\otimes n}.
$$

- If $\tau \in \{0, 2\}$, then $(-1)^\tau = +1$, so $A^2 = I^{\otimes n}$. Hence $A$ has order $1$ when $A = I^{\otimes n}$ ($\tau = 0$ and all $P_j = I$), and order $2$ otherwise (including $-I^{\otimes n}$ and all unsigned nonidentity Hermitian strings).
- If $\tau \in \{1, 3\}$, then $(-1)^\tau = -1$, so $A^2 = -I^{\otimes n} \ne I^{\otimes n}$ while $A^4 = (A^2)^2 = (-I^{\otimes n})^2 = I^{\otimes n}$. Thus $A$ has order $4$ (including $\pm i I^{\otimes n}$).

**Part 2.** Passing to the quotient $\mathcal{P}_n / Z(\mathcal{P}_n)$ and noting that $(-1)^\tau I^{\otimes n} \in Z(\mathcal{P}_n)$, we have

$$
[A]^2 = [A^2] = [(-1)^\tau I^{\otimes n}] = [I^{\otimes n}].
$$

Now let $G$ be any group with identity $e$ such that $g^2 = e$ for all $g \in G$. Then every $g \in G$ equals its own inverse ($g = g^{-1}$). Consequently, for all $g, h \in G$, applying this to the product $gh \in G$ gives

$$
g h = (g h)^{-1} = h^{-1} g^{-1} = h g,
$$

so $G$ is abelian. Applying this to $G = \mathcal{P}_n / Z(\mathcal{P}_n)$ gives an independent proof that $\mathcal{P}_n / Z(\mathcal{P}_n)$ is abelian. $\square$
:::`
  },

  'L17-binary-symplectic-encoding': {
    lemmaSection: String.raw`### Supporting Lemma: $Y$-Wire Hamming Weight and Raw Phase Parity

Translating between standard signed Pauli strings $i^r \bigotimes_{q=0}^{n-1} P_q$ and raw Pauli encodings $P_{\mathrm{raw}}(x, z, \tau) = i^\tau R(x, z)$ shifts the phase exponent by the number of $Y$-positions. The next lemma expresses this $Y$-count directly on packed $64$-bit words via bitwise AND and characterizes Hermiticity purely in terms of the raw phase parity.

:::lemma Raw Phase Conversion, Bitwise $Y$-Count, and Hermiticity Criterion

Let $1 \le n \le 64$, and label wires from $q = n - 1$ (leftmost) down to $q = 0$ (rightmost), with $R(x, z) = \bigotimes_{q=n-1}^0 (X^{x_q} Z^{z_q})$ and packed words $\texttt{x\_bits} = \beta_n(x)$, $\texttt{z\_bits} = \beta_n(z)$. For any $A = i^r \bigotimes_{q=n-1}^0 P_q \in \mathcal{P}_n$ with $r \in \mathbb{Z}_4$ and $P_q \in \{I, X, Y, Z\}$, define $w_Y(x, z) = \sum_{q=0}^{n-1} x_q z_q$ as the number of wires carrying $Y$. Then:

1. With $(x_q, z_q)$ assigned via $I \mapsto (0,0)$, $X \mapsto (1,0)$, $Z \mapsto (0,1)$, and $Y \mapsto (1,1)$, the raw phase exponent $\tau_{\mathrm{raw}} \in \mathbb{Z}_4$ satisfying $A = P_{\mathrm{raw}}(x, z, \tau_{\mathrm{raw}})$ is

$$
\tau_{\mathrm{raw}} \equiv r + w_Y(x, z) \pmod 4.
$$

2. Letting $\mathbin{\&}$ denote bitwise AND on $64$-bit unsigned words, $\texttt{x\_bits} \mathbin{\&} \texttt{z\_bits} = \beta_n(x_0 z_0, \dots, x_{n-1} z_{n-1})$, so $w_Y(x, z) = \operatorname{popcount}(\texttt{x\_bits} \mathbin{\&} \texttt{z\_bits})$.
3. $P_{\mathrm{raw}}(x, z, \tau_{\mathrm{raw}})$ is Hermitian if and only if $\tau_{\mathrm{raw}} \equiv w_Y(x, z) \pmod 2$.

:::proof

**Part 1.** On a single wire $q$, check all four possibilities for $(x_q, z_q) \in \mathbb{F}_2^2$:
- $(0, 0)$: $i^{0\cdot 0} X^0 Z^0 = I = P_q$.
- $(1, 0)$: $i^{1\cdot 0} X^1 Z^0 = X = P_q$.
- $(0, 1)$: $i^{0\cdot 1} X^0 Z^1 = Z = P_q$.
- $(1, 1)$: $i^{1\cdot 1} X^1 Z^1 = iXZ = i(-iY) = Y = P_q$.

Hence $P_q = i^{x_q z_q} X^{x_q} Z^{z_q}$ in every case. Substituting into $A$ and factoring out all powers of $i$ gives

$$
A = i^r \bigotimes_{q=n-1}^0 \bigl(i^{x_q z_q} X^{x_q} Z^{z_q}\bigr) = i^{r + \sum_{q=0}^{n-1} x_q z_q} \bigotimes_{q=n-1}^0 \bigl(X^{x_q} Z^{z_q}\bigr) = i^{r + w_Y(x, z)} R(x, z).
$$

Because $i^4 = 1$, reducing $r + w_Y(x, z)$ modulo $4$ yields $\tau_{\mathrm{raw}} \equiv r + w_Y(x, z) \pmod 4$.

**Part 2.** By definition of bitwise AND on $64$-bit unsigned binary words, bit $q$ ($0 \le q < n$) of $\texttt{x\_bits} \mathbin{\&} \texttt{z\_bits}$ equals $1$ if and only if bit $q$ of $\texttt{x\_bits}$ is $1$ and bit $q$ of $\texttt{z\_bits}$ is $1$, i.e., it equals $x_q z_q \in \{0, 1\}$, while all bits $q \ge n$ are $0 \mathbin{\&} 0 = 0$. Therefore

$$
\texttt{x\_bits} \mathbin{\&} \texttt{z\_bits} = \sum_{q=0}^{n-1} (x_q z_q) 2^q = \beta_n(x_0 z_0, \dots, x_{n-1} z_{n-1}).
$$

Since $\operatorname{popcount}$ sums the bits equal to $1$ in the word, $\operatorname{popcount}(\texttt{x\_bits} \mathbin{\&} \texttt{z\_bits}) = \sum_{q=0}^{n-1} x_q z_q = w_Y(x, z)$.

**Part 3.** On wire $q$, $X^\dagger = X$, $Z^\dagger = Z$, and $Z X = -X Z$ imply $(X^{x_q} Z^{z_q})^\dagger = Z^{z_q} X^{x_q} = (-1)^{x_q z_q} X^{x_q} Z^{z_q}$. Multiplying across all $n$ tensor wires gives

$$
R(x, z)^\dagger = (-1)^{\sum_{q=0}^{n-1} x_q z_q} R(x, z) = i^{2 w_Y(x, z)} R(x, z).
$$

Taking the adjoint of $P_{\mathrm{raw}}(x, z, \tau_{\mathrm{raw}}) = i^{\tau_{\mathrm{raw}}} R(x, z)$ gives

$$
P_{\mathrm{raw}}(x, z, \tau_{\mathrm{raw}})^\dagger = i^{-\tau_{\mathrm{raw}} + 2 w_Y(x, z)} R(x, z).
$$

Because $R(x, z)$ is unitary and nonzero, $P_{\mathrm{raw}}(x, z, \tau_{\mathrm{raw}})^\dagger = P_{\mathrm{raw}}(x, z, \tau_{\mathrm{raw}})$ holds if and only if $i^{-\tau_{\mathrm{raw}} + 2 w_Y(x, z)} = i^{\tau_{\mathrm{raw}}}$, i.e., $2\tau_{\mathrm{raw}} \equiv 2 w_Y(x, z) \pmod 4$, which simplifies by dividing the congruence and modulus by $2$ to $\tau_{\mathrm{raw}} \equiv w_Y(x, z) \pmod 2$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Packed Bitboard Encoding of $P = Z \otimes X \otimes Y \otimes I$).** Using MSB-to-LSB wire indexing ($q = 3$ leftmost down to $q = 0$ rightmost), determine the binary vectors $x = (x_3, x_2, x_1, x_0)$ and $z = (z_3, z_2, z_1, z_0)$, the packed integer values $\texttt{x\_bits} = \beta_4(x)$ and $\texttt{z\_bits} = \beta_4(z)$, and the raw phase $\tau_{\mathrm{raw}} \in \mathbb{Z}_4$ representing $P = Z \otimes X \otimes Y \otimes I$. Prove directly that $i^{\tau_{\mathrm{raw}}} R(x, z) = P$, and prove that $\texttt{x\_bits} \mathbin{\oplus_{\mathrm{bit}}} \texttt{z\_bits} = \texttt{0b1100} = 12$ identifies precisely the wires carrying $X$ or $Z$.

:::hint
Encode each factor from $q=3$ down to $q=0$ using $Z \mapsto (0,1)$, $X \mapsto (1,0)$, $Y \mapsto (1,1)$ with factor $i$, and $I \mapsto (0,0)$. Then compute $\beta_4(x) = \sum_{q=0}^3 x_q 2^q$ and $\beta_4(z) = \sum_{q=0}^3 z_q 2^q$, and evaluate their bitwise XOR.
:::

:::solution
**Formal Proof.**

Indexing the four factors of $P = Z \otimes X \otimes Y \otimes I$ from $q = 3$ (leftmost) to $q = 0$ (rightmost) gives:
- $q = 3$: $Z = X^0 Z^1$, so $(x_3, z_3) = (0, 1)$.
- $q = 2$: $X = X^1 Z^0$, so $(x_2, z_2) = (1, 0)$.
- $q = 1$: $Y = i X^1 Z^1$, so $(x_1, z_1) = (1, 1)$.
- $q = 0$: $I = X^0 Z^0$, so $(x_0, z_0) = (0, 0)$.

Hence $x = (0, 1, 1, 0)$ (binary $\texttt{0b0110}$) and $z = (1, 0, 1, 0)$ (binary $\texttt{0b1010}$), giving

$$
\texttt{x\_bits} = \beta_4(x) = 0\cdot 2^3 + 1\cdot 2^2 + 1\cdot 2^1 + 0\cdot 2^0 = 6,
$$

$$
\texttt{z\_bits} = \beta_4(z) = 1\cdot 2^3 + 0\cdot 2^2 + 1\cdot 2^1 + 0\cdot 2^0 = 10.
$$

There is $w_Y = \sum_{q=0}^3 x_q z_q = 1$ wire carrying $Y$ ($q = 1$), and the overall sign is $+1$ ($r = 0$), so $\tau_{\mathrm{raw}} = 1$. Verifying directly,

$$
i^{\tau_{\mathrm{raw}}} R(x, z) = i^1 \bigl((X^0 Z^1) \otimes (X^1 Z^0) \otimes (X^1 Z^1) \otimes (X^0 Z^0)\bigr) = Z \otimes X \otimes (iXZ) \otimes I = Z \otimes X \otimes Y \otimes I = P.
$$

Finally, taking the bitwise XOR yields $\beta_4(x \oplus z) = \texttt{0b0110} \mathbin{\oplus_{\mathrm{bit}}} \texttt{0b1010} = \texttt{0b1100} = 1\cdot 2^3 + 1\cdot 2^2 = 12$. Bit $q$ of $x \oplus z$ equals $x_q \oplus z_q = 1$ if and only if $(x_q, z_q) \in \{(1, 0), (0, 1)\}$, i.e., if and only if wire $q$ carries $X$ or $Z$ ($q \in \{2, 3\}$), while wires carrying $I$ or $Y$ have $(x_q, z_q) \in \{(0, 0), (1, 1)\}$ and yield $0$ ($q \in \{0, 1\}$). $\square$
:::

**Exercise 2 (Decoding Bitboards and Bit-Mask Characterization of Pauli Support).** With MSB-to-LSB wire ordering ($q = 2$ leftmost, $q = 0$ rightmost) on $n = 3$ qubits, consider $(x_2, x_1, x_0) = (1, 0, 1)$ and $(z_2, z_1, z_0) = (1, 1, 0)$.

1. Compute the packed words $\texttt{x\_bits}$ and $\texttt{z\_bits}$, express $R(x, z)$ as a signed Pauli tensor product, and find the unique raw phase $\tau_{\mathrm{raw}} \in \mathbb{Z}_4$ making $P_{\mathrm{raw}}(x, z, \tau_{\mathrm{raw}})$ Hermitian with positive sign.
2. Prove that for any $1 \le n \le 64$ and any $P_{\mathrm{raw}}(x, z, \tau) \in \mathcal{P}_n$, bit $q$ ($0 \le q < n$) of the bitwise OR word $\texttt{x\_bits} \mathbin{|} \texttt{z\_bits}$ equals $1$ if and only if wire $q$ carries a nonidentity factor ($X, Y,$ or $Z$).

:::hint
Recall that $(x_q, z_q) = (1, 1)$ gives $X Z = -i Y$ in $R(x, z)$. For Part 2, compare $x_q \lor z_q = 0$ against $(x_q, z_q) = (0, 0)$.
:::

:::solution
**Formal Proof.**

**Part 1.** Computing the packed words for $n = 3$ gives

$$
\texttt{x\_bits} = 1\cdot 2^2 + 0\cdot 2^1 + 1\cdot 2^0 = 5, \qquad \texttt{z\_bits} = 1\cdot 2^2 + 1\cdot 2^1 + 0\cdot 2^0 = 6.
$$

Evaluating $X^{x_q} Z^{z_q}$ on each wire from $q = 2$ down to $q = 0$:
- $q = 2$: $(1, 1) \implies X^1 Z^1 = -i Y$.
- $q = 1$: $(0, 1) \implies X^0 Z^1 = Z$.
- $q = 0$: $(1, 0) \implies X^1 Z^0 = X$.

Therefore $R(x, z) = (-iY) \otimes Z \otimes X = -i (Y \otimes Z \otimes X)$. Multiplying by $i^{\tau_{\mathrm{raw}}}$ with $\tau_{\mathrm{raw}} = 1$ gives $P_{\mathrm{raw}}(x, z, 1) = i(-i)(Y \otimes Z \otimes X) = Y \otimes Z \otimes X$, which is Hermitian with positive sign. (Taking $\tau_{\mathrm{raw}} = 3$ gives $-Y \otimes Z \otimes X$, also Hermitian, whereas $\tau_{\mathrm{raw}} \in \{0, 2\}$ gives anti-Hermitian $\mp i(Y \otimes Z \otimes X)$.)

**Part 2.** In $\texttt{x\_bits} \mathbin{|} \texttt{z\_bits}$, bit $q \ge n$ is $0 \mathbin{|} 0 = 0$, while for $0 \le q < n$, bit $q$ equals $\max(x_q, z_q) \in \{0, 1\}$. Thus bit $q$ equals $0$ if and only if $x_q = 0$ and $z_q = 0$, which corresponds uniquely to $X^0 Z^0 = I$. Equivalently, bit $q$ equals $1$ if and only if $(x_q, z_q) \in \{(1, 0), (0, 1), (1, 1)\}$, meaning wire $q$ carries $X, Z,$ or $Y$. $\square$
:::

**Exercise 3 (Bit Extraction Inverse of $\beta_n$ and Quotient Equality Testing).** Prove that the inverse of the bijection $\beta_n : \mathbb{F}_2^n \to \{0, 1, \dots, 2^n - 1\}$ defined by $\beta_n(b_0, \dots, b_{n-1}) = \sum_{q=0}^{n-1} b_q 2^q$ recovers every coordinate $b_q$ ($0 \le q < n$) via

$$
b_q = \left\lfloor \frac{\beta_n(b)}{2^q} \right\rfloor \bmod 2.
$$

Deduce directly that for any two operators $P_1 = P_{\mathrm{raw}}(x, z, \tau_1)$ and $P_2 = P_{\mathrm{raw}}(x', z', \tau_2)$ in $\mathcal{P}_n$, $[P_1] = [P_2]$ in $\mathcal{P}_n / Z(\mathcal{P}_n)$ if and only if $\bigl(\beta_n(x), \beta_n(z)\bigr) = \bigl(\beta_n(x'), \beta_n(z')\bigr)$.

:::hint
Split the sum $\beta_n(b) = \sum_{r=0}^{q-1} b_r 2^r + b_q 2^q + \sum_{r=q+1}^{n-1} b_r 2^r$ and bound the low-order tail $\sum_{r=0}^{q-1} b_r 2^r < 2^q$ to evaluate $\lfloor \beta_n(b)/2^q \rfloor$.
:::

:::solution
**Formal Proof.**

Fix $q \in \{0, \dots, n-1\}$ and partition the sum $N = \beta_n(b)$ around $2^q$:

$$
\frac{N}{2^q} = \sum_{r=0}^{q-1} b_r 2^{r-q} + b_q + \sum_{r=q+1}^{n-1} b_r 2^{r-q}.
$$

Because $b_r \in \{0, 1\}$, the fractional tail satisfies

$$
0 \le \sum_{r=0}^{q-1} b_r 2^{r-q} \le \sum_{r=0}^{q-1} 2^{r-q} = \frac{1}{2^q}\sum_{r=0}^{q-1} 2^r = \frac{2^q - 1}{2^q} = 1 - \frac{1}{2^q} < 1.
$$

Meanwhile, $K := b_q + 2\sum_{r=q+1}^{n-1} b_r 2^{r-q-1}$ is an integer. Hence $K \le N/2^q < K + 1$, so

$$
\left\lfloor \frac{\beta_n(b)}{2^q} \right\rfloor = b_q + 2\sum_{r=q+1}^{n-1} b_r 2^{r-q-1}.
$$

Reducing modulo $2$ eliminates the second term and leaves $b_q \in \{0, 1\}$, proving $b_q = \lfloor \beta_n(b) / 2^q \rfloor \bmod 2$.

For the quotient characterization, $[P_1] = [P_2]$ in $\mathcal{P}_n / Z(\mathcal{P}_n)$ holds if and only if $P_1 = i^k P_2$ for some $k \in \mathbb{Z}_4$, i.e., $i^{\tau_1} R(x, z) = i^{\tau_2 + k} R(x', z')$. By uniqueness of the raw Pauli representation (and the bijection $\beta_n$), this holds for some $k \in \mathbb{Z}_4$ if and only if $(x, z) = (x', z')$, which holds if and only if $\bigl(\beta_n(x), \beta_n(z)\bigr) = \bigl(\beta_n(x'), \beta_n(z')\bigr)$. $\square$
:::`
  },

  'L18-symplectic-product-commutation': {
    lemmaSection: String.raw`### Supporting Lemma: Symplectic Orthogonal Complements and Isotropic Dimension Bound

Because Pauli commutation reduces to vanishing of the binary symplectic inner product $\langle u, v \rangle_s$, sets of mutually commuting Pauli operators correspond to subspaces on which $\langle \cdot, \cdot \rangle_s$ vanishes identically. The following lemma proves the fundamental dimension law for symplectic orthogonal complements over $\mathbb{F}_2$ and bounds the size of any commuting subspace.

:::lemma Symplectic Orthogonal Complement Dimension and Isotropic Bound

For any $\mathbb{F}_2$-linear subspace $W \subseteq \mathbb{F}_2^{2n}$, define its **symplectic orthogonal complement** by

$$
W^\perp = \left\{ v \in \mathbb{F}_2^{2n} : \langle w, v \rangle_s = 0 \quad \forall\, w \in W \right\},
$$

where $\langle u, v \rangle_s = u^T J v \pmod 2$ with $J = \begin{pmatrix} 0 & I_n \\ I_n & 0 \end{pmatrix}$. Then:

1. $\dim(W) + \dim(W^\perp) = 2n$ and $(W^\perp)^\perp = W$.
2. If $W$ is **isotropic** (meaning $\langle u, v \rangle_s = 0$ for all $u, v \in W$, i.e., $W \subseteq W^\perp$), then $\dim(W) \le n$.

:::proof

**Part 1.** Let $k = \dim(W)$ and choose an $\mathbb{F}_2$-basis $\{w_1, \dots, w_k\}$ of $W$ (if $k = 0$, $W = \{0\}$ and $W^\perp = \mathbb{F}_2^{2n}$, so $0 + 2n = 2n$ and $(W^\perp)^\perp = \{0\}$ holds trivially by nondegeneracy of $\langle \cdot, \cdot \rangle_s$). Assume $k \ge 1$ and define $T : \mathbb{F}_2^{2n} \to \mathbb{F}_2^k$ by

$$
T(v) = \bigl(\langle w_1, v \rangle_s, \dots, \langle w_k, v \rangle_s\bigr) = M v,
$$

where $M \in \mathbb{F}_2^{k \times 2n}$ is the matrix whose $r$-th row is $w_r^T J$. Because $v \mapsto \langle w_r, v \rangle_s$ is $\mathbb{F}_2$-linear, $T$ is an $\mathbb{F}_2$-linear map, and by linearity over the basis $\{w_1, \dots, w_k\}$, $T(v) = 0$ if and only if $\langle w, v \rangle_s = 0$ for all $w \in W$; thus $\ker(T) = W^\perp$.

Next, suppose scalars $c_1, \dots, c_k \in \mathbb{F}_2$ satisfy $\sum_{r=1}^k c_r (w_r^T J) = 0$. Multiplying on the right by $J$ and using $J^2 = \begin{pmatrix} 0 & I_n \\ I_n & 0 \end{pmatrix}^2 = I_{2n}$ yields $\sum_{r=1}^k c_r w_r^T = 0$. Since $\{w_1, \dots, w_k\}$ is linearly independent over $\mathbb{F}_2$, we get $c_1 = \dots = c_k = 0$. Therefore the $k$ rows of $M$ are linearly independent, so $\operatorname{rank}(T) = k = \dim(W)$. Applying the rank–nullity theorem to $T : \mathbb{F}_2^{2n} \to \mathbb{F}_2^k$ yields

$$
\dim(W^\perp) = \dim(\ker T) = 2n - \operatorname{rank}(T) = 2n - \dim(W),
$$

which gives $\dim(W) + \dim(W^\perp) = 2n$.

For the double orthogonal, note that over $\mathbb{F}_2$ the matrix $J$ is symmetric ($J^T = J$), so for any $u, v \in \mathbb{F}_2^{2n}$, $\langle v, u \rangle_s = v^T J u = (v^T J u)^T = u^T J^T v = u^T J v = \langle u, v \rangle_s$. Consequently, every $w \in W$ satisfies $\langle v, w \rangle_s = \langle w, v \rangle_s = 0$ for all $v \in W^\perp$, proving $W \subseteq (W^\perp)^\perp$. Applying the dimension formula twice gives

$$
\dim\bigl((W^\perp)^\perp\bigr) = 2n - \dim(W^\perp) = 2n - \bigl(2n - \dim(W)\bigr) = \dim(W).
$$

Because $W$ is a subspace of $(W^\perp)^\perp$ of equal finite dimension, $(W^\perp)^\perp = W$.

**Part 2.** If $W$ is isotropic, then every $u \in W$ satisfies $\langle w, u \rangle_s = 0$ for all $w \in W$, so $W \subseteq W^\perp$. Taking dimensions and substituting Part 1 gives

$$
\dim(W) \le \dim(W^\perp) = 2n - \dim(W) \implies 2\dim(W) \le 2n \implies \dim(W) \le n.
$$

Hence every isotropic subspace of $\mathbb{F}_2^{2n}$ has dimension at most $n$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Bitboard Symplectic Pairing and Anticommuting Coordinates).** Let $n = 3$ with MSB-to-LSB wire ordering ($q = 2$ leftmost, $q = 0$ rightmost). Consider the two binary symplectic vectors $u = (x \mid z)$ and $v = (a \mid b)$ in $\mathbb{F}_2^6$ whose $3$-bit words are $x = 110_2$, $z = 011_2$ and $a = 101_2$, $b = 110_2$.

1. Write down the raw Pauli operators $R(x, z)$ and $R(a, b)$ (and their Hermitian versions $P(u), P(v)$).
2. Compute $(x \mathbin{\&} b) \mathbin{\oplus} (z \mathbin{\&} a)$ bitwise and evaluate $\langle u, v \rangle_s = \operatorname{popcount}\bigl((x \mathbin{\&} b) \mathbin{\oplus} (z \mathbin{\&} a)\bigr) \bmod 2$.
3. Prove whether $P(u)$ and $P(v)$ commute or anticommute, and verify that the $1$-bits of $(x \mathbin{\&} b) \mathbin{\oplus} (z \mathbin{\&} a)$ identify the exact wire positions $q \in \{0, 1, 2\}$ where $\omega_1\bigl((x_q, z_q), (a_q, b_q)\bigr) = 1$.

:::hint
List the bit pairs $(x_q, z_q)$ and $(a_q, b_q)$ for $q = 2, 1, 0$, apply bitwise AND and XOR directly on the $3$-bit words, and cross-check each bit against $x_q b_q + z_q a_q \pmod 2$.
:::

:::solution
**Formal Proof.**

**Part 1.** Reading the bits from $q = 2$ down to $q = 0$ gives $(x_2, x_1, x_0) = (1, 1, 0)$, $(z_2, z_1, z_0) = (0, 1, 1)$, $(a_2, a_1, a_0) = (1, 0, 1)$, and $(b_2, b_1, b_0) = (1, 1, 0)$. Hence:
- For $u$: $q=2$ is $(1,0) \mapsto X$, $q=1$ is $(1,1) \mapsto XZ = -iY$, $q=0$ is $(0,1) \mapsto Z$, so $R(x, z) = X \otimes (-iY) \otimes Z = -i(X \otimes Y \otimes Z)$ and $P(u) = X \otimes Y \otimes Z$.
- For $v$: $q=2$ is $(1,1) \mapsto XZ = -iY$, $q=1$ is $(0,1) \mapsto Z$, $q=0$ is $(1,0) \mapsto X$, so $R(a, b) = (-iY) \otimes Z \otimes X = -i(Y \otimes Z \otimes X)$ and $P(v) = Y \otimes Z \otimes X$.

**Part 2.** Computing the bitwise operations on $3$-bit words yields

$$
x \mathbin{\&} b = 110_2 \mathbin{\&} 110_2 = 110_2, \qquad z \mathbin{\&} a = 011_2 \mathbin{\&} 101_2 = 001_2,
$$

$$
(x \mathbin{\&} b) \mathbin{\oplus} (z \mathbin{\&} a) = 110_2 \mathbin{\oplus} 001_2 = 111_2.
$$

Thus $\operatorname{popcount}(111_2) = 3$, and reducing modulo $2$ gives $\langle u, v \rangle_s = 3 \bmod 2 = 1$.

**Part 3.** Because $P(u) P(v) = (-1)^{\langle u, v \rangle_s} P(v) P(u) = (-1)^1 P(v) P(u) = -P(v) P(u)$ and $P(v)P(u)$ is unitary (hence nonzero), the two operators anticommute. Evaluating the wirewise symplectic pairing $\omega_1\bigl((x_q, z_q), (a_q, b_q)\bigr) = (x_q b_q + z_q a_q) \bmod 2$ on each coordinate gives:
- $q = 2$: $x_2 b_2 + z_2 a_2 = 1\cdot 1 + 0\cdot 1 = 1$ ($X$ vs $Y$), matching bit $2$ of $111_2$.
- $q = 1$: $x_1 b_1 + z_1 a_1 = 1\cdot 1 + 1\cdot 0 = 1$ ($Y$ vs $Z$), matching bit $1$ of $111_2$.
- $q = 0$: $x_0 b_0 + z_0 a_0 = 0\cdot 0 + 1\cdot 1 = 1$ ($Z$ vs $X$), matching bit $0$ of $111_2$.

Every wire $q \in \{0, 1, 2\}$ is an anticommuting coordinate, in exact agreement with the $1$-bits of $(x \mathbin{\&} b) \mathbin{\oplus} (z \mathbin{\&} a) = 111_2$. $\square$
:::

**Exercise 2 (Maximum Dimension of Commuting Pauli Subspaces).** Suppose $G \subseteq \mathcal{P}_n$ is an abelian (mutually commuting) subgroup whose image in $\mathcal{P}_n / Z(\mathcal{P}_n) \cong \mathbb{F}_2^{2n}$ is the $\mathbb{F}_2$-subspace $W \subseteq \mathbb{F}_2^{2n}$.

1. Prove that $W$ is isotropic with respect to $\langle \cdot, \cdot \rangle_s$, and deduce that $|W| \le 2^n$.
2. Exhibit an explicit $n$-dimensional isotropic subspace $W_Z \subseteq \mathbb{F}_2^{2n}$ attaining the upper bound $|W_Z| = 2^n$ and verify directly that every pair of vectors in $W_Z$ gives commuting Pauli operators.

:::hint
Use $P(u)P(v) = (-1)^{\langle u, v \rangle_s} P(v)P(u)$ for Part 1 along with $\dim(W) + \dim(W^\perp) = 2n$. For Part 2, take all purely $Z$-type vectors $(0 \mid z)$ with $z \in \mathbb{F}_2^n$.
:::

:::solution
**Formal Proof.**

**Part 1.** Let $u, v \in W$. By definition of $W$, there exist scalar phases $i^{\tau_1}, i^{\tau_2} \in Z(\mathcal{P}_n)$ such that $A = i^{\tau_1} P(u) \in G$ and $B = i^{\tau_2} P(v) \in G$. Because $G$ is abelian, $AB = BA$, which implies $P(u) P(v) = P(v) P(u)$ (cancelling $i^{\tau_1 + \tau_2}$). By the fundamental commutation identity, $P(u)P(v) = (-1)^{\langle u, v \rangle_s} P(v)P(u)$; since $P(v)P(u)$ is unitary and nonzero, $(-1)^{\langle u, v \rangle_s} = +1$, forcing $\langle u, v \rangle_s = 0$ in $\mathbb{F}_2$. Thus $W$ is isotropic ($W \subseteq W^\perp$).

Since $\dim(W) + \dim(W^\perp) = 2n$ and $W \subseteq W^\perp$, we have $\dim(W) \le 2n - \dim(W)$, so $\dim(W) \le n$. Because $W$ is a vector space over $\mathbb{F}_2$, $|W| = 2^{\dim(W)} \le 2^n$.

**Part 2.** Define $W_Z = \{ (0 \mid z) : z \in \mathbb{F}_2^n \} \subseteq \mathbb{F}_2^{2n}$. The map $z \mapsto (0 \mid z)$ is an $\mathbb{F}_2$-linear bijection from $\mathbb{F}_2^n$ onto $W_Z$, so $\dim(W_Z) = n$ and $|W_Z| = 2^n$. For any $u = (0 \mid z)$ and $v = (0 \mid b)$ in $W_Z$,

$$
\langle u, v \rangle_s = 0 \cdot b + z \cdot 0 = 0 \pmod 2,
$$

so $W_Z$ is isotropic and all corresponding Pauli operators $P(0, z) = \bigotimes_{j=1}^n Z^{z_j}$ mutually commute. $\square$
:::

**Exercise 3 (Single-Qubit Commutation Characterization via the Symplectic Form).** Let $u = (x, z) \in \mathbb{F}_2^2 \setminus \{(0, 0)\}$ represent a nonidentity single-qubit Pauli label. Prove directly from $\omega_1\bigl((x, z), (a, b)\bigr) = (xb + za) \bmod 2$ that the orthogonal complement $u^\perp = \{ v \in \mathbb{F}_2^2 : \omega_1(u, v) = 0 \}$ is the $1$-dimensional subspace $\{(0, 0), (x, z)\}$, and deduce that two nonidentity single-qubit Pauli matrices commute if and only if they represent the same element of $\mathcal{P}_1 / Z(\mathcal{P}_1)$.

:::hint
Since $(x, z) \ne (0, 0)$, at least one of $x, z \in \mathbb{F}_2$ equals $1$; test the linear equation $xb + za = 0 \pmod 2$ on all $4$ vectors $(a, b) \in \mathbb{F}_2^2$ or solve directly by cases.
:::

:::solution
**Formal Proof.**

First note that $\omega_1(u, u) = (xz + zx) \bmod 2 = (2xz) \bmod 2 = 0$, and $\omega_1\bigl(u, (0, 0)\bigr) = 0$, so $\{(0, 0), (x, z)\} \subseteq u^\perp$. Because $(x, z) \ne (0, 0)$ over $\mathbb{F}_2$, the map $v \mapsto \omega_1(u, v)$ is a nonzero $\mathbb{F}_2$-linear functional $\mathbb{F}_2^2 \to \mathbb{F}_2$: indeed, if $x = 1$, then $\omega_1\bigl((1, z), (0, 1)\bigr) = 1$, while if $z = 1$, then $\omega_1\bigl((x, 1), (1, 0)\bigr) = 1$. Being a nonzero linear map into $\mathbb{F}_2$, it is surjective with $\operatorname{rank} = 1$, so by rank–nullity $\dim(u^\perp) = 2 - 1 = 1$, meaning $|u^\perp| = 2^1 = 2$. Since $\{(0, 0), (x, z)\}$ already consists of two distinct vectors inside $u^\perp$, we conclude $u^\perp = \{(0, 0), (x, z)\}$.

Now let $A, B \in \mathcal{P}_1$ correspond to nonidentity labels $u = (x, z) \ne (0, 0)$ and $v = (a, b) \ne (0, 0)$. By $AB = (-1)^{\omega_1(u, v)} BA$, $A$ and $B$ commute if and only if $\omega_1(u, v) = 0$, i.e., $v \in u^\perp \setminus \{(0, 0)\} = \{u\}$. Since the quotient $\mathcal{P}_1 / Z(\mathcal{P}_1)$ is parameterized bijectively by labels in $\mathbb{F}_2^2$, $A$ and $B$ commute if and only if $[A] = [B]$ in $\mathcal{P}_1 / Z(\mathcal{P}_1)$. $\square$
:::`
  },

  'L19-acquired-phases-hostens-moduli': {
    lemmaSection: String.raw`### Supporting Lemma: Antisymmetry and Commutation Parity of the $g$-Function

Tracking phases in the Hermitian Pauli convention $P(x, z) = i^{|x \cap z|} R(x, z)$ reduces multiplication to summing the wirewise Aaronson–Gottesman function $g$. The following lemma establishes two exact symmetries of $g$: reversing the factor order negates $g$ strictly as an integer, and reducing $g$ modulo $2$ recovers the wirewise symplectic pairing, tying the $g$-sum parity directly to commutation and Hermiticity.

:::lemma Integer Antisymmetry and Modulo-2 Symplectic Congruence of $g$

Let $g : \mathbb{F}_2^2 \times \mathbb{F}_2^2 \to \{-1, 0, 1\}$ be defined by

$$
g(x_1, z_1, x_2, z_2) =
\begin{cases}
0 & \text{if } (x_1, z_1) = (0, 0), \\
z_2 - x_2 & \text{if } (x_1, z_1) = (1, 1), \\
z_2(2x_2 - 1) & \text{if } (x_1, z_1) = (1, 0), \\
x_2(1 - 2z_2) & \text{if } (x_1, z_1) = (0, 1).
\end{cases}
$$

Then for all $(x_1, z_1), (x_2, z_2) \in \mathbb{F}_2^2$:

1. $g(x_1, z_1, x_2, z_2) = -g(x_2, z_2, x_1, z_1)$.
2. $g(x_1, z_1, x_2, z_2) \equiv x_1 z_2 + z_1 x_2 \pmod 2$.

Consequently, for any $x, z, a, b \in \mathbb{F}_2^n$, setting $S = \sum_{j=1}^n g(x_j, z_j, a_j, b_j)$ satisfies

$$
S \equiv \sum_{j=1}^n (x_j b_j + z_j a_j) \pmod 2,
$$

and $P(x, z) P(a, b) = (-1)^S P(a, b) P(x, z)$; in particular, $P(x, z)$ and $P(a, b)$ commute if and only if $S$ is even.

:::proof

**Parts 1 and 2.** We verify both identities across all $16$ pairs in $\mathbb{F}_2^2 \times \mathbb{F}_2^2$:
- **Diagonal pairs $(x_1, z_1) = (x_2, z_2)$:** Evaluating each of the four cases yields $g(0,0,0,0) = 0$, $g(1,1,1,1) = 1 - 1 = 0$, $g(1,0,1,0) = 0(2-1) = 0$, and $g(0,1,0,1) = 0(1-2) = 0$. Hence $g(u, u) = 0 = -g(u, u)$ and $x_1 z_1 + z_1 x_1 = 2x_1 z_1 \equiv 0 \pmod 2$.
- **Identity pairs involving $(0, 0)$:** By definition $g(0, 0, x_2, z_2) = 0$. Conversely, setting $(x_2, z_2) = (0, 0)$ in the other three branches gives $g(1,1,0,0) = 0 - 0 = 0$, $g(1,0,0,0) = 0(-1) = 0$, and $g(0,1,0,0) = 0(1) = 0$. Meanwhile $0\cdot z_2 + 0\cdot x_2 = 0$, matching both identities.
- **Distinct nonzero pairs:** There are three unordered pairs of distinct vectors in $\{(1,0), (0,1), (1,1)\}$:
  - $(1,0)$ and $(0,1)$: $g(1,0,0,1) = 1(0-1) = -1$ and $g(0,1,1,0) = 1(1-0) = +1$, which are negatives of one another and odd, while $1\cdot 1 + 0\cdot 0 = 1 \equiv 1 \pmod 2$.
  - $(1,0)$ and $(1,1)$: $g(1,0,1,1) = 1(2-1) = +1$ and $g(1,1,1,0) = 0 - 1 = -1$, which are negatives of one another and odd, while $1\cdot 1 + 0\cdot 1 = 1 \equiv 1 \pmod 2$.
  - $(0,1)$ and $(1,1)$: $g(0,1,1,1) = 1(1-2) = -1$ and $g(1,1,0,1) = 1 - 0 = +1$, which are negatives of one another and odd, while $0\cdot 1 + 1\cdot 1 = 1 \equiv 1 \pmod 2$.

**Consequences.** Summing Part 2 over $j = 1, \dots, n$ gives $S = \sum_{j=1}^n g(x_j, z_j, a_j, b_j) \equiv \sum_{j=1}^n (x_j b_j + z_j a_j) \pmod 2$. Moreover, summing Part 1 over $j = 1, \dots, n$ gives $\sum_{j=1}^n g(a_j, b_j, x_j, z_j) = -S$. Using the Hermitian multiplication formula $P(x, z)P(a, b) = i^S P(x \oplus a, z \oplus b)$ and $P(a, b)P(x, z) = i^{-S} P(a \oplus x, b \oplus z) = i^{-S} P(x \oplus a, z \oplus b)$, we obtain

$$
P(x, z) P(a, b) = i^{2S} \bigl(i^{-S} P(x \oplus a, z \oplus b)\bigr) = (-1)^S P(a, b) P(x, z).
$$

Because $P(a, b) P(x, z)$ is unitary and nonzero, $P(x, z) P(a, b) = P(a, b) P(x, z)$ holds if and only if $(-1)^S = +1$, i.e., if and only if $S$ is even. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Dual Phase Calculation for $X \cdot Y$).** Compute the product $X \cdot Y$ in $\mathcal{P}_1$ using both:

1. the raw representative formula $\bigl(i^{\tau_1} R(x, z)\bigr)\bigl(i^{\tau_2} R(a, b)\bigr) = i^{\tau_1 + \tau_2 + 2(z \cdot a)} R(x \oplus a, z \oplus b)$, and
2. the Hermitian representative formula with the Aaronson–Gottesman $g$-function.

Prove that both yield $i Z$, and verify explicitly that $g(x, z, a, b) \equiv 2(z \cdot a) + |x \cap z| + |a \cap b| - |(x \oplus a) \cap (z \oplus b)| \pmod 4$.

:::hint
Express $X = i^0 R(1, 0) = i^0 P(1, 0)$ and $Y = i^1 R(1, 1) = i^0 P(1, 1)$, noting that $R(0, 1) = P(0, 1) = Z$.
:::

:::solution
**Formal Proof.**

In the raw ordered representation, $X = X^1 Z^0 = i^0 R(1, 0)$ has $(x, z, \tau_1) = (1, 0, 0)$, and $Y = i X^1 Z^1 = i^1 R(1, 1)$ has $(a, b, \tau_2) = (1, 1, 1)$. Applying the raw multiplication formula with $z \cdot a = 0 \cdot 1 = 0$, $x \oplus a = 1 \oplus 1 = 0$, and $z \oplus b = 0 \oplus 1 = 1$ gives

$$
X \cdot Y = i^{0 + 1 + 2(0)} R(0, 1) = i (X^0 Z^1) = i Z.
$$

In the Hermitian representation, $X = i^0 P(1, 0)$ and $Y = i^0 P(1, 1)$ carry $\tau_{H,1} = \tau_{H,2} = 0$. Evaluating $g(1, 0, 1, 1)$ via the $(1, 0)$ branch gives $g(1, 0, 1, 1) = b(2a - 1) = 1(2\cdot 1 - 1) = 1$. Hence

$$
X \cdot Y = i^{0 + 0 + 1} P(1 \oplus 1, 0 \oplus 1) = i P(0, 1) = i Z.
$$

Finally, $|x \cap z| = 1\cdot 0 = 0$, $|a \cap b| = 1\cdot 1 = 1$, and $|(x \oplus a) \cap (z \oplus b)| = 0\cdot 1 = 0$, so

$$
2(z \cdot a) + |x \cap z| + |a \cap b| - |(x \oplus a) \cap (z \oplus b)| = 2(0) + 0 + 1 - 0 = 1 \equiv g(1, 0, 1, 1) \pmod 4.
$$

Both phase-tracking conventions therefore yield $X \cdot Y = iZ$ and agree modulo $4$. $\square$
:::

**Exercise 2 (Two-Qubit Phase Tracking for $(X \otimes Z) \cdot (Z \otimes X)$).** Compute $(X \otimes Z) \cdot (Z \otimes X)$ by both the raw representative formula and the Hermitian $g$-function formula. Prove that both methods yield $+Y \otimes Y$ (whereas $(X \otimes X) \cdot (Z \otimes Z) = -Y \otimes Y$), and prove directly why $(X \otimes Z) \cdot (Z \otimes X)$ must be Hermitian.

:::hint
Encode $X \otimes Z = R(10, 01) = P(10, 01)$ and $Z \otimes X = R(01, 10) = P(01, 10)$, careful with the conversion $R(11, 11) = i^{-2} P(11, 11) = -Y \otimes Y$ when going from raw to Hermitian output!
:::

:::solution
**Formal Proof.**

Set $x = (1, 0)$, $z = (0, 1)$ for $X \otimes Z = R(x, z) = P(x, z)$ and $a = (0, 1)$, $b = (1, 0)$ for $Z \otimes X = R(a, b) = P(a, b)$, with zero initial phase exponents in both conventions ($\tau_1 = \tau_2 = 0$).

**Raw method.** Computing $z \cdot a = 0\cdot 0 + 1\cdot 1 = 1$, $x \oplus a = (1, 1)$, and $z \oplus b = (1, 1)$ gives

$$
(X \otimes Z)(Z \otimes X) = i^{2(1)} R(11, 11) = - R(11, 11) = - (XZ \otimes XZ) = - (-iY) \otimes (-iY) = - (-1)(Y \otimes Y) = Y \otimes Y.
$$

**Hermitian $g$-function method.** Summing $g$ over the two wires gives:
- Wire $1$: $g(1, 0, 0, 1) = 1(2\cdot 0 - 1) = -1$.
- Wire $2$: $g(0, 1, 1, 0) = 1(1 - 2\cdot 0) = +1$.

Hence $\tau_{\mathrm{net}} \equiv 0 + 0 + (-1 + 1) \equiv 0 \pmod 4$, yielding $i^0 P(11, 11) = Y \otimes Y$.

By contrast, for $(X \otimes X)(Z \otimes Z)$, we have $x = a = (1, 1)$ and $z = b = (0, 0)$, so the $g$-sum is $g(1, 0, 0, 1) + g(1, 0, 0, 1) = -1 + (-1) = -2 \equiv 2 \pmod 4$, yielding $i^2 P(11, 11) = -Y \otimes Y$.

Finally, $X \otimes Z$ and $Z \otimes X$ commute because $\langle (10\mid 01), (01\mid 10)\rangle_s = (1\cdot 1 + 0\cdot 0) + (0\cdot 0 + 1\cdot 1) = 2 \equiv 0 \pmod 2$. Since both factors are Hermitian and commute,

$$
\bigl((X \otimes Z)(Z \otimes X)\bigr)^\dagger = (Z \otimes X)^\dagger (X \otimes Z)^\dagger = (Z \otimes X)(X \otimes Z) = (X \otimes Z)(Z \otimes X),
$$

forcing the product to be Hermitian (a real sign $\pm 1$ times $Y \otimes Y$). $\square$
:::

**Exercise 3 (Hostens Modulo-$4$ Expansion via Integer Bit Identities).** For bits $u, v \in \{0, 1\}$, observe that the XOR operation satisfies the exact integer identity $u \oplus v = u + v - 2uv$ in $\mathbb{Z}$. Using this identity together with the congruence $\sum_{j=1}^n g(x_j, z_j, a_j, b_j) \equiv 2(z \cdot a) + |x \cap z| + |a \cap b| - |(x \oplus a) \cap (z \oplus b)| \pmod 4$:

1. Prove the modulo-$4$ expansion

$$
\sum_{j=1}^n g(x_j, z_j, a_j, b_j) \equiv \sum_{j=1}^n \Bigl(z_j a_j - x_j b_j + 2 x_j a_j (z_j + b_j) + 2 z_j b_j (x_j + a_j)\Bigr) \pmod 4.
$$

2. Reduce the congruence modulo $2$ to give an algebraic proof that $\sum_{j=1}^n g(x_j, z_j, a_j, b_j) \equiv x \cdot b + z \cdot a \pmod 2$.

:::hint
Expand $(x_j \oplus a_j)(z_j \oplus b_j) = (x_j + a_j - 2x_j a_j)(z_j + b_j - 2z_j b_j)$ in $\mathbb{Z}$, drop multiples of $4$, and combine with $2 z_j a_j + x_j z_j + a_j b_j$ modulo $4$.
:::

:::solution
**Formal Proof.**

**Part 1.** For every $u, v \in \{0, 1\}$, testing all four pairs $(0,0), (0,1), (1,0), (1,1)$ confirms $u \oplus v = u + v - 2uv$ in $\mathbb{Z}$. Substituting into $(x_j \oplus a_j)(z_j \oplus b_j)$ and expanding gives

$$
\begin{aligned}
(x_j \oplus a_j)(z_j \oplus b_j)
&= (x_j + a_j - 2x_j a_j)(z_j + b_j - 2z_j b_j) \\
&= x_j z_j + x_j b_j + a_j z_j + a_j b_j - 2 x_j a_j (z_j + b_j) - 2 z_j b_j (x_j + a_j) + 4 x_j a_j z_j b_j.
\end{aligned}
$$

Reducing modulo $4$ drops $4 x_j a_j z_j b_j \equiv 0 \pmod 4$. Substituting this expansion into $2(z \cdot a) + |x \cap z| + |a \cap b| - |(x \oplus a) \cap (z \oplus b)| \pmod 4$ (noting that $2(z \cdot a) \equiv 2\sum_{j=1}^n z_j a_j \pmod 4$) cancels $x_j z_j$ and $a_j b_j$ and turns $2 z_j a_j - z_j a_j$ into $+z_j a_j$:

$$
\begin{aligned}
\sum_{j=1}^n g(x_j, z_j, a_j, b_j)
&\equiv \sum_{j=1}^n \Bigl(2 z_j a_j + x_j z_j + a_j b_j - (x_j \oplus a_j)(z_j \oplus b_j)\Bigr) \\
&\equiv \sum_{j=1}^n \Bigl(2 z_j a_j - x_j b_j - z_j a_j + 2 x_j a_j (z_j + b_j) + 2 z_j b_j (x_j + a_j)\Bigr) \\
&\equiv \sum_{j=1}^n \Bigl(z_j a_j - x_j b_j + 2 x_j a_j (z_j + b_j) + 2 z_j b_j (x_j + a_j)\Bigr) \pmod 4.
\end{aligned}
$$

**Part 2.** Since every congruence modulo $4$ remains valid modulo $2$, reducing the formula from Part 1 modulo $2$ eliminates every term multiplied by $2$ and replaces $-x_j b_j$ with $+x_j b_j$:

$$
\sum_{j=1}^n g(x_j, z_j, a_j, b_j) \equiv \sum_{j=1}^n (z_j a_j + x_j b_j) = x \cdot b + z \cdot a \pmod 2.
$$

This establishes the modulo-$2$ symplectic parity of the $g$-sum algebraically. $\square$
:::`
  },

  'L20-pauli-sums-observables-hamiltonians': {
    lemmaSection: String.raw`### Supporting Lemma: Spectral and Hilbert–Schmidt Bounds for Pauli Sums

Expressing a Hamiltonian as $H = \sum_{j=1}^M c_j P_j$ makes it possible to bound both expectation values and extreme eigenvalues directly from the Pauli coefficients $c_j$ without diagonalizing the full $2^n \times 2^n$ matrix. The following lemma establishes an $L^1$ upper bound and an $L^2$ lower bound on the spectrum of any Pauli Hamiltonian.

:::lemma $L^1$ Upper Bound and $L^2$ Spectral Radius Lower Bound for Pauli Sums

Let $H = \sum_{j=1}^M c_j P_j$ be an $n$-qubit Hermitian operator written as a linear combination of $M$ distinct unsigned Pauli strings $P_j \in \{I, X, Y, Z\}^{\otimes n}$ with real coefficients $c_j \in \mathbb{R}$, and let $\lambda_1 \le \lambda_2 \le \cdots \le \lambda_{2^n}$ denote the eigenvalues of $H$ with ground-state energy $E_0 = \lambda_1$. Then:

1. For every Pauli string $P_j$ and every density operator $\rho$ on $\mathbb{C}^{2^n}$, $|\operatorname{Tr}(\rho P_j)| \le 1$; consequently, $|\operatorname{Tr}(\rho H)| \le \sum_{j=1}^M |c_j|$ and $|E_0| \le \sum_{j=1}^M |c_j|$.
2. $\operatorname{Tr}(H^2) = 2^n \sum_{j=1}^M c_j^2$, and therefore $\max_{1 \le r \le 2^n} |\lambda_r| \ge \sqrt{\sum_{j=1}^M c_j^2}$.

:::proof

**Part 1.** Write $P_j = \bigotimes_{q=1}^n \sigma_{j,q}$ with $\sigma_{j,q} \in \{I, X, Y, Z\}$. Because each single-qubit factor satisfies $\sigma_{j,q}^\dagger = \sigma_{j,q}$ and $\sigma_{j,q}^2 = I$, we have $P_j^\dagger = P_j$ and $P_j^2 = \bigotimes_{q=1}^n \sigma_{j,q}^2 = I^{\otimes n}$. Let $\{|v_r\rangle\}_{r=1}^{2^n}$ be an orthonormal eigenbasis of the Hermitian operator $P_j$ with real eigenvalues $\mu_r$. Applying $P_j^2$ gives $\mu_r^2 |v_r\rangle = P_j^2 |v_r\rangle = |v_r\rangle$, so $\mu_r \in \{+1, -1\}$ for every $r$.

For any density operator $\rho$ ($\rho \succeq 0$, $\operatorname{Tr}(\rho) = 1$), set $p_r = \langle v_r | \rho | v_r \rangle \ge 0$, so $\sum_{r=1}^{2^n} p_r = \operatorname{Tr}(\rho) = 1$. Evaluating $\operatorname{Tr}(\rho P_j)$ in the eigenbasis $\{|v_r\rangle\}$ yields

$$
|\operatorname{Tr}(\rho P_j)| = \left|\sum_{r=1}^{2^n} \langle v_r | \rho P_j | v_r \rangle\right| = \left|\sum_{r=1}^{2^n} \mu_r p_r\right| \le \sum_{r=1}^{2^n} |\mu_r| p_r = \sum_{r=1}^{2^n} p_r = 1.
$$

By linearity of the trace and the triangle inequality,

$$
|\operatorname{Tr}(\rho H)| = \left|\sum_{j=1}^M c_j \operatorname{Tr}(\rho P_j)\right| \le \sum_{j=1}^M |c_j|\,|\operatorname{Tr}(\rho P_j)| \le \sum_{j=1}^M |c_j|.
$$

Taking $\rho = |u_1\rangle\langle u_1|$ where $|u_1\rangle$ is a unit eigenvector of $H$ with eigenvalue $E_0 = \lambda_1$ gives $|E_0| = |\operatorname{Tr}(\rho H)| \le \sum_{j=1}^M |c_j|$.

**Part 2.** Recall that for $2 \times 2$ matrices $M_1, \dots, M_n$, $\operatorname{Tr}(\bigotimes_{q=1}^n M_q) = \prod_{q=1}^n \operatorname{Tr}(M_q)$, and single-qubit Pauli trace orthogonality gives $\operatorname{Tr}(\sigma_{j,q} \sigma_{k,q}) = 2\delta_{\sigma_{j,q}, \sigma_{k,q}}$. Because $P_1, \dots, P_M$ are distinct, $\operatorname{Tr}(P_j P_k) = \prod_{q=1}^n (2\delta_{\sigma_{j,q}, \sigma_{k,q}}) = 2^n \delta_{jk}$. Expanding $H^2$ and using linearity of the trace gives

$$
\operatorname{Tr}(H^2) = \sum_{j=1}^M \sum_{k=1}^M c_j c_k \operatorname{Tr}(P_j P_k) = 2^n \sum_{j=1}^M c_j^2.
$$

On the other hand, in an orthonormal eigenbasis $\{|u_r\rangle\}_{r=1}^{2^n}$ of $H$ ($H|u_r\rangle = \lambda_r |u_r\rangle$), we have $H^2|u_r\rangle = \lambda_r^2 |u_r\rangle$, so

$$
\operatorname{Tr}(H^2) = \sum_{r=1}^{2^n} \lambda_r^2 \le 2^n \max_{1 \le r \le 2^n} \lambda_r^2.
$$

Dividing both sides by $2^n$ gives $\max_{1 \le r \le 2^n} |\lambda_r|^2 \ge \sum_{j=1}^M c_j^2$, and taking square roots completes the proof. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Pauli Sum, Bell-State Expectation, and Ground-State Energy of the Heisenberg $XXX$ Model).** Consider the two-qubit Heisenberg $XXX$ Hamiltonian $H = X_1 X_2 + Y_1 Y_2 + Z_1 Z_2$.

1. Express $H$ in the $4^2 = 16$ two-qubit Pauli basis $\{P_j\}$, state its Pauli weight bound $k$ and nonzero coefficients $c_j$, and prove $H$ is Hermitian.
2. Compute $\langle \Phi^+ | H | \Phi^+ \rangle$ for $|\Phi^+\rangle = \frac{1}{\sqrt{2}}(|00\rangle + |11\rangle)$ by linearity of expectation values, and prove that $|\Phi^+\rangle$ is an eigenvector of $H$ with eigenvalue $+1$.
3. Evaluate $H|\Psi^-\rangle$ on the singlet state $|\Psi^-\rangle = \frac{1}{\sqrt{2}}(|01\rangle - |10\rangle)$, and combine this with the $L^1$ bound $|E_0| \le \sum_j |c_j|$ to prove rigorously that the ground-state energy of $H$ is $E_0 = -3$.

:::hint
Write $X_1 X_2 = X \otimes X$, $Y_1 Y_2 = Y \otimes Y$, and $Z_1 Z_2 = Z \otimes Z$. Apply each Pauli tensor product directly to $|00\rangle, |11\rangle, |01\rangle, |10\rangle$ using $X|a\rangle = |a \oplus 1\rangle$, $Y|0\rangle = i|1\rangle$, $Y|1\rangle = -i|0\rangle$, and $Z|a\rangle = (-1)^a|a\rangle$.
:::

:::solution
**Formal Proof.**

**Part 1.** Writing $X_1 X_2 = X \otimes X$, $Y_1 Y_2 = Y \otimes Y$, and $Z_1 Z_2 = Z \otimes Z$, we have

$$
H = 1\cdot (X \otimes X) + 1\cdot (Y \otimes Y) + 1\cdot (Z \otimes Z),
$$

with $M = 3$ nonzero coefficients $c_{XX} = c_{YY} = c_{ZZ} = 1 \in \mathbb{R}$ and all remaining $13$ two-qubit Pauli coefficients equal to $0$. Each nonzero term acts on both qubits ($\mathrm{wt}(X \otimes X) = \mathrm{wt}(Y \otimes Y) = \mathrm{wt}(Z \otimes Z) = 2$), so $H$ is $2$-local. Because every Pauli string is Hermitian and all coefficients are real, $H^\dagger = H$.

**Part 2.** Acting with each term on $|\Phi^+\rangle = \frac{1}{\sqrt{2}}(|00\rangle + |11\rangle)$ gives:
- $(X \otimes X)|\Phi^+\rangle = \frac{1}{\sqrt{2}}(|11\rangle + |00\rangle) = |\Phi^+\rangle$, so $\langle \Phi^+ | X_1 X_2 | \Phi^+ \rangle = +1$.
- $(Y \otimes Y)|\Phi^+\rangle = \frac{1}{\sqrt{2}}\bigl((i|1\rangle)\otimes(i|1\rangle) + (-i|0\rangle)\otimes(-i|0\rangle)\bigr) = \frac{1}{\sqrt{2}}(-|11\rangle - |00\rangle) = -|\Phi^+\rangle$, so $\langle \Phi^+ | Y_1 Y_2 | \Phi^+ \rangle = -1$.
- $(Z \otimes Z)|\Phi^+\rangle = \frac{1}{\sqrt{2}}(|00\rangle + (-|1\rangle)\otimes(-|1\rangle)) = |\Phi^+\rangle$, so $\langle \Phi^+ | Z_1 Z_2 | \Phi^+ \rangle = +1$.

By linearity, $\langle \Phi^+ | H | \Phi^+ \rangle = 1 + (-1) + 1 = +1$, and summing the vector images shows $H|\Phi^+\rangle = (1 - 1 + 1)|\Phi^+\rangle = +1|\Phi^+\rangle$.

**Part 3.** Acting on $|\Psi^-\rangle = \frac{1}{\sqrt{2}}(|01\rangle - |10\rangle)$ yields:
- $(X \otimes X)|\Psi^-\rangle = \frac{1}{\sqrt{2}}(|10\rangle - |01\rangle) = -|\Psi^-\rangle$.
- $(Y \otimes Y)|\Psi^-\rangle = \frac{1}{\sqrt{2}}\bigl((i|1\rangle)\otimes(-i|0\rangle) - (-i|0\rangle)\otimes(i|1\rangle)\bigr) = \frac{1}{\sqrt{2}}(|10\rangle - |01\rangle) = -|\Psi^-\rangle$.
- $(Z \otimes Z)|\Psi^-\rangle = \frac{1}{\sqrt{2}}(-|01\rangle - (-|10\rangle)) = -|\Psi^-\rangle$.

Hence $H|\Psi^-\rangle = -3|\Psi^-\rangle$, so $\langle \Psi^- | H | \Psi^- \rangle = -3$ and by the Rayleigh–Ritz variational principle $E_0 \le -3$. Conversely, since $|c_{XX}| + |c_{YY}| + |c_{ZZ}| = 3$, every unit vector $|\psi\rangle$ satisfies $|\langle \psi | H | \psi \rangle| \le 3$, so $E_0 \ge -3$. Therefore $E_0 = -3$. $\square$
:::

**Exercise 2 (Exact Count and Polynomial Bound for $k$-Local Hamiltonians).** Prove that for integers $0 \le k \le n$, the total number of $n$-qubit unsigned Pauli strings $P \in \{I, X, Y, Z\}^{\otimes n}$ of Pauli weight $\mathrm{wt}(P) \le k$ is exactly

$$
N(n, k) = \sum_{w=0}^k \binom{n}{w} 3^w,
$$

and prove the explicit polynomial upper bound $N(n, k) \le (3n + 1)^k$.

:::hint
Count Pauli strings of exact weight $w$ by choosing which $w$ wires are nonidentity and which of $\{X, Y, Z\}$ sits on each chosen wire. For the upper bound, prove $\binom{n}{w} \le n^w \le \binom{k}{w} n^w$ for every $0 \le w \le k$ and apply the binomial theorem.
:::

:::solution
**Formal Proof.**

To construct an unsigned Pauli string $P = \bigotimes_{q=1}^n \sigma_q$ of exact weight $\mathrm{wt}(P) = w$ ($0 \le w \le k$), we first choose the subset $S \subseteq \{1, \dots, n\}$ of $w$ positions on which $\sigma_q \ne I$; there are $\binom{n}{w}$ ways to choose $S$. For each $q \in S$, there are $3$ choices $\sigma_q \in \{X, Y, Z\}$, while for each $q \notin S$ we must set $\sigma_q = I$. By the product rule, there are $\binom{n}{w} 3^w$ strings of weight $w$. Summing over the disjoint weight classes $w = 0, 1, \dots, k$ gives $N(n, k) = \sum_{w=0}^k \binom{n}{w} 3^w$.

To establish the upper bound, observe that for every integer $w$ with $0 \le w \le k \le n$:
1. $\binom{n}{0} = 1 = n^0$, and for $w \ge 1$, $\binom{n}{w} = \frac{n(n-1)\cdots(n-w+1)}{w!} \le \frac{n^w}{1} = n^w$.
2. Because $0 \le w \le k$, the binomial coefficient $\binom{k}{w}$ is an integer at least $1$, so $n^w \le \binom{k}{w} n^w$.

Applying these inequalities and the binomial theorem gives

$$
N(n, k) = \sum_{w=0}^k \binom{n}{w} 3^w \le \sum_{w=0}^k \binom{k}{w} (3n)^w = (3n + 1)^k.
$$

Thus every $k$-local Hamiltonian contains at most $(3n+1)^k$ Pauli terms. $\square$
:::

**Exercise 3 (Zero-Variance Eigenstate Criterion for Pauli Hamiltonians).** Let $H = H^\dagger$ be a Hermitian Hamiltonian on $\mathbb{C}^{2^n}$ and let $|\psi\rangle \in \mathbb{C}^{2^n}$ be a unit state. Prove that $|\psi\rangle$ is an eigenvector of $H$ if and only if the energy variance vanishes:

$$
\mathrm{Var}_\psi(H) := \langle \psi | H^2 | \psi \rangle - \langle \psi | H | \psi \rangle^2 = 0.
$$

Deduce that for any single-qubit Pauli observable $P \in \{X, Y, Z\}$ and any pure state $|\psi\rangle \in \mathbb{C}^2$, $|\langle \psi | P | \psi \rangle| = 1$ if and only if $P|\psi\rangle = \pm |\psi\rangle$.

:::hint
Write $\mathrm{Var}_\psi(H) = \|(H - \mu I^{\otimes n})|\psi\rangle\|^2$ where $\mu = \langle \psi | H | \psi \rangle \in \mathbb{R}$, and use $H = H^\dagger$. Then specialize to $H = P$ using $P^2 = I$.
:::

:::solution
**Formal Proof.**

Set $\mu = \langle \psi | H | \psi \rangle$. Since $H^\dagger = H$, $\overline{\mu} = \langle H\psi | \psi \rangle = \langle \psi | H^\dagger | \psi \rangle = \mu$, so $\mu \in \mathbb{R}$ and $(H - \mu I^{\otimes n})^\dagger = H - \mu I^{\otimes n}$. Computing the squared norm of $(H - \mu I^{\otimes n})|\psi\rangle$ with $\langle \psi | \psi \rangle = 1$ yields

$$
\begin{aligned}
\|(H - \mu I^{\otimes n})|\psi\rangle\|^2
&= \langle \psi | (H - \mu I^{\otimes n})^2 | \psi \rangle \\
&= \langle \psi | H^2 | \psi \rangle - 2\mu \langle \psi | H | \psi \rangle + \mu^2 \langle \psi | \psi \rangle \\
&= \langle \psi | H^2 | \psi \rangle - 2\mu^2 + \mu^2 = \mathrm{Var}_\psi(H).
\end{aligned}
$$

By definiteness of the Euclidean norm, $\|(H - \mu I^{\otimes n})|\psi\rangle\|^2 = 0$ if and only if $(H - \mu I^{\otimes n})|\psi\rangle = 0$, i.e., $H|\psi\rangle = \mu|\psi\rangle$. Conversely, if $H|\psi\rangle = \lambda|\psi\rangle$ for some $\lambda \in \mathbb{R}$, then $\mu = \langle \psi | H | \psi \rangle = \lambda \langle \psi | \psi \rangle = \lambda$, so $(H - \mu I^{\otimes n})|\psi\rangle = 0$ and $\mathrm{Var}_\psi(H) = 0$.

Specializing to $H = P \in \{X, Y, Z\}$ where $P^2 = I$, we have $\langle \psi | P^2 | \psi \rangle = \langle \psi | \psi \rangle = 1$, so

$$
\mathrm{Var}_\psi(P) = 1 - \langle \psi | P | \psi \rangle^2.
$$

Thus $|\langle \psi | P | \psi \rangle| = 1$ holds if and only if $\mathrm{Var}_\psi(P) = 0$, which by the equivalence above holds if and only if $P|\psi\rangle = \mu|\psi\rangle$ with $\mu = \langle \psi | P | \psi \rangle \in \{+1, -1\}$. $\square$
:::`
  },

  'L21-clifford-group-definition': {
    lemmaSection: String.raw`### Supporting Lemma: Generator Criterion for Clifford Membership

Verifying $U \mathcal{P}_n U^\dagger = \mathcal{P}_n$ directly from the definition of $\mathcal{C}_n$ appears to require checking all $4^{n+1}$ Pauli elements and proving surjectivity. The next lemma shows that checking the $2n$ single-qubit generators $X_1, \dots, X_n, Z_1, \dots, Z_n$ is both necessary and sufficient.

:::lemma Generator Reduction for the Clifford Normalizer

Let $U \in \mathrm{U}(2^n)$, and for each wire $j \in \{1, \dots, n\}$, denote by $X_j = I^{\otimes (j-1)} \otimes X \otimes I^{\otimes (n-j)}$ and $Z_j = I^{\otimes (j-1)} \otimes Z \otimes I^{\otimes (n-j)}$ the single-qubit $X$ and $Z$ operators on wire $j$. Then $U \in \mathcal{C}_n$ (that is, $U \mathcal{P}_n U^\dagger = \mathcal{P}_n$) if and only if

$$
U X_j U^\dagger \in \mathcal{P}_n \quad \text{and} \quad U Z_j U^\dagger \in \mathcal{P}_n \qquad \forall\, j \in \{1, \dots, n\}.
$$

:::proof

($\Rightarrow$) Assume $U \in \mathcal{C}_n$, so $U \mathcal{P}_n U^\dagger = \mathcal{P}_n$. Because each $X_j$ and $Z_j$ belongs to $\mathcal{P}_n$, their conjugates $U X_j U^\dagger$ and $U Z_j U^\dagger$ lie in $U \mathcal{P}_n U^\dagger = \mathcal{P}_n$.

($\Leftarrow$) Conversely, assume $U X_j U^\dagger \in \mathcal{P}_n$ and $U Z_j U^\dagger \in \mathcal{P}_n$ for every $j \in \{1, \dots, n\}$. Any element $Q \in \mathcal{P}_n$ can be written as $Q = i^\tau R(x, z) = i^\tau \bigotimes_{j=1}^n (X^{x_j} Z^{z_j})$ for some $\tau \in \mathbb{Z}_4$ and $x, z \in \mathbb{F}_2^n$. Because operators acting on distinct tensor wires commute and factor as a matrix product, $R(x, z) = \prod_{j=1}^n X_j^{x_j} Z_j^{z_j}$.

Using $U^\dagger U = I^{\otimes n}$, unitary conjugation $\mathrm{Ad}_U(A) := U A U^\dagger$ is linear and multiplicative: $\mathrm{Ad}_U(AB) = U A (U^\dagger U) B U^\dagger = \mathrm{Ad}_U(A)\,\mathrm{Ad}_U(B)$ and $\mathrm{Ad}_U(i^\tau A) = i^\tau \mathrm{Ad}_U(A)$. Applying this inductively to the product $Q = i^\tau \prod_{j=1}^n X_j^{x_j} Z_j^{z_j}$ yields

$$
U Q U^\dagger = i^\tau \prod_{j=1}^n \bigl(U X_j U^\dagger\bigr)^{x_j} \bigl(U Z_j U^\dagger\bigr)^{z_j}.
$$

Since $\mathcal{P}_n$ is a group containing $i I^{\otimes n}$ and every factor $U X_j U^\dagger, U Z_j U^\dagger$ lies in $\mathcal{P}_n$, closure of $\mathcal{P}_n$ under multiplication gives $U Q U^\dagger \in \mathcal{P}_n$ for every $Q \in \mathcal{P}_n$. Hence $U \mathcal{P}_n U^\dagger \subseteq \mathcal{P}_n$.

Finally, $\mathrm{Ad}_U$ is injective on $\mathbb{C}^{2^n \times 2^n}$ (if $U A U^\dagger = U B U^\dagger$, multiplying on the left by $U^\dagger$ and on the right by $U$ gives $A = B$), so $\mathrm{Ad}_U|_{\mathcal{P}_n} : \mathcal{P}_n \to \mathcal{P}_n$ is an injective map from the finite set $\mathcal{P}_n$ ($|\mathcal{P}_n| = 4^{n+1} < \infty$) into itself. By the pigeonhole principle, any injective self-map of a finite set is surjective, forcing $U \mathcal{P}_n U^\dagger = \mathcal{P}_n$ and therefore $U \in \mathcal{C}_n$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Conjugation Action, Clifford Membership, and Symplectic Matrix of $S$).** Let $S = \begin{pmatrix} 1 & 0 \\ 0 & i \end{pmatrix} \in \mathrm{U}(2)$. Compute $S X S^\dagger$ and $S Z S^\dagger$ explicitly by matrix multiplication, prove rigorously that $S \in \mathcal{C}_1$, and determine both the binary symplectic matrix $M_S \in \mathrm{Sp}(2, \mathbb{F}_2)$ and the sign action of $S$ on $P(x, z)$ for all $(x, z) \in \mathbb{F}_2^2$.

:::hint
Compute $S^\dagger = \operatorname{diag}(1, -i)$, evaluate $S X S^\dagger$ and $S Z S^\dagger$, apply the generator reduction criterion for $n = 1$, and evaluate $S Y S^\dagger = i(S X S^\dagger)(S Z S^\dagger)$.
:::

:::solution
**Formal Proof.**

The adjoint of $S$ is $S^\dagger = \begin{pmatrix} 1 & 0 \\ 0 & -i \end{pmatrix}$, and $S^\dagger S = S S^\dagger = I$, so $S \in \mathrm{U}(2)$. Multiplying directly yields

$$
S X S^\dagger = \begin{pmatrix} 1 & 0 \\ 0 & i \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & -i \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ i & 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & -i \end{pmatrix} = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix} = Y \in \mathcal{P}_1,
$$

and since $S$ and $Z$ are diagonal, they commute:

$$
S Z S^\dagger = S S^\dagger Z = Z \in \mathcal{P}_1.
$$

Because $S X S^\dagger = Y \in \mathcal{P}_1$ and $S Z S^\dagger = Z \in \mathcal{P}_1$, every $Q = i^\tau X^x Z^z \in \mathcal{P}_1$ conjugates to $i^\tau Y^x Z^z \in \mathcal{P}_1$; since $\mathrm{Ad}_S$ is injective on the finite set $\mathcal{P}_1$, $S \mathcal{P}_1 S^\dagger = \mathcal{P}_1$, proving $S \in \mathcal{C}_1$.

In the standard symplectic basis $e_1 = (1, 0)^T$ (label of $X$) and $f_1 = (0, 1)^T$ (label of $Z$), $Y = P(1, 1)$ has label $(1, 1)^T$ and $Z = P(0, 1)$ has label $(0, 1)^T$, so

$$
M_S = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} \in \mathrm{Sp}(2, \mathbb{F}_2).
$$

For the complete sign action on $P(x, z)$: $S I S^\dagger = +I = +P(0, 0)$, $S X S^\dagger = +Y = +P(1, 1)$, $S Z S^\dagger = +Z = +P(0, 1)$, and $S Y S^\dagger = i(S X S^\dagger)(S Z S^\dagger) = i Y Z = i(iX) = -X = -P(1, 0)$. $\square$
:::

**Exercise 2 (Disproving Clifford Membership for $T$).** Let $T = \begin{pmatrix} 1 & 0 \\ 0 & e^{i\pi/4} \end{pmatrix} \in \mathrm{U}(2)$. Compute $T X T^\dagger$ explicitly as a $2 \times 2$ matrix and express it in the Pauli basis $\{I, X, Y, Z\}$, then prove rigorously that $T \notin \mathcal{C}_1$.

:::hint
Use $e^{i\pi/4} = \frac{1 + i}{\sqrt{2}}$ and $e^{-i\pi/4} = \frac{1 - i}{\sqrt{2}}$ to write $T X T^\dagger$ as a linear combination of $X$ and $Y$, and compare its matrix entries (or unique Pauli coefficients) against every element of $\mathcal{P}_1$.
:::

:::solution
**Formal Proof.**

Since $T^\dagger = \begin{pmatrix} 1 & 0 \\ 0 & e^{-i\pi/4} \end{pmatrix}$, direct matrix multiplication yields

$$
T X T^\dagger = \begin{pmatrix} 1 & 0 \\ 0 & e^{i\pi/4} \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & e^{-i\pi/4} \end{pmatrix} = \begin{pmatrix} 0 & e^{-i\pi/4} \\ e^{i\pi/4} & 0 \end{pmatrix} = \frac{1}{\sqrt{2}}\begin{pmatrix} 0 & 1 - i \\ 1 + i & 0 \end{pmatrix} = \frac{1}{\sqrt{2}}X + \frac{1}{\sqrt{2}}Y.
$$

If $T$ belonged to $\mathcal{C}_1$, then $T \mathcal{P}_1 T^\dagger = \mathcal{P}_1$ would force $T X T^\dagger \in \mathcal{P}_1$ because $X \in \mathcal{P}_1$. However, every element $Q = i^\tau P \in \mathcal{P}_1$ ($\tau \in \mathbb{Z}_4$, $P \in \{I, X, Y, Z\}$) has a unique Pauli basis expansion with a single nonzero coefficient (equal to $i^\tau$), whereas $T X T^\dagger = \frac{1}{\sqrt{2}}X + \frac{1}{\sqrt{2}}Y$ has two nonzero coefficients (equivalently, its off-diagonal entries have modulus $1/\sqrt{2}$, whereas every matrix in $\mathcal{P}_1$ has entries of modulus $0$ or $1$). Therefore $T X T^\dagger \notin \mathcal{P}_1$, proving $T \notin \mathcal{C}_1$. $\square$
:::

**Exercise 3 (Symplectic Matrices of $H$ and $S$, and Sign Nonlinearity Under Conjugation).**

1. Verify directly over $\mathbb{F}_2$ that the symplectic matrices $M_H = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ and $M_S = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$ satisfy $M^T J M = J$ with $J = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, and compute $M_{HS} = M_H M_S$.
2. For any $U \in \mathcal{C}_n$, write $U P(u) U^\dagger = \epsilon_U(u) P(\phi_U(u))$ with $\epsilon_U(u) \in \{+1, -1\}$. Although $\phi_U(u \oplus v) = \phi_U(u) \oplus \phi_U(v)$ is $\mathbb{F}_2$-linear, prove by evaluating $\epsilon_H(u)$ on $u = (1, 0)$, $v = (0, 1)$, and $u \oplus v = (1, 1)$ that the sign character $\epsilon_U$ is not multiplicative in general (i.e., $\epsilon_H(u \oplus v) \ne \epsilon_H(u)\epsilon_H(v)$), and explain algebraically where the extra factor of $-1$ originates.

:::hint
In Part 2, evaluate $H X H^\dagger$, $H Z H^\dagger$, and $H Y H^\dagger$, and track how $P(u \oplus v)$ relates to $P(u) P(v)$ when $X$ and $Z$ anticommute.
:::

:::solution
**Formal Proof.**

**Part 1.** Over $\mathbb{F}_2$ (where $1 + 1 = 0$), direct matrix multiplication gives

$$
M_H^T J M_H = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = J,
$$

$$
M_S^T J M_S = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = J.
$$

Thus $M_H, M_S \in \mathrm{Sp}(2, \mathbb{F}_2)$. Composing $H$ and $S$ corresponds to multiplying their matrices:

$$
M_{HS} = M_H M_S = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}.
$$

**Part 2.** For $U = H$, recall $H X H^\dagger = +Z = +P(0, 1)$, $H Z H^\dagger = +X = +P(1, 0)$, and $H Y H^\dagger = -Y = -P(1, 1)$. Taking $u = (1, 0)$ and $v = (0, 1)$ gives $u \oplus v = (1, 1)$, with

$$
\epsilon_H(1, 0) = +1, \qquad \epsilon_H(0, 1) = +1, \qquad \epsilon_H(1, 1) = -1 \ne (+1)(+1) = \epsilon_H(1, 0)\epsilon_H(0, 1).
$$

Algebraically, the discrepancy arises because $P(u \oplus v)$ is not equal to $P(u)P(v)$ without a phase factor: here $P(1, 0)P(0, 1) = X Z = -i Y = -i P(1, 1)$, so $P(1, 1) = i X Z$. Conjugating by $H$ swaps $X$ and $Z$ into the opposite order:

$$
H P(1, 1) H^\dagger = i (H X H^\dagger)(H Z H^\dagger) = i Z X = -i X Z = -P(1, 1),
$$

introducing the sign $(-1)^{\langle \phi_H(u), \phi_H(v)\rangle_s} = (-1)^{\langle u, v\rangle_s}$ from commuting the conjugated factors back into canonical order. $\square$
:::`
  },

  'L22-standard-generators-conjugation': {
    lemmaSection: String.raw`### Supporting Lemma: Wire Decoupling and Hadamard Direction Reversal of CNOT

Constructing arbitrary Clifford circuits from $\{H_j, S_j, \mathrm{CNOT}_{j\to k}\}$ requires two structural tools: eliminating wire $1$ from all remaining generators once $\tilde{X}_1, \tilde{Z}_1$ are standardized, and reversing the control-target orientation of $\mathrm{CNOT}$ without changing the gate set. The next lemma establishes both facts rigorously.

:::lemma Wire Decoupling and Hadamard Reversal of $\mathrm{CNOT}$

1. **(Wire Decoupling):** Let $Q = i^\tau \bigotimes_{q=1}^n P_q \in \mathcal{P}_n$ with $P_q \in \{I, X, Y, Z\}$. If $Q$ commutes with both $X_k$ and $Z_k$ for some wire $k \in \{1, \dots, n\}$, then $P_k = I$.
2. **(CNOT Reversal):** On two qubits ($|a, b\rangle$ with $a, b \in \{0, 1\}$), let $\mathrm{CNOT}_{1\to 2}|a, b\rangle = |a, b \oplus a\rangle$ and $\mathrm{CNOT}_{2\to 1}|a, b\rangle = |a \oplus b, b\rangle$. Then

$$
(H \otimes H)\,\mathrm{CNOT}_{1\to 2}\,(H \otimes H) = \mathrm{CNOT}_{2\to 1}.
$$

:::proof

**Part 1.** Write $X_k = I^{\otimes (k-1)} \otimes X \otimes I^{\otimes (n-k)}$ and $Z_k = I^{\otimes (k-1)} \otimes Z \otimes I^{\otimes (n-k)}$. On wire $k$, the single-qubit relation says $P_k X = (-1)^{s_X} X P_k$ where $s_X = 1$ if $P_k \in \{Y, Z\}$ and $s_X = 0$ if $P_k \in \{I, X\}$. On every wire $q \ne k$, $P_q I = I P_q$, so $Q X_k = (-1)^{s_X} X_k Q$. Because $Q$ commutes with $X_k$ and $X_k Q$ is unitary and nonzero, $(-1)^{s_X} = 1$, forcing $s_X = 0$ and thus $P_k \in \{I, X\}$.

By the same reasoning with $Z_k$, $Q Z_k = (-1)^{s_Z} Z_k Q$ where $s_Z = 1$ if $P_k \in \{X, Y\}$ and $s_Z = 0$ if $P_k \in \{I, Z\}$. Commutation with $Z_k$ forces $s_Z = 0$ and thus $P_k \in \{I, Z\}$. Intersecting both conditions yields $P_k \in \{I, X\} \cap \{I, Z\} = \{I\}$.

**Part 2.** Recall that on one qubit, $H|c\rangle = \frac{1}{\sqrt{2}}\sum_{u \in \{0,1\}} (-1)^{cu} |u\rangle$ for $c \in \{0, 1\}$. Expanding $(H \otimes H)|a, b\rangle$ on any computational basis state $|a, b\rangle$ gives

$$
(H \otimes H)|a, b\rangle = \frac{1}{2}\sum_{u, v \in \{0,1\}} (-1)^{au + bv} |u, v\rangle.
$$

Applying $\mathrm{CNOT}_{1\to 2}$ sends $|u, v\rangle \mapsto |u, v \oplus u\rangle$. Reindexing the inner sum by $w = v \oplus u \in \{0, 1\}$ (so $v = w \oplus u$, and $(-1)^{b(w \oplus u)} = (-1)^{bw + bu}$ because $b(w \oplus u) \equiv bw + bu \pmod 2$) gives

$$
\mathrm{CNOT}_{1\to 2}(H \otimes H)|a, b\rangle = \frac{1}{2}\sum_{u, w \in \{0,1\}} (-1)^{au + b(w \oplus u)} |u, w\rangle = \frac{1}{2}\sum_{u, w \in \{0,1\}} (-1)^{(a \oplus b)u + bw} |u, w\rangle.
$$

Observe that the right-hand side equals $(H \otimes H)|a \oplus b, b\rangle$. Applying $(H \otimes H)$ on the left and using $(H \otimes H)^2 = H^2 \otimes H^2 = I \otimes I$ gives

$$
(H \otimes H)\,\mathrm{CNOT}_{1\to 2}\,(H \otimes H)|a, b\rangle = (H \otimes H)^2 |a \oplus b, b\rangle = |a \oplus b, b\rangle = \mathrm{CNOT}_{2\to 1}|a, b\rangle.
$$

Since both sides are linear operators agreeing on every vector in the basis $\{|00\rangle, |01\rangle, |10\rangle, |11\rangle\}$, the operator identity holds. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (CNOT Conjugation of $Y \otimes I$ via Operator Factorization).** Let $\mathrm{CNOT} = \mathrm{CNOT}_{1\to 2}$ have control qubit $1$ and target qubit $2$.

1. Factor $Y \otimes I = i(X \otimes I)(Z \otimes I)$ and apply the conjugation rules $\mathrm{CNOT}(X \otimes I)\mathrm{CNOT} = X \otimes X$ and $\mathrm{CNOT}(Z \otimes I)\mathrm{CNOT} = Z \otimes I$ to compute $\mathrm{CNOT}(Y \otimes I)\mathrm{CNOT}$.
2. Verify explicitly that multiplying the evolved images gives $i(X \otimes X)(Z \otimes I) = Y \otimes X$, and confirm $\mathrm{CNOT}(Y \otimes I)\mathrm{CNOT}|a, b\rangle = (Y \otimes X)|a, b\rangle$ directly on every computational basis state $|a, b\rangle$ ($a, b \in \{0, 1\}$).

:::hint
Insert $\mathrm{CNOT}^2 = I \otimes I$ between $(X \otimes I)$ and $(Z \otimes I)$, use $(A \otimes B)(C \otimes D) = (AC) \otimes (BD)$ with $iXZ = Y$, and verify the basis action using $Y|a\rangle = i(-1)^a |a \oplus 1\rangle$.
:::

:::solution
**Formal Proof.**

**Part 1.** Since $\mathrm{CNOT}^2 = I \otimes I$ and $Y = iXZ$ implies $Y \otimes I = (iXZ) \otimes I = i(X \otimes I)(Z \otimes I)$, inserting $\mathrm{CNOT}^2$ between the factors gives

$$
\begin{aligned}
\mathrm{CNOT}(Y \otimes I)\mathrm{CNOT}
&= i\,\mathrm{CNOT}(X \otimes I)\,\mathrm{CNOT}^2\,(Z \otimes I)\,\mathrm{CNOT} \\
&= i\bigl(\mathrm{CNOT}(X \otimes I)\mathrm{CNOT}\bigr)\bigl(\mathrm{CNOT}(Z \otimes I)\mathrm{CNOT}\bigr) \\
&= i(X \otimes X)(Z \otimes I).
\end{aligned}
$$

**Part 2.** Using tensor-product multiplicativity and $iXZ = Y$,

$$
i(X \otimes X)(Z \otimes I) = i(XZ) \otimes (XI) = (iXZ) \otimes X = Y \otimes X.
$$

To verify directly on computational basis kets $|a, b\rangle$ ($a, b \in \{0, 1\}$), note that $Y|0\rangle = i|1\rangle$ and $Y|1\rangle = -i|0\rangle$ unify as $Y|u\rangle = i(-1)^u |u \oplus 1\rangle$. Hence

$$
\begin{aligned}
\mathrm{CNOT}(Y \otimes I)\mathrm{CNOT}|a, b\rangle
&= \mathrm{CNOT}(Y \otimes I)|a, b \oplus a\rangle \\
&= i(-1)^a \mathrm{CNOT}|a \oplus 1, b \oplus a\rangle \\
&= i(-1)^a |a \oplus 1, b \oplus a \oplus (a \oplus 1)\rangle \\
&= i(-1)^a |a \oplus 1, b \oplus 1\rangle = (Y \otimes X)|a, b\rangle,
\end{aligned}
$$

since $X|b\rangle = |b \oplus 1\rangle$. As both sides agree on the full basis $\{|00\rangle, |01\rangle, |10\rangle, |11\rangle\}$, $\mathrm{CNOT}(Y \otimes I)\mathrm{CNOT} = Y \otimes X$. $\square$
:::

**Exercise 2 (Sign Tracking Under $\mathrm{CNOT}_{1\to 2}$ on $X \otimes Z$ and $Y \otimes Y$).** Compute the exact conjugated operators $\mathrm{CNOT}_{1\to 2}(X \otimes Z)\mathrm{CNOT}_{1\to 2}$ and $\mathrm{CNOT}_{1\to 2}(Y \otimes Y)\mathrm{CNOT}_{1\to 2}$ using the elementary $\mathrm{CNOT}_{1\to 2}$ conjugation rules, and compare both outcomes with the unsigned binary bitboard update $(x_1, z_1, x_2, z_2) \mapsto (x_1, z_1 \oplus z_2, x_2 \oplus x_1, z_2)$ to prove why the unsigned bitboard update correctly predicts the Pauli axes while missing the minus signs.

:::hint
Write $X \otimes Z = (X \otimes I)(I \otimes Z)$ and $Y \otimes Y = -(X \otimes I)(Z \otimes I)(I \otimes X)(I \otimes Z)$, conjugate each factor, and apply $XZ = -iY$ and $ZX = iY$.
:::

:::solution
**Formal Proof.**

Using $\mathrm{CNOT}_{1\to 2}^2 = I \otimes I$ and writing $\mathrm{CNOT} = \mathrm{CNOT}_{1\to 2}$:

1. Factoring $X \otimes Z = (X \otimes I)(I \otimes Z)$ gives

$$
\mathrm{CNOT}(X \otimes Z)\mathrm{CNOT} = \bigl(\mathrm{CNOT}(X \otimes I)\mathrm{CNOT}\bigr)\bigl(\mathrm{CNOT}(I \otimes Z)\mathrm{CNOT}\bigr) = (X \otimes X)(Z \otimes Z) = (XZ) \otimes (XZ).
$$

Since $XZ = -iY$, we obtain $(XZ) \otimes (XZ) = (-iY) \otimes (-iY) = (-i)^2 (Y \otimes Y) = - Y \otimes Y$.

2. Factoring $Y \otimes Y = (iXZ) \otimes (iXZ) = -(X \otimes I)(Z \otimes I)(I \otimes X)(I \otimes Z)$ and conjugating each factor gives

$$
\begin{aligned}
\mathrm{CNOT}(Y \otimes Y)\mathrm{CNOT}
&= -(X \otimes X)(Z \otimes I)(I \otimes X)(Z \otimes Z) \\
&= -(X Z I Z) \otimes (X I X Z) = - X \otimes Z,
\end{aligned}
$$

because $Z^2 = X^2 = I$. (Equivalently, conjugating $-Y \otimes Y = \mathrm{CNOT}(X \otimes Z)\mathrm{CNOT}$ once more by $\mathrm{CNOT}$ gives $\mathrm{CNOT}(Y \otimes Y)\mathrm{CNOT} = - X \otimes Z$.)

In binary coordinates $(x_1, z_1, x_2, z_2)$:
- $X \otimes Z$ has label $(1, 0, 0, 1)$, which maps under $x_2 \leftarrow x_2 \oplus x_1$ and $z_1 \leftarrow z_1 \oplus z_2$ to $(1, 0 \oplus 1, 0 \oplus 1, 1) = (1, 1, 1, 1)$, the unsigned label of $Y \otimes Y$.
- $Y \otimes Y$ has label $(1, 1, 1, 1)$, which maps to $(1, 1 \oplus 1, 1 \oplus 1, 1) = (1, 0, 0, 1)$, the unsigned label of $X \otimes Z$.

Thus the XOR update tracks only the $\mathbb{F}_2^4$ quotient labels $[P] \in \mathcal{P}_2 / Z(\mathcal{P}_2)$ and ignores the sign factor $-1$ produced when $XZ = -iY$ appears twice and squares $(-i)^2 = -1$. $\square$
:::

**Exercise 3 (Verification of $\mathrm{SWAP}_{1,2}$ and Controlled-$Z$ Generation from $\{H, S, \mathrm{CNOT}\}$).**

1. Prove directly on computational basis kets $|a, b\rangle$ ($a, b \in \{0, 1\}$) that $\mathrm{SWAP}_{1,2} := \mathrm{CNOT}_{1\to 2}\mathrm{CNOT}_{2\to 1}\mathrm{CNOT}_{1\to 2}$ satisfies $\mathrm{SWAP}_{1,2}|a, b\rangle = |b, a\rangle$, and deduce that $\mathrm{SWAP}_{1,2}(P_1 \otimes P_2)\mathrm{SWAP}_{1,2} = P_2 \otimes P_1$ for all single-qubit operators $P_1, P_2 \in \mathbb{C}^{2 \times 2}$.
2. Define $\mathrm{CZ} := (I \otimes H)\,\mathrm{CNOT}_{1\to 2}\,(I \otimes H)$. Prove that $\mathrm{CZ}|a, b\rangle = (-1)^{ab}|a, b\rangle$ for all $a, b \in \{0, 1\}$, and prove that $\mathrm{CZ}$ is a Clifford gate in $\mathcal{C}_2$ by computing its conjugation action on $X \otimes I$, $Z \otimes I$, $I \otimes X$, and $I \otimes Z$.

:::hint
In Part 1, apply the three CNOTs step by step using $x \oplus x = 0$, and test $\mathrm{SWAP}_{1,2}(P_1 \otimes P_2)\mathrm{SWAP}_{1,2}$ on an arbitrary product vector $|u\rangle \otimes |v\rangle$. In Part 2, either evaluate $(I \otimes H)\mathrm{CNOT}_{1\to 2}(I \otimes H)|a, b\rangle$ directly or use $H X H = Z$ and $H Z H = X$ for conjugation.
:::

:::solution
**Formal Proof.**

**Part 1.** Evaluating $\mathrm{SWAP}_{1,2} = \mathrm{CNOT}_{1\to 2}\mathrm{CNOT}_{2\to 1}\mathrm{CNOT}_{1\to 2}$ on $|a, b\rangle$ ($a, b \in \{0, 1\}$) step by step from right to left gives

$$
|a, b\rangle \xrightarrow{\mathrm{CNOT}_{1\to 2}} |a, b \oplus a\rangle \xrightarrow{\mathrm{CNOT}_{2\to 1}} |a \oplus (b \oplus a), b \oplus a\rangle = |b, b \oplus a\rangle \xrightarrow{\mathrm{CNOT}_{1\to 2}} |b, (b \oplus a) \oplus b\rangle = |b, a\rangle,
$$

because addition over $\mathbb{F}_2$ is associative, commutative, and satisfies $x \oplus x = 0$. By linearity, $\mathrm{SWAP}_{1,2}(|u\rangle \otimes |v\rangle) = |v\rangle \otimes |u\rangle$ for all $|u\rangle, |v\rangle \in \mathbb{C}^2$, and $\mathrm{SWAP}_{1,2}^2 = I \otimes I$. Consequently, for any operators $P_1, P_2 \in \mathbb{C}^{2\times 2}$ and basis kets $|a, b\rangle$,

$$
\mathrm{SWAP}_{1,2}(P_1 \otimes P_2)\mathrm{SWAP}_{1,2}|a, b\rangle = \mathrm{SWAP}_{1,2}(P_1|b\rangle \otimes P_2|a\rangle) = (P_2|a\rangle) \otimes (P_1|b\rangle) = (P_2 \otimes P_1)|a, b\rangle,
$$

proving $\mathrm{SWAP}_{1,2}(P_1 \otimes P_2)\mathrm{SWAP}_{1,2} = P_2 \otimes P_1$.

**Part 2.** Using $H|b\rangle = \frac{1}{\sqrt{2}}\sum_{v \in \{0,1\}} (-1)^{bv}|v\rangle$, we evaluate $\mathrm{CZ}|a, b\rangle$ directly:

$$
(I \otimes H)|a, b\rangle = \frac{1}{\sqrt{2}}\sum_{v \in \{0,1\}} (-1)^{bv} |a, v\rangle \xrightarrow{\mathrm{CNOT}_{1\to 2}} \frac{1}{\sqrt{2}}\sum_{v \in \{0,1\}} (-1)^{bv} |a, v \oplus a\rangle.
$$

Substituting $w = v \oplus a$ (so $v = w \oplus a$ and $(-1)^{b(w \oplus a)} = (-1)^{ab}(-1)^{bw}$) gives

$$
(-1)^{ab} \frac{1}{\sqrt{2}}\sum_{w \in \{0,1\}} (-1)^{bw} |a, w\rangle = (-1)^{ab}(I \otimes H)|a, b\rangle.
$$

Applying $I \otimes H$ once more and using $H^2 = I$ yields $\mathrm{CZ}|a, b\rangle = (-1)^{ab}|a, b\rangle$.

For the conjugation action, note $\mathrm{CZ}^\dagger = \mathrm{CZ}$ and $\mathrm{CZ}^2 = I \otimes I$. Using $H X H = Z$ and $H Z H = X$:
- $\mathrm{CZ}(X \otimes I)\mathrm{CZ} = (I \otimes H)\mathrm{CNOT}_{1\to 2}(X \otimes I)\mathrm{CNOT}_{1\to 2}(I \otimes H) = (I \otimes H)(X \otimes X)(I \otimes H) = X \otimes Z \in \mathcal{P}_2$.
- $\mathrm{CZ}(Z \otimes I)\mathrm{CZ} = (I \otimes H)\mathrm{CNOT}_{1\to 2}(Z \otimes I)\mathrm{CNOT}_{1\to 2}(I \otimes H) = (I \otimes H)(Z \otimes I)(I \otimes H) = Z \otimes I \in \mathcal{P}_2$.
- $\mathrm{CZ}(I \otimes X)\mathrm{CZ} = (I \otimes H)\mathrm{CNOT}_{1\to 2}(I \otimes Z)\mathrm{CNOT}_{1\to 2}(I \otimes H) = (I \otimes H)(Z \otimes Z)(I \otimes H) = Z \otimes X \in \mathcal{P}_2$.
- $\mathrm{CZ}(I \otimes Z)\mathrm{CZ} = (I \otimes H)\mathrm{CNOT}_{1\to 2}(I \otimes X)\mathrm{CNOT}_{1\to 2}(I \otimes H) = (I \otimes H)(I \otimes X)(I \otimes H) = I \otimes Z \in \mathcal{P}_2$.

Because $\mathrm{CZ}$ maps all $4$ single-qubit Pauli generators into $\mathcal{P}_2$, $\mathrm{CZ} \in \mathcal{C}_2$. $\square$
:::`
  },

  'L23-symplectic-clifford-isomorphism': {
    lemmaSection: String.raw`### Supporting Lemma: Pauli Fiber Bijection and Exact Order of $\overline{\mathcal{C}}_n$

While the homomorphism $\Psi : \overline{\mathcal{C}}_n \to \mathrm{Sp}(2n, \mathbb{F}_2)$ forgets the generator signs $(s^X \mid s^Z) \in \mathbb{F}_2^{2n}$, every binary symplectic matrix $M$ admits a full fiber of projective Clifford operators parameterized bijectively by those signs. The following lemma proves constructively how multiplying by a Pauli correction realizes any target sign vector without altering $M$, and establishes the exact size of every $\Psi$-fiber.

:::lemma Pauli Fiber Bijection Over $\mathrm{Sp}(2n, \mathbb{F}_2)$

Let $C \in \mathcal{C}_n$ have binary symplectic matrix $M = \Psi([C]) \in \mathrm{Sp}(2n, \mathbb{F}_2)$ and generator sign vector $(r^X \mid r^Z) \in \mathbb{F}_2^{2n}$, so that

$$
C X_j C^\dagger = (-1)^{r_j^X} P(M e_j), \qquad C Z_j C^\dagger = (-1)^{r_j^Z} P(M f_j) \qquad (1 \le j \le n).
$$

Then:

1. For any target sign vector $(s^X \mid s^Z) \in \mathbb{F}_2^{2n}$, define $d^X = s^X \oplus r^X$, $d^Z = s^Z \oplus r^Z$, and the Pauli correction $Q = \prod_{j=1}^n X_j^{d_j^Z} Z_j^{d_j^X} \in \mathcal{P}_n$. Then $U = C Q \in \mathcal{C}_n$ satisfies $\Psi([U]) = M$ and realizes the target signs:

$$
U X_j U^\dagger = (-1)^{s_j^X} P(M e_j), \qquad U Z_j U^\dagger = (-1)^{s_j^Z} P(M f_j) \qquad (1 \le j \le n).
$$

2. The map assigning to each $[U] \in \Psi^{-1}(\{M\})$ its generator sign vector $(s^X \mid s^Z) \in \mathbb{F}_2^{2n}$ is a bijection from the fiber $\Psi^{-1}(\{M\}) \subseteq \overline{\mathcal{C}}_n$ onto $\mathbb{F}_2^{2n}$; consequently, $|\Psi^{-1}(\{M\})| = 2^{2n}$ and $|\overline{\mathcal{C}}_n| = 2^{2n} |\mathrm{Sp}(2n, \mathbb{F}_2)|$.

:::proof

**Part 1.** Because operators on distinct wires commute and satisfy $X_j^2 = Z_j^2 = I^{\otimes n}$ and $Z_j X_j Z_j = -X_j$, $X_j Z_j X_j = -Z_j$, conjugating $X_j$ and $Z_j$ by $Q = \prod_{k=1}^n X_k^{d_k^Z} Z_k^{d_k^X}$ affects only the $k = j$ factor:

$$
Q X_j Q^\dagger = \bigl(X_j^{d_j^Z} Z_j^{d_j^X}\bigr) X_j \bigl(Z_j^{d_j^X} X_j^{d_j^Z}\bigr) = X_j^{d_j^Z} \bigl((-1)^{d_j^X} X_j\bigr) X_j^{d_j^Z} = (-1)^{d_j^X} X_j,
$$

$$
Q Z_j Q^\dagger = \bigl(X_j^{d_j^Z} Z_j^{d_j^X}\bigr) Z_j \bigl(Z_j^{d_j^X} X_j^{d_j^Z}\bigr) = X_j^{d_j^Z} Z_j X_j^{d_j^Z} = (-1)^{d_j^Z} Z_j.
$$

Conjugating further by $C$ (with $U = C Q \in \mathcal{C}_n$ since $\mathcal{P}_n \subseteq \mathcal{C}_n$) yields

$$
U X_j U^\dagger = C (Q X_j Q^\dagger) C^\dagger = (-1)^{d_j^X} C X_j C^\dagger = (-1)^{d_j^X + r_j^X} P(M e_j) = (-1)^{s_j^X} P(M e_j),
$$

because $d_j^X + r_j^X = (s_j^X \oplus r_j^X) + r_j^X \equiv s_j^X \pmod 2$. Likewise,

$$
U Z_j U^\dagger = (-1)^{d_j^Z + r_j^Z} P(M f_j) = (-1)^{s_j^Z} P(M f_j).
$$

Comparing these images with the definition of $M_U$ shows $M_U e_j = M e_j$ and $M_U f_j = M f_j$ for all $j$, so $\Psi([U]) = M$.

**Part 2.** First note that the sign vector of $U \in \mathcal{C}_n$ depends only on its projective class $[U] = \mathrm{U}(1)U$, since $(e^{i\alpha}U) P (e^{i\alpha}U)^\dagger = U P U^\dagger$. By Part 1, every $(s^X \mid s^Z) \in \mathbb{F}_2^{2n}$ is attained by $[CQ] \in \Psi^{-1}(\{M\})$, proving surjectivity of the sign map $\Sigma_M : \Psi^{-1}(\{M\}) \to \mathbb{F}_2^{2n}$.

For injectivity, suppose $[U], [V] \in \Psi^{-1}(\{M\})$ have the same generator sign vector $(s^X \mid s^Z)$. Then

$$
U X_j U^\dagger = (-1)^{s_j^X} P(M e_j) = V X_j V^\dagger, \qquad U Z_j U^\dagger = (-1)^{s_j^Z} P(M f_j) = V Z_j V^\dagger
$$

for every $j \in \{1, \dots, n\}$. Setting $W = V^\dagger U \in \mathrm{U}(2^n)$ gives $W X_j = X_j W$ and $W Z_j = Z_j W$ for all $j$. Writing $W|b\rangle = \sum_{b' \in \{0,1\}^n} w_{b', b}|b'\rangle$ in the computational basis, $W Z_j = Z_j W$ forces $(-1)^{b_j} w_{b', b} = (-1)^{b'_j} w_{b', b}$ for all $j$, so $w_{b', b} = 0$ whenever $b' \ne b$, and $W X_j = X_j W$ forces $w_{b \oplus e_j, b \oplus e_j} = w_{b, b}$ for all $b, j$. Hence $W = c I^{\otimes n}$ for some $c \in \mathrm{U}(1)$, giving $U = c V$ and $[U] = [V]$.

Thus $\Sigma_M$ is a bijection, so $|\Psi^{-1}(\{M\})| = |\mathbb{F}_2^{2n}| = 2^{2n}$ for every $M \in \mathrm{Sp}(2n, \mathbb{F}_2)$. Because $\Psi : \overline{\mathcal{C}}_n \to \mathrm{Sp}(2n, \mathbb{F}_2)$ is surjective, partitioning $\overline{\mathcal{C}}_n = \bigsqcup_{M \in \mathrm{Sp}(2n, \mathbb{F}_2)} \Psi^{-1}(\{M\})$ yields $|\overline{\mathcal{C}}_n| = 2^{2n} |\mathrm{Sp}(2n, \mathbb{F}_2)|$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (A Non-Identity Kernel Element and $X$-Basis Distinguishability).** Consider the single-qubit phase-flip gate $Z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} \in \mathcal{C}_1$.

1. Compute the binary symplectic matrix $M_Z \in \mathrm{Sp}(2, \mathbb{F}_2)$ and the generator sign vector $(s^X \mid s^Z) \in \mathbb{F}_2^2$ of $Z$.
2. Prove that $[Z] \in \ker \Psi$ whereas $[Z] \ne [I]$ in $\overline{\mathcal{C}}_1$.
3. Using the input state $|+\rangle = \frac{1}{\sqrt{2}}(|0\rangle + |1\rangle)$ and the measurement effect $E_+ = |+\rangle\langle +|$, prove that $Z|+\rangle$ and $I|+\rangle$ yield disjoint outcome probabilities in the $X$ basis $\{|+\rangle, |-\rangle\}$.

:::hint
Evaluate $Z X Z^\dagger$ and $Z Z Z^\dagger$ to find $M_Z$ and $(s^X \mid s^Z)$. For Part 2, compare $Z = e^{i\alpha} I$ entrywise; for Part 3, compute $Z|+\rangle = |-\rangle$ and $\operatorname{Tr}(E_+ |\psi\rangle\langle\psi|) = |\langle + | \psi \rangle|^2$.
:::

:::solution
**Formal Proof.**

**Part 1.** Since $Z^\dagger = Z$, $Z^2 = I$, and $Z X = -X Z$, conjugating the two single-qubit generators by $Z$ gives

$$
Z X Z^\dagger = -X = (-1)^1 P(1, 0), \qquad Z Z Z^\dagger = +Z = (-1)^0 P(0, 1).
$$

Reading the binary labels of the images gives columns $M_Z e_1 = (1, 0)^T$ and $M_Z f_1 = (0, 1)^T$, so $M_Z = I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$, and reading the sign exponents gives $(s^X \mid s^Z) = (1 \mid 0)$.

**Part 2.** Because $\Psi([Z]) = M_Z = I_2$, $[Z] \in \ker \Psi$ (indeed $Z \in \mathcal{P}_1$, so $[Z] \in \overline{\mathcal{P}}_1 = \ker \Psi$). If $[Z] = [I]$ in $\overline{\mathcal{C}}_1 = \mathcal{C}_1 / \mathrm{U}(1)$, there would exist $\alpha \in \mathbb{R}$ with $Z = e^{i\alpha} I$, forcing $1 = e^{i\alpha} = -1$, a contradiction. Thus $[Z] \ne [I]$.

**Part 3.** Applying $I$ and $Z$ to $|+\rangle = \frac{1}{\sqrt{2}}(|0\rangle + |1\rangle)$ gives $I|+\rangle = |+\rangle$ and $Z|+\rangle = \frac{1}{\sqrt{2}}(|0\rangle - |1\rangle) = |-\rangle$. Since $\langle + | + \rangle = 1$ and $\langle + | - \rangle = \frac{1}{2}(1 - 1) = 0$, the Born probabilities for outcome $E_+ = |+\rangle\langle +|$ are

$$
\Pr(E_+ \mid I|+\rangle) = |\langle + | + \rangle|^2 = 1, \qquad \Pr(E_+ \mid Z|+\rangle) = |\langle + | - \rangle|^2 = 0,
$$

while the complementary outcome $E_- = |-\rangle\langle -| = I - E_+$ occurs with probability $0$ on $I|+\rangle$ and $1$ on $Z|+\rangle$. Hence measuring in the $X$ basis distinguishes $Z$ from $I$ with certainty on input $|+\rangle$. $\square$
:::

**Exercise 2 (Structure and Exact Order of $\overline{\mathcal{C}}_1$ via $\mathrm{Sp}(2, \mathbb{F}_2)$).** Let $F = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathbb{F}_2^{2 \times 2}$ and $J = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ over $\mathbb{F}_2$.

1. Prove that $F \in \mathrm{Sp}(2, \mathbb{F}_2)$ (i.e., $F^T J F = J$) if and only if $\det F \equiv ad + bc \equiv 1 \pmod 2$, so $\mathrm{Sp}(2, \mathbb{F}_2) = \mathrm{SL}(2, \mathbb{F}_2)$.
2. Count all matrices in $\mathrm{Sp}(2, \mathbb{F}_2)$ explicitly and deduce from $\overline{\mathcal{C}}_1 / \overline{\mathcal{P}}_1 \cong \mathrm{Sp}(2, \mathbb{F}_2)$ that $|\overline{\mathcal{C}}_1| = 24$.

:::hint
Multiply $F^T J F$ directly using $2 \equiv 0 \pmod 2$ and $-1 \equiv +1 \pmod 2$. To count invertible $2 \times 2$ matrices over $\mathbb{F}_2$, count valid choices for the first column $(a, c)^T$ and then for the second column $(b, d)^T$.
:::

:::solution
**Formal Proof.**

**Part 1.** Multiplying out $F^T J F$ over $\mathbb{F}_2$ (where $2ac \equiv 2bd \equiv 0 \pmod 2$ and $+1 \equiv -1 \pmod 2$) gives

$$
F^T J F = \begin{pmatrix} a & c \\ b & d \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} a & b \\ c & d \end{pmatrix} = \begin{pmatrix} c & a \\ d & b \end{pmatrix}\begin{pmatrix} a & b \\ c & d \end{pmatrix} = \begin{pmatrix} 2ac & ad + bc \\ ad + bc & 2bd \end{pmatrix} \equiv \begin{pmatrix} 0 & ad + bc \\ ad + bc & 0 \end{pmatrix} \pmod 2.
$$

Comparing entries with $J = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ shows that $F^T J F = J$ holds if and only if $ad + bc \equiv 1 \pmod 2$. Since $\det F = ad - bc \equiv ad + bc \pmod 2$, this condition is equivalent to $\det F = 1$ in $\mathbb{F}_2$, proving $\mathrm{Sp}(2, \mathbb{F}_2) = \mathrm{SL}(2, \mathbb{F}_2)$.

**Part 2.** A matrix $F \in \mathbb{F}_2^{2\times 2}$ has $\det F = 1$ over $\mathbb{F}_2$ if and only if its two columns are linearly independent in $\mathbb{F}_2^2$. The first column $(a, c)^T$ can be any nonzero vector in $\mathbb{F}_2^2$, giving $2^2 - 1 = 3$ choices. Once $(a, c)^T$ is fixed, its scalar multiples in $\mathbb{F}_2^2$ are $\{(0, 0)^T, (a, c)^T\}$, so the second column $(b, d)^T$ can be any vector outside this $2$-element line, leaving $4 - 2 = 2$ choices. Hence $|\mathrm{Sp}(2, \mathbb{F}_2)| = 3 \cdot 2 = 6$.

Because $\overline{\mathcal{C}}_1 / \overline{\mathcal{P}}_1 \cong \mathrm{Sp}(2, \mathbb{F}_2)$ and $|\overline{\mathcal{P}}_1| = |\mathbb{F}_2^2| = 4$, Lagrange's theorem gives

$$
|\overline{\mathcal{C}}_1| = |\overline{\mathcal{P}}_1| \cdot |\mathrm{Sp}(2, \mathbb{F}_2)| = 4 \cdot 6 = 24.
$$

This proves that the single-qubit projective Clifford group has order $24$. $\square$
:::

**Exercise 3 (Lifting a Symplectic Matrix and Realizing Target Generator Signs).** Let $M = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} \in \mathbb{F}_2^{2\times 2}$, and consider the single-qubit Clifford circuit $C = H S H \in \mathcal{C}_1$.

1. Verify that $M \in \mathrm{Sp}(2, \mathbb{F}_2)$, compute $C X C^\dagger$ and $C Z C^\dagger$, and verify that $\Psi([C]) = M$ while determining the generator sign vector $(r^X \mid r^Z)$ of $C$.
2. Construct a Pauli correction $Q \in \mathcal{P}_1$ such that $U = C Q \in \mathcal{C}_1$ realizes the same symplectic matrix $\Psi([U]) = M$ with target generator signs $(s^X \mid s^Z) = (1 \mid 0)$, and verify by direct conjugation that $U X U^\dagger = -X$ and $U Z U^\dagger = +Y$.

:::hint
Use $H X H = Z$, $H Z H = X$, $H Y H = -Y$, $S X S^\dagger = Y$, and $S Z S^\dagger = Z$. Then build $Q = X^{d^Z} Z^{d^X}$ where $d^X = s^X \oplus r^X$ and $d^Z = s^Z \oplus r^Z$.
:::

:::solution
**Formal Proof.**

**Part 1.** Over $\mathbb{F}_2$, $\det M = 1\cdot 1 + 1\cdot 0 = 1$, so $M \in \mathrm{Sp}(2, \mathbb{F}_2)$. For $C = H S H$, we have $C^\dagger = H S^\dagger H$. Conjugating $X$ and $Z$ step by step gives:

$$
C X C^\dagger = H (S (H X H) S^\dagger) H = H (S Z S^\dagger) H = H Z H = +X = (-1)^0 P(1, 0),
$$

$$
C Z C^\dagger = H (S (H Z H) S^\dagger) H = H (S X S^\dagger) H = H Y H = -Y = (-1)^1 P(1, 1).
$$

Hence the columns of $M_C = \Psi([C])$ are $(1, 0)^T$ and $(1, 1)^T$, matching $M = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, and the generator sign vector of $C$ is $(r^X \mid r^Z) = (0 \mid 1)$.

**Part 2.** To achieve target signs $(s^X \mid s^Z) = (1 \mid 0)$, set the discrepancy bits

$$
d^X = s^X \oplus r^X = 1 \oplus 0 = 1, \qquad d^Z = s^Z \oplus r^Z = 0 \oplus 1 = 1,
$$

and choose the Pauli correction $Q = X^{d^Z} Z^{d^X} = X Z = -i Y \in \mathcal{P}_1$ (equivalently $Q' = Y = i Q$ up to global phase). Defining $U = C Q = (H S H)(X Z)$ and using $(XZ) X (XZ)^\dagger = X Z X Z X = -X$ and $(XZ) Z (XZ)^\dagger = X Z^3 X = X Z X = -Z$, we obtain

$$
U X U^\dagger = C (-X) C^\dagger = - C X C^\dagger = -X = (-1)^1 P(1, 0),
$$

$$
U Z U^\dagger = C (-Z) C^\dagger = - C Z C^\dagger = -(-Y) = +Y = (-1)^0 P(1, 1).
$$

Thus $\Psi([U]) = M$ and $U$ has exact generator sign vector $(s^X \mid s^Z) = (1 \mid 0)$. $\square$
:::`
  },

  'L24-symplectic-transvections': {
    lemmaSection: String.raw`### Supporting Lemma: Symplectic Conjugation Covariance and Unit Determinant of Transvections

In decomposition algorithms over a finite-dimensional symplectic space $(V, B)$, transvections behave covariantly under symplectic changes of basis and always have determinant $1$, even over fields of characteristic $2$. The following lemma proves both structural properties together with the unipotence relation $(T_{v, c} - I)^2 = 0$.

:::lemma Symplectic Conjugation Covariance, Unipotence, and Determinant of Transvections

Let $(V, B)$ be a $2n$-dimensional symplectic vector space over any field $F$ (with $B$ alternating and nondegenerate). For any vector $v \in V$, scalar $c \in F$, and symplectic transformation $M \in \mathrm{Sp}(V, B)$:

1. **(Conjugation Covariance):** $M \circ T_{v, c} \circ M^{-1} = T_{Mv, c}$.
2. **(Unipotence):** $(T_{v, c} - I)^2 = 0$.
3. **(Unit Determinant):** $\det(T_{v, c}) = 1$.

:::proof

**Part 1.** Because $M \in \mathrm{Sp}(V, B)$ is invertible and preserves $B$, for every $x \in V$ we have

$$
B(v, M^{-1} x) = B\bigl(M v,\, M(M^{-1} x)\bigr) = B(Mv, x).
$$

Evaluating $(M \circ T_{v, c} \circ M^{-1})(x)$ by linearity of $M$ yields

$$
(M \circ T_{v, c} \circ M^{-1})(x) = M\bigl(M^{-1} x + c B(v, M^{-1} x) v\bigr) = x + c B(Mv, x) Mv = T_{Mv, c}(x),
$$

so $M \circ T_{v, c} \circ M^{-1} = T_{Mv, c}$.

**Part 2.** For every $x \in V$, $(T_{v, c} - I)(x) = c B(v, x) v$. Applying $T_{v, c} - I$ a second time and using linearity together with the alternating hypothesis $B(v, v) = 0$ gives

$$
(T_{v, c} - I)^2(x) = (T_{v, c} - I)\bigl(c B(v, x) v\bigr) = c B(v, x) \cdot c B(v, v) v = 0.
$$

Thus $(T_{v, c} - I)^2 = 0$.

**Part 3.** If $v = 0$ or $c = 0$, then $T_{v, c} = I$ and $\det(T_{v, c}) = 1$. Assume $v \ne 0$ and $c \ne 0$. Because $B$ is nondegenerate, the linear functional $\ell_v : V \to F$ defined by $\ell_v(x) = B(v, x)$ is nonzero and therefore surjective onto the $1$-dimensional space $F$. By rank–nullity, its kernel $v^\perp = \ker(\ell_v)$ has dimension $2n - 1$. Since $B(v, v) = 0$, we have $v \in v^\perp$, so we may extend $e_1 := v$ to a basis $(e_1, e_2, \dots, e_{2n-1})$ of $v^\perp$. Picking any vector $u \in V \setminus v^\perp$ yields a basis $(e_1, \dots, e_{2n-1}, u)$ of $V$.

Evaluating $T_{v, c}$ on each basis vector gives:
- $T_{v, c}(e_k) = e_k + c B(v, e_k) v = e_k$ for all $1 \le k \le 2n - 1$ (since $e_k \in v^\perp$), and
- $T_{v, c}(u) = u + c B(v, u) e_1$.

In this basis, the matrix of $T_{v, c}$ is upper triangular with all $2n$ diagonal entries equal to $1$ (the only off-diagonal nonzero entry is $c B(v, u)$ in position $(1, 2n)$). Since the determinant of a triangular matrix is the product of its diagonal entries, $\det(T_{v, c}) = 1^{2n} = 1$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Fixed-Point Hyperplane, Composition, and Inverse Over Any Characteristic).** Let $(V, B)$ be a finite-dimensional symplectic space over an arbitrary field $F$ (including $\operatorname{char}(F) = 2$, keeping the alternating condition $B(v, v) = 0$ explicit). For $v \in V$ and $c, d \in F$:

1. Prove that $T_{v, c}(x) = x$ for every $x \in v^\perp$, and prove conversely that if $v \ne 0$ and $c \ne 0$, then $\{x \in V : T_{v, c}(x) = x\} = v^\perp$.
2. Compute $(T_{v, c} \circ T_{v, d})(x)$ directly, highlighting the exact step where $B(v, v) = 0$ is used (and why skew-symmetry $B(x, y) = -B(y, x)$ alone would fail to imply $B(v, v) = 0$ when $\operatorname{char}(F) = 2$).
3. Determine necessary and sufficient conditions on $(v, c, d)$ for $T_{v, c} \circ T_{v, d} = I$, deduce directly that $T_{v, c}^{-1} = T_{v, -c}$, and show that when $\operatorname{char}(F) = 2$, $T_{v, c}$ is an involution ($T_{v, c}^2 = I$).

:::hint
Use nondegeneracy of $B$ in Part 3 to find $x \in V$ with $B(v, x) \ne 0$ whenever $v \ne 0$. For the characteristic-$2$ remark in Part 2, compare $B(v, v) = 0$ against the standard dot product $B_{\mathrm{dot}}(x, y) = x^T y$ on $\mathbb{F}_2^2$.
:::

:::solution
**Formal Proof.**

**Part 1.** If $x \in v^\perp$, then $B(v, x) = 0$ by definition, so $T_{v, c}(x) = x + c \cdot 0 \cdot v = x$. Conversely, suppose $v \ne 0$, $c \ne 0$, and $T_{v, c}(x) = x$. Then $c B(v, x) v = 0$ in the $F$-vector space $V$. Because $v \ne 0$, the scalar coefficient $c B(v, x)$ must be $0$, and since $c \ne 0$ in the field $F$, this forces $B(v, x) = 0$, i.e., $x \in v^\perp$.

**Part 2.** For any $x \in V$, expanding by linearity of $B(v, \cdot)$ gives

$$
\begin{aligned}
(T_{v, c} \circ T_{v, d})(x)
&= T_{v, d}(x) + c B\bigl(v,\, x + d B(v, x) v\bigr) v \\
&= x + d B(v, x) v + c\bigl(B(v, x) + d B(v, x) B(v, v)\bigr) v \\
&= x + (c + d) B(v, x) v + c d B(v, x) B(v, v) v.
\end{aligned}
$$

Here the alternating hypothesis $B(v, v) = 0$ eliminates the final term $c d B(v, x) B(v, v) v$, yielding $(T_{v, c} \circ T_{v, d})(x) = x + (c + d) B(v, x) v = T_{v, c+d}(x)$. When $\operatorname{char}(F) \ne 2$, skew-symmetry $B(v, v) = -B(v, v)$ implies $2 B(v, v) = 0$ and hence $B(v, v) = 0$. When $\operatorname{char}(F) = 2$, however, $2 = 0$ and $+1 = -1$, so skew-symmetry $B(x, y) = -B(y, x)$ reduces to symmetry $B(x, y) = B(y, x)$ and places no constraint on $B(v, v)$. For instance, on $F = \mathbb{F}_2$ with the non-alternating symmetric form $B_{\mathrm{dot}}(x, y) = x_1 y_1 + x_2 y_2$ and $v = (1, 0)^T$, we have $B_{\mathrm{dot}}(v, v) = 1 \ne 0$, and the map $S(x) = x + B_{\mathrm{dot}}(v, x) v$ satisfies $S(v) = v + 1\cdot v = 0$, which is not even invertible. Thus $B(v, v) = 0$ must be imposed explicitly in characteristic $2$.

**Part 3.** From Part 2, $T_{v, c} \circ T_{v, d} = T_{v, c+d}$ equals $I$ if and only if $(c + d) B(v, x) v = 0$ for all $x \in V$. If $v = 0$, this holds for all $c, d \in F$; if $v \ne 0$, nondegeneracy of $B$ guarantees some $x \in V$ with $B(v, x) \ne 0$, so $(c + d) B(v, x) v = 0$ holds if and only if $c + d = 0$ (i.e., $d = -c$). In particular, setting $d = -c$ gives $T_{v, c} \circ T_{v, -c} = T_{v, 0} = I$ and $T_{v, -c} \circ T_{v, c} = I$, proving $T_{v, c}^{-1} = T_{v, -c}$. When $\operatorname{char}(F) = 2$, $-c = c$ for every $c \in F$, so $T_{v, c}^2 = T_{v, c+c} = T_{v, 0} = I$. $\square$
:::

**Exercise 2 (Unit Determinant of $\mathrm{Sp}(2n, F)$ and Transvection Factorization in $\mathrm{Sp}(2, \mathbb{F}_2)$).**

1. Combine the transvection generation theorem for $\mathrm{Sp}(2n, F)$ with the fact that $\det(T_{v, c}) = 1$ to prove that $\det(M) = 1$ for every $M \in \mathrm{Sp}(2n, F)$ over any field $F$.
2. Over $F = \mathbb{F}_2$, verify that $M = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$ belongs to $\mathrm{Sp}(2, \mathbb{F}_2)$ (with $J = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$), and express $M$ explicitly as a product of the binary axis transvections $t_Z = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$ and $t_X = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$.

:::hint
In Part 1, apply multiplicativity of the determinant to $M = T_{v_1, c_1} \cdots T_{v_k, c_k}$. In Part 2, compare $t_Z t_X$ and $t_X t_Z$ over $\mathbb{F}_2$.
:::

:::solution
**Formal Proof.**

**Part 1.** Let $M \in \mathrm{Sp}(2n, F)$. By the generation theorem for $\mathrm{Sp}(2n, F)$, there exist an integer $k$ ($0 \le k \le 4n$), vectors $v_1, \dots, v_k \in V$, and scalars $c_1, \dots, c_k \in F$ such that

$$
M = T_{v_1, c_1} T_{v_2, c_2} \cdots T_{v_k, c_k}.
$$

Because the determinant is multiplicative ($\det(AB) = \det(A)\det(B)$) and $\det(T_{v_r, c_r}) = 1$ for every transvection (with empty product equal to $\det(I) = 1$), we obtain

$$
\det(M) = \prod_{r=1}^k \det(T_{v_r, c_r}) = 1^k = 1.
$$

**Part 2.** Computing $M^T J M$ over $\mathbb{F}_2$ (where $1 + 1 = 0$) gives

$$
M^T J M = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 1 + 1 & 1 + 0 \\ 0 + 1 & 0 + 0 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = J,
$$

so $M \in \mathrm{Sp}(2, \mathbb{F}_2)$. Multiplying $t_Z$ and $t_X$ over $\mathbb{F}_2$ gives

$$
t_Z t_X = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 1 & 1 + 1 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix} = M.
$$

Thus $M$ factors as the product $t_Z t_X$ of length $2 \le 4(1)$. $\square$
:::

**Exercise 3 (Symplectic Routing Lemma for Orthogonal Pairs).** In the inductive proof that transvections generate $\mathrm{Sp}(2n, F)$, the two-transvection routing step handles distinct nonzero vectors $u, w \in V \setminus \{0\}$ satisfying $B(u, w) = 0$. Prove rigorously every step of this construction over an arbitrary field $F$:

1. Show that for every nonzero $x \in V$, $x^\perp$ is a proper subspace of $V$ with $\dim(x^\perp) = 2n - 1$.
2. Show that if $u^\perp \ne w^\perp$, neither hyperplane contains the other, so there exist vectors $a \in u^\perp \setminus w^\perp$ and $b \in w^\perp \setminus u^\perp$.
3. Set $z = a + b$ when $u^\perp \ne w^\perp$ (and pick any $z \in V \setminus u^\perp$ when $u^\perp = w^\perp$). Prove that $B(u, z) \ne 0$ and $B(z, w) \ne 0$, and verify that $T_{z - w, -B(z, w)^{-1}} \circ T_{u - z, -B(u, z)^{-1}}$ maps $u$ to $w$.

:::hint
In Part 1, apply rank–nullity to the linear functional $y \mapsto B(x, y)$. In Part 2, compare dimensions if one hyperplane were contained in the other. In Part 3, verify $B(u - z, u) = B(u, z)$ and $B(z - w, z) = B(z, w)$ using alternating skew-symmetry $B(x, y) = -B(y, x)$ and $B(x, x) = 0$.
:::

:::solution
**Formal Proof.**

**Part 1.** Fix $x \in V \setminus \{0\}$ and define $\ell_x : V \to F$ by $\ell_x(y) = B(x, y)$. Because $B$ is bilinear, $\ell_x$ is $F$-linear, and by nondegeneracy of $B$, there exists $y_0 \in V$ such that $\ell_x(y_0) = B(x, y_0) \ne 0$. Hence $\ell_x : V \to F$ is surjective onto the $1$-dimensional field $F$ ($\operatorname{rank}(\ell_x) = 1$). By rank–nullity,

$$
\dim(x^\perp) = \dim(\ker \ell_x) = \dim(V) - 1 = 2n - 1 < 2n,
$$

so $x^\perp$ is a proper hyperplane of $V$.

**Part 2.** Assume $u^\perp \ne w^\perp$. If $u^\perp \subseteq w^\perp$, then since $\dim(u^\perp) = 2n - 1 = \dim(w^\perp) < \infty$, equality of dimensions would force $u^\perp = w^\perp$, a contradiction. Similarly $w^\perp \not\subseteq u^\perp$. Consequently, both differences $u^\perp \setminus w^\perp$ and $w^\perp \setminus u^\perp$ are nonempty, supplying $a \in u^\perp \setminus w^\perp$ and $b \in w^\perp \setminus u^\perp$.

**Part 3.**
- If $u^\perp = w^\perp$, Part 1 guarantees $V \setminus u^\perp \ne \emptyset$; picking any $z \in V \setminus u^\perp$ gives $B(u, z) \ne 0$ and $B(z, w) = -B(w, z) \ne 0$ (since $z \notin u^\perp = w^\perp$).
- If $u^\perp \ne w^\perp$, set $z = a + b$ with $a \in u^\perp \setminus w^\perp$ and $b \in w^\perp \setminus u^\perp$. By bilinearity and $B(u, a) = 0$, $B(b, w) = -B(w, b) = 0$:

$$
B(u, z) = B(u, a) + B(u, b) = 0 + B(u, b) = B(u, b) \ne 0 \quad (\text{since } b \notin u^\perp),
$$

$$
B(z, w) = B(a, w) + B(b, w) = -B(w, a) + 0 = -B(w, a) \ne 0 \quad (\text{since } a \notin w^\perp).
$$

Finally, set $c_1 = -B(u, z)^{-1}$ and $c_2 = -B(z, w)^{-1}$. Using $B(u, u) = 0$ and $B(z, u) = -B(u, z)$, we have $B(u - z, u) = B(u, u) - B(z, u) = B(u, z)$, so

$$
T_{u - z, c_1}(u) = u - B(u, z)^{-1} B(u, z)(u - z) = u - (u - z) = z.
$$

Likewise, $B(z - w, z) = B(z, z) - B(w, z) = B(z, w)$, so

$$
T_{z - w, c_2}(z) = z - B(z, w)^{-1} B(z, w)(z - w) = z - (z - w) = w.
$$

Therefore $(T_{z - w, c_2} \circ T_{u - z, c_1})(u) = w$. $\square$
:::`
  }
};
