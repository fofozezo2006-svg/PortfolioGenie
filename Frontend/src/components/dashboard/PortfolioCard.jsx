import { Button } from "react-bootstrap";

export default function PortfolioCard({ name, onEdit }) {
  return (
    <div className="pg-card pg-portfolio">
      <h3>{name}</h3>
      <div>
        <Button className="pg-btn pg-btn-light" onClick={onEdit}>
          Edit
        </Button>
      </div>
    </div>
  );
}
