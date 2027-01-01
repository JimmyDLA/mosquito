import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { venue } from '../data/venue';

export const Footer: React.FC = () => {
  const { language } = useLanguage();
  const es = language === 'es';

  return (
    <footer className="bg-ink px-4 py-12 text-plate/80 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <div>
          <p className="font-brand text-xl font-semibold text-plate">El Mosquito Rooftop</p>
          <p className="mt-3 max-w-measure">
            {es
              ? 'Las Terrenas y Santiago de los Caballeros.'
              : 'Las Terrenas and Santiago de los Caballeros.'}
          </p>
          <p className="mt-3">
            <a href={venue.whatsappHref} className="text-plate underline underline-offset-4">
              WhatsApp {venue.whatsappDisplay}
            </a>
          </p>
        </div>
        <div>
          <p className="font-brand font-semibold text-plate">{es ? 'Familia Mosquito' : 'Mosquito family'}</p>
          <ul className="mt-3 space-y-2">
            {venue.family.map((item) => (
              <li key={item.name}>
                <a href={item.href} className="text-plate/85 underline-offset-4 hover:underline">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-brand font-semibold text-plate">{es ? 'Más' : 'More'}</p>
          <ul className="mt-3 space-y-2">
            <li>
              <a href={venue.shopHref} className="hover:underline">
                Shop
              </a>
            </li>
            <li>
              <a href={venue.privacyHref} className="hover:underline">
                {es ? 'Privacidad' : 'Privacy'}
              </a>
            </li>
            <li>
              <a href={venue.termsHref} className="hover:underline">
                {es ? 'Términos' : 'Terms'}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-sm">{venue.copyright}</p>
    </footer>
  );
};
