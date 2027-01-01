import React from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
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
    <>
      <a className="skip-link" href="#main">
        {language === 'es' ? 'Saltar al contenido' : 'Skip to content'}
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Kitchen />
        <Gallery />
        <Menus />
        <Visit />
      </main>
      <Footer />
    </>
  );
};

export const App: React.FC = () => (
  <LanguageProvider>
    <Page />
  </LanguageProvider>
);

export default App;
