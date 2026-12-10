import { useNavigate } from 'react-router-dom'
import StarIcon from '../layout/StarIcon.jsx'
import { ROUTES } from '../../utils/routes.js'

export default function CreatePortfolioCard() {
  const navigate = useNavigate()

  return (
    <button type="button" className="create-card" onClick={() => navigate(ROUTES.templates)}>
      <StarIcon className="create-card__star" />
      <span className="create-card__title">+ Create New Portfolio</span>
      <span className="genie-mono">pick a template</span>
    </button>
  )
}
