import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { asset } from '../lib/asset';
import { prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

export const Kitchen: React.FC = () => {
  const { language } = useLanguage();
  const es = language === 'es';
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.kitchen-line > span', {
        yPercent: 110,
        duration: 0.95,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: root, start: 'top 72%' },
      });
      gsap.from('.kitchen-copy p', {
        opacity: 0,
        y: 18,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: root, start: 'top 68%' },
      });
      gsap.fromTo(
        '.kitchen-photo img',
        { scale: 1.14 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.kitchen-photo', start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
      gsap.from('.kitchen-photo, .kitchen-aside', {
        opacity: 0,
        y: 36,
        clipPath: 'inset(8% 8% 8% 8%)',
        duration: 1.05,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.kitchen-photo', start: 'top 82%' },
      });
    }, root);
    return () => ctx.revert();
  }, [language]);

  return (
    <section id="kitchen" className="kitchen" ref={rootRef}>
      <div className="kitchen-copy">
        <p className="rule-label">{es ? 'Cocina y barra' : 'Kitchen and bar'}</p>
        <h2>
          <span className="kitchen-line">
            <span>Carlos Robles</span>
          </span>
          <span className="kitchen-line">
            <span>{es ? 'y Mario Alegre' : 'and Mario Alegre'}</span>
          </span>
        </h2>
        <p>
          {es
            ? 'El chef ejecutivo peruano Carlos Robles cocina desde su herencia. El mixólogo Mario Alegre firma las creaciones de la barra. El equipo se ocupa del resto de la noche.'
            : 'Peruvian executive chef Carlos Robles cooks from his heritage. Mixologist Mario Alegre makes the bar’s creations. The team carries the rest of the night.'}
        </p>
        <p>
          {es
            ? 'El restaurante está disponible para eventos privados. La carta trabaja con producto de temporada y local.'
            : 'The restaurant is available for private events. The menu works with seasonal and local product.'}
        </p>
      </div>
      <div className="kitchen-stage">
        <figure className="kitchen-photo">
          <img
            src={asset('images/spread.webp')}
            alt={es ? 'Platos para compartir sobre una mesa de madera' : 'Shared plates on a wooden table'}
            width={1024}
            height={683}
            loading="lazy"
          />
        </figure>
        <figure className="kitchen-aside">
          <img
            src={asset('images/pork.webp')}
            alt={es ? 'Panceta crocante sobre puré, con un abanico de palma al fondo' : 'Crisp pork belly on purée, a palm fan behind the plate'}
            width={1024}
            height={1280}
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  );
};
