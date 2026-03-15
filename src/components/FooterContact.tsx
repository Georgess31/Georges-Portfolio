import type { SocialLink } from '../content/portfolio'

interface FooterContactProps {
  email: string
  location: string
  socials: SocialLink[]
}

export function FooterContact({ email, location, socials }: FooterContactProps) {
  return (
    <footer id="contact" className="section-block site-footer">
      <div className="surface-card footer-card" data-reveal>
        <p className="eyebrow">Contact</p>
        <h2>Open to impactful engineering work.</h2>
        <a className="footer-email" href={`mailto:${email}`}>
          {email}
        </a>
        <p className="footer-location">{location}</p>
        <ul className="social-list">
          {socials.map((social) => (
            <li key={social.platform}>
              <a href={social.url} target="_blank" rel="noreferrer">
                {social.platform}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
