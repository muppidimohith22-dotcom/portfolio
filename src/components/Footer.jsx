export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg-card)', borderTop: '1px solid var(--border)', padding: '60px 0 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', gap: 40 }} className="footer-grid">
        <div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text)', marginBottom: 8 }}>Mohith<span style={{ color: 'var(--primary)' }}>.</span></h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Crafting digital experiences with passion.</p>
        </div>
        <div>
          <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text)', marginBottom: 16 }}>Quick Links</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, listStyle: 'none' }}>
            {['Home', 'About', 'Skills', 'Projects', 'Contact'].map(l => <li key={l}><a href={`#${l.toLowerCase()}`} style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{l}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text)', marginBottom: 16 }}>Follow Me</h4>
          <div style={{ display: 'flex', gap: 12 }}>
            {['github', 'linkedin-in', 'twitter', 'instagram', 'youtube'].map(s => (
              <a key={s} href="#" style={{ width: 40, height: 40, borderRadius: '50%', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}><i className={`fab fa-${s}`} /></a>
            ))}
          </div>
        </div>
      </div>
      <div style={{ textAlign: 'center', padding: 24, marginTop: 40, borderTop: '1px solid var(--border)', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
        &copy; 2026 Mohith. Built with <i className="fas fa-heart" style={{ color: '#e74c3c' }} /> and lots of <i className="fas fa-coffee" style={{ color: '#a67c52' }} />
      </div>
      <style>{'@media (max-width: 768px) { .footer-grid { grid-template-columns: 1fr !important; text-align: center; } }'}</style>
    </footer>
  )
}
