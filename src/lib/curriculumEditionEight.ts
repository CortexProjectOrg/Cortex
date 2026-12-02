import type { Lecture } from './curriculum';
import { EDITION_EIGHT_BATCH_01 } from './editionEight/batch01';
import { EDITION_EIGHT_BATCH_02 } from './editionEight/batch02';
import { EDITION_EIGHT_BATCH_03 } from './editionEight/batch03';
import { EDITION_EIGHT_BATCH_04 } from './editionEight/batch04';
import { EDITION_EIGHT_BATCH_05 } from './editionEight/batch05';
import { EDITION_EIGHT_BATCH_06 } from './editionEight/batch06';
import { EDITION_EIGHT_BATCH_07 } from './editionEight/batch07';
import { EDITION_EIGHT_BATCH_08 } from './editionEight/batch08';
import { EDITION_EIGHT_BATCH_09 } from './editionEight/batch09';

type EditionEightRevision = {
  theory: string;
  question?: string;
  motivation?: string;
  exercise?: string;
};

const EDITION_EIGHT_METADATA: Partial<
  Record<string, Partial<Pick<EditionEightRevision, 'question' | 'motivation' | 'exercise'>>>
> = {
  'L16-n-qubit-pauli-strings': {
    question:
      'What is the group structure of the n-qubit Pauli group, and why is its central quotient abelian?',
    motivation:
      'For $n$ qubits, the operators acting independently on each qubit combine via tensor products to form the $n$-qubit Pauli group $\\mathcal{P}_n$. This group contains $4^{n+1}$ elements. Understanding its center (the scalar multiples of identity) and its quotient group reveals that modulo phases, $\\mathcal{P}_n$ is a $2n$-dimensional vector space over $\\mathbb{F}_2$.'
  },
  'L18-symplectic-product-commutation': {
    motivation:
      'In stabilizer simulation, determining whether an incoming measurement operator commutes with existing stabilizer generators is the innermost loop operation, executed millions of times. The symplectic inner product transforms this from an $O(8^n)$ matrix multiplication into a single-cycle CPU popcount.'
  },
  'L21-clifford-group-definition': {
    question: 'Why does the Pauli normalizer (the Clifford group) preserve symplectic geometry?',
    motivation:
      'The Clifford group $\\mathcal{C}_n$ consists of unitaries that map Pauli operators to Pauli operators under conjugation. Because conjugating a product preserves commutation, Clifford gates act as linear symplectic transformations on the discrete bitboards of the Pauli group.'
  },
  'L22-standard-generators-conjugation': {
    question: 'Why do the three gates H, S, and CNOT generate the entire Clifford group?',
    motivation:
      'Instead of handling arbitrary $2^n \\times 2^n$ unitary matrices, any Clifford circuit can be factored into a sequence of just three elementary gates: Hadamard $H$, Phase $S$, and Controlled-NOT $\\mathrm{CNOT}$. Their exact conjugation rules govern how Pauli operators evolve through a circuit.'
  },
  'L26-clifford-uniform-sampling': {
    question:
      'How can we sample uniformly from the exponentially large n-qubit Clifford group in polynomial time?'
  },
  'L27-stabilizer-states-generators': {
    question:
      'How do n independent commuting Pauli operators uniquely specify a 2ⁿ-dimensional quantum state?',
    motivation:
      'Instead of keeping track of $2^n$ complex amplitudes to specify a quantum state, the stabilizer formalism specifies the state as the unique simultaneous $+1$-eigenstate of $n$ commuting Pauli operators. This replaces exponential data storage with $n$ Pauli strings.'
  },
  'L28-aaronson-gottesman-tableaux': {
    motivation:
      'Tracking only the $n$ stabilizer generators is insufficient during non-deterministic measurement because one cannot determine the new state in $O(n^2)$ without searching. Aaronson and Gottesman introduced the destabilizer rows, ensuring that the full $2n \\times 2n$ matrix remains an invertible symplectic basis at all times.'
  },
  'L29-tableau-gate-updates': {
    motivation:
      'Applying a Clifford gate to an $n$-qubit stabilizer state transforms every stabilizer and destabilizer generator. Because the tableau explicitly stores all $2n$ generators, applying a gate on qubit $a$ requires updating only column $a$ (for $1$-qubit gates) or columns $a$ and $b$ (for $\\mathrm{CNOT}$), taking $O(n)$ operations with zero matrix multiplication.'
  },
  'L34-pauli-frame-batched-sampling': {
    motivation:
      'Simulating fault-tolerant quantum error correction requires running millions of Monte Carlo shots to assess logical error rates below $10^{-5}$. Re-executing full tableau simulation for every shot is prohibitively slow. Pauli frame tracking executes the Clifford circuit only once, updating a lightweight binary error frame across thousands of shots simultaneously.'
  },
  'L39-clifford-symmetries-paper-tour': {
    exercise:
      'For the chain in the worked example, write the normalized symmetric and antisymmetric states of the end spins. Compute the ranks of their projectors after tensoring with the identity on the middle spin. Then show that a $\\mathrm{CNOT}$ from wire $1$ to wire $2$ sends $X_1 X_2$ to $X_1$.'
  },
  'L49-quantum-observable-estimation-budget': {
    motivation:
      'In algorithms like VQE (Variational Quantum Eigensolver), estimating the ground state energy of a molecule requires evaluating $\\langle H \\rangle = \\sum_j c_j \\langle P_j \\rangle$. Because quantum measurements yield probabilistic eigenvalues ($+1$ or $-1$), reaching chemical accuracy ($1\\text{ kcal/mol} \\approx 1.6 \\times 10^{-3}$ Hartree) naively requires billions of experimental shots, demanding weeks of quantum processor runtime.'
  },
  'L51-rotated-cliques-diagonalization-circuits': {
    motivation:
      'A general commuting clique $\\mathcal{C}$ may contain terms like $X_1 X_2$ and $Z_1 Z_2$ that cannot be measured using simple single-qubit rotations. We must synthesize a multi-qubit Clifford circuit $U_{\\mathcal{C}}$ that rotates all terms in $\\mathcal{C}$ into purely $Z$-basis operators, enabling simultaneous readout on real hardware.'
  },
  'L56-gaussian-states-matchgate-simulation': {
    question: 'Why can free-fermion (matchgate) circuits be simulated classically in O(n³) time?'
  }
};

const EDITION_EIGHT_MODULES: Partial<Record<string, EditionEightRevision>>[] = [
  EDITION_EIGHT_BATCH_01,
  EDITION_EIGHT_BATCH_02,
  EDITION_EIGHT_BATCH_03,
  EDITION_EIGHT_BATCH_04,
  EDITION_EIGHT_BATCH_05,
  EDITION_EIGHT_BATCH_06,
  EDITION_EIGHT_BATCH_07,
  EDITION_EIGHT_BATCH_08,
  EDITION_EIGHT_BATCH_09
];

function getEditionEightRevision(lectureId: string): EditionEightRevision | undefined {
  for (const mod of EDITION_EIGHT_MODULES) {
    const rev = mod[lectureId];
    if (rev) return rev;
  }
  return undefined;
}

export function getEditionEightTheory(lectureId: string): string | undefined {
  return getEditionEightRevision(lectureId)?.theory;
}

export function reviseLectureEditionEight(lecture: Lecture): Lecture {
  const revision = getEditionEightRevision(lecture.id);
  const meta = EDITION_EIGHT_METADATA[lecture.id];
  if (!revision && !meta) return lecture;
  return {
    ...lecture,
    question: meta?.question ?? revision?.question ?? lecture.question,
    content: {
      ...lecture.content,
      motivation: meta?.motivation ?? revision?.motivation ?? lecture.content.motivation,
      theory: revision?.theory ?? lecture.content.theory,
      exercise: meta?.exercise ?? revision?.exercise ?? lecture.content.exercise
    }
  };
}
