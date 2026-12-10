import { NavLink } from 'react-router-dom'
import { LuFolderOpen, LuLayoutDashboard, LuSettings } from 'react-icons/lu'
import StarIcon from './StarIcon.jsx'
import { ROUTES } from '../../utils/routes.js'

const LINKS = [
  { to: ROUTES.dashboard, label: 'Dashboard', Icon: LuLayoutDashboard },
  { to: ROUTES.portfolios, label: 'My Portfolios', Icon: LuFolderOpen },
  { to: ROUTES.settings, label: 'Account Settings', Icon: LuSettings },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <StarIcon className="sidebar__star" />
        Portfolio Genie
      </div>
      <nav className="sidebar__nav" aria-label="Dashboard">
        {LINKS.map(({ to, label, Icon }) => (
          <NavLink key={to} to={to} end className="sidebar__link">
            <Icon aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
