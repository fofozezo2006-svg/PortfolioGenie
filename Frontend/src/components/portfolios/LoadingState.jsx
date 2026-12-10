import { Card, Col, Placeholder, Row, Spinner } from 'react-bootstrap'

export default function LoadingState() {
  return (
    <div role="status">
      <div className="d-flex align-items-center gap-2 mb-3">
        <Spinner animation="border" size="sm" aria-hidden="true" />
        <span className="genie-mono">Loading your portfolios…</span>
      </div>
      <Row xs={1} md={2} xl={3} className="g-4 pe-2" aria-hidden="true">
        {[1, 2, 3].map((key) => (
          <Col key={key}>
            <Card className="genie-card">
              <div className="thumb" />
              <Card.Body className="p-4">
                <Placeholder as="p" animation="glow">
                  <Placeholder xs={8} />
                </Placeholder>
                <Placeholder as="p" animation="glow" className="mb-0">
                  <Placeholder xs={5} />
                </Placeholder>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  )
}
