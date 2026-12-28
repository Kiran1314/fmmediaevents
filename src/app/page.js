import Link from 'next/link';
import HeroSlider from '@/components/HeroSlider';
import WorkGallery from '@/components/WorkGallery';
import CounterSection from '@/components/CounterSection';
import TeamSection from '@/components/TeamSection';
import LatestBlogSection from '@/components/LatestBlogSection';
import { coreServices } from '@/data/siteData';

export const metadata = {
  title: 'FM Media | UAE Videographer & Video Production',
  description:
    'Professional event, corporate, and brand videography across the UAE, with nearly a decade of experience from filming through final edit.',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSlider />

      {/* Services Section */}
      <section className="services spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className="services__title">
                <div className="section-title">
                  <span>Videography & production</span>
                  <h2>Video that tells your story</h2>
                </div>
                <p>
                  From the first conversation to the final edit, get thoughtful video production shaped
                  around your audience, message, and location in the UAE.
                </p>
                <Link href="/services" className="primary-btn">
                  View all services
                </Link>
              </div>
            </div>
            <div className="col-lg-8">
              <div className="row">
                {coreServices.map((service) => (
                  <div key={service.id} className="col-lg-6 col-md-6 col-sm-6">
                    <div className="services__item">
                      <div className="services__item__icon">
                        <img src={service.icon} alt={`${service.title} icon`} width={36} height={36} />
                      </div>
                      <h4>{service.title}</h4>
                      <p>{service.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <WorkGallery />
      <CounterSection />
      <TeamSection />
      <LatestBlogSection />

      {/* Call To Action Section */}
      <section
        className="callto spad set-bg"
        style={{ backgroundImage: 'url(/img/callto-bg.jpg)' }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="callto__text">
                <h2>Give your next project a story worth watching.</h2>
                <p>Professional videography in the UAE, backed by nearly a decade of experience.</p>
                <Link href="/contact">Tell us about your project</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
