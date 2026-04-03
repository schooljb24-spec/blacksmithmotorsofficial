import { useState } from 'react'
import FadeUp from '../components/FadeUp.jsx'
import styles from './Portfolio.module.css'

const CATS = ['All', 'Design & Eng.', 'Research', 'Marketing', 'Finance']

const ITEMS = [
  {
    id: 1, cat: 'Design & Eng.',
    glyph: '⚙', main: true,
    title: 'BM-R9 Full Technical Report',
    desc: 'Complete design documentation for the BM-R9 vehicle covering aerodynamics, chassis, drivetrain and test results.',
    pages: 48, format: 'PDF', year: 2026,
    link: '#',
  },
  {
    id: 2, cat: 'Design & Eng.',
    glyph: '✦', main: false,
    title: 'CFD Analysis — Aero Package',
    desc: 'ANSYS Fluent simulation outputs and interpretation for the BM-R9 aerodynamic surfaces. Includes drag and lift polars.',
    pages: 22, format: 'PDF', year: 2026,
    link: '#',
  },
  {
    id: 3, cat: 'Research',
    glyph: '◈', main: false,
    title: 'Benchmark & Competitive Research',
    desc: 'Systematic analysis of top-performing cars from previous qualifier seasons with takeaways applied to BM-R9.',
    pages: 34, format: 'PDF', year: 2025,
    link: '#',
  },
  {
    id: 4, cat: 'Marketing',
    glyph: '▲', main: false,
    title: 'Brand Identity System',
    desc: 'Complete visual identity guidelines: logo usage, colour palette, typography, photography style and digital templates.',
    pages: 18, format: 'PDF', year: 2025,
    link: '#',
  },
  {
    id: 5, cat: 'Finance',
    glyph: '◎', main: false,
    title: 'Season Budget & Sponsorship Report',
    desc: 'Full budget breakdown for the 2026 campaign including sponsor contributions, expenditure and cost optimisation.',
    pages: 12, format: 'PDF', year: 2026,
    link: '#',
  },
  {
    id: 6, cat: 'Research',
    glyph: '◉', main: false,
    title: 'Materials & Weight Reduction Study',
    desc: 'Material selection rationale and FEA results showing how BM-R9 achieved a 16% mass reduction vs BM-R8.',
    pages: 27, format: 'PDF', year: 2026,
    link: '#',
  },
  {
    id: 7, cat: 'Design & Eng.',
    glyph: '⊕', main: false,
    title: 'Drivetrain Optimisation Log',
    desc: 'Gear ratio selection, motor characterisation and rolling resistance testing logs across all nine iterations.',
    pages: 19, format: 'PDF', year: 2026,
    link: '#',
  },
  {
    id: 8, cat: 'Marketing',
    glyph: '◇', main: false,
    title: 'Social Media Lookbook',
    desc: 'Visual reference for all social media content — post templates, reel concepts and photography direction.',
    pages: 9, format: 'PDF', year: 2026,
    link: '#',
  },
]

function PortfolioCard({ item }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      className={`${styles.card} ${hov ? styles.cardHov : ''}`}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div className={styles.thumb}>
        <span className={styles.glyph}>{item.glyph}</span>
        {item.main && <span className={styles.badge}>Main</span>}
      </div>
      <div className={styles.body}>
        <span className={styles.catChip}>{item.cat}</span>
        <div className={styles.cardTitle}>{item.title}</div>
        <p className={styles.cardDesc}>{item.desc}</p>
        <div className={styles.meta}>
          <span>{item.pages}p</span>
          <span className={styles.dot}>·</span>
          <span>{item.format}</span>
          <span className={styles.dot}>·</span>
          <span>{item.year}</span>
        </div>
        <a href={item.link} className={`${styles.download} ${hov ? styles.downloadHov : ''}`}>
          ↓ Download
        </a>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const [activeCat, setActiveCat] = useState('All')

  const filtered = activeCat === 'All'
    ? ITEMS
    : ITEMS.filter(i => i.cat === activeCat)

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <FadeUp>
          <div className={styles.header}>
            <div className={styles.sectionLabel}>Our Work</div>
            <h1 className={styles.title}>Portfolio &<br />Documents.</h1>
            <p className={styles.subtitle}>
              Every major design decision, research effort and report — open and downloadable.
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={80}>
          <div className={styles.filterBar}>
            {CATS.map(c => (
              <button
                key={c}
                className={`${styles.filterBtn} ${activeCat === c ? styles.filterActive : ''}`}
                onClick={() => setActiveCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </FadeUp>

        <div className={styles.grid}>
          {filtered.map((item, i) => (
            <FadeUp key={item.id} delay={i * 60}>
              <PortfolioCard item={item} />
            </FadeUp>
          ))}
        </div>
      </div>
    </div>
  )
}
