import type { Lecture, PaperReference, SoftLink, TheoreticalCitation, Topic } from './curriculum';

export type LessonDraft = Pick<Lecture, 'id' | 'title' | 'question' | 'prerequisites' | 'durationMinutes'> & {
  overview: string;
  theory: string;
  example: string;
  exercise: string;
  reflectionPrompts?: string[];
  softLinks?: SoftLink[];
  reference: PaperReference;
  formula: { name: string; expression: string; context: string };
  extraFormulas?: TheoreticalCitation[];
};

export function lessonContent(
  overview: string,
  theory: string,
  example: string,
  exercise: string,
  reflectionPrompts: string[] = []
): Lecture['content'] {
  return {
    motivation: overview,
    theory,
    workedExample: example,
    exercise,
    codeWalkthrough: '',
    reflectionPrompts
  };
}

export function studyPack(
  topic: Omit<Topic, 'number' | 'subtitle' | 'lectureIds'> & { subtitle?: string },
  firstLecture: number,
  drafts: readonly LessonDraft[]
) {
  const lectures: Lecture[] = drafts.map(
    (
      {
        overview,
        theory,
        example,
        exercise,
        reflectionPrompts,
        softLinks,
        reference,
        formula,
        extraFormulas,
        ...draft
      },
      i
    ) => ({
      ...draft,
      topicId: topic.id,
      lectureNumber: firstLecture + i,
      packNumber: Math.floor((firstLecture - 1 + i) / 4) + 1,
      packSlot: ((firstLecture - 1 + i) % 4) + 1,
      subtitle: '',
      content: lessonContent(overview, theory, example, exercise, reflectionPrompts ?? []),
      paperReferences: [reference],
      theoreticalCitations: [
        {
          formulaName: formula.name,
          expression: formula.expression,
          source: reference.title,
          theoremOrEquation: formula.context,
          doiOrUrl: reference.doi
            ? 'https://doi.org/' + reference.doi
            : (reference.arxivUrl ?? reference.sourceUrl)
        },
        ...(extraFormulas ?? [])
      ],
      softLinks,
      codeReferences: [],
      implementationChoices: []
    })
  );
  return {
    topic: { ...topic, subtitle: topic.subtitle ?? '', lectureIds: lectures.map(({ id }) => id) },
    lectures
  };
}
