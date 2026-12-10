
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import './Navbar.css'


function SiteNavbar() {
    return (
        <Navbar expand="lg" className="fw-bold" style={{borderBottom: "3px solid var(--ink)"}}>
            <Container className='nav-container'>
                <Navbar.Brand href="#home" style={{ fontSize: "2rem" }}>PortfolioGenie</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" className='toggle-menu'/>
                <Navbar.Collapse id="basic-navbar-nav" >
                    <Nav className="mx-auto">
                        <Nav.Link href="#how-it-works">How it works</Nav.Link>
                        <Nav.Link href="#templates">Templates</Nav.Link>
                    </Nav>
                    <Nav className="ms-auto">
                        <Button href="#sigup" className="login-btn me-2">Sign up</Button>
                        <Button href="#login" className="login-btn me-2">Login</Button>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>

    );
}

export default SiteNavbar;
