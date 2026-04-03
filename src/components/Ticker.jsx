import styles from './Ticker.module.css'

const ITEMS = [
  { label: 'CAR', value: 'BM-R9' },
  { label: 'ITERATION', value: '#9' },
  { label: 'BEST LAP', value: '1.161s' },
  { label: 'DRAG COEFF', value: 'Cd 0.29' },
  { label: 'MASS', value: '18.4g' },
  { label: 'SCORE', value: '20 / 20' },
  { label: 'QUALIFIER', value: 'STEM Racing India 2026' },
  { label: 'TEAM', value: 'Blacksmith Motors' },
  { label: 'MOTTO', value: 'Engineered, Not Guessed' },
  { label: 'ITERATIONS', value: '9 builds' },
  { label: 'TRACK', value: 'National Qualifier' },
  { label: 'YEAR', value: '2026' },
]

const DOUBLED = [...ITEMS, ...ITEMS]

export default function Ticker() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.track}>
        {DOUBLED.map((item, i) => (
          <span key={i} className={styles.item}>
            <span className={styles.label}>{item.label}</span>
            <span className={styles.sep}>·</span>
            <span className={styles.value}>{item.value}</span>
            <span className={styles.divider}>|</span>
          </span>
        ))}
      </div>
    </div>
  )
}
