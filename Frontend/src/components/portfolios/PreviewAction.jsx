import { Dropdown } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '../../utils/routes.js'

export default function PreviewAction({ portfolioId }) {
  const navigate = useNavigate()

  return (
    <Dropdown.Item as="button" onClick={() => navigate(ROUTES.preview(portfolioId))}>
      Preview
    </Dropdown.Item>
  )
}
