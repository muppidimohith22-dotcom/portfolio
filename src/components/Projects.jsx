import { useState, useEffect } from 'react'

const projects = [
  { title: 'E-Commerce Platform', category: 'fullstack', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop', desc: 'Full-featured online store with cart, auth, payments, and admin dashboard.', tags: ['React', 'Node.js', 'MongoDB', 'Stripe'] },
  { title: 'Weather Dashboard', category: 'web', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop', desc: 'Real-time weather with 7-day forecast, maps, and location search.', tags: ['JavaScript', 'API', 'Chart.js'] },
  { title: 'Task Manager', category: 'fullstack', image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop', desc: 'Kanban board with drag-drop, real-time sync, and team collaboration.', tags: ['React', 'Socket.io', 'Express'] },
  { title: 'RESTful API Gateway', category: 'api', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop', desc: 'Microservices API gateway with rate limiting, caching, and auth.', tags: ['Node.js', 'Redis', 'Docker'] },
  { title: 'Portfolio Builder', category: 'web', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop', desc: 'Drag-and-drop portfolio builder with customizable templates.', tags: ['Vue.js', 'Firebase', 'SCSS'] },
  { title: 'Real-Time Chat API', category: 'api', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop', desc: 'WebSocket-based chat API with rooms, typing indicators, and file sharing.', tags: ['WebSocket', 'Node.js', 'MongoDB'] },
]

const filters = ['All', 'Web App', 'API', 'Full Stack']
const mapFilter = { all: 'all', 'web app': 'web', api: 'api', 'full stack': 'fullstack' }

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.style.opacity = '1'; entry.target.style.transform = 'translateY(0)' } })
    }, { threshold: 0.1 })
    document.querySelectorAll('.project-card').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [activeFilter])

  const filtered = activeFilter === 'all' ? projects : projects.filter(p => p.category === mapFilter[activeFilter])

  return (
    <section id="projects" style={{ background: 'var(--bg)' }}>
      <div className="container">
        <h2 className="section-title" data-text="Featured Projects">Featured Projects</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 40, flexWrap: 'wrap' }}>
          {filters.map(f => (
            <button key={f} className={`filter-btn ${activeFilter === f.toLowerCase() ? 'active' : ''}`} onClick={() => setActiveFilter(f.toLowerCase())}>{f}</button>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 28 }}>
          {filtered.map(p => (
            <div key={p.title} className="project-card" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 20, overflow: 'hidden', transition: 'all 0.4s', opacity: 0, transform: 'translateY(30px)' }}>
              <div style={{ position: 'relative', overflow: 'hidden', height: 220 }}>
                <img src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} className="project-img" />
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(15,15,26,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, opacity: 0, transition: 'opacity 0.4s' }} className="project-overlay">
                  <a href="#" style={{ width: 48, height: 48, borderRadius: '50%', background: 'white', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}><i className="fab fa-github" /></a>
                  <a href="#" style={{ width: 48, height: 48, borderRadius: '50%', background: 'white', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}><i className="fas fa-external-link-alt" /></a>
                </div>
              </div>
              <div style={{ padding: 24 }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--primary-light)', textTransform: 'uppercase', letterSpacing: 1, fontWeight: 600 }}>{p.category.charAt(0).toUpperCase() + p.category.slice(1)}</span>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, margin: '8px 0', color: 'var(--text)' }}>{p.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 16 }}>{p.desc}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {p.tags.map(t => <span key={t} style={{ background: 'rgba(108,92,231,0.15)', color: 'var(--primary-light)', padding: '4px 14px', borderRadius: 20, fontSize: '0.78rem', fontWeight: 500 }}>{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`.project-card:hover .project-img { transform: scale(1.08); } .project-card:hover .project-overlay { opacity: 1; }`}</style>
    </section>
  )
}
