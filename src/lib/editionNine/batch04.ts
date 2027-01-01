import type { EditionNineContentUpgrade } from './types';

export const EDITION_NINE_BATCH_04: Record<string, EditionNineContentUpgrade> = {
  'L37-many-body-hamiltonians-models': {
    lemmaSection: String.raw`### Supporting Lemma: Hermiticity and Exact Partitioning of Pauli-Mapped Many-Body Terms

When a fermionic operator pair $a_p^\dagger a_q + a_q^\dagger a_p$ maps via Jordan–Wigner onto $n$-qubit Pauli strings, why do all imaginary cross-terms cancel cleanly to leave real linear combinations of Hermitian Pauli strings?

:::lemma Real Hermitian Cancellation of Jordan–Wigner Hopping and Number Terms

For any $1 \le p < q \le n$, define the Jordan–Wigner ladder operators $a_j = \left(\bigotimes_{k < j} Z_k\right) \frac{X_j + i Y_j}{2}$. Then:
1. $n_p := a_p^\dagger a_p = \frac{I - Z_p}{2}$ is Hermitian with spectrum $\{0, 1\}$.
2. The symmetric hopping term $a_p^\dagger a_q + a_q^\dagger a_p$ equals the real combination of two Hermitian Pauli strings:
$$
a_p^\dagger a_q + a_q^\dagger a_p = \frac{1}{2}\Bigl(X_p Z_{p+1} \cdots Z_{q-1} X_q + Y_p Z_{p+1} \cdots Z_{q-1} Y_q\Bigr).
$$

:::proof

1. Because $\left(\bigotimes_{k < p} Z_k\right)^2 = I$, multiplying $a_p^\dagger a_p$ cancels the $Z$-string and leaves
$$
\frac{X_p - i Y_p}{2} \cdot \frac{X_p + i Y_p}{2} = \frac{X_p^2 + Y_p^2 + i(X_p Y_p - Y_p X_p)}{4} = \frac{2I + i(2i Z_p)}{4} = \frac{I - Z_p}{2}.
$$
Since $Z_p$ is Hermitian with eigenvalues $\pm 1$, $(I - Z_p)/2$ is Hermitian with eigenvalues $\{0, 1\}$.
2. Assume $p < q$. In $a_p^\dagger a_q$, every Jordan–Wigner wire $k < p$ carries $Z_k^2 = I$; wires $p < k < q$ carry $Z_k$; wire $p$ carries $\frac{X_p - i Y_p}{2} Z_p$; and wire $q$ carries $\frac{X_q + i Y_q}{2}$. Since $X_p Z_p = -i Y_p$ and $Y_p Z_p = i X_p$ (L15), multiplying through gives
$$
\frac{X_p - i Y_p}{2} Z_p = \frac{-i Y_p - i(i X_p)}{2} = \frac{X_p - i Y_p}{2}.
$$
Substituting this back into $a_p^\dagger a_q$ with $S_{p,q} = \bigotimes_{k=p+1}^{q-1} Z_k$ yields
$$
a_p^\dagger a_q = \frac{1}{4}\bigl(X_p X_q + Y_p Y_q + i(X_p Y_q - Y_p X_q)\bigr) S_{p,q}.
$$
Taking the adjoint $a_q^\dagger a_p = (a_p^\dagger a_q)^\dagger$ flips the sign of $i$ ($X_p, Y_p, Z_k$ are Hermitian and act on distinct wires, hence commute!). Adding $a_p^\dagger a_q + (a_p^\dagger a_q)^\dagger$ cancels the imaginary $\pm i(X_p Y_q - Y_p X_q)$ parts identically and doubles the real Hermitian part $\frac{1}{2}(X_p S_{p,q} X_q + Y_p S_{p,q} Y_q)$. $\square$

:::

:::`,
    exercise: String.raw`Practice deriving Pauli decompositions of lattice models and verifying expectation values rigorously.

**Exercise 1 — Explicit 3-Qubit Periodic Transverse-Field Ising Model.**
Consider the periodic $3$-site ring $V = \{1, 2, 3\}$ with edge set $E = \{\{1, 2\}, \{2, 3\}, \{3, 1\}\}$ and Hamiltonian $H_{\mathrm{TFIM}} = -J \sum_{\langle j, k \rangle \in E} Z_j Z_k - h \sum_{j=1}^3 X_j$.
(a) Write out every distinct non-identity Pauli term in $H_{\mathrm{TFIM}}$, prove the exact term count is $6$ (when $J, h \neq 0$), and prove $H_{\mathrm{TFIM}}$ is Hermitian with trace $0$.
(b) Prove directly that the aligned state $|000\rangle$ gives $\langle 000 | H_{\mathrm{TFIM}} | 000 \rangle = -3J$, while $|+++\rangle$ gives $\langle +++ | H_{\mathrm{TFIM}} | +++ \rangle = -3h$.

:::hint
Since each $Z_j Z_k$ and $X_j$ is traceless and all $6$ strings have distinct binary supports in $\mathbb{F}_2^6$, check $\langle 000 | X_j | 000 \rangle = 0$ and $\langle +++ | Z_j Z_k | +++ \rangle = 0$.
:::

:::solution
**Formal Proof.**
(a) Expanding both sums over the triangle $E = \{\{1,2\}, \{2,3\}, \{3,1\}\}$ gives
$$
H_{\mathrm{TFIM}} = -J(Z_1 Z_2 + Z_2 Z_3 + Z_1 Z_3) - h(X_1 + X_2 + X_3).
$$
All $6$ Pauli strings $Z_1 Z_2, Z_2 Z_3, Z_1 Z_3, X_1, X_2, X_3$ have pairwise distinct binary symplectic vectors in $\mathbb{F}_2^6$, so none combine; for $J, h \neq 0$ the term count is strictly $6$. Every tensor product of $X$ and $Z$ matrices is Hermitian with real scalar coefficients $-J, -h$, so $H_{\mathrm{TFIM}}^\dagger = H_{\mathrm{TFIM}}$. Since each non-identity Pauli has $\operatorname{Tr}(P) = 0$, linearity gives $\operatorname{Tr}(H_{\mathrm{TFIM}}) = 0$.

(b) Compute on $|000\rangle$: each $Z_j$ satisfies $Z_j |0\rangle = +|0\rangle$, so $(Z_j Z_k)|000\rangle = |000\rangle$ giving $\langle 000 | Z_j Z_k | 000 \rangle = 1$. Meanwhile $X_j |0\rangle = |1\rangle$ flips bit $j$ orthogonally to $|000\rangle$, so $\langle 000 | X_j | 000 \rangle = 0$. Summing gives $\langle 000 | H_{\mathrm{TFIM}} | 000 \rangle = -3J - 0 = -3J$.
Symmetrically on $|+++\rangle$, $X_j |+\rangle = +|+\rangle$ gives $\langle +++ | X_j | +++ \rangle = 1$, while $Z_j |+\rangle = |-\rangle \perp |+\rangle$ makes $Z_j Z_k |+++\rangle$ orthogonal on wires $j, k$ to $|+++\rangle$, giving $\langle +++ | Z_j Z_k | +++ \rangle = 0$. Hence $\langle +++ | H_{\mathrm{TFIM}} | +++ \rangle = -3h$. $\square$
:::

**Exercise 2 — Jordan–Wigner Quartic Term Bound Proof ($16n^4 + 4n^2$).**
Suppose a molecular second-quantized Hamiltonian has real one-body and two-body terms $H = \sum_{p,q=1}^n h_{pq} a_p^\dagger a_q + \frac{1}{2}\sum_{p,q,r,s=1}^n v_{pqrs} a_p^\dagger a_q^\dagger a_s a_r$. Using the Jordan–Wigner expansion $a_j = \frac{1}{2}(X_j + iY_j)\bigotimes_{k<j} Z_k$, prove carefully that substituting into $H$ produces at most $4 n^2 + 16 n^4$ Pauli strings (counting repetitions before term merging).

:::hint
Each $a_j$ expands into a sum of $2$ Pauli strings, so any product of $2$ ladder operators generates at most $2^2 = 4$ strings, and any product of $4$ ladder operators generates at most $2^4 = 16$ strings.
:::

:::solution
**Formal Proof.**
Each single fermionic creation or annihilation operator $a_j$ or $a_j^\dagger$ is a linear combination of exactly $2$ signed $n$-qubit Pauli strings ($P_{j, X} = (\bigotimes_{k<j} Z_k) X_j$ and $P_{j, Y} = (\bigotimes_{k<j} Z_k) Y_j$).
By distributivity of operator multiplication:
- For every one-body index pair $(p, q) \in \{1, \dots, n\}^2$ ($n^2$ pairs total), the product $a_p^\dagger a_q$ expands into $2 \times 2 = 4$ pairwise products of Pauli strings, each multiplying to a single Pauli string up to phase, contributing at most $4 n^2$ terms.
- For every two-body index quadruple $(p, q, r, s) \in \{1, \dots, n\}^4$ ($n^4$ quadruples total), the product $a_p^\dagger a_q^\dagger a_s a_r$ expands into $2^4 = 16$ products of Pauli strings, contributing at most $16 n^4$ terms.
Summing both contributions gives an explicit upper bound of $16 n^4 + 4 n^2 = \mathcal{O}(n^4)$ Pauli terms (and collecting duplicates or symmetry reduces constants further). $\square$
:::`,
    reflectionPrompts: [
      'Why do nonlocal Jordan–Wigner Z-strings cancel automatically on adjacent hopping terms p and p+1 yet span length q - p for long-range orbitals?',
      'In Exercise 1, why does switching between ferromagnetic couplings J and transverse fields h tilt the ground state monotonically from |000> toward |+++>?'
    ]
  },
  'L38-symmetry-as-operator-commutation': {
    lemmaSection: String.raw`### Supporting Lemma: Spectral Orthogonality of Symmetry Sector Projectors

When an involution symmetry $S = S^\dagger$ ($S^2 = I$) commutes with Hamiltonian $H$, its sector projectors $\Pi_\pm = \frac{I \pm S}{2}$ split both the Hilbert space and the Hamiltonian without cross-sector matrix elements.

:::lemma Symmetry Sector Orthogonal Projector Calculus

Let $H = H^\dagger$ and $S = S^\dagger$ satisfy $S^2 = I$ and $[H, S] = 0$. Define $\Pi_+ = \frac{I + S}{2}$ and $\Pi_- = \frac{I - S}{2}$. Then:
1. $\Pi_+^\dagger = \Pi_+$, $\Pi_-^\dagger = \Pi_-$, $\Pi_\pm^2 = \Pi_\pm$, $\Pi_+ \Pi_- = 0$, and $\Pi_+ + \Pi_- = I$.
2. $[H, \Pi_\pm] = 0$ and $\Pi_+ H \Pi_- = \Pi_- H \Pi_+ = 0$, so $H = \Pi_+ H \Pi_+ + \Pi_- H \Pi_-$.

:::proof

1. Because $I$ and $S$ are Hermitian, $\Pi_\pm^\dagger = \Pi_\pm$. Sum gives $\Pi_+ + \Pi_- = \frac{I + S + I - S}{2} = I$. Using $S^2 = I$:
$$
\Pi_\pm^2 = \frac{I \pm 2S + S^2}{4} = \frac{2I \pm 2S}{4} = \Pi_\pm, \qquad \Pi_+ \Pi_- = \frac{I - S^2}{4} = 0.
$$
2. By linearity $[H, I] = 0$ and $[H, S] = 0$, we have $[H, \Pi_\pm] = \pm \frac{1}{2}[H, S] = 0$. Therefore $\Pi_+ H \Pi_- = H \Pi_+ \Pi_- = H \cdot 0 = 0$ and similarly $\Pi_- H \Pi_+ = 0$. Multiplying $H = (\Pi_+ + \Pi_-) H (\Pi_+ + \Pi_-)$ out eliminates both off-diagonal cross blocks, leaving $H = \Pi_+ H \Pi_+ + \Pi_- H \Pi_-$. $\square$

:::

:::`,
    exercise: String.raw`Prove exact symmetry commutation conditions and compute sector dimensions explicitly.

**Exercise 1 — Parity Symmetry of an Open $3$-Qubit $XX$ Chain.**
Let $H = X_1 X_2 + X_2 X_3$ on $3$ qubits and let $P = Z_1 Z_2 Z_3$.
(a) Prove algebraically from single-qubit Pauli commutation (WITHOUT expanding $8 \times 8$ matrices) that $[H, P] = 0$.
(b) Prove directly from $\operatorname{Tr}(P)$ using the Supporting Lemma projectors $\Pi_\pm = \frac{I \pm P}{2}$ that both $+1$ and $-1$ eigenspaces of $P$ have exact dimension $4$, and verify $4 + 4 = 2^3 = 8$.

:::hint
Inspect how many wires share an anticommuting $(X, Z)$ pair between $X_j X_{j+1}$ and $Z_1 Z_2 Z_3$.
:::

:::solution
**Formal Proof.**
(a) Consider each bond term $X_j X_{j+1}$ ($j \in \{1, 2\}$) against $P = Z_1 Z_2 Z_3$. On each of the two overlapping wires $j$ and $j + 1$, $X_k Z_k = -Z_k X_k$, while on the remaining wire the factors are $I$ and $Z$, which commute ($I Z = Z I$). Hence passing $P$ past $X_j X_{j+1}$ introduces two minus signs:
$$
(X_j X_{j+1})(Z_1 Z_2 Z_3) = (-1)^2 (Z_1 Z_2 Z_3)(X_j X_{j+1}) = (Z_1 Z_2 Z_3)(X_j X_{j+1}),
$$
so $[X_j X_{j+1}, P] = 0$ for both $j = 1, 2$. By linearity, $[H, P] = [X_1 X_2, P] + [X_2 X_3, P] = 0$.

(b) Because $P = Z \otimes Z \otimes Z$ is a non-identity Hermitian Pauli with $P^2 = I^{\otimes 3}$, $\operatorname{Tr}(P) = (\operatorname{Tr} Z)^3 = 0^3 = 0$. Using the Supporting Lemma, the sector dimensions equal the traces of the orthogonal projectors $\Pi_\pm = \frac{I^{\otimes 3} \pm P}{2}$:
$$
\dim V_\pm = \operatorname{Tr}(\Pi_\pm) = \frac{\operatorname{Tr}(I^{\otimes 3}) \pm \operatorname{Tr}(P)}{2} = \frac{8 \pm 0}{2} = 4.
$$
Indeed $\dim V_+ + \dim V_- = 4 + 4 = 8 = 2^3$. $\square$
:::

**Exercise 2 — Term-Fixer Commutation vs. Accidental Sum Cancellation.**
Let $H = X_1 + Z_1$ on $1$ qubit. Find all unitary involutions $U \in U(2)$ satisfying $U^2 = I$ and $[H, U] = 0$ by diagonalizing $H$, and prove cleanly that *no* single-qubit Pauli $P \in \{X, Y, Z\}$ commutes with $H$, demonstrating that $[H, U] = 0$ does not imply $[T_j, U] = 0$ for every summand $T_j$ of $H$.

:::hint
Express $H = \sqrt{2}\, \frac{X + Z}{\sqrt{2}} = \sqrt{2}\, H_{\mathrm{Had}}$ (Hadamard matrix!), so $U = H_{\mathrm{Had}}$ itself commutes with $H$! Then check $[X+Z, P]$ for $P \in \{X, Y, Z\}$.
:::

:::solution
**Formal Proof.**
Observe that $H = X + Z = \sqrt{2}\, \frac{1}{\sqrt{2}}\begin{pmatrix}1&1\\1&-1\end{pmatrix} = \sqrt{2}\, H_{\mathrm{Had}}$, where $H_{\mathrm{Had}}$ is the single-qubit Hadamard operator satisfying $H_{\mathrm{Had}}^\dagger = H_{\mathrm{Had}}$ and $H_{\mathrm{Had}}^2 = I$ with eigenvalues $\{+1, -1\}$. Every matrix commuting with $H$ commutes with $H_{\mathrm{Had}}$ (in the Hadamard eigenbasis $H = \operatorname{diag}(\sqrt{2}, -\sqrt{2})$, the involutive symmetries are precisely $\pm I$ and $\pm H_{\mathrm{Had}}$). Taking $U = H_{\mathrm{Had}}$ therefore satisfies $U^2 = I$ and $[H, U] = \sqrt{2}[H_{\mathrm{Had}}, H_{\mathrm{Had}}] = 0$.
However, testing all three non-identity single-qubit Paulis against $H = X + Z$ yields:
- $[X + Z, X] = [Z, X] = 2i Y \neq 0$;
- $[X + Z, Z] = [X, Z] = -2i Y \neq 0$;
- $[X + Z, Y] = [X, Y] + [Z, Y] = 2i Z - 2i X \neq 0$.
Likewise on $U = H_{\mathrm{Had}}$, $U X U^\dagger = Z \neq X$ and $U Z U^\dagger = X \neq Z$: $U$ does not fix the individual summands $X$ and $Z$; instead it *permutes* $X \leftrightarrow Z$ leaving their sum $X + Z$ invariant! $\square$
:::`,
    reflectionPrompts: [
      'Notice how Exercise 2 previews Clifford symmetries (L39): H_Had is non-Pauli yet permutes Pauli summands X <-> Z while fixing their equal-weighted sum!',
      'Why does any symmetry sector projector decomposition reduce diagonalizing an N x N matrix into solving smaller independent blocks whose sizes sum to N?'
    ]
  },
  'L39-clifford-symmetries-paper-tour': {
    lemmaSection: String.raw`### Supporting Lemma: Spectral Trace Invariance Separating Clifford vs. Pauli Symmetries

Can every Clifford symmetry $U \in \mathcal{C}_n$ of a Hamiltonian be reduced by change of basis to measuring a single wire Pauli $Z_1$? Only when its eigenvalues occur in equal multiplicities ($\operatorname{Tr}(U) = 0$ for involutions). A permutation swap across wires creates unequal eigenspace traces that no Pauli symmetry can ever possess.

:::lemma Trace Obstruction Against Unitary Equivalence Between $\mathrm{SWAP}$ and Pauli Involutions

Let $U = \mathrm{SWAP}_{1,3}$ on $n = 3$ qubits ($U |a, b, c\rangle = |c, b, a\rangle$). Then:
1. $U \in \mathcal{C}_3$ is a Hermitian Clifford involution ($U^\dagger = U$, $U^2 = I^{\otimes 3}$) with $\operatorname{Tr}(U) = 4 \neq 0$.
2. There does NOT exist *any* unitary $V \in \mathrm{U}(8)$ (Clifford or non-Clifford) and *any* non-identity Pauli $P \in \mathcal{P}_3 \setminus \{\pm I^{\otimes 3}\}$ such that $V U V^\dagger = P$.

:::proof

1. Note $\mathrm{SWAP}_{1,3} = \mathrm{CNOT}_{1\to 3}\mathrm{CNOT}_{3\to 1}\mathrm{CNOT}_{1\to 3} \in \mathcal{C}_3$ (a finite product of Clifford gates by L21 and L23), and swapping two wires twice restores the original state ($U^2 = I$), with $\langle x | U | y \rangle = \langle x | y \rangle$ symmetric so $U^\dagger = U$. In the computational basis $\{|a, b, c\rangle : a, b, c \in \{0, 1\}\}$, $\langle a, b, c | U | a, b, c \rangle = 1$ iff $a = c$ (with $b \in \{0, 1\}$ free), and $0$ otherwise. Counting pairs $(a = c, b)$ gives $2 \times 2 = 4$ ones on the diagonal, so $\operatorname{Tr}(U) = 4$. (Equivalently, $\dim V_+ = \frac{8+4}{2} = 6$ and $\dim V_- = \frac{8-4}{2} = 2$.)
2. Every unitary conjugation preserves matrix trace by cyclic invariance: $\operatorname{Tr}(V U V^\dagger) = \operatorname{Tr}(U V^\dagger V) = \operatorname{Tr}(U) = 4$. On the other hand, every non-identity Pauli string $P \in \mathcal{P}_3 \setminus \{\pm I^{\otimes 3}\}$ has at least one tensor factor in $\{X, Y, Z\}$ with trace $0$, forcing $\operatorname{Tr}(P) = 0 \neq 4$! Hence $V U V^\dagger = P$ is impossible for every $V \in \mathrm{U}(8)$. $\square$

:::

:::`,
    exercise: String.raw`Prove exact trace sectors and Clifford conjugation steps for permutation symmetries.

**Exercise 1 — Symmetric/Antisymmetric Bell Sectors on $n = 3$ Under $\mathrm{SWAP}_{1,3}$.**
For $U = \mathrm{SWAP}_{1,3}$ on $3$ qubits:
(a) Write down the normalized triplet/singlet vectors on end wires $(1, 3)$, tensor with an arbitrary basis vector $|b\rangle_2$ on wire $2$, and prove cleanly that the symmetric $+1$ projector $\Pi_+ \otimes I_2$ has rank $6$ while the antisymmetric $-1$ projector $\Pi_- \otimes I_2$ has rank $2$.
(b) Verify explicitly by unitary conjugation that $\mathrm{CNOT}_{1\to 2}(X_1 X_2)\mathrm{CNOT}_{1\to 2}^\dagger = X_1$ (collapsing a correlated $2$-body operator to single-wire $X_1$).

:::hint
Count orthogonal states in $V_+ = \operatorname{span}\{|0\rangle_1|0\rangle_3, |1\rangle_1|1\rangle_3, \frac{|01\rangle+|10\rangle}{\sqrt{2}}\} \otimes \mathbb{C}^2_2$ vs $V_- = \operatorname{span}\{\frac{|01\rangle-|10\rangle}{\sqrt{2}}\} \otimes \mathbb{C}^2_2$.
:::

:::solution
**Formal Proof.**
(a) On the two end spins $(1, 3)$, define the symmetric orthonormal basis
$$
|\Phi_{00}\rangle = |00\rangle_{13}, \quad |\Phi_{11}\rangle = |11\rangle_{13}, \quad |\Psi^+\rangle_{13} = \frac{|01\rangle_{13} + |10\rangle_{13}}{\sqrt{2}},
$$
and the antisymmetric singlet $|\Psi^-\rangle_{13} = \frac{|01\rangle_{13} - |10\rangle_{13}}{\sqrt{2}}$. Swapping wires $1 \leftrightarrow 3$ leaves each of $|\Phi_{00}\rangle, |\Phi_{11}\rangle, |\Psi^+\rangle$ fixed ($+1$ eigenvalue), and negates $|\Psi^-\rangle \mapsto -|\Psi^-\rangle$ ($-1$ eigenvalue). Tensoring with $\{|0\rangle_2, |1\rangle_2\}$ spans $\mathbb{C}^8$ with $3 \times 2 = 6$ orthonormal $+1$ eigenstates ($\operatorname{rank}(\Pi_+) = 6$) and $1 \times 2 = 2$ orthonormal $-1$ eigenstates ($\operatorname{rank}(\Pi_-) = 2$).

(b) Because $\mathrm{CNOT}_{1\to 2} X_1 \mathrm{CNOT}_{1\to 2}^\dagger = X_1 X_2$ and $\mathrm{CNOT}_{1\to 2}$ is its own inverse ($\mathrm{CNOT}_{1\to 2}^2 = I$), conjugating $X_1 X_2$ once more yields
$$
\mathrm{CNOT}_{1\to 2} (X_1 X_2) \mathrm{CNOT}_{1\to 2}^\dagger = \mathrm{CNOT}_{1\to 2} (\mathrm{CNOT}_{1\to 2} X_1 \mathrm{CNOT}_{1\to 2}) \mathrm{CNOT}_{1\to 2} = X_1. \quad \square
$$
:::

**Exercise 2 — Necessity vs. Non-Sufficiency of Set Invariance $F(V_H) = V_H$.**
Suppose $H = X_1 + X_2 - Z_1 - Z_2$ and $U = H_1 H_2$ (Hadamard on both qubits).
(a) Prove that $F(V_H) = V_H$ in $\mathbb{F}_2^4$, where $V_H = \{v(X_1), v(X_2), v(Z_1), v(Z_2)\}$.
(b) Prove cleanly via the signed-permutation criterion of L39 why $U$ is *not* a symmetry of $H$, and find the sign flip needed to make $H' = X_1 + X_2 + Z_1 + Z_2$ obey $[H', U] = 0$.

:::hint
Check whether $s_v c_v = c_{Fv}$ holds for $H_1 H_2 : X_j \mapsto Z_j$ ($s = +1$) when $c_{X_1} = +1$ yet $c_{Z_1} = -1$!
:::

:::solution
**Formal Proof.**
(a) Under $U = H_1 H_2$, conjugation swaps $X_1 \leftrightarrow Z_1$ and $X_2 \leftrightarrow Z_2$ with signs $s_v = +1$ for all four terms. Thus the binary symplectic matrix $F = \begin{pmatrix}0&I_2\\I_2&0\end{pmatrix}$ maps $v(X_j) \leftrightarrow v(Z_j)$, preserving the support set $V_H$ identically ($F(V_H) = V_H$).
(b) Testing the signed-permutation condition $s_v c_v = c_{Fv}$ on $v = v(X_1)$ gives $s_{v(X_1)} c_{v(X_1)} = (+1)(+1) = +1$, whereas $c_{F v(X_1)} = c_{v(Z_1)} = -1 \neq +1$! Explicitly, $U H U^\dagger = Z_1 + Z_2 - X_1 - X_2 \neq H$. Replacing the $Z$-signs to match $+1$ yields $H' = X_1 + X_2 + Z_1 + Z_2$, where every swapped pair satisfies $(+1)c_v = c_{Fv}$, making $[H', H_1 H_2] = 0$. $\square$
:::`,
    reflectionPrompts: [
      'Why does comparing signed-coefficients s_v c_v = c_{Fv} filter out graph automorphisms that merely preserve Pauli terms up to a sign?',
      'Notice in Exercise 1 how a 3-qubit SWAP symmetry splits 8 states into a 6-dimensional symmetric sector and a 2-dimensional singlet sector rather than 4+4.'
    ]
  },
  'L40-colored-graphs-interaction-graphs': {
    lemmaSection: String.raw`### Supporting Lemma: Induced Color-Preserving Homomorphism from Clifford Conjugation

Why must every Clifford symmetry $U$ of a canonicalized Hamiltonian $H = \sum_{j=1}^M c_j P_j$ preserve the adjacency edge pattern of the colored interaction graph $G_H$?

:::lemma Conjugation Preserves Anticommutation Incidence on Pauli Support Vertices

Let $U \in \mathcal{C}_n$ satisfy $U P_j U^\dagger = s_j P_{\phi(j)}$ ($s_j \in \{\pm 1\}$) for a bijection $\phi : \{1, \dots, M\} \to \{1, \dots, M\}$. Define edges $\{j, k\} \in E(G_H) \iff P_j P_k = -P_k P_j$. Then $\{j, k\} \in E(G_H)$ if and only if $\{\phi(j), \phi(k)\} \in E(G_H)$.

:::proof

Because $U$ is unitary ($U^\dagger U = U U^\dagger = I$), multiplying on left by $U$ and right by $U^\dagger$ is a ring automorphism of operators on $(\mathbb{C}^2)^{\otimes n}$. Compute the conjugated product:
$$
s_j s_k\, P_{\phi(j)} P_{\phi(k)} = (U P_j U^\dagger)(U P_k U^\dagger) = U (P_j P_k) U^\dagger.
$$
Similarly $s_k s_j\, P_{\phi(k)} P_{\phi(j)} = U (P_k P_j) U^\dagger$. Since scalars $s_j s_k = \pm 1 \neq 0$ cancel on both sides:
$$
P_j P_k = -P_k P_j \iff U(P_j P_k)U^\dagger = -U(P_k P_j)U^\dagger \iff P_{\phi(j)} P_{\phi(k)} = -P_{\phi(k)} P_{\phi(j)}.
$$
Therefore $\phi$ maps edges bijectively to edges ($\phi \in \mathrm{Aut}(G_H)$), and signed permutation invariance $U H U^\dagger = H \implies s_j c_j = c_{\phi(j)}$ yields $|c_{\phi(j)}| = |c_j|$ for all $j$. $\square$

:::

:::`,
    exercise: String.raw`Construct colored anticommutation graphs and test automorphism sufficiency rigorously.

**Exercise 1 — Graph Construction and Color-Preserving Automorphism for $H = Z_1 Z_2 + X_1 + X_2$.**
For $H = c_1 (Z_1 Z_2) + c_2 X_1 + c_3 X_2$ with $c_1 = c_2 = c_3 = 1$:
(a) Determine the exact edge set $E(G_H)$ among vertices $V = \{1:(Z_1 Z_2),\, 2:X_1,\, 3:X_2\}$ and vertex color function $c_V$.
(b) Prove cleanly that the transposition $\phi = (2\; 3)$ is an automorphism of $(G_H, c_V)$, whereas $(1\; 2)$ is *not* an automorphism of $G_H$. Identify a Clifford unitary realizing $\phi = (2\; 3)$.

:::hint
Check pairwise anticommutation: $Z_1 Z_2$ anticommutes with $X_1$ and $X_2$, while $[X_1, X_2] = 0$! So $G_H$ is a $3$-vertex path $2 - 1 - 3$.
:::

:::solution
**Formal Proof.**
(a) Test all three unordered pairs:
- $\{1, 2\}$ ($Z_1 Z_2$ vs $X_1$): overlap on wire $1$ with $Z_1 X_1 = -X_1 Z_1 \implies \{1, 2\} \in E(G_H)$.
- $\{1, 3\}$ ($Z_1 Z_2$ vs $X_2$): overlap on wire $2$ with $Z_2 X_2 = -X_2 Z_2 \implies \{1, 3\} \in E(G_H)$.
- $\{2, 3\}$ ($X_1$ vs $X_2$): disjoint wires $\implies X_1 X_2 = X_2 X_1 \implies \{2, 3\} \notin E(G_H)$.
All three coefficients equal $+1$, so $c_V(1) = c_V(2) = c_V(3) = +1$, and $G_H$ is the $2$-edge path $2 - 1 - 3$.

(b) Under $\phi = (2\; 3)$, edge $\{1, 2\}$ maps to $\{1, 3\} \in E(G_H)$, edge $\{1, 3\}$ maps to $\{1, 2\} \in E(G_H)$, and $c_V(\phi(j)) = +1 = c_V(j)$ for all $j$, so $\phi \in \mathrm{Aut}(G_H, c_V)$. Under $\psi = (1\; 2)$, vertex $1$ has degree $2$ whereas vertex $2$ has degree $1$: $\psi(\{1, 3\}) = \{2, 3\} \notin E(G_H)$, so $\psi \notin \mathrm{Aut}(G_H)$. Explicitly, $U = \mathrm{SWAP}_{1,2} \in \mathcal{C}_2$ swaps $X_1 \leftrightarrow X_2$ and leaves $Z_1 Z_2$ invariant, realizing $\phi$. $\square$
:::

**Exercise 2 — Counterexample Proving Colored Graph Automorphisms Need Not Lift to Symplectic Cliffords.**
Construct an explicit weighted Pauli Hamiltonian $H$ whose colored interaction graph $G_H$ admits a vertex automorphism $\phi \in \mathrm{Aut}(G_H, c_V)$ that **cannot** be realized by any linear symplectic map $F \in \mathrm{Sp}(2n, \mathbb{F}_2)$ (and hence by no Clifford symmetry).

:::hint
Construct a set of terms $\{P_1, P_2, P_3, P_4, P_5\}$ where $P_3 = P_1 P_2$ while $P_4$ is independent of $\{P_1, P_2\}$, and ensure vertices $3$ and $4$ have identical colors and neighborhoods in $G_H$ so the transposition $(3\;4)$ is a graph automorphism!
:::

:::solution
**Formal Proof.**
Take $n = 3$ qubits and define $H = P_1 + P_2 + P_3 + P_4 + P_5$ with equal coefficients $+1$, where
$$
P_1 = Z_1,\qquad P_2 = Z_2,\qquad P_3 = Z_1 Z_2,\qquad P_4 = Z_3,\qquad P_5 = X_1 X_2.
$$
Observe:
1. Vertices $3$ ($Z_1 Z_2$) and $4$ ($Z_3$) are completely isolated vertices in $G_H$ (degree $0$: both commute with $Z_1, Z_2, Z_1 Z_2, Z_3$, while $Z_1 Z_2$ commutes with $X_1 X_2$ because they anticommute on two shared wires $\{1, 2\}$, and $Z_3$ commutes with $X_1 X_2$ on disjoint support).
2. Because vertices $3$ and $4$ have equal Hamiltonian weight $+1$ and identical adjacency ($N(3) = N(4) = \varnothing$), swapping $\phi = (3\; 4)$ while fixing $\{1, 2, 5\}$ is an exact color-preserving graph automorphism $\phi \in \mathrm{Aut}(G_H, c_V)$.
3. However, in $\mathbb{F}_2^6$, the binary vectors obey the $\mathbb{F}_2$-linear relation $v(P_3) = v(P_1) + v(P_2)$, whereas $\{v(P_1), v(P_2), v(P_4)\}$ are linearly independent ($v(P_4) \neq v(P_1) + v(P_2)$). Because any Clifford conjugation induces an $\mathbb{F}_2$-linear map $F \in \mathrm{Sp}(6, \mathbb{F}_2)$ (L18/L38), linearity forces $F(v(P_3)) = F(v(P_1)) + F(v(P_2)) = v(P_1) + v(P_2) \neq v(P_4)$. Therefore no Clifford unitary can realize $\phi = (3\; 4)$. $\square$
:::`,
    reflectionPrompts: [
      'In Exercise 2, why did linear dependence v_3 = v_1 + v_2 break graph-automorphism lifting into Clifford symmetries?',
      'Which algebraic filter inside backtracking search rejects non-symplectic vertex permutations early?'
    ]
  },
  'L41-partition-refinement-backtracking': {
    lemmaSection: String.raw`### Supporting Lemma: Monotone Shrinkage and Fixed-Point Criterion of Equitable Refinement

Why does iteratively splitting cells by neighbor-count signatures always stop in at most $|V|$ refinement steps at a unique coarsest equitable partition?

:::lemma Termination and Equitable Fixed-Point Characterization of Refinement

Let $G = (V, E)$ be a finite graph with $|V| = n$. Starting from any ordered partition $\pi^{(0)} = (C_1^{(0)}, \dots, C_{k_0}^{(0)})$ of $V$, if each refinement pass $\pi^{(t)} \to \pi^{(t+1)}$ replaces every cell $C_a$ exhibiting two vertices $u, w \in C_a$ with different neighbor counts into some cell $C_b$ by its non-trivial sub-partition into equal-signature subcells, then:
1. Every genuine split strictly increases the number of cells by at least $1$, so refinement terminates in at most $n - k_0$ passes.
2. When no cell splits further, the final partition $\pi^*$ is **equitable** and preserves all $\pi^{(0)}$-automorphisms.

:::proof

1. Any ordered partition of an $n$-element set into nonempty cells has at least $k_0 \ge 1$ and at most $n$ cells (a discrete partition of singletons). Whenever at least one cell $C_a$ fails to have uniform neighbor-count signatures $(|N(v) \cap C_1|, \dots, |N(v) \cap C_k|)_{v \in C_a}$, splitting $C_a$ into its $\ge 2$ distinct signature classes strictly increases the number of nonempty cells: $|\pi^{(t+1)}| \ge |\pi^{(t)}| + 1$. Because $|\pi^{(t)}| \le n$ for all $t$, at most $n - k_0$ strict splits can occur before termination.
2. Termination happens if and only if for every pair of indices $(a, b)$ and every $u, w \in C_a$, $|N(u) \cap C_b| = |N(w) \cap C_b|$, which is literally the definition of an equitable partition. Moreover, if $\phi \in \mathrm{Aut}(G, \pi^{(0)})$ preserves every cell of $\pi^{(t)}$ by induction (L71), then $\phi(N(u) \cap C_b) = N(\phi(u)) \cap \phi(C_b) = N(\phi(u)) \cap C_b$ implies $|N(\phi(u)) \cap C_b| = |N(u) \cap C_b|$, so $u$ and $\phi(u)$ fall into the same refined subcell in $\pi^{(t+1)}$. $\square$

:::

:::`,
    exercise: String.raw`Prove equitable partition outcomes on paths versus regular graphs and analyze individualization branching.

**Exercise 1 — Degree-Partition Refinement of Path $P_5$ vs. Cycle $C_5$.**
Let $P_5 = (1 - 2 - 3 - 4 - 5)$ be the $5$-vertex path and $C_5 = (1 - 2 - 3 - 4 - 5 - 1)$ be the $5$-vertex cycle, both starting from the unit partition $\pi^{(0)} = (\{1, 2, 3, 4, 5\})$.
(a) Run equitable refinement on $P_5$ step by step, proving that the resulting equitable partition is $(\{1, 5\}, \{2, 4\}, \{3\})$, and prove that no further split occurs because reflection $\sigma = (1\; 5)(2\; 4)(3)$ lies in $\mathrm{Aut}(P_5)$.
(b) Prove that refinement terminates immediately at $\pi^{(0)} = (\{1, 2, 3, 4, 5\})$ on $C_5$, explain why an *individualization* choice is required, and prove that after fixing $1 \mapsto 1$, one further equitable step uniquely isolates all $5$ vertices up to reflection $(2\; 5)(3\; 4)$ (and verify explicitly that rotation $\rho = (1\; 2\; 3\; 4\; 5)$ preserves $E(C_5)$).

:::hint
In $P_5$, Step 1 splits by degrees $\{1, 5\}$ (deg 1) vs $\{2, 3, 4\}$ (deg 2); Step 2 checks neighbors into $\{1, 5\}$: vertices $2, 4$ each have $1$ endpoint neighbor whereas vertex $3$ has $0$!
:::

:::solution
**Formal Proof.**
(a) *Refining $P_5$:* Initially $\pi^{(0)} = (\{1, 2, 3, 4, 5\})$.
- Round 1: Count neighbors in $\{1,2,3,4,5\}$ (vertex degrees): $\deg(1)=\deg(5)=1$, $\deg(2)=\deg(3)=\deg(4)=2$. Thus $\pi^{(1)} = (\{1, 5\}, \{2, 3, 4\})$.
- Round 2: Check cell $C_2 = \{2, 3, 4\}$ against $C_1 = \{1, 5\}$: $|N(2) \cap C_1| = |\{1\}| = 1$, $|N(4) \cap C_1| = |\{5\}| = 1$, while $|N(3) \cap C_1| = |\varnothing| = 0$. Splitting gives $\pi^{(2)} = (\{1, 5\}, \{2, 4\}, \{3\})$.
- Stability check: In $\pi^{(2)}$, $\{1, 5\}$ both have $0$ neighbors in $C_1$, $1$ in $C_2$, $0$ in $C_3$; $\{2, 4\}$ both have $1$ in $C_1$, $0$ in $C_2$, $1$ in $C_3$. Thus $\pi^{(2)}$ is equitable. Indeed $\sigma = (1\; 5)(2\; 4)(3)$ swaps edges $\{1,2\} \leftrightarrow \{5,4\}$ and $\{2,3\} \leftrightarrow \{4,3\}$, so $\sigma \in \mathrm{Aut}(P_5)$ forces $1, 5$ and $2, 4$ to remain inseparable without individualization!

(b) *Refining $C_5$:* In $C_5$, every vertex has degree $2$ into $\{1, 2, 3, 4, 5\}$, so $\pi^{(0)}$ is already equitable ($2$-regular) and refinement halts with zero splits! To break symmetry in backtracking, individualize vertex $1$: $\pi_1 = (\{1\}, \{2, 3, 4, 5\})$. Counting neighbors into $\{1\}$ splits $\{2, 5\}$ (1 neighbor in $\{1\}$) from $\{3, 4\}$ (0 neighbors in $\{1\}$), giving equitable $(\{1\}, \{2, 5\}, \{3, 4\})$ with $2$ symmetric remaining branches matching reflection $(2\; 5)(3\; 4)$ (and breaking $2$ vs $5$ discretely splits $\{3, 4\}$ too!). Under rotation $\rho(i) = i + 1 \pmod 5$, every edge $\{i, i+1\} \in E(C_5)$ maps bijectively to $\{i+1, i+2\} \in E(C_5)$, verifying $\rho \in \mathrm{Aut}(C_5)$. $\square$
:::

**Exercise 2 — Equitable Lower Bound on $|\mathrm{Aut}(G)|$ Collapse.**
Suppose equitable refinement partitions a graph $G$ cleanly into $n$ singleton cells $\pi^* = (\{v_1\}, \{v_2\}, \dots, \{v_n\})$. Prove from Theorem (Automorphism Invariance of Equitable Refinement) that $G$ is rigid: $|\mathrm{Aut}(G)| = 1$.

:::hint
Apply Theorem (Automorphism Invariance): every $\phi \in \mathrm{Aut}(G)$ preserves each cell of $\pi^*$, i.e., $\phi(\{v_i\}) = \{v_i\}$ for every $i$.
:::

:::solution
**Formal Proof.**
Any automorphism $\phi \in \mathrm{Aut}(G)$ preserves the trivial whole-vertex partition $\pi^{(0)} = (V)$. By the Automorphism Invariance Theorem, $\phi$ preserves every cell of every subsequent refinement partition, hence preserves every cell of $\pi^* = (\{v_1\}, \dots, \{v_n\})$. For every $i \in \{1, \dots, n\}$, $\phi(\{v_i\}) = \{v_i\}$ forces $\phi(v_i) = v_i$, so $\phi = \mathrm{id}_V$ is the unique automorphism and $|\mathrm{Aut}(G)| = 1$. $\square$
:::`,
    reflectionPrompts: [
      'Why does equitable refinement solve graph isomorphism in polynomial time for almost all random graphs yet require branching on vertex-transitive or regular graphs like C_5?',
      'Notice how separating vertices cleanly by invariant degree tuples avoids testing permutations that could never preserve edges.'
    ]
  },
  'L42-term-fixers-exact-kernel': {
    lemmaSection: String.raw`### Supporting Lemma: Rank–Nullity Lower Bound for Symplectic Term-Fixer Kernels

Checking when a many-body Pauli Hamiltonian admits exact stabilizer symmetries reduces to solving the homogeneous $\mathbb{F}_2$-linear system $A v = 0$ over binary symplectic vectors. Comparing term count $M$ against $2n$ guarantees guaranteed kernels whenever $M < 2n$, and orthogonal splitting yields isotropic abelian subgroups directly.

:::lemma Guaranteed Dimension of $\mathcal{K}(H)$ and Isotropic Half-Rank Bound

Let $H = \sum_{j=1}^M c_j P(u_j)$ ($c_j \neq 0$) on $n$ qubits have term-fixer check matrix $A \in \mathbb{F}_2^{M \times 2n}$ with row $j$ equal to $(b_j \mid a_j)$ for $u_j = (a_j, b_j)$. Then:
1. $\dim_{\mathbb{F}_2} \mathcal{K}(H) = 2n - \operatorname{rank}_{\mathbb{F}_2}(A) \ge 2n - M$.
2. If $\mathcal{K}(H)$ has symplectic decomposition into $r$ hyperbolic pairs and $s$ central isotropic elements ($\dim \mathcal{K}(H) = 2r + s$), then the maximum number of independent pairwise commuting Pauli symmetries inside $\mathcal{K}(H)$ is $r + s$.

:::proof

1. By Rank–Nullity (L05) over the field $\mathbb{F}_2$, $\dim \ker_{\mathbb{F}_2}(A) = 2n - \operatorname{rank}_{\mathbb{F}_2}(A)$. Since $\operatorname{rank}_{\mathbb{F}_2}(A)$ cannot exceed the number of rows $M$, $\dim \mathcal{K}(H) \ge 2n - M$.
2. Under the symplectic decomposition basis $\{p_1, q_1, \dots, p_r, q_r, z_1, \dots, z_s\}$ of $\mathcal{K}(H)$ (where $\langle p_i, q_j \rangle_s = \delta_{ij}$ and $\langle z_\ell, w \rangle_s = 0$ for all $w \in \mathcal{K}(H)$), choosing one vector from each hyperbolic pair together with the radical gives $r + s$ independent vectors $\{p_1, \dots, p_r, z_1, \dots, z_s\}$ whose pairwise symplectic inner products all vanish (abelian!). Conversely, let $U \subseteq \mathcal{K}(H)$ be any isotropic subspace ($U \subseteq U^{\perp_{\mathcal{K}}}$). Projecting $U$ onto the $2r$-dimensional nondegenerate quotient $\mathcal{K}(H) / \operatorname{rad}(\mathcal{K}(H))$ (whose radical $\operatorname{span}\{z_1, \dots, z_s\}$ has dimension $s$) yields an isotropic subspace $\overline{U}$ inside a $2r$-dimensional nondegenerate symplectic space, which has dimension $\le r$ because $\dim \overline{U} + \dim \overline{U}^\perp = 2r$ and $\overline{U} \subseteq \overline{U}^\perp \implies 2\dim\overline{U} \le 2r$. Adding at most $\dim \operatorname{rad}(\mathcal{K}(H)) = s$ gives $\dim U \le r + s$. $\square$

:::

:::`,
    exercise: String.raw`Solve term-fixer linear systems explicitly and prove abelian selection bounds.

**Exercise 1 — Explicit $\mathbb{F}_2$-Kernel Computation for $H = X_1 X_2 + Z_1 Z_2$.**
For $n = 2$ qubits and $H = X_1 X_2 + Z_1 Z_2$:
(a) Write down the binary term-fixer parity matrix $A \in \mathbb{F}_2^{2 \times 4}$, compute $\operatorname{rank}_{\mathbb{F}_2}(A)$ and $\dim \mathcal{K}(H)$, and find a complete basis of $\mathcal{K}(H) = \ker_{\mathbb{F}_2}(A)$.
(b) List all $4$ Pauli operators corresponding to $\mathcal{K}(H)$ (ignoring signs), verify explicitly that both terms $X_1 X_2$ and $Z_1 Z_2$ lie inside $\mathcal{K}(H)$, and verify whether $\mathcal{K}(H)$ is abelian or contains a hyperbolic pair.

:::hint
$u_1 = (1, 1 \mid 0, 0)$ contributes row $(0, 0 \mid 1, 1)$, and $u_2 = (0, 0 \mid 1, 1)$ contributes row $(1, 1 \mid 0, 0)$! Solve $z_1 + z_2 \equiv 0$ and $x_1 + x_2 \equiv 0$ mod $2$.
:::

:::solution
**Formal Proof.**
(a) With vectors $v = (x_1, x_2 \mid z_1, z_2) \in \mathbb{F}_2^4$:
- $u_1 = (1, 1 \mid 0, 0)$ imposes $0\cdot x_1 + 0\cdot x_2 + 1\cdot z_1 + 1\cdot z_2 = z_1 \oplus z_2 = 0$.
- $u_2 = (0, 0 \mid 1, 1)$ imposes $x_1 \oplus x_2 = 0$.
Thus the check matrix is
$$
A = \begin{pmatrix} 0 & 0 & 1 & 1 \\ 1 & 1 & 0 & 0 \end{pmatrix}.
$$
The two rows are nonzero on disjoint coordinates, so $\operatorname{rank}_{\mathbb{F}_2}(A) = 2$, and by Rank–Nullity $\dim \mathcal{K}(H) = 4 - 2 = 2$. Setting $x_1 = x_2 \in \mathbb{F}_2$ and $z_1 = z_2 \in \mathbb{F}_2$ yields the $2$-dimensional basis $v_1 = (1, 1 \mid 0, 0)$ and $v_2 = (0, 0 \mid 1, 1)$.

(b) The $2^2 = 4$ vectors in $\mathcal{K}(H)$ correspond to the projective Pauli strings $\{I \otimes I,\; X \otimes X,\; Z \otimes Z,\; Y \otimes Y\}$ (since $v_1 + v_2 = (1, 1 \mid 1, 1)$ represents $Y_1 Y_2$). Both $X_1 X_2$ ($v_1$) and $Z_1 Z_2$ ($v_2$) lie inside $\mathcal{K}(H)$ and satisfy $\langle v_1, v_2 \rangle_s = 1\cdot 1 + 1\cdot 1 = 0 \pmod 2$. Hence $r = 0$ and $s = 2$: the entire kernel $\mathcal{K}(H) = \{I, X_1 X_2, Z_1 Z_2, Y_1 Y_2\}$ is maximally isotropic (completely abelian, forming a full $2$-qubit stabilizer code without single-wire leakage)! $\square$
:::

**Exercise 2 — Why Term-Fixers of Distinct Non-Identity Paulis Equal the Pauli Centralizer of $H$.**
Let $H = \sum_{j=1}^M c_j P(u_j)$ with distinct nonzero $u_j \in \mathbb{F}_2^{2n} \setminus \{0\}$ and $c_j \neq 0$. Prove rigorously using trace orthogonality $\frac{1}{2^n}\operatorname{Tr}(P(u) P(w)) = \delta_{u, w}$ (L16) that $[P(v), H] = 0 \iff P(v) P(u_j) = P(u_j) P(v)$ for *every* $j = 1, \dots, M$.

:::hint
Expand $P(v) H P(v) - H = \sum_{j=1}^M c_j \bigl((-1)^{\langle v, u_j \rangle_s} - 1\bigr) P(u_j)$ and test linear independence of distinct Pauli strings $P(u_j)$!
:::

:::solution
**Formal Proof.**
($\Leftarrow$) If $P(v)$ commutes with every $P(u_j)$, linearity immediately yields $P(v) H = \sum_j c_j P(v) P(u_j) = \sum_j c_j P(u_j) P(v) = H P(v)$.
($\Rightarrow$) Suppose $[P(v), H] = 0$. Since $P(v)^2 = I^{\otimes n}$, this is equivalent to $P(v) H P(v) - H = 0$. Using $P(v) P(u_j) P(v) = (-1)^{\langle v, u_j \rangle_s} P(u_j)$, we obtain
$$
\sum_{j=1}^M c_j \bigl((-1)^{\langle v, u_j \rangle_s} - 1\bigr) P(u_j) = 0.
$$
Because all $u_j$ are pairwise distinct, the Hermitian Pauli strings $\{P(u_1), \dots, P(u_M)\}$ are mutually orthogonal under the Hilbert–Schmidt inner product $\langle A, B \rangle = 2^{-n}\operatorname{Tr}(A B)$, hence linearly independent over $\mathbb{C}$ (L16). Therefore every scalar coefficient must vanish: $c_j ((-1)^{\langle v, u_j \rangle_s} - 1) = 0$. Because $c_j \neq 0$, this forces $(-1)^{\langle v, u_j \rangle_s} = 1$, i.e., $\langle v, u_j \rangle_s = 0 \pmod 2$ for every $j$. $\square$
:::`,
    reflectionPrompts: [
      'Notice how Exercise 2 proves that NO accidental term-cancellation can fake commutation for single Pauli strings—unlike general non-Pauli Cliffords such as H_1 H_2!',
      'Why does extracting an isotropic subset of size r + s instead of all 2r + s generators preserve simultaneous diagonalizability onto Z_1..Z_{r+s}?'
    ]
  },
  'L43-commuting-paulis-sector-resolution': {
    lemmaSection: String.raw`### Supporting Lemma: Inductively Decoupling Stabilizer Wire 1 Without Perturbing Commuting Partners

To map $k$ independent pairwise commuting Hermitian Paulis $(S_1, \dots, S_k)$ to $(Z_1, \dots, Z_k)$, the inductive diagonalizer rotates $S_1 \mapsto Z_1$, which forces all remaining $S_2, \dots, S_k$ to commute with $Z_1$ and therefore restrict cleanly to wires $\{2, \dots, n\}$ up to an easily peelable $Z_1$ factor!

:::lemma Symplectic Suffix Isolation After Fixing $S_1 \mapsto Z_1$

Suppose $S_1, \dots, S_k \in \mathcal{P}_n$ are Hermitian, independent, and pairwise commuting, and suppose Clifford $U_1 \in \mathcal{C}_n$ satisfies $U_1 S_1 U_1^\dagger = Z_1$. Let $S'_j = U_1 S_j U_1^\dagger$ for $2 \le j \le k$. Then:
1. Every $S'_j$ ($j \ge 2$) acts on wire $1$ exclusively as $I_1$ or $Z_1$.
2. Replacing any $S'_j = Z_1 \otimes Q_j$ by $\tilde{S}_j = Z_1 S'_j = I_1 \otimes Q_j$ keeps the generated stabilizer subgroup identical and confines $\{\tilde{S}_2, \dots, \tilde{S}_k\}$ cleanly to the remaining $n - 1$ wires $\{2, \dots, n\}$.

:::proof

1. Because unitary conjugation preserves commutation, $[S'_1, S'_j] = U_1 [S_1, S_j] U_1^\dagger = 0$, so $Z_1 S'_j = S'_j Z_1$. Writing $S'_j = \sigma_j \otimes Q_j$ with $\sigma_j \in \{I, X, Y, Z\}$ and $Q_j$ on wires $\{2, \dots, n\}$, commutation with $Z_1$ forces $[Z_1, \sigma_j] = 0$, hence $\sigma_j \in \{I, Z\}$.
2. Whenever $\sigma_j = Z_1$, replace the generator $S'_j$ by $\tilde{S}_j = Z_1 S'_j = (Z_1^2) \otimes Q_j = I_1 \otimes Q_j$. Notice the generated group $\langle Z_1, \tilde{S}_2, \dots, \tilde{S}_k \rangle$ is identical to $\langle Z_1, S'_2, \dots, S'_k \rangle$ (so the $2^k$ joint sector projectors stay identical, just relabeling eigenvalue $s'_j \mapsto s_1 s'_j$!), and now $\{\tilde{S}_2, \dots, \tilde{S}_k\}$ are $k - 1$ independent, pairwise commuting Hermitian Paulis supported *strictly* on the $n - 1$ wires $\{2, \dots, n\}$ (independence holds because $Z_1 \notin \operatorname{span}\{\tilde{S}_2, \dots, \tilde{S}_k\}$ has support on wire $1$ while $\tilde{S}_j$ have none!). Repeating on wires $\{2, \dots, n\}$ yields a full Clifford $U$ on $\{2, \dots, n\}$ sending all $k$ generators onto $\{Z_1, \dots, Z_k\}$ (without touching $Z_1$!). $\square$

:::

:::`,
    exercise: String.raw`Prove circuit conjugation identities for simultaneous stabilizer diagonalization.

**Exercise 1 — Constructing and Verifying Diagonalizing Clifford $V = \mathrm{CNOT}_{1\to 2} H_2 H_1$.**
Consider two independent commuting $2$-qubit Paulis $S_1 = X_1 X_2$ and $S_2 = Z_1 Z_2$, together with $P = Z_1$.
(a) Trace explicitly under $V = \mathrm{CNOT}_{1\to 2} H_2 H_1$ that $V(X_1 X_2)V^\dagger = Z_2$ and $V(Z_1 Z_2)V^\dagger = X_1$, and verify $V(Z_1)V^\dagger = X_1 X_2$.
(b) Prove directly why $V(Z_1 Z_2)V^\dagger = X_1$ *commutes* with $V(X_1 X_2)V^\dagger = Z_2$ whereas $V(Z_1)V^\dagger = X_1 X_2$ *anticommutes* with $Z_2$, preserving the original commutation pairings $[X_1 X_2, Z_1 Z_2] = 0$ and $\{X_1 X_2, Z_1\} = 0$.

:::hint
Compose $H_2 H_1$ first ($X_j \leftrightarrow Z_j$), then apply $\mathrm{CNOT}_{1\to 2}$ conjugation ($X_1 \mapsto X_1 X_2$, $X_2 \mapsto X_2$, $Z_1 \mapsto Z_1$, $Z_2 \mapsto Z_1 Z_2$).
:::

:::solution
**Formal Proof.**
(a) First apply $H_1 H_2$ ($X_j \leftrightarrow Z_j$ on both wires), then $\mathrm{CNOT}_{1\to 2}$ ($X_1 \mapsto X_1 X_2,\; X_2 \mapsto X_2,\; Z_1 \mapsto Z_1,\; Z_2 \mapsto Z_1 Z_2$):
1. On $X_1 X_2$: $X_1 X_2 \xrightarrow{H_1 H_2} Z_1 Z_2 \xrightarrow{\mathrm{CNOT}_{1\to 2}} Z_1 (Z_1 Z_2) = Z_1^2 Z_2 = Z_2$.
2. On $Z_1 Z_2$: $Z_1 Z_2 \xrightarrow{H_1 H_2} X_1 X_2 \xrightarrow{\mathrm{CNOT}_{1\to 2}} (X_1 X_2) X_2 = X_1 X_2^2 = X_1$.
3. On $Z_1$: $Z_1 \xrightarrow{H_1 H_2} X_1 \xrightarrow{\mathrm{CNOT}_{1\to 2}} X_1 X_2$.
Thus $V(X_1 X_2)V^\dagger = Z_2$, $V(Z_1 Z_2)V^\dagger = X_1$, and $V(Z_1)V^\dagger = X_1 X_2$. (Applying one final $H_1$ maps both commuting symmetries simultaneously to $(Z_2, Z_1)$!).

(b) Check commutation after conjugation:
- $X_1$ and $Z_2$ act on disjoint wires $\{1\}$ and $\{2\}$, so $[X_1, Z_2] = 0$, matching $[Z_1 Z_2, X_1 X_2] = 0$.
- $X_1 X_2$ and $Z_2$ overlap on wire $2$ with $X_2 Z_2 = -Z_2 X_2$, so $\{X_1 X_2, Z_2\} = 0$, matching $\{Z_1, X_1 X_2\} = 0$.
Because unitary conjugation is an algebra automorphism, commutation and anticommutation are exact invariants. $\square$
:::

**Exercise 2 — Proof That Commuting Symmetries Eliminate $X/Y$ Factors on Prefix Wires.**
Suppose $H' = U H U^\dagger$ commutes with $Z_1, Z_2, \dots, Z_k$. Using linear independence of distinct Pauli strings, prove rigorously that every term $c_v P(v)$ ($c_v \neq 0$) appearing in $H'$ satisfies $x_1^{(v)} = x_2^{(v)} = \cdots = x_k^{(v)} = 0$ (no $X$ or $Y$ factors on wires $1, \dots, k$), and deduce that substituting eigenvalues $z_j = s_j \in \{\pm 1\}$ maps $H'$ cleanly onto $2^k$ decoupled $(n - k)$-qubit Hamiltonians $H_{\vec{s}}$.

:::hint
Apply L42 Exercise 2: $[Z_j, H'] = 0$ forces $[Z_j, P(v)] = 0$ for every summand of $H'$, i.e., $x_j^{(v)} = 0$.
:::

:::solution
**Formal Proof.**
Expand $H' = \sum_{v \in V} c_v P(v)$ ($c_v \neq 0$). Fix any $j \in \{1, \dots, k\}$. Because $Z_j H' Z_j = H'$, comparing coefficients of the linearly independent Pauli strings $P(v)$ yields $c_v (-1)^{x_j^{(v)}} = c_v$, and since $c_v \neq 0$, $x_j^{(v)} = 0$ for every $v \in V$ and every $1 \le j \le k$.
Consequently, every $P(v)$ factors as $P(v) = \bigl(\bigotimes_{j=1}^k Z_j^{z_j^{(v)}}\bigr) \otimes Q(v_{\text{tail}})$, where $Q(v_{\text{tail}}) \in \mathcal{P}_{n-k}$. On any subspace $W_{\vec{s}} = |b_1 \dots b_k\rangle \otimes (\mathbb{C}^2)^{\otimes(n-k)}$ ($s_j = (-1)^{b_j}$), each $Z_j$ acts purely as scalar $s_j$, leaving $W_{\vec{s}}$ invariant under $H'$ with restricted operator
$$
H_{\vec{s}} = \sum_{v \in V} \left(c_v \prod_{j=1}^k s_j^{z_j^{(v)}}\right) Q(v_{\text{tail}}),
$$
acting solely on $n - k$ qubits! $\square$
:::`,
    reflectionPrompts: [
      'Why is rotating commuting Pauli symmetries to Z_1..Z_k exponentially faster classically than building and intersecting 2^n x 2^n eigenspace projectors?',
      'Notice how swapping $X$ <-> $Z$ or multiplying independent symmetries relabels the $2^k$ sectors bijectively without changing the multiset of eigenvalues.'
    ]
  },
  'L44-block-diagonalization-pipeline': {
    lemmaSection: String.raw`### Supporting Lemma: Rank-Preserving Compression Factor Across Symmetry Sectors

When $k$ independent commuting Pauli symmetries split an $n$-qubit Hamiltonian $H$ into $2^k$ uncoupled blocks $H_{\vec{s}}$ of size $2^{n-k} \times 2^{n-k}$, each block preserves exact ground-state and excited-state multiplicities while dividing statevector memory by $2^k$.

:::lemma Direct-Sum Decomposition Preserves Characteristic Polynomial and Spectrum Multiset

Let $H' = U H U^\dagger = \bigoplus_{\vec{s} \in \{\pm 1\}^k} H_{\vec{s}}$ be a block-diagonal Hermitian matrix with unitary $U$ and $2^k$ diagonal blocks $H_{\vec{s}} \in \mathbb{C}^{2^{n-k} \times 2^{n-k}}$. Then:
1. $\det(\lambda I - H) = \prod_{\vec{s} \in \{\pm 1\}^k} \det(\lambda I_{2^{n-k}} - H_{\vec{s}})$.
2. For each sector eigenvector $|\phi\rangle \in \mathbb{C}^{2^{n-k}}$ satisfying $H_{\vec{s}}|\phi\rangle = E |\phi\rangle$, lifting to $|\psi\rangle = U^\dagger (|b(\vec{s})\rangle \otimes |\phi\rangle)$ yields an exact eigenvector of the original $H$ with the exact same eigenvalue $E$.

:::proof

1. By similarity invariance of determinants (L130), $\det(\lambda I - H) = \det(U(\lambda I - H)U^\dagger) = \det(\lambda I - H')$. Because $\lambda I - H'$ is block-diagonal with blocks $\lambda I_{2^{n-k}} - H_{\vec{s}}$, determinant multiplicativity over block-diagonal matrices yields $\det(\lambda I - H) = \prod_{\vec{s}} \det(\lambda I_{2^{n-k}} - H_{\vec{s}})$. Hence the multiset of eigenvalues of $H$ (counted with algebraic multiplicity) equals the disjoint union of the spectra of all $2^k$ blocks $H_{\vec{s}}$.
2. By definition of $H'$ in the tensor basis $\{|b\rangle : b \in \{0, 1\}^k\}$, $H'(|b(\vec{s})\rangle \otimes |\phi\rangle) = |b(\vec{s})\rangle \otimes (H_{\vec{s}}|\phi\rangle) = E(|b(\vec{s})\rangle \otimes |\phi\rangle)$. Left-multiplying both sides by $U^\dagger$ and using $U^\dagger H' = H U^\dagger$ gives $H |\psi\rangle = E |\psi\rangle$. Since $U$ is unitary and $|b(\vec{s})\rangle$ is a unit vector, $\||\psi\rangle\|_2 = \||\phi\rangle\|_2$. $\square$

:::

:::`,
    exercise: String.raw`Prove sector reduction ratios, RAM budgets, and end-to-end isospectrality.

**Exercise 1 — Sector Dimension and Memory Savings for $28$ Qubits with $5$ Symmetries.**
Suppose a $28$-qubit Pauli Hamiltonian admits $k = 5$ independent commuting Pauli symmetries resolved by the pipeline into $2^5 = 32$ sector blocks $H_{\vec{s}}$.
(a) Compute the exact Hilbert-space dimension $N_{\mathrm{sec}} = 2^{n-k}$ of each sector block and count the total complex128 statevector RAM in mebibytes ($\text{MiB} = 2^{20}\text{ B}$) for one sector vector vs. one full $2^{28}$-qubit statevector.
(b) Prove mathematically why running Lanczos on one sector block reduces arithmetic operations per step by factor $2^k = 32$ (plus reduced Pauli term counts when diagonal $Z$ terms collapse into scalars).

:::hint
Note $2^{28} \cdot 16 = 2^{32}\text{ B} = 4\text{ GiB}$, while dividing by $2^5 = 32$ drops $2^{28} \to 2^{23}$ amplitudes!
:::

:::solution
**Formal Proof.**
(a) With $n = 28$ and $k = 5$, each sector acts on $n - k = 23$ qubits, giving dimension
$$
N_{\mathrm{sec}} = 2^{28 - 5} = 2^{23} = 8{,}388{,}608.
$$
At $16$ bytes per complex128 entry:
- A single sector vector takes $16 \times 2^{23} = 2^{27}\text{ B} = 128\text{ MiB} = 134{,}217{,}728\text{ B} \approx 134.22\text{ MB}$.
- A full unreduced $28$-qubit vector takes $16 \times 2^{28} = 2^{32}\text{ B} = 4\text{ GiB} = 4{,}096\text{ MiB} \approx 4{,}294.97\text{ MB}$ ($32\times$ larger).
(b) Each matrix-vector apply $y \leftarrow H_{\vec{s}} x$ loops over $N_{\mathrm{sec}} = 2^{n-k} = 2^n / 2^k$ amplitudes per remaining Pauli term instead of $2^n$, cutting memory traffic and FLOPs per Pauli term strictly by factor $2^{-k} = 1/32$; furthermore, any distinct Pauli terms sharing the same suffix $Q(v_{\text{tail}})$ and differing only in prefix $Z_1 \dots Z_k$ patterns merge into a single scalar-weighted term inside each fixed $\vec{s}$ sector! $\square$
:::

**Exercise 2 — Proof of Pipeline Compositional Equivalence ($E_{\min}$ Unchanged).**
Suppose Stage 1–3 of the pipeline discovers commuting symmetries $S_1, \dots, S_k$, diagonalizes them via Clifford $U$, and returns the minimum over all sectors: $E_{\mathrm{pipe}} := \min_{\vec{s} \in \{\pm 1\}^k} \lambda_{\min}(H_{\vec{s}})$. Prove rigorously that $E_{\mathrm{pipe}} = \lambda_{\min}(H)$, i.e., taking the global minimum across reduced sector blocks is exact without missing any ground state.

:::hint
Use the Supporting Lemma: $\operatorname{spec}(H) = \bigsqcup_{\vec{s}} \operatorname{spec}(H_{\vec{s}})$, and compare minima over equal finite sets!
:::

:::solution
**Formal Proof.**
By the Supporting Lemma, the characteristic polynomials satisfy $\det(\lambda I - H) = \prod_{\vec{s}} \det(\lambda I - H_{\vec{s}})$, so the eigenvalue set (ignoring or counting multiplicities) satisfies $\operatorname{spec}(H) = \bigcup_{\vec{s} \in \{\pm 1\}^k} \operatorname{spec}(H_{\vec{s}})$. For any finite partition of a nonempty finite real set $E = \bigcup_{i} E_i$, we have $\min E = \min_i (\min E_i)$. Applying this immediately yields
$$
\lambda_{\min}(H) = \min_{\vec{s} \in \{\pm 1\}^k} \lambda_{\min}(H_{\vec{s}}) = E_{\mathrm{pipe}}.
$$
Furthermore, if sector $\vec{s}^*$ achieves $\lambda_{\min}(H_{\vec{s}^*})$ at normalized eigenvector $|\phi^*\rangle$, lifting $|\psi^*\rangle = U^\dagger (|b(\vec{s}^*)\rangle \otimes |\phi^*\rangle)$ yields a genuine unit ground state $H|\psi^*\rangle = \lambda_{\min}(H)|\psi^*\rangle$. $\square$
:::`,
    reflectionPrompts: [
      'Why is searching k independent commuting symmetries inside K(H) always tractable over F_2^(2n) even when the full Hilbert space has dimension 2^32?',
      'Which parts of the Hamiltonian (e.g., total spin or reflection SWAP symmetry) can escape pure-Pauli term fixing yet still block-diagonalize H?'
    ]
  },
  'L45-krylov-subspaces-power-iteration': {
    lemmaSection: String.raw`### Supporting Lemma: Krylov Subspace Polynomial Characterization

Why does repeated application of $A$ to a starting vector $v_1$ search efficiently for extremal eigenvalues? Every vector in $\mathcal{K}_m(A, v_1)$ equals $p(A) v_1$ for a degree-$< m$ polynomial $p$, allowing $p(\lambda)$ to amplify dominant eigencomponents exponentially relative to suppressed ones.

:::lemma Polynomial Representation and Invariance Under Shift $A - \sigma I$

Let $A \in \mathbb{C}^{N \times N}$, $v_1 \in \mathbb{C}^N$, and let $m \ge 1$. Then:
1. $\mathcal{K}_m(A, v_1) = \{p(A) v_1 : p \in \mathbb{C}[x],\; \deg p \le m - 1\}$.
2. **Shift Invariance:** For every scalar $\sigma \in \mathbb{C}$, $\mathcal{K}_m(A - \sigma I, v_1) = \mathcal{K}_m(A, v_1)$.
3. If $A$ has distinct eigenvalues $\lambda_1, \dots, \lambda_d$ with non-zero starting weights $c_j \neq 0$, then $\dim \mathcal{K}_m(A, v_1) = \min(m, d)$.

:::proof

1. By definition $\mathcal{K}_m(A, v_1) = \operatorname{span}\{v_1, A v_1, \dots, A^{m-1} v_1\}$, whose general linear combination $\sum_{k=0}^{m-1} \alpha_k A^k v_1$ is identically $p(A) v_1$ for $p(x) = \sum_{k=0}^{m-1} \alpha_k x^k$ of degree $\le m - 1$.
2. For any $p$ with $\deg p \le m - 1$, $q(x) := p(x - \sigma)$ also has $\deg q \le m - 1$ and $q(A) = p(A - \sigma I)$, giving $\mathcal{K}_m(A - \sigma I, v_1) \subseteq \mathcal{K}_m(A, v_1)$. Replacing $\sigma$ with $-\sigma$ gives the reverse inclusion.
3. Let $v_1 = \sum_{j=1}^d w_j$ where $A w_j = \lambda_j w_j$ and $w_j \neq 0$ (distinct $\lambda_j$). For $m \le d$, suppose $\sum_{k=0}^{m-1} \alpha_k A^k v_1 = 0$, i.e., $\sum_{j=1}^d p(\lambda_j) w_j = 0$ where $p(x) = \sum_{k=0}^{m-1} \alpha_k x^k$. Because nonzero eigenvectors for distinct eigenvalues are linearly independent (L08), $p(\lambda_j) = 0$ for all $j = 1, \dots, d$. Since $d \ge m$ exceeds $\deg p \le m - 1$, a degree-$(m-1)$ polynomial over a field cannot vanish at $d$ distinct points unless $p \equiv 0$ (L126!), forcing $\alpha_k = 0$. When $m \ge d$, $A^k v_1 \in \operatorname{span}\{w_1, \dots, w_d\}$ caps $\dim \le d$, and Lagrange interpolation (L126) builds $p$ with $p(\lambda_j) = \delta_{ij}$ to realize every $w_i$, forcing $\dim = d$. $\square$

:::

:::`,
    exercise: String.raw`Analyze power iteration convergence rates, shift-and-invert transformations, and computational trade-offs.

**Exercise 1 — Power Iteration Ratio Comparison ($\operatorname{diag}(4, 2)$ vs. $\operatorname{diag}(4, 3)$) and Convergence Proof.**
Consider symmetric matrices $A_1 = \operatorname{diag}(4, 2)$ and $A_2 = \operatorname{diag}(4, 3)$ with starting vector $v_0 = \frac{1}{\sqrt{2}}(1, 1)^T$.
(a) Compute the exact error angle $\tan\theta_k = |v_k^{(2)} / v_k^{(1)}|$ after $k$ iterations of $v_k = A^k v_0 / \|A^k v_0\|_2$ for both $A_1$ and $A_2$, and prove quantitatively how many iterations each needs to shrink the spurious second component below $10^{-6}$.
(b) Suppose instead $A_3 = \operatorname{diag}(4, 2, 1)$ and we apply *shift-and-invert* with shift $\sigma = 1.1$ near $\lambda = 1$. Compute all eigenvalues of $(A_3 - \sigma I)^{-1}$, identify the dominant eigenvalue and contraction ratio $|\mu_2/\mu_1|$, and compare linear-solve cost vs. direct matrix-vector cost $A v$.

:::hint
Since $(4, 2) \implies (2/4)^k = (1/2)^k$ while $(4, 3) \implies (3/4)^k$, solve $(1/2)^k \le 10^{-6}$ vs $(3/4)^k \le 10^{-6}$. For shift-and-invert, evaluate $1/(\lambda_j - 1.1)$ for $\lambda_j \in \{4, 2, 1\}$!
:::

:::solution
**Formal Proof.**
(a) Since $A$ is diagonal and $v_0 = \frac{1}{\sqrt{2}}(1, 1)^T$, $A^k v_0 = \frac{1}{\sqrt{2}}(\lambda_1^k, \lambda_2^k)^T$, whose coordinate ratio relative to $e_1$ is $\tan\theta_k = (\lambda_2 / \lambda_1)^k$.
- For $A_1 = \operatorname{diag}(4, 2)$: ratio is $r_1 = 2/4 = 0.5$, so $(0.5)^k < 10^{-6} \iff k > \frac{6}{\log_{10} 2} \approx 19.93$, taking $k = 20$ iterations.
- For $A_2 = \operatorname{diag}(4, 3)$: ratio is $r_2 = 3/4 = 0.75$, so $(0.75)^k < 10^{-6} \iff k > \frac{6}{-\log_{10} 0.75} \approx 48.03$, taking $k = 49$ iterations ($\sim 2.45\times$ slower due to the narrower relative spectral gap).

(b) For $A_3 = \operatorname{diag}(4, 2, 1)$ and $\sigma = 1.1 \notin \operatorname{spec}(A_3)$, the eigenvalues of $M = (A_3 - 1.1 I)^{-1}$ are:
$$
\mu(\lambda=1) = \frac{1}{1 - 1.1} = -10, \qquad \mu(\lambda=2) = \frac{1}{2 - 1.1} = \frac{10}{9} \approx 1.111, \qquad \mu(\lambda=4) = \frac{1}{4 - 1.1} = \frac{10}{29} \approx 0.345.
$$
Thus the dominant eigenvalue of $(A_3 - \sigma I)^{-1}$ is $\mu_1 = -10$ (targeting interior eigenvalue $\lambda = 1$ directly!), with fast contraction ratio $|\mu_2 / \mu_1| = \frac{10/9}{10} = \frac{1}{9} \approx 0.111$.
In general $N \times N$ matrices, however, one direct step $y \leftarrow A x$ only needs matrix-vector evaluation (often $O(\mathrm{nnz})$ or matrix-free without storing $A$), whereas one shift-and-invert step $(A - \sigma I)y = x$ requires solving a linear system ($O(N^3)$ dense LU factorization or an inner iterative GMRES/CG solve costing many $A v$ products per outer step!). $\square$
:::

**Exercise 2 — Proof of Rayleigh Quotient Error Bound $\min_j |\lambda_j - \rho(x)| \le \|Ax - \rho(x)x\|_2$.**
Let $A = A^\dagger \in \mathbb{C}^{N \times N}$ be Hermitian with orthonormal eigenbasis $\{u_1, \dots, u_N\}$ ($A u_j = \lambda_j u_j$). For *any* unit vector $x \in \mathbb{C}^N$ ($\|x\|_2 = 1$) and any real scalar $\theta \in \mathbb{R}$, define residual $r = A x - \theta x$. Prove rigorously that $\min_{1 \le j \le N} |\lambda_j - \theta| \le \|r\|_2$, and prove that $\theta = x^\dagger A x$ minimizes $\|A x - \theta x\|_2$ over all $\theta \in \mathbb{C}$.

:::hint
Expand $x = \sum c_j u_j$ ($\sum |c_j|^2 = 1$), compute $\|r\|_2^2 = \sum |\lambda_j - \theta|^2 |c_j|^2$, and bound below by $\min_j |\lambda_j - \theta|^2 \sum |c_j|^2$.
:::

:::solution
**Formal Proof.**
Expanding $x$ in an orthonormal eigenbasis $\{u_j\}$ of Hermitian $A$ (L08–L09) gives $x = \sum_{j=1}^N c_j u_j$ with $\sum_{j=1}^N |c_j|^2 = \|x\|_2^2 = 1$. Then $r = A x - \theta x = \sum_{j=1}^N (\lambda_j - \theta) c_j u_j$. By orthonormality of $\{u_j\}$:
$$
\|r\|_2^2 = \sum_{j=1}^N |\lambda_j - \theta|^2 |c_j|^2 \ge \left(\min_{1 \le j \le N} |\lambda_j - \theta|^2\right) \sum_{j=1}^N |c_j|^2 = \min_{1 \le j \le N} |\lambda_j - \theta|^2.
$$
Taking square roots yields $\min_j |\lambda_j - \theta| \le \|Ax - \theta x\|_2$.
Finally, expanding $\|Ax - \theta x\|_2^2 = \|Ax\|_2^2 - 2\operatorname{Re}(\overline{\theta} x^\dagger A x) + |\theta|^2 \|x\|_2^2 = |\theta - x^\dagger A x|^2 + (\|Ax\|_2^2 - |x^\dagger A x|^2)$ shows that setting $\theta = x^\dagger A x$ uniquely minimizes the residual norm! $\square$
:::`,
    reflectionPrompts: [
      'Why is power iteration trapped on extreme-magnitude eigenvalues unless combined with a shift-and-invert map or Krylov subspace projection?',
      'In Exercise 2, why is the residual norm ||Ax - rho(x) x|| guaranteed to bound the distance from rho(x) to SOME true eigenvalue ONLY when A is normal/Hermitian (and can fail for non-normal matrices)?'
    ]
  },
  'L46-lanczos-three-term-recurrence': {
    lemmaSection: String.raw`### Supporting Lemma: Inductive Three-Term Recurrence in Exact Hermitian Arithmetic

In general non-symmetric Arnoldi iteration, making $r_j$ orthogonal to all earlier Krylov vectors requires subtracting projections onto $q_1, \dots, q_j$. When $A = A^\dagger$ is Hermitian, however, $A q_j$ is automatically orthogonal to $q_1, \dots, q_{j-2}$, collapsing the Gram–Schmidt loop to just $\alpha_j q_j$ and $\beta_{j-1} q_{j-1}$.

:::lemma Exact Three-Term Orthogonality of the Hermitian Lanczos Iteration

Let $A = A^\dagger \in \mathbb{C}^{N \times N}$ be Hermitian and let $(q_1, \dots, q_m)$ be produced by the Lanczos recurrence $w_j = A q_j - \beta_{j-1} q_{j-1}$, $\alpha_j = q_j^\dagger w_j$, $r_j = w_j - \alpha_j q_j$, $\beta_j = \|r_j\|_2$ ($q_{j+1} = r_j / \beta_j$ when $\beta_j > 0$, with $q_0 = 0, \beta_0 = 0$). Then for every $m \ge 1$ (until breakdown $\beta_j = 0$), $\{q_1, \dots, q_m\}$ are pairwise orthonormal and $\alpha_j \in \mathbb{R}$.

:::proof

First note for any $j \ge 1$, once $q_1, \dots, q_j$ are orthonormal and span $\mathcal{K}_j(A, q_1)$:
1. $w_j = A q_j - \beta_{j-1} q_{j-1}$ gives $r_j = w_j - \alpha_j q_j \perp q_j$ because $q_j^\dagger r_j = q_j^\dagger w_j - \alpha_j (q_j^\dagger q_j) = \alpha_j - \alpha_j = 0$. Moreover $q_j^\dagger q_{j-1} = 0$ gives $\alpha_j = q_j^\dagger A q_j - 0$, and Hermiticity $A^\dagger = A$ forces $\overline{\alpha_j} = (q_j^\dagger A q_j)^\dagger = q_j^\dagger A^\dagger q_j = q_j^\dagger A q_j = \alpha_j$, so $\alpha_j \in \mathbb{R}$.
2. Check $q_{j-1}^\dagger r_j$ ($j \ge 2$): $q_{j-1}^\dagger r_j = q_{j-1}^\dagger A q_j - \beta_{j-1} - 0$. Because $A = A^\dagger$ and $A q_{j-1} = \beta_{j-2} q_{j-2} + \alpha_{j-1} q_{j-1} + \beta_{j-1} q_j$ (by definition of $r_{j-1} = \beta_{j-1} q_j$!), we have
$$
q_{j-1}^\dagger A q_j = (A q_{j-1})^\dagger q_j = \beta_{j-2}(0) + \alpha_{j-1}(0) + \beta_{j-1}(q_j^\dagger q_j) = \beta_{j-1},
$$
hence $q_{j-1}^\dagger r_j = \beta_{j-1} - \beta_{j-1} = 0$!
3. Check $q_i^\dagger r_j$ for all $1 \le i \le j - 2$: since $A q_i \in \mathcal{K}_{i+1}(A, q_1) \subseteq \operatorname{span}\{q_1, \dots, q_{j-1}\}$ (all orthogonal to $q_j$ by inductive hypothesis!),
$$
q_i^\dagger r_j = q_i^\dagger A q_j - 0 - 0 = (A q_i)^\dagger q_j = 0.
$$
Thus $r_j \perp \operatorname{span}\{q_1, \dots, q_j\}$, so normalizing $q_{j+1} = r_j / \beta_j$ preserves orthonormality across $j + 1$, completing the induction (L71). $\square$

:::

:::`,
    exercise: String.raw`Prove the Ritz residual theorem and contrast Hermitian Lanczos with general non-Hermitian Arnoldi.

**Exercise 1 — Proof of the Exact Ritz Residual Formula $\|A y - \theta y\|_2 = \beta_m |e_m^T u|$ and Breakdown Meaning.**
Suppose $m$ exact Lanczos steps satisfy the matrix relation $A Q_m = Q_m T_m + \beta_m q_{m+1} e_m^T$, where $Q_m = [q_1, \dots, q_m]$ has orthonormal columns ($Q_m^\dagger Q_m = I_m$), $T_m \in \mathbb{R}^{m \times m}$ is symmetric tridiagonal, and $e_m = (0, \dots, 0, 1)^T \in \mathbb{R}^m$.
Let $(\theta, u)$ be any eigenpair of $T_m$ ($T_m u = \theta u$, $\|u\|_2 = 1$), and define the **Ritz vector** $y = Q_m u$.
(a) Prove cleanly that $\|y\|_2 = 1$ and $\|A y - \theta y\|_2 = \beta_m |u_m|$, where $u_m = e_m^T u$ is the bottom component of $u$.
(b) Prove that if $\beta_m = 0$ (**happy breakdown**), then EVERY Ritz pair $(\theta, y)$ of $T_m$ is an *exact* eigenpair of the full matrix $A$, whereas if $A \neq A^\dagger$ is non-Hermitian, show explicitly why $q_1^\dagger A q_3$ need NOT equal $(A q_1)^\dagger q_3$, breaking the three-term recurrence!

:::hint
In (a), multiply $A Q_m = Q_m T_m + \beta_m q_{m+1} e_m^T$ on the right by $u$ and substitute $T_m u = \theta u$. In (b), test $A = \begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}$ on $q_1 = e_1$!
:::

:::solution
**Formal Proof.**
(a) Since $Q_m^\dagger Q_m = I_m$, $\|y\|_2^2 = u^\dagger Q_m^\dagger Q_m u = u^\dagger u = 1$. Multiplying $A Q_m = Q_m T_m + \beta_m q_{m+1} e_m^T$ on the right by $u$ yields
$$
A y = A Q_m u = Q_m (T_m u) + \beta_m q_{m+1} (e_m^T u) = \theta Q_m u + \beta_m u_m q_{m+1} = \theta y + \beta_m u_m q_{m+1}.
$$
Taking the Euclidean norm (and using $\|q_{m+1}\|_2 = 1$) gives $\|A y - \theta y\|_2 = |\beta_m u_m| \|q_{m+1}\|_2 = \beta_m |u_m|$.

(b) When $\beta_m = 0$, Part (a) immediately forces $\|A y - \theta y\|_2 = 0$, i.e., $A y = \theta y$ with $\|y\|_2 = 1$, making $(\theta, y)$ an exact eigenpair of $A$ (because $\mathcal{K}_m(A, q_1)$ is $A$-invariant!).
Now take the non-Hermitian cyclic shift $A = \begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}$ ($A^\dagger \neq A$) with $q_1 = e_1$. Then $q_2 = A q_1 = e_2$ and $q_3 = A q_2 = e_3$. Yet $A q_3 = e_1 = q_1$! Whereas a three-term recurrence would project out ONLY $q_3$ and $q_2$, here $q_1^\dagger A q_3 = e_1^T e_1 = 1 \neq 0$, because $(A q_1)^\dagger q_3 = e_2^T e_3 = 0$ no longer equals $q_1^\dagger A q_3$ (we cannot move $A$ across the inner product as $A^\dagger = A$!). Consequently non-Hermitian matrices require full Arnoldi orthogonalization against *all* previous basis vectors $q_1, \dots, q_j$. $\square$
:::`,
    reflectionPrompts: [
      'Why is computing β_m |u_m| from an m x m tridiagonal matrix T_m practically free compared with forming the residual vector Ay - theta y in N dimensions?',
      'Notice how exact arithmetic guarantees A q_i in span{q_1..q_{i+1}} stays orthogonal to q_j ONLY because A = A^* lets us rewrite q_i^* A q_j as (A q_i)^* q_j!'
    ]
  },
  'L47-matrix-free-hamiltonian-products': {
    lemmaSection: String.raw`### Supporting Lemma: Hostens–Dehaene–De Moor Integer Phase-Count Identity on Strings

Matrix-free Pauli applies map every basis amplitude $|k\rangle$ to at most one target $|k \oplus x\rangle$ per Pauli string without storing a $2^n \times 2^n$ matrix. Proving exact involution ($P^2 = I^{\otimes n}$) from bitwise popcounts guarantees sign correctness for arbitrarily many wires.

:::lemma Bitwise Popcount Involution Identity for Signed Hermitian Paulis

Let $x, z \in \{0, 1\}^n$ represent $P = (-1)^r i^{|x \cap z|} X^x Z^z$, where $|u| = \operatorname{popcount}(u) = \sum_{q=0}^{n-1} u_q$. Using $P|k\rangle = (-1)^{r + |k \cap z|} i^{|x \cap z|} |k \oplus x\rangle$, prove that for *every* $k \in \{0, \dots, 2^n - 1\}$,
$$
|x \cap z| + |k \cap z| + |(k \oplus x) \cap z| \equiv 0 \pmod 2.
$$

:::proof

Work wire-by-wire over $q \in \{0, \dots, n - 1\}$:
$$
|x \cap z| + |k \cap z| + |(k \oplus x) \cap z| = \sum_{q=0}^{n-1} \Bigl(x_q + k_q + (k_q \oplus x_q)\Bigr) z_q.
$$
For any bits $a, b \in \{0, 1\}$, notice $a \oplus b = a + b - 2ab \implies a + b + (a \oplus b) = 2(a + b - ab) \equiv 0 \pmod 2$ (directly verifiable across all four pairs $(a, b) \in \{0, 1\}^2$, whose sums are $0, 2, 2, 2$). Multiplying by $z_q \in \{0, 1\}$ leaves each summand even, so the entire sum is divisible by $2$. Notice what this yields for $P^2 |k\rangle$:
$$
P^2 |k\rangle = (-1)^{2r + |k \cap z| + |(k \oplus x) \cap z|} i^{2|x \cap z|} |k \oplus x \oplus x\rangle = (-1)^{|k \cap z| + |(k \oplus x) \cap z| + |x \cap z|} |k\rangle = |k\rangle. \quad \square
$$

:::

:::`,
    exercise: String.raw`Prove bitwise action rules and compute explicit permutations and phases for signed Pauli strings.

**Exercise 1 — Bitwise Permutation and Phase Verification for $P = Y \otimes I$.**
Represent $n = 2$ computational basis states $|k\rangle = |k_1 k_0\rangle$ with integer $k = 2 k_1 + k_0 \in \{0, 1, 2, 3\}$ (so $q = 1$ is left/first wire, $q = 0$ is right/second wire; or match the encoding convention $k = \sum_{q=0}^{n-1} k_q 2^q$ with $P = Y_1 \otimes I_0$ vs $I_1 \otimes Y_0$). Using $Y \otimes I$ ($x = (1, 0), z = (1, 0)$ in wire-$0,1$ bitmasks $x = 2, z = 2$, or acting on the MSB wire $q=1$):
(a) Compute exact integer $x, z$ masks, popcount $|x \cap z|$, and the explicit image $(-1)^{|k \cap z|} i^{|x \cap z|} |k \oplus x\rangle$ for all four basis indices $k = 0, 1, 2, 3$.
(b) Verify directly from your table that $P^2 |k\rangle = |k\rangle$ for every $k \in \{0, 1, 2, 3\}$.

:::hint
Let wire $1$ be the first tensor factor ($Y$) and wire $0$ be the second ($I$), so $k = 2k_1 + k_0$: $0=|00\rangle, 1=|01\rangle, 2=|10\rangle, 3=|11\rangle$. Then $x = 2$ (bit $1$), $z = 2$ (bit $1$), $|x \cap z| = 1$ giving $i^1 = i$.
:::

:::solution
**Formal Proof.**
Using $k = 2 k_1 + k_0$ ($k_1$ on wire $1$, $k_0$ on wire $0$), $Y \otimes I$ acts on wire $1$ ($x_1 = 1, z_1 = 1$) and trivially on wire $0$ ($x_0 = 0, z_0 = 0$), giving bitmasks $x = 2$, $z = 2$, $r = 0$, and $|x \cap z| = \operatorname{popcount}(2 \mathbin{\&} 2) = 1$, so $i^{|x \cap z|} = i$. Applying $P|k\rangle = (-1)^{|k \cap 2|} i |k \oplus 2\rangle$ to all four indices:
- $k = 0$ ($|00\rangle$): $|0 \cap 2| = 0$, $0 \oplus 2 = 2 \implies +i|2\rangle$ ($i|10\rangle$).
- $k = 1$ ($|01\rangle$): $|1 \cap 2| = 0$, $1 \oplus 2 = 3 \implies +i|3\rangle$ ($i|11\rangle$).
- $k = 2$ ($|10\rangle$): $|2 \cap 2| = 1$, $2 \oplus 2 = 0 \implies -i|0\rangle$ ($-i|00\rangle$).
- $k = 3$ ($|11\rangle$): $|3 \cap 2| = 1$, $3 \oplus 2 = 1 \implies -i|1\rangle$ ($-i|01\rangle$).

Verifying $P^2 |k\rangle$ from the explicit cycle pairs $(0 \leftrightarrow 2)$ and $(1 \leftrightarrow 3)$:
- $P(P|0\rangle) = P(i|2\rangle) = i(-i|0\rangle) = -i^2 |0\rangle = |0\rangle$,
- $P(P|2\rangle) = P(-i|0\rangle) = -i(i|2\rangle) = |2\rangle$,
- $P(P|1\rangle) = P(i|3\rangle) = i(-i|1\rangle) = |1\rangle$,
- $P(P|3\rangle) = P(-i|1\rangle) = -i(i|3\rangle) = |3\rangle$.
Every computational basis vector maps back identically to $+|k\rangle$. $\square$
:::

**Exercise 2 — Collision-Free Bitwise Action and Memory Complexity Bound.**
Let $H = \sum_{j=1}^M c_j P(x_j, z_j)$ act on $n$ qubits ($N = 2^n$). Prove cleanly that:
1. For any fixed Pauli term $j$, the map $k \mapsto k \oplus x_j$ on $\{0, \dots, 2^n - 1\}$ is a bijection (no two basis components write to the same output entry for term $j$), enabling completely lock-free/race-free output accumulation $y_{k \oplus x_j} \mathrel{+}= c_j s_{j,k} \psi_k$ across $k$ in parallel!
2. Contrast the $O(M \cdot n)$ metadata + $O(2^n)$ two-vector RAM of matrix-free apply against storing dense $H$ ($16 \cdot 4^n$ bytes) or explicit CSR sparse format.

:::hint
Because $k \mapsto k \oplus x_j$ is an involution ($f(f(k)) = (k \oplus x_j) \oplus x_j = k$), it has an exact two-sided inverse and is therefore bijective (L01)!
:::

:::solution
**Formal Proof.**
1. For fixed $x_j \in \{0, \dots, 2^n - 1\}$, let $f_j(k) = k \oplus x_j$ on $S = \{0, \dots, 2^n - 1\}$. Because $0 \le k \oplus x_j < 2^n$ (bitwise XOR stays in $n$ bits) and $(f_j \circ f_j)(k) = (k \oplus x_j) \oplus x_j = k \oplus 0 = k$, $f_j$ is its own two-sided inverse ($f_j^{-1} = f_j$). By the Inverse Criterion (L01), $f_j$ is a bijection on $S$. Therefore distinct indices $k_1 \neq k_2$ write to distinct destinations $k_1 \oplus x_j \neq k_2 \oplus x_j$ for term $j$, avoiding write collisions in parallel threads!
2. Matrix-free apply stores only $M$ triples $(c_j, x_j, z_j)$ ($\Theta(M)$ words) plus two $N$-element vectors $v_{\text{in}}, v_{\text{out}}$ ($\Theta(2^n)$ words, e.g. $32 \cdot 2^n$ B in complex128). By contrast, storing dense $H$ requires $16 \cdot (2^n)^2 = 16 \cdot 4^n$ B (at $n = 16$, $2^{32} \cdot 16 = 64\text{ GiB}$ vs. just $2\text{ MiB}$ for two vectors!), and even CSR sparse storage needs $\Theta(M \cdot 2^n)$ index/value pairs—a factor-$M$ higher memory pressure than streaming bitwise masks in registers! $\square$
:::`,
    reflectionPrompts: [
      'Notice how reversing the loop (writing to target k and reading source k ^ x_j) avoids ALL atomic writes across parallel GPU/CPU threads simultaneously!',
      'Why does computing (-1)^{popcount(k & z)} require just two machine instructions (AND + POPCNT) inside an inner loop?'
    ]
  },
  'L48-convergence-precision-architecture': {
    lemmaSection: String.raw`### Supporting Lemma: Paige’s Mechanism Linking Convergence to Loss of Orthogonality

In exact arithmetic, Lanczos vectors remain orthogonal forever. In finite floating-point precision $u$, rounding creates spurious components along previously converged Ritz vectors—forcing loss of orthogonality $\widehat{Q}_m^\dagger \widehat{Q}_m \neq I_m$ precisely *as* an extreme eigenvalue converges!

:::lemma Paige / Kahan Subspace Angle Bound from Finite-Precision Loss of Orthogonality

Suppose $\widehat{q}_1, \dots, \widehat{q}_m \in \mathbb{C}^N$ have unit norms ($\|\widehat{q}_j\|_2 = 1$) and finite-precision Lanczos yields $A \widehat{Q}_m = \widehat{Q}_m \widehat{T}_m + \widehat{\beta}_m \widehat{q}_{m+1} e_m^T + F_m$ with small roundoff $\|F_m\|_2 \le \epsilon$. Whenever loss of orthogonality stays bounded by $\|I_m - \widehat{Q}_m^\dagger \widehat{Q}_m\|_2 \le \eta < 1$, any unit vector $u \in \mathbb{C}^m$ satisfying $\widehat{T}_m u = \theta u$ yields an approximate unit vector $y = \widehat{Q}_m u / \|\widehat{Q}_m u\|_2$ satisfying
$$
\|A y - \theta y\|_2 \le \frac{\widehat{\beta}_m |u_m| + \epsilon}{\sqrt{1 - \eta}}.
$$

:::proof

From $\|I_m - \widehat{Q}_m^\dagger \widehat{Q}_m\|_2 \le \eta < 1$, the Cauchy–Schwarz quadratic form satisfies for every unit $u \in \mathbb{C}^m$:
$$
\bigl|1 - \|\widehat{Q}_m u\|_2^2\bigr| = \bigl|u^\dagger (I_m - \widehat{Q}_m^\dagger \widehat{Q}_m) u\bigr| \le \|I_m - \widehat{Q}_m^\dagger \widehat{Q}_m\|_2 \le \eta \implies \|\widehat{Q}_m u\|_2 \ge \sqrt{1 - \eta} > 0.
$$
Now compute $A(\widehat{Q}_m u) - \theta (\widehat{Q}_m u)$ directly from the perturbed recurrence using $\widehat{T}_m u = \theta u$:
$$
A(\widehat{Q}_m u) - \theta(\widehat{Q}_m u) = \widehat{Q}_m(\widehat{T}_m u - \theta u) + \widehat{\beta}_m u_m \widehat{q}_{m+1} + F_m u = \widehat{\beta}_m u_m \widehat{q}_{m+1} + F_m u.
$$
Taking norms via the triangle inequality ($\|\widehat{q}_{m+1}\|_2 = 1$, $\|u\|_2 = 1$) gives $\|A(\widehat{Q}_m u) - \theta(\widehat{Q}_m u)\|_2 \le \widehat{\beta}_m |u_m| + \epsilon$. Dividing both sides by $\|\widehat{Q}_m u\|_2 \ge \sqrt{1 - \eta}$ proves the residual bound for the normalized unit vector $y = \widehat{Q}_m u / \|\widehat{Q}_m u\|_2$. $\square$

:::

:::`,
    exercise: String.raw`Prove Davis–Kahan eigenvector error bounds and analyze precision loss on concrete diagonal eigenproblems.

**Exercise 1 — Proof of the Davis–Kahan Eigenvector Angle Bound ($\sin\theta \le \|r\|_2 / \gamma$).**
Let $A = A^\dagger \in \mathbb{C}^{N \times N}$ have simple ground-state eigenvalue $\lambda_1$ (unit eigenvector $u_1$) and gap $\gamma = \min_{j \ge 2} |\lambda_j - \theta| > 0$ from all other eigenvalues relative to unit trial vector $x \in \mathbb{C}^N$ ($\|x\|_2 = 1$) with Rayleigh quotient $\theta = x^\dagger A x$. Let $x = \cos\phi\, u_1 + \sin\phi\, w$ ($w \perp u_1$, $\|w\|_2 = 1$, phase adjusted so $\cos\phi \ge 0$). Prove cleanly that
$$
\sin\phi = \|(I - u_1 u_1^\dagger) x\|_2 \le \frac{\|A x - \theta x\|_2}{\gamma}.
$$

:::hint
Project $r = A x - \theta x$ onto $u_1^\perp$ by expanding $w = \sum_{j=2}^N c_j u_j$ in the orthogonal complement eigenbasis!
:::

:::solution
**Formal Proof.**
Decompose $x = (\cos\phi) u_1 + (\sin\phi) w$, where $w = \sum_{j=2}^N c_j u_j$ has $\|w\|_2^2 = \sum_{j=2}^N |c_j|^2 = 1$ and $u_1 \perp w$. Applying $(A - \theta I)$ yields
$$
r = (A - \theta I) x = \cos\phi\,(\lambda_1 - \theta) u_1 + \sin\phi \sum_{j=2}^N c_j (\lambda_j - \theta) u_j.
$$
By Pythagoras across the orthonormal eigenbasis $\{u_1, u_2, \dots, u_N\}$ (dropping the first nonnegative term $\cos^2\phi\,|\lambda_1 - \theta|^2 \ge 0$):
$$
\|r\|_2^2 \ge \sin^2\phi \sum_{j=2}^N |c_j|^2 |\lambda_j - \theta|^2 \ge \sin^2\phi\, \left(\min_{j \ge 2} |\lambda_j - \theta|^2\right) \sum_{j=2}^N |c_j|^2 = \gamma^2 \sin^2\phi.
$$
Taking square roots (with $\gamma > 0$ and $\sin\phi = \|(I - u_1 u_1^\dagger)x\|_2 \ge 0$) establishes $\sin\phi \le \|A x - \theta x\|_2 / \gamma$. $\square$
:::

**Exercise 2 — Concrete $3 \times 3$ Lanczos Residual & Precision Budget on $H = \operatorname{diag}(1, 2, 4)$.**
Let $H = \operatorname{diag}(1, 2, 4)$ and starting vector $q_1 = \frac{1}{\sqrt{3}}(1, 1, 1)^T$.
(a) Compute exact steps $1$ and $2$ ($T_2$, $\alpha_1, \beta_1, \alpha_2, \beta_2$), show that step $3$ reaches the full $3$-dimensional Krylov subspace where $\beta_3 = 0$ (exact happy breakdown), and contrast true happy breakdown at $m = 3$ with *premature ghost copies* when $q_3$ loses orthogonality to $q_1$ in finite precision.
(b) Suppose $\|H\|_2 = 4$ and we run binary64 ($u \approx 1.11 \times 10^{-16}$) vs. binary32 ($u \approx 5.96 \times 10^{-8}$). Justify why setting stopping tolerance $\tau = \varepsilon_{\text{rel}}\|H\|_2$ (e.g. $10^{-10} \|H\|_2$ in binary64 vs. $10^{-5} \|H\|_2$ in binary32) matches the scale-invariant backward stability floor $u \|H\|_2$ rather than a fixed unscaled $\tau = 10^{-12}$.

:::hint
Compute $\alpha_1 = \frac{1+2+4}{3} = \frac{7}{3}$, $r_1 = Hq_1 - \frac{7}{3}q_1 = \frac{1}{\sqrt{3}}(-4/3, -1/3, 5/3)^T$, $\|r_1\|_2 = \beta_1 = \sqrt{14}/3$. Also check $10^6 H$ scaling!
:::

:::solution
**Formal Proof.**
(a) Starting from $q_1 = \frac{1}{\sqrt{3}}(1, 1, 1)^T$:
- $\alpha_1 = q_1^T H q_1 = \frac{1+2+4}{3} = \frac{7}{3}$.
- $r_1 = H q_1 - \alpha_1 q_1 = \frac{1}{\sqrt{3}}\left(-\frac{4}{3}, -\frac{1}{3}, \frac{5}{3}\right)^T$, so $\beta_1 = \sqrt{\frac{16+1+25}{27}} = \frac{\sqrt{42}}{3\sqrt{3}} = \frac{\sqrt{14}}{3} \approx 1.2472$, and $q_2 = \frac{1}{\sqrt{42}}(-4, -1, 5)^T$.
- Computing $H q_2 = \frac{1}{\sqrt{42}}(-4, -2, 20)^T$ gives $\alpha_2 = q_2^T H q_2 = \frac{16 + 2 + 100}{42} = \frac{118}{42} = \frac{59}{21}$.
- Then $r_2 = H q_2 - \alpha_2 q_2 - \beta_1 q_1$: notice $\dim \mathcal{K}_3(H, q_1) = 3$ (three distinct eigenvalues $1, 2, 4$ with nonzero components in $q_1$, Lemma L45), so normalizing $r_2$ produces $q_3$ completing an orthonormal basis $\{q_1, q_2, q_3\}$ of $\mathbb{R}^3$. Because $\mathcal{K}_3 = \mathbb{R}^3$ leaves zero orthogonal direction in $\mathbb{R}^3$ for $r_3 \perp \{q_1, q_2, q_3\}$, exact arithmetic forces $r_3 = 0 \implies \beta_3 = 0$ (true happy breakdown yielding exact eigenvalues $\{1, 2, 4\}$).
By contrast, on large $N \gg m$ matrices in finite precision *without* reorthogonalization, roundoff seeds $\widehat{q}_{m+1}$ with a tiny projection onto an already converged eigenvector $u_1$, allowing the three-term recurrence to re-generate $u_1$ from roundoff noise—yielding $\beta_k \neq 0$ and duplicate "ghost" eigenvalues in $T_k$ while $\|Q_k^* Q_k - I_k\|_2 \to O(1)$.

(b) In floating-point precision $u$, computing $H q_j$ accumulates absolute rounding noise of scale $\sim c\, u \|H\|_2$, so the minimum achievable residual $\|H y - \theta y\|_2$ is fundamentally floored at $\sim u \|H\|_2$. Fixing an unscaled threshold $\tau = 10^{-12}$ fails cleanly when running in binary32 ($u\|H\|_2 \approx 2.4 \times 10^{-7} \gg 10^{-12}$, looping forever) or when $H$ is rescaled to $10^6 H$ (even in binary64, $u \|10^6 H\|_2 \approx 4 \times 10^{-10} > 10^{-12}$!). Scaling the stopping tolerance relative to $\|H\|_2$ ($\tau = \varepsilon_{\text{rel}}\|H\|_2$ with $\varepsilon_{\text{rel}} \gg u$) ensures termination above the precision noise floor regardless of units or scalar rescaling of $H$. $\square$
:::`,
    reflectionPrompts: [
      'Why does full or selective reorthogonalization eliminate ghost eigenvalues at O(m^2 N) vector-dot cost, and why is m typically small (< 200) for ground states?',
      'In Exercise 1, why does an eigenvalue gap gamma -> 0 permit a tiny residual ||r||_2 while the eigenvector error sin phi stays large?'
    ]
  }
};
