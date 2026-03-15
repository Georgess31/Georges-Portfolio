import type { ActivityItem } from '../content/portfolio'

interface ActivitiesSectionProps {
  id: string
  activities: ActivityItem[]
}

export function ActivitiesSection({ id, activities }: ActivitiesSectionProps) {
  return (
    <section id={id} className="section-block">
      <div className="section-header" data-reveal>
        <p className="eyebrow">Community</p>
        <h2>Extracurricular Activities</h2>
      </div>
      <div className="activities-grid">
        {activities.map((activity, index) => (
          <article
            key={`${activity.organization}-${activity.role}`}
            className="surface-card activity-card"
            data-reveal
            style={{ ['--reveal-index' as string]: index }}
          >
            <p className="activity-time">{activity.timeframe}</p>
            <h3>{activity.organization}</h3>
            <p className="activity-role">{activity.role}</p>
            <ul>
              {activity.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
