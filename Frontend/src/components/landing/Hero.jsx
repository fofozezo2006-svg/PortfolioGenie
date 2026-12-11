import { Button, Col, Container, Row   } from 'react-bootstrap'
import './Hero.css'
import heroImg from './assets/images/hero-collage.png'
import { useNavigate } from 'react-router-dom';
const Hero = () => {
  const navigate = useNavigate();
  return (
    <section style={{borderBottom: "3px solid var(--ink)"}}>
      <Container className="hero-container mb-3" >
        <Row className='align-items-start'>
          <Col md={6}>
            <h1 className='hero-head'>
              Your code deserves a better <br/><span className='highlighted-text'>introduction</span>
            </h1>
            <p className='hero-head-desc'>
              Connect your Github. We publish your project description and build your portfolio in minutes.
            </p>
            <Button className='make-port-btn' onClick={() => navigate('/dashboard')}>
              Make my portfolio
            </Button>
          </Col>
          <Col md={6}>
            <img src={heroImg} alt="Hero" className='img-fluid' />
          </Col>

        </Row>
      </Container>
    </section>
  )
}

export default Hero
