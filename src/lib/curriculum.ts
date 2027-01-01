export interface TheoreticalCitation {
  formulaName: string;
  expression: string;
  source: string;
  theoremOrEquation: string;
  doiOrUrl?: string;
}

export interface PaperReference {
  title: string;
  authors: string;
  citation: string;
  arxivUrl?: string;
  sourceUrl?: string;
  doi?: string;
  relevantSections: string;
}

export interface CodeReference {
  crate: string;
  filePath: string;
  symbols: string[];
  purpose: string;
}

export interface SoftLink {
  targetId: string;
  relationship: string;
}

export interface Lecture {
  id: string;
  topicId: string;
  lectureNumber: number;
  title: string;
  subtitle: string;
  durationMinutes: number; // Estimated active study, including practice
  packNumber: number;
  packSlot: number; // Position within a four-lecture study pack
  sundaySession?: number; // legacy alias for packNumber
  sundaySlot?: number; // legacy alias for packSlot
  question: string;
  theoreticalCitations: TheoreticalCitation[];
  paperReferences: PaperReference[];
  codeReferences: CodeReference[];
  implementationChoices: string[];
  content: {
    motivation: string;
    theory: string; // Markdown with LaTeX & precise equation references
    workedExample: string;
    codeWalkthrough: string;
    exercise: string;
    reflectionPrompts: string[];
  };
  prerequisites: string[];
  softLinks?: SoftLink[];
}

export interface Topic {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  color: string;
  symbol: string;
  lectureIds: string[];
  prerequisites: string[];
}

export interface MasteryPack {
  id: string;
  packNumber: number;
  title: string;
  theme: string;
  durationMinutes?: number;
  lectureIds: string[];
}

export interface StudyPath {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  totalPacks: number;
  hoursPerPack?: number; // Legacy fixed-duration metadata
  totalLectures: number;
  packs: MasteryPack[];
  weeks?: MasteryPack[]; // legacy alias
}

// 10 Comprehensive Topics
export const LEGACY_TOPICS: Topic[] = [
  {
    id: 'math-foundations',
    number: 1,
    title: 'Mathematical Foundations',
    subtitle: 'From Sets and Finite Fields to Symplectic Geometry',
    description:
      'The foundational mathematical bedrock: finite fields GF(2) and GF(p), discrete vector spaces, symplectic bilinear forms, and the symplectic group Sp(2n, F_p).',
    color: 'sage',
    symbol: 'F₂',
    lectureIds: [
      'L01-sets-maps-proofs',
      'L02-groups-modular-arithmetic',
      'L03-finite-fields-gf2-gfp',
      'L04-vector-spaces-finite-fields',
      'L05-linear-maps-matrices',
      'L06-bilinear-symplectic-forms',
      'L07-symplectic-group-sp2n',
      'L08-eigenvalues-without-diagonalization'
    ],
    prerequisites: []
  },
  {
    id: 'quantum-essentials',
    number: 2,
    title: 'Quantum Mechanics Essentials',
    subtitle: 'Hilbert Spaces, Qubits, Gates, and Entanglement',
    description:
      'A rigorous, coordinate-free introduction to quantum states, unitary evolution, projective measurement, tensor products, and entanglement.',
    color: 'ochre',
    symbol: 'Ψ',
    lectureIds: [
      'L09-complex-inner-products-hilbert',
      'L10-one-qubit-states-measurement',
      'L11-unitary-operators-quantum-gates',
      'L12-multi-qubit-systems-entanglement',
      'L13-density-matrices-mixed-states',
      'L14-circuit-model-universal-sets'
    ],
    prerequisites: ['math-foundations']
  },
  {
    id: 'pauli-group',
    number: 3,
    title: 'The Pauli Group & Symplectic Representation',
    subtitle: 'Mapping Quantum Operators to Discrete Binary Vectors',
    description:
      'Representing the Pauli group as a symplectic vector space over GF(2) and GF(p). Binary vectors, commutation as symplectic products, and phase arithmetic.',
    color: 'blue',
    symbol: 'Pₙ',
    lectureIds: [
      'L15-pauli-matrices-algebra',
      'L16-n-qubit-pauli-strings',
      'L17-binary-symplectic-encoding',
      'L18-symplectic-product-commutation',
      'L19-acquired-phases-hostens-moduli',
      'L20-pauli-sums-observables-hamiltonians'
    ],
    prerequisites: ['math-foundations', 'quantum-essentials']
  },
  {
    id: 'clifford-operations',
    number: 4,
    title: 'Clifford Operations & Symplectic Synthesis',
    subtitle: 'Normalizers, Transvections, and Efficient Circuits',
    description:
      'The Clifford group as the normalizer of the Pauli group. Symplectic matrix representation, transvection decomposition, circuit synthesis, and uniform Clifford sampling.',
    color: 'sage',
    symbol: 'Cₙ',
    lectureIds: [
      'L21-clifford-group-definition',
      'L22-standard-generators-conjugation',
      'L23-symplectic-clifford-isomorphism',
      'L24-symplectic-transvections',
      'L25-clifford-circuit-synthesis',
      'L26-clifford-uniform-sampling'
    ],
    prerequisites: ['pauli-group']
  },
  {
    id: 'stabilizer-formalism',
    number: 5,
    title: 'Stabilizer Formalism & Efficient Simulation',
    subtitle: 'Tableaux, Gottesman-Knill Theorem, and Measurement',
    description:
      'Stabilizer states, the Aaronson-Gottesman tableau formalism, polynomial-time Clifford simulation, stabilizer measurements, and magic states.',
    color: 'ochre',
    symbol: 'S',
    lectureIds: [
      'L27-stabilizer-states-generators',
      'L28-aaronson-gottesman-tableaux',
      'L29-tableau-gate-updates',
      'L30-stabilizer-measurement-algorithm',
      'L31-gottesman-knill-theorem',
      'L32-magic-states-pauli-based-computation'
    ],
    prerequisites: ['clifford-operations']
  },
  {
    id: 'simulation-architecture',
    number: 6,
    title: 'Simulation Architecture & Systems Optimization',
    subtitle: 'Bitboards, Pauli Frames, and Peephole Rewrites',
    description:
      'Systems engineering for quantum simulators: bit-parallel operations, automatic route selection, Pauli frame batching, and circuit simplification passes.',
    color: 'blue',
    symbol: '⚙',
    lectureIds: [
      'L33-program-ir-routes',
      'L34-pauli-frame-batched-sampling',
      'L35-circuit-peephole-rewrites',
      'L36-ket-networks-path-sums'
    ],
    prerequisites: ['stabilizer-formalism']
  },
  {
    id: 'hamiltonians-symmetries',
    number: 7,
    title: 'Hamiltonians, Symmetries & Block-Diagonalization',
    subtitle: 'Graph Automorphisms and Subspace Reductions',
    description:
      'Discovering Clifford and Pauli symmetries of many-body Hamiltonians, automorphism search on colored graphs, term fixers, and automated block-diagonalization.',
    color: 'rose',
    symbol: 'Aut',
    lectureIds: [
      'L37-many-body-hamiltonians-models',
      'L38-symmetry-as-operator-commutation',
      'L39-clifford-symmetries-paper-tour',
      'L40-colored-graphs-interaction-graphs',
      'L41-partition-refinement-backtracking',
      'L42-term-fixers-exact-kernel',
      'L43-commuting-paulis-sector-resolution',
      'L44-block-diagonalization-pipeline'
    ],
    prerequisites: ['pauli-group', 'clifford-operations']
  },
  {
    id: 'lanczos-algorithm',
    number: 8,
    title: 'The Lanczos Algorithm & Spectrum Solving',
    subtitle: 'Matrix-Free Krylov Subspaces for Massive Quantum Systems',
    description:
      'Theoretical derivation of Lanczos iteration, tridiagonal Ritz projection, matrix-free action via Pauli sums, single-precision tradeoffs, and GPU offload.',
    color: 'rose',
    symbol: 'Kₘ',
    lectureIds: [
      'L45-krylov-subspaces-power-iteration',
      'L46-lanczos-three-term-recurrence',
      'L47-matrix-free-hamiltonian-products',
      'L48-convergence-precision-architecture'
    ],
    prerequisites: ['hamiltonians-symmetries']
  },
  {
    id: 'aquire-measurement',
    number: 9,
    title: 'Quantum Observable Estimation & Clique Covers',
    subtitle: 'Adaptive Bayesian Shot Allocation and Posterior Covariance',
    description:
      'Estimating Hamiltonian expectation values with minimal measurement budgets: shot bounds, commutation graphs, maximal clique covers, rotated clique circuits, Bayesian adaptive allocation, MCMC covariance integration, and hardware readout mitigation.',
    color: 'blue',
    symbol: '⟨H⟩',
    lectureIds: [
      'L49-quantum-observable-estimation-budget',
      'L50-commutation-graphs-clique-covers',
      'L51-rotated-cliques-diagonalization-circuits',
      'L52-bayesian-adaptive-allocation',
      'L53-mcmc-covariance-integration',
      'L54-hardware-noise-systematic-shifts'
    ],
    prerequisites: ['hamiltonians-symmetries']
  },
  {
    id: 'advanced-topics',
    number: 10,
    title: 'Free Fermions, QEC, GPUs & Qudits',
    subtitle: 'From Majorana Matchgates to CUDA and High-Dimensional Registers',
    description:
      'Advanced computational techniques: matchgate/free-fermion covariance simulation, quantum error correcting code automorphisms, CUDA Lanczos and covariance kernels, and prime qudit mathematics.',
    color: 'ochre',
    symbol: 'Z_d',
    lectureIds: [
      'L55-majorana-fermions-encodings',
      'L56-gaussian-states-matchgate-simulation',
      'L57-qec-stabilizer-codes-automorphisms',
      'L58-cuda-lanczos-gpu-kernels',
      'L59-batched-cuda-covariance-offload',
      'L60-qudit-algebra-mixed-dimension-registers'
    ],
    prerequisites: ['simulation-architecture', 'lanczos-algorithm', 'aquire-measurement']
  }
];

// Detailed metadata with full theoretical citations for key lectures
import { FULL_LECTURES_RECORD } from './curriculumData';
import { CURRENT_LECTURE_EDITION } from '../../shared/ink';
import { MORPHISM_LECTURES } from './morphismLessons';
import { CLASSICAL_COMPLEXITY_PACK } from './classicalComplexityLessons';
import { COMPUTATIONAL_MATH } from './computationalMathLessons';
import { CURRICULUM_REVISIONS } from './curriculumRevisions';
import { BOTTOM_UP_MATH_LECTURES, BOTTOM_UP_MATH_TOPICS } from './bottomUpMath';
import { reviseLecture } from './curriculumEditionSeven';
import { reviseLectureEditionEight } from './curriculumEditionEight';
import { reviseLectureEditionNine } from './curriculumEditionNine';
import { DEVICE_PHYSICS } from './devicePhysicsLessons';
import { ERROR_CORRECTION } from './errorCorrectionLessons';
import { FOUNDATION_LESSONS } from './foundationLessons';
import { NOISE_CHARACTERIZATION } from './noiseLessons';
import { PROOF_PACK } from './proofLessons';
import { PROBABILITY_AND_ESTIMATION } from './probabilityLessons';
import { QUANTUM_ALGORITHMS } from './quantumAlgorithmLessons';
import { QUANTUM_COMPLEXITY } from './quantumComplexityLessons';
import { QUANTUM_DYNAMICS } from './quantumDynamicsLessons';
import { estimateStudyMinutes } from './studyTime';
import { QUANTUM_SIMULATION_LECTURES, QUANTUM_SIMULATION_TOPICS } from './quantumSimulationLessons';

const REVISION_FOUR_TOPICS: Topic[] = [
  {
    ...LEGACY_TOPICS[0],
    title: 'Sets, maps, and proofs',
    subtitle: 'Functions, Inverse Maps, and Foundational Proof Structure',
    description: 'Functions, inverse maps, and proof techniques.',
    lectureIds: ['L01-sets-maps-proofs']
  },
  {
    ...LEGACY_TOPICS[0],
    id: 'abstract-algebra',
    title: 'Groups and fields',
    subtitle: 'Groups, Modular Arithmetic, and Finite Fields GF(2) & GF(p)',
    description: 'Groups, modular arithmetic, and finite fields.',
    lectureIds: ['L02-groups-modular-arithmetic', 'L03-finite-fields-gf2-gfp'],
    prerequisites: ['math-foundations']
  },
  {
    ...LEGACY_TOPICS[0],
    id: 'linear-algebra',
    title: 'Linear algebra',
    subtitle: 'Finite-Field Vector Spaces, Linear Maps, Spectra, and Hilbert Spaces',
    description: 'Vector spaces, linear maps, spectral invariants, and inner products.',
    lectureIds: [
      'L04-vector-spaces-finite-fields',
      'L05-linear-maps-matrices',
      'L08-eigenvalues-without-diagonalization',
      'L09-complex-inner-products-hilbert'
    ],
    prerequisites: ['abstract-algebra']
  },
  {
    ...LEGACY_TOPICS[0],
    id: 'symplectic-geometry',
    title: 'Symplectic geometry',
    subtitle: 'Bilinear Symplectic Forms, Sp(2n), and Transvection Generators',
    description: 'Bilinear forms and the maps that preserve them.',
    lectureIds: [
      'L06-bilinear-symplectic-forms',
      'L07-symplectic-group-sp2n',
      'L24-symplectic-transvections'
    ],
    prerequisites: ['linear-algebra']
  },
  {
    ...LEGACY_TOPICS[0],
    id: 'graph-algorithms',
    title: 'Graph algorithms',
    subtitle: 'Partition Refinement, Canonical Labeling, and Automorphism Search',
    description: 'Partitions, graph symmetries, and search.',
    lectureIds: ['L41-partition-refinement-backtracking'],
    prerequisites: ['abstract-algebra']
  },
  ...LEGACY_TOPICS.slice(1).map((topic) => ({
    ...topic,
    lectureIds: topic.lectureIds.filter(
      (id) =>
        ![
          'L09-complex-inner-products-hilbert',
          'L24-symplectic-transvections',
          'L41-partition-refinement-backtracking'
        ].includes(id)
    ),
    ...(topic.id === 'quantum-essentials' ? { prerequisites: ['linear-algebra'] } : {}),
    ...(topic.id === 'lanczos-algorithm'
      ? {
          title: 'Numerical linear algebra',
          subtitle: 'Krylov Subspaces, Three-Term Recurrence, and Conditioning',
          description:
            'Krylov spaces, Lanczos iteration, and numerical stability. Matrix-free applications have their own lecture.',
          prerequisites: ['linear-algebra']
        }
      : {})
  })),
  ...QUANTUM_SIMULATION_TOPICS
].map((topic, index) => ({ ...topic, number: index + 1 }));

const REVISION_FIVE_PACKS = [PROOF_PACK, DEVICE_PHYSICS, ERROR_CORRECTION, NOISE_CHARACTERIZATION];
const REVISION_FIVE_TOPICS: Topic[] = [
  ...REVISION_FOUR_TOPICS,
  ...REVISION_FIVE_PACKS.map(({ topic }, index) => ({
    ...topic,
    number: REVISION_FOUR_TOPICS.length + index + 1
  }))
];
const NEW_PACKS = [
  COMPUTATIONAL_MATH,
  PROBABILITY_AND_ESTIMATION,
  QUANTUM_DYNAMICS,
  CLASSICAL_COMPLEXITY_PACK,
  QUANTUM_ALGORITHMS,
  QUANTUM_COMPLEXITY
];
export const EDITION_EIGHT_TOPICS: Topic[] = [
  ...REVISION_FIVE_TOPICS,
  ...NEW_PACKS.map(({ topic }) => topic)
].map((topic, index) => {
  const base = { ...topic, number: index + 1 };
  if (base.id === 'abstract-algebra') {
    return {
      ...base,
      subtitle: 'Groups, Fields, Homomorphisms, Isomorphisms, and Automorphisms',
      description:
        'Groups, modular arithmetic, finite fields GF(2) and GF(p), homomorphisms, quotient groups, isomorphism theorems, and automorphisms.',
      lectureIds: [
        ...base.lectureIds,
        'L109-group-homomorphisms-kernels',
        'L110-isomorphisms-quotient-groups',
        'L111-endomorphisms-automorphisms-actions'
      ]
    };
  }
  if (base.id === 'linear-algebra') {
    return {
      ...base,
      lectureIds: [...base.lectureIds, 'L112-linear-isomorphisms-similarity']
    };
  }
  return base;
});

export const TOPICS: Topic[] = [
  ...EDITION_EIGHT_TOPICS.map((topic) => ({
    ...topic,
    lectureIds: [...topic.lectureIds],
    prerequisites: [...topic.prerequisites]
  })),
  ...BOTTOM_UP_MATH_TOPICS.map((topic) => ({
    ...topic,
    lectureIds: [...topic.lectureIds],
    prerequisites: [...topic.prerequisites]
  }))
].map((topic, index) => ({ ...topic, number: index + 1 }));

export const LEGACY_LECTURE_MAP = new Map(Object.values(FULL_LECTURES_RECORD).map((l) => [l.id, l]));
const SPECIALIZED_TITLES: Record<string, string> = {
  'L18-symplectic-product-commutation': 'Pauli commutation via the symplectic product',
  'L35-circuit-peephole-rewrites': 'Quantum circuit peephole optimization',
  'L38-symmetry-as-operator-commutation': 'Quantum operator symmetries',
  'L42-term-fixers-exact-kernel': 'Pauli term fixers and commuting kernels',
  'L50-commutation-graphs-clique-covers': 'Pauli commutation graphs and clique covers',
  'L53-mcmc-covariance-integration': 'MCMC covariance for quantum measurements',
  'L59-batched-cuda-covariance-offload': 'GPU covariance for quantum measurements'
};

function revisionFourLectures(): Lecture[] {
  return REVISION_FOUR_TOPICS.flatMap((topic) =>
    topic.lectureIds.map((id) => {
      const lecture = FULL_LECTURES_RECORD[id] || QUANTUM_SIMULATION_LECTURES[id];
      if (!lecture) throw new Error(`Missing lecture: ${id}`);
      const revised = {
        ...lecture,
        ...FOUNDATION_LESSONS[id],
        title: SPECIALIZED_TITLES[id] || lecture.title,
        subtitle: FOUNDATION_LESSONS[id] ? '' : lecture.subtitle,
        topicId: topic.id
      };
      return {
        ...revised,
        durationMinutes:
          QUANTUM_SIMULATION_LECTURES[id]?.durationMinutes ??
          estimateStudyMinutes(
            Object.values(revised.content).flat().join(' '),
            revised.content.reflectionPrompts.length,
            Math.min(3, 1 + Math.floor(revised.prerequisites.length / 2)),
            15
          )
      };
    })
  ).sort((a, b) => a.lectureNumber - b.lectureNumber);
}

export const REVISION_FOUR_LECTURES = revisionFourLectures();
const REVISION_FIVE_LECTURES = [
  ...REVISION_FOUR_LECTURES.map((lecture) => {
    const revision = CURRICULUM_REVISIONS[lecture.id];
    return revision
      ? { ...lecture, ...revision, subtitle: '', codeReferences: [], implementationChoices: [] }
      : lecture;
  }),
  ...REVISION_FIVE_PACKS.flatMap(({ lectures }) => lectures)
];

const RELATED_EXPANSION: Partial<Record<string, SoftLink>> = {
  'L46-lanczos-three-term-recurrence': {
    targetId: 'L86-conditioning-linear-solves',
    relationship: 'Distinguish a small residual from a small forward error in a linear solve.'
  },
  'L53-mcmc-covariance-integration': {
    targetId: 'L92-markov-chains-mixing-mcmc',
    relationship: 'Separate mixing from dependence in a reversible chain.'
  },
  'L63-lindblad-quantum-dynamics': {
    targetId: 'L93-hamiltonian-time-evolution',
    relationship: 'Derive closed-system evolution in the energy basis.'
  },
  'L68-dmrg-quantum-ground-states': {
    targetId: 'L106-qma-local-hamiltonian',
    relationship: 'Compare variational energy minimization with a worst-case verification problem.'
  },
  'L84-noise-spectroscopy-filter-functions': {
    targetId: 'L88-dft-fast-fourier-transform',
    relationship: 'Compute a discrete Fourier transform of sampled signals.'
  }
};

const REVISION_SIX_LECTURES = [
  ...REVISION_FIVE_LECTURES.map((lecture) => {
    const link = RELATED_EXPANSION[lecture.id];
    return link ? { ...lecture, softLinks: [...(lecture.softLinks ?? []), link] } : lecture;
  }),
  ...NEW_PACKS.flatMap(({ lectures }) => lectures)
];

export const REVISION_SEVEN_LECTURES = REVISION_SIX_LECTURES.map(reviseLecture);
const EDITION_EIGHT_LECTURES: Lecture[] = [
  ...REVISION_SEVEN_LECTURES.map(reviseLectureEditionEight),
  ...MORPHISM_LECTURES
];
const EDITION_EIGHT_MAP = new Map(EDITION_EIGHT_LECTURES.map((l) => [l.id, l]));

const tracks = [
  {
    id: 'axioms-and-sets',
    lectureIds: [
      'L113-propositional-logic-inference',
      'L114-number-systems-arithmetic-axioms',
      'L01-sets-maps-proofs',
      'L116-relations-equivalence-orders'
    ]
  },
  {
    id: 'quantifiers-counterexamples',
    lectureIds: [
      'L69-quantifiers-counterexamples',
      'L70-direct-contrapositive-contradiction',
      'L71-induction-recursive-arguments',
      'L115-elementary-functions-algebra'
    ]
  },
  {
    id: 'elementary-number-theory-bases',
    lectureIds: [
      'L117-divisibility-primes-euclidean',
      'L120-continued-fractions-diophantine',
      'L02-groups-modular-arithmetic',
      'L72-invariants-termination'
    ]
  },
  {
    id: 'congruences-and-finite-fields',
    lectureIds: [
      'L118-congruences-crt-totient',
      'L03-finite-fields-gf2-gfp',
      'L119-multiplicative-order-primitive-roots',
      'L109-group-homomorphisms-kernels'
    ]
  },
  {
    id: 'combinatorics-and-recurrences',
    lectureIds: [
      'L121-counting-bijections-pigeonhole',
      'L122-binomial-theorem-multinomial',
      'L123-inclusion-exclusion-generating-functions',
      'L124-recurrences-asymptotic-bounds'
    ]
  },
  {
    id: 'quotients-rings-and-permutations',
    lectureIds: [
      'L110-isomorphisms-quotient-groups',
      'L111-endomorphisms-automorphisms-actions',
      'L125-rings-ideals-quotients',
      'L128-symmetric-groups-actions'
    ]
  },
  {
    id: 'linear-algebra-foundations',
    lectureIds: [
      'L04-vector-spaces-finite-fields',
      'L05-linear-maps-matrices',
      'L129-gaussian-elimination-rref',
      'L130-determinants-multilinear-forms'
    ]
  },
  {
    id: 'polynomials-galois-and-similarity',
    lectureIds: [
      'L126-polynomial-rings-euclidean-division',
      'L08-eigenvalues-without-diagonalization',
      'L112-linear-isomorphisms-similarity',
      'L127-irreducible-polynomials-galois-fields'
    ]
  },
  {
    id: 'single-variable-calculus',
    lectureIds: [
      'L133-sequences-completeness-limits',
      'L134-continuity-ivt-uniform',
      'L135-derivatives-mean-value-theorem',
      'L136-riemann-integration-ftc'
    ]
  },
  {
    id: 'taylor-complex-and-inner-products',
    lectureIds: [
      'L137-infinite-series-taylor-theorem',
      'L141-complex-numbers-euler-roots',
      'L09-complex-inner-products-hilbert',
      'L142-complex-polynomials-fta'
    ]
  },
  {
    id: 'spectral-svd-and-gradients',
    lectureIds: [
      'L131-spectral-theorem-hermitian',
      'L132-svd-polar-tensor-products',
      'L138-multivariable-gradients-jacobians',
      'L139-multiple-gaussian-integrals'
    ]
  },
  {
    id: 'odes-hilbert-and-fourier',
    lectureIds: [
      'L140-odes-matrix-exponentials',
      'L143-metric-spaces-hilbert-completeness',
      'L144-fourier-series-transforms',
      'L145-probability-spaces-random-variables'
    ]
  },
  {
    id: 'distributions-limit-theorems-and-entropy',
    lectureIds: [
      'L146-classical-distributions',
      'L147-inequalities-lln-clt',
      'L148-entropy-mutual-information',
      'L149-graphs-trees-connectivity'
    ]
  },
  {
    id: 'dags-coloring-symmetries-and-laplacians',
    lectureIds: [
      'L150-digraphs-dags-topological-sort',
      'L151-graph-coloring-cliques',
      'L152-algebraic-graph-theory-laplacians',
      'L41-partition-refinement-backtracking'
    ]
  },
  {
    id: 'floating-point-cancellation',
    lectureIds: [
      'L85-floating-point-cancellation',
      'L86-conditioning-linear-solves',
      'L87-least-squares-qr-svd',
      'L88-dft-fast-fourier-transform'
    ]
  },
  {
    id: 'conditional-probability-bayes',
    lectureIds: [
      'L89-conditional-probability-bayes',
      'L90-monte-carlo-variance',
      'L91-concentration-sample-complexity',
      'L92-markov-chains-mixing-mcmc'
    ]
  },
  {
    id: 'cost-models-asymptotics',
    lectureIds: [
      'L97-cost-models-asymptotics',
      'L98-np-completeness-reductions',
      'L99-randomized-complexity-amplification',
      'L100-space-complexity-reachability'
    ]
  },
  {
    id: 'symplectic-and-quantum-states',
    lectureIds: [
      'L06-bilinear-symplectic-forms',
      'L07-symplectic-group-sp2n',
      'L10-one-qubit-states-measurement',
      'L11-unitary-operators-quantum-gates'
    ]
  },
  {
    id: 'multi-qubit-circuits-and-paulis',
    lectureIds: [
      'L12-multi-qubit-systems-entanglement',
      'L13-density-matrices-mixed-states',
      'L14-circuit-model-universal-sets',
      'L15-pauli-matrices-algebra'
    ]
  },
  {
    id: 'binary-symplectic-encoding',
    lectureIds: [
      'L16-n-qubit-pauli-strings',
      'L17-binary-symplectic-encoding',
      'L18-symplectic-product-commutation',
      'L19-acquired-phases-hostens-moduli'
    ]
  },
  {
    id: 'pauli-observables-and-clifford-group',
    lectureIds: [
      'L20-pauli-sums-observables-hamiltonians',
      'L21-clifford-group-definition',
      'L22-standard-generators-conjugation',
      'L23-symplectic-clifford-isomorphism'
    ]
  },
  {
    id: 'transvections-and-stabilizer-states',
    lectureIds: [
      'L24-symplectic-transvections',
      'L25-clifford-circuit-synthesis',
      'L26-clifford-uniform-sampling',
      'L27-stabilizer-states-generators'
    ]
  },
  {
    id: 'tableau-gate-updates',
    lectureIds: [
      'L28-aaronson-gottesman-tableaux',
      'L29-tableau-gate-updates',
      'L30-stabilizer-measurement-algorithm',
      'L31-gottesman-knill-theorem'
    ]
  },
  {
    id: 'universal-simulation-and-rewrites',
    lectureIds: [
      'L32-magic-states-pauli-based-computation',
      'L33-program-ir-routes',
      'L34-pauli-frame-batched-sampling',
      'L35-circuit-peephole-rewrites'
    ]
  },
  {
    id: 'ket-networks-and-hamiltonians',
    lectureIds: [
      'L36-ket-networks-path-sums',
      'L37-many-body-hamiltonians-models',
      'L38-symmetry-as-operator-commutation',
      'L39-clifford-symmetries-paper-tour'
    ]
  },
  {
    id: 'hamiltonian-sectors-and-block-pipeline',
    lectureIds: [
      'L40-colored-graphs-interaction-graphs',
      'L42-term-fixers-exact-kernel',
      'L43-commuting-paulis-sector-resolution',
      'L44-block-diagonalization-pipeline'
    ]
  },
  {
    id: 'krylov-subspaces-power-iteration',
    lectureIds: [
      'L45-krylov-subspaces-power-iteration',
      'L46-lanczos-three-term-recurrence',
      'L47-matrix-free-hamiltonian-products',
      'L48-convergence-precision-architecture'
    ]
  },
  {
    id: 'quantum-channels-kraus',
    lectureIds: [
      'L61-quantum-channels-kraus',
      'L62-quantum-noise-channels',
      'L63-lindblad-quantum-dynamics',
      'L64-quantum-trajectories'
    ]
  },
  {
    id: 'quantum-lc-resonator',
    lectureIds: [
      'L73-quantum-lc-resonator',
      'L74-coherent-drives-rabi-oscillations',
      'L75-transmon-anharmonicity-leakage',
      'L76-dispersive-readout'
    ]
  },
  {
    id: 'hamiltonian-time-evolution',
    lectureIds: [
      'L93-hamiltonian-time-evolution',
      'L94-spin-measurement-rotations',
      'L95-quantum-thermal-states',
      'L96-adiabatic-evolution-gaps'
    ]
  },
  {
    id: 'quantum-observable-estimation-budget',
    lectureIds: [
      'L49-quantum-observable-estimation-budget',
      'L50-commutation-graphs-clique-covers',
      'L51-rotated-cliques-diagonalization-circuits',
      'L52-bayesian-adaptive-allocation'
    ]
  },
  {
    id: 'mcmc-covariance-integration',
    lectureIds: [
      'L53-mcmc-covariance-integration',
      'L54-hardware-noise-systematic-shifts',
      'L55-majorana-fermions-encodings',
      'L56-gaussian-states-matchgate-simulation'
    ]
  },
  {
    id: 'qec-stabilizer-codes-automorphisms',
    lectureIds: [
      'L57-qec-stabilizer-codes-automorphisms',
      'L58-cuda-lanczos-gpu-kernels',
      'L59-batched-cuda-covariance-offload',
      'L60-qudit-algebra-mixed-dimension-registers'
    ]
  },
  {
    id: 'schmidt-quantum-entanglement',
    lectureIds: [
      'L65-schmidt-quantum-entanglement',
      'L66-matrix-product-quantum-states',
      'L67-tebd-quantum-time-evolution',
      'L68-dmrg-quantum-ground-states'
    ]
  },
  {
    id: 'three-qubit-repetition-code',
    lectureIds: [
      'L77-three-qubit-repetition-code',
      'L78-knill-laflamme-conditions',
      'L79-css-steane-code',
      'L80-surface-code-repeated-syndromes'
    ]
  },
  {
    id: 'relaxation-ramsey-echo',
    lectureIds: [
      'L81-relaxation-ramsey-echo',
      'L82-randomized-benchmarking',
      'L83-coherent-stochastic-errors',
      'L84-noise-spectroscopy-filter-functions'
    ]
  },
  {
    id: 'quantum-queries-phase-kickback',
    lectureIds: [
      'L101-quantum-queries-phase-kickback',
      'L102-grover-search-query-bounds',
      'L103-quantum-phase-estimation',
      'L104-quantum-order-finding'
    ]
  },
  {
    id: 'bqp-circuit-complexity',
    lectureIds: [
      'L105-bqp-circuit-complexity',
      'L106-qma-local-hamiltonian',
      'L107-strong-weak-simulation',
      'L108-hamiltonian-simulation-cost'
    ]
  }
];

const TRACK_SLOT_BY_ID = new Map<string, { packNumber: number; packSlot: number }>();
tracks.forEach((track, i) => {
  track.lectureIds.forEach((id, j) => {
    TRACK_SLOT_BY_ID.set(id, { packNumber: i + 1, packSlot: j + 1 });
  });
});

export function getAllLectures(): Lecture[] {
  return [...EDITION_EIGHT_LECTURES.map(reviseLectureEditionNine), ...BOTTOM_UP_MATH_LECTURES].map(
    (lecture) => {
      const slot = TRACK_SLOT_BY_ID.get(lecture.id);
      if (!slot) return lecture;
      return {
        ...lecture,
        packNumber: slot.packNumber,
        packSlot: slot.packSlot,
        ...(lecture.sundaySession !== undefined ? { sundaySession: slot.packNumber } : {}),
        ...(lecture.sundaySlot !== undefined ? { sundaySlot: slot.packSlot } : {})
      };
    }
  );
}

export const ALL_LECTURES = getAllLectures();
export const LECTURE_MAP = new Map(ALL_LECTURES.map((l) => [l.id, l]));

function syncTopicPrerequisitesFromLectures(topics: Topic[], lectureMap: Map<string, Lecture>) {
  const byId = new Map(lectureMap);
  const directByLecture = new Map<string, string[]>();
  const canReach = new Map<string, Set<string>>();

  const ancestors = (id: string): Set<string> => {
    const cached = canReach.get(id);
    if (cached) return cached;
    const result = new Set<string>();
    const lec = byId.get(id);
    for (const p of lec?.prerequisites ?? []) {
      result.add(p);
      for (const anc of ancestors(p)) result.add(anc);
    }
    canReach.set(id, result);
    return result;
  };

  for (const lec of byId.values()) {
    const raw = lec.prerequisites;
    const direct = raw.filter((p) => !raw.some((other) => other !== p && ancestors(other).has(p)));
    directByLecture.set(lec.id, direct);
  }

  for (const topic of topics) {
    const incoming = new Set<string>();
    for (const lecId of topic.lectureIds) {
      for (const pId of directByLecture.get(lecId) ?? []) {
        const pTopic = byId.get(pId)?.topicId;
        if (pTopic && pTopic !== topic.id) incoming.add(pTopic);
      }
    }
    topic.prerequisites = Array.from(incoming).sort();
  }
}

syncTopicPrerequisitesFromLectures(EDITION_EIGHT_TOPICS, EDITION_EIGHT_MAP);
syncTopicPrerequisitesFromLectures(TOPICS, LECTURE_MAP);

function readerCatalog(lectures: Lecture[], topics: Topic[]) {
  return { lectures, topics, byId: new Map(lectures.map((lecture) => [lecture.id, lecture])) };
}

// Expanded dependency panels are part of the annotated page, so retain each published graph too.
const ORIGINAL_CATALOG = {
  lectures: [...LEGACY_LECTURE_MAP.values()],
  topics: LEGACY_TOPICS,
  byId: LEGACY_LECTURE_MAP
};
const PREVIOUS_CATALOGS = new Map([
  [4, readerCatalog(REVISION_FOUR_LECTURES, REVISION_FOUR_TOPICS)],
  [5, readerCatalog(REVISION_FIVE_LECTURES, REVISION_FIVE_TOPICS)],
  [6, readerCatalog(REVISION_SIX_LECTURES, EDITION_EIGHT_TOPICS)],
  [7, readerCatalog(REVISION_SEVEN_LECTURES, EDITION_EIGHT_TOPICS)],
  [8, readerCatalog(EDITION_EIGHT_LECTURES, EDITION_EIGHT_TOPICS)]
]);
const CURRENT_CATALOG = { lectures: ALL_LECTURES, topics: TOPICS, byId: LECTURE_MAP };

export function getLectureEdition(current: Lecture, savedVersion?: number) {
  if (savedVersion !== undefined) {
    const catalog = savedVersion < 4 ? ORIGINAL_CATALOG : PREVIOUS_CATALOGS.get(savedVersion);
    const lecture = catalog?.byId.get(current.id);
    if (catalog && lecture) {
      return { lecture, version: savedVersion, originalContent: savedVersion < 4, catalog };
    }
  }
  return {
    lecture: current,
    version: CURRENT_LECTURE_EDITION,
    originalContent: false,
    catalog: CURRENT_CATALOG
  };
}

// Keep legacy exports while deriving path size from the current catalog.
// Stable track identities and authored membership survive display and ordering changes.
export const FOUR_HOUR_MASTERY_PATH: StudyPath = {
  id: 'canonical-foundations-to-mastery',
  title: 'Mathematics and quantum computing',
  subtitle: '',
  description:
    'Computational mathematics, quantum physics, algorithms, complexity, simulation, and error correction.',
  totalPacks: Math.ceil(ALL_LECTURES.length / 4),
  totalLectures: ALL_LECTURES.length,
  packs: tracks.map((track, i) => {
    const packNumber = i + 1;
    const packLectures = track.lectureIds.map((id) => LECTURE_MAP.get(id)!);
    const packTopics = TOPICS.filter((t) => packLectures.some((l) => l.topicId === t.id));

    return {
      id: track.id,
      packNumber,
      title: `Pack ${packNumber}: ${packTopics.map((t) => t.title).join(' / ')}`,
      theme: packTopics
        .map((t) => t.subtitle || t.title)
        .filter(Boolean)
        .join(' · '),
      durationMinutes: packLectures.reduce((sum, l) => sum + l.durationMinutes, 0),
      lectureIds: packLectures.map((l) => l.id)
    };
  })
};

// Aliases for compatibility
export const MASTERY_PACKS = FOUR_HOUR_MASTERY_PATH.packs;
export const SUNDAY_SCHOLAR_PATH = FOUR_HOUR_MASTERY_PATH;
