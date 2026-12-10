import { Card } from 'react-bootstrap'
import CreatePortfolioButton from './CreatePortfolioButton.jsx'
import StarIcon from '../layout/StarIcon.jsx'

export default function EmptyState() {
  return (
    <Card className="genie-card text-center">
      <Card.Body className="py-5 px-4">
        <StarIcon className="state-star" />
        <h2 className="state-title">No portfolios yet</h2>
        <p className="mb-4">Pick a template and make your first one.</p>
        <CreatePortfolioButton />
      </Card.Body>
    </Card>
  )
}
