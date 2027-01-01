import React, { useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { menus } from '../data/menus';

export const Menus: React.FC = () => {
  const { language } = useLanguage();
  const es = language === 'es';
  const [location, setLocation] = useState<'las-terrenas' | 'santiago'>('las-terrenas');
  const books = useMemo(() => menus.filter((book) => book.location === location), [location]);
  const [bookId, setBookId] = useState(books[0]?.id ?? menus[0].id);
  const book = books.find((item) => item.id === bookId) ?? books[0];
  const [sectionId, setSectionId] = useState(book.sections[0].id);
  const section = book.sections.find((item) => item.id === sectionId) ?? book.sections[0];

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
    <section id="menus" className="bg-plate px-4 py-16 text-lace sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-display text-4xl font-medium sm:text-5xl">
          {es ? 'Menús' : 'Menus'}
        </h2>
        <p className="mt-3 max-w-measure">
          {es
            ? 'Precios tomados de las cartas publicadas. Elige la sede y la carta.'
            : 'Prices come from the published menus. Choose a location and a list.'}
        </p>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label={es ? 'Sede' : 'Location'}>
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
              className={`px-4 py-2 font-brand font-semibold ${
                location === id ? 'bg-ink text-plate' : 'border border-lace/20 bg-transparent'
              }`}
              onClick={() => chooseLocation(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {books.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`px-3 py-2 text-sm ${
                book.id === item.id ? 'bg-palm text-plate' : 'border border-lace/20'
              }`}
              aria-pressed={book.id === item.id}
              onClick={() => chooseBook(item.id)}
            >
              {es ? item.titleEs : item.title}
            </button>
          ))}
        </div>

        {book.sections.length > 1 && (
          <label className="mt-6 block text-sm">
            <span className="mb-1 block font-semibold">{es ? 'Sección' : 'Section'}</span>
            <select
              className="w-full border border-lace/25 bg-white px-3 py-3 text-base"
              value={section.id}
              onChange={(event) => setSectionId(event.target.value)}
            >
              {book.sections.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </label>
        )}

        <h3 className="mt-8 font-display text-3xl">{es ? book.titleEs : book.title}</h3>
        <p className="mt-2 text-sm text-lace/75">{es ? book.noteEs : book.note}</p>
        {book.sections.length > 1 && (
          <p className="mt-4 font-brand text-lg font-semibold">{section.title}</p>
        )}

        <ul className="mt-2">
          {section.items.map((item) => (
            <li key={`${section.id}-${item.name}-${item.price}`} className="menu-row">
              <span className="font-semibold">{item.name}</span>
              <span className="menu-price">{item.price}</span>
              {item.desc ? <p className="col-span-2 m-0 text-[0.98rem] text-lace/80">{item.desc}</p> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
