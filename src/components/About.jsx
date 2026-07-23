export default function About() {
  return (
    <section id="about" style={{ background: 'var(--bg)' }}>
      <div className="container">
        <h2 className="section-title" data-text="About Me">About Me</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 60, alignItems: 'center' }} className="about-grid">
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: 320, height: 320, borderRadius: 20, background: 'var(--gradient-1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '6rem', color: 'rgba(255,255,255,0.3)', position: 'relative', overflow: 'hidden' }}>
              <i className="fas fa-user-astronaut" />
              <div style={{ position: 'absolute', inset: -4, borderRadius: 22, background: 'var(--gradient-1)', zIndex: -1, opacity: 0.5, filter: 'blur(15px)' }} />
            </div>
            <div style={{ position: 'absolute', bottom: 0, right: 10, background: 'var(--glass-bg)', backdropFilter: 'blur(12px)', border: '1px solid var(--glass-border)', borderRadius: 16, padding: '16px 20px', textAlign: 'center' }}>
              <span style={{ display: 'block', fontSize: '1.8rem', fontWeight: 800, background: 'var(--gradient-2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>2+</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Years Exp.</span>
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>Full Stack Developer & UI/UX Enthusiast</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>I'm a passionate full stack developer who thrives on turning complex problems into simple, beautiful, and intuitive solutions.</p>
            <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>My journey in tech started with curiosity and has evolved into a career dedicated to crafting digital experiences that make a real impact.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
              {[{ label: 'Name', value: 'Mohith' }, { label: 'Email', value: 'mohith@example.com' }, { label: 'Location', value: 'India' }, { label: 'Availability', value: 'Open to Work', accent: true }].map(item => (
                <div key={item.label} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>{item.label}</span>
                  <span style={{ fontWeight: 600, color: item.accent ? '#00b894' : 'var(--text)' }}>{item.value}</span>
                </div>
              ))}
            </div>
            <a href="#" className="btn primary"><span>Download CV</span><i className="fas fa-download" /></a>
          </div>
        </div>
      </div>
      <style>{'@media (max-width: 1024px) { .about-grid { grid-template-columns: 1fr !important; text-align: center; } }'}</style>
    </section>
  )
}
