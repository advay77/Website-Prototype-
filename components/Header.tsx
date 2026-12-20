'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { NAV, HIDDEN_NAV, SUMMIT_WHEN, MEMBER_LOGIN_URL } from '@/lib/site';

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <>
      <div className="announce">
        <b>DISCOVER Summit 2027</b> · 11th annual · {SUMMIT_WHEN}
        <Link href="/summit">Learn more</Link>
      </div>
      <header className={`site${open ? ' open' : ''}`}>
        <div className="wrap">
          <Link className="logo" href="/" aria-label="DISCOVER home">
            <img src="/assets/img/discover-logo.png" alt="DISCOVER Supply Chain" />
          </Link>
          <nav className="main">
            {NAV.filter(([, , key]) => !HIDDEN_NAV.includes(key)).map(([href, label]) => (
              <Link key={href} href={href} className={path === href ? 'active' : ''}>
                {label}
              </Link>
            ))}
            <a className="nav-login" href={MEMBER_LOGIN_URL} target="_blank" rel="noopener">Member login</a>
            <Link className="btn btn-primary nav-cta" href="/summit#tickets">Get Summit pass →</Link>
          </nav>
          <div className="head-cta">
            <a className="login" href={MEMBER_LOGIN_URL} target="_blank" rel="noopener">Member login</a>
            <Link className="btn btn-primary" href="/summit#tickets">
              Get Summit pass <span className="arr">→</span>
            </Link>
            <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
