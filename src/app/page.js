import Link from 'next/link';
import HeroSlider from '@/components/HeroSlider';
import WorkGallery from '@/components/WorkGallery';
import CounterSection from '@/components/CounterSection';
import TeamSection from '@/components/TeamSection';
import LatestBlogSection from '@/components/LatestBlogSection';
import { coreServices } from '@/data/siteData';

export const metadata = {
  title: 'Videograph | Videographer Portfolio & Full-Service Video Production',
  description:
    'Award-winning video production studio offering motion graphics, scriptwriting, video editing, commercial filming, and digital video distribution.',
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
                  <span>Our services</span>
                  <h2>What We do?</h2>
                </div>
                <p>
                  If you hire a videographer of our team you will get a video professional to make a custom
                  video for your business and, once the project is over.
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
                <h2>Fresh Ideas, Fresh Moments Giving Wings to your Stories.</h2>
                <p>INC5000, Best places to work 2019</p>
                <Link href="/contact">Start your stories</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
