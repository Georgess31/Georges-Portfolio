export interface TimelineItem {
  heading: string
  subheading: string
  timeframe: string
  details: string[]
  location?: string
}

interface TimelineSectionProps {
  id: string
  title: string
  items: TimelineItem[]
}

export function TimelineSection({ id, title, items }: TimelineSectionProps) {
  return (
    <section id={id} className="section-block">
      <div className="section-header" data-reveal>
        <p className="eyebrow">Section</p>
        <h2>{title}</h2>
      </div>
      <div className="timeline-grid">
        {items.map((item, index) => (
          <article
            key={`${item.heading}-${item.subheading}`}
            className="surface-card timeline-card"
            data-reveal
            style={{ ['--reveal-index' as string]: index }}
          >
            <div className="timeline-topline">
              <p className="timeline-time">{item.timeframe}</p>
              {item.location ? <p className="timeline-location">{item.location}</p> : null}
            </div>
            <h3>{item.heading}</h3>
            <p className="timeline-role">{item.subheading}</p>
            <ul>
              {item.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
