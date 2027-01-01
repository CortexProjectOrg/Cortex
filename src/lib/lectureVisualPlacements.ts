import { CURRENT_LECTURE_EDITION } from '../../shared/ink';

export type LectureVisualKind = 'diagram' | 'practice';
export type LectureVisualSection = 'theory' | 'workedExample';
type Location = {
  section: LectureVisualSection;
  afterHeading?: string;
  legacyHeading?: string;
};

const theory = (afterHeading: string, legacyHeading?: string): Location => ({
  section: 'theory',
  afterHeading,
  legacyHeading
});
const example: Location = { section: 'workedExample' };

// Use the rendered heading IDs so a visual follows the whole explanation, including its equations.
const locations: Partial<Record<string, Partial<Record<LectureVisualKind, Location>>>> = {
  'L01-sets-maps-proofs': {
    practice: theory('inverses-and-composition', '2-properties-of-maps-injective-surjective-bijective')
  },
  'L02-groups-modular-arithmetic': {
    practice: theory('residue-classes', '2-residue-classes-and-modular-arithmetic')
  },
  'L03-finite-fields-gf2-gfp': {
    practice: theory('prime-fields', '3-prime-fields-mathbbf_p-for-qudit-systems')
  },
  'L04-vector-spaces-finite-fields': {
    practice: theory('linear-combinations-and-subspaces', '1-vector-spaces-over-finite-fields'),
    diagram: theory('independence-and-bases', '2-linear-independence-and-bases')
  },
  'L05-linear-maps-matrices': {
    practice: theory('rank-and-nullity', '2-kernel-image-and-the-rank-nullity-theorem')
  },
  'L06-bilinear-symplectic-forms': {
    practice: example,
    diagram: theory('alternating-forms', '2-the-standard-symplectic-form')
  },
  'L07-symplectic-group-sp2n': {
    practice: example,
    diagram: theory('symplectic-planes', '1-definition-of-the-symplectic-group')
  },
  'L08-eigenvalues-without-diagonalization': { practice: example, diagram: example },
  'L09-complex-inner-products-hilbert': {
    practice: theory('orthogonality-and-projections', '3-orthonormal-bases-and-completeness')
  },
  'L10-one-qubit-states-measurement': { practice: example },
  'L11-unitary-operators-quantum-gates': { practice: theory('2-the-single-qubit-gate-alphabet') },
  'L12-multi-qubit-systems-entanglement': { practice: theory('2-separable-states-vs-entangled-states') },
  'L13-density-matrices-mixed-states': { practice: theory('2-pure-states-vs-mixed-states') },
  'L14-circuit-model-universal-sets': { practice: example, diagram: theory('2-universal-quantum-gate-sets') },
  'L15-pauli-matrices-algebra': { practice: example, diagram: theory('2-the-pauli-multiplication-rule') },
  'L16-n-qubit-pauli-strings': { practice: example, diagram: theory('1-the-n-qubit-pauli-group-mathcalp_n') },
  'L17-binary-symplectic-encoding': { practice: example, diagram: theory('1-the-binary-encoding-x-mid-z') },
  'L18-symplectic-product-commutation': { practice: theory('2-the-fundamental-commutation-identity') },
  'L19-acquired-phases-hostens-moduli': {
    practice: example,
    diagram: theory('1-the-pauli-multiplication-phase-factor')
  },
  'L20-pauli-sums-observables-hamiltonians': {
    practice: example,
    diagram: theory('3-energy-evaluation-via-linearity')
  },
  'L21-clifford-group-definition': { practice: example, diagram: theory('1-the-normalizer-definition') },
  'L22-standard-generators-conjugation': {
    practice: example,
    diagram: theory('3-two-qubit-cnot-conjugation-rules')
  },
  'L23-symplectic-clifford-isomorphism': {
    practice: example,
    diagram: theory('2-standard-matrices-for-single-qubit-gates-n--1')
  },
  'L24-symplectic-transvections': { practice: example, diagram: example },
  'L25-clifford-circuit-synthesis': { practice: example, diagram: example },
  'L26-clifford-uniform-sampling': { practice: example, diagram: example },
  'L27-stabilizer-states-generators': { practice: example, diagram: example },
  'L28-aaronson-gottesman-tableaux': {
    practice: example,
    diagram: theory('3-canonical-initial-state-0rangleotimes-n')
  },
  'L29-tableau-gate-updates': { practice: example, diagram: theory('1-hadamard-update-rule-on-qubit-a') },
  'L30-stabilizer-measurement-algorithm': {
    practice: example,
    diagram: theory('3-state-collapse-in-the-deterministic-case-case-2')
  },
  'L31-gottesman-knill-theorem': {
    practice: example,
    diagram: theory('2-physical-and-computational-implications')
  },
  'L32-magic-states-pauli-based-computation': {
    practice: example,
    diagram: theory('2-magic-states-and-the-t-gate-teleportation-gadget')
  },
  'L33-program-ir-routes': { practice: example, diagram: theory('2-multi-engine-simulation-routing') },
  'L34-pauli-frame-batched-sampling': {
    practice: example,
    diagram: theory('3-batched-multi-shot-simd-parallelism')
  },
  'L35-circuit-peephole-rewrites': { practice: theory('2-common-peephole-rewrite-rules') },
  'L36-ket-networks-path-sums': {
    practice: example,
    diagram: theory('3-feynman-path-sums-for-single-amplitudes')
  },
  'L37-many-body-hamiltonians-models': {
    practice: example,
    diagram: theory('1-canonical-quantum-spin-models')
  },
  'L38-symmetry-as-operator-commutation': {
    practice: example,
    diagram: theory('2-simultaneous-eigenspaces-and-block-diagonalization')
  },
  'L39-clifford-symmetries-paper-tour': {
    practice: example,
    diagram: theory('1-clifford-symmetries-of-quantum-hamiltonians')
  },
  'L40-colored-graphs-interaction-graphs': {
    practice: example,
    diagram: theory('1-construction-of-the-colored-interaction-graph')
  },
  'L41-partition-refinement-backtracking': { practice: example },
  'L42-term-fixers-exact-kernel': {
    practice: example,
    diagram: theory('1-definition-of-the-term-fixer-kernel')
  },
  'L43-commuting-paulis-sector-resolution': { practice: example, diagram: theory('2-algorithmic-procedure') },
  'L44-block-diagonalization-pipeline': {
    practice: example,
    diagram: theory('1-the-5-stage-block-diagonalization-architecture')
  },
  'L45-krylov-subspaces-power-iteration': { practice: example },
  'L46-lanczos-three-term-recurrence': { practice: example, diagram: example },
  'L47-matrix-free-hamiltonian-products': { practice: example, diagram: theory('1-the-pauli-basis-action') },
  'L48-convergence-precision-architecture': { practice: example, diagram: example },
  'L49-quantum-observable-estimation-budget': { practice: example },
  'L50-commutation-graphs-clique-covers': {
    practice: example,
    diagram: theory('2-the-minimum-clique-cover-problem')
  },
  'L51-rotated-cliques-diagonalization-circuits': { practice: example, diagram: example },
  'L52-bayesian-adaptive-allocation': { practice: theory('1-the-neyman-optimal-allocation') },
  'L53-mcmc-covariance-integration': {
    practice: example,
    diagram: theory('2-bayesian-posterior-integration-equation-7')
  },
  'L54-hardware-noise-systematic-shifts': {
    practice: example,
    diagram: theory('1-readout-error-mitigation-matrix-inversion')
  },
  'L55-majorana-fermions-encodings': {
    practice: example,
    diagram: theory('2-jordan-wigner-vs-bravyi-kitaev')
  },
  'L56-gaussian-states-matchgate-simulation': {
    practice: example,
    diagram: theory('2-the-fermionic-covariance-matrix')
  },
  'L57-qec-stabilizer-codes-automorphisms': {
    practice: example,
    diagram: theory('3-transversal-automorphisms-and-fault-tolerant-gates')
  },
  'L58-cuda-lanczos-gpu-kernels': {
    practice: example,
    diagram: theory('3-coalesced-memory-access-and-shared-memory-tiling')
  },
  'L59-batched-cuda-covariance-offload': {
    practice: example,
    diagram: theory('2-batched-cuda-architecture')
  },
  'L60-qudit-algebra-mixed-dimension-registers': {
    practice: example,
    diagram: theory('1-the-qudit-hilbert-space-and-heisenberg-weyl-operators')
  },
  'L61-quantum-channels-kraus': {
    practice: example,
    diagram: theory('measurement-versus-forgetting-an-outcome')
  },
  'L62-quantum-noise-channels': { practice: theory('what-purity-does-and-does-not-tell-you') },
  'L63-lindblad-quantum-dynamics': { practice: example },
  'L64-quantum-trajectories': {
    practice: theory('recovering-the-master-equation'),
    diagram: theory('exact-waiting-times-in-a-simple-model')
  },
  'L65-schmidt-quantum-entanglement': { practice: theory('reduced-states-and-entropy') },
  'L66-matrix-product-quantum-states': { practice: theory('why-a-bond-limits-entanglement') },
  'L67-tebd-quantum-time-evolution': { practice: theory('compress-with-a-measured-loss') },
  'L68-dmrg-quantum-ground-states': { practice: example },
  'L69-quantifiers-counterexamples': {
    practice: example,
    diagram: theory('quantifier-order-is-a-dependency')
  },
  'L70-direct-contrapositive-contradiction': { practice: example, diagram: example },
  'L71-induction-recursive-arguments': { practice: example, diagram: example },
  'L72-invariants-termination': { practice: example },
  'L73-quantum-lc-resonator': { practice: example, diagram: example },
  'L74-coherent-drives-rabi-oscillations': { practice: example },
  'L75-transmon-anharmonicity-leakage': { practice: example, diagram: example },
  'L76-dispersive-readout': { practice: example, diagram: example },
  'L77-three-qubit-repetition-code': { practice: example },
  'L78-knill-laflamme-conditions': { practice: example, diagram: example },
  'L79-css-steane-code': { practice: example, diagram: example },
  'L80-surface-code-repeated-syndromes': { practice: example, diagram: example },
  'L81-relaxation-ramsey-echo': { practice: example, diagram: example },
  'L82-randomized-benchmarking': { practice: example, diagram: theory('undo-a-random-sequence') },
  'L83-coherent-stochastic-errors': { practice: example },
  'L84-noise-spectroscopy-filter-functions': { practice: example },
  'L85-floating-point-cancellation': { practice: example },
  'L86-conditioning-linear-solves': { practice: example, diagram: example },
  'L87-least-squares-qr-svd': { practice: example, diagram: example },
  'L88-dft-fast-fourier-transform': { practice: example, diagram: example },
  'L89-conditional-probability-bayes': { practice: example, diagram: example },
  'L90-monte-carlo-variance': { practice: example, diagram: example },
  'L91-concentration-sample-complexity': { practice: example },
  'L92-markov-chains-mixing-mcmc': { practice: example, diagram: example },
  'L93-hamiltonian-time-evolution': { practice: example, diagram: example },
  'L94-spin-measurement-rotations': { practice: example, diagram: example },
  'L95-quantum-thermal-states': { practice: example, diagram: example },
  'L96-adiabatic-evolution-gaps': { practice: example },
  'L97-cost-models-asymptotics': { practice: example, diagram: example },
  'L98-np-completeness-reductions': { practice: example, diagram: example },
  'L99-randomized-complexity-amplification': { practice: example },
  'L100-space-complexity-reachability': { practice: example, diagram: example },
  'L101-quantum-queries-phase-kickback': { practice: example, diagram: example },
  'L102-grover-search-query-bounds': { practice: example },
  'L103-quantum-phase-estimation': { practice: example, diagram: example },
  'L104-quantum-order-finding': { practice: example, diagram: example },
  'L105-bqp-circuit-complexity': { practice: example, diagram: example },
  'L106-qma-local-hamiltonian': { practice: example, diagram: example },
  'L107-strong-weak-simulation': { practice: example, diagram: example },
  'L108-hamiltonian-simulation-cost': { practice: example },
  'L109-group-homomorphisms-kernels': { practice: example, diagram: example },
  'L110-isomorphisms-quotient-groups': { practice: example, diagram: example },
  'L111-endomorphisms-automorphisms-actions': { practice: example, diagram: example },
  'L112-linear-isomorphisms-similarity': { practice: example, diagram: example }
};

const revisionFiveLocations: typeof locations = {
  'L11-unitary-operators-quantum-gates': { practice: example },
  'L12-multi-qubit-systems-entanglement': { practice: theory('build-a-bell-state') },
  'L13-density-matrices-mixed-states': { practice: example },
  'L23-symplectic-clifford-isomorphism': { practice: example, diagram: example },
  'L32-magic-states-pauli-based-computation': {
    practice: example,
    diagram: theory('prepare-and-measure-the-ancilla')
  },
  'L53-mcmc-covariance-integration': { practice: example, diagram: example },
  'L54-hardware-noise-systematic-shifts': { practice: example, diagram: example },
  'L57-qec-stabilizer-codes-automorphisms': { practice: example, diagram: example },
  'L60-qudit-algebra-mixed-dimension-registers': { practice: example, diagram: example }
};

export function lectureVisualPlacements(lectureId: string, legacy = false, revision = legacy ? 1 : 5) {
  const lecture =
    (revision >= CURRENT_LECTURE_EDITION ? revisedLocations[lectureId] : undefined) ??
    (revision >= 5 ? revisionFiveLocations[lectureId] : undefined) ??
    locations[lectureId] ??
    (!legacy ? revisedLocations[lectureId] : undefined);
  return (['practice', 'diagram'] as const).flatMap((kind) => {
    const location = lecture?.[kind];
    return location
      ? [
          {
            kind,
            section: location.section,
            afterHeading: (legacy ? location.legacyHeading : undefined) ?? location.afterHeading
          }
        ]
      : [];
  });
}
const revisedLocations: typeof locations = {
  'L13-density-matrices-mixed-states': { practice: example, diagram: example },
  'L40-colored-graphs-interaction-graphs': { practice: example, diagram: example },
  'L43-commuting-paulis-sector-resolution': { practice: example, diagram: example },
  'L44-block-diagonalization-pipeline': { practice: example, diagram: example },
  'L52-bayesian-adaptive-allocation': {
    practice: theory('1-the-neyman-optimal-allocation'),
    diagram: example
  },
  'L59-batched-cuda-covariance-offload': { practice: example, diagram: example },
  'L84-noise-spectroscopy-filter-functions': { diagram: example, practice: example },
  'L113-propositional-logic-inference': { practice: example },
  'L114-number-systems-arithmetic-axioms': { practice: example },
  'L115-elementary-functions-algebra': { practice: example },
  'L116-relations-equivalence-orders': { practice: example },
  'L117-divisibility-primes-euclidean': { practice: example },
  'L118-congruences-crt-totient': { practice: example },
  'L119-multiplicative-order-primitive-roots': { practice: example },
  'L120-continued-fractions-diophantine': { practice: example },
  'L121-counting-bijections-pigeonhole': { practice: example },
  'L122-binomial-theorem-multinomial': { practice: example },
  'L123-inclusion-exclusion-generating-functions': { practice: example },
  'L124-recurrences-asymptotic-bounds': { practice: example },
  'L125-rings-ideals-quotients': { practice: example },
  'L126-polynomial-rings-euclidean-division': { practice: example },
  'L127-irreducible-polynomials-galois-fields': { practice: example },
  'L128-symmetric-groups-actions': { practice: example },
  'L129-gaussian-elimination-rref': { practice: example },
  'L130-determinants-multilinear-forms': { practice: example },
  'L131-spectral-theorem-hermitian': { practice: example },
  'L132-svd-polar-tensor-products': { practice: example },
  'L133-sequences-completeness-limits': { practice: example },
  'L134-continuity-ivt-uniform': { practice: example },
  'L135-derivatives-mean-value-theorem': { practice: example },
  'L136-riemann-integration-ftc': { practice: example },
  'L137-infinite-series-taylor-theorem': { practice: example },
  'L138-multivariable-gradients-jacobians': { practice: example },
  'L139-multiple-gaussian-integrals': { practice: example },
  'L140-odes-matrix-exponentials': { practice: example },
  'L141-complex-numbers-euler-roots': { practice: example },
  'L142-complex-polynomials-fta': { practice: example },
  'L143-metric-spaces-hilbert-completeness': { practice: example },
  'L144-fourier-series-transforms': { practice: example },
  'L145-probability-spaces-random-variables': { practice: example },
  'L146-classical-distributions': { practice: example },
  'L147-inequalities-lln-clt': { practice: example },
  'L148-entropy-mutual-information': { practice: example },
  'L149-graphs-trees-connectivity': { practice: example },
  'L150-digraphs-dags-topological-sort': { practice: example },
  'L151-graph-coloring-cliques': { practice: example },
  'L152-algebraic-graph-theory-laplacians': { practice: example }
};
