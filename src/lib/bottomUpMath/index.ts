export { LOGIC_AND_AXIOMS_PACK } from './logicAndAxioms';
export { NUMBER_THEORY_PACK } from './numberTheory';
export { COMBINATORICS_PACK } from './combinatorics';
export { RINGS_AND_FIELDS_PACK } from './ringsAndFields';
export { LINEAR_ALGEBRA_CORE_PACK } from './linearAlgebraCore';
export { SINGLE_VAR_CALCULUS_PACK } from './singleVarCalculus';
export { MULTIVARIABLE_CALCULUS_PACK } from './multivariableAndOdes';
export { COMPLEX_AND_FOURIER_PACK } from './complexAndFourier';
export { PROBABILITY_AND_INFO_PACK } from './probabilityAndInfo';
export { GRAPH_THEORY_PACK } from './graphTheory';

import { COMBINATORICS_PACK } from './combinatorics';
import { COMPLEX_AND_FOURIER_PACK } from './complexAndFourier';
import { GRAPH_THEORY_PACK } from './graphTheory';
import { LINEAR_ALGEBRA_CORE_PACK } from './linearAlgebraCore';
import { LOGIC_AND_AXIOMS_PACK } from './logicAndAxioms';
import { MULTIVARIABLE_CALCULUS_PACK } from './multivariableAndOdes';
import { NUMBER_THEORY_PACK } from './numberTheory';
import { PROBABILITY_AND_INFO_PACK } from './probabilityAndInfo';
import { RINGS_AND_FIELDS_PACK } from './ringsAndFields';
import { SINGLE_VAR_CALCULUS_PACK } from './singleVarCalculus';

export const BOTTOM_UP_MATH_PACKS = [
  LOGIC_AND_AXIOMS_PACK,
  NUMBER_THEORY_PACK,
  COMBINATORICS_PACK,
  RINGS_AND_FIELDS_PACK,
  LINEAR_ALGEBRA_CORE_PACK,
  SINGLE_VAR_CALCULUS_PACK,
  MULTIVARIABLE_CALCULUS_PACK,
  COMPLEX_AND_FOURIER_PACK,
  PROBABILITY_AND_INFO_PACK,
  GRAPH_THEORY_PACK
] as const;

export const BOTTOM_UP_MATH_TOPICS = BOTTOM_UP_MATH_PACKS.map(({ topic }) => topic);
export const BOTTOM_UP_MATH_LECTURES = BOTTOM_UP_MATH_PACKS.flatMap(({ lectures }) => lectures);
