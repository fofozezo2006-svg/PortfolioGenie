import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getPortfolioBySlug } from "../api/portfolioApi";
import type { Portfolio } from "../api/portfolioApi";

import CreativeTemplate from "../templates/template1/CreativeTemplate";
import GlassTechTemplate from "../templates/template2/GlassTechTemplate";

export default function PublicPortfolioPage() {
  const { slug } = useParams<{ slug: string }>();

  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!slug) {
      setError("Portfolio not found.");
      setLoading(false);
      return;
    }

    let isMounted = true;

    const fetchPortfolio = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getPortfolioBySlug(slug);

        if (isMounted) {
          setPortfolio(data);
        }
      } catch (err: any) {
        if (isMounted) {
          setError(
            err.response?.data?.message ||
              "Unable to load this portfolio."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchPortfolio();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="public-portfolio-loading">
        Loading portfolio...
      </div>
    );
  }

  if (error || !portfolio) {
    return (
      <div className="public-portfolio-error">
        <h1>Portfolio Not Found</h1>
        <p>{error || "This portfolio does not exist or is not published."}</p>
      </div>
    );
  }

  // Render the correct template based on the portfolio's template property.
  if (portfolio.template === "creative") {
    return <CreativeTemplate portfolio={portfolio} />;
  }

  if (portfolio.template === "glass-tech") {
    return <GlassTechTemplate portfolio={portfolio} />;
  }

  return (
    <div className="public-portfolio-error">
      <h1>Unsupported Template</h1>
      <p>This portfolio uses an unsupported template.</p>
    </div>
  );
}