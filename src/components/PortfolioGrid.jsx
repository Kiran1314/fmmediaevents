'use client';

import { useState } from 'react';
import { portfolioCategories, portfolioItems } from '@/data/siteData';
import VideoModal from './VideoModal';

export default function PortfolioGrid() {
  const [selectedCategory, setSelectedCategory] = useState('*');
  const [activeVideo, setActiveVideo] = useState(null);

  const filteredItems =
    selectedCategory === '*'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

  return (
    <section className="portfolio spad">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <ul className="portfolio__filter" role="tablist" aria-label="Filter Portfolio by Category">
              {portfolioCategories.map((cat) => (
                <li
                  key={cat.key}
                  role="tab"
                  tabIndex={0}
                  aria-selected={selectedCategory === cat.key}
                  className={selectedCategory === cat.key ? 'active' : ''}
                  onClick={() => setSelectedCategory(cat.key)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedCategory(cat.key);
                    }
                  }}
                >
                  {cat.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="row portfolio__gallery">
          {filteredItems.map((item) => (
            <div key={item.id} className={`col-lg-4 col-md-6 col-sm-6 mix ${item.category}`}>
              <article className="portfolio__item">
                <div
                  className="portfolio__item__video set-bg"
                  style={{ backgroundImage: `url(${item.image})` }}
                >
                  <button
                    type="button"
                    className="play-btn video-popup"
                    aria-label={`Play ${item.title}`}
                    onClick={() => setActiveVideo(item.videoUrl)}
                    style={{ border: 'none', cursor: 'pointer' }}
                  >
                    <i className="fa fa-play" aria-hidden="true" />
                  </button>
                </div>
                <div className="portfolio__item__text">
                  <h4>{item.title}</h4>
                  {item.tags ? (
                    <ul>
                      {item.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  ) : (
                    <span>{item.subtitle}</span>
                  )}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      <VideoModal videoUrl={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  );
}
