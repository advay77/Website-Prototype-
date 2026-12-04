'use client';

import { useEffect, useState } from 'react';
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
  const [open, setOpen] = useState<{ y: Year; i: number } | null>(null);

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
            onClick={() => shots.length && setOpen({ y: v, i: at })}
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
      {open && (
        <Lightbox
          items={open.y.shots.map((s) => ({ name: s.src, alt: s.alt, src: s.src }))}
          index={open.i}
          onChange={(i) => setOpen({ y: open.y, i })}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  );
}
