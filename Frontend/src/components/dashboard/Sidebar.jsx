import { Nav } from "react-bootstrap";
import {useNavigate} from "react-router-dom";
export default function Sidebar({ active, onSelect }) {
  const navigate = useNavigate();
  return (
    <aside className="pg-sidebar d-none d-md-block">
      <Nav className="flex-column" activeKey={active} onSelect={onSelect}>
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

    </aside>
  );
}