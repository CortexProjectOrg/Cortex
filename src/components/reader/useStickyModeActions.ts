import { useEffect, useRef, useState, type CSSProperties } from 'react';

interface StickyModeState {
  floating: boolean;
  slotWidth: number;
  slotHeight: number;
  pillHeight: number;
}

const INITIAL_STATE: StickyModeState = {
  floating: false,
  slotWidth: 0,
  slotHeight: 0,
  pillHeight: 0
};

export interface StickyModeActionsOptions {
  disabled?: boolean;
  resetKey?: string;
}

/**
 * Keeps the reader mode actions ("Blank page" and "Annotate" / "Read") docked inside the
 * lecture toolbar at the top of the page, then promotes them into a compact floating pill
 * once scrolling carries their toolbar slot past the viewport edge.
 */
export function useStickyModeActions({ disabled = false, resetKey }: StickyModeActionsOptions = {}) {
  const slotRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<StickyModeState>(INITIAL_STATE);

  useEffect(() => {
    setState(INITIAL_STATE);
  }, [resetKey]);

  useEffect(() => {
    const sync = () => {
      const slot = slotRef.current;
      const actions = actionsRef.current;
      if (disabled || !slot || !actions) {
        setState((prev) => (prev.floating ? INITIAL_STATE : prev));
        return;
      }

      const slotRect = slot.getBoundingClientRect();
      const triggerTop = window.innerWidth <= 600 ? 10 : 12;
      const hasMeasurableGeometry = slotRect.height > 0 || slotRect.top < 0 || window.scrollY > 0;
      const shouldFloat = hasMeasurableGeometry && slotRect.top < triggerTop;

      if (!shouldFloat) {
        setState((prev) => (prev.floating ? INITIAL_STATE : prev));
        return;
      }

      const actionsRect = actions.getBoundingClientRect();
      setState((prev) => {
        const slotWidth = prev.floating ? prev.slotWidth : Math.ceil(slotRect.width);
        const slotHeight = prev.floating ? prev.slotHeight : Math.ceil(slotRect.height);
        const measuredPill = Math.ceil(actionsRect.height || prev.pillHeight || slotHeight);
        if (
          prev.floating &&
          prev.slotWidth === slotWidth &&
          prev.slotHeight === slotHeight &&
          prev.pillHeight === measuredPill
        ) {
          return prev;
        }
        return {
          floating: true,
          slotWidth,
          slotHeight,
          pillHeight: measuredPill
        };
      });
    };

    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync, { passive: true });

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined' && actionsRef.current) {
      observer = new ResizeObserver(sync);
      observer.observe(actionsRef.current);
    }

    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
      observer?.disconnect();
    };
  }, [disabled, resetKey]);

  const slotStyle: CSSProperties | undefined =
    state.floating && (state.slotWidth > 0 || state.slotHeight > 0)
      ? {
          minWidth: state.slotWidth > 0 ? `min(${state.slotWidth}px, 100%)` : undefined,
          minHeight: state.slotHeight > 0 ? `${state.slotHeight}px` : undefined
        }
      : undefined;

  const containerStyle =
    state.floating && state.pillHeight > 0
      ? ({ '--floating-actions-height': `${state.pillHeight}px` } as CSSProperties)
      : undefined;

  return {
    slotRef,
    actionsRef,
    floating: state.floating,
    slotStyle,
    containerStyle
  };
}
