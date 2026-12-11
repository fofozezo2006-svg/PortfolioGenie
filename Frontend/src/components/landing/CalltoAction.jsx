import { Button, Container } from "react-bootstrap"
import './CalltoAction.css'
import { useNavigate } from 'react-router-dom';
const CalltoAction = () => {
    const navigate = useNavigate();
    return (
        <section style={{ backgroundColor: "var(--ink)" }} className="py-3">
            <Container className="text-center py-5">
                <h2 className="fw-bold mb-4" style={{ fontSize: "2.5rem", color: "var(--paper)" }}>Ready to start?</h2>
                <Button className="cta-btn" onClick={() => navigate('/dashboard')}>Build my Portfolio</Button>
            </Container>
        </section>
    )
}

export default CalltoAction
