import { Button, Card } from 'react-bootstrap'

export default function ErrorState({ message, onRetry }) {
  return (
    <Card className="genie-card text-center" role="alert">
      <Card.Body className="py-5 px-4">
        <h2 className="state-title">We couldn&apos;t load your portfolios</h2>
        <p className="mb-4">{message}</p>
        <Button variant="genie" onClick={onRetry}>
          Try again
        </Button>
      </Card.Body>
    </Card>
  )
}
