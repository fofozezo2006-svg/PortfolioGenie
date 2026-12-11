import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyPortfolios } from "../api/portfolioApi";

import creativeDark from "../assets/creative-dark.jpeg";
import glassTech from "../assets/glasstech.jpeg";

import styles from "./MyPortfoliosPage.module.css";

type Portfolio = Awaited<ReturnType<typeof getMyPortfolios>>[number];

export default function MyPortfoliosPage() {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchPortfolios = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getMyPortfolios();

        if (isMounted) {
          setPortfolios(data);
        }
      } catch (err) {
        if (isMounted) {
          const message =
            typeof err === "object" &&
              err !== null &&
              "response" in err
              ? (err as {
                response?: { data?: { message?: string } };
              }).response?.data?.message
              : undefined;

          setError(message || "Unable to load your portfolios.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchPortfolios();

    return () => {
      isMounted = false;
    };
  }, []);

  const getTemplateImage = (template: string) => {
    switch (template) {
      case "glass-tech":
        return glassTech;

      case "creative":
      default:
        return creativeDark;
    }
  };

  if (loading) {
    return (
      <div className={styles.stateContainer}>
        <div className={styles.loader} />
        <p>Loading your portfolios...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.stateContainer}>
        <h2>Something went wrong</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <main className={styles.page}>
      <Link to="/dashboard" className={styles.dashboardButton}>
        ← Back to Dashboard
      </Link>
      <header className={styles.header}>
        <div>
          <span className={styles.eyebrow}>YOUR WORKSPACE</span>
          <h1>My Portfolios</h1>
          <p>Manage and preview all your portfolios in one place.</p>
        </div>

        <span className={styles.portfolioCount}>
          {portfolios.length}{" "}
          {portfolios.length === 1 ? "Portfolio" : "Portfolios"}
        </span>
      </header>

      {portfolios.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>✦</div>
          <h2>No portfolios yet</h2>
          <p>
            You haven't created any portfolios. Start building your first
            portfolio to showcase your work.
          </p>
        </div>
      ) : (
        <section className={styles.grid}>
          {portfolios.map((portfolio) => (
            <article key={portfolio._id} className={styles.card}>
              <div className={styles.imageContainer}>
                <img
                  src={getTemplateImage(portfolio.template as string)}
                  alt={`${portfolio.template} portfolio template preview`}
                  className={styles.previewImage}
                />

                <span className={styles.templateBadge}>
                  {portfolio.template === "glass-tech"
                    ? "Glass Tech"
                    : "Creative"}
                </span>

                <span
                  className={`${styles.statusBadge} ${portfolio.isPublished
                      ? styles.published
                      : styles.unpublished
                    }`}
                >
                  <span className={styles.statusDot} />
                  {portfolio.isPublished ? "Published" : "Draft"}
                </span>
              </div>

              <div className={styles.cardContent}>
                <div className={styles.cardHeading}>
                  <h2>{portfolio.title}</h2>
                  <span className={styles.cardArrow}>↗</span>
                </div>

                {portfolio.description && (
                  <p className={styles.description}>
                    {portfolio.description}
                  </p>
                )}

                <div className={styles.cardFooter}>
                  <span className={styles.templateName}>
                    {portfolio.template === "glass-tech"
                      ? "Glass Tech Template"
                      : "Creative Template"}
                  </span>

                  {portfolio.isPublished ? (
                    <Link
                      to={`/portfolio/${portfolio.slug}`}
                      className={styles.viewButton}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Portfolio <span>↗</span>
                    </Link>
                  ) : (
                    <span className={styles.draftLabel}>Not published</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}