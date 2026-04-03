import styles from './Footer.module.css'

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'team', label: 'Team' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'social', label: 'Social' },
  { id: 'merch', label: 'Merch' },
  { id: 'more', label: 'More' },
]

const COMP = [
  'STEM Racing India',
  'National Qualifier 2026',
  'F24+ Category',
  'BM-R9 Vehicle',
]

export default function Footer({ onNav }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* Brand */}
        <div className={styles.brand}>
          <div className={styles.logo}>
            BLACK<span className={styles.accent}>SMITH</span>
          </div>
          <p className={styles.tagline}>// Engineered, not guessed.</p>
          <p className={styles.sub}>
            Competing in STEM Racing India<br />National Qualifier 2026
          </p>
        </div>

        {/* Navigate */}
        <div className={styles.col}>
          <div className={styles.colTitle}>Navigate</div>
          <ul>
            {NAV.map(l => (
              <li key={l.id}>
                <button className={styles.footerLink} onClick={() => onNav(l.id)}>
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className={styles.col}>
          <div className={styles.colTitle}>Contact</div>
          <ul>
            <li><a className={styles.footerLink} href="mailto:team@blacksmithmotors.in">team@blacksmithmotors.in</a></li>
            <li><a className={styles.footerLink} href="https://instagram.com/blacksmithmotors" target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a className={styles.footerLink} href="https://youtube.com/@blacksmithmotors" target="_blank" rel="noreferrer">YouTube</a></li>
            <li><a className={styles.footerLink} href="https://twitter.com/blacksmithmotors" target="_blank" rel="noreferrer">Twitter / X</a></li>
            <li><a className={styles.footerLink} href="https://linkedin.com/company/blacksmithmotors" target="_blank" rel="noreferrer">LinkedIn</a></li>
          </ul>
        </div>

        {/* Competition */}
        <div className={styles.col}>
          <div className={styles.colTitle}>Competition</div>
          <ul>
            {COMP.map((item, i) => (
              <li key={i} className={styles.compItem}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <span className={styles.mono}>© 2026 Blacksmith Motors. All rights reserved.</span>
        <span className={styles.mono}>BM-R9 · STEM Racing India</span>
      </div>
    </footer>
  )
}
