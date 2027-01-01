import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { venue } from '../data/venue';

const links = [
  { href: '#kitchen', es: 'Cocina', en: 'Kitchen' },
  { href: '#menus', es: 'Menús', en: 'Menus' },
  { href: '#visit', es: 'Visítanos', en: 'Visit' },
];

export const Header: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const es = language === 'es';

  return (
    <header className="site-header">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="font-brand text-xl font-semibold tracking-wide text-plate no-underline">
          El Mosquito
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label={es ? 'Principal' : 'Primary'}>
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-plate/90 no-underline hover:text-mosquito">
              {es ? link.es : link.en}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex rounded-sm border border-white/20" role="group" aria-label={es ? 'Idioma' : 'Language'}>
            <button
              type="button"
              className={`px-2.5 py-1.5 text-sm ${language === 'es' ? 'bg-mosquito text-ink' : 'text-plate'}`}
              aria-pressed={language === 'es'}
              onClick={() => setLanguage('es')}
            >
              ES
            </button>
            <button
              type="button"
              className={`px-2.5 py-1.5 text-sm ${language === 'en' ? 'bg-mosquito text-ink' : 'text-plate'}`}
              aria-pressed={language === 'en'}
              onClick={() => setLanguage('en')}
            >
              EN
            </button>
          </div>
          <a
            href={venue.whatsappHref}
            className="hidden bg-mosquito px-4 py-2 font-brand text-sm font-semibold text-ink no-underline sm:inline-flex"
          >
            WhatsApp
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-white/20 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{es ? 'Abrir menú' : 'Open menu'}</span>
            <span aria-hidden="true">{open ? '×' : '☰'}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-white/10 px-4 py-4 md:hidden" aria-label={es ? 'Móvil' : 'Mobile'}>
          <ul className="flex flex-col gap-3">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-2 text-plate no-underline"
                  onClick={() => setOpen(false)}
                >
                  {es ? link.es : link.en}
                </a>
              </li>
            ))}
            <li>
              <a href={venue.whatsappHref} className="inline-flex bg-mosquito px-4 py-3 font-brand font-semibold text-ink no-underline">
                {es ? 'Reservar por WhatsApp' : 'Reserve on WhatsApp'}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};
