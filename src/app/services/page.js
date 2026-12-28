import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import { fullServicesList, siteConfig } from '@/data/siteData';

export const metadata = {
  title: 'Videography Services in the UAE | FM Media',
  description:
    'Explore event, corporate, brand, interview, and social video services from an experienced UAE videographer.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Videography Services | FM Media',
    description: 'Professional video production for events, businesses, and brands across the UAE.',
    url: '/services',
    images: ['/img/calltos-bg.jpg'],
  },
};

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
                  <h2>Make your next video project feel clear from the start.</h2>
                  <p>
                    Share your brief, audience, and timeline. We’ll shape a practical production plan
                    and create a finished film that fits how you want to use it.
                  </p>
                  <Link href="/contact">Discuss your project</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
