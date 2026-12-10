import { Button } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '../../utils/routes.js'

export default function CreatePortfolioButton() {
  const navigate = useNavigate()

  return (
    <Button variant="genie" size="lg" onClick={() => navigate(ROUTES.templates)}>
      + Create New Portfolio
    </Button>
  )
}
