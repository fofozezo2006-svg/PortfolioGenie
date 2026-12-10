import type { PortfolioData } from "../types/portfolio";
import SocialLinks from "./SocialLinks";

interface FooterProps {
  portfolio: PortfolioData;
}

export default function Footer({ portfolio }: FooterProps) {
  const name = portfolio.profile?.name ?? portfolio.title;

  return (
    <footer className="site-footer">
      <div className="footer-container container">
        <p>
          © {new Date().getFullYear()} {name}. All rights reserved.
        </p>
        <SocialLinks profile={portfolio.profile} className="contact-links" />
      </div>
    </footer>
  );
}
