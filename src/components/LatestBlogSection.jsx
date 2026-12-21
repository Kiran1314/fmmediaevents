'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { blogPosts } from '@/data/siteData';

export default function LatestBlogSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const dotStarts = Array.from({ length: Math.ceil(blogPosts.length / 2) }, (_, index) => index * 2);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.matchMedia('(max-width: 479px)').matches) {
        setVisibleCount(1);
      } else if (window.matchMedia('(max-width: 991px)').matches) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    updateVisibleCount();
    window.addEventListener('resize', updateVisibleCount);
    return () => window.removeEventListener('resize', updateVisibleCount);
  }, []);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((index) => index + 1);
    }, 3000);
    return () => clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    if (isTransitioning) return undefined;
    const frame = requestAnimationFrame(() => setIsTransitioning(true));
    return () => cancelAnimationFrame(frame);
  }, [isTransitioning]);

  const handleTransitionEnd = (event) => {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform') return;
    if (activeIndex === blogPosts.length) {
      setIsTransitioning(false);
      setActiveIndex(0);
    }
  };

  const loopedPosts = [...blogPosts, ...blogPosts.slice(0, visibleCount)];

  return (
    <section className="latest spad">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-title center-title">
              <span>Our Blog</span>
              <h2>Blog Update</h2>
            </div>
          </div>
        </div>
        <div
          className="latest__carousel"
          aria-label="Latest blog posts"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="latest__track"
            style={{
              transform: `translateX(-${activeIndex * (100 / visibleCount)}%)`,
              transition: isTransitioning ? undefined : 'none',
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {loopedPosts.map((post, index) => {
              const isClone = index >= blogPosts.length;
              return (
                <div
                  key={`${post.slug}-${index}`}
                  className="latest__slide"
                  aria-hidden={isClone}
                >
                  <article className="blog__item latest__item">
                    <h4>{post.title}</h4>
                    <ul>
                      <li>
                        <time dateTime={post.isoDate}>{post.date}</time>
                      </li>
                      <li>{post.commentsCount}</li>
                    </ul>
                    <p>{post.excerpt}</p>
                    <Link href={`/blog/${post.slug}`} tabIndex={isClone ? -1 : undefined}>
                      Read more <span className="arrow_right" />
                    </Link>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
        <div className="latest__dots" role="tablist" aria-label="Blog slides">
          {dotStarts.map((startIndex, dotIndex) => (
            <button
              key={startIndex}
              type="button"
              role="tab"
              aria-label={`Show blog slide ${dotIndex + 1}`}
              aria-selected={Math.floor(activeIndex / 2) === dotIndex}
              className={`latest__dot ${Math.floor(activeIndex / 2) === dotIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(startIndex)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
