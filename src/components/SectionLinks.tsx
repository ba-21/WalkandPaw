import content from '../content/hero.json'

export function SectionLinks() {
  return (
    <nav className="hero-links" aria-label="Schnellnavigation">
      <a href="#leistungen">{content.navigation.services}</a>
      <a href="#pakete">{content.navigation.packages}</a>
      <a href="#kundenstimmen">{content.navigation.reviews}</a>
    </nav>
  )
}
