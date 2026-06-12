import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import translations from '../i18n'
import './Hero.css'

export default function Hero() {
  const t = translations['en'].hero
  const [typed, setTyped] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = t.typedWords[wordIdx]
    let timeout

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => {
        setTyped(current.slice(0, charIdx + 1))
        setCharIdx(charIdx + 1)
      }, 100)
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => {
        setTyped(current.slice(0, charIdx - 1))
        setCharIdx(charIdx - 1)
      }, 50)
    } else if (deleting && charIdx === 0) {
      setDeleting(false)
      setWordIdx((wordIdx + 1) % t.typedWords.length)
    }

    return () => clearTimeout(timeout)
  }, [charIdx, deleting, wordIdx, t.typedWords])

  return (
    <section className="hero">
      <div className="floating-shapes">
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
      </div>
      <div className="container hero-inner">
        <div className="hero-content">
          <h5 className="hero-label reveal">{t.welcome}</h5>
          <h1 className="hero-title reveal">
            {t.titleBefore}{' '}
            <span className="hero-typed-wrap">
              {typed}
              <span className="hero-cursor">|</span>
            </span>{' '}
            <br />{t.titleAfter}
          </h1>
          <p className="hero-desc reveal">{t.desc}</p>
          <div className="hero-btns reveal">
            <Link to="/about" className="btn btn-primary">
              {t.discover}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </Link>
            <Link to="/contact" className="btn btn-outline">{t.contactUs}</Link>
          </div>
        </div>
        <div className="hero-visual reveal-right">
          <div className="hero-img-frame">
            <div className="hero-img-glow"></div>
            <img
              src="/images/logo.png"
              alt="Polka-Dots Daycare"
              className="hero-img"
              loading="eager"
              width="500" height="500"
            />
          </div>
          <div className="hero-badge badge-1">
            <span>Pretoria North, Dorandia</span>
          </div>
          <div className="hero-badge badge-2">
            <span>Daycare & Aftercare</span>
          </div>
        </div>
      </div>
    </section>
  )
}
