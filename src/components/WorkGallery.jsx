'use client';

import { useState } from 'react';
import { homeWorkItems } from '@/data/siteData';
import VideoModal from './VideoModal';

export default function WorkGallery() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <section className="work" aria-label="Featured Video Projects">
      <div className="work__gallery">
        {homeWorkItems.map((item) => (
          <div
            key={item.id}
            className={`work__item ${item.sizeClass} set-bg`}
            style={{ backgroundImage: `url(${item.image})` }}
          >
            <button
              type="button"
              className="work__image-action"
              aria-label={`Play video: ${item.title}`}
              onClick={() => setActiveVideo(item.videoUrl)}
            />
            <div className="work__item__hover">
              <h4>{item.title}</h4>
              <ul>
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <VideoModal videoUrl={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  );
}
