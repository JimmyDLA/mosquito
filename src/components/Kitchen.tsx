import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { asset } from '../lib/asset';

export const Kitchen: React.FC = () => {
  const { language } = useLanguage();
  const es = language === 'es';

  return (
    <section id="kitchen" className="bg-palm px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <h2 className="font-display text-4xl font-medium text-plate sm:text-5xl">
            {es ? 'La cocina y la barra' : 'The kitchen and the bar'}
          </h2>
          <p className="mt-5 max-w-measure text-lg text-plate/90">
            {es
              ? 'El chef ejecutivo peruano Carlos Robles cocina desde su herencia. El mixólogo Mario Alegre firma las creaciones de la barra. El equipo se ocupa del resto de la noche.'
              : 'Peruvian executive chef Carlos Robles cooks from his heritage. Mixologist Mario Alegre makes the bar’s creations. The team carries the rest of the night.'}
          </p>
          <p className="mt-4 max-w-measure text-plate/85">
            {es
              ? 'El restaurante está disponible para eventos privados. La carta trabaja con producto de temporada y local.'
              : 'The restaurant is available for private events. The menu works with seasonal and local product.'}
          </p>
        </div>
        <figure className="m-0">
          <img
            src={asset('images/spread.webp')}
            alt={es ? 'Platos para compartir sobre una mesa de madera' : 'Shared plates on a wooden table'}
            width={1400}
            height={933}
            className="w-full object-cover"
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  );
};
