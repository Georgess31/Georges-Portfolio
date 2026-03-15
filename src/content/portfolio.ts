export type ThemeMode = 'light' | 'dark'

export type SocialPlatform = 'LinkedIn' | 'GitHub'

export interface SocialLink {
  platform: SocialPlatform
  url: string
}

export interface EducationItem {
  institution: string
  degree: string
  timeframe: string
  details: string[]
}

export interface ExperienceItem {
  organization: string
  role: string
  location: string
  timeframe: string
  highlights: string[]
}

export interface ProjectItem {
  title: string
  summary: string
  highlights: string[]
  tech: string[]
  link: string | null
}

export interface ActivityItem {
  organization: string
  role: string
  timeframe: string
  highlights: string[]
}

export interface SkillGroup {
  title: string
  items: string[]
}

export interface PortfolioContent {
  name: string
  headline: string
  profile: string
  email: string
  location: string
  socialLinks: SocialLink[]
  education: EducationItem[]
  experience: ExperienceItem[]
  projects: ProjectItem[]
  activities: ActivityItem[]
  skills: SkillGroup[]
  languages: string[]
  cvDownloadPath: string
}

export const portfolioContent: PortfolioContent = {
  name: 'Georges El Hachem',
  headline: 'Full-Stack Software Engineer and AI-focused CCE student building practical systems that scale.',
  profile:
    'Computer and Communications Engineering student at AUB with minors in Artificial Intelligence and Economics. I build end-to-end products across backend, frontend, and ML-driven analytics.',
  email: 'georgeselhachem31@gmail.com',
  location: 'Beirut, Lebanon',
  socialLinks: [
    {
      platform: 'LinkedIn',
      url: 'https://www.linkedin.com/in/georges-el-hachem3131/',
    },
    {
      platform: 'GitHub',
      url: 'https://github.com/Georgess31',
    },
  ],
  education: [
    {
      institution: 'American University of Beirut (AUB)',
      degree: "Bachelor's in Computer and Communications Engineering",
      timeframe: 'Oct 2022 - Present',
      details: [
        'Minors in Artificial Intelligence and Economics.',
        "GPA 3.55/4.00, Dean's Honor List 2025.",
      ],
    },
  ],
  experience: [
    {
      organization: 'Valdizo',
      role: 'Full-Stack Software Engineer, Founding Engineering Team',
      location: 'Beirut, Lebanon',
      timeframe: 'Jan 2026 - Present',
      highlights: [
        'Built production-ready features for an ERP-driven recycling marketplace across backend services, REST APIs, and frontend surfaces.',
        'Connected web and mobile workflows to core business systems while iterating quickly in a startup environment.',
        'Contributed to system design, debugging, and continuous feature delivery.',
      ],
    },
    {
      organization: 'Rania Educational Center',
      role: 'Tutor',
      location: 'Beirut, Lebanon',
      timeframe: 'Aug 2022 - Present',
      highlights: [
        'Tutored high school and first-year university students in SAT Math, Physics, and English.',
        'Designed personalized study plans to improve performance and exam confidence.',
      ],
    },
    {
      organization: 'Shelt Global Ltd',
      role: 'Cybersecurity Intern',
      location: 'Beirut, Lebanon',
      timeframe: 'Jun 2025 - Sep 2025',
      highlights: [
        'Performed SOC-level alert analysis and investigated threat indicators.',
        'Automated threat reporting workflows with Python and Excel, reducing reporting effort by about 50%.',
        'Supported incident analysis, monitoring documentation, and security operations reporting.',
      ],
    },
    {
      organization: 'CRI',
      role: 'Energy Consultant Intern',
      location: 'Beirut, Lebanon',
      timeframe: 'Dec 2023 - Jan 2024',
      highlights: [
        'Collected and processed field data used to improve refrigeration energy efficiency for more than 10 companies.',
      ],
    },
  ],
  projects: [
    {
      title: 'ABET Accreditation Management Platform (Final Year Project)',
      summary:
        'Built a full-stack accreditation automation platform that centralizes ABET evidence and maps CLO/PLO/SO performance.',
      highlights: [
        'Designed evidence workflows and role-aware interfaces for structured accreditation operations.',
        'Developed AI-assisted analytics to surface learning gaps and support data-driven continuous improvement.',
        'Containerized services for reproducible environments and smoother team collaboration.',
      ],
      tech: ['Django', 'Python', 'React', 'PostgreSQL', 'Docker', 'Machine Learning', 'Data Analytics'],
      link: 'https://github.com/ABETfyp/abet',
    },
    {
      title: 'Chart-LM',
      summary: 'Developed an agent-based multimodal AI system that enables LLMs to reason over charts, graphs, and tables.',
      highlights: [
        'Implemented pipelines for chart interpretation and table-grounded reasoning.',
        'Benchmarked multimodal performance across multiple datasets and evaluation scenarios.',
      ],
      tech: ['Python', 'PyTorch', 'LLM APIs', 'Computer Vision', 'NLP'],
      link: 'https://github.com/AhmadElJazaerli/EECE693Project-ChatLM',
    },
    {
      title: 'Intelligent Meal Planning and Grocery Platform',
      summary:
        'Created a microservices-based platform for meal planning and grocery tracking with role-based workflows.',
      highlights: [
        'Designed user flows for students, dietitians, shop owners, and customer support roles.',
        'Orchestrated containerized services with Docker and Kubernetes.',
        'Integrated CI/CD automation with Jenkins and GitHub for build, test, and deployment steps.',
      ],
      tech: ['Django', 'React', 'Docker', 'Kubernetes', 'PostgreSQL', 'Jenkins', 'GitHub', 'Microservices'],
      link: 'https://github.com/mhmdko/smartplate_project',
    },
    {
      title: 'BookBuddy',
      summary:
        'Built a reading-focused application experience designed to support book discovery and user engagement.',
      highlights: [
        'Worked on the product and implementation of a user-facing reading platform.',
        'Focused on practical application flow, usability, and content interaction.',
      ],
      tech: ['Application Development', 'Frontend', 'Backend'],
      link: 'https://github.com/Karl-67/Bookbuddy-',
    },
  ],
  activities: [
    {
      organization: 'AUB Yearbook Club',
      role: 'Cabinet Member, Innovation and Tech',
      timeframe: 'Feb 2026 - Present',
      highlights: [
        'Designed technical solutions to improve yearbook data accuracy, submissions, and cross-team coordination.',
      ],
    },
    {
      organization: 'AUB Honor Society',
      role: 'Club Member',
      timeframe: 'Sep 2024 - Present',
      highlights: [
        'Selected through merit-based scholarship performance as part of an elite top-performing student cohort.',
      ],
    },
    {
      organization: 'AUB Outdoors',
      role: 'Sub Team Leader',
      timeframe: 'Mar 2024 - Jun 2024',
      highlights: [
        'Led safety team responsibilities for a large-scale festival attended by over 20,000 participants.',
        'Managed crowd-flow, access points, and incident-response coordination under pressure.',
      ],
    },
    {
      organization: 'Scout du Liban Groupe Champville',
      role: 'Team Leader',
      timeframe: 'Sep 2014 - Aug 2022',
      highlights: [
        'Co-organized scout camps and activities that strengthened communication and leadership skills.',
        'Volunteered in social work supporting elderly people, people with disabilities, and orphans.',
      ],
    },
    {
      organization: 'Athletico SC and AUB',
      role: 'Football Team Captain',
      timeframe: 'Jun 2008 - Present',
      highlights: [
        'Competed in local and international tournaments and contributed to multiple competition wins.',
      ],
    },
  ],
  skills: [
    {
      title: 'Software Engineering',
      items: ['Python', 'Java', 'TypeScript', 'React', 'Django', 'Nest.js', 'SQL', 'R'],
    },
    {
      title: 'AI and Data',
      items: ['PyTorch', 'TensorFlow', 'Machine Learning', 'NLP', 'Data Analytics'],
    },
    {
      title: 'Cloud and DevOps',
      items: ['Docker', 'Kubernetes', 'Jenkins', 'AWS', 'Azure', 'Linux'],
    },
    {
      title: 'Workflow and Delivery',
      items: ['REST APIs', 'Microservices', 'GitHub', 'Jira', 'Agile'],
    },
  ],
  languages: ['English (Fluent)', 'Arabic (Fluent)', 'French (Fluent)'],
  cvDownloadPath: '/assets/Georges_EL_HACHEM_CV.pdf',
}
