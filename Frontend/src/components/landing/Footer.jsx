import { Container } from 'react-bootstrap'

const Footer = () => {
  return (
    <footer>
        <Container>
            <p className="py-3 mb-0" style={{color:"var(--ink)", '@media (maxWidth: 767px)': {fontSize: "5px"}}}>© 2024 Portfolio Genie. All rights reserved.</p>
        </Container>
    </footer>
  )
}

export default Footer
