import { Nav } from "react-bootstrap";

// Shared with the Topbar, which shows the same links in the mobile menu
export const pageLinks = ["Dashboard", "My Portfolios", "Account Settings"];

export default function Sidebar({ active, onSelect }) {
  return (
    <aside className="pg-sidebar d-none d-md-block">
      <Nav className="flex-column" activeKey={active} onSelect={onSelect}>
        {pageLinks.map((label) => (
          <Nav.Link key={label} eventKey={label}>
            {label}
          </Nav.Link>
        ))}
      </Nav>
    </aside>
  );
}
