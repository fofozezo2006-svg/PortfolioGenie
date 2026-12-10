import { Button, Card } from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router-dom'
import DashboardLayout from '../components/layout/DashboardLayout.jsx'
import PageTitle from '../components/portfolios/PageTitle.jsx'
import { ROUTES } from '../utils/routes.js'

export default function PlaceholderPage({ title }) {
  const { id } = useParams()
  const navigate = useNavigate()

  return (
    <DashboardLayout>
      <PageTitle title={title} />
      <Card className="genie-card mt-4">
        <Card.Body className="p-4">
          <p className="mb-2">This page is coming soon.</p>
          {id && <p className="genie-mono mb-2">Portfolio ID: {id}</p>}
          <Button variant="genie" className="mt-2" onClick={() => navigate(ROUTES.portfolios)}>
            Back to My Portfolios
          </Button>
        </Card.Body>
      </Card>
    </DashboardLayout>
  )
}
