import { useLanguage } from './LanguageContext';
import React, { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import ProjectDetail from './components/ProjectDetail';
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
  const location = useLocation();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = location.hash
        ? document.getElementById(location.hash.slice(1))
        : document.querySelector('#main-content h1');
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        target.scrollIntoView({ behavior: 'instant', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [location]);
  return (
    <div className="min-h-screen bg-bg text-ink antialiased">
      <a href="#main-content" className="skip-link">{t("Skip to content")}</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Routes>
        <Route path="/" element={<>
        <Hero />
        <About />
        <Resume />
        <Contact />
        <Projects />
        <Skills />
        <AIWorkflow />
        <Experience />
        </>} />
        <Route path="/projects/:slug" element={<ProjectDetail key={location.pathname} />} />
        <Route path="*" element={<ProjectDetail />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
