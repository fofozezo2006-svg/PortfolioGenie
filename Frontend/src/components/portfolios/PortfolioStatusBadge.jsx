import { Badge } from 'react-bootstrap'

export default function PortfolioStatusBadge({ status }) {
  const published = status === 'Published'

  return (
    <Badge bg="" className={`status-badge status-badge--${published ? 'published' : 'draft'}`}>
      {published ? '☑' : '☐'} {status}
    </Badge>
  )
}
