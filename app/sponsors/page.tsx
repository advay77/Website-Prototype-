import type { Metadata } from 'next';
import { PageChrome } from '@/components/PageChrome';
import { SponsorOptions } from '@/components/sponsors/SponsorOptions';
import './sponsors.css';
import './phone.css';

export const metadata: Metadata = {
  title: 'Sponsor DISCOVER · Partner with the supply chain leadership network',
  description: 'Hershey, J&J, Pfizer, Merck, Walmart, BCG, EY and more have sponsored the DISCOVER Summit since 2018. See why, download the sponsorship brochure and join them.',
};

export default function SponsorsPage() {
  return (
    <PageChrome page="co">
      <SponsorOptions>
      <section id="tiers">
        <div className="wrap">
          <div className="sec-head reveal">
            <div><div className="tag">Partnership tiers</div><h2>Choose your level of impact.</h2></div>
            <p>Every tier includes event branding and a year of recognition. Not sure which fits? We'll build a package around your goals.</p>
          </div>
          <div className="tiers-wrap reveal">
          <table className="tiers">
            <thead><tr>
              <th style={{ textAlign: 'left', verticalAlign: 'bottom' }}><span style={{ fontFamily: 'var(--mono)', fontSize: '.74rem', color: 'var(--muted)', fontWeight: '500' }}>BENEFITS</span></th>
              <th><span className="nm">Corporate</span><span className="pr">$3,000 / yr</span></th>
              <th><span className="nm">Advocate</span><span className="pr">$5K – $25K</span></th>
              <th><span className="nm">Champion</span><span className="pr">$25K – $50K</span></th>
              <th><span className="nm">Guardian</span><span className="pr">$50K+</span></th>
              <th className="host"><span className="nm">Summit Host</span><span className="pr">By application</span></th>
            </tr></thead>
            <tbody>
              <tr><td>Full Summit registrations</td><td>1</td><td>2</td><td>4</td><td>6</td><td className="host">10+</td></tr>
              <tr><td>Logo and signage in event promotions</td><td className="n">—</td><td className="y">✓</td><td className="y">✓</td><td className="y">✓</td><td className="host y">Presenting</td></tr>
              <tr><td>Exhibit table</td><td className="y">✓</td><td className="n">—</td><td className="n">—</td><td className="y">✓</td><td className="host y">✓</td></tr>
              <tr><td>Lead executive coaching session</td><td className="n">—</td><td className="y">✓</td><td className="y">✓</td><td className="y">✓</td><td className="host y">✓</td></tr>
              <tr><td>Diverse Talent Network access</td><td className="n">—</td><td className="y">✓</td><td className="y">✓</td><td className="y">✓</td><td className="host y">✓</td></tr>
              <tr><td>Social media recognition</td><td className="n">—</td><td className="n">—</td><td className="y">✓</td><td className="y">✓</td><td className="host y">✓</td></tr>
              <tr><td>Company showcase at the career fair</td><td className="n">—</td><td className="n">—</td><td className="y">✓</td><td className="y">✓</td><td className="host y">✓</td></tr>
              <tr><td>Panel seat</td><td className="n">—</td><td className="n">—</td><td className="y">✓</td><td className="y">✓</td><td className="host y">✓</td></tr>
              <tr><td>Seat on the Advisory Council and Board</td><td className="n">—</td><td className="n">—</td><td className="y">✓</td><td className="y">✓</td><td className="host y">✓</td></tr>
              <tr><td>Keynote speaking opportunity</td><td className="n">—</td><td className="n">—</td><td className="n">—</td><td className="y">✓</td><td className="host y">Opening keynote</td></tr>
              <tr><td>Co-design the Summit at your venue</td><td className="n">—</td><td className="n">—</td><td className="n">—</td><td className="n">—</td><td className="host y">✓</td></tr>
              <tr><td></td><td><a className="btn btn-ghost" style={{ padding: '10px 16px', fontSize: '.85rem' }} href="#join">Join</a></td><td><a className="btn btn-ghost" style={{ padding: '10px 16px', fontSize: '.85rem' }} href="#join">Enquire</a></td><td><a className="btn btn-ghost" style={{ padding: '10px 16px', fontSize: '.85rem' }} href="#join">Enquire</a></td><td><a className="btn btn-primary" style={{ padding: '10px 16px', fontSize: '.85rem' }} href="#join">Enquire</a></td><td className="host"><a className="btn btn-primary" style={{ padding: '10px 16px', fontSize: '.85rem' }} href="#host">Apply</a></td></tr>
            </tbody>
          </table>
          </div>
        </div>
      </section>

      <section className="mist" id="host">
        <div className="wrap split">
          <div className="media reveal"><img src="/assets/img/DSC00270-scaled.jpg" alt="DISCOVER Gala dinner" /></div>
          <div className="reveal">
            <div className="tag">Summit Host Partner</div>
            <h2>Host the Summit. Own the moment.</h2>
            <p className="lead" style={{ marginTop: '18px' }}>Our flagship partnership. Bring 100+ supply chain leaders to your venue, co-design the agenda and open the Summit as presenting partner.</p>
            <ul className="checks">
              <li><i>01</i><div><b>"DISCOVER Summit, presented by you"</b><span>Presenting credit on every page, badge, screen and post.</span></div></li>
              <li><i>02</i><div><b>Your leaders open the stage</b><span>Opening keynote plus a curated panel on your priority topic.</span></div></li>
              <li><i>03</i><div><b>A legacy, not a logo</b><span>Joins the line of host partners, including Pfizer (2024).</span></div></li>
            </ul>
            <a className="btn btn-primary" href="#join">Apply to host 2028 <span className="arr">→</span></a>
          </div>
        </div>
      </section>
      </SponsorOptions>
    </PageChrome>
  );
}
