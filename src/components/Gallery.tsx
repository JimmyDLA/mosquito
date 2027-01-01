import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { asset } from '../lib/asset';
import { gallery } from '../data/venue';

export const Gallery: React.FC = () => {
  const { language } = useLanguage();
  const es = language === 'es';

  return (
    <section id="gallery" className="bg-lace px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-4xl font-medium text-plate">
          {es ? 'Lo que sale de la cocina' : 'What leaves the kitchen'}
        </h2>
        <p className="mt-3 max-w-measure text-plate/80">
          {es
            ? 'Fotografías del propio restaurante: madera, encaje negro y platos para el centro de la mesa.'
            : 'Photographs from the restaurant itself: wood, black lace, and plates meant for the middle of the table.'}
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {gallery.map((item, index) => (
            <li key={item.src} className={index === 0 ? 'col-span-2 row-span-2' : ''}>
              <img
                src={asset(item.src)}
                alt={es ? item.altEs : item.alt}
                width={800}
                height={1000}
                loading={index < 2 ? 'eager' : 'lazy'}
                className="h-full w-full object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
