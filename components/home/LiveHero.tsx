/**
 * The homepage hero (Summit film, "Connect. Learn. Grow.", stats). Shared by the
 * live homepage and every homepage option so they all open the same way.
 */
export function LiveHero() {
  return (
    <section className="hero hero-video">
      {/* Background film: one slow 3D move from the back of the Summit hall to the stage. */}
      <video className="hero-bg" autoPlay muted loop playsInline preload="auto" poster="/assets/video/hero-poster.jpg" aria-hidden="true">
        <source src="/assets/video/hero.webm" type="video/webm" />
        <source src="/assets/video/hero.mp4" type="video/mp4" />
      </video>
      <div className="hero-shade" aria-hidden="true"></div>
      <div className="wrap">
        <div className="grid">
          <div>
            <div className="tag">Cross-industry supply chain network · Since 2017</div>
            <h1>Connect. Learn. <em>Grow.</em></h1>
            <p className="lead">Great leaders don't grow alone. DISCOVER creates a community where supply chain professionals connect across industries, learn from one another, and grow into the leaders of tomorrow.</p>
            <div className="ctas">
              <a className="btn btn-primary" href="/professionals">I'm a professional <span className="arr">→</span></a>
              <a className="btn btn-ghost" href="/sponsors">I represent a company <span className="arr">→</span></a>
            </div>
          </div>
          <div className="hero-side">
            <div className="chip">
              <div className="k">NEXT STOP</div>
              <div className="v">DISCOVER Summit 2027 · 11th annual</div>
              <div className="route">2027 <i></i> DATE TBA</div>
            </div>
          </div>
        </div>
        <div className="stats">
          <div><small>01 · TRACK RECORD</small><b>10<sup>yrs</sup></b><span>of Summits, chats and community</span></div>
          <div><small>02 · IN THE ROOM</small><b>100<sup>+</sup></b><span>supply chain leaders every Summit</span></div>
          <div><small>03 · NETWORK</small><b>25<sup>+</sup></b><span>partner companies and universities</span></div>
          <div><small>04 · YEAR-ROUND</small><b>20<sup>+</sup></b><span>executive Career Development Chats</span></div>
        </div>
      </div>
    </section>
  );
}
