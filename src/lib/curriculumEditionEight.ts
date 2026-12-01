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

export function getEditionEightTheory(lectureId: string): string | undefined {
  for (const mod of EDITION_EIGHT_MODULES) {
    const rev = mod[lectureId];
    if (rev) return rev.theory;
  }
  return undefined;
}

export function reviseLectureEditionEight(lecture: Lecture): Lecture {
  const theory = getEditionEightTheory(lecture.id);
  if (!theory) return lecture;
  return {
    ...lecture,
    content: {
      ...lecture.content,
      theory
    }
  };
}
