'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { heroSlides } from '@/data/siteData';

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => {
        if (heroSlides.length < 2) return prev;
        const offset = 1 + Math.floor(Math.random() * (heroSlides.length - 1));
        return (prev + offset) % heroSlides.length;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = heroSlides[activeIndex];

  return (
    <section className="hero">
      <div className="hero__slider">
        <div
          className="hero__item set-bg"
          style={{ backgroundImage: "url('/img/hero/hero-1.jpg')" }}
        >
          <div className="container">
            <div className="hero__image" key={activeIndex} aria-hidden="true">
              <img src={currentSlide.bannerImage} alt="" />
            </div>
            <div className="row">
              <div className="col-lg-6">
                <div
                  className={`hero__text ${activeIndex > 0 ? 'hero__text--raised' : ''}`}
                  key={activeIndex}
                >
                  <span>{currentSlide.subtitle}</span>
                  {activeIndex === 0 ? (
                    <h1>{currentSlide.title}</h1>
                  ) : (
                    <h2>{currentSlide.title}</h2>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="hero__cta container" key={activeIndex}>
            <Link href={currentSlide.ctaHref} className="primary-btn">
              {currentSlide.ctaText}
            </Link>
          </div>
        </div>

        <div className="hero__dots">
          <div className="container">
            <div className="hero__dots-inner" role="tablist" aria-label="Hero Slides">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.title}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  className={`hero__dot-btn ${idx === activeIndex ? 'active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
