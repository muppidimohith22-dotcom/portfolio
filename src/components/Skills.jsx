import { useState, useEffect } from 'react'

const skills = [
  { name: 'HTML5', icon: 'fab fa-html5', category: 'frontend', progress: 95 },
  { name: 'CSS3', icon: 'fab fa-css3-alt', category: 'frontend', progress: 90 },
  { name: 'JavaScript', icon: 'fab fa-js', category: 'frontend', progress: 88 },
  { name: 'React', icon: 'fab fa-react', category: 'frontend', progress: 85 },
  { name: 'Node.js', icon: 'fab fa-node', category: 'backend', progress: 82 },
  { name: 'Python', icon: 'fab fa-python', category: 'backend', progress: 78 },
  { name: 'MongoDB', icon: 'fas fa-database', category: 'backend', progress: 80 },
  { name: 'Git', icon: 'fab fa-git-alt', category: 'tools', progress: 90 },
  { name: 'Docker', icon: 'fas fa-code-branch', category: 'tools', progress: 70 },
  { name: 'Sass', icon: 'fab fa-sass', category: 'frontend', progress: 85 },
  { name: 'Linux', icon: 'fas fa-terminal', category: 'tools', progress: 75 },
  { name: 'Express.js', icon: 'fas fa-server', category: 'backend', progress: 83 },
]

const filters = ['All', 'Frontend', 'Backend', 'Tools']

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [visibleBars, setVisibleBars] = useState(new Set())

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const name = entry.target.dataset.name
          setVisibleBars(prev => new Set(prev).add(name))
        }
      })
    }, { threshold: 0.2 })

    document.querySelectorAll('.skill-card').forEach(el => observer.observe(el))
    window._skillObserver = observer
    return () => observer.disconnect()
  }, [activeFilter])

  const filtered = activeFilter === 'all' ? skills : skills.filter(s => s.category === activeFilter)

  return (
    <section id="skills" style={{ background: 'var(--bg)' }}>
      <div className="container">
        <h2 className="section-title" data-text="My Skills">My Skills</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 40, flexWrap: 'wrap' }}>
          {filters.map(f => (
            <button key={f} className={`filter-btn ${activeFilter === f.toLowerCase() ? 'active' : ''}`} onClick={() => setActiveFilter(f.toLowerCase())}>{f}</button>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 20 }}>
          {filtered.map((s, i) => (
            <div key={s.name} className="skill-card" data-name={s.name} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 16, padding: '28px 20px', textAlign: 'center', transition: 'all 0.3s' }}>
              <i className={s.icon} style={{ fontSize: '2.2rem', background: 'var(--gradient-1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: 12 }} />
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: 12, color: 'var(--text)' }}>{s.name}</h3>
              <div style={{ height: 6, background: 'var(--border)', borderRadius: 3, overflow: 'hidden', marginBottom: 6 }}>
                <div style={{ height: '100%', background: 'var(--gradient-1)', borderRadius: 3, width: visibleBars.has(s.name) ? `${s.progress}%` : 0, transition: 'width 1s ease' }} />
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>{s.progress}%</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
