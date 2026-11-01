import { useLanguage } from './LanguageContext';
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import AIWorkflow from './components/AIWorkflow';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-bg text-ink antialiased">
      <a href="#main-content" className="skip-link">{t("Skip to content")}</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Resume />
        <Contact />
        <Projects />
        <Skills />
        <AIWorkflow />
        <Experience />
      </main>
      <Footer />
    </div>
  );
}

export default App;
