import Breadcrumb from '@/components/Breadcrumb';
import ContactForm from '@/components/ContactForm';
import { siteConfig } from '@/data/siteData';

export const metadata = {
  title: 'Contact Us | Request a Video Production Quote',
  description:
    'Get in touch with Videograph Production Studio for commercial video quotes, motion graphics inquiries, and filming schedules.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Us | Videograph',
    description: 'Reach out to our production team in Los Angeles or send a project inquiry online.',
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
                  <h4>Address</h4>
                  <p>{siteConfig.address.street}</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="contact__widget__item">
                <div className="contact__widget__item__icon">
                  <i className="fa fa-phone" aria-hidden="true" />
                </div>
                <div className="contact__widget__item__text">
                  <h4>Hotline</h4>
                  <p>{siteConfig.phones.join(' • ')}</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="contact__widget__item">
                <div className="contact__widget__item__icon">
                  <i className="fa fa-envelope" aria-hidden="true" />
                </div>
                <div className="contact__widget__item__text">
                  <h4>Email</h4>
                  <p>{siteConfig.email}</p>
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
              <div className="contact__map">
                <iframe
                  title="Studio Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387190.2798902705!2d-74.25986790365917!3d40.697670067823786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sbd!4v1596152431947!5m2!1sen!2sbd"
                  height="450"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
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
