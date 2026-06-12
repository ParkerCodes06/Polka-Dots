import { useState } from 'react'
import { Link } from 'react-router-dom'
import translations from '../i18n'
import './Contact.css'

export default function Contact() {
  const t = translations['en'].contact
  const nav = translations['en'].nav

  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '', accepted: false })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  const validate = () => {
    const errs = {}
    if (!formData.name.trim()) errs.name = 'Name is required'
    if (!formData.email.trim()) errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Invalid email address'
    if (!formData.message.trim()) errs.message = 'Message is required'
    if (!formData.accepted) errs.accepted = 'Please accept the terms'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      setSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '', accepted: false })
      setTimeout(() => setSubmitted(false), 4000)
    }
  }

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>{t.pageTitle}</h1>
          <p className="breadcrumb"><Link to="/">{nav.home}</Link> <span className="breadcrumb-sep">›</span> {nav.contact}</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <h5 className="section-label" style={{ textAlign: 'left', justifyContent: 'flex-start' }}>{t.getInTouch}</h5>
            <h2 className="section-title" style={{ textAlign: 'left' }}>{t.formTitle}</h2>
            <p className="contact-subtitle">{t.formSub}</p>
            <div className="contact-details">
              <div className="contact-item">
                <div>
                  <h4>{t.address}</h4>
                  <p>419 Earl Street, Pretoria, 0182</p>
                </div>
              </div>
              <div className="contact-item">
                <div>
                  <h4>{t.phone}</h4>
                  <p><a href="tel:+278378406789">073 840 6789</a></p>
                </div>
              </div>
              <div className="contact-item">
                <div>
                  <h4>{t.email}</h4>
                  <p><a href="mailto:polkadots030@gmail.com">polkadots030@gmail.com</a></p>
                </div>
              </div>
              <div className="contact-item">
                <div>
                  <h4>{t.workTime}</h4>
                  <p>{t.monFri}</p>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {submitted && (
              <div className="form-success">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                {t.successMsg}
              </div>
            )}
            <div className="form-row">
              <div className="form-field">
                <input
                  type="text"
                  placeholder={t.formName}
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className={errors.name ? 'input-error' : ''}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>
              <div className="form-field">
                <input
                  type="email"
                  placeholder={t.formEmail}
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className={errors.email ? 'input-error' : ''}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>
            </div>
            <div className="form-field">
              <input
                type="text"
                placeholder={t.formSubject}
                value={formData.subject}
                onChange={(e) => handleChange('subject', e.target.value)}
              />
            </div>
            <div className="form-field">
              <textarea
                placeholder={t.formMessage}
                rows={5}
                value={formData.message}
                onChange={(e) => handleChange('message', e.target.value)}
                className={errors.message ? 'input-error' : ''}
              />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </div>
            <label className="form-checkbox">
              <input
                type="checkbox"
                checked={formData.accepted}
                onChange={(e) => handleChange('accepted', e.target.checked)}
              />
              {t.formAccept}
              {errors.accepted && <span className="form-error" style={{ display: 'inline', marginLeft: 8 }}>{errors.accepted}</span>}
            </label>
            <button type="submit" className="btn btn-primary">
              {t.formSubmit}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </button>
          </form>
        </div>
      </section>

      <section className="section faq-section" style={{ background: 'var(--yellow-light)' }}>
        <div className="container">
          <h5 className="section-label reveal">FAQ</h5>
          <h2 className="section-title reveal">{t.faqTitle}</h2>
          <div className="faq-list">
            {t.faqs.map((faq, i) => (
              <div
                key={i}
                className={`faq-item reveal ${openFaq === i ? 'faq-open' : ''}`}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{faq.q}</span>
                  <svg
                    width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                    style={{ transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }}
                  >
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </button>
                <div className="faq-answer" style={{ maxHeight: openFaq === i ? '300px' : '0' }}>
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
