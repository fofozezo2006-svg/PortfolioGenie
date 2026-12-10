import { Card } from 'react-bootstrap'
import PortfolioThumbnail from './PortfolioThumbnail.jsx'
import PortfolioName from './PortfolioName.jsx'
import TemplateName from './TemplateName.jsx'
import PortfolioStatusBadge from './PortfolioStatusBadge.jsx'
import EditButton from './EditButton.jsx'
import PortfolioActionsMenu from './PortfolioActionsMenu.jsx'
import { formatDate } from '../../utils/formatDate.js'

export default function PortfolioCard({ portfolio, onDelete }) {
  const { id, name, templateName, status, thumbnailUrl, updatedAt } = portfolio
  const updated = formatDate(updatedAt)

  return (
    <Card as="article" className="genie-card portfolio-card h-100">
      <PortfolioThumbnail url={thumbnailUrl} templateName={templateName} />
      <Card.Body className="d-flex flex-column p-4">
        <div className="mb-3">
          <PortfolioStatusBadge status={status} />
        </div>
        <PortfolioName name={name} />
        <TemplateName templateName={templateName} />
        {updated && <p className="portfolio-card__date">Updated {updated}</p>}
        <div className="d-flex gap-3 mt-auto pt-2">
          <EditButton portfolioId={id} />
          <PortfolioActionsMenu portfolio={portfolio} onDelete={onDelete} />
        </div>
      </Card.Body>
    </Card>
  )
}
