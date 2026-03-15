import { useEffect, useMemo, useState } from 'react'
import { ActivitiesSection } from './components/ActivitiesSection'
import { FooterContact } from './components/FooterContact'
import { HeroSection } from './components/HeroSection'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { TimelineSection } from './components/TimelineSection'
import { portfolioContent, type ThemeMode } from './content/portfolio'

const themeStorageKey = 'georges-portfolio-theme'

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="theme-icon">
      <circle cx="12" cy="12" r="4.25" fill="currentColor" />
      <path
        d="M12 1.75v2.5M12 19.75v2.5M4.75 4.75l1.8 1.8M17.45 17.45l1.8 1.8M1.75 12h2.5M19.75 12h2.5M4.75 19.25l1.8-1.8M17.45 6.55l1.8-1.8"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.75"
      />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="theme-icon">
      <path
        d="M15.4 2.25a8.95 8.95 0 1 0 6.35 15.3 9.4 9.4 0 0 1-2.2.25c-5.22 0-9.45-4.23-9.45-9.45 0-2 .63-3.86 1.7-5.38a8.86 8.86 0 0 1 3.6-.72Z"
        fill="currentColor"
      />
    </svg>
  )
}

function resolveInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'light'
  }

  const storedTheme = window.localStorage.getItem(themeStorageKey)
  if (storedTheme === 'light' || storedTheme === 'dark') {
    return storedTheme
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const [theme, setTheme] = useState<ThemeMode>(resolveInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem(themeStorageKey, theme)
  }, [theme])

  useEffect(() => {
    const revealTargets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))

    if (!('IntersectionObserver' in window)) {
      revealTargets.forEach((target) => target.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
    )

    revealTargets.forEach((target, index) => {
      if (!target.style.getPropertyValue('--reveal-index')) {
        target.style.setProperty('--reveal-index', String(index % 6))
      }
      observer.observe(target)
    })

    return () => observer.disconnect()
  }, [])

  const experienceItems = useMemo(
    () =>
      portfolioContent.experience.map((experience) => ({
        heading: experience.organization,
        subheading: experience.role,
        timeframe: experience.timeframe,
        location: experience.location,
        details: experience.highlights,
      })),
    [],
  )

  const educationItems = useMemo(
    () =>
      portfolioContent.education.map((education) => ({
        heading: education.institution,
        subheading: education.degree,
        timeframe: education.timeframe,
        details: education.details,
      })),
    [],
  )

  return (
    <div className="page-shell">
      <div className="background-atmosphere" aria-hidden />
      <header className="site-header">
        <a className="site-mark" href="#top">
          GEH
        </a>
        <nav aria-label="Section navigation">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#activities">Activities</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <button
          type="button"
          className="theme-toggle"
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          aria-pressed={theme === 'dark'}
          onClick={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
        >
          {theme === 'light' ? <SunIcon /> : <MoonIcon />}
        </button>
      </header>

      <main className="site-main">
        <HeroSection content={portfolioContent} />
        <TimelineSection id="experience" title="Experience" items={experienceItems} />
        <ProjectsSection id="projects" projects={portfolioContent.projects} />
        <TimelineSection id="education" title="Education" items={educationItems} />
        <ActivitiesSection id="activities" activities={portfolioContent.activities} />
        <SkillsSection id="skills" skillGroups={portfolioContent.skills} languages={portfolioContent.languages} />
      </main>

      <FooterContact
        email={portfolioContent.email}
        location={portfolioContent.location}
        socials={portfolioContent.socialLinks}
      />
    </div>
  )
}

export default App
