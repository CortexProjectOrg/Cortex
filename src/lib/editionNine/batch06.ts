import type { EditionNineContentUpgrade } from './types';

export const EDITION_NINE_BATCH_06: Record<string, EditionNineContentUpgrade> = {
  'L61-quantum-channels-kraus': {
    lemmaSection: String.raw`### Supporting Lemma: Unitary Equivalence of Kraus Representations

A single quantum channel admits infinitely many distinct Kraus decompositions, which correspond to different Stinespring measurement models on the environment. Before attributing physical meaning to individual Kraus outcomes, one needs the exact algebraic relationship linking any two operator-sum decompositions of the same completely positive map.

:::lemma Unitary Freedom of Kraus Representations

Let $\Phi: \mathcal{M}_{d_A}(\mathbb{C}) \to \mathcal{M}_{d_B}(\mathbb{C})$ be a completely positive linear map, and let $\{K_k\}_{k=1}^m$ and $\{M_j\}_{j=1}^m$ be two families in $\mathbb{C}^{d_B \times d_A}$ (padding the shorter list with zero matrices if needed so both have length $m$). Then

$$
\sum_{j=1}^m M_j X M_j^\dagger = \sum_{k=1}^m K_k X K_k^\dagger \qquad \text{for all } X \in \mathcal{M}_{d_A}(\mathbb{C})
$$

if and only if there exists an $m \times m$ unitary matrix $W \in \mathbb{C}^{m \times m}$ ($W^\dagger W = W W^\dagger = I_m$) such that

$$
M_j = \sum_{k=1}^m W_{jk} K_k \qquad \text{for every } j \in \{1, \dots, m\}.
$$

:::proof

First assume $M_j = \sum_{k=1}^m W_{jk} K_k$ for a unitary matrix $W \in \mathbb{C}^{m \times m}$. By linearity and $(W_{j\ell} K_\ell)^\dagger = W_{j\ell}^* K_\ell^\dagger$, for every $X \in \mathcal{M}_{d_A}(\mathbb{C})$ we compute

$$
\sum_{j=1}^m M_j X M_j^\dagger = \sum_{j=1}^m \sum_{k,\ell=1}^m W_{jk} W_{j\ell}^* K_k X K_\ell^\dagger = \sum_{k,\ell=1}^m \left(\sum_{j=1}^m (W^\dagger)_{\ell j} W_{jk}\right) K_k X K_\ell^\dagger = \sum_{k,\ell=1}^m \delta_{\ell k} K_k X K_\ell^\dagger = \sum_{k=1}^m K_k X K_k^\dagger,
$$

because $W^\dagger W = I_m$.

Conversely, suppose $\Phi(X) = \sum_{k=1}^m K_k X K_k^\dagger = \sum_{j=1}^m M_j X M_j^\dagger$ for all $X \in \mathcal{M}_{d_A}(\mathbb{C})$. Let $\{|a\rangle\}_{a=0}^{d_A-1}$ be the computational basis of $\mathbb{C}^{d_A}$ and $|\Omega\rangle = \sum_{a=0}^{d_A-1} |a\rangle \otimes |a\rangle$. Define vectors $|u_k\rangle = (I_{d_A} \otimes K_k)|\Omega\rangle = \sum_{a=0}^{d_A-1} |a\rangle \otimes K_k |a\rangle$ and $|w_j\rangle = (I_{d_A} \otimes M_j)|\Omega\rangle = \sum_{a=0}^{d_A-1} |a\rangle \otimes M_j |a\rangle$ in $\mathbb{C}^{d_A} \otimes \mathbb{C}^{d_B}$. Expanding the Choi matrix $J(\Phi) = (\mathcal{I}_{d_A} \otimes \Phi)(|\Omega\rangle\langle\Omega|)$ in both representations gives

$$
\sum_{k=1}^m |u_k\rangle\langle u_k| = \sum_{a,b=0}^{d_A-1} |a\rangle\langle b| \otimes \left(\sum_{k=1}^m K_k |a\rangle\langle b| K_k^\dagger\right) = J(\Phi) = \sum_{a,b=0}^{d_A-1} |a\rangle\langle b| \otimes \left(\sum_{j=1}^m M_j |a\rangle\langle b| M_j^\dagger\right) = \sum_{j=1}^m |w_j\rangle\langle w_j|.
$$

Because $J(\Phi)$ is positive semidefinite of rank $r = \operatorname{rank}(J(\Phi)) \le m$ (as a sum of $m$ rank-at-most-one matrices), the spectral theorem yields an orthonormal set of eigenvectors $\{|e_\alpha\rangle\}_{\alpha=1}^r$ for $\operatorname{im}(J(\Phi))$ with strictly positive eigenvalues $\lambda_1, \dots, \lambda_r > 0$ such that $J(\Phi) = \sum_{\alpha=1}^r \lambda_\alpha |e_\alpha\rangle\langle e_\alpha|$. Set $|v_\alpha\rangle = \sqrt{\lambda_\alpha}|e_\alpha\rangle$ for $1 \le \alpha \le r$ and $|v_\alpha\rangle = 0$ for $r < \alpha \le m$.

For any vector $|z\rangle \in \ker(J(\Phi))$, we have $0 = \langle z | J(\Phi) | z \rangle = \sum_{k=1}^m |\langle z | u_k \rangle|^2$, forcing $\langle z | u_k \rangle = 0$ for every $k$. Because $J(\Phi)$ is Hermitian, $\ker(J(\Phi))^\perp = \operatorname{im}(J(\Phi)) = \operatorname{span}\{|e_1\rangle, \dots, |e_r\rangle\}$, so each $|u_k\rangle$ expands uniquely as $|u_k\rangle = \sum_{\alpha=1}^r c_{k\alpha} |e_\alpha\rangle$ with $c_{k\alpha} = \langle e_\alpha | u_k \rangle$. Substituting into $\sum_{k=1}^m |u_k\rangle\langle u_k| = J(\Phi)$ and applying $\langle e_\alpha | \cdot | e_\beta \rangle$ yields

$$
\sum_{k=1}^m c_{k\alpha} c_{k\beta}^* = \lambda_\alpha \delta_{\alpha\beta} \qquad (1 \le \alpha, \beta \le r).
$$

Define $A \in \mathbb{C}^{m \times r}$ by $A_{k\alpha} = c_{k\alpha}/\sqrt{\lambda_\alpha}$. Taking complex conjugates in the identity above gives $(A^\dagger A)_{\beta\alpha} = \sum_{k=1}^m A_{k\beta}^* A_{k\alpha} = \delta_{\beta\alpha}$, so the $r$ columns of $A$ are orthonormal in $\mathbb{C}^m$. By Gram–Schmidt orthogonalization, extend these $r$ columns to an $m \times m$ unitary matrix $U_1 \in \mathbb{C}^{m \times m}$ whose first $r$ columns coincide with $A$. Since $|v_\alpha\rangle = 0$ for $\alpha > r$, we obtain

$$
|u_k\rangle = \sum_{\alpha=1}^r A_{k\alpha} \sqrt{\lambda_\alpha} |e_\alpha\rangle = \sum_{\alpha=1}^m (U_1)_{k\alpha} |v_\alpha\rangle \qquad (1 \le k \le m).
$$

Applying the identical construction to $\{|w_j\rangle\}_{j=1}^m$ produces an $m \times m$ unitary matrix $U_2 \in \mathbb{C}^{m \times m}$ satisfying $|w_j\rangle = \sum_{\alpha=1}^m (U_2)_{j\alpha} |v_\alpha\rangle$. Setting $W = U_2 U_1^\dagger$ (which is unitary as a product of unitaries) gives $U_2 = W U_1$, and therefore

$$
|w_j\rangle = \sum_{\alpha=1}^m \sum_{k=1}^m W_{jk} (U_1)_{k\alpha} |v_\alpha\rangle = \sum_{k=1}^m W_{jk} |u_k\rangle \qquad (1 \le j \le m).
$$

Applying $(\langle a| \otimes I_{d_B})$ to both sides for each computational basis vector $|a\rangle \in \mathbb{C}^{d_A}$ yields $M_j |a\rangle = \sum_{k=1}^m W_{jk} K_k |a\rangle$ for all $0 \le a < d_A$, which proves $M_j = \sum_{k=1}^m W_{jk} K_k$. $\square$

:::

:::`,
    exercise: String.raw`1. Let $\Phi_1: \mathcal{M}_{d_A}(\mathbb{C}) \to \mathcal{M}_{d_B}(\mathbb{C})$ and $\Phi_2: \mathcal{M}_{d_B}(\mathbb{C}) \to \mathcal{M}_{d_C}(\mathbb{C})$ be quantum channels with Kraus families $\{K_k\}_{k=1}^m \subset \mathbb{C}^{d_B \times d_A}$ and $\{L_j\}_{j=1}^n \subset \mathbb{C}^{d_C \times d_B}$, respectively. Prove that the composite map $\Phi_2 \circ \Phi_1$ admits the Kraus operators $\{L_j K_k\}_{1 \le j \le n,\; 1 \le k \le m}$ in that order, verify directly that these operators satisfy Kraus completeness $\sum_{j=1}^n \sum_{k=1}^m (L_j K_k)^\dagger (L_j K_k) = I_{d_A}$, and conclude that the set of CPTP maps is closed under composition.

:::hint
Substitute $\Phi_1(X) = \sum_{k=1}^m K_k X K_k^\dagger$ into the Kraus expansion of $\Phi_2$ using linearity, apply $(L_j K_k)^\dagger = K_k^\dagger L_j^\dagger$, and sum over $j$ before summing over $k$.
:::

:::solution
**Formal Proof.**
For every $X \in \mathcal{M}_{d_A}(\mathbb{C})$, linearity of matrix multiplication and of $\Phi_2$ gives

$$
(\Phi_2 \circ \Phi_1)(X) = \Phi_2\!\left(\sum_{k=1}^m K_k X K_k^\dagger\right) = \sum_{j=1}^n L_j \left(\sum_{k=1}^m K_k X K_k^\dagger\right) L_j^\dagger = \sum_{j=1}^n \sum_{k=1}^m (L_j K_k) X (L_j K_k)^\dagger,
$$

because $(L_j K_k)^\dagger = K_k^\dagger L_j^\dagger$. Thus $\{L_j K_k\}_{1 \le j \le n,\; 1 \le k \le m}$ is a finite Kraus family in $\mathbb{C}^{d_C \times d_A}$ for $\Phi_2 \circ \Phi_1$. Using the completeness identities $\sum_{j=1}^n L_j^\dagger L_j = I_{d_B}$ and $\sum_{k=1}^m K_k^\dagger K_k = I_{d_A}$, we compute

$$
\sum_{j=1}^n \sum_{k=1}^m (L_j K_k)^\dagger (L_j K_k) = \sum_{k=1}^m K_k^\dagger \left(\sum_{j=1}^n L_j^\dagger L_j\right) K_k = \sum_{k=1}^m K_k^\dagger I_{d_B} K_k = \sum_{k=1}^m K_k^\dagger K_k = I_{d_A}.
$$

By the Choi–Kraus theorem, $\Phi_2 \circ \Phi_1$ is completely positive and trace preserving. $\square$
:::

2. For $d \ge 2$, define the transpose map $\mathcal{T}: \mathcal{M}_d(\mathbb{C}) \to \mathcal{M}_d(\mathbb{C})$ by $\mathcal{T}(X) = X^{\mathsf{T}}$ relative to the computational basis $\{|a\rangle\}_{a=0}^{d-1}$. Prove that $\mathcal{T}$ is positive and trace preserving, yet $\mathcal{T}$ is not completely positive by computing its Choi matrix $J(\mathcal{T}) = (\mathcal{I}_d \otimes \mathcal{T})(|\Omega\rangle\langle\Omega|)$ and exhibiting a unit vector $|\phi\rangle \in \mathbb{C}^d \otimes \mathbb{C}^d$ with $\langle\phi|J(\mathcal{T})|\phi\rangle < 0$.

:::hint
For positivity, relate $\langle v | X^{\mathsf{T}} | v \rangle$ to $\langle v^* | X | v^* \rangle$, where $v^*$ is the entrywise complex conjugate of $v$. For non-CP, expand $J(\mathcal{T}) = \sum_{a,b=0}^{d-1} |a\rangle\langle b| \otimes |b\rangle\langle a|$ and test it against the antisymmetric state $|\phi\rangle = \frac{1}{\sqrt{2}}(|01\rangle - |10\rangle)$.
:::

:::solution
**Formal Proof.**
First check trace preservation: for any $X \in \mathcal{M}_d(\mathbb{C})$, the diagonal entries of $X^{\mathsf{T}}$ coincide with those of $X$, so $\operatorname{Tr}(\mathcal{T}(X)) = \sum_{a=0}^{d-1} (X^{\mathsf{T}})_{aa} = \sum_{a=0}^{d-1} X_{aa} = \operatorname{Tr}(X)$.

Next check positivity: suppose $X \succeq 0$, so in particular $X = X^\dagger$ (hence $X^{\mathsf{T}}$ is also Hermitian since $(X^{\mathsf{T}})^\dagger = (X^\dagger)^{\mathsf{T}} = X^{\mathsf{T}}$). For any vector $|v\rangle = \sum_{a=0}^{d-1} v_a |a\rangle \in \mathbb{C}^d$, let $|v^*\rangle = \sum_{a=0}^{d-1} v_a^* |a\rangle$. Expanding in the computational basis gives

$$
\langle v | X^{\mathsf{T}} | v \rangle = \sum_{a,b=0}^{d-1} v_a^* (X^{\mathsf{T}})_{ab} v_b = \sum_{a,b=0}^{d-1} v_a^* X_{ba} v_b = \sum_{a,b=0}^{d-1} (v_b^*)^* X_{ba} v_a^* = \langle v^* | X | v^* \rangle \ge 0,
$$

because $X \succeq 0$. Hence $\mathcal{T}(X) \succeq 0$, so $\mathcal{T}$ is positive.

Finally, compute the Choi matrix using $\mathcal{T}(|a\rangle\langle b|) = (|a\rangle\langle b|)^{\mathsf{T}} = |b\rangle\langle a|$:

$$
J(\mathcal{T}) = \sum_{a,b=0}^{d-1} |a\rangle\langle b| \otimes \mathcal{T}(|a\rangle\langle b|) = \sum_{a,b=0}^{d-1} |a\rangle\langle b| \otimes |b\rangle\langle a| = \sum_{a,b=0}^{d-1} |ab\rangle\langle ba|.
$$

Since $d \ge 2$, the antisymmetric vector $|\phi\rangle = \frac{1}{\sqrt{2}}(|01\rangle - |10\rangle) \in \mathbb{C}^d \otimes \mathbb{C}^d$ has unit norm and satisfies $J(\mathcal{T})|01\rangle = |10\rangle$ and $J(\mathcal{T})|10\rangle = |01\rangle$, so $J(\mathcal{T})|\phi\rangle = -|\phi\rangle$. Therefore $\langle\phi|J(\mathcal{T})|\phi\rangle = -1 < 0$, showing $J(\mathcal{T}) \not\succeq 0$. Because $|\Omega\rangle\langle\Omega| \succeq 0$ yet $(\mathcal{I}_d \otimes \mathcal{T})(|\Omega\rangle\langle\Omega|)$ is not positive semidefinite, $\mathcal{T}$ is not completely positive. $\square$
:::

3. Let $p \in [0, 1]$, $K_0 = \sqrt{1-p}\,I_2$, and $K_1 = \sqrt{p}\,Z$, where $Z = \operatorname{diag}(1, -1)$. Prove that $\{K_0, K_1\}$ satisfies Kraus completeness, derive the explicit matrix action of the induced channel $\mathcal{E}_p(\rho) = K_0 \rho K_0^\dagger + K_1 \rho K_1^\dagger$ on an arbitrary single-qubit density matrix $\rho = \begin{pmatrix} a & c \\ c^* & 1-a \end{pmatrix}$ ($a \in [0, 1]$, $|c|^2 \le a(1-a)$), and prove that $\operatorname{Tr}(\mathcal{E}_p(\rho)^2) \le \operatorname{Tr}(\rho^2)$ with strict inequality whenever $p \in (0, 1)$ and $c \neq 0$.

:::hint
Verify $K_0^\dagger K_0 + K_1^\dagger K_1 = I_2$ using $Z^\dagger = Z$ and $Z^2 = I_2$, compute $Z\rho Z$ directly by matrix multiplication, and factor $\operatorname{Tr}(\rho^2) - \operatorname{Tr}(\mathcal{E}_p(\rho)^2)$.
:::

:::solution
**Formal Proof.**
Because $I_2^\dagger = I_2$, $Z^\dagger = Z$, and $Z^2 = I_2$, we have

$$
K_0^\dagger K_0 + K_1^\dagger K_1 = (1-p) I_2 + p Z^2 = (1-p) I_2 + p I_2 = I_2,
$$

so $\{K_0, K_1\}$ satisfies Kraus completeness and $\mathcal{E}_p$ is CPTP by the Choi–Kraus theorem. Next evaluate $Z \rho Z$:

$$
Z \rho Z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} \begin{pmatrix} a & c \\ c^* & 1-a \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} = \begin{pmatrix} a & -c \\ -c^* & 1-a \end{pmatrix}.
$$

Combining $(1-p)\rho + p Z\rho Z$ gives

$$
\mathcal{E}_p(\rho) = (1-p)\begin{pmatrix} a & c \\ c^* & 1-a \end{pmatrix} + p\begin{pmatrix} a & -c \\ -c^* & 1-a \end{pmatrix} = \begin{pmatrix} a & (1-2p)c \\ (1-2p)c^* & 1-a \end{pmatrix}.
$$

The purity of any Hermitian $2 \times 2$ matrix $\begin{pmatrix} a & z \\ z^* & 1-a \end{pmatrix}$ is $a^2 + (1-a)^2 + 2|z|^2$. Taking $z = c$ and $z = (1-2p)c$ yields

$$
\operatorname{Tr}(\rho^2) - \operatorname{Tr}(\mathcal{E}_p(\rho)^2) = 2\bigl(1 - (1-2p)^2\bigr)|c|^2 = 8p(1-p)|c|^2.
$$

For $p \in [0, 1]$, we have $p(1-p) \ge 0$ and $|c|^2 \ge 0$, so $\operatorname{Tr}(\mathcal{E}_p(\rho)^2) \le \operatorname{Tr}(\rho^2)$. Whenever $p \in (0, 1)$ and $c \neq 0$, both $8p(1-p) > 0$ and $|c|^2 > 0$, making the inequality strict. $\square$
:::`
  },
  'L62-quantum-noise-channels': {
    lemmaSection: String.raw`### Supporting Lemma: Why Unital Channels Never Increase Purity

Pure dephasing is unital and always moves states inward toward the maximally mixed center or diagonal axis, whereas amplitude damping is non-unital and can purify mixed states toward $|0\rangle\langle 0|$. The following finite-dimensional lemma makes this structural contrast exact by showing that every unital quantum channel contracts purity via the Kadison–Schwarz inequality.

:::lemma Purity Non-Increase Under Unital CPTP Maps

Let $\mathcal{E}: \mathcal{M}_d(\mathbb{C}) \to \mathcal{M}_d(\mathbb{C})$ be a unital quantum channel (CPTP with $\mathcal{E}(I_d) = I_d$). Then for every Hermitian matrix $X \in \mathcal{M}_d(\mathbb{C})$,

$$
\mathcal{E}(X^2) \succeq \mathcal{E}(X)^2,
$$

and consequently for every density matrix $\rho \in \mathcal{M}_d(\mathbb{C})$,

$$
\operatorname{Tr}\!\left(\mathcal{E}(\rho)^2\right) \le \operatorname{Tr}(\rho^2).
$$

:::proof

First note that $\mathcal{E}$ preserves Hermiticity: by the Choi–Kraus theorem (L61), $\mathcal{E}(X) = \sum_{k=1}^m K_k X K_k^\dagger$, so $X = X^\dagger$ implies $\mathcal{E}(X)^\dagger = \sum_{k=1}^m K_k X^\dagger K_k^\dagger = \mathcal{E}(X)$.

For any Hermitian matrix $X \in \mathcal{M}_d(\mathbb{C})$, form the $2d \times 2d$ block matrix

$$
M = \begin{pmatrix} I_d & X \\ X & X^2 \end{pmatrix} \in \mathcal{M}_2(\mathbb{C}) \otimes \mathcal{M}_d(\mathbb{C}).
$$

For every block vector $|w\rangle = \begin{pmatrix} |u\rangle \\ |v\rangle \end{pmatrix} \in \mathbb{C}^d \oplus \mathbb{C}^d$, using $X^\dagger = X$ gives

$$
\langle w | M | w \rangle = \langle u | u \rangle + \langle u | X | v \rangle + \langle v | X | u \rangle + \langle v | X^2 | v \rangle = \bigl\||u\rangle + X|v\rangle\bigr\|^2 \ge 0,
$$

so $M \succeq 0$. Because $\mathcal{E}$ is completely positive (Definition in L61 with $d_R = 2$) and unital ($\mathcal{E}(I_d) = I_d$), applying $\mathcal{I}_2 \otimes \mathcal{E}$ preserves positive semidefiniteness and yields

$$
(\mathcal{I}_2 \otimes \mathcal{E})(M) = \begin{pmatrix} \mathcal{E}(I_d) & \mathcal{E}(X) \\ \mathcal{E}(X) & \mathcal{E}(X^2) \end{pmatrix} = \begin{pmatrix} I_d & \mathcal{E}(X) \\ \mathcal{E}(X) & \mathcal{E}(X^2) \end{pmatrix} \succeq 0.
$$

Fix an arbitrary vector $|v\rangle \in \mathbb{C}^d$ and evaluate the quadratic form of $(\mathcal{I}_2 \otimes \mathcal{E})(M)$ on the test vector $|w_0\rangle = \begin{pmatrix} -\mathcal{E}(X)|v\rangle \\ |v\rangle \end{pmatrix}$. Using $\mathcal{E}(X)^\dagger = \mathcal{E}(X)$, we obtain

$$
0 \le \langle w_0 | (\mathcal{I}_2 \otimes \mathcal{E})(M) | w_0 \rangle = \langle v | \mathcal{E}(X)^2 | v \rangle - \langle v | \mathcal{E}(X)^2 | v \rangle - \langle v | \mathcal{E}(X)^2 | v \rangle + \langle v | \mathcal{E}(X^2) | v \rangle = \langle v | \bigl(\mathcal{E}(X^2) - \mathcal{E}(X)^2\bigr) | v \rangle.
$$

Since $|v\rangle \in \mathbb{C}^d$ is arbitrary and both $\mathcal{E}(X^2)$ and $\mathcal{E}(X)^2$ are Hermitian, $\mathcal{E}(X^2) - \mathcal{E}(X)^2 \succeq 0$, establishing $\mathcal{E}(X^2) \succeq \mathcal{E}(X)^2$.

Finally, let $\rho$ be any density matrix ($\rho = \rho^\dagger$). Because every positive semidefinite matrix has nonnegative trace and $\mathcal{E}$ is trace preserving,

$$
0 \le \operatorname{Tr}\!\left(\mathcal{E}(\rho^2) - \mathcal{E}(\rho)^2\right) = \operatorname{Tr}\!\left(\mathcal{E}(\rho^2)\right) - \operatorname{Tr}\!\left(\mathcal{E}(\rho)^2\right) = \operatorname{Tr}(\rho^2) - \operatorname{Tr}\!\left(\mathcal{E}(\rho)^2\right),
$$

which proves $\operatorname{Tr}\!\left(\mathcal{E}(\rho)^2\right) \le \operatorname{Tr}(\rho^2)$. $\square$

:::

:::`,
    exercise: String.raw`1. Let $\rho_+ = |+\rangle\langle +| = \frac{1}{2}(I + X)$ and let $\mathcal{A}_\gamma$ be the amplitude-damping channel for $\gamma \in [0, 1]$. Using the Bloch-sphere action of $\mathcal{A}_\gamma$, derive the exact purity $P(\gamma) = \operatorname{Tr}\!\left(\mathcal{A}_\gamma(\rho_+)^2\right)$ as a polynomial in $\gamma$, prove that $P(\gamma)$ attains its unique global minimum on $[0, 1]$ at $\gamma_* = 1/2$ with $P(1/2) = 3/4$, and prove rigorously that $P(\gamma)$ is strictly decreasing on $[0, 1/2]$ and strictly increasing on $[1/2, 1]$.

:::hint
Substitute the initial Bloch vector $(x, y, z) = (1, 0, 0)$ into the output Bloch formula $(x', y', z') = (\sqrt{1-\gamma}\,x, \sqrt{1-\gamma}\,y, (1-\gamma)z + \gamma)$, evaluate $\frac{1}{2}(1 + x'^2 + y'^2 + z'^2)$, and complete the square in $\gamma$.
:::

:::solution
**Formal Proof.**
For $\rho_+ = |+\rangle\langle +| = \frac{1}{2}(I + X)$, the initial Bloch vector is $(x, y, z) = (1, 0, 0)$. Under $\mathcal{A}_\gamma$, the output Bloch vector is

$$
(x', y', z') = \bigl(\sqrt{1-\gamma},\; 0,\; \gamma\bigr).
$$

Therefore the output purity is

$$
P(\gamma) = \operatorname{Tr}\!\left(\mathcal{A}_\gamma(\rho_+)^2\right) = \frac{1}{2}\Bigl(1 + (1-\gamma) + \gamma^2\Bigr) = 1 - \frac{1}{2}\gamma + \frac{1}{2}\gamma^2.
$$

Completing the square yields

$$
P(\gamma) = \frac{3}{4} + \frac{1}{2}\left(\gamma - \frac{1}{2}\right)^2 \qquad \text{for all } \gamma \in [0, 1].
$$

Because $\frac{1}{2}(\gamma - \frac{1}{2})^2 \ge 0$ with equality if and only if $\gamma = 1/2$, we have $P(\gamma) \ge 3/4$ for all $\gamma \in [0, 1]$, with the unique minimum $P(1/2) = 3/4$ at $\gamma_* = 1/2$. Moreover, for any $0 \le \gamma_1 < \gamma_2 \le 1/2$, we have $0 \le \frac{1}{2} - \gamma_2 < \frac{1}{2} - \gamma_1$, so $(\gamma_2 - \frac{1}{2})^2 < (\gamma_1 - \frac{1}{2})^2$ and hence $P(\gamma_2) < P(\gamma_1)$. Symmetrically, for any $1/2 \le \gamma_1 < \gamma_2 \le 1$, we have $0 \le \gamma_1 - \frac{1}{2} < \gamma_2 - \frac{1}{2}$, so $P(\gamma_1) < P(\gamma_2)$. Thus $P(\gamma)$ strictly decreases on $[0, 1/2]$ and strictly increases on $[1/2, 1]$, rising back to $P(1) = 1$ at the pure state $|0\rangle\langle 0|$. $\square$
:::

2. For $\gamma \in [0, 1]$, define a linear operator $U_\gamma$ on $\mathbb{C}^2 \otimes \mathbb{C}^2$ (system $S$ and environment $E$) on the computational basis $\{|00\rangle, |01\rangle, |10\rangle, |11\rangle\}$ by

$$
U_\gamma|0\rangle_S|0\rangle_E = |0\rangle_S|0\rangle_E, \qquad U_\gamma|1\rangle_S|0\rangle_E = \sqrt{1-\gamma}\,|1\rangle_S|0\rangle_E + \sqrt{\gamma}\,|0\rangle_S|1\rangle_E,
$$

$$
U_\gamma|0\rangle_S|1\rangle_E = \sqrt{1-\gamma}\,|0\rangle_S|1\rangle_E - \sqrt{\gamma}\,|1\rangle_S|0\rangle_E, \qquad U_\gamma|1\rangle_S|1\rangle_E = |1\rangle_S|1\rangle_E.
$$

Prove that $U_\gamma$ is unitary and that $\operatorname{Tr}_E\!\left[U_\gamma(\rho \otimes |0\rangle\langle 0|)U_\gamma^\dagger\right] = \mathcal{A}_\gamma(\rho)$ for every $\rho \in \mathcal{M}_2(\mathbb{C})$.

:::hint
Verify that the four image vectors $U_\gamma|s\rangle_S|e\rangle_E$ form an orthonormal basis of $\mathbb{C}^2 \otimes \mathbb{C}^2$, then apply the Stinespring reduction formula $K_k = (I_S \otimes \langle k|_E) U_\gamma (I_S \otimes |0\rangle_E)$ for $k \in \{0, 1\}$.
:::

:::solution
**Formal Proof.**
Denote $|\phi_{s,e}\rangle = U_\gamma |s\rangle_S |e\rangle_E$ for $s, e \in \{0, 1\}$. Computing norms gives $\||\phi_{0,0}\rangle\|^2 = 1$, $\||\phi_{1,1}\rangle\|^2 = 1$,

$$
\||\phi_{1,0}\rangle\|^2 = (1-\gamma) + \gamma = 1, \qquad \||\phi_{0,1}\rangle\|^2 = (1-\gamma) + \gamma = 1.
$$

Since $|\phi_{0,0}\rangle = |00\rangle$ and $|\phi_{1,1}\rangle = |11\rangle$ lie in orthogonal spans from $\operatorname{span}\{|01\rangle, |10\rangle\}$, all inner products involving $|\phi_{0,0}\rangle$ or $|\phi_{1,1}\rangle$ vanish. For the remaining pair,

$$
\langle \phi_{0,1} | \phi_{1,0} \rangle = \bigl(\sqrt{1-\gamma}\langle 01| - \sqrt{\gamma}\langle 10|\bigr)\bigl(\sqrt{1-\gamma}|10\rangle + \sqrt{\gamma}|01\rangle\bigr) = -\sqrt{\gamma(1-\gamma)} + \sqrt{\gamma(1-\gamma)} = 0.
$$

Thus $\{|\phi_{s,e}\rangle\}$ is an orthonormal basis of $\mathbb{C}^2 \otimes \mathbb{C}^2$, so $U_\gamma^\dagger U_\gamma = I_4$ and $U_\gamma$ is unitary.

By the Stinespring reduction (L61), $\operatorname{Tr}_E[U_\gamma(\rho \otimes |0\rangle\langle 0|)U_\gamma^\dagger] = K_0 \rho K_0^\dagger + K_1 \rho K_1^\dagger$ with $K_k = (I_S \otimes \langle k|_E) U_\gamma (I_S \otimes |0\rangle_E)$. Acting on computational basis vectors $|0\rangle, |1\rangle \in \mathbb{C}^2$:

$$
K_0 |0\rangle = (I_S \otimes \langle 0|_E)|00\rangle = |0\rangle, \qquad K_0 |1\rangle = (I_S \otimes \langle 0|_E)\bigl(\sqrt{1-\gamma}\,|10\rangle + \sqrt{\gamma}\,|01\rangle\bigr) = \sqrt{1-\gamma}\,|1\rangle,
$$

$$
K_1 |0\rangle = (I_S \otimes \langle 1|_E)|00\rangle = 0, \qquad K_1 |1\rangle = (I_S \otimes \langle 1|_E)\bigl(\sqrt{1-\gamma}\,|10\rangle + \sqrt{\gamma}\,|01\rangle\bigr) = \sqrt{\gamma}\,|0\rangle.
$$

In matrix form, $K_0 = \begin{pmatrix} 1 & 0 \\ 0 & \sqrt{1-\gamma} \end{pmatrix}$ and $K_1 = \begin{pmatrix} 0 & \sqrt{\gamma} \\ 0 & 0 \end{pmatrix}$, which are the exact Kraus operators of $\mathcal{A}_\gamma$. Hence $\operatorname{Tr}_E\!\left[U_\gamma(\rho \otimes |0\rangle\langle 0|)U_\gamma^\dagger\right] = \mathcal{A}_\gamma(\rho)$ for all $\rho \in \mathcal{M}_2(\mathbb{C})$. $\square$
:::

3. Let $\mathcal{Z}_p$ be the phase-flip channel with $p \in (0, 1)$ and let $\mathcal{A}_\gamma$ be the amplitude-damping channel with $\gamma \in (0, 1]$. For $\rho = \begin{pmatrix} 1-q & c \\ c^* & q \end{pmatrix}$, derive the explicit matrix formulas for $\mathcal{Z}_p(\mathcal{A}_\gamma(\rho))$ and $\mathcal{A}_\gamma(\mathcal{Z}_p(\rho))$, prove that the two channels commute ($\mathcal{Z}_p \circ \mathcal{A}_\gamma = \mathcal{A}_\gamma \circ \mathcal{Z}_p$), and prove that $|0\rangle\langle 0|$ is the unique fixed point of the composite channel $\mathcal{E} = \mathcal{Z}_p \circ \mathcal{A}_\gamma$.

:::hint
Compute both compositions directly in the $(q, c)$ matrix coordinates and equate the entries of $\mathcal{E}(\rho) = \rho$ using $\gamma > 0$ and $1 - 2p \neq 1$ (or $\sqrt{1-\gamma} < 1$).
:::

:::solution
**Formal Proof.**
Recall that for $\rho = \begin{pmatrix} 1-q & c \\ c^* & q \end{pmatrix}$, we have

$$
\mathcal{A}_\gamma(\rho) = \begin{pmatrix} 1 - (1-\gamma)q & \sqrt{1-\gamma}\,c \\ \sqrt{1-\gamma}\,c^* & (1-\gamma)q \end{pmatrix}, \qquad \mathcal{Z}_p(\rho) = \begin{pmatrix} 1-q & (1-2p)c \\ (1-2p)c^* & q \end{pmatrix}.
$$

Applying $\mathcal{Z}_p$ after $\mathcal{A}_\gamma$ leaves the diagonal entries unchanged and multiplies the coherence by $1 - 2p$:

$$
(\mathcal{Z}_p \circ \mathcal{A}_\gamma)(\rho) = \begin{pmatrix} 1 - (1-\gamma)q & (1-2p)\sqrt{1-\gamma}\,c \\ (1-2p)\sqrt{1-\gamma}\,c^* & (1-\gamma)q \end{pmatrix}.
$$

Applying $\mathcal{A}_\gamma$ after $\mathcal{Z}_p$ replaces $q$ by $(1-\gamma)q$ and multiplies the coherence $(1-2p)c$ by $\sqrt{1-\gamma}$:

$$
(\mathcal{A}_\gamma \circ \mathcal{Z}_p)(\rho) = \begin{pmatrix} 1 - (1-\gamma)q & \sqrt{1-\gamma}(1-2p)\,c \\ \sqrt{1-\gamma}(1-2p)\,c^* & (1-\gamma)q \end{pmatrix} = (\mathcal{Z}_p \circ \mathcal{A}_\gamma)(\rho).
$$

Since every $\rho \in \mathcal{M}_2(\mathbb{C})$ is a linear combination of density matrices (or by the same entrywise calculation for arbitrary complex entries), $\mathcal{Z}_p \circ \mathcal{A}_\gamma = \mathcal{A}_\gamma \circ \mathcal{Z}_p$.

Now suppose $\rho = \begin{pmatrix} 1-q & c \\ c^* & q \end{pmatrix}$ is a fixed point of $\mathcal{E} = \mathcal{Z}_p \circ \mathcal{A}_\gamma$, so $\mathcal{E}(\rho) = \rho$. Equating the $(1, 1)$ entries gives $(1-\gamma)q = q$, hence $\gamma q = 0$. Since $\gamma > 0$, this forces $q = 0$. Because $\rho \succeq 0$ satisfies $|c|^2 \le q(1-q) = 0$ (or directly by equating the $(0, 1)$ entries, $(1-2p)\sqrt{1-\gamma}\,c = c$, where $|(1-2p)\sqrt{1-\gamma}| < 1$ because $|1-2p| < 1$ for $p \in (0, 1)$ and $\sqrt{1-\gamma} \le 1$), we obtain $c = 0$. Thus $\rho = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} = |0\rangle\langle 0|$. Conversely, substituting $q = 0$ and $c = 0$ shows $\mathcal{E}(|0\rangle\langle 0|) = |0\rangle\langle 0|$. Hence $|0\rangle\langle 0|$ is the unique fixed point of $\mathcal{E}$. $\square$
:::`
  },
  'L63-lindblad-quantum-dynamics': {
    lemmaSection: String.raw`### Supporting Lemma: Adjoint GKSL Generator and Unitality Criterion

Every GKSL generator drives density matrices in the Schrödinger picture while defining a dual generator on observables via the Hilbert–Schmidt inner product. Characterizing this adjoint generator unifies trace preservation, observable evolution, and an algebraic criterion for when a quantum dynamical semigroup preserves the identity matrix.

:::lemma Adjoint GKSL Generator and Semigroup Unitality

Let $\mathcal{L}: \mathcal{M}_d(\mathbb{C}) \to \mathcal{M}_d(\mathbb{C})$ be a GKSL generator with Hermitian Hamiltonian $H = H^\dagger$ and jump operators $\{L_j\}_{j=1}^m$, and define its **adjoint generator** $\mathcal{L}^\dagger: \mathcal{M}_d(\mathbb{C}) \to \mathcal{M}_d(\mathbb{C})$ by

$$
\mathcal{L}^\dagger(A) = i[H, A] + \sum_{j=1}^m \left(L_j^\dagger A L_j - \frac{1}{2}\{L_j^\dagger L_j, A\}\right).
$$

Then:

1. For all $A, X \in \mathcal{M}_d(\mathbb{C})$, $\operatorname{Tr}\!\left(A^\dagger \mathcal{L}(X)\right) = \operatorname{Tr}\!\left(\mathcal{L}^\dagger(A)^\dagger X\right)$ and $\operatorname{Tr}\!\left(A \mathcal{L}(X)\right) = \operatorname{Tr}\!\left(\mathcal{L}^\dagger(A) X\right)$.
2. $\mathcal{L}^\dagger(I_d) = 0$, and along any solution $\rho(t) = e^{t\mathcal{L}}(\rho(0))$, any observable $O \in \mathcal{M}_d(\mathbb{C})$ satisfies $\frac{d}{dt}\operatorname{Tr}(O \rho(t)) = \operatorname{Tr}\!\left(\mathcal{L}^\dagger(O) \rho(t)\right)$.
3. The semigroup $\{\mathcal{E}_t = e^{t\mathcal{L}}\}_{t \ge 0}$ is unital ($\mathcal{E}_t(I_d) = I_d$ for all $t \ge 0$) if and only if $\sum_{j=1}^m [L_j, L_j^\dagger] = 0$.

:::proof

1. By linearity and cyclicity of the trace, for any $A, X \in \mathcal{M}_d(\mathbb{C})$ we evaluate the Hamiltonian and dissipative terms separately:

$$
\operatorname{Tr}\!\left(A^\dagger (-i[H, X])\right) = -i\operatorname{Tr}(A^\dagger H X - A^\dagger X H) = i\operatorname{Tr}\!\left((H A^\dagger - A^\dagger H) X\right) = \operatorname{Tr}\!\left((i[H, A])^\dagger X\right),
$$

because $H^\dagger = H$ implies $(i[H, A])^\dagger = -i(A^\dagger H - H A^\dagger) = i(H A^\dagger - A^\dagger H)$. For each jump operator $L_j$, using $(L_j^\dagger L_j)^\dagger = L_j^\dagger L_j$,

$$
\operatorname{Tr}\!\left(A^\dagger L_j X L_j^\dagger\right) = \operatorname{Tr}\!\left(L_j^\dagger A^\dagger L_j X\right) = \operatorname{Tr}\!\left((L_j^\dagger A L_j)^\dagger X\right),
$$

$$
\operatorname{Tr}\!\left(-\frac{1}{2} A^\dagger \{L_j^\dagger L_j, X\}\right) = -\frac{1}{2}\operatorname{Tr}\!\left((A^\dagger L_j^\dagger L_j + L_j^\dagger L_j A^\dagger) X\right) = \operatorname{Tr}\!\left(\left(-\frac{1}{2}\{L_j^\dagger L_j, A\}\right)^\dagger X\right).
$$

Summing over $j = 1, \dots, m$ yields $\operatorname{Tr}(A^\dagger \mathcal{L}(X)) = \operatorname{Tr}(\mathcal{L}^\dagger(A)^\dagger X)$. Replacing $A$ by $A^\dagger$ and noting $\mathcal{L}^\dagger(A^\dagger)^\dagger = i[H, A] + \sum_{j=1}^m (L_j^\dagger A L_j - \frac{1}{2}\{L_j^\dagger L_j, A\}) = \mathcal{L}^\dagger(A)$ yields $\operatorname{Tr}(A \mathcal{L}(X)) = \operatorname{Tr}(\mathcal{L}^\dagger(A) X)$.

2. Substituting $A = I_d$ into the definition of $\mathcal{L}^\dagger$ gives

$$
\mathcal{L}^\dagger(I_d) = i[H, I_d] + \sum_{j=1}^m \left(L_j^\dagger I_d L_j - \frac{1}{2}(L_j^\dagger L_j + L_j^\dagger L_j)\right) = 0 + \sum_{j=1}^m (L_j^\dagger L_j - L_j^\dagger L_j) = 0.
$$

Because $\rho(t) = e^{t\mathcal{L}}(\rho(0))$ satisfies $\dot{\rho}(t) = \mathcal{L}(\rho(t))$ and trace is linear and continuous on $\mathcal{M}_d(\mathbb{C})$, part 1 gives

$$
\frac{d}{dt}\operatorname{Tr}\!\left(O \rho(t)\right) = \operatorname{Tr}\!\left(O \dot{\rho}(t)\right) = \operatorname{Tr}\!\left(O \mathcal{L}(\rho(t))\right) = \operatorname{Tr}\!\left(\mathcal{L}^\dagger(O)\rho(t)\right).
$$

3. Evaluating $\mathcal{L}(I_d)$ directly from the GKSL definition gives

$$
\mathcal{L}(I_d) = -i[H, I_d] + \sum_{j=1}^m \left(L_j I_d L_j^\dagger - \frac{1}{2}(L_j^\dagger L_j + L_j^\dagger L_j)\right) = \sum_{j=1}^m \left(L_j L_j^\dagger - L_j^\dagger L_j\right) = \sum_{j=1}^m [L_j, L_j^\dagger].
$$

If $\sum_{j=1}^m [L_j, L_j^\dagger] = 0$, then $\mathcal{L}(I_d) = 0$, so by induction $\mathcal{L}^k(I_d) = 0$ for all integers $k \ge 1$. Expanding the power series yields $e^{t\mathcal{L}}(I_d) = I_d + \sum_{k=1}^\infty \frac{t^k}{k!} \mathcal{L}^k(I_d) = I_d$ for all $t \ge 0$. Conversely, if $e^{t\mathcal{L}}(I_d) = I_d$ for all $t \ge 0$, differentiating at $t = 0$ gives $\mathcal{L}(I_d) = \left.\frac{d}{dt}\right|_{t=0} e^{t\mathcal{L}}(I_d) = 0$, forcing $\sum_{j=1}^m [L_j, L_j^\dagger] = 0$. $\square$

:::

:::`,
    exercise: String.raw`1. Consider a qubit GKSL generator $\mathcal{L}$ with Hamiltonian $H = \frac{\omega}{2} Z$ ($\omega \in \mathbb{R}$) and two jump operators $L_1 = \sqrt{\kappa}\,|0\rangle\langle 1|$ ($\kappa > 0$) and $L_2 = \sqrt{\eta/2}\,Z$ ($\eta \ge 0$). Derive the differential equations for the matrix entries $\rho_{00}(t), \rho_{11}(t), \rho_{01}(t), \rho_{10}(t)$ of $\dot{\rho} = \mathcal{L}(\rho)$, solve them explicitly from an arbitrary initial density matrix $\rho(0)$, prove that $|0\rangle\langle 0|$ is the unique stationary state ($\mathcal{L}(\sigma) = 0$), and show that the total coherence decay rate is $\frac{\kappa}{2} + \eta$.

:::hint
Compute $-i[H, \rho]$ and the two dissipators $L_j \rho L_j^\dagger - \frac{1}{2}\{L_j^\dagger L_j, \rho\}$ in the basis $\{|0\rangle, |1\rangle\}$, using $Z = |0\rangle\langle 0| - |1\rangle\langle 1|$ and $Z^2 = I_2$. Integrate each decoupled scalar linear ODE with an integrating factor.
:::

:::solution
**Formal Proof.**
Write $\rho = \begin{pmatrix} \rho_{00} & \rho_{01} \\ \rho_{10} & \rho_{11} \end{pmatrix}$. First evaluate the Hamiltonian term using $H = \frac{\omega}{2}\operatorname{diag}(1, -1)$:

$$
-i[H, \rho] = -\frac{i\omega}{2}\left(\begin{pmatrix} \rho_{00} & \rho_{01} \\ -\rho_{10} & -\rho_{11} \end{pmatrix} - \begin{pmatrix} \rho_{00} & -\rho_{01} \\ \rho_{10} & -\rho_{11} \end{pmatrix}\right) = \begin{pmatrix} 0 & -i\omega\rho_{01} \\ i\omega\rho_{10} & 0 \end{pmatrix}.
$$

Next, for $L_1 = \sqrt{\kappa}\,|0\rangle\langle 1|$ we have $L_1^\dagger L_1 = \kappa |1\rangle\langle 1|$ and

$$
L_1 \rho L_1^\dagger - \frac{1}{2}\{L_1^\dagger L_1, \rho\} = \begin{pmatrix} \kappa\rho_{11} & -\frac{\kappa}{2}\rho_{01} \\ -\frac{\kappa}{2}\rho_{10} & -\kappa\rho_{11} \end{pmatrix}.
$$

For $L_2 = \sqrt{\eta/2}\,Z$, using $L_2^\dagger L_2 = \frac{\eta}{2} Z^2 = \frac{\eta}{2} I_2$ and $Z\rho Z = \begin{pmatrix} \rho_{00} & -\rho_{01} \\ -\rho_{10} & \rho_{11} \end{pmatrix}$ gives

$$
L_2 \rho L_2^\dagger - \frac{1}{2}\{L_2^\dagger L_2, \rho\} = \frac{\eta}{2}(Z\rho Z - \rho) = \begin{pmatrix} 0 & -\eta\rho_{01} \\ -\eta\rho_{10} & 0 \end{pmatrix}.
$$

Summing the three contributions yields the entrywise system:

$$
\dot{\rho}_{11} = -\kappa\rho_{11}, \qquad \dot{\rho}_{00} = \kappa\rho_{11}, \qquad \dot{\rho}_{01} = -\left(\frac{\kappa}{2} + \eta + i\omega\right)\rho_{01}, \qquad \dot{\rho}_{10} = -\left(\frac{\kappa}{2} + \eta - i\omega\right)\rho_{10}.
$$

Multiplying by integrating factors $e^{\kappa t}$ and $e^{(\kappa/2 + \eta \pm i\omega)t}$ gives the unique solutions

$$
\rho_{11}(t) = e^{-\kappa t}\rho_{11}(0), \qquad \rho_{00}(t) = 1 - e^{-\kappa t}\rho_{11}(0),
$$

$$
\rho_{01}(t) = e^{-(\kappa/2 + \eta + i\omega)t}\rho_{01}(0), \qquad \rho_{10}(t) = e^{-(\kappa/2 + \eta - i\omega)t}\rho_{10}(0),
$$

since $\rho_{00}(0) + \rho_{11}(0) = 1$. Thus $|\rho_{01}(t)| = e^{-(\kappa/2 + \eta)t}|\rho_{01}(0)|$, proving the coherence decay rate is $\frac{\kappa}{2} + \eta$. Setting $\mathcal{L}(\sigma) = 0$ forces $-\kappa\sigma_{11} = 0$ (hence $\sigma_{11} = 0$ since $\kappa > 0$), $\sigma_{00} = 1 - \sigma_{11} = 1$, and $-\left(\frac{\kappa}{2} + \eta + i\omega\right)\sigma_{01} = 0$ (hence $\sigma_{01} = \sigma_{10} = 0$ since $\frac{\kappa}{2} + \eta > 0$). Conversely, $\mathcal{L}(|0\rangle\langle 0|) = 0$, so $|0\rangle\langle 0|$ is the unique stationary density matrix. $\square$
:::

2. Let $\mathcal{L}$ be a GKSL generator on $\mathcal{M}_d(\mathbb{C})$ defined by a Hermitian Hamiltonian $H$ and jump operators $\{L_j\}_{j=1}^m$. For arbitrary scalars $\alpha_1, \dots, \alpha_m \in \mathbb{C}$, define

$$
\tilde{L}_j = L_j + \alpha_j I_d \quad (1 \le j \le m), \qquad \tilde{H} = H + \frac{1}{2i}\sum_{j=1}^m \left(\alpha_j^* L_j - \alpha_j L_j^\dagger\right).
$$

Prove that $\tilde{H}$ is Hermitian and that the GKSL generator $\tilde{\mathcal{L}}$ defined by $(\tilde{H}, \{\tilde{L}_j\}_{j=1}^m)$ satisfies $\tilde{\mathcal{L}}(X) = \mathcal{L}(X)$ for all $X \in \mathcal{M}_d(\mathbb{C})$.

:::hint
Verify $\tilde{H}^\dagger = \tilde{H}$ directly, then expand $\tilde{L}_j X \tilde{L}_j^\dagger - \frac{1}{2}\{\tilde{L}_j^\dagger \tilde{L}_j, X\}$ in powers of $\alpha_j$ and $\alpha_j^*$, grouping the linear terms into a commutator with $X$.
:::

:::solution
**Formal Proof.**
Using $(1/(2i))^* = -1/(2i)$ and $H^\dagger = H$, take the adjoint of $\tilde{H}$:

$$
\tilde{H}^\dagger = H^\dagger - \frac{1}{2i}\sum_{j=1}^m \left(\alpha_j L_j^\dagger - \alpha_j^* L_j\right) = H + \frac{1}{2i}\sum_{j=1}^m \left(\alpha_j^* L_j - \alpha_j L_j^\dagger\right) = \tilde{H},
$$

so $\tilde{H}$ is Hermitian. Now expand each shifted jump term for an arbitrary $X \in \mathcal{M}_d(\mathbb{C})$:

$$
\tilde{L}_j X \tilde{L}_j^\dagger = (L_j + \alpha_j I_d) X (L_j^\dagger + \alpha_j^* I_d) = L_j X L_j^\dagger + \alpha_j^* L_j X + \alpha_j X L_j^\dagger + |\alpha_j|^2 X,
$$

$$
\tilde{L}_j^\dagger \tilde{L}_j = (L_j^\dagger + \alpha_j^* I_d)(L_j + \alpha_j I_d) = L_j^\dagger L_j + \alpha_j L_j^\dagger + \alpha_j^* L_j + |\alpha_j|^2 I_d.
$$

Therefore the anticommutator term expands to

$$
-\frac{1}{2}\{\tilde{L}_j^\dagger \tilde{L}_j, X\} = -\frac{1}{2}\{L_j^\dagger L_j, X\} - \frac{\alpha_j}{2}(L_j^\dagger X + X L_j^\dagger) - \frac{\alpha_j^*}{2}(L_j X + X L_j) - |\alpha_j|^2 X.
$$

Adding the two expansions cancels $|\alpha_j|^2 X$ identically and yields

$$
\tilde{L}_j X \tilde{L}_j^\dagger - \frac{1}{2}\{\tilde{L}_j^\dagger \tilde{L}_j, X\} = L_j X L_j^\dagger - \frac{1}{2}\{L_j^\dagger L_j, X\} + \frac{1}{2}\bigl(\alpha_j^* [L_j, X] - \alpha_j [L_j^\dagger, X]\bigr).
$$

Notice that $-i[\tilde{H} - H, X] = -i\left[\frac{1}{2i}\sum_{j=1}^m (\alpha_j^* L_j - \alpha_j L_j^\dagger), X\right] = -\frac{1}{2}\sum_{j=1}^m (\alpha_j^* [L_j, X] - \alpha_j [L_j^\dagger, X])$. Summing over $j = 1, \dots, m$ and adding $-i[\tilde{H}, X] = -i[H, X] - i[\tilde{H}-H, X]$ cancels the linear $\alpha_j, \alpha_j^*$ commutators identically, giving

$$
\tilde{\mathcal{L}}(X) = -i[H, X] + \sum_{j=1}^m \left(L_j X L_j^\dagger - \frac{1}{2}\{L_j^\dagger L_j, X\}\right) = \mathcal{L}(X). \qquad \square
$$
:::

3. Let $H = 0$ and $L = \sqrt{\eta/2}\,Z$ ($\eta \ge 0$) on a single qubit, and write $\rho(t) = \frac{1}{2}(I + x(t)X + y(t)Y + z(t)Z)$ in Bloch coordinates. Solve $\dot{\rho} = \mathcal{L}(\rho)$ for all $t \ge 0$, prove that $e^{t\mathcal{L}}$ coincides with the phase-flip channel $\mathcal{Z}_{p(t)}$ (L62) with $p(t) = \frac{1}{2}(1 - e^{-\eta t})$, and prove that for $\rho_\infty = \frac{1}{2}(I + z(0)Z)$ the trace distance $\frac{1}{2}\|\rho(t) - \rho_\infty\|_1 = \frac{1}{2}\operatorname{Tr}\!\sqrt{(\rho(t)-\rho_\infty)^2}$ equals $\frac{1}{2}e^{-\eta t}\sqrt{x(0)^2 + y(0)^2}$.

:::hint
Compute $\mathcal{L}(I), \mathcal{L}(X), \mathcal{L}(Y), \mathcal{L}(Z)$ using $ZXZ = -X$, $ZYZ = -Y$, $Z^2 = I$, and find the eigenvalues of the traceless Hermitian matrix $\rho(t) - \rho_\infty$.
:::

:::solution
**Formal Proof.**
Using $L = \sqrt{\eta/2}\,Z$ and $L^\dagger L = \frac{\eta}{2}I_2$, the generator simplifies to $\mathcal{L}(M) = \frac{\eta}{2}(ZMZ - M)$. Since $ZIZ = I$, $ZXZ = -X$, $ZYZ = -Y$, and $ZZZ = Z$, we obtain

$$
\mathcal{L}(I) = 0, \qquad \mathcal{L}(X) = -\eta X, \qquad \mathcal{L}(Y) = -\eta Y, \qquad \mathcal{L}(Z) = 0.
$$

Because $\{I, X, Y, Z\}$ is linearly independent over $\mathbb{C}$ (as $\operatorname{Tr}(\sigma_a \sigma_b) = 2\delta_{ab}$ for $\sigma_0 = I, \sigma_1 = X, \sigma_2 = Y, \sigma_3 = Z$), substituting $\rho(t) = \frac{1}{2}(I + x(t)X + y(t)Y + z(t)Z)$ into $\dot{\rho} = \mathcal{L}(\rho)$ equates coefficients to

$$
\dot{x}(t) = -\eta x(t), \qquad \dot{y}(t) = -\eta y(t), \qquad \dot{z}(t) = 0.
$$

Solving these linear scalar equations yields $x(t) = e^{-\eta t}x(0)$, $y(t) = e^{-\eta t}y(0)$, and $z(t) = z(0)$ for all $t \ge 0$.

By the Bloch-vector characterization of $\mathcal{Z}_p$ in L62, $\mathcal{Z}_{p(t)}$ multiplies $(x(0), y(0))$ by $1 - 2p(t)$ and preserves $z(0)$. For $p(t) = \frac{1}{2}(1 - e^{-\eta t}) \in [0, 1/2]$, we have $1 - 2p(t) = e^{-\eta t}$, so $e^{t\mathcal{L}}(\rho(0)) = \mathcal{Z}_{p(t)}(\rho(0))$ for every $\rho(0)$ and $t \ge 0$.

Finally, let $\Delta(t) = \rho(t) - \rho_\infty = \frac{1}{2}e^{-\eta t}\bigl(x(0)X + y(0)Y\bigr)$. Since $X$ and $Y$ anticommute ($XY + YX = 0$) and $X^2 = Y^2 = I$, we have

$$
\Delta(t)^2 = \frac{1}{4}e^{-2\eta t}\bigl(x(0)^2 + y(0)^2\bigr)I_2,
$$

so the unique positive semidefinite square root of $\Delta(t)^2$ is $\sqrt{\Delta(t)^2} = \frac{1}{2}e^{-\eta t}\sqrt{x(0)^2 + y(0)^2}\,I_2$. Taking half the trace gives

$$
\frac{1}{2}\|\rho(t) - \rho_\infty\|_1 = \frac{1}{2}\operatorname{Tr}\!\left(\frac{1}{2}e^{-\eta t}\sqrt{x(0)^2 + y(0)^2}\,I_2\right) = \frac{1}{2}e^{-\eta t}\sqrt{x(0)^2 + y(0)^2}. \qquad \square
$$
:::`
  },
  'L64-quantum-trajectories': {
    lemmaSection: String.raw`### Supporting Lemma: Continuous No-Jump Norm Decay and Survival Law

Discrete Monte Carlo wave-function steps replace exact continuous no-jump evolution with a first-order Euler step of size $\Delta t$. Examining the continuous non-Hermitian Schrödinger trajectory generated by $H_{\mathrm{eff}}$ reveals how norm decay exactly governs the continuous-time waiting-time survival probability.

:::lemma Exact Survival Probability Under Continuous No-Jump Evolution

Let $H = H^\dagger$ and $\{L_j\}_{j=1}^m$ on $\mathbb{C}^d$ define $H_{\mathrm{eff}} = H - \frac{i}{2}\sum_{j=1}^m L_j^\dagger L_j$. Given any unit vector $|\psi\rangle \in \mathbb{C}^d$, define the unnormalized continuous no-jump trajectory $|\tilde{\psi}(t)\rangle = e^{-i H_{\mathrm{eff}} t}|\psi\rangle$ for $t \ge 0$, with squared norm $N(t) = \langle\tilde{\psi}(t)|\tilde{\psi}(t)\rangle$. Then:

1. $N(t) \in (0, 1]$ for all $t \ge 0$, and $\frac{d}{dt}N(t) = -\sum_{j=1}^m \|L_j|\tilde{\psi}(t)\rangle\|^2 \le 0$.
2. Defining the normalized conditional no-jump state $|\psi_{\mathrm{nj}}(t)\rangle = |\tilde{\psi}(t)\rangle / \sqrt{N(t)}$ and instantaneous total jump rate $\Gamma(t) = \sum_{j=1}^m \langle\psi_{\mathrm{nj}}(t)|L_j^\dagger L_j|\psi_{\mathrm{nj}}(t)\rangle$, the squared norm satisfies the exact exponential survival formula

$$
N(t) = \exp\!\left(-\int_0^t \Gamma(s)\,ds\right) \qquad \text{for all } t \ge 0.
$$

:::proof

1. Because $e^{i H_{\mathrm{eff}} t} e^{-i H_{\mathrm{eff}} t} = I_d$, the matrix exponential $e^{-i H_{\mathrm{eff}} t}$ is invertible for all $t \ge 0$, so $|\tilde{\psi}(t)\rangle = 0$ would force $|\psi\rangle = 0$, contradicting $\||\psi\rangle\| = 1$. Hence $N(t) = \||\tilde{\psi}(t)\rangle\|^2 > 0$ for all $t \ge 0$.

Differentiating the power series $e^{-iH_{\mathrm{eff}} t} = \sum_{k=0}^\infty \frac{(-i t)^k}{k!} H_{\mathrm{eff}}^k$ yields $\frac{d}{dt}|\tilde{\psi}(t)\rangle = -i H_{\mathrm{eff}}|\tilde{\psi}(t)\rangle$, and taking the conjugate transpose gives $\frac{d}{dt}\langle\tilde{\psi}(t)| = i\langle\tilde{\psi}(t)| H_{\mathrm{eff}}^\dagger$. Since $H^\dagger = H$ and $(L_j^\dagger L_j)^\dagger = L_j^\dagger L_j$, we have $H_{\mathrm{eff}}^\dagger = H + \frac{i}{2}\sum_{j=1}^m L_j^\dagger L_j$, so

$$
i(H_{\mathrm{eff}}^\dagger - H_{\mathrm{eff}}) = i\left(i\sum_{j=1}^m L_j^\dagger L_j\right) = -\sum_{j=1}^m L_j^\dagger L_j.
$$

By the product rule for the inner product,

$$
\frac{d}{dt}N(t) = \left(\frac{d}{dt}\langle\tilde{\psi}(t)|\right)|\tilde{\psi}(t)\rangle + \langle\tilde{\psi}(t)|\left(\frac{d}{dt}|\tilde{\psi}(t)\rangle\right) = \langle\tilde{\psi}(t)|i(H_{\mathrm{eff}}^\dagger - H_{\mathrm{eff}})|\tilde{\psi}(t)\rangle = -\sum_{j=1}^m \|L_j|\tilde{\psi}(t)\rangle\|^2 \le 0.
$$

Since $N(0) = \langle\psi|\psi\rangle = 1$ and $N'(t) \le 0$ for all $t \ge 0$, the Fundamental Theorem of Calculus gives $N(t) = 1 + \int_0^t N'(s)\,ds \le 1$. Thus $N(t) \in (0, 1]$ for all $t \ge 0$.

2. Dividing the derivative identity by $N(t) > 0$ and substituting $|\tilde{\psi}(t)\rangle / \sqrt{N(t)} = |\psi_{\mathrm{nj}}(t)\rangle$ gives

$$
\frac{d}{dt}\ln N(t) = \frac{N'(t)}{N(t)} = -\sum_{j=1}^m \frac{\langle\tilde{\psi}(t)|L_j^\dagger L_j|\tilde{\psi}(t)\rangle}{N(t)} = -\sum_{j=1}^m \langle\psi_{\mathrm{nj}}(t)|L_j^\dagger L_j|\psi_{\mathrm{nj}}(t)\rangle = -\Gamma(t).
$$

Integrating from $0$ to $t$ with $\ln N(0) = \ln 1 = 0$ yields $\ln N(t) = -\int_0^t \Gamma(s)\,ds$, and exponentiating both sides proves $N(t) = \exp\!\left(-\int_0^t \Gamma(s)\,ds\right)$. $\square$

:::

:::`,
    exercise: String.raw`1. Let $\{|\phi_k\rangle\}_{k=1}^M \subset \mathbb{C}^d$ be unit vectors with positive weights $w_k > 0$ satisfying $\sum_{k=1}^M w_k = 1$. Define the averaged vector $|v\rangle = \sum_{k=1}^M w_k |\phi_k\rangle$ and the ensemble density matrix $\rho = \sum_{k=1}^M w_k |\phi_k\rangle\langle\phi_k|$.
(a) Prove the Hilbert-space variance identity

$$
1 - \||v\rangle\|^2 = \frac{1}{2}\sum_{j,k=1}^M w_j w_k \bigl\||\phi_j\rangle - |\phi_k\rangle\bigr\|^2,
$$

and deduce that $|v\rangle\langle v| = \rho$ if and only if all $|\phi_k\rangle$ are identical vectors.
(b) Even after normalizing $|v\rangle$ to $|\bar{\psi}\rangle = |v\rangle / \||v\rangle\|$ (when $|v\rangle \neq 0$), specialize to $M = 2$, $w_1 = w_2 = 1/2$, $|\phi_1\rangle = |0\rangle$, $|\phi_2\rangle = |1\rangle$, and prove that $|\bar{\psi}\rangle\langle\bar{\psi}|$ and $\rho$ yield distinct expectation values for $X$ ($\operatorname{Tr}(X|\bar{\psi}\rangle\langle\bar{\psi}|) = 1 \neq 0 = \operatorname{Tr}(X\rho)$) and distinct purities.

:::hint
Expand $\||\phi_j\rangle - |\phi_k\rangle\|^2 = 2 - 2\operatorname{Re}\langle\phi_j|\phi_k\rangle$ using $\||\phi_k\rangle\| = 1$, sum with weights $w_j w_k$, and compare traces $\operatorname{Tr}(|v\rangle\langle v|)$ and $\operatorname{Tr}(\rho)$ alongside $\operatorname{Tr}(\rho^2)$.
:::

:::solution
**Formal Proof.**
(a) Since $\||\phi_j\rangle\| = \||\phi_k\rangle\| = 1$ and $\sum_{j=1}^M w_j = 1$, expanding each pairwise squared distance gives

$$
\frac{1}{2}\sum_{j,k=1}^M w_j w_k \bigl\||\phi_j\rangle - |\phi_k\rangle\bigr\|^2 = \frac{1}{2}\sum_{j,k=1}^M w_j w_k \bigl(2 - \langle\phi_j|\phi_k\rangle - \langle\phi_k|\phi_j\rangle\bigr) = 1 - \sum_{j,k=1}^M w_j w_k \langle\phi_j|\phi_k\rangle = 1 - \||v\rangle\|^2.
$$

If all $|\phi_k\rangle$ equal a common vector $|\phi\rangle$, then $|v\rangle = |\phi\rangle$ and $\rho = |\phi\rangle\langle\phi| = |v\rangle\langle v|$. Conversely, if $|v\rangle\langle v| = \rho$, taking traces yields $\||v\rangle\|^2 = \operatorname{Tr}(|v\rangle\langle v|) = \operatorname{Tr}(\rho) = \sum_{k=1}^M w_k = 1$. By the identity above, $\sum_{j,k=1}^M w_j w_k \||\phi_j\rangle - |\phi_k\rangle\|^2 = 0$; since $w_j w_k > 0$ for all $j, k$, every term vanishes, forcing $|\phi_j\rangle = |\phi_k\rangle$ for all $j, k \in \{1, \dots, M\}$.

(b) For $M = 2$, $w_1 = w_2 = 1/2$, $|\phi_1\rangle = |0\rangle$, $|\phi_2\rangle = |1\rangle$, we have $|v\rangle = \frac{1}{2}(|0\rangle + |1\rangle)$, $\||v\rangle\| = 1/\sqrt{2}$, and $|\bar{\psi}\rangle = \frac{1}{\sqrt{2}}(|0\rangle + |1\rangle) = |+\rangle$. Thus

$$
|\bar{\psi}\rangle\langle\bar{\psi}| = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}, \qquad \rho = \frac{1}{2}|0\rangle\langle 0| + \frac{1}{2}|1\rangle\langle 1| = \frac{1}{2}\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}.
$$

Direct evaluation gives $\operatorname{Tr}(X|\bar{\psi}\rangle\langle\bar{\psi}|) = \langle +|X|+\rangle = 1$ whereas $\operatorname{Tr}(X\rho) = \frac{1}{2}\operatorname{Tr}(X) = 0$, and $\operatorname{Tr}((|\bar{\psi}\rangle\langle\bar{\psi}|)^2) = 1$ whereas $\operatorname{Tr}(\rho^2) = \frac{1}{4}(1 + 1) = \frac{1}{2}$. $\square$
:::

2. Let $\mathcal{L}$ be a GKSL generator with $H = 0$ and jump operators $\{L_j\}_{j=1}^m$, and define transformed jump operators $\tilde{L}_k = \sum_{j=1}^m U_{kj} L_j$ ($1 \le k \le m$) for an $m \times m$ unitary matrix $U$ ($U^\dagger U = I_m$).
(a) Prove that $\{L_j\}_{j=1}^m$ and $\{\tilde{L}_k\}_{k=1}^m$ define the exact same $H_{\mathrm{eff}}$ and $\mathcal{L}(X)$ for every $X \in \mathcal{M}_d(\mathbb{C})$, and hence generate the same first-order MCWF ensemble average $\rho + \Delta t\,\mathcal{L}(\rho) + O(\Delta t^2)$.
(b) Take $d = 2$, $L_1 = \sqrt{\kappa}\,|0\rangle\langle 1|$, $L_2 = \sqrt{\kappa}\,Z$ ($\kappa > 0$), $|\psi\rangle = |1\rangle$, and $U = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$. Compute the jump probabilities and post-jump states for both unravelings explicitly, demonstrating that individual trajectory states differ even though their averaged jump ensembles match.

:::hint
In part (a), expand $\sum_{k=1}^m \tilde{L}_k^\dagger \tilde{L}_k$ and $\sum_{k=1}^m \tilde{L}_k X \tilde{L}_k^\dagger$ and apply $\sum_{k=1}^m U_{kj'}^* U_{kj} = (U^\dagger U)_{j'j} = \delta_{j'j}$.
:::

:::solution
**Formal Proof.**
(a) By linearity of adjoints, $\tilde{L}_k^\dagger = \sum_{j'=1}^m U_{kj'}^* L_{j'}^\dagger$. Using $U^\dagger U = I_m$, we compute

$$
\sum_{k=1}^m \tilde{L}_k^\dagger \tilde{L}_k = \sum_{j,j'=1}^m \left(\sum_{k=1}^m (U^\dagger)_{j'k} U_{kj}\right) L_{j'}^\dagger L_j = \sum_{j,j'=1}^m \delta_{j'j} L_{j'}^\dagger L_j = \sum_{j=1}^m L_j^\dagger L_j,
$$

and for every $X \in \mathcal{M}_d(\mathbb{C})$,

$$
\sum_{k=1}^m \tilde{L}_k X \tilde{L}_k^\dagger = \sum_{j,j'=1}^m \left(\sum_{k=1}^m U_{kj} U_{kj'}^*\right) L_j X L_{j'}^\dagger = \sum_{j,j'=1}^m \delta_{jj'} L_j X L_{j'}^\dagger = \sum_{j=1}^m L_j X L_j^\dagger,
$$

since $U U^\dagger = I_m$ as well (finite-dimensional unitary matrices satisfy $U^\dagger U = I_m \implies U U^\dagger = I_m$). Thus $\tilde{H}_{\mathrm{eff}} = -\frac{i}{2}\sum_k \tilde{L}_k^\dagger \tilde{L}_k = H_{\mathrm{eff}}$ and $\tilde{\mathcal{L}}(X) = \mathcal{L}(X)$, so both unravelings have the same first-order ensemble average $\rho + \Delta t\,\mathcal{L}(\rho) + O(\Delta t^2)$.

(b) On $|\psi\rangle = |1\rangle$, $L_1|1\rangle = \sqrt{\kappa}\,|0\rangle$ and $L_2|1\rangle = -\sqrt{\kappa}\,|1\rangle$, giving jump probabilities $p_1 = p_2 = \kappa\Delta t$ and jump states $|\psi_1\rangle = |0\rangle$, $|\psi_2\rangle = -|1\rangle$ (i.e., $|1\rangle\langle 1|$ as a density matrix). For $\tilde{L}_1 = \frac{1}{\sqrt{2}}(L_1 + L_2)$ and $\tilde{L}_2 = \frac{1}{\sqrt{2}}(L_1 - L_2)$, we obtain

$$
\tilde{L}_1|1\rangle = \sqrt{\frac{\kappa}{2}}\bigl(|0\rangle - |1\rangle\bigr), \qquad \tilde{L}_2|1\rangle = \sqrt{\frac{\kappa}{2}}\bigl(|0\rangle + |1\rangle\bigr),
$$

giving jump probabilities $\tilde{p}_1 = \tilde{p}_2 = \kappa\Delta t$ and distinct superposed post-jump states $|\tilde{\psi}_1\rangle = |-\rangle$ and $|\tilde{\psi}_2\rangle = |+\rangle$. Nevertheless, the averaged jump operators match: $\kappa\Delta t\bigl(|-\rangle\langle -| + |+\rangle\langle +|\bigr) = \kappa\Delta t\bigl(|0\rangle\langle 0| + |1\rangle\langle 1|\bigr)$. $\square$
:::

3. Consider a three-level system on $\mathbb{C}^3$ with $H = 0$ and two decay channels $L_0 = \sqrt{\kappa_0}\,|0\rangle\langle 2|$ and $L_1 = \sqrt{\kappa_1}\,|1\rangle\langle 2|$ ($\kappa_0, \kappa_1 > 0$, $\kappa = \kappa_0 + \kappa_1$), initialized at $|\psi(0)\rangle = |2\rangle$.
(a) Prove that over $N$ discrete MCWF steps of size $\Delta t = t/N$ (with $\kappa\Delta t < 1$), the no-jump state remains $|2\rangle$, the survival probability $(1 - \kappa t/N)^N$ converges to $e^{-\kappa t}$ as $N \to \infty$, and conditioned on jumping at step $r$, the conditional probability of jumping to $|0\rangle$ is $\kappa_0/\kappa$ (and $\kappa_1/\kappa$ for $|1\rangle$).
(b) Prove that sampling $T = -(\ln U)/\kappa$ with $U \sim \mathrm{Uniform}(0, 1)$, staying in $|2\rangle$ for $t < T$, and jumping at $t = T$ to $|0\rangle$ with probability $\kappa_0/\kappa$ or $|1\rangle$ with probability $\kappa_1/\kappa$ produces an ensemble average $\mathbb{E}[|\psi(t)\rangle\langle\psi(t)|]$ matching the exact Lindblad solution $\rho(t) = e^{t\mathcal{L}}(|2\rangle\langle 2|)$ from L63 for all $t \ge 0$.

:::hint
Compute $H_{\mathrm{eff}} = -\frac{i\kappa}{2}|2\rangle\langle 2|$ and verify $L_j|0\rangle = L_j|1\rangle = 0$ so jumps terminate in dark states. For part (b), solve the three decoupled diagonal differential equations of $\dot{\rho} = \mathcal{L}(\rho)$ from $\rho(0) = |2\rangle\langle 2|$.
:::

:::solution
**Formal Proof.**
(a) Since $L_0^\dagger L_0 = \kappa_0 |2\rangle\langle 2|$ and $L_1^\dagger L_1 = \kappa_1 |2\rangle\langle 2|$, we have $H_{\mathrm{eff}} = -\frac{i\kappa}{2}|2\rangle\langle 2|$. At state $|2\rangle$, $(I_3 - i H_{\mathrm{eff}}\Delta t)|2\rangle = (1 - \frac{\kappa\Delta t}{2})|2\rangle$; since $1 - \frac{\kappa\Delta t}{2} > 0$, normalizing yields $|2\rangle$ identically at every no-jump step. Each step from $|2\rangle$ has jump probabilities $p_0 = \kappa_0\Delta t$, $p_1 = \kappa_1\Delta t$, and no-jump probability $p_{\mathrm{nj}} = 1 - (\kappa_0 + \kappa_1)\Delta t = 1 - \kappa t / N$. By independence across $N$ steps, the probability of surviving $N$ steps without a jump is $(1 - \kappa t / N)^N$. Because $\ln(1 - \kappa t / N)^N = N\bigl(-\kappa t / N + O(N^{-2})\bigr) \to -\kappa t$ as $N \to \infty$, continuity of $\exp$ gives $(1 - \kappa t / N)^N \to e^{-\kappa t}$. Conditioned on a jump occurring in step $r$ (event probability $p_0 + p_1 = \kappa\Delta t$), the conditional probabilities of landing in $|0\rangle$ or $|1\rangle$ are $p_0 / (p_0 + p_1) = \kappa_0 / \kappa$ and $p_1 / (p_0 + p_1) = \kappa_1 / \kappa$.

(b) For $U \sim \mathrm{Uniform}(0, 1)$ and $t \ge 0$, $\Pr(T > t) = \Pr(-\frac{\ln U}{\kappa} > t) = \Pr(U < e^{-\kappa t}) = e^{-\kappa t}$, and $\Pr(T \le t) = 1 - e^{-\kappa t}$. Because $L_0|0\rangle = L_1|0\rangle = L_0|1\rangle = L_1|1\rangle = 0$, once a jump places the trajectory in $|0\rangle$ or $|1\rangle$, no further evolution occurs. Thus the continuous-time ensemble average at time $t$ is

$$
\mathbb{E}\!\left[|\psi(t)\rangle\langle\psi(t)|\right] = e^{-\kappa t}|2\rangle\langle 2| + (1 - e^{-\kappa t})\left(\frac{\kappa_0}{\kappa}|0\rangle\langle 0| + \frac{\kappa_1}{\kappa}|1\rangle\langle 1|\right).
$$

On the other hand, for $\rho(t)$ diagonal in $\{|0\rangle, |1\rangle, |2\rangle\}$ with $\rho(0) = |2\rangle\langle 2|$, $\mathcal{L}(\rho) = \kappa_0\rho_{22}|0\rangle\langle 0| + \kappa_1\rho_{22}|1\rangle\langle 1| - \kappa\rho_{22}|2\rangle\langle 2|$, giving $\dot{\rho}_{22} = -\kappa\rho_{22}$, $\dot{\rho}_{00} = \kappa_0\rho_{22}$, $\dot{\rho}_{11} = \kappa_1\rho_{22}$ (and zero off-diagonals). Integrating from $\rho_{22}(0) = 1, \rho_{00}(0) = \rho_{11}(0) = 0$ gives $\rho_{22}(t) = e^{-\kappa t}$, $\rho_{00}(t) = \frac{\kappa_0}{\kappa}(1 - e^{-\kappa t})$, and $\rho_{11}(t) = \frac{\kappa_1}{\kappa}(1 - e^{-\kappa t})$, matching $\mathbb{E}[|\psi(t)\rangle\langle\psi(t)|]$ identically. $\square$
:::`
  },
  'L65-schmidt-quantum-entanglement': {
    lemmaSection: String.raw`### Supporting Lemma: Local Unitary Invariance of the Schmidt Spectrum

Local unitary gates applied independently to subsystems $A$ and $B$ rotate the left and right bases without altering entanglement across the cut $A|B$. Making this exact establishes both that local unitaries preserve the entire Schmidt spectrum and that two pure bipartite states are locally unitarily equivalent if and only if they share the same Schmidt coefficients.

:::lemma Local Unitary Equivalence and Spectral Invariance Across a Cut

Let $|\psi\rangle, |\phi\rangle \in \mathcal{H}_A \otimes \mathcal{H}_B$ be unit vectors ($d_A = \dim\mathcal{H}_A$, $d_B = \dim\mathcal{H}_B$) with coefficient matrices $C_\psi, C_\phi \in \mathbb{C}^{d_A \times d_B}$ in fixed orthonormal product bases $\{|a\rangle_A\}_{a=0}^{d_A-1}$ and $\{|b\rangle_B\}_{b=0}^{d_B-1}$.

1. For any unitary operators $U_A \in \mathrm{U}(d_A)$ and $U_B \in \mathrm{U}(d_B)$, the transformed state $|\psi'\rangle = (U_A \otimes U_B)|\psi\rangle$ has coefficient matrix $C_{\psi'} = U_A C_\psi U_B^{\mathsf{T}}$, reduced density matrices $\rho'_A = U_A \rho_A U_A^\dagger$ and $\rho'_B = U_B \rho_B U_B^\dagger$, and the exact same Schmidt rank $r$, positive Schmidt coefficients $\{s_\alpha\}_{\alpha=1}^r$, and entanglement entropy $S(\rho'_A) = S(\rho_A)$ as $|\psi\rangle$.
2. Conversely, if $|\psi\rangle$ and $|\phi\rangle$ have the same Schmidt rank $r$ and identical ordered Schmidt coefficients $s_1 \ge \dots \ge s_r > 0$, then there exist unitary operators $U_A \in \mathrm{U}(d_A)$ and $U_B \in \mathrm{U}(d_B)$ such that $|\phi\rangle = (U_A \otimes U_B)|\psi\rangle$.

:::proof

1. Expand $|\psi\rangle = \sum_{a=0}^{d_A-1}\sum_{b=0}^{d_B-1} (C_\psi)_{ab}|a\rangle_A|b\rangle_B$. Using $U_A|a\rangle_A = \sum_{a'=0}^{d_A-1} (U_A)_{a'a}|a'\rangle_A$ and $U_B|b\rangle_B = \sum_{b'=0}^{d_B-1} (U_B)_{b'b}|b'\rangle_B$, linearity yields

$$
(U_A \otimes U_B)|\psi\rangle = \sum_{a',b'} \left(\sum_{a,b} (U_A)_{a'a} (C_\psi)_{ab} (U_B^{\mathsf{T}})_{bb'}\right) |a'\rangle_A |b'\rangle_B = \sum_{a',b'} (U_A C_\psi U_B^{\mathsf{T}})_{a'b'} |a'\rangle_A |b'\rangle_B,
$$

so $C_{\psi'} = U_A C_\psi U_B^{\mathsf{T}}$. Because $U_B$ is unitary, $(U_B^{\mathsf{T}})^\dagger U_B^{\mathsf{T}} = U_B^* U_B^{\mathsf{T}} = (U_B U_B^\dagger)^{\mathsf{T}} = I_{d_B}$, so $U_B^{\mathsf{T}}$ is also unitary. Therefore

$$
\rho'_A = C_{\psi'} C_{\psi'}^\dagger = U_A C_\psi U_B^{\mathsf{T}} (U_B^{\mathsf{T}})^\dagger C_\psi^\dagger U_A^\dagger = U_A (C_\psi C_\psi^\dagger) U_A^\dagger = U_A \rho_A U_A^\dagger,
$$

and taking the transpose of $C_{\psi'}^\dagger C_{\psi'} = U_B^* C_\psi^\dagger C_\psi U_B^{\mathsf{T}}$ gives $\rho'_B = (C_{\psi'}^\dagger C_{\psi'})^{\mathsf{T}} = U_B \rho_B U_B^\dagger$. Moreover, if $|\psi\rangle = \sum_{\alpha=1}^r s_\alpha |u_\alpha\rangle_A |v_\alpha\rangle_B$ is a Schmidt decomposition, then $|\psi'\rangle = \sum_{\alpha=1}^r s_\alpha (U_A|u_\alpha\rangle_A)(U_B|v_\alpha\rangle_B)$ has orthonormal sets $\{U_A|u_\alpha\rangle_A\}_{\alpha=1}^r$ and $\{U_B|v_\alpha\rangle_B\}_{\alpha=1}^r$ (since unitaries preserve inner products), providing a valid Schmidt decomposition with the same rank $r$ and coefficients $\{s_\alpha\}_{\alpha=1}^r$. Equivalently, $\det(\lambda I_{d_A} - \rho'_A) = \det\bigl(U_A(\lambda I_{d_A} - \rho_A)U_A^\dagger\bigr) = \det(\lambda I_{d_A} - \rho_A)$, so $\rho'_A$ and $\rho_A$ have identical eigenvalues and hence $S(\rho'_A) = S(\rho_A)$.

2. Let $|\psi\rangle = \sum_{\alpha=1}^r s_\alpha |u_\alpha\rangle_A |v_\alpha\rangle_B$ and $|\phi\rangle = \sum_{\alpha=1}^r s_\alpha |u'_\alpha\rangle_A |v'_\alpha\rangle_B$ be Schmidt decompositions with the same $s_1 \ge \dots \ge s_r > 0$. By Gram–Schmidt extension, complete $\{|u_\alpha\rangle_A\}_{\alpha=1}^r$ and $\{|u'_\alpha\rangle_A\}_{\alpha=1}^r$ to full orthonormal bases $\{|u_\alpha\rangle_A\}_{\alpha=1}^{d_A}$ and $\{|u'_\alpha\rangle_A\}_{\alpha=1}^{d_A}$ of $\mathcal{H}_A$, and define

$$
U_A = \sum_{\alpha=1}^{d_A} |u'_\alpha\rangle_A\langle u_\alpha|_A.
$$

Check unitarity: $U_A^\dagger U_A = \sum_{\alpha,\beta=1}^{d_A} |u_\alpha\rangle_A \langle u'_\alpha | u'_\beta \rangle \langle u_\beta|_A = \sum_{\alpha=1}^{d_A} |u_\alpha\rangle_A\langle u_\alpha|_A = I_A$, and $U_A |u_\alpha\rangle_A = |u'_\alpha\rangle_A$ for all $1 \le \alpha \le r$. Symmetrically extend $\{|v_\beta\rangle_B\}_{\beta=1}^r$ and $\{|v'_\beta\rangle_B\}_{\beta=1}^r$ to orthonormal bases of $\mathcal{H}_B$ and set $U_B = \sum_{\beta=1}^{d_B} |v'_\beta\rangle_B\langle v_\beta|_B \in \mathrm{U}(d_B)$, which satisfies $U_B |v_\alpha\rangle_B = |v'_\alpha\rangle_B$ for $1 \le \alpha \le r$. By linearity,

$$
(U_A \otimes U_B)|\psi\rangle = \sum_{\alpha=1}^r s_\alpha (U_A|u_\alpha\rangle_A) \otimes (U_B|v_\alpha\rangle_B) = \sum_{\alpha=1}^r s_\alpha |u'_\alpha\rangle_A |v'_\alpha\rangle_B = |\phi\rangle. \qquad \square
$$

:::

:::`,
    exercise: String.raw`1. Compute the coefficient matrix $C$, Schmidt rank $r$, Schmidt coefficients, and entanglement entropy $S(\rho_A)$ across bipartition $A|B$ for:
(a) $|00\rangle$, $|+\rangle \otimes |+\rangle$, and $|\Phi^+\rangle = \frac{1}{\sqrt{2}}(|00\rangle + |11\rangle)$;
(b) $|\psi(\theta)\rangle = \cos\theta\,|00\rangle + \sin\theta\,|11\rangle$ for $\theta \in [0, \pi/2]$, proving that $S(\rho_A(\theta))$ equals $0$ if and only if $\theta \in \{0, \pi/2\}$ and attains its unique global maximum $1$ at $\theta = \pi/4$.

:::hint
Write $C$ for $|+\rangle \otimes |+\rangle$ as an outer product of $\frac{1}{\sqrt{2}}(1, 1)^{\mathsf{T}}$ with itself, and for $|\psi(\theta)\rangle$ inspect the eigenvalues of $\rho_A(\theta) = C C^\dagger = \operatorname{diag}(\cos^2\theta, \sin^2\theta)$ using the bound $S(\rho_A) \le \log_2 r$ from the isospectral reduced-state theorem.
:::

:::solution
**Formal Proof.**
(a) For $|00\rangle$, $C = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$, which has rank $r = 1$ and sole nonzero singular value $s_1 = 1$, giving $S(\rho_A) = -1\log_2 1 = 0$. For $|+\rangle \otimes |+\rangle = \frac{1}{2}(|0\rangle + |1\rangle) \otimes (|0\rangle + |1\rangle)$, we have $C = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} = \left(\frac{1}{\sqrt{2}}\begin{pmatrix}1\\1\end{pmatrix}\right)\left(\frac{1}{\sqrt{2}}\begin{pmatrix}1 & 1\end{pmatrix}\right)$, which has $C C^\dagger = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} = |+\rangle\langle +|$ of rank $r = 1$ and nonzero eigenvalue $s_1^2 = 1$, so $s_1 = 1$ and $S(\rho_A) = 0$. For $|\Phi^+\rangle = \frac{1}{\sqrt{2}}(|00\rangle + |11\rangle)$, $C = \frac{1}{\sqrt{2}}I_2$, so $C C^\dagger = \frac{1}{2}I_2$ has rank $r = 2$, Schmidt coefficients $s_1 = s_2 = 1/\sqrt{2}$, and $S(\rho_A) = -2 \cdot \frac{1}{2}\log_2(\frac{1}{2}) = 1$.

(b) For $|\psi(\theta)\rangle = \cos\theta\,|00\rangle + \sin\theta\,|11\rangle$, $C = \operatorname{diag}(\cos\theta, \sin\theta)$ and $\rho_A(\theta) = C C^\dagger = \operatorname{diag}(\cos^2\theta, \sin^2\theta)$. When $\theta = 0$ (or $\theta = \pi/2$), only $\cos^2\theta = 1$ (respectively $\sin^2\theta = 1$) is nonzero, so $r = 1$, $s_1 = 1$, and $S(\rho_A(\theta)) = 0$. When $\theta \in (0, \pi/2)$, both $\cos\theta > 0$ and $\sin\theta > 0$, so $r = 2$, the Schmidt coefficients are $\cos\theta$ and $\sin\theta$ (ordered as $\max(\cos\theta, \sin\theta) \ge \min(\cos\theta, \sin\theta) > 0$), and

$$
S(\rho_A(\theta)) = -(\cos^2\theta)\log_2(\cos^2\theta) - (\sin^2\theta)\log_2(\sin^2\theta) > 0,
$$

because both terms are strictly positive for $\cos^2\theta, \sin^2\theta \in (0, 1)$. Thus $S(\rho_A(\theta)) = 0$ iff $\theta \in \{0, \pi/2\}$. By the Schmidt-rank entropy bound (Theorem 2 of this lecture) for $r = 2$, $S(\rho_A(\theta)) \le \log_2 2 = 1$, with equality iff $\cos^2\theta = \sin^2\theta = 1/2$. On $\theta \in (0, \pi/2)$, $\cos^2\theta = \sin^2\theta$ holds uniquely at $\theta = \pi/4$, where $S(\rho_A(\pi/4)) = 1$. $\square$
:::

2. Compare the mixed separable two-qubit state $\rho_{AB} = \frac{1}{2}|00\rangle\langle 00| + \frac{1}{2}|11\rangle\langle 11|$ with the pure Bell state $\sigma_{AB} = |\Phi^+\rangle\langle\Phi^+|$ where $|\Phi^+\rangle = \frac{1}{\sqrt{2}}(|00\rangle + |11\rangle)$.
(a) Prove that $\rho_{AB}$ and $\sigma_{AB}$ have identical reduced states $\rho_A = \rho_B = \sigma_A = \sigma_B = \frac{1}{2}I_2$ and identical subsystem entropies $S(\rho_A) = S(\sigma_A) = 1$.
(b) Compute the joint von Neumann entropies $S(\rho_{AB})$ and $S(\sigma_{AB})$ and the quantum mutual information $I(A:B) = S(\text{state}_A) + S(\text{state}_B) - S(\text{state}_{AB})$ for both states, explaining formally why positive subsystem entropy does not certify entanglement when the joint state is mixed.

:::hint
Apply the partial trace formula $\operatorname{Tr}_B(M) = \sum_{b=0}^1 (I_A \otimes \langle b|_B) M (I_A \otimes |b\rangle_B)$ by linearity, and read off the nonzero eigenvalues of $\rho_{AB}$ and $\sigma_{AB}$ in $\mathbb{C}^4$.
:::

:::solution
**Formal Proof.**
(a) By linearity of partial trace, for $\rho_{AB} = \frac{1}{2}|0\rangle\langle 0| \otimes |0\rangle\langle 0| + \frac{1}{2}|1\rangle\langle 1| \otimes |1\rangle\langle 1|$,

$$
\rho_A = \operatorname{Tr}_B(\rho_{AB}) = \frac{1}{2}\langle 0|0\rangle |0\rangle\langle 0| + \frac{1}{2}\langle 1|1\rangle |1\rangle\langle 1| = \frac{1}{2}(|0\rangle\langle 0| + |1\rangle\langle 1|) = \frac{1}{2}I_2,
$$

and symmetrically $\rho_B = \operatorname{Tr}_A(\rho_{AB}) = \frac{1}{2}I_2$. For $\sigma_{AB} = \frac{1}{2}(|00\rangle + |11\rangle)(\langle 00| + \langle 11|)$,

$$
\sigma_A = \sum_{b=0}^1 (I_A \otimes \langle b|)\sigma_{AB}(I_A \otimes |b\rangle) = \frac{1}{2}|0\rangle\langle 0| + \frac{1}{2}|1\rangle\langle 1| = \frac{1}{2}I_2,
$$

and likewise $\sigma_B = \frac{1}{2}I_2$. Since all four reduced matrices equal $\frac{1}{2}I_2$ with eigenvalues $1/2, 1/2$, we obtain $S(\rho_A) = S(\rho_B) = S(\sigma_A) = S(\sigma_B) = -2\cdot\frac{1}{2}\log_2(\frac{1}{2}) = 1$.

(b) In the orthonormal basis $\{|00\rangle, |01\rangle, |10\rangle, |11\rangle\}$, $\rho_{AB} = \operatorname{diag}(1/2, 0, 0, 1/2)$ has nonzero eigenvalues $1/2, 1/2$, so $S(\rho_{AB}) = -2\cdot\frac{1}{2}\log_2(\frac{1}{2}) = 1$. Meanwhile $\sigma_{AB} = |\Phi^+\rangle\langle\Phi^+|$ is rank-one with eigenvalues $(1, 0, 0, 0)$, so $S(\sigma_{AB}) = -1\log_2 1 = 0$. Therefore

$$
I_{\rho}(A:B) = 1 + 1 - 1 = 1, \qquad I_{\sigma}(A:B) = 1 + 1 - 0 = 2.
$$

Because $\rho_{AB}$ is an equal classical mixture of the product states $|00\rangle\langle 00|$ and $|11\rangle\langle 11|$ (zero entanglement), its nonzero subsystem entropy $S(\rho_A) = 1$ reflects classical ignorance of the shared bit rather than quantum entanglement; subsystem entropy measures entanglement only when $S(\text{joint}) = 0$ (pure joint state). $\square$
:::

3. (a) Let $|\psi\rangle \in \mathbb{C}^4 \otimes \mathbb{C}^4$ have squared Schmidt coefficients $(0.7, 0.2, 0.08, 0.02)$. Using the Eckart–Young theorem, prove that every rank-at-most-two state $|\phi\rangle$ satisfies $\||\psi\rangle - |\phi\rangle\|^2 \ge 0.1$, and prove that the normalized rank-two truncation $|\hat{\psi}_2\rangle$ achieves maximum squared overlap $0.9$ and minimum normalized squared distance $2 - \frac{6}{\sqrt{10}}$ over all unit states of Schmidt rank at most $2$.
(b) Exhibit an explicit three-qubit unit state $|\Psi\rangle \in \mathbb{C}^2 \otimes \mathbb{C}^2 \otimes \mathbb{C}^2$ whose Schmidt rank across cut $(1)|(23)$ is $1$ ($S(\rho_1) = 0$) while its Schmidt rank across cut $(12)|(3)$ is $2$ ($S(\rho_{12}) = 1$), proving that Schmidt spectra depend on the chosen bipartition.

:::hint
In part (a), compute the discarded weight $\epsilon = s_3^2 + s_4^2$ and simplify $\sqrt{1 - \epsilon} = \sqrt{0.9} = 3/\sqrt{10}$. In part (b), take a product state across $(1)|(23)$ whose $(23)$ factor is a Bell state.
:::

:::solution
**Formal Proof.**
(a) For $\chi = 2$, the discarded Schmidt weight is $\epsilon = s_3^2 + s_4^2 = 0.08 + 0.02 = 0.1$. By part 1 of the Eckart–Young theorem, every state $|\phi\rangle$ of Schmidt rank at most $2$ satisfies $\||\psi\rangle - |\phi\rangle\|^2 \ge \epsilon = 0.1$. By part 2 of the Eckart–Young theorem, since $\epsilon = 0.1 < 1$, every unit state $|\hat{\phi}\rangle$ of Schmidt rank at most $2$ satisfies

$$
|\langle\psi|\hat{\phi}\rangle|^2 \le 1 - \epsilon = 0.9, \qquad \||\psi\rangle - |\hat{\phi}\rangle\|^2 \ge 2 - 2\sqrt{1 - \epsilon} = 2 - 2\sqrt{\frac{9}{10}} = 2 - \frac{6}{\sqrt{10}},
$$

and both bounds are attained with equality by the normalized rank-$2$ truncation $|\hat{\psi}_2\rangle = |\tilde{\psi}_2\rangle / \sqrt{0.9}$.

(b) Define $|\Psi\rangle = |0\rangle_1 \otimes \frac{1}{\sqrt{2}}\bigl(|00\rangle_{23} + |11\rangle_{23}\bigr)$. Across the cut $(1)|(23)$, $|\Psi\rangle = |u_1\rangle_1 \otimes |v_1\rangle_{23}$ with unit vectors $|u_1\rangle_1 = |0\rangle_1$ and $|v_1\rangle_{23} = \frac{1}{\sqrt{2}}(|00\rangle + |11\rangle)$, so its Schmidt rank is $r_{1|(23)} = 1$, $\rho_1 = |0\rangle\langle 0|$, and $S(\rho_1) = 0$. Rewriting the same state across the cut $(12)|(3)$ gives

$$
|\Psi\rangle = \frac{1}{\sqrt{2}}\,|00\rangle_{12} \otimes |0\rangle_3 + \frac{1}{\sqrt{2}}\,|01\rangle_{12} \otimes |1\rangle_3.
$$

Because $\{|00\rangle_{12}, |01\rangle_{12}\}$ is orthonormal in $\mathbb{C}^4$ and $\{|0\rangle_3, |1\rangle_3\}$ is orthonormal in $\mathbb{C}^2$, this expansion is already a Schmidt decomposition across $(12)|(3)$ with $s_1 = s_2 = 1/\sqrt{2} > 0$, proving $r_{(12)|3} = 2$, $\rho_{12} = \frac{1}{2}|00\rangle\langle 00| + \frac{1}{2}|01\rangle\langle 01|$, and $S(\rho_{12}) = 1$. $\square$
:::`
  },
  'L66-matrix-product-quantum-states': {
    lemmaSection: String.raw`### Supporting Lemma: Transfer-Matrix Contraction for Overlaps and Observables

Expanding an $N$-site matrix product state into its full $d^N$-amplitude vector defeats its polynomial compression. Contracting transfer operators site by site evaluates exact inner products and local expectation values using only small bond-by-bond matrices, and collapses immediately in mixed-canonical gauge.

:::lemma Sequential Transfer-Operator Contraction

Let $|\psi\rangle, |\phi\rangle \in (\mathbb{C}^d)^{\otimes N}$ be open-boundary MPSs with site matrices $\{A^{[j] i_j} \in \mathbb{C}^{\chi_{j-1} \times \chi_j}\}$ ($\chi_0 = \chi_N = 1$) and $\{B^{[j] i_j} \in \mathbb{C}^{\tilde{\chi}_{j-1} \times \tilde{\chi}_j}\}$ ($\tilde{\chi}_0 = \tilde{\chi}_N = 1$). For any site $j \in \{1, \dots, N\}$ and any single-site operator $O \in \mathcal{M}_d(\mathbb{C})$, define the linear **transfer map** $\mathcal{T}_j^{(O)}: \mathbb{C}^{\tilde{\chi}_{j-1} \times \chi_{j-1}} \to \mathbb{C}^{\tilde{\chi}_j \times \chi_j}$ by

$$
\mathcal{T}_j^{(O)}(E) = \sum_{i'_j, i_j = 0}^{d-1} \langle i'_j | O | i_j \rangle\, (B^{[j] i'_j})^\dagger E A^{[j] i_j},
$$

and abbreviate $\mathcal{T}_j = \mathcal{T}_j^{(I_d)}$ (so $\mathcal{T}_j(E) = \sum_{i_j=0}^{d-1} (B^{[j] i_j})^\dagger E A^{[j] i_j}$). Then:

1. Setting $E_0 = (1) \in \mathbb{C}^{1 \times 1}$, the $1 \times 1$ matrix $E_N = (\mathcal{T}_N \circ \cdots \circ \mathcal{T}_1)(E_0)$ equals the exact inner product $\langle\phi|\psi\rangle$.
2. For any site $k \in \{1, \dots, N\}$ and operator $O_k = I_d^{\otimes (k-1)} \otimes O \otimes I_d^{\otimes (N-k)}$,

$$
\langle\phi | O_k | \psi\rangle = \left(\mathcal{T}_N \circ \cdots \circ \mathcal{T}_{k+1} \circ \mathcal{T}_k^{(O)} \circ \mathcal{T}_{k-1} \circ \cdots \circ \mathcal{T}_1\right)(1).
$$

3. If $|\phi\rangle = |\psi\rangle$ is in mixed-canonical form centered at site $k$ (with left-canonical tensors $A^{[1]}, \dots, A^{[k-1]}$, center tensor $M^{[k]}$, and right-canonical tensors $B^{[k+1]}, \dots, B^{[N]}$), then $\langle\psi|\psi\rangle = \sum_{i_k=0}^{d-1} \operatorname{Tr}\!\left((M^{[k] i_k})^\dagger M^{[k] i_k}\right)$ and

$$
\langle\psi | O_k | \psi\rangle = \sum_{i'_k, i_k = 0}^{d-1} \langle i'_k | O | i_k \rangle \operatorname{Tr}\!\left((M^{[k] i'_k})^\dagger M^{[k] i_k}\right).
$$

:::proof

1. Define the left partial products $L^{(m)}_{i_1 \cdots i_m} = A^{[1] i_1} \cdots A^{[m] i_m} \in \mathbb{C}^{1 \times \chi_m}$ and $\tilde{L}^{(m)}_{i_1 \cdots i_m} = B^{[1] i_1} \cdots B^{[m] i_m} \in \mathbb{C}^{1 \times \tilde{\chi}_m}$ for $1 \le m \le N$. We prove by induction on $m = 1, \dots, N$ that $E_m = (\mathcal{T}_m \circ \cdots \circ \mathcal{T}_1)(1) \in \mathbb{C}^{\tilde{\chi}_m \times \chi_m}$ has entries

$$
(E_m)_{\beta_m, \alpha_m} = \sum_{i_1,\dots,i_m=0}^{d-1} \bigl(\tilde{L}^{(m)}_{i_1\cdots i_m}\bigr)^*_{1, \beta_m} \bigl(L^{(m)}_{i_1\cdots i_m}\bigr)_{1, \alpha_m}.
$$

At $m = 1$, $(E_1)_{\beta_1, \alpha_1} = \sum_{i_1} (B^{[1] i_1})^\dagger_{\beta_1, 1} (1) (A^{[1] i_1})_{1, \alpha_1} = \sum_{i_1} (B^{[1] i_1})^*_{1, \beta_1} (A^{[1] i_1})_{1, \alpha_1}$, matching the claim. Assuming the formula at $m - 1$, applying $\mathcal{T}_m$ gives

$$
(E_m)_{\beta_m, \alpha_m} = \sum_{i_m=0}^{d-1} \sum_{\beta_{m-1}=1}^{\tilde{\chi}_{m-1}} \sum_{\alpha_{m-1}=1}^{\chi_{m-1}} (B^{[m] i_m})^*_{\beta_{m-1}, \beta_m} (E_{m-1})_{\beta_{m-1}, \alpha_{m-1}} (A^{[m] i_m})_{\alpha_{m-1}, \alpha_m}
$$

$$
= \sum_{i_1,\dots,i_m=0}^{d-1} \left(\sum_{\beta_{m-1}} \bigl(\tilde{L}^{(m-1)}_{i_1\cdots i_{m-1}}\bigr)_{1, \beta_{m-1}} (B^{[m] i_m})_{\beta_{m-1}, \beta_m}\right)^* \left(\sum_{\alpha_{m-1}} \bigl(L^{(m-1)}_{i_1\cdots i_{m-1}}\bigr)_{1, \alpha_{m-1}} (A^{[m] i_m})_{\alpha_{m-1}, \alpha_m}\right),
$$

which equals $\sum_{i_1,\dots,i_m=0}^{d-1} (\tilde{L}^{(m)}_{i_1\cdots i_m})^*_{1,\beta_m} (L^{(m)}_{i_1\cdots i_m})_{1,\alpha_m}$, completing the induction. At $m = N$ ($\tilde{\chi}_N = \chi_N = 1$), $E_N$ is the scalar $\sum_{i_1,\dots,i_N=0}^{d-1} \phi_{i_1\cdots i_N}^* \psi_{i_1\cdots i_N} = \langle\phi|\psi\rangle$.

2. Let $|\psi'\rangle = O_k |\psi\rangle$. In the computational basis,

$$
\psi'_{i_1\cdots i'_k \cdots i_N} = \sum_{i_k=0}^{d-1} \langle i'_k | O | i_k \rangle\, \psi_{i_1\cdots i_k \cdots i_N} = A^{[1] i_1}\cdots A^{[k-1] i_{k-1}} \left(\sum_{i_k=0}^{d-1} \langle i'_k | O | i_k \rangle A^{[k] i_k}\right) A^{[k+1] i_{k+1}} \cdots A^{[N] i_N},
$$

so $|\psi'\rangle$ is an MPS whose site-$k$ matrix is $\tilde{A}^{[k] i'_k} = \sum_{i_k=0}^{d-1} \langle i'_k | O | i_k \rangle A^{[k] i_k}$ and whose other tensors are unchanged. Replacing $A^{[k] i'_k}$ by $\tilde{A}^{[k] i'_k}$ in $\mathcal{T}_k$ produces $\sum_{i'_k} (B^{[k] i'_k})^\dagger E \tilde{A}^{[k] i'_k} = \mathcal{T}_k^{(O)}(E)$, so part 1 yields $\langle\phi|O_k|\psi\rangle = \langle\phi|\psi'\rangle = (\mathcal{T}_N \circ \cdots \circ \mathcal{T}_k^{(O)} \circ \cdots \circ \mathcal{T}_1)(1)$.

3. Take $|\phi\rangle = |\psi\rangle$ in mixed-canonical form at site $k$. Starting from $E_0 = I_{\chi_0} = (1)$, left-isometry at each $j < k$ gives $\mathcal{T}_j(I_{\chi_{j-1}}) = \sum_{i_j=0}^{d-1} (A^{[j] i_j})^\dagger A^{[j] i_j} = I_{\chi_j}$, so by induction $E_{k-1} = I_{\chi_{k-1}}$. Applying $\mathcal{T}_k^{(O)}$ yields $E_k = \sum_{i'_k, i_k} \langle i'_k | O | i_k \rangle (M^{[k] i'_k})^\dagger M^{[k] i_k}$. Next note that for any linear map $\mathcal{T}_j(E) = \sum_{i_j} (B^{[j] i_j})^\dagger E B^{[j] i_j}$ and any $F \in \mathbb{C}^{\chi_j \times \chi_j}$, cyclicity of the trace gives $\operatorname{Tr}(F \mathcal{T}_j(E)) = \operatorname{Tr}(\mathcal{R}_j(F) E)$ where $\mathcal{R}_j(F) = \sum_{i_j} B^{[j] i_j} F (B^{[j] i_j})^\dagger$. For $j > k$, right-isometry gives $\mathcal{R}_j(I_{\chi_j}) = \sum_{i_j} B^{[j] i_j} (B^{[j] i_j})^\dagger = I_{\chi_{j-1}}$. Because $E_N = \operatorname{Tr}(I_{\chi_N} E_N)$ at $\chi_N = 1$, iterating $\operatorname{Tr}(I_{\chi_j} \mathcal{T}_j(E_{j-1})) = \operatorname{Tr}(\mathcal{R}_j(I_{\chi_j}) E_{j-1}) = \operatorname{Tr}(I_{\chi_{j-1}} E_{j-1})$ backward from $j = N$ down to $j = k+1$ yields

$$
\langle\psi|O_k|\psi\rangle = E_N = \operatorname{Tr}(I_{\chi_k} E_k) = \sum_{i'_k, i_k = 0}^{d-1} \langle i'_k | O | i_k \rangle \operatorname{Tr}\!\left((M^{[k] i'_k})^\dagger M^{[k] i_k}\right).
$$

Setting $O = I_d$ recovers $\langle\psi|\psi\rangle = \sum_{i_k=0}^{d-1} \operatorname{Tr}\!\left((M^{[k] i_k})^\dagger M^{[k] i_k}\right)$. $\square$

:::

:::`,
    exercise: String.raw`1. (a) Prove that every normalized product state $|\psi\rangle = |\phi_1\rangle \otimes \cdots \otimes |\phi_N\rangle \in (\mathbb{C}^d)^{\otimes N}$ admits an exact left-canonical open-boundary MPS with $\chi_0 = \chi_1 = \dots = \chi_N = 1$, and write out the explicit $1 \times 1$ tensors for $|0101\rangle$.
(b) For $N \ge 2$ qubits ($d = 2$), construct an explicit open-boundary MPS with bond dimensions $(1, 2, \dots, 2, 1)$ for $|\mathrm{GHZ}_N\rangle = \frac{1}{\sqrt{2}}(|0\rangle^{\otimes N} + |1\rangle^{\otimes N})$, prove that no MPS with any interior bond dimension $\chi_\ell = 1$ ($1 \le \ell \le N-1$) can represent $|\mathrm{GHZ}_N\rangle$, and compute the total number of complex scalar parameters in a general $4$-site $d=2$ open MPS with bond dimensions $(1, 2, 4, 2, 1)$.

:::hint
In part (a), take $A^{[j] i_j} = (\langle i_j | \phi_j \rangle) \in \mathbb{C}^{1 \times 1}$. In part (b), use diagonal $2 \times 2$ interior matrices $A^{[j] 0} = \operatorname{diag}(1, 0)$ and $A^{[j] 1} = \operatorname{diag}(0, 1)$, and compute the Schmidt rank across cut $\ell|(N-\ell)$ to rule out $\chi_\ell = 1$.
:::

:::solution
**Formal Proof.**
(a) Expand each unit factor as $|\phi_j\rangle = \sum_{i_j=0}^{d-1} c_{j, i_j}|i_j\rangle$ with $\sum_{i_j=0}^{d-1} |c_{j, i_j}|^2 = 1$, and define $1 \times 1$ matrices $A^{[j] i_j} = (c_{j, i_j}) \in \mathbb{C}^{1 \times 1}$. For every computational basis string $(i_1, \dots, i_N)$, the scalar product $A^{[1] i_1} \cdots A^{[N] i_N} = \prod_{j=1}^N c_{j, i_j}$ matches the coefficient of $|i_1 \cdots i_N\rangle$ in $|\phi_1\rangle \otimes \cdots \otimes |\phi_N\rangle$, and $\sum_{i_j=0}^{d-1} (A^{[j] i_j})^\dagger A^{[j] i_j} = \left(\sum_{i_j=0}^{d-1} |c_{j, i_j}|^2\right) = (1) = I_1$, proving left-canonicity at every site. For $|0101\rangle$ ($N=4, d=2$), the tensors are

$$
A^{[1] 0} = (1),\; A^{[1] 1} = (0); \quad A^{[2] 0} = (0),\; A^{[2] 1} = (1); \quad A^{[3] 0} = (1),\; A^{[3] 1} = (0); \quad A^{[4] 0} = (0),\; A^{[4] 1} = (1).
$$

(b) Define boundary row/column matrices $A^{[1] 0} = \begin{pmatrix} 1 & 0 \end{pmatrix}$, $A^{[1] 1} = \begin{pmatrix} 0 & 1 \end{pmatrix}$, $A^{[N] 0} = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ 0 \end{pmatrix}$, $A^{[N] 1} = \frac{1}{\sqrt{2}}\begin{pmatrix} 0 \\ 1 \end{pmatrix}$, and for every interior site $2 \le j \le N-1$, define $A^{[j] 0} = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ and $A^{[j] 1} = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$. Since $A^{[j] 0} A^{[k] 1} = 0$ and $A^{[j] 1} A^{[k] 0} = 0$ for all adjacent sites, the product $A^{[1] i_1} \cdots A^{[N] i_N}$ vanishes unless $i_1 = i_2 = \dots = i_N$, while $A^{[1] 0}\cdots A^{[N] 0} = A^{[1] 1}\cdots A^{[N] 1} = 1/\sqrt{2}$, reproducing $|\mathrm{GHZ}_N\rangle$ identically.

Across any cut $\ell \in \{1, \dots, N-1\}$, writing $|\mathrm{GHZ}_N\rangle = \frac{1}{\sqrt{2}}|0\rangle^{\otimes \ell} \otimes |0\rangle^{\otimes (N-\ell)} + \frac{1}{\sqrt{2}}|1\rangle^{\otimes \ell} \otimes |1\rangle^{\otimes (N-\ell)}$ displays a Schmidt decomposition with two orthonormal vectors on each side and $s_1 = s_2 = 1/\sqrt{2} > 0$, so the Schmidt rank is $r_\ell = 2$. By the bond-dimension bound $r_\ell \le \chi_\ell$, every exact MPS for $|\mathrm{GHZ}_N\rangle$ must satisfy $\chi_\ell \ge 2$ at every interior cut $\ell$.

Finally, for $N = 4$, $d = 2$, and $(\chi_0, \chi_1, \chi_2, \chi_3, \chi_4) = (1, 2, 4, 2, 1)$, site $j$ stores $d\chi_{j-1}\chi_j$ complex entries, giving a total parameter count of

$$
\sum_{j=1}^4 2\chi_{j-1}\chi_j = 2(1\cdot 2 + 2\cdot 4 + 4\cdot 2 + 2\cdot 1) = 2(2 + 8 + 8 + 2) = 40. \qquad \square
$$
:::

2. Let $N = 2$, $d = 2$, $\chi_0 = \chi_2 = 1$, $\chi_1 = 2$, and define the open-boundary MPS $|\psi\rangle$ by

$$
A^{[1] 0} = \begin{pmatrix} 1 & 0 \end{pmatrix}, \quad A^{[1] 1} = \begin{pmatrix} 0 & 1 \end{pmatrix}, \qquad A^{[2] 0} = \begin{pmatrix} \alpha \\ \beta \end{pmatrix}, \quad A^{[2] 1} = \begin{pmatrix} \gamma \\ \delta \end{pmatrix},
$$

where $\alpha, \beta, \gamma, \delta \in \mathbb{C}$.
(a) Evaluate the transfer contraction $\mathcal{T}_2(\mathcal{T}_1(1))$ step by step and prove directly that it equals $\sum_{i_1, i_2 = 0}^1 |\psi_{i_1 i_2}|^2 = \langle\psi|\psi\rangle$.
(b) Prove that $A^{[1]}$ is left-canonical, and prove that $A^{[2]}$ is right-canonical if and only if the $2 \times 2$ matrix $C = \begin{pmatrix} \alpha & \gamma \\ \beta & \delta \end{pmatrix}$ is unitary, in which case $\langle\psi|\psi\rangle = 2$ (showing why rescaling $A^{[2]}$ by $1/\sqrt{2}$ yields a unit state in mixed-canonical form centered at site $2$).

:::hint
Compute $E_1 = (A^{[1]0})^\dagger A^{[1]0} + (A^{[1]1})^\dagger A^{[1]1}$ and $E_2 = (A^{[2]0})^\dagger E_1 A^{[2]0} + (A^{[2]1})^\dagger E_1 A^{[2]1}$, and compare $A^{[2]0}(A^{[2]0})^\dagger + A^{[2]1}(A^{[2]1})^\dagger$ with $C C^\dagger$.
:::

:::solution
**Formal Proof.**
(a) First compute the transfer matrix at site $1$ starting from $E_0 = (1)$:

$$
E_1 = \mathcal{T}_1(1) = (A^{[1] 0})^\dagger A^{[1] 0} + (A^{[1] 1})^\dagger A^{[1] 1} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \end{pmatrix} + \begin{pmatrix} 0 \\ 1 \end{pmatrix}\begin{pmatrix} 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2.
$$

Next apply $\mathcal{T}_2$ to $E_1 = I_2$:

$$
E_2 = \mathcal{T}_2(E_1) = (A^{[2] 0})^\dagger I_2 A^{[2] 0} + (A^{[2] 1})^\dagger I_2 A^{[2] 1} = \begin{pmatrix} \alpha^* & \beta^* \end{pmatrix}\begin{pmatrix} \alpha \\ \beta \end{pmatrix} + \begin{pmatrix} \gamma^* & \delta^* \end{pmatrix}\begin{pmatrix} \gamma \\ \delta \end{pmatrix} = |\alpha|^2 + |\beta|^2 + |\gamma|^2 + |\delta|^2.
$$

Expanding all four amplitudes $\psi_{i_1 i_2} = A^{[1] i_1} A^{[2] i_2}$ gives $\psi_{00} = \alpha$, $\psi_{01} = \gamma$, $\psi_{10} = \beta$, and $\psi_{11} = \delta$, so $\sum_{i_1, i_2 = 0}^1 |\psi_{i_1 i_2}|^2 = |\alpha|^2 + |\gamma|^2 + |\beta|^2 + |\delta|^2 = E_2$, confirming $\langle\psi|\psi\rangle = E_2$.

(b) Because $\sum_{i_1=0}^1 (A^{[1] i_1})^\dagger A^{[1] i_1} = E_1 = I_2 = I_{\chi_1}$, the tensor $A^{[1]}$ is left-canonical. Checking the right-canonical condition at site $2$ gives

$$
\sum_{i_2=0}^1 A^{[2] i_2} (A^{[2] i_2})^\dagger = \begin{pmatrix} \alpha \\ \beta \end{pmatrix}\begin{pmatrix} \alpha^* & \beta^* \end{pmatrix} + \begin{pmatrix} \gamma \\ \delta \end{pmatrix}\begin{pmatrix} \gamma^* & \delta^* \end{pmatrix} = \begin{pmatrix} |\alpha|^2 + |\gamma|^2 & \alpha\beta^* + \gamma\delta^* \\ \beta\alpha^* + \delta\gamma^* & |\beta|^2 + |\delta|^2 \end{pmatrix} = C C^\dagger.
$$

Thus $A^{[2]}$ is right-canonical if and only if $C C^\dagger = I_2$, which for the square matrix $C \in \mathbb{C}^{2 \times 2}$ is equivalent to $C$ being unitary. When $C C^\dagger = I_2$, the squared norm equals $\langle\psi|\psi\rangle = \operatorname{Tr}(C^\dagger C) = \operatorname{Tr}(C C^\dagger) = \operatorname{Tr}(I_2) = 2$ (because the center bond weight $\Lambda = \frac{1}{\sqrt{2}}I_2$ is omitted). Absorbing $\Lambda$ into $M^{[2] i_2} = \frac{1}{\sqrt{2}} A^{[2] i_2}$ leaves site $1$ left-canonical and normalizes the state to $\langle\psi|\psi\rangle = 1$. $\square$
:::

3. For $N = 2m$ ($m \ge 1$) sites of local dimension $d \ge 2$, define the long-range paired state

$$
|\Psi\rangle = \bigotimes_{k=1}^m |\Phi_k\rangle \in (\mathbb{C}^d)^{\otimes 2m}, \qquad |\Phi_k\rangle = \frac{1}{\sqrt{d}}\sum_{a=0}^{d-1} |a\rangle_k \otimes |a\rangle_{k+m},
$$

where $|\Phi_k\rangle$ entangles site $k$ with site $k+m$. Across the central bipartition $A = \{1, \dots, m\}$, $B = \{m+1, \dots, 2m\}$, compute the reduced density matrix $\rho_A = \operatorname{Tr}_B(|\Psi\rangle\langle\Psi|)$ explicitly and prove that every exact open-boundary MPS representing $|\Psi\rangle$ must have central bond dimension $\chi_m \ge d^{N/2}$.

:::hint
Write $|\Psi\rangle$ directly in the computational product basis of $A$ and $B$ as $d^{-m/2}\sum_{a_1,\dots,a_m=0}^{d-1} |a_1\cdots a_m\rangle_A \otimes |a_1\cdots a_m\rangle_B$, read off its Schmidt rank $r_m$, and apply the bond-dimension bound.
:::

:::solution
**Formal Proof.**
Expanding the tensor product $|\Psi\rangle = \bigotimes_{k=1}^m \left(\frac{1}{\sqrt{d}}\sum_{a_k=0}^{d-1} |a_k\rangle_k \otimes |a_k\rangle_{k+m}\right)$ and grouping sites $1, \dots, m$ into subsystem $A$ and sites $m+1, \dots, 2m$ into subsystem $B$ gives

$$
|\Psi\rangle = \frac{1}{d^{m/2}} \sum_{a_1, \dots, a_m = 0}^{d-1} |a_1 \cdots a_m\rangle_A \otimes |a_1 \cdots a_m\rangle_B.
$$

Because $\{|a_1 \cdots a_m\rangle_A\}$ and $\{|a_1 \cdots a_m\rangle_B\}$ are orthonormal bases of $(\mathbb{C}^d)^{\otimes m}$ of size $d^m$, this expansion is already a Schmidt decomposition of $|\Psi\rangle$ across $A|B$ with $r_m = d^m$ strictly positive Schmidt coefficients $s_\alpha = d^{-m/2}$ ($1 \le \alpha \le d^m$). Tracing out $B$ yields

$$
\rho_A = \operatorname{Tr}_B(|\Psi\rangle\langle\Psi|) = \frac{1}{d^m} \sum_{a_1,\dots,a_m=0}^{d-1} |a_1 \cdots a_m\rangle\langle a_1 \cdots a_m| = d^{-m} I_{d^m},
$$

which has rank $r_m = d^m = d^{N/2}$ and entanglement entropy $S(\rho_A) = \log_2(d^m) = \frac{N}{2}\log_2 d$. By the bond-dimension bound $r_m \le \chi_m$, any exact open-boundary MPS representing $|\Psi\rangle$ must satisfy $\chi_m \ge d^{N/2}$. $\square$
:::`
  },
  'L67-tebd-quantum-time-evolution': {
    lemmaSection: String.raw`### Supporting Lemma: Duhamel's Identity and First-Order Exponential Splitting

Factoring $e^{-i H_o \Delta t}$ and $e^{-i H_e \Delta t}$ into layers of parallel two-site gates relies on commuting generators exponentiating multiplicatively, while bounding Trotter splitting errors rests on Duhamel's variation-of-constants formula. Proving both from the matrix exponential series grounds every step-size error estimate in L67.

:::lemma Duhamel Splitting Formula and Commuting Exponential Factorization

For any finite-dimensional matrices $A, B \in \mathcal{M}_D(\mathbb{C})$ and $t \ge 0$, define $e^{sM} = \sum_{k=0}^\infty \frac{s^k}{k!} M^k$. Then:

1. For every $Y \in \mathcal{M}_D(\mathbb{C})$ and $s \in \mathbb{R}$, $\frac{d}{ds}\bigl(e^{sA} Y e^{-sA}\bigr) = e^{sA}[A, Y]e^{-sA}$.
2. For all $t \ge 0$,

$$
e^{tA} e^{tB} - e^{t(A+B)} = \int_0^t e^{(t-s)(A+B)} \bigl(e^{sA} B e^{-sA} - B\bigr) e^{sA} e^{sB}\,ds.
$$

3. If $[A, B] = 0$, then $e^{t(A+B)} = e^{tA} e^{tB}$ for all $t \in \mathbb{R}$. If instead $A$ and $B$ are anti-Hermitian ($A^\dagger = -A$, $B^\dagger = -B$), then for all $t \ge 0$ the first-order Lie–Trotter splitting error satisfies

$$
\left\|e^{t(A+B)} - e^{tA} e^{tB}\right\| \le \frac{t^2}{2}\|[A, B]\|.
$$

:::proof

1. Because $\sum_{k=0}^\infty \frac{|s|^k}{k!} \|M\|^k = e^{|s|\|M\|} < \infty$, the series for $e^{sM}$ converges uniformly on compact $s$-intervals and can be differentiated term by term:

$$
\frac{d}{ds}e^{sM} = \sum_{k=1}^\infty \frac{s^{k-1}}{(k-1)!} M^k = M e^{sM} = e^{sM} M.
$$

In particular, $\frac{d}{ds}(e^{sM} e^{-sM}) = e^{sM} M e^{-sM} - e^{sM} M e^{-sM} = 0$, so $e^{sM} e^{-sM} = e^{0} e^{0} = I_D$. Applying the product rule to $e^{sA} Y e^{-sA}$ therefore gives

$$
\frac{d}{ds}\bigl(e^{sA} Y e^{-sA}\bigr) = e^{sA} A Y e^{-sA} - e^{sA} Y A e^{-sA} = e^{sA}(AY - YA)e^{-sA} = e^{sA}[A, Y]e^{-sA}.
$$

2. Set $F(s) = e^{sA} e^{sB}$ and $g(s) = e^{(t-s)(A+B)} F(s)$ for $s \in [0, t]$. Differentiating via the product rule yields $F'(s) = A e^{sA} e^{sB} + e^{sA} B e^{sB} = \bigl(A + e^{sA} B e^{-sA}\bigr)F(s)$ (using $e^{-sA} e^{sA} = I_D$), and therefore

$$
g'(s) = e^{(t-s)(A+B)}\bigl(-(A+B)F(s) + F'(s)\bigr) = e^{(t-s)(A+B)}\bigl(e^{sA} B e^{-sA} - B\bigr)e^{sA}e^{sB}.
$$

Since $g(0) = e^{t(A+B)}$ and $g(t) = e^{tA} e^{tB}$, integrating $g'(s)$ from $0$ to $t$ establishes the stated Duhamel identity.

3. If $[A, B] = 0$, part 1 gives $\frac{d}{ds}(e^{sA} B e^{-sA}) = e^{sA}[A, B]e^{-sA} = 0$, so $e^{sA} B e^{-sA} = B$ for all $s \in \mathbb{R}$. The integrand in part 2 vanishes identically, proving $e^{tA} e^{tB} = e^{t(A+B)}$ (and reversing the roles of $t$ and $-t$ covers $t < 0$ via $(e^{(-t)M})^{-1} = e^{tM}$).

If $A^\dagger = -A$ and $B^\dagger = -B$, then for every real $u$, $(e^{uA})^\dagger = \sum_{k=0}^\infty \frac{u^k}{k!}(A^\dagger)^k = e^{-uA} = (e^{uA})^{-1}$, so $e^{uA}$ (and likewise $e^{sB}$ and $e^{(t-s)(A+B)}$) is unitary and has operator norm $1$. Integrating part 1 with $Y = B$ from $0$ to $s \ge 0$ gives

$$
\left\|e^{sA} B e^{-sA} - B\right\| = \left\|\int_0^s e^{uA}[A, B]e^{-uA}\,du\right\| \le \int_0^s \|e^{uA}\|\,\|[A, B]\|\,\|e^{-uA}\|\,du = s\|[A, B]\|.
$$

Taking norms in part 2 and using unitarity of $e^{(t-s)(A+B)}, e^{sA}, e^{sB}$ yields

$$
\left\|e^{t(A+B)} - e^{tA} e^{tB}\right\| \le \int_0^t \left\|e^{sA} B e^{-sA} - B\right\|\,ds \le \int_0^t s\|[A, B]\|\,ds = \frac{t^2}{2}\|[A, B]\|. \qquad \square
$$

:::

:::`,
    exercise: String.raw`1. Let $H = \sum_{j=1}^3 h_{j,j+1}$ be a nearest-neighbor Hamiltonian on $N = 4$ sites of local dimension $d$, where $h_{1,2} = \tilde{h}_{1,2} \otimes I_d \otimes I_d$, $h_{2,3} = I_d \otimes \tilde{h}_{2,3} \otimes I_d$, and $h_{3,4} = I_d \otimes I_d \otimes \tilde{h}_{3,4}$, with $H_o = h_{1,2} + h_{3,4}$ and $H_e = h_{2,3}$.
(a) Prove formally that $[h_{1,2}, h_{3,4}] = 0$ on $(\mathbb{C}^d)^{\otimes 4}$ and deduce that $e^{-i H_o \Delta t} = (g_{1,2} \otimes I_d \otimes I_d)(I_d \otimes I_d \otimes g_{3,4})$ where $g_{j,j+1} = e^{-i \tilde{h}_{j,j+1}\Delta t}$.
(b) Expand the product $U_2(\Delta t)^r$ for $r \ge 1$ steps and prove that merging adjacent even half-step layers reduces the total number of two-site gates applied on $N = 4$ sites from $4r$ to $3r + 1$.

:::hint
Use the mixed-product property $(A \otimes B)(C \otimes D) = (AC) \otimes (BD)$ to prove $[h_{1,2}, h_{3,4}] = 0$, apply the commuting-exponential factorization lemma, and combine $e^{-iH_e \Delta t/2} e^{-iH_e \Delta t/2} = e^{-iH_e \Delta t}$ between consecutive steps.
:::

:::solution
**Formal Proof.**
(a) Write $h_{1,2} = \tilde{h}_{1,2} \otimes I_{d^2}$ and $h_{3,4} = I_{d^2} \otimes \tilde{h}_{3,4}$ across the bipartition $\{1,2\}|\{3,4\}$. By the mixed-product identity $(A \otimes B)(C \otimes D) = (AC) \otimes (BD)$,

$$
h_{1,2} h_{3,4} = (\tilde{h}_{1,2} \otimes I_{d^2})(I_{d^2} \otimes \tilde{h}_{3,4}) = \tilde{h}_{1,2} \otimes \tilde{h}_{3,4} = (I_{d^2} \otimes \tilde{h}_{3,4})(\tilde{h}_{1,2} \otimes I_{d^2}) = h_{3,4} h_{1,2},
$$

so $[h_{1,2}, h_{3,4}] = 0$. Therefore $[-i h_{1,2}\Delta t, -i h_{3,4}\Delta t] = 0$, and the commuting-exponential lemma gives $e^{-i H_o \Delta t} = e^{-i h_{1,2}\Delta t} e^{-i h_{3,4}\Delta t}$. Since $(\tilde{h}_{1,2} \otimes I_{d^2})^k = \tilde{h}_{1,2}^k \otimes I_{d^2}$ for all $k \ge 0$, summing the exponential series yields $e^{-i h_{1,2}\Delta t} = e^{-i \tilde{h}_{1,2}\Delta t} \otimes I_{d^2} = g_{1,2} \otimes I_d \otimes I_d$, and symmetrically $e^{-i h_{3,4}\Delta t} = I_d \otimes I_d \otimes g_{3,4}$.

(b) On $N = 4$ sites, $e^{-i H_e \Delta t / 2}$ consists of $1$ two-site gate (on bond $(2,3)$) and $e^{-i H_o \Delta t}$ consists of $2$ two-site gates (on bonds $(1,2)$ and $(3,4)$). Unmerged, each Strang step $U_2(\Delta t) = e^{-i H_e \Delta t/2} e^{-i H_o \Delta t} e^{-i H_e \Delta t/2}$ uses $1 + 2 + 1 = 4$ two-site gates, giving $4r$ gates across $r$ steps. Merging the $r - 1$ interior half-step pairs $e^{-iH_e \Delta t/2} e^{-iH_e \Delta t/2} = e^{-iH_e \Delta t}$ writes
$$
U_2(\Delta t)^r = e^{-i H_e \Delta t/2} \left(\prod_{m=1}^{r-1} e^{-i H_o \Delta t} e^{-i H_e \Delta t}\right) e^{-i H_o \Delta t} e^{-i H_e \Delta t/2}.
$$
Thus $U_2(\Delta t)^r$ requires $1$ initial even gate, $r$ odd layers of $2$ gates each, $r - 1$ merged interior even gates, and $1$ final even gate, totaling $1 + 2r + (r - 1) + 1 = 3r + 1$ two-site gates instead of $4r$. $\square$
:::

2. Consider the two-qubit product MPS $|\psi_0\rangle = |+\rangle \otimes |+\rangle$ ($\chi_1 = 1$) and apply the two-qubit controlled-$Z$ gate $g = \mathrm{CZ} = |0\rangle\langle 0| \otimes I_2 + |1\rangle\langle 1| \otimes Z$.
(a) Compute the $2 \times 2$ post-gate matrix $\Theta'$ and its exact singular values $s_1, s_2$, proving that the Schmidt rank across the cut jumps from $1$ to $2$ and the entanglement entropy increases from $0$ to $1$ bit.
(b) If $\Theta'$ is truncated back to bond dimension $\chi = 1$, compute the exact local discarded weight $\epsilon$, the normalized fidelity $|\langle\phi|\hat{\phi}\rangle|^2$, and the normalized vector error $\||\phi\rangle - |\hat{\phi}\rangle\|$, where $|\phi\rangle = g|\psi_0\rangle$ and $|\hat{\phi}\rangle$ is the normalized rank-one truncation.

:::hint
Write $|\psi_0\rangle = \frac{1}{2}(|00\rangle + |01\rangle + |10\rangle + |11\rangle)$, apply $\mathrm{CZ}$ (which flips only the sign of $|11\rangle$), and recognize $\Theta'$ as $1/\sqrt{2}$ times the unitary Hadamard matrix $H = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$.
:::

:::solution
**Formal Proof.**
(a) Expanding $|\psi_0\rangle = \frac{1}{2}(|00\rangle + |01\rangle + |10\rangle + |11\rangle)$ and applying $\mathrm{CZ}|a b\rangle = (-1)^{ab}|ab\rangle$ yields

$$
|\phi\rangle = \mathrm{CZ}|\psi_0\rangle = \frac{1}{2}\bigl(|00\rangle + |01\rangle + |10\rangle - |11\rangle\bigr),
$$

whose $2 \times 2$ reshaped tensor is $\Theta' = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$. Notice that $\Theta' = \frac{1}{\sqrt{2}} H$, where $H = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ satisfies $H^\dagger H = I_2$. Therefore

$$
(\Theta')^\dagger \Theta' = \frac{1}{2} H^\dagger H = \frac{1}{2} I_2,
$$

so the singular values of $\Theta'$ are $s_1 = s_2 = \frac{1}{\sqrt{2}} > 0$ (via the SVD $\Theta' = H \operatorname{diag}(1/\sqrt{2}, 1/\sqrt{2}) I_2$). Thus the Schmidt rank increases from $1$ (for $|\psi_0\rangle$) to $2$, and the entanglement entropy increases from $0$ to $S(\rho_1) = -2\cdot \frac{1}{2}\log_2(\frac{1}{2}) = 1$ bit.

(b) Truncating to $\chi = 1$ retains only $s_1 = 1/\sqrt{2}$ and discards $s_2 = 1/\sqrt{2}$, so the discarded weight is $\epsilon = s_2^2 = \frac{1}{2}$. By the Eckart–Young truncation formulas (Theorem 3 of L65), the normalized fidelity is $|\langle\phi|\hat{\phi}\rangle|^2 = 1 - \epsilon = \frac{1}{2}$, and the normalized vector error is

$$
\||\phi\rangle - |\hat{\phi}\rangle\| = \sqrt{2 - 2\sqrt{1 - \epsilon}} = \sqrt{2 - 2\cdot\frac{1}{\sqrt{2}}} = \sqrt{2 - \sqrt{2}}. \qquad \square
$$
:::

3. Suppose $e^{-i H T}|\psi_0\rangle$ is approximated by $r$ second-order Suzuki–Trotter steps of size $\Delta t = T/r \le \tau$ ($T > 0$ fixed), applying $K = m_0 r$ two-site gates ($m_0 \ge 1$ gates per step) where each gate truncation is followed by renormalization and has local discarded weight at most $\epsilon_{\max} < 1/2$. Let $|\psi_{\mathrm{exact}}(T)\rangle = e^{-i H T}|\psi_0\rangle$ and let $|\hat{\psi}_r\rangle$ be the final renormalized truncated MPS.
(a) Using the triangle inequality, the second-order Suzuki–Trotter bound, and the accumulated truncation bound, prove that

$$
\left\||\psi_{\mathrm{exact}}(T)\rangle - |\hat{\psi}_r\rangle\right\| \le C T \Delta t^2 + m_0 r \sqrt{2\epsilon_{\max}},
$$

where $C$ is the Suzuki–Trotter error constant.
(b) Prove that if $\epsilon_{\max} > 0$ is fixed while $\Delta t = T/r \to 0$ ($r \to \infty$), the total error bound diverges linearly in $r$ (and construct a concrete bound-saturation check showing why smaller $\Delta t$ alone at fixed nonzero per-gate error does not guarantee smaller total error).

:::hint
Insert $\pm U_2(\Delta t)^r |\psi_0\rangle$ inside $\||\psi_{\mathrm{exact}}(T)\rangle - |\hat{\psi}_r\rangle\|$, use $\| (e^{-iHT} - U_2(\Delta t)^r)|\psi_0\rangle \| \le \| e^{-iHT} - U_2(\Delta t)^r \|$, and apply Theorem 2 of this lecture with $K = m_0 r$ and $\epsilon_m \le \epsilon_{\max}$.
:::

:::solution
**Formal Proof.**
(a) By the triangle inequality, inserting $U_2(\Delta t)^r |\psi_0\rangle$ gives

$$
\left\||\psi_{\mathrm{exact}}(T)\rangle - |\hat{\psi}_r\rangle\right\| \le \left\|\bigl(e^{-i H T} - U_2(\Delta t)^r\bigr)|\psi_0\rangle\right\| + \left\|U_2(\Delta t)^r|\psi_0\rangle - |\hat{\psi}_r\rangle\right\|.
$$

Because $\||\psi_0\rangle\| = 1$, the definition of the operator norm and Theorem 1 (second-order Suzuki–Trotter error bound) yield

$$
\left\|\bigl(e^{-i H T} - U_2(\Delta t)^r\bigr)|\psi_0\rangle\right\| \le \left\|e^{-i H T} - U_2(\Delta t)^r\right\| \le C T \Delta t^2.
$$

For the second term, $U_2(\Delta t)^r |\psi_0\rangle$ is the exact untruncated evolution under the $K = m_0 r$ sequential two-site gates, and $|\hat{\psi}_r\rangle$ is the renormalized truncated state after those $K$ gates with $\epsilon_m \le \epsilon_{\max}$ at each step $m = 1, \dots, K$. Applying Theorem 2 gives

$$
\left\|U_2(\Delta t)^r|\psi_0\rangle - |\hat{\psi}_r\rangle\right\| \le \sum_{m=1}^{m_0 r} \sqrt{2\epsilon_m} \le m_0 r \sqrt{2\epsilon_{\max}}.
$$

Adding both bounds yields $\||\psi_{\mathrm{exact}}(T)\rangle - |\hat{\psi}_r\rangle\| \le C T \Delta t^2 + m_0 r \sqrt{2\epsilon_{\max}}$.

(b) Substituting $\Delta t = T/r$ writes the right-hand bound as $B(r) = \frac{C T^3}{r^2} + m_0 \sqrt{2\epsilon_{\max}}\,r$. When $\epsilon_{\max} > 0$ is fixed and $r \to \infty$ ($\Delta t \to 0$), $\frac{C T^3}{r^2} \to 0$ whereas $m_0 \sqrt{2\epsilon_{\max}}\,r \to \infty$, so $B(r) \sim m_0 \sqrt{2\epsilon_{\max}}\,r$ diverges linearly in $r$. Minimizing $B(r)$ over $r > 0$ via $B'(r) = -\frac{2 C T^3}{r^3} + m_0 \sqrt{2\epsilon_{\max}} = 0$ shows an optimal step count $r_* = \left(\frac{2 C T^3}{m_0\sqrt{2\epsilon_{\max}}}\right)^{1/3}$, proving that shrinking $\Delta t$ past $T/r_*$ without simultaneously decreasing $\epsilon_{\max}$ increases the truncation error budget faster than the Trotter error shrinks. $\square$
:::`
  },
  'L68-dmrg-quantum-ground-states': {
    lemmaSection: String.raw`### Supporting Lemma: Spectral-Gap Bounds from Energy and Variance

A vanishing energy variance guarantees proximity to some eigenvalue of the Hamiltonian, not necessarily the ground state. When the spectral gap above the ground state is positive and the variational energy falls below the first excited energy, Weinstein's and Temple's inequalities convert the Rayleigh quotient and energy variance into rigorous bounds on both ground-state overlap and ground-state energy error.

:::lemma Weinstein, Gap-Fidelity, and Temple Error Bounds

Let $H = H^\dagger \in \mathcal{M}_D(\mathbb{C})$ have ordered eigenvalues $E_0 < E_1 \le E_2 \le \dots \le E_{D-1}$ with spectral gap $\Delta = E_1 - E_0 > 0$, let $P_0$ be the orthogonal projector onto the $E_0$-eigenspace, and let $|\psi\rangle \in \mathbb{C}^D$ be any unit vector with variational energy $\bar{E} = \langle\psi|H|\psi\rangle$ and energy variance $\sigma^2 = \operatorname{Var}_H(|\psi\rangle) = \langle\psi|H^2|\psi\rangle - \bar{E}^2$. Then:

1. **(Weinstein eigenvalue proximity)** $\min_{0 \le n < D} |E_n - \bar{E}| \le \sigma$.
2. **(Ground-state overlap lower bound)** $\|P_0|\psi\rangle\|^2 \ge 1 - \frac{\bar{E} - E_0}{\Delta}$.
3. **(Temple lower bound on $E_0$)** If $\bar{E} < E_1$, then

$$
\bar{E} - \frac{\sigma^2}{E_1 - \bar{E}} \le E_0 \le \bar{E}.
$$

:::proof

Choose an orthonormal eigenbasis $\{|\phi_n\rangle\}_{n=0}^{D-1}$ of $H$ with $H|\phi_n\rangle = E_n|\phi_n\rangle$ ($E_0 < E_1 \le \dots \le E_{D-1}$), and expand $|\psi\rangle = \sum_{n=0}^{D-1} c_n|\phi_n\rangle$ with $\sum_{n=0}^{D-1} |c_n|^2 = 1$. Let $I_0 = \{n : E_n = E_0\}$, so $\|P_0|\psi\rangle\|^2 = \sum_{n \in I_0} |c_n|^2$ and $1 - \|P_0|\psi\rangle\|^2 = \sum_{n \notin I_0} |c_n|^2$.

1. Because $\sigma^2 = \|(H - \bar{E}I)|\psi\rangle\|^2 = \sum_{n=0}^{D-1} (E_n - \bar{E})^2 |c_n|^2$, bounding each factor $(E_n - \bar{E})^2$ below by $\min_{0 \le m < D} (E_m - \bar{E})^2$ gives

$$
\sigma^2 \ge \left(\min_{0 \le m < D} (E_m - \bar{E})^2\right) \sum_{n=0}^{D-1} |c_n|^2 = \left(\min_{0 \le m < D} |E_m - \bar{E}|\right)^2.
$$

Taking square roots yields $\min_{0 \le n < D} |E_n - \bar{E}| \le \sigma$.

2. Since $E_n - E_0 = 0$ for $n \in I_0$ and $E_n - E_0 \ge E_1 - E_0 = \Delta$ for $n \notin I_0$, we have

$$
\bar{E} - E_0 = \sum_{n=0}^{D-1} (E_n - E_0)|c_n|^2 = \sum_{n \notin I_0} (E_n - E_0)|c_n|^2 \ge \Delta \sum_{n \notin I_0} |c_n|^2 = \Delta\bigl(1 - \|P_0|\psi\rangle\|^2\bigr).
$$

Dividing by $\Delta > 0$ and rearranging yields $\|P_0|\psi\rangle\|^2 \ge 1 - \frac{\bar{E} - E_0}{\Delta}$.

3. For every $n \in \{0, \dots, D-1\}$, either $E_n = E_0$ (so $(E_n - E_0)(E_n - E_1) = 0$) or $E_n \ge E_1 > E_0$ (so $E_n - E_0 > 0$ and $E_n - E_1 \ge 0$). Hence $(E_n - E_0)(E_n - E_1) \ge 0$ for all $n$, which gives

$$
0 \le \sum_{n=0}^{D-1} (E_n - E_0)(E_n - E_1)|c_n|^2 = \langle\psi|(H - E_0 I)(H - E_1 I)|\psi\rangle = \langle\psi|H^2|\psi\rangle - (E_0 + E_1)\bar{E} + E_0 E_1.
$$

Substituting $\langle\psi|H^2|\psi\rangle = \sigma^2 + \bar{E}^2$ and factoring $\bar{E}^2 - (E_0 + E_1)\bar{E} + E_0 E_1 = -(\bar{E} - E_0)(E_1 - \bar{E})$ yields

$$
0 \le \sigma^2 - (\bar{E} - E_0)(E_1 - \bar{E}).
$$

Since $\bar{E} < E_1$ implies $E_1 - \bar{E} > 0$, dividing by $E_1 - \bar{E}$ gives $\bar{E} - E_0 \le \frac{\sigma^2}{E_1 - \bar{E}}$, which rearranges together with Rayleigh–Ritz ($E_0 \le \bar{E}$) to $\bar{E} - \frac{\sigma^2}{E_1 - \bar{E}} \le E_0 \le \bar{E}$. $\square$

:::

:::`,
    exercise: String.raw`1. Let $h = \frac{1}{4}(X \otimes X + Y \otimes Y + Z \otimes Z)$ on $\mathbb{C}^2 \otimes \mathbb{C}^2$.
(a) Prove that the singlet $|s\rangle = \frac{1}{\sqrt{2}}(|01\rangle - |10\rangle)$ and the three triplet states $|t_+\rangle = |00\rangle$, $|t_0\rangle = \frac{1}{\sqrt{2}}(|01\rangle + |10\rangle)$, $|t_-\rangle = |11\rangle$ form an orthonormal eigenbasis of $h$ with eigenvalues $-3/4$ (singlet) and $+1/4$ (triplets), and verify explicitly that $\operatorname{Var}_h(|t_0\rangle) = 0$ even though $E(|t_0\rangle) = +1/4 > E_0$.
(b) Expressing any two-qubit product state $|\phi_1\rangle \otimes |\phi_2\rangle$ via unit Bloch vectors $\mathbf{u}, \mathbf{v} \in \mathbb{R}^3$ ($\|\mathbf{u}\| = \|\mathbf{v}\| = 1$, where $\langle\phi_1|\sigma_\alpha|\phi_1\rangle = u_\alpha$ and $\langle\phi_2|\sigma_\alpha|\phi_2\rangle = v_\alpha$ for $(\sigma_1,\sigma_2,\sigma_3) = (X,Y,Z)$), prove that $\langle\phi_1 \otimes \phi_2 | h | \phi_1 \otimes \phi_2\rangle = \frac{1}{4}\mathbf{u}\cdot\mathbf{v} \ge -\frac{1}{4}$, strictly above the entangled singlet ground-state energy $-3/4$.

:::hint
Compute the action of $X\otimes X$, $Y\otimes Y$, and $Z\otimes Z$ on $|00\rangle, |01\rangle, |10\rangle, |11\rangle$ directly, and apply the Cauchy–Schwarz inequality $|\mathbf{u}\cdot\mathbf{v}| \le \|\mathbf{u}\|\|\mathbf{v}\|$ in part (b).
:::

:::solution
**Formal Proof.**
(a) Using $X|0\rangle = |1\rangle, X|1\rangle = |0\rangle$, $Y|0\rangle = i|1\rangle, Y|1\rangle = -i|0\rangle$, and $Z|0\rangle = |0\rangle, Z|1\rangle = -|1\rangle$, we evaluate each term on the computational basis:

$$
(X \otimes X + Y \otimes Y + Z \otimes Z)|00\rangle = |11\rangle - |11\rangle + |00\rangle = |00\rangle,
$$

$$
(X \otimes X + Y \otimes Y + Z \otimes Z)|11\rangle = |00\rangle - |00\rangle + |11\rangle = |11\rangle,
$$

$$
(X \otimes X + Y \otimes Y + Z \otimes Z)|01\rangle = |10\rangle + |10\rangle - |01\rangle = 2|10\rangle - |01\rangle,
$$

$$
(X \otimes X + Y \otimes Y + Z \otimes Z)|10\rangle = |01\rangle + |01\rangle - |10\rangle = 2|01\rangle - |10\rangle.
$$

Dividing by $4$ immediately gives $h|t_+\rangle = \frac{1}{4}|t_+\rangle$, $h|t_-\rangle = \frac{1}{4}|t_-\rangle$,

$$
h|t_0\rangle = \frac{1}{4\sqrt{2}}\bigl((2|10\rangle - |01\rangle) + (2|01\rangle - |10\rangle)\bigr) = \frac{1}{4}|t_0\rangle,
$$

$$
h|s\rangle = \frac{1}{4\sqrt{2}}\bigl((2|10\rangle - |01\rangle) - (2|01\rangle - |10\rangle)\bigr) = -\frac{3}{4}|s\rangle.
$$

Since $\{|s\rangle, |t_+\rangle, |t_0\rangle, |t_-\rangle\}$ is an orthonormal set of four vectors in $\mathbb{C}^4$, it is an orthonormal eigenbasis of $h$, with ground-state energy $E_0 = -3/4$. For $|t_0\rangle$, $h|t_0\rangle = \frac{1}{4}|t_0\rangle$ implies $\langle t_0|h|t_0\rangle = \frac{1}{4}$ and $\langle t_0|h^2|t_0\rangle = \frac{1}{16}$, so $\operatorname{Var}_h(|t_0\rangle) = \frac{1}{16} - (\frac{1}{4})^2 = 0$ despite $E(|t_0\rangle) = \frac{1}{4} > -\frac{3}{4}$.

(b) For any product state $|\phi_1\rangle \otimes |\phi_2\rangle$, linearity gives

$$
\langle\phi_1 \otimes \phi_2 | h | \phi_1 \otimes \phi_2\rangle = \frac{1}{4}\sum_{\alpha=1}^3 \langle\phi_1|\sigma_\alpha|\phi_1\rangle\langle\phi_2|\sigma_\alpha|\phi_2\rangle = \frac{1}{4}\sum_{\alpha=1}^3 u_\alpha v_\alpha = \frac{1}{4}\mathbf{u}\cdot\mathbf{v}.
$$

By the Cauchy–Schwarz inequality, $|\mathbf{u}\cdot\mathbf{v}| \le \|\mathbf{u}\|\|\mathbf{v}\| = 1$, so $\mathbf{u}\cdot\mathbf{v} \ge -1$ and hence $\langle\phi_1 \otimes \phi_2 | h | \phi_1 \otimes \phi_2\rangle \ge -\frac{1}{4} > -\frac{3}{4}$ (attained at $\mathbf{v} = -\mathbf{u}$, e.g. $|01\rangle$). $\square$
:::

2. Consider the four-site open Heisenberg chain $H = \sum_{j=1}^3 h_{j,j+1}$ on $(\mathbb{C}^2)^{\otimes 4}$, where $h_{j,j+1} = \frac{1}{4}(X_j X_{j+1} + Y_j Y_{j+1} + Z_j Z_{j+1})$.
(a) Prove that every product state $|\psi\rangle \in \mathcal{M}_1$ satisfies $E(|\psi\rangle) \ge -3/4$, with equality attained by $|0101\rangle$.
(b) Let $|\psi_{\mathrm{dimer}}\rangle = |s\rangle_{12} \otimes |s\rangle_{34}$, where $|s\rangle = \frac{1}{\sqrt{2}}(|01\rangle - |10\rangle)$ is the singlet state. Prove that $|\psi_{\mathrm{dimer}}\rangle \in \mathcal{M}_2$ (bond dimensions $(1, 2, 1, 2, 1)$), compute its variational energy $E(|\psi_{\mathrm{dimer}}\rangle) = -3/2$, prove that $\operatorname{Var}_H(|\psi_{\mathrm{dimer}}\rangle) = 3/16 > 0$, and deduce rigorously that the true ground-state energy $E_0$ satisfies $E_0 < -3/2$.

:::hint
In part (a), apply Exercise 1(b) to each of the three bonds $j = 1, 2, 3$. In part (b), use $\operatorname{Tr}_1(|s\rangle\langle s|) = I_2/2$ to show $\langle s|\sigma_\alpha \otimes I|s\rangle = \langle s|I \otimes \sigma_\alpha|s\rangle = 0$ (hence $\langle h_{23}\rangle = 0$), and evaluate $\|h_{23}|\psi_{\mathrm{dimer}}\rangle\|^2 = \langle\psi_{\mathrm{dimer}}|h_{23}^2|\psi_{\mathrm{dimer}}\rangle$ via $\operatorname{Tr}(\sigma_\alpha \sigma_\beta) = 2\delta_{\alpha\beta}$.
:::

:::solution
**Formal Proof.**
(a) For any unit product state $|\psi\rangle = |\phi_1\rangle \otimes |\phi_2\rangle \otimes |\phi_3\rangle \otimes |\phi_4\rangle$, Exercise 1(b) gives $\langle\psi|h_{j,j+1}|\psi\rangle = \langle\phi_j \otimes \phi_{j+1}|h|\phi_j \otimes \phi_{j+1}\rangle \ge -\frac{1}{4}$ for each $j \in \{1, 2, 3\}$. Summing over $j = 1, 2, 3$ yields $E(|\psi\rangle) \ge -\frac{3}{4}$. For $|0101\rangle$, the adjacent pairs are $|01\rangle, |10\rangle, |01\rangle$, whose Bloch vectors are antiparallel ($\mathbf{u}\cdot\mathbf{v} = -1$) on all three bonds, attaining $E(|0101\rangle) = -\frac{3}{4}$.

(b) Because $|s\rangle = \frac{1}{\sqrt{2}}(|01\rangle - |10\rangle)$ has Schmidt rank $2$ across $(1)|(2)$ (and $(3)|(4)$) while $|\psi_{\mathrm{dimer}}\rangle = |s\rangle_{12} \otimes |s\rangle_{34}$ is unentangled across $(12)|(34)$, the exact canonical MPS construction from L66 produces bond dimensions $(\chi_0, \chi_1, \chi_2, \chi_3, \chi_4) = (1, 2, 1, 2, 1) \le 2$, so $|\psi_{\mathrm{dimer}}\rangle \in \mathcal{M}_2$.

From Exercise 1(a), $h_{12}|\psi_{\mathrm{dimer}}\rangle = -\frac{3}{4}|\psi_{\mathrm{dimer}}\rangle$ and $h_{34}|\psi_{\mathrm{dimer}}\rangle = -\frac{3}{4}|\psi_{\mathrm{dimer}}\rangle$. For bond $(2, 3)$, the reduced density matrices of $|s\rangle$ on qubit $2$ (of pair $12$) and qubit $3$ (of pair $34$) are both $\frac{1}{2}I_2$, so $\langle s|_{12} \sigma_2^\alpha |s\rangle_{12} = \operatorname{Tr}(\sigma^\alpha \frac{1}{2}I_2) = 0$ and $\langle s|_{34} \sigma_3^\alpha |s\rangle_{34} = 0$ for each $\alpha \in \{1, 2, 3\}$. Consequently,

$$
\langle\psi_{\mathrm{dimer}}|h_{23}|\psi_{\mathrm{dimer}}\rangle = \frac{1}{4}\sum_{\alpha=1}^3 \langle s|_{12}\sigma_2^\alpha|s\rangle_{12} \langle s|_{34}\sigma_3^\alpha|s\rangle_{34} = 0,
$$

yielding $\bar{E} = E(|\psi_{\mathrm{dimer}}\rangle) = -\frac{3}{4} + 0 - \frac{3}{4} = -\frac{3}{2}$. Moreover, $(H - \bar{E}I)|\psi_{\mathrm{dimer}}\rangle = (h_{12} + h_{23} + h_{34} + \frac{3}{2}I)|\psi_{\mathrm{dimer}}\rangle = h_{23}|\psi_{\mathrm{dimer}}\rangle$. Using $\operatorname{Tr}(\sigma_\alpha \sigma_\beta) = 2\delta_{\alpha\beta}$, we compute the variance:

$$
\operatorname{Var}_H(|\psi_{\mathrm{dimer}}\rangle) = \|h_{23}|\psi_{\mathrm{dimer}}\rangle\|^2 = \frac{1}{16}\sum_{\alpha,\beta=1}^3 \langle s|_{12}\sigma_2^\alpha\sigma_2^\beta|s\rangle_{12}\langle s|_{34}\sigma_3^\alpha\sigma_3^\beta|s\rangle_{34} = \frac{1}{16}\sum_{\alpha,\beta=1}^3 \left(\frac{1}{2}\operatorname{Tr}(\sigma_\alpha\sigma_\beta)\right)^2 = \frac{1}{16}\sum_{\alpha=1}^3 1 = \frac{3}{16} > 0.
$$

By the Rayleigh–Ritz and variance criteria, $E_0 \le \bar{E} = -3/2$, and equality $E_0 = \bar{E}$ would force $H|\psi_{\mathrm{dimer}}\rangle = E_0|\psi_{\mathrm{dimer}}\rangle$ and hence $\operatorname{Var}_H(|\psi_{\mathrm{dimer}}\rangle) = 0$, contradicting $\operatorname{Var}_H(|\psi_{\mathrm{dimer}}\rangle) = 3/16 > 0$. Therefore $E_0 < -3/2$. $\square$
:::

3. Suppose an MPS at active site $k$ is not in mixed-canonical form, so the single-site embedding $V_k: \mathbb{C}^m \to (\mathbb{C}^d)^{\otimes N}$ ($m = \chi_{k-1} d \chi_k$) is injective (full column rank) with $N_k = V_k^\dagger V_k \neq I_m$.
(a) Prove that $N_k$ is Hermitian and strictly positive definite ($N_k \succ 0$), and that minimizing the Rayleigh quotient $E(V_k a)$ over $a \in \mathbb{C}^m \setminus \{0\}$ reduces to solving the generalized eigenvalue problem $H_{\mathrm{eff}}^{(k)} a = E N_k a$, where $H_{\mathrm{eff}}^{(k)} = V_k^\dagger H V_k$.
(b) Setting $b = N_k^{1/2} a$, prove that this problem is equivalent to the standard Hermitian eigenvalue problem $\tilde{H}_{\mathrm{eff}}^{(k)} b = E b$ with $\tilde{H}_{\mathrm{eff}}^{(k)} = N_k^{-1/2} H_{\mathrm{eff}}^{(k)} N_k^{-1/2}$, and prove that its minimum eigenvalue equals $\min_{a \neq 0} E(V_k a)$.

:::hint
Check $a^\dagger N_k a = \|V_k a\|^2 > 0$ for $a \neq 0$, express $E(V_k a)$ in terms of $b = N_k^{1/2}a$ using $(N_k^{1/2})^\dagger = N_k^{1/2}$, and apply the Rayleigh–Ritz theorem to the Hermitian matrix $\tilde{H}_{\mathrm{eff}}^{(k)}$.
:::

:::solution
**Formal Proof.**
(a) Taking the adjoint gives $N_k^\dagger = (V_k^\dagger V_k)^\dagger = V_k^\dagger V_k = N_k$, so $N_k$ is Hermitian. For every $a \in \mathbb{C}^m \setminus \{0\}$, injectivity of $V_k$ guarantees $V_k a \neq 0$, so $a^\dagger N_k a = (V_k a)^\dagger (V_k a) = \|V_k a\|^2 > 0$. Thus $N_k \succ 0$, so all eigenvalues of $N_k$ are strictly positive and its unique positive definite square root $N_k^{1/2}$ and inverse $N_k^{-1/2}$ are Hermitian and positive definite. Substituting $|\psi(a)\rangle = V_k a$ into the Rayleigh quotient yields

$$
E(V_k a) = \frac{\langle V_k a | H | V_k a \rangle}{\langle V_k a | V_k a \rangle} = \frac{a^\dagger (V_k^\dagger H V_k) a}{a^\dagger (V_k^\dagger V_k) a} = \frac{a^\dagger H_{\mathrm{eff}}^{(k)} a}{a^\dagger N_k a}.
$$

(b) Because $N_k^{1/2}$ is invertible and Hermitian, the map $a \mapsto b = N_k^{1/2} a$ is a bijection on $\mathbb{C}^m \setminus \{0\}$ with $a = N_k^{-1/2} b$. Substituting into the quotient gives

$$
E(V_k a) = \frac{(N_k^{-1/2} b)^\dagger H_{\mathrm{eff}}^{(k)} (N_k^{-1/2} b)}{(N_k^{-1/2} b)^\dagger N_k (N_k^{-1/2} b)} = \frac{b^\dagger \bigl(N_k^{-1/2} H_{\mathrm{eff}}^{(k)} N_k^{-1/2}\bigr) b}{b^\dagger b} = \frac{b^\dagger \tilde{H}_{\mathrm{eff}}^{(k)} b}{b^\dagger b}.
$$

Since $(H_{\mathrm{eff}}^{(k)})^\dagger = H_{\mathrm{eff}}^{(k)}$ and $(N_k^{-1/2})^\dagger = N_k^{-1/2}$, $\tilde{H}_{\mathrm{eff}}^{(k)}$ is Hermitian. By the Rayleigh–Ritz theorem on $\mathbb{C}^m$, the minimum of $b^\dagger \tilde{H}_{\mathrm{eff}}^{(k)} b / (b^\dagger b)$ over $b \neq 0$ equals the smallest eigenvalue $\lambda_{\min}(\tilde{H}_{\mathrm{eff}}^{(k)})$ and is attained iff $\tilde{H}_{\mathrm{eff}}^{(k)} b = E b$ with $E = \lambda_{\min}(\tilde{H}_{\mathrm{eff}}^{(k)})$. Multiplying $\tilde{H}_{\mathrm{eff}}^{(k)} N_k^{1/2} a = E N_k^{1/2} a$ on the left by $N_k^{1/2}$ yields the equivalent generalized eigenvalue equation $H_{\mathrm{eff}}^{(k)} a = E N_k a$. $\square$
:::`
  },
  'L69-quantifiers-counterexamples': {
    lemmaSection: String.raw`### Supporting Lemma: Restricted Quantifiers and Vacuous Truth

Mathematical statements routinely restrict a quantifier to a subset defined by a side condition, such as all even integers or all indices below a bound. Expressing those restricted quantifiers over the ambient domain clarifies why universal restrictions use implication while existential restrictions use conjunction, and explains why universal claims over an empty domain hold vacuously.

:::lemma Restricted Quantifier Equivalences and Empty-Domain Behavior

Let $D$ be a set, let $A(x)$ and $B(x)$ be predicates on $D$, and define the restricted domain $S = \{x \in D : A(x)\}$. Then:

1. $\bigl(\forall x \in S,\; B(x)\bigr) \iff \bigl(\forall x \in D,\; (A(x) \Rightarrow B(x))\bigr)$, and whenever $S = \varnothing$, $\forall x \in S,\; B(x)$ is true regardless of $B(x)$ (**vacuous truth**).
2. $\bigl(\exists x \in S,\; B(x)\bigr) \iff \bigl(\exists x \in D,\; (A(x) \land B(x))\bigr)$, and whenever $S = \varnothing$, $\exists x \in S,\; B(x)$ is false regardless of $B(x)$.
3. Replacing $\Rightarrow$ by $\land$ in part 1, or replacing $\land$ by $\Rightarrow$ in part 2, does not preserve truth value in general.

:::proof

1. By definition of universal quantification, $\forall x \in S,\; B(x)$ is true if and only if its failure set $\{x \in S : \neg B(x)\}$ is empty. Since $x \in S \iff (x \in D \land A(x))$, this failure set equals $\{x \in D : A(x) \land \neg B(x)\}$. By definition of implication, $\neg(A(x) \Rightarrow B(x)) \iff (A(x) \land \neg B(x))$, so

$$
\{x \in S : \neg B(x)\} = \varnothing \iff \{x \in D : \neg(A(x) \Rightarrow B(x))\} = \varnothing \iff \bigl(\forall x \in D,\; (A(x) \Rightarrow B(x))\bigr).
$$

If $S = \varnothing$, then $\{x \in S : \neg B(x)\} \subseteq S = \varnothing$ forces the failure set to be empty, so $\forall x \in S,\; B(x)$ is true for every predicate $B(x)$.

2. By definition of existential quantification, $\exists x \in S,\; B(x)$ is true if and only if $\{x \in S : B(x)\} \neq \varnothing$. Rewriting $x \in S$ via $A(x)$ gives $\{x \in S : B(x)\} = \{x \in D : A(x) \land B(x)\}$, which is nonempty if and only if $\exists x \in D,\; (A(x) \land B(x))$ holds. If $S = \varnothing$, then $\{x \in S : B(x)\} \subseteq S = \varnothing$ is empty, so $\exists x \in S,\; B(x)$ is false.

3. We exhibit two counterexamples on $D = \mathbb{Z}$:

- Take $A(x) := (\exists k \in \mathbb{Z},\; x = 2k)$ and $B(x) := (\exists m \in \mathbb{Z},\; x^2 = 2m)$. For every $x \in \mathbb{Z}$, if $x = 2k$ then $x^2 = 2(2k^2)$, so $\forall x \in \mathbb{Z},\; (A(x) \Rightarrow B(x))$ is true. Yet $\forall x \in \mathbb{Z},\; (A(x) \land B(x))$ is false at the counterexample $x = 1$, because $A(1)$ is false ($1 = 2k$ has no solution $k \in \mathbb{Z}$).
- Take $A(x) := (x^2 = -1)$ and $B(x) := (x = 0)$. Because $x^2 \ge 0 > -1$ for every $x \in \mathbb{Z}$, $S = \varnothing$, so $\exists x \in \mathbb{Z},\; (A(x) \land B(x))$ is false. However, at the witness $x = 0$, $A(0)$ is false ($0 \neq -1$), so $A(0) \Rightarrow B(0)$ is true and hence $\exists x \in \mathbb{Z},\; (A(x) \Rightarrow B(x))$ is true. $\square$

:::

:::`,
    exercise: String.raw`1. (a) Formulate the formal logical negation of the statement $\forall x \in \mathbb{R}\,\exists y \in \mathbb{R}:\; y^2 = x$, and prove that the original statement is false by exhibiting a witness $x_0 \in \mathbb{R}$ and proving $\forall y \in \mathbb{R},\; y^2 \neq x_0$.
(b) Formulate the formal logical negation of $\forall n \in \mathbb{Z}\,\exists m \in \mathbb{Z}:\; n = 2m$, prove that this statement is false by exhibiting a witness $n_0 \in \mathbb{Z}$ and proving that no $m \in \mathbb{Z}$ satisfies $n_0 = 2m$, and prove why checking $2 \neq 2m$ at $m = 0$ is insufficient to refute the universal-existential claim.

:::hint
Use the negation rule $\neg(\forall u \in D_1\,\exists v \in D_2:\; R(u,v)) \iff \exists u \in D_1\,\forall v \in D_2:\; \neg R(u,v)$. For $n_0 = 1$, partition $\mathbb{Z}$ into $m \le 0$ and $m \ge 1$.
:::

:::solution
**Formal Proof.**
(a) Applying the quantifier negation laws to $\forall x \in \mathbb{R}\,\exists y \in \mathbb{R}:\; y^2 = x$ gives the equivalent negation

$$
\neg\bigl(\forall x \in \mathbb{R}\,\exists y \in \mathbb{R}:\; y^2 = x\bigr) \iff \exists x \in \mathbb{R}\,\forall y \in \mathbb{R}:\; y^2 \neq x.
$$

To prove this negation, choose the witness $x_0 = -1 \in \mathbb{R}$. For every real number $y \in \mathbb{R}$, we have $y^2 \ge 0 > -1$, so $y^2 \neq -1$. Since $\forall y \in \mathbb{R},\; y^2 \neq x_0$ holds at $x_0 = -1$, the original statement is false.

(b) Applying the same negation law on $\mathbb{Z}$ gives

$$
\neg\bigl(\forall n \in \mathbb{Z}\,\exists m \in \mathbb{Z}:\; n = 2m\bigr) \iff \exists n \in \mathbb{Z}\,\forall m \in \mathbb{Z}:\; n \neq 2m.
$$

Choose the witness $n_0 = 1 \in \mathbb{Z}$. Let $m \in \mathbb{Z}$ be arbitrary: if $m \le 0$, then $2m \le 0 < 1$; if $m \ge 1$, then $2m \ge 2 > 1$. Since every integer $m$ satisfies either $m \le 0$ or $m \ge 1$, $1 \neq 2m$ for all $m \in \mathbb{Z}$, proving that the original statement is false.

Testing only $n = 2, m = 0$ checks merely $\neg(2 = 2\cdot 0)$, which shows that $m = 0$ fails for $n = 2$. Because $\exists m \in \mathbb{Z}:\; 2 = 2m$ requires only one witness (namely $m = 1$, giving $2 = 2 \cdot 1$), a single failed value of $m$ does not prove $\forall m \in \mathbb{Z},\; 2 \neq 2m$, and therefore fails to establish the existential negation $\exists n \in \mathbb{Z}\,\forall m \in \mathbb{Z}:\; n \neq 2m$. $\square$
:::

2. Let $A, B, C$ be sets. Prove by element-wise logical equivalence that

$$
A \setminus (B \cap C) = (A \setminus B) \cup (A \setminus C),
$$

explicitly citing the definitions of set difference, intersection, union, De Morgan's law for negation of conjunction, and distributivity of conjunction over disjunction.

:::hint
Start with an arbitrary element $x$ and build a chain of $\iff$ equivalences connecting $x \in A \setminus (B \cap C)$ to $x \in (A \setminus B) \cup (A \setminus C)$.
:::

:::solution
**Formal Proof.**
Recall that two sets are equal if and only if they contain the exact same elements: $\forall x,\; \bigl(x \in A \setminus (B \cap C) \iff x \in (A \setminus B) \cup (A \setminus C)\bigr)$. Fix an arbitrary element $x$. Expanding the definitions of set difference and intersection gives

$$
x \in A \setminus (B \cap C) \iff \bigl(x \in A \land x \notin (B \cap C)\bigr) \iff \bigl(x \in A \land \neg(x \in B \land x \in C)\bigr).
$$

Applying De Morgan's law $\neg(P \land Q) \iff (\neg P \lor \neg Q)$ to $P := (x \in B)$ and $Q := (x \in C)$ yields

$$
x \in A \setminus (B \cap C) \iff \bigl(x \in A \land (x \notin B \lor x \notin C)\bigr).
$$

Distributing $\land$ over $\lor$ via $R \land (S \lor T) \iff (R \land S) \lor (R \land T)$ and then reapplying the definitions of set difference and union gives

$$
\bigl(x \in A \land (x \notin B \lor x \notin C)\bigr) \iff \bigl((x \in A \land x \notin B) \lor (x \in A \land x \notin C)\bigr) \iff \bigl(x \in (A \setminus B) \lor x \in (A \setminus C)\bigr) \iff x \in (A \setminus B) \cup (A \setminus C).
$$

Because $x$ was arbitrary, $A \setminus (B \cap C) = (A \setminus B) \cup (A \setminus C)$. $\square$
:::

3. Let $D$ be a nonempty set and let $P(x), Q(x)$ be predicates on $D$.
(a) Prove that $\bigl(\forall x \in D,\; P(x)\bigr) \lor \bigl(\forall x \in D,\; Q(x)\bigr) \Longrightarrow \forall x \in D,\; \bigl(P(x) \lor Q(x)\bigr)$, and refute the converse implication by an explicit counterexample on $D = \mathbb{Z}$.
(b) Prove that $\bigl(\exists x \in D,\; (P(x) \land Q(x))\bigr) \Longrightarrow \bigl(\exists x \in D,\; P(x)\bigr) \land \bigl(\exists x \in D,\; Q(x)\bigr)$, and refute the converse implication by an explicit counterexample on $D = \mathbb{Z}$.

:::hint
In part (a), split on which outer disjunct holds, and for the counterexample use parity ($x$ is even or $x$ is odd). In part (b), reuse a witness $x_0$ for both conjuncts, and for the counterexample choose predicates satisfied by positive and negative integers separately.
:::

:::solution
**Formal Proof.**
(a) Assume $\bigl(\forall x \in D,\; P(x)\bigr) \lor \bigl(\forall x \in D,\; Q(x)\bigr)$. We proceed by cases:
- If $\forall x \in D,\; P(x)$ holds, then for any arbitrary $x \in D$, $P(x)$ is true, so $P(x) \lor Q(x)$ is true.
- If $\forall x \in D,\; Q(x)$ holds, then for any arbitrary $x \in D$, $Q(x)$ is true, so $P(x) \lor Q(x)$ is true.
In both cases, $\forall x \in D,\; (P(x) \lor Q(x))$ holds.

To refute the converse, take $D = \mathbb{Z}$, $P(x) := (\exists k \in \mathbb{Z},\; x = 2k)$ ($x$ is even), and $Q(x) := (\exists k \in \mathbb{Z},\; x = 2k + 1)$ ($x$ is odd). Every integer is either even or odd, so $\forall x \in \mathbb{Z},\; (P(x) \lor Q(x))$ is true. Yet $\forall x \in \mathbb{Z},\; P(x)$ is false at $x = 1$ and $\forall x \in \mathbb{Z},\; Q(x)$ is false at $x = 0$, so their disjunction is false.

(b) Assume $\exists x \in D,\; (P(x) \land Q(x))$. Fix a witness $x_0 \in D$ such that $P(x_0) \land Q(x_0)$ holds. Then $P(x_0)$ is true, so $x_0$ witnesses $\exists x \in D,\; P(x)$; simultaneously $Q(x_0)$ is true, so $x_0$ witnesses $\exists x \in D,\; Q(x)$. Hence both conjuncts hold.

To refute the converse, take $D = \mathbb{Z}$, $P(x) := (x > 0)$, and $Q(x) := (x < 0)$. Then $x = 1$ witnesses $\exists x \in \mathbb{Z},\; P(x)$ and $x = -1$ witnesses $\exists x \in \mathbb{Z},\; Q(x)$, making $\bigl(\exists x \in \mathbb{Z},\; P(x)\bigr) \land \bigl(\exists x \in \mathbb{Z},\; Q(x)\bigr)$ true. However, for every $x \in \mathbb{Z}$, if $x > 0$ then $x < 0$ is false, so $P(x) \land Q(x)$ is false for all $x \in \mathbb{Z}$, making $\exists x \in \mathbb{Z},\; (P(x) \land Q(x))$ false. $\square$
:::`
  },
  'L70-direct-contrapositive-contradiction': {
    lemmaSection: String.raw`### Supporting Lemma: Linear Combinations of Divisors and Adjacent Coprimality

Unpacking the definition of divisibility reduces compound divisibility assertions to integer witnesses, while contraposition and contradiction establish what cannot divide a sum or two consecutive integers. The following lemma illustrates all three proof strategies on the basic arithmetic of divisors.

:::lemma Divisibility of Linear Combinations and Coprimality of Consecutive Integers

For any integers $d, a, b, x, y, n \in \mathbb{Z}$:

1. **(Direct proof)** If $d \mid a$ and $d \mid b$, then $d \mid (x a + y b)$.
2. **(Contraposition)** If $d \mid a$ and $d \nmid (a + b)$, then $d \nmid b$.
3. **(Contradiction)** If $d > 1$, then $d$ cannot divide both $n$ and $n + 1$; consequently, $\gcd(n, n + 1) = 1$ for every $n \in \mathbb{Z}$.

:::proof

1. Assume $d \mid a$ and $d \mid b$. By definition of divisibility, there exist integer witnesses $k, \ell \in \mathbb{Z}$ such that $a = d k$ and $b = d \ell$. Substituting into $x a + y b$ gives

$$
x a + y b = x(d k) + y(d \ell) = d(x k + y \ell).
$$

Since $x, y, k, \ell \in \mathbb{Z}$, the integer $m = x k + y \ell \in \mathbb{Z}$ witnesses $d \mid (x a + y b)$.

2. Fix $d \mid a$. To prove $d \nmid (a + b) \Longrightarrow d \nmid b$, we prove the contrapositive: assume $d \mid b$. Because $d \mid a$ and $d \mid b$, part 1 with $x = y = 1$ yields $d \mid (a + b)$, which is $\neg\bigl(d \nmid (a + b)\bigr)$. By contraposition (L69), $d \nmid (a + b)$ implies $d \nmid b$.

3. Suppose for contradiction that there exist integers $n \in \mathbb{Z}$ and $d > 1$ such that $d \mid n$ and $d \mid (n + 1)$. Applying part 1 with $a = n$, $b = n + 1$, $x = -1$, and $y = 1$ yields

$$
d \mid \bigl((-1)n + 1(n + 1)\bigr) = 1.
$$

Thus there exists $m \in \mathbb{Z}$ with $1 = d m$. Since $d > 1 > 0$ and $1 > 0$:
- if $m \le 0$, then $d m \le 0 < 1$, impossible;
- if $m \ge 1$, then since $d \ge 2$ we have $d m \ge d \cdot 1 \ge 2 > 1$, impossible.

Every integer $m \in \mathbb{Z}$ falls into one of these two cases, contradicting $1 = d m$. Therefore no integer $d > 1$ divides both $n$ and $n + 1$, which by definition means $\gcd(n, n + 1) = 1$. $\square$

:::

:::`,
    exercise: String.raw`1. Using the definitions of even and odd integers, prove each statement for arbitrary integers $m, n \in \mathbb{Z}$:
(a) **(Direct proof)** If $m$ and $n$ are both odd, then $m + n$ is even and $m n$ is odd.
(b) **(Exhaustive cases)** $n(n + 1)$ is always even.
(c) **(Contraposition)** If $m^2 + n^2$ is odd, then $m + n$ is odd.

:::hint
In part (a), write $m = 2j + 1$ and $n = 2k + 1$ and factor out $2$. In part (b), split into $n = 2k$ and $n = 2k + 1$. In part (c), prove the contrapositive using the identity $m^2 + n^2 = (m + n)^2 - 2mn$.
:::

:::solution
**Formal Proof.**
(a) Assume $m$ and $n$ are odd, so there exist $j, k \in \mathbb{Z}$ with $m = 2j + 1$ and $n = 2k + 1$. Adding and multiplying directly yields

$$
m + n = (2j + 1) + (2k + 1) = 2(j + k + 1), \qquad m n = (2j + 1)(2k + 1) = 4jk + 2j + 2k + 1 = 2(2jk + j + k) + 1.
$$

Because $j + k + 1 \in \mathbb{Z}$ and $2jk + j + k \in \mathbb{Z}$, $m + n$ is even and $m n$ is odd.

(b) Every integer $n \in \mathbb{Z}$ is either even or odd (division with remainder $2$).
- If $n = 2k$ for some $k \in \mathbb{Z}$, then $n(n + 1) = 2\bigl(k(2k + 1)\bigr)$, which is even since $k(2k + 1) \in \mathbb{Z}$.
- If $n = 2k + 1$ for some $k \in \mathbb{Z}$, then $n + 1 = 2(k + 1)$, so $n(n + 1) = 2\bigl((2k + 1)(k + 1)\bigr)$, which is even since $(2k + 1)(k + 1) \in \mathbb{Z}$.
In both exhaustive cases, $n(n + 1)$ is even.

(c) We prove the contrapositive: if $m + n$ is not odd (hence even), then $m^2 + n^2$ is not odd (hence even). Assume $m + n = 2k$ for some $k \in \mathbb{Z}$. Using the identity $m^2 + n^2 = (m + n)^2 - 2mn$, we obtain

$$
m^2 + n^2 = (2k)^2 - 2mn = 4k^2 - 2mn = 2(2k^2 - mn).
$$

Since $2k^2 - mn \in \mathbb{Z}$, $m^2 + n^2$ is even, and no even integer can be odd (if $2a = 2b + 1$ then $2(a - b) = 1$, impossible since $a - b \le 0$ gives $2(a-b) \le 0$ and $a - b \ge 1$ gives $2(a-b) \ge 2$). By contraposition, if $m^2 + n^2$ is odd then $m + n$ is odd. $\square$
:::

2. Assume division with remainder $3$: every integer $n \in \mathbb{Z}$ can be written as $n = 3q + r$ with $q \in \mathbb{Z}$ and $r \in \{0, 1, 2\}$.
(a) Prove that for every integer $m \in \mathbb{Z}$, $3 \nmid (3m + 1)$ and $3 \nmid (3m + 2)$.
(b) Prove by contraposition that for every integer $n \in \mathbb{Z}$, if $3 \mid n^2$, then $3 \mid n$.

:::hint
In part (a), suppose $3m + r = 3k$ ($r \in \{1, 2\}$) to get $3(k - m) = r$, and compare $3(k - m)$ against $r$ on $k - m \le 0$ versus $k - m \ge 1$. In part (b), check both non-divisible remainders $r = 1$ and $r = 2$ by expanding $(3q + r)^2$.
:::

:::solution
**Formal Proof.**
(a) Let $r \in \{1, 2\}$ and suppose for contradiction that $3 \mid (3m + r)$, so $3m + r = 3k$ for some $k \in \mathbb{Z}$. Rearranging gives $3(k - m) = r$, where $z = k - m \in \mathbb{Z}$. If $z \le 0$, then $3z \le 0 < r$; if $z \ge 1$, then $3z \ge 3 > r$. Since every integer $z$ satisfies $z \le 0$ or $z \ge 1$, $3z = r$ has no integer solution, proving $3 \nmid (3m + 1)$ and $3 \nmid (3m + 2)$.

(b) We prove the contrapositive: if $3 \nmid n$, then $3 \nmid n^2$. Write $n = 3q + r$ with $q \in \mathbb{Z}$ and $r \in \{0, 1, 2\}$. Since $3 \nmid n$, the case $r = 0$ ($n = 3q$) is excluded, leaving two exhaustive cases:
- **Case $r = 1$:** $n = 3q + 1$, so $n^2 = (3q + 1)^2 = 9q^2 + 6q + 1 = 3(3q^2 + 2q) + 1$. Since $m = 3q^2 + 2q \in \mathbb{Z}$, part (a) proves $3 \nmid n^2$.
- **Case $r = 2$:** $n = 3q + 2$, so $n^2 = (3q + 2)^2 = 9q^2 + 12q + 4 = 3(3q^2 + 4q + 1) + 1$. Since $m = 3q^2 + 4q + 1 \in \mathbb{Z}$, part (a) again proves $3 \nmid n^2$.

In every case where $3 \nmid n$, we obtain $3 \nmid n^2$. By contraposition, $3 \mid n^2$ implies $3 \mid n$. $\square$
:::

3. (a) Using Exercise 2, prove by contradiction that $\sqrt{3}$ is irrational (there do not exist $p, q \in \mathbb{Z}$ with $q \neq 0$ and $(p/q)^2 = 3$).
(b) Taking as established that $\sqrt{2}$ is irrational, prove by contradiction that $\sqrt{2} + \sqrt{3}$ is also irrational.

:::hint
For part (a), reduce $p/q$ by $\gcd(|p|, |q|)$ to coprime positive integers $a, b$ satisfying $a^2 = 3b^2$. For part (b), assume $\sqrt{2} + \sqrt{3} = p/q$ with $p, q \in \mathbb{Z}_{>0}$, isolate $\sqrt{3} = p/q - \sqrt{2}$, square both sides, and solve for $\sqrt{2}$.
:::

:::solution
**Formal Proof.**
(a) Suppose for contradiction that $(p/q)^2 = 3$ for some $p, q \in \mathbb{Z}$ with $q \neq 0$. Note $p \neq 0$ because $0 \neq 3$. Let $d = \gcd(|p|, |q|) \ge 1$ and set $a = |p|/d \in \mathbb{Z}_{>0}$, $b = |q|/d \in \mathbb{Z}_{>0}$. Then $(a/b)^2 = (p/q)^2 = 3$ and $\gcd(a, b) = 1$ (if $c > 1$ divided both $a$ and $b$, then $cd > d$ would divide both $|p|$ and $|q|$). Multiplying by $b^2$ gives $a^2 = 3b^2$. Since $b^2 \in \mathbb{Z}$, $3 \mid a^2$. By Exercise 2(b), $3 \mid a$, so $a = 3k$ for some $k \in \mathbb{Z}$. Substituting gives

$$
9k^2 = 3b^2 \implies b^2 = 3k^2,
$$

so $3 \mid b^2$. Applying Exercise 2(b) again yields $3 \mid b$. Thus $3 \mid a$ and $3 \mid b$, contradicting $\gcd(a, b) = 1$. Hence $\sqrt{3}$ is irrational.

(b) Suppose for contradiction that $\sqrt{2} + \sqrt{3} = p/q$ for some $p, q \in \mathbb{Z}$ with $q \neq 0$. Since $\sqrt{2} + \sqrt{3} > 0$, replacing $(p, q)$ by $(-p, -q)$ if necessary yields $p, q \in \mathbb{Z}_{>0}$ and $r := p/q > 0$. Rearranging $\sqrt{3} = r - \sqrt{2}$ and squaring both sides gives

$$
3 = r^2 - 2r\sqrt{2} + 2 \implies 2r\sqrt{2} = r^2 - 1.
$$

Because $r = p/q > 0$, we have $2pq \neq 0$ and

$$
\sqrt{2} = \frac{r^2 - 1}{2r} = \frac{(p/q)^2 - 1}{2(p/q)} = \frac{p^2 - q^2}{2pq}.
$$

Since $p^2 - q^2 \in \mathbb{Z}$ and $2pq \in \mathbb{Z} \setminus \{0\}$, this exhibits $\sqrt{2}$ as a ratio of integers with nonzero denominator, contradicting the irrationality of $\sqrt{2}$. Therefore $\sqrt{2} + \sqrt{3}$ is irrational. $\square$
:::`
  },
  'L71-induction-recursive-arguments': {
    lemmaSection: String.raw`### Supporting Lemma: Two-Base Induction and Inductive-Step Gaps

Two-term recurrences compute each value from two predecessors, requiring two base cases before the general step takes effect. Deriving a two-base induction principle directly from strong induction proves why checking both initial indices succeeds, while an explicit counterexample demonstrates why omitting the second base case breaks the entire chain.

:::lemma Two-Base Induction Principle and Necessity of Both Base Cases

Let $n_0 \in \mathbb{Z}$ and let $P(n)$ be a predicate on $\{n \in \mathbb{Z} : n \ge n_0\}$.

1. **(Two-base induction)** If $P(n_0)$ and $P(n_0 + 1)$ both hold, and for every integer $k \ge n_0 + 1$ the implication $\bigl(P(k - 1) \land P(k)\bigr) \Rightarrow P(k + 1)$ holds, then $P(n)$ holds for all integers $n \ge n_0$.
2. **(First-step gap)** If $P(n_0)$ holds and $\bigl(P(k - 1) \land P(k)\bigr) \Rightarrow P(k + 1)$ holds for all $k \ge n_0 + 1$, without verifying $P(n_0 + 1)$, the conclusion $\forall n \ge n_0,\; P(n)$ does not follow in general: there exists a predicate $P$ satisfying both hypotheses for which $P(n)$ fails for every $n \ge n_0 + 1$.

:::proof

1. We verify the hypothesis of Strong Induction starting at $n_0$. Let $k \ge n_0$ be arbitrary and assume $P(j)$ holds for every integer $j$ satisfying $n_0 \le j < k$. Split into three exhaustive cases on $k$:
- **Case $k = n_0$:** $P(n_0)$ holds directly by the first base-case hypothesis.
- **Case $k = n_0 + 1$:** $P(n_0 + 1)$ holds directly by the second base-case hypothesis.
- **Case $k \ge n_0 + 2$:** Set $m = k - 1 \ge n_0 + 1$. Since $n_0 \le m - 1 < k$ and $n_0 \le m < k$, the strong-induction assumption gives both $P(m - 1)$ and $P(m)$. Applying the two-step hypothesis at index $m \ge n_0 + 1$ yields $P(m + 1) = P(k)$.

In every case $P(k)$ holds, so by the Principle of Strong Induction, $P(n)$ holds for all integers $n \ge n_0$.

2. Define the predicate $P(n) := (n = n_0)$ on $\{n \in \mathbb{Z} : n \ge n_0\}$. First, $P(n_0)$ is true because $n_0 = n_0$. Second, fix any integer $k \ge n_0 + 1$. Since $k > n_0$, $P(k)$ is false, so the conjunction $P(k - 1) \land P(k)$ is false. By the definition of logical implication (L69), a false antecedent makes $\bigl(P(k - 1) \land P(k)\bigr) \Rightarrow P(k + 1)$ true for every $k \ge n_0 + 1$ (and similarly $P(k) \Rightarrow P(k + 1)$ is true for every $k \ge n_0 + 1$). Nevertheless, $P(n)$ is false for every integer $n \ge n_0 + 1$. $\square$

:::

:::`,
    exercise: String.raw`1. Prove by ordinary mathematical induction on $n \ge 0$ (with empty sums at $n = 0$ defined to equal $0$) that for every integer $n \ge 0$:
(a) $\sum_{j=1}^n j = \frac{n(n+1)}{2}$;
(b) $\sum_{j=1}^n j^2 = \frac{n(n+1)(2n+1)}{6}$.

:::hint
State the predicate $P(n)$ and base index $n_0 = 0$ explicitly, verify $n = 0$, and split $\sum_{j=1}^{k+1}$ into $\sum_{j=1}^k$ plus the $(k+1)$-st term before factoring $(k+1)$.
:::

:::solution
**Formal Proof.**
(a) Apply ordinary induction from $n_0 = 0$ to $P(n) := \left(\sum_{j=1}^n j = \frac{n(n+1)}{2}\right)$.
- **Base case ($n = 0$):** The empty sum gives $0 = \frac{0(0+1)}{2}$, so $P(0)$ holds.
- **Inductive step:** Fix $k \ge 0$ and assume $P(k)$, i.e., $\sum_{j=1}^k j = \frac{k(k+1)}{2}$. Splitting off the $(k+1)$-st term yields

$$
\sum_{j=1}^{k+1} j = \left(\sum_{j=1}^k j\right) + (k + 1) = \frac{k(k+1)}{2} + (k + 1) = (k + 1)\left(\frac{k}{2} + 1\right) = \frac{(k + 1)(k + 2)}{2},
$$

which is $P(k + 1)$. By ordinary induction, $P(n)$ holds for all $n \ge 0$.

(b) Apply ordinary induction from $n_0 = 0$ to $Q(n) := \left(\sum_{j=1}^n j^2 = \frac{n(n+1)(2n+1)}{6}\right)$.
- **Base case ($n = 0$):** The empty sum gives $0 = \frac{0(1)(1)}{6}$, so $Q(0)$ holds.
- **Inductive step:** Fix $k \ge 0$ and assume $Q(k)$, i.e., $\sum_{j=1}^k j^2 = \frac{k(k+1)(2k+1)}{6}$. Adding $(k+1)^2$ gives

$$
\sum_{j=1}^{k+1} j^2 = \frac{k(k+1)(2k+1)}{6} + (k+1)^2 = \frac{k+1}{6}\Bigl(k(2k+1) + 6(k+1)\Bigr) = \frac{k+1}{6}\bigl(2k^2 + 7k + 6\bigr).
$$

Factoring $2k^2 + 7k + 6 = (k + 2)(2k + 3) = \bigl((k + 1) + 1\bigr)\bigl(2(k + 1) + 1\bigr)$ yields

$$
\sum_{j=1}^{k+1} j^2 = \frac{(k+1)(k+2)(2k+3)}{6},
$$

which is $Q(k + 1)$. By ordinary induction, $Q(n)$ holds for all $n \ge 0$. $\square$
:::

2. Let $\{a_n\}_{n \ge 0}$ be defined by $a_0 = 1$, $a_1 = 2$, and $a_{n+2} = a_{n+1} + a_n$ for all $n \ge 0$.
(a) Prove by two-base (or strong) induction that $a_n \le 2^n$ for every integer $n \ge 0$, and in fact $a_n < 2^n$ for all $n \ge 2$.
(b) A student attempts to prove $P(n) := (b_n \le 2^n)$ for a recurrence $b_{n+2} = b_{n+1} + b_n$ with $b_0 = 1$ by checking $P(0)$ and proving $\bigl(P(k - 1) \land P(k)\bigr) \Rightarrow P(k + 1)$ for all $k \ge 1$. Identify the exact missing case, and verify using the sequence $b_0 = 1$, $b_1 = 3$, $b_{n+2} = b_{n+1} + b_n$ that $P(0)$ holds and the inductive implication holds for every $k \ge 1$ while $P(1)$ fails.

:::hint
In part (a), verify $n = 0$ and $n = 1$ directly, then compute $a_{k+1} = a_k + a_{k-1} \le 2^k + 2^{k-1} = \frac{3}{4}\cdot 2^{k+1} < 2^{k+1}$ for $k \ge 1$. In part (b), identify $P(1)$ as unverified and explain why $b_0 \le 2^0$ does not constrain $b_1$.
:::

:::solution
**Formal Proof.**
(a) Let $P(n) := (a_n \le 2^n)$ for $n \ge 0$.
- **Base cases:** At $n = 0$, $a_0 = 1 \le 2^0 = 1$; at $n = 1$, $a_1 = 2 \le 2^1 = 2$. Thus both $P(0)$ and $P(1)$ hold.
- **Inductive step:** Let $k \ge 1$ and assume $P(k - 1)$ and $P(k)$, i.e., $a_{k-1} \le 2^{k-1}$ and $a_k \le 2^k$. Using the recurrence $a_{k+1} = a_k + a_{k-1}$ (valid since $k - 1 \ge 0$), we compute

$$
a_{k+1} = a_k + a_{k-1} \le 2^k + 2^{k-1} = 2^{k-1}(2 + 1) = 3 \cdot 2^{k-1} < 4 \cdot 2^{k-1} = 2^{k+1}.
$$

Hence $a_{k+1} < 2^{k+1}$ (and in particular $P(k + 1)$ holds) for every $k \ge 1$. By two-base induction, $a_n \le 2^n$ for all $n \ge 0$, and since every $n \ge 2$ writes as $k + 1$ with $k \ge 1$, $a_n < 2^n$ for all $n \ge 2$.

(b) The missing case is the second base case $P(1)$: when $k = 1$, the inductive step assumes both $P(0)$ and $P(1)$ to prove $P(2)$, so $P(1)$ is never proved. Take $b_0 = 1$, $b_1 = 3$, and $b_{n+2} = b_{n+1} + b_n$ for $n \ge 0$. Then $P(0)$ holds ($b_0 = 1 \le 2^0$). For every $k \ge 1$, if $P(k - 1) \land P(k)$ holds (meaning $b_{k-1} \le 2^{k-1}$ and $b_k \le 2^k$), the same algebra $b_{k+1} = b_k + b_{k-1} \le 2^k + 2^{k-1} < 2^{k+1}$ proves $P(k + 1)$ (and at $k = 1, 2$ the antecedent is false anyway because $P(1)$ is false). Yet $b_1 = 3 > 2^1 = 2$, so $P(1)$ fails. $\square$
:::

3. An integer $p \ge 2$ is **prime** if its only positive divisors are $1$ and $p$; an integer $n \ge 2$ that is not prime is **composite**, meaning there exist integers $a, b$ with $2 \le a, b < n$ and $n = a b$. Prove by strong induction from $n_0 = 2$ that every integer $n \ge 2$ can be written as a finite product of one or more primes ($n = p_1 p_2 \cdots p_m$ with $m \ge 1$ and each $p_i$ prime).

:::hint
Verify $n = 2$ directly (a product of $m = 1$ prime). In the strong-induction step for $k \ge 3$, split into cases according to whether $k$ is prime or composite ($k = a b$ with $2 \le a, b < k$).
:::

:::solution
**Formal Proof.**
Let $P(n)$ be the predicate "$n$ is a finite product of one or more primes" for $n \ge 2$. We apply Strong Induction starting at $n_0 = 2$: fix an integer $k \ge 2$ and assume $P(j)$ holds for every integer $j$ satisfying $2 \le j < k$. Split into two exhaustive cases:
- **Case 1 ($k$ is prime, which includes $k = 2$):** Taking $m = 1$ and $p_1 = k$ expresses $k = p_1$ as a product of one prime, so $P(k)$ holds.
- **Case 2 ($k$ is composite):** By definition of composite, there exist integers $a, b$ satisfying $2 \le a < k$ and $2 \le b < k$ such that $k = a b$. Because both $a$ and $b$ lie in the range $2 \le j < k$, the strong-induction hypothesis applies to both $a$ and $b$, yielding prime factorizations

$$
a = p_1 p_2 \cdots p_r \quad (r \ge 1), \qquad b = q_1 q_2 \cdots q_s \quad (s \ge 1),
$$

where every $p_i$ and $q_\ell$ is prime. Multiplying gives

$$
k = a b = p_1 \cdots p_r q_1 \cdots q_s,
$$

which is a finite product of $r + s \ge 2$ primes, establishing $P(k)$.

In every case $P(k)$ holds. By the Principle of Strong Induction, every integer $n \ge 2$ is a finite product of one or more primes. $\square$
:::`
  },
  'L72-invariants-termination': {
    lemmaSection: String.raw`### Supporting Lemma: Why Termination Requires Strictly Decreasing Nonnegative Integers

Loop termination arguments rely on the Well-Ordering Principle for $\mathbb{Z}_{\ge 0}$: any strictly decreasing sequence of nonnegative integers must halt in finitely many steps. Replacing $\mathbb{Z}_{\ge 0}$ with positive real numbers, or allowing non-strict decrease in $\mathbb{Z}_{\ge 0}$, destroys that guarantee even when a valid loop invariant holds on every iteration.

:::lemma Well-Ordering Bounds on Integer Variants and Failure of Relaxed Variants

1. **(Finite bound for strict $\mathbb{Z}_{\ge 0}$ descent)** Let $\{v_t\}_{t=0}^T \subseteq \mathbb{Z}_{\ge 0}$ satisfy $v_{t+1} < v_t$ for all $0 \le t < T$. Then $v_t \le v_0 - t$ for every $0 \le t \le T$, and consequently $T \le v_0$. In particular, no infinite sequence $\{v_t\}_{t=0}^\infty \subseteq \mathbb{Z}_{\ge 0}$ can satisfy $v_{t+1} < v_t$ for all $t \ge 0$.
2. **(Failure of positive real variants)** There exists a deterministic loop $(Q, Q_0, G, \delta)$ with an invariant $I(q)$ and a strictly decreasing function $v: \{q \in Q : I(q)\} \to \mathbb{R}_{>0}$ ($v(\delta(q)) < v(q)$ whenever $I(q) \land G(q)$) that never terminates.
3. **(Failure of non-strict $\mathbb{Z}_{\ge 0}$ variants)** There exists a deterministic loop $(Q, Q_0, G, \delta)$ with an invariant $I(q)$ and a nonincreasing function $v: \{q \in Q : I(q)\} \to \mathbb{Z}_{\ge 0}$ ($v(\delta(q)) \le v(q)$ whenever $I(q) \land G(q)$) that never terminates.

:::proof

1. Because $v_t, v_{t+1} \in \mathbb{Z}$, strict inequality $v_{t+1} < v_t$ is equivalent to $v_{t+1} \le v_t - 1$. We prove $v_t \le v_0 - t$ for $0 \le t \le T$ by ordinary induction (L71): at $t = 0$, $v_0 \le v_0 - 0$; assuming $v_t \le v_0 - t$ for $t < T$, we obtain $v_{t+1} \le v_t - 1 \le v_0 - (t + 1)$. Since $v_T \in \mathbb{Z}_{\ge 0}$, evaluating at $t = T$ yields $0 \le v_T \le v_0 - T$, hence $T \le v_0$. If an infinite strictly descending sequence $\{v_t\}_{t=0}^\infty \subseteq \mathbb{Z}_{\ge 0}$ existed, its image $S = \{v_t : t \in \mathbb{Z}_{\ge 0}\} \subseteq \mathbb{Z}_{\ge 0}$ would be nonempty with no least element (since $v_{t+1} < v_t$ for every $t$), contradicting the Well-Ordering Principle (L71); equivalently, at $t = v_0 + 1$ the bound gives $v_{v_0 + 1} \le -1$, contradicting $v_t \ge 0$.

2. Take $Q = \mathbb{R}_{>0}$, $Q_0 = \{1\}$, $G(x) := (x > 0)$, $\delta(x) = x / 2$, invariant $I(x) := (x > 0)$, and real variant $v(x) = x \in \mathbb{R}_{>0}$. Initialization holds ($1 > 0$), Maintenance holds ($x > 0 \implies x/2 > 0$), and $v(\delta(x)) = x/2 < x = v(x)$ on every step. By ordinary induction on $t \ge 0$, the execution from $q_0 = 1$ produces $q_t = 2^{-t} > 0$, so $G(q_t)$ holds for every $t \in \mathbb{Z}_{\ge 0}$ and the loop never halts.

3. Take $Q = \mathbb{Z}_{\ge 0}$, $Q_0 = \{1\}$, $G(x) := (x > 0)$, $\delta(x) = x$, invariant $I(x) := (x \ge 1)$, and variant $v(x) = x \in \mathbb{Z}_{\ge 0}$. Initialization ($1 \ge 1$), Maintenance ($x \ge 1 \implies \delta(x) = x \ge 1$), and non-strict monotonicity $v(\delta(x)) = x \le v(x)$ all hold, yet $q_t = 1$ satisfies $G(q_t)$ for every $t \in \mathbb{Z}_{\ge 0}$, so the loop never terminates. $\square$

:::

:::`,
    exercise: String.raw`1. Let $x_0, x_1, \dots, x_{n-1} \in \mathbb{Z}$ be a fixed array of $n \ge 0$ integers. Model a counting loop with state $(i, c) \in \mathbb{Z}^2$, initial state $(0, 0)$, guard $G(i, c) := (i < n)$, and transition

$$
\delta(i, c) = \begin{cases} (i + 1, c + 1) & \text{if } x_i > 0, \\ (i + 1, c) & \text{if } x_i \le 0. \end{cases}
$$

Define an explicit loop invariant $I(i, c)$ and termination variant $v(i, c)$, and prove total correctness: for every $n \ge 0$, the loop terminates in at most $n$ iterations (specifically at $i = n$) with $c = \bigl|\{j \in \{0, \dots, n - 1\} : x_j > 0\}\bigr|$, verifying the empty-array case $n = 0$ explicitly.

:::hint
Take $I(i, c) := \bigl(0 \le i \le n \;\land\; c = |\{j \in \{0, \dots, i-1\} : x_j > 0\}|\bigr)$ and $v(i, c) = n - i$, where $\{0, \dots, -1\} := \varnothing$. Verify Initialization, Maintenance (with two cases on $x_i$), strict decrease of $v$, and the Exit condition.
:::

:::solution
**Formal Proof.**
With the convention $\{0, \dots, -1\} := \varnothing$, define the loop invariant and termination variant

$$
I(i, c) := \Bigl(0 \le i \le n \;\land\; c = \bigl|\{j \in \{0, \dots, i - 1\} : x_j > 0\}\bigr|\Bigr), \qquad v(i, c) = n - i.
$$

We verify all hypotheses of the Total Correctness Theorem:
- **Initialization:** At $(i_0, c_0) = (0, 0)$, since $n \ge 0$ we have $0 \le 0 \le n$, and $\{0, \dots, -1\} = \varnothing$ has cardinality $0 = c_0$. Thus $I(0, 0)$ holds. (In particular, when $n = 0$, $G(0, 0) = (0 < 0)$ is immediately false, so the loop exits in $0$ iterations with $c = 0 = |\varnothing|$.)
- **Maintenance and variant:** Suppose $I(i, c) \land G(i, c)$ holds, so $0 \le i < n$ and $c = |\{j \in \{0, \dots, i - 1\} : x_j > 0\}|$. Set $(i', c') = \delta(i, c)$. Then $i' = i + 1$ satisfies $0 < i' \le n$, and $v(i, c) = n - i \in \mathbb{Z}_{\ge 0}$ decreases strictly to $v(i', c') = n - (i + 1) = v(i, c) - 1$. Splitting $\{0, \dots, i\} = \{0, \dots, i - 1\} \cup \{i\}$ gives two exhaustive cases:
  - If $x_i > 0$, then $c' = c + 1 = |\{j \in \{0, \dots, i - 1\} : x_j > 0\}| + 1 = |\{j \in \{0, \dots, i\} : x_j > 0\}|$.
  - If $x_i \le 0$, then $i \notin \{j : x_j > 0\}$, so $c' = c = |\{j \in \{0, \dots, i\} : x_j > 0\}|$.
  In both cases $I(i', c')$ holds.
- **Exit postcondition:** Whenever $I(i, c) \land \neg G(i, c)$ holds, $0 \le i \le n$ together with $\neg(i < n)$ forces $i = n$. Substituting $i = n$ into $I(i, c)$ immediately gives $c = |\{j \in \{0, \dots, n - 1\} : x_j > 0\}|$.

By the Total Correctness Theorem, the loop terminates in at most $v(0, 0) = n$ iterations (in fact at step $T = n$) with the exact count of positive entries. $\square$
:::

2. (a) Execute the Euclidean algorithm $(a, b) \leftarrow (b, a \bmod b)$ from $(a_0, b_0) = (84, 30)$, recording at every step $t$ the state $(a_t, b_t)$, quotient $q_t$, common divisor set $\operatorname{CD}(a_t, b_t)$, and variant $v(a_t, b_t) = b_t$, and confirm termination with $a_T = \gcd(84, 30)$.
(b) Suppose a modified Euclidean rule allows $r = b$ whenever $a = b > 0$ (updating $(b, b) \leftarrow (b, b)$ while keeping the usual division remainder $0 \le r < b$ when $a \neq b$). Identify precisely which condition of the Total Correctness Theorem fails on $(a_0, b_0) = (6, 6)$, and prove that Initialization, Maintenance of $\operatorname{CD}(a, b) = \operatorname{CD}(a_0, b_0)$, and the Exit condition all still hold while termination fails.

:::hint
In part (a), trace $(84, 30) \to (30, 24) \to (24, 6) \to (6, 0)$. In part (b), check each condition of the Total Correctness Theorem separately on $(a_t, b_t) = (6, 6)$ for all $t \ge 0$.
:::

:::solution
**Formal Proof.**
(a) Tracing the division steps $a_t = q_t b_t + b_{t+1}$ ($0 \le b_{t+1} < b_t$) from $(a_0, b_0) = (84, 30)$:
- $t = 0$: $(a_0, b_0) = (84, 30)$, $v = 30$; $84 = 2 \cdot 30 + 24$ ($q_0 = 2, r_0 = 24$), $\operatorname{CD}(84, 30) = \{1, 2, 3, 6\}$.
- $t = 1$: $(a_1, b_1) = (30, 24)$, $v = 24$; $30 = 1 \cdot 24 + 6$ ($q_1 = 1, r_1 = 6$), $\operatorname{CD}(30, 24) = \{1, 2, 3, 6\}$.
- $t = 2$: $(a_2, b_2) = (24, 6)$, $v = 6$; $24 = 4 \cdot 6 + 0$ ($q_2 = 4, r_2 = 0$), $\operatorname{CD}(24, 6) = \{1, 2, 3, 6\}$.
- $t = 3$: $(a_3, b_3) = (6, 0)$, $v = 0$; guard $b_3 > 0$ is false, $\operatorname{CD}(6, 0) = \{1, 2, 3, 6\}$.

At exit $T = 3 \le b_0 = 30$, $a_3 = 6 = \max\{1, 2, 3, 6\} = \gcd(84, 30)$, and the variant strictly decreased along $30 > 24 > 6 > 0$.

(b) Keep $I(a, b) := \bigl(a, b \in \mathbb{Z}_{\ge 0} \land (a,b) \neq (0,0) \land \operatorname{CD}(a, b) = \operatorname{CD}(6, 6)\bigr)$, $G(a,b) := (b > 0)$, and $v(a, b) = b$. On $(a_0, b_0) = (6, 6)$:
1. Initialization $I(6, 6)$ holds trivially.
2. Maintenance holds at every step: when $a = b > 0$, $\delta(b, b) = (b, b)$ preserves $a, b \in \mathbb{Z}_{\ge 0}$, $(b, b) \neq (0,0)$, and $\operatorname{CD}(b, b) = \operatorname{CD}(a, b)$ identically (and when $a \neq b$, the standard Euclidean proof maintains $I$).
3. The Exit condition holds: $I(a, b) \land \neg(b > 0)$ still forces $b = 0$ and $a = \max\operatorname{CD}(a, 0) = \gcd(6, 6)$.

What fails is the **termination-variant strict decrease condition** $v(\delta(a, b)) < v(a, b)$: at $(6, 6)$, $I(6, 6) \land G(6, 6)$ holds yet $v(\delta(6, 6)) = v(6, 6) = 6 \not< 6$. By induction on $t \ge 0$, $(a_t, b_t) = (6, 6)$ and $G(a_t, b_t)$ is true for every $t \in \mathbb{Z}_{\ge 0}$, so the modified loop never terminates. $\square$
:::

3. To recover Bézout coefficients alongside $\gcd(a_0, b_0)$ for $(a_0, b_0) \in \mathbb{Z}_{\ge 0}^2 \setminus \{(0, 0)\}$, consider the extended Euclidean loop on state $(a, b, s, t, u, w) \in \mathbb{Z}^6$ initialized at $(a_0, b_0, 1, 0, 0, 1)$ with guard $G := (b > 0)$ and transition (writing $a = qb + r$ with $0 \le r < b$)

$$
\delta(a, b, s, t, u, w) = (b,\; r,\; u,\; w,\; s - q u,\; t - q w).
$$

Using the loop invariant

$$
I(a, b, s, t, u, w) := \Bigl(a, b \in \mathbb{Z}_{\ge 0} \;\land\; (a,b) \neq (0,0) \;\land\; \operatorname{CD}(a, b) = \operatorname{CD}(a_0, b_0) \;\land\; a = s a_0 + t b_0 \;\land\; b = u a_0 + w b_0\Bigr)
$$

and termination variant $v(a, b, s, t, u, w) = b$, prove total correctness: the loop terminates in at most $b_0$ iterations at a state $(a_T, 0, s_T, t_T, u_T, w_T)$ satisfying $a_T = \gcd(a_0, b_0) = s_T a_0 + t_T b_0$.

:::hint
Verify Initialization at $(a_0, b_0, 1, 0, 0, 1)$, check Maintenance of both $a' = b$ and $b' = r = a - qb$ using $a = s a_0 + t b_0$ and $b = u a_0 + w b_0$, verify $v' = r < b = v$, and evaluate $I \land \neg G$.
:::

:::solution
**Formal Proof.**
We verify all hypotheses of the Total Correctness Theorem:
- **Initialization:** At $(a_0, b_0, 1, 0, 0, 1)$, the preconditions give $a_0, b_0 \in \mathbb{Z}_{\ge 0}$, $(a_0, b_0) \neq (0, 0)$, and $\operatorname{CD}(a_0, b_0) = \operatorname{CD}(a_0, b_0)$. Moreover, $1\cdot a_0 + 0\cdot b_0 = a_0$ and $0\cdot a_0 + 1\cdot b_0 = b_0$, so $I(a_0, b_0, 1, 0, 0, 1)$ holds.
- **Maintenance and variant:** Assume $I(a, b, s, t, u, w)$ and $b > 0$, write $a = q b + r$ with $q, r \in \mathbb{Z}$ and $0 \le r < b$, and let $(a', b', s', t', u', w') = (b, r, u, w, s - q u, t - q w)$. Just as in the standard Euclidean proof, $a' = b > 0$ and $b' = r \ge 0$ give $a', b' \in \mathbb{Z}_{\ge 0}$ with $(a', b') \neq (0, 0)$ and $\operatorname{CD}(b, r) = \operatorname{CD}(a, b) = \operatorname{CD}(a_0, b_0)$. For the linear combinations,

$$
s' a_0 + t' b_0 = u a_0 + w b_0 = b = a',
$$

and substituting $a = s a_0 + t b_0$ and $b = u a_0 + w b_0$ into $r = a - qb$ gives

$$
u' a_0 + w' b_0 = (s - q u)a_0 + (t - q w)b_0 = (s a_0 + t b_0) - q(u a_0 + w b_0) = a - q b = r = b'.
$$

Thus $I(a', b', s', t', u', w')$ holds. Furthermore, $v = b \in \mathbb{Z}_{\ge 0}$ and $v' = r < b = v$, so the variant decreases strictly by at least $1$ on each iteration.
- **Exit postcondition:** Whenever $I(a_T, b_T, s_T, t_T, u_T, w_T) \land \neg(b_T > 0)$ holds, $b_T \in \mathbb{Z}_{\ge 0}$ and $b_T \le 0$ force $b_T = 0$, while $(a_T, 0) \neq (0, 0)$ forces $a_T > 0$. Hence $\gcd(a_0, b_0) = \max\operatorname{CD}(a_0, b_0) = \max\operatorname{CD}(a_T, 0) = a_T$, and the invariant clause $a_T = s_T a_0 + t_T b_0$ yields $\gcd(a_0, b_0) = s_T a_0 + t_T b_0$.

By the Total Correctness Theorem, the extended loop terminates in at most $v(a_0, b_0, 1, 0, 0, 1) = b_0$ iterations with $a_T = \gcd(a_0, b_0) = s_T a_0 + t_T b_0$. $\square$
:::`
  }
};
