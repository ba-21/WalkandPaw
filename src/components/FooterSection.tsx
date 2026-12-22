import { useSyncExternalStore } from 'react'
import business from '../content/business.json'
import { withDelay } from '../utils/withDelay'
import footerContent from '../content/footer.json'
import { IconButton } from './ui/IconButton'
import { IconLink } from './ui/IconLink'

type FooterSectionProps = {
  onOpenModal: () => void
  onOpenLegal: (modal: 'impressum' | 'agb') => void
}

function subscribeToClock(checkYear: () => void) {
  document.addEventListener('visibilitychange', checkYear)
  return () => document.removeEventListener('visibilitychange', checkYear)
}

export function FooterSection({ onOpenModal, onOpenLegal }: FooterSectionProps) {
  // The static page can outlive the year it was built in.
  const year = useSyncExternalStore(subscribeToClock, () => new Date().getFullYear(), () => null)

  return (
    <footer className="card span-12 footer" style={withDelay(500)}>
      <div className="footer-left">
        <div className="contact-list">
          <IconLink
            href={`tel:${business.tel}`}
            ariaLabel={footerContent.phone.ariaLabel}
            dataTooltip={business.phoneDisplay}
            src="/assets/icons/telefon.svg"
          />
          <IconButton
            ariaLabel={footerContent.email.ariaLabel}
            dataTooltip={business.email}
            src="/assets/icons/mail.svg"
            onClick={onOpenModal}
          />
          <IconLink
            href={business.instagram}
            target="_blank"
            rel="noreferrer"
            ariaLabel={footerContent.instagram.ariaLabel}
            dataTooltip={business.instagram.replace('https://www.', '')}
            src="/assets/icons/instagram.svg"
          />
        </div>
      </div>
      <div className="footer-copy tahu">
        &copy; {year} {footerContent.copyright}
      </div>
      <span className="footer-links">
        <button
          type="button"
          className="link-button"
          onClick={() => onOpenLegal('impressum')}
        >
          {footerContent.legal.impressumLabel}
        </button>{' '}
        /{' '}
        <button type="button" className="link-button" onClick={() => onOpenLegal('agb')}>
          {footerContent.legal.agbLabel}
        </button>
      </span>
    </footer>
  )
}
