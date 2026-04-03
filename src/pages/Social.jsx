import { useState } from 'react'
import FadeUp from '../components/FadeUp.jsx'
import styles from './Social.module.css'

const PLATFORMS = [
  {
    id: 'ig',
    name: 'Instagram',
    handle: '@blacksmithmotors',
    accent: '#e1306c',
    followers: '1.8K',
    desc: 'Behind-the-scenes builds, race-day coverage and team moments.',
    link: 'https://instagram.com/blacksmithmotors',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="5"/>
        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    id: 'yt',
    name: 'YouTube',
    handle: '@blacksmithmotors',
    accent: '#ff0000',
    followers: '620',
    desc: 'Full build vlogs, CFD walk-throughs and qualifier day footage.',
    link: 'https://youtube.com/@blacksmithmotors',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <path d="M21.8 8S21.6 6.5 21 5.9c-.7-.7-1.5-.7-1.8-.8C16.8 5 12 5 12 5s-4.8 0-7.2.1c-.3.1-1.1.1-1.8.8C2.4 6.5 2.2 8 2.2 8S2 9.8 2 11.5v1.6c0 1.8.2 3.5.2 3.5s.2 1.5.8 2.1c.7.7 1.7.7 2.1.7C6.5 19 12 19 12 19s4.8 0 7.2-.2c.3-.1 1.1-.1 1.8-.8.6-.6.8-2.1.8-2.1S22 14.3 22 12.5v-1.6C22 9.1 21.8 8 21.8 8zM9.7 14.8V9.2l5.5 2.8-5.5 2.8z"/>
      </svg>
    ),
  },
  {
    id: 'tw',
    name: 'Twitter / X',
    handle: '@blacksmithmotors',
    accent: '#1da1f2',
    followers: '940',
    desc: 'Live updates, quick engineering takes and competition results.',
    link: 'https://twitter.com/blacksmithmotors',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    id: 'li',
    name: 'LinkedIn',
    handle: 'Blacksmith Motors',
    accent: '#0a66c2',
    followers: '480',
    desc: 'Team updates, technical insights and sponsor announcements.',
    link: 'https://linkedin.com/company/blacksmithmotors',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
]

const POSTS = [
  { id: 1, label: 'Chassis ready for final weigh-in 🔧', hue: '180' },
  { id: 2, label: 'CFD renders — BM-R9 aero package', hue: '200' },
  { id: 3, label: 'Team photo at day 1 of assembly', hue: '170' },
  { id: 4, label: 'Wind-tunnel session results', hue: '190' },
  { id: 5, label: 'BM-R9 hits the track for the first time', hue: '185' },
  { id: 6, label: 'Sponsor wall reveal 2026 season', hue: '175' },
]

function PlatformCard({ platform }) {
  const [hov, setHov] = useState(false)
  return (
    <a
      href={platform.link}
      target="_blank"
      rel="noreferrer"
      className={`${styles.platCard} ${hov ? styles.platCardHov : ''}`}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ '--accent': platform.accent }}
    >
      <div className={styles.platBottom} />
      <div className={styles.platIcon}>{platform.icon}</div>
      <div className={styles.platName} style={{ color: platform.accent }}>{platform.name}</div>
      <div className={styles.platHandle}>{platform.handle}</div>
      <p className={styles.platDesc}>{platform.desc}</p>
      <div className={styles.platFollowers}>
        <span className={styles.platFollowNum}>{platform.followers}</span>
        <span className={styles.platFollowLabel}> followers</span>
      </div>
    </a>
  )
}

function PostCell({ post }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      className={`${styles.post} ${hov ? styles.postHov : ''}`}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div
        className={styles.postBg}
        style={{
          background: `radial-gradient(circle at 60% 40%, hsla(${post.hue},40%,30%,0.5) 0%, transparent 70%)`
        }}
      />
      <div className={styles.postOverlay}>
        <span className={styles.postLabel}>{post.label}</span>
      </div>
    </div>
  )
}

export default function Social() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <FadeUp>
          <div className={styles.header}>
            <div className={styles.sectionLabel}>Follow Along</div>
            <h1 className={styles.title}>Stay in the<br />loop.</h1>
            <p className={styles.subtitle}>
              Follow Blacksmith Motors across platforms for live updates, build logs and race-day content.
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={80}>
          <div className={styles.platGrid}>
            {PLATFORMS.map((p, i) => (
              <FadeUp key={p.id} delay={i * 70}>
                <PlatformCard platform={p} />
              </FadeUp>
            ))}
          </div>
        </FadeUp>

        <FadeUp delay={160}>
          <div className={styles.postsSection}>
            <div className={styles.postsHeader}>
              <div className={styles.sectionLabel}>Recent Posts</div>
            </div>
            <div className={styles.postsGrid}>
              {POSTS.map((p, i) => (
                <FadeUp key={p.id} delay={i * 60}>
                  <PostCell post={p} />
                </FadeUp>
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </div>
  )
}
