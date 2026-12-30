'use client';

import { useEffect, useRef, useState } from 'react';
import { ALL_PARTNERS, BROCHURE, SPONSOR_EMAIL, SPONSOR_YEARS, WHY, type Logo } from '@/lib/sponsors';

const reduce = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const FIRST = SPONSOR_YEARS[SPONSOR_YEARS.length - 1].year;

/** Adds "in" to an element the first time it scrolls into view (drives the timeline entrances). */
function useIn<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, set] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (reduce()) { set(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { set(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

const LogoTile = ({ l, i = 0, cls = '' }: { l: Logo; i?: number; cls?: string }) => (
  <div className={`sp-logo ${cls}`} style={{ ['--i' as string]: i }} title={l.name}><img src={l.src} alt={l.name} loading="lazy" /></div>
);


/* ───────── Shared: brochure button, join form ───────── */
export function BrochureBtn({ light }: { light?: boolean }) {
  return (
    <a className={`btn ${light ? 'btn-white' : 'btn-primary'} sp-dl`} href={BROCHURE} download>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14" /></svg>
      <span>Download<span className="on-wide"> the</span><span className="sp-long"> sponsorship</span> brochure</span>
    </a>
  );
}

function JoinForm({ dark }: { dark?: boolean }) {
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get('msg') || ''}\n\nInterested in: ${f.get('tier')}\n${f.get('name')}, ${f.get('company')}\n${f.get('email')}`;
    location.href = `mailto:${SPONSOR_EMAIL}?subject=${encodeURIComponent(`Sponsorship enquiry: ${f.get('company')}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <form className={`sp-form${dark ? ' dark' : ''}`} onSubmit={submit}>
      {sent ? (
        <div className="sp-sent"><b>Your email app is opening.</b><span>Press send there and we&apos;ll reply within two business days.</span><button type="button" onClick={() => setSent(false)}>← Back</button></div>
      ) : (
        <>
          <div className="sp-row"><label>Full name<input name="name" required autoComplete="name" /></label><label>Work email<input name="email" type="email" required autoComplete="email" /></label></div>
          <div className="sp-row"><label>Company<input name="company" required autoComplete="organization" /></label>
            <label>Interested in<select name="tier"><option>Not sure yet</option><option>Corporate Membership</option><option>Advocate</option><option>Champion</option><option>Guardian</option><option>Summit Host Partner</option></select></label></div>
          <label>What would success look like for you?<textarea name="msg" rows={3} /></label>
          <button className="btn btn-primary" type="submit">Become a sponsor <span className="arr">→</span></button>
        </>
      )}
    </form>
  );
}

function JoinBand({ title, dark }: { title: string; dark?: boolean }) {
  return (
    <section className={`sp-join${dark ? ' dark' : ''}`} id="join">
      <div className="wrap sp-join-grid">
        <div>
          <h2>{title}</h2>
          <p>Fill out the form and we&apos;ll get back to you within two business days with options that fit your goals.</p>
          <BrochureBtn light={dark} />
        </div>
        <JoinForm dark={dark} />
      </div>
    </section>
  );
}

/* ═════════ B · Timeline story ═════════ */
function TimelineRow({ y, i }: { y: (typeof SPONSOR_YEARS)[number]; i: number }) {
  const [ref, on] = useIn<HTMLDivElement>(0.25);
  return (
    <div ref={ref} className={`spB-row${on ? ' in' : ''}${i % 2 ? ' alt' : ''}`}>
      <div className="spB-year">{y.year}</div>
      <div className="spB-dot" aria-hidden="true" />
      <div className="spB-logos">
        {y.sponsors.map((l, k) => <LogoTile key={l.name} l={l} i={k} />)}
        {y.collab?.map((l, k) => <LogoTile key={l.name} l={l} i={k + y.sponsors.length} cls="collab" />)}
      </div>
    </div>
  );
}

function WhyScroll() {
  const [at, setAt] = useState(0);
  const items = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setAt(Number((e.target as HTMLElement).dataset.i)); }), { rootMargin: '-45% 0px -45% 0px' });
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className="spB-why">
      <div className="spB-why-l">
        <div className="sp-kicker">Why sponsor DISCOVER</div>
        <h2>Four reasons companies come back every year.</h2>
        <div className="spB-meter" aria-hidden="true"><i style={{ transform: `scaleY(${(at + 1) / WHY.length})` }} /></div>
        <div className="spB-big" key={at}>0{at + 1}</div>
      </div>
      <div className="spB-why-r">
        {WHY.map((w, i) => (
          <div key={w.k} data-i={i} ref={(el) => { items.current[i] = el; }} className={`spB-item${i === at ? ' on' : ''}`}>
            <span>{w.k}</span><h3>{w.h}</h3><p>{w.p}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SponsorsB() {
  return (
    <>
      <section className="dark spD-hero">
        <div className="wrap spD-grid">
          <div>
            <div className="sp-kicker">Sponsors</div>
            <h1>Put your company at the <em>centre</em> of supply chain.</h1>
            <p className="lead">{ALL_PARTNERS.length} companies and universities have orbited DISCOVER since {FIRST}. Your logo could be next.</p>
            <div className="ctas"><a className="btn btn-primary" href="#join">Become a sponsor <span className="arr">→</span></a><BrochureBtn light /></div>
          </div>
          <div className="spD-orbit" aria-label="Our sponsors">
            <div className="spD-core"><img src="/assets/img/discover-logo.png" alt="DISCOVER" /></div>
            {[ALL_PARTNERS.slice(0, 8), ALL_PARTNERS.slice(8)].map((ring, r) => (
              <div key={r} className={`spD-ring r${r}`}>
                {ring.map((l, i) => (
                  <div key={l.name} className="spD-sat" style={{ ['--a' as string]: `${(360 / ring.length) * i}deg` }}>
                    <div className="spD-up"><img src={l.src} alt={l.name} loading="lazy" /></div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section><div className="wrap"><WhyScroll /></div></section>
      <section className="mist">
        <div className="wrap">
          <div className="sec-head"><div><div className="sp-kicker">Our sponsors, year by year</div><h2>The road so far.</h2></div><p>Faded logos were partners in collaboration that year.</p></div>
          <div className="spB-line">{SPONSOR_YEARS.map((y, i) => <TimelineRow key={y.year} y={y} i={i} />)}</div>
        </div>
      </section>
      <section className="spB-brochure">
        <div className="wrap spB-brochure-in">
          <a className="spB-pages" href={BROCHURE} download aria-label="Download the sponsorship brochure (PDF)">
            <span className="p3" /><span className="p2" /><span className="p1"><img src="/assets/img/discover-logo.png" alt="" /><b>Sponsorship Brochure</b><small>2027</small></span>
          </a>
          <div><h2>Take it to your leadership.</h2><p>The full brochure: who attends, every tier, Host Partner terms and dates.</p><BrochureBtn /></div>
        </div>
      </section>
    </>
  );
}

/** The sponsors page (the client picked B, with the orbit hero from D). */
export function SponsorOptions({ children }: { children?: React.ReactNode }) {
  return (
    <>
      <SponsorsB />
      {children}
      <JoinBand title="Want to join us as a sponsor?" dark />
    </>
  );
}
