'use client';

import { BOARD, MEMBERS, ADVISORY, PROGRAMS, person, type Person } from '@/lib/home-data';
import { LiveHero } from './LiveHero';
import { Statement, Voices } from './blocks';
import { Count, OptionSwitcher, useInView } from './shared';
import './home-b.css';

/**
 * Option B, "The Room". Live hero, then a pinned statement that lights up word
 * by word, two rows of leaders drifting in opposite directions, real Summit
 * clips and programs that wipe into view.
 */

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

      <Voices />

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
