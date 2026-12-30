'use client';

import { useEffect, useRef, useState } from 'react';
import { VOICES, logo } from '@/lib/home-data';
import { reduced } from './shared';
import './blocks.css';

/** The dark homepage sections: the scroll-lit statement and the Summit clips. */

const STATEMENT: (string | { logo: string; n: string })[] = [
  'Every', 'year,', 'supply', 'chain', 'leaders', 'from',
  { logo: 'jj.png', n: 'Johnson & Johnson' }, { logo: 'pfizer.png', n: 'Pfizer' }, { logo: 'WM_Logo.png', n: 'Walmart' },
  { logo: 'Hershey.jpg', n: 'Hershey' }, { logo: 'bcg.jpg', n: 'BCG' }, { logo: 'merck.png', n: 'Merck' },
  'and', '20', 'more', 'companies', 'and', 'universities', 'meet', 'in', 'one', 'room', 'to', 'grow', 'the', 'next', 'generation', 'of', 'leaders.',
];

/** The section is tall; its content sticks while the words light up with scroll. */
export function Statement() {
  const ref = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(0);
  const [k, setK] = useState(0);
  useEffect(() => {
    if (reduced()) { setLit(STATEMENT.length); setK(1); return; }
    const onScroll = () => {
      const r = ref.current!.getBoundingClientRect();
      // Pinned on desktop; on phones the section just scrolls by, so light it as it enters.
      const raw = r.height > innerHeight * 1.5 ? -r.top / (r.height - innerHeight) : (innerHeight * 0.8 - r.top) / r.height;
      const p = Math.min(1, Math.max(0, raw));
      setK(p);
      setLit(Math.round(Math.min(1, p * 1.25) * STATEMENT.length));
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); };
  }, []);
  return (
    <section ref={ref} className="hb-say">
      <div className="hb-say-stick">
        <div className="wrap">
          <div className="hb-statement" aria-label={STATEMENT.map((w) => (typeof w === 'string' ? w : w.n)).join(' ')}>
            {STATEMENT.map((w, i) => (
              <span key={i} className={i < lit ? 'lit' : ''} aria-hidden="true">
                {typeof w === 'string' ? w : <i className="hb-chip"><img src={logo(w.logo)} alt="" /></i>}
              </span>
            ))}
          </div>
          <div className="hb-say-bar"><i style={{ transform: `scaleX(${k})` }} /></div>
        </div>
      </div>
    </section>
  );
}

function Voice({ src, poster }: { src: string; poster: string }) {
  const v = useRef<HTMLVideoElement>(null);
  const play = () => { if (!reduced()) v.current?.play().catch(() => {}); };
  const stop = () => { const el = v.current; if (el) { el.pause(); el.currentTime = 0; } };
  return (
    <div className="hb-voice" onMouseEnter={play} onMouseLeave={stop} onFocus={play} onBlur={stop} tabIndex={0}>
      <video ref={v} src={src} poster={poster} muted loop playsInline preload="none" aria-label="Summit attendee clip" />
      <span className="hb-play" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l14 8-14 8z" /></svg></span>
    </div>
  );
}

export function Voices() {
  return (
    <section className="hb-voices">
      <div className="wrap hb-voices-grid">
        <div className="hb-voices-copy">
          <h2>Hear it from the room.</h2>
          <p>Attendees and speakers at the 2026 Summit. <span className="hb-on-hover">Hover over</span><span className="hb-on-touch">Tap</span> a clip to play it.</p>
          <a className="hb-link" href="/summit">See the Summit</a>
        </div>
        {VOICES.map((v) => <Voice key={v.src} {...v} />)}
      </div>
    </section>
  );
}
