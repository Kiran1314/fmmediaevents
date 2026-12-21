import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import { fullServicesList, siteConfig } from '@/data/siteData';

export const metadata = {
  title: 'Video Production Services | Motion Graphics, Editing & Distribution',
  description:
    'Explore end-to-end video production services including scriptwriting, motion graphics, commercial cinematography, color grading, and video hosting.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Our Services | Videograph',
    description:
      'Scriptwriting, motion graphics, commercial filming, video hosting, and multi-channel distribution.',
    url: '/services',
    images: ['/img/calltos-bg.jpg'],
  },
};

const partnerLogos = [
  '/img/logo/logo-1.png',
  '/img/logo/logo-2.png',
  '/img/logo/logo-3.png',
  '/img/logo/logo-4.png',
  '/img/logo/logo-5.png',
  '/img/logo/logo-6.png',
];

export default function ServicesPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${siteConfig.name} Video Production Services`,
    itemListElement: fullServicesList.map((srv, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Service',
        name: srv.title,
        description: srv.description,
        provider: {
          '@type': 'Organization',
          name: siteConfig.legalName,
        },
      },
    })),
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <Breadcrumb title="Our Services" currentLabel="Services" />

      {/* Services Grid */}
      <section className="services-page spad">
        <div className="container">
          <div className="row">
            {fullServicesList.map((srv, idx) => (
              <div key={idx} className="col-lg-4 col-md-6 col-sm-6">
                <div className="services__item">
                  <div className="services__item__icon">
                    <img src={srv.icon} alt={`${srv.title} icon`} width={36} height={36} />
                  </div>
                  <h4>{srv.title}</h4>
                  <p>{srv.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="callto sp__callto">
        <div className="container">
          <div
            className="callto__services spad set-bg"
            style={{ backgroundImage: 'url(/img/calltos-bg.jpg)' }}
          >
            <div className="row d-flex justify-content-center">
              <div className="col-lg-10 text-center">
                <div className="callto__text">
                  <h2>CREATE AWESOME VIDEOS WITH WIDEO’S POWERFUL FEATURES</h2>
                  <p>
                    Videograph combines all the creative and technical expertise you need to produce
                    high-converting videos and presentations.
                  </p>
                  <Link href="/contact">Start your stories</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Logos */}
      <div className="logo spad">
        <div className="container">
          <div className="row align-items-center text-center">
            {partnerLogos.map((logoSrc, idx) => (
              <div key={idx} className="col-lg-2 col-md-4 col-6 mb-4">
                <span className="logo__item d-inline-block">
                  <img src={logoSrc} alt={`Client Studio Partner ${idx + 1}`} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
