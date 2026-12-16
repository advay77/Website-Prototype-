import type { Metadata } from 'next';
import Link from 'next/link';
import { Marquee } from '@/components/Marquee';
import { Countdown, EventList, RegisterForm, StickyRegister } from '@/components/events/EventsUI';
import { LEADERS, PAST, UPCOMING, fmtDate, fmtTime } from '@/lib/events';
import './events.css';

export const metadata: Metadata = {
  title: 'Events · Career Chats, webinars and Summits · DISCOVER Supply Chain',
  description: 'Free live Career Development Chats with supply chain CEOs and VPs, the Earth Day Sustainability Summit and the annual DISCOVER Summit. Register for the next webinar.',
};

const LOGOS: [string, string][] = [
  ['jj.png', 'Johnson & Johnson'], ['pfizer.png', 'Pfizer'], ['merck.png', 'Merck'], ['WM_Logo.png', 'Walmart'], ['bcg.jpg', 'BCG'],
  ['Hershey.jpg', 'Hershey'], ['BMS.jpg', 'Bristol Myers Squibb'], ['EY.jpg', 'EY'], ['gartner.jpg', 'Gartner'], ['GEP-Sponsor-Logo.png', 'GEP'], ['3M.jpg', '3M'],
];

export default function EventsPage() {
  const next = UPCOMING.find((e) => e.kind === 'webinar')!;
  return (
    <div data-page="events">
      {/* 01 · Hero: the promise, the next session and a one-tap register */}
      <section className="ev-hero dark">
        <div className="wrap ev-hero-grid">
          <div className="ev-hero-copy">
            <div className="tag">DISCOVER Events</div>
            <h1>Sit across from the people who <em>run the world’s supply chains.</em></h1>
            <p className="lead">Free live webinars with CEOs and VPs from Lazard, Johnson &amp; Johnson and more. Bring your questions: every Career Chat ends with open Q&amp;A.</p>
            <div className="ev-hero-cta">
              <a className="btn btn-primary" href="#register" data-ev={next.id}>Register for the next chat <span className="arr">→</span></a>
              <a className="btn btn-ghost" href="#calendar">See all events</a>
            </div>
            <ul className="ev-proof">
              <li><b>20+</b><span>executive chats since 2021</span></li>
              <li><b>C-suite</b><span>&amp; VP-level speakers</span></li>
              <li><b>$0</b><span>to join live</span></li>
            </ul>
          </div>

          <aside className="ev-next" aria-label="Next webinar">
            <div className="ev-next-top"><span className="ev-live">Next live webinar</span><span>{next.series}</span></div>
            <h2>{next.title}</h2>
            <div className="ev-next-when">
              <b>{fmtDate(next.start)}</b><span>{fmtTime(next.start)} · {next.minutes} min · {next.where}</span>
            </div>
            <Countdown to={next.start} />
            {next.speaker ? (
              <div className="ev-next-sp"><img src={next.speaker.photo} alt="" /><div><b>{next.speaker.name}</b><span>{next.speaker.title}, {next.speaker.org}</span></div></div>
            ) : (
              <div className="ev-next-sp tba">
                <div className="ev-faces" aria-hidden="true">{PAST.map((p) => <img key={p.id} src={p.speaker!.photo} alt="" />)}<i>?</i></div>
                <div><b>Speaker reveal soon</b><span>Recent guests: {PAST.map((p) => `${p.speaker!.title.split(',')[0]}, ${p.speaker!.org}`).join(' · ')}</span></div>
              </div>
            )}
            <a className="btn btn-white full" href={next.registerUrl || '#register'} data-ev={next.id}>Save my free seat <span className="arr">→</span></a>
            {next.tbc && <small className="ev-tbc">Provisional date. Registered guests hear first if it moves.</small>}
          </aside>
        </div>
      </section>

      <div className="logos ev-logos">
        <p>Our speakers and hosts lead at</p>
        <Marquee>{LOGOS.map(([f, a]) => <img key={f} src={`/assets/logos/${f}`} alt={a} />)}</Marquee>
      </div>

      {/* 02 · Speaker quality */}
      <section className="ev-speakers">
        <div className="wrap">
          <div className="sec-head reveal">
            <div><div className="tag">Who you’ll hear from</div><h2>Not panels of strangers. Leaders who own the decisions.</h2></div>
            <p>Every Career Chat is one senior executive in an honest, unscripted hour about the career moves, the hard calls and what they look for in the people they promote.</p>
          </div>
          <div className="ev-sp-grid">
            {PAST.map((p) => (
              <article key={p.id} className="ev-sp reveal">
                <div className="ev-sp-ph"><img src={p.speaker!.photo} alt={p.speaker!.name} /></div>
                <div className="ev-sp-bd">
                  <span className="ev-sp-role">{p.speaker!.title}</span>
                  <h3>{p.speaker!.name}</h3>
                  <div className="ev-sp-org">{p.speaker!.org}</div>
                  <p>“{p.title}”</p>
                  <small>Career Chat · {fmtDate(p.start)}</small>
                </div>
              </article>
            ))}
            <article className="ev-sp ev-sp-next reveal">
              <div className="ev-sp-ph q" aria-hidden="true">?</div>
              <div className="ev-sp-bd">
                <span className="ev-sp-role">Next guest</span>
                <h3>Announced soon</h3>
                <p>Register now and you’ll be first to know who’s in the chair.</p>
                <a className="btn btn-primary" href="#register" data-ev={next.id}>Save a seat <span className="arr">→</span></a>
              </div>
            </article>
          </div>

          <div className="ev-hosts reveal">
            <div className="ev-hosts-h"><b>Meet DISCOVER’s leadership</b><span>Volunteer leaders from our partner companies who guide DISCOVER. <a href="/about#leaders" style={{ color: 'var(--blue)' }}>More about our leadership →</a></span></div>
            <div className="ev-hosts-row">
              {LEADERS.map((l) => (
                <div key={l.name} className="ev-host"><img src={l.photo} alt="" /><b>{l.name}</b><span>{l.title ? `${l.title} · ` : ''}{l.org}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 · Why attend + how a chat works */}
      <section className="ev-why mist">
        <div className="wrap">
          <div className="sec-head reveal">
            <div><div className="tag">Why people come back</div><h2>One hour that can change your next move.</h2></div>
            <p>A mentor, a next role, the nerve to ask for it: it often starts with one conversation in a room like this.</p>
          </div>
          <div className="ev-why-grid">
            <div className="ev-why-c reveal"><i>01</i><h3>Real answers, not a keynote</h3><p>Half of every chat is live Q&amp;A. Ask the question you can’t ask your own boss.</p></div>
            <div className="ev-why-c reveal"><i>02</i><h3>Leaders you can’t cold-email</h3><p>CEOs and VPs from Lazard, J&amp;J, Pfizer, Merck and Walmart, in one place, on your screen.</p></div>
            <div className="ev-why-c reveal"><i>03</i><h3>A network that lasts</h3><p>Chats lead to the Summit, the Gala and a cross-industry community you’ll know for years.</p></div>
          </div>
          <ol className="ev-steps reveal">
            <li><b>Register free</b><span>Takes 30 seconds. Add your question for the speaker.</span></li>
            <li><b>Get the link</b><span>We email your joining link and a calendar invite.</span></li>
            <li><b>Join live</b><span>60 minutes: conversation, then open Q&amp;A.</span></li>
            <li><b>Keep the takeaways</b><span>Members get the replay and a one-page summary.</span></li>
          </ol>
        </div>
      </section>

      {/* 04 · Calendar */}
      <section id="calendar" className="ev-cal-sec">
        <div className="wrap">
          <div className="sec-head reveal">
            <div><div className="tag">Calendar</div><h2>What’s coming up.</h2></div>
            <p>Webinars are free and open to everyone. In-person events have member pricing.</p>
          </div>
          <EventList />
        </div>
      </section>

      {/* 05 · Replay library */}
      <section className="ev-replays mist">
        <div className="wrap">
          <div className="sec-head reveal">
            <div><div className="tag">Replay library</div><h2>Missed one? Catch up.</h2></div>
            <p>Every past chat is saved for members, with the key takeaways in one page.</p>
          </div>
          <div className="cards ev-rep-cards">
            {PAST.map((p, i) => (
              <div key={p.id} className="card reveal">
                <div className="img"><img src={i === 0 ? '/assets/img/DISCOVER_Ridgwell_Chat_Series.png' : '/assets/img/Dapo_Ajayi.png'} alt={`Career Chat with ${p.speaker!.name}`} /><span className="ev-play" aria-hidden="true">▶</span></div>
                <div className="bd">
                  <div className="k">{fmtDate(p.start).toUpperCase()} · REPLAY</div>
                  <h4>{p.title}</h4>
                  <p>{p.speaker!.name}, {p.speaker!.title} at {p.speaker!.org}. {p.blurb}</p>
                  <a className="ev-link" href={`mailto:info@discover-org.us?subject=${encodeURIComponent(`Replay request: ${p.title}`)}`}>Request the replay →</a>
                </div>
              </div>
            ))}
            <div className="card reveal ev-member">
              <div className="bd">
                <div className="k">MEMBERS</div>
                <h4>Every replay, every takeaway</h4>
                <p>Community membership unlocks the full replay library, the member directory and member pricing on every in-person event.</p>
                <div className="ev-price"><b>$99</b><span>/ year</span></div>
                <a className="btn btn-primary" href="mailto:info@discover-org.us?subject=Community%20membership">Become a member <span className="arr">→</span></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 · Register */}
      <section id="register" className="ev-reg dark">
        <div className="wrap ev-reg-grid">
          <div className="ev-reg-copy">
            <div className="tag">Register</div>
            <h2>Save your seat. It’s free.</h2>
            <p className="lead">Register now and we’ll send the joining link, a calendar invite and the speaker reveal.</p>
            <ul className="ev-ticks">
              <li>Live with a senior supply chain executive</li>
              <li>Ask your own question</li>
              <li>Open to students, professionals and leaders</li>
            </ul>
            <figure className="ev-quote">
              <blockquote>“Honest conversations with VPs, not just small talk.”</blockquote>
              <figcaption>Manager, at their first DISCOVER Summit</figcaption>
            </figure>
          </div>
          <div className="ev-reg-card"><RegisterForm /></div>
        </div>
      </section>

      {/* 07 · More ways in */}
      <section className="ev-more">
        <div className="wrap ev-more-grid">
          <Link href="/summit" className="ev-more-c big reveal">
            <img src="/assets/img/IMG_2540.jpg" alt="" />
            <div><span className="tag">2027 · Date and venue coming soon</span><h3>DISCOVER Summit 2027</h3><p>Two days, 100+ leaders, the career fair and the Gala.</p><span className="btn btn-white">Get your pass <span className="arr">→</span></span></div>
          </Link>
          <a href="mailto:info@discover-org.us?subject=Host%20a%20Career%20Chat" className="ev-more-c reveal">
            <span className="tag">For companies</span><h3>Host a Career Chat</h3><p>Put one of your leaders in the chair and your brand in front of tomorrow’s supply chain talent.</p><b>Talk to us →</b>
          </a>
          <a href="mailto:info@discover-org.us?subject=Speaker%20suggestion" className="ev-more-c reveal">
            <span className="tag">For everyone</span><h3>Suggest a speaker or topic</h3><p>Who do you want to hear from? Tell us and we’ll try to get them.</p><b>Send a suggestion →</b>
          </a>
        </div>
      </section>

      {/* 08 · FAQ */}
      <section className="ev-faq mist">
        <div className="wrap ev-faq-grid">
          <div><div className="tag">FAQ</div><h2>Good to know.</h2></div>
          <div className="faq">
            <details open><summary>Do I need to be a member to join a Career Chat?</summary><p>No. Live webinars are free and open to everyone. Membership adds the replay library, takeaways and member pricing on in-person events.</p></details>
            <details><summary>How do I get the joining link?</summary><p>Register on this page. We email your link and a calendar invite before the session.</p></details>
            <details><summary>Can I ask the speaker a question?</summary><p>Yes. Add it when you register or ask live: half of every chat is open Q&amp;A.</p></details>
            <details><summary>Will there be a recording?</summary><p>Members get the full replay and a one-page summary. Non-members can request a replay by email.</p></details>
            <details><summary>My company wants to host or sponsor a chat.</summary><p>Wonderful. Email <a href="mailto:info@discover-org.us?subject=Host%20a%20Career%20Chat">info@discover-org.us</a> and we’ll send the options.</p></details>
          </div>
        </div>
      </section>

      <StickyRegister />
    </div>
  );
}
