import { useState } from 'react';
import { CURRENT_LECTURE_EDITION } from '../../../shared/ink';
import type { LectureVisualKind } from '../../lib/lectureVisualPlacements';
import { ADVANCED_SYSTEMS_WIDGETS } from './AdvancedSystemsWidgets';
import { COMPUTING_PRACTICE_WIDGETS } from './ComputingPracticeWidgets';
import { CURRICULUM_WIDGETS } from './CurriculumWidgets';
import { FOUNDATION_WIDGETS } from './FoundationWidgets';
import { HAMILTONIAN_KRYLOV_WIDGETS } from './HamiltonianKrylovWidgets';
import { MATH_PROB_DYNAMICS_COMPLEXITY_WIDGETS } from './MathProbDynamicsComplexityWidgets';
import { MORPHISM_WIDGETS } from './MorphismWidgets';
import { MATH_FOUNDATIONS_WIDGETS } from './MathFoundationsWidgets';
import { CALCULUS_LINEAR_WIDGETS } from './CalculusLinearWidgets';
import { ANALYSIS_PROB_GRAPH_WIDGETS } from './AnalysisProbGraphWidgets';
import { PAULI_CLIFFORD_WIDGETS } from './PauliCliffordWidgets';
import { PROOFS_PHYSICS_QEC_NOISE_WIDGETS } from './ProofsPhysicsQecNoiseWidgets';
import { QUANTUM_PRACTICE_WIDGETS } from './QuantumPracticeWidgets';
import { QUANTUM_WIDGETS } from './QuantumVisual';
import { MATH_PRACTICE_WIDGETS } from './MathPracticeWidgets';
import { SIMULATION_PRACTICE_WIDGETS } from './SimulationPracticeWidgets';
import { STABILIZER_ARCH_WIDGETS } from './StabilizerArchWidgets';
import { SYMPLECTIC_ALGEBRA_WIDGETS } from './SymplecticAndAlgebraWidgets';
import { DiagramWidget } from './DiagramWidget';
import { LECTURE_DIAGRAMS } from './lectureDiagrams';
import { REVISED_LECTURE_DIAGRAMS } from './lectureDiagramsRevised';
import { QuickCheck, type WidgetSpec } from './WidgetParts';
import './lectureWidget.css';

const widgets = {
  ...FOUNDATION_WIDGETS,
  ...SYMPLECTIC_ALGEBRA_WIDGETS,
  ...QUANTUM_PRACTICE_WIDGETS,
  ...PAULI_CLIFFORD_WIDGETS,
  ...STABILIZER_ARCH_WIDGETS,
  ...HAMILTONIAN_KRYLOV_WIDGETS,
  ...ADVANCED_SYSTEMS_WIDGETS,
  ...QUANTUM_WIDGETS,
  ...MATH_PRACTICE_WIDGETS,
  ...SIMULATION_PRACTICE_WIDGETS,
  ...PROOFS_PHYSICS_QEC_NOISE_WIDGETS,
  ...CURRICULUM_WIDGETS,
  ...COMPUTING_PRACTICE_WIDGETS,
  ...MATH_PROB_DYNAMICS_COMPLEXITY_WIDGETS,
  ...MORPHISM_WIDGETS,
  ...MATH_FOUNDATIONS_WIDGETS,
  ...CALCULUS_LINEAR_WIDGETS,
  ...ANALYSIS_PROB_GRAPH_WIDGETS
};
export const LECTURE_WIDGETS: Record<string, keyof typeof widgets> = {
  'L01-sets-maps-proofs': 'maps',
  'L02-groups-modular-arithmetic': 'clock',
  'L03-finite-fields-gf2-gfp': 'inverse',
  'L04-vector-spaces-finite-fields': 'vectors',
  'L05-linear-maps-matrices': 'matrix',
  'L06-bilinear-symplectic-forms': 'bilinearForm',
  'L07-symplectic-group-sp2n': 'symplecticGroup',
  'L08-eigenvalues-without-diagonalization': 'eigenvaluesNoDiag',
  'L09-complex-inner-products-hilbert': 'projection',
  'L10-one-qubit-states-measurement': 'gates',
  'L11-unitary-operators-quantum-gates': 'gates',
  'L12-multi-qubit-systems-entanglement': 'entanglement',
  'L13-density-matrices-mixed-states': 'purity',
  'L14-circuit-model-universal-sets': 'universalPhase',
  'L15-pauli-matrices-algebra': 'pauliAlgebra',
  'L16-n-qubit-pauli-strings': 'pauliQuotient',
  'L17-binary-symplectic-encoding': 'symplecticEncoding',
  'L18-symplectic-product-commutation': 'commutation',
  'L19-acquired-phases-hostens-moduli': 'phaseMod4',
  'L20-pauli-sums-observables-hamiltonians': 'pauliHamiltonian',
  'L21-clifford-group-definition': 'cliffordNormalizer',
  'L22-standard-generators-conjugation': 'cliffordGenerators',
  'L23-symplectic-clifford-isomorphism': 'symplecticIsomorphism',
  'L24-symplectic-transvections': 'transvections',
  'L25-clifford-circuit-synthesis': 'cnotSwapSynthesis',
  'L26-clifford-uniform-sampling': 'cliffordSampling',
  'L27-stabilizer-states-generators': 'stabilizerFilter',
  'L28-aaronson-gottesman-tableaux': 'agTableau',
  'L29-tableau-gate-updates': 'tableauRowUpdate',
  'L30-stabilizer-measurement-algorithm': 'stabilizerMeas',
  'L31-gottesman-knill-theorem': 'gottesmanKnill',
  'L32-magic-states-pauli-based-computation': 'magicInjection',
  'L33-program-ir-routes': 'compilerRoutes',
  'L34-pauli-frame-batched-sampling': 'pauliFrameBatch',
  'L35-circuit-peephole-rewrites': 'rewrite',
  'L36-ket-networks-path-sums': 'stateSlicing',
  'L37-many-body-hamiltonians-models': 'manyBodyModel',
  'L38-symmetry-as-operator-commutation': 'symmetryBlock',
  'L39-clifford-symmetries-paper-tour': 'cliffordSymmetry',
  'L40-colored-graphs-interaction-graphs': 'coloredGraph',
  'L41-partition-refinement-backtracking': 'refinement',
  'L42-term-fixers-exact-kernel': 'termFixerKernel',
  'L43-commuting-paulis-sector-resolution': 'sectorResolution',
  'L44-block-diagonalization-pipeline': 'blockPipeline',
  'L45-krylov-subspaces-power-iteration': 'power',
  'L46-lanczos-three-term-recurrence': 'lanczosRecurrence',
  'L47-matrix-free-hamiltonian-products': 'matrixFreeXor',
  'L48-convergence-precision-architecture': 'orthoDrift',
  'L49-quantum-observable-estimation-budget': 'budget',
  'L50-commutation-graphs-clique-covers': 'cliqueCover',
  'L51-rotated-cliques-diagonalization-circuits': 'rotatedClique',
  'L52-bayesian-adaptive-allocation': 'bayesianAllocation',
  'L53-mcmc-covariance-integration': 'mcmcCovariance',
  'L54-hardware-noise-systematic-shifts': 'readoutCalibration',
  'L55-majorana-fermions-encodings': 'majoranaEncodings',
  'L56-gaussian-states-matchgate-simulation': 'gaussianMatchgates',
  'L57-qec-stabilizer-codes-automorphisms': 'qecAutomorphisms',
  'L58-cuda-lanczos-gpu-kernels': 'cudaRoofline',
  'L59-batched-cuda-covariance-offload': 'gpuCovariance',
  'L60-qudit-algebra-mixed-dimension-registers': 'quditWeyl',
  'L61-quantum-channels-kraus': 'krausChannel',
  'L62-quantum-noise-channels': 'damping',
  'L63-lindblad-quantum-dynamics': 'lindblad',
  'L64-quantum-trajectories': 'sampling',
  'L65-schmidt-quantum-entanglement': 'entanglement',
  'L66-matrix-product-quantum-states': 'bond',
  'L67-tebd-quantum-time-evolution': 'truncation',
  'L68-dmrg-quantum-ground-states': 'variational',
  'L69-quantifiers-counterexamples': 'quantifierGrid',
  'L70-direct-contrapositive-contradiction': 'proofStrategies',
  'L71-induction-recursive-arguments': 'inductionModes',
  'L72-invariants-termination': 'euclid',
  'L73-quantum-lc-resonator': 'lcResonator',
  'L74-coherent-drives-rabi-oscillations': 'rabi',
  'L75-transmon-anharmonicity-leakage': 'transmonLeakage',
  'L76-dispersive-readout': 'dispersiveReadout',
  'L77-three-qubit-repetition-code': 'syndrome',
  'L78-knill-laflamme-conditions': 'knillLaflamme',
  'L79-css-steane-code': 'steaneCode',
  'L80-surface-code-repeated-syndromes': 'surfaceSyndromes',
  'L81-relaxation-ramsey-echo': 'relaxationRamsey',
  'L82-randomized-benchmarking': 'randomizedBench',
  'L83-coherent-stochastic-errors': 'accumulation',
  'L84-noise-spectroscopy-filter-functions': 'echo',
  'L85-floating-point-cancellation': 'cancellation',
  'L86-conditioning-linear-solves': 'conditioningSolve',
  'L87-least-squares-qr-svd': 'leastSquaresQr',
  'L88-dft-fast-fourier-transform': 'dftFft',
  'L89-conditional-probability-bayes': 'bayesUrn',
  'L90-monte-carlo-variance': 'mcCovariance',
  'L91-concentration-sample-complexity': 'concentration',
  'L92-markov-chains-mixing-mcmc': 'markovMixing',
  'L93-hamiltonian-time-evolution': 'hamiltonianPhase',
  'L94-spin-measurement-rotations': 'spinRotation',
  'L95-quantum-thermal-states': 'thermalStates',
  'L96-adiabatic-evolution-gaps': 'adiabaticGap',
  'L97-cost-models-asymptotics': 'inputSizeTrap',
  'L98-np-completeness-reductions': 'npReduction3Sat',
  'L99-randomized-complexity-amplification': 'amplification',
  'L100-space-complexity-reachability': 'savitchReachability',
  'L101-quantum-queries-phase-kickback': 'phaseKickback',
  'L102-grover-search-query-bounds': 'grover',
  'L103-quantum-phase-estimation': 'qpeResolution',
  'L104-quantum-order-finding': 'shorOrder',
  'L105-bqp-circuit-complexity': 'bqpCircuit',
  'L106-qma-local-hamiltonian': 'qmaWitness',
  'L107-strong-weak-simulation': 'strongWeakSim',
  'L108-hamiltonian-simulation-cost': 'trotterBudget',
  'L109-group-homomorphisms-kernels': 'homomorphismKernel',
  'L110-isomorphisms-quotient-groups': 'quotientIso',
  'L111-endomorphisms-automorphisms-actions': 'endoAuto',
  'L112-linear-isomorphisms-similarity': 'ringLinearMorphism',
  'L113-propositional-logic-inference': 'propositionalTruth',
  'L114-number-systems-arithmetic-axioms': 'orderedFieldTriangle',
  'L115-elementary-functions-algebra': 'elementaryLogExp',
  'L116-relations-equivalence-orders': 'relationsEquivalence',
  'L117-divisibility-primes-euclidean': 'euclideanBezout',
  'L118-congruences-crt-totient': 'chineseRemainder',
  'L119-multiplicative-order-primitive-roots': 'multiplicativeOrder',
  'L120-continued-fractions-diophantine': 'continuedFraction',
  'L121-counting-bijections-pigeonhole': 'pigeonhole',
  'L122-binomial-theorem-multinomial': 'binomialPascal',
  'L123-inclusion-exclusion-generating-functions': 'inclusionExclusion',
  'L124-recurrences-asymptotic-bounds': 'recurrenceGrowth',
  'L125-rings-ideals-quotients': 'quotientRing',
  'L126-polynomial-rings-euclidean-division': 'polynomialDivision',
  'L127-irreducible-polynomials-galois-fields': 'galoisExtension',
  'L128-symmetric-groups-actions': 'symmetricGroupParity',
  'L129-gaussian-elimination-rref': 'gaussianRref',
  'L130-determinants-multilinear-forms': 'determinantArea',
  'L131-spectral-theorem-hermitian': 'spectralRayleigh',
  'L132-svd-polar-tensor-products': 'svdStretch',
  'L133-sequences-completeness-limits': 'sequenceEpsilon',
  'L134-continuity-ivt-uniform': 'bisectionIvt',
  'L135-derivatives-mean-value-theorem': 'mvtSlope',
  'L136-riemann-integration-ftc': 'riemannDarboux',
  'L137-infinite-series-taylor-theorem': 'taylorRemainder',
  'L138-multivariable-gradients-jacobians': 'gradientSteepest',
  'L139-multiple-gaussian-integrals': 'gaussianPolar',
  'L140-odes-matrix-exponentials': 'matrixExponentialFlow',
  'L141-complex-numbers-euler-roots': 'rootsOfUnity',
  'L142-complex-polynomials-fta': 'ftaMinModulus',
  'L143-metric-spaces-hilbert-completeness': 'banachContraction',
  'L144-fourier-series-transforms': 'fourierHarmonics',
  'L145-probability-spaces-random-variables': 'expectationCovariance',
  'L146-classical-distributions': 'poissonBinomialLimit',
  'L147-inequalities-lln-clt': 'tailHierarchy',
  'L148-entropy-mutual-information': 'entropyKl',
  'L149-graphs-trees-connectivity': 'treesHandshaking',
  'L150-digraphs-dags-topological-sort': 'dagTopological',
  'L151-graph-coloring-cliques': 'hallColoring',
  'L152-algebraic-graph-theory-laplacians': 'graphLaplacianFiedler'
};

function WidgetSession({ spec: { title, Component, check } }: { spec: WidgetSpec }) {
  const [revision, setRevision] = useState(0);
  return (
    <details className="lesson-widget" data-reading-only>
      <summary>Explore: {title}</summary>
      <div className="lesson-widget-body">
        <div key={revision}>
          <Component />
          <QuickCheck {...check} />
        </div>
        <button
          type="button"
          className="button secondary widget-reset"
          onClick={() => setRevision(revision + 1)}
        >
          Reset exploration
        </button>
      </div>
    </details>
  );
}

export function LectureWidget({
  lectureId,
  kind,
  edition = CURRENT_LECTURE_EDITION
}: {
  lectureId: string;
  kind?: LectureVisualKind;
  edition?: number;
}) {
  const spec = kind !== 'diagram' ? widgets[LECTURE_WIDGETS[lectureId]] : undefined;
  const revised = edition >= CURRENT_LECTURE_EDITION ? REVISED_LECTURE_DIAGRAMS[lectureId] : undefined;
  const diagram = kind !== 'practice' ? (revised ?? LECTURE_DIAGRAMS[lectureId]) : undefined;
  return (
    <>
      {diagram && <DiagramWidget key={`diagram-${lectureId}`} spec={diagram} />}
      {spec && <WidgetSession key={`widget-${lectureId}`} spec={spec} />}
    </>
  );
}
