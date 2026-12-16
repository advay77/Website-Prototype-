'use client';

import { useEffect, useMemo, useState } from 'react';
import { EMAIL, UPCOMING, dayMonth, fmtDate, fmtTime, type EventItem } from '@/lib/events';

/** Live countdown to an event; renders nothing until mounted so the static HTML never shows a stale number. */
export function Countdown({ to }: { to: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { setNow(Date.now()); const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  const d = now === null ? null : Math.max(0, new Date(to).getTime() - now);
  const parts: [string, number | null][] = [
    ['days', d === null ? null : Math.floor(d / 864e5)],
    ['hrs', d === null ? null : Math.floor(d / 36e5) % 24],
    ['min', d === null ? null : Math.floor(d / 6e4) % 60],
    ['sec', d === null ? null : Math.floor(d / 1e3) % 60],
  ];
  return (
    <div className="ev-count" aria-label="Time until the event">
      {parts.map(([k, v]) => (
        <div key={k}><b>{v === null ? '--' : String(v).padStart(2, '0')}</b><span>{k}</span></div>
      ))}
    </div>
  );
}

/** Build an .ics calendar file for an event and download it. */
export function addToCalendar(ev: EventItem) {
  const z = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const end = new Date(new Date(ev.start).getTime() + ev.minutes * 6e4).toISOString();
  const esc = (s: string) => s.replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n');
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//DISCOVER Supply Chain//Events//EN', 'BEGIN:VEVENT',
    `UID:${ev.id}@discover-org.us`, `DTSTAMP:${z(new Date().toISOString())}`, `DTSTART:${z(ev.start)}`, `DTEND:${z(end)}`,
    `SUMMARY:${esc(`DISCOVER · ${ev.title}`)}`, `LOCATION:${esc(ev.where)}`,
    `DESCRIPTION:${esc(`${ev.blurb}\n\nThe joining link is emailed before the event. Questions: ${EMAIL}`)}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  a.download = `discover-${ev.id}.ics`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/** Upcoming events with a type filter. */
export function EventList() {
  const [f, setF] = useState<'all' | 'webinar' | 'in-person'>('all');
  const list = useMemo(() => UPCOMING.filter((e) => f === 'all' || e.kind === f), [f]);
  const opts: [typeof f, string][] = [['all', 'All events'], ['webinar', 'Webinars'], ['in-person', 'In person']];
  return (
    <>
      <div className="ev-filter" role="tablist" aria-label="Event type">
        {opts.map(([k, l]) => <button key={k} role="tab" aria-selected={f === k} className={f === k ? 'on' : ''} onClick={() => setF(k)}>{l}</button>)}
      </div>
      <ul className="ev-list">
        {list.map((e) => {
          const { day, mon } = dayMonth(e.start);
          return (
            <li key={e.id} className="ev-row">
              <div className="ev-date">{e.dateTba ? <><b style={{ fontSize: '1.3rem' }}>{new Date(e.start).getFullYear()}</b><span>TBA</span></> : <><b>{day}</b><span>{mon}</span></>}</div>
              <div className="ev-main">
                <div className="ev-meta">
                  <span className={`ev-chip ${e.kind}`}>{e.kind === 'webinar' ? 'Webinar · free' : 'In person'}</span>
                  <span>{e.series}</span>
                </div>
                <h3>{e.title}</h3>
                <p>{e.blurb}</p>
                <div className="ev-when">{e.dateTba ? (e.where ? 'Date to be announced' : 'Date and venue to be announced') : fmtDate(e.start)}{!e.dateTba && e.kind === 'webinar' ? ` · ${fmtTime(e.start)}` : ''}{e.where ? ` · ${e.where}` : ''}{e.tbc ? ' · provisional date' : ''}</div>
              </div>
              <div className="ev-act">
                {e.href ? <a className="btn btn-primary" href={e.href}>Details <span className="arr">→</span></a>
                  : e.kind === 'webinar' ? <a className="btn btn-primary" href={e.registerUrl || `#register`} data-ev={e.id}>Register free <span className="arr">→</span></a>
                  : <a className="btn btn-ghost" href={`#register`} data-ev={e.id}>Notify me</a>}
                {!e.dateTba && <button className="ev-cal" onClick={() => addToCalendar(e)}>+ Add to calendar</button>}
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

const LEVELS = ['Student', 'Early career (0–5 yrs)', 'Manager', 'Director', 'VP and above', 'Other'];

/** Registration form. The site is static, so "Register" opens an email with everything filled in. */
export function RegisterForm() {
  const [evId, setEvId] = useState(UPCOMING[0].id);
  const [f, setF] = useState({ name: '', email: '', org: '', level: LEVELS[1], q: '', updates: true });
  const [done, setDone] = useState(false);
  const ev = UPCOMING.find((e) => e.id === evId)!;

  // Any "Register" / "Notify me" button elsewhere on the page preselects its event.
  useEffect(() => {
    const on = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>('[data-ev]');
      if (a?.dataset.ev && UPCOMING.some((x) => x.id === a.dataset.ev)) { setEvId(a.dataset.ev); setDone(false); }
    };
    document.addEventListener('click', on);
    return () => document.removeEventListener('click', on);
  }, []);

  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: e.target.value }));
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ev.registerUrl) { window.open(ev.registerUrl, '_blank'); setDone(true); return; }
    const body = [
      `Please register me for: ${ev.title} (${fmtDate(ev.start)}${ev.kind === 'webinar' ? `, ${fmtTime(ev.start)}` : ''})`, '',
      `Name: ${f.name}`, `Email: ${f.email}`, `Company / school: ${f.org || '-'}`, `Career stage: ${f.level}`,
      f.q ? `\nMy question for the speaker:\n${f.q}` : '',
      `\nKeep me posted about future DISCOVER events: ${f.updates ? 'yes' : 'no'}`,
    ].join('\n');
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Registration: ${ev.title}`)}&body=${encodeURIComponent(body)}`;
    setDone(true);
  };

  if (done) {
    return (
      <div className="ev-done" role="status">
        <div className="ev-tick" aria-hidden="true">✓</div>
        <h3>You’re nearly in, {f.name.split(' ')[0] || 'friend'}.</h3>
        <p>{ev.registerUrl ? 'Finish your registration in the tab that just opened.' : 'Your email app has opened with your registration filled in: just press send. We’ll reply with the joining link.'}</p>
        <div className="ev-done-act">
          <button className="btn btn-primary" onClick={() => addToCalendar(ev)}>Add to calendar</button>
          <a className="btn btn-ghost" target="_blank" rel="noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://discover-org.us/events/')}`}>Invite a colleague</a>
        </div>
        <button className="ev-back" onClick={() => setDone(false)}>← Register someone else</button>
      </div>
    );
  }

  return (
    <form className="ev-form" onSubmit={submit}>
      <label className="full"><span>Event</span>
        <select value={evId} onChange={(e) => setEvId(e.target.value)}>
          {UPCOMING.filter((e) => !e.href).map((e) => <option key={e.id} value={e.id}>{e.title} · {fmtDate(e.start)}</option>)}
        </select>
      </label>
      <label><span>Full name</span><input required value={f.name} onChange={set('name')} autoComplete="name" placeholder="Jordan Lee" /></label>
      <label><span>Work email</span><input required type="email" value={f.email} onChange={set('email')} autoComplete="email" placeholder="jordan@company.com" /></label>
      <label><span>Company or school</span><input value={f.org} onChange={set('org')} autoComplete="organization" placeholder="Company" /></label>
      <label><span>Career stage</span>
        <select value={f.level} onChange={set('level')}>{LEVELS.map((l) => <option key={l}>{l}</option>)}</select>
      </label>
      {ev.kind === 'webinar' && (
        <label className="full"><span>Your question for the speaker <i>(optional)</i></span>
          <textarea rows={3} value={f.q} onChange={set('q')} placeholder="What would you ask a supply chain executive?" />
        </label>
      )}
      <label className="ev-check full">
        <input type="checkbox" checked={f.updates} onChange={(e) => setF((x) => ({ ...x, updates: e.target.checked }))} />
        <span>Email me when new speakers are announced</span>
      </label>
      <button className="btn btn-primary full" type="submit">{ev.kind === 'webinar' ? 'Save my free seat' : 'Notify me when registration opens'} <span className="arr">→</span></button>
      <p className="ev-fine full">Free for everyone. The joining link is emailed before the session. No spam, ever.</p>
    </form>
  );
}

/** Phone-only bar that keeps "Register" one tap away once the hero is out of view. */
export function StickyRegister() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.querySelector('.ev-hero'), reg = document.getElementById('register');
    if (!hero || !reg) return;
    let pastHero = false, atForm = false;
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.target === hero) pastHero = !e.isIntersecting; else atForm = e.isIntersecting; });
      setShow(pastHero && !atForm);
    });
    io.observe(hero); io.observe(reg);
    return () => io.disconnect();
  }, []);
  const ev = UPCOMING[0];
  return (
    <div className={`ev-sticky${show ? ' on' : ''}`} aria-hidden={!show}>
      <div><b>Next Career Chat</b><span>{fmtDate(ev.start)} · {fmtTime(ev.start)}</span></div>
      <a className="btn btn-primary" href="#register" data-ev={ev.id} tabIndex={show ? 0 : -1}>Register free</a>
    </div>
  );
}
