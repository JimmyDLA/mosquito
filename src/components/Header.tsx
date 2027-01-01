import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { asset } from '../lib/asset';
import { venue } from '../data/venue';

const links = [
  { href: '#kitchen', es: 'Cocina', en: 'Kitchen' },
  { href: '#gallery', es: 'Galería', en: 'Gallery' },
  { href: '#menus', es: 'Menús', en: 'Menus' },
  { href: '#visit', es: 'Reservar', en: 'Reserve' },
];

export const Header: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const [condensed, setCondensed] = useState(false);
  const es = language === 'es';

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('nav-open', open);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('nav-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className={`site-header ${condensed || open ? 'is-condensed' : ''}`}>
      <div className="site-header-inner">
        <a href="#top" className="brand-lockup">
          <img src={asset('images/logo-mark.jpg')} alt="" width={44} height={44} />
          <span>El Mosquito</span>
        </a>

        <nav className="desktop-nav" aria-label={es ? 'Principal' : 'Primary'}>
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {es ? link.es : link.en}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="lang-switch" role="group" aria-label={es ? 'Idioma' : 'Language'}>
            <button type="button" aria-pressed={language === 'es'} onClick={() => setLanguage('es')}>
              ES
            </button>
            <button type="button" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>
              EN
            </button>
          </div>
          <a href={venue.whatsappHref} className="btn btn-gold header-cta">
            WhatsApp
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? (es ? 'Cerrar menú' : 'Close menu') : es ? 'Abrir menú' : 'Open menu'}</span>
            <span aria-hidden="true">{open ? '×' : '☰'}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="mobile-nav" aria-label={es ? 'Móvil' : 'Mobile'}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {es ? link.es : link.en}
            </a>
          ))}
          <a href={venue.whatsappHref} className="btn btn-gold">
            {es ? 'Reservar por WhatsApp' : 'Reserve on WhatsApp'}
          </a>
        </nav>
      )}
    </header>
  );
};
