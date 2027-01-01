import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { asset } from '../lib/asset';
import { venue } from '../data/venue';

export const Hero: React.FC = () => {
  const { language } = useLanguage();
  const es = language === 'es';

  return (
    <section id="top" className="relative overflow-hidden bg-ink px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-14">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <div className="relative mb-8 h-[min(78vw,420px)] w-[min(78vw,420px)]">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 220 220" aria-hidden="true">
            <circle
              className="hero-ring"
              cx="110"
              cy="110"
              r="102"
              fill="none"
              stroke="#f7f3ec"
              strokeWidth="1.25"
            />
          </svg>
          <img
            src={asset('images/logo-mark.jpg')}
            alt={es ? 'Marca de El Mosquito Rooftop' : 'El Mosquito Rooftop mark'}
            width={420}
            height={420}
            className="hero-mark h-full w-full rounded-full object-cover"
          />
        </div>

        <h1 className="font-display text-4xl font-medium leading-tight text-plate sm:text-6xl">
          {es ? 'Rooftops en Las Terrenas y Santiago' : 'Rooftops in Las Terrenas and Santiago'}
        </h1>
        <p className="mt-5 max-w-measure text-lg text-plate/85">
          {es
            ? 'Cocina peruana y cócteles de autor en Las Terrenas y Santiago de los Caballeros.'
            : 'Peruvian cooking and house cocktails in Las Terrenas and Santiago de los Caballeros.'}
        </p>

        <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row">
          <a
            href={venue.whatsappHref}
            className="bg-mosquito px-6 py-3.5 text-center font-brand text-base font-semibold text-ink no-underline"
          >
            {es ? `WhatsApp ${venue.whatsappDisplay}` : `WhatsApp ${venue.whatsappDisplay}`}
          </a>
          <a
            href="#menus"
            className="border border-plate/40 px-6 py-3.5 text-center font-brand text-base font-semibold text-plate no-underline"
          >
            {es ? 'Ver los menús' : 'See the menus'}
          </a>
        </div>
      </div>
    </section>
  );
};
