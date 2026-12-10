import type { PortfolioData } from "../types/portfolio";
import SocialLinks from "./SocialLinks";

interface HeroProps {
  portfolio: PortfolioData;
  /** Background image. The Mongoose model has no field for it, so it's optional. */
  heroImage?: string;
}

export default function Hero({ portfolio, heroImage }: HeroProps) {
  const { profile } = portfolio;
  const blurb = portfolio.description ?? profile?.bio;

  return (
    <section className="hero section">
      {heroImage && (
        <img
          src={heroImage}
          alt={`${profile?.name ?? portfolio.title} hero background`}
          className="hero-image"
        />
      )}
      <div className="hero-content">
        <h1>{portfolio.title}</h1>
        {blurb && <p>{blurb}</p>}
        <div className="hero-buttons">
          <a href="#projects" className="btn primary-btn">
            My Projects
          </a>
          <a href="#contact" className="btn secondary-btn">
            Work With Me
          </a>
        </div>
        <SocialLinks profile={profile} className="hero-icons" />
      </div>
    </section>
  );
}
