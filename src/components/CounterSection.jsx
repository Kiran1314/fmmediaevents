'use client';

import { useEffect, useRef, useState } from 'react';
import { counterStats } from '@/data/siteData';

export default function CounterSection() {
  const sectionRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [counts, setCounts] = useState(counterStats.map(() => 0));

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const duration = 1800;
    const steps = 45;
    const interval = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep += 1;
      const progress = Math.min(currentStep / steps, 1);
      setCounts(counterStats.map((stat) => Math.ceil(stat.value * progress)));
      if (progress >= 1) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, [started]);

  return (
    <section className="counter" ref={sectionRef} aria-label="Videography experience and approach">
      <div className="container">
        <div className="counter__content">
          <div className="row">
            {counterStats.map((stat, idx) => (
              <div key={stat.label} className="col-lg-3 col-md-6 col-sm-6">
                <div className={`counter__item ${stat.modifier}`}>
                  <div className="counter__item__text">
                    <img src={stat.icon} alt="" aria-hidden="true" width={50} height={50} />
                    <h2 className="counter_num">{started ? counts[idx] : stat.value}</h2>
                    <p>{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
