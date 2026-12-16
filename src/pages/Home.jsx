import '../styles/navbar.css';
import '../styles/hero.css';
import '../styles/sections.css';
import '../styles/contact.css';
import Hero from '../sections/Hero.jsx';
import About from '../sections/About.jsx';
import Services from '../sections/Services.jsx';
import Projects from '../sections/Projects.jsx';
import Process from '../sections/Process.jsx';
import Skills from '../sections/Skills.jsx';
import Contact from '../sections/Contact.jsx';
import Testimonials from '../sections/Testimonials.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { useEffect, useState } from 'react';
import { getSettings } from '../services/settingsService.js';

export default function Home() {
  const [settings, setSettings] = useState({});
  const whatsappUrl = settings.whatsapp || 'https://wa.me/923350720157';

  useEffect(() => {
    getSettings().catch(() => undefined).then((value) => setSettings(value || {}));
  }, []);

  return (
    <main>
      <Hero />
      <section className="stats-strip" aria-label="Professional highlights">
        <div className="container stats-grid">
          <div><strong>2+</strong><span>Years experience</span></div>
          <div><strong>15+</strong><span>Projects completed</span></div>
          <div><strong>100%</strong><span>Client focus</span></div>
          <div><strong>24h</strong><span>Response time</span></div>
        </div>
      </section>
      <About />
      <Services />
      <Projects />
      <Process />
      <Skills />
      <Testimonials />
      <Contact
        email={settings.email || 'rasooljani768@gmail.com'}
        whatsappUrl={whatsappUrl}
      />
      <WhatsAppButton whatsappUrl={whatsappUrl} />
    </main>
  );
}
