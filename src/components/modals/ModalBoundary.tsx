import { Component, type ReactNode } from 'react'
import content from '../../content/modal-status.json'
import { BaseModal } from './BaseModal'

type ModalStatusProps = {
  onClose: () => void
  failed?: boolean
}

export function ModalStatus({ onClose, failed }: ModalStatusProps) {
  return (
    <BaseModal
      isOpen
      onClose={onClose}
      titleId="modal-status"
      title={failed ? content.error : content.loading}
      closeLabel={content.close}
    >
      {failed && (
        <button type="button" className="cta" onClick={() => window.location.reload()}>
          {content.reload}
        </button>
      )}
    </BaseModal>
  )
}

// React requires a class for an error boundary.
export class ModalBoundary extends Component<{ children: ReactNode; onClose: () => void }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed
      ? <ModalStatus failed onClose={this.props.onClose} />
      : this.props.children
  }
}
