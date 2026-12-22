import { lazy, Suspense, useRef, useState } from 'react'
import { ModalBoundary, ModalStatus } from './components/modals/ModalBoundary'
import { AboutSection } from './components/AboutSection'
import { FooterSection } from './components/FooterSection'
import { GallerySection } from './components/GallerySection'
import { HeroSection } from './components/HeroSection'
import { IndividualCareSection } from './components/IndividualCareSection'
import { PackagesSection } from './components/PackagesSection'
import { ReviewsSection } from './components/ReviewsSection'
import { StickyHeader } from './components/StickyHeader'
import { WelcomeSection } from './components/WelcomeSection'
import { WhyDogwalkingSection } from './components/WhyDogwalkingSection'

const ContactModal = lazy(() =>
  import('./components/modals/ContactModal').then(({ ContactModal }) => ({ default: ContactModal })),
)
const LegalModal = lazy(() =>
  import('./components/modals/LegalModal').then(({ LegalModal }) => ({ default: LegalModal })),
)
const MapModal = lazy(() =>
  import('./components/modals/MapModal').then(({ MapModal }) => ({ default: MapModal })),
)

type ActiveModal = 'contact' | 'subscription' | 'map' | 'impressum' | 'agb'

export default function App() {
  const heroRef = useRef<HTMLElement>(null)
  const [activeModal, setActiveModal] = useState<ActiveModal | null>(null)
  const openModal = () => setActiveModal('contact')
  const enquire = () => setActiveModal('subscription')
  const closeModal = () => setActiveModal(null)

  return (
    <div className="page" id="top">
      <StickyHeader heroRef={heroRef} onOpenModal={openModal} />
      <div className="bento-grid">
        <HeroSection ref={heroRef} onOpenModal={openModal} />

        <WelcomeSection />

        <WhyDogwalkingSection />

        <IndividualCareSection />

        <PackagesSection onEnquire={enquire} />

        <GallerySection />

        <AboutSection onOpenMapModal={() => setActiveModal('map')} />

        <ReviewsSection />

        <FooterSection onOpenModal={openModal} onOpenLegal={setActiveModal} />
      </div>

      {activeModal && (
        <ModalBoundary onClose={closeModal}>
          <Suspense fallback={<ModalStatus onClose={closeModal} />}>
            {activeModal === 'contact' || activeModal === 'subscription' ? (
              <ContactModal isOpen subscription={activeModal === 'subscription'} onClose={closeModal} />
            ) : activeModal === 'map' ? (
              <MapModal isOpen onClose={closeModal} />
            ) : (
              <LegalModal active={activeModal} onClose={closeModal} />
            )}
          </Suspense>
        </ModalBoundary>
      )}
    </div>
  )
}
