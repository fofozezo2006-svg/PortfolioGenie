import type { PortfolioData } from "../types/portfolio";

interface HeaderProps {
  portfolio: PortfolioData;
}

export default function Header({ portfolio }: HeaderProps) {
  const { profile, projects = [], education = [] } = portfolio;

  const links = [
    { href: "#skills", label: "Skills", show: !!profile?.skills?.length },
    { href: "#projects", label: "Projects", show: projects.length > 0 },
    { href: "#about", label: "About", show: !!profile?.bio },
    { href: "#education", label: "Education", show: education.length > 0 },
    { href: "#contact", label: "Contact", show: !!profile?.email },
  ].filter((l) => l.show);

  const logo = [profile?.name ?? portfolio.title, profile?.jobTitle]
    .filter(Boolean)
    .join(" | ");

  return (
    <header className="site-header">
      <div className="container nav-container">
        <div className="logo">{logo}</div>
        <nav className="nav-links">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
