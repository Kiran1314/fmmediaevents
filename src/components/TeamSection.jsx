import Link from 'next/link';
import { teamMembers, siteConfig } from '@/data/siteData';

export default function TeamSection() {
  return (
    <section
      className="team spad set-bg"
      style={{ backgroundImage: 'url(/img/team-bg.jpg)' }}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-title team__title">
              <span>Nice to meet</span>
              <h2>OUR Team</h2>
            </div>
          </div>
        </div>
        <div className="row">
          {teamMembers.map((member) => (
            <div key={member.name} className="col-lg-3 col-md-6 col-sm-6 p-0">
              <div
                className={`team__item ${member.modifier} set-bg`}
                style={{ backgroundImage: `url(${member.image})` }}
              >
                <div className="team__item__text">
                  <h4>{member.name}</h4>
                  <p>{member.role}</p>
                  <div className="team__item__social">
                    <a href={siteConfig.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} Facebook`}>
                      <i className="fa fa-facebook" aria-hidden="true" />
                    </a>
                    <a href={siteConfig.socials.twitter} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} Twitter`}>
                      <i className="fa fa-twitter" aria-hidden="true" />
                    </a>
                    <a href={siteConfig.socials.dribbble} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} Dribbble`}>
                      <i className="fa fa-dribbble" aria-hidden="true" />
                    </a>
                    <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} Instagram`}>
                      <i className="fa fa-instagram" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className="col-lg-12 p-0">
            <div className="team__btn">
              <Link href="/about" className="primary-btn">
                Meet Our Team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
