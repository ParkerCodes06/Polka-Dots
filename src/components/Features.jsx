import translations from '../i18n'
import './Features.css'

export default function Features() {
  const t = translations['en'].features
  const stats = translations['en'].stats

  return (
    <section className="section features">
      <div className="container">
        <h5 className="section-label reveal">{t.label}</h5>
        <h2 className="section-title reveal">{t.title}</h2>
        <p className="section-subtitle reveal">{t.subtitle}</p>
        <div className="features-grid">
          {t.items.map((f, i) => (
            <div key={f.title} className="feature-card reveal" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="feature-icon-wrap">{f.title[0]}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="stats-section">
        <div className="container stats-grid">
          <div className="stat-item">
            <span className="stat-number" data-target="3">0</span>
            <span className="stat-label">{stats.years}</span>
          </div>
          <div className="stat-item">
            <span className="stat-number" data-target="50">0</span>
            <span className="stat-label">{stats.kids}</span>
          </div>
          <div className="stat-item">
            <span className="stat-number" data-target="6">0</span>
            <span className="stat-label">{stats.staff}</span>
          </div>
          <div className="stat-item">
            <span className="stat-number" data-target="10">0</span>
            <span className="stat-label">{stats.activities}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
