'use client';

import { useEffect, useState } from 'react';
import { BOARD, MEMBERS, ADVISORY, ORGS, DECADE, person, logo, type Person } from '@/lib/home-data';
import { Count, OptionSwitcher, useInView, reduced } from './shared';
import './home-c.css';

/* ---------- Hero network: DISCOVER at the centre, the Board around it, their companies outside ---------- */

const RING_LOGOS = ['Johnson & Johnson', 'Pfizer', 'Walmart', 'Merck', 'Hershey', 'Gartner', 'BCG', 'Rutgers', 'EY', 'Penn State', 'Bristol Myers Squibb', 'GEP'];
const polar = (i: number, n: number, r: number, off = 0) => {
  const a = (i / n) * Math.PI * 2 - Math.PI / 2 + off;
  return [50 + Math.cos(a) * r, 50 + Math.sin(a) * r] as const;
};
const people = BOARD.map((p, i) => ({ p, xy: polar(i, BOARD.length, 29) }));
const orgs = RING_LOGOS.map((n, i) => ({ o: ORGS.find((x) => x.n === n)!, xy: polar(i, RING_LOGOS.length, 45, 0.26) }));

function NetworkMap() {
  const [live, setLive] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  useEffect(() => { const t = setTimeout(() => setLive(true), reduced() ? 0 : 150); return () => clearTimeout(t); }, []);
  const linkOf = (p: Person) => orgs.findIndex((o) => o.o.n === p.o);
  const hot = hover === null ? -1 : linkOf(BOARD[hover]);

  return (
    <div className={`hc-map${live ? ' live' : ''}${hover !== null ? ' focus' : ''}`}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        {orgs.map(({ xy }, i) => <line key={`o${i}`} className="spoke" x1="50" y1="50" x2={xy[0]} y2={xy[1]} style={{ ['--i' as string]: i }} />)}
        {people.map(({ p, xy }, i) => {
          const j = linkOf(p);
          return (
            <g key={p.n} className={hover === i ? 'hot' : ''}>
              <line className="tie" pathLength={1} x1="50" y1="50" x2={xy[0]} y2={xy[1]} style={{ ['--i' as string]: i }} />
              {j >= 0 && <line className="job" x1={xy[0]} y1={xy[1]} x2={orgs[j].xy[0]} y2={orgs[j].xy[1]} />}
            </g>
          );
        })}
      </svg>
      <div className="hc-core"><img src="/assets/img/discover-logo.png" alt="DISCOVER" /></div>
      {orgs.map(({ o, xy }, i) => (
        <div key={o.n} className={`hc-org${i === hot ? ' hot' : ''}`} style={{ left: `${xy[0]}%`, top: `${xy[1]}%`, ['--i' as string]: i }}>
          <img src={logo(o.f)} alt={o.n} />
        </div>
      ))}
      {people.map(({ p, xy }, i) => (
        <button key={p.n} type="button" className={`hc-node${hover === i ? ' hot' : ''}`} style={{ left: `${xy[0]}%`, top: `${xy[1]}%`, ['--i' as string]: i }}
          onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}>
          <img src={person(p.img)} alt="" />
          <span><b>{p.n}</b>{p.r ? `${p.r}, ` : ''}{p.o}</span>
        </button>
      ))}
    </div>
  );
}

/* ---------- Leaders with tabs ---------- */

const GROUPS: [key: string, label: string, list: Person[], blurb: string][] = [
  ['board', 'Board of Directors', BOARD, 'Volunteers from the companies in the network who run DISCOVER day to day.'],
  ['members', 'Member Partners', MEMBERS, 'Leaders who represent their companies in DISCOVER and shape its programs.'],
  ['advisory', 'Advisory Council', ADVISORY, 'Industry and university leaders who advise on where DISCOVER goes next.'],
];

function Leaders() {
  const [g, setG] = useState(0);
  const [, , list, blurb] = GROUPS[g];
  return (
    <section className="hc-leaders" id="leaders">
      <div className="wrap">
        <div className="hc-head">
          <h2>Meet the people behind DISCOVER.</h2>
          <div className="hc-tabs" role="tablist" aria-label="Leadership groups">
            {GROUPS.map(([k, label], i) => (
              <button key={k} role="tab" aria-selected={g === i} aria-controls="hc-people" className={g === i ? 'on' : ''} onClick={() => setG(i)}>{label}</button>
            ))}
          </div>
        </div>
        <p className="hc-blurb">{blurb}</p>
        <ul className="hc-people" id="hc-people" role="tabpanel" key={g}>
          {list.map((p, i) => (
            <li key={p.n} style={{ ['--i' as string]: i }}>
              <img src={person(p.img)} alt="" loading="lazy" />
              <b>{p.n}</b>
              <span>{p.r ? `${p.r}, ` : ''}{p.o}</span>
            </li>
          ))}
        </ul>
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

export function HomeC() {
  return (
    <div className="hc">
      <section className="hc-hero">
        <div className="wrap hc-hero-grid">
          <div>
            <p className="hc-kicker">DISCOVER Supply Chain, since 2017</p>
            <h1>Connect. Learn. Grow.</h1>
            <p className="hc-lead">A not-for-profit network that connects supply chain professionals with the leaders who have done the job, across pharma, consumer goods, retail, consulting and academia.</p>
            <div className="hc-ctas">
              <a className="btn btn-primary" href="/professionals">I&apos;m a professional</a>
              <a className="btn hc-btn-soft" href="/sponsors">I represent a company</a>
            </div>
            <p className="hc-hint">Hover a leader to see where they work.</p>
          </div>
          <NetworkMap />
        </div>
      </section>

      <section className="hc-proof">
        <div className="wrap">
          <div className="hc-head">
            <h2>Cross-industry by design.</h2>
            <p>Leaders from competing companies sit at the same table. That is what makes the conversations useful.</p>
          </div>
          <div className="hc-groups">
            {GROUP_NAMES.map((g) => (
              <div key={g} className="hc-group">
                <h3>{g}</h3>
                <div>{ORGS.filter((o) => o.group === g).map((o) => <img key={o.n} src={logo(o.f)} alt={o.n} loading="lazy" />)}</div>
              </div>
            ))}
          </div>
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
            <img src="/assets/summit/networking-1600.jpg" alt="" loading="lazy" />
            <div><h3>For professionals</h3><p>Learn from executives, meet peers across industries and grow into leadership. Membership from $99 a year.</p></div>
          </a>
          <a href="/sponsors" className="hc-way">
            <img src="/assets/summit/awards-1600.jpg" alt="" loading="lazy" />
            <div><h3>For companies</h3><p>Develop your leaders, show your company on stage and meet diverse emerging talent. Partnerships from $3,000.</p></div>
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
