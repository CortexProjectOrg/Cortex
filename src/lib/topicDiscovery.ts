import { LECTURE_MAP, TOPICS } from './curriculumCatalog';
import type { Topic } from './curriculumCatalog';

export const SUBFIELDS = [
  {
    id: 'logic',
    title: 'Logic & proofs',
    description: 'Propositional inference, axioms, sets, relations, and proof strategies.',
    keywords: 'foundations set theory logic induction invariants equivalence order axioms',
    tone: 'sage',
    topicIds: ['logic-and-axioms', 'math-foundations', 'mathematical-proofs']
  },
  {
    id: 'number-theory',
    title: 'Number theory',
    description: 'Divisibility, primes, congruences, primitive roots, and Diophantine approximation.',
    keywords:
      'number theory divisibility primes euclidean congruences crt euler totient primitive roots continued fractions',
    tone: 'violet',
    topicIds: ['elementary-number-theory']
  },
  {
    id: 'combinatorics',
    title: 'Combinatorics',
    description:
      'Bijective counting, pigeonhole, binomial identities, generating functions, and recurrences.',
    keywords:
      'combinatorics counting bijections pigeonhole binomial multinomial inclusion exclusion generating functions recurrences',
    tone: 'ochre',
    topicIds: ['combinatorics-counting']
  },
  {
    id: 'algebra',
    title: 'Group theory & algebra',
    description: 'Groups, rings, ideals, polynomials, finite fields, and symmetries.',
    keywords:
      'abstract algebra group theory modular arithmetic finite fields rings ideals polynomials galois',
    tone: 'violet',
    topicIds: ['abstract-algebra', 'rings-and-field-extensions', 'pauli-group', 'clifford-operations']
  },
  {
    id: 'linear-algebra',
    title: 'Linear algebra & numerics',
    description: 'Gaussian elimination, determinants, spectral decomposition, SVD, and numerical methods.',
    keywords:
      'linear algebra numerical analysis computational mathematics gaussian elimination determinant spectral svd tensor product',
    tone: 'blue',
    topicIds: [
      'linear-algebra',
      'real-complex-linear-algebra',
      'lanczos-algorithm',
      'computational-mathematics'
    ]
  },
  {
    id: 'calculus',
    title: 'Calculus & analysis',
    description: 'Completeness of R, limits, derivatives, integrals, Taylor series, Jacobians, and ODEs.',
    keywords:
      'calculus real analysis sequences limits continuity derivatives integrals taylor multivariable gradients jacobians gaussian differential equations',
    tone: 'sage',
    topicIds: ['single-variable-calculus', 'multivariable-calculus-odes']
  },
  {
    id: 'complex-analysis',
    title: 'Complex & Fourier analysis',
    description: 'Euler’s formula, roots of unity, FTA, metric/Hilbert completeness, and Fourier transforms.',
    keywords:
      'complex analysis euler roots of unity fundamental theorem algebra metric banach hilbert completeness fourier series parseval transform',
    tone: 'blue',
    topicIds: ['complex-analysis-fourier']
  },
  {
    id: 'geometry',
    title: 'Geometry',
    description: 'Symplectic forms and structure-preserving maps.',
    keywords: 'symplectic geometry bilinear forms transvections',
    tone: 'rose',
    topicIds: ['symplectic-geometry']
  },
  {
    id: 'probability',
    title: 'Probability & statistics',
    description: 'Kolmogorov probability, distributions, limit theorems, entropy, inference, and estimation.',
    keywords:
      'probability statistics inference random sampling distributions entropy mutual information kl divergence',
    tone: 'ochre',
    topicIds: ['probability-and-information', 'probability-estimation', 'aquire-measurement']
  },
  {
    id: 'graphs',
    title: 'Graph theory',
    description: 'Trees, DAGs, coloring, matchings, spectral Laplacians, and graph algorithms.',
    keywords:
      'graph theory discrete mathematics trees dags topological sort coloring hall matching laplacian partition refinement',
    tone: 'sage',
    topicIds: ['graph-theory-foundations', 'graph-algorithms']
  },
  {
    id: 'complexity',
    title: 'Complexity theory',
    description: 'Classical and quantum limits of computation.',
    keywords: 'complexity theory computer science computational complexity',
    tone: 'violet',
    topicIds: ['classical-complexity', 'quantum-complexity']
  },
  {
    id: 'quantum-mechanics',
    title: 'Quantum mechanics',
    description: 'States, Hamiltonians, dynamics, and open systems.',
    keywords: 'quantum physics quantum mechanics hamiltonian dynamics',
    tone: 'blue',
    topicIds: [
      'quantum-essentials',
      'hamiltonians-symmetries',
      'open-quantum-systems',
      'quantum-dynamics-spectra'
    ]
  },
  {
    id: 'quantum-computing',
    title: 'Quantum computing',
    description: 'Algorithms, stabilizers, and error correction.',
    keywords: 'quantum computing quantum computation',
    tone: 'sage',
    topicIds: ['stabilizer-formalism', 'quantum-error-correction', 'quantum-algorithms']
  },
  {
    id: 'simulation',
    title: 'Quantum simulation',
    description: 'Simulator design, tensor networks, and acceleration.',
    keywords: 'quantum simulation simulators computational physics',
    tone: 'ochre',
    topicIds: ['simulation-architecture', 'tensor-network-simulation', 'advanced-topics']
  },
  {
    id: 'hardware',
    title: 'Quantum hardware & noise',
    description: 'Qubit devices, control, readout, and noise.',
    keywords: 'quantum hardware experimental physics qubit devices',
    tone: 'rose',
    topicIds: ['superconducting-qubit-physics', 'quantum-noise-characterization']
  }
] as const;

export type Subfield = (typeof SUBFIELDS)[number];
export type SubfieldId = Subfield['id'];

const subfieldByTopic = new Map<string, Subfield>(
  SUBFIELDS.flatMap((field) => field.topicIds.map((id) => [id, field] as const))
);

export function getTopicSubfield(topicId: string): Subfield {
  const field = subfieldByTopic.get(topicId);
  if (!field) throw new Error(`Missing subfield for topic: ${topicId}`);
  return field;
}

function normalizeSearch(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

export function matchesStudyQuery(query: string, ...values: string[]): boolean {
  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return !query.trim();
  const text = normalizeSearch(values.join(' '));
  return terms.every((term) => text.includes(term));
}

const TOPIC_KEYWORDS: Record<string, string> = {
  'logic-and-axioms':
    'propositional logic truth tables modus ponens contrapositive de morgan ordered field axioms triangle inequality polynomials trigonometry logarithms equivalence classes partial order poset hasse',
  'elementary-number-theory':
    'divisibility bezout primes euclid fundamental theorem arithmetic congruences chinese remainder crt euler totient fermat little order primitive roots continued fractions pell diophantine',
  'combinatorics-counting':
    'counting bijections pigeonhole permutations combinations stars and bars binomial multinomial pascal vandermonde inclusion exclusion derangements generating functions catalan fibonacci recurrences master theorem',
  'rings-and-field-extensions':
    'commutative rings ideals quotients homomorphism integral domains polynomials gcd euclidean irreducible finite fields gf p n galois symmetric group cycle permutation parity burnside',
  'real-complex-linear-algebra':
    'gaussian elimination row reduction rref rank nullity determinant multilinear alternating leibniz cofactor cramer spectral theorem hermitian unitary diagonalization rayleigh svd polar decomposition tensor product kronecker',
  'single-variable-calculus':
    'sequences limits supremum completeness archimedean bolzano weierstrass cauchy monotone continuity ivt intermediate value evt uniform continuity derivative chain rule rolle mean value theorem mvt riemann integral ftc fundamental theorem calculus',
  'multivariable-calculus-odes':
    'infinite series ratio test weierstrass m test power series radius convergence taylor remainder multivariable differential gradient jacobian chain rule fubini change of variables gaussian integral ode picard gronwall matrix exponential',
  'complex-analysis-fourier':
    'complex numbers conjugate modulus euler formula de moivre roots of unity fundamental theorem of algebra schur metric space banach hilbert contraction mapping bessel parallelogram fourier series parseval convolution uncertainty',
  'probability-and-information':
    'kolmogorov probability spaces random variables expectation variance covariance binomial poisson exponential normal gaussian mgf characteristic function markov chebyshev chernoff hoeffding wlln clt central limit theorem shannon entropy kl divergence mutual information data processing fano kraft pinsker',
  'graph-theory-foundations':
    'graphs handshaking trees leaves bipartite odd cycle planar euler digraphs dags topological sort kahn strong components coloring clique mantel turan hall marriage konig adjacency matrix graph laplacian fiedler algebraic connectivity',
  'math-foundations': 'sets maps functions bijections inverse proofs',
  'abstract-algebra':
    'groups modular arithmetic finite fields gf2 gfp homomorphism monomorphism epimorphism isomorphism endomorphism automorphism kernel normal subgroup quotient cayley',
  'linear-algebra':
    'vector spaces linear maps eigenvalues eigenvectors hilbert inner product linear isomorphism similarity frobenius',
  'symplectic-geometry': 'symplectic bilinear forms sp2n transvections',
  'graph-algorithms': 'graph isomorphism partition refinement backtracking canonical labeling',
  'quantum-essentials': 'qubits unitary gates entanglement density matrix mixed states universal gate set',
  'pauli-group':
    'pauli group matrices binary symplectic commutation hostens phases hamiltonian decomposition',
  'clifford-operations':
    'clifford group normalizer conjugation symplectic isomorphism transvections uniform sampling',
  'stabilizer-formalism':
    'stabilizer states tableaux aaronson gottesman measurement gottesman knill magic states',
  'simulation-architecture':
    'program ir routes pauli frame batched sampling peephole rewrites ket networks path sums',
  'hamiltonians-symmetries':
    'many body hamiltonians commutation colored interaction graphs term fixers block diagonalization',
  'lanczos-algorithm':
    'krylov subspaces power iteration lanczos tridiagonal matrix free convergence orthogonality',
  'aquire-measurement':
    'acquire aquire observable estimation shot budget commutation graphs clique covers rotated cliques bayesian adaptive allocation mcmc covariance hardware noise readout',
  'advanced-topics':
    'majorana fermions jordan wigner bravyi kitaev gaussian matchgates error correcting automorphisms cuda gpu lanczos qudits heisenberg weyl',
  'open-quantum-systems':
    'quantum channels kraus cptp noise models lindblad master equation quantum trajectories',
  'tensor-network-simulation':
    'schmidt decomposition entanglement entropy mps matrix product states tebd dmrg',
  'mathematical-proofs':
    'quantifiers counterexamples contrapositive contradiction structural induction loop invariants',
  'superconducting-qubit-physics':
    'lc resonator rabi oscillations transmon anharmonicity leakage dispersive readout',
  'quantum-error-correction':
    'qec quantum error correction repetition code knill laflamme css steane surface code syndrome',
  'quantum-noise-characterization':
    'relaxation t1 t2 ramsey echo randomized benchmarking unitarity coherent stochastic filter functions noise spectroscopy',
  'computational-mathematics':
    'floating point cancellation conditioning linear solves qr svd least squares dft fft',
  'probability-estimation':
    'conditional probability bayes monte carlo variance concentration inequalities markov chains mcmc mixing',
  'quantum-dynamics-spectra':
    'hamiltonian time evolution spin measurement rotations gibbs thermal states adiabatic evolution gaps',
  'classical-complexity':
    'cost models asymptotics np completeness reductions bpp randomized amplification space reachability',
  'quantum-algorithms':
    'quantum queries phase kickback grover search quantum phase estimation shor order finding',
  'quantum-complexity': 'bqp pp qma local hamiltonian strong weak simulation hamiltonian simulation cost'
};

export function topicSearchTerms(topic: Topic): string[] {
  const field = getTopicSubfield(topic.id);
  const directKeywords = TOPIC_KEYWORDS[topic.id] ?? '';
  return [topic.title, topic.subtitle, topic.description, directKeywords, field.title, field.keywords];
}

const TOPIC_PRIMARY_ALIASES: Partial<Record<string, string>> = {
  'quantum-error-correction': 'qec quantum error correction',
  'aquire-measurement': 'acquire aquire observable estimation',
  'quantum-complexity': 'qma bqp local hamiltonian'
};

function topicMatchScore(topic: Topic, query: string): number {
  const field = getTopicSubfield(topic.id);
  const directKeywords = TOPIC_KEYWORDS[topic.id] ?? '';
  const primaryAlias = TOPIC_PRIMARY_ALIASES[topic.id] ?? '';
  if (primaryAlias && matchesStudyQuery(query, primaryAlias)) return 4;
  if (matchesStudyQuery(query, topic.title, topic.subtitle, directKeywords)) return 3;
  if (
    matchesStudyQuery(query, topic.title, topic.subtitle, topic.description, directKeywords) ||
    topic.lectureIds.some((id) => {
      const lecture = LECTURE_MAP.get(id);
      return (
        lecture &&
        matchesStudyQuery(
          query,
          topic.title,
          directKeywords,
          lecture.title,
          lecture.question,
          lecture.subtitle
        )
      );
    })
  ) {
    return 2;
  }
  const fullContext = [
    topic.title,
    topic.subtitle,
    topic.description,
    directKeywords,
    field.title,
    field.keywords
  ];
  if (
    matchesStudyQuery(query, ...fullContext) ||
    topic.lectureIds.some((id) => {
      const lecture = LECTURE_MAP.get(id);
      return (
        lecture && matchesStudyQuery(query, ...fullContext, lecture.title, lecture.question, lecture.subtitle)
      );
    })
  ) {
    return 1;
  }
  return 0;
}

export function matchesTopicQuery(topic: Topic, query: string): boolean {
  return !query.trim() ? true : topicMatchScore(topic, query) > 0;
}

export function discoverTopics(query: string, subfieldId: SubfieldId | 'all' = 'all'): Topic[] {
  const inSubfield = TOPICS.filter(
    (topic) => subfieldId === 'all' || getTopicSubfield(topic.id).id === subfieldId
  );
  if (!query.trim()) return inSubfield;
  return inSubfield
    .map((topic) => ({ topic, score: topicMatchScore(topic, query) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.topic);
}
