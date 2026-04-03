import { useState } from 'react'
import FadeUp from '../components/FadeUp.jsx'
import styles from './Merch.module.css'

const PRODUCTS = [
  {
    id: 1,
    name: 'BM-R9 Team Jersey',
    desc: 'Official race jersey worn by the team. Breathable mesh, reflective BM logo, teal accents.',
    price: '₹1,299',
    badge: 'Bestseller',
    glyph: '⬡',
  },
  {
    id: 2,
    name: 'Blacksmith Hoodie',
    desc: 'Heavyweight cotton hoodie in matte black. Embroidered BLACKSMITH across the chest.',
    price: '₹1,799',
    badge: null,
    glyph: '◈',
  },
  {
    id: 3,
    name: 'Engineering Tee',
    desc: '"Engineered, not guessed." in DM Mono on organic cotton. Minimal, clean.',
    price: '₹699',
    badge: 'Bestseller',
    glyph: '◎',
  },
  {
    id: 4,
    name: 'BM-R9 Cap',
    desc: '6-panel structured cap, teal BM emblem on black. One-size adjustable.',
    price: '₹599',
    badge: null,
    glyph: '▲',
  },
  {
    id: 5,
    name: 'Qualifier Sticker Pack',
    desc: '8 die-cut stickers — logos, BM-R9 line art, team motto and qualifier badge.',
    price: '₹199',
    badge: 'Limited',
    glyph: '✦',
  },
  {
    id: 6,
    name: 'Technical Notebook',
    desc: 'A5 grid notebook with BM-R9 cover art. 160 pages of dot-grid paper.',
    price: '₹349',
    badge: 'Limited',
    glyph: '⊕',
  },
]

function ProductCard({ product }) {
  const [hov, setHov] = useState(false)
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div
      className={`${styles.card} ${hov ? styles.cardHov : ''}`}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div className={styles.thumb}>
        <span className={styles.glyph}>{product.glyph}</span>
        {product.badge && (
          <span className={`${styles.badge} ${product.badge === 'Limited' ? styles.badgeLimited : ''}`}>
            {product.badge}
          </span>
        )}
      </div>
      <div className={styles.body}>
        <div className={styles.name}>{product.name}</div>
        <p className={styles.desc}>{product.desc}</p>
        <div className={styles.bottom}>
          <span className={styles.price}>{product.price}</span>
          <button
            className={`${styles.addBtn} ${added ? styles.addBtnAdded : ''}`}
            onClick={handleAdd}
          >
            {added ? '✓ Added' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Merch() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <FadeUp>
          <div className={styles.header}>
            <div className={styles.sectionLabel}>Team Store</div>
            <h1 className={styles.title}>Blacksmith<br />Merch.</h1>
            <p className={styles.subtitle}>
              Represent the team. Every purchase directly supports BM-R9's 2026 campaign.
            </p>
          </div>
        </FadeUp>

        <div className={styles.grid}>
          {PRODUCTS.map((p, i) => (
            <FadeUp key={p.id} delay={i * 70}>
              <ProductCard product={p} />
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={200}>
          <div className={styles.note}>
            <span className={styles.noteIcon}>📦</span>
            <span>All orders ship within 5–7 business days · Proceeds support STEM Racing 2026 campaign</span>
          </div>
        </FadeUp>
      </div>
    </div>
  )
}
