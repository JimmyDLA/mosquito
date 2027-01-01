import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { asset } from '../lib/asset';
import { venue } from '../data/venue';
import { prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

export const Hero: React.FC = () => {
  const { language } = useLanguage();
  const es = language === 'es';
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-line > span', {
        yPercent: 110,
        duration: 1.15,
        stagger: 0.11,
        ease: 'power3.out',
        delay: 0.12,
      });
      gsap.from('.hero-kicker, .hero-copy, .hero-actions, .hero-meta, .hero-scroll', {
        opacity: 0,
        y: 16,
        duration: 0.85,
        stagger: 0.07,
        delay: 0.48,
        ease: 'power2.out',
      });
      gsap.to('.hero-media', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, [language]);

  return (
    <section id="top" className="hero" ref={rootRef}>
      <div className="hero-media">
        <img
          src={asset('images/cocktail.webp')}
          alt={
            es
              ? 'Cóctel cítrico alto con rodaja de toronja, palmas y una silla oscura detrás de la mesa'
              : 'A tall citrus cocktail with a grapefruit wheel, palms and a dark chair behind the table'
          }
          width={1024}
          height={1280}
          fetchPriority="high"
        />
      </div>
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="hero-kicker">El Mosquito Rooftop</p>
        <h1>
          <span className="hero-line">
            <span>{es ? 'Rooftops en' : 'Rooftops in'}</span>
          </span>
          <span className="hero-line">
            <span>Las Terrenas</span>
          </span>
          <span className="hero-line">
            <span>{es ? 'y Santiago' : 'and Santiago'}</span>
          </span>
        </h1>
        <p className="hero-copy">
          {es
            ? 'Cocina peruana y cócteles de autor, de noche, arriba.'
            : 'Peruvian cooking and house cocktails, after dark, upstairs.'}
        </p>
        <div className="hero-actions">
          <a href={venue.whatsappHref} className="btn btn-gold">
            {es ? `Reservar · ${venue.whatsappDisplay}` : `Reserve · ${venue.whatsappDisplay}`}
          </a>
          <a href="#menus" className="btn btn-ghost">
            {es ? 'Ver los menús' : 'See the menus'}
          </a>
        </div>
        <p className="hero-meta">
          {es
            ? 'Las Terrenas, arriba de Mosquito Art Bar. Santiago, arriba de Café CMV.'
            : 'Las Terrenas, above Mosquito Art Bar. Santiago, above Café CMV.'}
        </p>
      </div>
      <p className="hero-scroll">{es ? 'Desliza' : 'Scroll'}</p>
    </section>
  );
};
