import { Col, Row } from 'react-bootstrap'
import PortfolioCard from './PortfolioCard.jsx'
import CreatePortfolioCard from './CreatePortfolioCard.jsx'

export default function PortfolioGrid({ portfolios, onDelete }) {
  return (
    <Row xs={1} md={2} xl={3} className="g-4 pb-2 pe-2">
      {portfolios.map((portfolio) => (
        <Col key={portfolio.id}>
          <PortfolioCard portfolio={portfolio} onDelete={onDelete} />
        </Col>
      ))}
      <Col>
        <CreatePortfolioCard />
      </Col>
    </Row>
  )
}
