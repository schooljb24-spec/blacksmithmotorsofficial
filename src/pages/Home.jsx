import { useState, useEffect } from 'react'
import FadeUp from '../components/FadeUp.jsx'
import styles from './Home.module.css'

const TARGET = new Date('2026-10-15T09:00:00').getTime()

function useCountdown() {
  const [time, setTime] = useState({ days: 0, hours: 0, mins: 0, secs: 0 })

  useEffect(() => {
    const tick = () => {
      const diff = TARGET - Date.now()
      if (diff <= 0) {
        setTime({ days: 0, hours: 0, mins: 0, secs: 0 })
        return
      }
      setTime({
        days:  Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins:  Math.floor((diff % 3600000)  / 60000),
        secs:  Math.floor((diff % 60000)    / 1000),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return time
}

function StatCell({ label, value, unit, delay }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      className={`${styles.statCell} ${hov ? styles.statCellHov : ''}`}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div className={styles.statBar} />
      <div className={styles.statValue}>{value}</div>
      {unit && <div className={styles.statUnit}>{unit}</div>}
      <div className={styles.statLabel}>{label}</div>
    </div>
  )
}

const STATS = [
  { label: 'Vehicle',    value: 'BM-R9',  unit: null },
  { label: 'Iterations', value: '9',      unit: 'builds' },
  { label: 'Best Lap',   value: '1.161',  unit: 'seconds' },
  { label: 'Drag Coeff', value: '7.0',    unit: '% reduction' },
  { label: 'Score',      value: '20/20',  unit: 'pts' },
]

function CountCell({ label, value }) {
  const padded = String(value).padStart(2, '0')
  return (
    <div className={styles.countCell}>
      <div className={styles.countNum}>{padded}</div>
      <div className={styles.countLabel}>{label}</div>
    </div>
  )
}

export default function Home({ onNav }) {
  const { days, hours, mins, secs } = useCountdown()

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.grid} aria-hidden="true" />
        <div className={styles.heroInner}>
          <FadeUp>
            <p className={styles.preLabel}>// STEM Racing India · National Qualifier</p>
          </FadeUp>
          <FadeUp delay={80}>
            <h1 className={styles.heroTitle}>
              <span className={styles.titleWhite}>BLACK</span>
              <span className={styles.titleTeal}>SMITH</span>
              <br />
              <span className={styles.titleGrey}>MOTORS</span>
            </h1>
          </FadeUp>
          <FadeUp delay={160}>
            <p className={styles.tagline}>// Engineered, not guessed.</p>
          </FadeUp>
          <FadeUp delay={240}>
            <div className={styles.heroCtas}>
              <button className={styles.btnPrimary} onClick={() => onNav('portfolio')}>
                View Portfolio →
              </button>
              <button className={styles.btnGhost} onClick={() => onNav('team')}>
                Meet the Team
              </button>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Stats strip */}
      <FadeUp>
        <section className={styles.statsStrip}>
          {STATS.map((s, i) => (
            <StatCell key={i} {...s} delay={i * 60} />
          ))}
        </section>
      </FadeUp>

      {/* Countdown */}
      <FadeUp>
        <section className={styles.countSection}>
          <div className={styles.countInner}>
            <div className={styles.countLeft}>
              <div className={styles.sectionLabel}>TIME UNTIL QUALIFIER</div>
              <h2 className={styles.countHeading}>Race day<br />countdown.</h2>
              <p className={styles.countSub}>
                October 15, 2026 · 9:00 AM IST<br />
                STEM Racing India National Qualifier
              </p>
            </div>
            <div className={styles.countRight}>
              <div className={styles.countGrid}>
                <CountCell label="DAYS"  value={days} />
                <CountCell label="HOURS" value={hours} />
                <CountCell label="MINS"  value={mins} />
                <CountCell label="SECS"  value={secs} />
              </div>
            </div>
          </div>
        </section>
      </FadeUp>

      {/* About blurb */}
      <FadeUp>
        <section className={styles.about}>
          <div className={styles.aboutInner}>
            <FadeUp>
              <div className={styles.sectionLabel}>About BM-R9</div>
              <h2 className={styles.aboutTitle}>Nine iterations.<br />One qualifying car.</h2>
            </FadeUp>
            <FadeUp delay={100}>
              <p className={styles.aboutText}>
                Blacksmith Motors is a student-led STEM racing team competing in the 2026 India National Qualifier.
                The BM-R9 is the culmination of 9 full design–build–test cycles, driven by data-backed decisions
                at every stage — from aerodynamic shaping to drivetrain optimisation.
              </p>
            </FadeUp>
            <FadeUp delay={200}>
              <div className={styles.aboutCtas}>
                <button className={styles.btnPrimary} onClick={() => onNav('portfolio')}>
                  See Our Work →
                </button>
                <button className={styles.btnGhost} onClick={() => onNav('more')}>
                  Learn More
                </button>
              </div>
            </FadeUp>
          </div>
        </section>
      </FadeUp>
    </div>
  )
}
