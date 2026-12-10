import { Button, Modal, Spinner } from 'react-bootstrap'

export default function DeleteConfirmationDialog({
  show,
  portfolioName,
  deleting,
  error,
  onCancel,
  onConfirm,
}) {
  // While a delete is in flight the dialog cannot be dismissed.
  const close = () => {
    if (!deleting) onCancel()
  }

  return (
    <Modal show={show} onHide={close} centered contentClassName="genie-modal">
      <Modal.Header closeButton>
        <Modal.Title as="h2">Delete portfolio?</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p className="mb-0">
          <strong>{portfolioName}</strong> will be permanently deleted. This can&apos;t be undone.
        </p>
        {error && (
          <p className="delete-error" role="alert">
            {error}
          </p>
        )}
      </Modal.Body>
      <Modal.Footer className="gap-2">
        <Button variant="genie-light" onClick={close} disabled={deleting}>
          Cancel
        </Button>
        <Button variant="genie" onClick={onConfirm} disabled={deleting}>
          {deleting && <Spinner animation="border" size="sm" className="me-2" aria-hidden="true" />}
          {deleting ? 'Deleting…' : 'Delete'}
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
