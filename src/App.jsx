import { useState } from 'react'
import Nav from './components/Nav.jsx'
import Ticker from './components/Ticker.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Team from './pages/Team.jsx'
import Portfolio from './pages/Portfolio.jsx'
import Social from './pages/Social.jsx'
import Merch from './pages/Merch.jsx'
import More from './pages/More.jsx'
import styles from './App.module.css'

export default function App() {
  const [page, setPage] = useState('home')

  const handleNav = (id) => {
    setPage(id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const PageMap = {
    home:      <Home onNav={handleNav} />,
    team:      <Team />,
    portfolio: <Portfolio />,
    social:    <Social />,
    merch:     <Merch />,
    more:      <More />,
  }

  return (
    <div className={styles.app}>
      <Nav activePage={page} onNav={handleNav} />
      <Ticker />
      <main className={styles.main}>
        {PageMap[page] ?? <Home onNav={handleNav} />}
      </main>
      <Footer onNav={handleNav} />
    </div>
  )
}
