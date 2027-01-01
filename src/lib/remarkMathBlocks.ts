import type { Paragraph, PhrasingContent, Root, RootContent } from 'mdast';
import type { Plugin } from 'unified';

type MathBlockKind = 'definition' | 'lemma' | 'theorem' | 'proof' | 'hint' | 'solution';
type DisclosureKind = 'proof' | 'hint' | 'solution';

interface MathContainerNode {
  type: 'mathBlock' | 'mathBlockTitle' | 'mathDisclosure' | 'mathDisclosureSummary' | 'mathDisclosureBody';
  data?: {
    hName: string;
    hProperties?: Record<string, string | string[]>;
  };
  children: Array<RootContent | MathContainerNode>;
}

const FENCE_OPEN_RE = /^:::(definition|lemma|theorem|proof|hint|solution)(?:$|\s|\[|\{)/;
const FENCE_CLOSE_RE = /^:::\s*$/;
const CODE_FENCE_RE = /^(`{3,}|~{3,})/;

const DISCLOSURE_META: Record<DisclosureKind, { base: string; dataAttr: string; defaultTitle: string }> = {
  proof: { base: 'math-proof', dataAttr: 'data-math-proof', defaultTitle: 'Proof' },
  hint: { base: 'math-hint', dataAttr: 'data-math-hint', defaultTitle: 'Proof hint' },
  solution: {
    base: 'math-solution',
    dataAttr: 'data-math-solution',
    defaultTitle: 'Solution — Formal proof'
  }
};

function isDisclosureKind(kind: MathBlockKind): kind is DisclosureKind {
  return kind === 'proof' || kind === 'hint' || kind === 'solution';
}

/**
 * Ensures `:::definition`, `:::theorem`, `:::proof`, and closing `:::` markers are isolated
 * in their own markdown blocks so remark-math and remark-gfm parse inner equations cleanly.
 */
export function normalizeMathBlockFences(source: string): string {
  if (!source.includes(':::')) return source;

  const lines = source.split('\n');
  const out: string[] = [];
  let codeFenceChar: string | null = null;
  let codeFenceLen = 0;
  let inDisplayMath = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (codeFenceChar) {
      out.push(line);
      const closeMatch = trimmed.match(CODE_FENCE_RE);
      if (closeMatch && closeMatch[1][0] === codeFenceChar && closeMatch[1].length >= codeFenceLen) {
        codeFenceChar = null;
        codeFenceLen = 0;
      }
      continue;
    }

    const openCode = trimmed.match(CODE_FENCE_RE);
    if (openCode) {
      codeFenceChar = openCode[1][0];
      codeFenceLen = openCode[1].length;
      out.push(line);
      continue;
    }

    if (trimmed === '$$') {
      inDisplayMath = !inDisplayMath;
      out.push(line);
      continue;
    }

    if (!inDisplayMath && (FENCE_OPEN_RE.test(trimmed) || FENCE_CLOSE_RE.test(trimmed))) {
      if (out.length > 0 && out[out.length - 1].trim() !== '') {
        out.push('');
      }
      out.push(trimmed);
      if (i + 1 < lines.length && lines[i + 1].trim() !== '') {
        out.push('');
      }
      continue;
    }

    out.push(line);
  }

  return out.join('\n');
}

function parseOpeningFence(
  node: RootContent
): { kind: MathBlockKind; titleChildren: PhrasingContent[] } | null {
  if (node.type !== 'paragraph' || node.children.length === 0) return null;
  const first = node.children[0];
  if (first.type !== 'text') return null;

  const match = first.value.match(/^:::(definition|lemma|theorem|proof|hint|solution)(?:[\s]*(.*))?$/s);
  if (!match) return null;

  const kind = match[1] as MathBlockKind;
  let remainder = match[2] ?? '';
  const tail = node.children.slice(1);

  if (tail.length === 0) {
    remainder = remainder.trim();
    const attrTitle = remainder.match(/^\{title="([^"]*)"\}$/) ?? remainder.match(/^\[([^\]]*)\]$/);
    const cleaned = attrTitle ? attrTitle[1].trim() : remainder;
    return {
      kind,
      titleChildren: cleaned ? [{ type: 'text', value: cleaned }] : []
    };
  }

  // Strip optional leading delimiter before inline math or formatted title spans.
  remainder = remainder.replace(/^\s+/, '');
  const titleChildren: PhrasingContent[] = [];
  if (remainder) {
    titleChildren.push({ type: 'text', value: remainder });
  }
  titleChildren.push(...tail);
  return { kind, titleChildren };
}

function isClosingFence(node: RootContent): boolean {
  if (node.type !== 'paragraph' || node.children.length !== 1) return false;
  const only = node.children[0];
  return only.type === 'text' && FENCE_CLOSE_RE.test(only.value.trim());
}

function hasAnyFence(nodes: RootContent[]): boolean {
  return nodes.some((node) => parseOpeningFence(node) !== null || isClosingFence(node));
}

function transformNodes(nodes: RootContent[]): Array<RootContent | MathContainerNode> {
  if (!hasAnyFence(nodes)) return nodes;

  const result: Array<RootContent | MathContainerNode> = [];
  let i = 0;

  while (i < nodes.length) {
    const opener = parseOpeningFence(nodes[i]);
    if (!opener) {
      result.push(nodes[i]);
      i++;
      continue;
    }

    let depth = 1;
    let end = i + 1;
    while (end < nodes.length && depth > 0) {
      if (parseOpeningFence(nodes[end])) {
        depth++;
      } else if (isClosingFence(nodes[end])) {
        depth--;
        if (depth === 0) break;
      }
      end++;
    }

    if (depth !== 0) {
      // Unclosed fence: leave original node untouched so content is never dropped.
      result.push(nodes[i]);
      i++;
      continue;
    }

    const innerTransformed = transformNodes(nodes.slice(i + 1, end));

    if (isDisclosureKind(opener.kind)) {
      const meta = DISCLOSURE_META[opener.kind];
      const summaryNode: MathContainerNode = {
        type: 'mathDisclosureSummary',
        data: {
          hName: 'summary',
          hProperties: { className: [`${meta.base}-summary`] }
        },
        children: (opener.titleChildren.length > 0
          ? opener.titleChildren
          : [{ type: 'text', value: meta.defaultTitle }]) as Paragraph['children']
      };
      const bodyNode: MathContainerNode = {
        type: 'mathDisclosureBody',
        data: {
          hName: 'div',
          hProperties: { className: [`${meta.base}-body`] }
        },
        children: innerTransformed
      };
      result.push({
        type: 'mathDisclosure',
        data: {
          hName: 'details',
          hProperties: {
            className: [`${meta.base}-disclosure`],
            [meta.dataAttr]: 'true'
          }
        },
        children: [summaryNode, bodyNode]
      });
    } else {
      const children: Array<RootContent | MathContainerNode> = [];
      if (opener.titleChildren.length > 0) {
        children.push({
          type: 'mathBlockTitle',
          data: {
            hName: 'span',
            hProperties: { 'data-math-title': 'true' }
          },
          children: opener.titleChildren
        });
      }
      children.push(...innerTransformed);
      result.push({
        type: 'mathBlock',
        data: {
          hName: 'div',
          hProperties: {
            className: ['math-callout', `math-callout-${opener.kind}`],
            'data-math-block': opener.kind
          }
        },
        children
      });
    }

    i = end + 1;
  }

  return result;
}

/**
 * Remark plugin transforming `:::definition`, `:::lemma`, `:::theorem`, `:::proof`,
 * `:::hint`, and `:::solution` containers into styled callouts and collapsed disclosures.
 */
export const remarkMathBlocks: Plugin<[], Root> = () => (tree) => {
  tree.children = transformNodes(tree.children) as Root['children'];
};
