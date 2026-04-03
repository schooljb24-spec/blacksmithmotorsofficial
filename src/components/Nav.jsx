import { useState } from 'react'
import LOGO_B64 from '../logo.js'
import styles from './Nav.module.css'

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'team', label: 'Team' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'social', label: 'Social' },
  { id: 'more', label: 'More' },
]

export default function Nav({ activePage, onNav }) {
  const [open, setOpen] = useState(false)

  const handleLink = (id) => {
    onNav(id)
    setOpen(false)
  }

  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        {/* Logo */}
        <button className={styles.logo} onClick={() => handleLink('home')} aria-label="Go home">
          {LOGO_B64 ? (
            <img src={LOGO_B64} alt="Blacksmith Motors logo" className={styles.logoImg} />
          ) : (
            <svg className={styles.logoMark} viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect x="4" y="8" width="6" height="16" fill="var(--teal)" rx="1"/>
              <rect x="13" y="4" width="6" height="20" fill="var(--silver2)" rx="1"/>
              <rect x="22" y="10" width="6" height="12" fill="var(--teal2)" rx="1"/>
            </svg>
          )}
          <span className={styles.logoText}>
            BLACK<span className={styles.logoAccent}>SMITH</span>
          </span>
        </button>

        {/* Desktop links */}
        <nav className={styles.links} aria-label="Main navigation">
          {LINKS.map(l => (
            <button
              key={l.id}
              className={`${styles.link} ${activePage === l.id ? styles.active : ''}`}
              onClick={() => handleLink(l.id)}
            >
              {l.label}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <button className={styles.cta} onClick={() => handleLink('merch')}>
          Shop →
        </button>

        {/* Hamburger */}
        <button
          className={`${styles.burger} ${open ? styles.burgerOpen : ''}`}
          onClick={() => setOpen(v => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`${styles.drawer} ${open ? styles.drawerOpen : ''}`} aria-hidden={!open}>
        {LINKS.map(l => (
          <button
            key={l.id}
            className={`${styles.drawerLink} ${activePage === l.id ? styles.active : ''}`}
            onClick={() => handleLink(l.id)}
          >
            {l.label}
          </button>
        ))}
        <button className={styles.drawerCta} onClick={() => handleLink('merch')}>
          Shop →
        </button>
      </div>
    </header>
  )
}
