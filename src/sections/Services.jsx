import SectionHeading from '../components/SectionHeading.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import { useEffect, useState } from 'react';
import { getServices } from '../services/serviceService.js';

const defaultServices = [
  { number: '01', icon: '</>', title: 'Web Development', text: 'Fast, responsive websites built with clean code and modern frameworks.' },
  { number: '02', icon: '⌘', title: 'App Development', text: 'Intuitive mobile and web applications focused on real user needs.' },
  { number: '03', icon: '↗', title: 'UI/UX Design', text: 'Clear, engaging interfaces that turn visitors into loyal customers.' },
];

export default function Services({ services: initialServices }) {
  const [services, setServices] = useState(initialServices || defaultServices);

  useEffect(() => {
    if (initialServices) return undefined;
    getServices()
      .then((items) => setServices(items.length ? items : defaultServices))
      .catch(() => setServices(defaultServices));
  }, [initialServices]);
  return (
    <section className="section services" id="services">
      <div className="container">
        <SectionHeading
          kicker="02 / What I do"
          title="Services built around"
          accent="your goals."
          description="From concept to launch, I bring the ideas, tools, and attention to detail needed to deliver."
        />
        <div className="service-grid">
          {services.map((service) => <ServiceCard key={service.title} {...service} />)}
        </div>
      </div>
    </section>
  );
}