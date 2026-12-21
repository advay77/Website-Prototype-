'use client';

import { useEffect, useRef, useState } from 'react';
import { BOARD, ADVISORY, PROGRAMS, VOICES, person, logo } from '@/lib/home-data';
import { Count, OptionSwitcher, reduced } from './shared';
import './home-b.css';

/** The statement that lights up word by word as you scroll. Logo tokens render as chips. */
const STATEMENT: (string | { logo: string; n: string })[] = [
  'Every', 'year,', 'supply', 'chain', 'leaders', 'from',
  { logo: 'jj.png', n: 'Johnson & Johnson' }, { logo: 'pfizer.png', n: 'Pfizer' }, { logo: 'WM_Logo.png', n: 'Walmart' },
  { logo: 'Hershey.jpg', n: 'Hershey' }, { logo: 'bcg.jpg', n: 'BCG' }, { logo: 'merck.png', n: 'Merck' },
  'and', '20', 'more', 'companies', 'and', 'universities', 'meet', 'in', 'one', 'room', 'to', 'grow', 'the', 'next', 'generation', 'of', 'leaders.',
];

/** Lights words as the section scrolls past the middle of the screen. */
function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(0);
  useEffect(() => {
    if (reduced()) { setLit(STATEMENT.length); return; }
    const onScroll = () => {
      const r = ref.current!.getBoundingClientRect();
      const vh = innerHeight;
      const k = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.1)));
      setLit(Math.round(k * STATEMENT.length * 1.15));
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div ref={ref} className="hb-statement" aria-label={STATEMENT.map((w) => (typeof w === 'string' ? w : w.n)).join(' ')}>
      {STATEMENT.map((w, i) => (
        <span key={i} className={i < lit ? 'lit' : ''} aria-hidden="true">
          {typeof w === 'string' ? w : <i className="hb-chip"><img src={logo(w.logo)} alt="" /></i>}
        </span>
      ))}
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
    </div>
  );
}

export function HomeB() {
  const [up, setUp] = useState(false);
  useEffect(() => { const t = setTimeout(() => setUp(true), 100); return () => clearTimeout(t); }, []);
  const leaders = [...BOARD, ...ADVISORY.slice(0, 5)];
  const rail = useRef<HTMLDivElement>(null);
  const nudge = (d: number) => rail.current?.scrollBy({ left: d * rail.current.clientWidth * 0.8, behavior: 'smooth' });

  return (
    <div className="hb">
      <section className={`hb-hero${up ? ' up' : ''}`}>
        <video className="hb-film" autoPlay muted loop playsInline poster="/assets/video/hero-poster.jpg" aria-hidden="true">
          <source src="/assets/video/hero.webm" type="video/webm" />
          <source src="/assets/video/hero.mp4" type="video/mp4" />
        </video>
        <div className="hb-shade" aria-hidden="true" />
        <div className="wrap hb-hero-in">
          <h1>
            <span><i>Ten years.</i></span>
            <span><i>One room.</i></span>
            <span><i>Every part of the supply chain.</i></span>
          </h1>
          <div className="hb-hero-foot">
            <p>DISCOVER is the not-for-profit network where supply chain professionals grow and companies build their next leaders.</p>
            <div className="hb-ctas">
              <a className="btn btn-white" href="/professionals">I&apos;m a professional</a>
              <a className="btn hb-btn-glass" href="/sponsors">I represent a company</a>
            </div>
          </div>
        </div>
      </section>

      <section className="hb-say">
        <div className="wrap"><Statement /></div>
      </section>

      <section className="hb-leaders">
        <div className="wrap hb-head">
          <div>
            <h2>Led by the people who do the work.</h2>
            <p>Our Board and Advisory Council run supply chains at the companies you know. They volunteer their time to grow the next generation.</p>
          </div>
          <div className="hb-arrows">
            <button type="button" onClick={() => nudge(-1)} aria-label="Previous leaders"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 6l-6 6 6 6" /></svg></button>
            <button type="button" onClick={() => nudge(1)} aria-label="More leaders"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 6l6 6-6 6" /></svg></button>
          </div>
        </div>
        <div className="hb-rail" ref={rail}>
          {leaders.map((p) => (
            <article className="hb-card" key={p.n}>
              <img src={person(p.img)} alt={p.n} loading="lazy" />
              <div><b>{p.n}</b><span>{p.r ?? (BOARD.includes(p) ? 'Board of Directors' : 'Advisory Council')}</span><em>{p.o}</em></div>
            </article>
          ))}
          <a className="hb-card hb-more" href="/about#leaders"><b>Meet all our leaders</b><span>Board, Member Partners and Advisory Council</span></a>
        </div>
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
          <h2>One network, all year.</h2>
          <div className="hb-prog-grid">
            {PROGRAMS.map((p) => (
              <a key={p.t} href={p.href} className="hb-prog">
                <img src={p.img} alt="" loading="lazy" />
                <div><h3>{p.t}</h3><p>{p.d}</p><span>{p.when}</span></div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="hb-end">
        <div className="wrap hb-end-grid">
          <a href="/professionals" className="hb-end-card"><h3>Grow your career</h3><p>Meet leaders from 25+ companies. Membership from $99 a year.</p></a>
          <a href="/sponsors" className="hb-end-card"><h3>Build your pipeline</h3><p>Put your leaders on stage and meet emerging talent. Partnerships from $3,000.</p></a>
          <div className="hb-end-card hb-summit"><h3>Summit 2027</h3><p>Our 11th annual Summit. Date and venue to be announced.</p><a className="btn btn-white" href="/summit">See the Summit</a></div>
        </div>
      </section>

      <OptionSwitcher current="B" />
    </div>
  );
}
