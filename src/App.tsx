import React from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { SmoothScroll } from './components/SmoothScroll';
import { Cursor } from './components/Cursor';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Kitchen } from './components/Kitchen';
import { Gallery } from './components/Gallery';
import { Menus } from './components/Menus';
import { Visit } from './components/Visit';
import { Footer } from './components/Footer';

const Page: React.FC = () => {
  const { language } = useLanguage();
  return (
    <SmoothScroll>
      <a className="skip-link" href="#main">
        {language === 'es' ? 'Saltar al contenido' : 'Skip to content'}
      </a>
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <Header />
      <main id="main">
        <Hero />
        <Kitchen />
        <Gallery />
        <Menus />
        <Visit />
      </main>
      <Footer />
    </SmoothScroll>
  );
};

export const App: React.FC = () => (
  <LanguageProvider>
    <Page />
  </LanguageProvider>
);

export default App;
