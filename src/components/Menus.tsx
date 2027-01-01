import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { menus } from '../data/menus';
import { prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

export const Menus: React.FC = () => {
  const { language } = useLanguage();
  const es = language === 'es';
  const rootRef = useRef<HTMLElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const [location, setLocation] = useState<'las-terrenas' | 'santiago'>('las-terrenas');
  const books = useMemo(() => menus.filter((book) => book.location === location), [location]);
  const [bookId, setBookId] = useState(books[0]?.id ?? menus[0].id);
  const book = books.find((item) => item.id === bookId) ?? books[0];
  const [sectionId, setSectionId] = useState(book.sections[0].id);
  const section = book.sections.find((item) => item.id === sectionId) ?? book.sections[0];

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.menus-line > span', {
        yPercent: 110,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: { trigger: root, start: 'top 74%' },
      });
    }, root);
    return () => ctx.revert();
  }, [language]);

  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page || prefersReducedMotion()) return;
    const tween = gsap.fromTo(
      page,
      { opacity: 0, rotateY: -8, transformOrigin: 'left center' },
      { opacity: 1, rotateY: 0, duration: 0.55, ease: 'power2.out' },
    );
    return () => {
      tween.kill();
    };
  }, [book.id, section.id]);

  const chooseLocation = (next: 'las-terrenas' | 'santiago') => {
    setLocation(next);
    const first = menus.find((item) => item.location === next);
    if (first) {
      setBookId(first.id);
      setSectionId(first.sections[0].id);
    }
  };

  const chooseBook = (id: string) => {
    const next = menus.find((item) => item.id === id);
    if (!next) return;
    setBookId(next.id);
    setSectionId(next.sections[0].id);
  };

  return (
    <section id="menus" className="menus" ref={rootRef}>
      <div className="menus-intro">
        <p className="rule-label">{es ? 'Cartas publicadas' : 'Published menus'}</p>
        <h2>
          <span className="menus-line">
            <span>{es ? 'Pasar la carta' : 'Turn the menu'}</span>
          </span>
        </h2>
        <p>
          {es
            ? 'Precios tomados de las cartas publicadas. Elige la sede y la lista.'
            : 'Prices come from the published menus. Choose a location and a list.'}
        </p>
      </div>

      <div className="menus-layout">
        <div className="menu-index">
          <div className="menu-tabs" role="tablist" aria-label={es ? 'Sede' : 'Location'}>
            {(
              [
                ['las-terrenas', 'Las Terrenas'],
                ['santiago', 'Santiago'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={location === id}
                className={location === id ? 'is-active' : ''}
                onClick={() => chooseLocation(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="menu-books" role="list">
            {books.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={book.id === item.id ? 'is-active' : ''}
                aria-pressed={book.id === item.id}
                onClick={() => chooseBook(item.id)}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                {es ? item.titleEs : item.title}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-page" ref={pageRef}>
          <p className="menu-kicker">{location === 'santiago' ? 'Santiago' : 'Las Terrenas'}</p>
          <h3>{es ? book.titleEs : book.title}</h3>
          <p className="menu-note">{es ? book.noteEs : book.note}</p>

          {book.sections.length > 1 && (
            <div className="menu-sections" role="tablist" aria-label={es ? 'Sección' : 'Section'}>
              {book.sections.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={section.id === item.id}
                  className={section.id === item.id ? 'is-active' : ''}
                  onClick={() => setSectionId(item.id)}
                >
                  {item.title}
                </button>
              ))}
            </div>
          )}

          <ul>
            {section.items.map((item) => (
              <li key={`${section.id}-${item.name}-${item.price}`} className="menu-row">
                <span className="menu-dish">{item.name}</span>
                <span className="menu-price">{item.price}</span>
                {item.desc ? <p>{item.desc}</p> : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
