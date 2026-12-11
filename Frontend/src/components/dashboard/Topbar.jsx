import { Container, Form, Nav, Navbar, NavDropdown } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
export default function Topbar({ userName = "Ahmed", active, onSelect }) {
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  const navigate = useNavigate();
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
            <Nav.Link onClick={() => navigate("/dashboard")} eventKey="Dashboard">
              Dashboard
            </Nav.Link>
            <Nav.Link onClick={() => navigate("/dashboard/portfolios")} eventKey="MyPortfolios">
              My Portfolios
            </Nav.Link>
            <Nav.Link onClick={() => navigate("/dashboard/portfolios/new")} eventKey="CreateNewPortfolio">
              Create New Portfolio
            </Nav.Link>
            <Nav.Link onClick={() => navigate("/dashboard/settings")} eventKey="AccountSettings">
              Account Settings
            </Nav.Link>
          </Nav>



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
              <NavDropdown.Item onClick={() => navigate("/dashboard/settings")} >Account settings</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item onClick={handleLogout}>Log out</NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}