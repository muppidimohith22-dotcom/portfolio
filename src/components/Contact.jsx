import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    e.target.reset()
    setTimeout(() => setSubmitted(false), 3000)
  }

  const inputStyle = { padding: '16px 20px', border: '1px solid var(--border)', borderRadius: 12, background: 'var(--bg-card)', color: 'var(--text)', fontFamily: 'var(--font)', fontSize: '0.95rem', outline: 'none', transition: 'border-color 0.3s, box-shadow 0.3s' }

  return (
    <section id="contact" style={{ background: 'var(--bg)' }}>
      <div className="container">
        <h2 className="section-title" data-text="Get In Touch">Get In Touch</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 50, alignItems: 'start' }} className="contact-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {[
              { icon: 'fas fa-envelope', label: 'Email', value: 'mohith@example.com' },
              { icon: 'fas fa-phone', label: 'Phone', value: '+91 98765 43210' },
              { icon: 'fas fa-map-marker-alt', label: 'Location', value: 'India' },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 16, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 16, padding: 20, transition: 'all 0.3s' }}>
                <i className={item.icon} style={{ fontSize: '1.4rem', color: 'var(--primary)', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(108,92,231,0.1)', borderRadius: 12 }} />
                <div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text)' }}>{item.label}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{item.value}</p>
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="form-row">
              <input type="text" placeholder="Your Name" required style={inputStyle} />
              <input type="email" placeholder="Your Email" required style={inputStyle} />
            </div>
            <input type="text" placeholder="Subject" required style={inputStyle} />
            <textarea rows={5} placeholder="Your Message" required style={{ ...inputStyle, resize: 'vertical' }} />
            <button type="submit" className="btn primary" style={{ alignSelf: 'flex-start' }}><span>{submitted ? 'Message Sent!' : 'Send Message'}</span><i className={submitted ? 'fas fa-check' : 'fas fa-paper-plane'} /></button>
          </form>
        </div>
      </div>
      <style>{'@media (max-width: 1024px) { .contact-grid { grid-template-columns: 1fr !important; } .form-row { grid-template-columns: 1fr !important; } }'}</style>
    </section>
  )
}
