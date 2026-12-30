import Link from 'next/link';
import { LINKEDIN_URL } from '@/lib/site';
import './footer.css';

export function Footer() {
  return (
    <footer className="site">
      <div className="wrap">
        <div className="top">
          <div>
            <span className="logo-box"><img src="/assets/img/discover-logo.png" alt="DISCOVER" /></span>
            <p className="foot-about">A not-for-profit, cross-industry network building the next generation of supply chain leaders. Since 2017.</p>
            <a className="foot-social" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="DISCOVER on LinkedIn">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM3 9h4v12H3zM9.5 9h3.8v1.7h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.5c0-1.31-.02-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9V21h-4z" /></svg>
              <span>Follow us on LinkedIn</span>
            </a>
            <div className="foot-contact">
              <a href="mailto:info@discover-org.us">Email us</a>
              <a href="tel:+18003801408">Call 800-380-1408</a>
            </div>
          </div>
          <div><h5>For professionals</h5><ul><li><Link href="/professionals">Membership</Link></li><li><Link href="/events">Events &amp; Career Chats</Link></li><li><Link href="/professionals#employer">Employer letter</Link></li><li><Link href="/summit">Summit 2027</Link></li></ul></div>
          <div><h5>For companies</h5><ul><li><Link href="/sponsors">Why sponsor</Link></li><li><Link href="/sponsors#tiers">Sponsorship tiers</Link></li><li><Link href="/sponsors#prospectus">Download prospectus</Link></li><li><Link href="/sponsors#host">Host the Summit</Link></li></ul></div>
          <div className="foot-org"><h5>DISCOVER</h5><ul><li><Link href="/about">Our story</Link></li><li><Link href="/about#leaders">Leadership</Link></li><li><Link href="/contact">Contact us</Link></li><li className="foot-dup"><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a></li><li className="foot-dup"><a href="mailto:info@discover-org.us">info@discover-org.us</a></li><li className="foot-dup"><a href="tel:+18003801408">800-380-1408</a></li></ul></div>
        </div>
        <div className="bot"><span>© {new Date().getFullYear()} DISCOVER Supply Chain · A not-for-profit organization</span><span>Privacy · Terms · Accessibility</span></div>
      </div>
    </footer>
  );
}
