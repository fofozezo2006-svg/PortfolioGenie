import { useState, useEffect } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import styles from "../WarmEditorialTemplate.module.css";

const links = [
  { id: "warm-about", label: "About" },
  { id: "warm-skills", label: "Skills" },
  { id: "warm-projects", label: "Projects" },
  { id: "warm-education", label: "Education" },
  { id: "warm-contact", label: "Contact" },
];

// Smooth scroll done in JS so no global `html { scroll-behavior }` is needed,
// and the host app's URL hash / router is left untouched.
function scrollToId(event, id) {
  event.preventDefault();
  const element = document.getElementById(id);
  if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
}

function NavbarComponent({ logo }) {
  // id of the section currently on screen ("" = top of the page)
  const [activeId, setActiveId] = useState("");

  // Scroll spy: update the active link whenever the page scrolls
  useEffect(() => {
    const updateActiveLink = () => {
      // At the very bottom, always highlight the last link (Contact)
      const reachedBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 5;

      if (reachedBottom) {
        setActiveId(links[links.length - 1].id);
        return;
      }

      // Otherwise, the active section is the last one whose top
      // has scrolled past 120px from the top of the viewport
      let current = "";
      links.forEach((link) => {
        const section = document.getElementById(link.id);
        if (section && section.getBoundingClientRect().top <= 120) {
          current = link.id;
        }
      });
      setActiveId(current);
    };

    updateActiveLink(); // run once on mount
    window.addEventListener("scroll", updateActiveLink);
    return () => window.removeEventListener("scroll", updateActiveLink);
  }, []);

  return (
    <Navbar expand="lg" sticky="top" collapseOnSelect className={styles.topbar}>
      <Container>
        <Navbar.Brand
          href="#warm-top"
          onClick={(e) => scrollToId(e, "warm-top")}
          className={styles.brand}
        >
          {logo || "LOGO"}
          <span className={styles.brandDot}>.</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="warm-navbar" />
        <Navbar.Collapse id="warm-navbar">
          <Nav className="ms-auto">
            {links.map((link) => (
              <Nav.Link
                key={link.id}
                href={`#${link.id}`}
                active={activeId === link.id}
                onClick={(e) => scrollToId(e, link.id)}
                className={`${styles.navLink} ${
                  activeId === link.id ? styles.navLinkActive : ""
                }`}
              >
                {link.label}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComponent;