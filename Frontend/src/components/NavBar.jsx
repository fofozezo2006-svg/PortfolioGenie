
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useNavigate } from 'react-router-dom';
import './Navbar.css'


function SiteNavbar() {
    const navigate = useNavigate();
    return (
        <Navbar expand="lg" className="fw-bold" style={{borderBottom: "3px solid var(--ink)"}}>
            <Container className='nav-container'>
                <Navbar.Brand className='brand' onClick={() => {navigate('/')}} style={{ fontSize: "2rem" }}>PortfolioGenie</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" className='toggle-menu'/>
                <Navbar.Collapse id="basic-navbar-nav" >
                    <Nav className="ms-auto">
                        <Button onClick={() => {navigate('/register')}} className="login-btn me-2">Sign up</Button>
                        <Button onClick={() => {navigate('/login')}} className="login-btn me-2">Login</Button>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>

    );
}

export default SiteNavbar;
