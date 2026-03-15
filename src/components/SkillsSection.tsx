import type { SkillGroup } from '../content/portfolio'

interface SkillsSectionProps {
  id: string
  skillGroups: SkillGroup[]
  languages: string[]
}

export function SkillsSection({ id, skillGroups, languages }: SkillsSectionProps) {
  return (
    <section id={id} className="section-block">
      <div className="section-header" data-reveal>
        <p className="eyebrow">Capability</p>
        <h2>Skills and Languages</h2>
      </div>
      <div className="skills-layout">
        <div className="skill-groups">
          {skillGroups.map((group, index) => (
            <article
              key={group.title}
              className="surface-card skill-card"
              data-reveal
              style={{ ['--reveal-index' as string]: index }}
            >
              <h3>{group.title}</h3>
              <div className="chip-list">
                {group.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <article className="surface-card language-card" data-reveal style={{ ['--reveal-index' as string]: 1 }}>
          <h3>Languages</h3>
          <ul>
            {languages.map((language) => (
              <li key={language}>{language}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}
