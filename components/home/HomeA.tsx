'use client';

import { useEffect, useState } from 'react';
import { BOARD, MEMBERS, ADVISORY, ORGS, PROGRAMS, DECADE, person, logo } from '@/lib/home-data';
import { useInView, Count, OptionSwitcher, reduced } from './shared';
import './home-a.css';

/**
 * Option A, "The Bench": the Board of Directors is the hero. Nine leaders
 * take their seats one by one on load; everything below backs them up.
 */
export function HomeA() {
  const [seated, setSeated] = useState(false);
  useEffect(() => { const t = setTimeout(() => setSeated(true), reduced() ? 0 : 120); return () => clearTimeout(t); }, []);

  const [prog, setProg] = useState(0);
  const [decRef, decOn] = useInView<HTMLDivElement>(0.35);
  const guides = [...MEMBERS, ...ADVISORY].filter((p, i, a) => a.findIndex((q) => q.n === p.n) === i);

  return (
    <div className="ha">
      <section className="ha-hero">
        <div className="wrap ha-hero-grid">
          <div className="ha-hero-copy">
            <p className="ha-kicker">Not-for-profit supply chain network, since 2017</p>
            <h1>The people who run supply chains, growing the ones who will.</h1>
            <p className="ha-lead">DISCOVER brings supply chain professionals, executives, universities and students together across industries, through an annual Summit, monthly executive chats and a year-round community.</p>
            <div className="ha-ctas">
              <a className="btn btn-primary" href="/professionals">Join as a professional</a>
              <a className="btn ha-btn-line" href="/sponsors">Partner as a company</a>
            </div>
          </div>
          <figure className={`ha-bench${seated ? ' seated' : ''}`}>
            <div className="ha-seats">
              {BOARD.map((p, i) => (
                <div className="ha-seat" key={p.n} style={{ ['--i' as string]: i }} tabIndex={0}>
                  <img src={person(p.img)} alt={p.n} />
                  <div className="ha-name"><b>{p.n}</b><span>{p.r ? `${p.r}, ` : ''}{p.o}</span></div>
                </div>
              ))}
            </div>
            <figcaption>DISCOVER Board of Directors. Volunteers from J&amp;J, Walmart, Hershey, BCG, EY and Flex.</figcaption>
          </figure>
        </div>
      </section>

      <section className="ha-proof">
        <div className="wrap">
          <div className="ha-figures">
            <div><b><Count to={10} /></b><span>Summits since 2017</span></div>
            <div><b><Count to={100} />+</b><span>supply chain leaders in the room each year</span></div>
            <div><b><Count to={25} />+</b><span>partner companies and universities</span></div>
            <div><b><Count to={20} />+</b><span>live executive Career Chats</span></div>
          </div>
          <p className="ha-proof-title">Our leaders and partners come from</p>
          <div className="ha-logos">
            {ORGS.map((o) => <div key={o.n}><img src={logo(o.f)} alt={o.n} loading="lazy" /></div>)}
          </div>
        </div>
      </section>

      <section className="ha-programs">
        <div className="wrap ha-prog-grid">
          <div className="ha-prog-side">
            <h2>What DISCOVER runs, all year.</h2>
            <p>Six ways to learn from people a few steps ahead of you, and to bring the next leaders up behind you.</p>
            <div className="ha-prog-pic">
              {PROGRAMS.map((p, i) => <img key={p.t} src={p.img} alt="" className={i === prog ? 'on' : ''} loading={i ? 'lazy' : undefined} />)}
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

      <section className="ha-ways">
        <div className="wrap ha-ways-grid">
          <a className="ha-way" href="/professionals">
            <img src="/assets/img/IMG_5188.jpg" alt="" />
            <div>
              <h3>For professionals</h3>
              <p>Meet senior leaders from 25+ companies, join live chats with executives and spend two days at the Summit. Membership from $99 a year.</p>
              <span className="ha-go">Explore membership</span>
            </div>
          </a>
          <a className="ha-way" href="/sponsors">
            <img src="/assets/img/DSC00102-scaled.jpg" alt="" />
            <div>
              <h3>For companies</h3>
              <p>Put your leaders on stage and on the Board, meet the Diverse Talent Network and build your leadership pipeline. Partnerships from $3,000.</p>
              <span className="ha-go">Why partner with DISCOVER</span>
            </div>
          </a>
        </div>
      </section>

      <section className="ha-decade">
        <div className="wrap">
          <h2>Ten Summits in ten years.</h2>
          <div ref={decRef} className={`ha-line${decOn ? ' on' : ''}`}>
            {DECADE.map(([y, w], i) => (
              <div key={y} style={{ ['--i' as string]: i }}><b>{y}</b><span>{w}</span></div>
            ))}
            <div className="ha-next" style={{ ['--i' as string]: 10 }}><b>2027</b><span>11th Summit, date to be announced</span></div>
          </div>
        </div>
      </section>

      <section className="ha-guides">
        <div className="wrap ha-guides-grid">
          <div>
            <h2>Guided by industry and academia.</h2>
            <p>Our Member Partners and Advisory Council include leaders from Pfizer, Merck, Bristol Myers Squibb, Gartner, Penn State and USC.</p>
            <a className="btn btn-primary" href="/about#leaders">Meet all our leaders</a>
          </div>
          <ul className="ha-faces">
            {guides.slice(0, 16).map((p) => (
              <li key={p.n}><img src={person(p.img)} alt="" loading="lazy" /><span><b>{p.n}</b>{p.o}</span></li>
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
