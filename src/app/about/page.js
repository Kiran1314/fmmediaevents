import Breadcrumb from '@/components/Breadcrumb';
import CounterSection from '@/components/CounterSection';
import TeamSection from '@/components/TeamSection';
import { productionApproach, siteConfig } from '@/data/siteData';

export const metadata = {
  title: 'About FM Media | UAE Videographer',
  description:
    'Meet FM Media: a professional videographer with nearly a decade of experience filming events, businesses, and brands in the UAE.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About FM Media',
    description:
      'Professional videography in the UAE, from clear production planning to a polished final film.',
    url: '/about',
    images: ['/img/about/about-1.jpg'],
  },
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumb title="About us" currentLabel="About" />

      {/* About Section */}
      <section className="about spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="about__pic">
                <div className="row">
                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <div
                      className="about__pic__item about__pic__item--large set-bg"
                      style={{ backgroundImage: 'url(/img/about/about-1.jpg)' }}
                      role="img"
                      aria-label="Professional videographer filming on location"
                    />
                  </div>
                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <div className="row">
                      <div className="col-lg-12">
                        <div
                          className="about__pic__item set-bg"
                          style={{ backgroundImage: 'url(/img/about/about-2.jpg)' }}
                          role="img"
                          aria-label="Studio editing suite"
                        />
                      </div>
                      <div className="col-lg-12">
                        <div
                          className="about__pic__item set-bg"
                          style={{ backgroundImage: 'url(/img/about/about-3.jpg)' }}
                          role="img"
                          aria-label="Commercial filming equipment"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="about__text">
                <div className="section-title">
                  <span>About FM Media</span>
                  <h2>A considered approach to every frame</h2>
                </div>
                <div className="row">
                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <div className="services__item">
                      <div className="services__item__icon">
                        <img src="/img/icons/si-3.png" alt="" aria-hidden="true" width={36} height={36} />
                      </div>
                      <h4>Nearly a decade in the UAE</h4>
                      <p>Practical experience across events, corporate projects, and brand films.</p>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <div className="services__item">
                      <div className="services__item__icon">
                        <img src="/img/icons/si-4.png" alt="" aria-hidden="true" width={36} height={36} />
                      </div>
                      <h4>One clear process</h4>
                      <p>Plan the shoot, capture what matters, and shape it into a finished film.</p>
                    </div>
                  </div>
                </div>
                <div className="about__text__desc">
                  <p>
                    {siteConfig.name} is built around professional, story-led videography in the UAE.
                    With nearly 10 years of experience, each project gets a thoughtful plan, attentive
                    filming, and a polished edit suited to its purpose.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Production Approach */}
      <section
        className="testimonial spad set-bg"
        style={{ backgroundImage: 'url(/img/testimonial-bg.jpg)' }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title center-title">
                <span>From brief to final cut</span>
                <h2>A straightforward production process</h2>
              </div>
            </div>
          </div>
          <div className="row">
            {productionApproach.map((item) => (
              <div key={item.title} className="col-lg-4 col-md-6">
                <div className="testimonial__item">
                  <div className="testimonial__text">
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CounterSection />
      <TeamSection />
    </>
  );
}
