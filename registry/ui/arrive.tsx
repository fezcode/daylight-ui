import * as React from 'react';

import { cn } from '@/lib/utils';

/*
 * Arrive: its children ease in (fade, rise 26px, settle from 98.5%) the first
 * time they scroll into view. It only ever changes opacity and position, so the
 * content is in the accessibility tree the whole time.
 *
 * It renders visible: before the effect runs (server rendering, no script),
 * under prefers-reduced-motion, and when IntersectionObserver is missing. It is
 * hidden for the first time just before paint, so there is no flash.
 */
const useIsoLayoutEffect = typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect;

type ArriveState = 'idle' | 'waiting' | 'in';

function Arrive({
  delay = 0,
  className,
  style,
  ...props
}: React.ComponentProps<'div'> & {
  /** Milliseconds to wait before easing in, to stagger neighbours. */
  delay?: number;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [state, setState] = React.useState<ArriveState>('idle');

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still =
      typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still || typeof IntersectionObserver === 'undefined') {
      setState('in');
      return;
    }
    setState('waiting');
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState('in');
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-slot="arrive"
      data-state={state}
      className={cn(
        state === 'waiting' && 'translate-y-[26px] scale-[0.985] opacity-0',
        state === 'in' &&
          'translate-y-0 scale-100 opacity-100 transition-[opacity,translate,scale] duration-[800ms,900ms,900ms] ease-day',
        className,
      )}
      style={state === 'in' && delay ? { transitionDelay: `${delay}ms`, ...style } : style}
      {...props}
    />
  );
}

export { Arrive };
