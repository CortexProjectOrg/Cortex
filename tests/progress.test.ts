import { expect, it } from 'vitest';
import { emptyWorkspace } from '../shared/workspace';
import { ALL_LECTURES, FOUR_HOUR_MASTERY_PATH } from '../src/lib/curriculumCatalog';
import { resumeLecture, toggleLecture } from '../src/lib/progress';
it('resumes the first unfinished lecture after completing the selected pack', () => {
  const ws = emptyWorkspace();
  ws.completedLectures = [...FOUR_HOUR_MASTERY_PATH.packs[0].lectureIds];
  expect(resumeLecture(ws).id).toBe(FOUR_HOUR_MASTERY_PATH.packs[1].lectureIds[0]);
});
it('reopening a lecture keeps the list and progress record consistent', () => {
  const id = ALL_LECTURES[0].id;
  const done = toggleLecture(emptyWorkspace(), id);
  expect(done.completedLectures).toContain(id);
  expect(done.lectureProgress[id].status).toBe('completed');
  const reopened = toggleLecture(done, id);
  expect(reopened.completedLectures).not.toContain(id);
  expect(reopened.lectureProgress[id].status).toBe('available');
});
