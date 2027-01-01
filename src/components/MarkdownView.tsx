import { ArrowUpRight, FileText } from 'lucide-react';
import type { Element, Root, RootContent } from 'hast';
import { memo, useMemo, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import ReactMarkdown, { type ExtraProps, type Options } from 'react-markdown';
import { Link, useInRouterContext } from 'react-router-dom';
import rehypeKatex from 'rehype-katex';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import type { StudyDocument } from '../lib/content';
import { resolvePaperUrls } from '../lib/paperUtils';
import { usePdfViewer } from '../lib/pdfViewerContext';
import { remarkLectureLinks } from '../lib/remarkLectureLinks';
import { normalizeMathBlockFences, remarkMathBlocks } from '../lib/remarkMathBlocks';
import {
  DefinitionBlock,
  HintDisclosure,
  HintSummary,
  LemmaBlock,
  ProofDisclosure,
  ProofSummary,
  SolutionDisclosure,
  SolutionSummary,
  TheoremBlock
} from './reader/MathBlockCards';

interface MarkdownViewProps {
  source: string;
  doc?: StudyDocument;
  className?: string;
  allowImages?: boolean;
  insertions?: readonly MarkdownInsertion[];
}

export type MarkdownInsertion = { afterHeading?: string; content: ReactNode };

declare module 'hast' {
  interface ElementData {
    markdownInsertion?: MarkdownInsertion;
  }
}

type MarkdownDivProps = ComponentPropsWithoutRef<'div'> &
  ExtraProps & {
    'data-math-block'?: string;
  };

function MarkdownDiv({ node, 'data-math-block': mathBlock, children, ...props }: MarkdownDivProps) {
  const insertion = node?.data?.markdownInsertion;
  if (insertion) return insertion.content;
  if (mathBlock === 'definition') return <DefinitionBlock>{children}</DefinitionBlock>;
  if (mathBlock === 'lemma') return <LemmaBlock>{children}</LemmaBlock>;
  if (mathBlock === 'theorem') return <TheoremBlock>{children}</TheoremBlock>;
  return <div {...props}>{children}</div>;
}

function headingLevel(node: RootContent) {
  return node.type === 'element' && /^h[1-6]$/.test(node.tagName) ? Number(node.tagName[1]) : Infinity;
}

function rehypeInsertSections(insertions: readonly MarkdownInsertion[]) {
  return (tree: Root) => {
    const sections = new Map<number, Element[]>();
    for (const insertion of insertions) {
      const { afterHeading } = insertion;
      const heading = afterHeading
        ? tree.children.findIndex(
            (node) =>
              node.type === 'element' &&
              node.properties.id === afterHeading &&
              headingLevel(node) !== Infinity
          )
        : -1;
      const next =
        heading === -1
          ? -1
          : tree.children.findIndex(
              (node, i) => i > heading && headingLevel(node) <= headingLevel(tree.children[heading])
            );
      const position = next < 0 ? tree.children.length : next;
      const slot: Element = {
        type: 'element',
        tagName: 'div',
        properties: {},
        data: { markdownInsertion: insertion },
        children: []
      };
      const slots = sections.get(position) ?? [];
      slots.push(slot);
      sections.set(position, slots);
    }
    const tail = sections.get(tree.children.length) ?? [];
    tree.children = tree.children.flatMap((node, i) => [...(sections.get(i) ?? []), node]).concat(tail);
  };
}

const REMARK_PLUGINS: NonNullable<Options['remarkPlugins']> = [
  remarkGfm,
  remarkMath,
  remarkMathBlocks,
  remarkLectureLinks
];

function InternalAnchor({ to, title, children }: { to: string; title?: string; children?: ReactNode }) {
  const inRouter = useInRouterContext();
  if (inRouter) {
    return (
      <Link to={to} title={title}>
        {children}
      </Link>
    );
  }
  return (
    <a href={to} title={title}>
      {children}
    </a>
  );
}

export const MarkdownView = memo(function MarkdownView({
  source,
  doc,
  className = '',
  allowImages = true,
  insertions
}: MarkdownViewProps) {
  const { openPaper } = usePdfViewer();
  const normalizedSource = useMemo(() => normalizeMathBlockFences(source), [source]);
  const rehypePlugins = useMemo<NonNullable<Options['rehypePlugins']>>(() => {
    const plugins: NonNullable<Options['rehypePlugins']> = [rehypeSlug, rehypeKatex];
    if (insertions?.length) plugins.push([rehypeInsertSections, insertions]);
    return plugins;
  }, [insertions]);

  const components = useMemo<NonNullable<Options['components']>>(
    () => ({
      div: MarkdownDiv,
      details({
        node: _node,
        className: detailClass,
        'data-math-proof': isProof,
        'data-math-hint': isHint,
        'data-math-solution': isSolution,
        open,
        children,
        ...rest
      }: ComponentPropsWithoutRef<'details'> &
        ExtraProps & {
          'data-math-proof'?: string;
          'data-math-hint'?: string;
          'data-math-solution'?: string;
        }) {
        if (isProof === 'true') {
          return (
            <ProofDisclosure className={detailClass} {...rest}>
              {children}
            </ProofDisclosure>
          );
        }
        if (isHint === 'true') {
          return (
            <HintDisclosure className={detailClass} {...rest}>
              {children}
            </HintDisclosure>
          );
        }
        if (isSolution === 'true') {
          return (
            <SolutionDisclosure className={detailClass} {...rest}>
              {children}
            </SolutionDisclosure>
          );
        }
        return (
          <details className={detailClass} open={open} {...rest}>
            {children}
          </details>
        );
      },
      summary({
        node: _node,
        className: summaryClass,
        children,
        ...rest
      }: ComponentPropsWithoutRef<'summary'> & ExtraProps) {
        if (typeof summaryClass === 'string' && summaryClass.includes('math-proof-summary')) {
          return (
            <ProofSummary className={summaryClass} {...rest}>
              {children}
            </ProofSummary>
          );
        }
        if (typeof summaryClass === 'string' && summaryClass.includes('math-hint-summary')) {
          return (
            <HintSummary className={summaryClass} {...rest}>
              {children}
            </HintSummary>
          );
        }
        if (typeof summaryClass === 'string' && summaryClass.includes('math-solution-summary')) {
          return (
            <SolutionSummary className={summaryClass} {...rest}>
              {children}
            </SolutionSummary>
          );
        }
        return (
          <summary className={summaryClass} {...rest}>
            {children}
          </summary>
        );
      },
      img({ src, alt }) {
        return allowImages ? <img src={src} alt={alt || ''} /> : <span>{alt || 'Image omitted'}</span>;
      },
      a({ href = '', title, children }) {
        const target = doc?.links[href];
        if (target?.kind === 'unavailable') {
          return (
            <span className="local-reference" title="This reference belongs to the local Markdown notebook">
              {children}
            </span>
          );
        }
        if (target && ['document', 'notes', 'path', 'progress'].includes(target.kind)) {
          return (
            <InternalAnchor to={target.href} title={title}>
              {children}
            </InternalAnchor>
          );
        }
        if (href.startsWith('#')) {
          return (
            <a
              href={href}
              title={title}
              onClick={(event) => {
                event.preventDefault();
                document
                  .getElementById(decodeURIComponent(href.slice(1)))
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              {children}
            </a>
          );
        }
        const url = target?.href ?? href;
        if (url.startsWith('/')) {
          return (
            <InternalAnchor to={url} title={title}>
              {children}
            </InternalAnchor>
          );
        }
        if (/^https?:/.test(url)) {
          const paper = resolvePaperUrls(url, undefined, String(children));
          if (paper) {
            return (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <a href={url} title={title} target="_blank" rel="noreferrer">
                  {children}
                  <ArrowUpRight className="external-mark" size={12} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    openPaper(paper);
                  }}
                  style={{
                    background: 'var(--soft)',
                    border: '1px solid var(--line)',
                    borderRadius: '4px',
                    padding: '1px 5px',
                    fontSize: '10px',
                    fontWeight: 650,
                    color: 'var(--accent)',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '3px',
                    lineHeight: 1.4
                  }}
                  title="Open paper in embedded PDF viewer"
                >
                  <FileText size={10} />
                  <span>PDF</span>
                </button>
              </span>
            );
          }

          return (
            <a href={url} title={title} target="_blank" rel="noreferrer">
              {children}
              <ArrowUpRight className="external-mark" size={12} aria-hidden="true" />
            </a>
          );
        }
        return (
          <a href={url} title={title}>
            {children}
          </a>
        );
      },
      table({ children }) {
        return (
          <div className="table-scroll">
            <table>{children}</table>
          </div>
        );
      },
      pre({ children }) {
        return <pre tabIndex={0}>{children}</pre>;
      }
    }),
    [allowImages, doc, openPaper]
  );

  return (
    <div className={`markdown ${className}`}>
      <ReactMarkdown remarkPlugins={REMARK_PLUGINS} rehypePlugins={rehypePlugins} components={components}>
        {normalizedSource}
      </ReactMarkdown>
    </div>
  );
});
