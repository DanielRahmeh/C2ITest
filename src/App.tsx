import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { translations } from './translations';
import { Layout } from './components/Layout/Layout';
import { Hero } from './components/Hero/Hero';
import { Carousel } from './components/Carousel/Carousel';
import { Timeline } from './components/Timeline/Timeline';
import { Expertise } from './components/Expertise/Expertise';
import { Clients } from './components/Clients/Clients';
import { Contact } from './components/Contact/Contact';
import { PlcDecryption } from './pages/PlcDecryption';
import { HmiDevelopment } from './pages/HmiDevelopment';
import { OpcUa } from './pages/OpcUa';
import { IndustrialIT } from './pages/IndustrialIT';
import { Automation } from './pages/Automation';
import { Simulation } from './pages/Simulation';

// Scroll to top component
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

interface HomePageProps {
  t: typeof translations.en;
  darkMode: boolean;
}

function HomePage({ t, darkMode }: HomePageProps) {
  const scrollToServices = () => {
    const servicesSection = document.getElementById('services-section');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="min-h-screen md:h-screen pt-20">
        <div className="h-full">
          <Hero t={t} darkMode={darkMode} onGetStarted={scrollToServices} />
        </div>
      </section>

      {/* Services Section */}
      <section id="services-section" className="min-h-screen md:h-screen">
        <div className="h-full">
          <Carousel t={t} />
        </div>
      </section>

      {/* Timeline Section */}
      <section className="min-h-screen md:h-screen">
        <div className="h-full">
          <Timeline t={t} />
        </div>
      </section>

      {/* Expertise Section */}
      <section className="min-h-screen md:h-screen">
        <div className="h-full">
          <Expertise t={t} />
        </div>
      </section>

      {/* Clients Section */}
      <section className="min-h-screen md:h-screen">
        <div className="h-full">
          <Clients t={t} />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact-section" className="min-h-screen md:h-screen">
        <div className="h-full">
          <Contact t={t} />
        </div>
      </section>
    </>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState<'en' | 'fr'>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[language];

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <Router>
      <ScrollToTop />
      <Layout
        t={t}
        language={language}
        darkMode={darkMode}
        mobileMenuOpen={mobileMenuOpen}
        setLanguage={setLanguage}
        setDarkMode={setDarkMode}
        setMobileMenuOpen={setMobileMenuOpen}
      >
        <Routes>
          <Route path="/" element={<HomePage t={t} darkMode={darkMode} />} />
          <Route path="/services/plc-decryption" element={<PlcDecryption t={t} />} />
          <Route path="/services/hmi-development" element={<HmiDevelopment t={t} />} />
          <Route path="/services/opc-ua" element={<OpcUa t={t} />} />
          <Route path="/expertise/industrial-it" element={<IndustrialIT t={t} />} />
          <Route path="/expertise/automation" element={<Automation t={t} />} />
          <Route path="/expertise/simulation" element={<Simulation t={t} />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;