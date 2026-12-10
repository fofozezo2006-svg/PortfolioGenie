import PageTitle from './PageTitle.jsx'
import CreatePortfolioButton from './CreatePortfolioButton.jsx'

export default function PageHeader() {
  return (
    <header className="page-header">
      <PageTitle title="My Portfolios" subtitle="Edit, preview and manage your work." />
      <CreatePortfolioButton />
    </header>
  )
}
