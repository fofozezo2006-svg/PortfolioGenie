import { Button } from "react-bootstrap";

export default function PortfolioCard({ name, status, onEdit }) {
  const isPublished = status === "Published";
  return (
    <div className="pg-card pg-portfolio">
      <h3>{name}</h3>
      <span className={`pg-status ${isPublished ? "published" : "draft"}`}>{status}</span>
      <div>
        <Button className="pg-btn pg-btn-light" onClick={onEdit}>
          Edit
        </Button>
      </div>
    </div>
  );
}
