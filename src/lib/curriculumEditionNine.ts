import type { Lecture } from './curriculum';
import { EDITION_NINE_BATCH_01 } from './editionNine/batch01';
import { EDITION_NINE_BATCH_02 } from './editionNine/batch02';
import { EDITION_NINE_BATCH_03 } from './editionNine/batch03';
import { EDITION_NINE_BATCH_04 } from './editionNine/batch04';
import { EDITION_NINE_BATCH_05 } from './editionNine/batch05';
import { EDITION_NINE_BATCH_06 } from './editionNine/batch06';
import { EDITION_NINE_BATCH_07 } from './editionNine/batch07';
import { EDITION_NINE_BATCH_08 } from './editionNine/batch08';
import { EDITION_NINE_BATCH_09 } from './editionNine/batch09';
import { EDITION_NINE_BATCH_10 } from './editionNine/batch10';
import type { EditionNineContentUpgrade } from './editionNine/types';

export const EDITION_NINE_PREREQUISITES: Record<string, string[]> = {
  'L01-sets-maps-proofs': ['L113-propositional-logic-inference', 'L114-number-systems-arithmetic-axioms'],
  'L02-groups-modular-arithmetic': [
    'L01-sets-maps-proofs',
    'L116-relations-equivalence-orders',
    'L117-divisibility-primes-euclidean'
  ],
  'L03-finite-fields-gf2-gfp': [
    'L01-sets-maps-proofs',
    'L02-groups-modular-arithmetic',
    'L118-congruences-crt-totient'
  ],
  'L06-bilinear-symplectic-forms': [
    'L04-vector-spaces-finite-fields',
    'L05-linear-maps-matrices',
    'L129-gaussian-elimination-rref'
  ],
  'L08-eigenvalues-without-diagonalization': [
    'L05-linear-maps-matrices',
    'L130-determinants-multilinear-forms',
    'L126-polynomial-rings-euclidean-division'
  ],
  'L09-complex-inner-products-hilbert': [
    'L01-sets-maps-proofs',
    'L04-vector-spaces-finite-fields',
    'L05-linear-maps-matrices',
    'L141-complex-numbers-euler-roots'
  ],
  'L11-unitary-operators-quantum-gates': [
    'L09-complex-inner-products-hilbert',
    'L10-one-qubit-states-measurement',
    'L131-spectral-theorem-hermitian'
  ],
  'L12-multi-qubit-systems-entanglement': [
    'L10-one-qubit-states-measurement',
    'L11-unitary-operators-quantum-gates',
    'L132-svd-polar-tensor-products'
  ],
  'L41-partition-refinement-backtracking': [
    'L01-sets-maps-proofs',
    'L02-groups-modular-arithmetic',
    'L149-graphs-trees-connectivity',
    'L128-symmetric-groups-actions'
  ],
  'L63-lindblad-quantum-dynamics': [
    'L61-quantum-channels-kraus',
    'L62-quantum-noise-channels',
    'L140-odes-matrix-exponentials'
  ],
  'L65-schmidt-quantum-entanglement': [
    'L09-complex-inner-products-hilbert',
    'L12-multi-qubit-systems-entanglement',
    'L87-least-squares-qr-svd',
    'L148-entropy-mutual-information'
  ],
  'L69-quantifiers-counterexamples': ['L113-propositional-logic-inference', 'L01-sets-maps-proofs'],
  'L71-induction-recursive-arguments': [
    'L70-direct-contrapositive-contradiction',
    'L114-number-systems-arithmetic-axioms'
  ],
  'L73-quantum-lc-resonator': [
    'L09-complex-inner-products-hilbert',
    'L11-unitary-operators-quantum-gates',
    'L140-odes-matrix-exponentials'
  ],
  'L84-noise-spectroscopy-filter-functions': [
    'L81-relaxation-ramsey-echo',
    'L83-coherent-stochastic-errors',
    'L144-fourier-series-transforms'
  ],
  'L85-floating-point-cancellation': ['L05-linear-maps-matrices', 'L133-sequences-completeness-limits'],
  'L86-conditioning-linear-solves': [
    'L85-floating-point-cancellation',
    'L09-complex-inner-products-hilbert',
    'L129-gaussian-elimination-rref'
  ],
  'L87-least-squares-qr-svd': ['L86-conditioning-linear-solves', 'L132-svd-polar-tensor-products'],
  'L88-dft-fast-fourier-transform': [
    'L09-complex-inner-products-hilbert',
    'L71-induction-recursive-arguments',
    'L141-complex-numbers-euler-roots',
    'L144-fourier-series-transforms'
  ],
  'L89-conditional-probability-bayes': [
    'L69-quantifiers-counterexamples',
    'L145-probability-spaces-random-variables'
  ],
  'L90-monte-carlo-variance': ['L89-conditional-probability-bayes', 'L146-classical-distributions'],
  'L91-concentration-sample-complexity': ['L90-monte-carlo-variance', 'L147-inequalities-lln-clt'],
  'L92-markov-chains-mixing-mcmc': [
    'L90-monte-carlo-variance',
    'L08-eigenvalues-without-diagonalization',
    'L131-spectral-theorem-hermitian'
  ],
  'L93-hamiltonian-time-evolution': [
    'L11-unitary-operators-quantum-gates',
    'L20-pauli-sums-observables-hamiltonians',
    'L140-odes-matrix-exponentials'
  ],
  'L97-cost-models-asymptotics': ['L72-invariants-termination', 'L124-recurrences-asymptotic-bounds'],
  'L98-np-completeness-reductions': [
    'L97-cost-models-asymptotics',
    'L70-direct-contrapositive-contradiction',
    'L113-propositional-logic-inference'
  ],
  'L99-randomized-complexity-amplification': [
    'L97-cost-models-asymptotics',
    'L91-concentration-sample-complexity',
    'L147-inequalities-lln-clt'
  ],
  'L100-space-complexity-reachability': [
    'L97-cost-models-asymptotics',
    'L41-partition-refinement-backtracking',
    'L150-digraphs-dags-topological-sort'
  ],
  'L104-quantum-order-finding': [
    'L103-quantum-phase-estimation',
    'L72-invariants-termination',
    'L119-multiplicative-order-primitive-roots',
    'L120-continued-fractions-diophantine'
  ]
};

export const EDITION_NINE_CONTENT: Record<string, EditionNineContentUpgrade> = {
  ...EDITION_NINE_BATCH_01,
  ...EDITION_NINE_BATCH_02,
  ...EDITION_NINE_BATCH_03,
  ...EDITION_NINE_BATCH_04,
  ...EDITION_NINE_BATCH_05,
  ...EDITION_NINE_BATCH_06,
  ...EDITION_NINE_BATCH_07,
  ...EDITION_NINE_BATCH_08,
  ...EDITION_NINE_BATCH_09,
  ...EDITION_NINE_BATCH_10
};

export function reviseLectureEditionNine(lecture: Lecture): Lecture {
  const prerequisites = EDITION_NINE_PREREQUISITES[lecture.id] ?? lecture.prerequisites;
  const upgrade = EDITION_NINE_CONTENT[lecture.id];
  if (!upgrade) {
    return prerequisites === lecture.prerequisites ? lecture : { ...lecture, prerequisites };
  }
  const baseTheory = upgrade.theoryFix ? upgrade.theoryFix(lecture.content.theory) : lecture.content.theory;
  return {
    ...lecture,
    prerequisites,
    content: {
      ...lecture.content,
      theory: `${baseTheory}\n\n${upgrade.lemmaSection}`,
      exercise: upgrade.exercise,
      reflectionPrompts: upgrade.reflectionPrompts ?? lecture.content.reflectionPrompts
    }
  };
}
