import { useState, useEffect } from 'react'

const testimonials = [
  { quote: "Mohith is an exceptional developer. His attention to detail and problem-solving skills are remarkable. He delivered our project ahead of schedule.", name: 'Sarah Johnson', role: 'CEO, TechCorp' },
  { quote: "Working with Mohith was a fantastic experience. He brought creative ideas to the table and executed them flawlessly. Highly recommend!", name: 'David Chen', role: 'Product Manager, WebStudio' },
  { quote: "Mohith's technical skills and professional attitude make him a valuable asset. He consistently delivers high-quality code and great user experiences.", name: 'Priya Sharma', role: 'CTO, StartupHub' },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setCurrent(prev => (prev + 1) % testimonials.length), 5000)
    return () => clearInterval(timer)
  }, [])

  const t = testimonials[current]

  return (
    <section id="testimonials" style={{ background: 'var(--bg)' }}>
      <div className="container">
        <h2 className="section-title" data-text="Testimonials">What People Say</h2>
        <div style={{ maxWidth: 650, margin: '0 auto', textAlign: 'center' }}>
          <div key={current} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 20, padding: 40, animation: 'fadeIn 0.5s ease' }}>
            <i className="fas fa-quote-left" style={{ fontSize: '2rem', color: 'var(--primary)', opacity: 0.3, marginBottom: 16 }} />
            <p style={{ color: 'var(--text)', fontSize: '1.05rem', lineHeight: 1.8, fontStyle: 'italic', marginBottom: 24 }}>"{t.quote}"</p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
              <i className="fas fa-user-circle" style={{ fontSize: '2.5rem', color: 'var(--primary)' }} />
              <div style={{ textAlign: 'left' }}>
                <h4 style={{ fontWeight: 600, color: 'var(--text)', fontSize: '1rem' }}>{t.name}</h4>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{t.role}</span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 32 }}>
            <button onClick={() => setCurrent(prev => (prev - 1 + testimonials.length) % testimonials.length)} style={{ width: 44, height: 44, borderRadius: '50%', border: '1px solid var(--border)', background: 'transparent', color: 'var(--text)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><i className="fas fa-chevron-left" /></button>
            <div style={{ display: 'flex', gap: 8 }}>
              {testimonials.map((_, i) => (
                <span key={i} onClick={() => setCurrent(i)} style={{ width: i === current ? 28 : 10, height: 10, borderRadius: i === current ? 5 : '50%', background: i === current ? 'var(--primary)' : 'var(--border)', cursor: 'pointer', transition: 'all 0.3s' }} />
              ))}
            </div>
            <button onClick={() => setCurrent(prev => (prev + 1) % testimonials.length)} style={{ width: 44, height: 44, borderRadius: '50%', border: '1px solid var(--border)', background: 'transparent', color: 'var(--text)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><i className="fas fa-chevron-right" /></button>
          </div>
        </div>
      </div>
    </section>
  )
}
