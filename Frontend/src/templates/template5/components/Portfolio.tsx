import type {
  ContactFormValues,
  FaqItem,
  PortfolioData,
  Testimonial,
} from "../types/portfolio";
import Header from "./Header";
import Hero from "./Hero";
import Skills from "./Skills";
import Projects from "./Projects";
import About from "./About";
import Education from "./Education";
import Testimonials from "./Testimonials";
import Faq from "./Faq";
import Contact from "./Contact";
import Footer from "./Footer";
import "./portfolio.css";

interface PortfolioProps {
  portfolio: PortfolioData;
  /** Optional extras that the Mongoose model doesn't store. */
  heroImage?: string;
  testimonials?: Testimonial[];
  faq?: FaqItem[];
  onContactSubmit?: (values: ContactFormValues) => void | Promise<void>;
}

export default function Portfolio({
  portfolio,
  heroImage,
  testimonials,
  faq,
  onContactSubmit,
}: PortfolioProps) {
  const { profile, projects, education } = portfolio;

  return (
    <div className="portfolio-root">
      <Header portfolio={portfolio} />
      <main>
        <Hero portfolio={portfolio} heroImage={heroImage} />
        <Skills skills={profile?.skills} />
        <Projects projects={projects} />
        <About profile={profile} />
        <Education education={education} />
        <Testimonials testimonials={testimonials} />
        <Faq items={faq} />
        <Contact email={profile?.email} onSubmit={onContactSubmit} />
      </main>
      <Footer portfolio={portfolio} />
    </div>
  );
}
