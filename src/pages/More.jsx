import { useState } from 'react'
import FadeUp from '../components/FadeUp.jsx'
import styles from './More.module.css'

const FEATURES = [
  {
    id: 1, emoji: '🛠', status: 'In Development',
    title: 'BM-R9 Build Log',
    desc: 'A chronological record of all design decisions, failures and wins across 9 iterations — published post-qualifier.',
  },
  {
    id: 2, emoji: '📐', status: 'In Development',
    title: 'Interactive CAD Viewer',
    desc: 'Explore the full BM-R9 3D model in browser. Annotated with key engineering choices.',
  },
  {
    id: 3, emoji: '📊', status: 'Planned',
    title: 'Performance Dashboard',
    desc: 'Live data wall showing BM-R9 telemetry, lap times and comparative stats against previous cars.',
  },
  {
    id: 4, emoji: '🎓', status: 'Planned',
    title: 'STEM Racing Guide',
    desc: 'An open guide for new teams — covering rules, design principles and competition strategy from our experience.',
  },
  {
    id: 5, emoji: '🎬', status: 'In Development',
    title: 'Season Documentary',
    desc: 'A short documentary following the 2026 build season from first sketch to final qualifier run.',
  },
  {
    id: 6, emoji: '🔬', status: 'Planned',
    title: 'Open Research Archive',
    desc: 'All our research, benchmarks and material data — freely downloadable for other student engineering teams.',
  },
  {
    id: 7, emoji: '🏁', status: 'Planned',
    title: 'Alumni Network',
    desc: 'Connecting past and present Blacksmith Motors members to mentor the next generation of the team.',
  },
  {
    id: 8, emoji: '💬', status: 'In Development',
    title: 'Community Forum',
    desc: 'A discussion space for STEM racers — design help, regulation questions and build advice.',
  },
  {
    id: 9, emoji: '🏆', status: 'Planned',
    title: 'Results Archive',
    desc: 'Historical results, scorecards and post-race analysis from every Blacksmith Motors competition entry.',
  },
]

const SPONSORS = [
  { id: 1, name: 'TechMaterials Co.', sub: 'Materials Partner' },
  { id: 2, name: 'RapidCNC Works',   sub: 'Manufacturing' },
  { id: 3, name: 'AeroSoft India',   sub: 'CFD Software' },
  { id: 4, name: 'StartupBridge',    sub: 'Financial Sponsor' },
  { id: 5, name: 'PrintLab 3D',      sub: '3D Printing' },
  { id: 6, name: 'Your Logo Here',   sub: 'Become a Sponsor' },
]

function FeatureCard({ feat }) {
  const [hov, setHov] = useState(false)
  const isDev = feat.status === 'In Development'
  return (
    <div
      className={`${styles.featCard} ${hov ? styles.featCardHov : ''}`}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div className={styles.sideBar} />
      <div className={styles.featTop}>
        <span className={styles.emoji}>{feat.emoji}</span>
        <span className={`${styles.statusPill} ${isDev ? styles.statusDev : styles.statusPlan}`}>
          {feat.status}
        </span>
      </div>
      <div className={styles.featTitle}>{feat.title}</div>
      <p className={styles.featDesc}>{feat.desc}</p>
    </div>
  )
}

function SponsorTile({ sponsor }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      className={`${styles.sponsorTile} ${hov ? styles.sponsorTileHov : ''}`}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div className={styles.sponsorName}>{sponsor.name}</div>
      <div className={styles.sponsorSub}>{sponsor.sub}</div>
    </div>
  )
}

export default function More() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <FadeUp>
          <div className={styles.header}>
            <div className={styles.sectionLabel}>What's Coming</div>
            <h1 className={styles.title}>More from<br />Blacksmith.</h1>
            <p className={styles.subtitle}>
              Projects, tools and resources we're building for the community — and for ourselves.
            </p>
          </div>
        </FadeUp>

        <div className={styles.featGrid}>
          {FEATURES.map((f, i) => (
            <FadeUp key={f.id} delay={i * 50}>
              <FeatureCard feat={f} />
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={100}>
          <div className={styles.sponsorsSection}>
            <div className={styles.sectionLabel}>Our Sponsors</div>
            <h2 className={styles.sponsorsTitle}>Partners &<br />Supporters.</h2>
            <div className={styles.sponsorsGrid}>
              {SPONSORS.map((s, i) => (
                <FadeUp key={s.id} delay={i * 60}>
                  <SponsorTile sponsor={s} />
                </FadeUp>
              ))}
            </div>
            <FadeUp delay={200}>
              <p className={styles.sponsorCta}>
                Interested in sponsoring Blacksmith Motors?{' '}
                <a href="mailto:sponsors@blacksmithmotors.in" className={styles.sponsorLink}>
                  Get in touch →
                </a>
              </p>
            </FadeUp>
          </div>
        </FadeUp>
      </div>
    </div>
  )
}
