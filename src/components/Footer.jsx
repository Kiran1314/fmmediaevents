import Link from 'next/link';
import { siteConfig } from '@/data/siteData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="row">
            <div className="col-lg-12">
              <div className="footer__top__logo">
                <Link href="/" aria-label={`${siteConfig.name} Home`}>
                  <img src="/img/fmedia-main-logo.png" alt={`${siteConfig.name} Logo`} width={68} height={64} />
                </Link>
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
                  Professional videography for events, businesses, and brands in the UAE, backed by nearly
                  a decade of experience.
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
                  <li><Link href="/about">About FM Media</Link></li>
                  <li><Link href="/services">How we work</Link></li>
                  <li>
                    <Link href="/contact">Contact us</Link>
                  </li>
                  <li>
                    <Link href="/portfolio">Portfolio</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-2 col-md-3 col-sm-3">
              <div className="footer__option__item">
                <h5>Our work</h5>
                <ul>
                  <li>
                    <Link href="/portfolio">Event films</Link>
                  </li>
                  <li>
                    <Link href="/portfolio">Corporate videos</Link>
                  </li>
                  <li>
                    <Link href="/blog">Video insights</Link>
                  </li>
                  <li>
                    <Link href="/services">All services</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-4 col-md-12">
              <div className="footer__option__item">
                <h5>Have a project in mind?</h5>
                <p>Tell us what you want to film, where it will happen, and how you plan to use the finished video.</p>
                <Link href="/contact" className="read__more">
                  Start a conversation <span className="arrow_right" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__copyright">
          <div className="row">
            <div className="col-lg-12 text-center">
              <p className="footer__copyright__text">
                Copyright &copy; {new Date().getFullYear()} All rights reserved | {siteConfig.name} Videography
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
