import { useEffect, useState } from 'react';
import { getTestimonials } from '../services/testimonialService.js';

const defaultTestimonials = [
  {
    quote: 'Muhammad turned a complex idea into a clear, polished product.',
    name: 'Client',
    role: 'Project owner',
  },
];

export default function Testimonials({ testimonials: initialTestimonials }) {
  const [testimonials, setTestimonials] = useState(initialTestimonials || defaultTestimonials);

  useEffect(() => {
    if (initialTestimonials) return undefined;
    getTestimonials()
      .then((items) => setTestimonials(items.length ? items : defaultTestimonials))
      .catch(() => setTestimonials(defaultTestimonials));
  }, [initialTestimonials]);
  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <div className="section-heading">
          <div><p className="section-kicker">Client feedback</p><h2>Kind words from<br /><span>great people.</span></h2></div>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((testimonial) => (
            <article className="testimonial-card" key={`${testimonial.name}-${testimonial.role}`}>
              <p>&ldquo;{testimonial.quote}&rdquo;</p>
              <footer><strong>{testimonial.name}</strong><small>{testimonial.role}</small></footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}