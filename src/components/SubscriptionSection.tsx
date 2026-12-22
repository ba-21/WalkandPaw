import content from '../content/subscription.json'

type SubscriptionSectionProps = {
  onEnquire: () => void
}

export function SubscriptionSection({ onEnquire }: SubscriptionSectionProps) {
  return (
    <section id="abo" className="monthly-plan anchor-target" aria-labelledby="abo-title">
      <h3 id="abo-title" className="tahu">{content.title}</h3>
      <p>{content.intro}</p>
      <table>
        <caption>{content.plansTitle}</caption>
        <thead>
          <tr>
            <th scope="col">{content.frequencyLabel}</th>
            <th scope="col">{content.priceLabel}</th>
            <th scope="col">{content.daysLabel}</th>
          </tr>
        </thead>
        <tbody>
          {content.plans.map(plan => (
            <tr key={plan.frequency}>
              <th scope="row">{plan.frequency}×</th>
              <td>{plan.price} €</td>
              <td>{plan.days}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>{content.billing}</p>
      <p>{content.holiday}</p>
      <details>
        <summary>{content.benefitsTitle}</summary>
        <ul>{content.benefits.map(item => <li key={item}>{item}</li>)}</ul>
      </details>
      <button type="button" className="cta" onClick={onEnquire}>{content.contactLabel}</button>
    </section>
  )
}
