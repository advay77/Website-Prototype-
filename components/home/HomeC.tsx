'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { BOARD, MEMBERS, ADVISORY, ORGS, DECADE, person, logo, type Person } from '@/lib/home-data';
import { LiveHero } from './LiveHero';
import { Count, OptionSwitcher, useInView, reduced } from './shared';
import './home-c.css';

/**
 * Option C, "The Network". Live hero, then an interactive map of DISCOVER, its
 * Board and partner companies that highlights one leader at a time, logos by
 * industry, leader tabs and a year-at-a-glance strip.
 */

/* ---------- Network map ---------- */

const RING_LOGOS = ['Johnson & Johnson', 'Pfizer', 'Walmart', 'Merck', 'Hershey', 'Gartner', 'BCG', 'Rutgers', 'EY', 'Penn State', 'Bristol Myers Squibb', 'GEP'];
const polar = (i: number, n: number, r: number, off = 0) => {
  const a = (i / n) * Math.PI * 2 - Math.PI / 2 + off;
  return [50 + Math.cos(a) * r, 50 + Math.sin(a) * r] as const;
};
const people = BOARD.map((p, i) => ({ p, xy: polar(i, BOARD.length, 29) }));
const orgs = RING_LOGOS.map((n, i) => ({ o: ORGS.find((x) => x.n === n)!, xy: polar(i, RING_LOGOS.length, 45, 0.26) }));
const linkOf = (p: Person) => orgs.findIndex((o) => o.o.n === p.o);

function Network() {
  const [ref, on] = useInView<HTMLDivElement>(0.3);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  // Walk through the Board on its own until the visitor points at someone.
  useEffect(() => {
    if (!on || held || reduced()) return;
    const id = setInterval(() => setActive((a) => (a + 1) % BOARD.length), 2600);
    return () => clearInterval(id);
  }, [on, held]);

  const p = BOARD[active];
  const j = linkOf(p);
  const pick = (i: number) => { setActive(i); setHeld(true); };

  return (
    <section className="hc-net">
      <div className="wrap hc-net-grid">
        <div className="hc-net-copy">
          <h2>Where supply chain leaders meet.</h2>
          <p>DISCOVER sits between the people who run supply chains and the companies, universities and students around them. Our Board alone spans pharma, consumer goods, retail and consulting.</p>
          <div className="hc-spot" aria-live="polite">
            <img key={p.n} src={person(p.img)} alt="" />
            <div key={`t${p.n}`}>
              <b>{p.n}</b>
              <span>{p.r ?? 'Board of Directors'}</span>
              <em>{p.o}</em>
            </div>
            {j >= 0 && <img key={`l${p.n}`} className="hc-spot-logo" src={logo(orgs[j].o.f)} alt={orgs[j].o.n} />}
          </div>
          <div className="hc-dots" role="group" aria-label="Board members">
            {BOARD.map((b, i) => <button key={b.n} type="button" className={i === active ? 'on' : ''} aria-label={b.n} aria-pressed={i === active} onClick={() => pick(i)} />)}
          </div>
        </div>

        <div ref={ref} className={`hc-map${on ? ' live' : ''}`} onMouseLeave={() => setHeld(false)}>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <radialGradient id="hcGlow"><stop offset="0" stopColor="#5cb8f0" stopOpacity=".35" /><stop offset="1" stopColor="#5cb8f0" stopOpacity="0" /></radialGradient>
            </defs>
            <circle cx="50" cy="50" r="40" fill="url(#hcGlow)" className="hc-glow" />
            <circle cx="50" cy="50" r="29" className="ring" />
            <circle cx="50" cy="50" r="45" className="ring" />
            {orgs.map(({ xy }, i) => <line key={`o${i}`} className="spoke" x1="50" y1="50" x2={xy[0]} y2={xy[1]} style={{ ['--i' as string]: i }} />)}
            {people.map(({ xy }, i) => <line key={`t${i}`} className={`tie${i === active ? ' hot' : ''}`} pathLength={1} x1="50" y1="50" x2={xy[0]} y2={xy[1]} style={{ ['--i' as string]: i }} />)}
            {j >= 0 && (
              <g key={active} className="job">
                <line x1={people[active].xy[0]} y1={people[active].xy[1]} x2={orgs[j].xy[0]} y2={orgs[j].xy[1]} />
                <circle r="1.1" className="packet">
                  <animateMotion dur="1.3s" repeatCount="indefinite" path={`M50,50 L${people[active].xy[0]},${people[active].xy[1]} L${orgs[j].xy[0]},${orgs[j].xy[1]}`} />
                </circle>
              </g>
            )}
          </svg>
          <div className="hc-core"><img src="/assets/img/discover-logo.png" alt="DISCOVER" /></div>
          {orgs.map(({ o, xy }, i) => (
            <div key={o.n} className={`hc-org${i === j ? ' hot' : ''}`} style={{ left: `${xy[0]}%`, top: `${xy[1]}%`, ['--i' as string]: i }}>
              <img src={logo(o.f)} alt={o.n} />
            </div>
          ))}
          {people.map(({ p: b, xy }, i) => (
            <button key={b.n} type="button" className={`hc-node${i === active ? ' hot' : ''}`} style={{ left: `${xy[0]}%`, top: `${xy[1]}%`, ['--i' as string]: i }}
              onMouseEnter={() => pick(i)} onFocus={() => pick(i)} onClick={() => pick(i)} aria-label={`${b.n}, ${b.o}`}>
              <img src={person(b.img)} alt="" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Leaders with tabs and a sliding indicator ---------- */

const GROUPS: [key: string, label: string, list: Person[], blurb: string][] = [
  ['board', 'Board of Directors', BOARD, 'Volunteers from the companies in the network who run DISCOVER day to day.'],
  ['members', 'Member Partners', MEMBERS, 'Leaders who represent their companies in DISCOVER and shape its programs.'],
  ['advisory', 'Advisory Council', ADVISORY, 'Industry and university leaders who advise on where DISCOVER goes next.'],
];

function Leaders() {
  const [g, setG] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState({ x: 0, w: 0 });
  useLayoutEffect(() => {
    const place = () => { const b = tabs.current[g]; if (b) setPill({ x: b.offsetLeft, w: b.offsetWidth }); };
    place(); addEventListener('resize', place);
    return () => removeEventListener('resize', place);
  }, [g]);
  const [, , list, blurb] = GROUPS[g];
  return (
    <section className="hc-leaders" id="leaders">
      <div className="wrap">
        <div className="hc-head">
          <h2>Meet the people behind DISCOVER.</h2>
          <div className="hc-tabs" role="tablist" aria-label="Leadership groups">
            <i className="hc-pill" style={{ transform: `translateX(${pill.x}px)`, width: pill.w }} aria-hidden="true" />
            {GROUPS.map(([k, label], i) => (
              <button key={k} ref={(el) => { tabs.current[i] = el; }} role="tab" aria-selected={g === i} aria-controls="hc-people" className={g === i ? 'on' : ''} onClick={() => setG(i)}>{label}</button>
            ))}
          </div>
        </div>
        <p className="hc-blurb" key={`b${g}`}>{blurb}</p>
        <ul className="hc-people" id="hc-people" role="tabpanel" key={g}>
          {list.map((p, i) => (
            <li key={p.n} style={{ ['--i' as string]: i }}>
              <div className="hc-ph"><img src={person(p.img)} alt="" loading="lazy" /><span>{p.o}</span></div>
              <b>{p.n}</b>
              <em>{p.r ? `${p.r}, ${p.o}` : p.o}</em>
            </li>
          ))}
        </ul>
        <a className="hc-all" href="/about#leaders">See every leader on the About page</a>
      </div>
    </section>
  );
}

/* ---------- A year with DISCOVER ---------- */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function YearStrip() {
  const [ref, on] = useInView<HTMLDivElement>(0.3);
  return (
    <div ref={ref} className={`hc-year${on ? ' on' : ''}`}>
      <div className="hc-months">{MONTHS.map((m) => <span key={m}>{m}</span>)}</div>
      <div className="hc-row"><b>Career Development Chats</b><div className="hc-track">{MONTHS.map((m, i) => <i key={m} className="dot" style={{ ['--i' as string]: i }} />)}</div></div>
      <div className="hc-row"><b>Earth Day Sustainability Summit</b><div className="hc-track"><i className="pin" style={{ gridColumn: 4 }}>Newark, NJ</i></div></div>
      <div className="hc-row"><b>Diverse Talent Network</b><div className="hc-track"><i className="bar" /></div></div>
      <div className="hc-row"><b>Workstreams and committees</b><div className="hc-track"><i className="bar soft" /></div></div>
      <div className="hc-row hc-summit-row"><b>DISCOVER Summit and Gala</b><div className="hc-track"><i className="tba">2027 date to be announced</i></div></div>
    </div>
  );
}

const GROUP_NAMES = ['Pharma & health', 'Consumer & retail', 'Advisory & tech', 'Universities & community'] as const;

function Industries() {
  const [ref, on] = useInView<HTMLDivElement>(0.2);
  return (
    <div ref={ref} className={`hc-groups${on ? ' on' : ''}`}>
      {GROUP_NAMES.map((g, gi) => (
        <div key={g} className="hc-group" style={{ ['--g' as string]: gi }}>
          <h3>{g}</h3>
          <div>{ORGS.filter((o) => o.group === g).map((o, i) => <img key={o.n} src={logo(o.f)} alt={o.n} loading="lazy" style={{ ['--i' as string]: i }} />)}</div>
        </div>
      ))}
    </div>
  );
}

export function HomeC() {
  return (
    <div className="hc">
      <LiveHero />
      <Network />

      <section className="hc-proof">
        <div className="wrap">
          <div className="hc-head">
            <h2>Cross-industry by design.</h2>
            <p>Leaders from competing companies sit at the same table. That is what makes the conversations useful.</p>
          </div>
          <Industries />
          <div className="hc-figs">
            <p><b><Count to={10} /></b> Summits since 2017</p>
            <p><b><Count to={100} />+</b> leaders in the room each year</p>
            <p><b><Count to={25} />+</b> partner companies and universities</p>
            <p><b><Count to={20} />+</b> live executive chats</p>
          </div>
        </div>
      </section>

      <Leaders />

      <section className="hc-cal">
        <div className="wrap">
          <div className="hc-head">
            <h2>A year with DISCOVER.</h2>
            <p>The Summit is the big moment. The network keeps meeting every month in between.</p>
          </div>
          <YearStrip />
        </div>
      </section>

      <section className="hc-ways">
        <div className="wrap hc-ways-grid">
          <a href="/professionals" className="hc-way">
            <div className="hc-way-img"><img src="/assets/summit/networking-1600.jpg" alt="" loading="lazy" /></div>
            <div><h3>For professionals</h3><p>Learn from executives, meet peers across industries and grow into leadership. Membership from $99 a year.</p><span className="hc-go">Explore membership</span></div>
          </a>
          <a href="/sponsors" className="hc-way">
            <div className="hc-way-img"><img src="/assets/summit/awards-1600.jpg" alt="" loading="lazy" /></div>
            <div><h3>For companies</h3><p>Develop your leaders, show your company on stage and meet diverse emerging talent. Partnerships from $3,000.</p><span className="hc-go">Why partner with DISCOVER</span></div>
          </a>
          <div className="hc-decade">
            <h3>Ten Summits</h3>
            <ol>{DECADE.map(([y, w]) => <li key={y}><b>{y}</b> {w}</li>)}</ol>
            <a className="btn btn-white" href="/summit">Summit 2027</a>
          </div>
        </div>
      </section>

      <section className="hc-news">
        <div className="wrap hc-news-in">
          <div><h2>Get the DISCOVER dispatch.</h2><p>Summit news, upcoming chats and career insight. One email a month.</p></div>
          <form data-demo><input type="email" placeholder="Your work email" required aria-label="Work email" /><button className="btn btn-primary">Subscribe</button><div className="form-ok">Thanks, you&apos;re on the list (demo).</div></form>
        </div>
      </section>

      <OptionSwitcher current="C" />
    </div>
  );
}
