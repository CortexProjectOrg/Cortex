import type { Link, PhrasingContent, Root, Text } from 'mdast';
import type { Plugin } from 'unified';
import { ALL_LECTURES } from './curriculumCatalog';

const LECTURE_BY_NUMBER = new Map(ALL_LECTURES.map((lecture) => [lecture.lectureNumber, lecture]));

const LECTURE_REF_RE =
  /\bLectures\s+(0?[1-9]|[1-9]\d|10[0-8])\s+and\s+(0?[1-9]|[1-9]\d|10[0-8])\b|\bLecture\s+(0?[1-9]|[1-9]\d|10[0-8])\b|\bL(0[1-9]|[1-9]\d|10[0-8])\b/g;

const SKIP_NODE_TYPES = new Set([
  'code',
  'inlineCode',
  'math',
  'inlineMath',
  'link',
  'linkReference',
  'definition',
  'heading',
  'html'
]);

type AstNode = {
  type: string;
  value?: string;
  children?: AstNode[];
};

function makeLectureLink(lectureNumber: number, label: string): Link | Text {
  const target = LECTURE_BY_NUMBER.get(lectureNumber);
  if (!target) {
    return { type: 'text', value: label };
  }
  const code = `L${String(target.lectureNumber).padStart(2, '0')}`;
  return {
    type: 'link',
    url: `/topics/${target.topicId}/${target.id}`,
    title: `${code}: ${target.title}`,
    children: [{ type: 'text', value: label }]
  };
}

function linkifyText(value: string): PhrasingContent[] | null {
  LECTURE_REF_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  let lastIndex = 0;
  const out: PhrasingContent[] = [];

  while ((match = LECTURE_REF_RE.exec(value)) !== null) {
    const start = match.index;
    const full = match[0];

    if (start > lastIndex) {
      out.push({ type: 'text', value: value.slice(lastIndex, start) });
    }

    if (match[1] !== undefined && match[2] !== undefined) {
      // e.g. "Lectures 9 and 10"
      const firstNum = Number(match[1]);
      const secondNum = Number(match[2]);
      const andIdx = full.indexOf(' and ');
      const firstPart = full.slice(0, andIdx);
      const secondPart = full.slice(andIdx + ' and '.length);
      out.push(makeLectureLink(firstNum, firstPart));
      out.push({ type: 'text', value: ' and ' });
      out.push(makeLectureLink(secondNum, secondPart));
    } else if (match[3] !== undefined) {
      out.push(makeLectureLink(Number(match[3]), full));
    } else if (match[4] !== undefined) {
      out.push(makeLectureLink(Number(match[4]), full));
    }

    lastIndex = start + full.length;
  }

  if (out.length === 0) return null;
  if (lastIndex < value.length) {
    out.push({ type: 'text', value: value.slice(lastIndex) });
  }
  return out;
}

function transformChildren(node: AstNode): void {
  if (SKIP_NODE_TYPES.has(node.type) || !Array.isArray(node.children)) return;

  const nextChildren: AstNode[] = [];
  for (const child of node.children) {
    if (child.type === 'text' && typeof child.value === 'string') {
      const linked = linkifyText(child.value);
      if (linked) {
        nextChildren.push(...(linked as unknown as AstNode[]));
        continue;
      }
    } else {
      transformChildren(child);
    }
    nextChildren.push(child);
  }
  node.children = nextChildren;
}

/**
 * Remark plugin turning bare lecture references (`L21`, `Lecture 4`, `Lectures 9 and 10`)
 * in non-code/non-math prose and callout blocks into direct links to those lectures.
 */
export const remarkLectureLinks: Plugin<[], Root> = () => (tree) => {
  transformChildren(tree as unknown as AstNode);
};
