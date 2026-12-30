'use client';

import Link from 'next/link';
import { Fragment, useEffect, useRef, useState } from 'react';

/**
 * About DISCOVER. All copy and people come from the original
 * discover-org.us/about page; vision and mission use its own words.
 * Sections animate in once as they scroll into view.
 */

const P = (f: string) => `/assets/people/${f}`;

const BOARD = [
  { n: 'Yahne Henry', r: 'President', o: 'Johnson & Johnson', img: 'yh3.png' },
  { n: 'Odi Ikpe', r: 'Past President', o: 'Elite Prep Center', img: 'portrait_sharpened_original.png' },
  { n: 'Gagan Dep Prabhu', o: 'Ernst & Young (EY)', img: 'gagan.jpg' },
  { n: 'Regina Barcena', o: 'Hershey', img: 'R_Barcena.jpg' },
  { n: 'Randy Desir', o: 'Johnson & Johnson', img: 'randy.jpg' },
  { n: 'Deborah Gross', o: 'BCG', img: 'Deb.png' },
  { n: 'Minu Patel', o: 'Board of Directors', img: 'minu.jpg' },
  { n: 'Jovonsia Guidry', o: 'Walmart', img: 'jon.jpg' },
  { n: 'Candace Renfrow', o: 'Flex', img: 'CR.jpeg' },
];
const MEMBERS = [
  { n: 'Roderico "Ricco" Estanislao', o: 'J&J', img: 'image002.jpg' },
  { n: 'Alicia Petross', o: 'Hershey', img: 'Alicia-Petross.jpg' },
  { n: 'Jim Cafone', o: 'Pfizer', img: 'Picture1.jpg' },
  { n: 'Brittany Walker', o: 'Walker SCM', img: 'B.Walker_Headshot.jpg' },
  { n: 'Lu Chen', o: 'BCG', img: 'Lu-Chen.jpg' },
  { n: 'Amol Jawale', o: 'GEP', img: 'Amol-Jawale.png' },
  { n: 'Bala Sreenivasan', o: 'Merck', img: 'B_Sreenivi.jpg' },
  { n: 'Geno Bell', o: 'Walmart', img: 'g_bell.jpg' },
  { n: 'Kelly Boyle', o: 'Walmart', img: 'k_boyle.jpg' },
  { n: 'Lynn Cinelli', o: 'BMS', img: 'CINELLI_LYNN2.jpg' },
];
const ADVISORY = [
  { n: 'Anu Hans', o: 'J&J', img: 'Anu-Hans.jpg' },
  { n: 'Alicia Petross', o: 'Hershey', img: 'Alicia-Petross.jpg' },
  { n: 'Bala Sreenivasan', o: 'Merck', img: 'B_Sreenivi.jpg' },
  { n: 'Laverne Bastress', o: 'J&J', img: 'laverne-bastress.png' },
  { n: 'Lu Chen', o: 'BCG', img: 'Lu-Chen.jpg' },
  { n: 'Steve Tracey', o: 'Penn State University', img: 'S.Tracy_.jpg' },
  { n: 'Felisa Higgins', o: 'Penn State University', img: 'felisa_higgins_271x281.png' },
  { n: 'Anita Ricketts', o: 'DiversityInc', img: 'Anita-Ricketts.jpg' },
  { n: 'Brittany Walker', o: 'Walker SCM', img: 'B.Walker_Headshot.jpg' },
  { n: 'Amole Jawale', o: 'GEP', img: 'amole_jawala_271x281.png' },
  { n: 'Geno Bell', o: 'Walmart', img: 'g_bell.jpg' },
  { n: 'Kelly Boyle', o: 'Walmart', img: 'k_boyle.jpg' },
  { n: 'Michelle Dilley', o: 'AWESOMELeaders', img: 'michelle_dilley_271_281.png' },
  { n: 'Nick Vyas', o: 'University of Southern California', img: 'nick_vyas_271x281.png' },
  { n: 'Barry Blake', o: 'Gartner', img: 'barry_blake_271x281.png' },
];

const AUDIENCE = [
  { k: 'Executives', t: 'Supply chain executives seeking talent, opportunities to network with peers, and to collaborate with academia on current and upcoming industry challenges.', s: 'Finding talent, peers and ties with academia.', i: 'M4 20V9l8-5 8 5v11M9 20v-6h6v6' },
  { k: 'Professionals', t: 'Professionals seeking opportunities for networking, development and advancement.', s: 'Looking to network, develop and advance.', i: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0' },
  { k: 'Academia', t: 'Professors and university department heads seeking collaboration with the supply chain industry.', s: 'Professors and department heads working with industry.', i: 'M2 9l10-5 10 5-10 5-10-5zM6 11v5c3 2 9 2 12 0v-5' },
  { k: 'Students', t: 'Students seeking exposure to supply chain career options and opportunities.', s: 'Exploring careers in supply chain.', i: 'M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2 8 12.7 4 8.8 9.5 8z' },
];
const OPPORTUNITY = [
  'Drive sustainable change within the talent pipeline for supply chain leaders.',
  'Enhance mentoring and guidance in support of navigating the journey of career development across companies and industries.',
  'Support the development of a broader range of perspectives in supply chain leadership roles.',
];
const TIMELINE = [
  ['2017', 'DISCOVER founded · first Summit'], ['2018', 'First sponsor cohort'], ['2019', 'Summit III'],
  ['2020', 'Goes virtual'], ['2021', 'Career Chats launch'], ['2022', 'Back in person · Hershey'],
  ['2023', '“United for IMPACT”'], ['2024', 'Pfizer hosts in NYC'], ['2025', 'Summit + Gala · Jersey City'], ['2026', 'The Decade of DISCOVER'],
];
const HERO_PHOTOS = [251, 340, 324, 247, 137, 264].map((n) => `/assets/gallery/l/${String(n).padStart(3, '0')}.webp`);

/** Adds "in" the first time the element scrolls into view. */
function useIn<T extends HTMLElement>(threshold = 0.18) {
  const ref = useRef<T>(null);
  const [on, set] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { set(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { set(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, on] as const;
}

function Reveal({ as: Tag = 'div', className = '', children, threshold }: { as?: 'div' | 'section' | 'ul'; className?: string; children: React.ReactNode; threshold?: number }) {
  const [ref, on] = useIn<HTMLDivElement>(threshold);
  const T = Tag as 'div';
  return <T ref={ref} className={`ab-r ${className}${on ? ' in' : ''}`}>{children}</T>;
}

function People({ list, size = 'md' }: { list: { n: string; o: string; r?: string; img: string }[]; size?: 'md' | 'sm' }) {
  return (
    <Reveal className={`ab-people ${size}`}>
      {list.map((p, i) => (
        <figure key={p.n + i} className={`ab-person${p.r === 'President' ? ' lead' : ''}`} style={{ ['--i' as string]: i }}>
          <div className="ab-ph"><img src={P(p.img)} alt={p.n} loading="lazy" /></div>
          <figcaption><b>{p.n}</b>{p.r && <em>{p.r}</em>}<span>{p.o}</span></figcaption>
        </figure>
      ))}
    </Reveal>
  );
}

function HeroPhotos() {
  const [at, setAt] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setAt((a) => (a + 1) % HERO_PHOTOS.length), 3500);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="ab-stack" aria-hidden="true">
      {HERO_PHOTOS.map((src, i) => {
        const d = (i - at + HERO_PHOTOS.length) % HERO_PHOTOS.length;
        return <img key={src} src={src} alt="" className={`d${Math.min(d, 3)}`} loading={i < 2 ? 'eager' : 'lazy'} />;
      })}
    </div>
  );
}

function Timeline() {
  const [ref, on] = useIn<HTMLDivElement>(0.3);
  return (
    <div ref={ref} className={`ab-tl${on ? ' in' : ''}`}>
      <div className="ab-tl-line"><i /></div>
      {TIMELINE.map(([y, t], i) => (
        <div key={y} className={`ab-tl-stop${i === TIMELINE.length - 1 ? ' now' : ''}`} style={{ ['--i' as string]: i }}>
          <span className="dot" /><b>{y}</b><small>{t}</small>
        </div>
      ))}
    </div>
  );
}

export function About() {
  return (
    <>
      <section className="ab-hero dark">
        <div className="wrap ab-hero-grid">
          <div>
            <div className="ab-kicker">About DISCOVER</div>
            <h1 className="ab-words">
              {'Building bridges.'.split(' ').map((w, i) => <Fragment key={i}><span style={{ ['--i' as string]: i }}>{w}</span>{' '}</Fragment>)}
              <br />
              {'Breaking down barriers.'.split(' ').map((w, i) => <Fragment key={i}><span className="em" style={{ ['--i' as string]: i + 2 }}>{w}</span>{' '}</Fragment>)}
            </h1>
            <p className="lead ab-fade">DISCOVER is a cross-industry organization which drives the development of leaders in supply chain.</p>
            <div className="ab-hero-cta ab-fade"><a className="btn btn-primary" href="#vision">Our vision &amp; mission <span className="arr">→</span></a><a className="btn btn-ghost" href="#leaders">Meet the leaders</a></div>
          </div>
          <HeroPhotos />
        </div>
      </section>

      <section id="vision" className="ab-vm-sec">
        <div className="wrap">
          <Reveal className="ab-head"><div className="ab-kicker">What is DISCOVER?</div><h2>Why we exist.</h2></Reveal>
          <Reveal className="ab-vm">
            <article className="ab-card vision" style={{ ['--i' as string]: 0 }}>
              <div className="ab-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg></div>
              <span className="tagline">Our vision</span>
              <p>A network of supply chain professionals dedicated to the shared aspiration of <b>building bridges and breaking down barriers.</b></p>
            </article>
            <article className="ab-card mission" style={{ ['--i' as string]: 1 }}>
              <div className="ab-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" fill="currentColor" /></svg></div>
              <span className="tagline">Our mission</span>
              <p>Through cross-company collaboration, <b>advance, develop and engage leaders in supply chain functions</b>, adding value to member organizations and the supply chain industry as a whole.</p>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="mist">
        <div className="wrap">
          <Reveal className="ab-head split"><div><div className="ab-kicker">Target membership</div><h2>Who we bring together.</h2></div><p>Four groups, one network: the people who lead supply chain today and the people who will lead it next.</p></Reveal>
          <Reveal className="ab-aud">
            {AUDIENCE.map((a, i) => (
              <div key={a.k} className="ab-aud-c" style={{ ['--i' as string]: i }}>
                <div className="ab-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path d={a.i} /></svg></div>
                <h3>{a.k}</h3><p><span className="on-wide">{a.t}</span><span className="on-phone">{a.s}</span></p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="dark ab-opp-sec">
        <div className="wrap ab-opp">
          <Reveal className="ab-head"><div className="ab-kicker">Our opportunity</div><h2>The change we&apos;re here to make.</h2></Reveal>
          <Reveal as="ul" className="ab-opp-list">
            {OPPORTUNITY.map((t, i) => <li key={i} style={{ ['--i' as string]: i }}><span>0{i + 1}</span><p>{t}</p></li>)}
          </Reveal>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Reveal className="ab-head split"><div><div className="ab-kicker">Ten years in motion</div><h2>From one Summit to a year-round network.</h2></div><p>Every year a new host city, new partners and more leaders in the network.</p></Reveal>
          <Timeline />
        </div>
      </section>

      <section className="mist" id="leaders">
        <div className="wrap">
          <Reveal className="ab-head split"><div><div className="ab-kicker">Board of Directors</div><h2>Led by practitioners.</h2></div><p>Volunteers from the companies that make up the DISCOVER network.</p></Reveal>
          <People list={BOARD} />
        </div>
      </section>

      <section>
        <div className="wrap">
          <Reveal className="ab-head split"><div><div className="ab-kicker">Member Partners</div><h2>The companies behind DISCOVER.</h2></div><p>Partner representatives who shape our programs every year.</p></Reveal>
          <People list={MEMBERS} />
        </div>
      </section>

      <section className="mist">
        <div className="wrap">
          <Reveal className="ab-head split"><div><div className="ab-kicker">Advisory Council</div><h2>Guided by industry and academia.</h2></div><p>Leaders from member companies and universities who advise on where DISCOVER goes next.</p></Reveal>
          <People list={ADVISORY} size="sm" />
        </div>
      </section>

      <section className="ab-cta-sec">
        <div className="wrap">
          <Reveal className="ab-cta">
            <Link className="ab-path" href="/sponsors" style={{ ['--i' as string]: 0 }}><img src="/assets/img/DSC00270-scaled.jpg" alt="" /><span className="in"><small>For companies</small><b>Become a sponsor</b><em>Sponsors →</em></span></Link>
            <Link className="ab-path" href="/contact" style={{ ['--i' as string]: 1 }}><img src="/assets/img/IMG_5224.jpg" alt="" /><span className="in"><small>Get involved</small><b>Join the network</b><em>Contact us →</em></span></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
