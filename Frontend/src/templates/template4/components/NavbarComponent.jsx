import { useEffect, useState } from "react";
import { Container, Navbar, Nav } from "react-bootstrap";
import styles from "../GlassTechTemplate.module.css";

// Pixels from the top of the viewport where a section counts as "current".
const SPY_OFFSET = 120;

export default function NavbarComponent({ name, links }) {
  const [activeId, setActiveId] = useState(links[0]?.id);
  const [expanded, setExpanded] = useState(false);

  // Scroll spy: on every scroll, the last section whose top has passed the
  // offset line becomes the active link.
  useEffect(() => {
    const handleScroll = () => {
      let current = links[0]?.id;

      links.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= SPY_OFFSET) {
          current = id;
        }
      });

      // At the very bottom, short last sections never reach the offset line.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) current = links[links.length - 1]?.id;

      setActiveId(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [links]);

  // Smooth scroll to a section and close the mobile menu.
  const handleNavClick = (event, id) => {
    event.preventDefault();
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    setExpanded(false);
  };

  return (
    <Navbar
      expand="lg"
      sticky="top"
      expanded={expanded}
      onToggle={setExpanded}
      className={styles.glassNav}
    >
      <Container>
        <Navbar.Brand
          href="#glass-home"
          className={styles.brand}
          onClick={(e) => handleNavClick(e, links[0].id)}
        >
          {name}
          <span className={styles.brandDot}>.</span>
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="glass-nav-collapse"
          className={styles.toggler}
        />

        <Navbar.Collapse id="glass-nav-collapse">
          <Nav className="ms-auto">
            {links.map(({ id, label }) => (
              <Nav.Link
                key={id}
                href={`#${id}`}
                active={activeId === id}
                className={styles.navLink}
                onClick={(e) => handleNavClick(e, id)}
              >
                {label}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
