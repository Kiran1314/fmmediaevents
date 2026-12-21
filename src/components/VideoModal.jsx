'use client';

import { useEffect } from 'react';

function getEmbedUrl(url) {
  if (!url) return '';
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?/]+)/);
  if (match && match[1]) {
    return `https://www.youtube.com/embed/${match[1]}?autoplay=1&rel=0`;
  }
  return url;
}

export default function VideoModal({ videoUrl, onClose }) {
  useEffect(() => {
    if (!videoUrl) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [videoUrl, onClose]);

  if (!videoUrl) return null;

  return (
    <div
      className="vg-video-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Video Showcase Player"
      onClick={onClose}
    >
      <div className="vg-video-modal-inner" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="vg-video-modal-close"
          onClick={onClose}
          aria-label="Close video player"
        >
          &times;
        </button>
        <iframe
          src={getEmbedUrl(videoUrl)}
          title="Videograph Showreel Video"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}
