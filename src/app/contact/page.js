import Breadcrumb from '@/components/Breadcrumb';
import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Contact FM Media | Plan a UAE Video Project',
  description:
    'Share your project, location, and timeline to discuss event, corporate, or brand videography in the UAE.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact FM Media',
    description: 'Tell us about your video project and discuss the next steps with FM Media.',
    url: '/contact',
  },
};

export default function ContactPage() {
  return (
    <>
      <Breadcrumb title="Contact us" currentLabel="Contact" />

      {/* Contact Info Widgets */}
      <section className="contact-widget spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-6">
              <div className="contact__widget__item">
                <div className="contact__widget__item__icon">
                  <i className="fa fa-map-marker" aria-hidden="true" />
                </div>
                <div className="contact__widget__item__text">
                  <h4>Experience</h4>
                  <p>Nearly 10 years of videography in the UAE</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="contact__widget__item">
                <div className="contact__widget__item__icon">
                  <i className="fa fa-phone" aria-hidden="true" />
                </div>
                <div className="contact__widget__item__text">
                  <h4>Video services</h4>
                  <p>Events, corporate, and brand films</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="contact__widget__item">
                <div className="contact__widget__item__icon">
                  <i className="fa fa-envelope" aria-hidden="true" />
                </div>
                <div className="contact__widget__item__text">
                  <h4>Project enquiries</h4>
                  <p>Share your brief using the form below</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map & Contact Form */}
      <section className="contact spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-6">
              <div
                className="contact__map"
                role="region"
                aria-label="Project planning information"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '40px',
                  background: '#1a083d',
                  textAlign: 'center',
                }}
              >
                <div>
                  <h3>Let’s plan your video</h3>
                  <p>
                    Tell us what you want to capture, where the shoot will take place, and how you plan to use
                    the finished film.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
