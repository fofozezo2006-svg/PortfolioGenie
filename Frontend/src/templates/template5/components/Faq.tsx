import type { FaqItem } from "../types/portfolio";

interface FaqProps {
  items?: FaqItem[];
}

// FAQ isn't in the Mongoose model, so this only renders if you pass items.
export default function Faq({ items = [] }: FaqProps) {
  if (!items.length) return null;

  return (
    <section className="faq-section section" id="faq">
      <div className="faq-container container">
        <h2 className="section-title">FAQ</h2>
        <div className="questions-list-flex">
          {items.map((item) => (
            <details className="question" key={item.question}>
              <summary className="summary">{item.question}</summary>
              <div className="answer">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
