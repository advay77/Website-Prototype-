'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BOARD, MEMBERS, ADVISORY, ORGS, PROGRAMS, person, logo } from '@/lib/home-data';
import { YEARS } from '@/lib/years';
import { LiveHero } from './LiveHero';
import { useInView, Count, OptionSwitcher, reduced } from './shared';
import './home-a.css';

/**
 * Option A, "The Bench". Live hero, then: the Board takes its seats, a logo wall
 * that keeps changing, programs that drive a photo, and the ten Summits as a
 * pinned horizontal scroll.
 */

/* ---------- The Board, with a 3D tilt that follows the pointer ---------- */
function Bench() {
  const [ref, on] = useInView<HTMLDivElement>(0.25);
  const tilt = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    if (reduced() || e.pointerType !== 'mouse') return;
    const r = tilt.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    tilt.current!.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  };
  const leave = () => { if (tilt.current) tilt.current.style.transform = ''; };
  return (
    <section className="ha-bench-sec">
      <div className="wrap ha-bench-grid">
        <div className="ha-bench-copy">
          <h2>Led by the people who run supply chains.</h2>
          <p>The DISCOVER Board are volunteers from the companies in the network, including Johnson &amp; Johnson, Walmart, Hershey, BCG and EY. They give their time to grow the next generation.</p>
          <ul className="ha-bench-facts">
            <li><b>9</b> Board members</li>
            <li><b>7</b> companies represented on the Board</li>
            <li><b>15</b> industry and university advisors</li>
          </ul>
          <a className="btn btn-primary" href="/about#leaders">Meet all our leaders</a>
        </div>
        <div ref={ref} className={`ha-bench${on ? ' on' : ''}`} onPointerMove={move} onPointerLeave={leave}>
          <div className="ha-seats" ref={tilt}>
            {BOARD.map((p, i) => (
              <div className="ha-seat" key={p.n} style={{ ['--i' as string]: i }} tabIndex={0}>
                <img src={person(p.img)} alt={p.n} loading="lazy" />
                <div className="ha-name"><b>{p.n}</b><span>{p.r ? `${p.r}, ` : ''}{p.o}</span></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Logo wall: one tile flips to another partner every couple of seconds ---------- */
const POOL = [
  ...ORGS.map((o) => ({ n: o.n, f: o.f })),
  { n: 'Patheon', f: 'Patheon.jpg' }, { n: 'Novavax', f: 'novavax.png' }, { n: 'Equity at Work', f: 'equity-at-work.png' },
];
const TILES = 12;

function LogoWall() {
  const [shown, setShown] = useState(() => POOL.slice(0, TILES).map((_, i) => i));
  const [flip, setFlip] = useState(-1);
  const [ref, on] = useInView<HTMLDivElement>(0.3);
  useEffect(() => {
    if (!on || reduced()) return;
    let next = TILES, k = 0;
    const id = setInterval(() => {
      const tile = [3, 8, 0, 10, 5, 1, 11, 6, 2, 9, 4, 7][k++ % TILES];
      setFlip(tile);
      setTimeout(() => {
        setShown((s) => { const c = [...s]; c[tile] = next++ % POOL.length; while (s.includes(c[tile])) c[tile] = next++ % POOL.length; return c; });
        setFlip(-1);
      }, 350);
    }, 1800);
    return () => clearInterval(id);
  }, [on]);
  return (
    <div ref={ref} className="ha-logos">
      {shown.map((idx, t) => (
        <div key={t} className={t === flip ? 'flip' : ''}><img src={logo(POOL[idx].f)} alt={POOL[idx].n} /></div>
      ))}
    </div>
  );
}

/* ---------- Ten Summits, pinned and scrolled sideways on desktop ---------- */
function Decade() {
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced() || innerWidth < 960) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const dist = () => track.current!.scrollWidth - innerWidth + 64;
      gsap.to(track.current, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: sec.current, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
      });
      gsap.to('.ha-dec-fill', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: sec.current, start: 'top top', end: () => `+=${dist()}`, scrub: true } });
    }, sec);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={sec} className="ha-decade">
      <div className="wrap ha-dec-head">
        <h2>Ten Summits. One growing network.</h2>
        <p>A new host city most years, more partners every year. The 11th Summit is in 2027.</p>
        <div className="ha-dec-bar"><i className="ha-dec-fill" /></div>
      </div>
      <div className="ha-dec-track" ref={track}>
        {YEARS.map((y) => (
          <article key={y.year} className={`ha-yr${y.virtual ? ' virtual' : ''}`}>
            {y.shots[0] ? <img src={y.shots[0].thumb} alt={y.shots[0].alt} loading="lazy" /> : <div className="ha-yr-online"><svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></svg></div>}
            <div><b>{y.year}</b><span>{y.city}</span><em>{y.note}</em></div>
          </article>
        ))}
        <a className="ha-yr ha-yr-next" href="/summit"><div><b>2027</b><span>11th annual Summit</span><em>Date and venue to be announced</em></div></a>
      </div>
    </section>
  );
}

export function HomeA() {
  const [prog, setProg] = useState(0);
  const guides = [...MEMBERS, ...ADVISORY].filter((p, i, a) => a.findIndex((q) => q.n === p.n) === i);

  return (
    <div className="ha">
      <LiveHero />
      <Bench />

      <section className="ha-proof">
        <div className="wrap">
          <div className="ha-proof-head">
            <h2>Trusted across the industry.</h2>
            <div className="ha-figures">
              <div><b><Count to={25} />+</b><span>partner companies and universities</span></div>
              <div><b><Count to={100} />+</b><span>leaders in the room each Summit</span></div>
              <div><b><Count to={20} />+</b><span>live executive Career Chats</span></div>
            </div>
          </div>
          <LogoWall />
        </div>
      </section>

      <section className="ha-programs">
        <div className="wrap ha-prog-grid">
          <div className="ha-prog-side">
            <h2>What DISCOVER runs, all year.</h2>
            <p>Six ways to learn from people a few steps ahead of you, and to bring the next leaders up behind you.</p>
            <div className="ha-prog-pic">
              {PROGRAMS.map((p, i) => <img key={p.t} src={p.img} alt="" className={i === prog ? 'on' : ''} loading={i ? 'lazy' : undefined} />)}
              <span className="ha-prog-count">{prog + 1} / {PROGRAMS.length}</span>
            </div>
          </div>
          <ol className="ha-prog-list">
            {PROGRAMS.map((p, i) => (
              <li key={p.t} className={i === prog ? 'on' : ''} onMouseEnter={() => setProg(i)} onFocus={() => setProg(i)}>
                <a href={p.href}>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                  <span className="ha-when">{p.when}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Decade />

      <section className="ha-ways">
        <div className="wrap ha-ways-grid">
          <a className="ha-way" href="/professionals">
            <div className="ha-way-img"><img src="/assets/img/IMG_5188.jpg" alt="" loading="lazy" /></div>
            <div>
              <h3>For professionals</h3>
              <p>Meet senior leaders from 25+ companies, join live chats with executives and spend two days at the Summit. Membership from $99 a year.</p>
              <span className="ha-go">Explore membership</span>
            </div>
          </a>
          <a className="ha-way" href="/sponsors">
            <div className="ha-way-img"><img src="/assets/img/DSC00102-scaled.jpg" alt="" loading="lazy" /></div>
            <div>
              <h3>For companies</h3>
              <p>Put your leaders on stage and on the Board, meet the Diverse Talent Network and build your leadership pipeline. Partnerships from $3,000.</p>
              <span className="ha-go">Why partner with DISCOVER</span>
            </div>
          </a>
        </div>
      </section>

      <section className="ha-guides">
        <div className="wrap ha-guides-grid">
          <div>
            <h2>Guided by industry and academia.</h2>
            <p>Our Member Partners and Advisory Council include leaders from Pfizer, Merck, Bristol Myers Squibb, Gartner, Penn State and USC.</p>
          </div>
          <ul className="ha-faces">
            {guides.slice(0, 16).map((p, i) => (
              <li key={p.n} style={{ ['--i' as string]: i }}><img src={person(p.img)} alt="" loading="lazy" /><span><b>{p.n}</b>{p.o}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ha-summit">
        <div className="wrap ha-summit-in">
          <div>
            <h2>DISCOVER Summit 2027</h2>
            <p>The 11th annual Summit. Two days, 100+ supply chain leaders and the DISCOVER Gala. Date and venue to be announced.</p>
          </div>
          <form data-demo className="ha-sub">
            <label htmlFor="ha-mail">Hear first when registration opens</label>
            <div><input id="ha-mail" type="email" placeholder="Your work email" required /><button className="btn btn-white">Notify me</button></div>
            <div className="form-ok">You&apos;re on the list (demo).</div>
          </form>
        </div>
      </section>

      <OptionSwitcher current="A" />
    </div>
  );
}
