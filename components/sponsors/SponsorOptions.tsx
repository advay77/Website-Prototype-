'use client';

import { useEffect, useRef, useState } from 'react';
import { ALL_PARTNERS, BROCHURE, SPONSOR_EMAIL, SPONSOR_YEARS, WHY, YEARS_WITH, type Logo } from '@/lib/sponsors';

const reduce = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const FIRST = SPONSOR_YEARS[SPONSOR_YEARS.length - 1].year;
const LOYAL = [...ALL_PARTNERS].sort((a, b) => YEARS_WITH(b.name) - YEARS_WITH(a.name));

/** Adds "in" to an element the first time it scrolls into view (drives the CSS entrances). */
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

function Count({ to, suffix = '' }: { to: number; suffix?: string }) {
  const [ref, on] = useIn<HTMLSpanElement>(0.5);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) return;
    if (reduce()) { setN(to); return; }
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => { const k = Math.min(1, (t - t0) / 1400); setN(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

const LogoTile = ({ l, i = 0, cls = '' }: { l: Logo; i?: number; cls?: string }) => (
  <div className={`sp-logo ${cls}`} style={{ ['--i' as string]: i }} title={l.name}><img src={l.src} alt={l.name} loading="lazy" /></div>
);

const STATS = [
  { to: 9, suffix: '', label: 'years of Summit sponsors, since 2018' },
  { to: ALL_PARTNERS.length, suffix: '', label: 'companies and universities have backed us' },
  { to: 100, suffix: '+', label: 'supply chain leaders in the room each year' },
  { to: 12, suffix: ' mo', label: 'of visibility across the network' },
];

/* ───────── Shared: brochure button, join form ───────── */
export function BrochureBtn({ light }: { light?: boolean }) {
  return (
    <a className={`btn ${light ? 'btn-white' : 'btn-primary'} sp-dl`} href={BROCHURE} download>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14" /></svg>
      <span>Download the<span className="sp-long"> sponsorship</span> brochure</span>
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

/* ═════════ A · Logo cloud ═════════ */
function YearTabs() {
  const [at, setAt] = useState(0);
  const y = SPONSOR_YEARS[at];
  return (
    <div className="sp-tabs-wrap">
      <div className="sp-tabs" role="tablist" aria-label="Sponsor year">
        {SPONSOR_YEARS.map((v, i) => <button key={v.year} role="tab" aria-selected={i === at} className={i === at ? 'on' : ''} onClick={() => setAt(i)}>{v.year}</button>)}
      </div>
      <div className="sp-grid pop" key={y.year}>{y.sponsors.map((l, i) => <LogoTile key={l.name} l={l} i={i} />)}</div>
      {y.collab && <><div className="sp-collab">In collaboration with</div><div className="sp-grid pop small" key={`c${y.year}`}>{y.collab.map((l, i) => <LogoTile key={l.name} l={l} i={i + y.sponsors.length} />)}</div></>}
    </div>
  );
}

function Brochure3D() {
  const ref = useRef<HTMLAnchorElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current!; const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', `${-y * 14}deg`); el.style.setProperty('--ry', `${x * 18}deg`);
  };
  return (
    <a ref={ref} className="sp-book" href={BROCHURE} download onPointerMove={move} onPointerLeave={() => { ref.current!.style.setProperty('--rx', '0deg'); ref.current!.style.setProperty('--ry', '-14deg'); }} aria-label="Download the sponsorship brochure (PDF)">
      <span className="sp-book-cover">
        <img src="/assets/img/discover-logo.png" alt="" />
        <b>Sponsorship<br />Brochure 2027</b>
        <small>Tiers · Audience · Host Partner</small>
      </span>
      <span className="sp-book-pages" aria-hidden="true" />
    </a>
  );
}

function OptionA() {
  const [whyRef, whyIn] = useIn<HTMLDivElement>();
  const half = Math.ceil(ALL_PARTNERS.length / 2);
  return (
    <>
      <section className="spA-hero">
        <div className="wrap spA-hero-grid">
          <div>
            <div className="sp-kicker">Sponsors · since {FIRST}</div>
            <h1>The companies building the <em>next generation</em> of supply chain leaders.</h1>
            <p className="lead">For nine years, the industry&apos;s best have sponsored the DISCOVER Summit. Here&apos;s why, and how your company can join them.</p>
            <div className="ctas"><a className="btn btn-primary" href="#join">Become a sponsor <span className="arr">→</span></a><BrochureBtn light /></div>
          </div>
          <div className="spA-cloud" aria-label="Our sponsors">
            {[ALL_PARTNERS.slice(0, half), ALL_PARTNERS.slice(half)].map((row, r) => (
              <div key={r} className={`spA-row${r ? ' rev' : ''}`}><div className="spA-track">{[...row, ...row].map((l, i) => <LogoTile key={i} l={l} />)}</div></div>
            ))}
          </div>
        </div>
      </section>
      <section className="sp-stats-band">
        <div className="wrap sp-stats">{STATS.map((s) => <div key={s.label}><b><Count to={s.to} suffix={s.suffix} /></b><span>{s.label}</span></div>)}</div>
      </section>
      <section>
        <div className="wrap">
          <div className="sec-head"><div><div className="sp-kicker">Why sponsor DISCOVER</div><h2>Four returns on every partnership.</h2></div><p>Sponsorship isn&apos;t a logo on a banner. It&apos;s a year-round seat at the table where supply chain leadership is built.</p></div>
          <div ref={whyRef} className={`spA-why${whyIn ? ' in' : ''}`}>
            {WHY.map((w, i) => <div key={w.k} className="spA-card" style={{ ['--i' as string]: i }}><span>0{i + 1} · {w.k}</span><h3>{w.h}</h3><p>{w.p}</p></div>)}
          </div>
        </div>
      </section>
      <section className="mist">
        <div className="wrap">
          <div className="sec-head"><div><div className="sp-kicker">Our sponsors</div><h2>Every year, the same names come back.</h2></div><p>Pick a year to see who made that Summit possible.</p></div>
          <YearTabs />
        </div>
      </section>
      <section className="spA-brochure">
        <div className="wrap spA-brochure-grid">
          <Brochure3D />
          <div>
            <h2>Everything in one PDF.</h2>
            <p>Audience profile, every tier and what it includes, Host Partner terms and the 2027 calendar, ready to share with your leadership.</p>
            <BrochureBtn light />
          </div>
        </div>
      </section>
    </>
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

function OptionB() {
  const [yr, setYr] = useState(Number(FIRST));
  useEffect(() => {
    if (reduce()) { setYr(2026); return; }
    let y = Number(FIRST);
    const id = setInterval(() => { y += 1; setYr(y); if (y >= 2026) clearInterval(id); }, 260);
    return () => clearInterval(id);
  }, []);
  return (
    <>
      <section className="dark spB-hero">
        <div className="wrap spB-hero-grid">
          <div>
            <div className="sp-kicker">Sponsors</div>
            <h1>Nine Summits. One line of partners that keeps growing.</h1>
            <p className="lead">From 3M and Patheon in 2018 to Pfizer and Merck today, sponsors are why the DISCOVER Summit exists.</p>
            <div className="ctas"><a className="btn btn-primary" href="#join">Become a sponsor <span className="arr">→</span></a><BrochureBtn light /></div>
          </div>
          <div className="spB-ticker" aria-label={`Sponsors since ${FIRST}`}>
            <small>Sponsored since</small>
            <b>{yr}</b>
            <div className="spB-bar"><i style={{ width: `${((yr - Number(FIRST)) / (2026 - Number(FIRST))) * 100}%` }} /></div>
            <span>{ALL_PARTNERS.length} organisations · {SPONSOR_YEARS.length} Summits</span>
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

/* ═════════ C · Loyalty board ═════════ */
function OptionC() {
  const [boardRef, boardIn] = useIn<HTMLDivElement>(0.1);
  const [yi, setYi] = useState(0);
  const y = SPONSOR_YEARS[yi];
  return (
    <>
      <section className="spC-hero">
        <div className="wrap">
          <div className="spC-head">
            <div className="sp-kicker">Sponsors · {FIRST} to 2026</div>
            <h1>Partners don&apos;t sponsor DISCOVER once. <em>They come back.</em></h1>
            <div className="ctas"><a className="btn btn-primary" href="#join">Become a sponsor <span className="arr">→</span></a><BrochureBtn /></div>
          </div>
          <div ref={boardRef} className={`spC-board${boardIn ? ' in' : ''}`}>
            {LOYAL.map((l, i) => {
              const n = YEARS_WITH(l.name);
              const ys = SPONSOR_YEARS.filter((v) => [...v.sponsors, ...(v.collab ?? [])].some((x) => x.name === l.name)).map((v) => v.year).reverse();
              return (
                <div key={l.name} className={`spC-tile${n >= 5 ? ' big' : ''}`} style={{ ['--i' as string]: i }} tabIndex={0}>
                  <div className="spC-in">
                    <div className="spC-f"><img src={l.src} alt={l.name} loading="lazy" /><span className="spC-badge">{n} {n === 1 ? 'year' : 'years'}</span></div>
                    <div className="spC-b"><b>{l.name}</b><small>{ys.join(' · ')}</small></div>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="spC-note">Hover or tap a logo to see the years. Sorted by how many Summits each has backed.</p>
        </div>
      </section>
      <section className="dark">
        <div className="wrap">
          <div className="sec-head"><div><div className="sp-kicker">Why sponsor DISCOVER</div><h2>What you get back.</h2></div><p>Four returns that partners tell us keep them coming back.</p></div>
          <div className="spC-why">{WHY.map((w, i) => <div key={w.k} className="spC-r"><span className="n">0{i + 1}</span><div><h3>{w.h}</h3><p>{w.p}</p></div><span className="k">{w.k}</span></div>)}</div>
        </div>
      </section>
      <section>
        <div className="wrap spC-years">
          <div>
            <div className="sp-kicker">Slide through the years</div>
            <div className="spC-yr" key={y.year}>{y.year}</div>
            <input type="range" min={0} max={SPONSOR_YEARS.length - 1} value={SPONSOR_YEARS.length - 1 - yi} onChange={(e) => setYi(SPONSOR_YEARS.length - 1 - Number(e.target.value))} aria-label="Sponsor year" />
            <div className="spC-ends"><span>{FIRST}</span><span>2026</span></div>
          </div>
          <div className="sp-grid pop" key={y.year}>{[...y.sponsors, ...(y.collab ?? [])].map((l, i) => <LogoTile key={l.name} l={l} i={i} cls={i >= y.sponsors.length ? 'collab' : ''} />)}</div>
        </div>
      </section>
      <a className="spC-float" href={BROCHURE} download>↓ Brochure</a>
    </>
  );
}

/* ═════════ D · Orbit ═════════ */
function OptionD() {
  const inner = ALL_PARTNERS.slice(0, 8), outer = ALL_PARTNERS.slice(8);
  const [open, setOpen] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || reduce()) return;
    const id = setTimeout(() => setOpen((o) => (o + 1) % WHY.length), 4200);
    return () => clearTimeout(id);
  }, [open, hold]);
  const rail = useRef<HTMLDivElement>(null);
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
            {[inner, outer].map((ring, r) => (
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
      <section>
        <div className="wrap spD-why" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
          <div><div className="sp-kicker">Why sponsor DISCOVER</div><h2>Four returns on every partnership.</h2><BrochureBtn /></div>
          <div className="spD-acc">
            {WHY.map((w, i) => (
              <div key={w.k} className={`spD-a${i === open ? ' on' : ''}`}>
                <button onClick={() => { setOpen(i); setHold(true); }} aria-expanded={i === open}><span>0{i + 1}</span>{w.h}<i>{i === open ? '−' : '+'}</i></button>
                <div className="spD-body"><p>{w.p}</p></div>
                {i === open && !hold && <div className="spD-prog" key={`p${open}`} />}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mist">
        <div className="wrap">
          <div className="sec-head"><div><div className="sp-kicker">Sponsors by year</div><h2>Swipe through the Summits.</h2></div>
            <div className="spD-arrows"><button onClick={() => rail.current?.scrollBy({ left: -340, behavior: 'smooth' })} aria-label="Previous">←</button><button onClick={() => rail.current?.scrollBy({ left: 340, behavior: 'smooth' })} aria-label="Next">→</button></div></div>
          <div className="spD-rail" ref={rail}>
            {SPONSOR_YEARS.map((y) => (
              <article key={y.year} className="spD-card">
                <b>{y.year}</b>
                <div className="spD-logos">{y.sponsors.map((l) => <LogoTile key={l.name} l={l} />)}</div>
                {y.collab && <><small>In collaboration with</small><div className="spD-logos sm">{y.collab.map((l) => <LogoTile key={l.name} l={l} />)}</div></>}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const OPTIONS = { a: OptionA, b: OptionB, c: OptionC, d: OptionD } as const;
type K = keyof typeof OPTIONS;
const NAMES: Record<K, string> = { a: 'A · Logo cloud', b: 'B · Timeline', c: 'C · Loyalty board', d: 'D · Orbit' };

/** The top of the sponsors page in four designs for the client to choose from (?v=a|b|c|d). */
export function SponsorOptions({ children }: { children?: React.ReactNode }) {
  const [k, setK] = useState<K>('a');
  useEffect(() => {
    const q = new URLSearchParams(location.search).get('v') as K | null;
    if (q && q in OPTIONS) setK(q);
  }, []);
  const C = OPTIONS[k];
  return (
    <>
      <div className="sp-switch" role="group" aria-label="Design option">
        <span>Design</span>
        {(Object.keys(OPTIONS) as K[]).map((x) => (
          <button key={x} className={x === k ? 'on' : ''} title={NAMES[x]} onClick={() => { setK(x); history.replaceState(null, '', `?v=${x}`); scrollTo({ top: 0 }); }}>{x.toUpperCase()}</button>
        ))}
      </div>
      <C key={k} />
      {children}
      <JoinBand title={k === 'c' ? 'Join the board.' : 'Want to join us as a sponsor?'} dark={k === 'b' || k === 'd'} />
    </>
  );
}
