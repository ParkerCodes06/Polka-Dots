import { Link } from 'react-router-dom'
import translations from '../i18n'
import Testimonials from '../components/Testimonials'
import './About.css'

export default function About() {
  const t = translations['en'].about
  const nav = translations['en'].nav

  const timeline = [
    { year: '2023', event: 'Polka-Dots Daycare & Aftercare opened its doors in Pretoria North, Dorandia.' },
    { year: '2024', event: 'Expanded programs and welcomed more families to the Polka-Dots family.' },
    { year: '2025', event: 'Growing strong with a loving community and enriched learning environment.' },
  ]

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>About Us</h1>
          <p className="breadcrumb"><Link to="/">{nav.home}</Link> <span className="breadcrumb-sep">›</span> {nav.about}</p>
        </div>
      </section>

      <section className="section about-intro">
        <div className="container about-intro-grid">
          <div className="about-intro-content">
            <h5 className="section-label reveal-left">{t.whoWeAre}</h5>
            <h2 className="section-title reveal-left" style={{ textAlign: 'left' }}>
              {t.welcomeTitle}<br />
              <span style={{ color: 'var(--red)' }}>{t.welcomeSub}</span>
            </h2>
            <p className="reveal-left">{t.desc1}</p>
            <p className="reveal-left">{t.desc2}</p>
            <ul className="about-features reveal-left">
              {t.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
          </div>
          <div className="about-intro-img reveal-right">
            <div className="about-img-frame">
              <img
                src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80&auto=format"
                alt="About Polka-Dots"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section about-timeline" style={{ background: 'var(--yellow-light)' }}>
        <div className="container">
          <h5 className="section-label reveal">{t.journey}</h5>
          <h2 className="section-title reveal">{t.howWeGrew}</h2>
          <div className="timeline">
            {timeline.map((t, i) => (
              <div key={t.year} className={`timeline-item reveal ${i % 2 === 0 ? 'timeline-left' : 'timeline-right'}`}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <span className="timeline-year">{t.year}</span>
                  <p>{t.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-why">
        <div className="container">
          <h5 className="section-label reveal">{t.whyUs}</h5>
          <h2 className="section-title reveal">{t.whyUsTitle}</h2>
          <p className="section-subtitle reveal">{t.whyUsSub}</p>
          <div className="about-why-grid">
            <div className="about-why-card reveal-left">
              <h3>{t.reason1Title}</h3>
              <p>{t.reason1Desc}</p>
            </div>
            <div className="about-why-card reveal-right">
              <h3>{t.reason2Title}</h3>
              <p>{t.reason2Desc}</p>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
    </>
  )
}
