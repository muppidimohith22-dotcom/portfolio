import { useEffect } from 'react'

const timeline = [
  { date: '2025 - Present', role: 'Full Stack Developer', company: 'Tech Corp Inc.', desc: 'Leading development of microservices architecture. Built and deployed scalable APIs serving 100k+ users.' },
  { date: '2024 - 2025', role: 'Frontend Developer', company: 'WebStudio Agency', desc: 'Developed responsive React applications and improved Core Web Vitals by 40%.' },
  { date: '2023 - 2024', role: 'Junior Developer', company: 'StartupHub', desc: 'Built interactive UIs and integrated third-party APIs. Collaborated in agile team of 8.' },
]

export default function Experience() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) { setTimeout(() => { entry.target.style.opacity = '1'; entry.target.style.transform = 'translateX(0)' }, i * 200) }
      })
    }, { threshold: 0.2 })
    document.querySelectorAll('.timeline-item').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" style={{ background: 'var(--bg)' }}>
      <div className="container">
        <h2 className="section-title" data-text="Experience">Experience</h2>
        <div style={{ position: 'relative', maxWidth: 700, margin: '0 auto' }}>
          <div style={{ position: 'absolute', left: 28, top: 0, bottom: 0, width: 2, background: 'var(--border)' }} />
          {timeline.map((item, i) => (
            <div key={i} className="timeline-item" style={{ position: 'relative', paddingLeft: 70, marginBottom: i < timeline.length - 1 ? 48 : 0, opacity: 0, transform: 'translateX(-20px)', transition: 'all 0.6s' }}>
              <div style={{ position: 'absolute', left: 20, top: 6, width: 16, height: 16, borderRadius: '50%', background: 'var(--gradient-1)', border: '4px solid var(--bg)', boxShadow: '0 0 0 2px var(--border)' }} />
              <span style={{ fontSize: '0.85rem', color: 'var(--primary-light)', fontWeight: 500, marginBottom: 8, display: 'block' }}>{item.date}</span>
              <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 16, padding: 24, transition: 'all 0.3s' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text)' }}>{item.role}</h3>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500, marginBottom: 8 }}>{item.company}</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
