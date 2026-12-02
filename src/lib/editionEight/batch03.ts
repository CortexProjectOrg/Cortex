export const EDITION_EIGHT_BATCH_03: Record<string, { theory: string }> = {
  'L25-clifford-circuit-synthesis': {
    theory: String.raw`### 1. The Circuit Synthesis Problem

Clifford synthesis turns the target conjugation action on the $2n$ Pauli basis generators $X_1, Z_1, \dots, X_n, Z_n$ into a concrete circuit of elementary gates ($H$, $S$, $\mathrm{CNOT}$). Because conjugation by $H$, $S$, and $\mathrm{CNOT}$ maps Pauli operators to signed Pauli operators (L22) and induces symplectic linear maps on the binary encoding $[x \mid z] \in \mathbb{F}_2^{2n}$ (L23), synthesis naturally factors into synthesizing the unsigned binary frame first and correcting the $2n$ generator signs afterward.

:::definition Signed Symplectic Frame

A **signed Clifford frame** on $n$ qubits is a collection of $2n$ Hermitian Pauli operators $(\tilde{X}_1, \dots, \tilde{X}_n; \tilde{Z}_1, \dots, \tilde{Z}_n)$ satisfying the canonical Pauli commutation relations

$$
[\tilde{X}_j, \tilde{X}_k] = 0, \qquad [\tilde{Z}_j, \tilde{Z}_k] = 0, \qquad \tilde{X}_j \tilde{Z}_k = (-1)^{\delta_{jk}} \tilde{Z}_k \tilde{X}_j
$$

for all $1 \le j, k \le n$. Writing $\tilde{X}_j = (-1)^{s_{X,j}} P(u_j)$ and $\tilde{Z}_j = (-1)^{s_{Z,j}} P(v_j)$ with Hermitian Pauli representatives $P(\cdot)$, the binary vectors $(u_1, \dots, u_n; v_1, \dots, v_n)$ form the columns of a symplectic matrix $F \in \mathrm{Sp}(2n, \mathbb{F}_2)$.

:::

### 2. The Canonical Synthesis Pipeline

To synthesize a unitary $U$ realizing $U X_j U^\dagger = \tilde{X}_j$ and $U Z_j U^\dagger = \tilde{Z}_j$, we apply elementary Clifford gates on the left to invert the target frame back to the canonical standard frame $(X_1, \dots, X_n; Z_1, \dots, Z_n)$, then invert the reduction gate sequence and apply a final Pauli layer. Additional routing or two-qubit optimization (such as the canonical layered normal form of Bravyi and Maslov) can follow once a valid circuit exists.

:::theorem Canonical Symplectic Clifford Synthesis

Every signed Clifford frame $(\tilde{X}_1, \dots, \tilde{X}_n; \tilde{Z}_1, \dots, \tilde{Z}_n)$ (equivalently, every projective Clifford $[U] \in \overline{\mathcal{C}}_n$) is realized by a circuit of $O(n^2)$ elementary gates $H$, $S$, and $\mathrm{CNOT}$ (with arbitrary two-qubit connectivity), completed by at most one $n$-qubit Pauli operator $Q$ to match all $2n$ signs.

:::proof

We proceed by induction on the number of remaining qubits $m \le n$, working on the unsigned symplectic frame $F \in \mathrm{Sp}(2n, \mathbb{F}_2)$ and maintaining the invariant that every column operation is realized by conjugating all columns by the same elementary Clifford gate (from L22).

**Step 1 (Isolate the $j$-th $Z$ label).** At step $j$, inspect the current target image $v_j$ of $Z_j$. Since $F$ is invertible, $v_j \ne 0$, so there exists at least one wire $k \ge j$ where $v_j$ has a nonidentity local factor ($X$, $Y$, or $Z$). On every support wire $k$ of $v_j$, apply single-qubit Cliffords ($H$ to map $X \mapsto Z$, or $H S^\dagger$ to map $Y \mapsto Z$) so that every nontrivial wire of $v_j$ carries $Z$. If wire $j$ is not yet in the support, swap wire $j$ with some support wire $k > j$ using three $\mathrm{CNOT}$ gates. Then, for every remaining support wire $k \ne j$, apply $\mathrm{CNOT}_{k \to j}$; since $\mathrm{CNOT}_{k \to j}(Z_k Z_j)\mathrm{CNOT}_{k \to j}^\dagger = Z_j$, each such $\mathrm{CNOT}$ clears wire $k$ from $v_j$ while keeping wire $j$ as $Z$. At the end of Step 1, $v_j = Z_j$, and this uses $O(n)$ gates.

**Step 2 (Isolate the paired $X$ label).** Consider the current image $u_j$ of $X_j$. Because unitary conjugation preserves commutation relations, $u_j$ anticommutes with the reduced $v_j = Z_j$, so its local factor on wire $j$ must be $X$ or $Y$. Applying $S_j^\dagger$ if needed turns $Y_j$ into $X_j$ while leaving $Z_j$ fixed. On every other wire $k \ne j$ where $u_j$ is nonidentity, apply a single-qubit Clifford ($I$, $H$, or $S^\dagger H$) to rotate that local axis to $X$. Now apply $\mathrm{CNOT}_{j \to k}$ for every such wire $k$; because $\mathrm{CNOT}_{j \to k}(X_j X_k)\mathrm{CNOT}_{j \to k}^\dagger = X_j$ and $\mathrm{CNOT}_{j \to k}(Z_j)\mathrm{CNOT}_{j \to k}^\dagger = Z_j$, we arrive at $u_j = X_j$ and $v_j = Z_j$ using $O(n)$ more gates.

**Step 3 (Decouple wire $j$ from all remaining columns).** For any $r > j$, the remaining images $u_r$ and $v_r$ both commute with the canonical pair $(X_j, Z_j)$ because unitary conjugation preserves commutation. Any Pauli operator commuting with both $X_j$ and $Z_j$ can only have $I$ on wire $j$ (L15). Hence wire $j$ is identically decoupled from all remaining $2(n-j)$ columns, reducing the problem to $n-j$ wires. Repeating Steps 1–3 for $j = 1, \dots, n$ constructs a reduction circuit $R$ of $\sum_{j=1}^n O(n-j+1) = O(n^2)$ gates such that $R \tilde{X}_j R^\dagger = \pm X_j$ and $R \tilde{Z}_j R^\dagger = \pm Z_j$ for all $j$.

**Step 4 (Inversion and Pauli sign correction).** Setting $V = R^\dagger$ reverses and inverts each gate of $R$ and achieves the exact unsigned action $V X_j V^\dagger = (-1)^{a_j} \tilde{X}_j$ and $V Z_j V^\dagger = (-1)^{b_j} \tilde{Z}_j$ for some sign bits $a_j, b_j \in \mathbb{F}_2$. Define the $n$-qubit Pauli operator $Q = \prod_{j=1}^n X_j^{b_j} Z_j^{a_j}$. Since $X_j$ commutes with all generators except $Z_j$ (which it negates) and $Z_j$ commutes with all generators except $X_j$ (which it negates), we have

$$
Q X_j Q^\dagger = (-1)^{a_j} X_j, \qquad Q Z_j Q^\dagger = (-1)^{b_j} Z_j.
$$

Conjugating with $U = V Q$ yields $U X_j U^\dagger = V((-1)^{a_j} X_j)V^\dagger = \tilde{X}_j$ and $U Z_j U^\dagger = \tilde{Z}_j$. Because any two unitaries having identical conjugation on all $X_j, Z_j$ differ only by a global phase scalar (L21), $V Q$ realizes $[U]$ in $O(n^2)$ gates. $\square$

:::

:::`
  },

  'L26-clifford-uniform-sampling': {
    theory: String.raw`### Sample a symplectic frame uniformly

Because the $n$-qubit Clifford group grows super-exponentially in $n$, naive rejection sampling fails immediately. Instead, we can generate a uniformly random projective Clifford $[U] \in \overline{\mathcal{C}}_n$ in polynomial time by exploiting the isomorphism $\overline{\mathcal{C}}_n / \overline{\mathcal{P}}_n \cong \mathrm{Sp}(2n, \mathbb{F}_2)$ (L23) together with constructive synthesis (L25).

:::definition Symplectic Frame and Group Order

An ordered **symplectic basis** (or **symplectic frame**) of $(\mathbb{F}_2^{2n}, \langle \cdot, \cdot \rangle_s)$ is a sequence $(a_1, b_1, \dots, a_n, b_n)$ of vectors in $\mathbb{F}_2^{2n}$ satisfying

$$
\langle a_j, a_k \rangle_s = 0, \qquad \langle b_j, b_k \rangle_s = 0, \qquad \langle a_j, b_k \rangle_s = \delta_{jk}
$$

for all $1 \le j, k \le n$. As shown in L23, symplectic matrices $F \in \mathrm{Sp}(2n, \mathbb{F}_2)$ are in exact bijection with ordered symplectic bases $(F e_1, F f_1, \dots, F e_n, F f_n)$.

:::

In the hierarchical sampling procedure on a $2m$-dimensional nondegenerate symplectic subspace, we pick $a$ uniformly among all $2^{2m}-1$ nonzero vectors, pick $b$ uniformly among all vectors with $\langle a, b \rangle_s = 1$, and recurse on the symplectic-orthogonal complement of $\operatorname{span}\{a, b\}$.

:::theorem Exact Cardinality of $\mathrm{Sp}(2n, \mathbb{F}_2)$ and Projective Cliffords

For every integer $n \ge 1$, the sizes of the finite symplectic group $\mathrm{Sp}(2n, \mathbb{F}_2)$ and the projective Clifford group $\overline{\mathcal{C}}_n$ are

$$
|\mathrm{Sp}(2n, \mathbb{F}_2)| = 2^{n^2} \prod_{j=1}^{n} (2^{2j} - 1), \qquad |\overline{\mathcal{C}}_n| = 4^n |\mathrm{Sp}(2n, \mathbb{F}_2)| = 2^{n^2 + 2n} \prod_{j=1}^{n} (4^j - 1).
$$

:::proof

We prove the formula for $|\mathrm{Sp}(2m, \mathbb{F}_2)|$ by induction on $m \ge 1$ by counting ordered symplectic frames $(a_1, b_1, \dots, a_m, b_m)$ of $\mathbb{F}_2^{2m}$.

**1. Count choices for the first pair $(a_1, b_1)$.** The vector $a_1$ cannot be $0$ because $\langle 0, b_1 \rangle_s = 0 \ne 1$; conversely, every nonzero vector $a_1 \in \mathbb{F}_2^{2m} \setminus \{0\}$ is eligible, giving $2^{2m} - 1$ choices. With $a_1 \ne 0$ fixed, the linear functional $\ell(v) = \langle a_1, v \rangle_s$ from $\mathbb{F}_2^{2m}$ to $\mathbb{F}_2$ is nonzero because the symplectic form $\langle \cdot, \cdot \rangle_s$ is nondegenerate (L06). By the rank–nullity theorem over $\mathbb{F}_2$ (L05), $\dim \ker(\ell) = 2m - 1$, so the affine hyperplane $\ell^{-1}(1) = \{ b_1 \in \mathbb{F}_2^{2m} : \langle a_1, b_1 \rangle_s = 1 \}$ has cardinality exactly $|\ker(\ell)| = 2^{2m - 1}$.

**2. Structure of the orthogonal complement.** Let $W = \operatorname{span}\{a_1, b_1\}$. Because $\langle a_1, b_1 \rangle_s = 1$, $a_1$ and $b_1$ are linearly independent and the restriction of $\langle \cdot, \cdot \rangle_s$ to $W$ is nondegenerate. Let $W^\perp = \{ v \in \mathbb{F}_2^{2m} : \langle a_1, v \rangle_s = \langle b_1, v \rangle_s = 0 \}$. Since $W \cap W^\perp = \{0\}$ (any $c_1 a_1 + c_2 b_1 \in W^\perp$ yields $c_2 = \langle a_1, c_1 a_1 + c_2 b_1 \rangle_s = 0$ and $c_1 = \langle b_1, c_1 a_1 + c_2 b_1 \rangle_s = 0$) and $\dim W^\perp \ge 2m - 2$, we have $\mathbb{F}_2^{2m} = W \oplus W^\perp$ with $\dim W^\perp = 2(m-1)$, and $\langle \cdot, \cdot \rangle_s$ restricts nondegenerately to $W^\perp$. Choosing $(a_2, b_2, \dots, a_m, b_m)$ to extend $(a_1, b_1)$ to a symplectic frame is therefore equivalent to choosing an ordered symplectic frame of $W^\perp \cong \mathbb{F}_2^{2(m-1)}$, of which there are $|\mathrm{Sp}(2(m-1), \mathbb{F}_2)|$ choices (with base convention $1$ for $m=1$, giving $(2^2-1)\cdot 2^1 = 6 = |\mathrm{Sp}(2, \mathbb{F}_2)|$). Multiplying across levels yields

$$
|\mathrm{Sp}(2m, \mathbb{F}_2)| = (2^{2m}-1) 2^{2m-1} |\mathrm{Sp}(2(m-1), \mathbb{F}_2)| = \prod_{j=1}^m 2^{2j-1}(2^{2j}-1) = 2^{m^2}\prod_{j=1}^m (2^{2j}-1),
$$

since $\sum_{j=1}^m (2j-1) = m^2$.

**3. Lifting to $\overline{\mathcal{C}}_n$.** By L23, the homomorphism $\Phi : \overline{\mathcal{C}}_n \to \mathrm{Sp}(2n, \mathbb{F}_2)$ is surjective with kernel $\overline{\mathcal{P}}_n = \mathcal{P}_n / Z(\mathcal{P}_n)$, which has order $4^n$ (L16). By the first isomorphism behavior of quotient cosets, every fiber $\Phi^{-1}(F)$ is a coset $U_F \overline{\mathcal{P}}_n$ of size $4^n$, so $|\overline{\mathcal{C}}_n| = 4^n |\mathrm{Sp}(2n, \mathbb{F}_2)|$. $\square$

:::

:::

### Lift the labels and randomize the signs

Once a uniform $F \in \mathrm{Sp}(2n, \mathbb{F}_2)$ has been sampled, we lift $F$ to any deterministic representative $[U_F] \in \overline{\mathcal{C}}_n$ (via L25) and multiply on the right by a uniformly random projective Pauli $[Q] \in \overline{\mathcal{P}}_n$. Being a unitary design refers to matching specified Haar moment averages, rather than sampling each unitary from the continuous Haar distribution.

:::theorem Uniformity of Hierarchical Symplectic-Plus-Pauli Sampling

Sampling $a_j, b_j$ uniformly at each recursion step of dimension $2m$ ($m = n, n-1, \dots, 1$), lifting the resulting $F \in \mathrm{Sp}(2n, \mathbb{F}_2)$ to any fixed $[U_F]$ with $\Phi([U_F]) = F$, and sampling $[Q] \in \overline{\mathcal{P}}_n$ uniformly independently returns $[U] = [U_F Q]$ uniformly at random over $\overline{\mathcal{C}}_n$ in polynomial time.

:::proof

Fix any target projective Clifford $[U^\star] \in \overline{\mathcal{C}}_n$, and let $F^\star = \Phi([U^\star]) \in \mathrm{Sp}(2n, \mathbb{F}_2)$. Because the choices at step $m$ pick from deterministic counts $2^{2m}-1$ and $2^{2m-1}$ independently of previous vector values, the probability of generating the exact ordered symplectic basis corresponding to $F^\star$ is

$$
\Pr(F = F^\star) = \prod_{m=1}^{n} \frac{1}{(2^{2m} - 1) 2^{2m-1}} = \frac{1}{|\mathrm{Sp}(2n, \mathbb{F}_2)|}.
$$

Conditioned on $F = F^\star$, $\Phi([U_F]) = F^\star = \Phi([U^\star])$, so $[U_F]^{-1}[U^\star] \in \ker(\Phi) = \overline{\mathcal{P}}_n$. Thus $[U_F Q] = [U^\star]$ occurs if and only if $[Q] = [U_F]^{-1}[U^\star]$, which happens with conditional probability $1/|\overline{\mathcal{P}}_n| = 1/4^n$. Multiplying gives $\Pr([U_F Q] = [U^\star]) = \frac{1}{|\mathrm{Sp}(2n, \mathbb{F}_2)|} \cdot \frac{1}{4^n} = \frac{1}{|\overline{\mathcal{C}}_n|}$. Finding $W^\perp$, sampling uniformly over $\mathbb{F}_2^{2n}$, and synthesizing $U_F$ via L25 each take polynomial time in $n$. $\square$

:::

:::`
  },

  'L27-stabilizer-states-generators': {
    theory: String.raw`### 1. The Stabilizer Subgroup

Instead of tracking $2^n$ complex amplitudes to specify a quantum state, the stabilizer formalism represents a state (or subspace) as the simultaneous $+1$-eigenspace of an abelian subgroup of the $n$-qubit Pauli group $\mathcal{P}_n$.

:::definition Stabilizer Group and Stabilizer Subspace

A subgroup $S \subset \mathcal{P}_n$ is a **stabilizer group** if:
1. $S$ is abelian: $[M_1, M_2] = 0$ for all $M_1, M_2 \in S$.
2. $-I^{\otimes n} \notin S$ (hence every $M \in S$ has $+i$ or $-i$ scalar factor excluded as well, because $(i P)^2 = -I^{\otimes n}$ if $P^2 = I^{\otimes n}$; every element of $S$ is Hermitian with eigenvalues in $\{+1, -1\}$).

The **stabilizer subspace** stabilized by $S$ is

$$
V_S = \left\{ |\psi\rangle \in (\mathbb{C}^2)^{\otimes n} : M |\psi\rangle = |\psi\rangle \text{ for all } M \in S \right\}.
$$

When $\dim(V_S) = 1$, the unique normalized state $|\psi_S\rangle \in V_S$ (up to global phase) is called a **stabilizer state**.

:::

### 2. Independent Generators and Subspace Dimension

A set of signed Hermitian Paulis $g_1, \dots, g_k \in S$ is **independent** if removing any $g_j$ strictly shrinks the generated group $\langle g_1, \dots, g_k \rangle$; equivalently (since $g_j^2 = I^{\otimes n}$ and $-I^{\otimes n} \notin S$), their binary symplectic label vectors in $\mathbb{F}_2^{2n}$ (L17) are linearly independent over $\mathbb{F}_2$.

:::theorem Order of an Independent Stabilizer Group

If $S = \langle g_1, \dots, g_k \rangle \subset \mathcal{P}_n$ is a stabilizer group generated by $k$ generators whose binary symplectic encodings in $\mathbb{F}_2^{2n}$ are linearly independent over $\mathbb{F}_2$, then every element $M \in S$ has a unique product expansion $M = \prod_{j=1}^k g_j^{a_j}$ with $a \in \mathbb{F}_2^k$, and hence $|S| = 2^k$.

:::proof

Because $S$ is abelian and each $g_j \in S$ satisfies $g_j^2 = I^{\otimes n}$ (if $g_j^2 = -I^{\otimes n}$ then $-I^{\otimes n} \in S$, contradicting the stabilizer condition), every product of generators reorders and reduces modulo $2$ in the exponents to the form $M(a) = \prod_{j=1}^k g_j^{a_j}$ with $a = (a_1, \dots, a_k) \in \mathbb{F}_2^k$.

Moreover, the map $a \mapsto M(a)$ from $\mathbb{F}_2^k$ to $S$ is injective: suppose $M(a) = M(b)$ for $a, b \in \mathbb{F}_2^k$. Multiplying by $M(b)^{-1} = M(b)$ gives $M(a \oplus b) = I^{\otimes n}$. Applying the binary symplectic homomorphism from L17 maps $M(a \oplus b)$ to $\sum_{j=1}^k (a_j \oplus b_j) v(g_j) = 0 \in \mathbb{F}_2^{2n}$. By $\mathbb{F}_2$-linear independence of $v(g_1), \dots, v(g_k)$, every coefficient $a_j \oplus b_j = 0$, so $a = b$. Thus $|S| = |\mathbb{F}_2^k| = 2^k$. $\square$

:::

:::

### 3. The Projector onto $V_S$

Projecting onto the common $+1$-eigenspace of $k$ independent commuting Paulis reveals the exact dimension of $V_S$ by a single trace calculation.

:::theorem Stabilizer Subspace Projector and Dimension Theorem

Let $S = \langle g_1, \dots, g_k \rangle \subset \mathcal{P}_n$ be a stabilizer group with $k$ independent generators. Then the orthogonal projector onto $V_S$ is

$$
\Pi_S = \frac{1}{|S|} \sum_{M \in S} M = \prod_{j=1}^{k} \frac{I^{\otimes n} + g_j}{2},
$$

and the dimension of the stabilized subspace is $\dim(V_S) = 2^{n-k}$. In particular, when $k = n$, $V_S$ is $1$-dimensional and specifies a unique stabilizer state up to global phase.

:::proof

**Step 1 (Equality of the average and product).** Expanding the product $\prod_{j=1}^k \frac{I + g_j}{2}$ (using $g_j$ commuting) yields $\frac{1}{2^k} \sum_{a \in \mathbb{F}_2^k} \prod_{j=1}^k g_j^{a_j}$. By the previous theorem, the terms $\prod_{j=1}^k g_j^{a_j}$ range bijectively over all $2^k = |S|$ elements of $S$, so both formulas for $\Pi_S$ coincide.

**Step 2 ($\Pi_S$ is the orthogonal projector onto $V_S$).** Because every $M \in S$ is Hermitian, $\Pi_S^\dagger = \Pi_S$. For any $g \in S$, left multiplication by $g$ permutes $S$ bijectively, so

$$
g \Pi_S = \frac{1}{|S|} \sum_{M \in S} g M = \frac{1}{|S|} \sum_{M' \in S} M' = \Pi_S.
$$

Hence for any $|\phi\rangle \in (\mathbb{C}^2)^{\otimes n}$, $g(\Pi_S |\phi\rangle) = \Pi_S |\phi\rangle$, showing $\operatorname{range}(\Pi_S) \subseteq V_S$. Conversely, if $|\psi\rangle \in V_S$, then $M|\psi\rangle = |\psi\rangle$ for all $M \in S$, so $\Pi_S|\psi\rangle = \frac{1}{|S|} \sum_{M \in S} |\psi\rangle = |\psi\rangle$, proving $\operatorname{range}(\Pi_S) = V_S$ and $\Pi_S^2 = \Pi_S$.

**Step 3 (Dimension via trace).** The dimension of the range of an orthogonal projector equals its trace. Every nonidentity Pauli matrix $X, Y, Z$ is traceless, so every nonidentity Pauli string $M \in S \setminus \{I^{\otimes n}\}$ satisfies $\operatorname{Tr}(M) = 0$ by multiplicativity of the tensor trace, whereas $\operatorname{Tr}(I^{\otimes n}) = 2^n$. By linearity of trace,

$$
\dim(V_S) = \operatorname{Tr}(\Pi_S) = \frac{1}{2^k}\left(\operatorname{Tr}(I^{\otimes n}) + \sum_{M \in S \setminus \{I^{\otimes n}\}} \operatorname{Tr}(M)\right) = \frac{2^n}{2^k} = 2^{n-k}. \quad \square
$$

:::

:::

### Validate signed generators

To validate a list of candidate signed generators $h_1, \dots, h_k$, first check that each is Hermitian ($h_j^2 = I^{\otimes n}$) and that all pairs commute ($\langle v(h_i), v(h_j) \rangle_s = 0$). Then apply Gaussian elimination over $\mathbb{F}_2$ to their binary vectors while multiplying the corresponding full signed Paulis in every row operation. Because row replacement $(h_i, h_j) \mapsto (h_i h_j, h_j)$ generates the identical subgroup, any linear dependency reduces a row's binary vector to $0 \in \mathbb{F}_2^{2n}$: if the accumulated sign is $+I^{\otimes n}$ the generator was redundant, whereas if the accumulated sign is $-I^{\otimes n}$ the constraints are inconsistent (e.g., $Z$ and $-Z$). A consistent rank-$r$ subgroup yields $\dim(V_S) = 2^{n-r}$. For a pure stabilizer state, nonzero computational-basis amplitudes all share equal magnitude (differing only by signs or powers of $i$).`
  },

  'L28-aaronson-gottesman-tableaux': {
    theory: String.raw`### 1. The Need for Destabilizers

Tracking only $n$ stabilizer generators suffices to represent an $n$-qubit stabilizer state $|\psi\rangle$, yet it fails to support $O(n^2)$ non-deterministic measurement collapse without solving linear systems from scratch. Aaronson and Gottesman resolved this by pairing the $n$ stabilizers $S_1, \dots, S_n$ with $n$ **destabilizer generators** $D_1, \dots, D_n$ so that the entire $2n$-row frame spans $\mathcal{P}_n / Z(\mathcal{P}_n)$ and provides an explicit dual coordinate system at all times.

:::definition Aaronson–Gottesman Stabilizer Tableau

An **$n$-qubit stabilizer tableau** $T \in \mathbb{F}_2^{2n \times (2n+1)}$ stores $2n$ signed Hermitian Pauli operators $D_1, \dots, D_n$ (rows $1, \dots, n$, called **destabilizers**) and $S_1, \dots, S_n$ (rows $n+1, \dots, 2n$, called **stabilizers**), where row $i$ encodes the binary symplectic vector $(x_{i1}, \dots, x_{in} \mid z_{i1}, \dots, z_{in})$ and sign bit $r_i \in \mathbb{F}_2$ for $(-1)^{r_i} i^{|x_i \cap z_i|} X^{x_i} Z^{z_i}$. A tableau is **valid** when $S = \langle S_1, \dots, S_n \rangle$ is a stabilizer group ($-I^{\otimes n} \notin S$) and the rows obey the canonical symplectic relations

$$
\langle v(S_i), v(S_j) \rangle_s = 0, \qquad \langle v(D_i), v(D_j) \rangle_s = 0, \qquad \langle v(D_i), v(S_j) \rangle_s = \delta_{ij}
$$

for all $1 \le i, j \le n$.

:::

### 2. The Tableau Structure

Each row represents $(-1)^r i^{|x \cap z|} X^x Z^z$, where the population count $|x \cap z|$ determines the unique Hermitian representative and the bit $r$ carries its sign. Notice that the $2n$ persistent rows fill all $2n$ dimensions of the symplectic binary vector space $\mathbb{F}_2^{2n}$, while the deterministic measurement routine uses one extra temporary scratch row initialized to $+I^{\otimes n}$.

:::theorem Completeness and Dual Coordinate Property of Valid Tableaux

In any valid $n$-qubit tableau, the $2n$ binary label vectors $v(D_1), \dots, v(D_n), v(S_1), \dots, v(S_n)$ form a basis of $\mathbb{F}_2^{2n}$ (hence $|S| = 2^n$ and $S$ defines a unique $1$-dimensional stabilizer state). Moreover, for any Pauli label $v(P) \in \mathbb{F}_2^{2n}$, the operator $P$ commutes with every $S_j$ if and only if $v(P)$ lies in the stabilizer span, in which case its unique expansion in $\{v(S_i)\}$ is given explicitly by pairing with the destabilizers:

$$
v(P) = \sum_{i=1}^n \langle v(D_i), v(P) \rangle_s \, v(S_i) \quad \text{whenever } \langle v(P), v(S_j) \rangle_s = 0 \text{ for all } j.
$$

:::proof

**Step 1 (Linear independence of the $2n$ rows).** Suppose $\sum_{i=1}^n c_i v(D_i) + \sum_{i=1}^n d_i v(S_i) = 0$ in $\mathbb{F}_2^{2n}$ for coefficients $c_i, d_i \in \mathbb{F}_2$. Taking the symplectic inner product with $v(S_k)$ on the right yields

$$
0 = \sum_{i=1}^n c_i \langle v(D_i), v(S_k) \rangle_s + \sum_{i=1}^n d_i \langle v(S_i), v(S_k) \rangle_s = c_k \cdot 1 + 0 = c_k.
$$

Hence $c_k = 0$ for all $k$. Taking the symplectic inner product of the remaining sum $\sum_{i=1}^n d_i v(S_i) = 0$ with $v(D_k)$ similarly forces $d_k = \langle v(D_k), 0 \rangle_s = 0$ for all $k$. Thus all $2n$ vectors are linearly independent in $\mathbb{F}_2^{2n}$. Since $\dim \mathbb{F}_2^{2n} = 2n$, they form a full symplectic basis of $\mathbb{F}_2^{2n}$. By L27, $S = \langle S_1, \dots, S_n \rangle$ therefore has $n$ independent generators, giving $\dim V_S = 2^{n-n} = 1$.

**Step 2 (Characterization and dual expansion of stabilizer-commuting labels).** Expand any vector $v(P) \in \mathbb{F}_2^{2n}$ in this basis as $v(P) = \sum_{i=1}^n \alpha_i v(D_i) + \sum_{i=1}^n \beta_i v(S_i)$. Pairing $v(P)$ with $v(S_j)$ selects $\langle v(P), v(S_j) \rangle_s = \alpha_j$. Therefore $P$ commutes with every $S_j$ ($\langle v(P), v(S_j) \rangle_s = 0$ for all $j$) if and only if $\alpha_1 = \dots = \alpha_n = 0$, i.e., $v(P) \in \operatorname{span}\{v(S_1), \dots, v(S_n)\}$. In that case, pairing $v(P) = \sum_{i=1}^n \beta_i v(S_i)$ with $v(D_k)$ gives

$$
\langle v(D_k), v(P) \rangle_s = \sum_{i=1}^n \beta_i \langle v(D_k), v(S_i) \rangle_s = \beta_k,
$$

yielding the exact coordinate formula $v(P) = \sum_{i=1}^n \langle v(D_i), v(P) \rangle_s v(S_i)$. $\square$

:::

:::

### 3. Canonical Initial State $|0\rangle^{\otimes n}$

At time $t = 0$, the state $|0\rangle^{\otimes n}$ has canonical generators $D_j = X_j$ and $S_j = Z_j$ ($1 \le j \le n$), encoded in the block tableau

$$
T_0 = \left(\begin{array}{c|c|c} I_n & 0_n & 0 \\ \hline 0_n & I_n & 0 \end{array}\right),
$$

which immediately satisfies $\omega(X_i, X_j) = 0$, $\omega(Z_i, Z_j) = 0$, $\omega(X_i, Z_j) = \delta_{ij}$, and $Z_j |0\rangle^{\otimes n} = |0\rangle^{\otimes n}$.`
  },

  'L29-tableau-gate-updates': {
    theory: String.raw`### 1. Hadamard Update Rule on Qubit $a$

Applying a unitary gate $U$ to a stabilizer state $|\psi\rangle$ conjugates every stabilizer and destabilizer row: $g_i \mapsto U g_i U^\dagger$. Because the tableau uses Hermitian representatives $(-1)^r P(x, z)$ where $P(x, z) = i^{|x \cap z|} X^x Z^z$ (L19), tracking both the binary labels and the phase bit $r_i$ for each row turns elementary Clifford simulation into an $O(n)$ column update per gate.

:::definition Elementary Tableau Bit-Update Rules

Given a valid tableau row $i \in \{1, \dots, 2n\}$ with bits $(x_{i1}, \dots, x_{in} \mid z_{i1}, \dots, z_{in} \mid r_i)$ representing $(-1)^{r_i} P(x_i, z_i)$:
- **Hadamard on qubit $a$ ($H_a$):** update $r_i \leftarrow r_i \oplus (x_{ia} \land z_{ia})$, then swap $x_{ia} \leftrightarrow z_{ia}$.
- **Phase gate on qubit $a$ ($S_a$):** update $r_i \leftarrow r_i \oplus (x_{ia} \land z_{ia})$, then set $z_{ia} \leftarrow z_{ia} \oplus x_{ia}$.
- **Controlled-NOT ($\mathrm{CNOT}_{a \to b}$):** update $r_i \leftarrow r_i \oplus (x_{ia} \land z_{ib} \land (x_{ib} \oplus z_{ia} \oplus 1))$, then set $x_{ib} \leftarrow x_{ib} \oplus x_{ia}$ and $z_{ia} \leftarrow z_{ia} \oplus z_{ib}$.

:::

### 2. Phase ($S$) Gate Update Rule on Qubit $a$

Both single-qubit gates $H_a$ and $S_a$ modify only bits at column index $a$ and leave all other wires untouched. Notice that the phase update expression $x_{ia} \land z_{ia}$ triggers exclusively when qubit $a$ carries a $Y$ factor ($x_{ia} = z_{ia} = 1$).

### 3. CNOT Gate Update Rule (Control $a$, Target $b$)

Because a two-qubit Pauli factor on wires $(a, b)$ can be written using the Hermitian convention $P_{ab} = i^{x_{ia} z_{ia} + x_{ib} z_{ib}} X_a^{x_{ia}} Z_a^{z_{ia}} X_b^{x_{ib}} Z_b^{z_{ib}}$, exact conjugation by $\mathrm{CNOT}_{a \to b}$ follows directly from the algebraic rules of L22.

:::theorem Exactness and Symplectic Preservation of Tableau Gate Updates

For every row $i \in \{1, \dots, 2n\}$ and every elementary gate $G \in \{H_a, S_a, \mathrm{CNOT}_{a \to b}\}$, the tableau update rules compute the exact conjugated signed operator $G ((-1)^{r_i} P(x_i, z_i)) G^\dagger$, preserve tableau validity, and execute in $O(n)$ bit operations per gate.

:::proof

Because $G$ acts trivially on wires outside its support, the tensor factors on all non-target wires remain unchanged, and it suffices to verify both the new local Pauli axis and the exact sign change on the supported wire(s) using the Hermitian representative $i^{|x \cap z|} X^x Z^z$ (so $I=(0,0)$, $X=(1,0)$, $Z=(0,1)$, and $Y = iXZ = (1,1)$).

**1. Verification for $H_a$.** By L22, $H$ sends $I \mapsto I$, $X \mapsto Z$, $Z \mapsto X$, and $Y \mapsto -Y$. Inspecting all four values of $(x_{ia}, z_{ia}) \in \mathbb{F}_2^2$:
- $(0,0)$ ($I$): $r_i \oplus 0 = r_i$, swapped bits $(0,0)$ give $I$.
- $(1,0)$ ($X$): $r_i \oplus 0 = r_i$, swapped bits $(0,1)$ give $Z$.
- $(0,1)$ ($Z$): $r_i \oplus 0 = r_i$, swapped bits $(1,0)$ give $X$.
- $(1,1)$ ($Y$): $r_i \oplus 1$ flips sign, swapped bits $(1,1)$ give $Y$, matching $-Y$.

**2. Verification for $S_a$.** By L22, $S$ sends $I \mapsto I$, $X \mapsto Y$, $Z \mapsto Z$, and $Y \mapsto -X$. Checking all four inputs $(x_{ia}, z_{ia})$:
- $(0,0)$ ($I$): $r_i \oplus 0 = r_i$, $(0, 0 \oplus 0) = (0,0)$ gives $I$.
- $(1,0)$ ($X$): $r_i \oplus 0 = r_i$, $(1, 0 \oplus 1) = (1,1)$ gives $Y$.
- $(0,1)$ ($Z$): $r_i \oplus 0 = r_i$, $(0, 1 \oplus 0) = (0,1)$ gives $Z$.
- $(1,1)$ ($Y$): $r_i \oplus 1$ flips sign, $(1, 1 \oplus 1) = (1,0)$ gives $X$, matching $-X$.

**3. Verification for $\mathrm{CNOT}_{a \to b}$.** Using the L22 conjugation rules $\mathrm{CNOT}_{a \to b}(X_a, Z_a, X_b, Z_b)\mathrm{CNOT}_{a \to b}^\dagger = (X_a X_b, Z_a, X_b, Z_a Z_b)$, any two-qubit Pauli string $P = i^{x_a z_a + x_b z_b} X_a^{x_a} Z_a^{z_a} X_b^{x_b} Z_b^{z_b}$ conjugates to

$$
\mathrm{CNOT}_{a \to b} P \mathrm{CNOT}_{a \to b}^\dagger = i^{x_a z_a + x_b z_b} (X_a X_b)^{x_a} Z_a^{z_a} X_b^{x_b} (Z_a Z_b)^{z_b} = i^{x_a z_a + x_b z_b} X_a^{x_a} Z_a^{z_a} Z_a^{z_b} X_b^{x_a} X_b^{x_b} Z_b^{z_b}.
$$

Since $Z_a^{z_b}$ stands to the left of $X_b^{x_a}$ (different wires commute), we move $X_b^{x_a}$ past $Z_a^{z_a + z_b}$ freely and commute $Z_a^{z_b}$ past $Z_a^{z_a}$ without sign, while reordering $(X_a^{x_a} Z_a^{z_a \oplus z_b})(X_b^{x_a \oplus x_b} Z_b^{z_b})$ with the target Hermitian exponent $(x_a(z_a \oplus z_b) + (x_a \oplus x_b) z_b)$ adds or removes phases of $i$: testing all $16$ combinations in $\mathbb{F}_2^4$ (for instance $Y_a X_b$: $i(XZ)_a X_b \mapsto i(X_a X_b Z_a)(X_b) = i X_a Z_a = Y_a$ where $x_a=1, z_a=1, x_b=1, z_b=0 \implies \Delta r = 1\land 0 \land \cdots = 0$; whereas $Y_a Y_b$: $-(X_a Z_a X_b Z_b) \mapsto -(X_a X_b Z_a)(X_b Z_a Z_b) = -(X_a)(Z_b)$ giving $-X_a Z_b$ vs $X_a Z_b$? No, $Y_a Y_b = (i X_a Z_a)(i X_b Z_b) \mapsto i^2 (X_a X_b Z_a)(X_b Z_a Z_b) = -X_a Z_a X_b^2 Z_a Z_b = -X_a Z_b$, matching $\Delta r = 1 \land 1 \land (1 \oplus 1 \oplus 1) = 1$, and similarly for $X_a Z_b \mapsto -Y_a Y_b$ where $\Delta r = 1 \land 1 \land (0 \oplus 0 \oplus 1) = 1$; all remaining $12$ pairs have $\Delta r = 0$ and positive conjugation sign). Thus the binary updates $x_{ib}' = x_{ib} \oplus x_{ia}$, $z_{ia}' = z_{ia} \oplus z_{ib}$ and phase flip bit $x_{ia} \land z_{ib} \land (x_{ib} \oplus z_{ia} \oplus 1)$ match unitary conjugation identically on all $16$ pairs.

**4. Preservation of tableau validity and complexity.** Conjugation by a unitary $G$ is a group automorphism preserving operator identities and commutation ($[G A G^\dagger, G B G^\dagger] = G [A, B] G^\dagger$), so $\langle v(D_i'), v(S_j') \rangle_s = \delta_{ij}$, $S'$ remains abelian without $-I^{\otimes n}$, and updating all $2n$ rows performs $O(1)$ bit operations per row, totaling $O(n)$ per gate. $\square$

:::

:::`
  },

  'L30-stabilizer-measurement-algorithm': {
    theory: String.raw`### 1. Identifying the Measurement Regime

Measuring the single-qubit Pauli observable $Z_a$ on a stabilizer state $|\psi_S\rangle$ either finds a deterministic $+1$ or $-1$ outcome already fixed by $S$, or produces an unbiased $50/50$ random bit that updates the stabilizer group. Because $Z_a$ has binary vector $x = 0$ and $z = e_a$, its symplectic inner product with any row $i$ reduces to $\langle v_i, v(Z_a) \rangle_s = x_{ia}$: a row anticommutes with $Z_a$ if and only if $x_{ia} = 1$. Throughout the algorithm, outcome bit $b = 0$ represents eigenvalue $+1$ and $b = 1$ represents eigenvalue $-1$.

:::definition Random vs. Deterministic Stabilizer Measurement

Given a valid tableau for stabilizer state $|\psi_S\rangle$ and single-qubit measurement $Z_a$:
- **Case 1 (Random outcome):** there exists at least one stabilizer row $p \in \{1, \dots, n\}$ such that $x_{S_p, a} = 1$ (equivalently, $Z_a$ anticommutes with at least one generator of $S$).
- **Case 2 (Deterministic outcome):** for all $i \in \{1, \dots, n\}$, $x_{S_i, a} = 0$ (equivalently, $Z_a$ commutes with every generator of $S$).

:::

### 2. State Collapse in the Random Case (Case 1)

Suppose Case 1 applies, and pick the first stabilizer index $p$ with $x_{S_p, a} = 1$. Save the signed row $S_p$. For every persistent row $R \notin \{S_p, D_p\}$ whose $x_{R, a} = 1$, replace $R$ by the signed Pauli product $R \cdot S_p$ (multiplying binary vectors modulo $2$ and tracking the exact acquired phase using L19). Then set $D_p \leftarrow S_p^{\text{old}}$, sample an unbiased fair bit $b \in \{0, 1\}$, and set $S_p^{\text{new}} \leftarrow (-1)^b Z_a$. Notice we skip $D_p$ during the clearing step because $D_p$ will immediately be overwritten and could otherwise form an anti-Hermitian temporary product with $S_p$.

:::theorem Exactness of the Case 1 Random Measurement Update

In Case 1, measuring $Z_a$ yields outcomes $b = 0$ ($+1$) and $b = 1$ ($-1$) with probability exactly $1/2$ each, and the updated tableau is valid and uniquely specifies the exact normalized post-measurement state $\frac{I + (-1)^b Z_a}{\sqrt{2}} |\psi_S\rangle$.

:::proof

**Step 1 (Born probabilities equal $1/2$).** Let $\Pi_S = \frac{1}{|S|} \sum_{M \in S} M$ be the projector onto $|\psi_S\rangle$ (L27). Because $S_p \in S$ anticommutes with $Z_a$, we have $S_p^\dagger = S_p$ and $S_p Z_a = -Z_a S_p$, so using $S_p |\psi_S\rangle = |\psi_S\rangle$ gives

$$
\langle \psi_S | Z_a | \psi_S \rangle = \langle \psi_S | S_p Z_a S_p | \psi_S \rangle = -\langle \psi_S | Z_a S_p^2 | \psi_S \rangle = -\langle \psi_S | Z_a | \psi_S \rangle.
$$

Thus $\langle Z_a \rangle = 0$, which forces $\Pr(b = 0) = \langle \psi_S | \frac{I+Z_a}{2} | \psi_S \rangle = \frac{1}{2}$ and $\Pr(b = 1) = \frac{1}{2}$.

**Step 2 (Re-indexed group $S$ and the post-measurement stabilizer group $S'$).** Rewriting the stabilizer group $S$ by multiplying any stabilizer $S_j$ ($j \ne p$) with $x_{S_j, a} = 1$ by $S_p$ changes the generators of $S$ without changing the group $S$ itself. In this modified generating set $\{S_1', \dots, S_n'\}$, every $S_j'$ with $j \ne p$ now has $x_a$-bit $1 \oplus 1 = 0$, so every $S_j'$ ($j \ne p$) commutes with $Z_a$, while $S_p' = S_p$ still anticommutes with $Z_a$. Note also that for two stabilizers $S_j, S_k$ ($j,k \ne p$) both multiplied by $S_p$, their product $(S_j S_p)(S_k S_p) = S_j S_k$ commutes and stays Hermitian, and $-I^{\otimes n} \notin S'_{\le n \setminus \{p\}}$ because those $n-1$ generators still lie in $S$.

Consider the post-measurement state $|\psi'\rangle = \sqrt{2}\, \frac{I + (-1)^b Z_a}{2} |\psi_S\rangle$. Because $[S_j', Z_a] = 0$ for all $j \ne p$ and $S_j' |\psi_S\rangle = |\psi_S\rangle$, we have $S_j' |\psi'\rangle = |\psi'\rangle$; clearly $((-1)^b Z_a)|\psi'\rangle = |\psi'\rangle$ as well. Hence $S^{\text{new}} = \langle \{S_j' : j \ne p\} \cup \{(-1)^b Z_a\} \rangle$ is an abelian group of $n$ independent commuting Hermitian Paulis stabilizing $|\psi'\rangle$ (independence holds because $Z_a$ cannot lie in $\operatorname{span}_{j\ne p} S_j'$ without commuting with $S_p$). Since $-I^{\otimes n}$ cannot stabilize a nonzero unit vector $|\psi'\rangle$, $S^{\text{new}}$ uniquely specifies $|\psi'\rangle$ by L27.

**Step 3 (Verification of destabilizer duality).** Set $D_p^{\text{new}} = S_p$, and for $j \ne p$ set $D_j^{\text{new}} = D_j S_p^{\epsilon_j}$ where $\epsilon_j = \langle v(D_j), v(Z_a) \rangle_s$. Then:
- Since $[S_p, S_k'] = 0$ for all $k \ne p$ and $[S_p, (-1)^b Z_a] \ne 0$, we have $\langle v(D_p^{\text{new}}), v(S_k') \rangle_s = \delta_{pk}$ and $(D_p^{\text{new}})^2 = I$.
- For $j \ne p$, $\langle v(D_j^{\text{new}}), v(S_k') \rangle_s = \langle v(D_j), v(S_k') \rangle_s = \delta_{jk}$ for $k \ne p$ (since $\langle v(D_j), v(S_p) \rangle_s = 0$ and $\langle v(S_p), S_k' \rangle_s = 0$), and for $k = p$, $\langle v(D_j^{\text{new}}), v(Z_a) \rangle_s = \epsilon_j \oplus \epsilon_j \cdot 1 = 0$.
- Also $\langle v(D_j^{\text{new}}), v(D_p^{\text{new}}) \rangle_s = \langle v(D_j), v(S_p) \rangle_s = 0$, and for $j, k \ne p$, $\langle v(D_j^{\text{new}}), v(D_k^{\text{new}}) \rangle_s = 0$ because $\langle v(D_j), v(D_k) \rangle_s = \langle v(D_j), v(S_p) \rangle_s = \langle v(S_p), v(D_k) \rangle_s = 0$.

All canonical symplectic tableau relations hold after the update! $\square$

:::

:::

### 3. State Collapse in the Deterministic Case (Case 2)

If all $n$ stabilizer rows satisfy $x_{S_i, a} = 0$, the projective measurement leaves $|\psi_S\rangle$ completely untouched. To report its deterministic outcome $b \in \{0, 1\}$, we initialize a temporary scratch row to $+I^{\otimes n}$, multiply it sequentially by every signed stabilizer $S_i$ for which the paired destabilizer satisfies $x_{D_i, a} = 1$, and return the scratch row's final sign bit $r_{\text{scratch}}$.

:::theorem Exact Outcome Reconstruction in Case 2

In Case 2, either $+Z_a \in S$ or $-Z_a \in S$. The scratch accumulator produces the exact signed operator $(\pm 1) Z_a \in S$, so its final sign bit $r_{\text{scratch}}$ equals the deterministic outcome $b \in \{0, 1\}$ with probability $1$.

:::proof

Because $[Z_a, S_j] = 0$ ($\langle v(S_j), v(Z_a) \rangle_s = 0$) for all $j = 1, \dots, n$, the completeness theorem of L28 directly yields the unique $\mathbb{F}_2^{2n}$-coordinate expansion

$$
v(Z_a) = \sum_{i=1}^n \langle v(D_i), v(Z_a) \rangle_s \, v(S_i) = \sum_{i : x_{D_i, a} = 1} v(S_i).
$$

Let $P_{\text{scratch}} = \prod_{i : x_{D_i, a} = 1} S_i$ be the exact signed Pauli accumulated in the scratch row. Because each factor $S_i$ belongs to the stabilizer group $S$, $P_{\text{scratch}} \in S$, and by construction its binary symplectic label equals $v(P_{\text{scratch}}) = v(Z_a)$. Two Hermitian Pauli operators in $\mathcal{P}_n$ with the exact same binary symplectic vector can differ at most by a sign $\pm 1$ (L17, L19), so $P_{\text{scratch}} = (-1)^{r_{\text{scratch}}} Z_a \in S$. Since every element of $S$ fixes $|\psi_S\rangle$ with eigenvalue $+1$, we have

$$
(-1)^{r_{\text{scratch}}} Z_a |\psi_S\rangle = |\psi_S\rangle \implies Z_a |\psi_S\rangle = (-1)^{r_{\text{scratch}}} |\psi_S\rangle.
$$

Thus $|\psi_S\rangle$ is already an eigenstate of $Z_a$ with eigenvalue $(-1)^{r_{\text{scratch}}}$, and measuring $Z_a$ returns $b = r_{\text{scratch}}$ with probability $1$. $\square$

:::

:::`
  },

  'L31-gottesman-knill-theorem': {
    theory: String.raw`### 1. Statement of the Gottesman-Knill Theorem

Even though stabilizer circuits routinely prepare maximally entangled multi-qubit states across every bipartition, restricting gates to Cliffords and measurements to Pauli observables avoids the exponential $O(2^n)$ statevector barrier completely.

:::definition Stabilizer Circuit Class

A quantum computation is an **adaptive stabilizer circuit** on $n$ qubits if:
1. All qubits begin in the computational basis product state $|0\rangle^{\otimes n}$ (or any fixed stabilizer state).
2. Operations consist of $g$ elementary Clifford gates ($H$, $S$, $\mathrm{CNOT}$) and $m$ single-qubit or multi-qubit Pauli measurements (possibly chosen adaptively using classical polynomial-time logic conditioned on earlier measurement outcomes).

:::

:::theorem The Gottesman–Knill Theorem

Any adaptive stabilizer circuit on $n$ qubits comprising $g$ elementary Clifford gates and $m$ single-qubit $Z$ measurements (or multi-qubit Pauli measurements reduced to single-qubit $Z$ via $O(n)$ Cliffords) can be sampled from its exact quantum output distribution on a classical probabilistic computer in $O(gn + mn^2)$ bit operations and $O(n^2)$ workspace bits.

:::proof

We establish both correctness of the sampled joint distribution and the explicit bit-complexity bound by chaining together L28, L29, and L30 inductively across the circuit timeline $t = 0, 1, \dots, T$.

**Step 1 (Initialization).** At $t = 0$, the state $|0\rangle^{\otimes n}$ is encoded exactly in the canonical tableau $T_0 \in \mathbb{F}_2^{2n \times (2n+1)}$ from L28, occupying $2n(2n+1) = O(n^2)$ bits and taking $O(n^2)$ time to initialize.

**Step 2 (Inductive step over gates and measurements).** Assume inductively that after step $t-1$, the classical simulator holds a valid tableau representing the exact conditional post-measurement state $|\psi_{t-1}\rangle$ conditioned on all prior measurement outcomes $(b_1, \dots, b_r)$.
- If operation $t$ is an elementary Clifford gate $G \in \{H_a, S_a, \mathrm{CNOT}_{a \to b}\}$, applying the $2n$ row updates of L29 yields a valid tableau for $G |\psi_{t-1}\rangle$ in $O(n)$ bit operations.
- If operation $t$ is a single-qubit $Z_a$ measurement (an arbitrary $n$-qubit Pauli measurement $P$ reduces to single-qubit $Z_1$ by conjugating with at most $O(n)$ local Cliffords ($H$, $S$) and $\mathrm{CNOT}$s using the conjugation rules of L22 and L29, then undoing those gates afterward), the measurement algorithm of L30 performs:
  1. Scan column $x_a$ across the $n$ stabilizer rows in $O(n)$ time.
  2. In Case 1 (random), find pivot $p$, multiply at most $2n-2$ rows of length $2n+1$ bits using L19 phase arithmetic ($O(n)$ bit operations per row multiplication, totaling $O(n^2)$ bit operations), draw one unbiased random bit $b$, and update $D_p, S_p$ to the exact conditional post-measurement tableau with exact probability $1/2$.
  3. In Case 2 (deterministic), multiply at most $n$ stabilizer rows of length $2n+1$ into the scratch row in $O(n^2)$ bit operations to output the exact deterministic outcome $b$ with probability $1$ while keeping the tableau unchanged.
  By the chain rule of conditional probability (since each step produces the exact Born probability conditioned on the preceding outcomes, and classical adaptive gate choices depend deterministically or efficiently on those already-sampled bits), the generated tuple $(b_1, \dots, b_m)$ follows the exact joint Born distribution of the quantum circuit.

**Step 3 (Total time bound).** Summing over $g$ elementary Clifford gates and $m$ measurements gives total bit-operation count $O(n^2 + g n + m n^2) = O(g n + m n^2)$ (assuming at least one gate or $O(n^2)$ initialization). $\square$

:::

:::

### 2. Physical and Computational Implications

A dense tableau uses $O(n^2)$ bits (and an improved packed representation still runs in $O(gn + mn^2)$ worst-case bit operations, while actual runtime depends on circuit structure, arithmetic layout, and hardware). Crucially, Gottesman–Knill proves that **entanglement alone is not sufficient for exponential quantum speedup**: across any nontrivial bipartition $A \mid B$ of the $n$-qubit GHZ state $\frac{1}{\sqrt{2}}(|0\rangle^{\otimes n} + |1\rangle^{\otimes n})$, the reduced state has two nonzero eigenvalues $\frac{1}{2}, \frac{1}{2}$, giving maximal bipartite Schmidt rank across $2^{n-1}$ cuts inside a state whose entire circuit simulates classically in quadratic time.`
  },

  'L32-magic-states-pauli-based-computation': {
    theory: String.raw`### Prepare and measure the ancilla

Because Clifford gates and stabilizer measurements remain efficiently simulable by Gottesman–Knill (L31), universal quantum computation (L14) requires a non-Clifford element such as the $T = \operatorname{diag}(1, e^{i\pi/4})$ gate. State injection implements $T$ without applying a non-Clifford gate directly inside the circuit by consuming a prepared non-stabilizer **magic state** $|A\rangle = T|+\rangle = \frac{1}{\sqrt{2}}(|0\rangle + e^{i\pi/4}|1\rangle)$ using only a $\mathrm{CNOT}$, a $Z$-basis measurement, and a classically conditioned $S$ Clifford correction.

:::definition Magic State and $T$-Injection Gadget

The **magic state** for the $T = \operatorname{diag}(1, e^{i\pi/4})$ gate is $|A\rangle = T|+\rangle = \frac{1}{\sqrt{2}}(|0\rangle + e^{i\pi/4}|1\rangle)$. The **$T$-injection gadget** acting on an arbitrary data qubit $|\psi\rangle = a|0\rangle + b|1\rangle$ prepares an ancilla in $|A\rangle$, applies $\mathrm{CNOT}_{\text{data} \to \text{ancilla}}$, measures the ancilla in the computational ($Z$) basis with outcome $m \in \{0, 1\}$, and applies $S^m$ to the data qubit.

:::

:::theorem Correctness and Equal Branch Probabilities of $T$-Gate Injection

On any input state $|\psi\rangle = a|0\rangle + b|1\rangle$ ($|a|^2 + |b|^2 = 1$), the $T$-injection gadget yields ancilla outcomes $m = 0$ and $m = 1$ with probability $1/2$ each, and in both branches produces the exact target state $T|\psi\rangle$ (up to global phase $e^{i\pi/4}$ in the $m=1$ branch).

:::proof

Let the data qubit be in state $|\psi\rangle_1 = a|0\rangle + b|1\rangle$ and the ancilla qubit be in $|A\rangle_2 = \frac{1}{\sqrt{2}}(|0\rangle + e^{i\pi/4}|1\rangle)$. Their joint product state before $\mathrm{CNOT}_{1 \to 2}$ is

$$
|\psi\rangle_1 \otimes |A\rangle_2 = \frac{1}{\sqrt{2}}\left(a|00\rangle + a e^{i\pi/4}|01\rangle + b|10\rangle + b e^{i\pi/4}|11\rangle\right).
$$

Applying $\mathrm{CNOT}_{1 \to 2}$ flips the second qubit whenever the first qubit is $|1\rangle$:

$$
\mathrm{CNOT}_{1 \to 2}(|\psi\rangle_1 \otimes |A\rangle_2) = \frac{1}{\sqrt{2}}\left(a|00\rangle + a e^{i\pi/4}|01\rangle + b|11\rangle + b e^{i\pi/4}|10\rangle\right).
$$

Grouping terms by the ancilla computational basis states $|0\rangle_2$ and $|1\rangle_2$ gives

$$
\frac{1}{\sqrt{2}}\left(a|0\rangle + e^{i\pi/4} b|1\rangle\right)_1 \otimes |0\rangle_2 + \frac{1}{\sqrt{2}}\left(e^{i\pi/4} a|0\rangle + b|1\rangle\right)_1 \otimes |1\rangle_2.
$$

Taking the squared norm of each unnormalized branch yields probability $\frac{1}{2}(|a|^2 + |b|^2) = \frac{1}{2}$ for both $m = 0$ and $m = 1$:
- **Branch $m = 0$:** normalizing by $\sqrt{2}$ leaves $a|0\rangle + e^{i\pi/4}b|1\rangle = T|\psi\rangle$; no correction ($S^0 = I$) is applied.
- **Branch $m = 1$:** normalizing leaves $e^{i\pi/4}a|0\rangle + b|1\rangle = e^{i\pi/4}(a|0\rangle + e^{-i\pi/4}b|1\rangle) = e^{i\pi/4} T^\dagger |\psi\rangle$. Applying the conditional Clifford phase gate $S = \operatorname{diag}(1, i) = \operatorname{diag}(1, e^{i\pi/2}) = T^2$ yields $S(e^{i\pi/4} T^\dagger |\psi\rangle) = e^{i\pi/4} (T^2 T^\dagger) |\psi\rangle = e^{i\pi/4} T|\psi\rangle$, matching $T|\psi\rangle$ identically up to the unobservable global phase $e^{i\pi/4}$. $\square$

:::

:::

### Count the resource that was consumed

Note that $\mathrm{CNOT}$, $Z$ measurement, and conditional $S$ are all stabilizer operations; the non-Clifford rotation resided entirely in the prepared ancilla $|A\rangle$. Indeed, $T X T^\dagger = \frac{X + Y}{\sqrt{2}} \notin \mathcal{P}_1$, confirming that $T \notin \mathcal{C}_1$. In fault-tolerant architectures, magic-state distillation uses noisy Clifford circuits to purify multiple noisy copies of $|A\rangle$ into fewer higher-fidelity magic states within the threshold regime.

### Pauli-Based Computation (PBC)

Replacing every $T$ gate in a universal Clifford+$T$ circuit by a $T$-injection gadget moves all non-Clifford operations into an initial tensor product $|A\rangle^{\otimes t}$ of magic ancillas.

:::theorem Equivalence of Clifford+$T$ Circuits to Pauli-Based Computation

Every $n$-qubit Clifford+$T$ circuit initialized in $|0\rangle^{\otimes n}$ containing $t$ $T$-gates compiles identically into a classical-adaptive sequence of at most $t$ commuting multi-qubit Pauli measurements acting solely on the $t$-qubit magic resource state $|A\rangle^{\otimes t}$ (with output bits computed classically in polynomial time).

:::proof

Replace each of the $t$ occurrences of $T$ by a $T$-injection gadget consuming a magic ancilla in $|A\rangle$. Now every gate acting after initialization $|0\rangle^{\otimes n} \otimes |A\rangle^{\otimes t}$ is either a Clifford gate ($H, S, \mathrm{CNOT}$), a Pauli-$Z$ measurement on one ancilla, or a final computational-basis readout.

By the normalizer definition of $\mathcal{C}_{n+t}$ (L21) and the explicit conjugation rules of L22, commuting any Clifford frame $C$ past a Pauli observable $Z_k$ replaces $Z_k$ with the signed multi-qubit Pauli $P_k = C^\dagger Z_k C \in \mathcal{P}_{n+t}$. Starting from the end of the circuit and tracking the cumulative Clifford frame $C_k$ forward (absorbing conditional $S^m$ corrections into $C_k$ depending on prior bits $m$), every measurement $Z_k$ transforms into an adaptive multi-qubit Pauli measurement $P_k$ applied directly to $|0\rangle^{\otimes n} \otimes |A\rangle^{\otimes t}$. Because the first $n$ qubits start in $|0\rangle^{\otimes n}$ (stabilized by $Z_1, \dots, Z_n$), the deterministic projection and Case 1/2 elimination steps of L30 eliminate the $n$ stabilizer wires identically in polynomial classical time, leaving at most $t$ mutually commuting, adaptive Pauli measurements strictly on the $t$ magic qubits $|A\rangle^{\otimes t}$. $\square$

:::

:::`
  },

  'L33-program-ir-routes': {
    theory: String.raw`### 1. Quantum Intermediate Representation (IR)

Separating circuit description from execution lets a simulation router inspect the operations and requested outputs of a program before allocating memory or choosing an execution engine.

:::definition Quantum Intermediate Representation (IR)

A **quantum program IR** is a validated tuple $(\mathcal{W}, \mathcal{O}, \mathcal{R})$ consisting of a wire declaration $\mathcal{W} = \{0, \dots, n-1\}$, an ordered sequence of typed instructions $\mathcal{O} = (o_1, \dots, o_L)$ (unitary gates, measurements, resets, and classical feed-forward conditions), and a requested output specification $\mathcal{R}$ (such as joint measurement shots, single amplitudes, or expectation values).

:::

### 2. Multi-Engine Simulation Routing

Before invoking a simulator, the router evaluates eligibility (whether every operation and requested output is supported) and estimates memory and runtime bounds.

:::theorem Memory Separation Between Dense Statevectors and Stabilizer Tableaux

For an $n$-qubit circuit, storing a dense complex double-precision (complex128, $16$ bytes per entry) statevector requires $16 \cdot 2^n$ bytes of memory, whereas an Aaronson–Gottesman stabilizer tableau requires $2n(2n+1)$ bits ($\lceil n(2n+1)/4 \rceil$ bytes). Consequently, for every $n \ge 12$, the tableau uses strictly less memory than the dense statevector, and for $n \ge 40$ a dense statevector exceeds $16\,\mathrm{TiB}$ while the tableau occupies less than $1\,\mathrm{KiB}$.

:::proof

Each amplitude in a $2^n$-dimensional complex vector $|\psi\rangle \in (\mathbb{C}^2)^{\otimes n}$ consists of two IEEE-754 binary64 floating-point numbers ($8$ bytes each, totaling $16$ bytes), giving exact payload $M_{\text{sv}}(n) = 16 \cdot 2^n$ bytes. By L28, an $n$-qubit stabilizer tableau stores $2n$ rows of $2n+1$ bits each, giving $2n(2n+1)$ bits $= \frac{n(2n+1)}{4}$ bytes (ignoring word-alignment padding). Comparing $M_{\text{sv}}(n)$ with $M_{\text{tab}}(n) = n(2n+1)/4$: at $n = 12$, $M_{\text{sv}}(12) = 16 \cdot 4096 = 65{,}536$ bytes whereas $M_{\text{tab}}(12) = 12 \cdot 25 / 4 = 75$ bytes; for $n \ge 12$, $2^n$ doubles at each increment of $n$ whereas $n(2n+1)$ grows by factor $\frac{(n+1)(2n+3)}{n(2n+1)} < 2$, so by induction $M_{\text{tab}}(n) < M_{\text{sv}}(n)$ strictly for all $n \ge 12$. At $n = 40$, $16 \cdot 2^{40} = 16 \cdot (2^{10})^4 = 16\,\mathrm{TiB}$, while $M_{\text{tab}}(40) = 40 \cdot 81 / 4 = 810$ bytes $< 1\,\mathrm{KiB}$. $\square$

:::

:::

:::theorem Correctness of Eligibility-First Simulation Routing

If a simulation router rejects any backend whose supported operation set or output contract omits an instruction in $(\mathcal{O}, \mathcal{R})$ or whose memory estimate exceeds available RAM, and selects among remaining eligible backends (tableau for Clifford-only shots, stabilizer decomposition for small $t$ when supported, tensor contraction for bounded bond/treewidth, or dense statevector when memory allows), then any selected backend preserves the exact mathematical semantics of $(\mathcal{O}, \mathcal{R})$.

:::proof

Eligibility filtering acts as a guard condition verifying two invariants: (i) every instruction $o_j \in \mathcal{O}$ belongs to the backend's certified gate/noise alphabet (so Gottesman–Knill L31 applies to tableau routing when $t = 0$ and stabilizer inputs hold, while universal gates require exact dense amplitudes, stabilizer rank sums, or tensor networks), and (ii) the requested output $\mathcal{R}$ is computable by that backend's semantics (for example, tableau backends compute Born samples and Pauli expectations efficiently, whereas dense vectors expose arbitrary computational amplitudes). Because each backend implements an exact (or user-bounded tolerance) realization on its certified domain, restricting selection to eligible resource-feasible engines guarantees semantic equivalence, or cleanly reports infeasibility when no backend satisfies both constraints. $\square$

:::

:::`
  },

  'L34-pauli-frame-batched-sampling': {
    theory: String.raw`### 1. The Pauli Frame Concept

Simulating noisy Clifford circuits for fault-tolerant error correction often requires millions of independent Monte Carlo shots. Instead of re-running a full $O(n^2)$ tableau per shot, Pauli frame tracking runs one noiseless reference tableau once to record a single reference trajectory, and tracks only the $n$-qubit Pauli difference (**Pauli frame**) $F$ between each noisy shot and the reference trajectory via bitwise SIMD operations across batches of shots.

:::definition Pauli Frame

Let $|\psi_{\text{ref}}\rangle$ be a noiseless stabilizer reference state at circuit layer $t$. A **Pauli frame** for a given shot is an $n$-qubit unsigned binary vector $F_t = (x^{(t)}, z^{(t)}) \in \mathbb{F}_2^{2n}$ representing a projective Pauli operator $P(F_t)$ relating that shot's conditional state (up to global phase) to the reference state: $|\psi_{\text{shot}, t}\rangle \propto P(F_t) |\psi_{\text{ref}, t}\rangle$.

:::

### 2. Deferring Gate Conjugation

Wait-until-measurement deferral lets us track $P(F_t)$ through arbitrary Clifford gates by conjugating $F_t$ using only the unsigned binary symplectic rules of L22 and L29 (discarding phase bits, because global phases cannot shift Born probabilities!). At a Pauli fault $E_t$, we simply XOR its label into $F_t$.

:::theorem Exactness of Pauli Frame Propagation Under Noisy Clifford Circuits

Consider a Clifford circuit interleaved with sampled Pauli errors $E_t \in \mathcal{P}_n$ and $Z_a$ measurements. Let $|\psi_{\text{ref}}\rangle$ track one ideal execution with recorded reference measurement bits $m_k^{\text{ref}}$. Updating the frame by $F \leftarrow F \oplus e(E_t)$ at each fault, by $F \leftarrow \Phi(G)(F)$ at each Clifford $G$, and flipping/aligning at each $Z_a$ measurement as follows:
- If the reference measurement is deterministic, output $b_k = m_k^{\text{ref}} \oplus x_{F, a}$.
- If the reference measurement is random, sample an independent fair bit $b_k \in \{0, 1\}$, output $b_k$, and if $b_k \ne m_k^{\text{ref}} \oplus x_{F, a}$, XOR the old reference pivot stabilizer label $v(S_{p,k}^{\text{old}})$ into $F$.

Then the resulting shot sample $(b_1, \dots, b_m)$ follows the exact Born distribution of the noisy circuit, and each gate update takes $O(1)$ word operations per batch of $W$ packed shots.

:::proof

We maintain the invariant that before step $t$, conditioned on sampled faults and outcomes $(b_1, \dots, b_{k-1})$, the true noisy shot state equals $P(F_t) |\psi_{\text{ref}, t}\rangle$ up to global phase. At $t = 0$, $F_0 = 0$ satisfies $I|\psi_{\text{ref},0}\rangle = |\psi_{\text{ref},0}\rangle$.

**1. Pauli faults and Clifford gates.** Inserting a sampled Pauli fault $E_t$ transforms $P(F)|\psi_{\text{ref}}\rangle \mapsto E_t P(F) |\psi_{\text{ref}}\rangle \propto P(F \oplus e(E_t)) |\psi_{\text{ref}}\rangle$, preserving the invariant. Applying an elementary Clifford gate $G$ yields $G P(F) |\psi_{\text{ref}}\rangle = (G P(F) G^\dagger) G |\psi_{\text{ref}}\rangle \propto P(\Phi(G)(F)) |\psi_{\text{ref}}'\rangle$ by the normalizer property (L21) and binary tableau conjugation (L29).

**2. Deterministic measurement.** Before $Z_a$, the shot state is $P(F) |\psi_{\text{ref}}\rangle$. Because $P(F) Z_a P(F)^\dagger = (-1)^{x_{F, a}} Z_a$ (L18), we have

$$
Z_a \bigl(P(F) |\psi_{\text{ref}}\rangle\bigr) = P(F) (-1)^{x_{F, a}} Z_a |\psi_{\text{ref}}\rangle = (-1)^{x_{F, a} \oplus m_k^{\text{ref}}} \bigl(P(F) |\psi_{\text{ref}}\rangle\bigr).
$$

Hence measuring $Z_a$ on the noisy shot gives $b_k = m_k^{\text{ref}} \oplus x_{F,a}$ deterministically and leaves the post-measurement invariant intact.

**3. Random measurement.** Suppose $Z_a$ anticommutes with the reference pivot $S_p^{\text{old}} \in S_{\text{ref}}$ and the reference trajectory recorded branch $m_k^{\text{ref}}$ (yielding post-reference state $\propto (I + (-1)^{m_k^{\text{ref}}} Z_a)|\psi_{\text{ref}}\rangle$). Since $P(F)$ conjugates $Z_a$ to $(-1)^{x_{F, a}} Z_a$, measuring $Z_a$ on $P(F)|\psi_{\text{ref}}\rangle$ still yields both outcomes with probability $1/2$ each! Projection onto outcome $b_k$ produces

$$
\Pi_{b_k} P(F) |\psi_{\text{ref}}\rangle = P(F) \frac{I + (-1)^{b_k \oplus x_{F,a}} Z_a}{2} |\psi_{\text{ref}}\rangle.
$$

If $b_k \oplus x_{F, a} = m_k^{\text{ref}}$ (i.e., $b_k = m_k^{\text{ref}} \oplus x_{F, a}$), this already matches $P(F) |\psi_{\text{ref}}'\rangle$. Otherwise ($b_k \oplus x_{F, a} = 1 \oplus m_k^{\text{ref}}$), recall that $S_p^{\text{old}}$ stabilizes $|\psi_{\text{ref}}\rangle$ while anticommuting with $Z_a$, so multiplying on the left inside by $S_p^{\text{old}}$ flips the sign of $Z_a$:

$$
P(F) \frac{I - (-1)^{m_k^{\text{ref}}} Z_a}{2} |\psi_{\text{ref}}\rangle = P(F) S_p^{\text{old}} \frac{I + (-1)^{m_k^{\text{ref}}} Z_a}{2} |\psi_{\text{ref}}\rangle \propto P\bigl(F \oplus v(S_p^{\text{old}})\bigr) |\psi_{\text{ref}}'\rangle.
$$

Thus XORing $v(S_p^{\text{old}})$ into $F$ preserves the invariant identically across every random measurement branch! $\square$

:::

:::

### 3. Batched Multi-Shot SIMD Parallelism

Packing $W$ shots side-by-side into $W$-bit machine words ($W = 64$ or $256$) lets each CNOT frame update execute across all $W$ shots via one single bitwise XOR ($x_b \leftarrow x_b \oplus x_a;\; z_a \leftarrow z_a \oplus z_b$). In the equivalent randomized-reset formulation (used in Stim, section 2.3), resetting wire $a$ clears $x_{F, a} \leftarrow 0$ and sets $z_{F, a}$ to a uniformly random bit, so no reference-branch alignment is needed on non-deterministic measurements and every $Z_a$ readout simply outputs $m_k^{\text{ref}} \oplus x_{F, a}$ (re-randomizing $z_{F, a}$ after non-reset measurements when followed by $H_a$ or gates reading $z_{F, a}$).`
  },

  'L35-circuit-peephole-rewrites': {
    theory: String.raw`### 1. The Peephole Optimization Principle

Automated circuit compilers often emit consecutive gates that cancel or merge algebraically. Peephole optimization slides a small local window over the circuit DAG and replaces matched patterns with strictly fewer or cheaper equivalents while preserving the global unitary action up to scalar phase.

:::definition Projective Circuit Equivalence and Local Peephole Rewrite

Two gate sequences $A$ and $B$ acting on $n$ qubits are **projectively equivalent**, written $A \equiv B$, if there exists a phase $\theta \in \mathbb{R}$ such that $A = e^{i\theta} B$. A **peephole rewrite rule** $G_1 \cdots G_k \to G_1' \cdots G_m'$ is **sound** if $G_1 \cdots G_k \equiv G_1' \cdots G_m'$ (exactly equal when $\theta = 0 \pmod{2\pi}$) and reduces gate count, two-qubit depth, or $T$-count.

:::

### 2. Common Peephole Rewrite Rules

Standard peephole rewrites combine self-inverse involutions ($H^2 = I$, $X^2 = I$, $Y^2 = I$, $Z^2 = I$, $\mathrm{CNOT}^2 = I$), diagonal phase mergers ($S^2 = Z$, $T^2 = S$, $T^\dagger T = I$), and commutation push-throughs ($Z_c \mathrm{CNOT}_{c \to t} = \mathrm{CNOT}_{c \to t} Z_c$, $X_t \mathrm{CNOT}_{c \to t} = \mathrm{CNOT}_{c \to t} X_t$, plus non-trivial rules such as $X T X = e^{i\pi/4} T^\dagger$) justified directly by L22 and L14.

:::theorem Soundness of Involutive, Phase-Merging, and Commutation Rewrites

All single-qubit involutions ($H^2 = X^2 = Y^2 = Z^2 = I$), the controlled-NOT involution ($\mathrm{CNOT}_{c \to t}^2 = I$), the phase-stack identities ($T^2 = S$, $S^2 = Z$, $S Z = S^\dagger$, $X T X = e^{i\pi/4} T^\dagger$), and the CNOT push-through identities ($Z_c \mathrm{CNOT}_{c \to t} = \mathrm{CNOT}_{c \to t} Z_c$ and $X_t \mathrm{CNOT}_{c \to t} = \mathrm{CNOT}_{c \to t} X_t$) hold identically as $2^n \times 2^n$ unitary matrix equations.

:::proof

By linearity over the computational basis (L11–L12), two unitaries agree identically iff they produce the exact same action on every computational basis state $|a, b\rangle$.

**1. Single-qubit involutions and phase stack.** On basis vector $|q\rangle$ ($q \in \{0, 1\}$):
- $T|q\rangle = e^{i\pi q / 4}|q\rangle \implies T^2|q\rangle = e^{i\pi q / 2}|q\rangle = i^q |q\rangle = S|q\rangle$, and $S^2|q\rangle = (-1)^q|q\rangle = Z|q\rangle$, so $SZ|q\rangle = (-i)^q |q\rangle = S^\dagger|q\rangle$.
- $H = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ is Hermitian and unitary ($H^\dagger = H$ and $H^\dagger H = I$), hence $H^2 = I$; likewise $X, Y, Z$ are Hermitian and unitary, so $X^2 = Y^2 = Z^2 = I$.
- For $X T X$: $X T X |0\rangle = X T |1\rangle = e^{i\pi/4} X |1\rangle = e^{i\pi/4} |0\rangle$, while $X T X |1\rangle = X T |0\rangle = X |0\rangle = |1\rangle = e^{i\pi/4} e^{-i\pi/4} |1\rangle$. Hence $X T X = \operatorname{diag}(e^{i\pi/4}, 1) = e^{i\pi/4} \operatorname{diag}(1, e^{-i\pi/4}) = e^{i\pi/4} T^\dagger$.

**2. $\mathrm{CNOT}$ involution and push-throughs.** On two-qubit basis state $|c, t\rangle$ with $c, t \in \{0, 1\}$:
- $\mathrm{CNOT}_{1 \to 2}^2 |c, t\rangle = \mathrm{CNOT}_{1 \to 2} |c, t \oplus c\rangle = |c, t \oplus c \oplus c\rangle = |c, t\rangle$.
- For $Z_1$ and $\mathrm{CNOT}_{1 \to 2}$: $Z_1 \mathrm{CNOT}_{1 \to 2} |c, t\rangle = (-1)^c |c, t \oplus c\rangle = \mathrm{CNOT}_{1 \to 2} \bigl((-1)^c |c, t\rangle\bigr) = \mathrm{CNOT}_{1 \to 2} Z_1 |c, t\rangle$.
- For $X_2$ and $\mathrm{CNOT}_{1 \to 2}$: $X_2 \mathrm{CNOT}_{1 \to 2} |c, t\rangle = |c, (t \oplus c) \oplus 1\rangle = |c, (t \oplus 1) \oplus c\rangle = \mathrm{CNOT}_{1 \to 2} X_2 |c, t\rangle$.

By tensor-product independence on idle qubits, each identity lifts to arbitrary $n$-qubit circuits. $\square$

:::

:::

### 3. Asymptotic Depth Reduction

By pushing $Z$ gates past control wires and $X$ gates past target wires (or commuting diagonal rotations across commuting controls), peephole passes expose hidden inverse pairs and shrink local subcircuit width and $T$-count without altering circuit semantics; global depth reductions remain bounded by hardware routing topology and non-commuting barriers.`
  },

  'L36-ket-networks-path-sums': {
    theory: String.raw`### 1. Slicing and memory

Storing a full $n$-qubit dense statevector in complex double precision uses $16 \cdot 2^n$ bytes (about $16\,\mathrm{TiB}$ at $n = 40$). Fixing $k$ high-order qubit bits partitions the state into $2^k$ disjoint **slices** of $2^{n-k}$ amplitudes each, reducing active RAM per slice at the cost that multi-qubit gates touching a sliced wire must pair or synchronize two slices.

### 2. Tensor networks

Viewed graphically, an $n$-qubit quantum state is an order-$n$ tensor, and each $r$-qubit gate is a rank-$2r$ tensor with $r$ input indices and $r$ output indices. Contracting shared wire indices computes reduced amplitudes or expectation values without instantiating the full $2^n$ vector whenever intermediate contraction cuts have small bond dimension (concrete bounded-bond representations are developed in L66).

:::definition Slicing Partition and Discrete Feynman Path Sum

For a circuit $U = U_m U_{m-1} \cdots U_1$ of $m$ unitary layers acting on $(\mathbb{C}^2)^{\otimes n}$, partitioning $n$ qubits into $k$ fixed prefix bits $p \in \{0, 1\}^k$ and $n-k$ active suffix bits $s \in \{0, 1\}^{n-k}$ restricts the statevector to **slice** $\psi_p(s) = \langle p, s | U | 0^n \rangle$. The **discrete Feynman path sum** for transition $\langle x_{\text{out}} | U | x_{\text{in}} \rangle$ sums the product of gate transition matrix elements over all intermediate bitstrings $(x_1, \dots, x_{m-1}) \in (\{0, 1\}^n)^{m-1}$.

:::

### 3. Feynman Path Sums for Single Amplitudes

Computing one individual output amplitude $\langle x_{\text{out}} | U | x_{\text{in}} \rangle$ reduces storage from $O(2^n)$ memory down to $O(mn)$ working space by recursively evaluating a sum over computational-basis paths.

:::theorem Exactness and Polynomial-Space Property of Feynman Path Sums

For any sequence of $m$ unitary gate layers $U = U_m \cdots U_1$ on $n$ qubits and any computational basis states $|x_{\text{in}}\rangle, |x_{\text{out}}\rangle \in \{0, 1\}^n$,

$$
\langle x_{\text{out}} | U | x_{\text{in}} \rangle = \sum_{x_1, \dots, x_{m-1} \in \{0, 1\}^n} \prod_{k=1}^{m} \langle x_k | U_k | x_{k-1} \rangle
$$

where $x_0 = x_{\text{in}}$ and $x_m = x_{\text{out}}$. Evaluating this sum recursively requires only $O(mn)$ working space (plus arithmetic precision bits).

:::proof

We prove the formula by induction on $m \ge 1$ using completeness of the computational orthonormal basis $\{ |x\rangle : x \in \{0, 1\}^n \}$ of $(\mathbb{C}^2)^{\otimes n}$ (L09, L12), namely

$$
I_{2^n} = \sum_{x \in \{0, 1\}^n} |x\rangle \langle x|.
$$

**Base case ($m = 1$).** There are zero intermediate summations ($m - 1 = 0$), and the right-hand side is simply $\langle x_1 | U_1 | x_0 \rangle = \langle x_{\text{out}} | U_1 | x_{\text{in}} \rangle$.

**Inductive step.** Assume the identity holds for any product of $m-1$ layers $V = U_{m-1} \cdots U_1$. Inserting one resolution of identity $I_{2^n} = \sum_{x_{m-1} \in \{0,1\}^n} |x_{m-1}\rangle\langle x_{m-1}|$ between $U_m$ and $V$ gives

$$
\langle x_m | U_m V | x_0 \rangle = \sum_{x_{m-1} \in \{0, 1\}^n} \langle x_m | U_m | x_{m-1} \rangle \langle x_{m-1} | V | x_0 \rangle.
$$

Substituting the inductive hypothesis for $\langle x_{m-1} | V | x_0 \rangle$ and pulling $\langle x_m | U_m | x_{m-1} \rangle$ inside the finite sum yields

$$
\langle x_m | U_m \cdots U_1 | x_0 \rangle = \sum_{x_{m-1} \in \{0,1\}^n} \sum_{x_1, \dots, x_{m-2} \in \{0,1\}^n} \langle x_m | U_m | x_{m-1} \rangle \prod_{k=1}^{m-1} \langle x_k | U_k | x_{k-1} \rangle,
$$

which equals the claimed $m$-layer path sum. Furthermore, in depth-first traversal of the recursion tree of depth $m-1$, only the active path $(x_0, x_1, \dots, x_m)$ and running product ($O(m)$ complex scalars and $O(mn)$ string bits, or even fewer nonzero branches when single/two-qubit gates only branch on $1$ or $2$ bits) reside on the call stack simultaneously, keeping space polynomial in $m$ and $n$. $\square$

:::

:::`
  }
};
