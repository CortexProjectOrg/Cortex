import { Award, BookmarkCheck, BookOpen, ChevronRight, KeyRound, Lightbulb } from 'lucide-react';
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

function MathCalloutBlock({
  kind,
  label,
  icon,
  children
}: {
  kind: 'definition' | 'lemma' | 'theorem';
  label: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  const { title, body } = splitBlockTitle(children);
  return (
    <section className={`math-callout math-callout-${kind}`} aria-label={label}>
      <header className="math-callout-header">
        <span className={`math-callout-badge math-callout-badge-${kind}`}>
          {icon}
          <span>{label}</span>
        </span>
        {title && <div className="math-callout-title">{title}</div>}
      </header>
      <div className="math-callout-body">{body}</div>
    </section>
  );
}

/** Visual container component for formal mathematical definitions inside lecture prose. */
export function DefinitionBlock({ children }: { children: ReactNode }) {
  return (
    <MathCalloutBlock kind="definition" label="Definition" icon={<BookOpen size={13} aria-hidden="true" />}>
      {children}
    </MathCalloutBlock>
  );
}

/** Visual container component for formal mathematical lemmas and their attached collapsible proofs. */
export function LemmaBlock({ children }: { children: ReactNode }) {
  return (
    <MathCalloutBlock kind="lemma" label="Lemma" icon={<BookmarkCheck size={13} aria-hidden="true" />}>
      {children}
    </MathCalloutBlock>
  );
}

/** Visual container component for theorems and their attached collapsible proofs. */
export function TheoremBlock({ children }: { children: ReactNode }) {
  return (
    <MathCalloutBlock kind="theorem" label="Theorem" icon={<Award size={13} aria-hidden="true" />}>
      {children}
    </MathCalloutBlock>
  );
}

function mergeClassName(base: string, extra?: string) {
  if (!extra) return base;
  return extra.split(/\s+/).includes(base) ? extra : `${base} ${extra}`;
}

function CollapsedMathDisclosure({
  baseClass,
  children,
  className,
  open: _open,
  ...rest
}: ComponentPropsWithoutRef<'details'> & { baseClass: string }) {
  return (
    <details className={mergeClassName(baseClass, className)} {...rest}>
      {children}
    </details>
  );
}

function CollapsedMathSummary({
  baseClass,
  labelClass,
  icon,
  children,
  className,
  ...rest
}: ComponentPropsWithoutRef<'summary'> & { baseClass: string; labelClass: string; icon?: ReactNode }) {
  return (
    <summary className={mergeClassName(baseClass, className)} {...rest}>
      <ChevronRight size={14} className="math-proof-chevron" aria-hidden="true" />
      {icon}
      <span className={labelClass}>{children}</span>
    </summary>
  );
}

/** Collapsed-by-default native proof disclosure rendered inside a TheoremBlock or LemmaBlock. */
export function ProofDisclosure(props: ComponentPropsWithoutRef<'details'>) {
  return <CollapsedMathDisclosure baseClass="math-proof-disclosure" {...props} />;
}

/** Summary toggle button row for ProofDisclosure with chevron indicator. */
export function ProofSummary(props: ComponentPropsWithoutRef<'summary'>) {
  return <CollapsedMathSummary baseClass="math-proof-summary" labelClass="math-proof-label" {...props} />;
}

/** Collapsed-by-default proof strategy hint disclosure rendered inside formal exercises. */
export function HintDisclosure(props: ComponentPropsWithoutRef<'details'>) {
  return <CollapsedMathDisclosure baseClass="math-hint-disclosure" {...props} />;
}

/** Summary toggle row for HintDisclosure. */
export function HintSummary(props: ComponentPropsWithoutRef<'summary'>) {
  return (
    <CollapsedMathSummary
      baseClass="math-hint-summary"
      labelClass="math-hint-label"
      icon={<Lightbulb size={13} aria-hidden="true" />}
      {...props}
    />
  );
}

/** Collapsed-by-default formal proof solution spoiler rendered inside exercises. */
export function SolutionDisclosure(props: ComponentPropsWithoutRef<'details'>) {
  return <CollapsedMathDisclosure baseClass="math-solution-disclosure" {...props} />;
}

/** Summary toggle row for SolutionDisclosure. */
export function SolutionSummary(props: ComponentPropsWithoutRef<'summary'>) {
  return (
    <CollapsedMathSummary
      baseClass="math-solution-summary"
      labelClass="math-solution-label"
      icon={<KeyRound size={13} aria-hidden="true" />}
      {...props}
    />
  );
}
