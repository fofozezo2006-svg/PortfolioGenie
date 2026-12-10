import { Link } from 'react-router-dom'
import { Button, Col, Container, Row } from 'react-bootstrap'
import './NotFoundPage.css'

function NotFoundPage() {
  return (
    <div className="not-found-page min-vh-100 d-flex flex-column">
      <header className="nf-header">
        <Container className="py-3 py-md-4">
          <Link to="/" className="nf-brand">
            Portfolio Genie
          </Link>
        </Container>
      </header>

      <main className="flex-grow-1 d-flex align-items-center py-5">
        <Container>
          <Row className="justify-content-center">
            <Col xs={12} sm={10} md={8} lg={6}>
              <section className="nf-card text-center" aria-labelledby="nf-title">
                <span className="nf-badge">{'</404>'}</span>
                <p className="nf-code" aria-hidden="true">404</p>
                <h1 id="nf-title" className="nf-title">Page Not Found</h1>
                <p className="nf-text">
                  This page or portfolio URL doesn’t exist, or it hasn’t been
                  published yet. Check the address, or head somewhere familiar.
                </p>
                <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
                  <Button as={Link} to="/" variant="none" className="nf-btn nf-btn-primary">
                    Back to Home
                  </Button>
                  <Button as={Link} to="/dashboard" variant="none" className="nf-btn nf-btn-secondary">
                    Go to Dashboard
                  </Button>
                </div>
              </section>
            </Col>
          </Row>
        </Container>
      </main>

      <footer className="nf-footer text-center py-3">
        <Container>© 2026 Portfolio Genie. All rights reserved.</Container>
      </footer>
    </div>
  )
}

export default NotFoundPage
