'use client';

import { useState } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/data/siteData';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="row">
            <div className="col-lg-6 col-md-6">
              <div className="footer__top__logo">
                <Link href="/" aria-label={`${siteConfig.name} Home`}>
                  <img src="/img/logo.png" alt={`${siteConfig.name} Logo`} width={167} height={30} />
                </Link>
              </div>
            </div>
            <div className="col-lg-6 col-md-6">
              <div className="footer__top__social">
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

        <div className="footer__option">
          <div className="row">
            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="footer__option__item">
                <h5>About us</h5>
                <p>
                  Formed in 2006 by Matt Hobbs and Cael Jones, Videograph is an award-winning, full-service
                  production company specializing in commercial and broadcast video storytelling.
                </p>
                <Link href="/about" className="read__more">
                  Read more <span className="arrow_right" />
                </Link>
              </div>
            </div>
            <div className="col-lg-2 col-md-3 col-sm-3">
              <div className="footer__option__item">
                <h5>Who we are</h5>
                <ul>
                  <li>
                    <Link href="/about">Team</Link>
                  </li>
                  <li>
                    <Link href="/about">Careers</Link>
                  </li>
                  <li>
                    <Link href="/contact">Contact us</Link>
                  </li>
                  <li>
                    <Link href="/contact">Locations</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-2 col-md-3 col-sm-3">
              <div className="footer__option__item">
                <h5>Our work</h5>
                <ul>
                  <li>
                    <Link href="/portfolio">Feature</Link>
                  </li>
                  <li>
                    <Link href="/portfolio">Latest</Link>
                  </li>
                  <li>
                    <Link href="/blog">Browse Archive</Link>
                  </li>
                  <li>
                    <Link href="/services">Video for web</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-4 col-md-12">
              <div className="footer__option__item">
                <h5>Newsletter</h5>
                <p>Subscribe for production insights, behind-the-scenes reels, and studio updates.</p>
                <form onSubmit={handleSubscribe}>
                  <input
                    type="email"
                    placeholder="Email"
                    aria-label="Email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    required
                  />
                  <button type="submit" aria-label="Subscribe">
                    <i className="fa fa-send" aria-hidden="true" />
                  </button>
                </form>
                {subscribed && <p className="vg-form-status">Thank you for subscribing to our newsletter.</p>}
              </div>
            </div>
          </div>
        </div>

        <div className="footer__copyright">
          <div className="row">
            <div className="col-lg-12 text-center">
              <p className="footer__copyright__text">
                Copyright &copy; {new Date().getFullYear()} All rights reserved | {siteConfig.name} Production Studio
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
