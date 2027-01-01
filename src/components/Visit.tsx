import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { asset } from '../lib/asset';
import { venue } from '../data/venue';
import { prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

export const Visit: React.FC = () => {
  const { language } = useLanguage();
  const es = language === 'es';
  const rootRef = useRef<HTMLElement>(null);
  const [location, setLocation] = useState<'las-terrenas' | 'santiago'>('las-terrenas');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('2');
  const [name, setName] = useState('');

  const message = es
    ? `Hola El Mosquito Rooftop. Quiero reservar en ${location === 'santiago' ? 'Santiago' : 'Las Terrenas'}.${name ? ` Soy ${name}.` : ''}${date ? ` Fecha: ${date}.` : ''} Personas: ${guests}.`
    : `Hello El Mosquito Rooftop. I would like to reserve in ${location === 'santiago' ? 'Santiago' : 'Las Terrenas'}.${name ? ` My name is ${name}.` : ''}${date ? ` Date: ${date}.` : ''} Guests: ${guests}.`;
  const href = `${venue.whatsappHref}?text=${encodeURIComponent(message)}`;

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.visit-line > span', {
        yPercent: 110,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: { trigger: root, start: 'top 70%' },
      });
      gsap.fromTo(
        '.visit-photo img',
        { yPercent: -6 },
        {
          yPercent: 4,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    }, root);
    return () => ctx.revert();
  }, [language]);

  return (
    <section id="visit" className="visit" ref={rootRef}>
      <div className="visit-photo">
        <img
          src={asset('images/steak.webp')}
          alt={es ? 'Filete a la parrilla sobre una mesa de madera' : 'Grilled steak on a wooden table'}
          width={1024}
          height={1280}
          loading="lazy"
        />
      </div>
      <div className="visit-panel">
        <p className="rule-label">{es ? 'Una mesa esta noche' : 'A table tonight'}</p>
        <h2>
          <span className="visit-line">
            <span>{es ? 'Te esperamos' : 'Come up'}</span>
          </span>
          <span className="visit-line">
            <span>{es ? 'arriba' : 'and sit down'}</span>
          </span>
        </h2>
        <p className="visit-lead">
          {es
            ? 'Escribe por WhatsApp y confirma la sede, la hora y cuántos vienen. El equipo responde por ese mismo chat.'
            : 'Write on WhatsApp and confirm the location, the hour, and how many are coming. The team answers in that same chat.'}
        </p>
        <a href={href} className="btn btn-gold visit-cta">
          <span>{es ? 'Reservar por WhatsApp' : 'Reserve on WhatsApp'}</span>
          <span>{venue.whatsappDisplay}</span>
        </a>

        <div className="visit-places">
          {venue.locations.map((place) => (
            <article key={place.id}>
              <h3>{es ? place.nameEs : place.name}</h3>
              <p>{(es ? place.linesEs : place.lines).join(' · ')}</p>
              <p>{es ? place.hoursNoteEs : place.hoursNote}</p>
              <a href={place.maps}>{es ? 'Abrir en mapas' : 'Open in maps'}</a>
            </article>
          ))}
        </div>

        <form
          className="visit-form"
          onSubmit={(event) => {
            event.preventDefault();
            window.open(href, '_blank', 'noopener,noreferrer');
          }}
        >
          <p className="visit-form-lead">
            {es ? 'Si quieres, deja los datos y el chat se abre con ellos.' : 'If you like, add the details and the chat opens with them.'}
          </p>
          <label>
            <span>{es ? 'Nombre' : 'Name'}</span>
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </label>
          <label>
            <span>{es ? 'Sede' : 'Location'}</span>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value as 'las-terrenas' | 'santiago')}
            >
              <option value="las-terrenas">Las Terrenas</option>
              <option value="santiago">Santiago</option>
            </select>
          </label>
          <div className="visit-form-row">
            <label>
              <span>{es ? 'Fecha' : 'Date'}</span>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </label>
            <label>
              <span>{es ? 'Personas' : 'Guests'}</span>
              <input
                type="number"
                min={1}
                max={30}
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              />
            </label>
          </div>
          <button type="submit" className="btn btn-ghost">
            {es ? 'Abrir WhatsApp con estos datos' : 'Open WhatsApp with these details'}
          </button>
        </form>
      </div>
    </section>
  );
};
