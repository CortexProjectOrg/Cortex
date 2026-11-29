import type { LectureCorrection } from './curriculumEditionSeven';

export const SIMULATION_CORRECTIONS: Partial<Record<number, LectureCorrection>> = {
  37: {
    additions: {
      theory:
        'Take at least two sites for an open chain. With a periodic convention that counts each nearest-neighbor bond once, use at least three. The stated critical point describes the one-dimensional ferromagnetic transverse-field Ising model in the thermodynamic limit.'
    }
  },
  38: {
    content: {
      theory: String.raw`### 1. Symmetry as operator commutation

A unitary $U$ is a symmetry of $H$ if $UHU^\dagger=H$. Diagonalize $U$ and restrict $H$ to its invariant eigenspaces. A Hermitian involution $S$ with $S^2=I$ has sectors with eigenvalues $\pm1$.

### 2. Simultaneous Eigenspaces and Block Diagonalization

The sector projectors are $(I\pm S)/2$. They have equal rank exactly when $\operatorname{Tr}S=0$. A nonidentity Hermitian Pauli is traceless; a general involution can have unequal sector ranks. Before testing termwise Pauli commutation, collect equal Hermitian Pauli labels, absorb scalar signs into their coefficients, and remove terms whose net coefficient is zero. The remaining labels are linearly independent.`,
      codeWalkthrough:
        'Canonicalize the sum into distinct nonzero Hermitian Pauli terms. A Pauli symmetry commutes with the sum exactly when it commutes with each of those terms. For a general Clifford symmetry, conjugate terms with their signs and compare the resulting coefficient map.'
    }
  },
  39: {
    content: {
      theory: String.raw`### 1. Clifford Symmetries of Quantum Hamiltonians

A Clifford $U$ gives a signed permutation of the Pauli basis. Write $H=\sum_v c_vP(v)$ using distinct Hermitian representatives. For every term check $UP(v)U^\dagger=s_vP(Fv)$ and compare $s_vc_v$ with $c_{Fv}$. The binary action alone cannot certify a symmetry.

### 2. Restricting the Hamiltonian

Any unitary symmetry gives invariant eigenspaces. A nonidentity Pauli symmetry can be mapped to a single-wire $Z$ and yields two equal sectors. A general Clifford symmetry has its own eigenspace dimensions. Use spectral projectors or a basis adapted to those dimensions.`,
      workedExample: String.raw`#### Reflection of an open three-spin chain

Let $H=\sum_{\alpha\in\{X,Y,Z\}}(\alpha_1\alpha_2+\alpha_2\alpha_3)$. The reflection $U=\mathrm{SWAP}_{13}$ exchanges the two bonds. On the end spins the symmetric subspace has dimension three and the antisymmetric subspace has dimension one. Including the middle spin gives sector dimensions six and two. A one-wire $Z$ has sectors of dimensions four and four, so no unitary conjugation can identify it with this $U$. On the singlet of the end spins, $(\alpha_1+\alpha_3)$ vanishes and both middle-spin states have energy zero.`,
      codeWalkthrough:
        'Store canonical Pauli labels as keys and net coefficients as values. Conjugate each label with phases, multiply its coefficient by the conjugation sign, and compare the whole canonical map with the original.',
      exercise:
        'For the chain in the worked example, write the normalized symmetric and antisymmetric states of the end spins. Compute the ranks of their projectors after tensoring with the identity on the middle spin. Then show that a CNOT from wire 1 to wire 2 sends X₁X₂ to X₁.'
    }
  },
  40: {
    replacements: {
      theory: [
        [
          String.raw`**Theorem (Nation et al. 2026):**
Every automorphism of the colored interaction graph that satisfies symplectic linearity corresponds to a Clifford symmetry of the quantum Hamiltonian!`,
          String.raw`**Necessary vs. sufficient conditions (Nation et al. 2026):**
A color-preserving graph automorphism $\phi$ induces a Clifford symmetry of $H$ **only when** (1) it extends to a valid symplectic linear map $F \in \mathrm{Sp}(2n,\mathbb{F}_2)$ on the Pauli labels and (2) the conjugation signs $s_j \in \{\pm 1\}$ in $U P_j U^\dagger = s_j P_{\phi(j)}$ satisfy $s_j c_j = c_{\phi(j)}$ simultaneously (weighting vertex colors by $|c_j|$ if sign flips are tracked). For example, on $H = X_1 + Y_1 + Z_1$, swapping $X_1 \leftrightarrow Y_1$ while fixing $Z_1$ is a symplectically linear graph automorphism, yet no unitary conjugation $U$ exists with $s_X = s_Y = s_Z = +1$ because $[X_1,Y_1]=2iZ_1$ would negate.`
        ]
      ]
    },
    content: {
      codeWalkthrough:
        'Build edges by testing the symplectic pairing of each pair of terms. One u64 per adjacency row supports at most 64 vertices. For larger graphs use multiple words or adjacency lists. Verify symplectic linearity and signed coefficient invariance (L39) before accepting a candidate graph automorphism.'
    },
    formulas: [
      {
        formulaName: 'Hamiltonian Colored Interaction Graph Definition',
        expression: String.raw`G_H = (V, E, c_V), \quad V = \{P_j\}, \; c_V(P_j) = c_j, \; (P_i, P_j) \in E \iff \omega(P_i, P_j) \neq 0`,
        source: 'Nation, Simon, et al. (2026)',
        theoremOrEquation:
          'Section III-A: Colored anticommutation graph (necessary signature for Clifford symmetries)'
      }
    ]
  },
  41: {
    additions: {
      theory:
        'To obtain a candidate permutation, pair vertices occupying corresponding positions in two discrete leaves of the search tree. Verify colors and adjacency before calling the permutation an automorphism.'
    }
  },
  42: {
    prerequisites: ['L04-vector-spaces-finite-fields', 'L18-symplectic-product-commutation'],
    content: {
      theory: String.raw`### 1. Definition of the Term Fixer Kernel

A Pauli label $v=(x,z)$ fixes a Hamiltonian term with label $u=(a,b)$ exactly when $\langle u,v\rangle_s=b\cdot x+a\cdot z=0$ in $\mathbb F_2$.

### 2. Formulation as a Linear System over $\mathbb F_2$

Stack rows $(b\mid a)$ to form $A$ and compute a nullspace basis. This describes all labels that fix every term by conjugation.

### 3. Choose a commuting subgroup

A nullspace basis can include anticommuting vectors. For simultaneous sectors select an independent isotropic subspace, where every pair has pairing zero. For a maximal such selection, split off pairs with pairing one using symplectic elimination, take one member from each split pair, and include the remaining radical. The chosen signed involutions can then be diagonalized together.`
    },
    additions: {
      workedExample: String.raw`Here $XXX$ and $ZII$ anticommute. An isotropic basis that retains the global spin flip is $XXX,ZZI,IZZ$. The two $Z$ strings each overlap $XXX$ on two wires. An alternative commuting basis is $ZII,IZI,IIZ$. Choose one family of sectors before solving the spectrum.`
    }
  },
  43: {
    prerequisites: [
      'L08-eigenvalues-without-diagonalization',
      'L22-standard-generators-conjugation',
      'L27-stabilizer-states-generators',
      'L42-term-fixers-exact-kernel'
    ],
    content: {
      theory: String.raw`### 1. The Diagonalization Theorem

Independent, pairwise commuting Hermitian Pauli labels can be sent to single-wire $Z$ labels by a Clifford. Record the sign on each row throughout the construction.

### 2. Algorithmic Procedure

For each pivot row, rotate its supported axes to $Z$ with local Clifford gates. Pick a pivot wire $p$ and apply $\mathrm{CNOT}_{k\to p}$ for every other supported wire $k$. The pivot becomes $\pm Z_p$. All remaining rows commute with that row, so at $p$ they have $I$ or $Z$. Multiply each row containing $Z_p$ by the signed pivot to clear it. Apply row products also to the desired eigenvalues. Restrict subsequent gates to untouched wires. A negative pivot sign may be retained when interpreting the measured bit.

### 3. Hilbert Space Projection

After conjugating $H$, substitute the selected eigenvalue of each pivot $Z_p$ wherever it appears. A Pauli in $H$ that commutes with every pivot has only $I$ or $Z$ on those wires. Each independent pivot halves the dimension, and each original sector constraint has a corresponding constraint on the pivot bits.`,
      workedExample: String.raw`For $X_1X_2$, apply $H$ on both wires, obtaining $Z_1Z_2$. Applying $\mathrm{CNOT}_{1\to2}$ then gives $Z_2$, since $Z_1$ is fixed and $Z_2$ becomes $Z_1Z_2$. To finish on wire 1 use the reverse-control $\mathrm{CNOT}_{2\to1}$ instead. The diagram shows another valid sequence: $\mathrm{CNOT}_{1\to2}$ first sends $X_1X_2$ to $X_1$ and $H_1$ sends that to $Z_1$.`,
      exercise: String.raw`Let $V=\mathrm{CNOT}_{1\to2} H_2 H_1$. Verify $V(X_1X_2)V^\dagger=Z_2$. Then conjugate $Z_1Z_2$ and $Z_1$ by $V$. The results are $X_1$ and $X_1X_2$, respectively. Check that the first commutes with $Z_2$ and the second anticommutes with it, as the original pairings require.`,
      codeWalkthrough:
        'Keep the sign and label of each generator, the basis change circuit, and the row operations on the requested sector bits. Validate the output by conjugating every original generator and reconstructing it from the signed Z pivots.'
    }
  },
  44: {
    content: {
      theory: String.raw`### 1. The 5-Stage Block-Diagonalization Architecture

1. Canonicalize the Pauli expansion. Use L39 and L40 to search for nontrivial Clifford symmetries when needed.
2. Find term-fixing labels with L42 and choose an independent commuting subset.
3. Apply the signed diagonalization from L43 to the generators and to every Hamiltonian term.
4. Substitute the selected pivot eigenvalues in each sector.
5. Solve the requested sector, or compare all sectors if the global ground state is sought.

Each independent Pauli sector bit halves the block dimension. This algebraic reduction preserves the sector spectrum; runtime depends on both the reduced solver and which sectors need to be solved.`,
      workedExample: String.raw`#### Resolve the spin-flip sectors of an open four-spin chain

Let $S=X_1X_2X_3X_4$ and $H=Z_1Z_2+Z_2Z_3+Z_3Z_4+S$. Each bond commutes with $S$ because it overlaps on two sites. First apply $\mathrm{CNOT}_{1\to2},\mathrm{CNOT}_{1\to3},\mathrm{CNOT}_{1\to4}$, then $H_1$. The controlled gates send $S$ to $X_1$ and the final $H_1$ sends $X_1$ to $Z_1$. The three bonds become $Z_2,\ Z_2Z_3,\ Z_3Z_4$.

In sector $s=\pm1$, the reduced energy is $z_2+z_2z_3+z_3z_4+s$. The first three terms simultaneously reach $-1$ at $(z_2,z_3,z_4)=(-1,+1,-1)$. Thus $E_{\min}(+1)=-2$ and $E_{\min}(-1)=-4$. The global ground energy is $-4$; each sector has eight states.`,
      codeWalkthrough:
        'Check each Pauli term under conjugation. Sum signed coefficients after substituting the sector bits. For this diagonal example, enumerate the eight triples of remaining Z eigenvalues per sector.',
      exercise: String.raw`**Pencil & Paper Exercise:**
1. A 28-qubit Hamiltonian has $5$ independent commuting symmetries. What is the dimension of each reduced sector block?
2. Compare the bytes of RAM required to store a complex-double vector in the full $2^{28}$ space versus one reduced sector block.`
    }
  },
  45: {
    additions: {
      theory: String.raw`For a unit vector $v$, the Rayleigh estimate is $\theta=v^\dagger Av$ and its residual is $r=Av-\theta v$. Measure convergence to an eigenvector up to sign or complex phase. A negative dominant eigenvalue can make consecutive real iterates alternate signs while their one-dimensional spans converge.`
    }
  },
  46: {
    additions: {
      theory: String.raw`Let $Q_m=[q_1,\ldots,q_m]$ contain the orthonormal Krylov vectors. Orthogonalizing $Aq_j$ against earlier basis vectors cancels $q_i^* A q_j = (A q_i)^* q_j$ for all $i < j - 1$ because $Aq_i \in \operatorname{span}\{q_1,\ldots,q_{i+1}\}$. Column by column this yields $AQ_m=Q_mT_m+\beta_m q_{m+1}e_m^\mathsf T$, and multiplying on the left by $Q_m^\dagger$ gives $Q_m^\dagger A Q_m=T_m$.`
    },
    content: {
      codeWalkthrough: String.raw`Run a three-term loop keeping only q_{j-1}, q_j, and w: compute w = matvec(q_j) - beta_{j-1} * q_{j-1}, set alpha_j = dot(q_j, w), subtract alpha_j * q_j, compute beta_j = norm(w), and stop cleanly on exact breakdown when beta_j <= tol before dividing.`
    }
  },
  47: {
    content: {
      theory: String.raw`### 1. The Pauli Basis Action

Use zero-based wire indices, with wire $q$ at bit $q$ and the highest bit at the left of the ket. Let $P=(-1)^r i^{|x\cap z|}X^xZ^z$ be a signed Hermitian Pauli. For any basis index $k$,

$$
P\lvert k\rangle=(-1)^{r+|k\cap z|}i^{|x\cap z|}\lvert k\mathbin{\oplus}x\rangle.
$$

For $Y$ on one wire, this gives $Y\lvert0\rangle=i\lvert1\rangle$ and $Y\lvert1\rangle=-i\lvert0\rangle$.

### 2. Matrix-Free Multiplication Algorithm

For each output index $j$ and each term, gather the input amplitude at $k=j\mathbin{\oplus}x$. Use $k$ for parity, multiply by the coefficient and complex phase, and sum the terms. This costs $O(M2^n)$ for $M$ terms with single-word labels and stores vectors instead of the dense matrix.

### 3. Cache and Memory Efficiency

Each term permutes indices without a collision. Access locality depends on the flipped bits and the vector layout. Benchmark the concrete access pattern before choosing a term-major or output-major implementation.`,
      workedExample: String.raw`For $X\otimes Z$, the left factor acts on bit 1 and the right factor on bit 0. Thus $x=2,z=1$. For input $(v_{00},v_{01},v_{10},v_{11})^\mathsf T$, the result is $(v_{10},-v_{11},v_{00},-v_{01})^\mathsf T$. Changing the term to $Z\otimes X$ gives $x=1,z=2$ and output $(v_{01},v_{00},-v_{11},-v_{10})^\mathsf T$.`,
      codeWalkthrough:
        'Use complex accumulators. For output index j, set k = j XOR x. Compute the phase exponent (popcount(x AND z) + 2r + 2 popcount(k AND z)) modulo four, multiply the input by i to that power, then multiply by the real coefficient. Sum the actual terms only.'
    },
    formulas: [
      {
        formulaName: 'Signed Pauli action',
        expression: String.raw`P\lvert k\rangle=(-1)^{r+|k\cap z|}i^{|x\cap z|}\lvert k\oplus x\rangle`,
        source: 'Hostens, Dehaene, and De Moor',
        theoremOrEquation: 'Pauli labels with phase',
        doiOrUrl: 'https://arxiv.org/abs/quant-ph/0408190'
      }
    ]
  },
  48: {
    formulas: [
      {
        formulaName: 'Ritz residual from the Lanczos recurrence',
        expression: String.raw`\|H(Q_my)-\theta Q_my\|_2=\beta_m|e_m^\mathsf{T}y|`,
        source: 'Lanczos projection identity',
        theoremOrEquation: 'Exact arithmetic, orthonormal basis and normalized Ritz vector'
      }
    ],
    additions: {
      exercise: String.raw`Use $H=\operatorname{diag}(1,2,4)$ and $q_1=(1,1,1)^\mathsf T/\sqrt3$ when testing Ritz residuals. Compare a true breakdown after reaching the full Krylov dimension with premature loss of orthogonality in finite precision.`
    }
  },
  49: {
    content: {
      theory: String.raw`### 1. The Exact Sample-Mean Variance

When an observable $P_j \in \{\pm 1\}$ is measured over $N_j$ i.i.d. draws on $|\psi\rangle$, the sample mean $\hat{P}_j = N_j^{-1}\sum_{k=1}^{N_j} m_{j,k}$ has **exact** variance (for any $N_j \ge 1$, directly from independence and $\operatorname{Var}(P_j) = 1 - \langle P_j\rangle^2$):

$$\mathrm{Var}(\hat{P}_j) = \frac{\sigma_j^2}{N_j} = \frac{1 - \langle P_j \rangle^2}{N_j} \le \frac{1}{N_j}.$$

When $H = c_0 I + \sum_{j=1}^M c_j P_j$ has non-identity Pauli terms $P_j \neq I$ measured independently, $c_0 I$ has zero variance ($\sigma_0 = 0$) and contributes deterministically without any measurement shots, so:

$$\mathrm{Var}(\hat{H}) = \sum_{j=1}^M \frac{c_j^2 \sigma_j^2}{N_j}, \qquad s_j = |c_j|\sigma_j \le |c_j|.$$

### 2. Worst-Case Sufficient $1/\epsilon^2$ Budget

By Cauchy–Schwarz, $\left(\sum_{j=1}^M s_j\right)^2 = \left(\sum_j \frac{s_j}{\sqrt{N_j}}\sqrt{N_j}\right)^2 \le \left(\sum_j \frac{s_j^2}{N_j}\right)\left(\sum_j N_j\right)$, with equality at Neyman allocation $N_j \propto s_j = |c_j|\sigma_j$. Bounding each $\sigma_j \le 1$ gives a **worst-case sufficient budget** (upper bound on the Neyman optimum, not a universal lower bound since state-dependent $\sigma_j < 1$ requires fewer shots):

$$N_{\text{sufficient}} = \left\lceil \frac{1}{\epsilon^2}\left(\sum_{j=1}^M |c_j|\right)^2 \right\rceil,$$

excluding the identity coefficient $c_0$. Notice how even with $\|c\|_1 = 100$ on non-identity terms and $\epsilon = 1.6 \times 10^{-3}$, the worst-case independent budget reaches $\approx 3.9 \times 10^9$ shots ($\sim 45$ days at $10^3\text{ shots/s}$), motivating commuting-clique grouping.`,
      workedExample: String.raw`#### Calculating Shot Budget for a 2-Term Observable

Let $H = 2.0 P_1 + 3.0 P_2$ ($P_1, P_2 \ne I$), using the worst-case bound $\sigma_1 = \sigma_2 = 1.0$ and target standard error $\epsilon = 0.05$.

1. Uniform allocation ($N_1 = N_2 = N/2$): $\mathrm{Var}(\hat{H}) = \frac{4}{N/2} + \frac{9}{N/2} = \frac{26}{N} \le 0.0025 \implies N = 10{,}400$ shots.
2. Optimal proportional allocation ($N_1 = \frac{2}{5}N$, $N_2 = \frac{3}{5}N$): $\mathrm{Var}(\hat{H}) = \frac{4}{\frac{2}{5}N} + \frac{9}{\frac{3}{5}N} = \frac{25}{N} \le 0.0025 \implies N_{\mathrm{opt}} = 10{,}000$ shots.

Allocating one shot per non-identity term and greedily assigning each remaining shot where $s_j^2/[N_j(N_j+1)]$ is largest reproduces discrete Neyman allocation cleanly.`,
      codeWalkthrough: String.raw`#### Worst-Case Independent Shot Budget in Rust

~~~rust
/// Sufficient shot budget under worst-case Pauli variance (sigma_j = 1),
/// passing only non-identity Hamiltonian coefficients in non_identity_coeffs.
pub fn worst_case_independent_shots(non_identity_coeffs: &[f64], epsilon: f64) -> u64 {
    assert!(epsilon > 0.0);
    let l1_non_identity: f64 = non_identity_coeffs.iter().map(|c| c.abs()).sum();
    (l1_non_identity / epsilon).powi(2).ceil() as u64
}
~~~`,
      exercise: String.raw`**Pencil & Paper Exercise:**
1. A Hamiltonian's non-identity Pauli terms have $\sum_{j\ge 1}|c_j| = 50.0$. Compute the worst-case independent shot budget for standard error $\epsilon = 0.01$.
2. At $10^4$ shots per second, how many minutes does that budget require, and why is adding $c_0 I$ excluded from the shot allocation?`
    },
    formulas: [
      {
        formulaName: 'Independent Measurement Variance & Neyman Bound',
        expression: String.raw`\mathrm{Var}(\hat{H}) = \sum_{j=1}^M \frac{c_j^2 \sigma_j^2}{N_j}, \quad N_{\mathrm{opt}} = \frac{\left(\sum_{j=1}^M |c_j|\sigma_j\right)^2}{\epsilon^2} \le \frac{\|c_{\neq I}\|_1^2}{\epsilon^2}`,
        source: 'Wecker, Hastings & Troyer, Phys. Rev. A 92, 062318 (2015)',
        theoremOrEquation: 'Section II: Variance-minimizing independent shot allocation'
      }
    ]
  },
  50: {
    content: {
      theory: String.raw`### 1. The commutation graph

Create one vertex per non-identity Pauli observable and an edge between distinct commuting Pauli labels ($\omega(P_i,P_j)=0$). Every clique can be measured simultaneously in one joint eigenbasis. In a **qubitwise commuting (QWC)** clique, each qubit takes at most one non-identity axis across all terms in the clique, so single-qubit rotations suffice; under **general commutation (GC)** (e.g., $\{XX, YY, ZZ\}$), pairs can differ on an even number of wires and still commute, yielding fewer cliques at the cost of an entangling Clifford diagonalization circuit.

### 2. The Minimum Clique Cover Problem

Choose cliques covering all vertices. Removing duplicate assignments leaves valid cliques, so a minimum setting cover can be taken as a partition—equivalently graph coloring on the anticommutation complement $\overline{G}$. Greedy coloring depends strongly on vertex order and graph structure. Moreover, fewer measurement settings does not automatically reduce variance under a fixed shot budget, because correlated terms within a clique contribute cross-covariances $2c_i c_j \operatorname{Cov}(P_i,P_j)$ to the clique variance.`,
      workedExample: String.raw`For $\{XX, YY, ZZ, XI\}$, all three pairs in $\{XX, YY, ZZ\}$ overlap on two unlike wires so they pairwise commute under general commutation, whereas QWC splits $\{XX, YY, ZZ\}$ into three separate single-term cliques. Since $XI$ anticommutes with $YY$ and $ZZ$, no single setting covers all four observables; valid two-setting GC partitions include $\{\{XX, YY, ZZ\}, \{XI\}\}$ and $\{\{XX, XI\}, \{YY, ZZ\}\}$.`,
      codeWalkthrough:
        'Color the anticommutation graph in a stated vertex order, keeping an independent set in each color. Check coverage and disjointness, then evaluate the variance objective for the candidate allocation.'
    }
  },
  51: {
    prerequisites: ['L43-commuting-paulis-sector-resolution', 'L50-commutation-graphs-clique-covers'],
    content: {
      theory: String.raw`### 1. The Clique Rotation Problem

A clique of $k$ pairwise-commuting Pauli observables $P_1, \ldots, P_k$ spans an abelian subgroup of rank $r \le n$. Applying L43's signed Clifford diagonalization circuit $U$ conjugates every generator into a signed $Z$-string $U P_j U^\dagger = (-1)^{r_j} Z^{z_j}$. Measuring all computational basis bits $b \in \{0,1\}^n$ in a single shot after executing $U$ then yields every clique eigenvalue simultaneously via classical parity:

$$y_j = (-1)^{r_j + z_j \cdot b}.$$

Because conjugation is a group homomorphism, any multiplicative identity $P_3 = \pm P_1 P_2$ among clique observables is preserved automatically across both the unitary rotation and the classical XOR decoder—no extra quantum gates are required per dependent observable.

### 2. Circuit Synthesis Complexity

Finding and synthesizing $U$ costs classical preprocessing time $O(k n^2)$ once per clique and appends at most $O(r n)$ two-qubit gates before measurement. The readout decoding cost $z_j \cdot b \pmod 2$ is purely classical bit-AND + parity per shot. When comparing QWC vs. GC measurement circuits on noisy hardware, weigh the shot-count gain against the two-qubit gate error added by $U$.`,
      workedExample: String.raw`First apply $\mathrm{CNOT}_{1\to2}$, then $H_1$. The CNOT sends $XX$ to $XI$ and $ZZ$ to $IZ$. After $H_1$, these are $ZI$ and $IZ$. Since $YY=-XX\,ZZ$, it becomes $-ZZ$. Read $b_1,b_2$ on wires 1 and 2, returning $(-1)^{b_1}$, $(-1)^{b_2}$ and $-(-1)^{b_1+b_2}$ for $XX,ZZ,YY$, respectively. The Bell state $\lvert\Phi^+\rangle$ gives both readout bits zero, so the three outcomes are $(+1,+1,-1)$.`,
      exercise: String.raw`**Pencil & Paper Exercise:**
Using the diagonalizing circuit $U = H_1\,\mathrm{CNOT}_{1\to 2}$ from the Worked Example (where $P_1 = X_1 X_2 \mapsto Z_1$ and $P_2 = Z_1 Z_2 \mapsto Z_2$):
1. If the hardware readout is $(b_1 = 1, b_2 = 0)$, compute the decoded eigenvalues for $P_1$, $P_2$, and $P_3 = Y_1 Y_2$.
2. Repeat for readout $(b_1 = 1, b_2 = 1)$.
3. Verify in both cases that $P_1 P_2 P_3 = -1$, matching $X_1 X_2 \cdot Z_1 Z_2 \cdot Y_1 Y_2 = -I$.`,
      codeWalkthrough:
        'Store a sign bit and a Z support mask for each diagonalized observable. XOR the sign bit with the parity of the intersection of the support and the measured bits. Check that the Bell decoder gives YY = −1 for readout 00.'
    }
  },
  52: {
    content: {
      motivation:
        'Allocating measurement shots equally across all cliques wastes budget on low-variance or tiny-coefficient groups. By running a two-stage Bayesian update with Beta-Binomial regularization, you steer fresh Stage-2 shots toward high-variance cliques without boundary collapse or adaptive pooling bias.',
      theory: String.raw`### 1. The Neyman Optimal Allocation

A shot in clique $g$ produces a joint vector $Y_g$. With coefficients $c_g$ and covariance $\Sigma_g$, its weighted variance is $V_g=c_g^\mathsf{T}\Sigma_g c_g$. Different clique batches are independent when settings and shot counts are fixed in advance. The aggregate variance is $\sum_g V_g/N_g$. Minimizing at fixed total budget gives $N_g\propto\sqrt{V_g}$. Use the marginal reduction $V_g/[N_g(N_g+1)]$ to allocate integer shots after assigning a positive minimum.

### 2. Multi-Round Adaptive Refinement

A Beta prior $\mathrm{Beta}(\alpha,\beta)$ for Bernoulli $p=(1+\langle P\rangle)/2$ updates to $\mathrm{Beta}(\alpha+k,\beta+m-k)$ after $k$ $+1$-outcomes in $m$ trials. The posterior expected Bernoulli variance is $\mathbb{E}_{\mathrm{post}}[p(1-p)] = \frac{(\alpha+k)(\beta+m-k)}{(\alpha+\beta+m)(\alpha+\beta+m+1)}$, which stays strictly positive even if all pilot outcomes agree ($k=m$), preventing zero-shot division collapse. For $\pm 1$ Pauli outcomes scaled by $w_g$, $\hat{V}_g = 4 w_g^2 \mathbb{E}_{\mathrm{post}}[p_g(1-p_g)]$. To eliminate adaptive selection bias cleanly in a simple two-stage estimator, compute the final mean solely from the independent Stage-2 shots allocated using the Stage-1 posterior variances (rather than naively pooling Stage-1 and Stage-2 counts). Regularization and finite-pilot uncertainty mean finite-sample adaptive schemes approach rather than saturate the asymptotic Cramér–Rao bound.`,
      workedExample: String.raw`#### Two-Stage Beta(1,1) Adaptive Allocation on $H = 0.4 Z_1 + 0.6 Z_2$

Consider two cliques $A = \{Z_1\}$ ($w_A = 0.4$) and $B = \{Z_2\}$ ($w_B = 0.6$) with true success probabilities $p_A = 0.95$ and $p_B = 0.50$, so $V_A^{\text{true}} = 4(0.16)(0.0475) = 0.0304$ and $V_B^{\text{true}} = 4(0.36)(0.25) = 0.3600$.

1. **Stage-1 Pilot ($200$ shots):** Measure $100$ shots per clique with uniform prior $\mathrm{Beta}(1,1)$, observing $k_A = 95$ and $k_B = 50$ $+1$-outcomes. The posterior-predictive weighted variances are:
   $$\hat{V}_A = 4(0.16)\frac{96\cdot 6}{102\cdot 103} \approx 0.0351, \qquad \hat{V}_B = 4(0.36)\frac{51\cdot 51}{102\cdot 103} \approx 0.3565.$$
2. **Stage-2 Adaptive Split ($800$ fresh shots):** Allocate proportional to $\sqrt{\hat{V}_A} \approx 0.1873$ and $\sqrt{\hat{V}_B} \approx 0.5971$:
   $$m_A^{(2)} = \operatorname{round}\!\left(800\cdot\frac{0.1873}{0.1873+0.5971}\right) = 191, \qquad m_B^{(2)} = 609.$$
3. **Unbiased Comparison:** Evaluating on the $800$ fresh Stage-2 shots avoids pilot pooling bias and yields true estimator variance $\frac{0.0304}{191} + \frac{0.3600}{609} \approx 0.0007503$ ($\mathrm{SE} \approx 0.02739$), already improving on the non-adaptive uniform $1{,}000$-shot baseline ($\frac{0.0304}{500} + \frac{0.3600}{500} = 0.0007808$, $\mathrm{SE} \approx 0.02794$).`,
      exercise: String.raw`Two independent cliques have weighted per-shot variances $0.16$ and $0.64$. Find the continuous Neyman optimum for $1{,}000$ total shots, check the resulting optimal variance, and explain why Stage-2 adaptive estimators should not naively pool Stage-1 pilot outcomes.`,
      codeWalkthrough:
        'Compute posterior predictive Beta(alpha+k, beta+m-k) variance per clique from Stage-1 pilot outcomes, allocate Stage-2 budget proportionally to sqrt(V_g), and compute the final Hamiltonian mean strictly over independent Stage-2 draws.'
    },
    formulas: [
      {
        formulaName: 'Joint weighted variance',
        expression: String.raw`V_g=c_g^\mathsf{T}\Sigma_gc_g,\quad N_g\propto\sqrt{V_g}`,
        source: 'Constrained variance minimization',
        theoremOrEquation: 'Independent fixed-size clique batches'
      },
      {
        formulaName: 'Beta posterior predictive Bernoulli variance',
        expression: String.raw`\mathbb{E}_{\mathrm{post}}[p(1-p)] = \frac{ab}{(a+b)(a+b+1)}`,
        source: 'Beta–Bernoulli conjugacy',
        theoremOrEquation: 'Posterior parameters a = α + k, b = β + m − k'
      }
    ],
    reflectionPrompts: [
      'Why does pooling Stage-1 pilot outcomes with Stage-2 counts selected from that pilot bias a naive unweighted sample mean?',
      'How does a Beta(1,1) prior protect adaptive allocation when a small pilot observes zero variance empirically?',
      'Why is there a gap between a finite-round regularized allocator and the asymptotic Cramér–Rao bound?'
    ]
  },
  53: {
    prerequisites: ['L52-bayesian-adaptive-allocation'],
    additions: {
      theory: String.raw`### Conditional shot covariance in AQUIRE

For the **AQUIRE** (*Adaptive Quantum observable estimation via Bayesian updating and Posterior Covariance integration*) framework, draw parameter vectors $\theta_b$ via **Metropolis–Hastings MCMC** (proposing candidate $\theta'$ and accepting with probability $\min(1, \frac{\pi(\theta' \mid D) q(\theta \mid \theta')}{\pi(\theta \mid D) q(\theta' \mid \theta)})$). Because consecutive Markov chain states $\theta_b$ are autocorrelated (repeating the current state on rejections), statistical precision scales with the **Effective Sample Size**:
$$\mathrm{ESS} = \frac{B}{1 + 2\sum_{k\ge 1} \rho_k},$$
where $\rho_k$ is the lag-$k$ autocorrelation. Given $\theta$, let $\mu_i(\theta)=\mathbb E[Y_i\mid\theta]$ and $m_{ij}(\theta)=\mathbb E[Y_iY_j\mid\theta]$. AQUIRE Eq. (7a) integrates $m_{ij}(\theta)-\mu_i(\theta)\mu_j(\theta)$ over the posterior to compute mean conditional shot covariance, while the covariance of $\mu(\theta)$ captures epistemic uncertainty; both sum to total posterior predictive covariance. See [AQUIRE Eq. (7) and Appendix C](https://arxiv.org/html/2605.00682v1).`
    },
    reflectionPrompts: [
      'Why do posterior covariance of conditional means and expected conditional shot covariance answer two different uncertainty questions?',
      'Why does increasing chain length B without checking autocorrelation or ESS overestimate effective independent posterior information?'
    ]
  },
  54: {
    replacements: {
      theory: [
        [
          String.raw`For an effective binary readout model, let $e_0=P(\hat 1|0)$ and $e_1=P(\hat 0|1)$. If the true population of $|1\rangle$ is $p$, the reported population is $q=e_0+(1-e_0-e_1)p$. Solve for $p$ using separately calibrated error rates. The slope gets small near $e_0+e_1=1$, where the detector loses information about the state.`,
          String.raw`For an effective binary readout model, write $e_{01}=P(\hat 1\mid 0)$ (false-positive flip) and $e_{10}=P(\hat 0\mid 1)$ (false-negative flip). Prepare $|0\rangle$ repeatedly to calibrate $e_{01}$ and $|1\rangle$ repeatedly to calibrate $e_{10}$ via $M = \begin{pmatrix}1-e_{01}&e_{10}\\e_{01}&1-e_{10}\end{pmatrix}$. If the true population of $|1\rangle$ is $p$, the reported population is $q=e_{01}+(1-e_{01}-e_{10})p$. Solve for $p$ with separate calibration counts and propagate calibration uncertainty when appreciable. Near $e_{01}+e_{10}=1$, the matrix becomes singular and noise blows up.`
        ]
      ]
    },
    formulas: [
      {
        formulaName: 'Binary assignment correction',
        expression: String.raw`p(1)=\frac{q(1)-e_{01}}{1-e_{01}-e_{10}}`,
        source: 'Binary assignment matrix inversion',
        theoremOrEquation: 'Solve M(1-p, p)^T = (1-q, q)^T for calibrated error rates e_{01}, e_{10}'
      }
    ],
    reflectionPrompts: [
      'Why does inverting a nearly singular readout confusion matrix amplify finite-shot variance and risk unphysical probabilities outside [0, 1]?',
      'When can symmetry postselection detect an incoherent bit-flip yet miss a dephasing error inside the symmetry sector?'
    ]
  },
  55: {
    replacements: {
      theory: [
        ['This cuts quantum circuit depth from linear to logarithmic!', 'This reduces Pauli support size.']
      ]
    },
    additions: {
      theory: String.raw`Here Majorana operators are Hermitian combinations of creation and annihilation operators. In the Bravyi–Kitaev mapping each orbital $j$ partitions qubit registers into three Fenwick-tree sets: an update set $U(j)$ (storing cumulative parities toggled when $n_j$ flips), a parity set $P(j)$ (computing $(-1)^{\sum_{k<j} n_k}$), and a flip set $F(j)$ (identifying partial-sum nodes combined with $j$). Each set has size $O(\log_2 n)$, reducing single-mode Pauli weight from $O(n)$ in Jordan–Wigner to $O(\log n)$, though compiled circuit depth still depends on device connectivity and gate scheduling.`
    },
    content: {
      workedExample: String.raw`#### Majorana Decomposition of the Number Operator

The fermionic number operator counts the occupation of orbital $j$:
$$n_j = a_j^\dagger a_j.$$

Substitute the Majorana expressions $a_j = (\gamma_{2j-1}+i\gamma_{2j})/2$ and $a_j^\dagger = (\gamma_{2j-1}-i\gamma_{2j})/2$:
$$n_j = \frac{1}{4}\left(\gamma_{2j-1}^2 + i\gamma_{2j-1}\gamma_{2j} - i\gamma_{2j}\gamma_{2j-1} - i^2\gamma_{2j}^2\right) = \frac{1}{2}\left(I + i\gamma_{2j-1}\gamma_{2j}\right).$$

In Jordan–Wigner coordinates, cancelling the identical trailing parity strings $(Z^{\otimes(j-1)})^2 = I^{\otimes(j-1)}$ gives:
$$\gamma_{2j-1}\gamma_{2j} = (Z^{\otimes(j-1)} X_j)(Z^{\otimes(j-1)} Y_j) = X_j Y_j = i Z_j.$$

Thus:
$$n_j = \frac{I - Z_j}{2}.$$

Since $Z_j|0\rangle = +|0\rangle$ and $Z_j|1\rangle = -|1\rangle$, $|0\rangle$ has occupation $0$ and $|1\rangle$ has occupation $1$.`,
      codeWalkthrough:
        'Compute the update set U(j), parity set P(j), and remainder set R(j) explicitly on bit indices, combine them into the Pauli representations of gamma_{2j-1} and gamma_{2j}, and assert all canonical Clifford anticommutation relations {gamma_a, gamma_b} = 2 delta_{ab} I in unit tests.',
      exercise: String.raw`**Pencil & Paper Exercise:**
1. Compute the commutator $[\gamma_1 \gamma_2, \gamma_2 \gamma_3]$ using $\{\gamma_j, \gamma_k\} = 2\delta_{jk} I$.
2. Express the 2-body hopping term $a_1^\dagger a_2 + a_2^\dagger a_1$ in terms of $\gamma_1, \gamma_2, \gamma_3, \gamma_4$.`
    }
  },
  56: {
    content: {
      theory: String.raw`### 1. Quadratic (Free) Fermionic Hamiltonians

With $\hbar = 1$, Majoranas $\{\gamma_j,\gamma_k\}=2\delta_{jk}I$, and a real skew-symmetric $2n\times 2n$ generator $A = -A^{\mathsf T}$, consider the quadratic Hamiltonian $H = \frac{i}{4}\sum_{j,k} A_{jk}\gamma_j\gamma_k$. Using $[\gamma_j\gamma_k, \gamma_\ell] = 2(\delta_{k\ell}\gamma_j - \delta_{j\ell}\gamma_k)$, the Heisenberg equation $d\gamma/dt = i[H, \gamma]$ closes linearly as $\dot\gamma = A\gamma$, yielding orthogonal transformation $\gamma(t) = R\gamma(0)$ with $R = e^{At} \in \mathrm{SO}(2n)$.

### 2. The Fermionic Covariance Matrix

For an even fermionic Gaussian state $\rho$, all correlations are determined by the $2n\times 2n$ real skew-symmetric covariance matrix $\Gamma_{jk} = \frac{i}{2}\operatorname{Tr}(\rho[\gamma_j,\gamma_k])$, whose eigenvalues occur in pairs $\pm i\nu_j$ with $|\nu_j|\le 1$ ($-I \preceq \Gamma^2 \preceq 0$; pure iff $\Gamma^2 = -I$). Under $\gamma \mapsto R\gamma$, $\Gamma' = R\Gamma R^{\mathsf T}$. By Wick's theorem, higher $2k$-point products factor into the Pfaffian of the $2k\times 2k$ covariance submatrix:

$$\langle \gamma_{j_1}\cdots\gamma_{j_{2k}}\rangle = i^{-k}\operatorname{Pf}\!\left(\Gamma|_{j_1,\ldots,j_{2k}}\right),$$

requiring $O(k^3)$ operations per $2k$-Majorana observable ($O(Mk^3)$ for $M$ observables), while updating $\Gamma$ across $m$ local matchgates takes $O(mn)$ arithmetic.`,
      workedExample: String.raw`For four modes, the covariance has eight rows and eight columns. With active and inactive Majoranas separated, a local rotation acts as:

$$
\Gamma=\begin{pmatrix}A&B\\-B^\mathsf T&D\end{pmatrix},
\qquad
\Gamma'=\begin{pmatrix}RAR^\mathsf T&RB\\-B^\mathsf TR^\mathsf T&D\end{pmatrix}.
$$

When $B\ne0$, the cross-block entries change as well as the active block. A fixed-size rotation touches $O(n)$ entries per step, so $m$ such steps cost $O(mn)$ and dense storage uses $O(n^2)$. At 1,000 modes a dense double-precision array has $2{,}000^2$ entries, or 32 MB.`,
      codeWalkthrough: String.raw`#### Updating Covariance Matrix under Givens Rotation in Rust

~~~rust
pub fn apply_givens_to_covariance(
    gamma: &mut Array2<f64>,
    i: usize,
    j: usize,
    theta: f64,
) {
    assert!(i != j && i < gamma.nrows() && j < gamma.ncols() && gamma.nrows() == gamma.ncols());
    let (c, s) = (theta.cos(), theta.sin());
    for col in 0..gamma.ncols() {
        let (gi, gj) = (gamma[[i, col]], gamma[[j, col]]);
        gamma[[i, col]] = c * gi - s * gj;
        gamma[[j, col]] = s * gi + c * gj;
    }
    for row in 0..gamma.nrows() {
        let (gi, gj) = (gamma[[row, i]], gamma[[row, j]]);
        gamma[[row, i]] = c * gi - s * gj;
        gamma[[row, j]] = s * gi + c * gj;
    }
}
~~~`,
      exercise: String.raw`**Pencil & Paper Exercise:**
1. Show that for the Fock vacuum where $\langle \gamma_{2j-1}\gamma_{2j}\rangle = i$, the covariance matrix satisfies $\Gamma^2 = -I$.
2. State the asymptotic time complexity of simulating $m$ nearest-neighbor matchgates on $n$ modes ($O(mn)$ to maintain $\Gamma$) separately from evaluating $M$ $2k$-Majorana observables via Wick's Pfaffian formula ($O(Mk^3)$).`
    },
    formulas: [
      {
        formulaName: 'Gaussian covariance bounds and evolution',
        expression: String.raw`-I\preceq\Gamma^2\preceq0,\quad \Gamma'=R\Gamma R^\mathsf T,\quad \langle\gamma_{j_1}\cdots\gamma_{j_{2k}}\rangle=i^{-k}\operatorname{Pf}(\Gamma_{S})`,
        source: 'Sergey Bravyi, fermionic linear optics',
        theoremOrEquation: 'Gaussian correlation matrices and Wick theorem',
        doiOrUrl: 'https://arxiv.org/abs/quant-ph/0404180'
      }
    ]
  },
  57: {
    prerequisites: ['L27-stabilizer-states-generators', 'L31-gottesman-knill-theorem'],
    additions: {
      theory: String.raw`The three-qubit repetition checks are $ZZI$ and $IZZ$. For the Steane code, the same weight-four binary check support can define an $X$ check and a $Z$ check, for example $IIIXXXX$ and $IIIZZZZ$ under one choice of column order.`
    },
    reflectionPrompts: [
      'Why can a physical permutation preserve a stabilizer code subspace yet act as the logical identity?',
      'What property guarantees that a transversal single-block gate cannot turn a single-qubit error into a multi-qubit error within that block?'
    ]
  },
  58: {
    content: {
      theory: String.raw`### 1. Mapping Basis States to GPU Threads

Assign an output index $j$ to a GPU thread. For each Hermitian Pauli term $c P$ with binary mask $(x, z)$ and sign bit $r$, thread $j$ gathers input amplitude $v_{j\oplus x}$ and accumulates its complete phase factor from L47 before writing output $w_j$ once.

### 2. Hardware Intrinsic Bit-Twiddling & Warp Coalescing

On 32-thread GPU warps, consecutive threads hold consecutive indices $j, j+1, \ldots, j+31$. When a Pauli flip mask $x$ alters only the **low 5 bits** ($x < 32$), the gathered addresses $k = j \oplus x$ stay inside the same aligned warp, permitting register-to-register warp shuffle exchanges (such as \_\_shfl\_xor\_sync) without global re-reads. When $x$ flips **higher bits** ($x \ge 32$), $j \oplus x$ points to another warp or block, so coalesced transaction segments determine memory throughput and warp shuffles cannot replace global/shared memory loads.

### 3. Coalesced Memory Access and Shared Memory Tiling

On memory-bound sparse matrix-vector steps, peak sustained DRAM/HBM bandwidth bounds single-pass gather+write latency; shared-memory tiling only helps if threads reuse amplitudes across multiple terms sharing active low bits. A full Lanczos iteration also includes inner-product reductions, vector AXPY updates, host-device synchronization, and any reorthogonalization.`,
      workedExample: String.raw`A complex-single vector of length $2^{28}$ uses $2^{28}\cdot8\approx 2.15\times 10^9$ bytes ($\approx 2.15\,\mathrm{GB}$). Reading the input vector and writing the output vector transfers at least $\approx 4.29\,\mathrm{GB}$ across GPU memory. At $1{,}008\,\mathrm{GB/s}$ (or scaling linearly with $2\,\mathrm{TB/s}$+ HBM3 hardware), the raw transfer floor is $\approx 4.26\,\mathrm{ms}$ (or $\approx 2.1\,\mathrm{ms}$), with actual runtime increased by uncoalesced strides on high-bit terms, multi-term passes, and Krylov reductions.`,
      exercise:
        'For each output index of a single-wire Y apply the gather rule. Then compute the effective bandwidth of a 4.3 GB read-and-write transfer taking 5 ms, and explain why flipping qubit 0 permits an intra-warp shuffle while flipping qubit 10 does not.',
      codeWalkthrough: String.raw`#### Coalesced Matrix-Free Pauli Kernel Sketch in CUDA C++

~~~cuda
__global__ void apply_pauli_term(
    const float2* __restrict__ in_vec, float2* __restrict__ out_vec,
    uint64_t dim, uint64_t x_mask, uint64_t z_mask, float coeff, int base_phase) {
    uint64_t j = (uint64_t)blockIdx.x * blockDim.x + threadIdx.x;
    if (j >= dim) return;
    uint64_t k = j ^ x_mask;
    float2 v = in_vec[k];
    int p = (base_phase + 2 * __popcll(k & z_mask)) & 3;
    float2 rot = (p == 0) ? v : (p == 1) ? make_float2(-v.y, v.x)
               : (p == 2) ? make_float2(-v.x, -v.y) : make_float2(v.y, -v.x);
    out_vec[j].x += coeff * rot.x;
    out_vec[j].y += coeff * rot.y;
}
~~~`
    }
  },
  59: {
    prerequisites: ['L53-mcmc-covariance-integration', 'L58-cuda-lanczos-gpu-kernels'],
    content: {
      theory: String.raw`### 1. Heterogeneous Quantum Computing Pipeline

For posterior draw $\theta$ and $d$ jointly measurable observables, define the conditional expectation vector $\mu_i(\theta) = \mathbb{E}[Y_i \mid \theta]$ and conditional second-moment matrix $m_{ij}(\theta) = \mathbb{E}[Y_i Y_j \mid \theta]$, so the conditional shot covariance is $C_{ij}(\theta) = m_{ij}(\theta) - \mu_i(\theta)\mu_j(\theta)$. Integrating the upper triangle over the posterior yields AQUIRE Eq. (7a), while keeping posterior epistemic covariance $\operatorname{Cov}(\mu(\theta))$ and Monte Carlo numerical error distinct.

### 2. Batched CUDA Architecture

The estimator for $B$ retained draws is an array of $d(d+1)/2$ means. Each thread group accumulates partial sums for selected draws and pairs. Within a block, synchronize after writing shared memory before reducing it. Write one partial array per block, then launch a second reduction after the first kernel completes. Divide by the total retained sample count, including states repeated after rejected moves. Parallel chains can produce the draws, but each chain must use an independent counter-based or splittable PRNG substream so chains stay uncorrelated. Report Monte Carlo uncertainty using chain-aware diagnostics or batch means. See [AQUIRE Appendix C](https://arxiv.org/html/2605.00682v1).`,
      workedExample: String.raw`For two observables the upper-triangle output order can be $(1,1),(1,2),(2,2)$. On the maximally entangled Bell state $\lvert\Phi^+\rangle = (\lvert00\rangle+\lvert11\rangle)/\sqrt{2}$ with observables $Z_1, Z_2$, both single-qubit means vanish ($\mu_1 = \mu_2 = 0$) while $Z_1^2 = Z_2^2 = I$ and $\langle Z_1 Z_2 \rangle = +1$, so all three conditional covariance entries equal $1$. With two equally weighted draws—$\lvert\Phi^+\rangle$ and $\lvert00\rangle$ (which has conditional variance $0$)—the posterior-integrated conditional covariance array is $(1/2, 1/2, 1/2)$, whereas the epistemic covariance of the two conditional mean vectors $(0,0)$ and $(1,1)$ is $(1/4, 1/4, 1/4)$.`,
      exercise: String.raw`For a posterior concentrated on $\lvert\Phi^+\rangle$, compute the conditional shot covariance, covariance of conditional means, and predictive covariance for $Z_1,Z_2$. Then explain why repeating the same chain state increases the arithmetic draw count without adding an independent posterior observation.`,
      codeWalkthrough:
        'Test per-draw values against a CPU reference, then compare averaged upper-triangle arrays. Validate sample count, shape, and transpose symmetry. Measure end-to-end latency with transfer, chain generation, reduction, and synchronization included before making a performance claim.'
    },
    formulas: [
      {
        formulaName: 'Integrated conditional covariance',
        expression: String.raw`\widehat{\overline C}_{ij}=\frac1B\sum_{b=1}^B\bigl(m_{ij}(\theta_b)-\mu_i(\theta_b)\mu_j(\theta_b)\bigr)`,
        source: 'Simon et al., AQUIRE',
        theoremOrEquation: 'Equation (7a) and Appendix C',
        doiOrUrl: 'https://arxiv.org/abs/2605.00682'
      }
    ],
    reflectionPrompts: [
      'Why is heterogeneous CPU-GPU-QPU coupling useful for adaptive quantum estimation workflows?',
      'Why do correlated pseudo-random seeds across parallel GPU MCMC chains collapse between-chain diversity and trigger false convergence diagnostics?',
      'How do batched conditional covariance evaluations overlap cleanly with quantum circuit execution latency?'
    ]
  },
  60: {
    additions: {
      theory: String.raw`On a qubit–qutrit register define $P=X_2\otimes X_3$ and $Q=Z_2\otimes Z_3$, with $Z_dX_d=\omega_d X_dZ_d$ and $\omega_d=e^{2\pi i/d}$. Then $QP=(\omega_2\omega_3)PQ=-e^{2\pi i/3}PQ$. Keep one modular label per local dimension and combine the local scalar phases.`
    },
    reflectionPrompts: [
      'Why do stabilizer elimination steps that require dividing by nonzero coefficients break over composite local dimension d = 4?',
      'Why do local modular labels combine linearly inside mixed-dimension Pauli commutation phases?'
    ]
  },
  61: {
    additions: {
      theory: String.raw`In finite dimensions a linear map is completely positive and trace preserving exactly when it admits a Kraus representation $\Phi(\rho)=\sum_k K_k\rho K_k^\dagger$ with $\sum_k K_k^\dagger K_k=I$. One reported outcome can collect several Kraus operators. Its probability is the trace of the corresponding partial sum, and that partial sum divided by its trace is the selected state.`
    }
  },
  64: {
    additions: {
      theory: String.raw`Take $\kappa>0$. At a fixed time $t$, the sample labeled 1 can represent survival, with Bernoulli probability $e^{-\kappa t}$. Varying $t$ traces the survival function.`
    }
  },
  65: {
    additions: {
      theory: String.raw`Write the coefficient array as $C=U\operatorname{diag}(s)V^\dagger$. The columns of $U$ are left Schmidt vectors, and the coordinatewise conjugates of the columns of $V$ are right Schmidt vectors. The singular values $s$ are amplitudes and their squares are the reduced-state eigenvalues. For $C=\operatorname{diag}(\sqrt{3}/2,1/2)$ the state is $(\sqrt3/2)\lvert00\rangle+(1/2)\lvert11\rangle$ and the weights are $3/4,1/4$.`
    }
  },
  66: {
    additions: {
      theory: String.raw`The Schmidt rank across a cut is at most $\min(\chi,d_A,d_B)$. The entropy in bits is at most $\log_2\min(\chi,d_A,d_B)$ because a distribution of fixed support size has largest entropy when uniform.`
    }
  },
  68: {
    additions: {
      theory: String.raw`With left and right basis tensors fixed, let $V$ embed the active center coefficients into the full chain. In a canonical gauge the effective operator is $H_{\rm eff}=V^\dagger H V$. Its matrix elements contract the Hamiltonian with both environments.`,
      exercise: String.raw`For the four sites, take an open chain $H=\sum_{j=1}^{3}(X_jX_{j+1}+Y_jY_{j+1}+Z_jZ_{j+1})/4$. This excludes the bond between sites 4 and 1.`
    }
  }
};
