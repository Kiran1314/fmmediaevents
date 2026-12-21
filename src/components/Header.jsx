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
  {
    href: '#',
    label: 'Pages',
    children: [
      { href: '/about', label: 'About' },
      { href: '/portfolio', label: 'Portfolio' },
      { href: '/blog', label: 'Blog' },
      { href: '/blog/what-makes-users-want-to-share-a-video-on-social-media', label: 'Blog Details' },
    ],
  },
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
                <img src="/img/logo.png" alt={`${siteConfig.name} Logo`} width={167} height={30} />
              </Link>
            </div>
          </div>
          <div className="col-lg-10 col-6">
            <button
              type="button"
              className="vg-mobile-toggle"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu-wrap"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span>MENU</span>
              <i className="fa fa-bars" aria-hidden="true" />
            </button>

            <div className="header__nav__option">
              <nav className="header__nav__menu" aria-label="Main Navigation">
                <ul>
                  {navLinks.map((item) => (
                    <li key={item.label} className={isActive(item.href) ? 'active' : ''}>
                      {item.href === '#' ? (
                        <a href="#pages" onClick={(e) => e.preventDefault()}>
                          {item.label}
                        </a>
                      ) : (
                        <Link href={item.href}>{item.label}</Link>
                      )}
                      {item.children && (
                        <ul className="dropdown">
                          {item.children.map((sub) => (
                            <li key={sub.label}>
                              <Link href={sub.href}>{sub.label}</Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="header__nav__social" aria-label="Social Media Links">
                <a href={siteConfig.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <i className="fa fa-facebook" aria-hidden="true" />
                </a>
                <a href={siteConfig.socials.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                  <i className="fa fa-twitter" aria-hidden="true" />
                </a>
                <a href={siteConfig.socials.dribbble} target="_blank" rel="noopener noreferrer" aria-label="Dribbble">
                  <i className="fa fa-dribbble" aria-hidden="true" />
                </a>
                <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <i className="fa fa-instagram" aria-hidden="true" />
                </a>
                <a href={siteConfig.socials.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                  <i className="fa fa-youtube-play" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div id="mobile-menu-wrap">
          {mobileOpen && (
            <nav className="vg-mobile-drawer" aria-label="Mobile Navigation">
              <ul>
                {navLinks.map((item) => (
                  <li key={item.label}>
                    {item.href === '#' ? (
                      <span style={{ color: '#00bfe7', fontFamily: 'var(--font-play), sans-serif', fontSize: '13px' }}>
                        {item.label}
                      </span>
                    ) : (
                      <Link href={item.href} onClick={() => setMobileOpen(false)}>
                        {item.label}
                      </Link>
                    )}
                    {item.children && (
                      <ul className="dropdown">
                        {item.children.map((sub) => (
                          <li key={sub.label}>
                            <Link href={sub.href} onClick={() => setMobileOpen(false)}>
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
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
