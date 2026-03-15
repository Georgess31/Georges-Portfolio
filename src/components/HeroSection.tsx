import type { PortfolioContent } from '../content/portfolio'
import heroImage from '../assets/hero.png'

interface HeroSectionProps {
  content: PortfolioContent
}

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <section id="top" className="hero-section section-block">
      <div className="hero-panel hero-enter" data-reveal>
        <div className="hero-content-wrap">
          <div className="hero-copy">
            <p className="eyebrow">Portfolio</p>
            <h1>{content.name}</h1>
            <p className="hero-headline">{content.headline}</p>
            <p className="hero-profile">{content.profile}</p>
            <div className="hero-meta">
              <span>{content.location}</span>
            </div>
          </div>
          <div className="hero-figure-wrap">
            <img className="hero-figure" src={heroImage} alt={`${content.name} avatar illustration`} />
          </div>
        </div>
        <div className="hero-actions">
          <a className="button button-secondary" href={content.cvDownloadPath} download>
            Download CV (PDF)
          </a>
        </div>
      </div>
    </section>
  )
}
