import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { asset } from '../lib/asset';
import { gallery } from '../data/venue';
import { prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

export const Gallery: React.FC = () => {
  const { language } = useLanguage();
  const es = language === 'es';
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track || prefersReducedMotion()) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    gsap.from('.gallery-line > span', {
      yPercent: 110,
      duration: 0.95,
      ease: 'power3.out',
      scrollTrigger: { trigger: root, start: 'top 75%' },
    });

    return () => mm.revert();
  }, [language]);

  return (
    <section id="gallery" className="gallery" ref={rootRef}>
      <div className="gallery-head">
        <p className="rule-label">{es ? 'La mesa' : 'The table'}</p>
        <h2>
          <span className="gallery-line">
            <span>{es ? 'Lo que sale de la cocina' : 'What leaves the kitchen'}</span>
          </span>
        </h2>
        <p className="gallery-hint">{es ? 'Desliza la mesa' : 'Move along the table'}</p>
        <span className="gallery-progress" aria-hidden="true">
          <span ref={barRef} />
        </span>
      </div>
      <div className="gallery-track" ref={trackRef}>
        {gallery.map((item, index) => (
          <figure
            key={item.src}
            className={`gallery-card ${item.src.includes('spread') ? 'is-wide' : ''} ${index % 3 === 1 ? 'is-tall' : ''}`}
            data-cursor="hot"
          >
            <img
              src={asset(item.src)}
              alt={es ? item.altEs : item.alt}
              width={800}
              height={1000}
              loading={index < 3 ? 'eager' : 'lazy'}
            />
            <figcaption>{String(index + 1).padStart(2, '0')}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};
