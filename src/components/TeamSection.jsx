import Link from 'next/link';
import { productionFocus } from '@/data/siteData';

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
              <span>Professional videography in the UAE</span>
              <h2>Experience across every stage</h2>
            </div>
          </div>
        </div>
        <div className="row">
          {productionFocus.map((member) => (
            <div key={member.name} className="col-lg-3 col-md-6 col-sm-6 p-0">
              <div
                className={`team__item ${member.modifier} set-bg`}
                style={{ backgroundImage: `url(${member.image})` }}
              >
                <div className="team__item__text">
                  <h4>{member.name}</h4>
                  <p>{member.role}</p>
                </div>
              </div>
            </div>
          ))}
          <div className="col-lg-12 p-0">
            <div className="team__btn">
              <Link href="/contact" className="primary-btn">
                Plan a video project
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
