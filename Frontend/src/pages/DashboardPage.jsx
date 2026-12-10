import { useState } from "react";
import { Button, Col, Row } from "react-bootstrap";
import Topbar from "../components/dashboard/Topbar";
import Sidebar from "../components/dashboard/Sidebar";
import StatCard from "../components/dashboard/StatCard";
import PortfolioCard from "../components/dashboard/PortfolioCard";
import '../components/dashboard/dashboard.css'
import '../components/dashboard/pageLinks.js'

const userName = "Ahmed";

// Replace with real data from your API later
const portfolios = [
  { id: 1, name: "Portfolio 1", status: "Published" },
  { id: 2, name: "Portfolio 2", status: "Draft" },
  { id: 3, name: "Portfolio 3", status: "Published" },
];

export default function Dashboard() {
  const [active, setActive] = useState("Dashboard");
  const total = portfolios.length;
  const published = portfolios.filter((p) => p.status === "Published").length;
  const recent = portfolios.slice(0, 2);

  return (
    <>
      <Topbar userName={userName} active={active} onSelect={setActive} />
      <div className="pg-body">
        <Sidebar active={active} onSelect={setActive} />
        <main className="pg-main">
          <h1>Welcome back, {userName}!</h1>
          <p className="pg-subtitle">Manage your developer portfolios.</p>

          <Row className="g-4">
            <Col xs={12} sm={6} xl={4}>
              <StatCard label="Total portfolios" value={total} />
            </Col>
            <Col xs={12} sm={6} xl={4}>
              <StatCard label="Published portfolios" value={published} />
            </Col>
          </Row>

          <h2 className="pg-section-title">Recent portfolios</h2>
          <Row className="g-4">
            {recent.map((p) => (
              <Col xs={12} sm={6} xl={4} key={p.id}>
                <PortfolioCard
                  name={p.name}
                  onEdit={() => console.log("Edit", p.id)}
                />
              </Col>
            ))}
          </Row>

          <div className="pg-actions">
            <Button className="pg-btn pg-btn-light">View all portfolios</Button>
            <Button className="pg-btn">+   Create new portfolio</Button>
          </div>
        </main>
      </div>
    </>
  );
}
