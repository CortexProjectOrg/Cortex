import type { LectureCorrection } from './curriculumEditionSeven';

function theory(text: string): LectureCorrection {
  return { additions: { theory: text } };
}

export const STUDY_CORRECTIONS: Partial<Record<number, LectureCorrection>> = {
  1: {
    replacements: {
      theory: [
        [
          String.raw`A two-sided inverse $h:B\to A$ satisfies`,
          String.raw`The identity map $\operatorname{id}_A:A\to A$ sends each $a$ to itself, and $\operatorname{id}_B$ does the same on $B$. A two-sided inverse $h:B\to A$ satisfies`
        ]
      ]
    },
    reflectionPrompts: [
      'How can changing only the codomain turn a non-surjective function into a bijection without changing the rule?',
      'Why does having a left inverse alone fail to force a function to be surjective?'
    ],
    referenceSections: 'Functions and mappings, including images, inverse images, and bijections'
  },
  2: theory(
    String.raw`Bézout's identity gives $\gcd(a,n)=ua+vn$ for integers $u,v$. The residue of $a$ is a unit modulo $n$ exactly when this gcd is 1. Fermat's little theorem uses a prime modulus $p$: $a^p\equiv a\bmod p$, and $a^{p-1}\equiv1\bmod p$ when $p\nmid a$.`
  ),
  3: theory(
    String.raw`The characteristic is the least positive $k$ for which $k\cdot1=0$, or zero if none exists. A zero divisor is a nonzero element with zero product with another nonzero element. If $n=ab$ with $1<a,b<n$, the nonzero residues $[a],[b]$ have product $[0]$.`
  ),
  4: {
    additions: {
      theory: String.raw`Under addition a vector space is an abelian group. For scalars $a,b$ in its field and vectors $u,v$, require $a(u+v)=au+av$, $(a+b)v=av+bv$, $(ab)v=a(bv)$ and $1v=v$.`
    },
    formulas: [
      {
        formulaName: 'Vector space axioms over an arbitrary field F',
        expression: String.raw`\forall u,v\in V,\; c,d\in F:\quad c(u+v)=cu+cv,\quad (c+d)v=cv+dv,\quad (cd)v=c(dv),\quad 1_F v=v`,
        source: 'Michael Artin, Algebra (2nd ed., 2010)',
        theoremOrEquation: 'Chapter 3: Vector Spaces over an arbitrary field F'
      },
      {
        formulaName: 'Dimension of a sum of subspaces',
        expression: String.raw`\dim(U + W) = \dim(U) + \dim(W) - \dim(U \cap W)`,
        source: 'Hoffman & Kunze, Linear Algebra (2nd ed., 1971)',
        theoremOrEquation: 'Section 2.3: Bases and Dimension (Theorem 6)'
      }
    ]
  },
  5: theory(
    String.raw`For composition $W\to V\to U$ use one field and the same basis of $V$ for both matrices. Extend a kernel basis to a basis of the domain. The images of the added vectors span the image and are independent: any combination with image zero would belong to the kernel, contradicting basis independence unless its coefficients vanish.`
  ),
  6: theory(
    String.raw`A vector $w$ is $B$-orthogonal to $W$ if $B(w,u)=0$ for every $u\in W$. Choose $e,f$ with $B(e,f)=1$. The restriction to their plane is nondegenerate, so every vector splits into its components in that plane and the orthogonal complement. Repeat on the complement.`
  ),
  7: theory(
    String.raw`$\mathrm{GL}(V)$ is the group of invertible linear maps on $V$. For any $2\times 2$ matrix $M=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ and $J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, multiplying gives $M^TJM=(ad-bc)J=(\det M)J$, which equals $J$ iff $\det M=1$. Over larger even dimensions $2n\ge 4$, preserving the full alternating pairing imposes $n(2n-1)$ quadratic equations instead of a single determinant constraint. In the basis $(e_1,e_2,f_1,f_2)$ with $B(e_j,f_k)=\delta_{jk}$, swapping $e_1,e_2$ and fixing the two $f$ vectors fails to preserve $B$. Over $\mathbb F_2$ its determinant is still 1.`
  ),
  8: theory(
    String.raw`Matrices $A$ and $S^{-1}AS$ are similar for invertible $S$. The trace is the sum of diagonal entries. An eigenvalue's algebraic multiplicity is its root multiplicity in the characteristic polynomial.`
  ),
  9: {
    replacements: {
      theory: [
        [
          'Gram–Schmidt constructs such a family from independent input vectors, although finite-precision implementations need care.',
          String.raw`Given successive independent vectors $v_j$, form $w_j=v_j-\sum_{i<j}q_i\langle q_i,v_j\rangle$ and normalize $q_j=w_j/\|w_j\|$. This is Gram–Schmidt. The subtraction leaves an orthogonal residual and independence guarantees it is nonzero.`
        ]
      ]
    },
    additions: {
      theory: String.raw`A ket $\lvert v\rangle$ is a column vector and its bra $\langle v\rvert$ is the conjugate-transpose row. The adjoint satisfies $\langle u,Av\rangle=\langle A^\dagger u,v\rangle$. For unit $q$, $\lvert q\rangle\langle q\rvert$ projects onto its span.`
    }
  },
  10: {
    replacements: {
      theory: [
        [
          '### Normalize the amplitudes',
          String.raw`### Normalize the amplitudes

Use computational basis $\lvert0\rangle=(1,0)^\mathsf T$ and $\lvert1\rangle=(0,1)^\mathsf T$. A bra is the conjugate transpose of its ket. Hadamard $H$ sends the two computational kets to $\lvert+\rangle$ and $\lvert-\rangle$. The accompanying gate widget uses real amplitudes.`
        ]
      ]
    },
    additions: {
      exercise: String.raw`The $Y$ basis vectors are $\lvert y_\pm\rangle=(\lvert0\rangle\pm i\lvert1\rangle)/\sqrt2$. Conjugate the phase when forming each bra.`
    },
    reflectionPrompts: [
      'Why does multiplying both amplitudes by the same global phase leave every measurement distribution unchanged?',
      'Which measurement basis can detect a relative sign change between the two computational components?'
    ]
  },
  11: {
    replacements: {
      theory: [
        [
          'A square complex matrix',
          String.raw`The adjoint $U^\dagger$ is the conjugate transpose. Explicitly in the computational basis,
$$
X=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad
Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\qquad
H=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix},
$$
each satisfying $U^\dagger U=I$ and in fact $U^2=I$. A square complex matrix`
        ]
      ]
    },
    reflectionPrompts: [
      'Why does $U^\dagger U = I$ ensure every orthogonal basis maps to another orthonormal basis?',
      'Why must the gate matrices in $V(U|\\psi\\rangle)$ be written right-to-left as $VU$?'
    ]
  },
  12: {
    additions: {
      theory: String.raw`Acting by $U\otimes V$ on coefficient table $M$ gives $UMV^\mathsf T$: its entry $(i,j)$ sums $U_{ia}M_{ab}V_{jb}$. The eigenvalues of $MM^\dagger$ are the squared singular values of $M$. They are the Schmidt weights shown in the widget.`
    },
    reflectionPrompts: [
      'Why can no product of local gates $U_A \\otimes U_B$ change the rank of the two-qubit coefficient matrix $M$?',
      'Which outcome statistics do $|\\Phi^+\\rangle$ and the equal mixture of $|00\\rangle$ and $|11\\rangle$ share in the computational basis?'
    ]
  },
  13: {
    replacements: {
      theory: [
        [
          '### Compare coherent and incoherent preparations',
          String.raw`### Compare coherent and incoherent preparations

An outer product $\lvert v\rangle\langle w\rvert$ maps $u$ to $v\langle w,u\rangle$. Trace is the diagonal sum, and a Hermitian matrix $A$ is positive semidefinite if $\langle v,Av\rangle\ge0$ for all $v$. An effect $0\preceq E\preceq I$ describes one measurement outcome.`
        ]
      ]
    },
    reflectionPrompts: [
      'Why does $\\operatorname{Tr}(\\rho^2)$ drop from $1$ to $1/2$ when coherence $|00\\rangle\\langle 11|$ is removed from $|\\Phi^+\\rangle$?',
      'If two bipartite density matrices share identical single-qubit marginals, where does the physical difference live?'
    ]
  },
  63: { prerequisites: ['L61-quantum-channels-kraus', 'L62-quantum-noise-channels'] },
  67: { prerequisites: ['L66-matrix-product-quantum-states', 'L11-unitary-operators-quantum-gates'] },
  69: {
    reflectionPrompts: [
      'Why does swapping the order of universal and existential quantifiers change the mathematical dependency between variables?',
      'Why is exhibiting a case where the premise P is false never sufficient to refute an implication P => Q?'
    ]
  },
  70: {
    additions: {
      theory:
        'A residue modulo 3 is a remainder 0, 1, or 2. Two integers with the same remainder differ by a multiple of 3. Addition and multiplication can be performed on the remainders.'
    },
    reflectionPrompts: [
      'How do contraposition and proof by contradiction differ in how they use the hypotheses P and ¬Q?',
      'Why would the √2 irrationality proof fail without first assuming a and b are coprime?'
    ]
  },
  71: {
    reflectionPrompts: [
      'When does a two-step recurrence force strong induction (or two base cases) instead of a single P(k) => P(k+1) step?',
      'Why can an algebraic inductive step that looks valid for general k still fail if n = 1 requires a separate argument?'
    ]
  },
  72: {
    replacements: {
      exercise: [
        [
          'Prove an indexed loop that counts positive entries is correct.',
          String.raw`Take a list $a$ of $n\ge0$ integers. Set $c=0$ and, for $i=0,\ldots,n-1$, increment $c$ if $a_i>0$. Prove that this loop counts positive entries.`
        ]
      ]
    },
    reflectionPrompts: [
      'Why does a loop invariant alone guarantee only partial correctness, requiring a separate well-founded decreasing measure for termination?',
      'What property must an invariant satisfy so that combining it with loop exit yields the desired postcondition?'
    ]
  },
  73: {
    additions: {
      theory: String.raw`Node flux is the integrated voltage, $\Phi(t)=\int^t V(t')\,dt'$. The capacitor charge is $Q=CV=C\dot\Phi$. Using $[a, a^\dagger] = I$, direct substitution verifies $[\Phi, Q] = i\hbar \sqrt{Z_0/(2Z_0)}\,[a+a^\dagger, a^\dagger-a] = i\hbar$.`
    },
    reflectionPrompts: [
      'Why can frequency selectivity alone not address the |0⟩ -> |1⟩ transition cleanly in an idealized harmonic LC resonator?',
      'Why is high occupation near the highest Fock level in a finite simulation cutoff a warning of truncation error?'
    ]
  },
  74: {
    additions: {
      theory: String.raw`For constant $H_{\mathrm{rot}}$, the Schrödinger equation gives $\psi(t)=e^{-itH_{\mathrm{rot}}/\hbar}\psi(0)$, where exponentiating the Pauli vector combination gives $e^{-i\frac{t}{2}\vec{v}\cdot\vec{\sigma}} = \cos(\|\vec{v}\|t/2)I - i\sin(\|\vec{v}\|t/2)\hat{v}\cdot\vec{\sigma}$, directly yielding the squared $|1\rangle$ amplitude $P_1(t)$. The transverse drive's phase $\phi$ determines the axis $\cos\phi\,X+\sin\phi\,Y$. A resonant $\pi$ pulse about that axis gives $\lvert0\rangle\mapsto-ie^{i\phi}\lvert1\rangle$.`
    },
    reflectionPrompts: [
      'Why does detuning simultaneously tilt the Bloch rotation axis away from the equator and increase the effective Rabi frequency?',
      'Why does shifting microwave drive phase φ by π/2 alter the relative phase without changing computational-basis probabilities from |0⟩?'
    ]
  },
  75: {
    replacements: {
      theory: [
        [
          String.raw`The transmon model is $H=4E_C(n-n_g)^2-E_J\cos\varphi$, where $n$ counts Cooper pairs, $n_g$ is offset charge, and $\varphi$ is superconducting phase.`,
          String.raw`In a Cooper-pair box, the charging energy is $E_C = e^2 / (2 C_\Sigma)$ and the Josephson energy is $E_J$, giving $H = 4 E_C (n - n_g)^2 - E_J \cos\varphi$, where $n$ counts Cooper pairs, $n_g$ is offset charge, and $\varphi$ is superconducting phase.`
        ]
      ]
    },
    additions: {
      theory:
        'Report energy frequencies in consistent linear ($\alpha/h$, $\mathrm{GHz}$) or angular ($\omega = 2\pi f$) units when combining $E_J/h$ and $E_C/h$. DRAG adds a component on the orthogonal drive quadrature proportional to the time derivative of the main envelope.'
    },
    reflectionPrompts: [
      'What trade-off links increasing EJ/EC for charge-noise insensitivity with keeping anharmonicity negative enough to suppress |1⟩ -> |2⟩ leakage?',
      'Why does shortening a control pulse broaden its frequency spectrum and increase leakage risk?'
    ]
  },
  76: {
    additions: {
      theory: String.raw`The assignment matrix is $\begin{pmatrix}1-e_{01}&e_{10}\\e_{01}&1-e_{10}\end{pmatrix}$, with prepared states as columns and reported states as rows. Here $e_{ab}$ is the probability of reporting $b$ after preparing $a$. Notice that dispersive coupling relies on perturbative hybridization with $g\sqrt{n+1}\ll|\Delta|$, so exceeding the critical photon scale $n_{\mathrm{crit}} = \Delta^2/(4g^2)$ breaks the linear dispersive frequency shift.`
    },
    reflectionPrompts: [
      'Why can an assignment confusion matrix hide asymmetry when reported only as an equal-prior average error rate?',
      'Why does driving a readout resonator near the critical photon number invalidate the simple state-dependent frequency shift χ = g^2/Δ?'
    ]
  },
  77: {
    reflectionPrompts: [
      'Why does a three-qubit bit-flip code fail to detect phase-flip (Z) errors, and how does two bit flips mislead a majority-vote decoder?',
      'Why must parity measurements ZZI and IZZ reveal the error syndrome without revealing the encoded amplitudes α and β?'
    ]
  },
  78: {
    additions: {
      theory: String.raw`For $V=\sum_a E_a\otimes\lvert a\rangle_E$, environment entry $(a,b)$ is $\langle\psi|E_b^\dagger E_a|\psi\rangle$. Perfect recovery leaves no environment record of the encoded state. Constancy of these quadratic forms on unit code states implies $P E_b^\dagger E_a P=\lambda_{ba}P$ by polarization.`
    },
    reflectionPrompts: [
      'What does the diagonal scalar matrix condition P E_a^† E_b P = c_{ab} P say physically about the environment state after an error?',
      'Why are non-diagonal c_{ab} coefficients permitted in degenerate codes like {I, Z1 Z2} on the repetition code?'
    ]
  },
  79: {
    additions: {
      theory:
        'Distance minimizes the weight of a normalizer Pauli outside the stabilizer modulo phase. A mixed CSS Pauli must have zero syndrome for both its $x$ and $z$ parts. Every nonzero binary vector of weight at most two gives a nonzero syndrome for this check matrix, so no nonzero mixed label of weight below three passes. Two faults can exceed the one-error correction radius.'
    },
    reflectionPrompts: [
      'Why does CSS orthogonality H_X H_Z^T = 0 guarantee every X check commutes with every Z check?',
      'How does decoding X and Z syndromes separately on Steane code classify a Y error differently from an independent X or Z error?'
    ]
  },
  80: {
    replacements: {
      theory: [
        [
          '### Compare rounds',
          '### Compare rounds\n\nIn a planar surface-code patch, local X and Z checks act on nearby data qubits, with smaller checks near the edges. A bulk X fault flips incident Z checks, a bulk Z fault flips incident X checks, and Y can flip both. At a boundary that absorbs the syndrome type, a local fault may change just one check.'
        ]
      ]
    },
    additions: {
      workedExample: String.raw`For event coordinates $(j,t)$, a bulk fault can give $(j,t),(j+1,t)$, a flipped reading gives $(j,t),(j,t+1)$, and a fault at an absorbing edge gives $(j,t)$ paired with the boundary. The three pairs are different kinds of candidate edges.`
    },
    reflectionPrompts: [
      'Why does a single readout measurement error produce a temporal pair of detection events while a data fault between rounds flips checks spatially?',
      'What determines whether two distinct recovery strings correcting the same detection events are logically equivalent or cause a logical error?'
    ]
  },
  81: {
    additions: {
      theory: String.raw`In a Ramsey fit $B + A\,C(t)\cos(\Delta t + \phi)$, check whether detuning $\Delta$ is in angular units ($\mathrm{rad/s}$) or linear frequency ($\Delta = 2\pi\delta f$); $A$ is contrast, $B$ is baseline offset, $\phi$ is fringe phase, and $T_2^*$ is the decay time of the fitted envelope $C(t)$.`
    },
    reflectionPrompts: [
      'Why is pure dephasing reversible when noise is static across a Hahn echo, whereas T1 energy relaxation sets an irreversible 2 T1 ceiling?',
      'Why is plugging a Gaussian T2* decay constant directly into 1/T2 = 1/(2 T1) + 1/T_phi invalid?'
    ]
  },
  82: {
    replacements: {
      theory: [
        [
          'Sample $m$ Clifford gates',
          'Independently sample each of the $m$ Clifford gates uniformly from the projective Clifford group'
        ]
      ]
    },
    reflectionPrompts: [
      'Why does Clifford twirling reduce a gate-independent Markovian error channel to an isotropic depolarizing decay A p^m + B?',
      'Why should resampling confidence intervals keep gate sequences as the sampling unit rather than treating individual shots as independent?'
    ]
  },
  83: {
    additions: {
      theory:
        'Quadratic coherent growth applies at small accumulated angles. Near a full rotation, the exact coherent error probability approaches zero again.'
    },
    reflectionPrompts: [
      'Why do identical small coherent overrotations accumulate error probability quadratically as (m ε / 2)^2 while independent stochastic flips grow linearly as ~m q?',
      'What geometric property of the Bloch map M makes unitarity u = Tr(M^T M)/3 equal 1 for unitary channels and < 1 for stochastic noise?'
    ]
  },
  84: {
    additions: {
      theory: String.raw`For stationarity, $C(\tau)=\mathbb E[\delta(t+\tau)\delta(t)]$. Alternating $y=\pm1$ on $m$ equal intervals of length $\tau$ ($m$ even, i.e., periodic dynamical decoupling, PDD) gives $Y(\omega)=((e^{i\omega\tau}-1)/(i\omega))\sum_{j=0}^{m-1}(-e^{i\omega\tau})^j$, whereas standard symmetric CPMG places $\tau/2$ delays at the beginning and end with $\tau$ spacing between pulses; both center their dominant filter peak near $\omega=\pi/\tau$ with peak magnitude $2m\tau/\pi$ (and PDD cancels at $\omega=0$), broadened by finite total sequence duration.`
    },
    reflectionPrompts: [
      'How does shortening the inter-pulse delay τ shift the dominant frequency band probed by a dynamical-decoupling filter function?',
      'Why does any finite-duration pulse sequence integrate S(ω) over a finite passband rather than isolating a single frequency?'
    ]
  },
  85: {
    replacements: {
      theory: [
        [
          String.raw`Multiply $\sqrt{1+x}-1$ by its conjugate to obtain $x/(\sqrt{1+x}+1)$ for $x\ge-1$.`,
          String.raw`Multiply $\sqrt{1+x}-1$ by its conjugate to obtain $x/(\sqrt{1+x}+1)$ for $|x|\ll 1$ (valid on $x\ge-1$, though near $x=-1$ computing $1+x$ itself cancels first).`
        ]
      ]
    },
    additions: {
      theory: String.raw`When $1+x$ rounds to 1 the increment is lost while forming that sum. Rationalize $\sqrt{1+x}-1$ by multiplying and dividing by $\sqrt{1+x}+1$. The new numerator is exactly $x$ in real arithmetic.`
    },
    reflectionPrompts: [
      'Why can no rounding guard inside subtraction restore precision digits already discarded when computing a + x before subtraction?',
      'Why does conjugate rationalization eliminate cancellation for small |x| << 1 yet still suffer loss of precision in 1 + x when x approaches −1?'
    ]
  },
  86: {
    additions: {
      theory: String.raw`Use the induced matrix 2-norm $\|A\|_2=\max_{\|v\|_2=1}\|Av\|_2$. At elimination step $k$, search for the partial pivot only in rows $k,\ldots,n$ of column $k$.`
    },
    reflectionPrompts: [
      'Why can an algorithm return a tiny residual b − A x̂ even while forward error ||x̂ − x|| / ||x|| is order 1?',
      'What does partial pivoting control during Gaussian elimination, and what sensitivity does it leave unchanged?'
    ]
  },
  87: {
    replacements: { theory: [['A thin QR factorization', 'For full column rank, a thin QR factorization']] },
    reflectionPrompts: [
      'Why does solving normal equations A* A x = A* b square the condition number κ(A) compared to thin QR factorization?',
      'How does zeroing tiny singular values in SVD regularize least squares against measurement noise?'
    ]
  },
  88: {
    additions: {
      theory: String.raw`With $T(1)=\Theta(1)$, the $\log_2 N$ levels give $\Theta(N\log N)$ work. For $(1,1,0,0)$ both shorter transforms contribute $(1,1)$, giving combined output $(2,1-i,0,1+i)$.`
    },
    reflectionPrompts: [
      'Which algebraic symmetry between ω_N^k and ω_N^{k+N/2} lets the radix-2 FFT share both half-size transforms across pairs of frequencies?',
      'Why does computing explicit classical amplitudes differ operationally from storing amplitudes inside an n-qubit QFT quantum state?'
    ]
  },
  89: {
    additions: {
      workedExample: String.raw`Normalize posterior odds $w_A:w_B$ to probability $w_A/(w_A+w_B)$ for $A$. Equivalently normalize the two joint weights $P(A)P(E\mid A)$ and $P(B)P(E\mid B)$.`
    },
    reflectionPrompts: [
      'Why can a hypothesis with very high likelihood P(E | H) still have low posterior probability P(H | E)?',
      'What assumption is required to multiply per-observation likelihoods cleanly across sequential draws?'
    ]
  },
  90: {
    replacements: {
      theory: [
        [
          '### Estimate an expectation with repeated draws',
          String.raw`### Estimate an expectation with repeated draws

Expectation is the probability-weighted average, an integral for a continuous density. Variance is $\mathbb E[(X-\mathbb E[X])^2]$, and standard error is the standard deviation of an estimator over repeated datasets.`
        ],
        [
          'gives the variance shown above',
          String.raw`gives $\operatorname{Var}(aX+bY)=a^2\operatorname{Var}(X)+b^2\operatorname{Var}(Y)+2ab\operatorname{Cov}(X,Y)$`
        ]
      ]
    },
    reflectionPrompts: [
      'Why does achieving a tenfold reduction in Monte Carlo standard error demand one hundred times as many independent samples?',
      'Why can common random numbers reduce the variance of an estimated difference even while raising the variance of a sum?'
    ]
  },
  91: {
    additions: {
      theory: String.raw`For independent $X_i\in[0,1]$ with common mean $\mu$, the sample mean is $\bar X=m^{-1}\sum_iX_i$. The two-sided Hoeffding bound is $\Pr(|\bar X-\mu|\ge\epsilon)\le2e^{-2m\epsilon^2}$.`
    },
    reflectionPrompts: [
      'Why does doubling the outcome range from [0, 1] to [−1, +1] quadruple the Hoeffding sample budget at fixed ε and δ?',
      'Why can the union bound split a failure budget δ across k correlated observables even when each individual bound assumes independent trials?'
    ]
  },
  92: {
    additions: {
      theory: String.raw`An irreducible chain can reach any state from any other with positive probability. Aperiodicity means the gcd of return times is one. In Metropolis–Hastings use the positive target support and account for forward and reverse proposal probabilities. Estimate $\mathbb E_\pi f$ by $m^{-1}\sum_i f(X_i)$ over retained steps, including repeats after rejections.`
    },
    reflectionPrompts: [
      'Why does detailed balance π_i P_{ij} = π_j P_{ji} certify the target distribution π without guaranteeing fast mixing?',
      'Why must MCMC time-series averages retain repeated states after rejected Metropolis proposals?'
    ]
  },
  93: {
    additions: {
      theory: String.raw`If the segments are $U_1=e^{-it_1H_1/\hbar}$ then $U_2=e^{-it_2H_2/\hbar}$, their action is $U_2U_1\lvert\psi\rangle$. Reversing physical order gives $U_1U_2\lvert\psi\rangle$.`
    },
    reflectionPrompts: [
      'Why does shifting a constant Hamiltonian by c I leave every measurable interference probability invariant?',
      'Which operator condition guarantees that the expectation ⟨ψ(t) | A | ψ(t)⟩ stays constant for every initial state?'
    ]
  },
  94: {
    additions: {
      theory: String.raw`By the Bloch identity $e^{-i(\theta/2)\mathbf{k}\cdot\boldsymbol{\sigma}} = \cos(\theta/2)I - i\sin(\theta/2)\mathbf{k}\cdot\boldsymbol{\sigma}$, conjugating $U^\dagger(\mathbf{n}\cdot\boldsymbol{\sigma})U$ rotates the Bloch vector $\mathbf{n}$ orthogonally in $\mathbb{R}^3$. After a basis change $U$, the original-basis outcome projector is $P_b=U^\dagger\lvert b\rangle\langle b\rvert U$. For nonzero probability $p_b=\langle\psi|P_b|\psi\rangle$, the normalized branch is $P_b\lvert\psi\rangle/\sqrt{p_b}$.`
    },
    reflectionPrompts: [
      'Why does a 2π rotation give U(2π) = −I on a single spin-1/2 state yet leave single-spin measurement probabilities unchanged?',
      'How do successive projective measurements along X and Z reveal non-commutation in the joint outcome tree?'
    ]
  },
  95: {
    additions: {
      theory: String.raw`The normalized Gibbs state is $\rho_\beta=e^{-\beta H}/\operatorname{Tr}(e^{-\beta H})$ with $\beta=1/(k_{\mathrm B}T)$, where $k_{\mathrm B}$ is Boltzmann's constant.`
    },
    reflectionPrompts: [
      'How does the derivative −∂_β log Z(β) encode both mean thermal energy and energy fluctuations without re-diagonalizing H?',
      'What happens to the canonical Gibbs populations when an energy level E_j > E_0 has high multiplicity g_j at moderate β?'
    ]
  },
  96: {
    additions: {
      theory: String.raw`For a linear schedule $s=t/T$, the chain rule gives $d/dt=(1/T)d/ds$. This factor connects variation along the path to the physical rate.`
    },
    reflectionPrompts: [
      'Why does the minimum spectral gap alone not dictate adiabatic error without checking the matrix element ⟨e | ∂_s H | g⟩?',
      'Why can an exact diagonal level crossing fail to prepare the final ground state even in an arbitrarily slow sweep?'
    ]
  },
  97: {
    replacements: {
      theory: [
        [
          String.raw`often with word width $O(\log n)$ on an input of size $n$`,
          String.raw`with word width $\Theta(\log n)$ on an input of size $n$ so addresses fit in one word`
        ]
      ]
    },
    additions: {
      theory: String.raw`For any positive integer $N \ge 1$, its canonical binary length is $\lfloor\log_2 N\rfloor+1$; the numeral $0$ has bit length $1$ by convention.`
    },
    reflectionPrompts: [
      'Why can an algorithm whose runtime is linear in the numeric value N still be exponential in the encoded bit length n = ⌊log2 N⌋ + 1?',
      'When do arithmetic costs inside a loop force a distinction between counting word operations and counting bit operations?'
    ]
  },
  98: {
    additions: {
      theory: String.raw`Formally, a language $L$ is in $\mathrm{NP}$ when a deterministic polynomial-time verifier $V(x,w)$ decides $x\in L \iff \exists w\,(|w|\le p(|x|) \land V(x,w)=1)$, and reductions fix $x$ while encoding $V$'s computation tableau or circuit gates with free witness bits $w$.`
    },
    reflectionPrompts: [
      'Why must a polynomial reduction establishing NP-hardness transform any known hard language A into B (A ≤_p B) rather than the reverse direction?',
      'Why is verifying membership in NP required alongside hardness from Circuit-SAT to conclude 3-SAT is NP-complete?'
    ]
  },
  99: {
    additions: {
      theory:
        'Use an odd repetition count. With an even count, specify the tie rule before stating the success probability.'
    },
    reflectionPrompts: [
      'Why does one-sided error in RP require only OR-aggregation over independent trials whereas BPP relies on concentration of a majority vote?',
      'What invalidates exponential error decay m -> O(log(1/δ)) if repeated executions reuse correlated random bits?'
    ]
  },
  100: {
    additions: {
      theory: String.raw`A machine configuration specifies the control state, tape contents, and tape head positions including the input head. Check adjacency by testing a legal one-step transition on the fixed input. For at most $N$ configurations start at $k=\lceil\log_2 N\rceil$. If space is $s(n)\ge\log n$, then $\log N=O(s(n))$ and the total space bound is $O(s(n)^2)$.`
    },
    reflectionPrompts: [
      'Why does running the two recursive reachability calls sequentially keep Savitch’s total working memory at O(s(n)^2) instead of exploding exponentially with recursion tree size?',
      'Why must space s(n) be at least log n when encoding read-only input tape head positions inside configurations?'
    ]
  },
  101: {
    additions: {
      theory:
        'The rank argument concerns exact deterministic classical queries. On any fixed transcript, fewer than n independent constraints leave at least two compatible secrets.'
    },
    reflectionPrompts: [
      'Why does preparing the oracle target register in |−⟩ turn bit-oracle XOR into multiplicative phase (−1)^{f(x)} on the input register?',
      'Why does an oracle query separation vanish if we unpack an explicit Boolean formula and count classical inspection instead of black-box calls?'
    ]
  },
  102: {
    replacements: {
      theory: [
        [
          String.raw`Changing that query changes the state norm by at most $2\sqrt{p_j(x)}$.`,
          String.raw`Changing that query alters the intermediate vector by Euclidean difference norm $\|(O_x - O_\varnothing)\lvert\phi_j\rangle\|_2 = 2\sqrt{p_j(x)}$ (since a phase flip negates the $|\phi_j\rangle$ amplitude at basis state $x$).`
        ]
      ]
    },
    additions: {
      theory: String.raw`The two-axis representation assumes $0<M<N$. In the lower bound the no-mark output can have probability above $1/3$ on at most two addresses. A successful single-mark oracle outputs its mark with probability at least $2/3$, giving a difference of at least $1/3$ on all other mark events. Measurement cannot increase trace distance, and pure-state trace distance is at most Euclidean distance, so the hybrid bound requires $\Omega(\sqrt N)$ queries.`
    },
    reflectionPrompts: [
      'Why does running too many Grover iterations overshoot the peak marked probability and rotate back toward unmarked states?',
      'How does the hybrid method upper-bound total squared state separation sum_x ||ψ_x − ψ_∅||^2 across N orthogonal oracle targets?'
    ]
  },
  103: {
    replacements: {
      theory: [
        [
          '### Accumulate an eigenphase in a control register',
          String.raw`### Accumulate an eigenphase in a control register

Use $F_N\lvert x\rangle=N^{-1/2}\sum_y e^{2\pi ixy/N}\lvert y\rangle$. Its adjoint has the negative exponent of L88 with unitary normalization. Bit $j$ has weight $2^j$, starting at the least significant bit. Restore normal order if the QFT decomposition reverses wires. Assume access to controlled-$U$.`
        ]
      ]
    },
    additions: {
      theory:
        'The exact O(m²) count treats the required controlled rotations and Hadamards as elementary gates. Discrete gate sets require approximation of those rotations and a separate synthesis error budget.'
    },
    reflectionPrompts: [
      'Why does choosing m control qubits with N = 2^m force controlled applications up to U^{2^{m-1}} when powers cannot be fast-forwarded?',
      'Why does even an irrational off-grid eigenphase φ still place probability at least 4/π^2 on its nearest m-bit binary approximation?'
    ]
  },
  104: {
    additions: {
      theory: String.raw`Choose the least $Q=2^m\ge N^2$. The nearest-grid error is at most $1/(2Q)<1/(2r^2)$ since $r<N$. Repeated Euclidean division gives the continued-fraction coefficients. If $a^q=1\bmod N$, dividing $q$ by the order gives a remainder with the same property. Minimality forces that remainder to zero, so $r$ divides $q$. Verify candidate denominators and extracted factors.

First handle even integers, primes, and perfect powers classically. With a random base $a$, return a nontrivial gcd if available. For an odd composite with distinct prime factors, a uniform unit has constant probability of an even order with $a^{r/2}\ne-1\bmod N$ by the Chinese remainder theorem. The chance of a coprime phase numerator is $\varphi(r)/r$, at least inverse polylogarithmic. Repeating the verified procedure therefore costs polynomial time in $\log N$.`,
      workedExample: String.raw`The $512$ basis states require nine control qubits. Since $512=6\cdot85+2$, the first nonzero convergent of $85/512$ is $1/6$. Verify the denominator with $2^6\equiv1\bmod21$.`
    },
    reflectionPrompts: [
      'Why must Q = 2^m satisfy Q ≥ N^2 for continued fractions to identify the reduced denominator r of s/r uniquely?',
      'Why can a shared factor between numerator s and true order r cause continued fractions to output a proper divisor of r?'
    ]
  },
  105: {
    additions: {
      theory:
        'PP requires probability strictly greater than 1/2 on yes instances. Given two accepting path counts with equal padded branching depth, toss a fair bit and run the first predicate or the complement of the second. The acceptance probability exceeds 1/2 exactly when the first count is larger.'
    },
    reflectionPrompts: [
      'Why does uniform polynomial circuit size require an efficient classical algorithm to emit the circuit family rather than a hardwired oracle table per n?',
      'Why does expanding the squared modulus of signed Feynman path amplitudes show BQP ⊆ PP without providing a polynomial-time classical simulation?'
    ]
  },
  106: {
    additions: {
      theory: String.raw`If all local terms satisfy $-\Lambda I\preceq H_j\preceq\Lambda I$, use the common rescaling $\widetilde H_j=(H_j+\Lambda I)/(2\Lambda)$ and transform thresholds by $(E+m\Lambda)/(2\Lambda)$. The verifier applies the local effects $I-\widetilde H_j,\widetilde H_j$. Diagonalize the constant-size term and implement an eigenvalue-dependent ancilla rotation. Marriott–Watrous amplification alternates coherent tests of the accept and input-ancilla projectors using the verifier and its inverse. It amplifies on the original quantum register. [Marriott and Watrous](https://arxiv.org/abs/cs/0506068).`
    },
    reflectionPrompts: [
      'Why can a QMA local-Hamiltonian verifier only decide between promise bounds separated by an inverse-polynomial gap (b − a) ≥ 1/poly(n)?',
      'How does Marriott–Watrous amplification boost QMA acceptance probability without asking the prover for extra copies of the quantum witness?'
    ]
  },
  107: {
    additions: {
      theory: String.raw`Total variation is $\sup_A|P(A)-Q(A)|$, half the discrete $\ell_1$ distance. An approximate sampler within $\eta$ total variation can shift any event probability by up to $\eta$ in addition to shot uncertainty.`
    },
    reflectionPrompts: [
      'Why can weak classical simulation run in polynomial time for reversible Boolean circuits whose exact outcome probabilities are #P-hard to compute?',
      'When does additive sampling tolerance ε fail to distinguish an exponentially rare outcome from zero probability?'
    ]
  },
  108: {
    replacements: {
      theory: [
        [
          String.raw`The difference from $B$ is an integral of conjugates of $[A,B]$, of norm at most $|\tau|\|[A,B]\|$. Integrating once more bounds the error per step by $\tau^2\|[A,B]\|/2$.`,
          String.raw`Parameterizing the residual along $s\in[0,\tau]$, the derivative satisfies $\|\partial_s E(s)\| \le |s|\,\|[A,B]\|$, and integrating $\int_0^{|\tau|} s\,\|[A,B]\|\,ds$ yields the exact factor $\tfrac{1}{2}\tau^2\|[A,B]\|$ step bound.`
        ]
      ]
    },
    additions: {
      theory: String.raw`Implement a Pauli exponential by rotating its axes to $Z$, computing parity on one wire with CNOTs, applying $R_z(2tc)$ for $e^{-itcP}$, then undoing parity and basis change. In Clifford+$T$, approximate each rotation. For $K$ term gates, allocate at most $\epsilon_{\mathrm{syn}}/K$ operator-norm error to each and combine by telescoping with the product-formula bound.`
    },
    reflectionPrompts: [
      'Why does first-order Trotter splitting require r ∝ t^2 / ε steps rather than scaling linearly in evolution time t?',
      'How do synthesis approximation errors ε_syn/K combine with product-formula discretization errors via telescoping?'
    ]
  }
};
