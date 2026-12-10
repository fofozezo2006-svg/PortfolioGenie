import type { Testimonial } from "../types/portfolio";

interface TestimonialsProps {
  testimonials?: Testimonial[];
}

// Testimonials aren't in the Mongoose model, so this only renders if you pass some.
export default function Testimonials({ testimonials = [] }: TestimonialsProps) {
  if (!testimonials.length) return null;

  return (
    <section className="testimonials-section section" id="testimonials">
      <div className="testimonials-container container">
        <h2 className="section-title">What Clients Say</h2>
        <div className="testimonials-list">
          {testimonials.map((t, i) => (
            <div className="testimonial" key={`${t.name}-${i}`}>
              <p>"{t.quote}"</p>
              <h3 className="client-name">{t.name}</h3>
              <p className="role">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
