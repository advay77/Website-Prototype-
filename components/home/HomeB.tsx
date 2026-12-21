'use client';

import { useEffect, useRef, useState } from 'react';
import { BOARD, MEMBERS, ADVISORY, PROGRAMS, VOICES, person, logo, type Person } from '@/lib/home-data';
import { LiveHero } from './LiveHero';
import { Count, OptionSwitcher, useInView, reduced } from './shared';
import './home-b.css';

/**
 * Option B, "The Room". Live hero, then a pinned statement that lights up word
 * by word, two rows of leaders drifting in opposite directions, real Summit
 * clips and programs that wipe into view.
 */

const STATEMENT: (string | { logo: string; n: string })[] = [
  'Every', 'year,', 'supply', 'chain', 'leaders', 'from',
  { logo: 'jj.png', n: 'Johnson & Johnson' }, { logo: 'pfizer.png', n: 'Pfizer' }, { logo: 'WM_Logo.png', n: 'Walmart' },
  { logo: 'Hershey.jpg', n: 'Hershey' }, { logo: 'bcg.jpg', n: 'BCG' }, { logo: 'merck.png', n: 'Merck' },
  'and', '20', 'more', 'companies', 'and', 'universities', 'meet', 'in', 'one', 'room', 'to', 'grow', 'the', 'next', 'generation', 'of', 'leaders.',
];

/** The section is tall; its content sticks while the words light up with scroll. */
function Statement() {
  const ref = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(0);
  const [k, setK] = useState(0);
  useEffect(() => {
    if (reduced()) { setLit(STATEMENT.length); setK(1); return; }
    const onScroll = () => {
      const r = ref.current!.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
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

function Row({ list, label, reverse }: { list: Person[]; label: (p: Person) => string; reverse?: boolean }) {
  return (
    <div className={`hb-row${reverse ? ' rev' : ''}`}>
      <div className="hb-row-track">
        {[0, 1].map((copy) => list.map((p) => (
          <article className="hb-card" key={`${copy}-${p.n}`} aria-hidden={copy === 1 || undefined}>
            <img src={person(p.img)} alt={copy ? '' : p.n} loading="lazy" />
            <div><b>{p.n}</b><span>{label(p)}</span><em>{p.o}</em></div>
          </article>
        )))}
      </div>
    </div>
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

export function HomeB() {
  const [progRef, progOn] = useInView<HTMLDivElement>(0.15);
  const second = [...ADVISORY, ...MEMBERS].filter((p, i, a) => a.findIndex((q) => q.n === p.n) === i);

  return (
    <div className="hb">
      <LiveHero />
      <Statement />

      <section className="hb-leaders">
        <div className="wrap hb-head">
          <h2>Led by the people who do the work.</h2>
          <div>
            <p>Our Board, Member Partners and Advisory Council lead supply chains at the companies you know. They volunteer their time to grow the next generation.</p>
            <a className="hb-link" href="/about#leaders">Meet all our leaders</a>
          </div>
        </div>
        <Row list={BOARD} label={(p) => p.r ?? 'Board of Directors'} />
        <Row list={second} label={(p) => (ADVISORY.includes(p) ? 'Advisory Council' : 'Member Partner')} reverse />
      </section>

      <section className="hb-numbers">
        <div className="wrap hb-num-grid">
          <div><b><Count to={10} /></b><span>Summits since 2017</span></div>
          <div><b><Count to={100} />+</b><span>leaders in the room each year</span></div>
          <div><b><Count to={25} />+</b><span>partner companies and universities</span></div>
          <div><b><Count to={20} />+</b><span>executive Career Chats</span></div>
        </div>
      </section>

      <section className="hb-voices">
        <div className="wrap hb-voices-grid">
          <div className="hb-voices-copy">
            <h2>Hear it from the room.</h2>
            <p>Attendees and speakers at the 2026 Summit. Hover a clip to play it.</p>
            <a className="hb-link" href="/summit">See the Summit</a>
          </div>
          {VOICES.map((v) => <Voice key={v.src} {...v} />)}
        </div>
      </section>

      <section className="hb-programs">
        <div className="wrap">
          <div className="hb-head">
            <h2>One network, all year.</h2>
            <p>The Summit is the big moment. Chats, workstreams and the talent network keep the community meeting in between.</p>
          </div>
          <div ref={progRef} className={`hb-prog-grid${progOn ? ' on' : ''}`}>
            {PROGRAMS.map((p, i) => (
              <a key={p.t} href={p.href} className="hb-prog" style={{ ['--i' as string]: i }}>
                <div className="hb-prog-img"><img src={p.img} alt="" loading="lazy" /></div>
                <h3>{p.t}</h3><p>{p.d}</p><span>{p.when}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="hb-end">
        <div className="wrap hb-end-grid">
          <a href="/professionals" className="hb-end-card"><h3>Grow your career</h3><p>Meet leaders from 25+ companies. Membership from $99 a year.</p><span className="hb-link">Explore membership</span></a>
          <a href="/sponsors" className="hb-end-card"><h3>Build your pipeline</h3><p>Put your leaders on stage and meet emerging talent. Partnerships from $3,000.</p><span className="hb-link">Why partner with us</span></a>
          <div className="hb-end-card hb-summit"><h3>Summit 2027</h3><p>Our 11th annual Summit. Date and venue to be announced.</p><a className="btn btn-white" href="/summit">See the Summit</a></div>
        </div>
      </section>

      <OptionSwitcher current="B" />
    </div>
  );
}
