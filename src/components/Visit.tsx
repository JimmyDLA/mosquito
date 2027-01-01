import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { venue } from '../data/venue';

export const Visit: React.FC = () => {
  const { language } = useLanguage();
  const es = language === 'es';
  const [location, setLocation] = useState<'las-terrenas' | 'santiago'>('las-terrenas');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('2');
  const [name, setName] = useState('');

  const message = es
    ? `Hola El Mosquito Rooftop. Quiero reservar en ${location === 'santiago' ? 'Santiago' : 'Las Terrenas'}.${name ? ` Soy ${name}.` : ''}${date ? ` Fecha: ${date}.` : ''} Personas: ${guests}.`
    : `Hello El Mosquito Rooftop. I would like to reserve in ${location === 'santiago' ? 'Santiago' : 'Las Terrenas'}.${name ? ` My name is ${name}.` : ''}${date ? ` Date: ${date}.` : ''} Guests: ${guests}.`;

  const href = `${venue.whatsappHref}?text=${encodeURIComponent(message)}`;

  return (
    <section id="visit" className="bg-wood px-4 py-16 text-plate sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl font-medium sm:text-5xl">
            {es ? 'Dónde estamos' : 'Where to find us'}
          </h2>
          <div className="mt-8 grid gap-8">
            {venue.locations.map((place) => (
              <article key={place.id}>
                <h3 className="font-brand text-2xl font-semibold">{es ? place.nameEs : place.name}</h3>
                <p className="mt-2 whitespace-pre-line">
                  {(es ? place.linesEs : place.lines).join('\n')}
                </p>
                <p className="mt-2 text-plate/85">{es ? place.hoursNoteEs : place.hoursNote}</p>
                <a href={place.maps} className="mt-3 inline-block text-plate underline underline-offset-4">
                  {es ? 'Abrir en mapas' : 'Open in maps'}
                </a>
              </article>
            ))}
          </div>
          <p className="mt-8">
            {es ? 'Teléfono y WhatsApp: ' : 'Phone and WhatsApp: '}
            <a href={`tel:+${venue.whatsappTel}`} className="text-plate underline underline-offset-4">
              {venue.whatsappDisplay}
            </a>
          </p>
        </div>

        <form
          className="bg-ink/25 p-5 sm:p-7"
          onSubmit={(event) => {
            event.preventDefault();
            window.open(href, '_blank', 'noopener,noreferrer');
          }}
        >
          <h3 className="font-display text-3xl">{es ? 'Reservar' : 'Reserve'}</h3>
          <p className="mt-2 text-plate/85">
            {es
              ? 'La reserva se confirma por WhatsApp.'
              : 'Reservations are confirmed on WhatsApp.'}
          </p>

          <label className="mt-5 block">
            <span className="mb-1 block text-sm">{es ? 'Nombre' : 'Name'}</span>
            <input
              className="w-full border border-plate/30 bg-ink/40 px-3 py-3 text-plate"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
            />
          </label>

          <label className="mt-4 block">
            <span className="mb-1 block text-sm">{es ? 'Sede' : 'Location'}</span>
            <select
              className="w-full border border-plate/30 bg-ink/40 px-3 py-3 text-plate"
              value={location}
              onChange={(e) => setLocation(e.target.value as 'las-terrenas' | 'santiago')}
            >
              <option value="las-terrenas">Las Terrenas</option>
              <option value="santiago">Santiago</option>
            </select>
          </label>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-sm">{es ? 'Fecha' : 'Date'}</span>
              <input
                type="date"
                className="w-full border border-plate/30 bg-ink/40 px-3 py-3 text-plate"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm">{es ? 'Personas' : 'Guests'}</span>
              <input
                type="number"
                min={1}
                max={30}
                className="w-full border border-plate/30 bg-ink/40 px-3 py-3 text-plate"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              />
            </label>
          </div>

          <button type="submit" className="mt-6 w-full bg-mosquito px-5 py-3.5 font-brand font-semibold text-ink">
            {es ? 'Abrir WhatsApp con la reserva' : 'Open WhatsApp with this reservation'}
          </button>
        </form>
      </div>
    </section>
  );
};
