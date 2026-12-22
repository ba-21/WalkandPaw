import { useEffect, useState, type RefObject } from 'react'
import business from '../content/business.json'
import content from '../content/hero.json'
import { SectionLinks } from './SectionLinks'

type StickyHeaderProps = {
  heroRef: RefObject<HTMLElement | null>
  onOpenModal: () => void
}

export function StickyHeader({ heroRef, onOpenModal }: StickyHeaderProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0)
    })
    observer.observe(hero)
    return () => observer.disconnect()
  }, [heroRef])

  return (
    <div className="sticky-header" inert={!visible}>
      <a className="sticky-brand tahu" href="#top" aria-label={content.navigation.top}>
        <img src="/assets/icons/headerLogo.svg" alt="" width="40" height="40" />
        {content.brandName}
      </a>
      <SectionLinks />
      <a className="sticky-phone" href={`tel:${business.tel}`} aria-label={`Telefon ${business.phoneDisplay}`}>
        <img src="/assets/icons/telefon.svg" alt="" width="20" height="20" />
      </a>
      <button type="button" className="cta" onClick={onOpenModal}>
        {content.navigation.contact}
      </button>
    </div>
  )
}
