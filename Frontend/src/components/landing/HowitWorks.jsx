import { Col, Container, Row, Card } from "react-bootstrap"
import "./HowitWorks.css"

const HowItWorks = () => {
    return (
        <section id="how-it-works" style={{ borderBottom: "3px solid var(--ink)" }}>
            <Container style={{marginBottom:"5rem",marginTop:"5rem"}}>
                <h2 className="fw-bold mt-5 mb-4 hiw-title">How it works</h2>
                <Row className="g-4">
                    <Col md={4}>
                        <Card className="how-it-works-card">
                            <Card.Body>
                                <Card.Title className="card-title">1<br />
                                    <span className="card-title-text">Connect your Github</span>
                                </Card.Title>
                                <Card.Text>
                                    Type your username. We look at your projects.
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4}>
                        <Card className="how-it-works-card">
                            <Card.Body>
                                <Card.Title className="card-title">2<br />
                                    <span className="card-title-text">Fill a short form</span>
                                </Card.Title>
                                <Card.Text>
                                    Provide some details about yourself and your skills.
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4}>
                        <Card className="how-it-works-card">
                            <Card.Body>
                                <Card.Title className="card-title">3<br />
                                    <span className="card-title-text">Get your Portfolio</span>
                                </Card.Title>
                                <Card.Text>
                                    Preview it live and take the code home.
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>

        </section>
    )
}

export default HowItWorks
