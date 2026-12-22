import content from '../content/packages.json'
import subscription from '../content/subscription.json'
import { withDelay } from '../utils/withDelay'
import { SubscriptionSection } from './SubscriptionSection'

type PackagesSectionProps = {
  onEnquire: () => void
}

export function PackagesSection({ onEnquire }: PackagesSectionProps) {
  return (
    <section
      id="pakete"
      className="card span-12 anchor-target pricing"
      style={withDelay(260)}
      aria-labelledby="pakete-title"
    >
      <div>
        <h2 id="pakete-title" className="section-title tahu">{content.title}</h2>
        <div className="packages">
          {content.packages.map(pack => (
            <div className="package" key={pack.title}>
              <span className="tahu">{pack.title}</span>
              <span className="bold">{pack.subtitle}</span>
              <span>{pack.price}</span>
            </div>
          ))}
        </div>
        {content.notes.map(note => <p className="note note-bullet" key={note}>{note}</p>)}
        <h3>{subscription.extrasTitle}</h3>
        <ul>{subscription.extras.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
      <SubscriptionSection onEnquire={onEnquire} />
    </section>
  )
}
