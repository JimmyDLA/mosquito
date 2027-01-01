import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { asset } from '../lib/asset';
import { venue } from '../data/venue';

export const Footer: React.FC = () => {
  const { language } = useLanguage();
  const es = language === 'es';

  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <img src={asset('images/logo-mark.jpg')} alt="" width={72} height={72} />
        <p>El Mosquito Rooftop</p>
        <span>{es ? 'Las Terrenas y Santiago de los Caballeros.' : 'Las Terrenas and Santiago de los Caballeros.'}</span>
        <a href={venue.whatsappHref}>WhatsApp {venue.whatsappDisplay}</a>
        <a className="btn btn-gold footer-cta" href={venue.whatsappHref}>
          {es ? 'Reservar por WhatsApp' : 'Reserve on WhatsApp'}
        </a>
      </div>
      <div>
        <p className="footer-heading">{es ? 'Familia Mosquito' : 'Mosquito family'}</p>
        <ul>
          {venue.family.map((item) => (
            <li key={item.name}>
              <a href={item.href}>{item.name}</a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="footer-heading">{es ? 'Más' : 'More'}</p>
        <ul>
          <li>
            <a href={venue.shopHref}>Shop</a>
          </li>
          <li>
            <a href={venue.privacyHref}>{es ? 'Privacidad' : 'Privacy'}</a>
          </li>
          <li>
            <a href={venue.termsHref}>{es ? 'Términos' : 'Terms'}</a>
          </li>
        </ul>
      </div>
      <p className="footer-copy">{venue.copyright}</p>
    </footer>
  );
};
