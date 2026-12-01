import { Award, BookOpen, ChevronRight } from 'lucide-react';
import React, { type ComponentPropsWithoutRef, type ReactNode } from 'react';

function splitBlockTitle(children: ReactNode): { title: ReactNode | null; body: ReactNode[] } {
  const items = React.Children.toArray(children);
  const first = items[0];
  if (
    React.isValidElement<{ 'data-math-title'?: string; children?: ReactNode }>(first) &&
    first.props['data-math-title'] === 'true'
  ) {
    return {
      title: first.props.children ?? null,
      body: items.slice(1)
    };
  }
  return { title: null, body: items };
}

/** Visual container component for formal mathematical definitions inside lecture prose. */
export function DefinitionBlock({ children }: { children: ReactNode }) {
  const { title, body } = splitBlockTitle(children);
  return (
    <section className="math-callout math-callout-definition" aria-label="Definition">
      <header className="math-callout-header">
        <span className="math-callout-badge math-callout-badge-definition">
          <BookOpen size={13} aria-hidden="true" />
          <span>Definition</span>
        </span>
        {title && <div className="math-callout-title">{title}</div>}
      </header>
      <div className="math-callout-body">{body}</div>
    </section>
  );
}

/** Visual container component for theorems and their attached collapsible proofs. */
export function TheoremBlock({ children }: { children: ReactNode }) {
  const { title, body } = splitBlockTitle(children);
  return (
    <section className="math-callout math-callout-theorem" aria-label="Theorem">
      <header className="math-callout-header">
        <span className="math-callout-badge math-callout-badge-theorem">
          <Award size={13} aria-hidden="true" />
          <span>Theorem</span>
        </span>
        {title && <div className="math-callout-title">{title}</div>}
      </header>
      <div className="math-callout-body">{body}</div>
    </section>
  );
}

function mergeClassName(base: string, extra?: string) {
  if (!extra) return base;
  return extra.split(/\s+/).includes(base) ? extra : `${base} ${extra}`;
}

/** Collapsed-by-default native proof disclosure rendered inside a TheoremBlock. */
export function ProofDisclosure({
  children,
  className,
  open: _open,
  ...rest
}: ComponentPropsWithoutRef<'details'>) {
  return (
    <details className={mergeClassName('math-proof-disclosure', className)} {...rest}>
      {children}
    </details>
  );
}

/** Summary toggle button row for ProofDisclosure with chevron indicator. */
export function ProofSummary({ children, className, ...rest }: ComponentPropsWithoutRef<'summary'>) {
  return (
    <summary className={mergeClassName('math-proof-summary', className)} {...rest}>
      <ChevronRight size={14} className="math-proof-chevron" aria-hidden="true" />
      <span className="math-proof-label">{children}</span>
    </summary>
  );
}
