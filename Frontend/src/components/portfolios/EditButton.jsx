import { Button } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '../../utils/routes.js'

export default function EditButton({ portfolioId }) {
  const navigate = useNavigate()

  return (
    <Button
      variant="genie"
      className="flex-grow-1"
      onClick={() => navigate(ROUTES.editor(portfolioId))}
    >
      Edit
    </Button>
  )
}
