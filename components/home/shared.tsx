'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import './shared.css';

export const reduced = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** True once the element has scrolled into view (immediately with reduced motion or ?static). */
export function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [on, set] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (reduced() || location.search.includes('static')) { set(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { set(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, on] as const;
}

/** Counts up to `to` once it is in view. */
export function Count({ to, ms = 1600 }: { to: number; ms?: number }) {
  const [ref, on] = useInView<HTMLSpanElement>(0.6);
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!on || reduced()) { setV(to); return; }
    const t0 = performance.now(); let id = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) id = requestAnimationFrame(tick);
    };
    setV(0); id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [on, to, ms]);
  return <span ref={ref}>{v}</span>;
}

const OPTIONS: [href: string, label: string, name: string][] = [
  ['/home-a', 'A', 'The Bench'],
  ['/home-b', 'B', 'The Room'],
  ['/home-c', 'C', 'The Network'],
];

/** Floating pill to flip between the homepage options while reviewing them. */
export function OptionSwitcher({ current }: { current: string }) {
  return (
    <nav className="opt-switch" aria-label="Homepage options">
      <span>Homepage option</span>
      {OPTIONS.map(([href, l, name]) => (
        <Link key={href} href={href} className={l === current ? 'on' : ''} aria-current={l === current ? 'page' : undefined} title={name}>
          {l}<em>{name}</em>
        </Link>
      ))}
    </nav>
  );
}
