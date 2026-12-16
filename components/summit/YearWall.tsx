'use client';

import { useEffect, useMemo, useState } from 'react';
import { Lightbox } from './Lightbox';
import type { Year } from '@/lib/years';

const FLICK = 6; // photos a tile cycles through on hover
const label = (y: Year) => (y.virtual ? 'Online' : y.city);

/**
 * "Ten Summits. One growing network." as a wall of ten year tiles (the
 * client's pick, option D). Hovering a tile cross-fades through that year's
 * photos; clicking opens them all full screen. The photos are stacked and
 * fade, rather than swapping one image's src, so a tile is never blank while
 * the next photo loads.
 */
export function YearWall({ years }: { years: Year[] }) {
  const [hot, setHot] = useState<number | null>(null);
  const [k, setK] = useState(0);
  // One viewer across every year: after the last photo of 2017 it moves on to
  // 2018, and so on, instead of looping inside the year that was opened.
  const all = useMemo(() => years.flatMap((v) => v.shots.map((s, j) => ({ name: s.src, alt: s.alt, src: s.src, label: `${v.year} · ${label(v)} · ${j + 1} / ${v.shots.length}` }))), [years]);
  const first = useMemo(() => { let n = 0; return years.map((v) => { const at = n; n += v.shots.length; return at; }); }, [years]);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (hot === null || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setK((x) => x + 1), 1100);
    return () => clearInterval(id);
  }, [hot]);

  return (
    <div className="yd">
      {years.map((v, i) => {
        const shots = v.shots.slice(0, FLICK);
        const at = hot === i && shots.length > 1 ? k % shots.length : 0;
        return (
          <button
            key={v.year}
            className={`yd-t${shots.length ? '' : ' virtual'}`}
            onMouseEnter={() => { setHot(i); setK(0); }}
            onMouseLeave={() => setHot(null)}
            onClick={() => shots.length && setOpen(first[i] + at)}
            aria-label={`${v.year}, ${label(v)}${shots.length ? ': open photos' : ''}`}
          >
            {shots.length ? (
              shots.map((s, j) => (
                <img key={s.thumb} src={s.thumb} alt="" className={j === at ? 'on' : ''} loading={j === 0 ? 'eager' : 'lazy'} decoding="async" />
              ))
            ) : (
              <div className="yo-online"><span>◎</span></div>
            )}
            <span className="yd-yr">{v.year}</span>
            <span className="yd-cap"><b>{label(v)}</b><small>{v.note}</small></span>
          </button>
        );
      })}
      {open !== null && <Lightbox items={all} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </div>
  );
}
