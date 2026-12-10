import Portfolio from "./components/Portfolio";
import type { PortfolioData } from "./types/portfolio";

// Example data matching the Mongoose model, built from the original HTML page.

export default function Space({ portfolio }) {
  return (
    <Portfolio
      portfolio={portfolio}
      heroImage="https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=1506&auto=format&fit=crop"
      testimonials={[
        {
          quote:
            "Working with Youssef was a great experience. He turned our idea into a fast, modern web application that was easy to use and worked perfectly across devices.",
          name: "Michael Anderson",
          role: "Founder, Startup Company",
        },
      ]}
      faq={[
        {
          question: "What services do you offer?",
          answer:
            "I build complete web applications, from responsive and interactive frontends to secure, scalable backends and databases.",
        },
      ]}
    />
  );
}
