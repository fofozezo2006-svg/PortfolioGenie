import { Container, Form, Nav, Navbar, NavDropdown } from "react-bootstrap";
import { pageLinks } from "./pageLinks";

export default function Topbar({ userName = "Ahmed", active, onSelect }) {
  return (
    <Navbar expand="md" sticky="top" collapseOnSelect className="pg-topbar fw-bold">
      <Container fluid className="p-0">
        <Navbar.Brand href="#home" className="pg-logo">
          Portfolio Genie
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="dashboard-navbar" className="pg-toggle" />

        <Navbar.Collapse id="dashboard-navbar">
          {/* Sidebar links: only shown inside the collapsed menu on mobile */}
          <Nav
            className="d-md-none pg-mobile-links"
            activeKey={active}
            onSelect={onSelect}
          >
            {pageLinks.map((label) => (
              <Nav.Link key={label} eventKey={label}>
                {label}
              </Nav.Link>
            ))}
          </Nav>

          <Form.Control
            type="search"
            placeholder="Search portfolios"
            aria-label="Search portfolios"
            className="pg-search my-2 my-md-0 mx-md-auto"
          />

          <Nav className="ms-md-auto">
            <NavDropdown
              align="end"
              id="avatar-menu"
              className="pg-user-dropdown"
              title={
                <span className="d-inline-flex align-items-center gap-2">
                  <span className="pg-avatar">{userName[0]}</span>
                  <span>{userName}</span>
                </span>
              }
            >
              <NavDropdown.Item href="#settings">Account settings</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#logout">Log out</NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
