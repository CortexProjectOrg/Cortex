import type { EditionNineContentUpgrade } from './types';

export const EDITION_NINE_BATCH_10: Record<string, EditionNineContentUpgrade> = {
  'L105-bqp-circuit-complexity': {
    lemmaSection: String.raw`### Supporting Lemma: Complex-to-Real Amplitude Embedding

Theorem 2 compiles any uniform $\mathrm{BQP}$ circuit into the real gate set $\{H, \mathrm{Toffoli}, X\}$ by representing complex amplitudes on an auxiliary sign qubit $\alpha|0\rangle_c + \beta|1\rangle_c$. The following self-contained lemma proves that this complex-to-real encoding is an exact $\mathbb{R}$-linear isometry intertwining every unitary gate with a real orthogonal gate on one additional qubit while preserving computational-basis measurement probabilities.

:::lemma Complex-to-Real Amplitude Embedding

Let $\Phi : \mathbb{C}^{2^w} \to \mathbb{R}^{2^{w+1}} \subseteq \mathbb{C}^{2^{w+1}}$ be the map sending any $w$-qubit state $|\psi\rangle = \sum_{z \in \{0,1\}^w} (\alpha_z + i\beta_z)|z\rangle$ ($\alpha_z, \beta_z \in \mathbb{R}$) to

$$
\Phi(|\psi\rangle) = \sum_{z \in \{0,1\}^w} |z\rangle \otimes (\alpha_z |0\rangle_c + \beta_z |1\rangle_c) = |u\rangle \otimes |0\rangle_c + |v\rangle \otimes |1\rangle_c,
$$

where $|u\rangle = \sum_z \alpha_z |z\rangle$ and $|v\rangle = \sum_z \beta_z |z\rangle$ are real vectors in $\mathbb{R}^{2^w}$. Define the real $90^\circ$ rotation $J_c = |1\rangle\langle 0|_c - |0\rangle\langle 1|_c = X_c Z_c$ on the auxiliary sign qubit $c$. Then:

1. $\Phi$ is $\mathbb{R}$-linear and norm-preserving: $\|\Phi(|\psi\rangle)\|_2 = \||\psi\rangle\|_2$.
2. For any unitary operator $U = A + iB$ on $\mathbb{C}^{2^w}$ with real matrices $A, B \in \mathbb{R}^{2^w \times 2^w}$, the real operator $\widetilde{U} = A \otimes I_c + B \otimes J_c$ is orthogonal ($\widetilde{U}^T \widetilde{U} = I \otimes I_c$) and satisfies $\widetilde{U}\Phi(|\psi\rangle) = \Phi(U|\psi\rangle)$ for every $|\psi\rangle \in \mathbb{C}^{2^w}$.
3. For any sequence of unitaries $U = U_m \cdots U_1$ applied to a computational-basis input $|x, 0^{w-n}\rangle$, the real circuit $\widetilde{U}_m \cdots \widetilde{U}_1$ acting on $|x, 0^{w-n}\rangle \otimes |0\rangle_c$ produces $\Phi(U|x, 0^{w-n}\rangle)$ and yields the exact same computational-basis measurement probabilities on the main $w$-qubit register (and in particular on the first output qubit).

:::proof

**1. Isometry.** By definition, $\Phi(c_1 |\psi_1\rangle + c_2 |\psi_2\rangle) = c_1 \Phi(|\psi_1\rangle) + c_2 \Phi(|\psi_2\rangle)$ for all $c_1, c_2 \in \mathbb{R}$ because taking real and imaginary parts of coordinates is $\mathbb{R}$-linear. Since $|z, 0\rangle$ and $|z, 1\rangle$ ($z \in \{0,1\}^w$) form an orthonormal basis of $\mathbb{C}^{2^{w+1}}$, Parseval's identity gives

$$
\|\Phi(|\psi\rangle)\|_2^2 = \sum_{z \in \{0,1\}^w} (\alpha_z^2 + \beta_z^2) = \sum_{z \in \{0,1\}^w} |\alpha_z + i\beta_z|^2 = \||\psi\rangle\|_2^2.
$$

**2. Orthogonality and intertwining.** Unitarity of $U = A + iB$ implies

$$
I = U^\dagger U = (A^T - iB^T)(A + iB) = (A^T A + B^T B) + i(A^T B - B^T A).
$$

Equating real and imaginary matrix entries yields $A^T A + B^T B = I$ and $A^T B - B^T A = 0$. Moreover, $J_c = |1\rangle\langle 0|_c - |0\rangle\langle 1|_c$ satisfies $J_c^T = -J_c$ and $J_c^2 = -I_c$. Using $(X \otimes Y)^T = X^T \otimes Y^T$ and bilinearity of the tensor product,

$$
\widetilde{U}^T \widetilde{U} = (A^T \otimes I_c - B^T \otimes J_c)(A \otimes I_c + B \otimes J_c) = (A^T A + B^T B) \otimes I_c + (A^T B - B^T A) \otimes J_c = I \otimes I_c,
$$

so $\widetilde{U}$ is real orthogonal (and hence unitary). Next, for $|\psi\rangle = |u\rangle + i|v\rangle$,

$$
U|\psi\rangle = (A + iB)(|u\rangle + i|v\rangle) = (A|u\rangle - B|v\rangle) + i(B|u\rangle + A|v\rangle).
$$

Applying $\widetilde{U}$ to $\Phi(|\psi\rangle) = |u\rangle \otimes |0\rangle_c + |v\rangle \otimes |1\rangle_c$ and using $J_c |0\rangle_c = |1\rangle_c$ and $J_c |1\rangle_c = -|0\rangle_c$ gives

$$
\widetilde{U}\Phi(|\psi\rangle) = (A|u\rangle) \otimes |0\rangle_c + (A|v\rangle) \otimes |1\rangle_c + (B|u\rangle) \otimes |1\rangle_c - (B|v\rangle) \otimes |0\rangle_c = (A|u\rangle - B|v\rangle) \otimes |0\rangle_c + (B|u\rangle + A|v\rangle) \otimes |1\rangle_c = \Phi(U|\psi\rangle).
$$

**3. Circuit composition and measurement equivalence.** A computational-basis input $|x, 0^{w-n}\rangle$ has real amplitudes ($\beta_z = 0$ for all $z$), so $\Phi(|x, 0^{w-n}\rangle) = |x, 0^{w-n}\rangle \otimes |0\rangle_c$. Induction on $k = 1, \dots, m$ using Part 2 gives $\widetilde{U}_k \cdots \widetilde{U}_1(|x, 0^{w-n}\rangle \otimes |0\rangle_c) = \Phi(U_k \cdots U_1 |x, 0^{w-n}\rangle)$. Writing $|\psi_{\mathrm{out}}\rangle = U|x, 0^{w-n}\rangle = \sum_z (\alpha_z + i\beta_z)|z\rangle$, measuring the main $w$-qubit register of $\Phi(|\psi_{\mathrm{out}}\rangle)$ in the computational basis yields outcome $z$ with probability

$$
|\langle z, 0 | \Phi(|\psi_{\mathrm{out}}\rangle)\rangle|^2 + |\langle z, 1 | \Phi(|\psi_{\mathrm{out}}\rangle)\rangle|^2 = \alpha_z^2 + \beta_z^2 = |\langle z | \psi_{\mathrm{out}}\rangle|^2.
$$

Summing over all $z \in \{0,1\}^w$ with $z_1 = 1$ proves that the first-qubit acceptance probability is identical in the complex and real-encoded circuits. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Input-model counting barrier against free $2^n$-table unitaries).**
Suppose a circuit over a finite universal gate set $\mathcal{G}$ of size $g = |\mathcal{G}| \ge 1$ and maximum gate arity $k \ge 1$ acts on $w(n) = \mathrm{poly}(n)$ qubits ($w(n) \ge \max(2, n+1)$) initialized to $|x\rangle \otimes |0^{w(n)-n}\rangle$ and outputs a single bit by measuring qubit $n+1$ in the computational basis. We say the circuit decides a Boolean function $f : \{0,1\}^n \to \{0,1\}$ with bounded error if for every $x \in \{0,1\}^n$, outcome $1$ occurs with probability at least $2/3$ when $f(x) = 1$ and at most $1/3$ when $f(x) = 0$.
(a) Prove by a circuit-counting argument that for almost all Boolean functions $f : \{0,1\}^n \to \{0,1\}$, any circuit over $\mathcal{G}$ deciding $f$ must have gate count $m = \Omega(2^n / \log n)$.
(b) Deduce why a single query to a black-box unitary loading an arbitrary $2^n$-entry truth table cannot be equated with an $O(1)$-time $\mathrm{BQP}$ computation without specifying the table representation, coherent access preparation cost, and classical/quantum memory model.

:::hint
Upper-bound the number of distinct circuits of length at most $m$ on $w(n)$ qubits over $\mathcal{G}$ by counting gate choices and wire tuples, and observe that no single circuit can decide two distinct Boolean functions $f_1 \neq f_2$ with bounded error.
:::

:::solution
**Formal Proof.**
(a) To specify a single gate in a circuit of size $j$ on $w = w(n)$ qubits, we choose one gate type from $\mathcal{G}$ ($g$ choices) and an ordered $k$-tuple of wire indices (padding unused slots arbitrarily for gates of arity $< k$, at most $w^k$ choices). Thus each gate position admits at most $g w^k$ specifications, and since $w \ge 2$ and $g, k \ge 1$, we have $g w^k \ge 2$. The total number $N(m)$ of circuits over $\mathcal{G}$ on $w$ qubits with at most $m$ gates satisfies

$$
N(m) \le \sum_{j=0}^m (g w^k)^j = \frac{(g w^k)^{m+1} - 1}{g w^k - 1} \le \frac{(g w^k)^{m+1}}{\tfrac{1}{2} g w^k} = 2 (g w^k)^m.
$$

Suppose a subset $\mathcal{F}$ of Boolean functions $f : \{0,1\}^n \to \{0,1\}$ can each be decided with bounded error by some circuit of at most $m$ gates. If $f_1, f_2 \in \mathcal{F}$ are distinct, there exists $x \in \{0,1\}^n$ with $f_1(x) \neq f_2(x)$, say $f_1(x) = 1$ and $f_2(x) = 0$. Any circuit deciding $f_1$ accepts $x$ with probability $\ge 2/3$, whereas any circuit deciding $f_2$ accepts $x$ with probability $\le 1/3$. Since $[2/3, 1] \cap [0, 1/3] = \varnothing$, distinct functions in $\mathcal{F}$ require distinct circuits, so $|\mathcal{F}| \le N(m)$. If $\mathcal{F}$ contains at least half of all $2^{2^n}$ Boolean functions (or all of them), then

$$
2 (g w^k)^m \ge N(m) \ge 2^{2^n - 1} \implies m \log_2(g w^k) \ge 2^n - 2 \implies m \ge \frac{2^n - 2}{\log_2 g + k \log_2 w(n)}.
$$

Because $w(n) = \mathrm{poly}(n)$, we have $w(n) \le c n^d$ for constants $c, d > 0$ and large $n$, giving $\log_2 w(n) = O(\log n)$ and hence $m = \Omega(2^n / \log n)$. In particular, fixing $m = o(2^n / \log n)$ yields $N(m) / 2^{2^n} \to 0$, so almost all $f$ require $\Omega(2^n / \log n)$ gates.

(b) In the uniform $\mathrm{BQP}$ model, a polynomial-time classical machine must output an explicit circuit over $\mathcal{G}$ of size $\mathrm{poly}(n)$. By part (a), an arbitrary $2^n$-entry truth table requires $\Omega(2^n / \log n)$ elementary gates to compile into a unitary circuit without a free oracle, and $\Omega(2^n)$ bits merely to write down the table classically. Treating a $2^n$-table-loading unitary as a unit-cost black box hides $\Omega(2^n / \log n)$ gate synthesis work (and coherent data-loading RAM/QRAM assumptions) that must be charged symmetrically in both the classical and quantum runtime and memory models before comparing complexity. $\square$
:::

**Exercise 2 (Closure of $\mathrm{BQP}$ under complement and intersection).**
Using the definition of $\mathrm{BQP}$, gap amplification (Theorem 1, Part 1), and Solovay–Kitaev gate approximation to precision $1/\mathrm{poly}(n)$, prove rigorously that if $L, L_1, L_2 \in \mathrm{BQP}$, then:
(a) $\overline{L} = \{0,1\}^* \setminus L \in \mathrm{BQP}$;
(b) $L_1 \cap L_2 \in \mathrm{BQP}$.

:::hint
For complement, toggle the designated output qubit before measurement. For intersection, first amplify $L_1$ and $L_2$ to error at most $1/8$, execute both circuits in parallel on fanned-out copies of $x$ with disjoint ancillas, combine their outputs via an approximated Toffoli gate into a fresh output qubit, and bound the total error using a union bound plus the gate-approximation perturbation $|\langle \psi | \Pi | \psi \rangle - \langle \tilde\psi | \Pi | \tilde\psi \rangle| \le 2\||\psi\rangle - |\tilde\psi\rangle\|_2$.
:::

:::solution
**Formal Proof.**
(a) By Theorem 1 Part 1, first amplify a uniform circuit family for $L$ into a polynomial-time uniform family $\{A_n\}_{n \ge 1}$ over $\mathcal{G}$ with error probability at most $1/6$. By Solovay–Kitaev, compile a constant-size single-qubit gate $\widetilde{X}_1$ over $\mathcal{G}$ satisfying $\|X - \widetilde{X}\| \le 1/12$, and define $\widetilde{C}_n = (\widetilde{X}_1 \otimes I_{\mathrm{rest}}) A_n$. On any input $x \in \{0,1\}^n$, letting $|\psi\rangle$ be the pre-measurement state of $A_n$, $|\psi'\rangle = (X_1 \otimes I_{\mathrm{rest}})|\psi\rangle$, and $|\tilde\psi\rangle = (\widetilde{X}_1 \otimes I_{\mathrm{rest}})|\psi\rangle$, we have $\||\tilde\psi\rangle - |\psi'\rangle\|_2 \le \|(\widetilde{X}_1 - X_1) \otimes I_{\mathrm{rest}}\| = \|\widetilde{X} - X\| \le 1/12$. For the orthogonal projector $\Pi = |1\rangle\langle 1|_1 \otimes I_{\mathrm{rest}}$, Cauchy–Schwarz and the triangle inequality give

$$
\bigl|\langle \tilde\psi | \Pi | \tilde\psi \rangle - \langle \psi' | \Pi | \psi' \rangle\bigr| = \bigl|\langle \tilde\psi - \psi' | \Pi | \tilde\psi \rangle + \langle \psi' | \Pi | \tilde\psi - \psi' \rangle\bigr| \le 2\||\tilde\psi\rangle - |\psi'\rangle\|_2 \le \frac{1}{6}.
$$

Since $\langle \psi' | \Pi | \psi' \rangle = 1 - p_{\mathrm{amp}}(x)$, if $x \in \overline{L}$ then $p_{\mathrm{amp}}(x) \le 1/6 \implies \langle \tilde\psi | \Pi | \tilde\psi \rangle \ge 5/6 - 1/6 = 2/3$; if $x \notin \overline{L}$ then $p_{\mathrm{amp}}(x) \ge 5/6 \implies \langle \tilde\psi | \Pi | \tilde\psi \rangle \le 1/6 + 1/6 = 1/3$. Appending the fixed constant-size subcircuit $\widetilde{X}_1$ preserves polynomial size and polynomial-time uniformity, so $\overline{L} \in \mathrm{BQP}$.

(b) By Theorem 1 Part 1 (with constant polynomial $p(n) = 3$, so $2^{-3} = 1/8$), there exist polynomial-time uniform circuit families $\{C_n^{(1)}\}$ and $\{C_n^{(2)}\}$ over $\mathcal{G}$ deciding $L_1$ and $L_2$ with error probability at most $1/8$ on every $x \in \{0,1\}^n$. Construct a uniform circuit $D_n$ on a fresh output qubit $q_{\mathrm{out}}$ (placed at position $1$), two disjoint work registers of sizes $w_1(n)$ and $w_2(n)$ initialized to $|x, 0^{w_1-n}\rangle$ and $|0^{w_2}\rangle$ as follows:

1. Use $n$ $\mathrm{CNOT}$ gates to copy each classical input bit $x_i$ from the first register into the input wires of the second register (both initially $|0^n\rangle$ in those positions), leaving $|x, 0^{w_1-n}\rangle \otimes |x, 0^{w_2-n}\rangle$.
2. Run $C_n^{(1)}$ on the first register and $C_n^{(2)}$ on the second register in parallel.
3. Apply a $\mathrm{Toffoli}$ gate controlled by the output qubits of $C_n^{(1)}$ and $C_n^{(2)}$ targeting $q_{\mathrm{out}}$ (initialized to $|0\rangle$), and measure $q_{\mathrm{out}}$.

Compile the $n$ $\mathrm{CNOT}$ gates and single $\mathrm{Toffoli}$ gate over $\mathcal{G}$ so each gate has operator-norm error at most $\frac{1}{24(n+1)}$ (which takes $O(\mathrm{polylog}(n))$ gates per compiled gate by Solovay–Kitaev). By unitary telescoping, the full compiled circuit $\widetilde{D}_n$ differs from the ideal circuit $D_n$ in operator norm by at most $(n+1) \cdot \frac{1}{24(n+1)} = \frac{1}{24}$, shifting the acceptance probability by at most $2 \cdot \frac{1}{24} = \frac{1}{12}$.

In the ideal circuit $D_n$, let $Y_1, Y_2 \in \{0,1\}$ denote the computational-basis outcomes on the two output wires before $\mathrm{Toffoli}$. Because $D_n$ computes $Y_1 \land Y_2$ onto $q_{\mathrm{out}}$ in the computational basis, $\Pr_{D_n}[q_{\mathrm{out}} = 1] = \Pr[Y_1 = 1 \land Y_2 = 1]$.
- If $x \in L_1 \cap L_2$, then $\Pr[Y_1 = 0] \le 1/8$ and $\Pr[Y_2 = 0] \le 1/8$, so by the union bound $\Pr_{D_n}[q_{\mathrm{out}} = 1] = 1 - \Pr[Y_1 = 0 \lor Y_2 = 0] \ge 1 - (1/8 + 1/8) = 3/4$. Including compilation error gives acceptance $\ge 3/4 - 1/12 = 2/3$.
- If $x \notin L_1 \cap L_2$, then $x \notin L_k$ for at least one $k \in \{1, 2\}$, so $\Pr_{D_n}[q_{\mathrm{out}} = 1] \le \Pr[Y_k = 1] \le 1/8$. Including compilation error gives acceptance $\le 1/8 + 1/12 = 5/24 < 1/3$.

Since $C_n^{(1)}, C_n^{(2)}$ and the $n+1$ compiled gates are generated in deterministic polynomial time with total size $\mathrm{poly}(n)$, we conclude $L_1 \cap L_2 \in \mathrm{BQP}$. $\square$
:::

**Exercise 3 (Rigorous proof of $\mathrm{PP} \subseteq \mathrm{PSPACE}$).**
Theorem 2 proves $\mathrm{BQP} \subseteq \mathrm{PP}$ and remarks that $\mathrm{PP} \subseteq \mathrm{PSPACE}$. Give a complete formal proof of $\mathrm{PP} \subseteq \mathrm{PSPACE}$: given any language $L \in \mathrm{PP}$ witnessed by a probabilistic polynomial-time Turing machine $M$ with runtime bounded by a polynomial $p(|x|) \ge 1$ on inputs $x \in \{0,1\}^*$, construct a deterministic polynomial-space algorithm deciding $L$ and verify its space bound and correctness without overflow.

:::hint
Normalize $M$ so every computation branch reads the exact same number $r = p(|x|)$ of random coin bits, maintain an $(r+1)$-bit binary counter for the accepting branches while iterating lexicographically over $\{0,1\}^r$, and compare the final count against $2^{r-1}$.
:::

:::solution
**Formal Proof.**
Let $L \in \mathrm{PP}$ be decided by a probabilistic Turing machine $M$ that on any input $x$ of length $n = |x|$ halts along every computation path within at most $p(n)$ steps (where $p(n) \ge 1$ is a polynomial). Without loss of generality, assume every path makes exactly $r = p(n)$ binary coin flips by padding shorter paths with unused dummy flips at the end (repeating the decision outcome on all $2^{r - t}$ extensions of a path of length $t \le r$ leaves the acceptance probability unchanged). Thus on input $x$, $M$ has $2^r$ equiprobable computation paths indexed by random strings $u \in \{0,1\}^r$, and

$$
x \in L \quad\Longleftrightarrow\quad \Pr_{u \in \{0,1\}^r}[M(x, u) = 1] > \frac{1}{2} \quad\Longleftrightarrow\quad N_{\mathrm{acc}}(x) > 2^{r-1},
$$

where $N_{\mathrm{acc}}(x) = |\{u \in \{0,1\}^r : M(x, u) = 1\}| \in \{0, 1, \dots, 2^r\}$.

Construct a deterministic Turing machine $D$ that, on input $x$ of length $n$, performs the following steps:

1. Compute $r = p(n)$ in binary (possible in $O(\log p(n)) = O(\log n)$ space).
2. Allocate three work tapes of fixed polynomial lengths: an $r$-bit register holding the current random string $u \in \{0,1\}^r$ (initialized to $0^r$), an $(r+1)$-bit binary counter $C$ initialized to $0$ (capable of representing every integer in $[0, 2^r]$ without overflow since $2^r < 2^{r+1}$), and a simulation workspace of $O(p(n))$ cells.
3. Loop over all $u \in \{0,1\}^r$ in lexicographic order:
   - Clear the simulation workspace and deterministically simulate $M(x, u)$ using the bits of $u$ as coin outcomes for $r$ steps. Since $M$ runs for at most $p(n)$ steps, it visits at most $O(p(n))$ tape cells.
   - If $M(x, u)$ accepts, increment $C$ by $1$ in binary.
   - If $u = 1^r$, exit the loop; otherwise increment $u$ as an $r$-bit binary integer.
4. After the loop terminates, $C = N_{\mathrm{acc}}(x)$. Compare $C$ against $2^{r-1}$ (checking whether either the $(r+1)$-st bit of $C$ is $1$, or the $r$-th bit of $C$ is $1$ and at least one lower bit is $1$). Accept if $C > 2^{r-1}$ and reject otherwise.

By induction over the $2^r$ iterations, $D$ inspects every $u \in \{0,1\}^r$ exactly once and finishes with $C = N_{\mathrm{acc}}(x)$, so $D$ accepts $x$ if and only if $N_{\mathrm{acc}}(x) > 2^{r-1}$, i.e., if and only if $x \in L$. Every iteration reuses the same $O(p(n))$ simulation tape cells together with $r + (r+1) + O(\log n) = O(p(n))$ bits for $u$ and $C$, so $D$ runs deterministically in polynomial space. Hence $\mathrm{PP} \subseteq \mathrm{PSPACE}$. $\square$
:::`
  },

  'L106-qma-local-hamiltonian': {
    lemmaSection: String.raw`### Supporting Lemma: Spectrum and Gap of the Path-Graph Laplacian

Step 2 of Theorem 2 conjugates the propagation Hamiltonian $H_{\mathrm{prop}}$ by the circuit unitary $W$ to obtain $W^\dagger H_{\mathrm{prop}} W = I_{\mathrm{comp}} \otimes \Delta_{\mathrm{path}}$, and relies on the exact zero-eigenspace and smallest nonzero eigenvalue of the path-graph Laplacian $\Delta_{\mathrm{path}}$. The lemma below computes its full eigendecomposition directly and derives the inverse-quadratic spectral gap bound.

:::lemma Eigendecomposition and Spectral Gap of $\Delta_{\mathrm{path}}$

For any integer $T \ge 1$, let $\Delta_{\mathrm{path}}$ be the Hermitian operator on $\mathbb{C}^{T+1}$ with orthonormal basis $\{|0\rangle, |1\rangle, \dots, |T\rangle\}$ defined by

$$
\Delta_{\mathrm{path}} = \frac{1}{2}\sum_{t=1}^T \bigl(|t-1\rangle - |t\rangle\bigr)\bigl(\langle t-1| - \langle t|\bigr).
$$

For each $k \in \{0, 1, \dots, T\}$, define the vector

$$
|v_k\rangle = \sum_{t=0}^T \cos\!\left(\frac{\pi k(t + 1/2)}{T + 1}\right)|t\rangle.
$$

Then:

1. Each $|v_k\rangle$ is a nonzero eigenvector of $\Delta_{\mathrm{path}}$ with eigenvalue $\lambda_k = 1 - \cos\!\left(\frac{\pi k}{T+1}\right)$, and $\{|v_0\rangle, \dots, |v_T\rangle\}$ forms a complete orthogonal eigenbasis of $\mathbb{C}^{T+1}$.
2. The kernel of $\Delta_{\mathrm{path}}$ is one-dimensional, spanned by $|\mathrm{unif}\rangle = \frac{1}{\sqrt{T+1}}\sum_{t=0}^T |t\rangle$, and its smallest nonzero eigenvalue satisfies

$$
\Delta_A = \lambda_1 = 1 - \cos\!\left(\frac{\pi}{T+1}\right) = 2\sin^2\!\left(\frac{\pi}{2(T+1)}\right) \ge \frac{2}{(T+1)^2}.
$$

:::proof

**1. Explicit eigenvector verification.** Expanding the action of $\Delta_{\mathrm{path}}$ on an arbitrary vector $|w\rangle = \sum_{t=0}^T c_t |t\rangle$ gives

$$
\Delta_{\mathrm{path}}|w\rangle = \frac{1}{2}\sum_{t=1}^T (c_{t-1} - c_t)(|t-1\rangle - |t\rangle).
$$

Reading off the coefficient of $|t\rangle$ yields

$$
\langle t | \Delta_{\mathrm{path}} | w \rangle = \begin{cases} \dfrac{1}{2}(c_0 - c_1) & \text{if } t = 0, \\[6pt] c_t - \dfrac{1}{2}(c_{t-1} + c_{t+1}) & \text{if } 1 \le t \le T - 1, \\[6pt] \dfrac{1}{2}(c_T - c_{T-1}) & \text{if } t = T. \end{cases}
$$

Fix $k \in \{0, 1, \dots, T\}$, set $\theta_k = \frac{\pi k}{T+1}$, and extend the sequence $c_t = \cos\bigl(\theta_k(t + 1/2)\bigr)$ to $t = -1$ and $t = T + 1$. By evenness of cosine,

$$
c_{-1} = \cos\!\left(-\frac{\theta_k}{2}\right) = \cos\!\left(\frac{\theta_k}{2}\right) = c_0.
$$

Similarly, since $\theta_k(T + 3/2) + \theta_k(T + 1/2) = \theta_k(2T + 2) = 2\pi k$ and $\cos(2\pi k - \alpha) = \cos(\alpha)$, we have

$$
c_{T+1} = \cos\!\left(2\pi k - \theta_k\!\left(T + \frac{1}{2}\right)\right) = \cos\!\left(\theta_k\!\left(T + \frac{1}{2}\right)\right) = c_T.
$$

Substituting $c_{-1} = c_0$ at $t = 0$ and $c_{T+1} = c_T$ at $t = T$ unifies all three cases into the single formula

$$
\langle t | \Delta_{\mathrm{path}} | v_k \rangle = c_t - \frac{1}{2}(c_{t-1} + c_{t+1}) \qquad \forall\, t \in \{0, 1, \dots, T\}.
$$

Using the trigonometric identity $\cos(\alpha - \theta_k) + \cos(\alpha + \theta_k) = 2\cos(\theta_k)\cos(\alpha)$ with $\alpha = \theta_k(t + 1/2)$ gives

$$
c_{t-1} + c_{t+1} = \cos\bigl(\theta_k(t + 1/2) - \theta_k\bigr) + \cos\bigl(\theta_k(t + 1/2) + \theta_k\bigr) = 2\cos(\theta_k) c_t,
$$

and hence

$$
\langle t | \Delta_{\mathrm{path}} | v_k \rangle = c_t - \cos(\theta_k) c_t = (1 - \cos\theta_k) c_t \qquad \forall\, t \in \{0, 1, \dots, T\}.
$$

Thus $\Delta_{\mathrm{path}}|v_k\rangle = \lambda_k |v_k\rangle$ with $\lambda_k = 1 - \cos\bigl(\frac{\pi k}{T+1}\bigr)$. For every $k \in \{0, \dots, T\}$, we have $0 \le \frac{\theta_k}{2} = \frac{\pi k}{2(T+1)} \le \frac{\pi T}{2(T+1)} < \frac{\pi}{2}$, so $\langle 0 | v_k \rangle = \cos(\theta_k / 2) > 0$, proving $|v_k\rangle \neq 0$. Because $\cos u$ is strictly decreasing on $[0, \pi]$, the $T+1$ eigenvalues $\lambda_0 < \lambda_1 < \dots < \lambda_T$ are pairwise distinct. Since $\Delta_{\mathrm{path}}$ is Hermitian, eigenvectors belonging to distinct eigenvalues are mutually orthogonal, and $T+1$ nonzero orthogonal vectors in $\mathbb{C}^{T+1}$ form a complete orthogonal eigenbasis.

**2. Kernel and spectral gap.** Since $\lambda_0 = 1 - \cos(0) = 0$ and $\lambda_k > 0$ for all $1 \le k \le T$, the kernel is $\ker(\Delta_{\mathrm{path}}) = \mathrm{span}\{|v_0\rangle\}$. Every coordinate of $|v_0\rangle$ is $\cos(0) = 1$, so $|v_0\rangle = \sqrt{T+1}\,|\mathrm{unif}\rangle$ spans the same line as $|\mathrm{unif}\rangle$.

The smallest nonzero eigenvalue is $\Delta_A = \lambda_1 = 1 - \cos\!\left(\frac{\pi}{T+1}\right) = 2\sin^2\!\left(\frac{\pi}{2(T+1)}\right)$ by the half-angle identity $1 - \cos(2u) = 2\sin^2 u$. To lower-bound $\sin u$ on $[0, \pi/2]$, consider $f(u) = \sin u - \frac{2}{\pi}u$: we have $f(0) = 0$, $f(\pi/2) = 0$, and $f''(u) = -\sin u \le 0$ on $[0, \pi/2]$. By concavity, $f(u) \ge 0$ for all $u \in [0, \pi/2]$ (if $f(u_0) < 0$ at an interior point $u_0 \in (0, \pi/2)$, the Mean Value Theorem would give $c_1 \in (0, u_0)$ with $f'(c_1) < 0$ and $c_2 \in (u_0, \pi/2)$ with $f'(c_2) > 0$, contradicting $f'' \le 0$). Applying $\sin u \ge \frac{2}{\pi}u$ at $u = \frac{\pi}{2(T+1)} \in (0, \pi/2)$ yields

$$
\Delta_A = 2\sin^2\!\left(\frac{\pi}{2(T+1)}\right) \ge 2\left(\frac{2}{\pi} \cdot \frac{\pi}{2(T+1)}\right)^2 = \frac{2}{(T+1)^2}. \qquad \square
$$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Affine normalization and acceptance gap for the random-term verifier).**
Suppose a local Hamiltonian $H = \sum_{j=1}^m H_j$ on $n$ qubits has Hermitian $k$-local terms satisfying $-\Lambda I \preceq H_j \preceq \Lambda I$ for some $\Lambda > 0$ and promise thresholds $a < b$.
(a) Define $\widetilde{H}_j = \frac{H_j + \Lambda I}{2\Lambda}$ and $\widetilde{H} = \sum_{j=1}^m \widetilde{H}_j$. Prove rigorously that $0 \preceq \widetilde{H}_j \preceq I$ for every $j$, that $\lambda_{\min}(H) \le a \iff \lambda_{\min}(\widetilde{H}) \le \tilde{a} := \frac{a + m\Lambda}{2\Lambda}$ and $\lambda_{\min}(H) \ge b \iff \lambda_{\min}(\widetilde{H}) \ge \tilde{b} := \frac{b + m\Lambda}{2\Lambda}$, and determine the exact YES/NO acceptance bounds and gap of Theorem 1's random-term verifier applied to $\widetilde{H}_1, \dots, \widetilde{H}_m$.
(b) Evaluate the YES acceptance threshold, NO acceptance threshold, and gap explicitly for $m = 20$, $a = 2$, $b = 3$ in two settings: (i) when $0 \preceq H_j \preceq I$ already holds directly without shifting, and (ii) when $-\Lambda I \preceq H_j \preceq \Lambda I$ with $\Lambda = 1$ is normalized via part (a).

:::hint
Since $X \succeq 0 \iff \langle \psi | X | \psi \rangle \ge 0$ for all $|\psi\rangle$, translate the Loewner bounds on $H_j$ into inequalities for $\widetilde{H}_j$, then use $\operatorname{Tr}(\widetilde{H}\rho) = \frac{\operatorname{Tr}(H\rho) + m\Lambda}{2\Lambda}$ together with the variational ground-energy property.
:::

:::solution
**Formal Proof.**
(a) For any vector $|\psi\rangle$ of unit norm, $-\Lambda I \preceq H_j \preceq \Lambda I$ means $-\Lambda \le \langle \psi | H_j | \psi \rangle \le \Lambda$. Adding $\Lambda$ and dividing by $2\Lambda > 0$ yields

$$
0 \le \left\langle \psi \middle| \frac{H_j + \Lambda I}{2\Lambda} \middle| \psi \right\rangle = \langle \psi | \widetilde{H}_j | \psi \rangle \le 1.
$$

Because $\widetilde{H}_j$ is Hermitian and this holds for every unit vector $|\psi\rangle$, we have $0 \preceq \widetilde{H}_j \preceq I$ for each $j \in \{1, \dots, m\}$. Summing over $j$ gives $\widetilde{H} = \frac{H + m\Lambda I}{2\Lambda}$. By linearity, every unit vector $|\psi\rangle$ satisfies $\langle \psi | \widetilde{H} | \psi \rangle = \frac{\langle \psi | H | \psi \rangle + m\Lambda}{2\Lambda}$, so taking the infimum over unit $|\psi\rangle$ gives

$$
\lambda_{\min}(\widetilde{H}) = \frac{\lambda_{\min}(H) + m\Lambda}{2\Lambda}.
$$

Consequently $\lambda_{\min}(H) \le a \iff \lambda_{\min}(\widetilde{H}) \le \frac{a + m\Lambda}{2\Lambda} = \tilde{a}$, and $\lambda_{\min}(H) \ge b \iff \lambda_{\min}(\widetilde{H}) \ge \frac{b + m\Lambda}{2\Lambda} = \tilde{b}$. By Theorem 1 Part 1, the random-term verifier measuring $\{I - \widetilde{H}_j, \widetilde{H}_j\}$ for a uniformly random $j \in \{1,\dots,m\}$ accepts state $\rho$ with probability

$$
\Pr[\mathrm{accept} \mid \rho] = 1 - \frac{\operatorname{Tr}(\widetilde{H}\rho)}{m} = 1 - \frac{\operatorname{Tr}(H\rho) + m\Lambda}{2m\Lambda} = \frac{1}{2} - \frac{\operatorname{Tr}(H\rho)}{2m\Lambda}.
$$

Since $\operatorname{Tr}(H\rho) \ge \lambda_{\min}(H)$ with equality at a ground state, in a YES instance there exists a witness accepted with probability at least $1 - \frac{\tilde{a}}{m} = \frac{1}{2} - \frac{a}{2m\Lambda}$, while in a NO instance every state $\rho$ is accepted with probability at most $1 - \frac{\tilde{b}}{m} = \frac{1}{2} - \frac{b}{2m\Lambda}$. The resulting promise gap is $\frac{\tilde{b} - \tilde{a}}{m} = \frac{b - a}{2m\Lambda}$.

(b) For $m = 20$, $a = 2$, $b = 3$:
- (i) If $0 \preceq H_j \preceq I$ holds directly, Theorem 1 Part 1 gives acceptance at least $1 - \frac{2}{20} = 0.90$ in YES instances, at most $1 - \frac{3}{20} = 0.85$ in NO instances, and gap $0.90 - 0.85 = 0.05$.
- (ii) Applying the symmetric normalization of part (a) with $\Lambda = 1$ yields $\tilde{a} = \frac{2 + 20}{2} = 11$ and $\tilde{b} = \frac{3 + 20}{2} = 11.5$. The YES acceptance threshold is $1 - \frac{11}{20} = 0.45$, the NO acceptance threshold is $1 - \frac{11.5}{20} = 0.425$, and the promise gap is $0.45 - 0.425 = 0.025$. $\square$
:::

**Exercise 2 (Pure-witness optimality and Marriott–Watrous invariant subspaces).**
Let $V$ be a $\mathrm{QMA}$ verifier unitary acting on $\mathcal{W} \otimes \mathcal{A}$, and define $\Pi_0 = I_{\mathcal{W}} \otimes |0^q\rangle\langle 0^q|_{\mathcal{A}}$ and $\Pi_1 = V^\dagger (|1\rangle\langle 1|_{\mathrm{out}} \otimes I_{\mathrm{rest}}) V$ as in Theorem 1 Part 2.
(a) Prove that for every instance $x$, the supremum of acceptance probabilities $\operatorname{Tr}\bigl(\Pi_1(\rho \otimes |0^q\rangle\langle 0^q|)\bigr)$ over all mixed witness density operators $\rho$ on $\mathcal{W}$ is equal to the supremum over pure witness states $|\psi\rangle\langle\psi|$ on $\mathcal{W}$.
(b) Let $\{|\phi_i\rangle\}$ be an orthonormal eigenbasis of $\Pi_0 \Pi_1 \Pi_0$ restricted to $\mathrm{range}(\Pi_0)$ with eigenvalues $p_i \in [0, 1]$. For each $i$ with $0 < p_i < 1$, define $|\eta_i\rangle = p_i^{-1/2}\Pi_1|\phi_i\rangle$, $|\eta_i^\perp\rangle = (1 - p_i)^{-1/2}(|\phi_i\rangle - \sqrt{p_i}|\eta_i\rangle)$, and $|\phi_i^\perp\rangle = (1 - p_i)^{-1/2}(|\eta_i\rangle - \sqrt{p_i}|\phi_i\rangle)$. Prove explicitly that: (i) $\{|\eta_i\rangle, |\eta_i^\perp\rangle\}$ and $\{|\phi_i\rangle, |\phi_i^\perp\rangle\}$ are orthonormal bases of the same $2$-dimensional subspace $\mathcal{S}_i$, (ii) $\mathcal{S}_i \perp \mathcal{S}_j$ for $i \neq j$, (iii) $\mathcal{S}_i$ is invariant under both $\Pi_0$ and $\Pi_1$, and (iv) $|\langle \phi_i | \eta_i \rangle|^2 = |\langle \phi_i^\perp | \eta_i^\perp \rangle|^2 = p_i$.

:::hint
For (a), expand $\rho = \sum_k \lambda_k |\psi_k\rangle\langle\psi_k|$ via the spectral theorem and bound the convex combination by its maximum term. For (b), expand all inner products using $\Pi_0 |\phi_i\rangle = |\phi_i\rangle$, $\Pi_0 \Pi_1 |\phi_i\rangle = p_i |\phi_i\rangle$, and $\Pi_1^2 = \Pi_1$.
:::

:::solution
**Formal Proof.**
(a) Since every pure state $|\psi\rangle\langle\psi|$ is a valid density operator, the supremum over pure witnesses cannot exceed the supremum over mixed witnesses. Conversely, let $\rho$ be any density matrix on $\mathcal{W}$. By the spectral theorem, $\rho = \sum_k \lambda_k |\psi_k\rangle\langle\psi_k|$ for orthonormal pure states $|\psi_k\rangle \in \mathcal{W}$ and weights $\lambda_k \ge 0$ summing to $1$. By linearity of trace,

$$
\operatorname{Tr}\bigl(\Pi_1(\rho \otimes |0^q\rangle\langle 0^q|)\bigr) = \sum_k \lambda_k \langle \psi_k, 0^q | \Pi_1 | \psi_k, 0^q \rangle \le \left(\sum_k \lambda_k\right) \max_k \langle \psi_k, 0^q | \Pi_1 | \psi_k, 0^q \rangle = \max_k \langle \psi_k, 0^q | \Pi_1 | \psi_k, 0^q \rangle.
$$

Thus every mixed state's acceptance probability is bounded above by that of at least one pure state, so the two suprema coincide.

(b) Because $|\phi_i\rangle \in \mathrm{range}(\Pi_0)$ and $\Pi_0 \Pi_1 \Pi_0 |\phi_i\rangle = p_i |\phi_i\rangle$ with $\langle \phi_i | \phi_j \rangle = \delta_{ij}$, we have $\Pi_0 |\phi_i\rangle = |\phi_i\rangle$ and $\Pi_0 \Pi_1 |\phi_i\rangle = p_i |\phi_i\rangle$. Using $\Pi_1^\dagger = \Pi_1$ and $\Pi_1^2 = \Pi_1$:

**Step 1.** For all $i, j$ with $0 < p_i, p_j < 1$,

$$
\langle \eta_i | \eta_j \rangle = (p_i p_j)^{-1/2} \langle \phi_i | \Pi_1^2 | \phi_j \rangle = (p_i p_j)^{-1/2} \langle \phi_i | \Pi_0 \Pi_1 \Pi_0 | \phi_j \rangle = (p_i p_j)^{-1/2} p_j \delta_{ij} = \delta_{ij}.
$$

Also $\Pi_0 |\eta_i\rangle = p_i^{-1/2} \Pi_0 \Pi_1 \Pi_0 |\phi_i\rangle = \sqrt{p_i} |\phi_i\rangle$, whence $\langle \phi_i | \eta_j \rangle = \langle \phi_i | \Pi_0 | \eta_j \rangle = \sqrt{p_j}\delta_{ij}$.

**Step 2.** Computing inner products for $|\eta_i^\perp\rangle$ and $|\phi_i^\perp\rangle$ gives

$$
\langle \eta_i | \eta_i^\perp \rangle = (1 - p_i)^{-1/2}(\langle \eta_i | \phi_i \rangle - \sqrt{p_i}\langle \eta_i | \eta_i \rangle) = (1 - p_i)^{-1/2}(\sqrt{p_i} - \sqrt{p_i}) = 0,
$$

$$
\|\eta_i^\perp\|_2^2 = \frac{1}{1 - p_i}\bigl(\|\phi_i\|_2^2 - 2\sqrt{p_i}\operatorname{Re}\langle\phi_i|\eta_i\rangle + p_i\|\eta_i\|_2^2\bigr) = \frac{1 - 2p_i + p_i}{1 - p_i} = 1,
$$

and identically $\langle \phi_i | \phi_i^\perp \rangle = 0$ and $\|\phi_i^\perp\|_2^2 = 1$. Since $|\eta_i^\perp\rangle, |\phi_i^\perp\rangle$ are linear combinations of $|\phi_i\rangle$ and $|\eta_i\rangle$, while $|\phi_i\rangle = \sqrt{p_i}|\eta_i\rangle + \sqrt{1-p_i}|\eta_i^\perp\rangle$ and $|\eta_i\rangle = \sqrt{p_i}|\phi_i\rangle + \sqrt{1-p_i}|\phi_i^\perp\rangle$, both pairs span the same $2$-dimensional subspace $\mathcal{S}_i = \mathrm{span}\{|\phi_i\rangle, |\eta_i\rangle\}$.

**Step 3.** For $i \neq j$, Step 1 gives $\langle \phi_i | \phi_j \rangle = 0$, $\langle \eta_i | \eta_j \rangle = 0$, and $\langle \phi_i | \eta_j \rangle = 0$, so every basis vector of $\mathcal{S}_i$ is orthogonal to every basis vector of $\mathcal{S}_j$; hence $\mathcal{S}_i \perp \mathcal{S}_j$.

**Step 4.** For $\Pi_0$-invariance, $\Pi_0 |\phi_i\rangle = |\phi_i\rangle \in \mathcal{S}_i$ and $\Pi_0 |\eta_i\rangle = \sqrt{p_i}|\phi_i\rangle \in \mathcal{S}_i$ (equivalently $\Pi_0 |\phi_i^\perp\rangle = (1-p_i)^{-1/2}(\sqrt{p_i}|\phi_i\rangle - \sqrt{p_i}|\phi_i\rangle) = 0 \in \mathcal{S}_i$). For $\Pi_1$-invariance, $\Pi_1 |\eta_i\rangle = |\eta_i\rangle \in \mathcal{S}_i$ and $\Pi_1 |\eta_i^\perp\rangle = (1-p_i)^{-1/2}(\Pi_1|\phi_i\rangle - \sqrt{p_i}\Pi_1|\eta_i\rangle) = (1-p_i)^{-1/2}(\sqrt{p_i}|\eta_i\rangle - \sqrt{p_i}|\eta_i\rangle) = 0 \in \mathcal{S}_i$.

**Step 5.** Finally, $|\langle \phi_i | \eta_i \rangle|^2 = p_i$ by Step 1, and expanding $\langle \phi_i^\perp | \eta_i^\perp \rangle$ using $\langle \eta_i | \phi_i \rangle = \langle \phi_i | \eta_i \rangle = \sqrt{p_i}$ gives

$$
\langle \phi_i^\perp | \eta_i^\perp \rangle = \frac{1}{1 - p_i}(\langle \eta_i | - \sqrt{p_i}\langle \phi_i |)(|\phi_i\rangle - \sqrt{p_i}|\eta_i\rangle) = \frac{\sqrt{p_i} - \sqrt{p_i} - \sqrt{p_i} + p_i\sqrt{p_i}}{1 - p_i} = -\sqrt{p_i},
$$

and therefore $|\langle \phi_i^\perp | \eta_i^\perp \rangle|^2 = p_i$. $\square$
:::

**Exercise 3 (Block-diagonalization and clock soundness in the Feynman–Kitaev construction).**
In the Feynman–Kitaev Hamiltonian $H = H_{\mathrm{in}} + H_{\mathrm{prop}} + H_{\mathrm{out}} + H_{\mathrm{clock}}$ of Theorem 2 ($T \ge 2$), the local terms on $\mathcal{H}_{\mathrm{comp}} \otimes (\mathbb{C}^2)^{\otimes T}$ are defined by
- $H_{\mathrm{clock}} = \sum_{j=1}^{T-1} |01\rangle\langle 01|_{c_j, c_{j+1}}$,
- $H_{\mathrm{in}} = \sum_{i=1}^q |1\rangle\langle 1|_{\mathrm{anc}, i} \otimes |0\rangle\langle 0|_{c_1}$ and $H_{\mathrm{out}} = |0\rangle\langle 0|_{\mathrm{out}} \otimes |1\rangle\langle 1|_{c_T}$,
- $H_{\mathrm{prop}} = \sum_{t=1}^T H_{\mathrm{prop}, t}$,

where for $2 \le t \le T-1$,

$$
H_{\mathrm{prop}, t} = \frac{1}{2}\Bigl(I \otimes |100\rangle\langle 100|_{c_{t-1}, c_t, c_{t+1}} + I \otimes |110\rangle\langle 110|_{c_{t-1}, c_t, c_{t+1}} - U_t \otimes |110\rangle\langle 100|_{c_{t-1}, c_t, c_{t+1}} - U_t^\dagger \otimes |100\rangle\langle 110|_{c_{t-1}, c_t, c_{t+1}}\Bigr),
$$

with boundary terms using $|00\rangle,|10\rangle$ on $(c_1, c_2)$ for $t = 1$ and $|10\rangle,|11\rangle$ on $(c_{T-1}, c_T)$ for $t = T$.
Prove formally that:
(a) $\mathcal{H}_{\mathrm{good}} := \ker(H_{\mathrm{clock}}) = \mathcal{H}_{\mathrm{comp}} \otimes \mathrm{span}\{|0\rangle_{\mathrm{c}}, \dots, |T\rangle_{\mathrm{c}}\}$, and $H_{\mathrm{clock}}|_{\mathcal{H}_{\mathrm{good}}^\perp} \succeq I$;
(b) every term $H_{\mathrm{in}}, H_{\mathrm{out}}, H_{\mathrm{prop}, t}$ leaves $\mathcal{H}_{\mathrm{good}}$ invariant (hence $H = H|_{\mathcal{H}_{\mathrm{good}}} \oplus H|_{\mathcal{H}_{\mathrm{good}}^\perp}$), and on $\mathcal{H}_{\mathrm{good}}$ the terms $H_{\mathrm{in}}, H_{\mathrm{out}}, H_{\mathrm{prop}, t}$ act identically to the expressions in Theorem 2.

:::hint
Inspect how $H_{\mathrm{clock}}$ acts on any computational-basis string $z \in \{0,1\}^T$ on the clock register by counting occurrences of the adjacent substring $01$. Then examine whether any transition $|100\rangle \leftrightarrow |110\rangle$ (or the boundary transitions at $t=1, T$) can change the number of $01$ substrings.
:::

:::solution
**Formal Proof.**
(a) The operator $H_{\mathrm{clock}}$ acts as the identity on $\mathcal{H}_{\mathrm{comp}}$ and is diagonal in the computational basis $\{|z\rangle : z \in \{0,1\}^T\}$ of the clock register:

$$
H_{\mathrm{clock}}(|\psi\rangle \otimes |z\rangle) = N_{01}(z)\, (|\psi\rangle \otimes |z\rangle),
$$

where $N_{01}(z) = |\{j \in \{1,\dots,T-1\} : z_j = 0 \text{ and } z_{j+1} = 1\}| \in \mathbb{Z}_{\ge 0}$ counts adjacent $01$ substrings in $z$. A string $z \in \{0,1\}^T$ has $N_{01}(z) = 0$ if and only if no $0$ precedes a $1$, meaning all $1$s appear before all $0$s: $z = 1^t 0^{T-t}$ for a unique $t \in \{0, 1, \dots, T\}$, which is precisely $|t\rangle_{\mathrm{c}}$. Because $H_{\mathrm{clock}}$ is diagonal in the clock basis, $\ker(H_{\mathrm{clock}}) = \mathcal{H}_{\mathrm{comp}} \otimes \mathrm{span}\{|0\rangle_{\mathrm{c}}, \dots, |T\rangle_{\mathrm{c}}\} = \mathcal{H}_{\mathrm{good}}$, while its orthogonal complement $\mathcal{H}_{\mathrm{good}}^\perp$ is spanned by $\{|\psi\rangle \otimes |z\rangle : N_{01}(z) \ge 1\}$. On every basis vector with $N_{01}(z) \ge 1$, the eigenvalue of $H_{\mathrm{clock}}$ is $N_{01}(z) \ge 1$, so $H_{\mathrm{clock}}|_{\mathcal{H}_{\mathrm{good}}^\perp} \succeq I$.

(b) Both $H_{\mathrm{in}}$ and $H_{\mathrm{out}}$ are diagonal in the clock computational basis ($|0\rangle\langle 0|_{c_1}$ and $|1\rangle\langle 1|_{c_T}$), so they preserve each subspace $\mathcal{H}_{\mathrm{comp}} \otimes |z\rangle$ and hence preserve $\mathcal{H}_{\mathrm{good}}$. Among valid unary strings $z = 1^t 0^{T-t}$ ($0 \le t \le T$), $z_1 = 0$ holds if and only if $t = 0$, and $z_T = 1$ holds if and only if $t = T$. Therefore $|0\rangle\langle 0|_{c_1}|_{\mathrm{span}\{|0\rangle_{\mathrm{c}},\dots,|T\rangle_{\mathrm{c}}\}} = |0\rangle\langle 0|_{\mathrm{c}}$ and $|1\rangle\langle 1|_{c_T}|_{\mathrm{span}\{|0\rangle_{\mathrm{c}},\dots,|T\rangle_{\mathrm{c}}\}} = |T\rangle\langle T|_{\mathrm{c}}$, matching Theorem 2.

Now consider $H_{\mathrm{prop}, t}$. For $2 \le t \le T-1$, $H_{\mathrm{prop}, t}$ acts trivially on every clock basis string $z$ unless $(z_{t-1}, z_t, z_{t+1}) \in \{100, 110\}$, in which case it either preserves $z$ or flips $z_t$ between $100$ and $110$. On positions $(t-1, t)$ and $(t, t+1)$, the two-bit pairs in $100$ are $(10, 00)$ and in $110$ are $(11, 10)$; neither contains $01$, and all other adjacent pairs $(j, j+1)$ do not involve index $t$. Hence flipping $z_t$ under $(z_{t-1}, z_{t+1}) = (1, 0)$ leaves $N_{01}(z)$ strictly invariant, so $H_{\mathrm{prop}, t}$ maps $\ker(H_{\mathrm{clock}})$ to itself. Similarly:
- For $t = 1$, $(z_1, z_2)$ flips between $00$ and $10$; neither pair is $01$ and $(2, 3)$ is unchanged, preserving $N_{01}(z)$.
- For $t = T$, $(z_{T-1}, z_T)$ flips between $10$ and $11$; neither pair is $01$ and $(T-2, T-1)$ is unchanged, preserving $N_{01}(z)$.

Because every term of $H$ is Hermitian and preserves $\mathcal{H}_{\mathrm{good}}$, each term also preserves $\mathcal{H}_{\mathrm{good}}^\perp$ (if $A = A^\dagger$ satisfies $A\mathcal{H}_{\mathrm{good}} \subseteq \mathcal{H}_{\mathrm{good}}$, then for $w \in \mathcal{H}_{\mathrm{good}}^\perp$ and $v \in \mathcal{H}_{\mathrm{good}}$, $\langle v | A | w \rangle = \langle A v | w \rangle = 0 \implies Aw \in \mathcal{H}_{\mathrm{good}}^\perp$). Thus $H$ block-diagonalizes as $H|_{\mathcal{H}_{\mathrm{good}}} \oplus H|_{\mathcal{H}_{\mathrm{good}}^\perp}$. Finally, on $z = 1^s 0^{T-s} \in \mathcal{H}_{\mathrm{good}}$: for $2 \le t \le T-1$, $(z_{t-1}, z_t, z_{t+1}) = 100 \iff s = t-1$ and $110 \iff s = t$; for $t = 1$, $(z_1, z_2) = 00 \iff s = 0$ and $10 \iff s = 1$; for $t = T$, $(z_{T-1}, z_T) = 10 \iff s = T-1$ and $11 \iff s = T$. Thus $H_{\mathrm{prop}, t}|_{\mathcal{H}_{\mathrm{good}}}$ equals the exact clock-state expression in Theorem 2. $\square$
:::`
  },

  'L107-strong-weak-simulation': {
    lemmaSection: String.raw`### Supporting Lemma: Relative-Error Prefix Marginals Yield Approximate Weak Simulation

Theorem 1 shows that *exact* strong simulation of prefix marginals yields an exact ($d_{\mathrm{TV}} = 0$) weak simulator, whereas the closing comparison warns that additive precision behaves completely differently from relative (multiplicative) precision. The following lemma proves rigorously that multiplicative-error strong simulation of prefix marginals still suffices for approximate weak simulation within arbitrary total variation distance $\eta > 0$.

:::lemma Multiplicative Prefix Strong Simulation Implies $\eta$-Approximate Weak Simulation

Let $P_C$ be a probability distribution on $\{0,1\}^k$ ($k \ge 1$), and suppose for a relative error parameter $\varepsilon \in [0, 1/2]$ we have oracle access to estimates $\widetilde{P}_C(y_1 \cdots y_j) \ge 0$ for all $1 \le j \le k$ and $y_1 \cdots y_j \in \{0,1\}^j$ satisfying

$$
(1 - \varepsilon) P_C(y_1 \cdots y_j) \le \widetilde{P}_C(y_1 \cdots y_j) \le (1 + \varepsilon) P_C(y_1 \cdots y_j).
$$

Consider the sequential sampler that generates $Y_1, \dots, Y_k$ by setting, at step $j \in \{1, \dots, k\}$ given already sampled prefix $y_{<j} = y_1 \cdots y_{j-1}$ (empty at $j = 1$),

$$
\widetilde{q}_j(b \mid y_{<j}) = \frac{\widetilde{P}_C(y_{<j} b)}{\widetilde{P}_C(y_{<j} 0) + \widetilde{P}_C(y_{<j} 1)} \qquad (b \in \{0,1\}).
$$

Then:

1. Along every reachable prefix ($Q(y_{<j}) > 0$), we have $P_C(y_{<j}) > 0$ and $\widetilde{P}_C(y_{<j} 0) + \widetilde{P}_C(y_{<j} 1) > 0$, so the algorithm never divides by zero and produces a well-defined joint distribution $Q(y) = \prod_{j=1}^k \widetilde{q}_j(y_j \mid y_{<j})$.
2. For every $y \in \{0,1\}^k$, $Q(y) \ge \left(\frac{1-\varepsilon}{1+\varepsilon}\right)^k P_C(y) \ge (1 - 2k\varepsilon) P_C(y)$, and consequently

$$
d_{\mathrm{TV}}(P_C, Q) \le 2k\varepsilon.
$$

In particular, choosing $\varepsilon \le \frac{\eta}{2k}$ for any $\eta \in (0, 1]$ guarantees $d_{\mathrm{TV}}(P_C, Q) \le \eta$ using $2k$ multiplicative strong-simulation queries per sample.

:::proof

**1. Well-definedness along reachable prefixes.** We prove by induction on $j \in \{1, \dots, k\}$ that any prefix $y_{<j}$ reached with positive probability $Q(y_{<j}) > 0$ satisfies $P_C(y_{<j}) > 0$. For $j = 1$, $P_C(\varnothing) = 1 > 0$. Assuming $P_C(y_{<j}) > 0$, since $P_C(y_{<j} 0) + P_C(y_{<j} 1) = P_C(y_{<j})$ and $1 - \varepsilon \ge 1/2 > 0$, the multiplicative guarantee gives

$$
\widetilde{P}_C(y_{<j} 0) + \widetilde{P}_C(y_{<j} 1) \ge (1 - \varepsilon)\bigl(P_C(y_{<j} 0) + P_C(y_{<j} 1)\bigr) = (1 - \varepsilon) P_C(y_{<j}) > 0,
$$

so $\widetilde{q}_j(b \mid y_{<j})$ is well-defined and sums to $1$ over $b \in \{0,1\}$. Moreover, if $\widetilde{q}_j(b \mid y_{<j}) > 0$, then $\widetilde{P}_C(y_{<j} b) > 0$, which forces $(1+\varepsilon) P_C(y_{<j} b) \ge \widetilde{P}_C(y_{<j} b) > 0$, preserving the invariant $P_C(y_{<j} b) > 0$ for step $j + 1$.

**2. Pointwise lower bound and total variation distance.** Fix any $y = (y_1, \dots, y_k) \in \{0,1\}^k$. If $P_C(y) = 0$, the inequality $Q(y) \ge (1 - 2k\varepsilon) P_C(y)$ holds trivially since $Q(y) \ge 0$. Suppose $P_C(y) > 0$; then $P_C(y_1 \cdots y_j) \ge P_C(y) > 0$ for every $1 \le j \le k$. At each step $j$,

$$
\widetilde{q}_j(y_j \mid y_{<j}) = \frac{\widetilde{P}_C(y_{<j} y_j)}{\widetilde{P}_C(y_{<j} 0) + \widetilde{P}_C(y_{<j} 1)} \ge \frac{(1 - \varepsilon) P_C(y_{<j} y_j)}{(1 + \varepsilon)\bigl(P_C(y_{<j} 0) + P_C(y_{<j} 1)\bigr)} = \frac{1 - \varepsilon}{1 + \varepsilon} \cdot \frac{P_C(y_{<j} y_j)}{P_C(y_{<j})}.
$$

Multiplying over $j = 1, \dots, k$ telescopes the exact marginals to $P_C(y)$:

$$
Q(y) = \prod_{j=1}^k \widetilde{q}_j(y_j \mid y_{<j}) \ge \left(\frac{1 - \varepsilon}{1 + \varepsilon}\right)^k \prod_{j=1}^k \frac{P_C(y_1 \cdots y_j)}{P_C(y_1 \cdots y_{j-1})} = \left(\frac{1 - \varepsilon}{1 + \varepsilon}\right)^k P_C(y).
$$

Next, observe that $(1 - 2\varepsilon)(1 + \varepsilon) = 1 - \varepsilon - 2\varepsilon^2 \le 1 - \varepsilon$, so $\frac{1 - \varepsilon}{1 + \varepsilon} \ge 1 - 2\varepsilon \ge 0$ for $\varepsilon \in [0, 1/2]$. By Bernoulli's inequality—proved by induction on $k \ge 1$, since $(1 - 2\varepsilon)^{k+1} \ge (1 - 2k\varepsilon)(1 - 2\varepsilon) = 1 - 2(k+1)\varepsilon + 4k\varepsilon^2 \ge 1 - 2(k+1)\varepsilon$—we obtain $\left(\frac{1-\varepsilon}{1+\varepsilon}\right)^k \ge (1 - 2\varepsilon)^k \ge 1 - 2k\varepsilon$. Thus $Q(y) \ge (1 - 2k\varepsilon) P_C(y)$ for all $y \in \{0,1\}^k$.

Finally, let $A^+ = \{y \in \{0,1\}^k : P_C(y) > Q(y)\}$. Because $\sum_{y \in \{0,1\}^k} (P_C(y) - Q(y)) = 1 - 1 = 0$, we have $\sum_{y \in A^+} (P_C(y) - Q(y)) = \sum_{y \notin A^+} (Q(y) - P_C(y)) = \frac{1}{2}\sum_{y \in \{0,1\}^k} |P_C(y) - Q(y)| = d_{\mathrm{TV}}(P_C, Q)$. Applying $P_C(y) - Q(y) \le 2k\varepsilon P_C(y)$ on $A^+$ gives

$$
d_{\mathrm{TV}}(P_C, Q) = \sum_{y \in A^+} (P_C(y) - Q(y)) \le 2k\varepsilon \sum_{y \in A^+} P_C(y) \le 2k\varepsilon. \qquad \square
$$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Sequential prefix sampling and additive conditional error propagation).**
Consider the sequential sampler of Theorem 1 on a $k$-bit output distribution $P_C$ on $\{0,1\}^k$.
(a) Suppose for a $2$-bit prefix we are given $P_C(1) = 0.30$ and $P_C(10) = 0.18$. Compute the conditional probabilities $P_C(0 \mid 1)$ and $P_C(1 \mid 1)$ that the sampler assigns after emitting $1$, and verify explicitly that the chain rule recovers $P_C(10)$ and $P_C(11) = P_C(1) - P_C(10)$.
(b) Now suppose that instead of exact conditionals, at each step $j \in \{1, \dots, k\}$ and for every reachable prefix $y_{<j}$ with $P_C(y_{<j}) > 0$, an approximate sampler draws bit $b \in \{0,1\}$ with probability $\widetilde{q}_j(b \mid y_{<j})$ satisfying $|\widetilde{q}_j(0 \mid y_{<j}) - P_C(0 \mid y_{<j})| \le \delta_j$ and $\widetilde{q}_j(1 \mid y_{<j}) = 1 - \widetilde{q}_j(0 \mid y_{<j})$. Prove by induction on $k \ge 1$ that the generated joint distribution $Q(y) = \prod_{j=1}^k \widetilde{q}_j(y_j \mid y_{<j})$ satisfies

$$
d_{\mathrm{TV}}(P_C, Q) \le \sum_{j=1}^k \delta_j.
$$

:::hint
For (b), induct on $k$ using the $\ell_1$ formula $d_{\mathrm{TV}}(P_C, Q) = \frac{1}{2}\sum_{y_{<k}} \sum_{b \in \{0,1\}} |P_C(y_{<k}, b) - Q(y_{<k}, b)|$, splitting prefixes $y_{<k}$ into the cases $P_C(y_{<k}) > 0$ and $P_C(y_{<k}) = 0$.
:::

:::solution
**Formal Proof.**
(a) Since $P_C(1) = 0.30 > 0$, the conditional probability of emitting $0$ next given prefix $1$ is

$$
P_C(0 \mid 1) = \frac{P_C(10)}{P_C(1)} = \frac{0.18}{0.30} = 0.60,
$$

and the conditional probability of emitting $1$ next is $P_C(1 \mid 1) = 1 - P_C(0 \mid 1) = 0.40$. By the chain rule, the sampler emits $10$ with probability $P_C(1) P_C(0 \mid 1) = 0.30 \times 0.60 = 0.18 = P_C(10)$ and $11$ with probability $P_C(1) P_C(1 \mid 1) = 0.30 \times 0.40 = 0.12 = 0.30 - 0.18 = P_C(1) - P_C(10)$.

(b) Let $P_C^{(m)}$ and $Q^{(m)}$ denote the $m$-bit prefix marginal distributions of $P_C$ and $Q$ on $\{0,1\}^m$ for $1 \le m \le k$. We prove by induction on $m$ that $\frac{1}{2}\sum_{z \in \{0,1\}^m} |P_C^{(m)}(z) - Q^{(m)}(z)| \le \sum_{j=1}^m \delta_j$.

**Base case ($m = 1$).** Since $P_C^{(1)}(1) - Q^{(1)}(1) = (1 - P_C^{(1)}(0)) - (1 - Q^{(1)}(0)) = Q^{(1)}(0) - P_C^{(1)}(0)$,

$$
\frac{1}{2}\sum_{b \in \{0,1\}} |P_C^{(1)}(b) - Q^{(1)}(b)| = |P_C(0 \mid \varnothing) - \widetilde{q}_1(0 \mid \varnothing)| \le \delta_1.
$$

**Inductive step ($m \ge 2$).** Write each $m$-bit string as $(z, b)$ with $z \in \{0,1\}^{m-1}$ and $b \in \{0,1\}$, and fix $z \in \{0,1\}^{m-1}$.

- If $P_C^{(m-1)}(z) = 0$, then $P_C^{(m)}(z, b) = 0$ for both $b \in \{0,1\}$, so

$$
\sum_{b \in \{0,1\}} |P_C^{(m)}(z, b) - Q^{(m)}(z, b)| = \sum_{b \in \{0,1\}} Q^{(m-1)}(z) \widetilde{q}_m(b \mid z) = Q^{(m-1)}(z) = |P_C^{(m-1)}(z) - Q^{(m-1)}(z)|.
$$

- If $P_C^{(m-1)}(z) > 0$, adding and subtracting $Q^{(m-1)}(z) P_C(b \mid z)$ inside each term and applying the triangle inequality gives

$$
\begin{aligned}
\sum_{b \in \{0,1\}} |P_C^{(m)}(z, b) - Q^{(m)}(z, b)|
&\le \sum_{b \in \{0,1\}} \Bigl(|P_C^{(m-1)}(z) - Q^{(m-1)}(z)| P_C(b \mid z) + Q^{(m-1)}(z) |P_C(b \mid z) - \widetilde{q}_m(b \mid z)|\Bigr) \\
&= |P_C^{(m-1)}(z) - Q^{(m-1)}(z)| + 2 Q^{(m-1)}(z) |P_C(0 \mid z) - \widetilde{q}_m(0 \mid z)| \\
&\le |P_C^{(m-1)}(z) - Q^{(m-1)}(z)| + 2 \delta_m Q^{(m-1)}(z),
\end{aligned}
$$

where we used $\sum_{b \in \{0,1\}} P_C(b \mid z) = 1$ and $|P_C(1 \mid z) - \widetilde{q}_m(1 \mid z)| = |P_C(0 \mid z) - \widetilde{q}_m(0 \mid z)| \le \delta_m$.

Summing over all $z \in \{0,1\}^{m-1}$ (using $\sum_z Q^{(m-1)}(z) = 1$) and dividing by $2$ gives

$$
d_{\mathrm{TV}}(P_C^{(m)}, Q^{(m)}) \le d_{\mathrm{TV}}(P_C^{(m-1)}, Q^{(m-1)}) + \delta_m \le \sum_{j=1}^m \delta_j
$$

by the inductive hypothesis. Taking $m = k$ yields $d_{\mathrm{TV}}(P_C, Q) \le \sum_{j=1}^k \delta_j$. $\square$
:::

**Exercise 2 (Scheffé's identity and failure of additive strong simulation for weak sampling).**
Let $\Omega = \{0,1\}^k$ and let $P, Q$ be probability distributions on $\Omega$.
(a) Prove Scheffé's identity: $\sup_{A \subseteq \Omega} |P(A) - Q(A)| = \frac{1}{2}\sum_{y \in \Omega} |P(y) - Q(y)|$, and deduce the triangle inequality $d_{\mathrm{TV}}(P, R) \le d_{\mathrm{TV}}(P, Q) + d_{\mathrm{TV}}(Q, R)$ for any third distribution $R$ on $\Omega$.
(b) Prove that for any fixed additive accuracy $\varepsilon \in (0, 1)$, an oracle returning $\varepsilon$-additive estimates $|\widetilde{P}_C(y) - P_C(y)| \le \varepsilon$ of every single-outcome probability $P_C(y)$ (for $y \in \{0,1\}^k$) does not information-theoretically determine a weak simulator within total variation distance $< 1/2$ once $k \ge \lceil \log_2(1/\varepsilon) \rceil + 1$.

:::hint
In (a), split $\Omega$ into $A^+ = \{y : P(y) > Q(y)\}$ and $A^- = \Omega \setminus A^+$, noting $\sum_{y \in \Omega} (P(y) - Q(y)) = 0$. In (b), exhibit two circuits whose output distributions $P_1, P_2$ have $d_{\mathrm{TV}}(P_1, P_2) = 1$ yet share the exact same valid $\varepsilon$-additive table $\widetilde{P}(y) = 0$ for all $y \in \{0,1\}^k$.
:::

:::solution
**Formal Proof.**
(a) Define $A^+ = \{y \in \Omega : P(y) > Q(y)\}$ and $A^- = \Omega \setminus A^+$. Since $\sum_{y \in \Omega} (P(y) - Q(y)) = 1 - 1 = 0$, we have

$$
\sum_{y \in A^+} (P(y) - Q(y)) = \sum_{y \in A^-} (Q(y) - P(y)) = \frac{1}{2}\sum_{y \in \Omega} |P(y) - Q(y)|.
$$

For any subset $A \subseteq \Omega$,

$$
P(A) - Q(A) = \sum_{y \in A \cap A^+} (P(y) - Q(y)) - \sum_{y \in A \cap A^-} (Q(y) - P(y)) \le \sum_{y \in A^+} (P(y) - Q(y)) = \frac{1}{2}\sum_{y \in \Omega} |P(y) - Q(y)|,
$$

and symmetrically $Q(A) - P(A) \le \sum_{y \in A^-} (Q(y) - P(y)) = \frac{1}{2}\sum_{y \in \Omega} |P(y) - Q(y)|$. Thus $|P(A) - Q(A)| \le \frac{1}{2}\sum_{y \in \Omega} |P(y) - Q(y)|$ for all $A \subseteq \Omega$, with equality at $A = A^+$. This proves $\sup_{A \subseteq \Omega} |P(A) - Q(A)| = \frac{1}{2}\sum_{y \in \Omega} |P(y) - Q(y)|$. Finally, for any $A \subseteq \Omega$, $|P(A) - R(A)| \le |P(A) - Q(A)| + |Q(A) - R(A)| \le d_{\mathrm{TV}}(P, Q) + d_{\mathrm{TV}}(Q, R)$; taking the supremum over $A$ yields the triangle inequality.

(b) Choose $k \ge \lceil \log_2(1/\varepsilon) \rceil + 1$, so $2^{k-1} \ge 1/\varepsilon$ and hence $2^{-(k-1)} \le \varepsilon$. Define two $k$-qubit circuits $C_0$ and $C_1$ initialized to $|0^k\rangle$:
- $C_0$ applies $I \otimes H^{\otimes (k-1)}$, producing the distribution $P_0$ that is uniform on $\{0 y' : y' \in \{0,1\}^{k-1}\}$, so $P_0(y) \in \{0, 2^{-(k-1)}\}$ for every $y \in \{0,1\}^k$;
- $C_1$ applies $X \otimes H^{\otimes (k-1)}$, producing the distribution $P_1$ that is uniform on $\{1 y' : y' \in \{0,1\}^{k-1}\}$, so $P_1(y) \in \{0, 2^{-(k-1)}\}$ for every $y \in \{0,1\}^k$.

Because $P_0$ and $P_1$ are supported on disjoint halves of $\{0,1\}^k$ (taking $A = \{y : y_1 = 0\}$ gives $P_0(A) = 1$ and $P_1(A) = 0$), we have $d_{\mathrm{TV}}(P_0, P_1) = 1$. On the other hand, the constant zero estimator $\widetilde{P}(y) = 0$ for all $y \in \{0,1\}^k$ satisfies $|\widetilde{P}(y) - P_b(y)| \le 2^{-(k-1)} \le \varepsilon$ for every $y \in \{0,1\}^k$ and both $b \in \{0, 1\}$. Therefore, any weak-sampling algorithm whose sole access to the circuit is through queries to a valid $\varepsilon$-additive strong simulator receives identical zero responses for $C_0$ and $C_1$ and must output the exact same distribution $Q$. By part (a),

$$
1 = d_{\mathrm{TV}}(P_0, P_1) \le d_{\mathrm{TV}}(P_0, Q) + d_{\mathrm{TV}}(Q, P_1) \implies \max\bigl(d_{\mathrm{TV}}(P_0, Q),\, d_{\mathrm{TV}}(P_1, Q)\bigr) \ge \frac{1}{2},
$$

so no such algorithm can achieve $d_{\mathrm{TV}} < 1/2$ on both $C_0$ and $C_1$. $\square$
:::

**Exercise 3 (Stabilizer probability dichotomy vs. a single Toffoli gate).**
Let $|\psi\rangle$ be an $n$-qubit stabilizer state, meaning there exists an abelian subgroup $\mathcal{S}$ of the $n$-qubit Pauli group $\mathcal{P}_n$ such that $-I \notin \mathcal{S}$, $|\mathcal{S}| = 2^n$, and $|\psi\rangle\langle\psi| = \Pi_{\mathcal{S}} := \frac{1}{2^n}\sum_{g \in \mathcal{S}} g$ (with $g|\psi\rangle = |\psi\rangle$ for all $g \in \mathcal{S}$).
(a) Let $P \in \mathcal{P}_n$ be any Hermitian Pauli operator ($P^\dagger = P$, $P^2 = I$). Prove rigorously that measuring the binary observable $P$ on $|\psi\rangle$ via projectors $\Pi_{\pm} = \frac{I \pm P}{2}$ produces outcome probability $\langle \psi | \Pi_+ | \psi \rangle \in \{0, 1/2, 1\}$ (according to whether $\pm P \in \mathcal{S}$ or $P$ anticommutes with some $h \in \mathcal{S}$), and deduce that every marginal probability $P_C(y)$ of sequential Pauli measurements on a Clifford circuit lies in $\{0, 2^{-r}\}$ for an integer $0 \le r \le k$.
(b) Construct an explicit $3$-qubit circuit $C_\varphi$ (using Hadamard, $X$, and one $\mathrm{Toffoli}$ gate) for $\varphi(x_1, x_2) = x_1 \lor x_2$ as in Theorem 2 Part 1, compute $P_{C_\varphi}(\mathrm{out}=1)$ explicitly, and prove that no stabilizer circuit can realize this output distribution.

:::hint
In (a), split into two cases: either $P$ commutes with every $g \in \mathcal{S}$ (use $g(P|\psi\rangle) = P|\psi\rangle$ and $\dim \mathrm{range}(\Pi_{\mathcal{S}}) = \operatorname{Tr}(\Pi_{\mathcal{S}}) = 1$ to show $P|\psi\rangle = \pm|\psi\rangle$), or $P$ anticommutes with some $h \in \mathcal{S}$ (conjugate $\langle \psi | P | \psi \rangle$ by $h$). Notice also that every pair of $n$-qubit Pauli operators either commutes or anticommutes.
:::

:::solution
**Formal Proof.**
(a) Because every $n$-qubit Pauli operator is a tensor product of single-qubit operators in $\{I, X, Y, Z\}$ up to phase $\{\pm 1, \pm i\}$, any two elements of $\mathcal{P}_n$ either commute or anticommute. Let $P \in \mathcal{P}_n$ satisfy $P^\dagger = P$ and $P^2 = I$.

- *Case 1: $P$ commutes with every $g \in \mathcal{S}$.* For every $g \in \mathcal{S}$, $g(P|\psi\rangle) = P(g|\psi\rangle) = P|\psi\rangle$, so $\Pi_{\mathcal{S}}(P|\psi\rangle) = \frac{1}{2^n}\sum_{g \in \mathcal{S}} g(P|\psi\rangle) = P|\psi\rangle$. Since $\Pi_{\mathcal{S}} = |\psi\rangle\langle\psi|$ has rank $1$, $P|\psi\rangle = \lambda |\psi\rangle$ for some scalar $\lambda = \langle\psi|P|\psi\rangle$. Applying $P$ again gives $|\psi\rangle = P^2|\psi\rangle = \lambda^2|\psi\rangle$, so $\lambda \in \{1, -1\}$. Hence $\langle\psi|\Pi_+|\psi\rangle = \frac{1 + \lambda}{2} \in \{0, 1\}$ (specifically $1$ when $\lambda = 1$ and $0$ when $\lambda = -1$).
- *Case 2: $P$ anticommutes with some $h \in \mathcal{S}$, i.e., $h P = -P h$.* Since $h$ is Hermitian ($h \in \mathcal{S}$ and $-I \notin \mathcal{S}$ implies $h^2 = I$, $h^\dagger = h$) and $h|\psi\rangle = |\psi\rangle$, we obtain

$$
\langle\psi|P|\psi\rangle = \langle\psi|h^\dagger P h|\psi\rangle = \langle\psi|h(-h P)|\psi\rangle = -\langle\psi|P|\psi\rangle,
$$

which forces $\langle\psi|P|\psi\rangle = 0$ and therefore $\langle\psi|\Pi_+|\psi\rangle = \frac{1}{2}(1 + 0) = \frac{1}{2}$.

When $k$ sequential Pauli measurements are performed on a stabilizer circuit (where each post-measurement state after a nonzero-probability outcome remains a stabilizer state on the surviving stabilizer subgroup), the chain rule expresses $P_C(y_1 \cdots y_k) = \prod_{j=1}^k \Pr[Y_j = y_j \mid y_1 \cdots y_{j-1}]$. Each factor belongs to $\{0, 1/2, 1\}$. If any factor is $0$, the product is $0$; otherwise, letting $r \in \{0, \dots, k\}$ be the number of factors equal to $1/2$, we have $P_C(y) = 2^{-r}$.

(b) For $\varphi(x_1, x_2) = x_1 \lor x_2 = \neg(\neg x_1 \land \neg x_2)$, initialize three qubits $|0\rangle_1 |0\rangle_2 |0\rangle_{\mathrm{out}}$ and apply:
1. $H \otimes H \otimes I$ to prepare $\frac{1}{2}\sum_{x_1, x_2 \in \{0,1\}} |x_1, x_2\rangle |0\rangle_{\mathrm{out}}$;
2. $X \otimes X \otimes I$, then $\mathrm{Toffoli}_{1,2 \to \mathrm{out}}$, then $X \otimes X \otimes I$ (computing $\neg x_1 \land \neg x_2$ onto the output qubit);
3. $I \otimes I \otimes X$ to negate the output qubit into $\neg(\neg x_1 \land \neg x_2) = x_1 \lor x_2$.

The resulting state is

$$
|\Psi_\varphi\rangle = \frac{1}{2}\Bigl(|00\rangle|0\rangle_{\mathrm{out}} + |01\rangle|1\rangle_{\mathrm{out}} + |10\rangle|1\rangle_{\mathrm{out}} + |11\rangle|1\rangle_{\mathrm{out}}\Bigr).
$$

Measuring the output qubit in the $Z$-basis yields outcome $1$ with probability

$$
P_{C_\varphi}(\mathrm{out} = 1) = \frac{|\{x \in \{0,1\}^2 : x_1 \lor x_2 = 1\}|}{4} = \frac{3}{4}.
$$

Since $2^{-1} = \frac{1}{2} < \frac{3}{4} < 1 = 2^0$, we have $\frac{3}{4} \notin \{0, 2^{-r} : r \in \mathbb{Z}_{\ge 0}\}$. By part (a), no circuit consisting solely of $|0\rangle$ preparation, Clifford gates, and Pauli measurements can produce marginal probability $3/4$. $\square$
:::`
  },

  'L108-hamiltonian-simulation-cost': {
    lemmaSection: String.raw`### Supporting Lemma: Matrix-Exponential Calculus and Integral Remainder Bounds

The Lie–Trotter and Strang–Suzuki proofs in Theorems 1 and 2 differentiate unitary exponentials, bound integrals of operator-valued paths by integrating operator norms, and expand conjugated operators via Taylor's theorem with integral remainder. This lemma establishes all three analytical tools rigorously from the power series definition of the matrix exponential and the induced operator norm.

:::lemma Matrix-Exponential Differentiation, Integral Norm Bound, and Taylor Remainder

Let $A, B \in \mathbb{C}^{d \times d}$ be finite-dimensional Hermitian matrices, and let $\|\cdot\|$ denote the induced Euclidean operator norm $\|M\| = \sup_{\|v\|_2 = 1}\|Mv\|_2$. Then:

1. **Exponential derivative and conjugation rule:** For any $M \in \mathbb{C}^{d \times d}$, the series $e^{uM} = \sum_{k=0}^\infty \frac{u^k}{k!} M^k$ is smooth in $u \in \mathbb{R}$ with $\frac{d}{du} e^{uM} = M e^{uM} = e^{uM} M$. Consequently, $g(u) = e^{-iuA} B e^{iuA}$ has derivatives

$$
g'(u) = -i e^{-iuA} [A, B] e^{iuA}, \qquad g''(u) = -e^{-iuA} [A, [A, B]] e^{iuA}.
$$

2. **Integral operator-norm inequality:** For any continuous matrix-valued function $F : [a, b] \to \mathbb{C}^{d \times d}$ ($a \le b$),

$$
\left\|\int_a^b F(u)\,du\right\| \le \int_a^b \|F(u)\|\,du.
$$

3. **Taylor's theorem with integral remainder:** For any $C^2$ matrix-valued function $F : \mathbb{R} \to \mathbb{C}^{d \times d}$ and $s \in \mathbb{R}$,

$$
F(s) = F(0) + \int_0^s F'(u)\,du = F(0) + s F'(0) + \int_0^s (s - u) F''(u)\,du.
$$

:::proof

**1. Exponential derivative and commutator conjugation.** Since $\|M^k\| \le \|M\|^k$ by submultiplicativity, on every bounded interval $[-R, R]$ the entries of $\frac{u^k}{k!} M^k$ are bounded in absolute value by $\frac{R^k}{k!}\|M\|^k$, and the termwise derivative series $\sum_{k=1}^\infty \frac{u^{k-1}}{(k-1)!} M^k = M e^{uM} = e^{uM} M$ converges uniformly on $[-R, R]$ by the Weierstrass M-test. Hence $\frac{d}{du} e^{uM} = M e^{uM} = e^{uM} M$.

Applying the product rule to $g(u) = e^{-iuA} B e^{iuA}$ yields

$$
g'(u) = \bigl(-i A e^{-iuA}\bigr) B e^{iuA} + e^{-iuA} B \bigl(i e^{iuA} A\bigr) = -i e^{-iuA} (AB - BA) e^{iuA} = -i e^{-iuA} [A, B] e^{iuA},
$$

because $A$ commutes with $e^{-iuA}$ and $e^{iuA}$. Applying the exact same identity with $B$ replaced by $-i[A, B]$ gives $g''(u) = (-i)^2 e^{-iuA}[A, [A, B]]e^{iuA} = -e^{-iuA}[A, [A, B]]e^{iuA}$.

**2. Integral norm inequality.** First note that $u \mapsto \|F(u)\|$ is continuous because $|\|F(u)\| - \|F(v)\|| \le \|F(u) - F(v)\| \to 0$ as $u \to v$, so $\int_a^b \|F(u)\|\,du$ exists. Fix arbitrary unit vectors $v, w \in \mathbb{C}^d$ ($\|v\|_2 = \|w\|_2 = 1$). By linearity of the entrywise Riemann integral, Cauchy–Schwarz, and the definition of the induced Euclidean operator norm,

$$
\left|\left\langle w, \left(\int_a^b F(u)\,du\right) v \right\rangle\right| = \left|\int_a^b \langle w, F(u) v \rangle\,du\right| \le \int_a^b |\langle w, F(u) v \rangle|\,du \le \int_a^b \|w\|_2 \|F(u) v\|_2\,du \le \int_a^b \|F(u)\|\,du.
$$

For any vector $y \in \mathbb{C}^d$, $\|y\|_2 = \sup_{\|w\|_2 = 1} |\langle w, y \rangle|$ (taking $w = y / \|y\|_2$ when $y \neq 0$). Setting $y = (\int_a^b F(u)\,du) v$ and taking the supremum first over $\|w\|_2 = 1$ and then over $\|v\|_2 = 1$ yields

$$
\left\|\int_a^b F(u)\,du\right\| = \sup_{\|v\|_2 = 1} \sup_{\|w\|_2 = 1} \left|\left\langle w, \left(\int_a^b F(u)\,du\right) v \right\rangle\right| \le \int_a^b \|F(u)\|\,du.
$$

**3. Taylor integral remainder.** Applying the Fundamental Theorem of Calculus entrywise to $F$ on $[0, s]$ (or $[s, 0]$ if $s < 0$) gives $F(s) - F(0) = \int_0^s F'(u)\,du$. Integrating by parts entrywise with $w(u) = -(s - u)$ ($w'(u) = 1$, $w(s) = 0$, $w(0) = -s$) yields

$$
\int_0^s F'(u)\,du = \Bigl[-(s - u) F'(u)\Bigr]_{u=0}^{u=s} - \int_0^s -(s - u) F''(u)\,du = s F'(0) + \int_0^s (s - u) F''(u)\,du.
$$

Adding $F(0)$ completes the identity, and specializing to $F(u) = e^{-iuA} B e^{iuA}$ recovers the exact first- and second-order integral remainders used in Theorems 1 and 2. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Commuting splittings, scaling under perturbations, and explicit Trotter step counts).**
Let $H = A + B$ be a sum of finite-dimensional Hermitian operators, and recall the Lie–Trotter formula $S_1(\tau) = e^{-i\tau A} e^{-i\tau B}$ and Strang–Suzuki formula $S_2(\tau) = e^{-i\tau A/2} e^{-i\tau B} e^{-i\tau A/2}$.
(a) Prove directly from the matrix-exponential power series that whenever $[A, B] = 0$, we have $e^{-i\tau A} e^{-i\tau B} = e^{-i\tau(A+B)}$ for all $\tau \in \mathbb{R}$, and verify that $A = I \otimes X$ and $B = Z \otimes I$ satisfy $[A, B] = 0$ so that $S_1(t/r)^r = e^{-it(A+B)}$ is exact for $r = 1$.
(b) Now fix $A = X$ and $B = \alpha Z$ ($\alpha \in (0, 1]$) on a single qubit. Compute $\|[A, B]\|$, $\|[B, [B, A]]\|$, and $\|[A, [A, B]]\|$ exactly as functions of $\alpha$. Using Theorems 1 and 2, determine the guaranteed step counts $r_1(\alpha)$ (for $S_1$) and $r_2(\alpha)$ (for $S_2$) needed to achieve error at most $\epsilon = 10^{-2}$ at time $t = 10$, and compare $\alpha = 1$ ($B = Z$) against $\alpha = 0.1$ ($B = 0.1 Z$).

:::hint
In (a), multiply the absolutely convergent power series for $e^{-i\tau A}$ and $e^{-i\tau B}$ using the Cauchy product and binomial theorem for commuting matrices. In (b), use the Pauli commutation relations $[X, Z] = -2iY$, $[X, Y] = 2iZ$, and $[Z, Y] = -2iX$, together with $\|X\| = \|Y\| = \|Z\| = 1$.
:::

:::solution
**Formal Proof.**
(a) Since $\|(-i\tau A)^j / j!\| \le |\tau|^j \|A\|^j / j!$ and $\sum_{j=0}^\infty \frac{|\tau|^j \|A\|^j}{j!} < \infty$ (and similarly for $B$), the matrix series for $e^{-i\tau A}$ and $e^{-i\tau B}$ converge absolutely in operator norm. Multiplying via the Cauchy product gives

$$
e^{-i\tau A} e^{-i\tau B} = \sum_{m=0}^\infty \sum_{j=0}^m \frac{(-i\tau)^j A^j}{j!} \frac{(-i\tau)^{m-j} B^{m-j}}{(m-j)!} = \sum_{m=0}^\infty \frac{(-i\tau)^m}{m!} \sum_{j=0}^m \binom{m}{j} A^j B^{m-j}.
$$

Because $AB = BA$, the binomial identity $\sum_{j=0}^m \binom{m}{j} A^j B^{m-j} = (A + B)^m$ holds for every $m \ge 0$ (proved by induction on $m$). Hence $e^{-i\tau A} e^{-i\tau B} = \sum_{m=0}^\infty \frac{(-i\tau)^m}{m!}(A+B)^m = e^{-i\tau(A+B)}$. For $A = I \otimes X$ and $B = Z \otimes I$, the mixed-product property of tensor products gives

$$
[A, B] = (I \otimes X)(Z \otimes I) - (Z \otimes I)(I \otimes X) = Z \otimes X - Z \otimes X = 0,
$$

so $S_1(t/r)^r = (e^{-i(t/r)(A+B)})^r = e^{-it(A+B)}$ is exact even at $r = 1$.

(b) For $A = X$ and $B = \alpha Z$, using $XZ = -iY$, $ZX = iY$, $XY = iZ$, $YX = -iZ$, $ZY = -iX$, $YZ = iX$, and unitarily diagonalizable Pauli matrices with eigenvalues $\pm 1$ (so $\|X\| = \|Y\| = \|Z\| = 1$):
- $[A, B] = \alpha [X, Z] = -2i\alpha Y$, hence $\|[A, B]\| = 2\alpha$.
- $[B, [B, A]] = \alpha^2 [Z, 2iY] = 2i\alpha^2 (ZY - YZ) = 4\alpha^2 X$, hence $\|[B, [B, A]]\| = 4\alpha^2$.
- $[A, [A, B]] = \alpha [X, -2iY] = -2i\alpha (XY - YX) = 4\alpha Z$, hence $\|[A, [A, B]]\| = 4\alpha$.

By Theorem 1 Part 2, $S_1(t/r)^r$ has error at most $\frac{t^2}{2r}\|[A, B]\| = \frac{t^2 \alpha}{r}$, which is $\le \epsilon$ whenever $r \ge r_1(\alpha) := \lceil \frac{t^2 \alpha}{\epsilon} \rceil$. At $t = 10$ and $\epsilon = 10^{-2}$, $\frac{t^2}{\epsilon} = 10{,}000$, so:
- for $\alpha = 1$ ($B = Z$), $r_1(1) = 10{,}000$;
- for $\alpha = 0.1$ ($B = 0.1 Z$), $r_1(0.1) = 1{,}000$ (a factor-of-$10$ reduction proportional to $\alpha$).

By Theorem 2 Part 1, $S_2(t/r)^r$ has error at most

$$
\frac{t^3}{12 r^2}\|[B, [B, A]]\| + \frac{t^3}{24 r^2}\|[A, [A, B]]\| = \frac{t^3}{r^2}\left(\frac{4\alpha^2}{12} + \frac{4\alpha}{24}\right) = \frac{t^3 \alpha (2\alpha + 1)}{6 r^2},
$$

which is $\le \epsilon$ whenever $r \ge r_2(\alpha) := \left\lceil \sqrt{\frac{t^3 \alpha (2\alpha + 1)}{6\epsilon}} \right\rceil$. At $t = 10$ and $\epsilon = 10^{-2}$, $\frac{t^3}{6\epsilon} = \frac{100{,}000}{6}$:
- for $\alpha = 1$, $r_2(1) = \lceil \sqrt{50{,}000} \rceil = 224$ (since $223^2 = 49{,}729 < 50{,}000 < 224^2 = 50{,}176$);
- for $\alpha = 0.1$, $r_2(0.1) = \lceil \sqrt{2{,}000} \rceil = 45$ (since $44^2 = 1{,}936 < 2{,}000 < 45^2 = 2{,}025$). $\square$
:::

**Exercise 2 (Correctness of the Pauli-exponential basis-rotation and parity-CNOT circuit).**
Let $P = P_1 \otimes \dots \otimes P_n$ ($P_j \in \{I, X, Y, Z\}$) be a non-identity $n$-qubit Pauli string with support $S = \{j \in \{1, \dots, n\} : P_j \neq I\} \neq \varnothing$, fix a target wire $j_* \in S$, and let $c \in \mathbb{R}$ and $t \in \mathbb{R}$.
(a) Define $V = \bigotimes_{j=1}^n V_j$, where $V_j = H$ if $P_j = X$, $V_j = H S^\dagger$ if $P_j = Y$ (with $S = |0\rangle\langle 0| + i|1\rangle\langle 1|$), and $V_j = I$ if $P_j \in \{I, Z\}$. Define $C = \prod_{j \in S \setminus \{j_*\}} \mathrm{CNOT}_{j \to j_*}$. Prove explicitly that $(CV) P (CV)^\dagger = Z_{j_*}$.
(b) Prove from the power series of the matrix exponential that $U e^{-itc A} U^\dagger = e^{-itc (U A U^\dagger)}$ for every unitary $U$ and matrix $A$, and deduce using $R_z(\theta) = e^{-i(\theta/2) Z}$ that

$$
e^{-itc P} = V^\dagger C^\dagger \bigl(R_z(2tc)_{j_*}\bigr) C V.
$$

:::hint
In (a), compute $V_j P_j V_j^\dagger$ on each wire $j \in S$ first to get $V P V^\dagger = \bigotimes_{j \in S} Z_j$, then evaluate $C^\dagger Z_{j_*} C$ on every computational-basis state $|x\rangle$ ($x \in \{0,1\}^n$).
:::

:::solution
**Formal Proof.**
(a) On each single-qubit wire $j \in \{1, \dots, n\}$:
- if $P_j = I$, then $V_j I V_j^\dagger = I$;
- if $P_j = Z$, then $V_j Z V_j^\dagger = I Z I = Z$;
- if $P_j = X$, then $H X H^\dagger = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} = Z$;
- if $P_j = Y$, then $S^\dagger Y S = \begin{pmatrix} 1 & 0 \\ 0 & -i \end{pmatrix}\begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & i \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = X$, so $(HS^\dagger) Y (HS^\dagger)^\dagger = H X H = Z$.

Hence $V P V^\dagger = \bigotimes_{j=1}^n (V_j P_j V_j^\dagger) = \bigotimes_{j \in S} Z_j$, where $Z_j$ acts as $Z$ on wire $j$ and $I$ elsewhere.

Next, observe that each gate $\mathrm{CNOT}_{j \to j_*}$ with $j \in S \setminus \{j_*\}$ flips bit $j_*$ by $x_j$ while leaving every other bit $x_k$ ($k \neq j_*$) unchanged, and these gates commute because they all target $j_*$ and none changes any control bit $j \in S \setminus \{j_*\}$. On every computational-basis state $|x\rangle$ ($x \in \{0,1\}^n$), $C|x\rangle = |x'\rangle$ where $x'_{j_*} = x_{j_*} \oplus \bigoplus_{j \in S \setminus \{j_*\}} x_j = \bigoplus_{j \in S} x_j$ and $x'_k = x_k$ for $k \neq j_*$. Therefore

$$
Z_{j_*} C |x\rangle = (-1)^{x'_{j_*}} C |x\rangle = (-1)^{\bigoplus_{j \in S} x_j} C |x\rangle = C \left(\prod_{j \in S} (-1)^{x_j} |x\rangle\right) = C \left(\bigotimes_{j \in S} Z_j\right) |x\rangle.
$$

Since this holds for every basis vector $|x\rangle$, we have $Z_{j_*} C = C \bigl(\bigotimes_{j \in S} Z_j\bigr)$, i.e., $C \bigl(\bigotimes_{j \in S} Z_j\bigr) C^\dagger = Z_{j_*}$. Combining with $V P V^\dagger = \bigotimes_{j \in S} Z_j$ yields $(CV) P (CV)^\dagger = Z_{j_*}$.

(b) For any unitary $U$ ($U^\dagger U = U U^\dagger = I$) and matrix $A$, induction on $m \ge 0$ gives $(U A U^\dagger)^m = U A^m U^\dagger$. By continuity of matrix multiplication,

$$
U e^{-itc A} U^\dagger = U \left(\sum_{m=0}^\infty \frac{(-itc)^m}{m!} A^m\right) U^\dagger = \sum_{m=0}^\infty \frac{(-itc)^m}{m!} (U A U^\dagger)^m = e^{-itc (U A U^\dagger)}.
$$

Applying this identity with $U = CV$ and $A = P$ (and noting $(CV) P (CV)^\dagger = Z_{j_*}$ from part (a)) gives

$$
(CV) e^{-itc P} (CV)^\dagger = e^{-itc Z_{j_*}} = R_z(2tc)_{j_*},
$$

since $R_z(2tc) = e^{-i(2tc/2) Z} = e^{-itc Z}$ on wire $j_*$ and $I$ elsewhere. Conjugating on the left by $(CV)^\dagger = V^\dagger C^\dagger$ and on the right by $CV$ yields $e^{-itc P} = V^\dagger C^\dagger (R_z(2tc)_{j_*}) C V$. $\square$
:::

**Exercise 3 (Many-term Lie–Trotter bound and optimal Trotter–synthesis budget).**
Let $H = \sum_{j=1}^m H_j$ be a sum of $m \ge 1$ finite-dimensional Hermitian matrices, and define the $m$-term first-order product formula $S_1^{(m)}(\tau) = \prod_{j=1}^m e^{-i\tau H_j} = e^{-i\tau H_1} \cdots e^{-i\tau H_m}$.
(a) Prove by induction on $m \ge 1$ (using Theorem 1 and unitary invariance) that for every $t \in \mathbb{R}$ and integer $r \ge 1$,

$$
\left\|e^{-it\sum_{j=1}^m H_j} - S_1^{(m)}(t/r)^r\right\| \le \frac{t^2}{2r} \sum_{1 \le j < k \le m} \|[H_j, H_k]\|.
$$

(b) Suppose each term exponential $e^{-i(t/r) H_j}$ is synthesized as $\widetilde{V}_{j}$ with Clifford+$T$ error $\|e^{-i(t/r)H_j} - \widetilde{V}_j\| \le \delta$ at gate cost $c_0 \log_2^\gamma(1/\delta)$ (for constants $c_0 > 0, \gamma \ge 1$, assuming $\delta \le 1/2$). Using Theorem 2 Part 2 with $\epsilon_{\mathrm{Trotter}} = \epsilon_{\mathrm{syn}} = \epsilon / 2$ ($\epsilon \in (0, 1]$) and setting $\Gamma = \sum_{1 \le j < k \le m} \|[H_j, H_k]\| > 0$, show how to choose $r$ and $\delta$ to guarantee total error $\le \epsilon$ and bound the resulting total Clifford+$T$ gate count.

:::hint
In (a), prove the single-step bound $\left\|e^{-i\tau\sum_{j=1}^m H_j} - \prod_{j=1}^m e^{-i\tau H_j}\right\| \le \frac{\tau^2}{2}\sum_{1 \le j < k \le m} \|[H_j, H_k]\|$ by splitting $H = H_1 + \sum_{k=2}^m H_k$, applying Theorem 1 Part 2 at $r = 1$ plus unitary invariance $\|e^{-i\tau H_1} X\| = \|X\|$, and then telescoping across $r$ steps.
:::

:::solution
**Formal Proof.**
(a) Fix $\tau = t/r$. We first prove by induction on $m \ge 1$ the single-step bound

$$
\left\|e^{-i\tau \sum_{j=1}^m H_j} - \prod_{j=1}^m e^{-i\tau H_j}\right\| \le \frac{\tau^2}{2}\sum_{1 \le j < k \le m} \|[H_j, H_k]\|.
$$

For $m = 1$, the left-hand side is $\|e^{-i\tau H_1} - e^{-i\tau H_1}\| = 0$ and the empty sum on the right-hand side is $0$. Suppose the single-step inequality holds for $m - 1$ ($m \ge 2$). Set $A = H_1$ and $B = \sum_{k=2}^m H_k$ (both Hermitian). Adding and subtracting $e^{-i\tau A} e^{-i\tau B}$ and applying the triangle inequality gives

$$
\left\|e^{-i\tau(A+B)} - e^{-i\tau A}\prod_{j=2}^m e^{-i\tau H_j}\right\| \le \left\|e^{-i\tau(A+B)} - e^{-i\tau A}e^{-i\tau B}\right\| + \left\|e^{-i\tau A}\left(e^{-i\tau B} - \prod_{j=2}^m e^{-i\tau H_j}\right)\right\|.
$$

By Theorem 1 Part 2 with $r = 1$ and linearity of the commutator, the first term is at most

$$
\frac{\tau^2}{2}\|[A, B]\| = \frac{\tau^2}{2}\left\|\sum_{k=2}^m [H_1, H_k]\right\| \le \frac{\tau^2}{2}\sum_{k=2}^m \|[H_1, H_k]\|.
$$

By unitary invariance of the operator norm ($\|e^{-i\tau A} M\| = \|M\|$) and the inductive hypothesis on the $m - 1$ terms $H_2, \dots, H_m$, the second term is at most $\frac{\tau^2}{2}\sum_{2 \le j < k \le m} \|[H_j, H_k]\|$. Adding the two bounds yields $\frac{\tau^2}{2}\sum_{1 \le j < k \le m} \|[H_j, H_k]\|$. Finally, applying the unitary telescoping lemma (Theorem 1 Part 1) to $U_s = e^{-i\tau H}$ and $V_s = S_1^{(m)}(\tau)$ across $s = 1, \dots, r$ multiplies the single-step error by $r$, giving

$$
\left\|e^{-it\sum_{j=1}^m H_j} - S_1^{(m)}(t/r)^r\right\| \le r \cdot \frac{(t/r)^2}{2}\sum_{1 \le j < k \le m} \|[H_j, H_k]\| = \frac{t^2}{2r}\sum_{1 \le j < k \le m} \|[H_j, H_k]\|.
$$

(b) Choose $r = \max\!\left(1,\, \left\lceil \frac{t^2 \Gamma}{\epsilon} \right\rceil\right)$, so by part (a) the Trotter error satisfies $\frac{t^2 \Gamma}{2r} \le \frac{\epsilon}{2} = \epsilon_{\mathrm{Trotter}}$. Across $r$ steps of $m$ term exponentials, the total number of synthesized exponentials is $K = mr$. Setting the per-exponential synthesis tolerance to

$$
\delta = \frac{\epsilon_{\mathrm{syn}}}{K} = \frac{\epsilon}{2mr},
$$

(noting $\delta \le 1/2$ since $\epsilon \le 1$ and $mr \ge 1$), Theorem 2 Part 2 guarantees that the total operator-norm error of the synthesized product $\bigl(\prod_{j=1}^m \widetilde{V}_j\bigr)^r$ is at most $\epsilon_{\mathrm{Trotter}} + \epsilon_{\mathrm{syn}} = \frac{\epsilon}{2} + \frac{\epsilon}{2} = \epsilon$. The total Clifford+$T$ gate count is then

$$
K \cdot c_0 \log_2^\gamma\!\left(\frac{1}{\delta}\right) = c_0 m r \log_2^\gamma\!\left(\frac{2mr}{\epsilon}\right) = O\!\left(m\left(1 + \frac{t^2 \Gamma}{\epsilon}\right) \log_2^\gamma\!\left(\frac{m}{\epsilon}\left(1 + \frac{t^2 \Gamma}{\epsilon}\right)\right)\right). \qquad \square
$$
:::`
  },

  'L109-group-homomorphisms-kernels': {
    lemmaSection: String.raw`### Supporting Lemma: Homomorphism Composition, Subgroup Pullbacks, and Order Divisibility

Theorems 1 and 2 establish the basic behavior of a single group homomorphism $\phi : G \to H$ on identities, inverses, kernels, and images. The following lemma records how homomorphisms compose, how they transport arbitrary subgroups forward and backward, and why they force element orders in the image to divide element orders in the domain.

:::lemma Composition, Subgroup Transport, and Element-Order Divisibility

Let $\phi : (G, \cdot) \to (H, *)$ and $\psi : (H, *) \to (K, \diamond)$ be group homomorphisms.

1. **Composition:** The composite map $\psi \circ \phi : G \to K$ is a group homomorphism satisfying $\ker(\phi) \le \ker(\psi \circ \phi)$ and $\operatorname{im}(\psi \circ \phi) \le \operatorname{im}(\psi)$.
2. **Subgroup pushforward and pullback:** If $A \le G$, then $\phi(A) = \{\phi(a) : a \in A\}$ is a subgroup of $H$; if $B \le H$, then $\phi^{-1}(B) = \{g \in G : \phi(g) \in B\}$ is a subgroup of $G$ containing $\ker(\phi)$.
3. **Order divisibility:** If $g \in G$ has finite order $m \ge 1$ (the least positive integer with $g^m = e_G$), then $\phi(g)$ has finite order $d$ in $H$ and $d \mid m$; moreover, if $\phi$ is a monomorphism, then $d = m$.

:::proof

**1. Composition.** For any $a, b \in G$, applying the homomorphism law first to $\phi$ and then to $\psi$ gives

$$
(\psi \circ \phi)(a \cdot b) = \psi\bigl(\phi(a \cdot b)\bigr) = \psi\bigl(\phi(a) * \phi(b)\bigr) = \psi(\phi(a)) \diamond \psi(\phi(b)) = (\psi \circ \phi)(a) \diamond (\psi \circ \phi)(b).
$$

Hence $\psi \circ \phi$ is a group homomorphism, so $\ker(\psi \circ \phi) \le G$ and $\operatorname{im}(\psi \circ \phi) \le K$ by Theorem 2. If $x \in \ker(\phi)$, then $\phi(x) = e_H$, so $(\psi \circ \phi)(x) = \psi(e_H) = e_K$ by Theorem 1, showing $\ker(\phi) \subseteq \ker(\psi \circ \phi)$; since both are subgroups of $G$, $\ker(\phi) \le \ker(\psi \circ \phi)$. Likewise, every $(\psi \circ \phi)(g) = \psi(\phi(g))$ belongs to $\operatorname{im}(\psi)$, so $\operatorname{im}(\psi \circ \phi) \le \operatorname{im}(\psi)$.

**2. Subgroup pushforward and pullback.** Let $A \le G$. Since $e_G \in A$, Theorem 1 gives $e_H = \phi(e_G) \in \phi(A)$. If $u, v \in \phi(A)$, write $u = \phi(a_1)$ and $v = \phi(a_2)$ with $a_1, a_2 \in A$; then $u * v = \phi(a_1) * \phi(a_2) = \phi(a_1 \cdot a_2) \in \phi(A)$ because $a_1 \cdot a_2 \in A$, and $u^{-1} = \phi(a_1)^{-1} = \phi(a_1^{-1}) \in \phi(A)$ because $a_1^{-1} \in A$. Thus $\phi(A) \le H$.

Now let $B \le H$. Since $\phi(e_G) = e_H \in B$, we have $e_G \in \phi^{-1}(B)$. If $x, y \in \phi^{-1}(B)$, then $\phi(x), \phi(y) \in B$, so $\phi(x \cdot y) = \phi(x) * \phi(y) \in B$ and $\phi(x^{-1}) = \phi(x)^{-1} \in B$, giving $x \cdot y \in \phi^{-1}(B)$ and $x^{-1} \in \phi^{-1}(B)$. Hence $\phi^{-1}(B) \le G$. Since $e_H \in B$, every $x \in \ker(\phi)$ has $\phi(x) = e_H \in B$, so $\ker(\phi) \le \phi^{-1}(B)$.

**3. Order divisibility.** Suppose $g \in G$ has finite order $m \ge 1$, so $g^m = e_G$. By Theorem 1, $\phi(g)^m = \phi(g^m) = \phi(e_G) = e_H$, so the set $S = \{k \in \mathbb{Z}_{>0} : \phi(g)^k = e_H\}$ is nonempty (it contains $m$). By the Well-Ordering Principle, $S$ has a least element $d \ge 1$, which is the order of $\phi(g)$ in $H$. By the Division Algorithm in $\mathbb{Z}$, write $m = qd + r$ with $q \in \mathbb{Z}$ and $0 \le r < d$. Using Theorem 1 and $\phi(g)^d = e_H$,

$$
e_H = \phi(g)^m = \phi(g)^{qd + r} = (\phi(g)^d)^q * \phi(g)^r = e_H^q * \phi(g)^r = \phi(g)^r.
$$

If $r > 0$, then $r \in S$ with $r < d$, contradicting the minimality of $d$. Thus $r = 0$, proving $d \mid m$. Finally, if $\phi$ is a monomorphism, then $\phi(g^d) = \phi(g)^d = e_H = \phi(e_G)$ implies $g^d = e_G$ by injectivity. Since $m$ is the smallest positive integer satisfying $g^m = e_G$ and $d \ge 1$, we have $m \le d$; combining with $d \mid m$ forces $d = m$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Well-definedness, kernel, image, and uniform fibers of a modular projection).**
Define $\phi : (\mathbb{Z}/6\mathbb{Z}, +) \to (\mathbb{Z}/3\mathbb{Z}, +)$ by $\phi([x]_6) = [x]_3$, where $[x]_n = x + n\mathbb{Z}$ denotes the congruence class of $x \in \mathbb{Z}$ modulo $n$.
(a) Prove formally that $\phi$ is well-defined (independent of the chosen representative $x \in [x]_6$) and verify that $\phi$ is a group homomorphism.
(b) Determine $\ker(\phi)$ and $\operatorname{im}(\phi)$ explicitly, and list all fibers $\phi^{-1}([r]_3)$ ($r \in \{0, 1, 2\}$) as cosets $g_0 + \ker(\phi)$ in $\mathbb{Z}/6\mathbb{Z}$ to verify Theorem 2 Part 3 directly.

:::hint
To check well-definedness, assume $[x]_6 = [y]_6$ (meaning $6 \mid (x - y)$) and deduce $3 \mid (x - y)$. Recall that in additive notation the coset $g_0 \ker(\phi)$ is written $g_0 + \ker(\phi)$.
:::

:::solution
**Formal Proof.**
(a) Suppose $[x]_6 = [y]_6$ in $\mathbb{Z}/6\mathbb{Z}$. By definition of congruence modulo $6$, $x - y = 6k$ for some $k \in \mathbb{Z}$, so $x - y = 3(2k)$ with $2k \in \mathbb{Z}$, meaning $[x]_3 = [y]_3$ in $\mathbb{Z}/3\mathbb{Z}$. Hence $\phi([x]_6) = [x]_3$ does not depend on the choice of representative, so $\phi$ is well-defined.

For any $[x]_6, [y]_6 \in \mathbb{Z}/6\mathbb{Z}$,

$$
\phi([x]_6 + [y]_6) = \phi([x + y]_6) = [x + y]_3 = [x]_3 + [y]_3 = \phi([x]_6) + \phi([y]_6),
$$

proving that $\phi$ is a group homomorphism.

(b) An element $[x]_6 \in \mathbb{Z}/6\mathbb{Z}$ lies in $\ker(\phi)$ if and only if $\phi([x]_6) = [x]_3 = [0]_3$, which holds if and only if $3 \mid x$. Among the six distinct classes $\{[0]_6, [1]_6, [2]_6, [3]_6, [4]_6, [5]_6\}$, exactly $x \equiv 0, 3 \pmod{6}$ are divisible by $3$, so

$$
\ker(\phi) = \{[0]_6, [3]_6\}, \qquad |\ker(\phi)| = 2.
$$

For each $[r]_3 \in \mathbb{Z}/3\mathbb{Z}$ ($r \in \{0, 1, 2\}$), $\phi([r]_6) = [r]_3$, so $\phi$ is surjective: $\operatorname{im}(\phi) = \mathbb{Z}/3\mathbb{Z}$. Computing the three fibers explicitly gives:
- $\phi^{-1}([0]_3) = \{[0]_6, [3]_6\} = [0]_6 + \ker(\phi)$,
- $\phi^{-1}([1]_3) = \{[1]_6, [4]_6\} = [1]_6 + \ker(\phi)$,
- $\phi^{-1}([2]_3) = \{[2]_6, [5]_6\} = [2]_6 + \ker(\phi)$.

Each fiber is a coset of $\ker(\phi)$ of uniform cardinality $2 = |\ker(\phi)|$, partitioning $\mathbb{Z}/6\mathbb{Z}$ in agreement with Theorem 2 Part 3. $\square$
:::

**Exercise 2 (Failure of well-definedness and triviality of coprime modular homomorphisms).**
(a) Prove rigorously that the attempted assignment $\psi([x]_5) = [x]_3$ fails to be a well-defined function from $\mathbb{Z}/5\mathbb{Z}$ to $\mathbb{Z}/3\mathbb{Z}$.
(b) Prove more generally that if $m, n \ge 1$ satisfy $\gcd(m, n) = 1$, then the *only* group homomorphism $f : (\mathbb{Z}/m\mathbb{Z}, +) \to (\mathbb{Z}/n\mathbb{Z}, +)$ is the trivial homomorphism $f([x]_m) = [0]_n$ for all $[x]_m \in \mathbb{Z}/m\mathbb{Z}$. Deduce that no nontrivial homomorphism exists from $\mathbb{Z}/5\mathbb{Z}$ to $\mathbb{Z}/3\mathbb{Z}$.

:::hint
In (a), exhibit two integers representing the same class modulo $5$ that lie in different classes modulo $3$. In (b), write $f([1]_m) = [a]_n$ and use $m f([1]_m) = f([m]_m) = [0]_n$ together with Bézout's identity $um + vn = 1$ (or Euclid's lemma).
:::

:::solution
**Formal Proof.**
(a) Consider the integers $x = 0$ and $y = 5$. Since $5 - 0 = 5$, we have $[0]_5 = [5]_5$ in $\mathbb{Z}/5\mathbb{Z}$. However, $5 - 0 = 5$ is not divisible by $3$, so $\psi([0]_5) = [0]_3 \neq [2]_3 = [5]_3 = \psi([5]_5)$. Because a single input element $[0]_5 = [5]_5$ is assigned two distinct outputs in $\mathbb{Z}/3\mathbb{Z}$, $\psi$ is not well-defined.

(b) Let $f : (\mathbb{Z}/m\mathbb{Z}, +) \to (\mathbb{Z}/n\mathbb{Z}, +)$ be any group homomorphism, and let $f([1]_m) = [a]_n$ for some $a \in \mathbb{Z}$. By Theorem 1 Part 3 (written additively), for every $k \in \mathbb{Z}$ we have $f([k]_m) = f(k \cdot [1]_m) = k \cdot f([1]_m) = [ka]_n$. Setting $k = m$ and using $[m]_m = [0]_m$ gives

$$
[ma]_n = f([m]_m) = f([0]_m) = [0]_n,
$$

where the last equality holds by Theorem 1 Part 1. Hence $n \mid ma$. Since $\gcd(m, n) = 1$, there exist integers $u, v \in \mathbb{Z}$ with $um + vn = 1$, so

$$
a = a(um + vn) = u(ma) + (va)n.
$$

Because $n \mid ma$ and $n \mid (va)n$, it follows that $n \mid a$, i.e., $f([1]_m) = [a]_n = [0]_n$. Consequently, for every $[x]_m \in \mathbb{Z}/m\mathbb{Z}$,

$$
f([x]_m) = x \cdot f([1]_m) = x \cdot [0]_n = [0]_n.
$$

Taking $m = 5$ and $n = 3$ (which satisfy $\gcd(5, 3) = 1$) proves that the trivial homomorphism is the unique homomorphism $\mathbb{Z}/5\mathbb{Z} \to \mathbb{Z}/3\mathbb{Z}$. $\square$
:::

**Exercise 3 (Exponential monomorphism and generator uniqueness on $(\mathbb{Z}, +)$).**
Let $\phi : \mathbb{Z} \to \mathbb{R}_{>0}$ be defined by $\phi(k) = 2^k$.
(a) Prove formally that $\phi$ is a group monomorphism from $(\mathbb{Z}, +)$ to $(\mathbb{R}_{>0}, \times)$ by verifying the homomorphism property, determining $\ker(\phi)$, and proving that $\phi$ is not an epimorphism onto $\mathbb{R}_{>0}$.
(b) Prove that for *any* group $(H, *)$, two homomorphisms $f_1, f_2 : (\mathbb{Z}, +) \to (H, *)$ satisfy $f_1 = f_2$ if and only if $f_1(1) = f_2(1)$, and characterize $\operatorname{im}(f_1)$ as the cyclic subgroup generated by $f_1(1)$.

:::hint
In (a), compute $\ker(\phi) = \{k \in \mathbb{Z} : 2^k = 1\}$ using strict monotonicity of $k \mapsto 2^k$, and exhibit a positive real number not of the form $2^k$ ($k \in \mathbb{Z}$). In (b), apply Theorem 1 Part 3 to $k = k \cdot 1$ in $(\mathbb{Z}, +)$.
:::

:::solution
**Formal Proof.**
(a) For all $j, k \in \mathbb{Z}$, the law of exponents in $\mathbb{R}_{>0}$ gives

$$
\phi(j + k) = 2^{j + k} = 2^j \cdot 2^k = \phi(j) \phi(k),
$$

so $\phi$ is a group homomorphism from $(\mathbb{Z}, +)$ to $(\mathbb{R}_{>0}, \times)$. The identity element of $(\mathbb{R}_{>0}, \times)$ is $1$, so

$$
\ker(\phi) = \{k \in \mathbb{Z} : 2^k = 1\}.
$$

If $k \ge 1$, then $2^k \ge 2 > 1$; if $k \le -1$, then $-k \ge 1$ so $2^k = 1 / 2^{-k} \le 1/2 < 1$; and for $k = 0$, $2^0 = 1$. Hence $\ker(\phi) = \{0\}$, the trivial subgroup of $(\mathbb{Z}, +)$. By Theorem 2 Part 2, $\phi$ is injective (a monomorphism). However, $\phi$ is not surjective: $3 \in \mathbb{R}_{>0}$ satisfies $2^1 = 2 < 3 < 4 = 2^2$, and since $2^k \le 2$ for all $k \le 1$ and $2^k \ge 4$ for all $k \ge 2$, there is no $k \in \mathbb{Z}$ with $\phi(k) = 3$. Thus $3 \notin \operatorname{im}(\phi)$, so $\phi$ is not an epimorphism.

(b) If $f_1 = f_2$, then trivially $f_1(1) = f_2(1)$. Conversely, suppose $f_1, f_2 : (\mathbb{Z}, +) \to (H, *)$ are homomorphisms satisfying $f_1(1) = f_2(1) = h$. In the additive group $(\mathbb{Z}, +)$, every $k \in \mathbb{Z}$ equals the $k$-th additive power $k \cdot 1$ (meaning $1 + \dots + 1$ for $k > 0$, $0$ for $k = 0$, and $(-k) \cdot (-1)$ for $k < 0$). By Theorem 1 Part 3 (translated to additive notation in the domain and multiplicative notation $*$ in the codomain), for every $k \in \mathbb{Z}$,

$$
f_1(k) = f_1(k \cdot 1) = f_1(1)^k = h^k = f_2(1)^k = f_2(k \cdot 1) = f_2(k),
$$

so $f_1 = f_2$. Moreover, this formula directly gives $\operatorname{im}(f_1) = \{f_1(k) : k \in \mathbb{Z}\} = \{h^k : k \in \mathbb{Z}\}$, which is precisely the cyclic subgroup $\langle h \rangle \le H$ generated by $h = f_1(1)$. $\square$
:::`
  },

  'L110-isomorphisms-quotient-groups': {
    lemmaSection: String.raw`### Supporting Lemma: Normality Equivalences and Well-Definedness of Quotient Multiplication

Definition 2 characterizes normal subgroups via conjugation invariance ($g n g^{-1} \in N$) or equal left and right cosets ($gN = Ng$), and defines multiplication on the quotient $G/N$ by $(g_1 N)(g_2 N) = (g_1 g_2)N$. The lemma below proves that these characterizations of normality are equivalent, that coset multiplication is well-defined *if and only if* $N \trianglelefteq G$, and that $G/N$ thereby inherits a canonical group structure and quotient epimorphism.

:::lemma Normality Equivalences and the Quotient Group $G/N$

Let $N$ be a subgroup of a group $G$.

1. **Equivalence of normality conditions:** The following statements are equivalent:
   - (i) $g n g^{-1} \in N$ for all $g \in G$ and $n \in N$;
   - (ii) $g N g^{-1} = N$ for all $g \in G$;
   - (iii) $gN = Ng$ for all $g \in G$.
2. **Well-definedness criterion:** The operation $(g_1 N, g_2 N) \mapsto (g_1 g_2) N$ on left cosets is well-defined (independent of the choice of representatives $g_1' \in g_1 N$ and $g_2' \in g_2 N$) if and only if $N \trianglelefteq G$.
3. **Quotient group and canonical epimorphism:** Whenever $N \trianglelefteq G$, the set $G/N = \{gN : g \in G\}$ under $(g_1 N)(g_2 N) = (g_1 g_2)N$ is a group with identity $N = e_G N$ and $(gN)^{-1} = g^{-1}N$, and the canonical projection $\pi : G \to G/N$ given by $\pi(g) = gN$ is an epimorphism with $\ker(\pi) = N$.

:::proof

**1. Equivalence of (i), (ii), and (iii).**
- *(i) $\implies$ (ii):* Condition (i) states directly that $g N g^{-1} \subseteq N$ for every $g \in G$. Applying this containment to $g^{-1} \in G$ gives $g^{-1} N g \subseteq N$. Multiplying on the left by $g$ and on the right by $g^{-1}$ yields $N = (g g^{-1}) N (g g^{-1}) = g(g^{-1} N g) g^{-1} \subseteq g N g^{-1}$. Combined with $g N g^{-1} \subseteq N$, we get $g N g^{-1} = N$.
- *(ii) $\implies$ (iii):* Multiplying both sides of $g N g^{-1} = N$ on the right by $g$ yields $g N = (g N g^{-1}) g = N g$.
- *(iii) $\implies$ (i):* Let $g \in G$ and $n \in N$. Then $gn \in gN = Ng$, so there exists $n' \in N$ with $gn = n'g$. Multiplying on the right by $g^{-1}$ gives $g n g^{-1} = n' \in N$.

**2. Well-definedness of coset multiplication.**
- *($\Leftarrow$):* Assume $N \trianglelefteq G$, and suppose $g_1' N = g_1 N$ and $g_2' N = g_2 N$. Then $g_1' \in g_1 N$ and $g_2' \in g_2 N$, so we may write $g_1' = g_1 n_1$ and $g_2' = g_2 n_2$ for some $n_1, n_2 \in N$. Therefore

$$
g_1' g_2' = g_1 n_1 g_2 n_2 = g_1 g_2 \bigl(g_2^{-1} n_1 g_2\bigr) n_2.
$$

Because $N \trianglelefteq G$, condition (i) gives $g_2^{-1} n_1 g_2 \in N$, and since $N$ is a subgroup, $\tilde{n} := (g_2^{-1} n_1 g_2) n_2 \in N$. Thus $g_1' g_2' = (g_1 g_2)\tilde{n} \in (g_1 g_2) N$, which implies $(g_1' g_2') N = (g_1 g_2) N$ (since left cosets partition $G$).
- *($\Rightarrow$):* Conversely, assume coset multiplication is well-defined on left cosets. Fix any $g \in G$ and $n \in N$. Because $n \in N$, we have $(gn) N = g N$, while trivially $g^{-1} N = g^{-1} N$. Well-definedness requires

$$
(g n g^{-1}) N = ((gn) N)(g^{-1} N) = (g N)(g^{-1} N) = (g g^{-1}) N = e_G N = N.
$$

Since $e_G \in N$, we have $g n g^{-1} = (g n g^{-1}) e_G \in (g n g^{-1}) N = N$. As $g \in G$ and $n \in N$ were arbitrary, $N \trianglelefteq G$.

**3. Group axioms and canonical epimorphism.** Assume $N \trianglelefteq G$.
- *Associativity:* For all $g_1, g_2, g_3 \in G$, $((g_1 N)(g_2 N))(g_3 N) = ((g_1 g_2) g_3) N = (g_1 (g_2 g_3)) N = (g_1 N)((g_2 N)(g_3 N))$.
- *Identity and inverses:* For every $g \in G$, $(e_G N)(g N) = (e_G g) N = g N = (g e_G) N = (g N)(e_G N)$, so $N = e_G N$ is the identity of $G/N$; furthermore, $(g N)(g^{-1} N) = (g g^{-1}) N = N = (g^{-1} g) N = (g^{-1} N)(g N)$, so $(gN)^{-1} = g^{-1} N$.
- *Canonical epimorphism:* Define $\pi : G \to G/N$ by $\pi(g) = gN$. Then $\pi(g_1 g_2) = (g_1 g_2)N = (g_1 N)(g_2 N) = \pi(g_1)\pi(g_2)$, and every element of $G/N$ has the form $gN = \pi(g)$, so $\pi$ is an epimorphism. Finally, $g \in \ker(\pi)$ holds if and only if $gN = N$, which holds if and only if $g \in N$; hence $\ker(\pi) = N$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Chinese Remainder Isomorphism via the First Isomorphism Theorem).**
Let $m, n \ge 1$ be integers with $\gcd(m, n) = 1$, and define $\phi : (\mathbb{Z}/(mn)\mathbb{Z}, +) \to (\mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}, +)$ by $\phi([x]_{mn}) = ([x]_m, [x]_n)$.
(a) Prove formally that $\phi$ is well-defined and is a group homomorphism, and prove that $\ker(\phi) = \{[0]_{mn}\}$.
(b) Deduce that $\phi$ is bijective and apply the First Isomorphism Theorem (Theorem 2) to establish $\mathbb{Z}/(mn)\mathbb{Z} \cong \mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}$; illustrate the isomorphism explicitly for $m = 2$, $n = 3$ by computing the image of all six elements of $\mathbb{Z}/6\mathbb{Z}$.

:::hint
To compute $\ker(\phi)$, use the fact that if both $m \mid x$ and $n \mid x$ with $\gcd(m, n) = 1$, then $mn \mid x$ (via Bézout's identity $um + vn = 1$). Then compare cardinalities of $\operatorname{im}(\phi)$ and $\mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}$.
:::

:::solution
**Formal Proof.**
(a) Suppose $[x]_{mn} = [y]_{mn}$ in $\mathbb{Z}/(mn)\mathbb{Z}$, so $mn \mid (x - y)$, i.e., $x - y = mn k$ for some $k \in \mathbb{Z}$. Then $x - y = m(nk)$ and $x - y = n(mk)$, which implies $[x]_m = [y]_m$ and $[x]_n = [y]_n$. Hence $\phi([x]_{mn}) = ([x]_m, [x]_n)$ is well-defined.

For all $[x]_{mn}, [y]_{mn} \in \mathbb{Z}/(mn)\mathbb{Z}$, componentwise addition in $\mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}$ gives

$$
\phi([x]_{mn} + [y]_{mn}) = \phi([x + y]_{mn}) = ([x + y]_m, [x + y]_n) = ([x]_m + [y]_m, [x]_n + [y]_n) = \phi([x]_{mn}) + \phi([y]_{mn}),
$$

so $\phi$ is a group homomorphism.

Now let $[x]_{mn} \in \ker(\phi)$. Then $([x]_m, [x]_n) = ([0]_m, [0]_n)$, meaning $m \mid x$ and $n \mid x$; write $x = m q_1 = n q_2$ with $q_1, q_2 \in \mathbb{Z}$. Since $\gcd(m, n) = 1$, there exist $u, v \in \mathbb{Z}$ with $um + vn = 1$. Multiplying by $x$ yields

$$
x = x(um + vn) = u m (n q_2) + v n (m q_1) = (mn)(u q_2 + v q_1),
$$

so $mn \mid x$ and therefore $[x]_{mn} = [0]_{mn}$. Thus $\ker(\phi) = \{[0]_{mn}\}$.

(b) Because $\ker(\phi) = \{[0]_{mn}\}$, $\phi$ is injective (Lecture 109, Theorem 2 Part 2). Since $|\mathbb{Z}/(mn)\mathbb{Z}| = mn$ and $\phi$ is injective, $|\operatorname{im}(\phi)| = mn = |\mathbb{Z}/m\mathbb{Z}| \cdot |\mathbb{Z}/n\mathbb{Z}| = |\mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}|$. Because $\operatorname{im}(\phi)$ is a subset of the finite set $\mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}$ of the same cardinality, $\operatorname{im}(\phi) = \mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}$. By the First Isomorphism Theorem,

$$
\mathbb{Z}/(mn)\mathbb{Z} \cong (\mathbb{Z}/(mn)\mathbb{Z}) / \{[0]_{mn}\} = (\mathbb{Z}/(mn)\mathbb{Z}) / \ker(\phi) \cong \operatorname{im}(\phi) = \mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}.
$$

For $m = 2, n = 3$, the explicit bijection on $\mathbb{Z}/6\mathbb{Z}$ is: $\phi([0]_6) = ([0]_2, [0]_3)$, $\phi([1]_6) = ([1]_2, [1]_3)$, $\phi([2]_6) = ([0]_2, [2]_3)$, $\phi([3]_6) = ([1]_2, [0]_3)$, $\phi([4]_6) = ([0]_2, [1]_3)$, and $\phi([5]_6) = ([1]_2, [2]_3)$, exhausting all $6$ pairs. $\square$
:::

**Exercise 2 (Algebraic invariants distinguishing $\mathbb{Z}/4\mathbb{Z}$ from $\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$).**
Both $G = (\mathbb{Z}/4\mathbb{Z}, +)$ and $H = (\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}, +)$ are abelian groups of order $4$. Prove formally that $G \not\cong H$ by giving two independent proofs using distinct algebraic invariants:
(a) prove via element orders (Theorem 1 Part 2) that the maximum order of elements differs between $G$ and $H$;
(b) prove directly from Theorem 1 Part 2 that any isomorphism $\phi : G \to H$ induces a bijection between the sets $\{x \in G : \operatorname{ord}_G(x) = 2\}$ and $\{y \in H : \operatorname{ord}_H(y) = 2\}$, and count both sets to reach a contradiction.

:::hint
Compute the additive order of every element in $\mathbb{Z}/4\mathbb{Z}$ and every pair in $\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$. For (b), show that if $\phi$ is a bijection and $\operatorname{ord}_H(\phi(x)) = \operatorname{ord}_G(x)$ for every $x \in G$, then $\phi$ restricts to a bijection between elements of any fixed order $k$.
:::

:::solution
**Formal Proof.**
Assume for contradiction that there exists a group isomorphism $\phi : G \to H$.

(a) In $G = \mathbb{Z}/4\mathbb{Z}$, the element $[1]_4$ satisfies $1 \cdot [1]_4 = [1]_4 \neq [0]_4$, $2 \cdot [1]_4 = [2]_4 \neq [0]_4$, $3 \cdot [1]_4 = [3]_4 \neq [0]_4$, and $4 \cdot [1]_4 = [0]_4$, so $\operatorname{ord}_G([1]_4) = 4$. By Theorem 1 Part 2 (in additive notation), the element $y = \phi([1]_4) \in H$ must also have order $\operatorname{ord}_H(y) = 4$, meaning $2 \cdot y \neq ([0]_2, [0]_2)$. However, for *every* $([a]_2, [b]_2) \in H = \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$,

$$
2 \cdot ([a]_2, [b]_2) = ([2a]_2, [2b]_2) = ([0]_2, [0]_2),
$$

so every element of $H$ has order $1$ or $2$, contradicting $\operatorname{ord}_H(y) = 4$. Hence $G \not\cong H$.

(b) Let $S_2(G) = \{x \in G : \operatorname{ord}_G(x) = 2\}$ and $S_2(H) = \{y \in H : \operatorname{ord}_H(y) = 2\}$. By Theorem 1 Part 2, for every $x \in G$ we have $\operatorname{ord}_H(\phi(x)) = \operatorname{ord}_G(x)$; hence $x \in S_2(G) \iff \phi(x) \in S_2(H)$. Since $\phi : G \to H$ is a bijection, its restriction $\phi|_{S_2(G)} : S_2(G) \to S_2(H)$ is injective and surjective (for any $y \in S_2(H)$, $x := \phi^{-1}(y)$ satisfies $\operatorname{ord}_G(x) = \operatorname{ord}_H(y) = 2$, so $x \in S_2(G)$), proving $|S_2(G)| = |S_2(H)|$.

Listing element orders explicitly:
- In $G = \mathbb{Z}/4\mathbb{Z}$: $\operatorname{ord}_G([0]_4) = 1$, $\operatorname{ord}_G([1]_4) = \operatorname{ord}_G([3]_4) = 4$, and $\operatorname{ord}_G([2]_4) = 2$, so $S_2(G) = \{[2]_4\}$ and $|S_2(G)| = 1$.
- In $H = \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$: $([0]_2, [0]_2)$ has order $1$, while each of the three nonzero elements $([1]_2, [0]_2)$, $([0]_2, [1]_2)$, $([1]_2, [1]_2)$ satisfies $2 \cdot y = ([0]_2, [0]_2)$ and $y \neq ([0]_2, [0]_2)$, so $S_2(H)$ has $|S_2(H)| = 3$.

This contradicts $|S_2(G)| = |S_2(H)|$, again proving $G \not\cong H$. $\square$
:::

**Exercise 3 (Normality in abelian groups and index-$2$ subgroups).**
(a) Prove formally that every subgroup $H$ of an abelian group $G$ is normal in $G$ ($H \trianglelefteq G$).
(b) Prove that if $H \le G$ is a subgroup of index $2$ in an arbitrary (possibly non-abelian) group $G$—meaning $G$ partitions into exactly two left cosets of $H$—then $H \trianglelefteq G$.

:::hint
In (a), compute $g h g^{-1}$ directly using commutativity. In (b), show first that the map $gH \mapsto H g^{-1}$ is a bijection between the left cosets and the right cosets of $H$, so there are also exactly two right cosets ($H$ and $G \setminus H$), and deduce $gH = Hg$ for every $g \in G$.
:::

:::solution
**Formal Proof.**
(a) Let $G$ be abelian and $H \le G$. For any $g \in G$ and $h \in H$, commutativity of $G$ gives

$$
g h g^{-1} = g (g^{-1} h) = (g g^{-1}) h = e_G h = h \in H.
$$

By Definition 2, $H \trianglelefteq G$.

(b) Let $H \le G$ have index $2$, so the set $\mathcal{L}$ of left cosets of $H$ in $G$ satisfies $|\mathcal{L}| = 2$. Because $e_G H = H \in \mathcal{L}$ and left cosets partition $G$, the two distinct left cosets must be $H$ and $G \setminus H$: for any $g \in G$, if $g \in H$ then $gH = H$, whereas if $g \notin H$ then $g \in gH$ and $H \cap gH = \varnothing$, forcing $gH = G \setminus H$.

Consider the map $\tau$ from $\mathcal{L}$ to the set $\mathcal{R}$ of right cosets of $H$ defined by $\tau(gH) = H g^{-1}$. This is well-defined and injective because for all $g_1, g_2 \in G$,

$$
g_1 H = g_2 H \iff g_2^{-1} g_1 \in H \iff (g_2^{-1} g_1)^{-1} = g_1^{-1} g_2 \in H \iff H g_1^{-1} = H g_2^{-1},
$$

and it is surjective because any right coset $Hx$ equals $\tau(x^{-1} H)$. Therefore $|\mathcal{R}| = |\mathcal{L}| = 2$. Since $H e_G = H \in \mathcal{R}$ and right cosets also partition $G$, the two distinct right cosets are likewise $H$ and $G \setminus H$.

Hence, for any $g \in G$:
- if $g \in H$, then $gH = H = Hg$;
- if $g \notin H$, then $gH = G \setminus H = Hg$.

In both cases $gH = Hg$ for all $g \in G$, which by the Supporting Lemma proves $H \trianglelefteq G$. $\square$
:::`
  },

  'L111-endomorphisms-automorphisms-actions': {
    lemmaSection: String.raw`### Supporting Lemma: Group Actions, Isotropy Conjugacy, and Orbit Partition

Theorem 2 treats a group action on a set $X$ as a homomorphism $\rho : G \to \operatorname{Sym}(X)$ and uses the fact that $\operatorname{Stab}_G(x)$ is a subgroup of $G$ and that orbits partition $X$. The following lemma proves from scratch that the pointwise action axioms coincide with homomorphisms into $\operatorname{Sym}(X)$, verifies the subgroup and conjugacy properties of $\operatorname{Stab}_G(x)$, and proves that orbits partition $X$.

:::lemma Action–Homomorphism Correspondence, Isotropy Conjugacy, and Orbit Partition

Let $G$ be a group and $X$ be a set.

1. **Action–homomorphism correspondence:** A binary operation $(g, x) \mapsto g \cdot x$ from $G \times X$ to $X$ satisfies the action axioms $e_G \cdot x = x$ and $(gh) \cdot x = g \cdot (h \cdot x)$ for all $g, h \in G$ and $x \in X$ if and only if the induced maps $\rho(g)(x) := g \cdot x$ define a group homomorphism $\rho : G \to \operatorname{Sym}(X)$.
2. **Isotropy subgroup and orbit conjugacy:** For every $x \in X$, the fixing set $\operatorname{Stab}_G(x) = \{g \in G : g \cdot x = x\}$ is a subgroup of $G$. Moreover, if $y = g \cdot x \in \operatorname{Orb}_G(x)$, then

$$
\operatorname{Stab}_G(g \cdot x) = g \operatorname{Stab}_G(x) g^{-1}.
$$

3. **Orbit partition:** The relation $x \sim y \iff y \in \operatorname{Orb}_G(x)$ is an equivalence relation on $X$, so the distinct orbits $\operatorname{Orb}_G(x)$ form a partition of $X$ into pairwise disjoint nonempty subsets.

:::proof

**1. Action–homomorphism equivalence.**
- *($\Rightarrow$):* Suppose $e_G \cdot x = x$ and $(gh) \cdot x = g \cdot (h \cdot x)$ hold for all $g, h \in G$ and $x \in X$. For any fixed $g \in G$, define $\rho(g) : X \to X$ by $\rho(g)(x) = g \cdot x$. Then for every $x \in X$,

$$
(\rho(g^{-1}) \circ \rho(g))(x) = g^{-1} \cdot (g \cdot x) = (g^{-1} g) \cdot x = e_G \cdot x = x,
$$

and symmetrically $(\rho(g) \circ \rho(g^{-1}))(x) = (g g^{-1}) \cdot x = e_G \cdot x = x$. Thus $\rho(g)$ has two-sided inverse $\rho(g^{-1})$, so $\rho(g) \in \operatorname{Sym}(X)$. For all $g, h \in G$ and $x \in X$,

$$
\rho(gh)(x) = (gh) \cdot x = g \cdot (h \cdot x) = (\rho(g) \circ \rho(h))(x),
$$

so $\rho(gh) = \rho(g) \circ \rho(h)$, proving $\rho : G \to \operatorname{Sym}(X)$ is a group homomorphism.
- *($\Leftarrow$):* Conversely, if $\rho : G \to \operatorname{Sym}(X)$ is a group homomorphism, then Lecture 109 Theorem 1 gives $\rho(e_G) = \operatorname{id}_X$, so $e_G \cdot x = \rho(e_G)(x) = x$, and $(gh) \cdot x = \rho(gh)(x) = (\rho(g) \circ \rho(h))(x) = g \cdot (h \cdot x)$.

**2. Isotropy subgroup and conjugacy.** Fix $x \in X$. Since $e_G \cdot x = x$, we have $e_G \in \operatorname{Stab}_G(x)$. If $a, b \in \operatorname{Stab}_G(x)$, then $(ab) \cdot x = a \cdot (b \cdot x) = a \cdot x = x$, so $ab \in \operatorname{Stab}_G(x)$; also $a^{-1} \cdot x = a^{-1} \cdot (a \cdot x) = (a^{-1} a) \cdot x = e_G \cdot x = x$, so $a^{-1} \in \operatorname{Stab}_G(x)$. Hence $\operatorname{Stab}_G(x) \le G$.

Now let $y = g \cdot x$ for some $g \in G$. For any $h \in G$, applying $g^{-1}$ on the left shows

$$
h \in \operatorname{Stab}_G(g \cdot x) \iff h \cdot (g \cdot x) = g \cdot x \iff g^{-1} \cdot (h \cdot (g \cdot x)) = g^{-1} \cdot (g \cdot x) \iff (g^{-1} h g) \cdot x = x.
$$

Thus $h \in \operatorname{Stab}_G(g \cdot x)$ if and only if $g^{-1} h g \in \operatorname{Stab}_G(x)$, i.e., $h \in g \operatorname{Stab}_G(x) g^{-1}$, proving $\operatorname{Stab}_G(g \cdot x) = g \operatorname{Stab}_G(x) g^{-1}$.

**3. Equivalence relation and partition.** We verify the three equivalence axioms for $x \sim y \iff \exists\, g \in G,\; y = g \cdot x$:
- *Reflexive:* $x = e_G \cdot x$, so $x \sim x$.
- *Symmetric:* If $x \sim y$, choose $g \in G$ with $y = g \cdot x$; then $g^{-1} \cdot y = (g^{-1} g) \cdot x = x$, so $y \sim x$.
- *Transitive:* If $x \sim y$ and $y \sim z$, choose $g, h \in G$ with $y = g \cdot x$ and $z = h \cdot y$; then $z = h \cdot (g \cdot x) = (hg) \cdot x$, so $x \sim z$.

The equivalence class of $x$ under $\sim$ is $\{y \in X : x \sim y\} = \operatorname{Orb}_G(x)$. Since the equivalence classes of any equivalence relation on $X$ partition $X$, distinct orbits are disjoint and their union is $X$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Endomorphisms and automorphisms of $\mathbb{Z}/n\mathbb{Z}$ and $\mathbb{Z}/6\mathbb{Z}$).**
(a) Prove that for every integer $n \ge 1$, every endomorphism $\phi \in \operatorname{End}(\mathbb{Z}/n\mathbb{Z}, +)$ has the form $\mu_a([x]_n) = [ax]_n$ for a unique $[a]_n \in \mathbb{Z}/n\mathbb{Z}$, and prove that $\mu_a \in \operatorname{Aut}(\mathbb{Z}/n\mathbb{Z}, +)$ if and only if $\gcd(a, n) = 1$.
(b) Apply part (a) to compute $|\operatorname{End}(\mathbb{Z}/6\mathbb{Z})|$ and $|\operatorname{Aut}(\mathbb{Z}/6\mathbb{Z})|$ explicitly, and classify every non-invertible endomorphism of $\mathbb{Z}/6\mathbb{Z}$ by explicitly computing its kernel and image.

:::hint
In (a), set $[a]_n = \phi([1]_n)$ and check that $\mu_a$ is always well-defined on $\mathbb{Z}/n\mathbb{Z}$. Use Bézout's identity ($ua + vn = 1$) to prove surjectivity when $\gcd(a, n) = 1$, and construct a nonzero element of $\ker(\mu_a)$ when $\gcd(a, n) = d > 1$.
:::

:::solution
**Formal Proof.**
(a) First, for any $[a]_n \in \mathbb{Z}/n\mathbb{Z}$, if $[x]_n = [y]_n$ then $n \mid (x - y) \implies n \mid a(x - y) \implies [ax]_n = [ay]_n$, and if $[a]_n = [a']_n$ then $[ax]_n = [a'x]_n$ for all $x$; thus $\mu_a$ is well-defined and depends only on $[a]_n$. Moreover, $\mu_a([x]_n + [y]_n) = [a(x+y)]_n = [ax]_n + [ay]_n = \mu_a([x]_n) + \mu_a([y]_n)$, so $\mu_a \in \operatorname{End}(\mathbb{Z}/n\mathbb{Z})$.

Conversely, let $\phi \in \operatorname{End}(\mathbb{Z}/n\mathbb{Z})$ and choose $a \in \mathbb{Z}$ with $\phi([1]_n) = [a]_n$. For every $[x]_n \in \mathbb{Z}/n\mathbb{Z}$, since $[x]_n = x \cdot [1]_n$ in $(\mathbb{Z}/n\mathbb{Z}, +)$,

$$
\phi([x]_n) = x \cdot \phi([1]_n) = x \cdot [a]_n = [ax]_n = \mu_a([x]_n).
$$

If $\mu_a = \mu_b$, evaluating at $[1]_n$ yields $[a]_n = \mu_a([1]_n) = \mu_b([1]_n) = [b]_n$, proving uniqueness. Thus $\operatorname{End}(\mathbb{Z}/n\mathbb{Z}) = \{\mu_a : [a]_n \in \mathbb{Z}/n\mathbb{Z}\}$ has size $n$.

For invertibility:
- *($\Leftarrow$):* If $\gcd(a, n) = 1$, there exist $u, v \in \mathbb{Z}$ with $ua + vn = 1$, so $[ua]_n = [1]_n$. Then $\mu_u(\mu_a([x]_n)) = [uax]_n = [x]_n$ and $\mu_a(\mu_u([x]_n)) = [aux]_n = [x]_n$, so $\mu_a$ is bijective with inverse $\mu_u$; hence $\mu_a \in \operatorname{Aut}(\mathbb{Z}/n\mathbb{Z})$.
- *($\Rightarrow$):* Suppose $d = \gcd(a, n) > 1$. Then $1 \le n/d < n$, so $[n/d]_n \neq [0]_n$. Yet

$$
\mu_a([n/d]_n) = [a(n/d)]_n = [(a/d) n]_n = [0]_n,
$$

because $a/d \in \mathbb{Z}$. Hence $[n/d]_n \in \ker(\mu_a)$ is nonzero, so $\mu_a$ is not injective and thus $\mu_a \notin \operatorname{Aut}(\mathbb{Z}/n\mathbb{Z})$.

(b) For $n = 6$, part (a) gives $|\operatorname{End}(\mathbb{Z}/6\mathbb{Z})| = 6$, consisting of $\mu_0, \mu_1, \mu_2, \mu_3, \mu_4, \mu_5$. The elements $a \in \{0, 1, 2, 3, 4, 5\}$ satisfying $\gcd(a, 6) = 1$ are $a = 1$ and $a = 5$, so

$$
\operatorname{Aut}(\mathbb{Z}/6\mathbb{Z}) = \{\mu_1, \mu_5\}, \qquad |\operatorname{Aut}(\mathbb{Z}/6\mathbb{Z})| = 2.
$$

The four non-invertible endomorphisms are $\mu_0, \mu_2, \mu_3, \mu_4$:
- $\mu_0([x]_6) = [0]_6$: $\ker(\mu_0) = \mathbb{Z}/6\mathbb{Z}$, $\operatorname{im}(\mu_0) = \{[0]_6\}$.
- $\mu_2([x]_6) = [2x]_6$: $2x \equiv 0 \pmod{6} \iff 3 \mid x$, so $\ker(\mu_2) = \{[0]_6, [3]_6\}$ and $\operatorname{im}(\mu_2) = \{[0]_6, [2]_6, [4]_6\}$.
- $\mu_3([x]_6) = [3x]_6$: $3x \equiv 0 \pmod{6} \iff 2 \mid x$, so $\ker(\mu_3) = \{[0]_6, [2]_6, [4]_6\}$ and $\operatorname{im}(\mu_3) = \{[0]_6, [3]_6\}$.
- $\mu_4([x]_6) = [4x]_6$: $4x \equiv 0 \pmod{6} \iff 3 \mid x$, so $\ker(\mu_4) = \{[0]_6, [3]_6\}$ and $\operatorname{im}(\mu_4) = \{[0]_6, [2]_6, [4]_6\}$. $\square$
:::

**Exercise 2 (Normality of $\operatorname{Inn}(G)$ and outer automorphisms of abelian groups).**
(a) Prove that for every group $G$, $\operatorname{Inn}(G)$ is a normal subgroup of $\operatorname{Aut}(G)$ by proving the identity $\alpha \circ c_g \circ \alpha^{-1} = c_{\alpha(g)}$ for all $\alpha \in \operatorname{Aut}(G)$ and $g \in G$.
(b) Prove that for any abelian group $(G, +)$, $\operatorname{Inn}(G) = \{\operatorname{id}_G\}$ and the inversion map $\alpha(x) = -x$ belongs to $\operatorname{Aut}(G)$; prove further that $\alpha \notin \operatorname{Inn}(G)$ (so $\alpha$ represents a nontrivial outer automorphism in $\operatorname{Aut}(G)/\operatorname{Inn}(G)$) if and only if $G$ contains at least one element of order greater than $2$ (or of infinite order).

:::hint
In (a), evaluate $(\alpha \circ c_g \circ \alpha^{-1})(x)$ on an arbitrary $x \in G$ using $\alpha(u v) = \alpha(u)\alpha(v)$ and $\alpha(g^{-1}) = \alpha(g)^{-1}$. In (b), show $\alpha = \operatorname{id}_G \iff x + x = 0$ for all $x \in G$.
:::

:::solution
**Formal Proof.**
(a) By Theorem 1, $\Phi : G \to \operatorname{Aut}(G)$ is a homomorphism with image $\operatorname{Inn}(G)$, so $\operatorname{Inn}(G) \le \operatorname{Aut}(G)$ (Lecture 109, Theorem 2 Part 1). Fix any $\alpha \in \operatorname{Aut}(G)$ and $g \in G$. For every $x \in G$, using the homomorphism property of $\alpha$ and $\alpha(g^{-1}) = \alpha(g)^{-1}$,

$$
(\alpha \circ c_g \circ \alpha^{-1})(x) = \alpha\bigl(g\, \alpha^{-1}(x)\, g^{-1}\bigr) = \alpha(g)\, \alpha(\alpha^{-1}(x))\, \alpha(g^{-1}) = \alpha(g)\, x\, \alpha(g)^{-1} = c_{\alpha(g)}(x).
$$

Thus $\alpha \circ c_g \circ \alpha^{-1} = c_{\alpha(g)} \in \operatorname{Inn}(G)$ for all $\alpha \in \operatorname{Aut}(G)$ and $c_g \in \operatorname{Inn}(G)$, which proves $\operatorname{Inn}(G) \trianglelefteq \operatorname{Aut}(G)$.

(b) Suppose $(G, +)$ is abelian. For every $g \in G$, $g$ commutes with every $x \in G$, so $Z(G) = G$; equivalently, $c_g(x) = g + x - g = x = \operatorname{id}_G(x)$ for all $x \in G$, so $\operatorname{Inn}(G) = \{\operatorname{id}_G\}$.

Next, define $\alpha : G \to G$ by $\alpha(x) = -x$. Because $G$ is abelian, for all $x, y \in G$,

$$
\alpha(x + y) = -(x + y) = (-y) + (-x) = (-x) + (-y) = \alpha(x) + \alpha(y),
$$

so $\alpha \in \operatorname{End}(G)$. Moreover, $(\alpha \circ \alpha)(x) = -(-x) = x = \operatorname{id}_G(x)$, so $\alpha$ is its own two-sided inverse and therefore $\alpha \in \operatorname{Aut}(G)$.

Since $\operatorname{Inn}(G) = \{\operatorname{id}_G\}$, we have $\alpha \notin \operatorname{Inn}(G)$ if and only if $\alpha \neq \operatorname{id}_G$, which holds if and only if there exists $x \in G$ with $-x \neq x$, i.e., $2x = x + x \neq 0$. An element $x \in G$ satisfies $2x \neq 0$ if and only if neither $1 \cdot x = 0$ nor $2 \cdot x = 0$, which means precisely that $x$ does not have order $1$ or $2$ (i.e., $x$ has finite order $> 2$ or infinite order). Thus $\alpha$ is a nontrivial outer automorphism if and only if $G$ contains an element of order greater than $2$ (or infinite order). $\square$
:::

**Exercise 3 (Cayley embedding of $\mathbb{Z}/3\mathbb{Z}$ into $S_3$ and the Class Equation).**
(a) Using Cayley's representation $\lambda(g) = L_g$ from Theorem 2 Part 2 on $G = (\mathbb{Z}/3\mathbb{Z}, +)$ (identifying $\operatorname{Sym}(\mathbb{Z}/3\mathbb{Z})$ with $S_3$ on $\{0, 1, 2\}$ via $[a]_3 \leftrightarrow a$), write down each permutation $L_{[a]_3}$ explicitly in disjoint cycle notation, verify directly that $\lambda$ is an injective homomorphism into $S_3$, and show that $\operatorname{im}(\lambda) = A_3$.
(b) Let a finite group $G$ act on itself by conjugation: $g \cdot x = g x g^{-1}$. Prove that this is a valid group action, show that for each $x \in G$ the orbit $\operatorname{Orb}_G(x)$ is the conjugacy class of $x$ and the fixing subgroup $\operatorname{Stab}_G(x)$ equals the centralizer $C_G(x) = \{g \in G : gx = xg\}$, and apply Theorem 2 Part 1 to derive the Class Equation:

$$
|G| = |Z(G)| + \sum_{i=1}^r [G : C_G(x_i)],
$$

where $x_1, \dots, x_r$ are representatives of the distinct conjugacy classes of size strictly greater than $1$.

:::hint
In (a), compute $L_{[a]_3}([b]_3) = [a + b]_3$ for $a \in \{0, 1, 2\}$ and check composition of cycles. In (b), verify that $\operatorname{Orb}_G(x) = \{x\} \iff x \in Z(G)$, and sum the sizes of all disjoint orbits from the Supporting Lemma.
:::

:::solution
**Formal Proof.**
(a) Identifying $[b]_3$ with $b \in \{0, 1, 2\}$, left translation $L_{[a]_3}(b) = (a + b) \bmod 3$ gives:
- $L_{[0]_3}$: $0 \mapsto 0$, $1 \mapsto 1$, $2 \mapsto 2$, which is the identity permutation $e \in S_3$;
- $L_{[1]_3}$: $0 \mapsto 1$, $1 \mapsto 2$, $2 \mapsto 0$, which is the $3$-cycle $(0\;1\;2)$;
- $L_{[2]_3}$: $0 \mapsto 2$, $1 \mapsto 0$, $2 \mapsto 1$, which is the $3$-cycle $(0\;2\;1)$.

Direct evaluation confirms $L_{[a]_3} \circ L_{[b]_3}(x) = (a + (b + x)) \bmod 3 = ((a+b) + x) \bmod 3 = L_{[a+b]_3}(x)$, so $\lambda$ is a homomorphism. The three images $e$, $(0\;1\;2)$, $(0\;2\;1)$ are pairwise distinct (sending $0$ to $0, 1, 2$ respectively), so $\lambda$ is injective. Finally, every $3$-cycle is an even permutation (e.g., $(0\;1\;2) = (0\;2)(0\;1)$), and $|A_3| = |S_3|/2 = 3$, so $\operatorname{im}(\lambda) = \{e, (0\;1\;2), (0\;2\;1)\} = A_3$.

(b) For all $g, h, x \in G$, conjugation satisfies $e_G \cdot x = e_G x e_G^{-1} = x$ and

$$
(gh) \cdot x = (gh) x (gh)^{-1} = g (h x h^{-1}) g^{-1} = g \cdot (h \cdot x),
$$

so by the Supporting Lemma this defines a valid group action of $G$ on $G$. For any $x \in G$, the orbit $\operatorname{Orb}_G(x) = \{g x g^{-1} : g \in G\}$ is by definition the conjugacy class of $x$, and the fixing subgroup is

$$
\operatorname{Stab}_G(x) = \{g \in G : g x g^{-1} = x\} = \{g \in G : gx = xg\} = C_G(x).
$$

By Theorem 2 Part 1 (and Lagrange's theorem, as in the proof of Theorem 2 Part 1), for every $x \in G$,

$$
|\operatorname{Orb}_G(x)| = \frac{|G|}{|\operatorname{Stab}_G(x)|} = \frac{|G|}{|C_G(x)|} = [G : C_G(x)].
$$

Notice that $|\operatorname{Orb}_G(x)| = 1 \iff g x g^{-1} = x\;\forall g \in G \iff gx = xg\;\forall g \in G \iff x \in Z(G)$, so the singleton conjugacy classes are precisely the elements of the center $Z(G)$. By the Supporting Lemma, the distinct conjugacy classes partition $G$ into disjoint subsets. Splitting the partition into singleton classes (contributing $|Z(G)|$ elements total) and the $r$ distinct non-singleton conjugacy classes with chosen representatives $x_1, \dots, x_r$ yields

$$
|G| = |Z(G)| + \sum_{i=1}^r |\operatorname{Orb}_G(x_i)| = |Z(G)| + \sum_{i=1}^r [G : C_G(x_i)]. \qquad \square
$$
:::`
  },

  'L112-linear-isomorphisms-similarity': {
    lemmaSection: String.raw`### Supporting Lemma: Change-of-Basis Conjugation and Similarity Invariants

Theorem 2 Part 3 states that changing bases in a finite-dimensional vector space $V$ conjugates the matrix of $T \in \operatorname{End}_F(V)$ by an invertible transition matrix $P \in \operatorname{GL}_n(F)$, and remarks that matrix similarity $A \mapsto P^{-1} A P$ preserves trace, determinant, and eigenvalues. The lemma below proves the change-of-basis conjugation identity rigorously from the coordinate isomorphisms $\Phi_{\mathcal{B}}$ and derives all three similarity invariants.

:::lemma Change-of-Basis Conjugation and Invariance of Trace, Determinant, and Eigenvalues

Let $V$ be an $n$-dimensional vector space over a field $F$ ($n \ge 1$) with two ordered bases $\mathcal{B} = (v_1, \dots, v_n)$ and $\mathcal{C} = (w_1, \dots, w_n)$, and let $\Phi_{\mathcal{B}}, \Phi_{\mathcal{C}} : V \xrightarrow{\sim} F^n$ be their coordinate isomorphisms. For any $S \in \operatorname{End}_F(V)$, let $[S]_{\mathcal{E} \leftarrow \mathcal{D}} \in F^{n \times n}$ denote the matrix representing $\Phi_{\mathcal{E}} \circ S \circ \Phi_{\mathcal{D}}^{-1} : F^n \to F^n$ in the standard basis of $F^n$.

1. **Composition and change-of-basis conjugation:** For any $S_1, S_2 \in \operatorname{End}_F(V)$ and ordered bases $\mathcal{D}, \mathcal{E}, \mathcal{F}$, $[S_2 \circ S_1]_{\mathcal{F} \leftarrow \mathcal{D}} = [S_2]_{\mathcal{F} \leftarrow \mathcal{E}} [S_1]_{\mathcal{E} \leftarrow \mathcal{D}}$. Setting $P = [\operatorname{id}_V]_{\mathcal{B} \leftarrow \mathcal{C}}$, we have $P \in \operatorname{GL}_n(F)$ with $P^{-1} = [\operatorname{id}_V]_{\mathcal{C} \leftarrow \mathcal{B}}$, and for every $T \in \operatorname{End}_F(V)$,

$$
[T]_{\mathcal{C} \leftarrow \mathcal{C}} = P^{-1} [T]_{\mathcal{B} \leftarrow \mathcal{B}} P.
$$

2. **Similarity invariants:** For any $A \in F^{n \times n}$ and $P \in \operatorname{GL}_n(F)$, let $B = P^{-1} A P$. Then:
   - (a) $\operatorname{tr}(B) = \operatorname{tr}(A)$;
   - (b) $\det(B) = \det(A)$;
   - (c) $\det(\lambda I_n - B) = \det(\lambda I_n - A)$ for every $\lambda \in F$ (and as polynomials in $F[\lambda]$), and $A$ and $B$ have the exact same eigenvalues in $F$ with equal geometric multiplicities $\dim \ker(\lambda I_n - B) = \dim \ker(\lambda I_n - A)$.

:::proof

**1. Change-of-basis conjugation.** Under the canonical isomorphism $\operatorname{End}_F(F^n) \cong F^{n \times n}$ given by the standard basis $(e_1, \dots, e_n)$, matrix multiplication corresponds to function composition. Because $\Phi_{\mathcal{E}}^{-1} \circ \Phi_{\mathcal{E}} = \operatorname{id}_V$,

$$
\Phi_{\mathcal{F}} \circ (S_2 \circ S_1) \circ \Phi_{\mathcal{D}}^{-1} = \bigl(\Phi_{\mathcal{F}} \circ S_2 \circ \Phi_{\mathcal{E}}^{-1}\bigr) \circ \bigl(\Phi_{\mathcal{E}} \circ S_1 \circ \Phi_{\mathcal{D}}^{-1}\bigr),
$$

so taking standard-basis matrices gives $[S_2 \circ S_1]_{\mathcal{F} \leftarrow \mathcal{D}} = [S_2]_{\mathcal{F} \leftarrow \mathcal{E}} [S_1]_{\mathcal{E} \leftarrow \mathcal{D}}$.

Note that $[\operatorname{id}_V]_{\mathcal{D} \leftarrow \mathcal{D}}$ is the matrix of $\Phi_{\mathcal{D}} \circ \operatorname{id}_V \circ \Phi_{\mathcal{D}}^{-1} = \operatorname{id}_{F^n}$, namely $I_n$. Applying the composition rule with $S_1 = S_2 = \operatorname{id}_V$ yields

$$
[\operatorname{id}_V]_{\mathcal{C} \leftarrow \mathcal{B}} P = [\operatorname{id}_V]_{\mathcal{C} \leftarrow \mathcal{B}} [\operatorname{id}_V]_{\mathcal{B} \leftarrow \mathcal{C}} = [\operatorname{id}_V]_{\mathcal{C} \leftarrow \mathcal{C}} = I_n,
$$

and similarly $P [\operatorname{id}_V]_{\mathcal{C} \leftarrow \mathcal{B}} = [\operatorname{id}_V]_{\mathcal{B} \leftarrow \mathcal{B}} = I_n$. Thus $P \in \operatorname{GL}_n(F)$ with $P^{-1} = [\operatorname{id}_V]_{\mathcal{C} \leftarrow \mathcal{B}}$. Writing $T = \operatorname{id}_V \circ T \circ \operatorname{id}_V$ across bases $\mathcal{C} \to \mathcal{B} \to \mathcal{B} \to \mathcal{C}$ gives

$$
[T]_{\mathcal{C} \leftarrow \mathcal{C}} = [\operatorname{id}_V]_{\mathcal{C} \leftarrow \mathcal{B}} [T]_{\mathcal{B} \leftarrow \mathcal{B}} [\operatorname{id}_V]_{\mathcal{B} \leftarrow \mathcal{C}} = P^{-1} [T]_{\mathcal{B} \leftarrow \mathcal{B}} P.
$$

**2(a). Trace invariance.** For any two matrices $X, Y \in F^{n \times n}$, commutativity of multiplication in the field $F$ gives the cyclic trace identity:

$$
\operatorname{tr}(XY) = \sum_{i=1}^n (XY)_{ii} = \sum_{i=1}^n \sum_{j=1}^n X_{ij} Y_{ji} = \sum_{j=1}^n \sum_{i=1}^n Y_{ji} X_{ij} = \sum_{j=1}^n (YX)_{jj} = \operatorname{tr}(YX).
$$

Setting $X = P^{-1}$ and $Y = AP$ yields $\operatorname{tr}(P^{-1} A P) = \operatorname{tr}(A P P^{-1}) = \operatorname{tr}(A I_n) = \operatorname{tr}(A)$.

**2(b). Determinant invariance.** By multiplicativity of the determinant (Lecture 8), $1 = \det(I_n) = \det(P^{-1} P) = \det(P^{-1}) \det(P)$, so $\det(P) \neq 0$ and $\det(P^{-1}) = \det(P)^{-1}$ in $F$. Using multiplicativity and commutativity of $F$ again,

$$
\det(P^{-1} A P) = \det(P^{-1})\det(A)\det(P) = \det(P)^{-1}\det(P)\det(A) = \det(A).
$$

**2(c). Characteristic polynomial and eigenspace isomorphism.** For every $\lambda \in F$ (and identically over the commutative ring $F[\lambda]$), $P^{-1}(\lambda I_n)P = \lambda P^{-1} P = \lambda I_n$, so

$$
\lambda I_n - B = P^{-1}(\lambda I_n)P - P^{-1} A P = P^{-1}(\lambda I_n - A)P.
$$

Applying part 2(b) (since the determinant formula is polynomial in the entries and $\det(XY) = \det(X)\det(Y)$ holds over any commutative ring, or pointwise at every $\lambda \in F$) gives $\det(\lambda I_n - B) = \det(\lambda I_n - A)$. Furthermore, for any fixed $\lambda \in F$, the invertible linear map $L_{P^{-1}}(v) = P^{-1}v$ on $F^n$ satisfies

$$
(\lambda I_n - B)(P^{-1} v) = P^{-1}(\lambda I_n - A)P P^{-1} v = P^{-1}(\lambda I_n - A)v.
$$

Since $P^{-1}$ is invertible, $(\lambda I_n - B)(P^{-1} v) = 0 \iff (\lambda I_n - A)v = 0$. Hence $v \mapsto P^{-1} v$ restricts to a vector-space isomorphism $\ker(\lambda I_n - A) \xrightarrow{\sim} \ker(\lambda I_n - B)$, so $A$ and $B$ have the exact same eigenvalues in $F$ and identical geometric multiplicities. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Frobenius automorphism of $\mathbb{F}_4$ and fixed prime subfield).**
Let $\mathbb{F}_4 = \mathbb{F}_2[\alpha]/(\alpha^2 + \alpha + 1)$ be the quotient of the polynomial ring $\mathbb{F}_2[x]$ modulo $x^2 + x + 1$, where $\alpha$ denotes the coset of $x$.
(a) Prove that $p(x) = x^2 + x + 1$ has no roots in $\mathbb{F}_2$, deduce that $\mathbb{F}_4 = \{0, 1, \alpha, 1 + \alpha\}$ is a field of characteristic $2$, and verify explicitly from its addition and multiplication rules that $\operatorname{Frob}(u) = u^2$ satisfies $\operatorname{Frob}(1 + \alpha) = \alpha$, $\operatorname{Frob}(\alpha) = 1 + \alpha$, $\operatorname{Frob} \circ \operatorname{Frob} = \operatorname{id}_{\mathbb{F}_4}$, and $\operatorname{Frob}(u + v) = \operatorname{Frob}(u) + \operatorname{Frob}(v)$ for all $u, v \in \mathbb{F}_4$.
(b) For an arbitrary prime $p$, prove directly (without citing external theorems) that every $a \in \mathbb{F}_p$ satisfies $a^p = a$, so the Frobenius automorphism of any finite field $F$ of characteristic $p$ fixes the prime subfield $\mathbb{F}_p$ pointwise.

:::hint
In (a), check $p(0)$ and $p(1)$ in $\mathbb{F}_2$ and compute $\alpha^2 = -\alpha - 1 = \alpha + 1$ in $\mathbb{F}_4$. In (b), for $a \in \mathbb{F}_p^\times = \mathbb{F}_p \setminus \{0\}$, show that multiplication by $a$ permutes the finite set $\mathbb{F}_p^\times$, and multiply all elements of $\mathbb{F}_p^\times$ together.
:::

:::solution
**Formal Proof.**
(a) In $\mathbb{F}_2 = \{0, 1\}$, we evaluate $p(0) = 0^2 + 0 + 1 = 1 \neq 0$ and $p(1) = 1^2 + 1 + 1 = 1 \neq 0$. Because a degree-$2$ polynomial over a field is reducible if and only if it has a linear factor (and hence a root), $p(x)$ is irreducible over $\mathbb{F}_2$. Thus the quotient ring $\mathbb{F}_4 = \mathbb{F}_2[x]/(x^2 + x + 1)$ is a field of $2^2 = 4$ elements $\{0, 1, \alpha, 1+\alpha\}$ with $1 + 1 = 0$ (so $\operatorname{char}(\mathbb{F}_4) = 2$ and $-u = u$) and $\alpha^2 + \alpha + 1 = 0 \implies \alpha^2 = \alpha + 1 = 1 + \alpha$.

Computing $\operatorname{Frob}(u) = u^2$ on every element of $\mathbb{F}_4$:
- $\operatorname{Frob}(0) = 0^2 = 0$,
- $\operatorname{Frob}(1) = 1^2 = 1$,
- $\operatorname{Frob}(\alpha) = \alpha^2 = 1 + \alpha$,
- $\operatorname{Frob}(1 + \alpha) = (1 + \alpha)^2 = 1 + 2\alpha + \alpha^2 = 1 + 0 + (1 + \alpha) = (1 + 1) + \alpha = \alpha$.

Because $\operatorname{Frob}(\alpha) = 1 + \alpha \neq \alpha$, $\operatorname{Frob} \neq \operatorname{id}_{\mathbb{F}_4}$ is a nontrivial automorphism. Applying $\operatorname{Frob}$ twice yields $\operatorname{Frob}^2(\alpha) = \operatorname{Frob}(1+\alpha) = \alpha$, $\operatorname{Frob}^2(1+\alpha) = \operatorname{Frob}(\alpha) = 1+\alpha$, and $\operatorname{Frob}^2(0) = 0, \operatorname{Frob}^2(1) = 1$, so $\operatorname{Frob} \circ \operatorname{Frob} = \operatorname{id}_{\mathbb{F}_4}$ (order $2$). Finally, for any $u, v \in \mathbb{F}_4$, $(u + v)^2 = u^2 + 2uv + v^2 = u^2 + v^2$ because $2 = 0$ in $\mathbb{F}_4$, confirming additivity directly.

(b) Let $a \in \mathbb{F}_p$. If $a = 0$, then $a^p = 0^p = 0 = a$ (since $p \ge 2$). Now suppose $a \in \mathbb{F}_p^\times = \mathbb{F}_p \setminus \{0\}$. Because $\mathbb{F}_p$ is a field, multiplication $L_a : \mathbb{F}_p^\times \to \mathbb{F}_p^\times$ defined by $L_a(b) = ab$ is well-defined (if $ab = 0$ then $a^{-1}(ab) = b = 0$, contradiction) and bijective (with two-sided inverse $L_{a^{-1}}$). Hence $\{ab : b \in \mathbb{F}_p^\times\} = \mathbb{F}_p^\times$. Taking the product over all $p - 1$ elements of the commutative group $\mathbb{F}_p^\times$ gives

$$
\prod_{b \in \mathbb{F}_p^\times} b = \prod_{b \in \mathbb{F}_p^\times} (ab) = a^{p-1} \prod_{b \in \mathbb{F}_p^\times} b.
$$

Because $P := \prod_{b \in \mathbb{F}_p^\times} b$ is a product of nonzero elements in a field, $P \neq 0$ and has an inverse $P^{-1} \in \mathbb{F}_p^\times$. Multiplying both sides by $P^{-1}$ yields $1 = a^{p-1}$, and multiplying by $a$ gives $a = a^p = \operatorname{Frob}(a)$. $\square$
:::

**Exercise 2 (Group endomorphisms vs. ring homomorphisms on $\mathbb{Z}/n\mathbb{Z}$).**
(a) Define $\varphi : \mathbb{Z}/4\mathbb{Z} \to \mathbb{Z}/4\mathbb{Z}$ by $\varphi([x]_4) = [2x]_4$. Prove formally that $\varphi$ is a well-defined group endomorphism of $(\mathbb{Z}/4\mathbb{Z}, +)$, yet fails *both* multiplicative conditions in Definition 1 of a ring homomorphism ($\varphi(ab) = \varphi(a)\varphi(b)$ and $\varphi(1_R) = 1_S$).
(b) Prove that for any integers $n, m \ge 1$, there exists a ring homomorphism $\psi : \mathbb{Z}/n\mathbb{Z} \to \mathbb{Z}/m\mathbb{Z}$ if and only if $m \mid n$, and when $m \mid n$ the map $\psi([x]_n) = [x]_m$ is the *unique* ring homomorphism from $\mathbb{Z}/n\mathbb{Z}$ to $\mathbb{Z}/m\mathbb{Z}$. Deduce that $\operatorname{id}_{\mathbb{Z}/4\mathbb{Z}}$ is the unique ring endomorphism of $\mathbb{Z}/4\mathbb{Z}$.

:::hint
In (a), test $\varphi([1]_4)$ and $\varphi([1]_4 \cdot [1]_4)$. In (b), use $\psi([1]_n) = [1]_m$ and additivity to force $\psi([x]_n) = [x]_m$, then determine precisely when that formula is well-defined modulo $n$ and satisfies multiplicativity.
:::

:::solution
**Formal Proof.**
(a) If $[x]_4 = [y]_4$, then $4 \mid (x - y) \implies 4 \mid 2(x - y) \implies [2x]_4 = [2y]_4$, so $\varphi$ is well-defined. Moreover, for all $[x]_4, [y]_4 \in \mathbb{Z}/4\mathbb{Z}$,

$$
\varphi([x]_4 + [y]_4) = \varphi([x + y]_4) = [2x + 2y]_4 = [2x]_4 + [2y]_4 = \varphi([x]_4) + \varphi([y]_4),
$$

so $\varphi \in \operatorname{End}(\mathbb{Z}/4\mathbb{Z}, +)$ is a group endomorphism. However, for the multiplicative identity $[1]_4$,

$$
\varphi([1]_4) = [2]_4 \neq [1]_4,
$$

violating $\varphi(1_R) = 1_S$. Even for product preservation,

$$
\varphi([1]_4 \cdot [1]_4) = \varphi([1]_4) = [2]_4 \neq [0]_4 = [4]_4 = [2]_4 \cdot [2]_4 = \varphi([1]_4) \varphi([1]_4),
$$

so $\varphi$ fails both multiplicative requirements of a ring homomorphism.

(b) Let $\psi : \mathbb{Z}/n\mathbb{Z} \to \mathbb{Z}/m\mathbb{Z}$ be any ring homomorphism. By Definition 1, $\psi([1]_n) = [1]_m$. Because every $[x]_n \in \mathbb{Z}/n\mathbb{Z}$ equals $x \cdot [1]_n$ under addition, additivity of $\psi$ forces

$$
\psi([x]_n) = \psi(x \cdot [1]_n) = x \cdot \psi([1]_n) = x \cdot [1]_m = [x]_m
$$

for every $x \in \mathbb{Z}$, proving uniqueness whenever a ring homomorphism exists. In particular, applying this to $[n]_n = [0]_n$ requires

$$
[n]_m = \psi([n]_n) = \psi([0]_n) = [0]_m,
$$

which holds if and only if $m \mid n$.

Conversely, suppose $m \mid n$ and define $\psi([x]_n) = [x]_m$. If $[x]_n = [y]_n$, then $n \mid (x - y)$ and hence $m \mid (x - y)$, so $[x]_m = [y]_m$ and $\psi$ is well-defined. Moreover, $\psi([1]_n) = [1]_m$, $\psi([x]_n + [y]_n) = [x+y]_m = [x]_m + [y]_m = \psi([x]_n) + \psi([y]_n)$, and

$$
\psi([x]_n \cdot [y]_n) = \psi([xy]_n) = [xy]_m = [x]_m \cdot [y]_m = \psi([x]_n) \psi([y]_n),
$$

so $\psi$ is a valid ring homomorphism. Taking $n = m = 4$ (where $4 \mid 4$) shows $\psi([x]_4) = [x]_4$, i.e., $\operatorname{id}_{\mathbb{Z}/4\mathbb{Z}}$, is the unique ring endomorphism of $\mathbb{Z}/4\mathbb{Z}$. $\square$
:::

**Exercise 3 (Explicit linear isomorphism $\mathbb{R}^3 \xrightarrow{\sim} \mathcal{P}_2(\mathbb{R})$ and basis invariance of dimension).**
(a) Let $V = \mathbb{R}^3$ and $W = \mathcal{P}_2(\mathbb{R}) = \{a + bx + cx^2 : a, b, c \in \mathbb{R}\}$ be the real vector space of polynomial functions on $\mathbb{R}$ of degree at most $2$. Prove formally (without assuming polynomial coefficients are unique) that $\mathcal{C} = (1, x, x^2)$ is a basis of $W$, construct an explicit linear isomorphism $T : \mathbb{R}^3 \to W$, and verify directly that $T$ is linear, injective, and surjective.
(b) Prove directly from the definitions of linear map, basis, and linear isomorphism (without quoting Theorem 2 Part 1) that if $T : U \to \widetilde{U}$ is a vector-space isomorphism over a field $F$ and $\mathcal{B} = (u_1, \dots, u_n)$ is an ordered basis of $U$, then $(T(u_1), \dots, T(u_n))$ is an ordered basis of $\widetilde{U}$ (hence $\dim(U) = \dim(\widetilde{U})$).

:::hint
In (a), to prove linear independence of $(1, x, x^2)$ as functions $\mathbb{R} \to \mathbb{R}$, evaluate $a + bx + cx^2 = 0$ at $x = 0, 1, -1$. In (b), verify linear independence of $(T(u_1), \dots, T(u_n))$ using linearity and $\ker(T) = \{0\}$, and verify spanning using surjectivity of $T$.
:::

:::solution
**Formal Proof.**
(a) By definition of $W$, every $p \in W$ has the form $p(x) = a \cdot 1 + b \cdot x + c \cdot x^2$ for some $a, b, c \in \mathbb{R}$, so $\mathrm{span}(\mathcal{C}) = W$. To show $\mathcal{C} = (1, x, x^2)$ is linearly independent in the space of functions $\mathbb{R} \to \mathbb{R}$, suppose $a + bx + cx^2 = 0$ for all $x \in \mathbb{R}$. Evaluating at $x = 0, 1, -1$ yields

$$
a = 0, \qquad a + b + c = 0, \qquad a - b + c = 0.
$$

Substituting $a = 0$ gives $b + c = 0$ and $-b + c = 0$; adding these two equations gives $2c = 0 \implies c = 0$, and then $b = -c = 0$. Hence $\mathcal{C}$ is a basis of $W$ and $\dim(W) = 3$.

Define $T : \mathbb{R}^3 \to W$ by $T(a, b, c) = a + bx + cx^2$.
- *Linearity:* For $(a_1, b_1, c_1), (a_2, b_2, c_2) \in \mathbb{R}^3$ and $\lambda \in \mathbb{R}$,

$$
T\bigl(\lambda(a_1, b_1, c_1) + (a_2, b_2, c_2)\bigr) = (\lambda a_1 + a_2) + (\lambda b_1 + b_2)x + (\lambda c_1 + c_2)x^2 = \lambda T(a_1, b_1, c_1) + T(a_2, b_2, c_2).
$$

- *Injectivity:* If $(a, b, c) \in \ker(T)$, then $a + bx + cx^2 = 0$ as a function on $\mathbb{R}$, which by linear independence of $\mathcal{C}$ proved above forces $(a, b, c) = (0, 0, 0)$. Hence $\ker(T) = \{0\}$, so $T$ is injective.
- *Surjectivity:* Any $p \in W$ has the form $a + bx + cx^2 = T(a, b, c)$ for $(a, b, c) \in \mathbb{R}^3$, so $\operatorname{im}(T) = W$. Thus $T$ is a linear isomorphism $\mathbb{R}^3 \xrightarrow{\sim} \mathcal{P}_2(\mathbb{R})$.

(b) Let $T : U \to \widetilde{U}$ be a linear isomorphism and $\mathcal{B} = (u_1, \dots, u_n)$ a basis of $U$.
- *Linear independence:* Suppose $\sum_{j=1}^n c_j T(u_j) = 0$ for scalars $c_1, \dots, c_n \in F$. By linearity of $T$, $T\bigl(\sum_{j=1}^n c_j u_j\bigr) = 0$. Since $T$ is injective, $\ker(T) = \{0\}$, so $\sum_{j=1}^n c_j u_j = 0$. Linear independence of $\mathcal{B}$ in $U$ then forces $c_1 = \dots = c_n = 0$.
- *Spanning:* Let $w \in \widetilde{U}$ be arbitrary. Since $T$ is surjective, there exists $u \in U$ with $T(u) = w$. Since $\mathcal{B}$ spans $U$, there exist scalars $c_1, \dots, c_n \in F$ such that $u = \sum_{j=1}^n c_j u_j$. By linearity of $T$,

$$
w = T(u) = T\!\left(\sum_{j=1}^n c_j u_j\right) = \sum_{j=1}^n c_j T(u_j),
$$

so $(T(u_1), \dots, T(u_n))$ spans $\widetilde{U}$.

Therefore $(T(u_1), \dots, T(u_n))$ is a basis of $\widetilde{U}$ of cardinality $n$, proving $\dim(\widetilde{U}) = n = \dim(U)$. $\square$
:::`
  }
};
