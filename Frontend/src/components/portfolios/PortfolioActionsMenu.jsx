import { Dropdown } from 'react-bootstrap'
import { LuEllipsisVertical } from 'react-icons/lu'
import PreviewAction from './PreviewAction.jsx'
import DeleteAction from './DeleteAction.jsx'

export default function PortfolioActionsMenu({ portfolio, onDelete }) {
  return (
    <Dropdown align="end">
      <Dropdown.Toggle
        variant="genie-light"
        className="actions-toggle"
        aria-label={`More actions for ${portfolio.name}`}
      >
        <LuEllipsisVertical aria-hidden="true" />
      </Dropdown.Toggle>
      <Dropdown.Menu className="genie-menu">
        <PreviewAction portfolioId={portfolio.id} />
        {/* v2: <RenameAction portfolio={portfolio} />  (service: renamePortfolio) */}
        {/* v2: <DuplicateAction portfolioId={portfolio.id} />  (service: duplicatePortfolio) */}
        <Dropdown.Divider />
        <DeleteAction onSelect={() => onDelete(portfolio)} />
      </Dropdown.Menu>
    </Dropdown>
  )
}
