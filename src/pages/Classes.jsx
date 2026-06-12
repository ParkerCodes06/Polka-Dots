import { useState } from 'react'
import { Link } from 'react-router-dom'
import translations from '../i18n'
import Courses from '../components/Courses'
import './Classes.css'

export default function Classes() {
  const t = translations['en'].classes
  const nav = translations['en'].nav

  const [activeTab, setActiveTab] = useState('all')

  const tabs = [
    { id: 'all', label: t.tabs.all },
    { id: 'play', label: t.tabs.play },
    { id: 'learn', label: t.tabs.learn },
    { id: 'events', label: t.tabs.events },
  ]

  const filtered = activeTab === 'all' ? t.activities : t.activities.filter((a) => a.tag === activeTab)

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>{t.pageTitle}</h1>
          <p className="breadcrumb"><Link to="/">{nav.home}</Link> <span className="breadcrumb-sep">›</span> {nav.classes}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h5 className="section-label reveal">{t.activitiesLabel}</h5>
          <h2 className="section-title reveal">{t.activitiesTitle}</h2>
          <p className="section-subtitle reveal">{t.activitiesSub}</p>

          <div className="tabs reveal">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="activities-grid">
            {filtered.map((a) => (
              <div key={a.title} className="activity-card reveal">
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section schedule-section" style={{ background: 'var(--yellow-light)' }}>
        <div className="container">
          <h5 className="section-label reveal">{t.scheduleLabel}</h5>
          <h2 className="section-title reveal">{t.scheduleTitle}</h2>
          <p className="section-subtitle reveal">{t.scheduleSub}</p>
          <div className="schedule reveal">
            <div className="schedule-header">
              <span>Time</span>
              <span>Activity</span>
              <span>Age Group</span>
            </div>
            {t.schedule.map((s, i) => (
              <div key={i} className={`schedule-row ${i % 2 === 0 ? 'even' : 'odd'}`}>
                <span className="schedule-time">{s.time}</span>
                <span className="schedule-activity">{s.activity}</span>
                <span className="schedule-age">{s.ageGroup}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Courses />
    </>
  )
}
