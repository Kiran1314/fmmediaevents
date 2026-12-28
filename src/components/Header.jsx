'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/data/siteData';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Insights' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-2 col-6">
            <div className="header__logo">
              <Link href="/" aria-label={`${siteConfig.name} Home`}>
                <img src="/img/fmedia-main-logo.png" alt={`${siteConfig.name} Logo`} width={68} height={64} />
              </Link>
            </div>
          </div>
          <div className="col-lg-10 col-6">
            <button
              type="button"
              className="vg-mobile-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu-wrap"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span>{mobileOpen ? 'Close' : 'Menu'}</span>
              <i className={`fa ${mobileOpen ? 'fa-times' : 'fa-bars'}`} aria-hidden="true" />
            </button>

            <div className="header__nav__option">
              <nav className="header__nav__menu" aria-label="Main Navigation">
                <ul>
                  {navLinks.map((item) => (
                    <li key={item.label} className={isActive(item.href) ? 'active' : ''}>
                      <Link href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

            </div>
          </div>
        </div>

        <div id="mobile-menu-wrap">
          {mobileOpen && (
            <nav className="vg-mobile-drawer" aria-label="Mobile Navigation">
              <ul>
                {navLinks.map((item) => (
                  <li key={item.label} className={isActive(item.href) ? 'active' : ''}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? 'page' : undefined}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
