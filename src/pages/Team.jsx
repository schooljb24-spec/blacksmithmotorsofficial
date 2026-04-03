import { useState } from 'react'
import FadeUp from '../components/FadeUp.jsx'
import styles from './Team.module.css'

const MEMBERS = [
  {
    id: 1,
    initials: 'AK',
    name: 'Arjun Kapoor',
    role: 'Team Lead / Design Engineer',
    bio: 'Drives the overall vision for BM-R9. Specialises in full-car CAD, integration and sign-off. Three years on the team.',
    skills: ['SolidWorks', 'Aero', 'Project Mgmt'],
    ig: '#', li: '#',
  },
  {
    id: 2,
    initials: 'PR',
    name: 'Priya Rao',
    role: 'Aerodynamics Lead',
    bio: 'CFD modelling and wind-tunnel validation. Responsible for the 7% drag reduction achieved on BM-R9.',
    skills: ['CFD', 'ANSYS Fluent', 'Python'],
    ig: '#', li: '#',
  },
  {
    id: 3,
    initials: 'VN',
    name: 'Vikram Nair',
    role: 'Mechanical Engineer',
    bio: 'Chassis design, drivetrain optimisation and structural analysis. Took mass from 22g to 18.4g over four iterations.',
    skills: ['FEA', 'Fabrication', 'Tolerancing'],
    ig: '#', li: '#',
  },
  {
    id: 4,
    initials: 'SM',
    name: 'Sneha Mehta',
    role: 'Research & Strategy',
    bio: "Benchmark research, rulebook compliance and competition strategy. Authored the team's full technical dossier.",
    skills: ['Research', 'Data Analysis', 'Comms'],
    ig: '#', li: '#',
  },
  {
    id: 5,
    initials: 'DT',
    name: 'Dev Trivedi',
    role: 'Finance & Operations',
    bio: 'Budget management, sponsorship outreach and procurement. Secured ₹2.4L in sponsorship for the 2026 season.',
    skills: ['Budgeting', 'Sponsorship', 'Logistics'],
    ig: '#', li: '#',
  },
  {
    id: 6,
    initials: 'RS',
    name: 'Rhea Sharma',
    role: 'Marketing & Brand',
    bio: "Brand identity, social media strategy and merchandise design. Grew the team's following to 3K+ across platforms.",
    skills: ['Figma', 'Social Media', 'Copywriting'],
    ig: '#', li: '#',
  },
]

function MemberCard({ member }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      className={`${styles.card} ${hov ? styles.cardHov : ''}`}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div className={styles.topBar} />
      <div className={styles.avatar}>{member.initials}</div>
      <div className={styles.role}>{member.role}</div>
      <div className={styles.name}>{member.name}</div>
      <p className={styles.bio}>{member.bio}</p>
      <div className={styles.skills}>
        {member.skills.map((s, i) => (
          <span key={i} className={styles.skill}>{s}</span>
        ))}
      </div>
      <div className={styles.socials}>
        <a href={member.ig} className={styles.socialLink} aria-label="Instagram">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>
        </a>
        <a href={member.li} className={styles.socialLink} aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
        </a>
      </div>
    </div>
  )
}

export default function Team() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <FadeUp>
          <div className={styles.header}>
            <div className={styles.sectionLabel}>The Crew</div>
            <h1 className={styles.title}>Meet Blacksmith<br />Motors.</h1>
            <p className={styles.subtitle}>
              Six engineers, one qualifying car. Every team member owns their domain
              and contributes directly to BM-R9.
            </p>
          </div>
        </FadeUp>

        <div className={styles.grid}>
          {MEMBERS.map((m, i) => (
            <FadeUp key={m.id} delay={i * 80}>
              <MemberCard member={m} />
            </FadeUp>
          ))}
        </div>
      </div>
    </div>
  )
}
