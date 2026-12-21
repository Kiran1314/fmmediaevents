import Breadcrumb from '@/components/Breadcrumb';
import CounterSection from '@/components/CounterSection';
import TeamSection from '@/components/TeamSection';
import { testimonials } from '@/data/siteData';

export const metadata = {
  title: 'About Us | Award-Winning Video Production Studio',
  description:
    'Formed in 2006 by Matt Hobbs and Cael Jones, Videograph is a full-service production company specializing in commercial, broadcast, tourism, and action sport video.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Us | Videograph',
    description:
      'Learn about our full-service video production studio, creative team, and client success stories.',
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
                      aria-label="Videograph camera crew on set"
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
                  <span>About videograph</span>
                  <h2>Who we are?</h2>
                </div>
                <div className="row">
                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <div className="services__item">
                      <div className="services__item__icon">
                        <img src="/img/icons/si-3.png" alt="Video distribution icon" width={36} height={36} />
                      </div>
                      <h4>Video distribution</h4>
                      <p>Whether you’re halfway through the editing process, or you.</p>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <div className="services__item">
                      <div className="services__item__icon">
                        <img src="/img/icons/si-4.png" alt="Video hosting icon" width={36} height={36} />
                      </div>
                      <h4>Video hosting</h4>
                      <p>Whether you’re halfway through the editing process, or you.</p>
                    </div>
                  </div>
                </div>
                <div className="about__text__desc">
                  <p>
                    Formed in 2006 by Matt Hobbs and Cael Jones, Videograph is an award-winning, full-service
                    production company specializing in commercial, broadcast, tourism &amp; action sport video
                    production services.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section
        className="testimonial spad set-bg"
        style={{ backgroundImage: 'url(/img/testimonial-bg.jpg)' }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title center-title">
                <span>Loved By Clients</span>
                <h2>What clients say?</h2>
              </div>
            </div>
          </div>
          <div className="row">
            {testimonials.slice(0, 3).map((item, idx) => (
              <div key={idx} className="col-lg-4 col-md-6">
                <div className="testimonial__item">
                  <div className="testimonial__text">
                    <p>{item.text}</p>
                  </div>
                  <div className="testimonial__author">
                    <div className="testimonial__author__pic">
                      <img src={item.avatar} alt={item.author} width={50} height={50} />
                    </div>
                    <div className="testimonial__author__text">
                      <h5>{item.author}</h5>
                      <span>{item.role}</span>
                    </div>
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
