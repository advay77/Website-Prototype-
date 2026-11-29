'use client';

import { useEffect, useRef, useState } from 'react';
import { Lightbox } from './Lightbox';
import { YearRoute } from './YearRoute';
import type { Year } from '@/lib/years';

const reduce = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const label = (y: Year) => (y.virtual ? 'Online' : y.city);

/** Shared: is the element on screen, and the photo viewer for one year. */
function useVisible<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setV(e.isIntersecting), { threshold: 0.3 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return [ref, v] as const;
}
function Viewer({ y, at, set }: { y: Year; at: number | null; set: (i: number | null) => void }) {
  if (at === null) return null;
  return <Lightbox items={y.shots.map((s) => ({ name: s.src, alt: s.alt, src: s.src }))} index={at} onChange={set} onClose={() => set(null)} />;
}
const OnlineArt = ({ y }: { y: Year }) => (
  <div className="yo-online"><span>◎</span><b>{y.year}</b><small>{y.note}</small></div>
);

/* ───── A · Accordion: ten photo panels, the chosen year opens wide ───── */
function Accordion({ years }: { years: Year[] }) {
  const [ref, visible] = useVisible<HTMLDivElement>();
  const [at, setAt] = useState(years.length - 1);
  const [shot, setShot] = useState(0);
  const [hold, setHold] = useState(false);
  const [view, setView] = useState<number | null>(null);
  const y = years[at];
  const shots = y.shots.slice(0, 5);
  useEffect(() => setShot(0), [at]);
  useEffect(() => {
    if (!visible || hold || view !== null || reduce()) return;
    const id = setTimeout(() => {
      if (shot < shots.length - 1) setShot(shot + 1);
      else { let n = (at + 1) % years.length; while (!years[n].shots.length) n = (n + 1) % years.length; setAt(n); }
    }, 2600);
    return () => clearTimeout(id);
  }, [visible, hold, view, shot, at, shots.length, years]);

  return (
    <div className="ya" ref={ref} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      {years.map((v, i) => {
        const on = i === at;
        return (
          <div key={v.year} className={`ya-p${on ? ' on' : ''}${v.shots.length ? '' : ' virtual'}`} onMouseEnter={() => setAt(i)} onClick={() => setAt(i)} role="button" tabIndex={0} aria-expanded={on} aria-label={`${v.year}, ${label(v)}`} onKeyDown={(e) => e.key === 'Enter' && setAt(i)}>
            {v.shots.length ? (on ? shots : v.shots.slice(0, 1)).map((s, k) => (
              <img key={s.src} src={on ? s.src : s.thumb} alt="" className={!on || k === shot ? 'show' : ''} loading="lazy" />
            )) : <OnlineArt y={v} />}
            <span className="ya-yr">{v.year}</span>
            <div className="ya-info">
              <b>{v.year}</b>
              <h3>{label(v)}</h3>
              <p>{v.note}</p>
              {v.shots.length > 0 && <button onClick={(e) => { e.stopPropagation(); setView(0); }}>View {v.shots.length} photos →</button>}
              {on && shots.length > 1 && <div className="ya-dots">{shots.map((s, k) => <i key={s.src} className={k === shot ? 'on' : ''} />)}</div>}
            </div>
          </div>
        );
      })}
      <Viewer y={y} at={view} set={setView} />
    </div>
  );
}

/* ───── B · Year cards: a swipeable row of photo collages, one per Summit ───── */
function Cards({ years }: { years: Year[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState<{ y: Year; i: number } | null>(null);
  useEffect(() => {
    const t = track.current!;
    const on = () => {
      const kids = Array.from(t.children) as HTMLElement[];
      const mid = t.scrollLeft + t.clientWidth * 0.35;
      setAt(Math.max(0, kids.findIndex((k) => k.offsetLeft + k.offsetWidth > mid)));
    };
    t.addEventListener('scroll', on, { passive: true });
    return () => t.removeEventListener('scroll', on);
  }, []);
  const go = (i: number) => {
    const t = track.current!, k = t.children[i] as HTMLElement;
    t.scrollTo({ left: k.offsetLeft - t.offsetLeft - 4, behavior: reduce() ? 'auto' : 'smooth' });
  };
  return (
    <div className="yb">
      <div className="yb-track" ref={track}>
        {years.map((v) => (
          <article key={v.year} className={`yb-card${v.shots.length ? '' : ' virtual'}`}>
            <div className="yb-big" aria-hidden="true">{v.year}</div>
            {v.shots.length ? (
              <div className="yb-collage">
                {v.shots.slice(0, 3).map((s, k) => (
                  <button key={s.src} className={`yb-ph p${k}`} onClick={() => setOpen({ y: v, i: k })} aria-label={`Open photo ${k + 1} from ${v.year}`}>
                    <img src={k === 0 ? s.src : s.thumb} alt={s.alt} loading="lazy" />
                  </button>
                ))}
              </div>
            ) : <div className="yb-collage"><OnlineArt y={v} /></div>}
            <div className="yb-foot">
              <div><h3>{label(v)}</h3><p>{v.note}</p></div>
              {v.shots.length > 0 && <button className="yb-all" onClick={() => setOpen({ y: v, i: 0 })}>{v.shots.length} photos →</button>}
            </div>
          </article>
        ))}
      </div>
      <div className="yb-ruler" role="tablist" aria-label="Summit year">
        <button className="yb-arrow" onClick={() => go(Math.max(0, at - 1))} aria-label="Previous year">←</button>
        <div className="yb-ticks">
          {years.map((v, i) => (
            <button key={v.year} role="tab" aria-selected={i === at} className={i === at ? 'on' : ''} onClick={() => go(i)}><i />{v.year}</button>
          ))}
        </div>
        <button className="yb-arrow" onClick={() => go(Math.min(years.length - 1, at + 1))} aria-label="Next year">→</button>
      </div>
      {open && <Viewer y={open.y} at={open.i} set={(i) => setOpen(i === null ? null : { y: open.y, i })} />}
    </div>
  );
}

/* ───── C · Year dial + polaroid stack that deals the photos ───── */
function Stack({ years }: { years: Year[] }) {
  const [ref, visible] = useVisible<HTMLDivElement>();
  const [at, setAt] = useState(years.length - 1);
  const [top, setTop] = useState(0);
  const [hold, setHold] = useState(false);
  const [view, setView] = useState<number | null>(null);
  const y = years[at];
  const pile = y.shots.slice(0, 8);
  const dial = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setTop(0);
    const d = dial.current, b = d?.querySelector<HTMLElement>('button.on');
    if (d && b && d.scrollWidth > d.clientWidth) d.scrollTo({ left: b.offsetLeft - d.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' });
  }, [at]);
  useEffect(() => {
    if (!visible || hold || view !== null || reduce() || pile.length < 2) return;
    const id = setTimeout(() => setTop((t) => (t + 1) % pile.length), 2800);
    return () => clearTimeout(id);
  }, [visible, hold, view, top, pile.length]);
  const ROT = [-4, 3, -7, 6, -2, 8, -5, 4];
  return (
    <div className="yc" ref={ref}>
      <div className="yc-dial" ref={dial} role="tablist" aria-label="Summit year">
        {years.map((v, i) => (
          <button key={v.year} role="tab" aria-selected={i === at} className={`${i === at ? 'on' : ''} d${Math.min(3, Math.abs(i - at))}`} onClick={() => setAt(i)}>
            <span>{v.year}</span>
            {i === at && <small>{label(v)} · {v.note}</small>}
          </button>
        ))}
      </div>
      <div className="yc-table" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
        {pile.length ? pile.map((s, k) => {
          const d = (k - top + pile.length) % pile.length; // 0 = on top
          return (
            <button key={`${y.year}-${s.src}`} className={`yc-pol d${Math.min(d, 4)}`} style={{ ['--r' as string]: `${ROT[k % ROT.length]}deg`, zIndex: 20 - d }} onClick={() => setView(k)} tabIndex={d === 0 ? 0 : -1} aria-label={`Open photo from ${y.year}`}>
              <img src={d < 2 ? s.src : s.thumb} alt={d === 0 ? s.alt : ''} loading="lazy" />
              <span>{y.year} · {label(y).split(',')[0]}</span>
            </button>
          );
        }) : <div className="yc-pol d0 virtual"><OnlineArt y={y} /></div>}
        {y.shots.length > 0 && <button className="yc-all" onClick={() => setView(0)}>View all {y.shots.length} →</button>}
      </div>
      <Viewer y={y} at={view} set={setView} />
    </div>
  );
}

/* ───── D · Year wall: all ten Summits at once, each tile flicks through its photos on hover ───── */
function Wall({ years }: { years: Year[] }) {
  const [hot, setHot] = useState<number | null>(null);
  const [k, setK] = useState(0);
  const [open, setOpen] = useState<{ y: Year; i: number } | null>(null);
  useEffect(() => {
    if (hot === null || reduce()) return;
    const id = setInterval(() => setK((x) => x + 1), 1100);
    return () => clearInterval(id);
  }, [hot]);
  return (
    <div className="yd">
      {years.map((v, i) => {
        const on = hot === i && v.shots.length > 1;
        const s = v.shots.length ? v.shots[on ? k % Math.min(6, v.shots.length) : 0] : null;
        return (
          <button key={v.year} className={`yd-t${v.shots.length ? '' : ' virtual'}`} onMouseEnter={() => { setHot(i); setK(0); }} onMouseLeave={() => setHot(null)}
            onClick={() => v.shots.length && setOpen({ y: v, i: 0 })} aria-label={`${v.year}, ${label(v)}${v.shots.length ? `, ${v.shots.length} photos` : ''}`}>
            {s ? <img src={s.thumb} alt="" loading="lazy" /> : <OnlineArt y={v} />}
            <span className="yd-yr">{v.year}</span>
            <span className="yd-cap"><b>{label(v)}</b><small>{v.shots.length ? `${v.shots.length} photos →` : v.note}</small></span>
          </button>
        );
      })}
      {open && <Viewer y={open.y} at={open.i} set={(i) => setOpen(i === null ? null : { y: open.y, i })} />}
    </div>
  );
}

const OPTIONS = { now: YearRoute, a: Accordion, b: Cards, c: Stack, d: Wall } as const;
type K = keyof typeof OPTIONS;
const NAMES: Record<K, string> = { now: 'Current', a: 'A', b: 'B', c: 'C', d: 'D' };

/** The years section, with design options for the client (?yr=a|b|c). */
export function YearOptions({ years }: { years: Year[] }) {
  const [k, setK] = useState<K>('a');
  useEffect(() => {
    const q = new URLSearchParams(location.search).get('yr') as K | null;
    if (q && q in OPTIONS) setK(q);
  }, []);
  const C = OPTIONS[k];
  return (
    <>
      <div className="yo-switch" role="group" aria-label="Design option">
        <span>Design</span>
        {(Object.keys(OPTIONS) as K[]).map((x) => (
          <button key={x} className={x === k ? 'on' : ''} onClick={() => { setK(x); history.replaceState(null, '', `?yr=${x}#years`); }}>{NAMES[x]}</button>
        ))}
      </div>
      <C years={years} />
    </>
  );
}
