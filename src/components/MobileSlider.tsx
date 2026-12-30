import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/** Wraps existing desktop layout without changing it; mobile uses native scroll snap. */
export function MobileSlider({
  children,
  label,
  className = '',
}: {
  children: React.ReactNode;
  label: string;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const [count, setCount] = useState(1);
  const track = () =>
    root.current?.querySelector<HTMLElement>('.rd-mobile-track');
  useEffect(() => {
    const el = track();
    if (!el) return;
    const update = () => {
      const items = Array.from(el.children).filter(
        (n): n is HTMLElement =>
          n instanceof HTMLElement && getComputedStyle(n).display !== 'none',
      );
      setCount(items.length || 1);
      const x = el.getBoundingClientRect().left;
      let best = 0,
        dist = Infinity;
      items.forEach((item, i) => {
        const d = Math.abs(item.getBoundingClientRect().left - x);
        if (d < dist) {
          best = i;
          dist = d;
        }
      });
      setPosition(best);
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    const mutation = new MutationObserver(update);
    mutation.observe(el, { childList: true });
    el.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      mutation.disconnect();
      el.removeEventListener('scroll', update);
    };
  }, [children]);
  const move = (direction: number) => {
    const el = track();
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const target =
      items[Math.max(0, Math.min(items.length - 1, position + direction))];
    if (target)
      el.scrollTo({
        left:
          el.scrollLeft +
          target.getBoundingClientRect().left -
          el.getBoundingClientRect().left,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
      });
  };
  return (
    <div ref={root} className={'rd-mobile-slider ' + className}>
      {children}
      <div
        className="rd-slider-controls"
        hidden={count <= 1}
        aria-label={label + ' navigation'}
      >
        <span className="rd-slider-hint">Swipe to explore</span>
        <div className="rd-slider-buttons">
          <button
            type="button"
            aria-label={'Previous ' + label}
            onClick={() => move(-1)}
            disabled={position === 0}
          >
            <ChevronLeft size={18} />
          </button>
          <span aria-live="polite">
            {position + 1} / {count}
          </span>
          <button
            type="button"
            aria-label={'Next ' + label}
            onClick={() => move(1)}
            disabled={position >= count - 1}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
