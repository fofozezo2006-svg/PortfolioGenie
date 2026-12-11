import { useCallback, useEffect, useState } from "react";
import { Button, Col, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import Topbar from "../components/dashboard/Topbar";
import Sidebar from "../components/dashboard/Sidebar";
import StatCard from "../components/dashboard/StatCard";

import "../components/dashboard/dashboard.css";

import {getMyPortfolios} from "../api/portfolioApi";
import { getMe } from "../api/userApi"; // Adjust to your actual file path

export default function Dashboard() {
  const [active, setActive] = useState("Dashboard");

  // User state
  const [userName, setUserName] = useState("there");

  // Portfolio state
  const [portfolios, setPortfolios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const total = portfolios.length;

  const published = portfolios.filter(
    (portfolio) => portfolio.isPublished
  ).length;

  // Fetch current user
  const loadUser = useCallback(async () => {
    try {
      const user = await getMe();
      setUserName(user.name || "there");
    } catch (error) {
      console.error("Failed to fetch user:", error);
    }
  }, []);

  // Fetch user's portfolios
  const loadPortfolios = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMyPortfolios();
      setPortfolios(data);
    } catch (error) {
      let message = "Something went wrong while loading your portfolios.";

      if (
        typeof error === "object" &&
        error !== null &&
        "response" in error
      ) {
        const apiError = error;

        message = apiError.response?.data?.message || message;
      } else if (error instanceof Error) {
        message = error.message;
      }

      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUser();
    loadPortfolios();
  }, [loadUser, loadPortfolios]);

  return (
    <>
      <Topbar
        userName={userName}
        active={active}
        onSelect={setActive}
      />

      <div className="pg-body">
        <Sidebar active={active} onSelect={setActive} />

        <main className="pg-main">
          <h1>Welcome back, {userName}!</h1>
          <p className="pg-subtitle">
            Manage your developer portfolios.
          </p>

          {loading ? (
            <div className="pg-state pg-loading">
              <div className="pg-spinner" />
              <p>Loading your portfolios...</p>
            </div>
          ) : error ? (
            <div className="pg-state pg-error" role="alert">
              <h2>Unable to load portfolios</h2>
              <p>{error}</p>

              <Button className="pg-btn" onClick={loadPortfolios}>
                Try Again
              </Button>
            </div>
          ) : (
            <>
              <Row className="g-4">
                <Col xs={12} sm={6} xl={4}>
                  <StatCard
                    label="Total portfolios"
                    value={total}
                  />
                </Col>

                <Col xs={12} sm={6} xl={4}>
                  <StatCard
                    label="Published portfolios"
                    value={published}
                  />
                </Col>
              </Row>

              {total === 0 && (
                <div className="pg-empty-state">
                  <h2>No portfolios yet</h2>
                  <p>
                    Start creating your first portfolio and showcase
                    your work.
                  </p>
                </div>
              )}

              <div className="pg-actions">
                <Button
                  className="pg-btn pg-btn-light"
                  onClick={() => navigate("/dashboard/portfolios")}
                >
                  View all portfolios
                </Button>

                <Button
                  className="pg-btn"
                  onClick={() =>
                    navigate("/dashboard/portfolios/new")
                  }
                >
                  + Create new portfolio
                </Button>
              </div>
            </>
          )}
        </main>
      </div>
    </>
  );
}