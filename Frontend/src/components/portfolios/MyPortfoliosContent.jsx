import { useState } from 'react'
import { usePortfolios } from '../../hooks/usePortfolios.js'
import PageHeader from './PageHeader.jsx'
import PortfolioGrid from './PortfolioGrid.jsx'
import EmptyState from './EmptyState.jsx'
import LoadingState from './LoadingState.jsx'
import ErrorState from './ErrorState.jsx'
import DeleteConfirmationDialog from './DeleteConfirmationDialog.jsx'
import '../../styles/portfolios.css'

export default function MyPortfoliosContent() {
  const { portfolios, loading, error, refetch, handleDeletePortfolio } = usePortfolios()
  const [target, setTarget] = useState(null)
  const [showDialog, setShowDialog] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  const openDialog = (portfolio) => {
    setTarget(portfolio)
    setDeleteError('')
    setShowDialog(true)
  }

  const confirmDelete = async () => {
    setDeleting(true)
    setDeleteError('')
    try {
      await handleDeletePortfolio(target.id)
      setShowDialog(false)
    } catch (err) {
      setDeleteError(err.message)
    } finally {
      setDeleting(false)
    }
  }

  const renderBody = () => {
    if (loading) return <LoadingState />
    if (error) return <ErrorState message={error.message} onRetry={refetch} />
    if (portfolios.length === 0) return <EmptyState />
    return <PortfolioGrid portfolios={portfolios} onDelete={openDialog} />
  }

  return (
    <>
      <PageHeader />
      {renderBody()}
      <DeleteConfirmationDialog
        show={showDialog}
        portfolioName={target?.name}
        deleting={deleting}
        error={deleteError}
        onCancel={() => setShowDialog(false)}
        onConfirm={confirmDelete}
      />
    </>
  )
}
